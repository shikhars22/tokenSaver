import React from 'react';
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
  const val = pct ?? 0;
  const r = 46;
  const circ = 2 * Math.PI * r;
  const dash = (Math.min(100, Math.max(0, val)) / 100) * circ;

  return (
    <div className="neu-well" style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      <div
        style={{
          width: 112,
          height: 112,
          borderRadius: '50%',
          background: 'var(--surface)',
          boxShadow: 'var(--shadow-sm)',
          display: 'grid',
          placeItems: 'center',
          flexShrink: 0,
        }}
      >
        <svg width="108" height="108" viewBox="0 0 108 108" aria-label={label}>
          <circle cx="54" cy="54" r={r} fill="none" stroke="var(--well)" strokeWidth="7" />
          <circle
            cx="54"
            cy="54"
            r={r}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            transform="rotate(-90 54 54)"
          />
          <text x="54" y="59" textAnchor="middle" fill="var(--text)" fontSize="22" fontWeight="700">
            {pct === null ? '—' : `${Math.round(pct)}%`}
          </text>
        </svg>
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)', textTransform: 'uppercase' }}>{label}</div>
        <div style={{ fontSize: 15, fontWeight: 600, marginTop: 4 }}>{subtitle}</div>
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

  return (
    <div className="neu-well" style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
      <div
        style={{
          width: 48,
          height: 124,
          borderRadius: 9999,
          padding: 5,
          background: 'var(--well)',
          boxShadow: 'var(--shadow-in)',
          display: 'flex',
          alignItems: 'flex-end',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: '100%',
            height: `${Math.max(18, cachePct)}%`,
            borderRadius: 9999,
            background: 'linear-gradient(180deg, #ff8b66 0%, #ff5a2c 100%)',
            boxShadow: '0 0 14px rgba(255, 90, 44, 0.45)',
          }}
        />
      </div>
      <div>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--accent)' }}>REUSED CONTEXT (SAVED)</div>
        <div style={{ fontSize: 32, fontWeight: 700, lineHeight: 1.1, marginTop: 4 }}>{cachePct}%</div>
        <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 6 }}>
          {cacheTokens.toLocaleString()} cached tokens · {outPct}% output share
        </p>
      </div>
    </div>
  );
};
