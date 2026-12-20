# 07 — Existing Open-Source Product and GitHub Repository Evaluation

**Status:** Mandatory discovery workstream. No adoption, fork, installation, or code reuse is approved yet.

## 1. Objective

Before recommending that AI Usage Guardian be built from scratch, conduct a serious search for existing free/open-source software, GitHub repositories, desktop applications, dashboards, libraries, and reusable components that already satisfy some meaningful portion of the requirements.

The candidate does not need to satisfy 100% of our requirements. We are explicitly willing to customize, extend, replace modules, or combine compatible components.

The preferred outcome is to reuse a sound foundation and build only the missing capabilities.

Do not limit the search to projects with the exact product name "AI usage tracker." Search adjacent categories too:
- AI subscription quota monitors.
- LLM token/cost analytics.
- AI coding-agent observability.
- Local-first usage dashboards.
- Desktop tray widgets.
- Provider quota collectors.
- Agent session/activity viewers.
- Prompt optimization and prompt evaluation tools.
- LLM observability and telemetry platforms.
- Self-hosted AI FinOps dashboards.

## 2. Initial research leads

These repositories were surfaced in preliminary research. They are starting points only. Verify their current code, release activity, feature status, license, security, and compatibility independently.

### A. onWatch
Repository: https://github.com/onllm-dev/onWatch

Initial reported capabilities:
- Multi-provider quota monitoring, including Antigravity.
- Usage history and reset-cycle information.
- Local SQLite storage.
- Lightweight background process.
- Local dashboard and alerts.
- API integration for telemetry ingestion.
- Test command and a `tests` directory are visible in the repository.

Reported license: GNU GPL-3.0.

Investigate:
- Exact Antigravity data source and whether it supports the user's standalone Chat setup or depends on IDE/CLI/local internal interfaces.
- Provider coverage and quota accuracy.
- Whether prompt/conversation/task analytics exist.
- Desktop widget/tray support and Windows packaging.
- Existing tests, their quality, CI, coverage, and reliability.
- Security model, local binding defaults, authentication, credential handling, and telemetry.
- Architecture and extension points.
- GPL-3.0 implications if modified code is distributed or incorporated into a combined product.

### B. TokenTelemetry
Repository: https://github.com/VasiHemanth/tokentelemetry

Initial reported capabilities:
- Local-first multi-agent usage observability.
- Tokens, costs, sessions, projects, tool calls, and traces.
- Support for many coding/agent tools, including Antigravity-related sources.
- Desktop widget.
- Windows installation path.
- Budget/alert features and plan-limit views.
- Python/FastAPI backend and Next.js frontend.

Reported license: MIT.

Investigate:
- Which Antigravity surfaces are supported (CLI, IDE, standalone Chat) and what source data is actually read.
- Which usage and quota metrics are measured versus estimated.
- Whether its local-first/privacy claims match actual implementation and default telemetry settings.
- Widget implementation and Windows reliability.
- Existing automated test coverage and CI quality.
- Data model, parser architecture, and connector extension process.
- Resource footprint on a 16 GB RAM Windows laptop.
- MIT license and third-party dependency/license notices.

### C. AI Usage Hub
Repository: https://github.com/hfatih/ai-usage-hub

Initial reported capabilities:
- Windows-oriented local-first AI subscription usage dashboard.
- Tauri/Rust/React architecture.
- Multiple provider quota views, including Antigravity.
- Local database and desktop UI.
- Local API proxy and account-management functionality.

Reported license: GNU GPL-3.0.

Important reported caveat: repository documentation states that it relies on undocumented local/internal interfaces that may change without notice.

Investigate:
- Exact host application support and whether standalone Antigravity Chat is supported.
- Which integrations use documented versus undocumented interfaces.
- Credential/token storage, encryption, export risks, and local API security.
- Account switching/proxy features and whether AI Usage Guardian needs them.
- Desktop architecture and widget suitability.
- Test suites, CI, security policy, dependency health, and maintenance.
- GPL-3.0 implications and whether its architecture can be reused without adopting its licensing model.

### D. Additional candidates

Also investigate relevant projects discovered during preliminary search, including but not limited to:

- AIUsage: https://github.com/juliantanx/aiusage
- Antigravity Usage Monitor: https://github.com/yuhuan-dev/antigravity-usage-monitor
- AI Quota Tracker: https://github.com/WongYC19/ai-quota-tracker
- AI Usage Tracker: https://github.com/jonax1337/ai-usage-tracker
- AI Usage Dashboard: https://github.com/asreynolds1000/api-costs
- LLM Usage Dashboard: https://github.com/kollinger/llm-usage-dashboard
- Langfuse: https://github.com/langfuse/langfuse
- LiteLLM: https://github.com/BerriAI/litellm
- Helicone: https://github.com/Helicone/helicone

This list is not exhaustive. Search GitHub and other reputable open-source directories for newer or more suitable alternatives. Do not assume all candidates are actively maintained or fully open source.

## 3. Evaluation method

For each serious candidate, inspect the actual repository rather than relying only on its README or marketing website.

Record:

### Product fit
- Which AI Usage Guardian requirements are already satisfied?
- Which are partially satisfied?
- Which are missing?
- Which features are irrelevant or introduce unnecessary complexity?
- Does it support the user's actual Windows + Antigravity standalone Chat workflow?

### Engineering quality
- Architecture and modularity.
- Code quality and maintainability.
- Languages and frameworks.
- Test organization and quality.
- CI workflows.
- Documentation quality.
- Issue and pull-request activity.
- Release frequency and maintainer responsiveness.
- Dependency health.
- Security policy and vulnerability handling.
- Windows compatibility and packaging.
- Performance and memory usage.

### Data and integration correctness
- Exact source of quota/usage information.
- Official APIs versus undocumented/private endpoints.
- Local file parsing versus network polling.
- Credential acquisition and storage.
- Refresh frequency and rate limiting.
- Historical data retention.
- Duplicate/missing/out-of-order event handling.
- Measurement provenance and confidence.
- Whether prompt content or source code is collected.
- Whether telemetry leaves the machine.

### License and commercial suitability
- Exact SPDX license identifier.
- Whether all repository code is covered by that license.
- Third-party assets, dependencies, fonts, icons, and embedded code licenses.
- Obligations if modified and distributed.
- Copyleft implications for a combined or distributed product.
- Whether commercial use is permitted and under what conditions.
- Whether a dependency is actually open source or only source-available.

Do not give legal advice; identify license obligations and flag items requiring legal review.

## 4. Compare four reuse strategies

For every strong candidate, assess four distinct strategies:

1. **Adopt as-is:** Use the project directly, with configuration only.
2. **Fork and customize:** Maintain our own fork with targeted changes.
3. **Reuse selected components:** Reuse compatible modules, connectors, parsers, UI components, or data models, subject to license compatibility.
4. **Reference architecture only:** Learn from its design, but implement our own code.

Also consider combining two or more projects only if the architecture, data models, licenses, and maintenance burden make that sensible.

Do not assume a fork is automatically cheaper. Estimate ongoing merge/rebase effort and the cost of tracking upstream changes.

## 5. Weighted evaluation matrix

Create a transparent comparison with suggested weights. Adjust weights if justified and explain the adjustment.

Evaluate at least:
- Requirement coverage.
- Antigravity standalone Chat compatibility.
- Multi-provider extensibility.
- Desktop widget/Windows fit.
- Local-first privacy.
- Automated testing quality.
- Architecture and code maintainability.
- Security and credential handling.
- Performance/resource usage.
- License/commercial suitability.
- Documentation and community health.
- Ease of customization.
- Long-term upstream maintenance burden.

Use a 1–5 score with evidence and confidence. Do not assign scores based only on feature claims in a README.

## 6. Required deliverables

Produce:

1. A shortlist of the best 5–10 candidates (or fewer if research shows fewer credible projects).
2. A detailed comparison matrix.
3. A feature coverage map against AI Usage Guardian requirements.
4. A license and commercial-use risk assessment.
5. A security and privacy assessment.
6. A testing and code-quality assessment.
7. A Windows/Antigravity compatibility assessment.
8. A reuse strategy recommendation for each candidate.
9. A recommended foundation, if one is genuinely suitable.
10. A gap analysis showing what we would still need to build.
11. An estimated customization effort and maintenance burden.
12. A clear recommendation: build from scratch, adopt, fork, combine, or reuse selected components.

## 7. Safety and discovery boundaries

- Do not install, execute, or build any repository during this discovery phase.
- Do not run install scripts or commands copied from a README.
- Do not import third-party code into the user's project.
- Do not copy code without understanding its license and provenance.
- Do not enter user credentials into third-party software.
- Do not connect the user's real Antigravity account to candidate tools.
- Do not use undocumented interfaces without explicitly identifying the reliability and policy risks.
- Repository inspection must be read-only.
- No implementation is authorized until the user approves the recommendation.

## 8. Decision principle

Do not recommend a from-scratch build simply because it gives us maximum control.

Equally, do not recommend adopting a project just because its feature list looks impressive.

Choose the path that gives us the best balance of:
- Real requirement coverage.
- Reliability.
- Security and privacy.
- Maintainability.
- Customization flexibility.
- Low operating cost.
- Appropriate licensing.
- Long-term independence from fragile integrations.

The user is comfortable extending an existing project and does not require a perfect match. A well-maintained project that solves the core usage/quota monitoring problem and leaves prompt intelligence, deeper analytics, and the custom desktop experience for us to add may be a better foundation than building everything ourselves.
