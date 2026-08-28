// Green Budjet — main app shell
const { useState: useStateApp, useEffect: useEffectApp } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "startScreen": "welcome",
  "weather": "sun",
  "hideDeviceFrame": false,
  "demoWeather": true,
  "matelasIntact": true,
  "showTour": false
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [screen, setScreen] = useState(t.startScreen || 'welcome');
  const [selectedBanks, setSelectedBanks] = useState(['ca', 'rev']);
  const [weather, setWeather] = useState(t.weather || 'sun');
  const [decideOpen, setDecideOpen] = useState(false);
  const [charges, setCharges] = useState(DEFAULT_CHARGES);
  const [bufferPct, setBufferPct] = useState(15);
  const [matelasOpen, setMatelasOpen] = useState(false);
  const [activeGuide, setActiveGuide] = useState(null);
  const [notifsOpen, setNotifsOpen] = useState(false);
  const [txDetail, setTxDetail] = useState(null);
  // Spend tracking — drives weather reactivity
  const [extraSpend, setExtraSpend] = useState(0);
  // Bank login simulation
  const [activeBankLogin, setActiveBankLogin] = useState(null);
  // Guided tour
  const [tourActive, setTourActive] = useState(false);
  // Screen gallery
  const [galleryOpen, setGalleryOpen] = useState(false);

  const recordSpend = (amount, verdictKind) => {
    setExtraSpend(s => s + amount);
    // adjust weather based on accumulated spend + last verdict
    const totalSpend = extraSpend + amount;
    if (verdictKind === 'danger' || totalSpend > 400) setWeather('storm');
    else if (verdictKind === 'matelas' || totalSpend > 250) setWeather('cloud');
    else if (totalSpend < 50 && weather === 'sun') setWeather('sun');
  };

  useEffect(() => { setScreen(t.startScreen); }, [t.startScreen]);
  useEffect(() => { setWeather(t.weather); }, [t.weather]);
  useEffect(() => { setTourActive(t.showTour); }, [t.showTour]);

  // First time landing on dashboard → propose the tour
  useEffect(() => {
    if (screen === 'dashboard') {
      try {
        const seen = localStorage.getItem('gb_tour_seen');
        if (!seen) {
          const timer = setTimeout(() => setTourActive(true), 600);
          return () => clearTimeout(timer);
        }
      } catch (e) {}
    }
  }, [screen]);

  // Listen for coach's "refaire la visite" event
  useEffect(() => {
    const handler = () => setTourActive(true);
    window.addEventListener('gb_relaunch_tour', handler);
    return () => window.removeEventListener('gb_relaunch_tour', handler);
  }, []);

  const finishTour = () => {
    setTourActive(false);
    try { localStorage.setItem('gb_tour_seen', '1'); } catch (e) {}
  };

  // Tabs available after onboarding
  const tabs = [
    { id: 'dashboard',  label: 'Accueil',    icon: Icon.Home },
    { id: 'coach',      label: 'Coach',      icon: Icon.Sparkles },
    { id: 'decide',     label: 'Décider',    icon: Icon.Bolt, fab: true },
    { id: 'projection', label: 'Projection', icon: Icon.Calendar },
    { id: 'charges',    label: 'Charges',    icon: Icon.Repeat },
  ];

  // Compute available balance for buffer math (sun state default)
  const baseBal = parseFloat(WEATHER_STATES[weather].balance.replace(',', '.').replace('−', '-'));
  const available = Math.max(0, baseBal);

  const inMain = ['dashboard', 'projection', 'deals', 'charges', 'profile', 'coach'].includes(screen);
  const isOnboarding = ['welcome', 'intro', 'banks', 'security', 'connecting'].includes(screen);

  const onTabClick = (id) => {
    if (id === 'decide') setDecideOpen(true);
    else setScreen(id);
  };

  const content = (
    <>
      {screen === 'welcome' && <ScreenWelcome onNext={() => setScreen('intro')}/>}
      {screen === 'intro' && <ScreenIntro onNext={() => setScreen('banks')}/>}
      {screen === 'banks' && <ScreenBanks selected={selectedBanks} setSelected={setSelectedBanks} onNext={() => {
        // Trigger the realistic login flow with the first selected bank
        const first = BANKS.find(b => selectedBanks.includes(b.id));
        if (first) setActiveBankLogin(first);
        else setScreen('security');
      }}/>}
      {screen === 'security' && <ScreenSecurity onNext={() => setScreen('connecting')}/>}
      {screen === 'connecting' && <ScreenConnecting selectedBanks={selectedBanks} onNext={() => setScreen('dashboard')}/>}
      {screen === 'dashboard' && <ScreenDashboard
        onNav={(s) => s === 'decide' ? setDecideOpen(true) : s === 'matelas' ? setMatelasOpen(true) : s === 'notifs' ? setNotifsOpen(true) : setScreen(s)}
        onOpenTx={(tx) => setTxDetail(tx)}
        weather={weather} setWeather={setWeather}
        bufferPct={bufferPct}
        onOpenMatelas={() => setMatelasOpen(true)}
        matelasIntact={t.matelasIntact}
      />}
      {screen === 'projection' && <ScreenProjection
        onClose={() => setScreen('dashboard')}
        onNav={(s) => s === 'decide' ? setDecideOpen(true) : setScreen(s)}
        onOpenTx={(tx) => setTxDetail(tx)}
      />}
      {screen === 'deals' && <ScreenDeals onNav={setScreen}/>}
      {screen === 'charges' && <ScreenCharges charges={charges} setCharges={setCharges}/>}
      {screen === 'coach' && <ScreenCoach
        onOpenGuide={(g) => setActiveGuide(g)}
        onNav={(s) => s === 'decide' ? setDecideOpen(true) : s === 'matelas' ? setMatelasOpen(true) : setScreen(s)}
        onOpenMatelas={() => setMatelasOpen(true)}
      />}
      {screen === 'profile' && <ScreenProfile selectedBanks={selectedBanks} onReset={() => setScreen('welcome')}/>}

      {/* Guide reader */}
      {activeGuide && (
        <GuideReader
          guide={activeGuide}
          onClose={() => setActiveGuide(null)}
          onCta={(action) => {
            setActiveGuide(null);
            if (action === 'matelas') setMatelasOpen(true);
            else if (action === 'decide') setDecideOpen(true);
            else if (action) setScreen(action);
          }}
        />
      )}

      {/* Notifications */}
      {notifsOpen && (
        <NotificationsSheet
          onClose={() => setNotifsOpen(false)}
          onNav={(s) => {
            if (s === 'matelas') setMatelasOpen(true);
            else setScreen(s);
          }}
        />
      )}

      {/* Transaction detail */}
      {txDetail && (
        <TransactionDetail
          tx={txDetail}
          onClose={() => setTxDetail(null)}
          onNav={(s) => setScreen(s)}
        />
      )}

      {/* Decide modal */}
      {decideOpen && (
        <div style={{
          position: 'absolute', inset: 0, zIndex: 50,
          animation: 'fade 0.2s ease',
        }}>
          <ScreenDecide
            onClose={() => setDecideOpen(false)}
            available={Math.max(0, available - extraSpend)}
            bufferPct={bufferPct}
            onSpend={recordSpend}
          />
        </div>
      )}

      {/* Matelas modal */}
      {matelasOpen && (
        <MatelasSheet
          pct={bufferPct} setPct={setBufferPct}
          available={Math.max(0, available - extraSpend)}
          onClose={() => setMatelasOpen(false)}
        />
      )}

      {/* Tab bar — only when in main app */}
      {inMain && (
        <div data-tour="tabs" className="tab-bar">
          {tabs.map(tab => {
            const Active = tab.icon;
            const isActive = screen === tab.id;
            if (tab.fab) {
              return (
                <button key={tab.id} className="tab-fab" onClick={() => onTabClick(tab.id)}>
                  <Active/>
                </button>
              );
            }
            return (
              <button key={tab.id} className={`tab-btn ${isActive ? 'active' : ''}`} onClick={() => onTabClick(tab.id)}>
                <Active/>
                <span>{tab.label}</span>
                <div className="dot"/>
              </button>
            );
          })}
        </div>
      )}

      {/* Bank login flow overlay */}
      {activeBankLogin && (
        <div data-tour-frame style={{ position: 'absolute', inset: 0, zIndex: 70 }}>
          <BankLoginFlow
            bank={activeBankLogin}
            onCancel={() => setActiveBankLogin(null)}
            onSuccess={() => {
              setActiveBankLogin(null);
              setScreen('security');
            }}
          />
        </div>
      )}

      {/* Guided tour */}
      {tourActive && screen === 'dashboard' && (
        <GuidedTour onClose={finishTour}/>
      )}

      {/* Screen gallery */}
      {galleryOpen && (
        <ScreenGallery
          onClose={() => setGalleryOpen(false)}
          onPick={(id) => {
            setGalleryOpen(false);
            if (id === 'matelas') setMatelasOpen(true);
            else if (id === 'notifs') setNotifsOpen(true);
            else if (id === 'decide') setDecideOpen(true);
            else if (id === 'tour') { setScreen('dashboard'); setTimeout(() => setTourActive(true), 400); }
            else if (id === 'savings' || id === 'verdict') { setDecideOpen(true); }
            else if (id === 'banklogin') {
              const b = BANKS.find(x => selectedBanks.includes(x.id)) || BANKS[0];
              setActiveBankLogin(b);
            }
            else setScreen(id);
          }}
        />
      )}
    </>
  );

  const deviceContent = (
    <div data-tour-frame style={{ width: 402, height: 874, borderRadius: 48, overflow: 'hidden', position: 'relative', background: '#050E15' }}>
      {/* iOS-like status bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 20, padding: '21px 28px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: 'white' }}>
        <span style={{ fontSize: 17, fontWeight: 590 }}>9:41</span>
        <div style={{ display: 'flex', gap: 7, alignItems: 'center' }}>
          <svg width="19" height="12" viewBox="0 0 19 12"><rect x="0" y="7.5" width="3.2" height="4.5" rx="0.7" fill="white"/><rect x="4.8" y="5" width="3.2" height="7" rx="0.7" fill="white"/><rect x="9.6" y="2.5" width="3.2" height="9.5" rx="0.7" fill="white"/><rect x="14.4" y="0" width="3.2" height="12" rx="0.7" fill="white"/></svg>
          <svg width="17" height="12" viewBox="0 0 17 12"><path d="M8.5 3.2C10.8 3.2 12.9 4.1 14.4 5.6L15.5 4.5C13.7 2.7 11.2 1.5 8.5 1.5C5.8 1.5 3.3 2.7 1.5 4.5L2.6 5.6C4.1 4.1 6.2 3.2 8.5 3.2Z" fill="white"/><path d="M8.5 6.8C9.9 6.8 11.1 7.3 12 8.2L13.1 7.1C11.8 5.9 10.2 5.1 8.5 5.1C6.8 5.1 5.2 5.9 3.9 7.1L5 8.2C5.9 7.3 7.1 6.8 8.5 6.8Z" fill="white"/><circle cx="8.5" cy="10.5" r="1.5" fill="white"/></svg>
          <svg width="27" height="13" viewBox="0 0 27 13"><rect x="0.5" y="0.5" width="23" height="12" rx="3.5" stroke="white" strokeOpacity="0.4" fill="none"/><rect x="2" y="2" width="20" height="9" rx="2" fill="white"/></svg>
        </div>
      </div>
      {/* Dynamic island */}
      <div style={{
        position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
        width: 126, height: 37, borderRadius: 24, background: '#000', zIndex: 30,
      }}/>

      {content}

      {/* Home indicator */}
      <div style={{
        position: 'absolute', bottom: 8, left: 0, right: 0, zIndex: 100,
        display: 'flex', justifyContent: 'center', pointerEvents: 'none',
      }}>
        <div style={{ width: 139, height: 5, borderRadius: 100, background: 'rgba(255,255,255,0.4)' }}/>
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 20px', background: '#1A2026',
      backgroundImage: 'radial-gradient(60% 40% at 50% 0%, #2A3540 0%, #1A2026 60%)',
    }}>
      {t.hideDeviceFrame ? (
        <div data-tour-frame style={{ width: 402, height: 874, position: 'relative', overflow: 'hidden', background: '#050E15' }}>
          {content}
        </div>
      ) : (
        <div style={{
          padding: 8, borderRadius: 56,
          background: 'linear-gradient(160deg, #2A2D34 0%, #15181C 70%, #2A2D34 100%)',
          boxShadow: '0 50px 100px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.05) inset',
        }}>
          {deviceContent}
        </div>
      )}

      {/* Tweaks Panel */}
      <TweaksPanel>
        <TweakSection label="Démo">
          <TweakSelect
            label="Écran de départ"
            value={t.startScreen}
            onChange={(v) => setTweak('startScreen', v)}
            options={[
              { value: 'welcome', label: 'Welcome' },
              { value: 'intro', label: 'Onboarding intro' },
              { value: 'banks', label: 'Connect banks' },
              { value: 'security', label: 'Security' },
              { value: 'connecting', label: 'Connecting…' },
              { value: 'dashboard', label: 'Dashboard' },
              { value: 'coach', label: 'Coach' },
              { value: 'charges', label: 'Charges fixes' },
              { value: 'projection', label: 'Projection' },
              { value: 'deals', label: 'Bons plans' },
              { value: 'profile', label: 'Profil' },
            ]}
          />
          <TweakRadio
            label="Météo financière"
            value={t.weather}
            onChange={(v) => setTweak('weather', v)}
            options={[
              { value: 'sun', label: '☀️ Soleil' },
              { value: 'cloud', label: '⛅ Nuageux' },
              { value: 'storm', label: '⛈️ Orage' },
              { value: 'rainbow', label: '🌈 Arc-en-ciel' },
            ]}
          />
          <TweakToggle label="Matelas intact (banner épargne)" value={t.matelasIntact} onChange={(v) => setTweak('matelasIntact', v)}/>
        </TweakSection>
        <TweakSection label="Affichage">
          <TweakButton label="Galerie des écrans" onClick={() => setGalleryOpen(true)}/>
          <TweakButton label="Relancer la visite" onClick={() => { try { localStorage.removeItem('gb_tour_seen'); } catch(e){} setScreen('dashboard'); setTimeout(() => setTourActive(true), 300); }}/>
          <TweakToggle label="Masquer le cadre iPhone" value={t.hideDeviceFrame} onChange={(v) => setTweak('hideDeviceFrame', v)}/>
        </TweakSection>
      </TweaksPanel>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// Simple profile screen
// ──────────────────────────────────────────────────────────
function ScreenProfile({ selectedBanks, onReset }) {
  const connected = BANKS.filter(b => selectedBanks.includes(b.id));
  return (
    <div className="screen aura-sun" style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{ width: 280, height: 280, background: '#79F3FF', opacity: 0.15, top: -120, right: -100 }}/>

      <div className="gb-scroll" style={{ height: '100%', padding: '60px 0 110px' }}>
        <div style={{ padding: '8px 24px 0' }}>
          <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600, letterSpacing: '0.18em' }}>PROFIL</div>
          <h2 style={{ margin: '6px 0 0', fontSize: 30, fontWeight: 500, color: 'white', letterSpacing: '-0.02em' }}>
            Camille <span className="serif" style={{ fontSize: '1.1em' }}>D.</span>
          </h2>
          <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 6 }}>camille.d@gmail.com</div>
        </div>

        {/* Stats */}
        <div style={{ padding: '22px 20px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div className="gb-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.15em', fontWeight: 600 }}>SÉRIE EN COURS</div>
            <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 6, color: 'white' }}>
              <span style={{ fontSize: 30, fontWeight: 500 }}>23</span>
              <span style={{ fontSize: 14, color: 'var(--ink-3)', marginLeft: 4 }}>jours</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>Sans découvert</div>
          </div>
          <div className="gb-card" style={{ padding: 16 }}>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.15em', fontWeight: 600 }}>ÉCONOMISÉ</div>
            <div style={{ display: 'flex', alignItems: 'baseline', marginTop: 6, color: 'white' }}>
              <span style={{ fontSize: 30, fontWeight: 500 }}>187</span>
              <span className="serif" style={{ fontSize: 18 }}>€</span>
            </div>
            <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4 }}>Ce mois-ci</div>
          </div>
        </div>

        {/* Connected banks */}
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600, marginBottom: 10, padding: '0 4px' }}>
            BANQUES CONNECTÉES
          </div>
          <div className="gb-card" style={{ padding: 0, overflow: 'hidden' }}>
            {connected.map((b, i) => (
              <div key={b.id} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px',
                borderBottom: i < connected.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10, flexShrink: 0,
                  background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <div style={{ width: 14, height: 14, borderRadius: '50%', background: b.dot }}/>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, color: 'white', fontWeight: 500 }}>{b.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--green)', marginTop: 2 }}>● Connectée • Sync il y a 3 min</div>
                </div>
                <Icon.ChevR style={{ color: 'var(--ink-3)' }}/>
              </div>
            ))}
          </div>
        </div>

        {/* Settings */}
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600, marginBottom: 10, padding: '0 4px' }}>
            PRÉFÉRENCES
          </div>
          <div className="gb-card" style={{ padding: 0, overflow: 'hidden' }}>
            {[
              { ic: <Icon.Bell/>, t: 'Notifications', s: 'Alertes intelligentes' },
              { ic: <Icon.Shield/>, t: 'Sécurité', s: 'Face ID activé' },
              { ic: <Icon.Sparkles/>, t: 'Préférences météo', s: 'Notifications personnalisées' },
              { ic: <Icon.Trend/>, t: 'Objectifs', s: '2 objectifs en cours' },
            ].map((r, i, arr) => (
              <button key={i} style={{
                width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '14px 18px', textAlign: 'left',
                borderBottom: i < arr.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                color: 'white',
              }}>
                <div style={{
                  width: 36, height: 36, borderRadius: 10,
                  background: 'rgba(121,243,255,0.1)', color: 'var(--cyan)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>{r.ic}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 500 }}>{r.t}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>{r.s}</div>
                </div>
                <Icon.ChevR style={{ color: 'var(--ink-3)' }}/>
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: '24px 20px 0' }}>
          <button onClick={onReset} style={{
            width: '100%', padding: '14px', borderRadius: 14,
            background: 'rgba(255,122,107,0.08)', color: '#FF7A6B',
            border: '1px solid rgba(255,122,107,0.15)',
            fontSize: 14, fontWeight: 500,
          }}>
            Recommencer la démo
          </button>
        </div>
      </div>
    </div>
  );
}

window.App = App;
window.ScreenProfile = ScreenProfile;
