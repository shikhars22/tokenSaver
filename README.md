# AI Usage Guardian — Discovery Package

**Purpose:** Give Antigravity a staged product-discovery brief, beginning with market/user research, then evolving product requirements, technical feasibility, UI/UX, open-source evaluation, testing and build-ready planning.

**Status:** Discovery and design only. No application implementation is authorized by this package.

## Mandatory sequence

0. `00_Product_Manager_Market_Research_and_Discovery.md` — **run this first**. It contains the Phase 0 Product Manager research assignment and a free copy/paste setup prompt. It investigates user problems, market segments, Reddit/Quora/forums, YouTube best practices, competitors, positioning and MVP opportunities.
1. `01_Product_Definition_and_Requirements.md` — provisional hypothesis baseline only; revise it after Phase 0 and user review.
2. `02_Antigravity_Discovery_Assignment.md` — technical feasibility and architecture discovery, informed by the revised product direction.
3. `07_Open_Source_and_Existing_Product_Landscape.md` — evaluate free/open-source foundations before proposing a from-scratch build.
4. `03_Automated_Testing_Strategy_Addendum.md` — mandatory testing strategy.
5. `04_UI_UX_and_Google_Stitch_Workflow.md` — UI/UX discovery and iterative Stitch workflow.
6. `05_Documentation_Deliverables_and_Approval_Gates.md` — build-ready documentation and approval gates.
7. `06_Master_Prompt_for_Antigravity.md` — copy/paste kickoff prompt that enforces the sequence.
8. `08_Native_UI_Interface_Research_Focus.md` — native UI interface research focus (Antigravity standalone Chat active; Claude/Codex deferred).
9. `09_Deferred_Expansion_Charter_Claude_and_Codex.md` — deferred expansion charter (activated when the user says: *"Let's look for Claude and Codex as well."*).

## Contents

1. `00_Product_Manager_Market_Research_and_Discovery.md` — Phase 0 research assignment and free setup prompt.
2. `01_Product_Definition_and_Requirements.md` — provisional product hypothesis and requirements baseline.
3. `02_Antigravity_Discovery_Assignment.md` — technical feasibility, architecture, skills and libraries research.
4. `03_Automated_Testing_Strategy_Addendum.md` — automated testing, simulation, CI gates and traceability.
5. `04_UI_UX_and_Google_Stitch_Workflow.md` — UX discovery and Stitch design process.
6. `05_Documentation_Deliverables_and_Approval_Gates.md` — documentation package and approvals.
7. `06_Master_Prompt_for_Antigravity.md` — kickoff prompt.
8. `07_Open_Source_and_Existing_Product_Landscape.md` — free/open-source project evaluation.
9. `08_Native_UI_Interface_Research_Focus.md` — native UI interface research focus (Antigravity standalone Chat active; Claude/Codex deferred).
10. `09_Deferred_Expansion_Charter_Claude_and_Codex.md` — deferred expansion charter (activated when the user says: *"Let's look for Claude and Codex as well."*).


## Instructions

- Give the entire ZIP to Antigravity, extract it into a dedicated project/discovery folder, and provide `06_Master_Prompt_for_Antigravity.md` as the kickoff instruction.
- Antigravity should read all documents, but must execute Phase 0 in document 00 before revising or treating document 01 as requirements.
- Phase 0 market research must precede requirements refinement. Antigravity must evaluate existing free/open-source products and repositories before recommending a from-scratch build. The initial shortlist in document 07 is a starting point, not a pre-approved selection.
- Antigravity must remain in discovery/design mode. Do not implement, install packages, modify existing skills, or create production code until the user explicitly approves the final documentation.
- Antigravity should challenge assumptions, verify platform capabilities against current official documentation and controlled read-only experiments, and clearly label facts, assumptions, recommendations, and unknowns.
- The user wants an iterative collaboration: Antigravity researches and proposes; the user reviews; ChatGPT independently reviews findings; requirements evolve with evidence; only then are build-ready documents approved.

## Important constraints

- **Active scope (MVP & current discovery):** **Google Antigravity standalone Chat on Windows only.**
- **Deferred scope:** Claude (Claude Desktop / Claude Code) and OpenAI Codex are **explicitly excluded** from current research, requirements, and MVP. They are held in `09_Deferred_Expansion_Charter_Claude_and_Codex.md` and are activated only when the user says: **“Let's look for Claude and Codex as well.”**
- The product must not assume undocumented/private APIs, prompt interception, conversation events, quota endpoints, or MCP App support.
- Distinguish measured usage, estimated usage, subscription quota units, token counts, and actual API spend.
- Local-first architecture and low recurring cost are preferred.
- The user prefers incremental, explainable decisions and explicit security/cost trade-offs.
- Automated tests are mandatory from the beginning.


## Additional UI research focus

Read `08_Native_UI_Interface_Research_Focus.md`. The **active** primary research surface is **Google Antigravity standalone Chat on Windows**. Keep CLI and API research secondary; do not let it displace native graphical-interface research. Claude and Codex surfaces are deferred to `09_Deferred_Expansion_Charter_Claude_and_Codex.md`.
