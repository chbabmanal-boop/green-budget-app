// Économies & Bons Plans — partner deals + subscription audit
const { useState: useStateB } = React;

const DEALS = [
  {
    cat: 'Streaming musical',
    current: { name: 'Spotify Premium', price: 10.99, ic: '🎵', color: '#1DB954' },
    alt: { name: 'Deezer Famille', price: 5.99, partner: true },
    save: 5,
    note: '−60€/an • Partenaire négocié',
  },
  {
    cat: 'Salle de sport',
    current: { name: 'Fitness Park', price: 29.99, ic: '💪', color: '#FF6B35' },
    alt: { name: 'Basic-Fit', price: 19.99, partner: true },
    save: 10,
    note: '−120€/an • À 350m de chez toi',
  },
  {
    cat: 'Forfait mobile',
    current: { name: 'Free 5G', price: 19.99, ic: '📱', color: '#CE0825' },
    alt: { name: 'Sosh 60Go', price: 9.99, partner: true },
    save: 10,
    note: '−120€/an • Même réseau Orange',
  },
  {
    cat: 'Assurance habitation',
    current: { name: 'MAIF', price: 17.40, ic: '🏠', color: '#0078A8' },
    alt: { name: 'Lemonade', price: 9.90, partner: true },
    save: 7.50,
    note: '−90€/an • Devis en 2 min',
  },
  {
    cat: 'Streaming vidéo',
    current: { name: 'Netflix Standard', price: 13.49, ic: '🎬', color: '#E50914' },
    alt: { name: 'Disney+ annuel', price: 7.33, partner: true },
    save: 6.16,
    note: '−74€/an • Engagement annuel',
  },
];

function ScreenDeals({ onNav }) {
  const totalMonthly = DEALS.reduce((s, d) => s + d.save, 0);
  const totalYear = totalMonthly * 12;

  return (
    <div className="screen aura-sun" style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{ width: 280, height: 280, background: '#8AFF96', opacity: 0.22, top: -120, right: -100 }}/>

      <div className="gb-scroll" style={{ height: '100%', padding: '60px 0 110px' }}>
        {/* header */}
        <div style={{ padding: '8px 24px 0' }}>
          <div style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600, letterSpacing: '0.18em' }}>ÉCONOMIES & BONS PLANS</div>
          <h2 style={{ margin: '6px 0 0', fontSize: 30, fontWeight: 500, color: 'white', letterSpacing: '-0.02em' }}>
            Tu peux économiser<br/>
            <span className="serif gtext" style={{ fontSize: '1.2em' }}>{totalYear.toFixed(0)}€ cette année</span>
          </h2>
        </div>

        {/* Total card */}
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{
            padding: 22, borderRadius: 22,
            background: 'var(--grad-sun)', color: '#051018',
            position: 'relative', overflow: 'hidden',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.15em' }}>POTENTIEL D'ÉCONOMIES</div>
                <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 8 }}>
                  <span style={{ fontSize: 44, fontWeight: 400, letterSpacing: '-0.04em', lineHeight: 1 }}>{totalMonthly.toFixed(0)}</span>
                  <span className="serif" style={{ fontSize: 22 }}>€/mois</span>
                </div>
                <div style={{ fontSize: 13, marginTop: 6, opacity: 0.7 }}>
                  Sur {DEALS.length} abonnements détectés
                </div>
              </div>
              <div style={{
                width: 64, height: 64, borderRadius: '50%',
                background: 'rgba(5,16,24,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 30,
              }}>🌈</div>
            </div>
            <button style={{
              marginTop: 16, padding: '10px 16px', borderRadius: 999,
              background: '#051018', color: 'white', fontSize: 13, fontWeight: 600,
            }}>
              Appliquer toutes les recommandations →
            </button>
          </div>
        </div>

        {/* Filter chips */}
        <div style={{ padding: '18px 20px 0', display: 'flex', gap: 8, overflowX: 'auto' }}>
          {['Tous', 'Streaming', 'Mobile', 'Sport', 'Assurance', 'Productivité'].map((c, i) => (
            <button key={c} style={{
              padding: '7px 14px', borderRadius: 999, fontSize: 13, fontWeight: 500,
              background: i === 0 ? 'var(--cyan)' : 'rgba(255,255,255,0.04)',
              color: i === 0 ? '#051018' : 'var(--ink-2)',
              border: i === 0 ? 'none' : '1px solid rgba(255,255,255,0.06)',
              whiteSpace: 'nowrap', flexShrink: 0,
            }}>{c}</button>
          ))}
        </div>

        {/* Deals */}
        <div style={{ padding: '18px 20px 0' }}>
          {DEALS.map((d, i) => <DealCard key={i} deal={d}/>)}
        </div>

        {/* Detected subscriptions footer */}
        <div style={{ padding: '20px 20px 0' }}>
          <div className="gb-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{
                width: 40, height: 40, borderRadius: 12,
                background: 'rgba(121,243,255,0.1)', color: 'var(--cyan)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Icon.Repeat/>
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>12 abonnements détectés</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>165,32€/mois au total</div>
              </div>
              <Icon.ChevR style={{ color: 'var(--ink-3)' }}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DealCard({ deal }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="gb-card" style={{ marginBottom: 10, padding: 0, overflow: 'hidden' }}>
      <button onClick={() => setExpanded(!expanded)} style={{
        width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', textAlign: 'left',
      }}>
        <div style={{
          width: 42, height: 42, borderRadius: 12,
          background: deal.current.color, color: 'white',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
        }}>{deal.current.ic}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{deal.cat}</div>
          <div style={{ fontSize: 15, fontWeight: 500, color: 'white', marginTop: 2 }}>{deal.current.name}</div>
          <div style={{ fontSize: 12, color: 'var(--cyan)', fontWeight: 500, marginTop: 4 }}>
            ↳ {deal.alt.name} {deal.alt.partner && '• Partenaire'}
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{
            fontSize: 11, fontWeight: 700, padding: '3px 7px', borderRadius: 6,
            background: 'var(--grad-sun)', color: '#051018', display: 'inline-block',
          }}>−{deal.save.toFixed(2)}€/mois</div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>{deal.note}</div>
        </div>
      </button>
      {expanded && (
        <div style={{ padding: '0 18px 16px' }}>
          <div style={{
            padding: 14, borderRadius: 14,
            background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>ACTUEL</div>
                <div style={{ fontSize: 14, color: 'white', fontWeight: 500, marginTop: 2 }}>{deal.current.name}</div>
                <div style={{ fontSize: 13, color: 'var(--ink-2)', marginTop: 1 }}>{deal.current.price.toFixed(2)}€/mois</div>
              </div>
              <Icon.Arrow style={{ color: 'var(--cyan)' }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: 'var(--cyan)' }}>RECOMMANDÉ</div>
                <div style={{ fontSize: 14, color: 'white', fontWeight: 500, marginTop: 2 }}>{deal.alt.name}</div>
                <div style={{ fontSize: 13, color: 'var(--green)', marginTop: 1, fontWeight: 500 }}>{deal.alt.price.toFixed(2)}€/mois</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <button className="gb-cta" style={{ height: 42, fontSize: 14 }}>
                Souscrire
              </button>
              <button style={{
                height: 42, padding: '0 16px', borderRadius: 999,
                background: 'rgba(255,255,255,0.06)', color: 'white', fontSize: 14,
                border: '1px solid rgba(255,255,255,0.08)',
              }}>
                Ignorer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

Object.assign(window, { ScreenDeals });
