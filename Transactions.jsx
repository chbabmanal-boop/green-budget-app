import { useState } from 'react';
import { fmt } from '../lib/format.js';
import { TX } from '../lib/constants.js';

const CATS = ['Tout', 'Revenus', 'Alimentation', 'Transport', 'Logement', 'Abonnements', 'Santé', 'Loisirs'];

export default function Transactions() {
  const [filter, setFilter] = useState('Tout');
  const filtered = filter === 'Tout' ? TX : TX.filter(t => t.cat === filter);

  return (
    <div>
      <h1 className="page-title">Historique 📋</h1>
      <p className="page-sub">Toutes vos transactions récentes.</p>

      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        {CATS.map(c => (
          <button
            key={c}
            className={`btn${filter === c ? ' btn-primary' : ' btn-ghost'}`}
            style={{ fontSize: '0.78rem', padding: '0.35rem 0.8rem' }}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: '0' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th>Date</th>
              <th>Description</th>
              <th>Catégorie</th>
              <th style={{ textAlign: 'right' }}>Montant</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((t, i) => (
              <tr key={i}>
                <td style={{ color: 'var(--muted)', fontSize: '0.78rem', fontFamily: 'DM Mono,monospace' }}>
                  {t.date}
                </td>
                <td><span style={{ marginRight: '6px' }}>{t.icon}</span>{t.desc}</td>
                <td>
                  <span className={`tag ${t.montant > 0 ? 'tag-green' : 'tag-amber'}`}>{t.cat}</span>
                </td>
                <td style={{
                  textAlign: 'right',
                  fontFamily: 'DM Mono,monospace',
                  fontWeight: '500',
                  color: t.montant > 0 ? 'var(--g)' : 'var(--text)',
                }}>
                  {t.montant > 0 ? '+' : ''}{fmt(t.montant)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
