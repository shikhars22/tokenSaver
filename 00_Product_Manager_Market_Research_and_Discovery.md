# 00 — Product Manager Market Research & Problem Discovery


## Primary market-research focus: Antigravity standalone Chat graphical interface (Windows)

The active research priority is the actual graphical user experience of **Google Antigravity standalone Chat on Windows**. Do not make this a CLI-first or generic LLM observability study. Separate Antigravity standalone Chat from its IDE/CLI surfaces carefully. Study native navigation, prompt composition, context indicators, quota visibility, agent status, permissions, task review, history, settings, notifications and failure/recovery flows. See `08_Native_UI_Interface_Research_Focus.md` for the detailed research charter and required deliverables.

**Deferred scope:** Claude (Claude Desktop / Claude Code) and OpenAI Codex are **explicitly excluded** from active Phase 0 research, requirements, and MVP. They are preserved in `09_Deferred_Expansion_Charter_Claude_and_Codex.md` and will only be researched when the user says: **“Let's look for Claude and Codex as well.”**

CLI, API, logs and IDE extensions are secondary evidence or possible technical integration mechanisms—not the primary product experience. Market findings and the product opportunity statement must be grounded in Google Antigravity standalone Chat on Windows.

**Product:** AI Usage Guardian (working name)  
**Document status:** Mandatory Phase 0 assignment — execute before revising requirements  
**Research mode:** Discovery only; no implementation, paid subscriptions, or paid APIs  
**Owner:** User / Product Owner  
**Research partners:** Antigravity (research execution), ChatGPT (independent review)

## 1. Why this phase comes first

The current product definition and requirements are a hypothesis based on an initial personal problem: uncertainty around AI subscription quota consumption and unexpected loss of access. That is a useful starting point, not proof of a broad market need.

Do not assume that the product should be a quota dashboard, prompt optimizer, desktop widget, or even a standalone application. Research the problem space first. The research may validate, narrow, reorder, combine, or eliminate features and may change the product's target users, value proposition, platform strategy, business model, or name.

**The requirements document is explicitly provisional until Phase 0 is reviewed.** After research, create a revised requirements baseline (new version) and a change log explaining what changed, why, and what evidence supports each change. Preserve the original baseline for traceability; do not silently overwrite the reasoning behind it.

## 2. Product Manager role and research mindset

Act as a senior product manager conducting early-stage product discovery. Your job is to discover valuable, frequent, painful and underserved problems, not to defend the proposed solution.

Use these principles:
- Start with users, situations, pain points and jobs-to-be-done; do not lead with our feature list.
- Separate observed user statements from your interpretation and product hypotheses.
- Look for both positive and negative evidence. Search for reasons users would not adopt or pay for a tool like this.
- Distinguish an isolated complaint, repeated pattern, emerging trend and validated market need.
- Avoid treating votes, likes, views or comments as representative market-size data.
- Do not invent market size, willingness to pay, customer counts, or competitor capabilities.
- Identify existing products and open-source projects that already solve the problem. A free competitor may be a substitute, a foundation to build on, or evidence that the feature is already commoditized.
- Keep an evidence ledger with source URL, platform, date published (if visible), date accessed, relevant excerpt or concise paraphrase, user segment, problem theme, sentiment, evidence strength and caveats.
- Respect platform terms, robots restrictions, privacy and copyright. Do not scrape behind logins, bypass restrictions, or collect personal information.

## 3. Research questions

### A. Users and segments

Investigate at least these possible segments, but allow research to identify others:
1. Individual developers using AI coding assistants heavily.
2. Vibe coders, solo builders and indie hackers.
3. Technical leads / engineering managers responsible for AI tooling budgets or productivity.
4. AI power users who subscribe to Antigravity and other AI assistants (note: multi-provider Claude/Codex expansion is deferred per `09_Deferred_Expansion_Charter_Claude_and_Codex.md`).
5. Teams / organizations needing governance, observability, privacy and spend controls.
6. Non-developer knowledge workers using subscription-based AI assistants.
7. Developers using API-based LLM applications and agent frameworks.

For each segment, determine: trigger situation, task frequency, current workaround, severity, consequences, decision-maker, data sensitivity, buying behavior, likely platform and adoption barriers.

### B. Problems and jobs-to-be-done

Explore, without presuming these are the only problems:
- Unexpected quota exhaustion, opaque limits, changing limits, reset-window confusion and inability to plan work.
- Inability to see which conversation, task, model or background agent consumed allowance.
- Difficulty comparing subscription quota units, tokens, requests, credits, context usage and actual API spend.
- Fragmented provider dashboards and repeated account switching.
- No trustworthy historical view, forecasting, alerts or workload planning.
- Unclear whether failed requests, retries, tool calls, background activity or agent loops consume quota.
- Prompt/context bloat, repeated instructions, excessive repository scans, unnecessary tool calls and rework.
- Difficulty estimating how much quota a planned task may consume.
- Context-window degradation, long-thread drift, stale context and poor task decomposition.
- Lack of visibility into value received from a subscription (completed tasks, time saved, quality, iteration count).
- Privacy concerns when monitoring local sessions, prompts, logs, credentials or source code.
- Trust, reliability and compatibility problems caused by undocumented provider interfaces.
- Multi-device usage, multiple accounts, work/personal separation and team governance.
- Whether users actually want automatic prompt rewriting or prefer advisory/manual control.

For each problem, capture: user quote/paraphrase, context, frequency signal, impact, current workaround, existing alternatives, unmet need, segment and confidence.

### C. Market and competitor landscape

Research direct and adjacent products, including free/open-source and commercial tools. The initial list is only a seed; discover more:
- Quota / usage dashboards and desktop monitors.
- Token and cost trackers / LLM observability platforms.
- Coding-agent session analytics and productivity tools.
- Prompt libraries, prompt optimizers and context engineering tools.
- Provider-native usage pages and CLI commands.
- Agent orchestration frameworks and telemetry standards.

Seed projects/products to verify rather than assume current status or capabilities:
- onWatch — https://github.com/onllm-dev/onWatch
- TokenTelemetry — https://github.com/VasiHemanth/tokentelemetry
- AI Usage Hub — https://github.com/hfatih/ai-usage-hub
- Antigravity Usage Monitor — https://github.com/yuhuan-dev/antigravity-usage-monitor
- AIUsage — https://github.com/juliantanx/aiusage
- UsageDeck — https://github.com/lamchun1110/UsageDeck
- Quota — https://quota-ai.my/
- UsageAtlas — https://usageatlas.com/
- Token Monitor — https://github.com/Javis603/token-monitor
- Langfuse — https://github.com/langfuse/langfuse
- LiteLLM — https://github.com/BerriAI/litellm
- Helicone — https://github.com/Helicone/helicone

For each meaningful competitor, compare:
- Target user and primary job-to-be-done.
- Platform / OS / integration coverage (especially Windows and Antigravity standalone Chat versus CLI/IDE).
- What is measured versus estimated; quota vs tokens vs API cost.
- Historical analytics, forecasts, alerts, task attribution, productivity outcomes and prompt improvement.
- Local-first / cloud / telemetry / account requirements.
- Pricing, open-source license, restrictions and commercial implications.
- UX strengths, onboarding, reliability, update cadence, support and user complaints.
- Missing capabilities and credible differentiation opportunities.

Do not infer capability from marketing copy alone. Check official docs, release notes, repository source and user reports where possible. Record the date checked.

### D. Community research: Reddit, Quora and other forums

Search relevant communities, including (not limited to):
- Reddit: r/google_antigravity, r/AntigravityGoogle, r/vibecoding, r/PromptEngineering, r/AI_Agents, r/LocalLLaMA, r/developersIndia (and general AI quota discussions; dedicated Claude/Codex research is deferred per `09_Deferred_Expansion_Charter_Claude_and_Codex.md`).
- Quora: relevant questions on AI coding assistant limits, prompt engineering, token usage, AI subscriptions, context windows and agent productivity.
- Hacker News, GitHub Issues/Discussions, product forums, provider community forums and public Discord/forum archives when accessible without login or restriction.

Search for both pain and satisfaction. Include query variations such as:
- "ran out of quota", "usage limit", "weekly reset", "5-hour limit", "credits disappeared", "quota tracker".
- "which task used tokens", "prompt vs tokens", "token usage per conversation", "AI subscription worth it".
- "too much context", "agent wasted tokens", "unnecessary repo scan", "prompt optimizer", "context engineering".
- "privacy local usage tracker", "AI usage dashboard Windows", "Antigravity standalone chat usage".

Quora may block automated access or search indexing. If inaccessible, record that limitation and use public search snippets or accessible alternatives; do not claim a representative Quora review. Do not bypass access controls.

### E. YouTube research and best-practice synthesis

Use YouTube as a source of practical workflows, product demos, user pain, feature requests and education. Research:
- Official provider tutorials and documentation videos.
- Independent developer workflows and case studies.
- Demonstrations of quota dashboards / usage trackers.
- Prompt engineering and context engineering practices.
- Agent workflows that reduce rework, unnecessary context, tool calls and runaway loops.
- Critical reviews comparing assistants and subscriptions.

For each selected video, capture title, creator/channel, publication date, URL, relevant timestamps/chapters, key actionable lessons, claims needing verification, and relevance to product requirements. Prefer primary/official material for technical claims; use creator opinions as qualitative evidence, not universal truth. Do not reproduce full transcripts or large portions of copyrighted content.

Create a curated **YouTube learning playlist / watchlist** with at least 8–12 high-quality videos, grouped into:
1. Prompt engineering fundamentals.
2. Context engineering and context-window management.
3. AI coding-agent workflow and task decomposition.
4. Token/quota economics and usage observability.
5. Testing, evaluation and reliability of AI-generated work.
6. Product/UX examples of monitoring and analytics dashboards.

For every video explain what to watch for and which potential product decision it informs. Include timestamps when available. Evaluate recency and avoid blindly treating a popular video as authoritative.

### F. Market opportunity and positioning

Assess:
- Is this a real standalone product, a feature in an existing tracker, a plugin/skill, a desktop companion, or an internal utility?
- Which user segment has the strongest pain and best initial reach?
- What is the smallest valuable wedge / MVP?
- Which features are table stakes versus differentiators?
- What is defensible if quota dashboards become commoditized or providers add native usage views?
- Would users trust a local-only utility? What permissions and integrations are acceptable?
- Is there evidence of willingness to pay? What free alternatives constrain pricing?
- Potential business models: free/open-source, freemium, one-time purchase, subscription, team license, hosted sync, enterprise governance, paid support/customization. Do not select one without evidence.
- Is there a credible path beyond Antigravity?
- What is the value proposition in one sentence for each promising segment?

Use bottom-up reasoning for any market sizing. State assumptions and confidence. If reliable numbers are unavailable, say so and propose validation rather than inventing TAM/SAM/SOM.

## 4. Required research method and deliverables

Produce these outputs before revising requirements:

1. **Executive research summary** — strongest problems, segments, market signals, opportunities and uncertainties.
2. **User segment / persona hypotheses** — needs, behaviors, triggers, barriers and potential buyers.
3. **Problem inventory and jobs-to-be-done map** — prioritized by severity, frequency, workaround cost and evidence confidence.
4. **Voice-of-customer evidence ledger** — at least 30 distinct public observations where feasible, across at least 3 source types; avoid duplicate reposts. Include direct links and dates. If fewer are available, explain the limitation honestly.
5. **Community sentiment analysis** — Reddit, Quora where accessible, GitHub issues/discussions and other relevant forums; separate themes and counter-evidence.
6. **Competitor landscape and feature matrix** — direct, indirect, free/open-source and commercial alternatives.
7. **YouTube best-practice research pack** — 8–12 videos, timestamped takeaways, and a curated watchlist.
8. **Opportunity / whitespace analysis** — unmet needs supported by evidence, not just missing features.
9. **Positioning options** — at least 3 distinct product directions, with target segment, value proposition, trade-offs and risks.
10. **MVP options and prioritization** — compare possible wedges using a transparent framework (e.g. RICE or impact/confidence/effort); explain assumptions.
11. **Risks and disconfirming evidence** — reasons the product may not be needed, existing tools may be enough, data may be inaccessible, or users may not pay.
12. **Validation plan** — interview guide, lightweight survey questions, prototype tests and measurable hypotheses. Do not contact people or publish surveys without user approval.
13. **Product recommendation** — recommendation, alternatives, rationale, confidence and unresolved decisions.
14. **Requirements change proposal** — specific changes to document 01, including additions, deletions, reprioritization and requirements that should remain explicitly uncommitted.
15. **Updated product brief** — a concise evidence-backed product definition to become the next requirements baseline after user review.

## 5. Research quality and evidence rules

For every claim, classify it as:
- **Verified fact:** confirmed by authoritative source or direct product inspection.
- **Observed community signal:** public user report; not independently verified.
- **Interpretation:** reasoned synthesis from observations.
- **Hypothesis:** proposition to validate.
- **Unknown:** evidence unavailable or conflicting.

Use an evidence strength rating (High / Medium / Low) and explain why. Record source dates and access dates. A Reddit post with many votes is not proof of market demand. A vendor's feature page is not proof that a feature works reliably. A single negative review is not proof of a systemic defect.

Triangulate important findings across at least two independent source types when possible. Include negative evidence and competing interpretations. Avoid false precision in market sizing and sentiment percentages.

## 6. Free research setup: tools and operating constraints

The research must be executable using free access wherever possible:
- Public web search and freely accessible official docs / product pages.
- Public Reddit posts and comments accessible without login.
- Public Quora pages or search snippets only where legitimately accessible.
- Public YouTube videos, descriptions, chapters and transcripts where available.
- GitHub repositories, issues, discussions, releases and license files.
- A local Markdown/CSV evidence ledger.

Do not require paid market-research subscriptions, paid scraping tools, paid APIs, premium datasets, or paid LLM APIs. Use the user's existing Antigravity access only if available and only within its normal subscription allowance; do not run quota-heavy research without first estimating the effort and getting user approval if material. If an access limitation blocks a source, disclose it and use an alternative.

Suggested free workflow:
1. Create a research workspace with `research/`, `evidence/`, `competitors/`, `youtube/`, `decisions/` folders.
2. Maintain `evidence_ledger.csv` with columns: ID, date_accessed, source_type, platform, URL, publication_date, segment, problem_theme, evidence_type, sentiment, excerpt_or_paraphrase, implication, confidence, caveat.
3. Maintain `competitor_matrix.csv` and `youtube_watchlist.csv`.
4. Save short source notes and links; do not bulk-copy transcripts or entire web pages.
5. Deduplicate cross-posted content and note likely promotional/self-authored posts.
6. Use free spreadsheet/Markdown tools and local analysis. No hosted analytics account is required.

## 7. Free copy/paste setup prompt for Antigravity

Paste the following prompt into Antigravity after extracting the package. It is designed to start research without paid services or implementation.

--- BEGIN FREE MARKET RESEARCH PROMPT ---

You are acting as a senior Product Manager conducting Phase 0 market and problem discovery for AI Usage Guardian. Read `00_Product_Manager_Market_Research_and_Discovery.md` first, then read the other package documents only to understand the current hypotheses. The existing requirements are provisional and must not bias your research.

Your mission is to discover what users actually struggle with when using AI assistants and coding agents, how they currently solve those problems, which products already address them, and whether a differentiated product opportunity exists. Research first; do not defend the proposed feature list.

STRICT OPERATING RULES
- Use free, publicly accessible sources and tools only. Do not subscribe, purchase, use paid APIs, or require a paid market-research service.
- Do not install software, clone/run repositories, change settings, modify existing skills, write application code, or consume real AI quota through experiments.
- Do not contact users, post questions, publish surveys, or create accounts without explicit approval.
- Respect robots restrictions, platform terms and privacy. Do not bypass logins or access controls.
- Do not scrape large datasets. Collect a manageable, traceable sample of public evidence and deduplicate it.
- Clearly label verified facts, observed user reports, interpretations, hypotheses and unknowns.
- Never invent citations, market size, competitor features, user counts, willingness to pay or statistics.
- If Quora or any other site is inaccessible, say so and use legitimate public alternatives.
- Preserve the distinction between subscription quota, provider credits, token counts, context-window use, API billing and actual financial cost.
- Treat Antigravity standalone Chat, Antigravity IDE, CLI and extensions as separate integration surfaces unless evidence proves otherwise.

RESEARCH WORK
1. Map target user segments and their jobs-to-be-done.
2. Search Reddit, Quora where accessible, GitHub issues/discussions, Hacker News, public forums, product reviews and YouTube for both complaints and positive experiences.
3. Investigate quota unpredictability, resets, task-level attribution, hidden/background consumption, prompt/context waste, multi-provider fragmentation, forecasting, productivity measurement, privacy and trust.
4. Research direct and adjacent competitors, especially free/open-source products. Inspect official docs, repository code, licenses, tests, releases and user feedback where appropriate; do not clone or execute them.
5. Study 8–12 high-quality YouTube videos on prompt engineering, context engineering, AI coding workflows, token/quota use, evaluation/testing and dashboard UX. Capture URLs, dates, timestamps and actionable lessons.
6. Identify table-stakes capabilities, gaps, underserved segments, adoption barriers and reasons users may not need another tool.
7. Develop at least three credible product-positioning options and compare MVP wedges.
8. Propose user interviews and a validation survey, but do not send them.
9. Recommend how the current product requirements should change. Preserve the original document and prepare a versioned revision proposal with a change log.

DELIVERABLES
Create the 14 outputs listed in section 4 of the research assignment. Use Markdown for reports and CSV for evidence, competitor and video matrices. Keep every important observation traceable to a source URL and access date. Provide a concise executive summary first, then detailed appendices. For each recommendation state evidence, confidence, alternatives, risks and decisions needed from the Product Owner.

WORK IN SMALL REVIEWABLE STAGES
Stage 1: Present a research plan, search strategy, initial source list and proposed evidence schema. Wait for the user's confirmation before extensive research if the scope or quota effort is material.
Stage 2: Research user problems and segments; present findings and counter-evidence.
Stage 3: Research competitors and open-source alternatives; compare actual capabilities.
Stage 4: Curate YouTube best practices and derive product implications.
Stage 5: Synthesize opportunities, positioning, MVP options and validation plan.
Stage 6: Propose revised product requirements and a change log. Do not mark requirements approved.

At the start, confirm which package files you read and summarize the current hypotheses in no more than one page. Then propose Stage 1. Do not start implementation. The Product Owner and ChatGPT must review the findings before requirements are baselined.

--- END FREE MARKET RESEARCH PROMPT ---

## 8. Preliminary research signals (starting hypotheses, not conclusions)

The following are initial leads gathered during preparation of this package on 20 December 2026. Antigravity must independently re-check them and broaden the sample.

| Signal | Initial observation | Product implication to investigate | Evidence |
|---|---|---|---|
| Quota unpredictability | Users report quota exhaustion disrupting work and difficulty planning around reset windows. | Forecasting, reset clarity, freshness and warning quality may matter more than raw token totals. | https://www.reddit.com/r/AntigravityGoogle/comments/1ygm7ho/the_usage_limits_are_a_complete_disaster_how_are/ |
| Hidden quota buckets | Users report that visible short-window usage may not reveal longer weekly constraints. | Show all known quota windows and explicitly identify unavailable limits. | https://www.reddit.com/r/google_antigravity/comments/1txnnns/misleading_usage_advertised/ |
| Prompt/task attribution gap | Users ask to compare prompts with token use and understand usage per task. | Task-level attribution is attractive but may be technically unobservable for subscription quotas. | https://www.reddit.com/r/google_antigravity/comments/1wau6di/best_way_to_see_prompt_vs_tokens_used/ |
| Existing native improvements | Antigravity's own dashboard has been updated with clearer model-group usage and quota explanations. | Native capabilities can reduce the standalone value of basic quota display; track changes continuously. | https://www.reddit.com/r/google_antigravity/comments/1u39h2v/improved_model_usage_dashboard/ |
| Free alternatives exist | Quota and UsageAtlas advertise free/open-source multi-provider usage views; feature depth and data sources vary. | Basic multi-provider quota display may already be table stakes. Differentiate through trustworthy attribution, workflow insight, optimization and privacy. | https://quota-ai.my/ ; https://usageatlas.com/ |
| Context efficiency | Official guidance emphasizes relevant context, progressive disclosure, clear tasks and avoiding unnecessary context/tool overhead. | Prompt optimizer should improve task clarity and context selection, not merely shorten prompts. | https://www.anthropic.com/research/effective-context-engineering-for-ai-agents ; https://github.com/github/docs/blob/main/content/copilot/tutorials/optimize-ai-usage.md |
| Agent workflow practices | Recent Google Cloud video discusses AGENTS.md, DESIGN.md and SKILL.md for repeatable agent context; AWS discusses compress, externalize, select and isolate. | Reusable project instructions and context management may be a product education or coaching feature. | https://www.youtube.com/watch?v=TiH2E2mPZIk ; https://www.youtube.com/watch?v=-q_u6nrVdgo |

**Important:** Quora was not accessible to the initial automated search in this preparation pass. This is an access limitation, not evidence that no relevant Quora discussions exist. The research phase should retry through legitimate public search/indexing or document the limitation.

## 9. Exit criteria and approval gate

Phase 0 is complete only when:
- Required research deliverables exist and evidence is traceable.
- Both positive and negative evidence are represented.
- Competitors and free/open-source substitutes are compared.
- YouTube watchlist and best-practice synthesis are complete.
- Product opportunities and at least three positioning options are presented.
- A recommended target segment and MVP wedge are supported by evidence or clearly marked as hypotheses.
- The requirements change proposal is explicit and traceable.
- The user and ChatGPT have reviewed the findings and agreed which direction to pursue.

**No requirements baseline is approved automatically by completing the research. No implementation is authorized by this document.**
