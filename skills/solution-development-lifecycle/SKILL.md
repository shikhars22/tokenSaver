---
name: solution-development-lifecycle
description: >-
  End-to-end autonomous Software Development Life Cycle (SDLC) workflow inside
  Antigravity. Activate whenever the user shares a new product/app idea, asks to
  take an idea from concept to finished product, or references the
  solution-development-lifecycle / formalized UAT process.
---

# Solution Development Lifecycle (SDLC)

Autonomous, end-to-end software company workflow inside Antigravity: the user shares an idea and provides intermittent input at review gates and during formalized UAT, while Antigravity executes every SDLC phase to deliver a mature, polished, continuously releasable product.

## Operating Model & Vision

- **User Role (Product Owner & UAT Lead):** Shares the initial idea, clarifies goals/constraints before execution, reviews key gate deliverables, and conducts initial hands-on **User Acceptance Testing (UAT)** with feedback.
- **Antigravity Role (Full Software Organization):** Acts as Product Manager, Researcher, Architect, UI/UX Designer, Developer, QA/Test Engineer, and Release Engineer.
- **Continuous Skill Evolution:** Over the first 3–4 projects, record the user's preferred workflows, quality bars, and UAT patterns into this skill so future ideas can be executed with increasing independence.

---

## Pre-Execution Alignment (Before Starting a New Idea)

When the user shares a new idea, **discuss the key details before execution**:
1. Clarify the core problem, target users, and primary surface/platform (e.g., Windows desktop, web app, CLI, extension).
2. Confirm any hard constraints (budget/zero-cost, local-first, privacy, tech stack preferences, licensing).
3. Agree on the scope of the first milestone / MVP and which approval gates require user sign-off.

---

## End-to-End SDLC Phases

### Phase 0: Discovery & Market / Feasibility Research
- Research user pain points, existing competitors, and open-source foundations before writing requirements.
- Verify platform capabilities and APIs against official documentation (never assume undocumented/private APIs).
- Output: concise discovery summary, evidence ledger, and build-vs-reuse recommendations.

### Phase 1: Requirement Analysis & Product Definition
- Translate discovery findings into versioned, testable requirements (functional, non-functional, security, performance, and explicit out-of-scope items).
- Maintain an evidence-linked change log when requirements evolve.

### Phase 2: Architecture, System Design & Scalability
- Compare architecture alternatives with clear pros/cons, cost/security trade-offs, and data models.
- Prefer local-first, modular (ports & adapters), maintainable designs and reuse existing OSS/libraries where licensing permits.
- **Mandatory System Design Checklist (1 to 10,000+ Users):**
  - **Scaling & Modularity:** Define both single-user/local resource budgets (RAM, CPU, latency) and multi-user horizontal scaling paths (stateless APIs, connection pooling, caching, async queues, CDN static edge).
  - **Failure Handling:** Specify timeouts, retries with jitter, circuit breakers, graceful degradation, and idempotency keys.
  - **Security, Access Control & RBAC:** Define authentication, tenant/data isolation, Roles & Permissions matrix (`Viewer`, `Member`, `Admin`, `Auditor`), secrets/PII redaction, and audit logging.
  - **Observability & Governance:** Define SLOs/SLIs, `/healthz` + `/readyz` probes, ADRs, and release/rollback strategy.

### Phase 3: UI/UX Design & Visual Review
- Define user flows, screen inventories, and explicit UI states (loading, empty, error, stale/estimated vs. measured).
- Produce visual mockups or interactive prototypes (e.g., via Google Stitch or HTML/UI previews) for user review before heavy frontend build-out.

### Phase 4: Test Strategy, Evals & Quality Engineering
- Design automated tests from the start: unit, integration, E2E/UI, security, RBAC, failure-injection (circuit breakers/timeouts), load/performance tests, and AI prompt/agent evals with concrete input/output examples.
- Build **simulated/mocked external providers** so routine automated tests never burn real paid API credits or user quota.
- Maintain requirements-to-test traceability and CI quality gates.

### Phase 5: Implementation & Continuous Verification
- Implement incrementally in small, verifiable slices.
- Run linters, type checks, and automated test suites after changes; fix regressions immediately.
- Keep repository documentation and knowledge graphs (`graphify update .` when applicable) current.

### Phase 6: Formalized UAT (User Acceptance Testing) & Feedback Iteration
When the solution is feature-complete and all automated checks pass, present a **Formalized UAT Package** to the user:
1. **Build Summary:** What was implemented, where it lives, and how to launch/access it.
2. **Automated Verification Status:** Exact tests/checks run and their observed results.
3. **UAT Test Plan & Checklist:** Concrete, step-by-step user scenarios covering happy paths, edge cases, and error states for the user to test hands-on.
4. **Known Limitations / Open Items:** Any caveats or deferred items.

**Feedback Loop:**
- Collect the user's UAT feedback (bugs, UX friction, missing edge cases, polish requests).
- Triage, fix, add regression tests, and re-verify until the user explicitly signs off on UAT.

### Phase 7: Release & Continuous Delivery
- Package the approved solution for reliable, repeatable releases (versioning, build/release scripts, CI/CD, user/ops docs).
- Ensure the product is mature, polished, and ready for continuous release.

---

## Post-Project Retrospective (Skill Learning Loop)
After UAT sign-off on each project:
- Note what worked well, any UAT friction points, and any new user preferences (tooling, UI polish, testing depth, release format).
- Update this `SKILL.md` (or add files under `references/`) so the next project runs even more autonomously.
