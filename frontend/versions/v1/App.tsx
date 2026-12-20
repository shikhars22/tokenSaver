import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, Lock, ShieldCheck, Sliders, Sparkles } from 'lucide-react';
import {
  DEMO_CONVERSATIONS,
  DEMO_OVERVIEW,
  GITHUB_REPO_URL,
  SIMPLE_STEPS,
  TRAINING_MODULES,
} from './data/demoData';
import { LiquidCapsule, RecessedRingGauge, ThemeSwitch } from './components/TactileControls';
import { ConversationRecord, PromptOptimizeResponse, QuotaOverview } from './types';

type ActiveTab = 'overview' | 'optimizer' | 'trainings' | 'privacy';
const API_BASE = 'http://127.0.0.1:8000';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [liveMode, setLiveMode] = useState(false);
  const [bearerToken, setBearerToken] = useState('');
  const [backendError, setBackendError] = useState<string | null>(null);
  const [overview, setOverview] = useState<QuotaOverview>(DEMO_OVERVIEW);
  const [conversations, setConversations] = useState<ConversationRecord[]>(DEMO_CONVERSATIONS);

  const [highTasks, setHighTasks] = useState(4);
  const [stdPrompts, setStdPrompts] = useState(18);
  const [repoScans, setRepoScans] = useState(1);

  const [snap5h, setSnap5h] = useState('68');
  const [snap7d, setSnap7d] = useState('29');
  const [snapStatus, setSnapStatus] = useState<string | null>(null);

  const [draftPrompt, setDraftPrompt] = useState('Check my repo and fix the login bug and add tests.');
  const [optResult, setOptResult] = useState<PromptOptimizeResponse | null>(null);
  const [selectedTraining, setSelectedTraining] = useState(0);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const weeklyPct = overview.weekly_bucket.remaining_pct ?? 29;
  const dailyBurn = highTasks * 3.8 + stdPrompts * 0.45 + repoScans * 2.5;
  const runwayDays = (dailyBurn <= 0 ? 7.0 : Math.min(7.0, weeklyPct / dailyBurn)).toFixed(1);

  async function syncFromLocalBackend() {
    const tok = bearerToken.trim();
    if (!tok) {
      setBackendError('Paste your local token in the Privacy tab first to read live Antigravity logs.');
      return;
    }
    try {
      setBackendError(null);
      const headers = { Authorization: `Bearer ${tok}` };
      const [ovRes, convRes] = await Promise.all([
        fetch(`${API_BASE}/api/v1/overview`, { headers }),
        fetch(`${API_BASE}/api/v1/conversations`, { headers }),
      ]);
      if (!ovRes.ok) {
        setBackendError(`Local backend returned HTTP ${ovRes.status}. Check your token.`);
        return;
      }
      setOverview(await ovRes.json());
      if (convRes.ok) setConversations(await convRes.json());
    } catch {
      setBackendError('Local backend is not running on 127.0.0.1:8000 yet. Using Demo Mode.');
    }
  }

  async function handleApplySnapshot(e: React.FormEvent) {
    e.preventDefault();
    const n5 = Number(snap5h);
    const n7 = Number(snap7d);
    if (Number.isNaN(n5) || Number.isNaN(n7)) {
      setSnapStatus('Please enter numbers from 0 to 100.');
      return;
    }
    const v5 = Math.min(100, Math.max(0, n5));
    const v7 = Math.min(100, Math.max(0, n7));

    if (liveMode && bearerToken.trim()) {
      try {
        const res = await fetch(`${API_BASE}/api/v1/snapshot`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${bearerToken.trim()}` },
          body: JSON.stringify({ five_hour_remaining_pct: v5, weekly_remaining_pct: v7 }),
        });
        if (res.ok) {
          await syncFromLocalBackend();
          setSnapStatus('Saved to your local database.');
          return;
        }
      } catch {
        // fallback below
      }
    }

    setOverview((prev) => ({
      ...prev,
      five_hour_bucket: { ...prev.five_hour_bucket, remaining_pct: v5, reset_at: 'Manual entry', provenance_badge: 'Manual Snapshot', data_nature: 'estimated' },
      weekly_bucket: { ...prev.weekly_bucket, remaining_pct: v7, reset_at: 'Manual entry', provenance_badge: 'Manual Snapshot', data_nature: 'estimated' },
    }));
    setSnapStatus('Updated!');
  }

  async function handleOptimize() {
    const trimmed = draftPrompt.trim();
    if (!trimmed) return;

    if (liveMode && bearerToken.trim()) {
      try {
        const res = await fetch(`${API_BASE}/api/v1/optimize`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${bearerToken.trim()}` },
          body: JSON.stringify({ draft_prompt: trimmed, workspace_skills: ['tactile-industrial-ui', 'solution-development-lifecycle'] }),
        });
        if (res.ok) {
          setOptResult(await res.json());
          return;
        }
      } catch {
        // fallback below
      }
    }

    const isSimple = trimmed.split(/\s+/).length <= 14 && /^(what is|define|explain|how do i|convert)/i.test(trimmed);
    if (isSimple) {
      setOptResult({
        original_goal: trimmed,
        improved_prompt: trimmed,
        relevant_skills: [],
        execution_strategy: 'Simple question — answered directly without scanning your whole project.',
        efficiency_improvements: ['Saved ~70% tokens by skipping unnecessary file scans.'],
        assumptions: ['No file edits needed.'],
        missing_information: [],
        simple_task_bypass: true,
      });
      return;
    }

    setOptResult({
      original_goal: trimmed,
      improved_prompt: `Goal: ${trimmed}\n1. Check only the exact file needed first (skip full-repo scans).\n2. Run tests after edits and share the real result.`,
      relevant_skills: ['tactile-industrial-ui', 'solution-development-lifecycle'],
      execution_strategy: 'Targeted file check -> small edit -> quick test.',
      efficiency_improvements: ['Cuts wasted input tokens by ~45% by avoiding broad scans.'],
      assumptions: ['You will review and paste this into Antigravity Chat yourself.'],
      missing_information: trimmed.includes('/') || trimmed.includes('.') ? [] : ['Tip: name the exact file you want edited.'],
      simple_task_bypass: false,
    });
  }

  return (
    <div className="page-wrap">
      {/* Top Bar with Sun / Moon Neumorphic Switch */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="neu-circle-btn" style={{ width: 44, height: 44, fontSize: 13, fontWeight: 800 }}>AQ</div>
          <div>
            <strong style={{ fontSize: 16 }}>AI Quota Saver</strong>
            <div style={{ fontSize: 12, color: 'var(--muted)' }}>For Antigravity Chat on Windows</div>
          </div>
        </div>

        <nav className="neu-pill-bar" aria-label="Main Tabs">
          <button type="button" className={`neu-tab ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            <Sliders size={14} /> Overview
          </button>
          <button type="button" className={`neu-tab ${activeTab === 'optimizer' ? 'active' : ''}`} onClick={() => setActiveTab('optimizer')}>
            <Sparkles size={14} /> Prompt Helper
          </button>
          <button type="button" className={`neu-tab ${activeTab === 'trainings' ? 'active' : ''}`} onClick={() => setActiveTab('trainings')}>
            <BookOpen size={14} /> Simple Guide
          </button>
          <button type="button" className={`neu-tab ${activeTab === 'privacy' ? 'active' : ''}`} onClick={() => setActiveTab('privacy')}>
            <ShieldCheck size={14} /> Privacy
          </button>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ThemeSwitch theme={theme} onToggle={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))} />
          <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer" className="neu-btn-soft">
            GitHub <ArrowUpRight size={14} />
          </a>
        </div>
      </header>

      {/* HERO HOOK — Plain Human Storytelling */}
      <section className="neu-card" style={{ marginBottom: 24 }}>
        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="neu-badge accent">STOP GUESSING YOUR QUOTA</span>
            <h1 style={{ fontSize: 'clamp(30px, 4.4vw, 48px)', lineHeight: 1.08, fontWeight: 800, margin: '14px 0' }}>
              Know when your Antigravity quota will run out — <span style={{ color: 'var(--accent)' }}>before it happens.</span>
            </h1>
            <p style={{ fontSize: 16, color: 'var(--muted)', marginBottom: 22 }}>
              Your 5-hour timer resets, yet you suddenly get locked out for days. Why? Because every 5-hour burst secretly drains your 7-day weekly pool. Track both in one calm place.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
              <a href="#simulator" className="neu-cta">
                Check My Weekly Runway <ArrowRight size={16} />
              </a>
              <button
                type="button"
                className="neu-btn-soft"
                onClick={() => {
                  const next = !liveMode;
                  setLiveMode(next);
                  if (next) void syncFromLocalBackend();
                  else { setBackendError(null); setOverview(DEMO_OVERVIEW); }
                }}
              >
                {liveMode ? 'Live Local Mode: ON' : 'Demo Mode (Safe Preview)'}
              </button>
            </div>
            {backendError && <div className="neu-badge accent" style={{ marginTop: 12 }}>{backendError}</div>}
          </div>

          {/* Custom Visual SVG: 5h vs 7d Trap Explained Visually */}
          <div className="neu-well" style={{ padding: 22 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', marginBottom: 10 }}>
              WHY YOU GET LOCKED OUT (IN 5 SECONDS)
            </div>
            <svg viewBox="0 0 360 150" width="100%" aria-label="5-hour vs 7-day quota diagram">
              <rect x="8" y="18" width="150" height="52" rx="16" fill="var(--surface)" />
              <text x="22" y="40" fill="var(--text)" fontSize="12" fontWeight="700">5-Hour Burst</text>
              <text x="22" y="57" fill="var(--muted)" fontSize="11">Resets every 5 hours</text>

              <line x1="164" y1="44" x2="204" y2="44" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="4 3" />
              <circle cx="204" cy="44" r="4" fill="var(--accent)" />

              <rect x="210" y="18" width="142" height="52" rx="16" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
              <text x="224" y="40" fill="var(--text)" fontSize="12" fontWeight="700">7-Day Ceiling</text>
              <text x="224" y="57" fill="var(--accent)" fontSize="11">Drains every turn</text>

              <rect x="8" y="88" width="344" height="46" rx="16" fill="var(--surface)" />
              <text x="22" y="116" fill="var(--text)" fontSize="12" fontWeight="600">
                When 7-Day hits 0%, 5-Hour resets stop working until day 7.
              </text>
            </svg>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
              <div className="step-dots"><span className="step-dot active" /><span className="step-dot" /><span className="step-dot" /></div>
              <span style={{ fontSize: 12, color: 'var(--muted)' }}>100% local · Zero cloud tracking</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3-STEP VISUAL GUIDE (Answers "What do I do?") */}
      <section className="grid-3" style={{ marginBottom: 24 }}>
        {SIMPLE_STEPS.map((s) => (
          <div key={s.step} className="neu-card" style={{ padding: 22 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--accent)' }}>STEP {s.step}</div>
            <h2 style={{ fontSize: 18, margin: '6px 0' }}>{s.title}</h2>
            <p style={{ fontSize: 14, color: 'var(--muted)' }}>{s.text}</p>
          </div>
        ))}
      </section>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="grid-2" style={{ marginBottom: 24 }}>
          <div className="neu-card" style={{ display: 'grid', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: 20 }}>Your Quota Right Now</h2>
              <span className="neu-badge">{overview.coverage.display_text}</span>
            </div>
            <RecessedRingGauge
              pct={overview.five_hour_bucket.remaining_pct}
              label="5-Hour Window"
              subtitle={`Resets in ${overview.five_hour_bucket.reset_at ?? 'Unknown'}`}
              badge={overview.five_hour_bucket.provenance_badge}
            />
            <RecessedRingGauge
              pct={overview.weekly_bucket.remaining_pct}
              label="7-Day Weekly Cap"
              subtitle={`Resets in ${overview.weekly_bucket.reset_at ?? 'Unknown'}`}
              badge={overview.weekly_bucket.provenance_badge}
            />
          </div>

          <div className="neu-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <h2 style={{ fontSize: 20, marginBottom: 14 }}>Token Efficiency & Manual Update</h2>
              <LiquidCapsule
                inputTokens={overview.total_input_tokens}
                cacheTokens={overview.total_cache_read_tokens}
                outputTokens={overview.total_output_tokens}
              />
            </div>

            <form onSubmit={handleApplySnapshot} className="neu-well" style={{ display: 'grid', gap: 10 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>
                UPDATE YOUR NUMBERS FROM ANTIGRAVITY
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 10, alignItems: 'center' }}>
                <input className="neu-input" aria-label="5h %" type="number" min={0} max={100} value={snap5h} onChange={(e) => setSnap5h(e.target.value)} placeholder="5h %" />
                <input className="neu-input" aria-label="7d %" type="number" min={0} max={100} value={snap7d} onChange={(e) => setSnap7d(e.target.value)} placeholder="7d %" />
                <button type="submit" className="neu-circle-btn" aria-label="Save quota snapshot">
                  <ArrowRight size={18} />
                </button>
              </div>
              {snapStatus && <div style={{ fontSize: 12, color: 'var(--accent)', fontWeight: 600 }}>{snapStatus}</div>}
            </form>
          </div>

          <div className="neu-card" style={{ gridColumn: '1 / -1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              <h2 style={{ fontSize: 20 }}>Recent Chats ({overview.coverage.source_attribution})</h2>
              <span className="neu-badge">Internal / Unverified Schema</span>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {conversations.map((c) => (
                <div key={c.conversation_id} className="neu-well" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
                  <div>
                    <strong>{c.title_sanitized}</strong>
                    <div style={{ fontSize: 12, color: 'var(--muted)' }}>{c.model} · {c.step_count} steps</div>
                  </div>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <span className="neu-badge">In: {c.input_tokens.toLocaleString()}</span>
                    <span className="neu-badge accent">Cached: {c.cache_read_tokens.toLocaleString()}</span>
                    <span className="neu-badge">Out: {c.output_tokens.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: PROMPT HELPER */}
      {activeTab === 'optimizer' && (
        <section className="neu-card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 6 }}>Prompt Helper (Save Quota Before Sending)</h2>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 16 }}>
            Paste a rough prompt below. We clean it up so Antigravity doesn’t waste quota scanning your whole computer.
          </p>
          <div className="grid-2">
            <div>
              <label htmlFor="draftPrompt" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Your Draft Prompt</label>
              <textarea id="draftPrompt" className="neu-textarea" rows={5} value={draftPrompt} onChange={(e) => setDraftPrompt(e.target.value)} />
              <div style={{ marginTop: 14 }}>
                <button type="button" className="neu-cta" onClick={handleOptimize}>
                  Clean Up My Prompt <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <div className="neu-well">
              {optResult ? (
                <div style={{ display: 'grid', gap: 10, fontSize: 14 }}>
                  <span className="neu-badge accent">{optResult.simple_task_bypass ? 'Simple Question — Kept Short' : 'Scoped Plan Ready'}</span>
                  <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: 13 }}>{optResult.improved_prompt}</pre>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}><strong>Why it saves quota:</strong> {optResult.efficiency_improvements.join(' ')}</div>
                  {optResult.missing_information.length > 0 && (
                    <div style={{ fontSize: 12, color: 'var(--accent)' }}>{optResult.missing_information.join(' ')}</div>
                  )}
                </div>
              ) : (
                <p style={{ color: 'var(--muted)', fontSize: 14 }}>Click <strong>Clean Up My Prompt</strong> to see a leaner version you can copy into Antigravity.</p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: SIMPLE GUIDE & 4 TRAININGS */}
      {activeTab === 'trainings' && (
        <section className="neu-card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 14 }}>Simple Guides & Trainings</h2>
          <div className="grid-2">
            {TRAINING_MODULES.map((m, idx) => (
              <button
                key={m.num}
                type="button"
                onClick={() => setSelectedTraining(idx)}
                className="neu-well"
                style={{
                  textAlign: 'left',
                  border: selectedTraining === idx ? '1.5px solid var(--accent)' : '1.5px solid transparent',
                  cursor: 'pointer',
                  color: 'var(--text)',
                }}
              >
                <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--accent)' }}>GUIDE {m.num}</div>
                <div style={{ fontSize: 17, fontWeight: 700, margin: '4px 0 6px' }}>{m.title}</div>
                <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 10 }}>{m.summary}</p>
                <ol style={{ paddingLeft: 18, fontSize: 13, display: 'grid', gap: 4 }}>
                  {m.steps.map((st) => <li key={st}>{st}</li>)}
                </ol>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* TAB 4: PRIVACY */}
      {activeTab === 'privacy' && (
        <section className="neu-card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 10 }}>Privacy & Local Connection</h2>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 16 }}>
            Everything runs on your own machine (127.0.0.1). Raw prompts and private thinking notes are stripped before saving stats.
          </p>
          <div className="neu-well" style={{ maxWidth: 520, display: 'grid', gap: 10 }}>
            <label htmlFor="tokInput" style={{ fontSize: 13, fontWeight: 600 }}>
              <Lock size={13} style={{ verticalAlign: 'middle' }} /> Local Session Token (from backend/data/.session_token)
            </label>
            <div style={{ display: 'flex', gap: 10 }}>
              <input id="tokInput" className="neu-input" type="password" placeholder="Paste token to connect live logs..." value={bearerToken} onChange={(e) => setBearerToken(e.target.value)} />
              <button type="button" className="neu-cta" onClick={() => void syncFromLocalBackend()}>Sync</button>
            </div>
          </div>
        </section>
      )}

      {/* INTERACTIVE RUNWAY SIMULATOR */}
      <section id="simulator" className="neu-card">
        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div style={{ display: 'grid', gap: 16 }}>
            <div>
              <span className="neu-badge accent">WHAT-IF SIMULATOR</span>
              <h2 style={{ fontSize: 26, marginTop: 8 }}>Will your weekly quota survive today?</h2>
            </div>
            <div className="neu-well">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
                <span>Big Thinking Tasks / day</span><span>{highTasks}</span>
              </div>
              <input aria-label="High-Thinking Tasks" type="range" min={0} max={15} value={highTasks} onChange={(e) => setHighTasks(Number(e.target.value))} />
            </div>
            <div className="neu-well">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
                <span>Normal Quick Questions / day</span><span>{stdPrompts}</span>
              </div>
              <input aria-label="Standard Prompts" type="range" min={0} max={50} value={stdPrompts} onChange={(e) => setStdPrompts(Number(e.target.value))} />
            </div>
            <div className="neu-well">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
                <span>Full Folder Scans / day</span><span>{repoScans}</span>
              </div>
              <input aria-label="Repo Scans" type="range" min={0} max={10} value={repoScans} onChange={(e) => setRepoScans(Number(e.target.value))} />
            </div>
          </div>

          <div className="neu-well" style={{ padding: 28, textAlign: 'center' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>ESTIMATED WEEKLY RUNWAY</div>
            <div style={{ fontSize: 56, fontWeight: 800, letterSpacing: '-0.04em', margin: '8px 0' }}>~{runwayDays} days</div>
            <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 18 }}>
              Based on {weeklyPct}% weekly quota left. Adjust sliders to plan your day safely.
            </p>
            <a href={`${GITHUB_REPO_URL}/releases`} target="_blank" rel="noreferrer" className="neu-cta">
              Get App & Docs on GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
