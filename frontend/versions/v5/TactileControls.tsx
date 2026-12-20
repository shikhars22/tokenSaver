import React, { useId } from 'react';
import { Moon, Sun } from 'lucide-react';

interface ThemeSwitchProps {
  theme: 'light' | 'dark';
  onToggle: () => void;
}

export const ThemeSwitch: React.FC<ThemeSwitchProps> = ({ theme, onToggle }) => (
  <button
    type="button"
    role="switch"
    aria-checked={theme === 'dark'}
    aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    className="theme-switch"
    onClick={onToggle}
  >
    <div className="theme-track-icons">
      <Sun size={12} />
      <Moon size={12} />
    </div>
    <div className="theme-knob">
      {theme === 'dark' ? <Moon size={14} /> : <Sun size={14} />}
    </div>
  </button>
);

interface RecessedRingGaugeProps {
  pct: number | null;
  label: string;
  subtitle: string;
  badge: string;
}

export const RecessedRingGauge: React.FC<RecessedRingGaugeProps> = ({
  pct,
  label,
  subtitle,
  badge,
}) => {
  const rawId = useId();
  const filterId = `ring-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const val = pct ?? 0;
  const r = 39;
  const circ = 2 * Math.PI * r;
  const dash = (Math.min(100, Math.max(0, val)) / 100) * circ;

  return (
    <div className="neu-well" style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      <div
        style={{
          width: 114,
          height: 114,
          borderRadius: '50%',
          background: 'var(--well)',
          boxShadow: 'var(--shadow-in)',
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: '50%',
            background: 'var(--surface)',
            boxShadow: 'var(--shadow-sm)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <svg width="96" height="96" viewBox="0 0 100 100" aria-label={label}>
            <defs>
              <filter id={filterId} x="-30%" y="-30%" width="160%" height="160%">
                <feDropShadow dx="0" dy="0" stdDeviation="2.2" floodColor="#ff5a2c" floodOpacity="0.6" />
              </filter>
            </defs>
            <circle cx="50" cy="50" r={r} fill="none" stroke="var(--well)" strokeWidth="6" strokeDasharray="2 5" />
            <circle
              cx="50"
              cy="50"
              r={r}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={`${dash} ${circ}`}
              transform="rotate(-90 50 50)"
              filter={`url(#${filterId})`}
              style={{ transition: 'stroke-dasharray 0.45s ease' }}
            />
            <text x="50" y="51" textAnchor="middle" fill="var(--text)" fontSize="20" fontWeight="800">
              {pct === null ? '—' : `${Math.round(pct)}%`}
            </text>
            <text x="50" y="65" textAnchor="middle" fill="var(--muted)" fontSize="9" fontWeight="700">
              LEFT
            </text>
          </svg>
        </div>
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-text)', textTransform: 'uppercase' }}>{label}</div>
        <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{subtitle}</div>
        <div style={{ marginTop: 8 }}>
          <span className="neu-badge">{badge}</span>
        </div>
      </div>
    </div>
  );
};

interface LiquidCapsuleProps {
  inputTokens: number;
  cacheTokens: number;
  outputTokens: number;
}

export const LiquidCapsule: React.FC<LiquidCapsuleProps> = ({
  inputTokens,
  cacheTokens,
  outputTokens,
}) => {
  const total = Math.max(1, inputTokens + cacheTokens + outputTokens);
  const cachePct = Math.round((cacheTokens / total) * 100);
  const outPct = Math.round((outputTokens / total) * 100);
  const fillPct = cachePct === 0 ? 0 : Math.max(6, cachePct);
  const verdict =
    cachePct >= 30
      ? `Great! ~${cachePct}% of tokens were reused for free.`
      : 'Tip: Keep chats focused to reuse more context.';

  return (
    <div className="neu-well" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
        <div
          style={{
            height: 120,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            textAlign: 'right',
            fontSize: 9,
            color: 'var(--muted)',
            fontWeight: 700,
          }}
        >
          <span>100%</span>
          <span>50%</span>
          <span>0%</span>
        </div>
        <div
          style={{
            width: 50,
            height: 128,
            borderRadius: 9999,
            padding: 5,
            background: 'var(--well)',
            boxShadow: 'var(--shadow-in)',
            display: 'flex',
            alignItems: 'flex-end',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: '100%',
              height: `${fillPct}%`,
              borderRadius: 9999,
              background: 'linear-gradient(180deg, #ff9978 0%, #ff5a2c 100%)',
              boxShadow: '0 0 16px rgba(255, 90, 44, 0.5)',
              transition: 'height 0.45s cubic-bezier(.22, 1, .36, 1)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              top: 8,
              left: 9,
              width: 8,
              height: 96,
              borderRadius: 999,
              background: 'linear-gradient(180deg, rgba(255,255,255,0.45), transparent)',
              pointerEvents: 'none',
            }}
          />
        </div>
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-text)' }}>FREE REUSED CONTEXT</div>
        <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1.1, marginTop: 4 }}>{cachePct}%</div>
        <p style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500, marginTop: 4 }}>{verdict}</p>
        <p style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>
          {cacheTokens.toLocaleString()} reused tokens · {outPct}% reply tokens
        </p>
      </div>
    </div>
  );
};

interface TickRunwayDialProps {
  days: number;
  weeklyPct: number;
}

export const TickRunwayDial: React.FC<TickRunwayDialProps> = ({ days, weeklyPct }) => {
  const ratio = Math.min(1, Math.max(0, days / 7));
  const angleDeg = -135 + ratio * 270;
  const ticks = Array.from({ length: 43 }, (_, i) => i);
  const statusText = days >= 4 ? 'Safe pace for the week' : days >= 2 ? 'Tight — watch big tasks' : 'Lockout risk — slow down';

  return (
    <div className="neu-well" style={{ padding: 24, textAlign: 'center', display: 'grid', justifyItems: 'center', gap: 10 }}>
      <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent-text)' }}>WEEKLY RUNWAY DIAL</div>
      <div
        style={{
          width: 196,
          height: 196,
          borderRadius: '50%',
          background: 'var(--surface)',
          boxShadow: 'var(--shadow-out)',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <svg width="184" height="184" viewBox="0 0 184 184" aria-label="Weekly runway tick dial">
          {ticks.map((i) => {
            const tickRatio = i / 42;
            const a = ((-135 + tickRatio * 270 - 90) * Math.PI) / 180;
            const active = tickRatio <= ratio;
            const r1 = i % 6 === 0 ? 70 : 74;
            const r2 = 82;
            return (
              <line
                key={i}
                x1={92 + r1 * Math.cos(a)}
                y1={92 + r1 * Math.sin(a)}
                x2={92 + r2 * Math.cos(a)}
                y2={92 + r2 * Math.sin(a)}
                stroke={active ? 'var(--accent)' : 'var(--muted)'}
                strokeOpacity={active ? 1 : 0.3}
                strokeWidth={i % 6 === 0 ? 2.5 : 1.5}
                strokeLinecap="round"
              />
            );
          })}
          <g transform={`rotate(${angleDeg} 92 92)`} style={{ transition: 'transform 0.35s cubic-bezier(.22, 1, .36, 1)' }}>
            <line x1="92" y1="92" x2="92" y2="34" stroke="var(--text)" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="92" cy="30" r="4" fill="var(--accent)" />
          </g>
          <circle cx="92" cy="92" r="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="3" />
          <text x="92" y="130" textAnchor="middle" fill="var(--text)" fontSize="22" fontWeight="800">
            ~{days.toFixed(1)}d
          </text>
          <text x="92" y="146" textAnchor="middle" fill="var(--muted)" fontSize="10" fontWeight="600">
            OF 7 DAYS
          </text>
        </svg>
      </div>
      <span className="neu-badge accent">{statusText}</span>
      <p style={{ fontSize: 12, color: 'var(--muted)' }}>Based on {weeklyPct}% weekly quota left</p>
    </div>
  );
};
