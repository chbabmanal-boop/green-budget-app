// Matelas (safety buffer) modal
function MatelasSheet({ pct, setPct, available, onClose }) {
  const buffer = (available * pct) / 100;
  const libre = available - buffer;

  return (
    <div onClick={onClose} style={{
      position: 'absolute', inset: 0, zIndex: 60,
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
        {/* grabber */}
        <div style={{ width: 36, height: 4, borderRadius: 2, background: 'rgba(255,255,255,0.15)', margin: '0 auto 14px' }}/>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
          <span style={{ fontSize: 18 }}>🛟</span>
          <div style={{ fontSize: 11, color: 'var(--cyan)', fontWeight: 600, letterSpacing: '0.18em' }}>MATELAS DE SÉCURITÉ</div>
        </div>
        <h3 style={{ margin: '4px 0 6px', fontSize: 22, fontWeight: 500, color: '#F0FAFF', letterSpacing: '-0.02em' }}>
          Combien <span className="serif">mettre de côté</span> ce mois ?
        </h3>
        <p style={{ margin: '0 0 22px', fontSize: 13, color: 'var(--ink-3)', lineHeight: 1.5 }}>
          Une réserve pour les imprévus. Quand tu dépasses ton libre, on te prévient avant d'y toucher.
        </p>

        {/* Big % */}
        <div style={{ textAlign: 'center', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', color: '#F0FAFF' }}>
            <span style={{ fontSize: 72, fontWeight: 400, letterSpacing: '-0.04em', lineHeight: 1 }}>{pct}</span>
            <span className="serif" style={{ fontSize: 34 }}>%</span>
          </div>
        </div>

        {/* Slider */}
        <input type="range" min="0" max="30" step="1" value={pct}
          onChange={e => setPct(Number(e.target.value))}
          className="gb-slider"
        />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 11, color: 'var(--ink-4)' }}>
          <span>0%</span>
          <span style={{ color: 'var(--ink-3)' }}>15% recommandé</span>
          <span>30%</span>
        </div>

        {/* breakdown */}
        <div style={{
          marginTop: 22, padding: 18, borderRadius: 18,
          background: 'rgba(121,243,255,0.05)', border: '1px solid rgba(121,243,255,0.18)',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '4px 0' }}>
            <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>Disponible total</span>
            <span style={{ fontSize: 14, color: '#F0FAFF', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>{available.toFixed(2)}€</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '4px 0' }}>
            <span style={{ fontSize: 13, color: 'var(--ink-3)' }}>🛟 Réserve imprévus</span>
            <span style={{ fontSize: 14, color: 'var(--cyan)', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{buffer.toFixed(2)}€</span>
          </div>
          <div style={{ height: 1, background: 'rgba(121,243,255,0.15)', margin: '8px 0' }}/>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', padding: '4px 0' }}>
            <span style={{ fontSize: 14, color: '#F0FAFF', fontWeight: 600 }}>Libre à dépenser</span>
            <span style={{ fontSize: 20, color: '#8AFF96', fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{libre.toFixed(2)}€</span>
          </div>
        </div>

        <button className="gb-cta" style={{ marginTop: 18 }} onClick={onClose}>
          <Icon.Check/> Enregistrer
        </button>
      </div>
    </div>
  );
}

Object.assign(window, { MatelasSheet });
