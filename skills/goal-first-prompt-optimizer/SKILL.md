---
name: goal-first-prompt-optimizer
description: >-
  Capability C for AI Quota Saver: transforms vague or incomplete task prompts
  into structured, execution-ready prompts while preserving user intent,
  enforcing simple-task bypass, and discovering local skills read-only.
---

# AI Quota Saver — Goal-First Prompt Optimizer

## Behavioural Rules
1. **Simple questions remain simple:** Never trigger repository-wide scans or subagents for self-contained questions (`<= 14` words starting with `what is`, `define`, `explain`, `how do i`).
2. **Preserve user intent & negative constraints:** Never invent requirements or drop explicit `"do not"` constraints.
3. **Read-only skill discovery:** Reuse compatible workspace skills instead of spawning extra agents.
4. **No silent auto-submit:** Always present the structured output for user review before pasting into Antigravity standalone Chat.

## Required Output Format
- **Original Goal**
- **Improved Prompt**
- **Relevant Existing Skills**
- **Suggested Execution Strategy**
- **Efficiency Improvements**
- **Assumptions**
- **Missing Information / Unresolved Questions**
