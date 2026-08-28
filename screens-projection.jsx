// Projection screen — monthly calendar + upcoming charges
const { useState: useStateP } = React;

const UPCOMING = [
  { day: 21, ic: '🏠', t: 'Loyer', s: 'Foncia · Prélèvement', a: -680, cat: 'fixe', critical: true },
  { day: 23, ic: '🎵', t: 'Spotify Premium', s: 'Abonnement', a: -9.99, cat: 'abo', deal: '-30%' },
  { day: 23, ic: '💼', t: 'Salaire', s: 'Acme SAS · Virement', a: 2150, cat: 'income' },
  { day: 25, ic: '💪', t: 'Fitness Park', s: 'Abonnement', a: -19.99, cat: 'abo', deal: 'Basic-Fit −40%' },
  { day: 27, ic: '⚡', t: 'EDF', s: 'Énergie · Prélèvement', a: -64.20, cat: 'fixe' },
  { day: 28, ic: '📱', t: 'Free Mobile', s: 'Forfait', a: -19.99, cat: 'abo', deal: 'Sosh −10€/mois' },
  { day: 30, ic: '🚗', t: 'Assurance auto', s: 'MAIF · Prélèvement', a: -78.40, cat: 'fixe' },
  { day: 31, ic: '🧠', t: 'Notion', s: 'Abonnement annuel', a: -96.00, cat: 'abo', warn: true },
];

function ScreenProjection({ onClose, onNav, onOpenTx }) {
  const [tab, setTab] = useState('mois');
  const today = 20;
  // event days for calendar
  const eventDays = {};
  UPCOMING.forEach(u => { eventDays[u.day] = u.a < 0 ? '#FF7A6B' : '#8AFF96'; });

  return (
    <div className="screen aura-sun" style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{ width: 280, height: 280, background: '#79F3FF', opacity: 0.18, top: -120, right: -100 }}/>

      <div className="gb-scroll" style={{ height: '100%', padding: '60px 0 110px' }}>
        {/* header */}
        <div style={{ padding: '8px 24px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600, letterSpacing: '0.18em' }}>PROJECTION</div>
            <h2 style={{ margin: '6px 0 0', fontSize: 28, fontWeight: 500, color: 'white', letterSpacing: '-0.02em' }}>
              Ton mois de <span className="serif" style={{ fontSize: '1.15em' }}>mai</span>
            </h2>
          </div>
        </div>

        {/* segmented */}
        <div style={{ padding: '18px 20px 0' }}>
          <div style={{
            display: 'flex', padding: 4, borderRadius: 14,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            {[
              { id: 'mois', label: 'Calendrier' },
              { id: 'list', label: 'À venir' },
              { id: 'cats', label: 'Catégories' },
            ].map(t => (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                flex: 1, padding: '8px 0', borderRadius: 10, fontSize: 13, fontWeight: 500,
                background: tab === t.id ? 'rgba(121,243,255,0.15)' : 'transparent',
                color: tab === t.id ? 'var(--cyan)' : 'var(--ink-3)',
                border: tab === t.id ? '1px solid rgba(121,243,255,0.3)' : '1px solid transparent',
              }}>{t.label}</button>
            ))}
          </div>
        </div>

        {/* SUMMARY card with sparkline */}
        <div style={{ padding: '18px 20px 0' }}>
          <div className="gb-card" style={{ padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 14 }}>
              <div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600 }}>RESTE À VIVRE</div>
                <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 6, color: 'white' }}>
                  <span style={{ fontSize: 36, fontWeight: 500, letterSpacing: '-0.03em' }}>316</span>
                  <span className="serif" style={{ fontSize: 22 }}>,20€</span>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>jusqu'au 31 mai</div>
                <div style={{ fontSize: 14, color: 'var(--cyan)', fontWeight: 500, marginTop: 4 }}>≈ 28,75€/jour</div>
              </div>
            </div>
            {/* sparkline */}
            <ProjectionSpark/>
            {/* legend */}
            <div style={{ display: 'flex', gap: 14, marginTop: 12, fontSize: 11, color: 'var(--ink-3)' }}>
              <span><span style={{ display: 'inline-block', width: 8, height: 2, background: '#79F3FF', verticalAlign: 'middle', marginRight: 6 }}/>Projeté</span>
              <span><span style={{ display: 'inline-block', width: 8, height: 2, background: '#7B8E9A', verticalAlign: 'middle', marginRight: 6 }}/>Mois dernier</span>
            </div>
          </div>
        </div>

        {tab === 'mois' && <ProjectionCalendar today={today} eventDays={eventDays}/>}
        {tab === 'list' && <ProjectionList onOpenTx={onOpenTx}/>}
        {tab === 'cats' && <ProjectionCats/>}
      </div>
    </div>
  );
}

function ProjectionSpark() {
  const w = 320, h = 80;
  // Two paths: projected (cyan) starts at 1247 and dips. Mois dernier: ghost.
  const proj = [1247, 567, 557, 547, 527, 463, 443, 365, 269];
  const prev = [1100, 600, 560, 510, 440, 320, 280, 150, 90];
  const all = [...proj, ...prev];
  const min = Math.min(...all) - 50, max = Math.max(...all) + 50;
  const x = (i, arr) => 4 + (i / (arr.length - 1)) * (w - 8);
  const y = (v) => h - ((v - min) / (max - min)) * (h - 8) - 4;
  const path = (arr) => arr.map((p, i) => `${i === 0 ? 'M' : 'L'} ${x(i, arr)} ${y(p)}`).join(' ');

  return (
    <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`}>
      <defs>
        <linearGradient id="proj-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#79F3FF" stopOpacity="0.3"/>
          <stop offset="100%" stopColor="#79F3FF" stopOpacity="0"/>
        </linearGradient>
      </defs>
      <path d={`${path(prev)}`} stroke="#7B8E9A" strokeWidth="1.5" fill="none" strokeDasharray="4 4" opacity="0.6"/>
      <path d={`${path(proj)} L ${x(proj.length - 1, proj)} ${h} L ${x(0, proj)} ${h} Z`} fill="url(#proj-area)"/>
      <path d={path(proj)} stroke="#79F3FF" strokeWidth="2" fill="none"/>
      <circle cx={x(proj.length - 1, proj)} cy={y(proj[proj.length - 1])} r="4" fill="#79F3FF"/>
    </svg>
  );
}

function ProjectionCalendar({ today, eventDays }) {
  const days = 31;
  const startDay = 3; // 1 mai 2026 = vendredi
  const cells = [];
  for (let i = 0; i < startDay; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div style={{ padding: '14px 20px 0' }}>
      <div className="gb-card" style={{ padding: 18 }}>
        {/* Month nav */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <button style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(255,255,255,0.04)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon.ChevL/>
          </button>
          <div style={{ fontSize: 15, fontWeight: 600, color: 'white' }}>Mai 2026</div>
          <button style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(255,255,255,0.04)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Icon.ChevR/>
          </button>
        </div>

        {/* Weekdays */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4, marginBottom: 6 }}>
          {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
            <div key={i} style={{ textAlign: 'center', fontSize: 10, color: 'var(--ink-4)', fontWeight: 600, letterSpacing: '0.05em' }}>{d}</div>
          ))}
        </div>

        {/* Days */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
          {cells.map((d, i) => {
            if (!d) return <div key={i}/>;
            const pip = eventDays[d];
            const past = d < today;
            const isToday = d === today;
            return (
              <div key={i} className={`cal-day ${isToday ? 'today' : ''} ${past ? 'muted' : ''}`}>
                {d}
                {pip && <div className="pip" style={{ background: pip, boxShadow: `0 0 6px ${pip}` }}/>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Today's tip */}
      <div style={{
        marginTop: 14, padding: '14px 16px', borderRadius: 16,
        background: 'rgba(121,243,255,0.08)', border: '1px solid rgba(121,243,255,0.2)',
        display: 'flex', gap: 12,
      }}>
        <div style={{ fontSize: 22 }}>🎯</div>
        <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.45 }}>
          <strong style={{ color: 'white' }}>Cap : tenir jusqu'au 23 mai</strong> avec ~85€/jour.
          Au-delà, prochain virement à 2 150€.
        </div>
      </div>
    </div>
  );
}

function ProjectionList({ onOpenTx }) {
  // Group by day
  const grouped = {};
  UPCOMING.forEach(u => { (grouped[u.day] ||= []).push(u); });

  return (
    <div style={{ padding: '14px 20px 0' }}>
      {Object.entries(grouped).map(([day, items]) => (
        <div key={day} style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8, padding: '0 4px' }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.06)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ fontSize: 14, fontWeight: 600, lineHeight: 1, color: '#F0FAFF' }}>{day}</div>
              <div style={{ fontSize: 8, color: 'var(--ink-3)', textTransform: 'uppercase' }}>mai</div>
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink-3)' }}>
              {items.length} {items.length > 1 ? 'opérations' : 'opération'}
            </div>
          </div>
          <div className="gb-card" style={{ padding: 0, overflow: 'hidden' }}>
            {items.map((u, i) => (
              <button key={i} onClick={() => onOpenTx && onOpenTx({ ...u, d: `${u.day} mai` })} style={{
                width: '100%', textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 16px',
                borderBottom: i < items.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                background: 'transparent', color: '#F0FAFF',
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 12,
                  background: u.cat === 'income' ? 'rgba(138,255,150,0.15)' : 'rgba(255,255,255,0.04)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0,
                }}>{u.ic}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 500, color: '#F0FAFF', display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    {u.t}
                    {u.deal && <span style={{
                      fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 5,
                      background: 'var(--grad-sun)', color: '#051018',
                    }}>{u.deal}</span>}
                    {u.warn && <span style={{
                      fontSize: 10, fontWeight: 700, padding: '2px 6px', borderRadius: 5,
                      background: 'rgba(255,197,107,0.15)', color: '#FFC56B', border: '1px solid rgba(255,197,107,0.3)',
                    }}>RAPPEL</span>}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{u.s}</div>
                </div>
                <div style={{
                  fontSize: 15, fontWeight: 600, fontVariantNumeric: 'tabular-nums',
                  color: u.a > 0 ? '#8AFF96' : '#F0FAFF',
                }}>
                  {u.a > 0 ? '+' : ''}{u.a.toFixed(2)}€
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function ProjectionCats() {
  const cats = [
    { ic: '🏠', label: 'Logement', spent: 680, budget: 700, color: '#79F3FF' },
    { ic: '🍝', label: 'Alimentation', spent: 327, budget: 380, color: '#8AFF96' },
    { ic: '🚗', label: 'Transport', spent: 142, budget: 180, color: '#FFD27A' },
    { ic: '🎬', label: 'Loisirs', spent: 89, budget: 120, color: '#C5A3FF' },
    { ic: '📱', label: 'Abonnements', spent: 165, budget: 170, color: '#FF9F4A' },
    { ic: '🛍️', label: 'Shopping', spent: 218, budget: 150, color: '#FF7A6B', over: true },
  ];

  return (
    <div style={{ padding: '14px 20px 0' }}>
      {cats.map((c, i) => (
        <div key={i} className="gb-card" style={{ marginBottom: 10, padding: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.04)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
            }}>{c.ic}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'white' }}>{c.label}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>
                {c.spent}€ / <span style={{ color: c.over ? '#FF7A6B' : 'var(--ink-3)' }}>{c.budget}€</span>
              </div>
            </div>
            {c.over && <span style={{
              fontSize: 10, fontWeight: 700, padding: '4px 8px', borderRadius: 6,
              background: 'rgba(255,122,107,0.15)', color: '#FF7A6B',
            }}>+{c.spent - c.budget}€</span>}
          </div>
          <div style={{
            marginTop: 12, height: 6, borderRadius: 999,
            background: 'rgba(255,255,255,0.06)', overflow: 'hidden', position: 'relative',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, bottom: 0,
              width: `${Math.min(100, (c.spent / c.budget) * 100)}%`,
              background: c.over ? '#FF7A6B' : c.color,
              borderRadius: 999,
              boxShadow: `0 0 12px ${c.over ? '#FF7A6B' : c.color}80`,
            }}/>
          </div>
        </div>
      ))}
    </div>
  );
}

Object.assign(window, { ScreenProjection });
