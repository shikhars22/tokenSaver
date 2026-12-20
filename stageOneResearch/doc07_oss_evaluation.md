# Doc 07 — Complete Open-Source Evaluation (Baseline + Round 2)

**Date:** `2026-12-20`  
**Active Target:** Google Antigravity standalone Chat on Windows (AI Pro priority).

## 1. Combined Weighted Evaluation Matrix (1–5 Scale)
*Formula: `License*0.25 + ChatDataFit*0.25 + WindowsUX*0.20 + Security*0.15 + TestsMaint*0.15`*

| Candidate (Repo URL) | License | Chat Data Fit | Windows UX | Security | Tests/Maint | Weighted Score | Strategy |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **`qiudai0627/agy-usage`** (`github.com/qiudai0627/agy-usage`, MIT) | 5 | 3 | 2 | 3 | 3 | **3.30** | **#1 Tie — Selective MIT Module Reuse** (wins tie-breaker on `ChatDataFit` `3` vs `1`) |
| **`VasiHemanth/tokentelemetry`** (`github.com/VasiHemanth/tokentelemetry`, MIT) | 5 | 1 | 3 | 4 | 4 | **3.30** | **#1 Tie — Architecture Reference Only** (FastAPI + React/Next.js pattern; no Antigravity standalone-Chat `transcript.jsonl` support) |
| **`aqua5230/usage`** (`github.com/aqua5230/usage`, AGPL-3.0) | 1 | 2 | 4 | 4 | 5 | **2.90** | **Reference Only** (AGPL-3.0 copyleft blocks permissive reuse) |
| **`hfatih/ai-usage-hub`** (`github.com/hfatih/ai-usage-hub`, MIT*) | 5 | 1 | 3 | 2 | 3 | **2.85** | **Reference Only** (Tauri/Rust/React UI reference; relies on local proxy/undocumented multi-account interfaces) |
| **`onllm-dev/onWatch`** (`github.com/onllm-dev/onWatch`, GPL-3.0) | 1 | 1 | 2 | 3 | 4 | **1.95** | **Reference Only** (GPL-3.0 copyleft + Go daemon) |
| **`Qufu Antigravity Monitor`** (`QufuLabs/qufu-antigravity-monitor`, Unk) | 1 | 1 | 2 | 2 | 1 | **1.35** | **Reference Only** (CLI `agy -p` only; no published SPDX license) |
| **`Antigravity Island`** (URL/License Unverified) | 1 | 1 | 1 | 2 | 1 | **1.15** | **Reference Only** (macOS/Fuyu approval focus) |

*\*Correction Note: `07_Open_Source_and_Existing_Product_Landscape.md:87` listed `ai-usage-hub` as GPL-3.0; live GitHub inspection on `2026-12-20` shows **MIT**.*

## 2. Risks, Pinning & Remaining Sec 2D Candidates
- **`qiudai0627/agy-usage` Risks (`E-WS3-02`):** ~24 days old (`2026-11-26`), `6` stars, hardcoded Chinese UI defaults, Windows `shorten_workspace()` path bug, `tray_widget.pyw` outbound GitHub releases check, and `statusLine` CLI-hook dependency. Any adapted MIT code (`src/transcripts.py`, `src/quota.py`, read-only MCP pattern) must be **audited at an exact commit SHA**, stripped of outbound/RPC code, and guarded by CI static checks.
- **Remaining `07` Sec 2D Candidates (`AIUsage`, `Antigravity Usage Monitor`, `Langfuse`, `LiteLLM`, `Helicone`, etc.):** **Reference Only / Out-of-Scope** for MVP (IDE-only extensions or server-side LLM observability gateways; none target Antigravity standalone Chat on Windows).

## 3. Final Build-vs-Reuse Decision
Build the **Windows tray/widget shell (Exp A)**, **FastAPI + SQLite + React/Vite/Tailwind/shadcn web app & Landing/Docs/Trainings portal (Exp B & D)**, and **Goal-First Prompt Optimizer (Cap C)** fresh, while selectively adapting MIT-licensed incremental `transcript.jsonl` parsing and quota-sanitization patterns with full attribution.
