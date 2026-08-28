import { useState } from 'react';
import { fmt, fmtN, MOIS } from '../lib/format.js';

const W = 560, H = 150, P = { t: 10, r: 20, b: 28, l: 50 };

export default function Projection({ profile }) {
  const rev = parseFloat(profile.revenus) || 2800;

  const [ep,  setEp]  = useState(parseFloat(profile.epargne) || 400);
  const [obj, setObj] = useState(5000);
  const [tx,  setTx]  = useState(3);

  const mois = Math.ceil(obj / ep);
  const pts  = Array.from({ length: Math.min(mois, 24) + 1 }, (_, i) => ({
    m: i,
    cumul: Math.round(ep * i * (1 + tx / 100 / 12) ** i),
  }));
  const maxV = pts[pts.length - 1]?.cumul || obj;

  const xS = i => P.l + (i / (pts.length - 1 || 1)) * (W - P.l - P.r);
  const yS = v => P.t + (1 - v / maxV) * (H - P.t - P.b);

  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${xS(i)},${yS(p.cumul)}`).join(' ');
  const area = `${path} L${xS(pts.length - 1)},${H - P.b} L${xS(0)},${H - P.b} Z`;

  const sliders = [
    { l: 'Objectif',     v: fmt(obj), range: <input type="range" min="500"  max="50000"              step="500" value={obj} onChange={e => setObj(+e.target.value)} style={{ width: '100%', marginTop: '0.4rem' }} /> },
    { l: 'Épargne/mois', v: fmt(ep),  range: <input type="range" min="50"   max={Math.round(rev * 0.6)} step="50"  value={ep}  onChange={e => setEp(+e.target.value)}  style={{ width: '100%', marginTop: '0.4rem' }} /> },
    { l: 'Taux annuel',  v: `${tx}%`, range: <input type="range" min="0"    max="8"                  step="0.5" value={tx}  onChange={e => setTx(+e.target.value)}  style={{ width: '100%', marginTop: '0.4rem' }} /> },
  ];

  const interests = Math.max(0, (pts[pts.length - 1]?.cumul || 0) - ep * (pts.length - 1));

  return (
    <div>
      <h1 className="page-title">Projection financière 📈</h1>
      <p className="page-sub">Simulez votre épargne dans le temps.</p>

      <div className="g3" style={{ marginBottom: '1.25rem' }}>
        {sliders.map(m => (
          <div key={m.l} className="metric">
            <div className="metric-label">{m.l}</div>
            <div className="metric-value">{m.v}</div>
            {m.range}
          </div>
        ))}
      </div>

      <div className="card" style={{ marginBottom: '1rem' }}>
        <div className="sec">Courbe d'épargne</div>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
          <line x1={P.l} y1={P.t}    x2={P.l}    y2={H - P.b} stroke="var(--border)" strokeWidth="1" />
          <line x1={P.l} y1={H - P.b} x2={W - P.r} y2={H - P.b} stroke="var(--border)" strokeWidth="1" />

          {[0, maxV / 2, maxV].map((v, i) => (
            <text key={i} x={P.l - 5} y={yS(v) + 4} textAnchor="end" fontSize="9" fill="var(--muted)">
              {fmtN(Math.round(v))}€
            </text>
          ))}

          {pts.filter((_, i) => i % 4 === 0).map((p, idx) => (
            <text
              key={idx}
              x={xS(pts.findIndex(q => q === p))}
              y={H - P.b + 14}
              textAnchor="middle"
              fontSize="9"
              fill="var(--muted)"
            >
              {MOIS[p.m % 12]}
            </text>
          ))}

          <path d={area} fill="rgba(29,158,117,0.12)" />
          <path d={path} fill="none" stroke="var(--g)" strokeWidth="2" strokeLinejoin="round" />
          {pts.length > 1 && (
            <circle cx={xS(pts.length - 1)} cy={yS(pts[pts.length - 1].cumul)} r="4" fill="var(--g)" />
          )}
        </svg>
      </div>

      <div className="g2">
        <div className="card-sm" style={{ background: 'var(--g3)' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--g2)', fontWeight: '500', marginBottom: '0.3rem' }}>ATTEINT EN</div>
          <div style={{ fontFamily: 'DM Serif Display,serif', fontSize: '1.5rem', color: 'var(--g4)' }}>
            {mois > 120 ? '+10 ans' : `${mois} mois`}
          </div>
        </div>
        <div className="card-sm" style={{ background: 'var(--am2)' }}>
          <div style={{ fontSize: '0.72rem', color: 'var(--am)', fontWeight: '500', marginBottom: '0.3rem' }}>INTÉRÊTS GAGNÉS</div>
          <div style={{ fontFamily: 'DM Serif Display,serif', fontSize: '1.5rem', color: 'var(--am)' }}>
            {fmt(interests)}
          </div>
        </div>
      </div>
    </div>
  );
}
