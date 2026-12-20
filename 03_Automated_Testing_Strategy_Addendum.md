# 03 — Automated Testing Strategy Addendum

**Status:** Mandatory product requirement. Discovery/design only.

## 1. Objective

Automated testing and quality engineering must be designed alongside the application. A feature is not complete merely because it works once on a developer's machine.

The product must have a maintainable automated testing system that validates business logic, integrations, UI workflows, data accuracy, security, performance, recovery, and regression behaviour.

## 2. Testing layers

### 2.1 Unit tests
Test isolated functions, modules, and components:
- Token estimation.
- Quota consumption and remaining quota.
- Reset and rolling-window calculations.
- Usage aggregation.
- Forecasting.
- Prompt quality scoring and transformation.
- Attribution and recommendation logic.
- Cost estimation.
- Date/time-zone handling.
- Validation and normalization.

Include normal, boundary, invalid, missing, and unexpected inputs.

### 2.2 Integration tests
Test:
- Backend/database interaction.
- Connector normalization.
- Collector/storage pipeline.
- MCP communication, if adopted.
- Dashboard/backend APIs.
- Widget/backend communication.
- Background synchronization.
- Configuration and settings.
- Schema migration and historical data compatibility.

### 2.3 End-to-end tests
Automate complete workflows, for example:

1. Simulated usage event is generated.
2. Connector collects it.
3. Event is normalized and validated.
4. Event is stored.
5. Analytics process it.
6. Dashboard updates.
7. Widget updates.
8. Forecast is recalculated.
9. Recommendation is generated.

Also test prompt optimization, integration setup, quota reset, restart, recovery, and user configuration workflows.

### 2.4 UI automation
Test navigation, widget visibility, settings, integration status, charts, filters, search, sorting, loading/empty/error states, responsive layouts, themes, keyboard interactions, and confirmations.

Investigate browser automation and native desktop automation separately. Do not assume Playwright alone can validate every desktop interaction.

### 2.5 Regression testing
Every bug fix should include a regression test reproducing the issue. Maintain a reusable suite for critical calculations, connectors, schema changes, UI workflows, and data processing.

### 2.6 Security testing
Automate checks for:
- Secrets and credentials exposure.
- Unsafe input handling.
- Injection vulnerabilities.
- API access control.
- Local data boundaries.
- Sensitive logging.
- Dependency vulnerabilities.
- Insecure configuration.
- Update and supply-chain risks.

### 2.7 Performance and reliability testing
Measure startup time, idle CPU/RAM, collector overhead, database performance, dashboard rendering, large datasets, sync performance, memory leaks, restart recovery, network loss, connector failure, database errors, and unexpected shutdown recovery.

Use realistic benchmarks for a Windows laptop with 16 GB RAM and no dedicated GPU. Recommend measurable targets after architecture research rather than inventing arbitrary thresholds.

### 2.8 Data accuracy and forecasting
Test:
- Duplicate, missing, delayed, and out-of-order events.
- Invalid timestamps and time zones.
- Daily, weekly, monthly, and rolling quota windows.
- Resets and model-specific limits.
- Measured versus estimated values.
- Subscription units versus tokens versus API cost.
- Incomplete history and malformed provider responses.

Use deterministic synthetic datasets with known expected outcomes.

### 2.9 Prompt optimizer evaluation
Build an evaluation dataset covering simple questions, coding, debugging, research, planning, and complex multi-step tasks.

Assess:
- Intent preservation.
- Constraint preservation.
- Context retention.
- Actionability.
- Acceptance criteria quality.
- Avoidance of invented requirements.
- Avoidance of unnecessary complexity.
- Appropriate skill recommendations.
- Simple-task bypass.
- Efficiency overhead.

Because generated outputs can be non-deterministic, evaluate rubric-based quality, structured assertions, semantic comparisons, and human review. Do not rely only on exact string matching.

## 3. Simulated providers and test fixtures

A simulated AI provider and simulated Antigravity connector are mandatory design considerations.

They must generate repeatable events for:
- Normal usage.
- Usage spikes.
- Different prompt sizes and models.
- Quota exhaustion and reset.
- Missing usage information.
- Delayed and duplicate events.
- Invalid responses.
- Connection interruptions and API errors.
- Version incompatibility.
- Long-running tasks.
- Unexpected application termination.

Investigate mocks, recorded fixtures, synthetic datasets, and sandbox environments. Routine tests must not require real production credentials or consume paid API credits/subscription quota.

## 4. Test case catalogue

Every test case should contain:
- Unique test ID.
- Category and feature/module.
- Description.
- Requirement ID.
- Preconditions.
- Inputs/test data.
- Execution steps.
- Expected result.
- Priority/severity.
- Automation status.
- Actual result and pass/fail status when executed.

Maintain traceability:

**Product requirement → Functional requirement → Test case → Automated implementation → Execution result.**

A dedicated paid test-management tool is not assumed. Evaluate repository-based test definitions and CI reports first.

## 5. Candidate tooling

Evaluate, do not blindly adopt:
- Pytest — Python unit/integration.
- Playwright — browser end-to-end.
- Vitest — frontend unit tests.
- Hypothesis — property-based testing.
- Ruff — Python linting.
- mypy — static typing.
- GitHub Actions — CI.
- OWASP ZAP — web security scanning.
- Locust — load/performance tests.

For each, assess license, commercial use, maintenance, compatibility, complexity, dependencies, resource cost, and alternatives. Recommend the smallest effective stack.

## 6. CI and quality gates

Propose a pipeline with sensible test selection:

- Every commit: formatting/lint/type checks and fast unit tests.
- Pull request: unit, relevant integration, frontend tests, selected end-to-end tests, security/dependency checks.
- Before merge: all mandatory quality gates.
- Nightly/scheduled: broader regression, compatibility, performance, and longer-running suites.
- Before release: full release qualification and documented results.

A failing mandatory test must block the relevant merge/release unless an explicit, documented exception is approved. Do not routinely skip or weaken tests to obtain a green build.

## 7. Development discipline

- New critical business rules require automated tests.
- Bug fixes require regression tests.
- Integrations require isolated tests using simulated responses.
- Significant UI workflows require automated validation.
- Test failures must be investigated.
- Coverage is measured but is not proof of quality by itself.
- Recommend coverage targets by component, prioritizing critical calculations and data processing.
- Evaluate test-driven development where appropriate.

## 8. Initial test case examples

These are illustrative requirements for the discovery catalogue; expand them into executable specifications later.

| ID | Scenario | Expected result | Priority |
|---|---|---|---|
| UAG-QUOTA-001 | Calculate remaining quota from known total and consumption | Exact expected remaining amount | Critical |
| UAG-QUOTA-002 | Apply quota reset at configured boundary | New window is used; prior window retained in history | Critical |
| UAG-QUOTA-003 | Receive duplicate usage event | Event is not double-counted | Critical |
| UAG-QUOTA-004 | Receive out-of-order usage events | Aggregate remains correct | High |
| UAG-FORECAST-001 | Forecast using known synthetic history | Result matches defined expected tolerance | Critical |
| UAG-FORECAST-002 | Insufficient historical data | Forecast is withheld or clearly marked low confidence | High |
| UAG-DATA-001 | Provider omits usage field | Missing value is not silently converted to zero | Critical |
| UAG-DATA-002 | Provider timestamp has another time zone | Correct normalized instant and display time | High |
| UAG-CONN-001 | Connector becomes unavailable | UI shows disconnected/stale state and last successful sync | Critical |
| UAG-CONN-002 | Connector returns malformed response | Safe error; no corrupted usage record | Critical |
| UAG-PROMPT-001 | Optimize prompt with explicit constraints | All explicit constraints are preserved | Critical |
| UAG-PROMPT-002 | Optimize a simple factual question | No unnecessary complex workflow is added | Medium |
| UAG-PROMPT-003 | Prompt lacks essential detail | Optimizer flags ambiguity instead of inventing facts | High |
| UAG-UI-001 | Dashboard has no usage records | Helpful empty state; no misleading zero-usage claim | High |
| UAG-UI-002 | User changes date range | Charts and totals update consistently | High |
| UAG-REC-001 | Application restarts after stored events | Data persists and aggregates correctly | Critical |
| UAG-REC-002 | Database temporarily unavailable | Error is handled; app does not silently lose data | Critical |
| UAG-PERF-001 | Load representative large history | Agreed response-time and memory targets are met | High |
| UAG-SEC-001 | Secret-like value appears in logs | Secret is redacted | Critical |
| UAG-REG-001 | Forecast code changes | Quota and reset regression suite remains green | Critical |

## 9. Required deliverables

Produce:
1. Automated Testing Strategy.
2. Expanded Automated Test Case Catalogue.
3. Testing Technology Evaluation.
4. Test Environment and Simulation Design.
5. CI/CD and Quality Gate Specification.
6. Requirements Traceability Matrix.
7. Testing Risks and Open Questions.

Do not implement or install any test infrastructure during discovery.
