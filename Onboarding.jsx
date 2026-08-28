import { useState } from 'react';

const OBJECTIFS = [
  "Épargner pour un projet",
  "Rembourser des dettes",
  "Constituer une épargne de sécurité",
  "Investir pour l'avenir",
];

export default function Onboarding({ onDone }) {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ name: '', revenus: '', epargne: '', objectif: '' });

  const set = (k, v) => setData(p => ({ ...p, [k]: v }));

  const steps = [
    {
      title: 'Bienvenue sur Green Budjet 🌱',
      sub: 'Votre coach financier personnel.',
      fields: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label>Votre prénom</label>
            <input
              placeholder="ex. Marie"
              value={data.name}
              onChange={e => set('name', e.target.value)}
            />
          </div>
        </div>
      ),
    },
    {
      title: 'Vos revenus',
      sub: 'Pour calibrer vos projections.',
      fields: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label>Revenus nets mensuels (€)</label>
            <input
              type="number"
              placeholder="2500"
              value={data.revenus}
              onChange={e => set('revenus', e.target.value)}
            />
          </div>
          <div>
            <label>Capacité d'épargne souhaitée (€)</label>
            <input
              type="number"
              placeholder="400"
              value={data.epargne}
              onChange={e => set('epargne', e.target.value)}
            />
          </div>
        </div>
      ),
    },
    {
      title: 'Votre objectif',
      sub: 'Que souhaitez-vous accomplir ?',
      fields: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          {OBJECTIFS.map(o => (
            <div
              key={o}
              onClick={() => set('objectif', o)}
              style={{
                padding: '0.8rem 1rem',
                border: `1.5px solid ${data.objectif === o ? 'var(--g)' : 'var(--border)'}`,
                borderRadius: 'var(--rs)',
                cursor: 'pointer',
                background: data.objectif === o ? 'var(--g3)' : 'var(--card)',
                color: data.objectif === o ? 'var(--g2)' : 'var(--text)',
                fontSize: '0.875rem',
                fontWeight: data.objectif === o ? '500' : '400',
              }}
            >
              {o}
            </div>
          ))}
        </div>
      ),
    },
  ];

  const s = steps[step];

  return (
    <div className="ob-wrap">
      <div className="step-dots">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`step-dot${i < step ? ' done' : i === step ? ' active' : ''}`}
          />
        ))}
      </div>

      <h1 className="page-title" style={{ marginBottom: '0.3rem' }}>{s.title}</h1>
      <p className="page-sub">{s.sub}</p>

      <div style={{ marginBottom: '1.5rem' }}>{s.fields}</div>

      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        {step > 0
          ? <button className="btn btn-ghost" onClick={() => setStep(p => p - 1)}>← Retour</button>
          : <div />
        }
        {step < steps.length - 1
          ? <button className="btn btn-primary" onClick={() => setStep(p => p + 1)}>Continuer →</button>
          : <button className="btn btn-primary" onClick={() => onDone(data)}>Commencer →</button>
        }
      </div>
    </div>
  );
}
