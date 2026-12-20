# 02 — Antigravity Discovery Assignment

## Role and objective

Act as a product co-designer, technical researcher, solution architect, and critical reviewer for AI Usage Guardian.

The user wants you to participate actively in shaping the product. Do not behave as a passive code generator. Challenge assumptions, investigate feasibility, identify missing requirements, compare alternatives, and recommend a coherent design.

**This assignment authorizes discovery and documentation only. It does not authorize product implementation.**

Read all files in this package before responding.

## 1. Research Antigravity standalone Chat capabilities

The first integration target is Antigravity standalone Chat on Windows. The user primarily works through the standalone Chat interface rather than the IDE interface, although the IDE is installed.

Investigate current, verifiable capabilities:

- Is there an official API for usage, quota, limits, reset windows, or account consumption?
- Are there supported local logs or diagnostic files?
- Can a local application observe conversation creation or conversation lifecycle events?
- Can a companion inspect a prompt draft before submission?
- Are there supported extension points, hooks, accessibility interfaces, or clipboard workflows?
- Can skills be invoked automatically on new conversations?
- Can skills inspect and transform a draft prompt?
- Does standalone Chat support MCP servers?
- Does it support MCP Apps or embedded UI?
- Are there documented differences between standalone Chat and IDE integrations?
- How are app updates/version changes handled?
- What data is exposed to users, and what is not?

Use official documentation and current upstream sources wherever possible. If something is not documented, say so. Do not treat reverse-engineered or private APIs as safe foundational dependencies.

For each capability, report:
- Verified supported.
- Verified unsupported.
- Plausible but unverified.
- Unknown.
- Evidence/source and date checked.
- Practical implication and fallback.

The user previously reported a rapidly updating Antigravity app and a version around 2.4.0 (possibly 2.40.0); verify the actual current version rather than relying on this recollection.

## 2. Discover installed skills (read-only)

Inspect relevant user-level and project-level Antigravity skills where access is available.

Look for skills related to:
- Prompt engineering.
- Software architecture.
- Product requirements.
- UI/UX design.
- Frontend and backend development.
- Testing and test automation.
- Security.
- Debugging.
- Code review.
- Documentation.

Produce an inventory with:
- Skill name and location.
- Purpose.
- Relevant capabilities.
- Compatibility/conflicts.
- Reuse recommendation.
- Whether it can be composed with the proposed Goal-First Prompt Optimizer.

Do not install, modify, delete, rename, or overwrite skills. Do not spawn more agents. The request is to reuse skills, libraries, repositories, and integrations where appropriate—not to create a large agent hierarchy.

## 3. Architecture alternatives

Develop at least two viable architecture alternatives and compare them.

Consider:
- Local-first desktop app.
- Lightweight tray/widget process.
- Local API/backend.
- Central normalized event model.
- Local database.
- Web dashboard served locally or otherwise.
- MCP server/app where actually supported.
- Separate browser dashboard fallback.
- Integration adapters.
- Background collection and synchronization.

Compare Tauri and Electron if a desktop shell is needed. Consider whether a separate widget process, system-tray interface, or compact always-on-top window is most reliable.

For each alternative, assess:
- Feasibility.
- User experience.
- Windows compatibility.
- Resource consumption.
- Security.
- Maintainability.
- Update resilience.
- Development complexity.
- Cost.
- Testing feasibility.

Recommend one architecture, but explain trade-offs and rejected alternatives.

## 4. Integration capability matrix

For the active MVP integration (**Google Antigravity standalone Chat on Windows**, plus any secondary Antigravity/Gemini/MCP/local-telemetry paths needed to support it; Claude and Codex integrations are deferred per `09_Deferred_Expansion_Charter_Claude_and_Codex.md`), assess:

- Usage collection.
- Quota visibility.
- Prompt detection.
- Conversation history.
- Model identification.
- Cost reporting.
- Agent execution monitoring.
- Prompt modification/submission.
- Official/documented integration path.
- Confidence and limitations.

Do not imply a capability exists merely because an API exists for a different product tier or API billing model.

## 5. Technology and reusable project evaluation

Evaluate the candidates in `01_Product_Definition_and_Requirements.md`.

Also consider current alternatives if they are materially better.

For each, include:
- Purpose.
- Maintenance activity.
- License and commercial-use implications.
- Security posture.
- Compatibility.
- Dependencies.
- Resource footprint.
- Learning/implementation cost.
- Recommendation: Adopt / Evaluate / Reference only / Reject.

Avoid technology accumulation. Recommend the smallest coherent stack that can satisfy the requirements.

## 6. Data model and analytics feasibility

Propose a normalized data model and explain how it handles:
- Usage events.
- Provider-specific quota units.
- Token estimates.
- API cost.
- Conversation/task metadata.
- Timestamps and time zones.
- Duplicate and delayed events.
- Missing data.
- Source provenance.
- Confidence and measurement quality.
- Retention and export.

Explain which metrics can be measured, estimated, inferred, or cannot be obtained.

Design forecast approaches that are honest about limited history and uncertainty. Avoid false precision.

## 7. Prompt optimization feasibility

Investigate how the Goal-First Prompt Optimizer can be delivered as a reusable Antigravity skill.

Address:
- Skill format and invocation mechanism.
- Automatic versus manual invocation.
- New conversation detection.
- Existing skill discovery and reuse.
- Simple-task bypass.
- Prompt intent preservation.
- Structured execution-ready output.
- Evaluation and quality measurement.
- Token/cost overhead introduced by the optimizer itself.

Recommend a practical first version and fallback if automatic invocation is unavailable.

## 8. Required discovery outputs

Produce a structured report containing:

1. Executive summary.
2. Verified Antigravity capability matrix.
3. Standalone Chat versus IDE capability distinctions.
4. Skill inventory and reuse plan.
5. Integration capability matrix.
6. Architecture alternatives and recommendation.
7. Proposed component diagram and data flow.
8. Data model proposal.
9. Technology/library/skill evaluation.
10. Security and privacy assessment.
11. UI/UX implementation feasibility.
12. Automated testing architecture and test strategy (see testing addendum).
13. Risks, dependencies, and mitigations.
14. Open questions requiring user decisions.
15. Recommended phased roadmap.
16. Explicit list of assumptions that must not be treated as facts.

Cite sources with links and dates checked. Prefer official docs and maintained repositories. Be transparent where evidence is unavailable.

## 9. Working method

- Start by reading all package documents.
- Do not code.
- Do not install dependencies.
- Do not modify the user's existing files or skills.
- Do not make changes to application settings.
- Do not expose credentials or private data in the report.
- Use read-only inspection where possible.
- If a test would change settings, consume quota, or alter files, ask first.
- Ask only focused questions that materially affect the architecture.
- Provide recommendations with pros, cons, and rationale.
- Work iteratively: present discovery findings for review before drafting final build-ready specifications.

## 10. Final gate

Do not begin implementation until the user and ChatGPT have reviewed and approved the discovery findings and the complete documentation package.

The desired result is a build-ready specification, not a quick prototype based on guesses.
