"""Security hardening: localhost auth, Host/Origin allowlist, server-side RBAC, and secret redaction."""

from __future__ import annotations

import os
import re
import secrets
from collections.abc import Iterable
from pathlib import Path

from fastapi import Header, HTTPException, Request, status
from fastapi.responses import JSONResponse

from .models import Role

# Runtime per-session bearer token (can be overridden via env for tests/tray IPC)
SESSION_TOKEN = os.environ.get("AQS_SESSION_TOKEN") or secrets.token_urlsafe(24)

# Server-side token -> role registry (clients can NEVER self-escalate via headers)
TOKEN_ROLES: dict[str, Role] = {
    SESSION_TOKEN: Role.MEMBER,
}

ALLOWED_HOSTS = {"127.0.0.1", "localhost", "::1", "testserver"}
ALLOWED_ORIGINS = {
    "http://127.0.0.1:5173",
    "http://localhost:5173",
    "http://127.0.0.1:8000",
    "http://localhost:8000",
}

_SECRET_PATTERNS: list[tuple[re.Pattern[str], str]] = [
    (re.compile(r"(Bearer\s+)[A-Za-z0-9._\-]+", re.IGNORECASE), r"\1[REDACTED]"),
    (re.compile(r"\b(gho|ghp|github_pat|sk|AIza)[A-Za-z0-9_\-]{8,}\b"), "[REDACTED]"),
    (re.compile(r"(?i)(api[_-]?key|token|password|secret)\s*[:=]\s*\S+"), r"\1=[REDACTED]"),
]

ROLE_PERMISSIONS: dict[Role, set[str]] = {
    Role.VIEWER: {"read:own", "optimize:prompt"},
    Role.MEMBER: {"read:own", "optimize:prompt", "write:snapshot", "delete:own"},
    Role.ADMIN: {"read:own", "read:team", "optimize:prompt", "write:snapshot", "delete:team", "manage:connectors"},
    Role.AUDITOR: {"read:own", "read:audit"},
}


def write_session_token_file(data_dir: Path) -> None:
    """Write session token for local Windows tray IPC."""
    data_dir.mkdir(parents=True, exist_ok=True)
    token_file = data_dir / ".session_token"
    token_file.write_text(SESSION_TOKEN, encoding="utf-8")


def redact_secrets(text: str) -> str:
    """Scrub API keys, bearer tokens, and secret assignments from strings/logs."""
    if not text:
        return ""
    cleaned = text
    for pattern, replacement in _SECRET_PATTERNS:
        cleaned = pattern.sub(replacement, cleaned)
    return cleaned


def _extract_host(host_header: str) -> str:
    raw = host_header.strip().lower()
    if raw.startswith("["):
        end = raw.find("]")
        return raw[1:end] if end != -1 else raw
    return raw.split(":")[0]


def check_host_and_origin(request: Request) -> JSONResponse | None:
    """Return 403 JSONResponse on missing/untrusted Host or untrusted Origin."""
    host_header = request.headers.get("host")
    if not host_header:
        return JSONResponse({"detail": "Missing Host header"}, status_code=status.HTTP_403_FORBIDDEN)
    host = _extract_host(host_header)
    if host not in ALLOWED_HOSTS:
        return JSONResponse({"detail": "Untrusted Host header"}, status_code=status.HTTP_403_FORBIDDEN)
    origin = request.headers.get("origin")
    if origin and origin not in ALLOWED_ORIGINS:
        return JSONResponse({"detail": "Untrusted Origin header"}, status_code=status.HTTP_403_FORBIDDEN)
    return None


def require_auth(authorization: str | None = Header(default=None)) -> Role:
    """Verify per-session bearer token against server-side role registry."""
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Missing bearer token")
    token = authorization.removeprefix("Bearer ").strip()
    for known_token, role in TOKEN_ROLES.items():
        if secrets.compare_digest(token, known_token):
            return role
    raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid bearer token")


def require_permission(role: Role, permission: str) -> None:
    """Enforce RBAC permission matrix."""
    if permission not in ROLE_PERMISSIONS.get(role, set()):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Role '{role.value}' lacks permission '{permission}'",
        )


def contains_banned_endpoint(source_text: str, banned_terms: Iterable[str] | None = None) -> list[str]:
    """Static guard helper for CI: detect unconditionally prohibited endpoints."""
    terms = banned_terms or ("v1internal", "loadCodeAssist", "retrieveUserQuotaSummary", "DeleteConversation")
    return [t for t in terms if t in source_text]
