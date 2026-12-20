import React from 'react';

interface ToggleSquashProps {
  checked: boolean;
  onToggle: () => void;
  label: string;
}

export const ToggleSquash: React.FC<ToggleSquashProps> = ({ checked, onToggle, label }) => (
  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
    <div className="bezel-pill">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        className="squash-track"
        onClick={onToggle}
      >
        <div className="squash-sphere" />
      </button>
    </div>
    <span style={{ fontSize: 13, color: '#d1d5db', fontWeight: 500 }}>{label}</span>
  </div>
);

interface CircularDialProps {
  pct: number | null;
  label: string;
  subtitle: string;
}

export const CircularDial: React.FC<CircularDialProps> = ({ pct, label, subtitle }) => {
  const value = pct ?? 0;
  const radius = 44;
  const circ = 2 * Math.PI * radius;
  const dash = (Math.min(100, Math.max(0, value)) / 100) * circ;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <svg width="112" height="112" viewBox="0 0 112 112" aria-label={label}>
        <circle cx="56" cy="56" r={radius} fill="#121316" stroke="#2f333a" strokeWidth="8" strokeDasharray="3 4" />
        <circle
          cx="56"
          cy="56"
          r={radius}
          fill="none"
          stroke={pct === null ? '#4b5563' : '#FF5F00'}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circ}`}
          transform="rotate(-90 56 56)"
        />
        <text x="56" y="59" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="700">
          {pct === null ? '—' : `${Math.round(pct)}%`}
        </text>
      </svg>
      <div>
        <div className="mono" style={{ fontSize: 11, color: '#9ca3af' }}>{label}</div>
        <div style={{ fontSize: 14, fontWeight: 600, marginTop: 4 }}>{subtitle}</div>
      </div>
    </div>
  );
};

interface VerticalCapsuleProps {
  inputTokens: number;
  cacheTokens: number;
  outputTokens: number;
}

export const VerticalCapsuleMeter: React.FC<VerticalCapsuleProps> = ({
  inputTokens,
  cacheTokens,
  outputTokens,
}) => {
  const total = Math.max(1, inputTokens + cacheTokens + outputTokens);
  const cachePct = Math.round((cacheTokens / total) * 100);
  const outPct = Math.round((outputTokens / total) * 100);

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
      <div
        style={{
          width: 44,
          height: 118,
          borderRadius: 999,
          padding: 4,
          background: 'linear-gradient(145deg, #cfd4dc, #6d737d)',
          boxShadow: 'inset 0 2px 6px rgba(0,0,0,0.45)',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        <div
          style={{
            width: '100%',
            height: `${Math.max(14, cachePct)}%`,
            borderRadius: 999,
            background: 'linear-gradient(180deg, #ff7b33 0%, #FF5F00 100%)',
            boxShadow: '0 0 14px rgba(255,95,0,0.55)',
          }}
        />
      </div>
      <div style={{ fontSize: 13, lineHeight: 1.6 }}>
        <div className="mono" style={{ fontSize: 11, color: '#9ca3af' }}>CACHE HIT SHARE</div>
        <div style={{ fontSize: 28, fontWeight: 700 }}>{cachePct}%</div>
        <div style={{ color: '#9ca3af', fontSize: 12 }}>Output share: {outPct}%</div>
      </div>
    </div>
  );
};
