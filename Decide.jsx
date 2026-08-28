import { useState } from 'react';
import { callAI } from '../lib/claude.js';

const EMPTY_FORM = { nom: '', prix: '', utilite: '', urgence: '', budget: '', commentaire: '' };

const SYSTEM_PROMPT = `Tu es un coach financier pour Green Budjet. Réponds UNIQUEMENT en JSON:
{"score":75,"verdict":"Acceptable","conseil":"...(2 phrases)","criteres":{"necessite":80,"budget":65,"timing":70,"alternative":60},"emoji":"✅"}
score 0-100. verdict: "Excellent","Acceptable","Questionnable","Déconseillé".`;

export default function Decide() {
  const [form, setForm]       = useState(EMPTY_FORM);
  const [result, setResult]   = useState(null);
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const analyze = async () => {
    if (!form.nom || !form.prix) return;
    setLoading(true);
    setResult(null);

    const msg = `Achat: ${form.nom}, Prix: ${form.prix}€, Utilité: ${form.utilite}/10, Urgence: ${form.urgence}/10, Budget restant: ${form.budget}€. ${form.commentaire}`;

    try {
      const raw = await callAI([{ role: 'user', content: msg }], SYSTEM_PROMPT);
      const j   = JSON.parse(raw.replace(/```json|```/g, '').trim());
      setResult(j);
    } catch {
      setResult({ score: 50, verdict: 'Analyse', conseil: 'Erreur de connexion.', criteres: { necessite: 50, budget: 50, timing: 50, alternative: 50 }, emoji: '⚠️' });
    }

    setLoading(false);
  };

  const scoreColor = s => s >= 75 ? 'var(--g)' : s >= 50 ? 'var(--am)' : '#E24B4A';

  return (
    <div>
      <h1 className="page-title">Aide à la décision 🤔</h1>
      <p className="page-sub">L'IA analyse votre achat en temps réel.</p>

      <div className="g2">
        {/* Form */}
        <div className="card">
          <div className="sec">L'achat</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            <div>
              <label>Article *</label>
              <input placeholder="ex. iPhone 15 Pro" value={form.nom} onChange={e => set('nom', e.target.value)} />
            </div>
            <div>
              <label>Prix (€) *</label>
              <input type="number" placeholder="1199" value={form.prix} onChange={e => set('prix', e.target.value)} />
            </div>
            <div className="g2">
              <div>
                <label>Utilité /10</label>
                <input type="number" min="1" max="10" value={form.utilite} onChange={e => set('utilite', e.target.value)} />
              </div>
              <div>
                <label>Urgence /10</label>
                <input type="number" min="1" max="10" value={form.urgence} onChange={e => set('urgence', e.target.value)} />
              </div>
            </div>
            <div>
              <label>Budget restant (€)</label>
              <input type="number" value={form.budget} onChange={e => set('budget', e.target.value)} />
            </div>
            <div>
              <label>Commentaire</label>
              <input placeholder="Contexte…" value={form.commentaire} onChange={e => set('commentaire', e.target.value)} />
            </div>
            <button
              className="btn btn-primary"
              onClick={analyze}
              disabled={loading || !form.nom || !form.prix}
              style={{ width: '100%', justifyContent: 'center', padding: '0.7rem' }}
            >
              {loading ? 'Analyse…' : "🔍 Analyser avec l'IA"}
            </button>
          </div>
        </div>

        {/* Result */}
        <div className="card" style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: result ? 'flex-start' : 'center',
          alignItems: result ? 'flex-start' : 'center',
          minHeight: '340px',
        }}>
          {!result && !loading && (
            <div style={{ textAlign: 'center', color: 'var(--muted)' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🌿</div>
              <p style={{ fontSize: '0.85rem' }}>Remplissez le formulaire pour obtenir un conseil personnalisé.</p>
            </div>
          )}

          {loading && (
            <div style={{ textAlign: 'center', color: 'var(--muted)' }}>
              <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>🌱</div>
              <p style={{ fontSize: '0.85rem' }}>Analyse en cours…</p>
            </div>
          )}

          {result && (
            <div style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.1rem' }}>
                <div>
                  <div style={{ fontFamily: 'DM Serif Display,serif', fontSize: '3.2rem', lineHeight: 1, color: scoreColor(result.score) }}>
                    {result.score}
                  </div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>/ 100</div>
                </div>
                <div>
                  <div style={{ fontSize: '1.4rem' }}>{result.emoji}</div>
                  <div style={{ fontWeight: '500', color: scoreColor(result.score) }}>{result.verdict}</div>
                </div>
              </div>

              <p style={{
                fontSize: '0.845rem', lineHeight: '1.6',
                padding: '0.8rem', background: 'var(--g3)', borderRadius: 'var(--rs)',
                color: 'var(--g2)', marginBottom: '1rem',
              }}>
                {result.conseil}
              </p>

              <div className="sec">Critères</div>
              {Object.entries(result.criteres || {}).map(([k, v]) => (
                <div key={k} style={{ marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '2px' }}>
                    <span style={{ color: 'var(--muted)', textTransform: 'capitalize' }}>{k}</span>
                    <span style={{ fontWeight: '500' }}>{v}/100</span>
                  </div>
                  <div className="bar-wrap" style={{ height: '5px' }}>
                    <div className="bar-fill" style={{ width: `${v}%`, background: scoreColor(v) }} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
