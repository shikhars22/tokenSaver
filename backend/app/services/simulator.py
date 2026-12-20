"""What-If Workload Simulator (Estimated capacity only — never conflates API $ with AI Pro %)."""

from __future__ import annotations

from ..models import DataNature, WhatIfRequest, WhatIfResponse


def simulate_workload(req: WhatIfRequest) -> WhatIfResponse:
    daily_burn = (
        req.high_thinking_tasks_per_day * 3.8
        + req.standard_prompts_per_day * 0.45
        + req.repo_scans_per_day * 2.5
    )
    if daily_burn <= 0:
        return WhatIfResponse(
            estimated_runway_days=7.0,
            estimated_daily_burn_pct=0.0,
            estimated_remaining_high_tasks=int(req.weekly_remaining_pct / 3.8),
            estimated_remaining_standard_prompts=int(req.weekly_remaining_pct / 0.45),
            data_nature=DataNature.ESTIMATED,
            confidence="low",
            warning="Zero daily workload selected; showing maximum 7-day cycle.",
        )

    runway = round(min(7.0, req.weekly_remaining_pct / daily_burn), 1)
    warning = None
    if runway < 1.5:
        warning = "High risk of weekly ceiling lockout before 5-hour resets recover."

    return WhatIfResponse(
        estimated_runway_days=runway,
        estimated_daily_burn_pct=round(daily_burn, 1),
        estimated_remaining_high_tasks=int(req.weekly_remaining_pct / 3.8),
        estimated_remaining_standard_prompts=int(req.weekly_remaining_pct / 0.45),
        data_nature=DataNature.ESTIMATED,
        confidence="medium",
        warning=warning,
    )
