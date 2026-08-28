// Toast system — global lightweight notifications
const { createContext: createCtx, useContext: useCtx, useState: useStateT, useCallback: useCb } = React;

const ToastCtx = createCtx(null);

function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const push = useCb((toast) => {
    const id = `tst-${Date.now()}-${Math.random()}`;
    const full = { id, kind: 'info', duration: 3000, ...toast };
    setToasts(t => [...t, full]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), full.duration);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <ToastViewport toasts={toasts}/>
    </ToastCtx.Provider>
  );
}

function ToastViewport({ toasts }) {
  return (
    <div style={{
      position: 'absolute', top: 60, left: 12, right: 12, zIndex: 200,
      display: 'flex', flexDirection: 'column', gap: 8,
      pointerEvents: 'none',
    }}>
      {toasts.map(t => <ToastItem key={t.id} t={t}/>)}
    </div>
  );
}

function ToastItem({ t }) {
  const kindStyles = {
    info:    { bg: 'linear-gradient(180deg, #142532, #0E1C26)', border: 'rgba(121,243,255,0.35)', accent: 'var(--cyan)', icon: 'ℹ' },
    success: { bg: 'linear-gradient(180deg, #0C2820, #0A1E18)', border: 'rgba(138,255,150,0.4)',  accent: '#8AFF96', icon: '✓' },
    warn:    { bg: 'linear-gradient(180deg, #2A1E0C, #1E1505)', border: 'rgba(255,197,107,0.4)',  accent: '#FFC56B', icon: '⚠' },
    danger:  { bg: 'linear-gradient(180deg, #2A0E0E, #1E0606)', border: 'rgba(255,122,107,0.4)',  accent: '#FF7A6B', icon: '✕' },
  };
  const s = kindStyles[t.kind] || kindStyles.info;
  return (
    <div style={{
      padding: '12px 16px', borderRadius: 16,
      background: s.bg, border: `1px solid ${s.border}`,
      display: 'flex', alignItems: 'center', gap: 12,
      pointerEvents: 'auto',
      animation: 'slideUp 0.3s cubic-bezier(0.22,1,0.36,1) both',
      boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
    }}>
      <div style={{
        width: 28, height: 28, borderRadius: '50%',
        background: `${s.accent}25`, color: s.accent,
        display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14,
      }}>{s.icon}</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 14, fontWeight: 600, color: '#F0FAFF' }}>{t.title}</div>
        {t.body && <div style={{ fontSize: 12, color: 'var(--ink-2)', marginTop: 2 }}>{t.body}</div>}
      </div>
    </div>
  );
}

function useToast() {
  const push = useCtx(ToastCtx);
  return push || (() => {});
}

Object.assign(window, { ToastProvider, useToast });
