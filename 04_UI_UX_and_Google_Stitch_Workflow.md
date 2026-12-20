# 04 — UI/UX and Google Stitch Workflow

## Design objective

The application should feel like a polished, professional desktop product: clear, intuitive, visually coherent, responsive, accessible, and fast. Avoid a generic dashboard made of unrelated cards.

Google Stitch is a formal participant in the design workflow. It is not an optional source of inspiration.

## Proposed design workflow

1. Product requirements are reviewed and clarified.
2. Antigravity creates a screen-by-screen design brief with user goals, information hierarchy, content, states, interactions, and responsive behaviour.
3. Google Stitch generates one or more visual alternatives and screen mockups.
4. User and ChatGPT review visual quality, usability, consistency, and information hierarchy.
5. Antigravity evaluates technical feasibility and component implications.
6. Iterate until the user approves the design.
7. Produce design specifications and assets for implementation.

Do not jump directly from a broad product description to coding.

## Screens to explore

- Usage overview.
- Prompt/task estimator.
- Consumption intelligence and trends.
- Activity timeline.
- Recommendations/action centre.
- Integrations and system health.
- Settings/privacy/data controls.
- Compact desktop widget.
- Prompt optimizer interaction.

## Design system requirements

- Consistent design language across dashboard and widget.
- Dark and light themes.
- Clear typography and visual hierarchy.
- Accessible contrast and keyboard navigation.
- Responsive layouts.
- Contextual explanations for quota units and forecasts.
- Explicit measured/estimated/stale/unavailable states.
- Configurable dashboard cards where useful.
- Useful visualizations, not charts for decoration.
- Subtle motion only when it improves comprehension.
- Clear empty, loading, error, and disconnected states.
- Minimal cognitive load.

## Stitch feasibility

Verify how Google Stitch can be used from the user's Antigravity workflow. Documented workflows may target an IDE rather than standalone Chat. Determine whether MCP or another supported integration is available in the user's actual setup. Provide a manual export/import fallback if needed.

## Deliverables

- Screen inventory and navigation model.
- User journeys.
- Wireframes and visual mockups.
- Screen-by-screen interaction specifications.
- Component inventory and design tokens.
- Responsive behaviour.
- Accessibility considerations.
- Error, empty, loading, and disconnected states.
- Approved visual references and implementation handoff notes.

Do not claim a mockup is implemented functionality.



## Primary reference interfaces

The design research must primarily benchmark **Google Antigravity standalone Chat on Windows**. Capture and document its actual graphical workflows before designing the companion widget and dashboard. CLI status lines are not substitutes for native-interface research. Document OS/version/date for every screenshot or video reference. (Benchmarking Claude and Codex interfaces is deferred per `09_Deferred_Expansion_Charter_Claude_and_Codex.md`.)
