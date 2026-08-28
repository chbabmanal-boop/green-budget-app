import { useState } from 'react';
import { fmt } from '../lib/format.js';

const OBJECTIFS = [
  "Épargner pour un projet",
  "Rembourser des dettes",
  "Constituer une épargne de sécurité",
  "Investir pour l'avenir",
];

export default function Settings({ profile, setProfile }) {
  const [form, setForm] = useState({ ...profile });
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const save = () => {
    setProfile(form);
    alert('✅ Profil mis à jour !');
  };

  const summary = [
    ['Prénom',       profile.name     || '—'],
    ['Revenus',      profile.revenus  ? fmt(profile.revenus)  : '—'],
    ['Épargne cible', profile.epargne ? fmt(profile.epargne)  : '—'],
    ['Objectif',     profile.objectif || '—'],
  ];

  return (
    <div>
      <h1 className="page-title">Paramètres ⚙️</h1>
      <p className="page-sub">Gérez votre profil et vos préférences.</p>

      <div className="g2">
        {/* Edit form */}
        <div className="card">
          <div className="sec">Informations personnelles</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div>
              <label>Prénom</label>
              <input value={form.name || ''} onChange={e => set('name', e.target.value)} />
            </div>
            <div>
              <label>Revenus mensuels nets (€)</label>
              <input type="number" value={form.revenus || ''} onChange={e => set('revenus', e.target.value)} />
            </div>
            <div>
              <label>Épargne mensuelle cible (€)</label>
              <input type="number" value={form.epargne || ''} onChange={e => set('epargne', e.target.value)} />
            </div>
            <div>
              <label>Objectif principal</label>
              <select value={form.objectif || ''} onChange={e => set('objectif', e.target.value)}>
                {OBJECTIFS.map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <button className="btn btn-primary" onClick={save} style={{ alignSelf: 'flex-start' }}>
              Sauvegarder
            </button>
          </div>
        </div>

        {/* Info cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div className="card">
            <div className="sec">À propos de Green Budjet</div>
            <p style={{ fontSize: '0.845rem', color: 'var(--muted)', lineHeight: '1.6' }}>
              Green Budjet est votre compagnon financier intelligent. Il vous aide à suivre vos dépenses, anticiper vos projets et prendre de meilleures décisions budgétaires.
            </p>
            <div style={{ marginTop: '0.85rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="tag tag-green">MVP v0.2</span>
              <span className="tag tag-amber">Claude Sonnet 4</span>
            </div>
          </div>

          <div className="card">
            <div className="sec">Votre résumé</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {summary.map(([k, v]) => (
                <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.845rem', paddingBottom: '0.4rem', borderBottom: '1px solid var(--border)' }}>
                  <span style={{ color: 'var(--muted)' }}>{k}</span>
                  <span style={{ fontWeight: '500' }}>{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
