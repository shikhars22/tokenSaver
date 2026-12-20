"""Hardened optional adapter for official `agy usage --json` CLI."""

from __future__ import annotations

import json
import shutil
import subprocess

from ..models import DataNature, QuotaBucket


class AgyCliAdapter:
    """Runs `agy usage --json` with strict subprocess hardening and graceful fallback."""

    MAX_STDOUT_BYTES = 64 * 1024
    TIMEOUT_SECONDS = 5.0

    def find_binary(self) -> str | None:
        return shutil.which("agy")

    @staticmethod
    def _parse_pct(val: object) -> float | None:
        if val is None or isinstance(val, bool):
            return None
        if isinstance(val, (int, float)) and 0.0 <= float(val) <= 100.0:
            return float(val)
        return None

    def fetch_quota_buckets(self) -> tuple[bool, QuotaBucket | None, QuotaBucket | None, str | None]:
        """Return (agy_available, five_hour_bucket, weekly_bucket, warning)."""
        binary = self.find_binary()
        if not binary:
            return (
                False,
                None,
                None,
                "agy CLI not found on PATH; using Manual Snapshot / Unavailable fallback.",
            )

        try:
            proc = subprocess.run(
                [binary, "usage", "--json"],
                shell=False,
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=self.TIMEOUT_SECONDS,
                check=False,
            )
        except (OSError, subprocess.SubprocessError) as exc:
            return True, None, None, f"agy CLI error ({type(exc).__name__}); fallback to Manual Snapshot."

        if proc.returncode != 0 or not proc.stdout:
            return True, None, None, "agy usage --json returned non-zero status; fallback to Manual Snapshot."

        raw = proc.stdout[: self.MAX_STDOUT_BYTES]
        try:
            payload = json.loads(raw)
        except json.JSONDecodeError:
            return True, None, None, "Invalid JSON from agy usage --json; fallback to Manual Snapshot."

        if not isinstance(payload, dict):
            return True, None, None, "Unexpected JSON structure from agy usage --json; fallback to Manual Snapshot."

        p5 = self._parse_pct(payload.get("five_hour_remaining_pct"))
        p7 = self._parse_pct(payload.get("weekly_remaining_pct"))
        r5 = payload.get("five_hour_reset_at")
        r7 = payload.get("weekly_reset_at")

        five_h = QuotaBucket(
            name="5-Hour Rolling Window",
            remaining_pct=p5,
            reset_at=str(r5) if isinstance(r5, str) else None,
            data_nature=DataNature.MEASURED if p5 is not None else DataNature.UNAVAILABLE,
            source="agy_cli",
            provenance_badge="Measured (agy CLI)",
        )
        weekly = QuotaBucket(
            name="7-Day Weekly Ceiling",
            remaining_pct=p7,
            reset_at=str(r7) if isinstance(r7, str) else None,
            data_nature=DataNature.MEASURED if p7 is not None else DataNature.UNAVAILABLE,
            source="agy_cli",
            provenance_badge="Measured (agy CLI)",
        )
        return True, five_h, weekly, None
