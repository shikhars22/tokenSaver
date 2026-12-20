# Complete Agent Context & Office-Laptop Handoff (`AI Quota Saver` / `tokenSaver`)

**Read this file first when opening `tokenSaver` on the office laptop.**  
It contains the full history, every decision across **ChatGPT**, **Perplexity**, **Google Stitch**, **DeepSeek UI research**, and **Antigravity + Hostile Judge (`Gemini Helium High`)**, the exact codebase map, and step-by-step instructions to continue seamlessly.

---

## 1. Identity, Goal & Non-Negotiable Constraints

- **Product Name:** **AI Quota Saver** (formerly working name: *AI Usage Guardian*)
- **5-Word Goal:** **Never lose Antigravity quota unexpectedly.**
- **Repository:** `https://github.com/shikhars22/tokenSaver` (`main` branch)
- **Active Scope:** **Google Antigravity (`2.42+`) standalone Chat on Windows only**, prioritizing the **Google AI Pro** account (`5-hour` rolling window + `7-day` weekly ceiling).
- **Deferred Scope (DO NOT include unless triggered):** Claude (Claude Desktop, Claude Code) and OpenAI Codex are strictly deferred in `09_Deferred_Expansion_Charter_Claude_and_Codex.md`. Activate **only** when the user explicitly says: **`“Let's look for Claude and Codex as well.”`**
- **Unconditionally Prohibited Endpoints / RPCs:**
  - `v1internal` HTTP endpoints (`loadCodeAssist`, `retrieveUserQuotaSummary`) and `DeleteConversation` RPC are **unconditionally prohibited** (enforced by CI static guard in `backend/tests/test_suite.py`).
- **Permitted Local Data Sources (Approved by User at Gate 0.5):**
  - Version-guarded, read-only local Antigravity adapters (`~/.gemini/antigravity/brain/*/.system_generated/logs/transcript.jsonl` + `conversations/*.db + *.pb` + `conversation_summaries.db?mode=ro`) with mandatory `"Internal / Unverified"` provenance badge, `"Coverage: X / Y conversations (Z%)"` disclosure, `"App + IDE combined — unattributed"` tag, schema-drift circuit breaker, and strict stripping of raw prompts / `thinking` traces / `SYSTEM_MESSAGE` payloads.
  - Optional `agy usage --json` CLI adapter (hardened subprocess, `shell=False`, `5s` timeout, `64KB` cap) with graceful fallback to **Manual Snapshot / Unavailable** when `agy` is absent from `PATH`.
- **Zero-Egress Guarantee:** Local Windows runtime binds strictly to `127.0.0.1` with zero non-loopback outbound calls.
- **Unit Separation (`DASH-006`):** Never conflate AI Pro subscription quota `%`, reported tokens, and API dollar estimates (`est_api_equiv` is quarantined).

---

## 2. Full Chronological Conversation & Multi-AI Synthesis (`2026-12-20`)

### Stage A — Initial Brainstorm, Graphify & GitHub Setup
- User brought a 10-file discovery package generated with **ChatGPT** (`README.md`, `00`–`08`).
- Antigravity built a `graphify` knowledge graph (`graphify-out/`), created `https://github.com/shikhars22/tokenSaver`, and pushed the initial package.
- User narrowed active scope to **Google Antigravity standalone Chat on Windows only** and created `09_Deferred_Expansion_Charter_Claude_and_Codex.md` (trigger: *“Let's look for Claude and Codex as well.”*).

### Stage B — Custom Skills & Workspace Rules Established
All project skills are stored canonically inside `tokenSaver/skills/` (so cloning this single GitHub repo brings every skill with it):
1. `skills/solution-development-lifecycle/SKILL.md`: End-to-end autonomous SDLC workflow inside Antigravity (Phases 0–7, Formalized UAT loop, Skill Learning Loop over 3–4 projects, and mandatory **System Design for 1 to 10,000+ users** + RBAC + failure handling + evals).
2. `skills/project-skill-placement/SKILL.md`: Enforces storing new project skills inside `<project-dir>/skills/<skill-name>/SKILL.md` (also mirrored in `.agents/skills/` and `.agents/rules/skill-location.md`).
3. `skills/tactile-industrial-ui/SKILL.md`: Hardware-inspired 3D industrial UI system (`@waithowstudio` Reel `DhIwKPMp4m1` & `waithowstudio.com`) + Google Stitch free-plan credit optimization rules.
4. `skills/goal-first-prompt-optimizer/SKILL.md`: Capability C prompt optimizer rules (simple-task bypass, intent/negative-constraint preservation, read-only skill discovery, no silent submission).

### Stage C — Assumptions, Perplexity Second Opinion & Phase 0 Round 2
- Froze working assumptions in `Assumptions.txt` and organized Phase 0 artifacts in camelCase (`stageOneResearch/`, `promptLogs/runningPrompts.txt`, `mockups/`).
- **Corrected Hypothesis H1:** Antigravity standalone Chat *does* show quota (`Settings > Models & Usage`, `View Usage`, opt-in `Context and quota indicator` ring near Send on v2.38.0+ Personal accounts), **but** lacks per-conversation attribution, 5h-vs-weekly ceiling interaction clarity, and pre-send burn warnings.
- **Gate 0.5 Local Inspection (`2026-12-20`):**
  - Installed versions: `Antigravity.exe` `2.42.0`, `Antigravity IDE.exe` `2.10.0`, `agy` CLI not on `PATH`.
  - `transcript.jsonl` logs exact `model`, `input_tokens`, `cache_read_tokens`, `output_tokens` on `PLANNER_RESPONSE` entries (`13/54` = `24.1%` coverage).
  - `conversation_summaries.db` has `source=''` for all 54 rows (`App + IDE combined — unattributed`).
- **Doc `07` OSS Evaluation (`stageOneResearch/doc07_oss_evaluation.md`):**
  - `qiudai0627/agy-usage` (MIT, `3.30/5.0`) tied #1 with `VasiHemanth/tokentelemetry` (MIT, `3.30/5.0`), winning on `ChatDataFit` (`3` vs `1`). `aqua5230/usage` (AGPL-3.0) and `onllm-dev/onWatch` (GPL-3.0) excluded for copyleft; `hfatih/ai-usage-hub` (MIT) and `QufuLabs/qufu-antigravity-monitor` reference-only.
  - Decision: Build Experience A/B/C/D fresh while selectively adapting MIT parsing/sanitization patterns.
- **Requirements `v0.3` (`01_Product_Definition_and_Requirements.md`):**
  - Preserved v0.2 at `stageOneResearch/01_v0.2_baseline.md`.
  - Added **Experience D** (`DOCS-001`–`DOCS-006`: Integrated Landing Site, Product Docs & 4 Training Modules linking to GitHub).

### Stage D — UI Design Synthesis (Stitch MCP + `@waithowstudio` + DeepSeek 60/30/10)
- **Stitch Projects Created (Free-Plan Optimized — 1 batched generation turn each, `DESIGN.md` via `file_save` at 0 credits):**
  - `projects/13651891924403940787` (*AI Quota Saver* — Tactile 3D `node_14142798578188108361` & `node_12297042339868156558`).
  - `projects/7035638047171765309` (*AI Quota Saver — DeepSeek Chat 60/30/10* — `node_4157232119106308792` & `node_16180921195272946059`).
- **Reel Inspections Verified in Browser (`2026-12-20`):**
  - `@waithowstudio` (`DhIwKPMp4m1` & `waithowstudio.com`): Dark-to-Light two-act editorial layout, brushed aluminum bezels, glossy 3D white spheres (`Toggle Squash`), `#ED2D06` vermilion tracks, 10 micro-interactions.
  - `@muntasirliton` (`DhKu4AGOX2c`): Soft neumorphic Light↔Dark morphing, recessed circular progress ring, segmented pill switcher, 3-step pagination.
  - `@uxmurad` (`Dg_zn6wgHAV`): Modular bento dashboard, circular dial with tick marks & sweeping orange arc, vertical fluid capsule slider, gooey toggle.
- **User Decision:** Combine **60/30/10 Storm Grey (`#2B2E33`) / Matte Black (`#121316`) / Safety Orange (`#FF5F00`)** + 7-layer `"What's Inside"` exploded view with **Tactile 3D** micro-interactions and `#E9E9E9` Light Act Simulator + Sticky Runway Summary.

### Stage E — Production System Design, Implementation & Hostile Judge Audits
- Created `10_System_Design_and_Production_Scale.md` (1 to 10,000+ user scaling, failure handling, RBAC matrix, zero-egress, SLOs, evals).
- Built `backend/`, `frontend/`, `tray_widget/`, `.github/workflows/ci.yml`, `ONE_PAGER.md`, `start_all.bat`, `start_all.sh`, and `backend/.venv`.
- **Hostile Judge (`Gemini Helium (High)`) Fixes Applied:**
  - Server-side `TOKEN_ROLES` RBAC (preventing `X-AQS-Role` header escalation).
  - `check_host_and_origin` middleware returning `JSONResponse(403)` directly (supporting IPv6 `[::1]`).
  - `contextlib.closing` on all SQLite connections + streaming `transcript.jsonl` + `conversations/*.db+*.pb` coverage intersection.
  - `tray_app.py` loopback URL validation, response cap, `.session_token` IPC, async refresh, clean `root.destroy()` quit.
  - Real `fetch()` wiring in `App.tsx` for `Local Backend Mode`, snapshot persistence, and Prompt Optimizer.

---

## 3. Repository Map

```text
tokenSaver/
├── 00_Product_Manager_Market_Research_and_Discovery.md
├── 01_Product_Definition_and_Requirements.md   # Active v0.3 baseline
├── 02_Antigravity_Discovery_Assignment.md
├── 03_Automated_Testing_Strategy_Addendum.md
├── 04_UI_UX_and_Google_Stitch_Workflow.md
├── 05_Documentation_Deliverables_and_Approval_Gates.md
├── 06_Master_Prompt_for_Antigravity.md
├── 07_Open_Source_and_Existing_Product_Landscape.md
├── 08_Native_UI_Interface_Research_Focus.md
├── 09_Deferred_Expansion_Charter_Claude_and_Codex.md
├── 10_System_Design_and_Production_Scale.md
├── AGENT_CONTEXT_HANDOFF.md                    # This living handoff file
├── ONE_PAGER.md                                # Recruiter-ready case study
├── Assumptions.txt
├── README.md
├── start_all.bat / start_all.sh                # Auto-creates .venv, installs deps, starts all 3 services
├── backend/                                    # FastAPI + SQLite WAL + Adapters + Pytest
├── frontend/                                   # React 18 + Vite + TypeScript + Vitest
├── tray_widget/tray_app.py                     # Windows pystray + DPI-aware tkinter widget
├── skills/                                     # Project-local Antigravity skills
├── stageOneResearch/                           # v0.2 baseline, evidenceLedger.csv, Gate 2 docs
├── mockups/                                    # designShowcase.html & stitchPrompts.md
├── promptLogs/runningPrompts.txt
├── graphify-out/                               # Knowledge graph (GRAPH_REPORT.md, graph.json, graph.html)
└── .github/workflows/ci.yml                    # windows-latest CI pipeline
```

---

## 4. Office-Laptop Setup & Continuation Protocol

When opening this repo in **Antigravity on your office laptop**:
1. **Clone & Auto-Bootstrap:**
   ```powershell
   git clone https://github.com/shikhars22/tokenSaver.git
   cd tokenSaver
   .\start_all.bat   # or ./start_all.sh in Git Bash
   ```
   Both scripts automatically create `backend/.venv`, install `backend/requirements.txt`, install `frontend/node_modules`, build `frontend/dist`, and launch:
   - Frontend: `http://127.0.0.1:5173/`
   - Backend: `http://127.0.0.1:8000/healthz`
   - Windows Tray Widget: `tray_widget/tray_app.py`
2. **Verify All Tests Locally:**
   - `cd backend && .\.venv\Scripts\python.exe -m ruff check app tests ../tray_widget/tray_app.py`
   - `cd backend && .\.venv\Scripts\python.exe -m pytest -v` (`9 passed`)
   - `cd frontend && npm.cmd test && npm.cmd run build` (`3 passed`)
3. **Current SDLC Phase:** **Phase 6 — Formalized UAT (Iteration 1)**.
   - **User UAT Feedback (`2026-12-21`):**
     1. Replace `AQ` badge with a custom SVG logo.
     2. Pressing **Sync** in `Privacy` gave no visible feedback (errors/success were hidden on `Overview` tab).
     3. Auto-connect local backend token via `start_all.bat` / `start_all.sh` (`?token=...`) instead of manual copy-paste.
     4. Simulator (`What-If`) must clearly show **how many prompts remain** (`~X big tasks` / `~Y quick questions`), not just days.
     5. Mirror `goal-first-prompt-optimizer` skill in `.agents/skills/` so it works natively inside Antigravity Chat.
     6. Fix and verify Windows Tray Widget (`tray_widget/tray_app.py`) visibility & startup.
   - Fix any UAT issues, re-run **Hostile Judge** + all tests, then proceed to **Phase 7 (Continuous Release)** and update `skills/solution-development-lifecycle/SKILL.md` with retrospective learnings.
   - Keep `AGENT_CONTEXT_HANDOFF.md` and `graphify update .` current after code changes.
