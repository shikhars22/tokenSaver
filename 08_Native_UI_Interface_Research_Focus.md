# 08 — Native AI Assistant UI and Interface Research Focus

## Purpose and priority

This document defines the native-UI research focus. The **sole active product surface** for current Phase 0 discovery, requirements, and MVP is:

1. **Google Antigravity — standalone Chat application/interface on Windows.**

**Deferred surfaces (excluded until triggered):** Claude Desktop, Claude Code UI, and OpenAI Codex app are **explicitly excluded** from current research, requirements, and MVP. They are governed by `09_Deferred_Expansion_Charter_Claude_and_Codex.md` and will only be activated when the user says: **“Let's look for Claude and Codex as well.”**

The product is not intended to become a CLI-first monitoring utility. CLI, IDE extensions, local logs, app-server interfaces and APIs are secondary research subjects: investigate them only when they materially explain or enable what the user sees and does in the target graphical interfaces.

The user wants to understand and improve the experience of working inside these products—not merely build a generic token counter.

## Research questions: inspect the actual interfaces

For each product and each distinct app/surface, research the following:

- Main navigation, workspace/project selection, conversation list, search and history.
- New conversation/task creation; prompt composer; attachments; model/mode selection.
- Agent run lifecycle: queued, planning, running, waiting for approval/input, tool activity, completed, failed, cancelled.
- Context visibility: context window indicators, files/repository context, memory, compaction, context warnings and what is hidden from the user.
- Usage visibility: quota/credits, session and weekly windows, reset time, token/request counts, model-specific usage, limits and warning states.
- Permission and safety UX: file access, terminal/command approval, network access, MCP/tool permissions, sandboxing, review-before-apply.
- Results and review: changed files, diffs, previews, citations, undo/revert, test results and handoff.
- Parallel tasks/agents, background work, notifications and interruption/resumption.
- Settings, account/plan selection, integrations, extensions, skills, MCP and customization.
- Error handling, rate-limit messages, quota exhaustion, retries, fallback models and recovery.
- Accessibility, keyboard shortcuts, responsive behaviour, themes, density and information hierarchy.
- User confusion, friction, missing affordances, redundant steps and features users wish were present.

For every finding, record the exact product, app/surface, OS, version/date, evidence URL or screenshot/video timestamp, whether directly observed or inferred, and confidence. Never merge Antigravity standalone Chat with its IDE/CLI surfaces. (When Claude/Codex expansion is later triggered via `09_Deferred_Expansion_Charter_Claude_and_Codex.md`, apply the same strict separation between Claude Desktop vs. Claude Code and Codex app vs. Codex CLI.)

## Evidence sources

Prioritize:
1. Official product documentation, release notes, help pages and official walkthroughs.
2. Recent full-length YouTube walkthroughs and hands-on reviews showing the actual UI.
3. Reddit threads and user discussions about real workflows, confusion, missing UI features, quota visibility and reliability.
4. Quora where publicly accessible; document access limitations rather than inventing findings.
5. GitHub issues/discussions and open-source projects that inspect or extend these interfaces.
6. Independent reviews and comparison articles, treated as secondary evidence.

Do not rely on thumbnails or marketing screenshots alone. Watch enough of a video to understand the workflow, record timestamps, and distinguish current UI from old versions. Prefer current, versioned evidence and label historical observations.

## Comparative deliverables

Create:
- An interface inventory for **Google Antigravity standalone Chat on Windows** (keeping IDE/CLI separate; Claude/Codex comparison deferred per `09_Deferred_Expansion_Charter_Claude_and_Codex.md`).
- A screen-by-screen interaction map and task-flow diagrams.
- A capability matrix that distinguishes built-in, partially visible, inaccessible, and unknown information.
- A usage/quota visibility comparison, including the source and reliability of each displayed metric.
- A friction and unmet-needs backlog with evidence, affected user segment, severity and frequency.
- A UI pattern library: useful patterns to adopt, anti-patterns to avoid, and opportunities to improve.
- A screenshot/video evidence catalogue with source, date/version, timestamp and annotations.
- A product opportunity map identifying what AI Usage Guardian could add as an overlay/companion without attempting to replace the native applications.
- A feasibility matrix for companion-widget integration with each native UI: supported extension point, accessibility/UI automation, local data/logs, official APIs, unsupported/private interfaces, manual fallback and maintenance risk.

## Product implications to test—not assume

Test these hypotheses with evidence:
- Users need a unified, at-a-glance view of usage and reset windows while they remain in their chosen AI app.
- Users struggle to understand what activity consumes quota and why.
- Context size/quality and task complexity may be more useful than raw token counts alone.
- People need to know when an agent is working, blocked, waiting for permission, or finished across multiple app windows.
- Users want better task-level attribution and historical comparisons.
- A companion should preserve native app workflows and avoid intrusive prompt interception.
- A prompt optimizer should be available at the point of composition but must not silently rewrite or submit prompts.

Do not treat these hypotheses as validated until supported by research or user interviews.

## Explicit out-of-scope bias

Do not let the research drift into a broad survey of every coding CLI, IDE plugin, agent framework or API gateway, and do not pull in deferred Claude/Codex surfaces unless triggered. These other tools can be listed briefly as adjacent/secondary context only, while primary competitive and UX analysis remains centred on **Google Antigravity standalone Chat on Windows**.

Do not recommend copying proprietary UI, logos, trade dress or protected assets. Extract general interaction principles and create an original visual system.

## Current research leads to verify

These are leads, not endorsements or verified compatibility claims (Codex links are preserved in `09_Deferred_Expansion_Charter_Claude_and_Codex.md` for future activation):
- Agent Workbench (multi-agent GUI concept): https://github.com/cvelasquez/agent-workbench
- AI Usage Hub (local-first usage dashboard; inspect interface and exact supported surfaces): https://github.com/hfatih/ai-usage-hub
- usage (desktop/system-tray quota companion; inspect supported platforms and limitations): https://getusage.app/

Treat official Antigravity docs and direct testing as authoritative; community projects are useful clues, not proof. See the research links above and verify their current state before relying on them.
