# Agent Context & Living Handoff (`AI Quota Saver` / `tokenSaver`)

**Purpose:** Give any Antigravity agent (e.g., on your **office laptop**) complete context on what we built, every constraint and decision made across ChatGPT, Perplexity, Stitch, and Antigravity, and exactly how to continue from here. **Update this file at major milestones.**

---

## 1. Core Goal & Active Scope
- **5-Word Goal:** **Never lose Antigravity quota unexpectedly.**
- **Product Name:** **AI Quota Saver** (formerly working name: *AI Usage Guardian*).
- **Active Scope:** **Google Antigravity (`2.42+`) standalone Chat on Windows only**, prioritizing the **Google AI Pro** account (`5-hour` rolling window + `7-day` weekly ceiling).
- **Deferred Scope (DO NOT include unless triggered):** Claude (Claude Desktop, Claude Code) and OpenAI Codex are strictly deferred in [09_Deferred_Expansion_Charter_Claude_and_Codex.md](09_Deferred_Expansion_Charter_Claude_and_Codex.md). Activate only when the user says: **`“Let's look for Claude and Codex as well.”`**

---

## 2. Chronological Evolution & Multi-AI Synthesis
1. **ChatGPT Initial Package (`README.md`, `00`–`08`):** Defined Phase 0 discovery-first rules, local-first Windows 16 GB RAM no-GPU target, automated testing (`03`), Google Stitch workflow (`04`), 6 approval gates (`05`), OSS evaluation (`07`), and native GUI focus (`08`).
2. **Scope Narrowing (`09`):** Deferred Claude & Codex to `09_Deferred_Expansion_Charter_Claude_and_Codex.md`; focused MVP on Antigravity standalone Chat on Windows.
3. **Custom Skills Created (Stored Inside `skills/`):**
   - `skills/solution-development-lifecycle/SKILL.md`: Autonomous end-to-end SDLC with Formalized UAT and mandatory System Design (`1 to 10,000+ users`) + Evals.
   - `skills/project-skill-placement/SKILL.md`: Always store new project skills inside `<project-dir>/skills/<skill-name>/SKILL.md`.
   - `skills/tactile-industrial-ui/SKILL.md`: Tactile 3D UI system (`#161616`/`#E9E9E9`, brushed aluminum, glossy white spheres, `#ED2D06`/`#FF5F00`, 10 micro-interactions, Stitch free-plan optimization).
   - `skills/goal-first-prompt-optimizer/SKILL.md`: Capability C prompt optimizer rules.
4. **Perplexity & `Assumptions.txt`:** Froze working assumptions in `Assumptions.txt` and logged prompts in `promptLogs/runningPrompts.txt`.
5. **Phase 0 Round 2 + Gate 0.5 Local Inspection:**
   - **Corrected H1:** Antigravity standalone Chat *does* show quota (`Settings > Models & Usage`, `View Usage`, opt-in `Context and quota indicator`), **but** lacks task attribution, 5h-vs-weekly interaction clarity, and pre-send burn warnings.
   - **Verified Local Windows Findings:** `Antigravity.exe` `2.42.0`, `Antigravity IDE.exe` `2.10.0`, `agy` not on `PATH`. `~/.gemini/antigravity/brain/*/.system_generated/logs/transcript.jsonl` logs exact `model`, `input_tokens`, `cache_read_tokens`, `output_tokens` (`13/54` = `24.1%` coverage), while `conversation_summaries.db` mixes App + IDE (`source=''`).
   - **User Gate 0.5 Approvals:** Approved version-guarded read-only local files + optional `agy usage --json` (fallback: `Manual Snapshot`). `v1internal` HTTP endpoints (`loadCodeAssist`, `retrieveUserQuotaSummary`) and `DeleteConversation` RPC remain **unconditionally prohibited**.
6. **UI Direction (Stitch MCP + `@waithowstudio` + DeepSeek-Style 60/30/10):**
   - Combined **60% Storm Grey (`#2B2E33`) / 30% Matte Black (`#121316`) / 10% Safety Orange (`#FF5F00`)** + 7-layer `"What's Inside"` exploded view with **Tactile 3D** controls (brushed-aluminum `Toggle Squash`, circular dials, vertical capsule meter, sticky Runway Summary, and 4 Training Modules + Landing Page).
7. **System Design (`10_System_Design_and_Production_Scale.md`):** Added dual-tier scaling (1 local user to 10,000+ portal users), circuit breakers, RBAC matrix, zero-egress enforcement, and concrete evals/test cases.
8. **Phase 5 Implementation + Hostile Judge (`Gemini Helium (High)`) Fixes:** Built `backend/`, `frontend/`, `tray_widget/`, and `.github/workflows/ci.yml`, then fixed all Hostile Judge findings (server-side RBAC, SQLite connection closing, streaming `transcript.jsonl`, IPv6/403 middleware, tray loopback validation & async refresh, real frontend `fetch()` wiring).

---

## 3. Current State & Where to Continue Next
- **Current SDLC Phase:** **Phase 6 — Formalized UAT** (awaiting user hands-on test feedback & sign-off).
- **Verified Passing Checks:**
  - `cd backend && python -m ruff check app tests ../tray_widget/tray_app.py` -> **All checks passed**
  - `cd backend && python -m pytest -v` -> **9 passed**
  - `cd frontend && npm.cmd test` -> **3 passed**
  - `cd frontend && npm.cmd run build` -> **Vite production build succeeded**
- **How to Run on Office Windows Laptop:**
  1. `git clone https://github.com/shikhars22/tokenSaver.git`
  2. Backend: `cd tokenSaver/backend && pip install -r requirements.txt && python -m uvicorn app.main:app --host 127.0.0.1 --port 8000`
  3. Frontend: `cd tokenSaver/frontend && npm install && npm run dev` (open `http://127.0.0.1:5173/`)
  4. Tray Widget: `cd tokenSaver && python tray_widget/tray_app.py`
  5. Token for Live Mode: Copy from `backend/data/.session_token` into **Privacy → Local Session Bearer Token**.
- **Next Milestones:**
  1. Collect user UAT feedback & fix any polish items.
  2. Finalize Phase 7 continuous release (GitHub Pages/Vercel static demo deploy + Windows portable release).
  3. Update `skills/solution-development-lifecycle/SKILL.md` with retrospective lessons learned.
