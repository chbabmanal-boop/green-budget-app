// Decide screen — "Tu peux te permettre ?" — free numeric keypad
const { useState: useStateDec, useEffect: useEffectDec } = React;

const CATEGORIES = [
  { id: 'food', label: 'Resto', ic: '🍝' },
  { id: 'shop', label: 'Shopping', ic: '🛍️' },
  { id: 'tech', label: 'Tech', ic: '💻' },
  { id: 'travel', label: 'Voyage', ic: '✈️' },
  { id: 'fun', label: 'Loisirs', ic: '🎬' },
  { id: 'other', label: 'Autre', ic: '✨' },
];

// Free numeric input — accepts a digit/decimal string buffer
function parseAmount(buf) {
  if (!buf || buf === '.') return 0;
  return parseFloat(buf) || 0;
}
function formatAmount(buf) {
  if (!buf) return { whole: '0', cents: ',00' };
  const [w, c] = buf.split('.');
  const whole = (w || '0').replace(/^0+(?=\d)/, '');
  const cents = c === undefined ? ',00' : `,${(c + '00').slice(0, 2)}`;
  return { whole: whole || '0', cents };
}

function ScreenDecide({ onClose, available = 316.20, bufferPct = 15, onSpend }) {
  const [buf, setBuf] = useState('45');
  const [cat, setCat] = useState('food');
  const [submitted, setSubmitted] = useState(false);

  const amount = parseAmount(buf);
  const buffer = (available * bufferPct) / 100;
  const libre = available - buffer;
  const projected = available - amount;
  const afterLibre = libre - amount;

  let verdict;
  if (amount <= 0) {
    verdict = { kind: 'ok', icon: '✓', title: 'Saisis un montant', sub: 'Tape n\'importe quelle somme pour vérifier l\'impact.', emoji: '☀️' };
  } else if (afterLibre > 100) {
    verdict = { kind: 'ok', icon: '✓', title: 'Tu peux te permettre', sub: 'Cette dépense rentre largement dans ton libre.', emoji: '☀️' };
  } else if (afterLibre > 0) {
    verdict = { kind: 'warn', icon: '⚠', title: 'À surveiller', sub: 'Tu restes au-dessus de ton matelas, mais ça serre.', emoji: '⛅' };
  } else if (projected > 0) {
    verdict = {
      kind: 'matelas', icon: '🛟', title: 'Tu entames ta réserve',
      sub: `Cette dépense pioche ${Math.min(amount, buffer).toFixed(0)}€ dans ton matelas imprévus.`,
      emoji: '🛟',
    };
  } else {
    verdict = {
      kind: 'danger', icon: '✕', title: 'Découvert probable',
      sub: `Cette dépense te mettrait à ${Math.abs(projected).toFixed(2)}€ de découvert.`,
      emoji: '⛈️',
    };
  }

  // Buffer keypad handling
  const pressKey = (k) => {
    if (k === 'del') return setBuf(b => b.length > 0 ? b.slice(0, -1) : b);
    if (k === '.') {
      if (buf.includes('.')) return;
      return setBuf(b => (b === '' ? '0.' : b + '.'));
    }
    // digit
    setBuf(b => {
      // limit cents to 2
      if (b.includes('.')) {
        const [w, c = ''] = b.split('.');
        if (c.length >= 2) return b;
      }
      // limit length to 9 chars total (max ~9999999.99)
      if (b.replace('.', '').length >= 9) return b;
      // remove leading zeros if no decimal
      if (b === '0' && k !== '.') return k;
      return b + k;
    });
  };

  const fmt = formatAmount(buf);

  if (submitted) {
    return <DecideVerdict
      amount={amount}
      cat={CATEGORIES.find(c => c.id === cat)}
      verdict={verdict}
      projected={projected}
      buffer={buffer}
      libre={libre}
      afterLibre={afterLibre}
      available={available}
      onBack={() => setSubmitted(false)}
      onClose={onClose}
      onSpend={onSpend}
    />;
  }

  // Live verdict pill color
  const verdictColors = {
    ok:      { bg: 'rgba(138,255,150,0.12)', fg: '#8AFF96', bd: 'rgba(138,255,150,0.3)' },
    warn:    { bg: 'rgba(255,197,107,0.12)', fg: '#FFC56B', bd: 'rgba(255,197,107,0.3)' },
    matelas: { bg: 'rgba(121,243,255,0.12)', fg: '#79F3FF', bd: 'rgba(121,243,255,0.3)' },
    danger:  { bg: 'rgba(255,122,107,0.12)', fg: '#FF7A6B', bd: 'rgba(255,122,107,0.3)' },
  };
  const vc = verdictColors[verdict.kind];

  return (
    <div className="screen aura-sun" style={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{ width: 280, height: 280, background: '#79F3FF', opacity: 0.18, top: -120, right: -80 }}/>

      {/* header */}
      <div style={{ padding: '60px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
        <button onClick={onClose} style={{
          width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)', color: '#F0FAFF',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon.Close/>
        </button>
        <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600, letterSpacing: '0.18em' }}>VÉRIFICATION</div>
        <div style={{ width: 40 }}/>
      </div>

      {/* Amount display */}
      <div style={{ padding: '14px 24px 0', textAlign: 'center', flexShrink: 0 }}>
        <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.2em', fontWeight: 600 }}>
          MONTANT À DÉPENSER
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', color: '#F0FAFF', marginTop: 8 }}>
          <span style={{
            fontSize: 76, fontWeight: 400, letterSpacing: '-0.05em', lineHeight: 1,
            fontVariantNumeric: 'tabular-nums',
          }}>
            {fmt.whole}
          </span>
          <span className="serif" style={{ fontSize: 38, color: 'var(--ink-3)' }}>{fmt.cents}€</span>
        </div>

        {/* live verdict pill */}
        <div style={{
          marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 8,
          padding: '7px 14px', borderRadius: 999,
          background: vc.bg, border: `1px solid ${vc.bd}`,
          color: vc.fg,
        }}>
          <span style={{ fontSize: 14 }}>{verdict.emoji}</span>
          <span style={{ fontSize: 12, fontWeight: 600 }}>{verdict.title}</span>
        </div>
      </div>

      {/* Libre / Réserve mini bars */}
      <div style={{ padding: '14px 20px 0', flexShrink: 0 }}>
        <div style={{
          padding: 12, borderRadius: 14,
          background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: 'var(--green)', fontWeight: 700, letterSpacing: '0.12em', marginBottom: 4 }}>✨ LIBRE</div>
            <div style={{ display: 'flex', alignItems: 'baseline', color: amount > libre ? '#FFC56B' : '#F0FAFF' }}>
              <span style={{ fontSize: 16, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                {Math.max(0, libre - amount).toFixed(0)}
              </span>
              <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>/{libre.toFixed(0)}€</span>
            </div>
          </div>
          <div style={{ width: 1, height: 30, background: 'rgba(255,255,255,0.08)' }}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 10, color: 'var(--cyan)', fontWeight: 700, letterSpacing: '0.12em', marginBottom: 4 }}>🛟 RÉSERVE</div>
            <div style={{ display: 'flex', alignItems: 'baseline', color: amount > libre ? '#79F3FF' : '#F0FAFF' }}>
              <span style={{ fontSize: 16, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                {Math.max(0, buffer - Math.max(0, amount - libre)).toFixed(0)}
              </span>
              <span style={{ fontSize: 12, color: 'var(--ink-3)' }}>/{buffer.toFixed(0)}€</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category scroll */}
      <div style={{ padding: '12px 20px 0', flexShrink: 0 }}>
        <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 2 }}>
          {CATEGORIES.map(c => (
            <button key={c.id} onClick={() => setCat(c.id)} style={{
              flexShrink: 0, padding: '8px 12px', borderRadius: 999,
              background: cat === c.id ? 'rgba(121,243,255,0.18)' : 'rgba(255,255,255,0.04)',
              color: cat === c.id ? 'var(--cyan)' : '#F0FAFF',
              border: cat === c.id ? '1px solid rgba(121,243,255,0.5)' : '1px solid rgba(255,255,255,0.06)',
              fontSize: 12, fontWeight: 500,
              display: 'flex', alignItems: 'center', gap: 6,
            }}>
              <span style={{ fontSize: 14 }}>{c.ic}</span> {c.label}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 4 }}/>

      {/* Keypad */}
      <Keypad onKey={pressKey}/>

      {/* CTA */}
      <div style={{ padding: '8px 20px 30px', flexShrink: 0 }}>
        <button className="gb-cta" disabled={amount <= 0} style={{ opacity: amount <= 0 ? 0.4 : 1 }}
          onClick={() => setSubmitted(true)}>
          Vérifier l'impact <Icon.Bolt/>
        </button>
      </div>
    </div>
  );
}

function Keypad({ onKey }) {
  const keys = [
    ['1','2','3'],
    ['4','5','6'],
    ['7','8','9'],
    ['.','0','del'],
  ];
  const renderKey = (k) => {
    const isDel = k === 'del';
    return (
      <button key={k} onClick={() => onKey(k)} style={{
        height: 52, borderRadius: 16, flex: 1,
        background: isDel ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.06)',
        color: '#F0FAFF', fontSize: 24, fontWeight: 400,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'inherit',
        transition: 'background 0.1s',
      }}
      onMouseDown={(e) => e.currentTarget.style.background = 'rgba(121,243,255,0.15)'}
      onMouseUp={(e) => e.currentTarget.style.background = isDel ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.04)'}
      onMouseLeave={(e) => e.currentTarget.style.background = isDel ? 'rgba(255,255,255,0.02)' : 'rgba(255,255,255,0.04)'}
      >
        {isDel ? (
          <svg width="22" height="18" viewBox="0 0 22 18" fill="none">
            <path d="M7 1H20a1 1 0 011 1v14a1 1 0 01-1 1H7l-6-8 6-8z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            <path d="M11 6l5 6M16 6l-5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        ) : k}
      </button>
    );
  };
  return (
    <div style={{ padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 6 }}>
      {keys.map((row, i) => (
        <div key={i} style={{ display: 'flex', gap: 6 }}>{row.map(renderKey)}</div>
      ))}
    </div>
  );
}

function DecideVerdict({ amount, cat, verdict, projected, buffer = 0, libre = 0, afterLibre = 0, available = 0, onBack, onClose, onSpend }) {
  const [reveal, setReveal] = useState(false);
  const [showNudge, setShowNudge] = useState(false);
  const toast = useToast();
  useEffect(() => {
    const t = setTimeout(() => setReveal(true), 60);
    return () => clearTimeout(t);
  }, []);

  const fromBuffer = Math.min(buffer, Math.max(0, -afterLibre));

  // Show the savings nudge after the user clicks "Je le fais"
  const handleSpendClick = () => setShowNudge(true);

  const handleNudgeAction = (action) => {
    onSpend && onSpend(amount, verdict.kind);
    if (action.kind === 'save') {
      toast({ kind: 'success', title: `${action.amount}€ mis de côté`, body: `Et ${amount.toFixed(2)}€ dépensés. Beau geste.` });
    } else if (action.kind === 'reduce') {
      toast({ kind: 'info', title: 'On garde l\'alternative en tête', body: 'Tu peux revenir simuler quand tu veux.' });
    } else if (action.kind === 'postpone') {
      toast({ kind: 'info', title: 'Achat reporté au 23 mai', body: 'Rappel programmé jeudi matin.' });
    } else {
      const msg = {
        ok:      { kind: 'success', title: `${amount.toFixed(2)}€ enregistré`,    body: 'Beau choix, ta météo reste au beau fixe.' },
        warn:    { kind: 'warn',    title: `${amount.toFixed(2)}€ enregistré`,    body: 'Surveille la suite du mois.' },
        matelas: { kind: 'warn',    title: 'Réserve entamée',                     body: `Tu as pioché ${fromBuffer.toFixed(2)}€ dans ton matelas.` },
        danger:  { kind: 'danger',  title: 'Dépense risquée enregistrée',         body: 'Météo dégradée. Pense à freiner cette semaine.' },
      }[verdict.kind];
      toast(msg);
    }
    onClose && onClose();
  };

  const refuse = () => {
    toast({ kind: 'info', title: 'Bien joué — décision reportée', body: 'Tu peux toujours revérifier plus tard.' });
    onClose && onClose();
  };

  // If nudge is open, render it instead
  if (showNudge) {
    return (
      <SavingsNudge
        amount={amount}
        verdictKind={verdict.kind}
        available={available}
        libre={libre}
        buffer={buffer}
        onAction={handleNudgeAction}
      />
    );
  }

  return (
    <div className="screen aura-sun" style={{
      height: '100%', display: 'flex', flexDirection: 'column',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ padding: '60px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button onClick={onBack} style={{
          width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)', color: '#F0FAFF',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon.ChevL/>
        </button>
        <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600, letterSpacing: '0.18em' }}>VERDICT</div>
        <button onClick={onClose} style={{
          width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)', color: '#F0FAFF',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon.Close/>
        </button>
      </div>

      <div className="gb-scroll" style={{ flex: 1, padding: '20px 20px 36px' }}>
        {/* Big verdict card */}
        <div className={`verdict ${verdict.kind}`} style={{
          opacity: reveal ? 1 : 0, transform: reveal ? 'translateY(0)' : 'translateY(20px)',
          transition: 'all 0.5s cubic-bezier(0.22,1,0.36,1)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{ fontSize: 54 }}>{verdict.emoji}</div>
            <div style={{
              padding: '4px 10px', borderRadius: 999,
              background: verdict.kind === 'ok' ? 'rgba(5,16,24,0.12)' : verdict.kind === 'warn' ? 'rgba(43,21,0,0.15)' : 'rgba(255,255,255,0.2)',
              fontSize: 12, fontWeight: 700,
            }}>{cat.ic} {cat.label} · {amount.toFixed(2)}€</div>
          </div>
          <div className="serif" style={{ fontSize: 36, lineHeight: 1.05, letterSpacing: '-0.02em' }}>
            {verdict.title}
          </div>
          <div style={{ marginTop: 10, fontSize: 15, lineHeight: 1.4, opacity: 0.85 }}>
            {verdict.sub}
          </div>
        </div>

        {/* Detail breakdown */}
        <div className="gb-card" style={{ marginTop: 14 }}>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600, marginBottom: 12 }}>
            SI TU PAIES MAINTENANT…
          </div>
          <Row label={`${cat.ic} ${cat.label} · ${amount.toFixed(2)}€`} val={`−${amount.toFixed(2)}€`}/>
          <Row label="Ton libre à dépenser" val={`${libre.toFixed(2)}€`} muted/>
          {verdict.kind === 'matelas' && (
            <Row label="🛟 Pioché dans la réserve" val={`−${fromBuffer.toFixed(2)}€`} color="#79F3FF"/>
          )}
          <div style={{ height: 1, background: 'rgba(255,255,255,0.08)', margin: '10px 0' }}/>
          <Row label="Reste libre après dépense" val={`${Math.max(0, afterLibre).toFixed(2)}€`} big
            color={afterLibre > 50 ? '#8AFF96' : afterLibre > 0 ? '#FFC56B' : '#79F3FF'}/>
          <Row label="Reste réserve après dépense" val={`${Math.max(0, buffer - fromBuffer).toFixed(2)}€`} muted/>
        </div>

        {/* Timeline impact */}
        <div className="gb-card" style={{ marginTop: 14 }}>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600, marginBottom: 14 }}>
            IMPACT SUR TON MOIS
          </div>
          <BalanceLine projected={projected} amount={amount}/>
        </div>

        {/* Smart suggestion */}
        {verdict.kind !== 'ok' && amount > 0 && (
          <div style={{
            marginTop: 14, padding: '16px 18px', borderRadius: 20,
            background: 'var(--grad-sun)', color: '#051018',
            display: 'flex', gap: 12, alignItems: 'flex-start',
          }}>
            <Icon.Sparkles style={{ flexShrink: 0, marginTop: 2 }}/>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>Idée Green</div>
              <div style={{ fontSize: 13, lineHeight: 1.45 }}>
                {verdict.kind === 'danger'
                  ? 'Cette dépense te mettrait en difficulté. Si tu peux, attends ton prochain virement jeudi 23 mai.'
                  : verdict.kind === 'matelas'
                  ? 'Pas critique, mais ton matelas est là pour les imprévus — pas pour le confort. Réfléchis 24h.'
                  : 'Cap sur le 31. En répartissant le reste sur les jours, tu as 28€/jour à tenir.'}
              </div>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div style={{ marginTop: 18, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button className="gb-cta" onClick={handleSpendClick}>
            <Icon.Check/> Je le fais — {amount.toFixed(2)}€
          </button>
          <button className="gb-cta ghost" onClick={refuse}>
            Annuler — j'attends
          </button>
        </div>
      </div>
    </div>
  );
}

function Row({ label, val, muted, big, color }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '6px 0' }}>
      <span style={{ fontSize: big ? 15 : 14, color: muted ? 'var(--ink-3)' : 'var(--ink-2)' }}>{label}</span>
      <span style={{
        fontSize: big ? 22 : 14, fontWeight: big ? 600 : 500,
        color: color || '#F0FAFF',
        fontVariantNumeric: 'tabular-nums',
      }}>{val}</span>
    </div>
  );
}

function BalanceLine({ projected, amount }) {
  const days = 11;
  const dayLabels = ['20', '22', '24', '26', '28', '31'];
  const baseStart = 1247.80;
  const points = [];
  for (let i = 0; i <= days; i++) {
    let v = baseStart;
    if (i >= 0) v -= amount;
    if (i >= 1) v -= 680;
    if (i >= 3) v -= 9.99;
    if (i >= 5) v -= 19.99;
    if (i >= 8) v -= 19.99;
    points.push(v);
  }
  const min = Math.min(0, ...points) - 50;
  const max = Math.max(...points, baseStart) + 50;
  const w = 320, h = 120;
  const xScale = (i) => 10 + (i / days) * (w - 20);
  const yScale = (v) => h - ((v - min) / (max - min)) * (h - 10) - 5;
  const zeroY = yScale(0);

  let pathD = `M ${xScale(0)} ${yScale(points[0])}`;
  points.forEach((p, i) => { if (i > 0) pathD += ` L ${xScale(i)} ${yScale(p)}`; });

  return (
    <div>
      <svg width="100%" height={h + 20} viewBox={`0 0 ${w} ${h + 20}`}>
        <defs>
          <linearGradient id="bg-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#79F3FF" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#79F3FF" stopOpacity="0"/>
          </linearGradient>
        </defs>
        <line x1="0" x2={w} y1={zeroY} y2={zeroY} stroke="#FF7A6B" strokeWidth="1" strokeDasharray="3 3" opacity="0.5"/>
        <text x={w - 4} y={zeroY - 4} fontSize="9" textAnchor="end" fill="#FF7A6B" fontFamily="Geist">0€</text>
        <path d={`${pathD} L ${xScale(days)} ${yScale(min)} L ${xScale(0)} ${yScale(min)} Z`} fill="url(#bg-area)"/>
        <path d={pathD} stroke="#79F3FF" strokeWidth="2" fill="none"/>
        {points.map((p, i) => i % 2 === 0 && (
          <circle key={i} cx={xScale(i)} cy={yScale(p)} r="3" fill={p < 0 ? '#FF7A6B' : '#79F3FF'}/>
        ))}
        {dayLabels.map((d, i) => (
          <text key={i} x={10 + (i / (dayLabels.length - 1)) * (w - 20)} y={h + 14} fontSize="10" textAnchor="middle" fill="#7B8E9A" fontFamily="Geist">{d}</text>
        ))}
      </svg>
    </div>
  );
}

Object.assign(window, { ScreenDecide });
