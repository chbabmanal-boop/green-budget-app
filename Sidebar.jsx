import DarkToggle from './DarkToggle.jsx';

const TOP_NAV = [
  { id: 'dashboard',    icon: '📊', label: 'Dashboard'    },
  { id: 'transactions', icon: '📋', label: 'Transactions'  },
  { id: 'charges',      icon: '🔄', label: 'Charges'       },
  { id: 'matelas',      icon: '🛡️', label: 'Matelas'       },
  { id: 'deals',        icon: '🏷️', label: 'Deals'         },
];

const BOT_NAV = [
  { id: 'decide',     icon: '🤔', label: 'Décision'    },
  { id: 'projection', icon: '📈', label: 'Projection'  },
  { id: 'coach',      icon: '🤖', label: 'Coach IA'    },
  { id: 'settings',   icon: '⚙️', label: 'Paramètres'  },
];

export default function Sidebar({ page, setPage, dark, setDark }) {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-leaf" />
        <span>Green Budjet</span>
      </div>

      {TOP_NAV.map(item => (
        <div
          key={item.id}
          className={`nav-item${page === item.id ? ' active' : ''}`}
          onClick={() => setPage(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span>{item.label}</span>
        </div>
      ))}

      <div className="nav-sep" />

      {BOT_NAV.map(item => (
        <div
          key={item.id}
          className={`nav-item${page === item.id ? ' active' : ''}`}
          onClick={() => setPage(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span>{item.label}</span>
        </div>
      ))}

      <DarkToggle dark={dark} setDark={setDark} />
    </div>
  );
}
