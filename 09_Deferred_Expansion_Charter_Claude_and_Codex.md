# 09 — Deferred Expansion Charter: Claude and Codex

**Status:** Deferred (inactive until explicitly triggered by the user)  
**Activation Phrase:** `“Let's look for Claude and Codex as well.”`  
**Active Scope Until Triggered:** **Google Antigravity standalone Chat on Windows only.**

---

## 1. Purpose

This charter holds all multi-assistant expansion scope for **Claude** and **OpenAI Codex** so that active discovery, requirements, UI/UX design, testing, and MVP delivery remain laser-focused on **Google Antigravity standalone Chat on Windows**.

**Rule:** Do **not** include Claude or Codex in active Phase 0 market research, competitor/UI inventories, requirements, architecture connectors, Stitch mockups, or MVP scope unless and until the user explicitly says:

> **“Let's look for Claude and Codex as well.”**

---

## 2. Deferred Surfaces & Scope

When activated, research and design must treat each product surface distinctly (never merging Chat/Desktop with CLI/IDE):

1. **Claude Surfaces:**
   - **Claude Desktop** (native desktop general assistant experience)
   - **Claude Code UI** (coding agent interface; keep distinct from Claude Desktop and raw CLI)
   - Anthropic API / Claude usage & quota visibility (only if needed for data collection)
2. **OpenAI Codex Surfaces:**
   - **OpenAI Codex app / ChatGPT desktop agent interface** (task management, diffs/review, usage/quota visibility)
   - Keep distinct from Codex CLI and raw OpenAI API
   - Reference leads to re-verify upon activation:
     - `https://chatgpt.com/codex/`
     - `https://chatgpt.com/codex/pricing/`
3. **Cross-Provider Capabilities (Deferred from MVP):**
   - Multi-provider comparative UI inventory and capability matrix
   - Cross-app Universal AI Activity Timeline & multi-provider aggregation (`DASH-009` multi-provider scope)
   - Community research across `r/ClaudeAI`, `r/ClaudeCode`, `r/ChatGPT`, etc.

---

## 3. Activation Protocol (When Triggered)

When the user says **“Let's look for Claude and Codex as well.”**:

1. **Retrieve this charter** (`09_Deferred_Expansion_Charter_Claude_and_Codex.md`) and confirm activation to the user.
2. **Run targeted Phase 0 & Native UI discovery** for Claude Desktop, Claude Code UI, and OpenAI Codex app using the surface-separation and evidence-ledger rules in `00_Product_Manager_Market_Research_and_Discovery.md` and `08_Native_UI_Interface_Research_Focus.md`.
3. **Propose versioned updates** (with an evidence-linked change log) to:
   - `01_Product_Definition_and_Requirements.md` (multi-provider connector & timeline requirements)
   - `02_Antigravity_Discovery_Assignment.md` (multi-provider integration capability matrix)
   - `04_UI_UX_and_Google_Stitch_Workflow.md` (comparative native UI benchmarks & multi-provider views)
   - `08_Native_UI_Interface_Research_Focus.md` (reactivate Surfaces 2 & 3)
4. **Gate Review:** Present the expansion findings and revised requirements to the User and ChatGPT for approval before modifying architecture or implementation.
