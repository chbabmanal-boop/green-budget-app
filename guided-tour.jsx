// Coach marks — interactive guided tour overlay
const { useState: useStateTour, useEffect: useEffectTour, useRef: useRefTour } = React;

const TOUR_STEPS = [
  {
    id: 'weather', target: 'weather',
    emoji: '☀️',
    eyebrow: '1 / 7',
    title: 'Ta météo financière',
    body: 'Un coup d\'œil et tu sais où tu en es. Soleil = tout va bien. Orage = attention.',
  },
  {
    id: 'balance', target: 'balance',
    emoji: '💰',
    eyebrow: '2 / 7',
    title: 'Solde de fin de mois',
    body: 'Pas ton solde d\'aujourd\'hui — celui prévu au 31. C\'est lui qui compte vraiment.',
  },
  {
    id: 'matelas', target: 'matelas',
    emoji: '🛟',
    eyebrow: '3 / 7',
    title: 'Le matelas de sécurité',
    body: 'On met 15% de côté pour les imprévus. Le reste, c\'est ton vrai "libre à dépenser".',
  },
  {
    id: 'decide', target: 'decide-cta',
    emoji: '⚡',
    eyebrow: '4 / 7',
    title: 'Décider avant d\'acheter',
    body: 'Avant une dépense, tape le montant ici. Tu sais immédiatement si tu peux te le permettre.',
  },
  {
    id: 'week', target: 'week',
    emoji: '📅',
    eyebrow: '5 / 7',
    title: 'Tes prochains débits',
    body: 'Loyer, abonnements, prélèvements… tape une ligne pour voir le détail.',
  },
  {
    id: 'tip', target: 'tip',
    emoji: '✨',
    eyebrow: '6 / 7',
    title: 'Conseils personnalisés',
    body: 'Chaque jour, un nouveau conseil basé sur tes habitudes. Pas de leçons.',
  },
  {
    id: 'tabs', target: 'tabs',
    emoji: '🧭',
    eyebrow: '7 / 7',
    title: 'Tout en bas, ta navigation',
    body: 'Accueil, Coach, Décider, Projection, Charges. Bienvenue chez toi.',
  },
];

const BUBBLE_HEIGHT = 220; // approximate
const SAFE_TOP = 56;
const SAFE_BOTTOM = 100; // above tab bar

function GuidedTour({ steps = TOUR_STEPS, onClose }) {
  const [step, setStep] = useState(0);
  const [box, setBox] = useState(null);
  const cur = steps[step];

  // Scroll target into view, then measure
  useEffect(() => {
    let raf1, raf2;
    const measure = () => {
      const el = document.querySelector(`[data-tour="${cur.target}"]`);
      if (!el) { setBox(null); return; }
      const parent = el.closest('[data-tour-frame]') || document.body;
      const elRect = el.getBoundingClientRect();
      const parentRect = parent.getBoundingClientRect();
      setBox({
        top: elRect.top - parentRect.top,
        left: elRect.left - parentRect.left,
        width: elRect.width,
        height: elRect.height,
        parentHeight: parentRect.height,
        parentWidth: parentRect.width,
      });
    };

    const el = document.querySelector(`[data-tour="${cur.target}"]`);
    if (el) {
      // Find the closest scroll container inside the tour frame
      const scroller = el.closest('.gb-scroll');
      if (scroller) {
        const elRect = el.getBoundingClientRect();
        const scRect = scroller.getBoundingClientRect();
        const desiredTop = scRect.top + (scRect.height - el.getBoundingClientRect().height) / 2;
        const delta = elRect.top - desiredTop;
        if (Math.abs(delta) > 20) {
          scroller.scrollBy({ top: delta, behavior: 'smooth' });
        }
      }
    }

    // Measure after scroll settles
    raf1 = requestAnimationFrame(() => {
      measure();
      raf2 = setTimeout(measure, 350);
    });

    return () => {
      cancelAnimationFrame(raf1);
      clearTimeout(raf2);
    };
  }, [step, cur.target]);

  const next = () => step < steps.length - 1 ? setStep(step + 1) : onClose();
  const prev = () => step > 0 && setStep(step - 1);

  // Bubble placement — pick the side with more room, clamp inside frame
  let bubbleTop = 0;
  let placement = 'bottom';
  if (box) {
    const fh = box.parentHeight;
    const spaceAbove = box.top;
    const spaceBelow = fh - (box.top + box.height);
    placement = spaceBelow >= BUBBLE_HEIGHT + 28 || spaceBelow > spaceAbove ? 'bottom' : 'top';
    const candidateTop = placement === 'bottom' ? box.top + box.height + 14 : box.top - BUBBLE_HEIGHT - 14;
    // Clamp to safe area
    bubbleTop = Math.max(SAFE_TOP, Math.min(candidateTop, fh - SAFE_BOTTOM - BUBBLE_HEIGHT));
  }

  return (
    <div data-tour-overlay style={{
      position: 'absolute', inset: 0, zIndex: 90,
      pointerEvents: 'auto',
      animation: 'fade 0.3s ease',
    }}>
      {/* Dim + blur layer with cutout */}
      <div style={{
        position: 'absolute', inset: 0,
        backdropFilter: 'blur(8px) saturate(1.1)',
        WebkitBackdropFilter: 'blur(8px) saturate(1.1)',
        background: 'rgba(5,12,18,0.55)',
      }} onClick={next}/>

      {/* SVG cutout for spotlight (clears blur over the target) */}
      {box && (
        <svg width="100%" height="100%" style={{
          position: 'absolute', inset: 0, pointerEvents: 'none',
        }}>
          <defs>
            <mask id="tour-mask-svg">
              <rect width="100%" height="100%" fill="white"/>
              <rect
                x={box.left - 8} y={box.top - 8}
                width={box.width + 16} height={box.height + 16}
                rx="20" fill="black"
              />
            </mask>
          </defs>
          <rect width="100%" height="100%" fill="rgba(5,12,18,0.35)" mask="url(#tour-mask-svg)"
            style={{ transition: 'all 0.3s' }}/>
        </svg>
      )}

      {/* Spotlight pulse border */}
      {box && (
        <div style={{
          position: 'absolute',
          top: box.top - 8, left: box.left - 8,
          width: box.width + 16, height: box.height + 16,
          borderRadius: 20,
          border: '2px solid rgba(121,243,255,0.7)',
          animation: 'coachPulse 2s ease-in-out infinite',
          pointerEvents: 'none',
          transition: 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
        }}/>
      )}

      {/* Bubble — centered with clamped position */}
      <div style={{
        position: 'absolute',
        top: bubbleTop, left: 14, right: 14,
        background: 'linear-gradient(180deg, rgba(15,32,48,0.96) 0%, rgba(8,22,30,0.96) 100%)',
        backdropFilter: 'blur(20px) saturate(1.4)',
        WebkitBackdropFilter: 'blur(20px) saturate(1.4)',
        border: '1px solid rgba(121,243,255,0.3)',
        borderRadius: 22, padding: 16,
        boxShadow: '0 24px 70px rgba(0,0,0,0.7), 0 0 40px rgba(121,243,255,0.12)',
        animation: 'bubbleIn 0.4s cubic-bezier(0.22, 1, 0.36, 1) both',
        transition: 'top 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, borderRadius: 11,
              background: 'rgba(121,243,255,0.15)', border: '1px solid rgba(121,243,255,0.3)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
            }}>{cur.emoji}</div>
            <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 700, letterSpacing: '0.15em' }}>
              {cur.eyebrow}
            </div>
          </div>
          <button onClick={onClose} style={{
            width: 30, height: 30, borderRadius: 9,
            background: 'rgba(255,255,255,0.04)', color: 'var(--ink-3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1px solid rgba(255,255,255,0.06)',
          }}>
            <Icon.Close style={{ width: 14, height: 14 }}/>
          </button>
        </div>

        <div className="serif" style={{ fontSize: 22, fontWeight: 400, color: '#F0FAFF', letterSpacing: '-0.01em', lineHeight: 1.15, marginBottom: 6 }}>
          {cur.title}
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.45, marginBottom: 14 }}>
          {cur.body}
        </div>

        <div style={{ display: 'flex', gap: 4, marginBottom: 12 }}>
          {steps.map((_, i) => (
            <div key={i} style={{
              height: 3, flex: 1, borderRadius: 999,
              background: i <= step ? 'var(--cyan)' : 'rgba(255,255,255,0.1)',
              transition: 'background 0.3s',
            }}/>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          {step > 0 && (
            <button onClick={prev} style={{
              padding: '10px 12px', borderRadius: 999, fontSize: 13, fontWeight: 600,
              background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
              color: '#F0FAFF',
              display: 'flex', alignItems: 'center',
            }}>
              <Icon.ChevL style={{ width: 14, height: 14 }}/>
            </button>
          )}
          <button onClick={onClose} style={{
            padding: '10px 12px', borderRadius: 999, fontSize: 12, fontWeight: 500,
            color: 'var(--ink-3)',
          }}>
            Passer
          </button>
          <button onClick={next} style={{
            flex: 1, padding: '10px 14px', borderRadius: 999, fontSize: 13, fontWeight: 600,
            background: 'linear-gradient(180deg, #0E2A38, #06202C)',
            border: '1px solid rgba(121,243,255,0.45)',
            color: '#F0FAFF',
            boxShadow: '0 0 24px rgba(121,243,255,0.22)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
          }}>
            {step < steps.length - 1 ? 'Suivant' : 'Terminer'} <Icon.Arrow style={{ width: 14, height: 14 }}/>
          </button>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { GuidedTour, TOUR_STEPS });
