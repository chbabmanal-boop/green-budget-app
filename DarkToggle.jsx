export default function DarkToggle({ dark, setDark }) {
  return (
    <div className="dark-toggle" onClick={() => setDark(p => !p)}>
      <span>{dark ? '☀️ Clair' : '🌙 Sombre'}</span>
      <div className={`toggle-pill${dark ? ' on' : ''}`}>
        <div className="toggle-dot" />
      </div>
    </div>
  );
}
