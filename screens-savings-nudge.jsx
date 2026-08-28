// Savings nudge — shown after the user confirms a spend on the decide flow
// Offers: save part of the amount, top up the matelas, reduce the spend, postpone

const SAVE_PRESETS = [5, 10, 20, 30, 50];

function SavingsNudge({ amount, verdictKind, available, libre, buffer, onAction }) {
  // Smart default save amount — 10% of spend, rounded
  const suggested = Math.max(5, Math.min(Math.floor(amount * 0.1 / 5) * 5 || 5, Math.floor(amount * 0.5)));
  const [saveAmount, setSaveAmount] = useState(suggested);
  const [mode, setMode] = useState('save'); // save | reduce | postpone | none

  // Pick a contextual headline based on verdict
  const headlines = {
    ok:      { eyebrow: 'BIEN VU', title: 'Et si tu en gardais une part pour toi plus tard ?', emoji: '🌱' },
    warn:    { eyebrow: 'IDÉE',     title: 'Cette dépense réduit ta marge — petit geste pour ton futur toi ?', emoji: '💡' },
    matelas: { eyebrow: 'À TÊTE REPOSÉE', title: 'Tu entames ta réserve. Tu veux ajuster ?', emoji: '🛟' },
    danger:  { eyebrow: 'RÉFLÉCHIS', title: 'Si tu peux la reporter, ton mois te dira merci.', emoji: '⏳' },
  };
  const h = headlines[verdictKind] || headlines.ok;

  const projected = libre - amount;
  const projectedAfterSave = projected - saveAmount;

  return (
    <div className="screen aura-sun" style={{
      height: '100%', position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column',
    }}>
      <div className="bg-orb" style={{ width: 280, height: 280, background: '#8AFF96', opacity: 0.22, top: -120, right: -100 }}/>

      {/* header */}
      <div style={{ padding: '60px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <div style={{ width: 40 }}/>
        <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600, letterSpacing: '0.18em' }}>ÉTAPE ÉPARGNE</div>
        <button onClick={() => onAction({ kind: 'spend_only' })} style={{
          width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)', color: '#F0FAFF',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon.Close/>
        </button>
      </div>

      <div className="gb-scroll" style={{ flex: 1, padding: '14px 20px 24px' }}>
        {/* Headline */}
        <div style={{ textAlign: 'center', padding: '8px 8px 18px' }}>
          <div style={{ fontSize: 44, marginBottom: 10 }}>{h.emoji}</div>
          <div style={{ fontSize: 11, color: 'var(--green)', fontWeight: 700, letterSpacing: '0.18em' }}>{h.eyebrow}</div>
          <h3 className="serif" style={{
            margin: '8px 0 0', fontSize: 26, fontWeight: 400, color: '#F0FAFF',
            letterSpacing: '-0.02em', lineHeight: 1.15,
          }}>{h.title}</h3>
        </div>

        {/* Mode tabs */}
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 14,
          padding: 4, borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        }}>
          {[
            { id: 'save',     label: 'Épargner',     emoji: '🌱' },
            { id: 'reduce',   label: 'Réduire',      emoji: '✂️' },
            { id: 'postpone', label: 'Reporter',     emoji: '⏳' },
          ].map(m => (
            <button key={m.id} onClick={() => setMode(m.id)} style={{
              padding: '10px 4px', borderRadius: 10, fontSize: 12, fontWeight: 600,
              background: mode === m.id ? 'rgba(121,243,255,0.18)' : 'transparent',
              color: mode === m.id ? 'var(--cyan)' : 'var(--ink-2)',
              border: mode === m.id ? '1px solid rgba(121,243,255,0.4)' : '1px solid transparent',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3,
            }}>
              <span style={{ fontSize: 16 }}>{m.emoji}</span>
              {m.label}
            </button>
          ))}
        </div>

        {/* Mode-specific content */}
        {mode === 'save' && (
          <SaveMode
            amount={amount}
            saveAmount={saveAmount} setSaveAmount={setSaveAmount}
            projected={projected} projectedAfterSave={projectedAfterSave}
            buffer={buffer}
          />
        )}
        {mode === 'reduce' && (
          <ReduceMode amount={amount} libre={libre}/>
        )}
        {mode === 'postpone' && (
          <PostponeMode amount={amount}/>
        )}
      </div>

      {/* Footer CTA */}
      <div style={{
        padding: '12px 20px 30px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(5,16,21,0.9) 30%)',
        flexShrink: 0,
      }}>
        {mode === 'save' && (
          <button className="gb-cta" onClick={() => onAction({ kind: 'save', amount: saveAmount })}>
            <Icon.Check/> Dépenser & épargner {saveAmount}€
          </button>
        )}
        {mode === 'reduce' && (
          <button className="gb-cta" onClick={() => onAction({ kind: 'reduce' })}>
            <Icon.Check/> J'essaie une alternative
          </button>
        )}
        {mode === 'postpone' && (
          <button className="gb-cta" onClick={() => onAction({ kind: 'postpone' })}>
            <Icon.Calendar/> Reporter après le 23 mai
          </button>
        )}
        <button onClick={() => onAction({ kind: 'spend_only' })} style={{
          width: '100%', marginTop: 8, padding: '12px', borderRadius: 999,
          background: 'transparent', color: 'var(--ink-3)', fontSize: 13, fontWeight: 500,
        }}>
          Non merci, valider tel quel
        </button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// Save mode — slider + presets
// ──────────────────────────────────────────────────────────
function SaveMode({ amount, saveAmount, setSaveAmount, projected, projectedAfterSave, buffer }) {
  const maxSave = Math.max(amount, 50);
  return (
    <>
      {/* Big save amount */}
      <div style={{ textAlign: 'center', padding: '6px 0 4px' }}>
        <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600 }}>
          DE CÔTÉ AUJOURD'HUI
        </div>
        <div style={{
          marginTop: 6, display: 'flex', alignItems: 'baseline', justifyContent: 'center',
          color: '#8AFF96',
        }}>
          <span style={{ fontSize: 54, fontWeight: 400, letterSpacing: '-0.04em', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
            {saveAmount}
          </span>
          <span className="serif" style={{ fontSize: 26 }}>€</span>
        </div>
      </div>

      {/* Presets */}
      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', flexWrap: 'wrap', marginTop: 12 }}>
        {SAVE_PRESETS.map(p => (
          <button key={p} onClick={() => setSaveAmount(p)} style={{
            padding: '7px 12px', borderRadius: 999, fontSize: 12, fontWeight: 600,
            background: saveAmount === p ? 'rgba(138,255,150,0.18)' : 'rgba(255,255,255,0.04)',
            color: saveAmount === p ? '#8AFF96' : 'var(--ink-2)',
            border: saveAmount === p ? '1px solid rgba(138,255,150,0.4)' : '1px solid rgba(255,255,255,0.06)',
          }}>{p}€</button>
        ))}
      </div>

      {/* Slider */}
      <div style={{ padding: '14px 4px 0' }}>
        <input
          type="range" min="0" max={maxSave} step="1" value={saveAmount}
          onChange={e => setSaveAmount(Number(e.target.value))}
          className="gb-slider"
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6, fontSize: 11, color: 'var(--ink-4)' }}>
          <span>0€</span>
          <span>{maxSave}€</span>
        </div>
      </div>

      {/* Breakdown */}
      <div className="gb-card" style={{ marginTop: 16, padding: 16 }}>
        <Row label="💸 Dépense" val={`−${amount.toFixed(2)}€`}/>
        <Row label="🌱 Versé sur ton épargne" val={`+${saveAmount.toFixed(2)}€`} color="#8AFF96"/>
        <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', margin: '10px 0' }}/>
        <Row label="Libre restant après tout" val={`${projectedAfterSave.toFixed(2)}€`} big
          color={projectedAfterSave > 50 ? '#8AFF96' : projectedAfterSave > 0 ? '#FFC56B' : '#FF7A6B'}/>
      </div>

      {/* Encouragement */}
      <div style={{
        marginTop: 12, padding: '12px 14px', borderRadius: 14,
        background: 'rgba(138,255,150,0.08)', border: '1px solid rgba(138,255,150,0.2)',
        display: 'flex', gap: 10, alignItems: 'center',
      }}>
        <div style={{ fontSize: 18 }}>🌈</div>
        <div style={{ flex: 1, fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.45 }}>
          {saveAmount * 12}€ sur l'année. Petit geste, gros impact.
        </div>
      </div>
    </>
  );
}

// ──────────────────────────────────────────────────────────
// Reduce mode — alternative suggestion
// ──────────────────────────────────────────────────────────
function ReduceMode({ amount, libre }) {
  // Generate a sensible alternative around 60% of original
  const altAmount = Math.floor(amount * 0.6);
  const saved = amount - altAmount;

  const examples = [
    { from: 'Resto à 2', to: 'Plat à emporter', save: amount * 0.5 },
    { from: 'Vêtement neuf', to: 'Seconde main / Vinted', save: amount * 0.6 },
    { from: 'Tech / gadget', to: 'Reconditionné', save: amount * 0.35 },
  ];

  return (
    <>
      <div className="gb-card" style={{ padding: 18 }}>
        <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600, marginBottom: 12 }}>
          PISTES POUR DÉPENSER MOINS
        </div>
        {examples.map((e, i) => (
          <div key={i} style={{
            display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0',
            borderBottom: i < examples.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 12,
              background: 'rgba(121,243,255,0.1)', color: 'var(--cyan)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <Icon.Repeat style={{ width: 16, height: 16 }}/>
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>{e.from}</div>
              <div style={{ fontSize: 14, color: '#F0FAFF', fontWeight: 500, marginTop: 2 }}>→ {e.to}</div>
            </div>
            <div style={{
              padding: '4px 9px', borderRadius: 6, fontSize: 11, fontWeight: 700,
              background: 'var(--grad-sun)', color: '#051018', whiteSpace: 'nowrap',
            }}>−{e.save.toFixed(0)}€</div>
          </div>
        ))}
      </div>

      <div style={{
        marginTop: 12, padding: '14px 16px', borderRadius: 16,
        background: 'rgba(121,243,255,0.08)', border: '1px solid rgba(121,243,255,0.2)',
        display: 'flex', gap: 12, alignItems: 'flex-start',
      }}>
        <Icon.Sparkles style={{ color: 'var(--cyan)', flexShrink: 0, marginTop: 2 }}/>
        <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.5 }}>
          Réduire de <strong style={{ color: '#F0FAFF' }}>40% en moyenne</strong> sur ce type de dépense te ferait gagner <strong style={{ color: 'var(--cyan)' }}>~{Math.round(saved)}€</strong>.
        </div>
      </div>
    </>
  );
}

// ──────────────────────────────────────────────────────────
// Postpone mode
// ──────────────────────────────────────────────────────────
function PostponeMode({ amount }) {
  return (
    <>
      <div className="gb-card" style={{ padding: 18 }}>
        <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600, marginBottom: 10 }}>
          DATE PROPOSÉE
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: 'rgba(138,255,150,0.12)', border: '1px solid rgba(138,255,150,0.3)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>
            <div style={{ fontSize: 9, color: 'var(--green)', fontWeight: 700, letterSpacing: '0.08em' }}>JEU</div>
            <div style={{ fontSize: 22, color: '#F0FAFF', fontWeight: 500, lineHeight: 1 }}>23</div>
            <div style={{ fontSize: 9, color: 'var(--green)', fontWeight: 600 }}>MAI</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#F0FAFF' }}>Après ton virement de salaire</div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 3, lineHeight: 1.4 }}>
              Dans 3 jours. Ton solde repartira à <strong style={{ color: 'var(--cyan)' }}>2 700€+</strong>.
            </div>
          </div>
        </div>
      </div>

      {/* Pros */}
      <div style={{
        marginTop: 12, padding: '14px 16px', borderRadius: 16,
        background: 'rgba(138,255,150,0.06)', border: '1px solid rgba(138,255,150,0.2)',
      }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: '#8AFF96', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
          <Icon.Check style={{ width: 14, height: 14 }}/> Ce que tu y gagnes
        </div>
        {[
          'Zéro stress de découvert ce mois-ci',
          'Ton matelas reste intact',
          'Tu valides la dépense avec plus de recul',
        ].map((p, i) => (
          <div key={i} style={{ fontSize: 12, color: 'var(--ink-2)', padding: '4px 0', display: 'flex', gap: 8 }}>
            <span style={{ color: 'var(--green)' }}>•</span> {p}
          </div>
        ))}
      </div>

      {/* Reminder option */}
      <div style={{
        marginTop: 12, padding: '12px 16px', borderRadius: 14,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', gap: 12,
      }}>
        <Icon.Bell style={{ color: 'var(--cyan)' }}/>
        <div style={{ flex: 1, fontSize: 13, color: 'var(--ink-2)' }}>On te rappellera jeudi matin</div>
        <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600 }}>Activé</div>
      </div>
    </>
  );
}

// Helper row (re-used pattern)
function Row({ label, val, muted, big, color }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '6px 0' }}>
      <span style={{ fontSize: big ? 15 : 13, color: muted ? 'var(--ink-3)' : 'var(--ink-2)' }}>{label}</span>
      <span style={{
        fontSize: big ? 22 : 14, fontWeight: big ? 600 : 500,
        color: color || '#F0FAFF',
        fontVariantNumeric: 'tabular-nums',
      }}>{val}</span>
    </div>
  );
}

Object.assign(window, { SavingsNudge });
