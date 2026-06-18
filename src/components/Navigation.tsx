import './Navigation.css';

interface NavigationProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '⬡' },
  { id: 'opportunities', label: 'Opportunités', icon: '🎯' },
  { id: 'market', label: 'Marché & Stats', icon: '📊' },
  { id: 'alerts', label: 'Alertes', icon: '🔔', badge: 4 },
];

export function Navigation({ activePage, onNavigate }: NavigationProps) {
  return (
    <nav className="main-nav glass-panel">
      <div className="nav-logo">
        <div className="nav-logo-icon">▲</div>
        <div>
          <span className="nav-logo-title">Market Arbitrage</span>
          <span className="nav-logo-sub">VO Intelligence</span>
        </div>
      </div>

      <div className="nav-links">
        {NAV_ITEMS.map(item => (
          <button
            key={item.id}
            id={`nav-${item.id}`}
            className={`nav-item ${activePage === item.id ? 'nav-item-active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </button>
        ))}
      </div>

      <div className="nav-footer">
        <div className="nav-status">
          <span className="status-dot"></span>
          <span>Scraping actif · 1 245 annonces</span>
        </div>
        <div className="nav-version">v1.0 — DuckDB 462k lignes</div>
      </div>
    </nav>
  );
}
