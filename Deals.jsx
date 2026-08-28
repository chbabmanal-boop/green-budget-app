import { useState } from 'react';
import { fmt } from '../lib/format.js';
import { DEALS } from '../lib/constants.js';

export default function Deals() {
  const [activeOnly, setActiveOnly] = useState(false);

  const filtered   = activeOnly ? DEALS.filter(d => d.actif) : DEALS;
  const totalEco   = DEALS.filter(d => d.actif).reduce((s, d) => s + d.saving, 0);
  const activeCount = DEALS.filter(d => d.actif).length;

  return (
    <div>
      <h1 className="page-title">Deals & bons plans 🏷️</h1>
      <p className="page-sub">Les meilleures offres sélectionnées pour vous.</p>

      <div className="g3" style={{ marginBottom: '1.25rem' }}>
        <div className="metric">
          <div className="metric-label">Économies actives</div>
          <div className="metric-value">{fmt(totalEco)}</div>
          <div className="metric-sub">par mois</div>
        </div>
        <div className="metric">
          <div className="metric-label">Deals activés</div>
          <div className="metric-value">{activeCount}</div>
          <div className="metric-sub">sur {DEALS.length} disponibles</div>
        </div>
        <div className="metric">
          <div className="metric-label">Gain annuel estimé</div>
          <div className="metric-value">{fmt(totalEco * 12)}</div>
          <div className="metric-sub">projeté</div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div className="sec" style={{ margin: 0 }}>Offres disponibles</div>
        <button
          className={`btn${activeOnly ? ' btn-primary' : ' btn-ghost'}`}
          style={{ fontSize: '0.78rem', padding: '0.3rem 0.8rem' }}
          onClick={() => setActiveOnly(p => !p)}
        >
          {activeOnly ? '✓ Activés seulement' : 'Tous les deals'}
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: '1rem' }}>
        {filtered.map((d, i) => (
          <div
            key={i}
            className="deal-card"
            style={{ opacity: d.actif ? 1 : 0.7, borderColor: d.actif ? 'var(--g)' : 'var(--border)' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{ fontSize: '1.6rem' }}>{d.icon}</div>
              <div>
                <div style={{ fontWeight: '500', fontSize: '0.9rem' }}>{d.titre}</div>
                <span className="tag tag-green">{d.cat}</span>
              </div>
              {d.actif && (
                <span className="tag tag-green" style={{ marginLeft: 'auto', fontSize: '0.65rem' }}>✓ Actif</span>
              )}
            </div>

            <p style={{ fontSize: '0.82rem', color: 'var(--muted)', lineHeight: '1.45' }}>{d.desc}</p>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
              <span style={{ fontFamily: 'DM Serif Display,serif', fontSize: '1.4rem', color: 'var(--g)' }}>
                {d.eco}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>d'économie</span>
            </div>

            <button
              className={`btn ${d.actif ? 'btn-ghost' : 'btn-outline'}`}
              style={{ fontSize: '0.78rem', padding: '0.4rem 0.9rem', alignSelf: 'flex-start' }}
            >
              {d.actif ? 'Voir →' : 'Activer →'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
