// Notifications + Transaction detail sheets

const NOTIFICATIONS = [
  {
    id: 'n1', kind: 'warn', time: 'Il y a 2 h', read: false,
    icon: '⚠️', title: 'Loyer demain — 680€',
    body: 'Solde après prélèvement : 567,80€. Tu restes confortable, mais évite les grosses dépenses cette semaine.',
    cta: { label: 'Voir ma projection', screen: 'projection' },
  },
  {
    id: 'n2', kind: 'success', time: 'Ce matin', read: false,
    icon: '🌈', title: 'Matelas intact !',
    body: 'Ton matelas de 47€ n\'a pas été touché ce mois-ci. Tu peux le basculer en épargne.',
    cta: { label: 'Basculer en épargne', screen: 'matelas' },
  },
  {
    id: 'n3', kind: 'info', time: 'Hier', read: true,
    icon: '💡', title: 'Tip : Spotify',
    body: 'Ton abonnement est 30% au-dessus de la moyenne. Deezer Famille pourrait te faire économiser 60€/an.',
    cta: { label: 'Voir les alternatives', screen: 'deals' },
  },
  {
    id: 'n4', kind: 'info', time: 'Lundi', read: true,
    icon: '🎯', title: 'Défi terminé : Cuisine 5×',
    body: 'Tu as cuisiné 5 repas cette semaine. Économies estimées : +42€. Continue, tu progresses !',
    cta: { label: 'Voir mes défis', screen: 'coach' },
  },
  {
    id: 'n5', kind: 'success', time: 'Vendredi', read: true,
    icon: '💼', title: 'Salaire reçu — 2 150€',
    body: 'Acme SAS a versé ton salaire de mai. Ton solde est mis à jour.',
    cta: null,
  },
];

function NotificationsSheet({ onClose, onNav }) {
  const [items, setItems] = useState(NOTIFICATIONS);
  const unread = items.filter(n => !n.read).length;
  const markAll = () => setItems(items.map(n => ({ ...n, read: true })));

  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 80,
      background: 'rgba(5,16,21,0.65)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'flex-end',
      animation: 'fade 0.2s ease',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%', borderRadius: '28px 28px 0 0',
        background: 'linear-gradient(180deg, #0F2030 0%, #08161E 100%)',
        border: '1px solid rgba(121,243,255,0.15)', borderBottom: 'none',
        padding: '14px 0 32px', maxHeight: '85%',
        display: 'flex', flexDirection: 'column',
        animation: 'slideUp 0.3s cubic-bezier(0.22,1,0.36,1) both',
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.15)', margin: '0 auto 14px' }}/>

        <div style={{ padding: '0 22px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600, letterSpacing: '0.18em' }}>NOTIFICATIONS</div>
            <h3 style={{ margin: '6px 0 0', fontSize: 22, fontWeight: 500, color: '#F0FAFF', letterSpacing: '-0.02em' }}>
              {unread > 0 ? `${unread} nouvelle${unread > 1 ? 's' : ''}` : 'Tout est lu'}
            </h3>
          </div>
          {unread > 0 && (
            <button onClick={markAll} style={{
              fontSize: 12, color: 'var(--cyan)', fontWeight: 600,
              padding: '6px 12px', borderRadius: 999,
              background: 'rgba(121,243,255,0.08)', border: '1px solid rgba(121,243,255,0.2)',
            }}>Tout marquer lu</button>
          )}
        </div>

        <div className="gb-scroll" style={{ flex: 1, padding: '0 16px' }}>
          {items.map((n, i) => {
            const accent = { warn: '#FFC56B', success: '#8AFF96', info: 'var(--cyan)', danger: '#FF7A6B' }[n.kind];
            return (
              <button key={n.id} onClick={() => {
                setItems(items.map(x => x.id === n.id ? { ...x, read: true } : x));
                if (n.cta) {
                  onClose();
                  onNav(n.cta.screen);
                }
              }} style={{
                width: '100%', display: 'flex', alignItems: 'flex-start', gap: 12,
                padding: '14px 12px', borderRadius: 16, marginBottom: 6, textAlign: 'left',
                background: n.read ? 'transparent' : 'rgba(121,243,255,0.04)',
                border: n.read ? '1px solid transparent' : '1px solid rgba(121,243,255,0.15)',
              }}>
                <div style={{
                  width: 38, height: 38, borderRadius: 12, flexShrink: 0,
                  background: `${accent}1a`, border: `1px solid ${accent}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18,
                }}>{n.icon}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#F0FAFF' }}>{n.title}</div>
                    <div style={{ fontSize: 11, color: 'var(--ink-3)', flexShrink: 0 }}>{n.time}</div>
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 3, lineHeight: 1.45 }}>{n.body}</div>
                  {n.cta && (
                    <div style={{
                      marginTop: 6, fontSize: 12, fontWeight: 600, color: accent,
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                    }}>
                      {n.cta.label} →
                    </div>
                  )}
                </div>
                {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: accent, flexShrink: 0, marginTop: 6 }}/>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ──────────────────────────────────────────────────────────
// Transaction detail sheet
// ──────────────────────────────────────────────────────────
function TransactionDetail({ tx, onClose, onNav }) {
  if (!tx) return null;
  const isIncome = tx.a > 0;
  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 80,
      background: 'rgba(5,16,21,0.65)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'flex-end',
      animation: 'fade 0.2s ease',
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%', borderRadius: '28px 28px 0 0',
        background: 'linear-gradient(180deg, #0F2030 0%, #08161E 100%)',
        border: '1px solid rgba(121,243,255,0.15)', borderBottom: 'none',
        padding: '14px 22px 32px',
        animation: 'slideUp 0.3s cubic-bezier(0.22,1,0.36,1) both',
      }}>
        <div style={{ width: 36, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.15)', margin: '0 auto 14px' }}/>

        {/* hero */}
        <div style={{ textAlign: 'center', padding: '8px 0 18px' }}>
          <div style={{
            width: 64, height: 64, borderRadius: 20,
            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 32, margin: '0 auto 12px',
          }}>{tx.ic}</div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)', letterSpacing: '0.15em', fontWeight: 600 }}>{tx.s.toUpperCase()}</div>
          <div className="serif" style={{ marginTop: 4, fontSize: 28, color: '#F0FAFF', letterSpacing: '-0.02em' }}>
            {tx.t}
          </div>
          <div style={{
            marginTop: 12, display: 'flex', alignItems: 'baseline', justifyContent: 'center',
            color: isIncome ? '#8AFF96' : '#F0FAFF',
          }}>
            <span style={{ fontSize: 44, fontWeight: 400, letterSpacing: '-0.04em', lineHeight: 1 }}>
              {isIncome ? '+' : ''}{Math.floor(Math.abs(tx.a))}
            </span>
            <span className="serif" style={{ fontSize: 24 }}>,{String(Math.round((Math.abs(tx.a) % 1) * 100)).padStart(2, '0')}€</span>
          </div>
        </div>

        {/* meta */}
        <div className="gb-card" style={{ padding: 16, marginBottom: 12 }}>
          <DetailRow label="Date prévue" val={tx.d}/>
          <DetailRow label="Type" val={tx.s}/>
          <DetailRow label="Catégorie" val={tx.cat || 'Charge récurrente'}/>
          <DetailRow label="Statut" val={isIncome ? 'À recevoir' : 'À débiter'} color={isIncome ? '#8AFF96' : 'var(--ink-2)'}/>
        </div>

        {/* deal callout */}
        {tx.deal && (
          <div style={{
            padding: '14px 16px', borderRadius: 16, marginBottom: 12,
            background: 'var(--grad-sun)', color: '#051018',
            display: 'flex', alignItems: 'center', gap: 12,
          }}>
            <div style={{ fontSize: 24 }}>💡</div>
            <div style={{ flex: 1, fontSize: 13, fontWeight: 500, lineHeight: 1.4 }}>
              Alternative : {typeof tx.deal === 'string' ? tx.deal : `économie de ${tx.deal}`} disponible.
            </div>
            <button onClick={() => { onClose(); onNav('deals'); }} style={{
              padding: '6px 12px', borderRadius: 999, background: '#051018',
              color: '#F0FAFF', fontSize: 12, fontWeight: 600, flexShrink: 0,
            }}>Voir</button>
          </div>
        )}

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="gb-cta ghost" style={{ flex: 1 }} onClick={onClose}>Fermer</button>
          {!isIncome && (
            <button className="gb-cta" style={{ flex: 1.4 }} onClick={() => { onClose(); onNav('projection'); }}>
              <Icon.Calendar/> Voir dans le mois
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function DetailRow({ label, val, color }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '8px 0',
      borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
      <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>{label}</span>
      <span style={{ fontSize: 14, color: color || '#F0FAFF', fontWeight: 500 }}>{val}</span>
    </div>
  );
}

Object.assign(window, { NotificationsSheet, TransactionDetail, NOTIFICATIONS });
