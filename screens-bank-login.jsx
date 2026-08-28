// Realistic bank login flow — simulates a real bank's auth UI
// Steps: select → credentials → 2FA → syncing → success

function BankLoginFlow({ bank, onCancel, onSuccess }) {
  const [step, setStep] = useState('credentials'); // credentials | 2fa | syncing | success
  const [id, setId] = useState('');
  const [pwd, setPwd] = useState('');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  const phases = [
    { label: 'Connexion sécurisée', sub: 'Échange de jetons avec ' + bank.name },
    { label: 'Récupération des comptes', sub: '3 comptes détectés' },
    { label: 'Analyse des 90 derniers jours', sub: '247 transactions trouvées' },
    { label: 'Détection des abonnements', sub: '12 abonnements identifiés' },
    { label: 'Calcul de la météo financière', sub: 'Préparation de ton dashboard' },
  ];

  // Sync animation
  useEffect(() => {
    if (step !== 'syncing') return;
    let p = 0;
    const tick = setInterval(() => {
      p += 1.6 + Math.random() * 1.5;
      setProgress(Math.min(100, p));
      const next = Math.min(phases.length - 1, Math.floor(p / (100 / phases.length)));
      setPhase(next);
      if (p >= 100) {
        clearInterval(tick);
        setTimeout(() => setStep('success'), 400);
      }
    }, 80);
    return () => clearInterval(tick);
  }, [step]);

  // Success auto-dismiss
  useEffect(() => {
    if (step !== 'success') return;
    const t = setTimeout(onSuccess, 1500);
    return () => clearTimeout(t);
  }, [step]);

  if (step === 'syncing') {
    return <SyncingScreen bank={bank} progress={progress} phases={phases} phase={phase}/>;
  }

  if (step === 'success') {
    return <SuccessScreen bank={bank}/>;
  }

  if (step === '2fa') {
    return <TwoFactorScreen bank={bank} code={code} setCode={setCode} onBack={() => setStep('credentials')} onSubmit={() => setStep('syncing')}/>;
  }

  // Credentials
  return (
    <div className="screen" style={{
      height: '100%', position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(180deg, #050E15 0%, #0A1A24 100%)',
    }}>
      {/* Bank-colored header */}
      <div style={{
        height: 200, padding: '60px 20px 20px',
        background: `linear-gradient(180deg, ${bank.dot} 0%, ${bank.dot}cc 100%)`,
        position: 'relative', overflow: 'hidden',
      }}>
        <button onClick={onCancel} style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(5,16,24,0.2)', backdropFilter: 'blur(10px)',
          color: '#F0FAFF', border: '1px solid rgba(255,255,255,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon.Close/>
        </button>

        <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{
            width: 56, height: 56, borderRadius: 16,
            background: 'rgba(255,255,255,0.95)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: '50%', background: bank.dot,
            }}/>
          </div>
          <div style={{ color: 'white' }}>
            <div style={{ fontSize: 11, fontWeight: 700, opacity: 0.85, letterSpacing: '0.12em' }}>CONNEXION SÉCURISÉE</div>
            <div style={{ fontSize: 20, fontWeight: 600, marginTop: 2, letterSpacing: '-0.01em' }}>{bank.name}</div>
            <div style={{ fontSize: 12, opacity: 0.85, marginTop: 2 }}>Espace client</div>
          </div>
        </div>
      </div>

      {/* Trust banner */}
      <div style={{
        margin: '-22px 20px 0', padding: '12px 16px', borderRadius: 14,
        background: 'rgba(11,28,40,0.95)', backdropFilter: 'blur(20px)',
        border: '1px solid rgba(121,243,255,0.2)',
        display: 'flex', alignItems: 'center', gap: 10,
        boxShadow: '0 12px 30px rgba(0,0,0,0.5)',
      }}>
        <Icon.Lock style={{ color: 'var(--cyan)', width: 16, height: 16 }}/>
        <div style={{ flex: 1, fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.4 }}>
          Connexion chiffrée AES-256 via Bridge by Bankin' · Agréé Banque de France
        </div>
      </div>

      {/* Form */}
      <div style={{ padding: '28px 24px 0' }}>
        <h3 style={{ margin: 0, fontSize: 18, fontWeight: 600, color: '#F0FAFF' }}>
          Identifie-toi sur {bank.name}
        </h3>
        <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 6 }}>
          Tes identifiants ne sont jamais stockés. Ils sont transmis chiffrés à ta banque.
        </div>

        <div style={{ marginTop: 22 }}>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.15em', fontWeight: 600, marginBottom: 8 }}>
            IDENTIFIANT CLIENT
          </div>
          <input value={id} onChange={e => setId(e.target.value)} placeholder="ex. 1234567890" style={{
            width: '100%', height: 52, borderRadius: 14, padding: '0 16px',
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            color: '#F0FAFF', fontSize: 16, fontFamily: 'inherit', outline: 'none',
          }}/>
        </div>

        <div style={{ marginTop: 14 }}>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.15em', fontWeight: 600, marginBottom: 8 }}>
            CODE CONFIDENTIEL
          </div>
          <input type="password" value={pwd} onChange={e => setPwd(e.target.value)} placeholder="••••••" style={{
            width: '100%', height: 52, borderRadius: 14, padding: '0 16px',
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            color: '#F0FAFF', fontSize: 16, fontFamily: 'inherit', outline: 'none',
            letterSpacing: '0.2em',
          }}/>
        </div>

        {/* Quick fill for demo */}
        <button onClick={() => { setId('00781429038'); setPwd('••••••'); }} style={{
          marginTop: 14, fontSize: 12, color: 'var(--cyan)', fontWeight: 600,
          padding: '8px 12px', borderRadius: 999,
          background: 'rgba(121,243,255,0.08)', border: '1px solid rgba(121,243,255,0.2)',
          display: 'inline-flex', alignItems: 'center', gap: 6,
        }}>
          ⚡ Remplir pour la démo
        </button>
      </div>

      {/* Footer CTAs */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '18px 20px 32px',
        background: 'linear-gradient(180deg, transparent 0%, #050E15 40%)',
      }}>
        <button className="gb-cta" disabled={!id || !pwd}
          style={{ opacity: (!id || !pwd) ? 0.35 : 1 }}
          onClick={() => setStep('2fa')}>
          Se connecter <Icon.Arrow/>
        </button>
        <button onClick={onCancel} style={{
          width: '100%', marginTop: 8, height: 44, fontSize: 13, color: 'var(--ink-3)',
        }}>
          Annuler
        </button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// 2FA — 6-digit code
// ──────────────────────────────────────────────────────────
function TwoFactorScreen({ bank, code, setCode, onBack, onSubmit }) {
  const refs = useRef([]);
  const allFilled = code.every(c => c.length === 1);

  const handleChange = (i, v) => {
    if (v.length > 1) v = v.slice(-1);
    if (!/^\d?$/.test(v)) return;
    const next = [...code];
    next[i] = v;
    setCode(next);
    if (v && i < 5) refs.current[i + 1]?.focus();
  };

  const handleKey = (i, e) => {
    if (e.key === 'Backspace' && !code[i] && i > 0) refs.current[i - 1]?.focus();
  };

  return (
    <div className="screen" style={{
      height: '100%', position: 'relative', overflow: 'hidden',
      background: 'linear-gradient(180deg, #050E15 0%, #0A1A24 100%)',
    }}>
      <div style={{ padding: '60px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={onBack} style={{
          width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)', color: '#F0FAFF',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon.ChevL/>
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 18, height: 18, borderRadius: '50%', background: bank.dot, boxShadow: `0 0 12px ${bank.dot}80` }}/>
          <span style={{ fontSize: 13, color: 'var(--ink-2)', fontWeight: 500 }}>{bank.name}</span>
        </div>
        <div style={{ width: 40 }}/>
      </div>

      <div style={{ padding: '36px 28px 0', textAlign: 'center' }}>
        <div style={{
          width: 72, height: 72, borderRadius: 22,
          background: 'rgba(121,243,255,0.12)', border: '1px solid rgba(121,243,255,0.3)',
          color: 'var(--cyan)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          margin: '0 auto 22px',
          boxShadow: '0 0 32px rgba(121,243,255,0.18)',
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
            <rect x="5" y="2" width="14" height="20" rx="3" stroke="currentColor" strokeWidth="1.6"/>
            <circle cx="12" cy="18" r="1" fill="currentColor"/>
            <path d="M9 6h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          </svg>
        </div>
        <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 700, letterSpacing: '0.18em' }}>VALIDATION 2 FACTEURS</div>
        <h3 style={{ margin: '8px 0 0', fontSize: 24, fontWeight: 500, color: '#F0FAFF', letterSpacing: '-0.02em' }}>
          Code envoyé par <span className="serif">SMS</span>
        </h3>
        <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 8, maxWidth: 280, margin: '8px auto 0', lineHeight: 1.5 }}>
          Saisis le code à 6 chiffres envoyé au <strong style={{ color: '#F0FAFF' }}>06 •• •• 42 18</strong>
        </div>
      </div>

      {/* Code inputs */}
      <div style={{ padding: '32px 22px 0' }}>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          {code.map((d, i) => (
            <input
              key={i}
              ref={el => refs.current[i] = el}
              value={d}
              onChange={e => handleChange(i, e.target.value)}
              onKeyDown={e => handleKey(i, e)}
              inputMode="numeric"
              maxLength={1}
              style={{
                width: 46, height: 56, borderRadius: 14,
                background: d ? 'rgba(121,243,255,0.1)' : 'rgba(255,255,255,0.04)',
                border: d ? '1px solid rgba(121,243,255,0.5)' : '1px solid rgba(255,255,255,0.08)',
                color: '#F0FAFF', fontSize: 24, fontWeight: 500,
                textAlign: 'center', fontFamily: 'inherit', outline: 'none',
                transition: 'all 0.15s',
              }}
            />
          ))}
        </div>

        {/* Demo helper */}
        <button onClick={() => setCode(['8', '5', '2', '1', '9', '4'])} style={{
          marginTop: 18, fontSize: 12, color: 'var(--cyan)', fontWeight: 600,
          padding: '8px 12px', borderRadius: 999,
          background: 'rgba(121,243,255,0.08)', border: '1px solid rgba(121,243,255,0.2)',
          display: 'flex', alignItems: 'center', gap: 6, margin: '18px auto 0',
        }}>
          ⚡ Remplir pour la démo
        </button>

        <div style={{ textAlign: 'center', marginTop: 22, fontSize: 12, color: 'var(--ink-3)' }}>
          Pas reçu ? <button style={{ color: 'var(--cyan)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: 2 }}>Renvoyer dans 0:42</button>
        </div>
      </div>

      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        padding: '18px 20px 32px',
      }}>
        <button className="gb-cta" disabled={!allFilled}
          style={{ opacity: !allFilled ? 0.35 : 1 }}
          onClick={onSubmit}>
          Valider <Icon.Check/>
        </button>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// Syncing — progress + phases
// ──────────────────────────────────────────────────────────
function SyncingScreen({ bank, progress, phases, phase }) {
  return (
    <div className="screen aura-sun" style={{
      height: '100%', position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 28,
    }}>
      <div className="bg-orb" style={{ width: 320, height: 320, background: '#79F3FF', opacity: 0.3, top: -100, left: -100 }}/>
      <div className="bg-orb" style={{ width: 280, height: 280, background: '#8AFF96', opacity: 0.25, bottom: -80, right: -80 }}/>

      {/* Animated orb with bank logo orbiting */}
      <div style={{ position: 'relative', width: 220, height: 220, marginBottom: 36, zIndex: 2 }}>
        <div className="weather-orb sun animated" style={{ position: 'absolute', inset: 40 }}/>

        {/* Orbiting bank logo */}
        <div style={{
          position: 'absolute', inset: 0, animation: 'orbitSlow 4s linear infinite',
        }}>
          <div style={{
            position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
            width: 44, height: 44, borderRadius: 12,
            background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            backdropFilter: 'blur(10px)',
          }}>
            <div style={{ width: 18, height: 18, borderRadius: '50%', background: bank.dot, boxShadow: `0 0 16px ${bank.dot}99` }}/>
          </div>
        </div>

        {/* Ripple circles */}
        {[1, 2, 3].map(i => (
          <div key={i} style={{
            position: 'absolute', inset: 0, borderRadius: '50%',
            border: '1px solid rgba(121,243,255,0.3)',
            animation: `ripple 3s ease-out ${i * 0.6}s infinite`,
          }}/>
        ))}
      </div>

      <div style={{ textAlign: 'center', zIndex: 2, maxWidth: 320 }}>
        <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 700, letterSpacing: '0.18em', marginBottom: 8 }}>
          SYNCHRONISATION EN COURS
        </div>
        <div className="shimmer" style={{ fontSize: 22, fontWeight: 500, color: '#F0FAFF', letterSpacing: '-0.01em' }}>
          {phases[phase].label}
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 8 }}>
          {phases[phase].sub}
        </div>

        {/* Progress bar */}
        <div style={{ marginTop: 26, padding: '0 12px' }}>
          <div style={{
            height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.08)',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, bottom: 0,
              width: `${progress}%`,
              background: 'var(--grad-sun)',
              borderRadius: 999,
              boxShadow: '0 0 16px rgba(121,243,255,0.4)',
              transition: 'width 0.2s',
            }}/>
          </div>
          <div style={{ marginTop: 8, display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--ink-3)' }}>
            <span>{Math.round(progress)}%</span>
            <span>{Math.max(0, Math.ceil((100 - progress) / 12))}s restantes</span>
          </div>
        </div>

        {/* Phase dots */}
        <div style={{ marginTop: 26, display: 'flex', gap: 4, justifyContent: 'center' }}>
          {phases.map((p, i) => (
            <div key={i} style={{
              width: i <= phase ? 18 : 5, height: 5, borderRadius: 999,
              background: i <= phase ? 'var(--cyan)' : 'rgba(255,255,255,0.15)',
              transition: 'all 0.4s',
            }}/>
          ))}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// Success
// ──────────────────────────────────────────────────────────
function SuccessScreen({ bank }) {
  return (
    <div className="screen aura-sun" style={{
      height: '100%', position: 'relative', overflow: 'hidden',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      padding: 28, gap: 28,
    }}>
      <div className="bg-orb" style={{ width: 320, height: 320, background: '#8AFF96', opacity: 0.35, top: -80, left: -80 }}/>
      <div className="bg-orb" style={{ width: 280, height: 280, background: '#79F3FF', opacity: 0.3, bottom: -80, right: -80 }}/>

      <div style={{
        width: 120, height: 120, borderRadius: '50%',
        background: 'var(--grad-sun)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 2,
        boxShadow: '0 24px 60px rgba(138,255,150,0.4)',
        animation: 'popIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) both',
      }}>
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
          <path d="M4 12l5 5L20 6" stroke="#051018" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>

      <div style={{ textAlign: 'center', zIndex: 2, animation: 'fade 0.4s 0.3s both' }}>
        <div style={{ fontSize: 11, color: 'var(--green)', fontWeight: 700, letterSpacing: '0.18em' }}>
          CONNEXION RÉUSSIE
        </div>
        <h2 className="serif" style={{ margin: '8px 0 0', fontSize: 32, fontWeight: 400, color: '#F0FAFF', letterSpacing: '-0.02em' }}>
          C'est parti !
        </h2>
        <div style={{ fontSize: 14, color: 'var(--ink-2)', marginTop: 8, maxWidth: 280, lineHeight: 1.5 }}>
          {bank.name} est connectée. Ta météo financière se prépare…
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { BankLoginFlow });
