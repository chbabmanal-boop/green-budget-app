// Onboarding screens — dark mode
const { useState, useEffect, useRef } = React;

// ──────────────────────────────────────────────────────────
// Splash / Welcome
// ──────────────────────────────────────────────────────────
function ScreenWelcome({ onNext }) {
  return (
    <div className="screen aura-sun" style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      padding: '110px 28px 36px', position: 'relative', overflow: 'hidden',
    }}>
      {/* drifting orbs */}
      <div className="bg-orb" style={{
        width: 320, height: 320, background: '#79F3FF', opacity: 0.45,
        top: -120, left: -80,
      }}/>
      <div className="bg-orb" style={{
        width: 300, height: 300, background: '#8AFF96', opacity: 0.35,
        top: 220, right: -120,
      }}/>
      <div className="bg-orb" style={{
        width: 200, height: 200, background: '#79F3FF', opacity: 0.25,
        bottom: 80, left: -40,
      }}/>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
        {/* logo mark */}
        <div style={{
          width: 72, height: 72, borderRadius: 20,
          background: 'var(--grad-sun)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 18px 40px rgba(121,243,255,0.35)',
          marginBottom: 32,
        }}>
          <svg width="38" height="38" viewBox="0 0 40 40" fill="none">
            <path d="M8 32 Q8 12 32 8 Q28 28 8 32 Z" stroke="#051018" strokeWidth="2.2" fill="none" strokeLinejoin="round"/>
            <path d="M8 32 Q18 22 28 12" stroke="#051018" strokeWidth="2.2" strokeLinecap="round"/>
          </svg>
        </div>

        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--cyan)', letterSpacing: '0.18em', textTransform: 'uppercase', marginBottom: 14 }}>
          Green Budjet
        </div>
        <h1 style={{ margin: 0, fontSize: 42, fontWeight: 500, lineHeight: 1.02, letterSpacing: '-0.03em', color: 'white' }}>
          Décide<br/>
          <span className="serif gtext" style={{ fontSize: 52 }}>sereinement</span><br/>
          chaque dépense.
        </h1>

        <p style={{ marginTop: 22, fontSize: 16, color: 'var(--ink-2)', lineHeight: 1.45, maxWidth: 310 }}>
          L'assistant qui te dit, avant de payer, si tu peux te le permettre — vraiment.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, position: 'relative', zIndex: 2 }}>
        <button className="gb-cta" onClick={onNext}>
          Commencer <Icon.Arrow />
        </button>
        <button style={{
          height: 48, fontSize: 14, color: 'var(--ink-2)', textAlign: 'center',
        }}>
          J'ai déjà un compte
        </button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// Onboarding intro carousel — 3 value props
// ──────────────────────────────────────────────────────────
function ScreenIntro({ onNext }) {
  const [step, setStep] = useState(0);
  const slides = [
    {
      eyebrow: 'PROBLÈME',
      title: <>Fin du mois,<br/><span className="serif" style={{ fontSize: '1.15em' }}>encore dans le rouge ?</span></>,
      body: 'Tu n\'es pas seul. 71% des Français vivent à découvert au moins une fois par an. Le suivi, ce n\'est pas assez.',
      visual: 'redzone',
    },
    {
      eyebrow: 'NOTRE APPROCHE',
      title: <>Un assistant qui<br/><span className="gtext serif" style={{ fontSize: '1.15em' }}>décide avec toi</span></>,
      body: 'Avant chaque dépense importante, Green Budjet calcule l\'impact sur ta fin de mois — instantanément.',
      visual: 'decide',
    },
    {
      eyebrow: 'LA MÉTÉO FINANCIÈRE',
      title: <>Ton budget,<br/><span className="serif" style={{ fontSize: '1.15em' }}>en un coup d'œil</span></>,
      body: '☀️ Soleil, ⛅ nuageux, ⛈️ orage, 🌈 arc-en-ciel. Ton état financier traduit en émotion claire.',
      visual: 'weather',
    },
  ];
  const s = slides[step];

  return (
    <div className="screen aura-sun" style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      padding: '78px 28px 36px', position: 'relative', overflow: 'hidden',
    }}>
      <div className="bg-orb" style={{ width: 280, height: 280, background: '#79F3FF', opacity: 0.25, top: -100, right: -80 }}/>

      <div style={{ position: 'absolute', top: 64, right: 24, zIndex: 5 }}>
        <button onClick={onNext} style={{ fontSize: 14, color: 'var(--ink-3)' }}>Passer</button>
      </div>

      {/* progress dots */}
      <div style={{ display: 'flex', gap: 6, marginTop: 30, marginBottom: 30, position: 'relative', zIndex: 2 }}>
        {slides.map((_, i) => (
          <div key={i} style={{
            height: 4, borderRadius: 2, flex: i === step ? 2 : 1,
            background: i === step ? 'var(--cyan)' : 'rgba(255,255,255,0.15)',
            transition: 'all 0.3s',
          }}/>
        ))}
      </div>

      <div key={step} className="fade-in" style={{ height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, position: 'relative', zIndex: 2 }}>
        {s.visual === 'redzone' && <IntroRedZone />}
        {s.visual === 'decide' && <IntroDecide />}
        {s.visual === 'weather' && <IntroWeather />}
      </div>

      <div key={`text-${step}`} className="fade-in" style={{ flex: 1, position: 'relative', zIndex: 2 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--cyan)', letterSpacing: '0.18em', marginBottom: 14 }}>
          {s.eyebrow}
        </div>
        <h2 style={{ margin: 0, fontSize: 34, fontWeight: 500, lineHeight: 1.05, letterSpacing: '-0.03em', color: 'white' }}>
          {s.title}
        </h2>
        <p style={{ marginTop: 18, fontSize: 15, lineHeight: 1.5, color: 'var(--ink-2)' }}>
          {s.body}
        </p>
      </div>

      <div style={{ display: 'flex', gap: 10, position: 'relative', zIndex: 2 }}>
        {step > 0 && (
          <button className="gb-cta ghost" style={{ width: 56, flex: 'none' }} onClick={() => setStep(step - 1)}>
            <Icon.ChevL/>
          </button>
        )}
        <button className="gb-cta" style={{ flex: 1 }} onClick={() => step < slides.length - 1 ? setStep(step + 1) : onNext()}>
          {step === slides.length - 1 ? 'Connecter ma banque' : 'Continuer'}
          <Icon.Arrow/>
        </button>
      </div>
    </div>
  );
}

function IntroRedZone() {
  return (
    <svg width="280" height="180" viewBox="0 0 280 180">
      <defs>
        <linearGradient id="rzg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FF7A6B" stopOpacity="0.5"/>
          <stop offset="100%" stopColor="#FF7A6B" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <line x1="0" y1="120" x2="280" y2="120" stroke="#FF7A6B" strokeWidth="1" strokeDasharray="4 4" opacity="0.5"/>
      <text x="0" y="115" fontSize="10" fill="#FF7A6B" fontFamily="Geist">0 €</text>
      <path d="M0 40 Q40 50 80 70 T160 100 Q200 130 240 160 L280 175 L280 120 L0 120 Z" fill="url(#rzg)" opacity="0.7"/>
      <path d="M0 40 Q40 50 80 70 T160 100 Q200 130 240 160 L280 175" stroke="#79F3FF" strokeWidth="2" fill="none"/>
      <circle cx="240" cy="160" r="5" fill="#FF7A6B" stroke="white" strokeWidth="1.5"/>
      <text x="200" y="155" fontSize="11" fill="#FF7A6B" fontWeight="600">-127 €</text>
    </svg>
  );
}

function IntroDecide() {
  return (
    <div style={{ position: 'relative', width: 280, height: 280 }}>
      <div style={{
        position: 'absolute', top: 30, left: 20, width: 220, padding: 18,
        background: 'var(--grad-sun)', borderRadius: 20,
        transform: 'rotate(-4deg)',
        boxShadow: '0 12px 30px rgba(121,243,255,0.3)', color: '#051018',
      }}>
        <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.65, marginBottom: 4 }}>RESTO • 28€</div>
        <div style={{ fontSize: 16, fontWeight: 500, lineHeight: 1.2 }}>Tu peux te le permettre ✓</div>
      </div>
      <div style={{
        position: 'absolute', top: 130, left: 50, width: 220, padding: 18,
        background: 'linear-gradient(135deg, #FFE4A3, #FF9F4A)', borderRadius: 20,
        transform: 'rotate(3deg)',
        boxShadow: '0 12px 30px rgba(255,159,74,0.3)', color: '#2B1500',
      }}>
        <div style={{ fontSize: 11, fontWeight: 600, opacity: 0.7, marginBottom: 4 }}>NIKE • 159€</div>
        <div style={{ fontSize: 16, fontWeight: 500, lineHeight: 1.2 }}>Attention au 28 du mois</div>
      </div>
    </div>
  );
}

function IntroWeather() {
  return (
    <div style={{ display: 'flex', gap: 18, alignItems: 'center', justifyContent: 'center' }}>
      <div className="weather-orb sun" style={{ width: 110, height: 110, transform: 'translateY(10px)' }}/>
      <div className="weather-orb cloud" style={{ width: 80, height: 80 }}/>
      <div className="weather-orb storm" style={{ width: 90, height: 90, transform: 'translateY(20px)' }}/>
      <div className="weather-orb rainbow" style={{ width: 70, height: 70 }}/>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// Bank connection list — matches uploaded mockup
// ──────────────────────────────────────────────────────────
const BANKS = [
  { id: 'ca',  name: 'Crédit Agricole', sub: 'Banque traditionnelle', color: '#00915A', dot: '#28C76F' },
  { id: 'rev', name: 'Revolut',         sub: 'Néobanque',             color: '#1E4FD6', dot: '#3D7AFF' },
  { id: 'bb',  name: 'Boursorama',      sub: 'Banque en ligne',       color: '#E07A1A', dot: '#FF9633' },
  { id: 'lydia', name: 'Lydia / Sumeria', sub: 'Paiement mobile',     color: '#8E25C2', dot: '#C53CFF' },
  { id: 'bnp', name: 'BNP Paribas',     sub: 'Banque traditionnelle', color: '#00805E', dot: '#1FAA7A' },
  { id: 'sg',  name: 'Société Générale',sub: 'Banque traditionnelle', color: '#C9162B', dot: '#FF4A4A' },
  { id: 'n26', name: 'N26',             sub: 'Néobanque',             color: '#2A8A75', dot: '#3AC5A4' },
  { id: 'lcl', name: 'LCL',             sub: 'Banque traditionnelle', color: '#1F3F7A', dot: '#3D67B8' },
];

function ScreenBanks({ onNext, selected, setSelected }) {
  const toggle = (id) => setSelected(selected.includes(id) ? selected.filter(s => s !== id) : [...selected, id]);

  return (
    <div className="screen aura-sun" style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{ width: 260, height: 260, background: '#79F3FF', opacity: 0.18, top: -120, right: -80 }}/>

      {/* nav */}
      <div style={{ padding: '60px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {[1,2,3].map(i => (
            <div key={i} style={{
              width: i === 1 ? 22 : 6, height: 6, borderRadius: 999,
              background: i === 1 ? 'var(--cyan)' : 'rgba(255,255,255,0.15)'
            }}/>
          ))}
        </div>
        <button style={{ fontSize: 14, color: 'var(--ink-3)' }} onClick={onNext}>Passer</button>
      </div>

      {/* title */}
      <div style={{ padding: '28px 24px 14px' }}>
        <h2 style={{ margin: 0, fontSize: 32, fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.02em', color: 'white' }}>
          Connecte ta banque
        </h2>
        <div style={{ marginTop: 6, fontSize: 15, color: 'var(--ink-3)' }}>
          Sélectionne une ou plusieurs banques
        </div>
      </div>

      {/* list */}
      <div className="gb-scroll" style={{ flex: 1, padding: '6px 20px 160px' }}>
        {BANKS.map((b) => {
          const isOn = selected.includes(b.id);
          return (
            <button key={b.id} onClick={() => toggle(b.id)} style={{
              width: '100%', display: 'flex', alignItems: 'center', gap: 14,
              padding: '14px 18px', borderRadius: 18, marginBottom: 10,
              background: 'linear-gradient(180deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))',
              border: isOn ? '1px solid var(--cyan)' : '1px solid rgba(255,255,255,0.06)',
              boxShadow: isOn ? '0 0 0 4px rgba(121,243,255,0.08), 0 0 30px rgba(121,243,255,0.12)' : 'none',
              transition: 'all 0.2s',
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, flexShrink: 0,
                background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{ width: 18, height: 18, borderRadius: '50%', background: b.dot, boxShadow: `0 0 18px ${b.dot}80` }}/>
              </div>
              <div style={{ flex: 1, textAlign: 'left' }}>
                <div style={{ fontSize: 16, fontWeight: 600, color: 'white' }}>{b.name}</div>
                <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 2 }}>{b.sub}</div>
              </div>
              <div style={{
                width: 28, height: 28, borderRadius: '50%',
                border: isOn ? 'none' : '1.5px solid rgba(255,255,255,0.15)',
                background: isOn ? 'var(--cyan)' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#051018',
                flexShrink: 0,
              }}>
                {isOn && <Icon.Check/>}
              </div>
            </button>
          );
        })}

        {/* security info card */}
        <div className="frost" style={{
          marginTop: 18, padding: '18px 20px', borderRadius: 20,
          border: '1px solid rgba(121,243,255,0.18)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <span style={{ fontSize: 16 }}>🔒</span>
            <span style={{ color: 'var(--cyan)', fontSize: 15, fontWeight: 600 }}>Tes données sont protégées</span>
          </div>
          {[
            { ic: '📖', t: 'Ce qu\'on lit', d: 'Solde et historique uniquement. Jamais tes identifiants.' },
            { ic: '🚫', t: 'Ce qu\'on ne fait jamais', d: 'Aucun virement, aucune revente de données.' },
            { ic: '🛡️', t: 'Standard DSP2', d: 'Open Banking européen, chiffrement AES-256.' },
          ].map((row, i) => (
            <div key={i} style={{ display: 'flex', gap: 10, marginBottom: i < 2 ? 12 : 0 }}>
              <div style={{ fontSize: 14, lineHeight: 1.4, flexShrink: 0, width: 18 }}>{row.ic}</div>
              <div style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--ink-2)' }}>
                <strong style={{ color: 'white', fontWeight: 600 }}>{row.t}</strong> — <span style={{ color: 'var(--ink-3)' }}>{row.d}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* bottom CTA */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, padding: '18px 24px 32px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(5,16,21,0.95) 40%)',
      }}>
        <button className="gb-cta" disabled={selected.length === 0}
          style={{ opacity: selected.length === 0 ? 0.35 : 1 }}
          onClick={onNext}>
          {selected.length === 0 ? 'Sélectionne une banque' : `Continuer avec ${selected.length} banque${selected.length > 1 ? 's' : ''}`}
          {selected.length > 0 && <Icon.Arrow/>}
        </button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// Security reassurance deep-dive
// ──────────────────────────────────────────────────────────
function ScreenSecurity({ onNext }) {
  const items = [
    { ic: <Icon.Eye/>, t: 'Lecture seule', d: 'On ne peut jamais effectuer de paiement ni de virement depuis ton compte.' },
    { ic: <Icon.Lock/>, t: 'Chiffrement bancaire', d: 'Tes données transitent en AES-256, le standard utilisé par ta banque.' },
    { ic: <Icon.Shield/>, t: 'Agréé DSP2', d: 'Connexion via Bridge by Bankin\', agréé par la Banque de France (ACPR).' },
    { ic: <Icon.Sparkles/>, t: 'Jamais revendues', d: 'On ne vend ni ne partage tes données. Aucune publicité ciblée.' },
  ];

  return (
    <div className="screen aura-sun" style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{ width: 320, height: 320, background: '#8AFF96', opacity: 0.18, top: -120, left: -80 }}/>

      <div style={{ padding: '60px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {[1,2,3].map(i => (
            <div key={i} style={{
              width: i === 2 ? 22 : 6, height: 6, borderRadius: 999,
              background: i <= 2 ? 'var(--cyan)' : 'rgba(255,255,255,0.15)'
            }}/>
          ))}
        </div>
      </div>

      <div style={{ padding: '28px 24px 8px' }}>
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 999,
          background: 'rgba(138,255,150,0.12)', color: 'var(--green)', fontSize: 11, fontWeight: 600, marginBottom: 16,
          letterSpacing: '0.08em',
        }}>
          <Icon.Shield style={{ width: 12, height: 12 }}/> SÉCURITÉ
        </div>
        <h2 style={{ margin: 0, fontSize: 30, fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.02em', color: 'white' }}>
          Tes données,<br/>
          <span className="serif gtext" style={{ fontSize: '1.18em', fontWeight: 400 }}>protégées comme à la banque.</span>
        </h2>
      </div>

      <div className="gb-scroll" style={{ flex: 1, padding: '20px 20px 140px' }}>
        {/* visual lockup */}
        <div style={{
          position: 'relative', height: 160, borderRadius: 24,
          background: 'var(--grad-sun)',
          marginBottom: 22,
          overflow: 'hidden',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          {[1, 2, 3, 4].map(i => (
            <div key={i} style={{
              position: 'absolute', width: i * 70, height: i * 70, borderRadius: '50%',
              border: '1px solid rgba(5,16,24,0.15)', opacity: 0.6 / i,
            }}/>
          ))}
          <div style={{
            width: 72, height: 72, borderRadius: 20, background: '#051018',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--cyan)',
            boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2"/>
              <path d="M8 11V7a4 4 0 018 0v4" stroke="currentColor" strokeWidth="2"/>
            </svg>
          </div>
        </div>

        {items.map((item, i) => (
          <div key={i} style={{
            display: 'flex', gap: 14, padding: '14px 0',
            borderBottom: i < items.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
          }}>
            <div style={{
              width: 40, height: 40, borderRadius: 12,
              background: 'rgba(121,243,255,0.1)', color: 'var(--cyan)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>{item.ic}</div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 600, color: 'white', marginBottom: 4 }}>{item.t}</div>
              <div style={{ fontSize: 13, color: 'var(--ink-3)', lineHeight: 1.5 }}>{item.d}</div>
            </div>
          </div>
        ))}

        <div className="frost" style={{
          marginTop: 16, padding: 16, borderRadius: 16,
        }}>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', lineHeight: 1.5 }}>
            En continuant, tu acceptes que Green Budjet accède en lecture seule à tes transactions bancaires via notre partenaire agréé Bridge. Tu peux révoquer cet accès à tout moment.
          </div>
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, padding: '18px 24px 32px',
        background: 'linear-gradient(180deg, transparent 0%, rgba(5,16,21,0.95) 40%)',
      }}>
        <button className="gb-cta" onClick={onNext}>
          J'ai compris, c'est sécurisé <Icon.Arrow/>
        </button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// Connecting animation
// ──────────────────────────────────────────────────────────
function ScreenConnecting({ onNext, selectedBanks }) {
  const [phase, setPhase] = useState(0);
  const phases = [
    'Connexion sécurisée…',
    'Analyse de tes transactions…',
    'Détection des abonnements…',
    'Préparation de ta météo…',
  ];

  useEffect(() => {
    if (phase >= phases.length - 1) {
      const t = setTimeout(onNext, 1200);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase(phase + 1), 850);
    return () => clearTimeout(t);
  }, [phase]);

  const banks = BANKS.filter(b => selectedBanks.includes(b.id));

  return (
    <div className="screen aura-sun" style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center', padding: 28, gap: 40,
      position: 'relative', overflow: 'hidden',
    }}>
      <div className="bg-orb" style={{ width: 320, height: 320, background: '#79F3FF', opacity: 0.3, top: -100, left: -100 }}/>
      <div className="bg-orb" style={{ width: 300, height: 300, background: '#8AFF96', opacity: 0.25, bottom: -80, right: -80 }}/>

      <div style={{ position: 'relative', width: 220, height: 220, zIndex: 2 }}>
        <div className="weather-orb sun animated" style={{ position: 'absolute', inset: 40 }}/>
        {banks.slice(0, 6).map((b, i) => {
          const angle = (i / Math.max(banks.length, 3)) * Math.PI * 2;
          const r = 95;
          return (
            <div key={b.id} style={{
              position: 'absolute',
              left: 110 + Math.cos(angle) * r - 22,
              top: 110 + Math.sin(angle) * r - 22,
              width: 44, height: 44, borderRadius: 12,
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              animation: `drift 2.4s ease-in-out infinite`,
              animationDelay: `${i * 0.15}s`,
              backdropFilter: 'blur(10px)',
            }}>
              <div style={{ width: 16, height: 16, borderRadius: '50%', background: b.dot, boxShadow: `0 0 14px ${b.dot}80` }}/>
            </div>
          );
        })}
      </div>

      <div style={{ textAlign: 'center', zIndex: 2 }}>
        <div className="shimmer" style={{ fontSize: 18, fontWeight: 500, marginBottom: 8 }}>
          {phases[phase]}
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>
          {phase + 1} / {phases.length}
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenWelcome, ScreenIntro, ScreenBanks, ScreenSecurity, ScreenConnecting, BANKS });
