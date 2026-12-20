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
    provenance_badge: 'Sample data',
  },
  weekly_bucket: {
    name: '7-Day Weekly Ceiling',
    remaining_pct: 29.0,
    reset_at: '3d 11h',
    data_nature: 'estimated',
    source: 'demo_fixture',
    provenance_badge: 'Sample data',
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
    display_text: 'Sample: 13 of 54 chats',
    source_attribution: 'Desktop App & IDE chats combined',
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
    model: 'Gemini · Medium (Balanced)',
    input_tokens: 64200,
    cache_read_tokens: 41000,
    output_tokens: 14800,
    step_count: 24,
    last_updated: '2026-12-20T22:30:00Z',
    data_nature: 'measured',
    provenance_badge: 'Local estimate (safe preview)',
    source_attribution: 'Desktop App & IDE chats combined',
  },
  {
    conversation_id: 'conv-demo-02',
    title_sanitized: 'Building the UI & landing page',
    model: 'Gemini · High (Heavy)',
    input_tokens: 52000,
    cache_read_tokens: 31200,
    output_tokens: 10900,
    step_count: 16,
    last_updated: '2026-12-20T21:15:00Z',
    data_nature: 'measured',
    provenance_badge: 'Local estimate (safe preview)',
    source_attribution: 'Desktop App & IDE chats combined',
  },
];

export const HERO_SLIDES = [
  {
    tag: '01 · THE 5-HOUR ILLUSION',
    title: 'Your 5-hour timer resets, but your week doesn’t.',
    body: 'Every 5-hour burst still drains your 7-day tank. That is why a reset can still end in a multi-day lockout.',
    metricLabel: '5-Hour Burst',
    metricValue: 'Resets fast',
    barPct: 68,
  },
  {
    tag: '02 · THE HIDDEN 7-DAY CEILING',
    title: 'Big thinking loops burn 4× faster.',
    body: 'Full-folder scans and High-thinking modes eat your weekly pool silently. Watch the 7-day ring first.',
    metricLabel: '7-Day Tank',
    metricValue: 'Drains every turn',
    barPct: 29,
  },
  {
    tag: '03 · HOW YOU STAY SAFE',
    title: 'Check your runway in 5 seconds.',
    body: 'Type your two %, test your day on the Runway Dial, and trim bloated prompts in Prompt Helper before sending.',
    metricLabel: 'Your Move',
    metricValue: 'Plan before Send',
    barPct: 85,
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
    text: 'Slide how many big tasks you plan today. The Runway Dial shows if your weekly cap will survive.',
  },
  {
    step: '03',
    title: 'Trim bloated prompts',
    text: 'Before sending a messy prompt, paste it into Prompt Helper so Antigravity reads only what it needs.',
  },
];

export const PROMPT_EXAMPLES = [
  { label: 'Vague repo fix', text: 'Check my repo and fix the login bug and add tests.' },
  { label: 'Quick question', text: 'What is FastAPI?' },
  { label: 'UI tweak', text: 'Update frontend/src/App.tsx button spacing, do not change colors.' },
];

export const TRAINING_MODULES = [
  {
    num: '01',
    title: '3-Minute First-Time Tour',
    summary: 'No tech speak—just what each screen does and what to click first.',
    steps: [
      'Open Overview: type your 5-hour % and 7-day % into the two pill boxes and click the arrow button.',
      'Scroll to the Runway Dial and drag the sliders to test today’s workload.',
      'Open Prompt Helper, click an example button, and test Clean Up My Prompt.',
    ],
  },
  {
    num: '02',
    title: 'One-Click Windows Setup',
    summary: 'Double-click start_all.bat and you are ready in seconds.',
    steps: [
      'Double-click start_all.bat (or run ./start_all.sh in Git Bash)—it sets up Python, builds the app, and opens your browser.',
      'Your data stays 100% on your own laptop (zero internet tracking).',
      'No extra command-line tools needed: typing your two numbers works out of the box.',
    ],
  },
  {
    num: '03',
    title: 'Beat the 5-Hour vs. 7-Day Trap',
    summary: 'Why waiting 5 hours still ends in a multi-day lockout—and how to avoid it.',
    steps: [
      'Every 5-hour burst still counts against your 7-day weekly ceiling.',
      'Save High-thinking mode for hard problems; use Medium for normal edits.',
      'Name the exact file instead of saying "check my whole repo" to cut wasted tokens in half.',
    ],
  },
  {
    num: '04',
    title: 'Troubleshooting & GitHub Updates',
    summary: 'Safe fallbacks if Antigravity updates, plus where to grab new releases.',
    steps: [
      'If Antigravity changes its log format, the app safely pauses log reading and keeps manual numbers working.',
      'Raw prompts and private thinking notes are never stored in analytics.',
      'Grab updates or share feedback anytime on GitHub.',
    ],
  },
];
