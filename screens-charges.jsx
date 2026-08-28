// Charges fixes — recurring charges added manually (independent from bank)
const { useState: useStateC } = React;

const CHARGE_TYPES = [
  { id: 'rent',    label: 'Loyer',         ic: '🏠' },
  { id: 'energy',  label: 'Énergie',       ic: '⚡' },
  { id: 'water',   label: 'Eau',           ic: '💧' },
  { id: 'mobile',  label: 'Forfait mobile',ic: '📱' },
  { id: 'net',     label: 'Internet',      ic: '🌐' },
  { id: 'stream',  label: 'Streaming',     ic: '🎵' },
  { id: 'gym',     label: 'Sport',         ic: '💪' },
  { id: 'insure',  label: 'Assurance',     ic: '🛡️' },
  { id: 'transit', label: 'Transport',     ic: '🚗' },
  { id: 'sub',     label: 'Abonnement',    ic: '✨' },
  { id: 'other',   label: 'Autre',         ic: '📌' },
];

const DEFAULT_CHARGES = [
  { id: 'c1', type: 'rent',    name: 'Loyer',        amount: 650.00, day: 28 },
  { id: 'c2', type: 'stream',  name: 'Spotify',      amount: 10.99,  day: 22 },
  { id: 'c3', type: 'mobile',  name: 'Forfait',      amount: 15.00,  day: 25 },
  { id: 'c4', type: 'gym',     name: 'Fitness Park', amount: 29.99,  day: 1  },
];

function ScreenCharges({ charges, setCharges }) {
  const [adding, setAdding] = useState(false);
  const total = charges.reduce((s, c) => s + c.amount, 0);
  const sorted = [...charges].sort((a, b) => a.day - b.day);

  const removeCharge = (id) => setCharges(charges.filter(c => c.id !== id));

  return (
    <div className="screen aura-sun" style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{ width: 280, height: 280, background: '#79F3FF', opacity: 0.18, top: -120, right: -100 }}/>

      <div className="gb-scroll" style={{ height: '100%', padding: '60px 0 110px' }}>
        {/* header */}
        <div style={{ padding: '8px 24px 0', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600, letterSpacing: '0.18em' }}>CHARGES FIXES</div>
            <h2 style={{ margin: '6px 0 0', fontSize: 28, fontWeight: 500, color: 'white', letterSpacing: '-0.02em' }}>
              Tes <span className="serif" style={{ fontSize: '1.15em' }}>récurrences</span>
            </h2>
          </div>
          <button onClick={() => setAdding(true)} style={{
            width: 44, height: 44, borderRadius: 14,
            background: 'linear-gradient(180deg, #0E2A38, #06202C)',
            border: '1px solid rgba(121,243,255,0.45)',
            color: '#F0FAFF',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 24px rgba(121,243,255,0.2)',
          }}>
            <Icon.Plus/>
          </button>
        </div>

        {/* Total card */}
        <div style={{ padding: '18px 20px 0' }}>
          <div className="gb-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600 }}>TOTAL MENSUEL</div>
                <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 6, color: '#F0FAFF' }}>
                  <span style={{ fontSize: 36, fontWeight: 500, letterSpacing: '-0.03em' }}>{Math.floor(total)}</span>
                  <span className="serif" style={{ fontSize: 22 }}>,{String(Math.round((total % 1) * 100)).padStart(2, '0')}€</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>
                  {charges.length} charge{charges.length > 1 ? 's' : ''} récurrente{charges.length > 1 ? 's' : ''}
                </div>
              </div>
              <div style={{
                padding: '6px 10px', borderRadius: 999,
                background: 'rgba(121,243,255,0.12)', border: '1px solid rgba(121,243,255,0.25)',
                color: 'var(--cyan)', fontSize: 11, fontWeight: 600, letterSpacing: '0.05em',
              }}>
                ≈ {(total * 12).toFixed(0)}€/an
              </div>
            </div>
            <div style={{ marginTop: 12, fontSize: 12, color: 'var(--ink-3)', lineHeight: 1.5 }}>
              Ces charges sont déduites de ton disponible <span style={{ color: 'var(--cyan)' }}>même si elles n'apparaissent pas encore</span> sur ton relevé.
            </div>
          </div>
        </div>

        {/* list */}
        <div style={{ padding: '18px 20px 0' }}>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600, marginBottom: 10, padding: '0 4px' }}>
            ORDONNÉES PAR DATE
          </div>
          {sorted.length === 0 && (
            <div className="gb-card" style={{
              padding: 28, textAlign: 'center', color: 'var(--ink-3)',
            }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>📋</div>
              <div style={{ fontSize: 14 }}>Aucune charge enregistrée</div>
              <div style={{ fontSize: 12, marginTop: 4, color: 'var(--ink-4)' }}>Appuie sur + pour en ajouter une</div>
            </div>
          )}
          {sorted.map(c => {
            const type = CHARGE_TYPES.find(t => t.id === c.type) || CHARGE_TYPES[CHARGE_TYPES.length - 1];
            return <ChargeRow key={c.id} c={c} type={type} onDelete={() => removeCharge(c.id)}/>;
          })}
        </div>

        <div style={{ padding: '24px 20px 0' }}>
          <button className="gb-cta" onClick={() => setAdding(true)}>
            <Icon.Plus/> Ajouter une charge
          </button>
        </div>
      </div>

      {adding && (
        <AddChargeSheet
          onClose={() => setAdding(false)}
          onAdd={(c) => {
            setCharges([...charges, { ...c, id: `c${Date.now()}` }]);
            setAdding(false);
          }}
        />
      )}
    </div>
  );
}

function ChargeRow({ c, type, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  return (
    <div className="gb-card" style={{
      padding: '14px 16px', marginBottom: 8,
      display: 'flex', alignItems: 'center', gap: 12,
    }}>
      <div style={{
        width: 40, height: 40, borderRadius: 12,
        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
      }}>{type.ic}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 500, color: '#F0FAFF' }}>{c.name}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>
          Le {c.day} de chaque mois · {type.label}
        </div>
      </div>
      <div style={{ fontSize: 15, fontWeight: 600, color: '#F0FAFF', fontVariantNumeric: 'tabular-nums' }}>
        −{c.amount.toFixed(2)}€
      </div>
      {!confirming ? (
        <button onClick={() => setConfirming(true)} style={{
          width: 32, height: 32, borderRadius: 10, marginLeft: 4,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          color: 'var(--ink-3)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M6 7v13a2 2 0 002 2h8a2 2 0 002-2V7M9 7V4a1 1 0 011-1h4a1 1 0 011 1v3M10 11v6M14 11v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
        </button>
      ) : (
        <div style={{ display: 'flex', gap: 4, marginLeft: 4 }}>
          <button onClick={() => setConfirming(false)} style={{
            width: 32, height: 32, borderRadius: 10,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
            color: '#F0FAFF', fontSize: 12,
          }}>×</button>
          <button onClick={onDelete} style={{
            padding: '0 10px', height: 32, borderRadius: 10,
            background: 'rgba(255,122,107,0.15)', border: '1px solid rgba(255,122,107,0.3)',
            color: '#FF7A6B', fontSize: 12, fontWeight: 600,
          }}>Supprimer</button>
        </div>
      )}
    </div>
  );
}

function AddChargeSheet({ onClose, onAdd }) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [day, setDay] = useState(15);
  const [type, setType] = useState('sub');

  const canSubmit = name.trim() && parseFloat(amount) > 0 && day >= 1 && day <= 31;

  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 60,
      background: 'rgba(5,16,21,0.65)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'flex-end',
      animation: 'fade 0.2s ease',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%', borderRadius: '28px 28px 0 0',
        background: 'linear-gradient(180deg, #0F2030 0%, #08161E 100%)',
        border: '1px solid rgba(121,243,255,0.15)', borderBottom: 'none',
        padding: '14px 22px 32px', maxHeight: '85%', overflowY: 'auto',
        animation: 'slideUp 0.3s cubic-bezier(0.22,1,0.36,1) both',
      }}>
        {/* grabber */}
        <div style={{ width: 36, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.15)', margin: '0 auto 14px' }}/>

        <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600, letterSpacing: '0.18em' }}>NOUVELLE CHARGE</div>
        <h3 style={{ margin: '6px 0 18px', fontSize: 22, fontWeight: 500, color: '#F0FAFF', letterSpacing: '-0.02em' }}>
          Ajoute une <span className="serif">récurrence</span>
        </h3>

        {/* type chips */}
        <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 8 }}>CATÉGORIE</div>
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4, marginBottom: 18 }}>
          {CHARGE_TYPES.map(t => (
            <button key={t.id} onClick={() => setType(t.id)} style={{
              flexShrink: 0, padding: '8px 12px', borderRadius: 999,
              background: type === t.id ? 'rgba(121,243,255,0.18)' : 'rgba(255,255,255,0.04)',
              color: type === t.id ? 'var(--cyan)' : '#F0FAFF',
              border: type === t.id ? '1px solid rgba(121,243,255,0.5)' : '1px solid rgba(255,255,255,0.06)',
              fontSize: 13, fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <span style={{ fontSize: 15 }}>{t.ic}</span> {t.label}
            </button>
          ))}
        </div>

        {/* name */}
        <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 8 }}>NOM</div>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Ex. Netflix, Loyer…" style={{
          width: '100%', height: 50, borderRadius: 14, padding: '0 16px',
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          color: '#F0FAFF', fontSize: 16, fontFamily: 'inherit', outline: 'none',
          marginBottom: 14,
        }}/>

        {/* amount + day row */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
          <div style={{ flex: 1.5 }}>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 8 }}>MONTANT</div>
            <div style={{ position: 'relative' }}>
              <input value={amount} onChange={e => setAmount(e.target.value)} placeholder="0,00" inputMode="decimal" style={{
                width: '100%', height: 50, borderRadius: 14, padding: '0 32px 0 16px',
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
                color: '#F0FAFF', fontSize: 16, fontFamily: 'inherit', outline: 'none',
              }}/>
              <span style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', color: 'var(--ink-3)', fontSize: 16 }}>€</span>
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.12em', fontWeight: 600, marginBottom: 8 }}>JOUR</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, height: 50, borderRadius: 14, padding: '0 8px',
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            }}>
              <button onClick={() => setDay(Math.max(1, day - 1))} style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'rgba(255,255,255,0.04)', color: '#F0FAFF',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}><Icon.Minus/></button>
              <div style={{ flex: 1, textAlign: 'center', fontSize: 16, color: '#F0FAFF', fontWeight: 500 }}>
                {day}
              </div>
              <button onClick={() => setDay(Math.min(31, day + 1))} style={{
                width: 32, height: 32, borderRadius: 8,
                background: 'rgba(255,255,255,0.04)', color: '#F0FAFF',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}><Icon.Plus/></button>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="gb-cta ghost" style={{ flex: 1 }} onClick={onClose}>Annuler</button>
          <button className="gb-cta" style={{ flex: 1.4, opacity: canSubmit ? 1 : 0.4 }}
            disabled={!canSubmit}
            onClick={() => canSubmit && onAdd({
              type, name: name.trim(),
              amount: parseFloat(amount.replace(',', '.')),
              day: Math.max(1, Math.min(31, parseInt(day))),
            })}>
            <Icon.Check/> Ajouter
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenCharges, CHARGE_TYPES, DEFAULT_CHARGES });
