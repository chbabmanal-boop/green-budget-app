import { useState, useEffect, useRef } from 'react';
import { ToastProvider } from './components/ui/Toast';
import GuidedTour from './components/ui/GuidedTour';
import { TweaksPanel, TweakSection, TweakSelect, TweakRadio, TweakToggle, TweakButton, useTweaks } from './components/ui/TweaksPanel';
import { Icon } from './components/icons/Icons';
import { DEFAULT_CHARGES, BANKS, GOALS } from './data/constants';
import { supabase } from './lib/supabase';
import * as db from './lib/db';

import { ScreenWelcome, ScreenIntro, ScreenBanks, ScreenSecurity, ScreenConnecting, ScreenCreateAccount } from './screens/ScreenWelcome';
import ScreenPostOnboarding from './screens/ScreenPostOnboarding';
import BankLoginFlow from './screens/BankLoginFlow';
import ScreenDashboard from './screens/ScreenDashboard';
import ScreenCoach, { GuideReader } from './screens/ScreenCoach';
import ScreenCharges from './screens/ScreenCharges';
import ScreenDecide from './screens/ScreenDecide';
import ScreenProjection from './screens/ScreenProjection';
import ScreenDeals from './screens/ScreenDeals';
import ScreenProfile from './screens/ScreenProfile';
import ScreenGallery from './screens/ScreenGallery';
import NotificationsSheet from './screens/sheets/NotificationsSheet';
import TransactionDetail from './screens/sheets/TransactionDetail';
import MatelasSheet from './screens/sheets/MatelasSheet';

const TWEAK_DEFAULTS = {
  startScreen: 'welcome',
  weather: 'sun',
  hideDeviceFrame: false,
  demoWeather: true,
  matelasIntact: true,
  showTour: false,
};

const ONBOARDING = ['welcome', 'intro', 'banks', 'security', 'connecting', 'create_account'];
const APP_SCREENS = ['dashboard', 'coach', 'decide', 'projection', 'charges', 'deals', 'profile'];

export default function App() {
  const [tweaks, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // ─── AUTH ────────────────────────────────────────────────────────────────
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [needsOnboarding, setNeedsOnboarding] = useState(false);
  const [userProfile, setUserProfile] = useState(null);

  // ─── APP STATE ───────────────────────────────────────────────────────────
  const [screen, setScreen] = useState(tweaks.startScreen);
  const [weather, setWeather] = useState(tweaks.weather);
  const [selectedBanks, setSelectedBanks] = useState(['ca']);
  const [charges, setCharges] = useState(DEFAULT_CHARGES);
  const [goals, setGoals] = useState(GOALS);
  const [bufferPct, setBufferPct] = useState(15);
  const [activeGuide, setActiveGuide] = useState(null);
  const [notifsOpen, setNotifsOpen] = useState(false);
  const [txDetail, setTxDetail] = useState(null);
  const [matelasOpen, setMatelasOpen] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [bankLoginQueue, setBankLoginQueue] = useState([]);
  const [activeBankLogin, setActiveBankLogin] = useState(null);

  // ─── RESPONSIVE FRAME SCALE ──────────────────────────────────────────────
  // Le cadre iPhone fait 402x874px en taille fixe. Sur un écran plus petit
  // (laptop, fenêtre réduite, vrai mobile), il faut le réduire pour qu'il
  // tienne entièrement dans le viewport — sinon le bas de l'écran (boutons
  // CTA, barre d'onglets...) sort de la zone visible.
  const [frameScale, setFrameScale] = useState(1);
  useEffect(() => {
    const calc = () => {
      const margin = 16;
      const s = Math.min(
        1,
        (window.innerWidth - margin) / 402,
        (window.innerHeight - margin) / 874,
      );
      setFrameScale(Math.max(s, 0.4));
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, []);

  const isApp = APP_SCREENS.includes(screen);

  // ─── AUTH INIT ───────────────────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser(session.user);
        await loadUserData(session.user.id);
        setScreen('dashboard');
      }
      setAuthLoading(false);
    })();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        setAuthLoading(true);
        setUser(session.user);
        await loadUserData(session.user.id);
        setScreen('dashboard');
        setAuthLoading(false);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        resetToDefaults();
        setScreen('welcome');
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const loadUserData = async (userId) => {
    const [profile, userCharges, userGoals] = await Promise.all([
      db.loadProfile(userId),
      db.loadCharges(userId),
      db.loadGoals(userId),
    ]);

    if (profile) {
      setWeather(profile.weather || 'sun');
      setBufferPct(profile.buffer_pct ?? 15);
      setUserProfile(profile);
      setNeedsOnboarding(!profile.onboarding_done);
    } else {
      setNeedsOnboarding(true);
    }

    if (userCharges.length > 0) {
      setCharges(userCharges.map(c => ({ ...c, amount: Number(c.amount) })));
    } else {
      const seeded = await db.seedAndLoadCharges(userId);
      setCharges(seeded.map(c => ({ ...c, amount: Number(c.amount) })));
    }

    if (userGoals.length > 0) {
      setGoals(userGoals.map(g => ({ ...g, target: Number(g.target), current: Number(g.current) })));
    } else {
      await db.seedGoals(userId);
      const seeded = await db.loadGoals(userId);
      setGoals(seeded.map(g => ({ ...g, target: Number(g.target), current: Number(g.current) })));
    }
  };

  const resetToDefaults = () => {
    setCharges(DEFAULT_CHARGES);
    setGoals(GOALS);
    setWeather('sun');
    setBufferPct(15);
    setSelectedBanks(['ca']);
    setNeedsOnboarding(false);
    setUserProfile(null);
  };

  const handleOnboardingComplete = async (data) => {
    if (user) {
      await db.saveProfile(user.id, data);
    }
    setUserProfile(prev => ({ ...(prev || {}), ...data }));
    setNeedsOnboarding(false);
    setTourActive(true);
  };

  // ─── DEBOUNCED SYNC ──────────────────────────────────────────────────────
  useEffect(() => {
    if (!user) return;
    const t = setTimeout(() => db.saveProfile(user.id, { weather }), 1000);
    return () => clearTimeout(t);
  }, [weather, user]);

  useEffect(() => {
    if (!user) return;
    const t = setTimeout(() => db.saveProfile(user.id, { buffer_pct: bufferPct }), 1000);
    return () => clearTimeout(t);
  }, [bufferPct, user]);

  // ─── TOUR ────────────────────────────────────────────────────────────────
  useEffect(() => {
    const handler = () => setTourActive(true);
    window.addEventListener('gb_relaunch_tour', handler);
    return () => window.removeEventListener('gb_relaunch_tour', handler);
  }, []);

  // ─── NAVIGATION ──────────────────────────────────────────────────────────
  const nav = (to) => {
    if (to === 'notifs') { setNotifsOpen(true); return; }
    if (to === 'matelas') { setMatelasOpen(true); return; }
    setScreen(to);
    setActiveGuide(null);
    setNotifsOpen(false);
    setTxDetail(null);
    setMatelasOpen(false);
    setActiveBankLogin(null);
    setBankLoginQueue([]);
  };

  // ─── BANK LOGIN QUEUE ────────────────────────────────────────────────────
  const handleSecurityDone = () => {
    const banksToConnect = BANKS.filter(b => selectedBanks.includes(b.id));
    if (banksToConnect.length > 0) {
      setActiveBankLogin(banksToConnect[0]);
      setBankLoginQueue(banksToConnect.slice(1));
    } else {
      nav('connecting');
    }
  };

  const handleBankLoginSuccess = (fromOnboarding = false) => {
    if (fromOnboarding && bankLoginQueue.length > 0) {
      setActiveBankLogin(bankLoginQueue[0]);
      setBankLoginQueue(prev => prev.slice(1));
    } else if (fromOnboarding) {
      setActiveBankLogin(null);
      setBankLoginQueue([]);
      nav('connecting');
    } else {
      setActiveBankLogin(null);
      setBankLoginQueue([]);
    }
  };

  // ─── AUTH HANDLERS ────────────────────────────────────────────────────────
  const handleDirectLogin = () => {
    // Called after successful signIn — auth listener also fires and handles data load
    nav('dashboard');
    setTourActive(false);
  };

  const handleSignOut = async () => {
    if (user) {
      await supabase.auth.signOut();
      // onAuthStateChange(SIGNED_OUT) handles reset + nav('welcome')
    } else {
      resetToDefaults();
      nav('welcome');
    }
  };

  // ─── CHARGE OPS ──────────────────────────────────────────────────────────
  const handleAddCharge = async (charge) => {
    if (user) {
      const saved = await db.insertCharge(user.id, charge);
      if (saved) { setCharges(prev => [...prev, { ...saved, amount: Number(saved.amount) }]); return; }
    }
    setCharges(prev => [...prev, { ...charge, id: String(Date.now()) }]);
  };

  const handleDeleteCharge = async (id) => {
    setCharges(prev => prev.filter(c => String(c.id) !== String(id)));
    if (user) await db.removeCharge(id);
  };

  const handleSavingsTransfer = (amount) => {
    setGoals(prev => prev.map((g, i) => {
      if (i !== 0) return g;
      const newCurrent = Math.min(g.target, (g.current || 0) + amount);
      if (user) db.updateGoalCurrent(g.id, newCurrent);
      return { ...g, current: newCurrent };
    }));
  };

  // ─── DERIVED ─────────────────────────────────────────────────────────────
  const totalCharges = charges.reduce((s, c) => s + (c.amount || 0), 0);
  const balance = 900;
  const bufferAmt = balance * bufferPct / 100;
  const libre = balance - bufferAmt;

  // ─── LOADING SCREEN ───────────────────────────────────────────────────────
  if (authLoading) {
    return (
      <div style={{
        minHeight: '100vh', width: '100%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: `radial-gradient(60% 40% at 50% 0%, #2A3540 0%, #1A2026 60%), #1A2026`,
      }}>
        <div style={{ width: 402 * frameScale, height: 874 * frameScale, position: 'relative', flexShrink: 0 }}>
          <div style={{
            width: 402, height: 874, borderRadius: 48, background: '#050E15',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 40px 80px rgba(0,0,0,0.7)',
            transform: `scale(${frameScale})`, transformOrigin: 'top left',
            position: 'absolute', top: 0, left: 0,
          }}>
            <div style={{ width: 56, height: 56, borderRadius: 16, background: 'var(--grad-sun)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
              <svg width="28" height="28" viewBox="0 0 40 40" fill="none">
                <path d="M8 32 Q8 12 32 8 Q28 28 8 32 Z" stroke="#051018" strokeWidth="2.2" fill="none" strokeLinejoin="round"/>
                <path d="M8 32 Q18 22 28 12" stroke="#051018" strokeWidth="2.2" strokeLinecap="round"/>
              </svg>
            </div>
            <div className="shimmer" style={{ fontSize: 14, color: 'var(--ink-3)', fontWeight: 500 }}>Chargement…</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ToastProvider>
      <div style={{
        minHeight: '100vh', width: '100%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: tweaks.hideDeviceFrame
          ? 'var(--page-bg)'
          : `radial-gradient(60% 40% at 50% 0%, #2A3540 0%, #1A2026 60%), #1A2026`,
        padding: tweaks.hideDeviceFrame ? 0 : '20px 0',
      }}>
        {/* iPhone device frame — spacer réserve l'espace réduit, le cadre interne est mis à l'échelle */}
        <div style={{
          position: 'relative',
          width: tweaks.hideDeviceFrame ? '100vw' : 402 * frameScale,
          height: tweaks.hideDeviceFrame ? '100vh' : 874 * frameScale,
          flexShrink: 0,
        }}>
        <div data-tour-frame style={{
          position: tweaks.hideDeviceFrame ? 'relative' : 'absolute',
          top: 0, left: 0,
          width: tweaks.hideDeviceFrame ? '100vw' : 402,
          height: tweaks.hideDeviceFrame ? '100vh' : 874,
          borderRadius: tweaks.hideDeviceFrame ? 0 : 48,
          background: '#050E15',
          overflow: 'hidden',
          boxShadow: tweaks.hideDeviceFrame ? 'none' : '0 40px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.06)',
          transform: tweaks.hideDeviceFrame ? 'none' : `scale(${frameScale})`,
          transformOrigin: 'top left',
        }}>
          {/* Dynamic Island */}
          {!tweaks.hideDeviceFrame && (
            <div style={{
              position: 'absolute', top: 11, left: '50%', transform: 'translateX(-50%)',
              width: 126, height: 37, borderRadius: 999,
              background: '#000', zIndex: 100,
              boxShadow: '0 0 0 2px #050E15',
            }}/>
          )}

          {/* Status bar */}
          {!tweaks.hideDeviceFrame && (
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, height: 59,
              display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between',
              padding: '0 28px 10px', zIndex: 99, pointerEvents: 'none',
            }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'rgba(240,250,255,0.7)', letterSpacing: '-0.01em' }}>9:41</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <svg width="16" height="11" viewBox="0 0 16 11" fill="rgba(240,250,255,0.7)">
                  <rect x="0" y="4" width="3" height="7" rx="1" opacity="0.3"/>
                  <rect x="4.5" y="2.5" width="3" height="8.5" rx="1" opacity="0.6"/>
                  <rect x="9" y="0.5" width="3" height="10.5" rx="1"/>
                  <rect x="13.5" y="0" width="2.5" height="6" rx="0.8"/>
                </svg>
                <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
                  <rect x="0.5" y="0.5" width="21" height="11" rx="3.5" stroke="rgba(240,250,255,0.5)"/>
                  <rect x="2" y="2" width="17" height="8" rx="2" fill="rgba(240,250,255,0.7)"/>
                  <path d="M23 4v4a2 2 0 000-4z" fill="rgba(240,250,255,0.4)"/>
                </svg>
              </div>
            </div>
          )}

          {/* Screen content */}
          <div style={{ position: 'absolute', inset: 0 }}>
            {screen === 'welcome' && <ScreenWelcome onNext={() => nav('intro')} onLogin={handleDirectLogin} onCreateAccount={() => nav('create_account')}/>}
            {screen === 'intro' && <ScreenIntro onNext={() => nav('banks')}/>}
            {screen === 'banks' && <ScreenBanks onNext={() => nav('security')} selected={selectedBanks} setSelected={setSelectedBanks}/>}
            {screen === 'security' && <ScreenSecurity onNext={handleSecurityDone}/>}
            {screen === 'connecting' && (
              <ScreenConnecting
                onNext={() => nav('create_account')}
                selectedBanks={selectedBanks}
              />
            )}
            {screen === 'create_account' && (
              <ScreenCreateAccount
                onNext={() => { nav('dashboard'); setTourActive(true); }}
              />
            )}

            {/* Bank login overlay — rendered absolutely to overlay any screen */}
            {activeBankLogin && (
              <div style={{ position: 'absolute', inset: 0, zIndex: 30 }}>
                <BankLoginFlow
                  bank={activeBankLogin}
                  onCancel={() => {
                    setActiveBankLogin(null);
                    setBankLoginQueue([]);
                    if (ONBOARDING.includes(screen)) nav('connecting');
                  }}
                  onSuccess={() => {
                    if (!selectedBanks.includes(activeBankLogin.id)) {
                      setSelectedBanks(prev => [...prev, activeBankLogin.id]);
                    }
                    const fromOnboarding = ONBOARDING.includes(screen);
                    handleBankLoginSuccess(fromOnboarding);
                  }}
                />
              </div>
            )}

            {screen === 'dashboard' && user && needsOnboarding && (
              <ScreenPostOnboarding onComplete={handleOnboardingComplete}/>
            )}
            {screen === 'dashboard' && !(user && needsOnboarding) && (
              <ScreenDashboard
                onNav={nav}
                onOpenTx={setTxDetail}
                weather={weather}
                setWeather={setWeather}
                chargesTotal={totalCharges}
                bufferPct={bufferPct}
                onOpenMatelas={() => setMatelasOpen(true)}
                matelasIntact={tweaks.matelasIntact}
                user={user}
                charges={charges}
                selectedBanks={selectedBanks}
                savingsGoal={goals[0] || null}
                onSavingsTransfer={handleSavingsTransfer}
                userProfile={userProfile}
              />
            )}
            {screen === 'coach' && (
              <ScreenCoach onOpenGuide={setActiveGuide} onNav={nav} onOpenMatelas={() => setMatelasOpen(true)} userProfile={userProfile}/>
            )}
            {screen === 'decide' && (
              <ScreenDecide weather={weather} bufferPct={bufferPct} charges={charges}/>
            )}
            {screen === 'projection' && <ScreenProjection userProfile={userProfile}/>}
            {screen === 'charges' && (
              <ScreenCharges
                charges={charges}
                onAddCharge={handleAddCharge}
                onDeleteCharge={handleDeleteCharge}
                onNav={nav}
              />
            )}
            {screen === 'deals' && <ScreenDeals onNav={nav}/>}
            {screen === 'profile' && (
              <ScreenProfile
                onNav={nav}
                onBack={() => nav('dashboard')}
                selectedBanks={selectedBanks}
                weather={weather}
                onAddBank={(bank) => setActiveBankLogin(bank)}
                user={user}
                onSignOut={handleSignOut}
              />
            )}

            {activeGuide && (
              <GuideReader
                guide={activeGuide}
                onClose={() => setActiveGuide(null)}
                onCta={(action) => {
                  setActiveGuide(null);
                  if (action === 'openDecide') nav('decide');
                  else if (action === 'openCharges') nav('charges');
                  else if (action === 'openDeals') nav('deals');
                }}
              />
            )}

            {galleryOpen && (
              <ScreenGallery onNav={nav} onClose={() => setGalleryOpen(false)} setWeather={setWeather}/>
            )}

            {notifsOpen && (
              <BottomSheet onClose={() => setNotifsOpen(false)} height="88%">
                <NotificationsSheet onClose={() => setNotifsOpen(false)}/>
              </BottomSheet>
            )}
            {txDetail && (
              <BottomSheet onClose={() => setTxDetail(null)} height="72%">
                <TransactionDetail tx={txDetail} onClose={() => setTxDetail(null)}/>
              </BottomSheet>
            )}
            {matelasOpen && (
              <BottomSheet onClose={() => setMatelasOpen(false)} height="80%">
                <MatelasSheet
                  bufferPct={bufferPct}
                  setBufferPct={setBufferPct}
                  libre={libre}
                  buffer={bufferAmt}
                  onClose={() => setMatelasOpen(false)}
                />
              </BottomSheet>
            )}

            {tourActive && screen === 'dashboard' && (
              <GuidedTour frameScale={tweaks.hideDeviceFrame ? 1 : frameScale} onClose={() => {
                setTourActive(false);
                try { localStorage.setItem('gb_tour_seen', '1'); } catch(e) {}
              }}/>
            )}

            {isApp && !activeGuide && !galleryOpen && !(screen === 'dashboard' && needsOnboarding) && (
              <TabBar screen={screen} onNav={nav} onGallery={() => setGalleryOpen(true)}/>
            )}
          </div>
        </div>
        </div>

        <TweaksPanel title="Green Budjet · Tweaks">
          <TweakSection label="Navigation">
            <TweakSelect
              label="Aller à"
              value={screen}
              options={[
                { value: 'welcome',        label: 'Welcome' },
                { value: 'intro',          label: 'Intro' },
                { value: 'banks',          label: 'Banques' },
                { value: 'security',       label: 'Sécurité' },
                { value: 'connecting',     label: 'Connexion' },
                { value: 'create_account', label: 'Créer compte' },
                { value: 'dashboard',      label: 'Dashboard' },
                { value: 'coach',          label: 'Coach' },
                { value: 'decide',         label: 'Décide' },
                { value: 'projection',     label: 'Projection' },
                { value: 'charges',        label: 'Charges' },
                { value: 'deals',          label: 'Bons plans' },
                { value: 'profile',        label: 'Profil' },
              ]}
              onChange={nav}
            />
          </TweakSection>
          <TweakSection label="Météo financière">
            <TweakRadio
              label="État météo"
              value={weather}
              options={[
                { value: 'sun',     label: '☀️' },
                { value: 'cloud',   label: '⛅' },
                { value: 'storm',   label: '⛈️' },
                { value: 'rainbow', label: '🌈' },
              ]}
              onChange={setWeather}
            />
            <TweakToggle label="Matelas intact" value={tweaks.matelasIntact} onChange={(v) => setTweak('matelasIntact', v)}/>
          </TweakSection>
          <TweakSection label="Affichage">
            <TweakToggle label="Masquer cadre iPhone" value={tweaks.hideDeviceFrame} onChange={(v) => setTweak('hideDeviceFrame', v)}/>
          </TweakSection>
          <TweakSection label="Actions">
            <TweakButton label="Lancer la visite" onClick={() => { nav('dashboard'); setTourActive(true); }}/>
            <TweakButton label="Galerie des écrans" onClick={() => setGalleryOpen(true)} secondary/>
          </TweakSection>
        </TweaksPanel>
      </div>
    </ToastProvider>
  );
}

function BottomSheet({ children, onClose, height = '80%' }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 50, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}/>
      <div className="fade-in" style={{
        position: 'relative', zIndex: 1, borderRadius: '28px 28px 0 0',
        background: 'linear-gradient(180deg, #0E1C28 0%, #08151E 100%)',
        height, display: 'flex', flexDirection: 'column', overflow: 'hidden',
      }}>
        {children}
      </div>
    </div>
  );
}

function TabBar({ screen, onNav }) {
  const tabs = [
    { id: 'dashboard',  icon: <Icon.Home/>,     label: 'Accueil' },
    { id: 'coach',      icon: <Icon.Sparkles/>, label: 'Coach' },
    { id: 'decide',     icon: null,             label: '' },
    { id: 'charges',    icon: <Icon.Tag/>,      label: 'Charges' },
    { id: 'profile',    icon: <Icon.Profile/>,  label: 'Profil' },
  ];

  return (
    <div className="tab-bar">
      {tabs.map((tab) => {
        if (tab.id === 'decide') {
          return (
            <button key="decide" className="tab-fab" onClick={() => onNav('decide')} style={{
              background: screen === 'decide' ? 'linear-gradient(135deg, #8AFF96, #79F3FF)' : 'var(--grad-sun)',
            }}>
              <Icon.Bolt style={{ width: 26, height: 26, color: '#051018' }}/>
            </button>
          );
        }
        const isActive = screen === tab.id;
        return (
          <button key={tab.id} className={`tab-btn ${isActive ? 'active' : ''}`} onClick={() => onNav(tab.id)}>
            <span className="tab-icon">{tab.icon}</span>
            <span className="tab-label">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
