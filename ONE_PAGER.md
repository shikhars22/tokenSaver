# AI Quota Saver — End-to-End Engineering & Product Case Study (One-Pager)

**Goal:** *Never lose Antigravity quota unexpectedly.*  
**Repository:** https://github.com/shikhars22/tokenSaver  
**Stack:** Python 3.11 (FastAPI, SQLite WAL, Pytest, Ruff, pystray/Tkinter) · React 18, TypeScript, Vite, Vitest · Google Stitch MCP · GitHub Actions (`windows-latest`)

---

## 1. The Problem & Discovery Discipline
Heavy users of **Google Antigravity standalone Chat (AI Pro)** on Windows see a 5-hour rolling quota timer, wait for it to reset, and still get unexpectedly locked out for days when an overarching 7-day weekly ceiling hits `0%`. Crucially, the native UI shows *remaining percentages* but lacks per-conversation attribution, 5h-vs-weekly interaction clarity, and pre-send burn warnings.

Rather than jumping straight into code, I ran a **gated, evidence-first Software Development Lifecycle (SDLC)**:
- **Phase 0 & Scope Discipline:** Scoped MVP strictly to **Google Antigravity standalone Chat on Windows**, deferring Claude and OpenAI Codex into a triggerable expansion charter (`09_Deferred_Expansion_Charter_Claude_and_Codex.md`).
- **Gate 0.5 Local Feasibility Audit:** Inspected Antigravity `2.42.0` local files read-only on Windows. Discovered that `transcript.jsonl` logs exact reported token/model fields (`input_tokens`, `cache_read_tokens`, `output_tokens`, `model`), **but** only covers a subset of conversations (`13/54` = `24.1%`), mixes App + IDE in `conversation_summaries.db`, and has no `agy` CLI on `PATH` by default.
- **Open-Source Evaluation (`Doc 07`):** Audited live source code of `qiudai0627/agy-usage` (MIT), `VasiHemanth/tokentelemetry` (MIT), `aqua5230/usage` (AGPL-3.0), `hfatih/ai-usage-hub` (MIT), and `onllm-dev/onWatch` (GPL-3.0). Chose to build the Windows shell and web app fresh while selectively adapting only safe MIT parsing/sanitization patterns—rejecting `v1internal` undocumented HTTP endpoints and mutating RPCs (`DeleteConversation`).

---

## 2. Multi-AI Orchestration & "Hostile Judge" Quality Gates
To avoid single-model blind spots and "AI slop," I orchestrated specialized tools and adversarial reviews at every stage:
- **ChatGPT & Perplexity:** Used for initial discovery structuring, independent second-opinion critique of `Assumptions.txt`, and DeepSeek-inspired 60/30/10 industrial UI constraints.
- **Google Stitch MCP (Free-Plan Optimized):** Uploaded `DESIGN.md` via `file_save` (0 generation credits) and generated batched desktop screens in single turns to conserve free-tier quota.
- **Visual Craft (`tactile-industrial-ui` + 60/30/10):** Combined Storm Grey (`#2B2E33`), Matte Black (`#121316`), and Safety Orange (`#FF5F00`) with brushed-aluminum bezels, glossy 3D white spheres (`Toggle Squash`), circular dials, vertical fluid capsule meters, and a 7-layer `"What's inside."` exploded usage view.
- **Isolated Hostile Judge (`Gemini Helium (High)`):** Ran an adversarial auditor subagent after every gate and after Phase 5 implementation—catching and fixing real bugs before UAT (an `X-AQS-Role` RBAC header escalation flaw, SQLite connection leaks, middleware 500-on-403 handling, tray loopback URL validation, and stubbed frontend handlers).

---

## 3. Production Architecture & Security Engineering
- **Hexagonal Ports & Adapters:** Clean separation between domain logic (`optimizer.py`, `simulator.py`), SQLite WAL storage, and replaceable adapters (`AntigravityTranscriptAdapter`, `AgyCliAdapter`, `ManualSnapshotAdapter`).
- **System Design for 1 to 10,000+ Users (`Doc 10`):** Local-first Windows runtime (`<120 MB` RAM target, `127.0.0.1` loopback-only, zero non-loopback egress) alongside a static-deployable React/Vite portal (Landing Page, Docs, 4 Training Modules) and a documented horizontal cloud/RBAC scaling path.
- **Security & Resilience:** Server-side token-to-role RBAC, `Host`/`Origin` allowlisting (IPv4 + IPv6 `[::1]`), strict CSP, regex secret/PII redaction, schema-drift circuit breakers, and static CI guards banning prohibited endpoints across Python and TypeScript.
- **Automated Verification:** `ruff` (0 errors), `pytest` (`9/9` passing, including zero-egress socket tests & Prompt Optimizer rubric evals), `vitest` (`3/3` passing), `tsc -b && vite build`, and `windows-latest` GitHub Actions CI.
