"""Automated backend test suite, security checks, and Prompt Optimizer evals."""

from __future__ import annotations

import json
import socket
import sys
from pathlib import Path

import pytest
from fastapi.testclient import TestClient

from app.main import create_app
from app.models import Role
from app.security import (
    SESSION_TOKEN,
    TOKEN_ROLES,
    contains_banned_endpoint,
    redact_secrets,
)

VIEWER_TOKEN = "test-viewer-only-token"
TOKEN_ROLES[VIEWER_TOKEN] = Role.VIEWER


@pytest.fixture()
def client_and_dirs(tmp_path: Path):
    agy_root = tmp_path / "antigravity"
    conv_dir = agy_root / "conversations"
    brain_dir = agy_root / "brain" / "conv-001" / ".system_generated" / "logs"
    conv_dir.mkdir(parents=True)
    brain_dir.mkdir(parents=True)

    (conv_dir / "conv-001.db").write_bytes(b"")
    (conv_dir / "conv-002.pb").write_bytes(b"")

    transcript_lines = [
        json.dumps(
            {
                "type": "PLANNER_RESPONSE",
                "step_index": 1,
                "model": "gemini-4-hydrogen-medium",
                "input_tokens": 1200,
                "cache_read_tokens": 400,
                "output_tokens": 300,
                "created_at": "2026-12-20T10:00:00Z",
            }
        ),
        json.dumps(
            {
                "type": "PLANNER_RESPONSE",
                "step_index": 2,
                "model": "gemini-4-hydrogen-medium",
                "input_tokens": 800,
                "cache_read_tokens": 200,
                "output_tokens": 150,
                "created_at": "2026-12-20T10:05:00Z",
            }
        ),
    ]
    (brain_dir / "transcript.jsonl").write_text("\n".join(transcript_lines), encoding="utf-8")

    db_path = tmp_path / "aqs_test.db"
    app = create_app(db_path=db_path, antigravity_root=agy_root)
    return TestClient(app), agy_root, brain_dir


def _auth_headers(token: str = SESSION_TOKEN) -> dict[str, str]:
    return {"Authorization": f"Bearer {token}"}


def test_health_auth_and_host_guard(client_and_dirs):
    client, _, _ = client_and_dirs
    assert client.get("/healthz").status_code == 200
    assert client.get("/api/v1/overview").status_code == 401
    assert client.get("/healthz", headers={"Host": "evil.example.com"}).status_code == 403
    assert client.get("/healthz", headers={"Host": "[::1]:8000"}).status_code == 200


def test_rbac_viewer_cannot_delete_or_escalate_via_header(client_and_dirs):
    client, _, _ = client_and_dirs
    # Even if a viewer tries to pass X-AQS-Role: admin, server-side TOKEN_ROLES enforces VIEWER
    headers = {"Authorization": f"Bearer {VIEWER_TOKEN}", "X-AQS-Role": "admin"}
    assert client.delete("/api/v1/data", headers=headers).status_code == 403
    assert (
        client.post(
            "/api/v1/snapshot",
            headers=headers,
            json={"five_hour_remaining_pct": 68, "weekly_remaining_pct": 29},
        ).status_code
        == 403
    )


def test_overview_coverage_and_idempotent_ingestion(client_and_dirs):
    client, _, _ = client_and_dirs
    r1 = client.get("/api/v1/overview", headers=_auth_headers()).json()
    r2 = client.get("/api/v1/overview", headers=_auth_headers()).json()
    assert r1["total_input_tokens"] == 2000
    assert r2["total_input_tokens"] == 2000
    assert r1["coverage"]["covered_conversations"] == 1
    assert r1["coverage"]["total_conversations"] == 2
    assert r1["coverage"]["coverage_pct"] == 50.0
    assert r1["coverage"]["source_attribution"] == "App + IDE combined — unattributed"
    assert r1["est_api_equiv_usd"] is None


def test_manual_snapshot_and_wipe(client_and_dirs):
    client, _, _ = client_and_dirs
    res = client.post(
        "/api/v1/snapshot",
        headers=_auth_headers(),
        json={
            "five_hour_remaining_pct": 72.5,
            "five_hour_reset_text": "2h 10m",
            "weekly_remaining_pct": 34.0,
            "weekly_reset_text": "3d 12h",
        },
    )
    assert res.status_code == 200
    ov = client.get("/api/v1/overview", headers=_auth_headers()).json()
    assert ov["five_hour_bucket"]["remaining_pct"] == 72.5
    assert ov["weekly_bucket"]["remaining_pct"] == 34.0

    wipe = client.delete("/api/v1/data", headers=_auth_headers())
    assert wipe.status_code == 200
    ov2 = client.get("/api/v1/overview", headers=_auth_headers()).json()
    assert ov2["five_hour_bucket"]["remaining_pct"] is None


def test_schema_drift_circuit_breaker(client_and_dirs):
    client, _, brain_dir = client_and_dirs
    (brain_dir / "transcript.jsonl").write_text(
        json.dumps({"type": "PLANNER_RESPONSE", "step_index": 99}),
        encoding="utf-8",
    )
    ov = client.get("/api/v1/overview", headers=_auth_headers()).json()
    assert ov["circuit_breaker_open"] is True
    assert ov["adapter_status"] == "circuit_open"
    assert any("Schema drift detected" in w for w in ov["warnings"])


def test_secret_redaction_and_zero_non_loopback_egress(client_and_dirs, monkeypatch):
    client, _, _ = client_and_dirs
    scrubbed = redact_secrets("Bearer my_secret_token_xyz and gho_1234567890abcdef")
    assert "my_secret_token_xyz" not in scrubbed
    assert "gho_1234567890abcdef" not in scrubbed
    assert "[REDACTED]" in scrubbed

    orig_create = socket.create_connection

    def guarded_connect(address, *args, **kwargs):
        host = address[0]
        if host not in ("127.0.0.1", "::1", "localhost"):
            raise AssertionError(f"Non-loopback egress attempted: {host}")
        return orig_create(address, *args, **kwargs)

    monkeypatch.setattr(socket, "create_connection", guarded_connect)
    assert client.get("/api/v1/overview", headers=_auth_headers()).status_code == 200


def test_tray_widget_loopback_validation():
    repo_root = Path(__file__).resolve().parents[2]
    sys.path.insert(0, str(repo_root / "tray_widget"))
    import tray_app

    assert tray_app._validate_loopback_url("http://127.0.0.1:8000", "http://127.0.0.1:8000") == "http://127.0.0.1:8000"
    assert tray_app._validate_loopback_url("https://evil.com/steal", "http://127.0.0.1:8000") == "http://127.0.0.1:8000"
    assert tray_app._validate_loopback_url("file:///C:/Windows/calc.exe", "http://127.0.0.1:5173") == "http://127.0.0.1:5173"


def test_prompt_optimizer_eval_suite(client_and_dirs):
    client, _, _ = client_and_dirs
    r1 = client.post(
        "/api/v1/optimize",
        headers=_auth_headers(),
        json={"draft_prompt": "What is the default port for FastAPI?"},
    ).json()
    assert r1["simple_task_bypass"] is True

    r2 = client.post(
        "/api/v1/optimize",
        headers=_auth_headers(),
        json={
            "draft_prompt": "Build a Windows tray widget in Python, do not use Electron.",
            "workspace_skills": ["tactile-industrial-ui", "solution-development-lifecycle"],
        },
    ).json()
    assert r2["simple_task_bypass"] is False
    assert "negative constraints" in r2["improved_prompt"].lower()
    assert len(r2["missing_information"]) >= 1


def test_static_guard_no_banned_endpoints():
    repo_root = Path(__file__).resolve().parents[2]
    scan_dirs = [repo_root / "backend" / "app", repo_root / "frontend" / "src", repo_root / "tray_widget"]
    for scan_dir in scan_dirs:
        for src_file in scan_dir.rglob("*"):
            if not src_file.is_file() or src_file.suffix not in (".py", ".ts", ".tsx"):
                continue
            if src_file.name == "security.py":
                continue
            hits = contains_banned_endpoint(src_file.read_text(encoding="utf-8"))
            assert hits == [], f"Banned endpoint terms {hits} found in {src_file}"
