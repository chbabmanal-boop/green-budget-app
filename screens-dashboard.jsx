// Dashboard / Home — weather metaphor hero (dark)
const { useState: useStateD, useEffect: useEffectD } = React;

const WEATHER_STATES = {
  sun:     { label: 'Soleil',      sub: 'Tout est sous contrôle',          orb: 'sun',     mood: '☀️', balance: '316,20', accent: '#79F3FF' },
  cloud:   { label: 'Nuageux',     sub: 'Quelques dépenses à surveiller',  orb: 'cloud',   mood: '⛅', balance: '184,20', accent: '#A3C3D6' },
  storm:   { label: 'Orage',       sub: 'Risque de découvert au 28 mai',   orb: 'storm',   mood: '⛈️', balance: '−47,30', accent: '#FF7A6B' },
  rainbow: { label: 'Arc-en-ciel', sub: 'Objectif d\'épargne atteint',     orb: 'rainbow', mood: '🌈', balance: '742,08', accent: '#FFD27A' },
};

function ScreenDashboard({ onNav, onOpenTx, weather, setWeather, chargesTotal = 0, bufferPct = 15, onOpenMatelas, matelasIntact }) {
  const w = WEATHER_STATES[weather];

  // Base estimated balance from weather state
  const baseBalance = parseFloat(w.balance.replace(',', '.').replace('−', '-'));
  const available = Math.max(0, baseBalance);
  const buffer = (available * bufferPct) / 100;
  const libre = available - buffer;
  const isNegative = baseBalance < 0;

  return (
    <div className={`screen ${weather === 'storm' ? 'aura-storm' : weather === 'rainbow' ? 'aura-rainbow' : weather === 'cloud' ? 'aura-cloud' : 'aura-sun'}`} style={{
      height: '100%', position: 'relative', overflow: 'hidden',
    }}>
      <div className="bg-orb" style={{ width: 280, height: 280, background: w.accent, opacity: 0.25, top: -120, right: -100 }}/>

      <div className="gb-scroll" style={{ height: '100%', padding: '60px 0 110px' }}>
        {/* Status row */}
        <div style={{ padding: '8px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 500, lineHeight: 1.2 }}>Bonjour Camille</div>
            <div style={{ fontSize: 12, color: 'var(--ink-4)', marginTop: 4, lineHeight: 1.2 }}>Mardi 20 mai</div>
          </div>
          <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
            <button onClick={() => onNav('profile')} style={{
              width: 40, height: 40, borderRadius: '50%',
              background: 'linear-gradient(135deg, rgba(121,243,255,0.3), rgba(138,255,150,0.25))',
              border: '1px solid rgba(121,243,255,0.4)',
              color: '#F0FAFF', fontSize: 13, fontWeight: 700, letterSpacing: '0.02em',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>C</button>
            <button onClick={() => onNav('notifs')} style={{
              position: 'relative', width: 40, height: 40, borderRadius: '50%',
              background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#F0FAFF',
            }}>
              <Icon.Bell/>
              <div style={{ position: 'absolute', top: 10, right: 10, width: 7, height: 7, borderRadius: '50%', background: '#FF7A6B', boxShadow: '0 0 8px #FF7A6B' }}/>
            </button>
          </div>
        </div>

        {/* Weather hero */}
        <div data-tour="weather" style={{ padding: '20px 24px 0', textAlign: 'center' }}>
          <div style={{ position: 'relative', display: 'inline-block' }}>
            <div className={`weather-orb ${w.orb} animated`} style={{
              width: 180, height: 180, margin: '0 auto', position: 'relative',
              boxShadow: '0 24px 80px rgba(121,243,255,0.25)',
            }}/>
            {/* mood emoji floating */}
            <div style={{
              position: 'absolute', bottom: -8, right: -8,
              width: 54, height: 54, borderRadius: '50%',
              background: '#0A1822', border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 26, boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
            }}>{w.mood}</div>
          </div>

          <div style={{ marginTop: 22 }}>
            <div className="serif" style={{ fontSize: 36, lineHeight: 1, letterSpacing: '-0.02em', color: 'white' }}>
              {w.label}
            </div>
            <div style={{ marginTop: 6, fontSize: 14, color: 'var(--ink-3)' }}>{w.sub}</div>
          </div>

          {/* Balance */}
          <div data-tour="balance" style={{ marginTop: 26 }}>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600 }}>
              SOLDE ESTIMÉ FIN DE MOIS
            </div>
            <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 2 }}>
              <span style={{ fontSize: 60, fontWeight: 400, letterSpacing: '-0.04em', lineHeight: 1, color: weather === 'storm' ? '#FF7A6B' : '#F0FAFF' }}>
                {w.balance.split(',')[0]}
              </span>
              <span className="serif" style={{ fontSize: 30, color: weather === 'storm' ? '#FF7A6B' : '#F0FAFF' }}>,{w.balance.split(',')[1]}€</span>
            </div>
            <div style={{ marginTop: 8, fontSize: 13, color: 'var(--ink-3)' }}>
              Aujourd'hui : <span style={{ color: '#F0FAFF', fontWeight: 500 }}>1 247,80€</span> · J+11 jours
            </div>
          </div>

          {/* Buffer breakdown */}
          {!isNegative && (
            <div data-tour="matelas" style={{ marginTop: 18, textAlign: 'left' }}>
              <button onClick={onOpenMatelas} style={{
                width: '100%', padding: '14px 16px', borderRadius: 18,
                background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(121,243,255,0.18)',
                display: 'flex', alignItems: 'stretch', gap: 0,
              }}>
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <span style={{ fontSize: 13 }}>✨</span>
                    <span style={{ fontSize: 10, color: 'var(--green)', fontWeight: 700, letterSpacing: '0.12em' }}>LIBRE</span>
                  </div>
                  <div style={{ color: '#8AFF96', display: 'flex', alignItems: 'baseline' }}>
                    <span style={{ fontSize: 22, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{libre.toFixed(0)}</span>
                    <span className="serif" style={{ fontSize: 14 }}>,{String(Math.round((libre % 1) * 100)).padStart(2, '0')}€</span>
                  </div>
                </div>
                <div style={{ width: 1, background: 'rgba(255,255,255,0.06)', margin: '0 14px' }}/>
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                    <span style={{ fontSize: 13 }}>🛟</span>
                    <span style={{ fontSize: 10, color: 'var(--cyan)', fontWeight: 700, letterSpacing: '0.12em' }}>RÉSERVE · {bufferPct}%</span>
                  </div>
                  <div style={{ color: 'var(--cyan)', display: 'flex', alignItems: 'baseline' }}>
                    <span style={{ fontSize: 22, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{buffer.toFixed(0)}</span>
                    <span className="serif" style={{ fontSize: 14 }}>,{String(Math.round((buffer % 1) * 100)).padStart(2, '0')}€</span>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', paddingLeft: 8, color: 'var(--ink-3)' }}>
                  <Icon.ChevR/>
                </div>
              </button>
            </div>
          )}

          {/* Matelas intact suggestion banner */}
          {matelasIntact && !isNegative && (
            <div style={{
              marginTop: 12, padding: '14px 16px', borderRadius: 18,
              background: 'linear-gradient(135deg, rgba(255,210,122,0.12) 0%, rgba(121,243,255,0.12) 60%, rgba(138,255,150,0.14) 100%)',
              border: '1px solid rgba(138,255,150,0.3)',
              display: 'flex', gap: 12, alignItems: 'flex-start', textAlign: 'left',
            }}>
              <div style={{ fontSize: 22 }}>🌈</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#F0FAFF', lineHeight: 1.35 }}>
                  Ton matelas de <span style={{ color: 'var(--cyan)' }}>{buffer.toFixed(0)}€</span> est intact ce mois-ci
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 3 }}>
                  Tu peux le basculer en épargne sans toucher à ton confort.
                </div>
                <button style={{
                  marginTop: 10, padding: '7px 12px', borderRadius: 999,
                  background: 'linear-gradient(180deg, #0E2A38, #06202C)',
                  border: '1px solid rgba(121,243,255,0.45)',
                  color: '#F0FAFF', fontSize: 12, fontWeight: 600,
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                }}>
                  Basculer en épargne <Icon.Arrow style={{ width: 14, height: 14 }}/>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Decision CTA */}
        <div data-tour="decide-cta" style={{ padding: '28px 20px 0' }}>
          <button onClick={() => onNav('decide')} style={{
            width: '100%', padding: '18px 20px', borderRadius: 22,
            background: 'linear-gradient(135deg, rgba(121,243,255,0.16), rgba(138,255,150,0.12))',
            border: '1px solid rgba(121,243,255,0.25)',
            display: 'flex', alignItems: 'center', gap: 14, textAlign: 'left',
            color: 'white',
          }}>
            <div style={{
              width: 48, height: 48, borderRadius: 14,
              background: 'var(--grad-sun)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0, color: '#051018',
              boxShadow: '0 8px 22px rgba(121,243,255,0.3)',
            }}>
              <Icon.Bolt/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600, letterSpacing: '0.1em' }}>AVANT D'ACHETER</div>
              <div style={{ fontSize: 17, fontWeight: 600, marginTop: 2 }}>Tu peux te permettre… ?</div>
            </div>
            <Icon.Arrow style={{ color: 'var(--cyan)' }}/>
          </button>
        </div>

        {/* Upcoming this week */}
        <div data-tour="week" style={{ padding: '22px 20px 0' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12, padding: '0 4px' }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: 'white' }}>Cette semaine</div>
            <button onClick={() => onNav('projection')} style={{ fontSize: 13, color: 'var(--cyan)', fontWeight: 500 }}>
              Voir tout →
            </button>
          </div>

          <div className="gb-card" style={{ padding: 0, overflow: 'hidden' }}>
            {[
              { d: '21 mai', ic: '🏠', t: 'Loyer', s: 'Prélèvement', a: -680 },
              { d: '23 mai', ic: '🎵', t: 'Spotify Premium', s: 'Abonnement', a: -9.99, deal: 'Deezer Famille (-5€/mois)' },
              { d: '25 mai', ic: '💪', t: 'Fitness Park', s: 'Abonnement', a: -19.99, deal: 'Basic-Fit (-10€/mois)' },
              { d: '28 mai', ic: '📱', t: 'Forfait Free', s: 'Prélèvement', a: -19.99, deal: 'Sosh (-10€/mois)' },
            ].map((row, i, arr) => (
              <button key={i} onClick={() => onOpenTx(row)} style={{
                width: '100%', textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px',
                borderBottom: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                background: 'transparent', color: '#F0FAFF',
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 12,
                  background: 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, flexShrink: 0,
                }}>{row.ic}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 500, color: '#F0FAFF', display: 'flex', alignItems: 'center', gap: 6 }}>
                    {row.t}
                    {row.deal && <span style={{
                      fontSize: 10, fontWeight: 700, padding: '2px 7px', borderRadius: 6,
                      background: 'var(--grad-sun)', color: '#051018', letterSpacing: '0.02em',
                    }}>BON PLAN</span>}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 1 }}>{row.d} · {row.s}</div>
                </div>
                <div style={{ fontSize: 15, fontWeight: 500, fontVariantNumeric: 'tabular-nums', color: '#F0FAFF' }}>
                  {row.a.toFixed(2)}€
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* AI Insight */}
        <div data-tour="tip" style={{ padding: '18px 20px 0' }}>
          <div style={{
            background: 'var(--grad-sun)', borderRadius: 22, padding: '18px 20px',
            color: '#051018',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <Icon.Sparkles style={{ width: 16, height: 16 }}/>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em' }}>TIP DU JOUR</div>
            </div>
            <div style={{ fontSize: 16, fontWeight: 500, lineHeight: 1.35 }}>
              Tes courses ont coûté <span className="serif">23% de plus</span> ce mois-ci. Essaie Lidl mardi : −47€ estimés.
            </div>
            <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
              <button onClick={() => onNav('coach')} style={{
                padding: '10px 14px', borderRadius: 999,
                background: '#051018', color: '#F0FAFF', fontSize: 13, fontWeight: 600,
              }}>
                Voir tous mes tips →
              </button>
              <button onClick={() => onNav('deals')} style={{
                padding: '10px 14px', borderRadius: 999,
                background: 'rgba(5,16,24,0.12)', color: '#051018', fontSize: 13, fontWeight: 600,
              }}>
                Bons plans
              </button>
            </div>
          </div>
        </div>

        {/* Accounts */}
        <div style={{ padding: '22px 20px 0' }}>
          <div style={{ fontSize: 16, fontWeight: 600, color: 'white', marginBottom: 12, padding: '0 4px' }}>Comptes</div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }}>
            {[
              { n: 'Crédit Agricole', sub: 'Compte courant', b: '1 247,80€', dot: '#28C76F' },
              { n: 'Boursorama', sub: 'Livret A', b: '4 920,00€', dot: '#FF9633' },
              { n: 'Revolut', sub: 'Compte EUR', b: '128,40€', dot: '#3D7AFF' },
            ].map((a, i) => (
              <div key={i} className="gb-card" style={{
                minWidth: 180, padding: 16,
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 10,
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12,
                }}>
                  <div style={{ width: 14, height: 14, borderRadius: '50%', background: a.dot, boxShadow: `0 0 12px ${a.dot}80` }}/>
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{a.n}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-4)' }}>{a.sub}</div>
                <div style={{ fontSize: 18, fontWeight: 500, marginTop: 6, color: 'white' }}>{a.b}</div>
              </div>
            ))}
            <button style={{
              minWidth: 90, padding: 16, borderRadius: 22,
              background: 'transparent', border: '1.5px dashed rgba(255,255,255,0.15)',
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6,
              color: 'var(--ink-3)', fontSize: 13,
            }}>
              <Icon.Plus/>
              Ajouter
            </button>
          </div>
        </div>

        {/* Weather demo switcher */}
        <div style={{ padding: '22px 20px 0' }}>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600, marginBottom: 10, padding: '0 4px' }}>
            APERÇU MÉTÉO · DÉMO
          </div>
          <div style={{ display: 'flex', gap: 6 }}>
            {Object.entries(WEATHER_STATES).map(([key, val]) => (
              <button key={key} onClick={() => setWeather(key)} style={{
                flex: 1, padding: '10px 4px', borderRadius: 14,
                background: weather === key ? 'rgba(121,243,255,0.15)' : 'rgba(255,255,255,0.04)',
                color: weather === key ? 'var(--cyan)' : 'var(--ink-2)',
                border: weather === key ? '1px solid var(--cyan)' : '1px solid rgba(255,255,255,0.06)',
                fontSize: 11, fontWeight: 500,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
              }}>
                <span style={{ fontSize: 18 }}>{val.mood}</span>
                {val.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenDashboard, WEATHER_STATES });
