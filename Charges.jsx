import { useState } from 'react';
import { fmt } from '../lib/format.js';
import { CHARGES_INIT } from '../lib/constants.js';

const CAT_OPTIONS = ['Abonnements', 'Logement', 'Transport', 'Santé', 'Loisirs'];

export default function Charges() {
  const [charges, setCharges] = useState(CHARGES_INIT);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ nom: '', montant: '', cat: 'Abonnements', icon: '📦' });

  const tot = charges.filter(c => c.actif).reduce((s, c) => s + c.montant, 0);

  const toggle = i => setCharges(p => p.map((c, j) => j === i ? { ...c, actif: !c.actif } : c));
  const del    = i => setCharges(p => p.filter((_, j) => j !== i));

  const add = () => {
    if (!form.nom || !form.montant) return;
    setCharges(p => [...p, { ...form, montant: parseFloat(form.montant), freq: 'Mensuel', actif: true }]);
    setShowAdd(false);
    setForm({ nom: '', montant: '', cat: 'Abonnements', icon: '📦' });
  };

  return (
    <div>
      <h1 className="page-title">Charges récurrentes 🔄</h1>
      <p className="page-sub">Gérez vos abonnements et dépenses fixes.</p>

      <div className="g3" style={{ marginBottom: '1.25rem' }}>
        <div className="metric">
          <div className="metric-label">Total actif</div>
          <div className="metric-value">{fmt(tot)}</div>
          <div className="metric-sub">par mois</div>
        </div>
        <div className="metric">
          <div className="metric-label">Abonnements actifs</div>
          <div className="metric-value">{charges.filter(c => c.actif).length}</div>
          <div className="metric-sub">sur {charges.length} total</div>
        </div>
        <div className="metric">
          <div className="metric-label">Par an</div>
          <div className="metric-value">{fmt(tot * 12)}</div>
          <div className="metric-sub">projeté</div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: '1rem', padding: '0' }}>
        <table className="tbl">
          <thead>
            <tr>
              <th>Charge</th>
              <th>Catégorie</th>
              <th>Fréquence</th>
              <th style={{ textAlign: 'right' }}>Montant</th>
              <th style={{ textAlign: 'center' }}>Actif</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {charges.map((c, i) => (
              <tr key={i} style={{ opacity: c.actif ? 1 : 0.45 }}>
                <td>
                  <span style={{ marginRight: '6px' }}>{c.icon}</span>
                  <span style={{ fontWeight: '500' }}>{c.nom}</span>
                </td>
                <td><span className="tag tag-green">{c.cat}</span></td>
                <td style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{c.freq}</td>
                <td style={{ textAlign: 'right', fontFamily: 'DM Mono,monospace', fontWeight: '500' }}>
                  {fmt(c.montant)}
                </td>
                <td style={{ textAlign: 'center' }}>
                  <div
                    onClick={() => toggle(i)}
                    style={{
                      width: '28px', height: '16px', borderRadius: '8px',
                      background: c.actif ? 'var(--g)' : 'var(--border)',
                      position: 'relative', cursor: 'pointer', margin: '0 auto',
                      transition: 'background 0.2s',
                    }}
                  >
                    <div style={{
                      width: '12px', height: '12px', borderRadius: '50%',
                      background: '#fff', position: 'absolute', top: '2px',
                      left: c.actif ? '14px' : '2px', transition: 'left 0.2s',
                    }} />
                  </div>
                </td>
                <td>
                  <button
                    className="btn btn-ghost"
                    style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}
                    onClick={() => del(i)}
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAdd ? (
        <div className="card">
          <div className="sec">Ajouter une charge</div>
          <div className="g2" style={{ marginBottom: '0.75rem' }}>
            <div>
              <label>Nom</label>
              <input
                placeholder="ex. Disney+"
                value={form.nom}
                onChange={e => setForm(p => ({ ...p, nom: e.target.value }))}
              />
            </div>
            <div>
              <label>Montant (€)</label>
              <input
                type="number"
                placeholder="8.99"
                value={form.montant}
                onChange={e => setForm(p => ({ ...p, montant: e.target.value }))}
              />
            </div>
          </div>
          <div className="g2">
            <div>
              <label>Catégorie</label>
              <select value={form.cat} onChange={e => setForm(p => ({ ...p, cat: e.target.value }))}>
                {CAT_OPTIONS.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label>Emoji</label>
              <input
                placeholder="📦"
                value={form.icon}
                onChange={e => setForm(p => ({ ...p, icon: e.target.value }))}
              />
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.85rem' }}>
            <button className="btn btn-primary" onClick={add}>Ajouter</button>
            <button className="btn btn-ghost" onClick={() => setShowAdd(false)}>Annuler</button>
          </div>
        </div>
      ) : (
        <button className="btn btn-outline" onClick={() => setShowAdd(true)}>+ Ajouter une charge</button>
      )}
    </div>
  );
}
