import { fmtN } from '../lib/format.js';

const COLORS = ['#1D9E75', '#0F6E56', '#5DCAA7', '#9FE1CB', '#BA7517', '#2a3a2e'];

export default function DonutChart({ data, total }) {
  const r = 65, cx = 90, cy = 90, circumference = 2 * Math.PI * r;
  let offset = 0;

  const slices = data.map((d, i) => {
    const dash = (d.m / total) * circumference;
    const gap = circumference - dash;
    const el = (
      <circle
        key={i}
        cx={cx} cy={cy} r={r}
        fill="none"
        stroke={COLORS[i % COLORS.length]}
        strokeWidth="24"
        strokeDasharray={`${dash} ${gap}`}
        strokeDashoffset={-offset}
        style={{ transform: 'rotate(-90deg)', transformOrigin: `${cx}px ${cy}px` }}
      />
    );
    offset += dash;
    return el;
  });

  return (
    <svg viewBox="0 0 180 180" style={{ width: '100%', maxHeight: '200px', display: 'block' }}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border)" strokeWidth="24" />
      {slices}
      <text x={cx} y={cy - 6} textAnchor="middle" style={{ fontFamily: 'DM Serif Display,serif', fontSize: '12px', fill: 'var(--g)' }}>
        Total
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" style={{ fontFamily: 'DM Serif Display,serif', fontSize: '11px', fill: 'var(--muted)' }}>
        {fmtN(total)}€
      </text>
    </svg>
  );
}
