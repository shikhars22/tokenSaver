# Gate 2 — AI Quota Saver: Architecture, Testing Strategy & UI/UX Briefs

**Date:** `2026-12-20`  
**Target:** Antigravity `2.42+` standalone Chat on Windows (AI Pro priority), 16 GB RAM no-GPU laptop.

---

## 1. System Architecture (Doc 02)

```text
[Antigravity Local Files] ---> AntigravityTranscriptAdapter (read-only snapshot, schema-guarded, redacted)
[agy usage --json (opt.)] ---> AgyCliAdapter (gated on parity check; fallback -> ManualSnapshotAdapter)
[Simulated Fixtures     ] ---> SimulatorAdapter (zero-quota automated tests)
                                      |
                                      v
                        Normalized Event & Provenance Store (SQLite WAL)
                        - quota_pct / reset_at (Manual / CLI)
                        - tokens (input, cache_read, output; deduped by conversation_id + step_index)
                        - est_api_equiv (separate typed table/column; never mixed with quota %)
                        - coverage_ratio ("Coverage: X / Y conversations (Z%)", Y = conversations/*.db+*.pb)
                        - source_tag ("App + IDE combined — unattributed")
                                      |
                                      v
                        FastAPI Local Service (127.0.0.1, bearer-token + Host/Origin allowlist)
                          /                         \
                         v                           v
      [Windows Tray & Widget (Exp A)]      [React/Vite/Tailwind/shadcn Web App (Exp B + Exp D)]
      pystray + DPI-aware tkinter panel    - Analytics Dashboard + Simulator + Action Centre + Optimizer
      (<50 MB RAM, English-first)          - Integrated Landing Page, Docs & 4 Training Modules
                                           - Hosted Static Demo Mode (GitHub Pages / Vercel, zero user data)
```

### Desktop Stack, Resource Budgets & Portability (16 GB RAM / No-GPU)
- **Experience A Stack (`pystray` + DPI-aware `tkinter` mini panel):** Chosen over Electron (~150–300 MB extra RAM) and Tauri (Rust toolchain overhead) for minimal footprint while keeping the heavy UI in the React/Vite web app.
- **Resource Targets:** Tray + mini panel `<50 MB` idle RAM; FastAPI backend `<70 MB` RAM (`<120 MB` combined); `<1%` idle CPU; `<200 ms` local dashboard API response; `<2 s` cold start.
- **Windows Portability:** Single-instance mutex, dynamic free-port fallback (`127.0.0.1`), optional Windows startup shortcut, and portable folder/zip distribution for easy transfer between home and office laptops.

### Security, Privacy & Zero-Egress Boundary
1. **Local API Auth:** Per-session random bearer token + strict `Host`/`Origin` (`127.0.0.1` / `localhost`) allowlist to block browser CSRF/DNS-rebinding.
2. **Read-Only SQLite & `agy` Hardening:** Open `conversations/*.db` in strict read-only snapshot/URI mode (zero lock contention with Antigravity). Invoke `agy` only via validated absolute path, `shell=False`, `5 s` timeout, stdout byte cap, and Pydantic validation—gated behind an explicit **parity check** against Antigravity App `2.42.0` (defaulting to `ManualSnapshotAdapter` when `agy` is absent).
3. **Zero-Egress Local Runtime vs. Static Demo Mode:** Local Windows runtime bundles all fonts/assets offline with strict CSP (`connect-src 'self' http://127.0.0.1:*`) and makes **zero non-loopback** outbound calls. Public Landing/Docs/Trainings (`GitHub Pages / Vercel`) runs in **Static Demo Mode** with synthetic fixtures only (zero real user data).
4. **Redaction & Lifecycle:** Strip raw prompts, `thinking` traces, and `SYSTEM_MESSAGE` payloads; apply API-key/token regex redaction to task labels/logs; provide one-click local DB retention/deletion controls in Settings.
5. **Unconditional Prohibitions:** `v1internal` HTTP endpoints (`loadCodeAssist`, `retrieveUserQuotaSummary`) and `DeleteConversation` RPC are unconditionally prohibited.

---

## 2. Automated Testing Strategy & CI Gates (Doc 03)

- **Backend (`Pytest` + `Hypothesis` + `Ruff` + `mypy` + `pip-audit`):**
  - Quota & data accuracy: `UAG-QUOTA-003` (idempotent `transcript.jsonl` dedup by `conversation_id + step_index`), `UAG-QUOTA-004` (out-of-order events), `UAG-DATA-001` (missing != zero), `UAG-DATA-002` (UTC/local timezone normalization), `UAG-FORECAST-002` (suppress forecast on insufficient history), `DASH-006` (`est_api_equiv` DB/UI isolation).
  - Recovery & resilience: `UAG-REC-001` (restart persistence), `UAG-REC-002` (locked/corrupt DB & schema-drift circuit-breaker), missing `agy` fallback.
  - Security & performance: `UAG-SEC-001` (redaction + bearer auth + **zero non-loopback socket connections**), static CI AST/grep guard banning `v1internal`/`loadCodeAssist`/`retrieveUserQuotaSummary`/`DeleteConversation`, and `UAG-PERF-001` (memory/latency budget).
  - Prompt Optimizer (`UAG-PROMPT-001`..`003`): Rubric-based eval fixtures (intent preservation, simple-task bypass, ambiguity flagging).
- **Frontend & Desktop (`Vitest` + `Playwright` + `ESLint` + `npm audit`):**
  - Playwright E2E against simulated FastAPI fixtures covering all Dashboard views, state badges, Docs/Trainings links, and `DOCS-006` check (no deferred Claude/Codex features documented as active).
  - Windows Tray/Panel (`Exp A`): Unit tests for tray state/IPC + `pywinauto` smoke check on Windows.
- **CI (`.github/workflows/ci.yml`):** Runs all linters, typechecks, security audits, unit/E2E tests, and build checks with **zero** real AI quota burn.

---

## 3. UI/UX & Visual Design System (Doc 04 — `waithowstudio`-Inspired Editorial System)

- **Design Language (Zero AI Slop):**
  - **Two-Act Dark-to-Light Palette:** Dark matte charcoal (`#161616`) canvas, `#101010` bento cards (`1px solid rgba(255,255,255,.07)`), `#1c1c1c` dot-matrix wells, transitioning into `#E9E9E9` light neutral sections with `#FFFFFF` cards and a subtle `14px × 14px` radial dot-matrix overlay.
  - **Signature Accent & Typography:** Vermilion orange-red (`#ED2D06` / `#D42804`), `Inter Tight` (`-0.02em` to `-0.05em` tracking), dual-tone headlines (`#FFFFFF` + `#8F8F8F` on dark; `#111111` + `#5C5C5C` on light), tabular display numerals, `32px` outer card radius, and full-pill buttons.
  - **Explicit Provenance & State Pills:** `Measured`, `Estimated`, `Stale`, `Unavailable`, `Internal/Unverified` (high-contrast pill badges integrated cleanly into the dark/light card system).
  - **Tactile Micro-Interactions (`Motion` + CSS/SVG, zero heavy WebGL for 16 GB no-GPU):**
    - **Floating Adaptive Chrome:** Top-left monogram + top-right pill cluster (`Open menu` 4-dot origin-aware modal + sticky GitHub/Dashboard CTA).
    - **Interactive Controls:** Toggle Squash (`role="switch"`), Tab Pill Glide, Magnetic Pill Buttons (with `-45deg` arrow rotation), Hold-to-Confirm (for local DB wipe), Button-to-Progress, Search Expand, cursor-tracking card spotlights (`--mx`/`--my`), custom sliders, dropdowns, sticky right-hand Quota Summary card (`top: 90px`), and native FAQ accordions.
    - **Bundled Offline:** `Inter Tight` and all assets bundled locally in the Windows runtime (zero external Google Fonts requests in local mode).
- **Core Screens:**
  1. **Landing Page (Exp D, `DOCS-001`):** Hero (*"Never lose Antigravity quota unexpectedly"*), 4-pillar overview, zero-egress privacy guarantee, live Demo Mode toggle, and direct GitHub links (Repo, Releases, Contributing at `https://github.com/shikhars22/tokenSaver`).
  2. **Dashboard Overview (Exp B, `DASH-001`/`002`/`004`/`008`/`010`):** 5h-vs-weekly gauge, D/W/M/Q/custom range selector, confidence-gated forecast, coverage banner (`"Coverage: X / Y conversations (Z%)"`), `"App + IDE combined — unattributed"` tag, Manual Snapshot / `agy` sync, and configurable panels.
  3. **Activity Timeline, Simulator & Action Centre (Exp B, `DASH-003`/`005`/`007`/`009`):** Antigravity standalone-Chat timeline, What-If workload simulator, and evidence-linked recommendations.
  4. **Goal-First Prompt Optimizer (Cap C):** Outputs Original Goal, Improved Prompt, Recommended Skills (read-only discovery, no agent-spawning), Execution Strategy, Efficiency Improvements, Assumptions, and Missing Info/Unresolved Questions—never silently submitting.
  5. **Settings, Privacy & Data Controls (`WGT-006`, `01` Sec 10):** Configurable warning thresholds, `agy` CLI status/parity check, local retention/deletion, and zero-egress status.
  6. **Docs & Training Hub (Exp D, `DOCS-002`–`006`):**
     - Module 1: *Interactive Walkthroughs & Video/GIF Scripts*
     - Module 2: *Windows Quick-Start (`2.42+`, optional `agy` CLI, Manual Snapshot)*
     - Module 3: *AI Pro 5h-vs-Weekly & Thinking-Level Burn-Rate Playbook*
     - Module 4: *Troubleshooting, FAQ, Schema-Drift & Zero-Egress Verification + GitHub Contributing*
  7. **Windows Tray & Mini Widget (Exp A, `WGT-001`–`011`):** Real system-tray icon + compact floating panel with remaining quota, reset countdown, threshold alerts, coverage badge, and 1-click Dashboard/Optimizer launch.
