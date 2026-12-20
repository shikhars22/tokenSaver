"""Local SQLite WAL storage for AI Quota Saver with proper connection closing."""

from __future__ import annotations

import sqlite3
from collections.abc import Iterator
from contextlib import closing, contextmanager
from datetime import UTC, datetime
from pathlib import Path

from .models import ConversationRecord, DataNature, ManualSnapshotRequest
from .security import redact_secrets


class LocalStorage:
    """Thread-safe SQLite WAL store for snapshots, redacted token events, and audit logs."""

    def __init__(self, db_path: Path) -> None:
        self.db_path = db_path
        self.db_path.parent.mkdir(parents=True, exist_ok=True)
        self._init_schema()

    @contextmanager
    def _connect(self) -> Iterator[sqlite3.Connection]:
        with closing(sqlite3.connect(self.db_path, timeout=5.0)) as conn:
            conn.row_factory = sqlite3.Row
            conn.execute("PRAGMA foreign_keys=ON;")
            try:
                yield conn
                conn.commit()
            except Exception:
                conn.rollback()
                raise

    def _init_schema(self) -> None:
        with self._connect() as conn:
            conn.execute("PRAGMA journal_mode=WAL;")
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS quota_snapshots (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    source TEXT NOT NULL,
                    five_hour_remaining_pct REAL,
                    five_hour_reset_text TEXT,
                    weekly_remaining_pct REAL,
                    weekly_reset_text TEXT,
                    data_nature TEXT NOT NULL,
                    recorded_at TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS usage_steps (
                    conversation_id TEXT NOT NULL,
                    step_index INTEGER NOT NULL,
                    model TEXT NOT NULL,
                    input_tokens INTEGER NOT NULL DEFAULT 0,
                    cache_read_tokens INTEGER NOT NULL DEFAULT 0,
                    output_tokens INTEGER NOT NULL DEFAULT 0,
                    created_at TEXT,
                    PRIMARY KEY (conversation_id, step_index)
                );

                CREATE TABLE IF NOT EXISTS conversation_meta (
                    conversation_id TEXT PRIMARY KEY,
                    title_sanitized TEXT NOT NULL,
                    source_attribution TEXT NOT NULL,
                    last_updated TEXT
                );

                CREATE TABLE IF NOT EXISTS est_api_equiv_records (
                    conversation_id TEXT PRIMARY KEY,
                    est_api_equiv_usd REAL NOT NULL,
                    computed_at TEXT NOT NULL
                );

                CREATE TABLE IF NOT EXISTS audit_logs (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    action TEXT NOT NULL,
                    role TEXT NOT NULL,
                    detail TEXT NOT NULL,
                    created_at TEXT NOT NULL
                );
                """
            )

    def save_manual_snapshot(self, req: ManualSnapshotRequest, source: str = "manual_snapshot") -> str:
        now = datetime.now(UTC).isoformat()
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO quota_snapshots
                (source, five_hour_remaining_pct, five_hour_reset_text, weekly_remaining_pct, weekly_reset_text, data_nature, recorded_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    source,
                    req.five_hour_remaining_pct,
                    redact_secrets(req.five_hour_reset_text or ""),
                    req.weekly_remaining_pct,
                    redact_secrets(req.weekly_reset_text or ""),
                    DataNature.MEASURED.value if source == "agy_cli" else DataNature.ESTIMATED.value,
                    now,
                ),
            )
        return now

    def get_latest_snapshot(self) -> dict | None:
        with self._connect() as conn:
            row = conn.execute("SELECT * FROM quota_snapshots ORDER BY id DESC LIMIT 1").fetchone()
            return dict(row) if row else None

    def upsert_usage_steps_batch(self, rows: list[tuple]) -> None:
        if not rows:
            return
        with self._connect() as conn:
            conn.executemany(
                """
                INSERT INTO usage_steps
                (conversation_id, step_index, model, input_tokens, cache_read_tokens, output_tokens, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(conversation_id, step_index) DO UPDATE SET
                    model=excluded.model,
                    input_tokens=excluded.input_tokens,
                    cache_read_tokens=excluded.cache_read_tokens,
                    output_tokens=excluded.output_tokens,
                    created_at=excluded.created_at
                """,
                rows,
            )

    def upsert_conversation_meta(
        self,
        conversation_id: str,
        title_sanitized: str,
        source_attribution: str = "App + IDE combined — unattributed",
        last_updated: str | None = None,
    ) -> None:
        clean_title = redact_secrets(title_sanitized)[:120]
        with self._connect() as conn:
            conn.execute(
                """
                INSERT INTO conversation_meta (conversation_id, title_sanitized, source_attribution, last_updated)
                VALUES (?, ?, ?, ?)
                ON CONFLICT(conversation_id) DO UPDATE SET
                    title_sanitized=excluded.title_sanitized,
                    source_attribution=excluded.source_attribution,
                    last_updated=excluded.last_updated
                """,
                (conversation_id, clean_title, source_attribution, last_updated),
            )

    def get_token_totals(self) -> tuple[int, int, int]:
        with self._connect() as conn:
            row = conn.execute(
                """
                SELECT
                    COALESCE(SUM(input_tokens), 0) AS inp,
                    COALESCE(SUM(cache_read_tokens), 0) AS cr,
                    COALESCE(SUM(output_tokens), 0) AS outp
                FROM usage_steps
                """
            ).fetchone()
            return int(row["inp"]), int(row["cr"]), int(row["outp"])

    def list_conversations(self, limit: int = 50) -> list[ConversationRecord]:
        with self._connect() as conn:
            rows = conn.execute(
                """
                SELECT
                    u.conversation_id,
                    COALESCE(m.title_sanitized, u.conversation_id) AS title_sanitized,
                    MAX(u.model) AS model,
                    SUM(u.input_tokens) AS input_tokens,
                    SUM(u.cache_read_tokens) AS cache_read_tokens,
                    SUM(u.output_tokens) AS output_tokens,
                    COUNT(*) AS step_count,
                    MAX(u.created_at) AS last_updated,
                    COALESCE(m.source_attribution, 'App + IDE combined — unattributed') AS source_attribution
                FROM usage_steps u
                LEFT JOIN conversation_meta m ON m.conversation_id = u.conversation_id
                GROUP BY u.conversation_id
                ORDER BY last_updated DESC
                LIMIT ?
                """,
                (limit,),
            ).fetchall()
            return [
                ConversationRecord(
                    conversation_id=r["conversation_id"],
                    title_sanitized=r["title_sanitized"],
                    model=r["model"],
                    input_tokens=int(r["input_tokens"] or 0),
                    cache_read_tokens=int(r["cache_read_tokens"] or 0),
                    output_tokens=int(r["output_tokens"] or 0),
                    step_count=int(r["step_count"] or 0),
                    last_updated=r["last_updated"],
                    data_nature=DataNature.MEASURED,
                    provenance_badge="Internal / Unverified",
                    source_attribution=r["source_attribution"],
                )
                for r in rows
            ]

    def log_audit(self, action: str, role: str, detail: str) -> None:
        now = datetime.now(UTC).isoformat()
        with self._connect() as conn:
            conn.execute(
                "INSERT INTO audit_logs (action, role, detail, created_at) VALUES (?, ?, ?, ?)",
                (action, role, redact_secrets(detail), now),
            )

    def wipe_all_data(self) -> None:
        with self._connect() as conn:
            conn.executescript(
                """
                DELETE FROM quota_snapshots;
                DELETE FROM usage_steps;
                DELETE FROM conversation_meta;
                DELETE FROM est_api_equiv_records;
                """
            )
