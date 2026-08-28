import { useState, useEffect, useRef } from 'react';
import { fmt } from '../lib/format.js';
import { callAI } from '../lib/claude.js';

const SUGGESTIONS = [
  'Analyse mes dépenses',
  'Comment réduire mes charges ?',
  'Conseil épargne urgence',
  'Meilleur placement 2025',
];

export default function Coach({ profile }) {
  const [msgs,    setMsgs]    = useState([{ role: 'assistant', text: `Bonjour ${profile.name || ''}! 🌿 Je suis votre coach financier. Posez-moi vos questions budgétaires, je suis là pour vous aider.` }]);
  const [input,   setInput]   = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, loading]);

  const send = async (text) => {
    const q = text || input.trim();
    if (!q || loading) return;
    setInput('');

    const nm = [...msgs, { role: 'user', text: q }];
    setMsgs(nm);
    setLoading(true);

    const sys = `Coach financier Green Budjet. Profil: ${JSON.stringify(profile)}. Réponds en 3-5 lignes max, avec emojis, conseils pratiques.`;
    const api = nm.map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.text }));

    try {
      const r = await callAI(api, sys);
      setMsgs([...nm, { role: 'assistant', text: r }]);
    } catch {
      setMsgs([...nm, { role: 'assistant', text: 'Oups, connexion perdue 🌿 Réessayez.' }]);
    }

    setLoading(false);
  };

  const renderText = text =>
    text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>');

  return (
    <div>
      <h1 className="page-title">Coach IA 🤖</h1>
      <p className="page-sub">Votre conseiller financier personnel.</p>

      <div className="g2" style={{ gridTemplateColumns: '2fr 1fr' }}>
        {/* Chat window */}
        <div className="card chat-wrap">
          <div className="messages">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`msg msg-${m.role === 'assistant' ? 'ai' : 'user'}`}
                dangerouslySetInnerHTML={{ __html: renderText(m.text) }}
              />
            ))}
            {loading && (
              <div className="typing">
                <div className="dot" />
                <div className="dot" />
                <div className="dot" />
              </div>
            )}
            <div ref={endRef} />
          </div>
          <div className="chat-input-row">
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Votre question…"
            />
            <button className="btn btn-primary" onClick={() => send()} disabled={loading || !input.trim()}>→</button>
          </div>
        </div>

        {/* Sidebar */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
          <div className="sec">Suggestions</div>
          {SUGGESTIONS.map(s => (
            <button
              key={s}
              className="btn btn-outline"
              onClick={() => send(s)}
              style={{ width: '100%', justifyContent: 'flex-start', fontSize: '0.78rem', padding: '0.55rem 0.8rem' }}
            >
              💬 {s}
            </button>
          ))}

          {profile.name && (
            <div className="card-sm" style={{ background: 'var(--g3)', marginTop: '0.35rem' }}>
              <div style={{ fontSize: '0.72rem', color: 'var(--g2)', fontWeight: '500', marginBottom: '0.4rem' }}>PROFIL</div>
              {profile.name    && <p style={{ fontSize: '0.8rem', color: 'var(--g2)', marginBottom: '0.2rem' }}>👤 {profile.name}</p>}
              {profile.revenus && <p style={{ fontSize: '0.8rem', color: 'var(--g2)', marginBottom: '0.2rem' }}>💶 {fmt(profile.revenus)}/mois</p>}
              {profile.objectif && <p style={{ fontSize: '0.8rem', color: 'var(--g2)' }}>🎯 {profile.objectif}</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
