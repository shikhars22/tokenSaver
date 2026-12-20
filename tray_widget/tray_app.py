"""Experience A — Lightweight Windows System Tray & DPI-aware Floating Widget (<50 MB RAM)."""

from __future__ import annotations

import ctypes
import json
import os
import tkinter as tk
import urllib.parse
import urllib.request
import webbrowser
from pathlib import Path
from threading import Thread

import pystray
from PIL import Image, ImageDraw

LOOPBACK_HOSTS = {"127.0.0.1", "localhost", "::1"}
MAX_RESPONSE_BYTES = 64 * 1024


def _validate_loopback_url(raw_url: str, fallback: str) -> str:
    parsed = urllib.parse.urlparse(raw_url)
    if parsed.scheme in ("http", "https") and (parsed.hostname or "").lower() in LOOPBACK_HOSTS:
        return raw_url.rstrip("/")
    return fallback


API_BASE = _validate_loopback_url(os.environ.get("AQS_API_BASE", "http://127.0.0.1:8000"), "http://127.0.0.1:8000")
DASHBOARD_URL = _validate_loopback_url(
    os.environ.get("AQS_DASHBOARD_URL", "http://127.0.0.1:5173"), "http://127.0.0.1:5173"
)


def _load_session_token() -> str:
    env_tok = os.environ.get("AQS_SESSION_TOKEN", "").strip()
    if env_tok:
        return env_tok
    token_file = Path(__file__).resolve().parents[1] / "backend" / "data" / ".session_token"
    if token_file.exists():
        return token_file.read_text(encoding="utf-8").strip()
    return ""


def _enable_windows_dpi_awareness() -> None:
    try:
        ctypes.windll.shcore.SetProcessDpiAwareness(2)
    except (AttributeError, OSError):
        return


def fetch_local_overview() -> dict:
    """Read overview strictly from loopback FastAPI backend (zero non-loopback egress)."""
    token = _load_session_token()
    req = urllib.request.Request(
        f"{API_BASE}/api/v1/overview",
        headers={"Authorization": f"Bearer {token}"} if token else {},
    )
    with urllib.request.urlopen(req, timeout=2.0) as resp:
        raw = resp.read(MAX_RESPONSE_BYTES)
        return json.loads(raw.decode("utf-8"))


def _create_tray_icon_image() -> Image.Image:
    img = Image.new("RGBA", (64, 64), (18, 19, 22, 255))
    draw = ImageDraw.Draw(img)
    draw.ellipse((6, 6, 58, 58), outline=(255, 95, 0, 255), width=6)
    draw.ellipse((24, 24, 40, 40), fill=(255, 255, 255, 255))
    return img


class MiniWidgetWindow:
    """English-first, matte-black & safety-orange floating companion card."""

    def __init__(self) -> None:
        _enable_windows_dpi_awareness()
        self.root = tk.Tk()
        self.root.title("AI Quota Saver")
        self.root.geometry("330x250+60+60")
        self.root.configure(bg="#121316")
        self.root.attributes("-topmost", True)
        self.root.resizable(False, False)

        tk.Label(
            self.root, text="AI QUOTA SAVER · WINDOWS TRAY", fg="#FF5F00", bg="#121316", font=("Segoe UI", 9, "bold")
        ).pack(anchor="w", padx=16, pady=(14, 4))

        self.status_lbl = tk.Label(
            self.root, text="5h: — · Weekly: —", fg="#FFFFFF", bg="#121316", font=("Segoe UI", 14, "bold")
        )
        self.status_lbl.pack(anchor="w", padx=16, pady=4)

        self.cov_lbl = tk.Label(
            self.root, text="Coverage: Local 127.0.0.1 standby", fg="#9CA3AF", bg="#121316", font=("Segoe UI", 9)
        )
        self.cov_lbl.pack(anchor="w", padx=16, pady=2)

        btn_frame = tk.Frame(self.root, bg="#121316")
        btn_frame.pack(fill="x", padx=16, pady=16)

        tk.Button(
            btn_frame,
            text="Open Dashboard",
            bg="#FF5F00",
            fg="#FFFFFF",
            relief="flat",
            padx=12,
            pady=6,
            command=lambda: webbrowser.open(DASHBOARD_URL),
        ).pack(side="left", expand=True, fill="x", padx=(0, 6))

        tk.Button(
            btn_frame,
            text="Refresh",
            bg="#23252A",
            fg="#FFFFFF",
            relief="flat",
            padx=12,
            pady=6,
            command=self.refresh_async,
        ).pack(side="right", expand=True, fill="x", padx=(6, 0))

        self.refresh_async()

    def refresh_async(self) -> None:
        Thread(target=self._refresh_worker, daemon=True).start()

    def _refresh_worker(self) -> None:
        try:
            data = fetch_local_overview()
            p5 = data.get("five_hour_bucket", {}).get("remaining_pct")
            p7 = data.get("weekly_bucket", {}).get("remaining_pct")
            cov = data.get("coverage", {}).get("display_text", "Unavailable")
            s5 = f"{round(p5)}%" if p5 is not None else "Manual"
            s7 = f"{round(p7)}%" if p7 is not None else "Manual"
            self.root.after(0, lambda: self._apply_ui(f"5h: {s5}  |  7d: {s7}", cov))
        except (OSError, ValueError, KeyError):
            self.root.after(0, lambda: self._apply_ui("5h: Manual  |  7d: Manual", "Local backend offline (127.0.0.1)"))

    def _apply_ui(self, status_text: str, cov_text: str) -> None:
        self.status_lbl.config(text=status_text)
        self.cov_lbl.config(text=cov_text)

    def quit(self) -> None:
        self.root.after(0, self.root.destroy)

    def run(self) -> None:
        self.root.mainloop()


def run_tray() -> None:
    window = MiniWidgetWindow()

    def on_open(icon, item):
        webbrowser.open(DASHBOARD_URL)

    def on_quit(icon, item):
        icon.stop()
        window.quit()

    icon = pystray.Icon(
        "AIQuotaSaver",
        _create_tray_icon_image(),
        "AI Quota Saver",
        menu=pystray.Menu(
            pystray.MenuItem("Open Dashboard", on_open),
            pystray.MenuItem("Quit", on_quit),
        ),
    )
    Thread(target=icon.run, daemon=True).start()
    window.run()


if __name__ == "__main__":
    run_tray()
