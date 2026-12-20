"""Read-only, version-guarded adapter for Antigravity local files with streaming & circuit breaker."""

from __future__ import annotations

import json
import sqlite3
from contextlib import closing
from pathlib import Path

from ..models import CoverageInfo
from ..security import redact_secrets
from ..storage import LocalStorage


class SchemaDriftError(Exception):
    """Raised when local Antigravity transcript schema drifts unexpectedly."""


class AntigravityTranscriptAdapter:
    """Safely ingests token/model metadata from ~/.gemini/antigravity without storing raw prompts."""

    def __init__(self, antigravity_root: Path) -> None:
        self.root = antigravity_root
        self.circuit_open = False
        self.last_error: str | None = None

    def compute_coverage(self) -> CoverageInfo:
        conv_dir = self.root / "conversations"
        brain_dir = self.root / "brain"
        if not conv_dir.exists():
            return CoverageInfo()

        conv_ids = {p.stem for p in conv_dir.glob("*.db")} | {p.stem for p in conv_dir.glob("*.pb")}
        total = len(conv_ids)
        if total == 0:
            return CoverageInfo()

        covered = 0
        if brain_dir.exists():
            for d in brain_dir.iterdir():
                if d.is_dir() and d.name in conv_ids and (d / ".system_generated" / "logs" / "transcript.jsonl").exists():
                    covered += 1

        pct = round((covered / total) * 100.0, 1)
        return CoverageInfo(
            covered_conversations=covered,
            total_conversations=total,
            coverage_pct=pct,
            denominator_label="conversations/*.db + *.pb",
            display_text=f"Coverage: {covered} / {total} conversations ({pct}%)",
            source_attribution="App + IDE combined — unattributed",
        )

    def _read_titles_readonly(self) -> dict[str, str]:
        db_path = self.root / "conversation_summaries.db"
        if not db_path.exists():
            return {}
        titles: dict[str, str] = {}
        try:
            uri = f"{db_path.resolve().as_uri()}?mode=ro"
            with closing(sqlite3.connect(uri, uri=True, timeout=2.0)) as conn:
                rows = conn.execute("SELECT conversation_id, title FROM conversation_summaries").fetchall()
                for cid, title in rows:
                    if cid:
                        titles[str(cid)] = redact_secrets(str(title or cid))
        except sqlite3.Error:
            return {}
        return titles

    def sync_to_storage(self, storage: LocalStorage) -> CoverageInfo:
        """Stream transcript.jsonl and commit atomically per conversation; trip circuit breaker on drift."""
        coverage = self.compute_coverage()
        brain_dir = self.root / "brain"
        if not brain_dir.exists():
            return coverage

        titles = self._read_titles_readonly()
        try:
            for conv_dir in brain_dir.iterdir():
                if not conv_dir.is_dir():
                    continue
                t_file = conv_dir / ".system_generated" / "logs" / "transcript.jsonl"
                if not t_file.exists():
                    continue

                cid = conv_dir.name
                parsed_rows: list[tuple] = []
                saw_planner_line = False
                last_ts: str | None = None

                with t_file.open("r", encoding="utf-8", errors="ignore") as handle:
                    for raw_line in handle:
                        if not raw_line.strip():
                            continue
                        obj = json.loads(raw_line)
                        if not isinstance(obj, dict):
                            continue
                        if obj.get("type") == "PLANNER_RESPONSE":
                            saw_planner_line = True
                            if "input_tokens" not in obj or "output_tokens" not in obj:
                                raise SchemaDriftError("Missing input_tokens/output_tokens on PLANNER_RESPONSE")
                            step_idx = int(obj.get("step_index", 0))
                            model = str(obj.get("model") or "unknown")
                            inp = max(0, int(obj.get("input_tokens") or 0))
                            cr = max(0, int(obj.get("cache_read_tokens") or 0))
                            outp = max(0, int(obj.get("output_tokens") or 0))
                            created_at = obj.get("created_at")
                            if created_at:
                                last_ts = str(created_at)
                            parsed_rows.append((cid, step_idx, model, inp, cr, outp, created_at))

                if saw_planner_line and not parsed_rows:
                    raise SchemaDriftError("No valid PLANNER_RESPONSE records parsed")

                storage.upsert_usage_steps_batch(parsed_rows)
                storage.upsert_conversation_meta(
                    conversation_id=cid,
                    title_sanitized=titles.get(cid, cid),
                    source_attribution="App + IDE combined — unattributed",
                    last_updated=last_ts,
                )

            self.circuit_open = False
            self.last_error = None
        except (json.JSONDecodeError, SchemaDriftError, ValueError, TypeError, OSError) as exc:
            self.circuit_open = True
            self.last_error = redact_secrets(f"Schema drift detected: {exc}")

        return coverage
