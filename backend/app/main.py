"""FastAPI local-first backend for AI Quota Saver."""

from __future__ import annotations

import os
from datetime import UTC, datetime
from pathlib import Path
from typing import Annotated

from fastapi import Depends, FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .adapters.agy_cli_adapter import AgyCliAdapter
from .adapters.transcript_adapter import AntigravityTranscriptAdapter
from .models import (
    ConversationRecord,
    DataNature,
    ManualSnapshotRequest,
    PromptOptimizeRequest,
    PromptOptimizeResponse,
    QuotaBucket,
    QuotaOverview,
    Role,
    WhatIfRequest,
    WhatIfResponse,
)
from .security import (
    ALLOWED_ORIGINS,
    SESSION_TOKEN,
    check_host_and_origin,
    require_auth,
    require_permission,
    write_session_token_file,
)
from .services.optimizer import optimize_prompt
from .services.simulator import simulate_workload
from .storage import LocalStorage

DEFAULT_DB_PATH = Path(os.environ.get("AQS_DB_PATH", Path(__file__).resolve().parents[1] / "data" / "aqs_local.db"))
DEFAULT_AGY_ROOT = Path(os.environ.get("AQS_ANTIGRAVITY_ROOT", Path.home() / ".gemini" / "antigravity"))


def create_app(
    db_path: Path | None = None,
    antigravity_root: Path | None = None,
) -> FastAPI:
    app = FastAPI(title="AI Quota Saver API", version="0.3.0")

    app.add_middleware(
        CORSMiddleware,
        allow_origins=list(ALLOWED_ORIGINS),
        allow_credentials=False,
        allow_methods=["GET", "POST", "DELETE", "OPTIONS"],
        allow_headers=["Authorization", "Content-Type"],
    )

    resolved_db = db_path or DEFAULT_DB_PATH
    storage = LocalStorage(resolved_db)
    write_session_token_file(resolved_db.parent)
    transcript_adapter = AntigravityTranscriptAdapter(antigravity_root or DEFAULT_AGY_ROOT)
    agy_adapter = AgyCliAdapter()

    @app.middleware("http")
    async def security_headers_and_host_guard(request: Request, call_next):
        denied = check_host_and_origin(request)
        if denied is not None:
            return denied
        response = await call_next(request)
        response.headers["Content-Security-Policy"] = (
            "default-src 'self'; connect-src 'self' http://127.0.0.1:* http://localhost:*; "
            "img-src 'self' data:; style-src 'self' 'unsafe-inline'; font-src 'self';"
        )
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["X-Frame-Options"] = "DENY"
        return response

    @app.get("/healthz")
    def healthz() -> dict:
        return {"status": "ok", "product": "AI Quota Saver"}

    @app.get("/readyz")
    def readyz() -> dict:
        return {"status": "ready", "db": str(storage.db_path.name)}

    @app.get("/api/v1/session-info")
    def session_info() -> dict:
        return {"auth_required": True, "zero_egress": True}

    @app.get("/api/v1/overview", response_model=QuotaOverview)
    def get_overview(role: Annotated[Role, Depends(require_auth)]) -> QuotaOverview:
        require_permission(role, "read:own")
        coverage = transcript_adapter.sync_to_storage(storage)
        inp, cr, outp = storage.get_token_totals()
        agy_avail, cli_5h, cli_weekly, cli_warn = agy_adapter.fetch_quota_buckets()

        warnings: list[str] = []
        if transcript_adapter.circuit_open and transcript_adapter.last_error:
            warnings.append(transcript_adapter.last_error)

        latest = storage.get_latest_snapshot()
        if cli_5h and cli_weekly:
            five_h, weekly = cli_5h, cli_weekly
            last_sync = datetime.now(UTC).isoformat()
        elif latest:
            five_h = QuotaBucket(
                name="5-Hour Rolling Window",
                remaining_pct=latest["five_hour_remaining_pct"],
                reset_at=latest["five_hour_reset_text"] or "Manual entry",
                data_nature=DataNature(latest["data_nature"]),
                source=latest["source"],
                provenance_badge="Manual Snapshot",
            )
            weekly = QuotaBucket(
                name="7-Day Weekly Ceiling",
                remaining_pct=latest["weekly_remaining_pct"],
                reset_at=latest["weekly_reset_text"] or "Manual entry",
                data_nature=DataNature(latest["data_nature"]),
                source=latest["source"],
                provenance_badge="Manual Snapshot",
            )
            last_sync = latest["recorded_at"]
            if cli_warn:
                warnings.append(cli_warn)
        else:
            five_h = QuotaBucket(name="5-Hour Rolling Window", provenance_badge="Unavailable")
            weekly = QuotaBucket(name="7-Day Weekly Ceiling", provenance_badge="Unavailable")
            last_sync = None
            if cli_warn:
                warnings.append(cli_warn)

        return QuotaOverview(
            five_hour_bucket=five_h,
            weekly_bucket=weekly,
            total_input_tokens=inp,
            total_cache_read_tokens=cr,
            total_output_tokens=outp,
            est_api_equiv_usd=None,
            coverage=coverage,
            adapter_status="circuit_open" if transcript_adapter.circuit_open else "ok",
            circuit_breaker_open=transcript_adapter.circuit_open,
            agy_cli_available=agy_avail,
            last_synced_at=last_sync,
            warnings=warnings,
        )

    @app.get("/api/v1/conversations", response_model=list[ConversationRecord])
    def get_conversations(role: Annotated[Role, Depends(require_auth)]) -> list[ConversationRecord]:
        require_permission(role, "read:own")
        return storage.list_conversations()

    @app.post("/api/v1/snapshot")
    def post_snapshot(req: ManualSnapshotRequest, role: Annotated[Role, Depends(require_auth)]) -> dict:
        require_permission(role, "write:snapshot")
        recorded_at = storage.save_manual_snapshot(req, source="manual_snapshot")
        storage.log_audit("snapshot.write", role.value, f"5h={req.five_hour_remaining_pct}%, 7d={req.weekly_remaining_pct}%")
        return {"status": "saved", "recorded_at": recorded_at}

    @app.post("/api/v1/simulate", response_model=WhatIfResponse)
    def post_simulate(req: WhatIfRequest, role: Annotated[Role, Depends(require_auth)]) -> WhatIfResponse:
        require_permission(role, "read:own")
        return simulate_workload(req)

    @app.post("/api/v1/optimize", response_model=PromptOptimizeResponse)
    def post_optimize(req: PromptOptimizeRequest, role: Annotated[Role, Depends(require_auth)]) -> PromptOptimizeResponse:
        require_permission(role, "optimize:prompt")
        return optimize_prompt(req)

    @app.delete("/api/v1/data")
    def delete_local_data(role: Annotated[Role, Depends(require_auth)]) -> JSONResponse:
        require_permission(role, "delete:own")
        storage.wipe_all_data()
        storage.log_audit("data.wipe", role.value, "User wiped local analytics data")
        return JSONResponse({"status": "wiped"})

    app.state.session_token = SESSION_TOKEN
    return app


app = create_app()
