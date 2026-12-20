"""Goal-First Prompt Optimizer (Capability C) — no silent submission, simple-task bypass."""

from __future__ import annotations

from ..models import PromptOptimizeRequest, PromptOptimizeResponse
from ..security import redact_secrets

_SIMPLE_PREFIXES = ("what is ", "define ", "how do i ", "explain ", "convert ")


def optimize_prompt(req: PromptOptimizeRequest) -> PromptOptimizeResponse:
    draft = redact_secrets(req.draft_prompt.strip())
    lower = draft.lower()
    word_count = len(draft.split())

    # Simple questions remain simple: never trigger expensive repo-wide analysis
    if word_count <= 14 and any(lower.startswith(p) for p in _SIMPLE_PREFIXES):
        return PromptOptimizeResponse(
            original_goal=draft,
            improved_prompt=draft,
            relevant_skills=[],
            execution_strategy="Direct single-turn answer (simple-task bypass: zero repo scans, zero subagents).",
            efficiency_improvements=[
                "Skipped repository-wide indexing because the question is self-contained.",
                "Kept prompt concise to avoid unnecessary context inflation.",
            ],
            assumptions=["No workspace file edits are requested."],
            missing_information=[],
            simple_task_bypass=True,
        )

    matched_skills = [
        s for s in req.workspace_skills
        if any(kw in lower for kw in ("ui", "design", "test", "uat", "skill", "graph", "doc"))
    ][:3]

    constraints: list[str] = []
    if "do not" in lower or "don't" in lower or "no " in lower:
        constraints.append("Preserve all explicit negative constraints stated in the original prompt.")

    improved = (
        f"Goal: {draft}\n"
        "Scope & Strategy:\n"
        "1. Inspect only the directly relevant module/files first (avoid full-repo scans unless required).\n"
        "2. State assumptions and missing inputs before making edits.\n"
        "3. Run targeted automated tests after changes and report only directly observed results."
    )
    if constraints:
        improved += "\nConstraints:\n- " + "\n- ".join(constraints)

    missing: list[str] = []
    if "/" not in draft and "\\" not in draft and ".py" not in lower and ".ts" not in lower:
        missing.append("Target file path or module name is not specified.")
    if "test" in lower and "pytest" not in lower and "vitest" not in lower:
        missing.append("Preferred test runner or acceptance criteria not specified.")

    return PromptOptimizeResponse(
        original_goal=draft,
        improved_prompt=improved,
        relevant_skills=matched_skills,
        execution_strategy="Targeted file lookup -> incremental edit -> local test verification (no extra subagents).",
        efficiency_improvements=[
            "Scopes context to target files instead of broad repo scans (~40-60% fewer input tokens).",
            "Separates verification criteria upfront to prevent multi-turn rework.",
        ],
        assumptions=["User will review the improved prompt before submitting in Antigravity Chat."],
        missing_information=missing,
        simple_task_bypass=False,
    )
