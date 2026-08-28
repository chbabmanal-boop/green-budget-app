import { fmt } from '../lib/format.js';
import DonutChart from './DonutChart.jsx';

const CATEGORIES = [
  { cat: 'Logement',    m: 900, b: 900, icon: '🏠' },
  { cat: 'Alimentation', m: 380, b: 400, icon: '🛒' },
  { cat: 'Transport',   m: 210, b: 200, icon: '🚗' },
  { cat: 'Loisirs',     m: 175, b: 150, icon: '🎭' },
  { cat: 'Santé',       m: 80,  b: 100, icon: '💊' },
  { cat: 'Abonnements', m: 65,  b: 70,  icon: '📱' },
];

export default function Dashboard({ profile }) {
  const rev = parseFloat(profile.revenus) || 2800;
  const ep  = parseFloat(profile.epargne) || 400;
  const tot = CATEGORIES.reduce((s, d) => s + d.m, 0);
  const dispo = rev - tot;

  const kpis = [
    { l: 'Revenus',      v: fmt(rev),  s: 'ce mois' },
    { l: 'Dépenses',     v: fmt(tot),  s: `${Math.round(tot / rev * 100)}% des revenus` },
    { l: 'Disponible',   v: fmt(dispo), s: dispo >= 0 ? '✓ Positif' : '⚠ Négatif' },
    { l: 'Épargne cible', v: fmt(ep),  s: `${Math.round(ep / rev * 100)}% revenus` },
  ];

  return (
    <div>
      <h1 className="page-title">Bonjour{profile.name ? `, ${profile.name}` : ''} 👋</h1>
      <p className="page-sub">Voici votre situation financière ce mois.</p>

      <div className="g4" style={{ marginBottom: '1.25rem' }}>
        {kpis.map(m => (
          <div key={m.l} className="metric">
            <div className="metric-label">{m.l}</div>
            <div className="metric-value">{m.v}</div>
            <div className="metric-sub">{m.s}</div>
          </div>
        ))}
      </div>

      <div className="g2">
        <div className="card">
          <div className="sec">Dépenses par catégorie</div>
          {CATEGORIES.map(d => {
            const pct = Math.round(d.m / d.b * 100);
            const barClass = pct > 100 ? 'bar-danger' : pct > 85 ? 'bar-warn' : '';
            return (
              <div key={d.cat} style={{ marginBottom: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', marginBottom: '2px' }}>
                  <span>{d.icon} {d.cat}</span>
                  <span style={{ color: 'var(--muted)' }}>
                    {fmt(d.m)}
                    <span style={{ color: 'var(--border)' }}> / {fmt(d.b)}</span>
                  </span>
                </div>
                <div className="bar-wrap">
                  <div className={`bar-fill ${barClass}`} style={{ width: `${Math.min(pct, 100)}%` }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="card">
          <div className="sec">Répartition</div>
          <DonutChart data={CATEGORIES} total={tot} />
        </div>
      </div>
    </div>
  );
}
