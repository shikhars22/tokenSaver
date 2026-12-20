"""Domain models for AI Quota Saver with strict provenance and unit separation."""

from __future__ import annotations

from enum import Enum
from typing import Literal

from pydantic import BaseModel, Field


class DataNature(str, Enum):
    MEASURED = "measured"
    ESTIMATED = "estimated"
    STALE = "stale"
    UNAVAILABLE = "unavailable"


class Role(str, Enum):
    VIEWER = "viewer"
    MEMBER = "member"
    ADMIN = "admin"
    AUDITOR = "auditor"


class CoverageInfo(BaseModel):
    covered_conversations: int = 0
    total_conversations: int = 0
    coverage_pct: float = 0.0
    denominator_label: str = "conversations/*.db + *.pb"
    display_text: str = "Coverage: 0 / 0 conversations (0.0%)"
    source_attribution: str = "App + IDE combined — unattributed"


class QuotaBucket(BaseModel):
    name: str
    remaining_pct: float | None = None
    reset_at: str | None = None
    data_nature: DataNature = DataNature.UNAVAILABLE
    source: str = "unavailable"
    provenance_badge: str = "Unavailable"


class QuotaOverview(BaseModel):
    product_name: str = "AI Quota Saver"
    active_target: str = "Google Antigravity standalone Chat (Windows)"
    five_hour_bucket: QuotaBucket
    weekly_bucket: QuotaBucket
    total_input_tokens: int = 0
    total_cache_read_tokens: int = 0
    total_output_tokens: int = 0
    est_api_equiv_usd: float | None = None  # Quarantined: never conflated with AI Pro %
    coverage: CoverageInfo
    adapter_status: str = "ok"
    circuit_breaker_open: bool = False
    agy_cli_available: bool = False
    last_synced_at: str | None = None
    warnings: list[str] = Field(default_factory=list)


class ConversationRecord(BaseModel):
    conversation_id: str
    title_sanitized: str
    model: str
    input_tokens: int = 0
    cache_read_tokens: int = 0
    output_tokens: int = 0
    step_count: int = 0
    last_updated: str | None = None
    data_nature: DataNature = DataNature.MEASURED
    provenance_badge: str = "Internal / Unverified"
    source_attribution: str = "App + IDE combined — unattributed"


class ManualSnapshotRequest(BaseModel):
    five_hour_remaining_pct: float = Field(..., ge=0.0, le=100.0)
    five_hour_reset_text: str | None = Field(default=None, max_length=64)
    weekly_remaining_pct: float = Field(..., ge=0.0, le=100.0)
    weekly_reset_text: str | None = Field(default=None, max_length=64)


class WhatIfRequest(BaseModel):
    high_thinking_tasks_per_day: int = Field(4, ge=0, le=50)
    standard_prompts_per_day: int = Field(18, ge=0, le=200)
    repo_scans_per_day: int = Field(1, ge=0, le=20)
    weekly_remaining_pct: float = Field(29.0, ge=0.0, le=100.0)


class WhatIfResponse(BaseModel):
    estimated_runway_days: float
    estimated_daily_burn_pct: float
    estimated_remaining_high_tasks: int
    estimated_remaining_standard_prompts: int
    data_nature: DataNature = DataNature.ESTIMATED
    confidence: Literal["low", "medium"] = "medium"
    warning: str | None = None


class PromptOptimizeRequest(BaseModel):
    draft_prompt: str = Field(..., min_length=1, max_length=8000)
    workspace_skills: list[str] = Field(default_factory=list)


class PromptOptimizeResponse(BaseModel):
    original_goal: str
    improved_prompt: str
    relevant_skills: list[str]
    execution_strategy: str
    efficiency_improvements: list[str]
    assumptions: list[str]
    missing_information: list[str]
    simple_task_bypass: bool = False
