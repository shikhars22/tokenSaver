# Phase 0 Round 2 — Gate 0.5 & Workstream 3 OSS Evaluation

**Date:** `2026-12-20`  
**Installed Local Versions Verified:** Antigravity App `2.42.0`, Antigravity IDE `2.10.0` (`agy` CLI not on `PATH`).

## 1. Gate 0.5 Data-Access Verdict (Post-Approvals)
- **Local Token & Model Attribution (`transcript.jsonl` + `conversations/*.db`):** **Approved (Feasible-but-Fragile & Incomplete).** Exact reported tokens (`input_tokens`, `cache_read_tokens`, `output_tokens`, `model`) exist in `transcript.jsonl`, but coverage is partial (`13/54` = `24.1%` by `conversations/*.db+*.pb`; `14/45` = `31.1%` by `brain/` dirs), App + IDE share `~/.gemini/antigravity/` (`source=''`), and schema is undocumented. Requires `"internal/unverified"` badge, coverage disclosure, and circuit-breaker fallback.
- **Live 5h/Weekly Quota % (`agy usage --json`):** **Approved (Unverified on This Machine).** `agy` is not on `PATH`. Must verify auth/quota parity with App `2.42.0`; until verified/installed, fall back to **Manual Snapshot / Unavailable**.
- **Undocumented HTTP/RPC (`v1internal` `loadCodeAssist`, `retrieveUserQuotaSummary`, `DeleteConversation`):** **Prohibited.**

## 2. Workstream 3 Weighted Matrix (1–5)
*Weights: License (25%), Chat Data Fit (25%), Windows UX (20%), Security/Zero-Egress (15%), Tests/Maint (15%).*

| Candidate | License | Chat Data Fit | Windows UX | Security | Tests/Maint | Score | Strategy |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| `qiudai0627/agy-usage` (MIT) | 5 | 3 | 2 | 3 | 3 | **3.30** | **Selective MIT Module Reuse** (`transcripts.py`, `pure_query.py` MCP pattern, `quota.py` sanitization) |
| `aqua5230/usage` (AGPL-3.0) | 1 | 2 | 4 | 4 | 5 | **2.90** | **Reference Only** (AGPL-3.0 copyleft) |
| `Qufu Antigravity Monitor` | 1 | 1 | 2 | 2 | 1 | **1.35** | **Reference Only** (CLI `agy -p` only; repo/license unverified) |
| `Antigravity Island` | 1 | 1 | 1 | 2 | 1 | **1.15** | **Reference Only** (macOS/Fuyu approval focus) |

## 3. Experience A Decision
Build Experience A's Windows system-tray/widget shell **from scratch** (proper Windows tray, DPI scaling, English-first UI, zero outbound network calls, explicit `measured / estimated / stale / unavailable` states) and selectively adapt the 3 MIT modules from `qiudai0627/agy-usage` (excluding `maintenance.py`, `tray_widget.pyw` GitHub check, and `statusLine` dependency).
