import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Copy,
  Lock,
  ShieldCheck,
  Sliders,
  Sparkles,
} from 'lucide-react';
import {
  DEMO_CONVERSATIONS,
  DEMO_OVERVIEW,
  GITHUB_REPO_URL,
  HERO_SLIDES,
  PROMPT_EXAMPLES,
  SIMPLE_STEPS,
  TRAINING_MODULES,
} from './data/demoData';
import { LiquidCapsule, RecessedRingGauge, ThemeSwitch, TickRunwayDial } from './components/TactileControls';
import { ConversationRecord, PromptOptimizeResponse, QuotaOverview } from './types';

type ActiveTab = 'overview' | 'optimizer' | 'trainings' | 'privacy';
const API_BASE = 'http://127.0.0.1:8000';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [slideIdx, setSlideIdx] = useState(0);
  const [liveMode, setLiveMode] = useState(false);
  const [isLiveSynced, setIsLiveSynced] = useState(false);
  const [bearerToken, setBearerToken] = useState('');
  const [syncMessage, setSyncMessage] = useState<string | null>(null);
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
  const [copied, setCopied] = useState(false);
  const [selectedTraining, setSelectedTraining] = useState(0);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const weeklyPct = overview.weekly_bucket.remaining_pct ?? 29;
  const dailyBurn = highTasks * 3.8 + stdPrompts * 0.45 + repoScans * 2.5;
  const runwayDays = dailyBurn <= 0 ? 7.0 : Math.min(7.0, weeklyPct / dailyBurn);
  const estBigTasksLeft = Math.max(0, Math.floor(weeklyPct / 3.8));
  const estQuickQuestionsLeft = Math.max(0, Math.floor(weeklyPct / 0.45));
  const coachTip =
    runwayDays >= 4
      ? 'Tip: Your current daily pace fits comfortably inside your 7-day ceiling.'
      : runwayDays >= 2
        ? 'Tip: Tight pace — consider trimming 1–2 Big Thinking Tasks to keep a safe buffer.'
        : highTasks >= 2
          ? `Tip: Lower Big Thinking Tasks by 2 to stretch your week to ~${Math.min(7, weeklyPct / Math.max(1, (highTasks - 2) * 3.8 + stdPrompts * 0.45 + repoScans * 2.5)).toFixed(1)} days.`
          : repoScans >= 1
            ? 'Tip: Skip Full Folder Scans today to stretch your weekly runway.'
            : 'Tip: Trim Normal Quick Questions today to protect your 7-day ceiling.';

  async function syncFromLocalBackend(tokenOverride?: string) {
    const tok = (tokenOverride ?? bearerToken).trim();
    if (!tok) {
      setSyncMessage(null);
      setBackendError('Optional: paste your local token below to read live Antigravity logs, or launch via start_all.bat to auto-connect.');
      return;
    }
    try {
      setBackendError(null);
      setSyncMessage('Connecting to local Antigravity logs...');
      const headers = { Authorization: `Bearer ${tok}` };
      const [ovRes, convRes] = await Promise.all([
        fetch(`${API_BASE}/api/v1/overview`, { headers }),
        fetch(`${API_BASE}/api/v1/conversations`, { headers }),
      ]);
      if (!ovRes.ok) {
        setIsLiveSynced(false);
        setSyncMessage(null);
        setBackendError(`Local backend returned HTTP ${ovRes.status}. Check your token.`);
        return;
      }
      const ovData: QuotaOverview = await ovRes.json();
      setOverview(ovData);
      if (convRes.ok) setConversations(await convRes.json());
      setIsLiveSynced(true);
      setLiveMode(true);
      setSyncMessage(`Connected! Loaded ${ovData.coverage.covered_conversations} chats (${(ovData.total_input_tokens + ovData.total_output_tokens).toLocaleString()} tokens).`);
    } catch {
      setIsLiveSynced(false);
      setSyncMessage(null);
      setBackendError('Local backend is not running on 127.0.0.1:8000 yet. Start it with start_all.bat (or keep using Demo Mode).');
    }
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlTok = params.get('token')?.trim();
    if (urlTok) {
      setBearerToken(urlTok);
      window.history.replaceState({}, '', window.location.pathname);
      void syncFromLocalBackend(urlTok);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
          setSnapStatus('Saved permanently to your local database.');
          return;
        }
      } catch {
        // fallback below
      }
    }

    setOverview((prev) => ({
      ...prev,
      five_hour_bucket: {
        ...prev.five_hour_bucket,
        remaining_pct: v5,
        reset_at: 'Updated manually',
        provenance_badge: 'Entered by you',
        data_nature: 'estimated',
      },
      weekly_bucket: {
        ...prev.weekly_bucket,
        remaining_pct: v7,
        reset_at: 'Updated manually',
        provenance_badge: 'Entered by you',
        data_nature: 'estimated',
      },
    }));
    setSnapStatus('Updated preview — turn on Live Mode in Privacy to save permanently.');
  }

  async function handleOptimize(promptOverride?: string) {
    const trimmed = (promptOverride ?? draftPrompt).trim();
    if (!trimmed) return;
    setCopied(false);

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
        execution_strategy: 'Simple question — answered directly without scanning your project.',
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

  function handleCopyImproved() {
    if (!optResult || !navigator.clipboard?.writeText) return;
    navigator.clipboard
      .writeText(optResult.improved_prompt)
      .then(() => {
        setCopied(true);
        if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
        copyTimerRef.current = window.setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => setCopied(false));
  }

  const activeSlide = HERO_SLIDES[slideIdx];
  const activeGuide = TRAINING_MODULES[selectedTraining];

  return (
    <div className="page-wrap">
      {/* Top Bar */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="neu-logo-badge" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="10.5" stroke="var(--well)" strokeWidth="3" />
              <path d="M6.5 18.5A9 9 0 1 1 21.5 18.5" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
              <line x1="14" y1="14" x2="19.5" y2="8.5" stroke="var(--text)" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="14" cy="14" r="2.2" fill="var(--accent)" />
            </svg>
          </div>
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

      {/* TAB 1: OVERVIEW (HERO + 3-STEP GUIDE + QUOTA & CHATS) */}
      {activeTab === 'overview' && (
        <>
          <section className="neu-card" style={{ marginBottom: 24 }}>
            <div className="grid-2" style={{ alignItems: 'center' }}>
              <div>
                <span className="neu-badge accent">STOP GUESSING YOUR QUOTA</span>
                <h1 style={{ fontSize: 'clamp(30px, 4.4vw, 48px)', lineHeight: 1.08, fontWeight: 800, margin: '14px 0' }}>
                  Know when your Antigravity quota will run out — <span style={{ color: 'var(--accent-text)' }}>before it happens.</span>
                </h1>
                <p style={{ fontSize: 16, color: 'var(--muted)', marginBottom: 22 }}>
                  Your 5-hour timer resets, yet you suddenly get locked out for days. Why? Every 5-hour burst drains your 7-day weekly pool. Track both in one calm place.
                </p>
                <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'center' }}>
                  <a href="#simulator" className="neu-cta">
                    Check My Weekly Runway <ArrowRight size={16} />
                  </a>
                  <button
                    type="button"
                    className={`neu-btn-soft ${liveMode ? 'active' : ''}`}
                    onClick={() => {
                      const next = !liveMode;
                      setLiveMode(next);
                      if (next) void syncFromLocalBackend();
                      else { setIsLiveSynced(false); setBackendError(null); setOverview(DEMO_OVERVIEW); setConversations(DEMO_CONVERSATIONS); }
                    }}
                  >
                    {liveMode ? 'Live Local Mode: ON' : 'Demo Mode (Safe Preview)'}
                  </button>
                </div>
                {backendError && <div className="neu-badge accent" style={{ marginTop: 12 }}>{backendError}</div>}
              </div>

              <div className="neu-well" style={{ padding: 22, display: 'grid', gap: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: 11, fontWeight: 800, color: 'var(--accent-text)' }}>{activeSlide.tag}</span>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button
                      type="button"
                      className="neu-circle-btn"
                      style={{ width: 34, height: 34, borderWidth: 1.5 }}
                      aria-label="Previous slide"
                      onClick={() => setSlideIdx((i) => (i + HERO_SLIDES.length - 1) % HERO_SLIDES.length)}
                    >
                      <ArrowLeft size={14} />
                    </button>
                    <button
                      type="button"
                      className="neu-circle-btn"
                      style={{ width: 34, height: 34, borderWidth: 1.5 }}
                      aria-label="Next slide"
                      onClick={() => setSlideIdx((i) => (i + 1) % HERO_SLIDES.length)}
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>

                <div className="neu-card" style={{ padding: 18, borderRadius: 22 }}>
                  <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 6 }}>{activeSlide.title}</div>
                  <p style={{ fontSize: 13, color: 'var(--muted)', marginBottom: 12 }}>{activeSlide.body}</p>
                  <div style={{ height: 8, borderRadius: 999, background: 'var(--well)', boxShadow: 'var(--shadow-in)', overflow: 'hidden', marginBottom: 12 }}>
                    <div style={{ width: `${activeSlide.barPct}%`, height: '100%', borderRadius: 999, background: 'var(--accent)', transition: 'width 0.35s ease' }} />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="neu-badge">{activeSlide.metricLabel}</span>
                    <span className="neu-badge accent">{activeSlide.metricValue}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div className="step-dots" role="tablist" aria-label="Walkthrough slides">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.tag}
                        type="button"
                        role="tab"
                        aria-selected={slideIdx === idx}
                        aria-label={`Slide ${idx + 1}`}
                        className={`step-dot ${slideIdx === idx ? 'active' : ''}`}
                        onClick={() => setSlideIdx(idx)}
                      />
                    ))}
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>100% local · Zero cloud tracking</span>
                </div>
              </div>
            </div>
          </section>

          <section className="grid-3" style={{ marginBottom: 24 }}>
            {SIMPLE_STEPS.map((s) => (
              <div key={s.step} className="neu-card" style={{ padding: 22 }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--accent-text)' }}>STEP {s.step}</div>
                <h2 style={{ fontSize: 18, margin: '6px 0' }}>{s.title}</h2>
                <p style={{ fontSize: 14, color: 'var(--muted)' }}>{s.text}</p>
              </div>
            ))}
          </section>

          <div className="grid-2" style={{ marginBottom: 24 }}>
          <div className="neu-card" style={{ display: 'grid', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <h2 style={{ fontSize: 20 }}>Your Quota Right Now</h2>
              <span className="neu-badge" title="Older encrypted files are skipped automatically">
                {overview.coverage.display_text}
              </span>
            </div>
            <RecessedRingGauge
              pct={overview.five_hour_bucket.remaining_pct}
              label="5-Hour Window"
              subtitle={
                overview.five_hour_bucket.reset_at === 'Updated manually'
                  ? 'Updated manually · check Antigravity for reset time'
                  : `Resets in ${overview.five_hour_bucket.reset_at ?? 'Unknown'}`
              }
              badge={overview.five_hour_bucket.provenance_badge}
            />
            <RecessedRingGauge
              pct={overview.weekly_bucket.remaining_pct}
              label="7-Day Weekly Cap"
              subtitle={
                overview.weekly_bucket.reset_at === 'Updated manually'
                  ? 'Updated manually · check Antigravity for reset time'
                  : `Resets in ${overview.weekly_bucket.reset_at ?? 'Unknown'}`
              }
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

            <form onSubmit={handleApplySnapshot} className="neu-well" style={{ display: 'grid', gap: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-text)' }}>
                UPDATE YOUR NUMBERS FROM ANTIGRAVITY
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: 10, alignItems: 'end' }}>
                <div>
                  <label htmlFor="in5h" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--muted)', marginBottom: 6 }}>
                    5-Hour % left
                  </label>
                  <div className="neu-input-wrap">
                    <Clock size={14} color="var(--muted)" />
                    <input id="in5h" className="neu-input-field" type="number" min={0} max={100} value={snap5h} onChange={(e) => setSnap5h(e.target.value)} />
                    <span style={{ fontSize: 12, color: 'var(--muted)' }}>%</span>
                  </div>
                </div>
                <div>
                  <label htmlFor="in7d" style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--muted)', marginBottom: 6 }}>
                    7-Day % left
                  </label>
                  <div className="neu-input-wrap">
                    <Calendar size={14} color="var(--muted)" />
                    <input id="in7d" className="neu-input-field" type="number" min={0} max={100} value={snap7d} onChange={(e) => setSnap7d(e.target.value)} />
                    <span style={{ fontSize: 12, color: 'var(--muted)' }}>%</span>
                  </div>
                </div>
                <button type="submit" className="neu-circle-btn" title="Save numbers" aria-label="Save quota snapshot">
                  <ArrowRight size={18} />
                </button>
              </div>
              {snapStatus && <div style={{ fontSize: 12, color: 'var(--accent-text)', fontWeight: 600 }}>{snapStatus}</div>}
            </form>
          </div>

          <div className="neu-card" style={{ gridColumn: '1 / -1' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
              <div>
                <h2 style={{ fontSize: 20 }}>Recent Chats ({overview.coverage.source_attribution})</h2>
                <p style={{ fontSize: 12, color: 'var(--muted)' }}>
                  Older encrypted files are skipped automatically · Orange bar = context reused from earlier turns for free.
                </p>
              </div>
              <span className="neu-badge">{isLiveSynced ? 'Live local logs' : 'Sample data (safe preview)'}</span>
            </div>
            <div style={{ display: 'grid', gap: 12 }}>
              {conversations.map((c) => {
                const tot = Math.max(1, c.input_tokens + c.cache_read_tokens + c.output_tokens);
                const cacheShare = Math.round((c.cache_read_tokens / tot) * 100);
                return (
                  <div key={c.conversation_id} className="neu-well" style={{ display: 'grid', gap: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
                      <div>
                        <strong>{c.title_sanitized}</strong>
                        <div style={{ fontSize: 12, color: 'var(--muted)' }}>{c.model} · {c.step_count} steps</div>
                      </div>
                      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                        <span className="neu-badge accent">Reused free: {cacheShare}%</span>
                        <span className="neu-badge">New input: {c.input_tokens.toLocaleString()}</span>
                        <span className="neu-badge">Reply: {c.output_tokens.toLocaleString()}</span>
                      </div>
                    </div>
                    <div style={{ height: 8, borderRadius: 999, background: 'var(--well)', boxShadow: 'var(--shadow-in)', overflow: 'hidden', display: 'flex' }}>
                      <div style={{ width: `${cacheShare}%`, background: 'var(--accent)' }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        </>
      )}

      {/* TAB 2: PROMPT HELPER */}
      {activeTab === 'optimizer' && (
        <section className="neu-card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 6 }}>Prompt Helper (Save Quota Before Sending)</h2>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 14 }}>
            Paste a rough prompt or try an example below. We trim wasted scans while keeping your exact goal.
          </p>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
            {PROMPT_EXAMPLES.map((ex) => (
              <button
                key={ex.label}
                type="button"
                className="neu-btn-soft"
                onClick={() => { setDraftPrompt(ex.text); void handleOptimize(ex.text); }}
              >
                Try: {ex.label}
              </button>
            ))}
          </div>
          <div className="grid-2">
            <div>
              <label htmlFor="draftPrompt" style={{ display: 'block', fontSize: 13, fontWeight: 600, marginBottom: 8 }}>Your Draft Prompt</label>
              <textarea id="draftPrompt" className="neu-textarea" rows={5} value={draftPrompt} onChange={(e) => setDraftPrompt(e.target.value)} />
              <div style={{ marginTop: 14 }}>
                <button type="button" className="neu-cta" onClick={() => void handleOptimize()}>
                  Clean Up My Prompt <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <div className="neu-well">
              {optResult ? (
                <div style={{ display: 'grid', gap: 10, fontSize: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                    <span className="neu-badge accent">{optResult.simple_task_bypass ? 'Simple Question — Kept Short' : 'Scoped Plan Ready'}</span>
                    <button type="button" className="neu-btn-soft" style={{ padding: '6px 12px', fontSize: 12 }} onClick={handleCopyImproved}>
                      {copied ? <><Check size={12} /> Copied!</> : <><Copy size={12} /> Copy Prompt</>}
                    </button>
                  </div>
                  <div className="neu-card" style={{ padding: 14, borderRadius: 16 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--muted)', marginBottom: 8 }}>ESTIMATED BURN: BEFORE VS. AFTER</div>
                    <div style={{ display: 'grid', gap: 8, fontSize: 11 }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                          <span>Before (vague)</span><span>100%</span>
                        </div>
                        <div style={{ height: 8, borderRadius: 999, background: 'var(--well)', boxShadow: 'var(--shadow-in)', overflow: 'hidden' }}>
                          <div style={{ width: '100%', height: '100%', background: 'var(--muted)', opacity: 0.45 }} />
                        </div>
                      </div>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                          <span>After (focused)</span><span style={{ color: 'var(--accent-text)', fontWeight: 700 }}>{optResult.simple_task_bypass ? '30%' : '55%'}</span>
                        </div>
                        <div style={{ height: 8, borderRadius: 999, background: 'var(--well)', boxShadow: 'var(--shadow-in)', overflow: 'hidden' }}>
                          <div style={{ width: optResult.simple_task_bypass ? '30%' : '55%', height: '100%', background: 'var(--accent)', transition: 'width 0.35s ease' }} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: 13 }}>{optResult.improved_prompt}</pre>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}><strong>Plan:</strong> {optResult.execution_strategy}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}><strong>Why it saves quota:</strong> {optResult.efficiency_improvements.join(' ')}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}><strong>Assumptions:</strong> {optResult.assumptions.join(' ')}</div>
                  {optResult.missing_information.length > 0 && (
                    <div style={{ fontSize: 12, color: 'var(--accent-text)' }}>{optResult.missing_information.join(' ')}</div>
                  )}
                </div>
              ) : (
                <p style={{ color: 'var(--muted)', fontSize: 14 }}>Click <strong>Clean Up My Prompt</strong> or pick an example button to see a leaner version.</p>
              )}
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: SIMPLE GUIDE (Interactive Master-Detail) */}
      {activeTab === 'trainings' && (
        <section className="neu-card" style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 14 }}>Simple Guides & Trainings</h2>
          <div className="grid-2" style={{ alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: 10 }}>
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
                  <div style={{ fontSize: 11, fontWeight: 800, color: 'var(--accent-text)' }}>GUIDE {m.num}</div>
                  <div style={{ fontSize: 16, fontWeight: 700, marginTop: 2 }}>{m.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--muted)' }}>{m.summary}</div>
                </button>
              ))}
            </div>
            <div className="neu-well" style={{ padding: 22 }}>
              <span className="neu-badge accent">SELECTED GUIDE {activeGuide.num}</span>
              <h3 style={{ fontSize: 20, margin: '10px 0 8px' }}>{activeGuide.title}</h3>
              <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 14 }}>{activeGuide.summary}</p>
              <ol style={{ paddingLeft: 20, fontSize: 14, display: 'grid', gap: 10 }}>
                {activeGuide.steps.map((st) => <li key={st}>{st}</li>)}
              </ol>
            </div>
          </div>
        </section>
      )}

      {/* TAB 4: PRIVACY */}
      {activeTab === 'privacy' && (
        <section className="neu-card" style={{ marginBottom: 24 }}>
          <span className="neu-badge">OPTIONAL — SKIP IF USING MANUAL NUMBERS</span>
          <h2 style={{ fontSize: 22, margin: '10px 0 8px' }}>Privacy & Local Connection</h2>
          <p style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 16 }}>
            Everything stays on your laptop. Raw prompts and private thinking notes are stripped before saving stats.
          </p>
          <div className="grid-2" style={{ marginBottom: 18 }}>
            <div className="neu-well">
              <strong style={{ color: 'var(--accent-text)', fontSize: 13 }}>YOUR LAPTOP (127.0.0.1)</strong>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>Reads local Antigravity token totals and saves your snapshots in a local database.</p>
            </div>
            <div className="neu-well">
              <strong style={{ fontSize: 13 }}>THE INTERNET (0 BYTES SENT)</strong>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>Zero telemetry, zero cloud sync, zero hidden API calls.</p>
            </div>
          </div>
          <div className="neu-well" style={{ maxWidth: 560, display: 'grid', gap: 10 }}>
            <label htmlFor="tokInput" style={{ fontSize: 13, fontWeight: 600 }}>
              Local Session Token (from backend/data/.session_token in your app folder)
            </label>
            <div style={{ display: 'flex', gap: 10 }}>
              <div className="neu-input-wrap" style={{ flex: 1 }}>
                <Lock size={14} color="var(--muted)" />
                <input id="tokInput" className="neu-input-field" type="password" placeholder="Paste token to connect live logs..." value={bearerToken} onChange={(e) => setBearerToken(e.target.value)} />
              </div>
              <button type="button" className="neu-cta" onClick={() => void syncFromLocalBackend()}>Sync</button>
            </div>
            {syncMessage && (
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span className="neu-badge accent">{syncMessage}</span>
                {isLiveSynced && (
                  <button type="button" className="neu-btn-soft" onClick={() => setActiveTab('overview')}>
                    View Live Overview <ArrowRight size={13} />
                  </button>
                )}
              </div>
            )}
            {backendError && <div className="neu-badge accent">{backendError}</div>}
            <p style={{ fontSize: 12, color: 'var(--muted)' }}>
              Note: Antigravity Chat does not expose your 5h/7d % to third-party apps yet, so type those two % numbers in Overview once per session.
            </p>
          </div>
        </section>
      )}

      {/* INTERACTIVE RUNWAY SIMULATOR WITH CIRCULAR TICK DIAL & PRESETS */}
      <section id="simulator" className="neu-card">
        <div className="grid-2" style={{ alignItems: 'center' }}>
          <div style={{ display: 'grid', gap: 14 }}>
            <div>
              <span className="neu-badge accent">HOW MANY PROMPTS DO YOU HAVE LEFT?</span>
              <h2 style={{ fontSize: 26, marginTop: 8 }}>Plan your prompts before you run out</h2>
              <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>
                Slide how many prompts you plan to send each day. The dial estimates how long your <strong>{weeklyPct}%</strong> weekly quota will last.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`neu-btn-soft ${highTasks === 1 && stdPrompts === 8 && repoScans === 0 ? 'active' : ''}`}
                onClick={() => { setHighTasks(1); setStdPrompts(8); setRepoScans(0); }}
              >
                Light Day
              </button>
              <button
                type="button"
                className={`neu-btn-soft ${highTasks === 4 && stdPrompts === 18 && repoScans === 1 ? 'active' : ''}`}
                onClick={() => { setHighTasks(4); setStdPrompts(18); setRepoScans(1); }}
              >
                Normal Day
              </button>
              <button
                type="button"
                className={`neu-btn-soft ${highTasks === 9 && stdPrompts === 35 && repoScans === 3 ? 'active' : ''}`}
                onClick={() => { setHighTasks(9); setStdPrompts(35); setRepoScans(3); }}
              >
                Heavy Sprint
              </button>
            </div>
            <div className="neu-well">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
                <span>Big Thinking Tasks / day</span><span>{highTasks}</span>
              </div>
              <input className="neu-slider" aria-label="Big Thinking Tasks per day" type="range" min={0} max={15} value={highTasks} onChange={(e) => setHighTasks(Number(e.target.value))} />
            </div>
            <div className="neu-well">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
                <span>Normal Quick Questions / day</span><span>{stdPrompts}</span>
              </div>
              <input className="neu-slider" aria-label="Normal Quick Questions per day" type="range" min={0} max={50} value={stdPrompts} onChange={(e) => setStdPrompts(Number(e.target.value))} />
            </div>
            <div className="neu-well">
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
                <span>Full Folder Scans / day</span><span>{repoScans}</span>
              </div>
              <input className="neu-slider" aria-label="Full Folder Scans per day" type="range" min={0} max={10} value={repoScans} onChange={(e) => setRepoScans(Number(e.target.value))} />
            </div>
            <div style={{ fontSize: 13, color: 'var(--accent-text)', fontWeight: 600 }}>{coachTip}</div>
          </div>

          <div style={{ display: 'grid', gap: 14, justifyItems: 'center' }}>
            <TickRunwayDial days={runwayDays} weeklyPct={weeklyPct} />
            <div className="neu-well" style={{ width: '100%', textAlign: 'center', display: 'grid', gap: 4 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-text)' }}>ESTIMATED PROMPTS REMAINING</div>
              <div style={{ fontSize: 15, fontWeight: 700 }}>
                ~{estBigTasksLeft} Big Tasks <span style={{ color: 'var(--muted)', fontWeight: 500 }}>or</span> ~{estQuickQuestionsLeft} Quick Questions
              </div>
            </div>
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
