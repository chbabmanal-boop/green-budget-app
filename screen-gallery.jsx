// Screen Gallery — overview of all screens in the prototype
// Renders each screen at small scale in its own container, with a label.
// Clicking a card jumps to that screen.

const GALLERY_SCREENS = [
  { id: 'welcome',    label: 'Bienvenue',         section: 'Onboarding' },
  { id: 'intro',      label: 'Onboarding intro',  section: 'Onboarding' },
  { id: 'banks',      label: 'Choix banques',     section: 'Onboarding' },
  { id: 'banklogin',  label: 'Login bancaire',    section: 'Onboarding' },
  { id: 'security',   label: 'Sécurité',          section: 'Onboarding' },
  { id: 'connecting', label: 'Synchronisation',   section: 'Onboarding' },

  { id: 'dashboard',  label: 'Accueil',           section: 'Application' },
  { id: 'decide',     label: 'Décider',           section: 'Application' },
  { id: 'projection', label: 'Projection',        section: 'Application' },
  { id: 'charges',    label: 'Charges fixes',     section: 'Application' },
  { id: 'coach',      label: 'Coach',             section: 'Application' },
  { id: 'deals',      label: 'Bons plans',        section: 'Application' },
  { id: 'profile',    label: 'Profil',            section: 'Application' },

  { id: 'matelas',    label: 'Matelas',           section: 'Modals & Sheets', kind: 'modal' },
  { id: 'notifs',     label: 'Notifications',     section: 'Modals & Sheets', kind: 'modal' },
  { id: 'tour',       label: 'Visite guidée',     section: 'Modals & Sheets', kind: 'modal' },
  { id: 'savings',    label: 'Nudge épargne',     section: 'Modals & Sheets', kind: 'modal' },
  { id: 'verdict',    label: 'Verdict dépense',   section: 'Modals & Sheets', kind: 'modal' },
];

// Thumbnail visuals — small SVG sketches of each screen (no live render to keep it fast)
function ScreenThumb({ id }) {
  const thumbs = {
    welcome: (
      <div style={thumbStyle('var(--grad-sun)')}>
        <div style={{ position: 'absolute', top: 20, left: 16, width: 24, height: 24, borderRadius: 7, background: '#051018' }}/>
        <div style={{ position: 'absolute', top: 80, left: 14, right: 14 }}>
          <Bar w="40%" c="#051018"/>
          <Bar w="70%" c="#051018" my={4}/>
          <Bar w="55%" c="#051018"/>
        </div>
        <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14, height: 18, borderRadius: 9, background: '#051018' }}/>
      </div>
    ),
    intro: (
      <div style={thumbStyle()}>
        <div style={{ position: 'absolute', top: 16, left: 14, right: 14, display: 'flex', gap: 2 }}>
          <div style={{ flex: 2, height: 2, background: 'var(--cyan)', borderRadius: 1 }}/>
          <div style={{ flex: 1, height: 2, background: 'rgba(255,255,255,0.15)', borderRadius: 1 }}/>
          <div style={{ flex: 1, height: 2, background: 'rgba(255,255,255,0.15)', borderRadius: 1 }}/>
        </div>
        <div style={{ position: 'absolute', top: 30, left: 30, right: 30, bottom: 50, borderRadius: 12, background: 'rgba(121,243,255,0.1)', border: '1px solid rgba(121,243,255,0.2)' }}/>
        <Bar abs left={14} right={14} top={92} w="auto" c="#F0FAFF"/>
      </div>
    ),
    banks: (
      <div style={thumbStyle()}>
        <Bar abs top={14} left={14} w={50} c="rgba(121,243,255,0.4)"/>
        <Bar abs top={22} left={14} w={70} c="#F0FAFF"/>
        {[0,1,2,3].map(i => (
          <div key={i} style={{ position: 'absolute', top: 38 + i * 18, left: 12, right: 12, height: 14, borderRadius: 6, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ width: 8, height: 8, borderRadius: 4, background: ['#28C76F','#3D7AFF','#FF9633','#C53CFF'][i], margin: '3px 0 0 3px' }}/>
          </div>
        ))}
      </div>
    ),
    banklogin: (
      <div style={thumbStyle()}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 36, background: '#28C76F' }}/>
        <Bar abs top={42} left={14} w={40} c="#F0FAFF"/>
        <div style={{ position: 'absolute', top: 56, left: 12, right: 12, height: 12, borderRadius: 4, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}/>
        <div style={{ position: 'absolute', top: 74, left: 12, right: 12, height: 12, borderRadius: 4, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}/>
        <div style={{ position: 'absolute', bottom: 14, left: 14, right: 14, height: 14, borderRadius: 7, background: 'var(--grad-sun)' }}/>
      </div>
    ),
    security: (
      <div style={thumbStyle()}>
        <Bar abs top={14} left={14} w={60} c="rgba(138,255,150,0.5)"/>
        <Bar abs top={22} left={14} w={80} c="#F0FAFF"/>
        <div style={{ position: 'absolute', top: 36, left: 24, right: 24, height: 30, borderRadius: 8, background: 'var(--grad-sun)' }}/>
        {[0,1,2].map(i => (
          <Bar key={i} abs top={74 + i * 10} left={14} right={14} h={2} c="rgba(255,255,255,0.2)"/>
        ))}
      </div>
    ),
    connecting: (
      <div style={thumbStyle()}>
        <div style={{ position: 'absolute', top: '38%', left: '50%', transform: 'translate(-50%, -50%)', width: 36, height: 36, borderRadius: '50%', background: 'var(--grad-sun)', boxShadow: '0 0 14px rgba(121,243,255,0.6)' }}/>
        <Bar abs top={80} left={20} right={20} h={3} c="rgba(255,255,255,0.08)" rounded/>
        <div style={{ position: 'absolute', top: 80, left: 20, width: '50%', height: 3, background: 'var(--cyan)', borderRadius: 3 }}/>
        <Bar abs top={94} left={30} right={30} h={2} c="rgba(255,255,255,0.15)"/>
      </div>
    ),

    dashboard: (
      <div style={thumbStyle()}>
        <Bar abs top={10} left={14} w={50} c="rgba(255,255,255,0.2)"/>
        <div style={{ position: 'absolute', top: 22, left: '50%', transform: 'translateX(-50%)', width: 44, height: 44, borderRadius: '50%', background: 'var(--grad-sun)' }}/>
        <Bar abs top={70} left={'30%'} right={'30%'} h={3} c="#F0FAFF"/>
        <div style={{ position: 'absolute', top: 80, left: 14, right: 14, height: 14, borderRadius: 6, background: 'rgba(121,243,255,0.12)', border: '1px solid rgba(121,243,255,0.2)' }}/>
        <div style={{ position: 'absolute', top: 98, left: 14, right: 14, height: 16, borderRadius: 6, background: 'rgba(255,255,255,0.04)' }}/>
        <div style={{ position: 'absolute', bottom: 6, left: 8, right: 8, height: 14, borderRadius: 7, background: 'rgba(10,24,34,0.8)', border: '1px solid rgba(121,243,255,0.2)' }}/>
      </div>
    ),
    decide: (
      <div style={thumbStyle()}>
        <Bar abs top={12} left={14} w={60} c="var(--cyan)"/>
        <div style={{ position: 'absolute', top: 30, left: 0, right: 0, textAlign: 'center', color: '#F0FAFF', fontSize: 22, fontWeight: 500 }}>45€</div>
        {[0,1,2,3].map(r => (
          <div key={r} style={{ position: 'absolute', top: 70 + r * 14, left: 12, right: 12, display: 'flex', gap: 4 }}>
            {[0,1,2].map(c => (
              <div key={c} style={{ flex: 1, height: 11, borderRadius: 4, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}/>
            ))}
          </div>
        ))}
      </div>
    ),
    projection: (
      <div style={thumbStyle()}>
        <Bar abs top={14} left={14} w={60} c="rgba(121,243,255,0.4)"/>
        <Bar abs top={22} left={14} w={70} c="#F0FAFF"/>
        <svg width="100%" height="40" style={{ position: 'absolute', top: 42 }}>
          <path d="M 8 30 Q 30 25 50 28 T 100 24 T 144 20" stroke="#79F3FF" strokeWidth="1.5" fill="none"/>
        </svg>
        <div style={{ position: 'absolute', top: 90, left: 12, right: 12, display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2 }}>
          {[...Array(14)].map((_, i) => (
            <div key={i} style={{ aspectRatio: '1', borderRadius: 2, background: i === 5 ? 'var(--cyan)' : 'rgba(255,255,255,0.06)' }}/>
          ))}
        </div>
      </div>
    ),
    charges: (
      <div style={thumbStyle()}>
        <Bar abs top={14} left={14} w={70} c="#F0FAFF"/>
        <div style={{ position: 'absolute', top: 26, left: 12, right: 12, height: 26, borderRadius: 8, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(121,243,255,0.15)' }}>
          <div style={{ padding: '4px 6px', color: '#F0FAFF', fontSize: 14, fontWeight: 600 }}>706€</div>
        </div>
        {[0,1,2,3].map(i => (
          <div key={i} style={{ position: 'absolute', top: 58 + i * 13, left: 12, right: 12, height: 10, borderRadius: 4, background: 'rgba(255,255,255,0.04)' }}/>
        ))}
      </div>
    ),
    coach: (
      <div style={thumbStyle()}>
        <Bar abs top={12} left={14} w={50} c="rgba(121,243,255,0.5)"/>
        <Bar abs top={20} left={14} w={70} c="#F0FAFF"/>
        <div style={{ position: 'absolute', top: 34, left: 12, right: 12, height: 30, borderRadius: 8, background: 'var(--grad-sun)' }}/>
        <div style={{ position: 'absolute', top: 70, left: 12, right: 12, display: 'flex', gap: 4 }}>
          <div style={{ flex: 1, height: 22, borderRadius: 6, background: 'rgba(255,255,255,0.05)' }}/>
          <div style={{ flex: 1, height: 22, borderRadius: 6, background: 'rgba(255,255,255,0.05)' }}/>
        </div>
        <div style={{ position: 'absolute', top: 98, left: 12, right: 12, height: 16, borderRadius: 6, background: 'rgba(138,255,150,0.1)', border: '1px solid rgba(138,255,150,0.25)' }}/>
      </div>
    ),
    deals: (
      <div style={thumbStyle()}>
        <Bar abs top={12} left={14} w={60} c="rgba(138,255,150,0.5)"/>
        <Bar abs top={20} left={14} w={70} c="#F0FAFF"/>
        <div style={{ position: 'absolute', top: 34, left: 12, right: 12, height: 28, borderRadius: 8, background: 'var(--grad-sun)' }}/>
        {[0,1,2].map(i => (
          <div key={i} style={{ position: 'absolute', top: 70 + i * 16, left: 12, right: 12, height: 13, borderRadius: 5, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}/>
        ))}
      </div>
    ),
    profile: (
      <div style={thumbStyle()}>
        <div style={{ position: 'absolute', top: 16, left: 14, width: 22, height: 22, borderRadius: '50%', background: 'var(--grad-sun)' }}/>
        <Bar abs top={42} left={14} w={50} c="#F0FAFF"/>
        <div style={{ position: 'absolute', top: 56, left: 12, right: 12, display: 'flex', gap: 4 }}>
          <div style={{ flex: 1, height: 24, borderRadius: 6, background: 'rgba(255,255,255,0.05)' }}/>
          <div style={{ flex: 1, height: 24, borderRadius: 6, background: 'rgba(255,255,255,0.05)' }}/>
        </div>
        {[0,1,2].map(i => (
          <div key={i} style={{ position: 'absolute', top: 88 + i * 10, left: 12, right: 12, height: 8, borderRadius: 3, background: 'rgba(255,255,255,0.04)' }}/>
        ))}
      </div>
    ),

    matelas: (
      <div style={thumbStyle()}>
        <div style={{ position: 'absolute', top: 18, left: 14, width: 18, height: 3, borderRadius: 2, background: 'rgba(255,255,255,0.15)' }}/>
        <div style={{ position: 'absolute', top: 28, left: 0, right: 0, textAlign: 'center', color: '#F0FAFF', fontSize: 22, fontWeight: 500 }}>15%</div>
        <Bar abs top={58} left={14} right={14} h={3} c="rgba(255,255,255,0.08)" rounded/>
        <div style={{ position: 'absolute', top: 58, left: 14, width: '50%', height: 3, background: 'var(--cyan)', borderRadius: 3 }}/>
        <div style={{ position: 'absolute', top: 72, left: 14, right: 14, height: 32, borderRadius: 8, background: 'rgba(121,243,255,0.08)', border: '1px solid rgba(121,243,255,0.2)' }}/>
      </div>
    ),
    notifs: (
      <div style={thumbStyle()}>
        <Bar abs top={14} left={14} w={50} c="var(--cyan)"/>
        <Bar abs top={22} left={14} w={70} c="#F0FAFF"/>
        {[0,1,2,3].map(i => (
          <div key={i} style={{ position: 'absolute', top: 38 + i * 18, left: 12, right: 12, height: 14, borderRadius: 6, background: i < 2 ? 'rgba(121,243,255,0.06)' : 'transparent', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div style={{ width: 6, height: 6, borderRadius: 3, background: ['#FFC56B','#8AFF96','var(--cyan)','var(--cyan)'][i], margin: '4px 0 0 4px' }}/>
          </div>
        ))}
      </div>
    ),
    tour: (
      <div style={thumbStyle()}>
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(5,12,18,0.7)' }}/>
        <div style={{ position: 'absolute', top: 26, left: 32, width: 80, height: 30, borderRadius: 10, border: '2px solid var(--cyan)', boxShadow: '0 0 14px rgba(121,243,255,0.5)' }}/>
        <div style={{ position: 'absolute', top: 62, left: 12, right: 12, height: 50, borderRadius: 10, background: 'rgba(15,32,48,0.95)', border: '1px solid rgba(121,243,255,0.3)' }}>
          <Bar abs top={6} left={6} w={30} c="var(--cyan)"/>
          <Bar abs top={16} left={6} w={70} c="#F0FAFF"/>
          <Bar abs top={26} left={6} right={6} h={2} c="rgba(255,255,255,0.08)"/>
        </div>
      </div>
    ),
    savings: (
      <div style={thumbStyle()}>
        <Bar abs top={14} left={14} w={60} c="var(--cyan)"/>
        <div style={{ position: 'absolute', top: 24, left: 0, right: 0, textAlign: 'center', fontSize: 18 }}>🌱</div>
        <div style={{ position: 'absolute', top: 44, left: 0, right: 0, textAlign: 'center', color: '#8AFF96', fontSize: 20, fontWeight: 500 }}>10€</div>
        <div style={{ position: 'absolute', top: 70, left: 12, right: 12, display: 'flex', gap: 3 }}>
          {['🌱','✂️','⏳'].map((e, i) => (
            <div key={i} style={{ flex: 1, height: 18, borderRadius: 5, background: i === 0 ? 'rgba(121,243,255,0.18)' : 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>{e}</div>
          ))}
        </div>
        <div style={{ position: 'absolute', bottom: 12, left: 14, right: 14, height: 14, borderRadius: 7, background: 'var(--grad-sun)' }}/>
      </div>
    ),
    verdict: (
      <div style={thumbStyle()}>
        <Bar abs top={14} left={14} w={40} c="var(--cyan)"/>
        <div style={{ position: 'absolute', top: 26, left: 12, right: 12, height: 56, borderRadius: 10, background: 'var(--grad-sun)' }}>
          <div style={{ padding: 6, color: '#051018', fontSize: 14 }}>☀️</div>
          <Bar abs top={32} left={6} w={70} c="#051018"/>
          <Bar abs top={42} left={6} w={50} c="rgba(5,16,24,0.5)"/>
        </div>
        <div style={{ position: 'absolute', top: 92, left: 12, right: 12, height: 22, borderRadius: 6, background: 'rgba(255,255,255,0.04)' }}/>
      </div>
    ),
  };

  return thumbs[id] || <div style={thumbStyle()}><Bar abs top={14} left={14} w={50} c="rgba(255,255,255,0.2)"/></div>;
}

const thumbStyle = (bg) => ({
  position: 'relative',
  width: '100%', aspectRatio: '0.45',
  background: bg || 'linear-gradient(180deg, #050E15, #0A1A24)',
  borderRadius: 14,
  overflow: 'hidden',
  border: '1px solid rgba(255,255,255,0.08)',
});

function Bar({ w, c = 'rgba(255,255,255,0.2)', h = 4, my, abs, top, left, right, rounded }) {
  const s = {
    height: h, borderRadius: rounded ? h / 2 : 2, background: c,
  };
  if (abs) {
    Object.assign(s, { position: 'absolute', top, left, right, width: w === undefined && right !== undefined ? undefined : w });
  } else {
    Object.assign(s, { width: w, marginBlock: my });
  }
  return <div style={s}/>;
}

function ScreenGallery({ onPick, onClose }) {
  const sections = [...new Set(GALLERY_SCREENS.map(s => s.section))];

  return (
    <div className="screen" style={{
      position: 'absolute', inset: 0, zIndex: 95,
      background: 'var(--page-bg)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* Header */}
      <div style={{
        padding: '60px 20px 14px',
        display: 'flex', alignItems: 'center', gap: 12,
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <button onClick={onClose} style={{
          width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
          color: '#F0FAFF',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon.ChevL/>
        </button>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 10, color: 'var(--cyan)', fontWeight: 700, letterSpacing: '0.18em' }}>VUE D'ENSEMBLE</div>
          <div style={{ fontSize: 18, fontWeight: 600, color: '#F0FAFF', marginTop: 2 }}>
            Tous les écrans <span style={{ color: 'var(--ink-3)', fontWeight: 400 }}>· {GALLERY_SCREENS.length}</span>
          </div>
        </div>
      </div>

      {/* Gallery */}
      <div className="gb-scroll" style={{ flex: 1, padding: '14px 16px 20px' }}>
        {sections.map(section => (
          <div key={section} style={{ marginBottom: 22 }}>
            <div style={{
              fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em',
              fontWeight: 600, marginBottom: 12, padding: '0 4px',
            }}>{section.toUpperCase()}</div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 12 }}>
              {GALLERY_SCREENS.filter(s => s.section === section).map((s, i) => (
                <button key={s.id} onClick={() => onPick(s.id)} style={{
                  textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 6,
                  padding: 0, background: 'transparent',
                  animation: `fade 0.4s ${i * 0.03}s both`,
                }}>
                  <ScreenThumb id={s.id}/>
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                    padding: '0 2px',
                  }}>
                    <div style={{ fontSize: 13, color: '#F0FAFF', fontWeight: 500 }}>{s.label}</div>
                    {s.kind === 'modal' && (
                      <div style={{
                        fontSize: 9, padding: '2px 6px', borderRadius: 4,
                        background: 'rgba(121,243,255,0.12)', color: 'var(--cyan)', fontWeight: 700, letterSpacing: '0.05em',
                      }}>MODAL</div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        <div style={{
          padding: '14px 16px', borderRadius: 14,
          background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)',
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ fontSize: 20 }}>🔍</div>
          <div style={{ flex: 1, fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.45 }}>
            Clique sur n'importe quel écran pour le tester en mode interactif.
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenGallery });
