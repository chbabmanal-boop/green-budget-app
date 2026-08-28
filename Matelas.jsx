import { useState } from 'react';
import { fmt } from '../lib/format.js';

export default function Matelas({ profile }) {
  const rev = parseFloat(profile.revenus) || 2800;
  const ep  = parseFloat(profile.epargne) || 400;

  const [cible,  setCible]  = useState(3);
  const [actuel, setActuel] = useState(2400);

  const objectif = Math.round(rev * cible);
  const pct      = Math.min(Math.round(actuel / objectif * 100), 100);
  const manque   = Math.max(objectif - actuel, 0);
  const moisRestants = manque > 0 ? Math.ceil(manque / ep) : 0;

  const r = 70, cx = 90, cy = 90, circumference = 2 * Math.PI * r;
  const dash = (pct / 100) * circumference;
  const ringColor = pct >= 100 ? 'var(--g)' : pct >= 60 ? 'var(--am)' : '#E24B4A';

  return (
    <div>
      <h1 className="page-title">Matelas de sécurité 🛡️</h1>
      <p className="page-sub">Votre fonds d'urgence pour dormir tranquille.</p>

      <div className="g2" style={{ marginBottom: '1.25rem' }}>
        {/* Ring chart */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <div className="mat-ring-wrap">
            <svg width="180" height="180" viewBox="0 0 180 180">
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border)" strokeWidth="18" />
              <circle
                cx={cx} cy={cy} r={r}
                fill="none"
                stroke={ringColor}
                strokeWidth="18"
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeLinecap="round"
                style={{ transform: 'rotate(-90deg)', transformOrigin: `${cx}px ${cy}px`, transition: 'stroke-dasharray 0.6s ease' }}
              />
              <text x={cx} y={cy - 10} textAnchor="middle" style={{ fontFamily: 'DM Serif Display,serif', fontSize: '22px', fill: 'var(--text)' }}>
                {pct}%
              </text>
              <text x={cx} y={cy + 12} textAnchor="middle" style={{ fontSize: '10px', fill: 'var(--muted)' }}>
                constitué
              </text>
            </svg>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'DM Serif Display,serif', fontSize: '1.4rem', color: pct >= 100 ? 'var(--g)' : 'var(--text)' }}>
              {fmt(actuel)} <span style={{ fontSize: '0.9rem', color: 'var(--muted)' }}>/ {fmt(objectif)}</span>
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted)', marginTop: '0.2rem' }}>
              {pct >= 100 ? '✅ Objectif atteint !' : `${fmt(manque)} manquants`}
            </div>
          </div>
        </div>

        {/* Controls */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <div className="sec">Cible (mois de dépenses)</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
              {[1, 2, 3, 6].map(m => (
                <button
                  key={m}
                  className={`btn${cible === m ? ' btn-primary' : ' btn-ghost'}`}
                  style={{ fontSize: '0.8rem', padding: '0.3rem 0.7rem' }}
                  onClick={() => setCible(m)}
                >
                  {m}M
                </button>
              ))}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>Recommandé : 3 à 6 mois de revenus</div>
          </div>

          <div className="card">
            <div className="sec">Épargne actuelle</div>
            <input
              type="range"
              min="0"
              max={objectif * 1.5}
              step="100"
              value={actuel}
              onChange={e => setActuel(+e.target.value)}
              style={{ width: '100%', marginBottom: '0.4rem' }}
            />
            <div style={{ fontFamily: 'DM Serif Display,serif', fontSize: '1.4rem' }}>{fmt(actuel)}</div>
          </div>

          {manque > 0 && (
            <div className="card" style={{ background: 'var(--am2)', borderColor: 'var(--am)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--am)', fontWeight: '500', marginBottom: '0.25rem' }}>
                POUR COMPLÉTER
              </div>
              <div style={{ fontFamily: 'DM Serif Display,serif', fontSize: '1.3rem', color: 'var(--am)' }}>
                {moisRestants} mois
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--am)', marginTop: '0.2rem' }}>
                en épargnant {fmt(ep)}/mois
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
