# 10 — System Design, Production Scale, Security & Evals

**Product:** AI Quota Saver (`tokenSaver`)  
**Status:** Production-Scale Architecture & Engineering Standard  
**Design Goal:** Modular, security-hardened architecture that runs effortlessly for **1 local user** (16 GB RAM, no-GPU Windows) **and scales cleanly to 10,000+ concurrent users** (Landing/Docs/Trainings portal + optional team/cloud telemetry tier).

---

## 1. Step-by-Step: How to Design a System for 1 to 10,000+ Users

1. **Define Scale & Workload Envelope First:**
   - *Small-scale (1–10 users):* Local-first Windows runtime (`127.0.0.1`), SQLite WAL, `<120 MB` idle RAM, `<200 ms` p95 local query, zero outbound network calls.
   - *Production-scale (1,000–10,000+ concurrent users):* Static CDN edge for Landing/Docs/Trainings (`Exp D`), stateless API replicas behind load balancer, managed Postgres + Redis/Valkey cache, async worker queue for heavy aggregations.
2. **Enforce Clean Module Boundaries (Hexagonal / Ports & Adapters):**
   - Core domain logic (quota math, provenance tracking, prompt optimizer, RBAC policy engine) never imports storage or transport details directly.
   - Swap adapters cleanly: `SQLiteAdapter` (local) ↔ `PostgresAdapter` (cloud); `LocalNoAuthOrBearer` ↔ `OIDC + RBAC`; `LocalQueue` ↔ `Redis/Managed Queue`.
3. **Separate Hot Paths from Heavy / Flaky Paths:**
   - Read-heavy UI & Docs served from static CDN / cached read models.
   - Slow or failure-prone external calls (`agy` CLI, third-party APIs) isolated behind timeouts, circuit breakers, and background jobs—never blocking UI threads.
4. **Design Failure & Security Invariants Upfront:**
   - Assume every external dependency will fail, rate-limit (`HTTP 429`), or drift in schema.
   - Assume every public endpoint will be probed; enforce auth, RBAC, rate limits, and input validation at the boundary.
5. **Prove It with Automated Evals & Test Cases:**
   - Every scaling, failure-handling, and RBAC rule has a repeatable automated test and concrete example before release.

---

## 2. Dual-Tier Modular Architecture

```text
[Static Edge / CDN (10k+ users)] --> Landing Site, Docs, 4 Training Modules, Demo Mode (Zero User Data)

[Local Windows Mode (1 user)]        [Cloud / Team Mode (1k-10k+ users, opt-in)]
  pystray + tkinter Tray               Load Balancer / Reverse Proxy (TLS, WAF, Rate Limit)
  FastAPI (127.0.0.1 + Bearer)         Stateless FastAPI Replicas (Horizontal Autoscale)
  SQLite WAL (Read-Only Adapters)      Postgres (Pooled + Read Replicas) + Redis Cache + Async Queue
```

- **Database & Caching:**
  - *Local:* SQLite in WAL mode, read-only URI/snapshot access for Antigravity `conversations/*.db`, indexed by `(conversation_id, step_index)`.
  - *10k+ Scale:* Postgres with PgBouncer connection pooling, time-partitioned usage events, Redis/Valkey sliding-window rate limiter, and pre-aggregated hourly/daily rollups.

---

## 3. Failure Handling & Resilience Patterns

| Failure Mode | Mitigation Pattern | Concrete Behavior |
| :--- | :--- | :--- |
| **Antigravity local schema drift** | Circuit breaker + schema version guard | Adapter trips to `OPEN` after 1 parse mismatch, logs redacted diagnostic, UI switches to `Manual Snapshot / Unavailable` without crashing. |
| **`agy` CLI missing or hangs** | Subprocess isolation (`shell=False`, `5 s` timeout, stdout cap) | Falls back immediately to `ManualSnapshotAdapter` with clear status badge. |
| **Upstream `HTTP 429` / Rate Limit** | Exponential backoff + full jitter + `Retry-After` honor | Max 3 retries; surfaces explicit `Rate Limit Reached` banner instead of silent hangs. |
| **Database lock / transient error** | Read-only snapshot + retry with jitter | Never blocks host Antigravity writes; serves last cached state labeled `Stale`. |
| **Traffic spike (10k+ web/docs users)** | CDN edge caching + API rate limiting + graceful shedding | Static Landing/Docs stay 100% online even if dynamic API sheds non-critical load. |

---

## 4. Security Hardening, Access Control, Roles & Permissions (RBAC)

### A. Role & Permission Matrix (For Multi-User / Team Mode)

| Role | View Own Usage & Optimizer | View Team Aggregates | Manage Connectors & Keys | Export / Delete Data | Manage Users & Roles |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **`Viewer`** | ✅ | ❌ | ❌ | ❌ | ❌ |
| **`Member`** | ✅ | ❌ (own only) | ❌ | ✅ (own only) | ❌ |
| **`Team Admin`** | ✅ | ✅ (redacted) | ✅ | ✅ (team) | ✅ (non-owner) |
| **`Security Auditor`** | ✅ (metadata only) | ✅ (audit logs) | ❌ | ❌ (read-only) | ❌ |

### B. Security Controls
- **Local Runtime:** Per-session random bearer token, strict `Host`/`Origin` (`127.0.0.1`/`localhost`) allowlist, offline bundled assets, strict CSP (`connect-src 'self' http://127.0.0.1:*`), **zero non-loopback egress**.
- **Cloud/Team Mode:** OIDC/OAuth2 short-lived JWTs, tenant-scoped row-level isolation (`tenant_id` enforced in query layer), encrypted secrets at rest, TLS 1.3 in transit.
- **PII & Secrets Redaction:** Strip raw prompts, `thinking` traces, and `SYSTEM_MESSAGE` payloads; regex-scrub API keys/tokens (`sk-...`, `gho_...`, `Bearer ...`) before logging or storage.
- **Unconditional Bans:** `v1internal` HTTP endpoints (`loadCodeAssist`, `retrieveUserQuotaSummary`) and `DeleteConversation` RPC are permanently blocked by CI static analysis.

---

## 5. Project Management, Observability & Release Governance

- **Architecture Decision Records (ADRs):** Every major stack, licensing, or data-source decision is logged with alternatives and trade-offs.
- **SLOs & Observability:**
  - *Local SLO:* `<120 MB` combined RAM, `<1%` idle CPU, `<200 ms` p95 API latency.
  - *Cloud/Portal SLO:* `99.9%` availability, `<300 ms` p95 API latency, `<0.1%` 5xx error rate.
  - Structured JSON logs (redacted), OpenTelemetry traces (opt-in in cloud mode), `/healthz` (liveness) & `/readyz` (dependency readiness) endpoints.
- **Continuous Release:** Semantic versioning, CI quality gates, canary/blue-green deploys for web portal, automated rollback on SLO breach.

---

## 6. Evals, Test Cases & Concrete Examples

### A. Concrete System-Design Test Cases

| Test ID | Category | Scenario / Input | Expected Outcome / Assertion |
| :--- | :--- | :--- | :--- |
| **`SYS-SCALE-001`** | Load & Scale | `k6` / Locust simulates 10,000 concurrent Landing/Docs users + 500 req/s API reads | `p95 < 300 ms`, `0%` 5xx, rate limiter returns `429` cleanly above per-IP cap. |
| **`SYS-PERF-002`** | Local Footprint | Windows runtime idle + 1,000-row `transcript.jsonl` ingestion | Combined RAM `< 120 MB`, idle CPU `< 1%`, zero Antigravity DB lock errors. |
| **`SYS-FAIL-001`** | Circuit Breaker | Feed `transcript.jsonl` with missing `input_tokens` & unknown schema version | Adapter trips circuit breaker, surfaces `Internal / Unverified — Schema Drift`, app stays up. |
| **`SYS-SEC-001`** | RBAC Isolation | `Viewer` token calls `DELETE /api/v1/data` or `GET /api/v1/team/audit` | Returns `HTTP 403 Forbidden`; action recorded in immutable audit log. |
| **`SYS-SEC-002`** | Zero Egress | Run full Windows local suite under socket monitor | `0` non-loopback outbound connections (`!= 127.0.0.1 / ::1`). |
| **`SYS-SEC-003`** | Secret Redaction | Ingest task label containing `Bearer secret_token_123` | Stored/logged string replaces secret with `[REDACTED]`. |

### B. Prompt Optimizer Eval Suite (`UAG-PROMPT-001`..`003`) — Examples

- **Example 1 — Simple Question Bypass (`UAG-PROMPT-001`):**
  - *Input:* `"What is the default port for FastAPI?"`
  - *Expected Eval:* Returns direct, concise answer strategy (`simple_task = true`, **0** repo scans triggered, **0** subagents spawned).
- **Example 2 — Vague Repo Task Scoping (`UAG-PROMPT-002`):**
  - *Input:* `"Check my repo and fix the login bug and add tests."`
  - *Expected Eval:* Preserves user goal; scopes strategy to targeted auth file + `pytest` run first (avoids full-repo scan); explicitly lists assumptions and missing file path.
- **Example 3 — Intent Preservation (`UAG-PROMPT-003`):**
  - *Input:* `"Build a Windows tray widget in Python, do not use Electron."`
  - *Expected Eval:* Improved prompt retains hard negative constraint (`no Electron`) with `1.0` constraint-retention score.
