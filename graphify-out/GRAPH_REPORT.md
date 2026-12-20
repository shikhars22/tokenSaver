# Graph Report - tokenSaver  (2026-12-21)

## Corpus Check
- 33 files · ~56,391 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 198 nodes · 303 edges · 34 communities detected
- Extraction: 72% EXTRACTED · 28% INFERRED · 0% AMBIGUOUS · INFERRED: 86 edges (avg confidence: 0.61)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 7|Community 7]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 14|Community 14]]
- [[_COMMUNITY_Community 32|Community 32]]
- [[_COMMUNITY_Community 33|Community 33]]
- [[_COMMUNITY_Community 34|Community 34]]
- [[_COMMUNITY_Community 35|Community 35]]
- [[_COMMUNITY_Community 36|Community 36]]
- [[_COMMUNITY_Community 37|Community 37]]
- [[_COMMUNITY_Community 38|Community 38]]
- [[_COMMUNITY_Community 39|Community 39]]
- [[_COMMUNITY_Community 40|Community 40]]
- [[_COMMUNITY_Community 41|Community 41]]
- [[_COMMUNITY_Community 42|Community 42]]
- [[_COMMUNITY_Community 43|Community 43]]
- [[_COMMUNITY_Community 44|Community 44]]
- [[_COMMUNITY_Community 45|Community 45]]
- [[_COMMUNITY_Community 46|Community 46]]
- [[_COMMUNITY_Community 47|Community 47]]
- [[_COMMUNITY_Community 48|Community 48]]
- [[_COMMUNITY_Community 49|Community 49]]
- [[_COMMUNITY_Community 50|Community 50]]

## God Nodes (most connected - your core abstractions)
1. `LocalStorage` - 23 edges
2. `FastAPI local-first backend for AI Quota Saver.` - 14 edges
3. `DataNature` - 12 edges
4. `Role` - 12 edges
5. `_connect()` - 10 edges
6. `AntigravityTranscriptAdapter` - 10 edges
7. `CoverageInfo` - 9 edges
8. `redact_secrets()` - 9 edges
9. `MiniWidgetWindow` - 9 edges
10. `AI Usage Guardian Discovery Package (README)` - 9 edges

## Surprising Connections (you probably didn't know these)
- `Role` --uses--> `Scrub API keys, bearer tokens, and secret assignments from strings/logs.`  [INFERRED]
  backend\app\models.py → backend\app\security.py
- `Role` --uses--> `Automated backend test suite, security checks, and Prompt Optimizer evals.`  [INFERRED]
  backend\app\models.py → backend\tests\test_suite.py
- `Candidate Tech Stack (React/Vite/Tailwind/FastAPI/SQLite/Tauri/Electron)` --semantically_similar_to--> `TokenTelemetry (MIT Local-First Multi-Agent Observability)`  [INFERRED] [semantically similar]
  01_Product_Definition_and_Requirements.md → 07_Open_Source_and_Existing_Product_Landscape.md
- `create_app()` --calls--> `LocalStorage`  [INFERRED]
  backend\app\main.py → backend\app\storage.py
- `create_app()` --calls--> `write_session_token_file()`  [INFERRED]
  backend\app\main.py → backend\app\security.py

## Hyperedges (group relationships)
- **Three Primary Native Graphical Interfaces** — 08_native_ui_interface_research_focus_antigravity_standalone_chat, 08_native_ui_interface_research_focus_claude_surfaces, 08_native_ui_interface_research_focus_codex_app [EXTRACTED 1.00]
- **Three Core Product Experiences & Capabilities** — 01_product_definition_and_requirements_desktop_companion_widget, 01_product_definition_and_requirements_central_analytics_dashboard, 01_product_definition_and_requirements_goal_first_prompt_optimizer [EXTRACTED 1.00]
- **Primary Open-Source Repository Candidates** — 07_open_source_and_existing_product_landscape_onwatch, 07_open_source_and_existing_product_landscape_tokentelemetry, 07_open_source_and_existing_product_landscape_ai_usage_hub, 07_open_source_and_existing_product_landscape_additional_candidates [EXTRACTED 1.00]
- **Mandatory Testing & Quality Architecture** — 03_automated_testing_strategy_addendum_testing_layers, 03_automated_testing_strategy_addendum_simulated_provider, 03_automated_testing_strategy_addendum_prompt_eval, 03_automated_testing_strategy_addendum_traceability_matrix, 03_automated_testing_strategy_addendum_ci_quality_gates [EXTRACTED 1.00]
- **Discovery Governance, Roles & Approval Gates** — readme_discovery_only_constraint, 05_documentation_deliverables_and_approval_gates_collaboration_roles, 05_documentation_deliverables_and_approval_gates_six_gates, 06_master_prompt_for_antigravity_kickoff_protocol [EXTRACTED 1.00]

## Communities

### Community 0 - "Community 0"
Cohesion: 0.16
Nodes (23): AgyCliAdapter, _parse_pct(), Hardened optional adapter for official `agy usage --json` CLI., Runs `agy usage --json` with strict subprocess hardening and graceful fallback., Return (agy_available, five_hour_bucket, weekly_bucket, warning)., BaseModel, FastAPI local-first backend for AI Quota Saver., ConversationRecord (+15 more)

### Community 1 - "Community 1"
Cohesion: 0.15
Nodes (13): Exception, CoverageInfo, Scrub API keys, bearer tokens, and secret assignments from strings/logs., redact_secrets(), _connect(), LocalStorage, str, AntigravityTranscriptAdapter (+5 more)

### Community 2 - "Community 2"
Cohesion: 0.13
Nodes (20): 00 Product Manager Market Research & Discovery, Phase 0 Market Research & Problem Discovery, Evidence-Linked Requirements Change Proposal, 01 Product Definition and Requirements (v0.2 Provisional), Candidate Tech Stack (React/Vite/Tailwind/FastAPI/SQLite/Tauri/Electron), Antigravity Standalone Chat Capability Verification, 02 Antigravity Discovery Assignment, 03 Automated Testing Strategy Addendum (+12 more)

### Community 3 - "Community 3"
Cohesion: 0.17
Nodes (15): Enum, Role, check_host_and_origin(), contains_banned_endpoint(), _extract_host(), Security hardening: localhost auth, Host/Origin allowlist, server-side RBAC, and, Static guard helper for CI: detect unconditionally prohibited endpoints., Write session token for local Windows tray IPC. (+7 more)

### Community 4 - "Community 4"
Cohesion: 0.19
Nodes (9): _create_tray_icon_image(), _enable_windows_dpi_awareness(), fetch_local_overview(), _load_session_token(), MiniWidgetWindow, Experience A — Lightweight Windows System Tray & DPI-aware Floating Widget (<50, Read overview strictly from loopback FastAPI backend (zero non-loopback egress)., English-first, matte-black & safety-orange floating companion card. (+1 more)

### Community 5 - "Community 5"
Cohesion: 0.2
Nodes (11): create_app(), _auth_headers(), client_and_dirs(), Automated backend test suite, security checks, and Prompt Optimizer evals., test_manual_snapshot_and_wipe(), test_overview_coverage_and_idempotent_ingestion(), test_prompt_optimizer_eval_suite(), test_schema_drift_circuit_breaker() (+3 more)

### Community 6 - "Community 6"
Cohesion: 0.53
Nodes (4): handleApplySnapshot(), handleCopyImproved(), handleOptimize(), syncFromLocalBackend()

### Community 7 - "Community 7"
Cohesion: 0.29
Nodes (8): Quota Unpredictability & Hidden Buckets, AI Usage Guardian Product Vision, Experience B: Central Analytics Dashboard (DASH-001 to DASH-010), Experience A: Windows Desktop Companion Widget (WGT-001 to WGT-010), Capability C: Goal-First Prompt Optimizer Skill, Prompt Optimizer Skill Feasibility & Invocation Fallbacks, Prompt Optimizer Rubric & Semantic Evaluation Dataset, Core Screens Inventory (Overview, Estimator, Trends, Timeline, Health, Widget)

### Community 8 - "Community 8"
Cohesion: 0.5
Nodes (4): Common Data Model & Provenance, Measured vs Estimated vs Stale Data Distinction, Universal Modular Connector Architecture, Design System & Explicit State Requirements

### Community 9 - "Community 9"
Cohesion: 0.5
Nodes (4): Reusable UI & Skill Candidates (UI UX Pro Max, Stitch Skills, Superpowers, shadcn/ui), Google Stitch Iterative Mockup Workflow, Six Approval Gates (Discovery to Implementation), Discovery-Only Constraint (No Implementation)

### Community 10 - "Community 10"
Cohesion: 0.67
Nodes (3): Windows 16 GB RAM No-GPU Test Environment, Architecture Alternatives Comparison (Tauri vs Electron & Fallbacks), Multi-Layer Automated Testing (Unit, Integration, E2E, UI, Security, Perf)

### Community 11 - "Community 11"
Cohesion: 1.0
Nodes (2): Antigravity Kickoff & Incremental Review Protocol, Mandatory Discovery Sequence

### Community 12 - "Community 12"
Cohesion: 1.0
Nodes (2): Free Public Sources Only Constraint, Simulated AI Provider & Antigravity Connector Fixtures

### Community 13 - "Community 13"
Cohesion: 1.0
Nodes (2): Requirements-to-Execution Traceability Matrix, 16-Document Build-Ready Documentation Package

### Community 14 - "Community 14"
Cohesion: 1.0
Nodes (2): Local-First & Privacy-Preserving Architecture, Evaluate Open-Source Foundations Before From-Scratch Build

### Community 32 - "Community 32"
Cohesion: 1.0
Nodes (1): Voice-of-Customer Evidence Ledger (CSV)

### Community 33 - "Community 33"
Cohesion: 1.0
Nodes (1): YouTube Best-Practice Watchlist (8-12 Videos)

### Community 34 - "Community 34"
Cohesion: 1.0
Nodes (1): Target User Segments & Personas

### Community 35 - "Community 35"
Cohesion: 1.0
Nodes (1): Product Positioning & MVP Wedge Options

### Community 36 - "Community 36"
Cohesion: 1.0
Nodes (1): Quora Automated Access Limitation

### Community 37 - "Community 37"
Cohesion: 1.0
Nodes (1): Read-Only Installed Skill Inventory & Reuse Plan

### Community 38 - "Community 38"
Cohesion: 1.0
Nodes (1): Multi-Provider Integration Capability Matrix

### Community 39 - "Community 39"
Cohesion: 1.0
Nodes (1): Antigravity Version Recollection Uncertainty (2.4.0 vs 2.40.0)

### Community 40 - "Community 40"
Cohesion: 1.0
Nodes (1): Candidate Testing Tooling (Pytest, Playwright, Vitest, Hypothesis, Ruff, mypy, GitHub Actions)

### Community 41 - "Community 41"
Cohesion: 1.0
Nodes (1): CI/CD & Mandatory Quality Gates

### Community 42 - "Community 42"
Cohesion: 1.0
Nodes (1): 4-Party Collaboration Roles (User, Antigravity, ChatGPT, Google Stitch)

### Community 43 - "Community 43"
Cohesion: 1.0
Nodes (1): Definition of Done Criteria

### Community 44 - "Community 44"
Cohesion: 1.0
Nodes (1): Contradiction Detection & Resolution Rule

### Community 45 - "Community 45"
Cohesion: 1.0
Nodes (1): Additional OSS Candidates (AIUsage, Antigravity Usage Monitor, Langfuse, LiteLLM, Helicone)

### Community 46 - "Community 46"
Cohesion: 1.0
Nodes (1): Four Reuse Strategies & Weighted Evaluation Matrix

### Community 47 - "Community 47"
Cohesion: 1.0
Nodes (1): Target Surface 2: Claude Desktop vs Claude Code UI

### Community 48 - "Community 48"
Cohesion: 1.0
Nodes (1): Target Surface 3: OpenAI Codex App Interface

### Community 49 - "Community 49"
Cohesion: 1.0
Nodes (1): Comparative Native UI Deliverables & Opportunity Map

### Community 50 - "Community 50"
Cohesion: 1.0
Nodes (1): Native GUI & Companion Leads (Agent Workbench, getusage.app)

## Knowledge Gaps
- **47 isolated node(s):** `Domain models for AI Quota Saver with strict provenance and unit separation.`, `Experience A — Lightweight Windows System Tray & DPI-aware Floating Widget (<50`, `Read overview strictly from loopback FastAPI backend (zero non-loopback egress).`, `English-first, matte-black & safety-orange floating companion card.`, `Discovery-Only Constraint (No Implementation)` (+42 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **Thin community `Community 11`** (2 nodes): `Antigravity Kickoff & Incremental Review Protocol`, `Mandatory Discovery Sequence`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 12`** (2 nodes): `Free Public Sources Only Constraint`, `Simulated AI Provider & Antigravity Connector Fixtures`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 13`** (2 nodes): `Requirements-to-Execution Traceability Matrix`, `16-Document Build-Ready Documentation Package`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 14`** (2 nodes): `Local-First & Privacy-Preserving Architecture`, `Evaluate Open-Source Foundations Before From-Scratch Build`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 32`** (1 nodes): `Voice-of-Customer Evidence Ledger (CSV)`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 33`** (1 nodes): `YouTube Best-Practice Watchlist (8-12 Videos)`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 34`** (1 nodes): `Target User Segments & Personas`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 35`** (1 nodes): `Product Positioning & MVP Wedge Options`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 36`** (1 nodes): `Quora Automated Access Limitation`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 37`** (1 nodes): `Read-Only Installed Skill Inventory & Reuse Plan`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 38`** (1 nodes): `Multi-Provider Integration Capability Matrix`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 39`** (1 nodes): `Antigravity Version Recollection Uncertainty (2.4.0 vs 2.40.0)`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 40`** (1 nodes): `Candidate Testing Tooling (Pytest, Playwright, Vitest, Hypothesis, Ruff, mypy, GitHub Actions)`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 41`** (1 nodes): `CI/CD & Mandatory Quality Gates`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 42`** (1 nodes): `4-Party Collaboration Roles (User, Antigravity, ChatGPT, Google Stitch)`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 43`** (1 nodes): `Definition of Done Criteria`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 44`** (1 nodes): `Contradiction Detection & Resolution Rule`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 45`** (1 nodes): `Additional OSS Candidates (AIUsage, Antigravity Usage Monitor, Langfuse, LiteLLM, Helicone)`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 46`** (1 nodes): `Four Reuse Strategies & Weighted Evaluation Matrix`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 47`** (1 nodes): `Target Surface 2: Claude Desktop vs Claude Code UI`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 48`** (1 nodes): `Target Surface 3: OpenAI Codex App Interface`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 49`** (1 nodes): `Comparative Native UI Deliverables & Opportunity Map`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.
- **Thin community `Community 50`** (1 nodes): `Native GUI & Companion Leads (Agent Workbench, getusage.app)`
  Too small to be a meaningful cluster - may be noise or needs more connections extracted.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `LocalStorage` connect `Community 1` to `Community 0`, `Community 5`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Why does `Role` connect `Community 3` to `Community 0`, `Community 1`, `Community 5`?**
  _High betweenness centrality (0.044) - this node is a cross-community bridge._
- **Why does `test_tray_widget_loopback_validation()` connect `Community 5` to `Community 1`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **Are the 11 inferred relationships involving `LocalStorage` (e.g. with `FastAPI local-first backend for AI Quota Saver.` and `ConversationRecord`) actually correct?**
  _`LocalStorage` has 11 INFERRED edges - model-reasoned connections that need verification._
- **Are the 13 inferred relationships involving `FastAPI local-first backend for AI Quota Saver.` (e.g. with `AgyCliAdapter` and `AntigravityTranscriptAdapter`) actually correct?**
  _`FastAPI local-first backend for AI Quota Saver.` has 13 INFERRED edges - model-reasoned connections that need verification._
- **Are the 9 inferred relationships involving `DataNature` (e.g. with `FastAPI local-first backend for AI Quota Saver.` and `LocalStorage`) actually correct?**
  _`DataNature` has 9 INFERRED edges - model-reasoned connections that need verification._
- **Are the 9 inferred relationships involving `Role` (e.g. with `FastAPI local-first backend for AI Quota Saver.` and `Security hardening: localhost auth, Host/Origin allowlist, server-side RBAC, and`) actually correct?**
  _`Role` has 9 INFERRED edges - model-reasoned connections that need verification._