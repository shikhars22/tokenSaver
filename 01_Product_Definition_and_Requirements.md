# 01 — AI Quota Saver: Product Definition and Requirements

**Product name:** AI Quota Saver *(formerly working name: AI Usage Guardian)*  
**Document status:** Phase 0 Round 2 Revision **v0.3** — Pending User & ChatGPT Gate 1 Sign-off (v0.2 baseline preserved at `stageOneResearch/01_v0.2_baseline.md`)  
**Implementation status:** Not approved (waiting for Gate 1–4 sign-offs)

## Evidence-Linked Change Log (v0.2 → v0.3, `2026-12-20`)

| Change ID | Section / Req | Change Type | Evidence / Decision | Summary |
| :--- | :--- | :--- | :--- | :--- |
| CHG-01 | Sec 2 (User Problem) | Modify | `E-WS1-01`..`E-WS1-04` (Corrected H1) | Reframed problem from "absence of quota UI" to **insufficient depth, missing task attribution, and hidden 5h-vs-weekly interaction** in Antigravity standalone Chat. |
| CHG-02 | Sec 4 & 7 (Data Access) | Modify | `E-WS2-01`, `E-WS2-02`, User Gate 0.5 Approval | Permitted **version-guarded, read-only local adapters** (`transcript.jsonl`, `conversations/*.db`) with mandatory `"internal/unverified"` badge and circuit-breaker on schema drift; kept `v1internal` HTTP endpoints & `DeleteConversation` RPC **prohibited**. |
| CHG-03 | `WGT-011`, `DASH-003`/`008` | Add | `E-WS2-01`, `E-WS2-02`, Hostile Judge Audit | Mandated UI disclosures for partial transcript coverage (`"Coverage: X / Y conversations (Z%)"`) and shared App+IDE store (`"App + IDE combined — unattributed"`). |
| CHG-04 | `WGT-001`, `DASH-001` | Modify | User `agy` Approval, Hostile Judge Audit | Added `agy usage --json` as an approved secondary CLI adapter when installed/parity-verified, with graceful fallback to **Manual Snapshot / Unavailable** when `agy` is absent. |
| CHG-05 | `DASH-006` | Modify | `E-WS3-02`, Hostile Judge Audit | Explicitly banned conflating hardcoded fallback API pricing with AI Pro subscription quota `%` (any API-dollar estimate must be quarantined as `est_api_equiv`). |
| CHG-06 | Sec 4 / Experience A | Modify | `E-WS3-01`, `E-WS3-02`, Hostile Judge Audit | Selected **from-scratch Windows tray/widget shell** + selective MIT module reuse from `qiudai0627/agy-usage` (with zero-egress guarantee). |
| CHG-07 | Sec 6B (Experience D) | Add | User Scope Expansion (`2026-12-20`) | Added **Experience D: Integrated Landing Site, Product Docs & User Trainings** (`DOCS-001`–`DOCS-006`) linking to `https://github.com/shikhars22/tokenSaver`. |


> **Important sequencing rule:** This document captures the initial product hypothesis, not validated requirements. Do not treat its feature list, personas, scope or architecture as approved. Complete `00_Product_Manager_Market_Research_and_Discovery.md` first. Then prepare a versioned revision (for example v0.3) that records every addition, deletion, reprioritization and unresolved assumption, with links to supporting evidence. Preserve this v0.2 baseline for traceability. The Product Owner must approve the revised product direction before it becomes the active requirements baseline.

## Requirements evolution and change control

After Phase 0, maintain a requirements decision log with: requirement ID, previous wording, proposed wording, change type (add / modify / remove / defer), priority before/after, evidence IDs, rationale, confidence, dependencies, and Product Owner decision. Requirements without supporting evidence must be labelled hypotheses. Do not force every research finding into a feature; some findings may change the target segment, product positioning, MVP, business model or lead to stopping the project.

## 1. Product vision

AI Quota Saver is a local-first AI consumption intelligence, quota protection, and productivity optimization platform. It should help an individual understand how AI tools are being used, anticipate consumption, avoid unexpected quota exhaustion, and improve the efficiency and quality of AI-assisted work.

It is not merely an Antigravity quota counter. Antigravity is the first integration, not the permanent product boundary.

The product has three primary user experiences and one reusable prompt-engineering capability:

1. A lightweight Windows desktop companion/widget (Experience A).
2. A central analytics dashboard (Experience B).
3. An Antigravity prompt-engineering skill that improves task instructions before execution where supported (Capability C).
4. An integrated product landing site, documentation hub, and user-friendly training portal linked to GitHub (Experience D).

## 2. User problem and context

The initial motivation is unexpected AI subscription quota exhaustion on **Google AI Pro** in Antigravity standalone Chat on Windows. Antigravity standalone Chat **does surface** usage/quota information (`Settings > Models & Usage`, `View Usage`, and an opt-in `Context and quota indicator` ring), **but** the view is limited in analysis—lacking task/conversation attribution, historical trends, and clear 5-hour vs. weekly ceiling interaction warnings (Corrected H1, `E-WS1-01`..`E-WS1-04`). The product should help answer:

- How much usage or quota has been consumed?
- What remains, and when does it reset?
- How quickly am I consuming it?
- What kinds of work consume the most?
- How many comparable tasks might I complete before the quota is exhausted?
- Is the estimate measured, inferred, or uncertain?
- Can I improve a prompt or execution plan to achieve the goal with fewer unnecessary iterations?
- Is my usage becoming more or less efficient over time?

The user develops primarily on Windows laptops, initially using a home machine for prototyping and later intending to transfer/deploy to an office machine. A 16 GB RAM laptop without a dedicated GPU is a relevant low-resource test environment.

## 3. Product principles

- **Local-first:** Prefer local storage and processing where practical.
- **Provider-neutral:** Common data model with independently replaceable integration adapters.
- **Evidence-based:** Never claim data or capabilities that a provider does not expose.
- **Measured versus estimated:** Label observed, estimated, inferred, stale, and unavailable data distinctly.
- **Privacy and security:** Minimize collection, protect credentials, and avoid transmitting conversation content unnecessarily.
- **Low recurring cost:** Prefer free/open-source components where fit and maintenance are acceptable.
- **Lightweight:** The companion must not materially burden the user's computer or consume significant AI quota itself.
- **Human control:** Meaningful actions require user approval.
- **Version resilience:** External app updates must not silently break integrations.
- **Testability:** Automated tests are a foundational product requirement.
- **Useful optimization, not token minimization:** Fewer tokens do not automatically mean better productivity or outcomes.

## 4. Primary experience A — desktop companion widget

A small, unobtrusive Windows companion and/or system-tray application.

### Initial scope

- Antigravity standalone Chat is the first target integration.
- Display available usage/quota data, remaining amount, reset information, and freshness.
- Show consumption rate and forecast where sufficient data exists.
- Show warnings for likely quota exhaustion.
- Estimate remaining equivalent tasks/prompts by task class and size, clearly labelled as estimates.
- Offer a prompt improvement/optimization workflow.
- Show integration health and last successful synchronization.
- Provide quick access to the central dashboard.
- Allow the user to hide, show, reposition, or configure the widget as technically supported.

### Prompt assistance concept

Ideally, the companion can detect a new conversation and/or inspect a draft before it is submitted. It may estimate likely task complexity and quota impact, and offer to improve the prompt.

This is a desired capability, not an assumed capability. Research whether Antigravity standalone Chat exposes supported prompt composer events, conversation lifecycle events, accessibility hooks, clipboard integration, MCP interfaces, or extension points.

Fallbacks to evaluate:

- Explicit skill invocation.
- Copy/paste into a companion prompt optimizer.
- User-triggered clipboard analysis.
- A separate companion panel.
- Supported MCP or app integration, if the standalone client genuinely supports it.

Do not use undocumented/private HTTP/RPC endpoints or brittle UI scraping. Version-guarded, read-only local adapters (`transcript.jsonl`, `conversations/*.db`) are permitted as best-effort sources per Section 7 (`CHG-02`) with explicit `"internal/unverified"` labeling and circuit-breaker fallback.

### Widget requirements

- WGT-001: Show integration connection state, active data source (`agy usage --json` when installed/parity-verified, or **Manual Snapshot / Unavailable** fallback), and last update time (`CHG-04`).
- WGT-002: Show measured quota/usage only when the source provides it.
- WGT-003: Distinguish measured, estimated, stale, and unavailable values.
- WGT-004: Display reset schedule/window when reliably available.
- WGT-005: Forecast consumption/exhaustion only when enough data exists.
- WGT-006: Provide configurable warning thresholds.
- WGT-007: Provide a prompt optimization entry point.
- WGT-008: Provide estimated task capacity with confidence/assumption disclosure.
- WGT-009: Remain lightweight and unobtrusive (true Windows system tray + companion widget; zero outbound network calls).
- WGT-010: Fail gracefully when the host application changes or a connector stops working (circuit-breaker disable on local schema drift).
- WGT-011: Disclose partial local coverage (`"Coverage: X / Y conversations (Z%)"`, standardized on `conversations/*.db + *.pb` as `Y`), `"internal/unverified"` provenance for local files, and `"App + IDE combined — unattributed"` when source cannot be separated.

## 5. Primary experience B — central analytics dashboard

The dashboard provides historical insight, analysis, configuration, and recommendations.

### Core capabilities

- Daily, weekly, monthly, quarterly, and custom-period usage views.
- Usage by application, provider, model, project, conversation, task, and activity where the source exposes those dimensions.
- Consumption trends and comparisons.
- Quota windows, resets, rolling limits, and forecasts.
- Prompt/task size and complexity estimates.
- What-if workload simulator: model a mixture of coding, research, short questions, debugging, and long-running tasks to estimate whether available quota is likely to last.
- Consumption attribution: coding, debugging, repository scans, planning, tool calls, long context, repeated conversations, research, and background work, but only where evidence supports the classification.
- Productivity indicators: cost/tokens per completed task, iterations per task, rework frequency, and time-to-completion where measurable.
- Recommendations and action centre.
- Antigravity activity timeline for standalone Chat on Windows (multi-provider aggregation for Claude, Codex, ChatGPT, LangGraph, n8n, etc. is deferred per `09_Deferred_Expansion_Charter_Claude_and_Codex.md`).
- Integration health monitor: connection, last sync, collector status, compatibility, and stale data.
- Export and backup options to be evaluated.

### Dashboard requirements

- DASH-001: Present a clear overview of current usage and quota state (supporting `agy usage --json` when installed/parity-verified, with graceful fallback to **Manual Snapshot / Unavailable**, `CHG-04`).
- DASH-002: Show historical trends across selectable time ranges.
- DASH-003: Support breakdowns by provider/model/project/task only where source data exists, and disclose `"App + IDE combined — unattributed"` when local DB rows cannot be separated (`CHG-03`).
- DASH-004: Display forecasts with confidence and data sufficiency indicators.
- DASH-005: Provide a what-if workload simulator.
- DASH-006: Strictly separate subscription quota units (`%` / reset window), reported tokens, and actual financial spend; never conflate hardcoded fallback API pricing with AI Pro quota (quarantine any API-dollar conversion as `est_api_equiv`).
- DASH-007: Display recommendations with evidence and expected benefit.
- DASH-008: Show integration health, data freshness, partial-coverage disclosure (`"Coverage: X / Y conversations (Z%)"`, `CHG-03`), and circuit-breaker status on local schema drift.
- DASH-009: Support an Antigravity standalone-Chat activity timeline (multi-provider aggregation deferred per `09_Deferred_Expansion_Charter_Claude_and_Codex.md`).
- DASH-010: Support configurable dashboard views without compromising clarity.

## 6. Primary capability C — Antigravity Prompt Engineering Skill

Working name: **AI Quota Saver — Goal-First Prompt Optimizer**.

The skill should transform vague or incomplete task instructions into structured, execution-ready prompts while preserving the user's actual objective.

It must not merely shorten prompts. It should improve clarity, completeness, scope, constraints, deliverables, acceptance criteria, and execution strategy.

### Expected output

- Original user goal.
- Improved prompt.
- Relevant existing skills to invoke.
- Suggested execution strategy.
- Efficiency improvements and why they help.
- Assumptions.
- Missing information or unresolved questions.

### Behavioural principles

- Simple questions remain simple.
- Do not trigger expensive repository-wide analysis for trivial tasks.
- Do not invent requirements or silently change the user's intent.
- Preserve explicit constraints and important context.
- Reuse compatible skills already installed on the machine.
- Discover user-level and project-level skills in read-only mode.
- Do not modify, delete, or overwrite existing skills without explicit approval.
- Do not spawn additional agents as a substitute for skill reuse.
- Determine whether Antigravity supports a reliable new-conversation event or automatic skill invocation. If not, recommend a supported user-triggered fallback.

## 6B. Primary experience D — integrated landing site, product docs & user trainings

A production-level web portal integrated with the analytics web app (React/Vite/Next.js), linking directly to **https://github.com/shikhars22/tokenSaver**, to onboard users and explain every capability clearly.

### Documentation & training requirements

- DOCS-001: Provide a public landing page clearly explaining AI Quota Saver's value proposition, Windows Antigravity standalone Chat focus, privacy/local-first guarantees, and direct GitHub links (repo, releases, contributing).
- DOCS-002: Include interactive step-by-step product walkthroughs and video/GIF script guides covering the Windows tray widget, analytics dashboard, and prompt optimizer.
- DOCS-003: Provide a Quick-Start & Windows Installation Guide for Antigravity `2.42+` and optional `agy` CLI setup (`agy usage --json`), including Manual Snapshot fallback steps.
- DOCS-004: Include an **AI Pro Quota & 5h-vs-Weekly Optimization Playbook** explaining rolling windows, weekly ceilings, thinking-level burn rates, and practical quota-saving workflows.
- DOCS-005: Provide a Troubleshooting, FAQ, and GitHub Release/Contributing guide (covering common errors, schema-drift warnings, and zero-egress privacy verification).
- DOCS-006: Keep all docs and trainings strictly accurate to implemented behavior—never document unbuilt or deferred features (e.g., Claude/Codex) as active.

## 7. Universal integration architecture

Use a modular connector architecture:

**External AI tool/provider → connector/adapter → normalized event model → local storage → analytics/intelligence engine → widget/dashboard/skill.**

Potential integration families:

- Active MVP target: **Google Antigravity standalone Chat on Windows**. (Other assistants such as Claude Desktop, Claude Code, and OpenAI Codex are explicitly excluded from MVP and deferred to `09_Deferred_Expansion_Charter_Claude_and_Codex.md`.)
- Model APIs: OpenAI, Anthropic, Gemini, Azure OpenAI, and compatible endpoints.
- Agent frameworks: LangGraph, CrewAI, AutoGen, n8n, Semantic Kernel, and custom MCP agents.
- Observability/protocols: MCP, OpenTelemetry, provider usage APIs, webhooks, and local collectors.

Each connector must declare capabilities independently:

- Usage collection.
- Quota visibility.
- Prompt detection.
- Conversation history access.
- Model identification.
- Cost reporting.
- Agent execution monitoring.
- Prompt submission or modification.

Do not imply all integrations support all capabilities. Consumer subscription quota data may not be available even when API usage data is.

Undocumented HTTP/RPC endpoints (`v1internal` `loadCodeAssist`, `retrieveUserQuotaSummary`, `DeleteConversation`) and brittle UI scraping are **unconditionally prohibited**. Version-guarded, read-only local adapters (`transcript.jsonl`, `conversations/*.db`) and the documented `agy usage --json` CLI adapter are permitted as best-effort sources with explicit `"internal/unverified"` labeling, zero-egress enforcement, and graceful fallback to Manual Snapshot.

## 8. Common data model and terminology

The central model should preserve source provenance and uncertainty.

At minimum, investigate entities for:

- Provider.
- Application.
- Integration/connector.
- Model.
- Project/workspace.
- Conversation/session.
- Task/activity.
- Usage event.
- Quota snapshot/window.
- Cost record.
- Forecast.
- Recommendation.
- Prompt evaluation.
- Connector health event.

Every usage record should retain source, timestamp, measurement method, confidence/quality, and whether values are measured or estimated.

Never conflate:
- Tokens.
- Provider-specific subscription quota units.
- API billable usage.
- Currency cost (and `est_api_equiv` fallback estimates, which must never be conflated with subscription quota).
- Estimated task capacity.

## 9. Technology and architecture candidates

Candidates are for evaluation, not automatic adoption.

### Frontend and visualization
- React + TypeScript + Vite.
- Tailwind CSS.
- shadcn/ui and Radix UI.
- ReUI.
- Recharts; Apache ECharts only if more advanced visualization is justified.
- TanStack Table.
- Lucide.
- Motion.
- TanStack Query.
- React Hook Form + Zod.

### Backend and data
- Python + FastAPI + Pydantic.
- SQLite initially.
- SQLAlchemy.
- Pandas or Polars where justified.
- Model-specific tokenizers, such as tiktoken where appropriate.
- Pytest.
- FastMCP or official MCP SDK if MCP integration is validated.

### Desktop
Compare Tauri and Electron for:
- Windows support.
- Resource use.
- Reliability.
- Security model.
- System tray/widget capability.
- Update mechanism.
- Accessibility and automation.
- Ecosystem maturity.
- Integration with the selected frontend/backend.

### Reusable skills and projects to evaluate
- UI UX Pro Max: https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- Google Stitch skills: https://github.com/google-labs-code/stitch-skills
- Superpowers: https://github.com/obra/superpowers
- ReUI: https://reui.io/
- FastMCP: https://github.com/PrefectHQ/fastmcp
- shadcn/ui: https://ui.shadcn.com/
- Tailwind CSS: https://tailwindcss.com/
- Recharts: https://recharts.org/
- Apache ECharts: https://echarts.apache.org/
- Lucide: https://lucide.dev/
- TanStack Table: https://tanstack.com/table
- React Flow: https://reactflow.dev/
- Next/shadcn dashboard starter: https://github.com/emmygithub/next-shadcn-dashboard-starter
- Shadcn dashboard: https://github.com/shadcndashboard/shadcndashboard

Classify each as **Adopt / Evaluate / Reference only / Reject** and explain why. Check current maintenance, license, commercial use, security, compatibility, dependencies, and resource cost.

## 10. Security and privacy

Design for local-first operation and data minimization.

Investigate:
- Secure credential storage on Windows.
- Encryption at rest where appropriate.
- Local API binding and access controls.
- Secrets redaction.
- Data retention and deletion.
- Safe logging.
- Least privilege.
- Dependency and supply-chain security.
- Update integrity.
- Threats from malicious prompts or untrusted connector data.
- Whether any conversation content needs to leave the device.

Do not collect or transmit full prompts/conversation content by default unless the user explicitly enables a feature that requires it and the privacy implications are clear.

## 11. Success measures

Propose measurable success criteria, including:

- Accurate representation of available usage data.
- Forecast quality and calibration.
- Detection of stale or failed integrations.
- Reduced unexpected quota exhaustion.
- Prompt optimization usefulness and intent preservation.
- Dashboard responsiveness.
- Low idle CPU and RAM usage.
- Recovery from failure.
- Automated test reliability and coverage of critical requirements.
- Ease of adding a new connector without redesigning the core.

## 12. Scope boundaries for discovery

Do not assume:
- Antigravity exposes a public quota API.
- Antigravity standalone Chat exposes prompt interception or lifecycle events.
- MCP Apps are supported in the standalone Chat UI.
- A subscription quota maps directly to tokens or API dollars.
- All providers expose conversation/task-level usage.
- A lower token count necessarily means higher productivity.

These are research questions and must be verified.



## Active target-surface scope (Antigravity only)

Active primary ecosystem: **Google Antigravity standalone Chat on Windows only**. The intended companion should work alongside this graphical application. CLI, IDE and API integrations are secondary unless research demonstrates they are necessary for reliable, safe data collection.

**Explicitly excluded from current requirements & MVP:** Claude (Claude Desktop / Claude Code) and OpenAI Codex are deferred to `09_Deferred_Expansion_Charter_Claude_and_Codex.md` and will only be added when the user says: **“Let's look for Claude and Codex as well.”**
