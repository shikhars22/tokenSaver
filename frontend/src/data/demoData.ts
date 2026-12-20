import { ConversationRecord, QuotaOverview } from '../types';

export const GITHUB_REPO_URL = 'https://github.com/shikhars22/tokenSaver';

export const DEMO_OVERVIEW: QuotaOverview = {
  product_name: 'AI Quota Saver',
  active_target: 'Google Antigravity standalone Chat (Windows)',
  five_hour_bucket: {
    name: '5-Hour Rolling Window',
    remaining_pct: 68.0,
    reset_at: '2h 14m',
    data_nature: 'estimated',
    source: 'demo_fixture',
    provenance_badge: 'Demo / Manual Snapshot',
  },
  weekly_bucket: {
    name: '7-Day Weekly Ceiling',
    remaining_pct: 29.0,
    reset_at: '3d 11h',
    data_nature: 'estimated',
    source: 'demo_fixture',
    provenance_badge: 'Demo / Manual Snapshot',
  },
  total_input_tokens: 148200,
  total_cache_read_tokens: 89400,
  total_output_tokens: 31500,
  est_api_equiv_usd: null,
  coverage: {
    covered_conversations: 13,
    total_conversations: 54,
    coverage_pct: 24.1,
    denominator_label: 'conversations/*.db + *.pb',
    display_text: 'Coverage: 13 / 54 conversations (24.1%)',
    source_attribution: 'App + IDE combined — unattributed',
  },
  adapter_status: 'ok',
  circuit_breaker_open: false,
  agy_cli_available: false,
  last_synced_at: '2026-12-20T22:45:00Z',
  warnings: ['Static Demo Mode active — connect local FastAPI backend for live Windows transcript telemetry.'],
};

export const DEMO_CONVERSATIONS: ConversationRecord[] = [
  {
    conversation_id: 'conv-demo-01',
    title_sanitized: 'Phase 0 Discovery & System Design Review',
    model: 'gemini-4-hydrogen-medium',
    input_tokens: 64200,
    cache_read_tokens: 41000,
    output_tokens: 14800,
    step_count: 24,
    last_updated: '2026-12-20T22:30:00Z',
    data_nature: 'measured',
    provenance_badge: 'Internal / Unverified',
    source_attribution: 'App + IDE combined — unattributed',
  },
  {
    conversation_id: 'conv-demo-02',
    title_sanitized: 'Tactile Industrial UI Components',
    model: 'gemini-4-helium-high',
    input_tokens: 52000,
    cache_read_tokens: 31200,
    output_tokens: 10900,
    step_count: 16,
    last_updated: '2026-12-20T21:15:00Z',
    data_nature: 'measured',
    provenance_badge: 'Internal / Unverified',
    source_attribution: 'App + IDE combined — unattributed',
  },
];

export const EXPLODED_LAYERS = [
  {
    id: '01',
    name: 'Visible Prompt',
    desc: 'User instruction & attached files sent in the active turn.',
    badge: 'MEASURED',
    badgeClass: 'b-measured',
  },
  {
    id: '02',
    name: 'Conversation Context',
    desc: 'Prior turns, workspace rules, and skill instructions carried forward.',
    badge: 'MEASURED',
    badgeClass: 'b-measured',
  },
  {
    id: '03',
    name: 'Thinking / Reasoning Overhead',
    desc: 'High-thinking modes (e.g., High / XHigh) multiply quota burn rapidly.',
    badge: 'ESTIMATED',
    badgeClass: 'b-estimated',
  },
  {
    id: '04',
    name: 'Output Tokens',
    desc: 'Generated model response logged per PLANNER_RESPONSE step.',
    badge: 'MEASURED',
    badgeClass: 'b-measured',
  },
  {
    id: '05',
    name: 'Tool & Subagent Activity',
    desc: 'Background tool calls & subagent steps (App + IDE combined).',
    badge: 'INTERNAL / UNVERIFIED',
    badgeClass: 'b-internal',
  },
  {
    id: '06',
    name: 'Cache Read Efficiency',
    desc: 'Prompt cache hits logged as cache_read_tokens in transcript.jsonl.',
    badge: 'MEASURED',
    badgeClass: 'b-measured',
  },
  {
    id: '07',
    name: '5-Hour vs. 7-Day Quota State',
    desc: 'Live % via agy usage --json when installed, or Manual Snapshot fallback.',
    badge: 'MANUAL / CLI',
    badgeClass: 'b-unavailable',
  },
];

export const TRAINING_MODULES = [
  {
    num: '01',
    title: 'Interactive Walkthroughs & Video Scripts',
    summary: 'Guided step-by-step tour of the Dashboard, 5h-vs-7d dials, What-If Simulator, and Goal-First Prompt Optimizer.',
    steps: [
      'Open the Overview tab to check your 5-hour vs. 7-day ceiling dials.',
      'Inspect the Coverage banner (e.g., 13 / 54 conversations) so you know what local transcripts cover.',
      'Before launching a large coding task, test its daily burn in the What-If Simulator.',
    ],
  },
  {
    num: '02',
    title: 'Windows Quick-Start (Antigravity 2.42+ & agy CLI)',
    summary: 'Zero-config local startup on Windows 16 GB RAM laptops, optional agy CLI parity check, and Manual Snapshot fallback.',
    steps: [
      'Start the FastAPI backend locally on 127.0.0.1:8000 (zero non-loopback egress).',
      'Launch the Windows Tray Widget for glanceable 5h/weekly status without opening a browser.',
      'If agy CLI is not installed on PATH, enter your Settings > Models & Usage % via Manual Snapshot.',
    ],
  },
  {
    num: '03',
    title: 'AI Pro 5h-vs-Weekly Optimization Playbook',
    summary: 'Understand why 5-hour resets still hit multi-day weekly lockouts—and how to stretch your AI Pro runway.',
    steps: [
      'Every 5-hour burst draws from your overarching 7-day weekly ceiling.',
      'Use Medium/Low thinking for routine edits; reserve High/XHigh for complex audits.',
      'Run vague prompts through the Goal-First Prompt Optimizer to prevent costly full-repo scans.',
    ],
  },
  {
    num: '04',
    title: 'Troubleshooting, Zero-Egress & GitHub Releases',
    summary: 'Schema-drift circuit breakers, privacy verification, FAQ, and contributing via GitHub.',
    steps: [
      'If Antigravity updates its internal log format, the circuit breaker safely switches to Manual Snapshot.',
      'Raw prompts and thinking traces are stripped before analytics storage.',
      'Pull updates, file issues, or run CI tests from github.com/shikhars22/tokenSaver.',
    ],
  },
];
