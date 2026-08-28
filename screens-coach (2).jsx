// Coach — pedagogical + smart tips hub
const { useState: useStateCoach, useEffect: useEffectCoach } = React;

// ── DATA ─────────────────────────────────────────────────────────────────
const TIPS = [
  {
    id: 't1', cat: 'Courses', tone: 'save',
    icon: '🛒',
    title: 'Lidl plutôt qu\'Auchan',
    body: 'Tu pourrais économiser environ 47€/mois en faisant tes courses chez Lidl. Tes 8 dernières commandes sont 23% plus chères que la moyenne du quartier.',
    cta: 'Voir les alternatives',
    gain: '+47€/mois',
  },
  {
    id: 't2', cat: 'Livraison', tone: 'change',
    icon: '🛵',
    title: '−2 commandes Uber Eats/semaine',
    body: 'Tu as dépensé 87€ en livraison ce mois-ci. En passant à 1 fois/semaine au lieu de 3, tu gagnerais environ 40€/mois.',
    cta: 'Activer le défi',
    gain: '+40€/mois',
  },
  {
    id: 't3', cat: 'Abonnements', tone: 'attention',
    icon: '🎵',
    title: 'Spotify, plus cher que la moyenne',
    body: 'Ton abonnement est 30% au-dessus de la moyenne pour ce type de service. Deezer Famille à 5,99€ couvrirait tes besoins.',
    cta: 'Comparer',
    gain: '+5€/mois',
  },
  {
    id: 't4', cat: 'Épargne', tone: 'win',
    icon: '🏖️',
    title: 'Objectif vacances : 2× plus vite',
    body: 'En appliquant ces 3 ajustements, tu atteindrais ton objectif "Vacances été" en juillet au lieu de septembre.',
    cta: 'Voir mon plan',
    gain: '−2 mois',
  },
  {
    id: 't5', cat: 'Tendance', tone: 'info',
    icon: '📈',
    title: 'Ton mois en chiffres',
    body: '73% des personnes de ton âge ont une réserve équivalente à 1 mois de charges. Le tien : 0,3 mois. Continue !',
    cta: 'Comment progresser ?',
    gain: null,
  },
];

const GUIDES = [
  {
    id: 'g1', title: 'Le matelas de sécurité', read: '5 min',
    color: 'cyan', emoji: '🛟',
    intro: 'L\'argent que tu mets de côté pour les coups durs.',
    sections: [
      { h: 'C\'est quoi exactement ?', p: 'Le matelas de sécurité, c\'est un petit pourcentage de ton budget que tu ne touches pas. Il sert à absorber les imprévus : une dent à soigner, une amende, une panne de chaudière. Sans ce coussin, le moindre imprévu te met à découvert.' },
      { h: 'Combien mettre ?', p: 'Un bon point de départ : 10 à 15% de ton disponible mensuel. Si tu débutes, commence à 5% — l\'important est de prendre l\'habitude, pas le montant.' },
      { h: 'Et après ?', p: 'Une fois ton matelas mensuel intact, l\'idéal est de viser un fonds d\'urgence équivalent à 1 à 3 mois de charges fixes. C\'est ton vrai filet de sécurité.' },
    ],
    cta: 'Régler mon matelas',
    ctaAction: 'matelas',
  },
  {
    id: 'g2', title: 'La règle 50 / 30 / 20', read: '7 min',
    color: 'green', emoji: '⚖️',
    intro: 'Une méthode simple pour répartir ton budget.',
    sections: [
      { h: '50 % pour le nécessaire', p: 'Loyer, courses, transport, factures. Ce sont tes charges incompressibles, celles que tu paies pour vivre.' },
      { h: '30 % pour les envies', p: 'Resto, ciné, vêtements, vacances. Tout ce qui rend la vie agréable. Pas de culpabilité ici — ces dépenses ont leur place.' },
      { h: '20 % pour ton futur', p: 'Épargne, remboursement de dettes, investissements. C\'est ton "toi" de demain qui te dit merci.' },
      { h: 'Et si ça ne rentre pas ?', p: 'Pas de stress. La règle est un repère, pas un commandement. Beaucoup commencent par 70/25/5 et ajustent au fil des mois.' },
    ],
    cta: 'Voir ma répartition',
    ctaAction: 'projection',
  },
  {
    id: 'g3', title: 'Éviter les dépenses impulsives', read: '4 min',
    color: 'purple', emoji: '🧘',
    intro: '3 réflexes pour reprendre le volant.',
    sections: [
      { h: 'La règle des 24h', p: 'Pour tout achat hors essentiel au-dessus de 30€, attends 24h avant de valider. Dans 70% des cas, l\'envie passe — et c\'est très bien.' },
      { h: 'Le test du "pourquoi"', p: 'Avant de payer, demande-toi : est-ce que je l\'achète parce que j\'en ai besoin, ou parce que je m\'ennuie / je stresse / je veux me récompenser ?' },
      { h: 'L\'outil "Décider"', p: 'Ouvre l\'écran de check avant d\'acheter. Voir l\'impact réel sur ta fin de mois calme la plupart des envies — sans culpabilité.' },
    ],
    cta: 'Ouvrir Décider',
    ctaAction: 'decide',
  },
  {
    id: 'g4', title: 'Anticiper la fin de mois', read: '6 min',
    color: 'sun', emoji: '📅',
    intro: 'Comment savoir où tu vas, semaine après semaine.',
    sections: [
      { h: 'Connais tes "gros prélèvements"', p: 'Loyer, assurance, énergie, abonnements : liste-les dans Charges fixes. C\'est la base de toute projection fiable.' },
      { h: 'Calcule ton "reste à vivre"', p: 'Disponible − charges − matelas = ce que tu peux réellement dépenser. Divise par les jours restants : tu obtiens ton enveloppe quotidienne.' },
      { h: 'Vérifie chaque dimanche', p: '5 minutes le dimanche soir pour regarder Projection. Si la pente plonge avant la fin du mois, tu sais qu\'il faut ralentir la semaine d\'après.' },
    ],
    cta: 'Voir ma projection',
    ctaAction: 'projection',
  },
  {
    id: 'g5', title: 'Comprendre tes abonnements', read: '4 min',
    color: 'orange', emoji: '🔁',
    intro: 'Le poste qui grossit sans qu\'on le voie.',
    sections: [
      { h: 'L\'effet cumul', p: 'Spotify 11€, Netflix 14€, salle 30€, mobile 20€, cloud 5€… individuellement c\'est rien. Au total : souvent plus de 100€/mois. Sur l\'année : 1200€+.' },
      { h: 'L\'audit trimestriel', p: 'Tous les 3 mois, ouvre l\'onglet Bons plans : la liste de tes abonnements détectés. Coupe ce que tu n\'as pas utilisé depuis 30 jours.' },
      { h: 'Le piège du free trial', p: 'Active un rappel 2 jours avant la fin de chaque période d\'essai. Sinon, on oublie systématiquement.' },
    ],
    cta: 'Auditer mes abonnements',
    ctaAction: 'deals',
  },
  {
    id: 'g6', title: 'Combien mettre de côté ?', read: '5 min',
    color: 'rose', emoji: '🌱',
    intro: 'Un repère selon ton revenu et ta situation.',
    sections: [
      { h: 'Le minimum vital', p: 'Quelle que soit ta situation, mettre 1€/jour de côté change la donne. C\'est 365€/an, et surtout l\'habitude qui s\'installe.' },
      { h: 'La cible "confortable"', p: '10% de ton revenu net. Pour un salaire de 1800€, ça fait 180€/mois — soit 2160€/an, l\'équivalent d\'1 mois de salaire en fonds d\'urgence.' },
      { h: 'Si tu peux pousser', p: '15 à 20% accélèrent fortement tes objectifs (achat immobilier, voyage, reconversion). Mais 10% sur la durée bat largement 20% sur 3 mois puis 0.' },
    ],
    cta: 'Régler mon matelas',
    ctaAction: 'matelas',
  },
];

const CHALLENGES = [
  { id: 'ch1', title: 'Cuisine maison 5×', sub: 'Cette semaine', progress: 3, total: 5, gain: '+42€', ic: '🍳', color: '#8AFF96' },
  { id: 'ch2', title: 'Zéro livraison lun→ven', sub: 'En cours', progress: 4, total: 5, gain: '+28€', ic: '🛵', color: '#79F3FF' },
  { id: 'ch3', title: 'Audit 3 abonnements', sub: 'Ce mois', progress: 1, total: 3, gain: 'Variable', ic: '🔁', color: '#FFD27A' },
  { id: 'ch4', title: 'Lidl 2× cette semaine', sub: 'Démarre lundi', progress: 0, total: 2, gain: '+18€', ic: '🛒', color: '#C5A3FF' },
];

const GOALS = [
  { id: 'go1', title: 'Vacances été', emoji: '🏖️', current: 850, target: 2000, deadline: 'Août 2026', color: '#79F3FF' },
  { id: 'go2', title: 'Matelas 3 mois', emoji: '🛟', current: 230, target: 1500, deadline: 'Déc 2026', color: '#8AFF96' },
];

// ── SCREEN ───────────────────────────────────────────────────────────────
function ScreenCoach({ onOpenGuide, onNav, onOpenMatelas }) {
  const toast = useToast();
  const handleTip = (tip) => {
    const map = {
      t1: () => { onNav('deals'); },
      t2: () => { toast({ kind: 'success', title: 'Défi activé', body: 'Zéro livraison lun→ven. On suit ta progression.' }); },
      t3: () => { onNav('deals'); },
      t4: () => { toast({ kind: 'info', title: 'Plan généré', body: 'Tes 3 ajustements sont prêts dans Mes objectifs.' }); },
      t5: () => { onOpenGuide(GUIDES[5]); },
    };
    (map[tip.id] || (() => {}))();
  };
  const handleChallenge = (c) => {
    toast({ kind: 'success', title: 'Défi mis en avant', body: `${c.title} — gain potentiel ${c.gain}` });
  };
  const handleGoalAdd = () => {
    toast({ kind: 'info', title: 'Bientôt disponible', body: 'L\'éditeur d\'objectifs arrive dans la v6.' });
  };
  return (
    <div className="screen aura-sun" style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div className="bg-orb" style={{ width: 280, height: 280, background: '#8AFF96', opacity: 0.18, top: -120, right: -80 }}/>
      <div className="bg-orb" style={{ width: 220, height: 220, background: '#79F3FF', opacity: 0.18, top: 240, left: -100 }}/>

      <div className="gb-scroll" style={{ height: '100%', padding: '60px 0 110px' }}>
        {/* Header */}
        <div style={{ padding: '8px 20px 0' }}>
          <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600, letterSpacing: '0.18em' }}>COACH</div>
          <h2 style={{ margin: '6px 0 0', fontSize: 28, fontWeight: 500, color: '#F0FAFF', letterSpacing: '-0.02em' }}>
            On <span className="serif" style={{ fontSize: '1.18em' }}>progresse</span> ensemble
          </h2>
          <div style={{ fontSize: 13, color: 'var(--ink-3)', marginTop: 6 }}>
            Pas de jugement. Que des leviers concrets.
          </div>
        </div>

        {/* Progress card */}
        <div style={{ padding: '18px 20px 0' }}>
          <div className="gb-card" style={{ padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <div style={{
                width: 56, height: 56, borderRadius: 18, flexShrink: 0,
                background: 'var(--grad-sun)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 28, boxShadow: '0 8px 22px rgba(121,243,255,0.25)',
              }}>☀️</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.15em', fontWeight: 600 }}>NIVEAU ACTUEL</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: '#F0FAFF', marginTop: 2 }}>Soleil constant · niveau 3</div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 3 }}>23 jours sans découvert · 5 défis complétés</div>
              </div>
            </div>
            {/* Level bar */}
            <div style={{ marginTop: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: 'var(--ink-3)', marginBottom: 5 }}>
                <span>Soleil constant</span>
                <span style={{ color: 'var(--cyan)' }}>2 défis avant 🌈</span>
              </div>
              <div style={{
                height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.06)',
                position: 'relative', overflow: 'hidden',
              }}>
                <div style={{
                  position: 'absolute', top: 0, left: 0, bottom: 0,
                  width: '70%', background: 'var(--grad-sun)',
                  borderRadius: 999, boxShadow: '0 0 12px rgba(121,243,255,0.4)',
                }}/>
              </div>
            </div>
          </div>
        </div>

        {/* Tip of the day */}
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10, padding: '0 4px' }}>
            <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.18em', fontWeight: 600 }}>TIP DU JOUR</div>
            <div style={{ fontSize: 11, color: 'var(--ink-4)' }}>1 / 5</div>
          </div>
          <TipCardLarge tip={TIPS[0]} onAction={() => handleTip(TIPS[0])}/>
        </div>

        {/* Tips carousel */}
        <div style={{ padding: '18px 0 0' }}>
          <div style={{ padding: '0 20px', display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10 }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#F0FAFF' }}>Autres pistes</div>
            <div style={{ fontSize: 13, color: 'var(--cyan)' }}>{TIPS.length - 1} insights</div>
          </div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 20px 4px' }}>
            {TIPS.slice(1).map(t => <TipCardSmall key={t.id} tip={t} onAction={() => handleTip(t)}/>)}
          </div>
        </div>

        {/* Defis */}
        <div style={{ padding: '24px 20px 0' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10, padding: '0 4px' }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#F0FAFF' }}>Défis du mois</div>
            <button style={{ fontSize: 13, color: 'var(--cyan)' }}>Tous →</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {CHALLENGES.map(c => <ChallengeCard key={c.id} c={c} onClick={() => handleChallenge(c)}/>)}
          </div>
        </div>

        {/* Apprends — guides */}
        <div style={{ padding: '24px 20px 0' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 12, padding: '0 4px' }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, color: '#F0FAFF' }}>Apprends</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Guides courts, sans jargon</div>
            </div>
            <button style={{ fontSize: 13, color: 'var(--cyan)' }}>Tous →</button>
          </div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4, marginLeft: -20, paddingLeft: 20, paddingRight: 20 }}>
            {GUIDES.map(g => <GuideCard key={g.id} g={g} onOpen={() => onOpenGuide(g)}/>)}
          </div>
        </div>

        {/* Goals */}
        <div style={{ padding: '24px 20px 0' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 10, padding: '0 4px' }}>
            <div style={{ fontSize: 16, fontWeight: 600, color: '#F0FAFF' }}>Mes objectifs</div>
            <button onClick={handleGoalAdd} style={{
              fontSize: 12, color: 'var(--cyan)', fontWeight: 600,
              padding: '6px 12px', borderRadius: 999,
              background: 'rgba(121,243,255,0.1)', border: '1px solid rgba(121,243,255,0.25)',
              display: 'inline-flex', alignItems: 'center', gap: 4,
            }}>
              <Icon.Plus style={{ width: 14, height: 14 }}/> Ajouter
            </button>
          </div>
          {GOALS.map(g => <GoalCard key={g.id} g={g}/>)}
        </div>

        {/* Footer nudge */}
        <div style={{ padding: '20px 20px 0' }}>
          <button onClick={() => {
            try { localStorage.removeItem('gb_tour_seen'); } catch(e){}
            onNav('dashboard');
            setTimeout(() => window.dispatchEvent(new CustomEvent('gb_relaunch_tour')), 200);
          }} className="frost" style={{
            width: '100%', padding: '14px 18px', borderRadius: 18,
            display: 'flex', gap: 12, alignItems: 'center', textAlign: 'left',
            color: '#F0FAFF',
          }}>
            <div style={{ fontSize: 22 }}>🧭</div>
            <div style={{ flex: 1, fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.45 }}>
              <strong style={{ color: '#F0FAFF' }}>Refaire la visite guidée</strong> du dashboard ?
            </div>
            <Icon.ChevR style={{ color: 'var(--cyan)' }}/>
          </button>
        </div>

        <div style={{ padding: '12px 20px 0' }}>
          <div className="frost" style={{
            padding: '16px 18px', borderRadius: 18,
            display: 'flex', gap: 12, alignItems: 'center',
          }}>
            <div style={{ fontSize: 24 }}>💬</div>
            <div style={{ flex: 1, fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.45 }}>
              Une question sur ton budget ? Demande au coach — réponse claire, pas de jargon.
            </div>
            <Icon.ChevR style={{ color: 'var(--ink-3)' }}/>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── COMPONENTS ───────────────────────────────────────────────────────────
function TipCardLarge({ tip, onAction }) {
  return (
    <div style={{
      padding: 20, borderRadius: 22,
      background: 'var(--grad-sun)', color: '#051018',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 38, height: 38, borderRadius: 12,
            background: 'rgba(5,16,24,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20,
          }}>{tip.icon}</div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.12em' }}>{tip.cat.toUpperCase()}</div>
        </div>
        {tip.gain && (
          <div style={{
            padding: '4px 9px', borderRadius: 6, fontSize: 11, fontWeight: 700,
            background: '#051018', color: '#8AFF96',
          }}>{tip.gain}</div>
        )}
      </div>
      <div style={{ fontSize: 19, fontWeight: 600, lineHeight: 1.25, marginBottom: 8 }}>{tip.title}</div>
      <div style={{ fontSize: 14, lineHeight: 1.5, opacity: 0.85 }}>{tip.body}</div>
      <button onClick={onAction} style={{
        marginTop: 14, padding: '10px 14px', borderRadius: 999,
        background: '#051018', color: '#F0FAFF', fontSize: 13, fontWeight: 600,
        display: 'inline-flex', alignItems: 'center', gap: 6,
      }}>
        {tip.cta} <Icon.Arrow style={{ width: 14, height: 14 }}/>
      </button>
    </div>
  );
}

function TipCardSmall({ tip, onAction }) {
  return (
    <div style={{
      minWidth: 250, flexShrink: 0, padding: 16, borderRadius: 18,
      background: 'linear-gradient(180deg, #142532 0%, #0E1C26 100%)',
      border: '1px solid rgba(121,243,255,0.15)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{
          width: 36, height: 36, borderRadius: 10,
          background: 'rgba(121,243,255,0.1)', border: '1px solid rgba(121,243,255,0.2)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
        }}>{tip.icon}</div>
        {tip.gain && (
          <div style={{
            padding: '3px 8px', borderRadius: 6, fontSize: 10, fontWeight: 700,
            background: 'var(--grad-sun)', color: '#051018',
          }}>{tip.gain}</div>
        )}
      </div>
      <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--cyan)', letterSpacing: '0.12em', marginBottom: 4 }}>{tip.cat.toUpperCase()}</div>
      <div style={{ fontSize: 14, fontWeight: 600, color: '#F0FAFF', lineHeight: 1.3, marginBottom: 6 }}>{tip.title}</div>
      <div style={{ fontSize: 12, color: 'var(--ink-2)', lineHeight: 1.45, marginBottom: 10,
        display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
      }}>{tip.body}</div>
      <button onClick={onAction} style={{ fontSize: 12, color: 'var(--cyan)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
        {tip.cta} <Icon.Arrow style={{ width: 12, height: 12 }}/>
      </button>
    </div>
  );
}

function ChallengeCard({ c, onClick }) {
  const pct = (c.progress / c.total) * 100;
  const done = c.progress === c.total;
  return (
    <button onClick={onClick} style={{
      textAlign: 'left',
      padding: 14, borderRadius: 18,
      background: done ? 'linear-gradient(180deg, rgba(138,255,150,0.12), rgba(138,255,150,0.04))' : 'linear-gradient(180deg, #142532, #0E1C26)',
      border: done ? '1px solid rgba(138,255,150,0.3)' : '1px solid rgba(255,255,255,0.06)',
      color: '#F0FAFF',
    }}>
      <div style={{
        width: 36, height: 36, borderRadius: 10,
        background: `${c.color}1a`, border: `1px solid ${c.color}40`,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, marginBottom: 10,
      }}>{c.ic}</div>
      <div style={{ fontSize: 13, fontWeight: 600, color: '#F0FAFF', lineHeight: 1.25, marginBottom: 4 }}>{c.title}</div>
      <div style={{ fontSize: 11, color: 'var(--ink-3)', marginBottom: 8 }}>{c.sub}</div>
      <div style={{
        height: 5, borderRadius: 999, background: 'rgba(255,255,255,0.06)',
        position: 'relative', overflow: 'hidden', marginBottom: 8,
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, bottom: 0,
          width: `${pct}%`, background: c.color, borderRadius: 999,
          boxShadow: `0 0 8px ${c.color}80`,
        }}/>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', fontSize: 11 }}>
        <span style={{ color: 'var(--ink-3)', fontWeight: 600 }}>{c.progress}/{c.total}</span>
        <span style={{ color: c.color, fontWeight: 700 }}>{c.gain}</span>
      </div>
    </button>
  );
}

function GuideCard({ g, onOpen }) {
  const palette = {
    cyan: 'linear-gradient(135deg, #79F3FF 0%, #4DBDD0 100%)',
    green: 'linear-gradient(135deg, #8AFF96 0%, #4DBE7A 100%)',
    purple: 'linear-gradient(135deg, #C5A3FF 0%, #8E5BD0 100%)',
    sun: 'linear-gradient(135deg, #FFD27A 0%, #FF9F4A 100%)',
    orange: 'linear-gradient(135deg, #FF9F4A 0%, #FF5C4D 100%)',
    rose: 'linear-gradient(135deg, #FFB7C5 0%, #FF7A98 100%)',
  };
  return (
    <button onClick={onOpen} style={{
      minWidth: 220, flexShrink: 0, padding: 18, borderRadius: 22,
      background: 'linear-gradient(180deg, #142532, #0E1C26)',
      border: '1px solid rgba(255,255,255,0.06)',
      textAlign: 'left', display: 'flex', flexDirection: 'column', gap: 10,
      height: 200,
    }}>
      <div style={{
        width: 56, height: 56, borderRadius: 18,
        background: palette[g.color], color: '#051018',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 28, boxShadow: '0 8px 22px rgba(0,0,0,0.3)',
      }}>{g.emoji}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 15, fontWeight: 600, color: '#F0FAFF', lineHeight: 1.25 }}>{g.title}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 4, lineHeight: 1.4 }}>{g.intro}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--cyan)', fontWeight: 600 }}>
        <span>📖 {g.read}</span>
        <span style={{ marginLeft: 'auto' }}>Lire →</span>
      </div>
    </button>
  );
}

function GoalCard({ g }) {
  const pct = (g.current / g.target) * 100;
  return (
    <div className="gb-card" style={{ padding: 18, marginBottom: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
        <div style={{
          width: 44, height: 44, borderRadius: 14,
          background: `${g.color}1a`, border: `1px solid ${g.color}40`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
        }}>{g.emoji}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#F0FAFF' }}>{g.title}</div>
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2 }}>Objectif {g.deadline}</div>
        </div>
        <div style={{ fontSize: 11, padding: '4px 8px', borderRadius: 6, background: `${g.color}1a`, color: g.color, fontWeight: 700 }}>
          {pct.toFixed(0)}%
        </div>
      </div>
      <div style={{
        height: 6, borderRadius: 999, background: 'rgba(255,255,255,0.06)',
        position: 'relative', overflow: 'hidden', marginBottom: 8,
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, bottom: 0,
          width: `${pct}%`, background: g.color, borderRadius: 999,
          boxShadow: `0 0 10px ${g.color}80`,
        }}/>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
        <span style={{ color: 'var(--ink-2)' }}>
          <span style={{ color: '#F0FAFF', fontWeight: 600 }}>{g.current}€</span>
          <span style={{ color: 'var(--ink-3)' }}> / {g.target}€</span>
        </span>
        <span style={{ color: g.color, fontWeight: 600 }}>+{(g.target - g.current) / 5}€ /mois suffit</span>
      </div>
    </div>
  );
}

// ── GUIDE READER ─────────────────────────────────────────────────────────
function GuideReader({ guide, onClose, onCta }) {
  const palette = {
    cyan: 'linear-gradient(135deg, #79F3FF 0%, #4DBDD0 100%)',
    green: 'linear-gradient(135deg, #8AFF96 0%, #4DBE7A 100%)',
    purple: 'linear-gradient(135deg, #C5A3FF 0%, #8E5BD0 100%)',
    sun: 'linear-gradient(135deg, #FFD27A 0%, #FF9F4A 100%)',
    orange: 'linear-gradient(135deg, #FF9F4A 0%, #FF5C4D 100%)',
    rose: 'linear-gradient(135deg, #FFB7C5 0%, #FF7A98 100%)',
  };
  const bg = palette[guide.color];

  return (
    <div className="screen" style={{
      position: 'absolute', inset: 0, zIndex: 70,
      background: 'var(--page-bg)',
      display: 'flex', flexDirection: 'column',
    }}>
      {/* hero */}
      <div style={{
        background: bg, padding: '60px 24px 26px',
        position: 'relative', overflow: 'hidden',
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: 60, left: 20, width: 40, height: 40, borderRadius: '50%',
          background: 'rgba(5,16,24,0.18)', color: '#051018',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon.Close/>
        </button>
        <div style={{ textAlign: 'center', paddingTop: 8 }}>
          <div style={{ fontSize: 64, lineHeight: 1, marginBottom: 16 }}>{guide.emoji}</div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.18em', color: '#051018', opacity: 0.7 }}>
            APPRENDS · {guide.read.toUpperCase()}
          </div>
          <h1 className="serif" style={{
            margin: '8px 0 0', fontSize: 36, fontWeight: 400, color: '#051018',
            letterSpacing: '-0.02em', lineHeight: 1.05,
          }}>{guide.title}</h1>
          <div style={{ fontSize: 14, color: '#051018', opacity: 0.75, marginTop: 8 }}>{guide.intro}</div>
        </div>
      </div>

      {/* content */}
      <div className="gb-scroll" style={{ flex: 1, padding: '28px 24px 30px' }}>
        {guide.sections.map((s, i) => (
          <div key={i} style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
              <div style={{
                width: 26, height: 26, borderRadius: 9,
                background: 'rgba(121,243,255,0.15)', color: 'var(--cyan)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 12, fontWeight: 700,
              }}>{i + 1}</div>
              <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600, color: '#F0FAFF', letterSpacing: '-0.01em' }}>
                {s.h}
              </h3>
            </div>
            <p style={{
              margin: 0, paddingLeft: 36, fontSize: 14, lineHeight: 1.6, color: 'var(--ink-2)',
              textWrap: 'pretty',
            }}>
              {s.p}
            </p>
          </div>
        ))}

        {/* end tag */}
        <div className="frost" style={{
          padding: '14px 18px', borderRadius: 16, marginTop: 8,
          display: 'flex', alignItems: 'center', gap: 12,
        }}>
          <div style={{ fontSize: 22 }}>✨</div>
          <div style={{ flex: 1, fontSize: 13, color: 'var(--ink-2)', lineHeight: 1.5 }}>
            Tu as fini ce guide. Tu débloques <strong style={{ color: 'var(--cyan)' }}>+10 points</strong> sur ta progression.
          </div>
        </div>

        <button className="gb-cta" style={{ marginTop: 18 }} onClick={() => onCta(guide.ctaAction)}>
          {guide.cta} <Icon.Arrow/>
        </button>
        <button className="gb-cta ghost" style={{ marginTop: 8 }} onClick={onClose}>
          Retour au coach
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { ScreenCoach, GuideReader, TIPS, GUIDES, CHALLENGES, GOALS });
