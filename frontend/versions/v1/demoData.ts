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
  warnings: [],
};

export const DEMO_CONVERSATIONS: ConversationRecord[] = [
  {
    conversation_id: 'conv-demo-01',
    title_sanitized: 'Planning my app & testing ideas',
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
    title_sanitized: 'Building the UI & landing page',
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

export const SIMPLE_STEPS = [
  {
    step: '01',
    title: 'Type your two numbers',
    text: 'Check Antigravity Settings > Models & Usage, then drop your 5-hour and 7-day % right here.',
  },
  {
    step: '02',
    title: 'Test your day first',
    text: 'Slide how many big tasks you plan to run today. See instantly how many days your weekly cap will survive.',
  },
  {
    step: '03',
    title: 'Trim bloated prompts',
    text: 'Before sending a vague prompt, run it through the Optimizer so Antigravity reads only what it needs.',
  },
];

export const TRAINING_MODULES = [
  {
    num: '01',
    title: 'How the 3-Minute Walkthrough Works',
    summary: 'No tech speak—just what each screen does and what to click first.',
    steps: [
      'Start in Overview: glance at your 5-hour ring and your 7-day ring.',
      'Use the Simulator below to see if today’s heavy tasks will drain your week.',
      'Paste any messy prompt into Optimizer before hitting Send in Antigravity.',
    ],
  },
  {
    num: '02',
    title: 'One-Click Windows Setup',
    summary: 'Double-click start_all.bat (or ./start_all.sh) and you are ready.',
    steps: [
      'Double-click start_all.bat—it sets up Python, builds the app, and opens your browser.',
      'Your data stays 100% on your own laptop (nothing leaves 127.0.0.1).',
      'No agy CLI needed: Manual Snapshot works out of the box.',
    ],
  },
  {
    num: '03',
    title: 'Beat the 5-Hour vs. 7-Day Trap',
    summary: 'Why waiting 5 hours still ends in a multi-day lockout—and how to avoid it.',
    steps: [
      'Every 5-hour burst still counts against your hidden 7-day weekly ceiling.',
      'Save High/XHigh thinking modes for hard problems; use Medium for normal edits.',
      'Ask for specific files instead of "check my whole repo" to cut wasted tokens in half.',
    ],
  },
  {
    num: '04',
    title: 'Troubleshooting & GitHub Updates',
    summary: 'Safe fallbacks if Antigravity updates, plus where to grab new releases.',
    steps: [
      'If Antigravity changes its log format, the app safely pauses log reading and keeps Manual Snapshot working.',
      'Raw prompts and private thinking traces are never stored in analytics.',
      'Grab updates or file feedback anytime on GitHub.',
    ],
  },
];
