---
name: project-skill-placement
description: >-
  Automatically store newly created project skills inside a `skills/` subfolder
  of the active project's own repository directory (with an optional mirror in
  `.agents/skills/`), so cloning or downloading a single project repository
  includes all of its relevant skills.
---

# Project Skill Placement

Whenever the user asks to create a new skill for a project:

1. **Identify the active project directory** (the repository folder where the project is developed, e.g., `tokenSaver`, `workLog-postGenerator`, `homeOps`).
2. **Create a `skills/` subfolder** inside that project directory if it does not already exist.
3. **Write the canonical skill** at `<project-dir>/skills/<skill-name>/SKILL.md` (plus any `scripts/`, `references/`, or `resources/` needed).
4. **Optionally mirror** the skill to `c:\Users\shikh\Downloads\code\gitHub\.agents\skills\<skill-name>\SKILL.md` (or `~/.gemini/`) so Antigravity discovers it across the workspace—never as a replacement for the project's own `skills/` folder.
5. **Verify on disk** that `<project-dir>/skills/<skill-name>/SKILL.md` exists before confirming completion.
