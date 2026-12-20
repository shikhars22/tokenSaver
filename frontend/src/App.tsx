import React, { useState } from 'react';
import { ArrowUpRight, BookOpen, Cpu, ShieldCheck, Sliders, Sparkles, Terminal } from 'lucide-react';
import {
  DEMO_CONVERSATIONS,
  DEMO_OVERVIEW,
  EXPLODED_LAYERS,
  GITHUB_REPO_URL,
  TRAINING_MODULES,
} from './data/demoData';
import { CircularDial, ToggleSquash, VerticalCapsuleMeter } from './components/TactileControls';
import { ConversationRecord, PromptOptimizeResponse, QuotaOverview } from './types';

type ActiveTab = 'overview' | 'optimizer' | 'trainings' | 'settings';

const API_BASE = 'http://127.0.0.1:8000';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [liveMode, setLiveMode] = useState(false);
  const [bearerToken, setBearerToken] = useState('');
  const [backendError, setBackendError] = useState<string | null>(null);
  const [overview, setOverview] = useState<QuotaOverview>(DEMO_OVERVIEW);
  const [conversations, setConversations] = useState<ConversationRecord[]>(DEMO_CONVERSATIONS);

  // What-If Simulator State
  const [highTasks, setHighTasks] = useState(4);
  const [stdPrompts, setStdPrompts] = useState(18);
  const [repoScans, setRepoScans] = useState(1);

  // Manual Snapshot State
  const [snap5h, setSnap5h] = useState('68');
  const [snap7d, setSnap7d] = useState('29');
  const [snapStatus, setSnapStatus] = useState<string | null>(null);

  // Prompt Optimizer State
  const [draftPrompt, setDraftPrompt] = useState('Check my repo and fix the login bug and add tests.');
  const [optResult, setOptResult] = useState<PromptOptimizeResponse | null>(null);

  // Training Module Accordion
  const [selectedTraining, setSelectedTraining] = useState(0);

  const weeklyPct = overview.weekly_bucket.remaining_pct ?? 29;
  const dailyBurn = highTasks * 3.8 + stdPrompts * 0.45 + repoScans * 2.5;
  const runwayDays = (dailyBurn <= 0 ? 7.0 : Math.min(7.0, weeklyPct / dailyBurn)).toFixed(1);

  async function syncFromLocalBackend(tokenOverride?: string) {
    const tok = (tokenOverride ?? bearerToken).trim();
    if (!tok) {
      setBackendError('Enter your local session bearer token in Privacy/Settings to sync live 127.0.0.1 telemetry.');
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
        setBackendError(`Local backend returned HTTP ${ovRes.status}. Check bearer token.`);
        return;
      }
      const ovJson: QuotaOverview = await ovRes.json();
      setOverview(ovJson);
      if (convRes.ok) {
        const convJson: ConversationRecord[] = await convRes.json();
        setConversations(convJson);
      }
    } catch {
      setBackendError('Local backend (127.0.0.1:8000) unreachable; showing cached/demo state.');
    }
  }

  function handleToggleMode() {
    const next = !liveMode;
    setLiveMode(next);
    if (next) {
      void syncFromLocalBackend();
    } else {
      setBackendError(null);
      setOverview(DEMO_OVERVIEW);
      setConversations(DEMO_CONVERSATIONS);
    }
  }

  async function handleApplySnapshot(e: React.FormEvent) {
    e.preventDefault();
    const n5 = Number(snap5h);
    const n7 = Number(snap7d);
    if (Number.isNaN(n5) || Number.isNaN(n7)) {
      setSnapStatus('Enter valid numeric percentages (0-100).');
      return;
    }
    const v5 = Math.min(100, Math.max(0, n5));
    const v7 = Math.min(100, Math.max(0, n7));

    if (liveMode && bearerToken.trim()) {
      try {
        const res = await fetch(`${API_BASE}/api/v1/snapshot`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${bearerToken.trim()}`,
          },
          body: JSON.stringify({ five_hour_remaining_pct: v5, weekly_remaining_pct: v7 }),
        });
        if (res.ok) {
          await syncFromLocalBackend();
          setSnapStatus('Snapshot persisted to local SQLite.');
          return;
        }
      } catch {
        setSnapStatus('Backend unreachable; applied locally in session only.');
      }
    }

    setOverview((prev) => ({
      ...prev,
      five_hour_bucket: {
        ...prev.five_hour_bucket,
        remaining_pct: v5,
        reset_at: 'Manual entry',
        provenance_badge: 'Manual Snapshot',
        data_nature: 'estimated',
      },
      weekly_bucket: {
        ...prev.weekly_bucket,
        remaining_pct: v7,
        reset_at: 'Manual entry',
        provenance_badge: 'Manual Snapshot',
        data_nature: 'estimated',
      },
    }));
    setSnapStatus('Snapshot applied in session.');
  }

  async function handleOptimize() {
    const trimmed = draftPrompt.trim();
    if (!trimmed) return;

    if (liveMode && bearerToken.trim()) {
      try {
        const res = await fetch(`${API_BASE}/api/v1/optimize`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${bearerToken.trim()}`,
          },
          body: JSON.stringify({
            draft_prompt: trimmed,
            workspace_skills: ['tactile-industrial-ui', 'solution-development-lifecycle'],
          }),
        });
        if (res.ok) {
          setOptResult(await res.json());
          return;
        }
      } catch {
        // Fallback to local client optimizer
      }
    }

    const isSimple = trimmed.split(/\s+/).length <= 14 && /^(what is|define|explain|how do i|convert)/i.test(trimmed);
    if (isSimple) {
      setOptResult({
        original_goal: trimmed,
        improved_prompt: trimmed,
        relevant_skills: [],
        execution_strategy: 'Simple-task bypass: direct single-turn answer (zero repo scans, zero subagents).',
        efficiency_improvements: ['Avoided unnecessary repo scan (~70% token savings).'],
        assumptions: ['No file edits needed.'],
        missing_information: [],
        simple_task_bypass: true,
      });
      return;
    }

    const missing: string[] = [];
    if (!/[\\/.](py|ts|tsx|js|md)\b/i.test(trimmed) && !trimmed.includes('/') && !trimmed.includes('\\')) {
      missing.push('Exact target file path is not specified.');
    }
    setOptResult({
      original_goal: trimmed,
      improved_prompt: `Goal: ${trimmed}\n1. Inspect only directly relevant files first.\n2. Run targeted tests (pytest/vitest) after edits and report observed results.`,
      relevant_skills: ['tactile-industrial-ui', 'solution-development-lifecycle'],
      execution_strategy: 'Targeted file lookup -> incremental edit -> local test verification.',
      efficiency_improvements: [
        'Replaced broad repo scan with targeted file lookup (~45% input token reduction).',
        'Specified test criteria upfront to avoid multi-turn rework.',
      ],
      assumptions: ['User will review and paste into Antigravity Chat (no silent submission).'],
      missing_information: missing,
      simple_task_bypass: false,
    });
  }

  return (
    <div>
      {/* Floating Adaptive Chrome */}
      <header className="chrome">
        <a href="#hero" className="monogram" aria-label="AI Quota Saver Home">AQS</a>
        <nav className="nav-cluster" aria-label="Primary Navigation">
          <button type="button" className={`nav-btn ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
            <Sliders size={14} /> Overview
          </button>
          <button type="button" className={`nav-btn ${activeTab === 'optimizer' ? 'active' : ''}`} onClick={() => setActiveTab('optimizer')}>
            <Sparkles size={14} /> Optimizer
          </button>
          <button type="button" className={`nav-btn ${activeTab === 'trainings' ? 'active' : ''}`} onClick={() => setActiveTab('trainings')}>
            <BookOpen size={14} /> Docs & Trainings
          </button>
          <button type="button" className={`nav-btn ${activeTab === 'settings' ? 'active' : ''}`} onClick={() => setActiveTab('settings')}>
            <ShieldCheck size={14} /> Privacy
          </button>
          <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer" className="nav-btn primary">
            GitHub <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      {/* ACT 1: DARK STUDIO HERO + EXPLODED VIEW + ACTIVE TAB */}
      <section id="hero" className="dot-dark">
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
            <span className="mono" style={{ fontSize: 12, color: '#FF5F00' }}>
              01 · ANTIGRAVITY 2.42 STANDALONE CHAT (WINDOWS)
            </span>
            <span className="mono" style={{ fontSize: 12, color: '#9ca3af' }}>
              LOCAL-FIRST · ZERO EGRESS
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(38px, 6vw, 82px)', lineHeight: 0.98, letterSpacing: '-0.04em', marginBottom: 20 }}>
            Never lose Antigravity <span style={{ color: '#9ca3af' }}>quota </span>
            <span style={{ color: '#FF5F00' }}>unexpectedly.</span>
          </h1>
          <p style={{ maxWidth: 660, color: '#cbd5e1', fontSize: 17, marginBottom: 26 }}>
            Tactile 3D quota intelligence, honest local transcript attribution, a Goal-First Prompt Optimizer, and interactive trainings—built for a 16 GB RAM Windows laptop with zero AI slop.
          </p>

          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center', marginBottom: 24 }}>
            <a href="#simulator" className="pill-cta">
              Simulate Weekly Runway <span className="cap">→</span>
            </a>
            <a href={GITHUB_REPO_URL} target="_blank" rel="noreferrer" className="pill-cta ghost">
              View on GitHub <span className="cap">↗</span>
            </a>
            <ToggleSquash
              checked={liveMode}
              onToggle={handleToggleMode}
              label={liveMode ? 'Local Backend Mode (127.0.0.1)' : 'Static Demo Mode'}
            />
          </div>

          {backendError && (
            <div className="badge b-unavailable" style={{ marginBottom: 18 }}>{backendError}</div>
          )}

          {/* TAB 1: OVERVIEW + EXPLODED VIEW */}
          {activeTab === 'overview' && (
            <div className="grid-12">
              <div className="pedestal-card col-7">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                  <span className="mono" style={{ fontSize: 12, color: '#9ca3af' }}>QUOTA & TELEMETRY OVERVIEW</span>
                  <span className="badge b-estimated">{overview.weekly_bucket.provenance_badge}</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 18, marginBottom: 18 }}>
                  <div style={{ background: '#1a1c20', borderRadius: 20, padding: 18 }}>
                    <CircularDial
                      pct={overview.five_hour_bucket.remaining_pct}
                      label="5-HOUR WINDOW"
                      subtitle={`Resets in ${overview.five_hour_bucket.reset_at ?? 'Unknown'}`}
                    />
                  </div>
                  <div style={{ background: '#1a1c20', borderRadius: 20, padding: 18 }}>
                    <CircularDial
                      pct={overview.weekly_bucket.remaining_pct}
                      label="7-DAY CEILING"
                      subtitle={`Resets in ${overview.weekly_bucket.reset_at ?? 'Unknown'}`}
                    />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <span className="badge b-measured">Measured (Transcripts)</span>
                  <span className="badge b-internal">Internal / Unverified Schema</span>
                  <span className="badge b-estimated">{overview.coverage.display_text}</span>
                  <span className="badge b-internal">{overview.coverage.source_attribution}</span>
                </div>
              </div>

              <div className="pedestal-card col-5" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div className="mono" style={{ fontSize: 12, color: '#9ca3af', marginBottom: 14 }}>TOKEN & CACHE CAPSULE</div>
                  <VerticalCapsuleMeter
                    inputTokens={overview.total_input_tokens}
                    cacheTokens={overview.total_cache_read_tokens}
                    outputTokens={overview.total_output_tokens}
                  />
                </div>
                <form onSubmit={handleApplySnapshot} style={{ marginTop: 18, borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 14 }}>
                  <div className="mono" style={{ fontSize: 11, color: '#FF5F00', marginBottom: 8 }}>
                    MANUAL SNAPSHOT FALLBACK (NO AGY CLI NEEDED)
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 8 }}>
                    <input aria-label="5h %" type="number" min={0} max={100} value={snap5h} onChange={(e) => setSnap5h(e.target.value)} />
                    <input aria-label="7d %" type="number" min={0} max={100} value={snap7d} onChange={(e) => setSnap7d(e.target.value)} />
                    <button type="submit" className="nav-btn primary">Save</button>
                  </div>
                  {snapStatus && <div style={{ fontSize: 12, color: '#4ade80', marginTop: 6 }}>{snapStatus}</div>}
                </form>
              </div>

              {/* "WHAT'S INSIDE" EXPLODED USAGE VIEW */}
              <div className="pedestal-card col-12">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 16 }}>
                  <div>
                    <span className="mono" style={{ fontSize: 11, color: '#FF5F00' }}>EXPERIENCE B · EXPLODED VIEW</span>
                    <h2 style={{ fontSize: 32, marginTop: 4 }}>
                      What’s <span style={{ color: '#FF5F00' }}>inside.</span>
                    </h2>
                  </div>
                  <span className="mono" style={{ fontSize: 11, color: '#9ca3af' }}>SEVEN LAYERS · ONE REQUEST CYCLE</span>
                </div>
                <div style={{ display: 'grid', gap: 10 }}>
                  {EXPLODED_LAYERS.map((layer) => (
                    <div key={layer.id} className="exploded-row">
                      <span className="mono" style={{ fontSize: 13, color: '#FF5F00', fontWeight: 700 }}>{layer.id}</span>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div>
                          <strong style={{ fontSize: 14 }}>{layer.name}</strong>
                          <div style={{ fontSize: 12, color: '#9ca3af' }}>{layer.desc}</div>
                        </div>
                        <div className="leader-line" />
                        <span className="orange-dot" />
                      </div>
                      <span className={`badge ${layer.badgeClass}`}>{layer.badge}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CONVERSATION ATTRIBUTION TABLE */}
              <div className="pedestal-card col-12">
                <div className="mono" style={{ fontSize: 12, color: '#9ca3af', marginBottom: 12 }}>
                  CONVERSATION ATTRIBUTION ({overview.coverage.source_attribution})
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                    <thead>
                      <tr style={{ color: '#9ca3af', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                        <th style={{ padding: '10px 8px' }}>Conversation</th>
                        <th style={{ padding: '10px 8px' }}>Model</th>
                        <th style={{ padding: '10px 8px' }}>Input</th>
                        <th style={{ padding: '10px 8px' }}>Cache Hit</th>
                        <th style={{ padding: '10px 8px' }}>Output</th>
                        <th style={{ padding: '10px 8px' }}>Provenance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {conversations.map((c) => (
                        <tr key={c.conversation_id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                          <td style={{ padding: '12px 8px', fontWeight: 600 }}>{c.title_sanitized}</td>
                          <td style={{ padding: '12px 8px', color: '#cbd5e1' }}>{c.model}</td>
                          <td style={{ padding: '12px 8px' }}>{c.input_tokens.toLocaleString()}</td>
                          <td style={{ padding: '12px 8px', color: '#4ade80' }}>{c.cache_read_tokens.toLocaleString()}</td>
                          <td style={{ padding: '12px 8px' }}>{c.output_tokens.toLocaleString()}</td>
                          <td style={{ padding: '12px 8px' }}><span className="badge b-internal">{c.provenance_badge}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: GOAL-FIRST PROMPT OPTIMIZER (CAPABILITY C) */}
          {activeTab === 'optimizer' && (
            <div className="pedestal-card">
              <div className="mono" style={{ fontSize: 12, color: '#FF5F00', marginBottom: 8 }}>
                CAPABILITY C · GOAL-FIRST PROMPT OPTIMIZER (NO SILENT SUBMISSION)
              </div>
              <div className="grid-12" style={{ marginTop: 14 }}>
                <div className="col-6">
                  <label htmlFor="draftPrompt" style={{ display: 'block', fontSize: 13, marginBottom: 8, color: '#9ca3af' }}>
                    Draft Prompt (processed locally)
                  </label>
                  <textarea
                    id="draftPrompt"
                    rows={5}
                    value={draftPrompt}
                    onChange={(e) => setDraftPrompt(e.target.value)}
                  />
                  <button type="button" className="pill-cta" style={{ marginTop: 14 }} onClick={handleOptimize}>
                    Refine Prompt <span className="cap">→</span>
                  </button>
                </div>
                <div className="col-6" style={{ background: '#1a1c20', borderRadius: 20, padding: 20 }}>
                  {optResult ? (
                    <div style={{ display: 'grid', gap: 10, fontSize: 13 }}>
                      <div>
                        <span className="badge b-measured">
                          {optResult.simple_task_bypass ? 'Simple-Task Bypass Active' : 'Scoped Execution Plan'}
                        </span>
                      </div>
                      <div><strong>Original Goal:</strong> {optResult.original_goal}</div>
                      <pre style={{ whiteSpace: 'pre-wrap', background: '#121316', padding: 12, borderRadius: 12, fontSize: 12 }}>
                        {optResult.improved_prompt}
                      </pre>
                      <div><strong>Strategy:</strong> {optResult.execution_strategy}</div>
                      {optResult.relevant_skills.length > 0 && (
                        <div><strong>Recommended Skills:</strong> {optResult.relevant_skills.join(', ')}</div>
                      )}
                      <div><strong>Efficiency Improvements:</strong> {optResult.efficiency_improvements.join(' ')}</div>
                      <div><strong>Assumptions:</strong> {optResult.assumptions.join(' ')}</div>
                      {optResult.missing_information.length > 0 && (
                        <div style={{ color: '#fbbf24' }}>
                          <strong>Missing Info:</strong> {optResult.missing_information.join(' ')}
                        </div>
                      )}
                    </div>
                  ) : (
                    <p style={{ color: '#9ca3af', fontSize: 14 }}>
                      Click <strong>Refine Prompt</strong> to inspect goal preservation, skill reuse, and token-saving scope without auto-submitting.
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: DOCS & 4 TRAINING MODULES (EXPERIENCE D) */}
          {activeTab === 'trainings' && (
            <div className="pedestal-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
                <span className="mono" style={{ fontSize: 12, color: '#FF5F00' }}>
                  EXPERIENCE D · PRODUCT DOCS & 4 TRAINING MODULES
                </span>
                <div style={{ display: 'flex', gap: 10 }}>
                  <a href={`${GITHUB_REPO_URL}/releases`} target="_blank" rel="noreferrer" className="nav-btn">Releases ↗</a>
                  <a href={`${GITHUB_REPO_URL}/blob/main/README.md`} target="_blank" rel="noreferrer" className="nav-btn">Docs & Contributing ↗</a>
                </div>
              </div>
              <div className="grid-12">
                {TRAINING_MODULES.map((m, idx) => (
                  <button
                    key={m.num}
                    type="button"
                    className="col-6"
                    style={{
                      textAlign: 'left',
                      color: '#fff',
                      background: selectedTraining === idx ? '#1f2228' : '#1a1c20',
                      border: selectedTraining === idx ? '1px solid #FF5F00' : '1px solid rgba(255,255,255,0.06)',
                      borderRadius: 22,
                      padding: 20,
                      cursor: 'pointer',
                    }}
                    onClick={() => setSelectedTraining(idx)}
                  >
                    <div className="mono" style={{ fontSize: 11, color: '#FF5F00' }}>MODULE {m.num}</div>
                    <h3 style={{ fontSize: 18, margin: '6px 0' }}>{m.title}</h3>
                    <p style={{ fontSize: 13, color: '#9ca3af', marginBottom: 12 }}>{m.summary}</p>
                    <ol style={{ paddingLeft: 18, fontSize: 13, color: '#e5e7eb', display: 'grid', gap: 6 }}>
                      {m.steps.map((s) => <li key={s}>{s}</li>)}
                    </ol>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PRIVACY, SECURITY & DIAGNOSTICS */}
          {activeTab === 'settings' && (
            <div className="pedestal-card">
              <div className="mono" style={{ fontSize: 12, color: '#FF5F00', marginBottom: 12 }}>
                SECURITY, ZERO-EGRESS & LOCAL DIAGNOSTICS
              </div>
              <div style={{ display: 'grid', gap: 14, fontSize: 14 }}>
                <div><Cpu size={15} style={{ verticalAlign: 'middle' }} /> <strong>Active Target:</strong> Google Antigravity 2.42+ standalone Chat on Windows (Claude & Codex remain deferred).</div>
                <div><Terminal size={15} style={{ verticalAlign: 'middle' }} /> <strong>agy CLI Status:</strong> {overview.agy_cli_available ? 'Detected' : 'Not on PATH — Manual Snapshot fallback active'}.</div>
                <div><ShieldCheck size={15} style={{ verticalAlign: 'middle' }} /> <strong>Zero Egress:</strong> Local runtime enforces 0 non-loopback calls; raw prompts & thinking traces stripped.</div>
                <div style={{ maxWidth: 460 }}>
                  <label htmlFor="tokInput" style={{ display: 'block', fontSize: 12, color: '#9ca3af', marginBottom: 6 }}>
                    Local Session Bearer Token (from backend/data/.session_token)
                  </label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <input
                      id="tokInput"
                      type="password"
                      placeholder="Paste local session token..."
                      value={bearerToken}
                      onChange={(e) => setBearerToken(e.target.value)}
                    />
                    <button type="button" className="nav-btn primary" onClick={() => void syncFromLocalBackend()}>
                      Sync
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ACT 2: LIGHT EDITORIAL WHAT-IF SIMULATOR + STICKY RUNWAY SUMMARY + FAQ */}
      <section id="simulator" className="dot-light">
        <div className="wrap">
          <span className="mono" style={{ fontSize: 12, color: '#FF5F00' }}>INTERACTIVE WORKLOAD SIMULATOR</span>
          <h2 style={{ fontSize: 'clamp(28px, 4vw, 48px)', letterSpacing: '-0.035em', margin: '10px 0 24px' }}>
            Test your weekly runway <span style={{ color: '#5c5c5c' }}>before you burn it.</span>
          </h2>

          <div className="split-layout">
            <div className="split-main">
              <div className="light-card">
                <h3 style={{ marginBottom: 16 }}>Daily Workload Mix (Estimated)</h3>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
                    <span>High-Thinking Agent Tasks / day</span><span>{highTasks}</span>
                  </div>
                  <input aria-label="High-Thinking Tasks" type="range" min={0} max={15} value={highTasks} onChange={(e) => setHighTasks(Number(e.target.value))} />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
                    <span>Standard Coding / Q&A Prompts / day</span><span>{stdPrompts}</span>
                  </div>
                  <input aria-label="Standard Prompts" type="range" min={0} max={50} value={stdPrompts} onChange={(e) => setStdPrompts(Number(e.target.value))} />
                </div>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
                    <span>Full Repo Scans / day</span><span>{repoScans}</span>
                  </div>
                  <input aria-label="Repo Scans" type="range" min={0} max={10} value={repoScans} onChange={(e) => setRepoScans(Number(e.target.value))} />
                </div>
                <span className="badge b-estimated" style={{ color: '#b45309', background: 'rgba(245,158,11,0.18)' }}>
                  Estimated Capacity · Never conflates API $ with AI Pro %
                </span>
              </div>

              <div>
                <details open>
                  <summary>Does AI Quota Saver send my prompts or conversations online? <span>▾</span></summary>
                  <p>No. Local mode binds strictly to 127.0.0.1 with zero non-loopback network calls and strips raw prompts and thinking traces.</p>
                </details>
                <details>
                  <summary>What if I don’t have the agy CLI installed on Windows? <span>▾</span></summary>
                  <p>You can enter your 5-hour and 7-day % via Manual Snapshot while still viewing local transcript token attribution.</p>
                </details>
              </div>
            </div>

            <aside className="split-sticky">
              <div className="sticky-head">
                <div className="mono" style={{ fontSize: 11, opacity: 0.85 }}>STICKY RUNWAY SUMMARY</div>
                <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: '-0.04em' }}>~{runwayDays} days</div>
                <div style={{ fontSize: 12, opacity: 0.9 }}>Estimated AI Pro weekly runway ({weeklyPct}% remaining)</div>
              </div>
              <p style={{ fontSize: 13, color: '#5c5c5c', marginBottom: 16 }}>
                High-thinking loops & repo scans consume weekly quota fastest. Use the Goal-First Prompt Optimizer before large tasks.
              </p>
              <a href={`${GITHUB_REPO_URL}/releases`} target="_blank" rel="noreferrer" className="pill-cta" style={{ width: '100%', justifyContent: 'space-between' }}>
                Get Source & Releases <span className="cap">↗</span>
              </a>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
