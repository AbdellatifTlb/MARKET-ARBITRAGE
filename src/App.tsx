import { useState, useMemo } from 'react';
import { mockOpportunities } from './data/mockData';
import type { Recommendation, CarOpportunity } from './data/mockData';
import { OpportunityCard } from './components/OpportunityCard';
import { FilterBar } from './components/FilterBar';
import { FranceMap } from './components/FranceMap';
import { Navigation } from './components/Navigation';
import { DetailModal } from './components/DetailModal';
import ChatWidget from './components/ChatWidget';
import './App.css';

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [activeFilter, setActiveFilter] = useState<Recommendation | 'all'>('all');
  const [activeFuel, setActiveFuel] = useState<'all' | 'Essence' | 'Diesel' | 'Hybride' | 'Électrique'>('all');
  const [mileageFilter, setMileageFilter] = useState<'all' | 'lt30' | '30-60' | '60-100' | 'gt100'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('gap_desc');
  const [selectedCar, setSelectedCar] = useState<CarOpportunity | null>(null);

  const counts = useMemo(() => ({
    all: mockOpportunities.length,
    buy_now: mockOpportunities.filter(o => o.recommendation === 'buy_now').length,
    watch: mockOpportunities.filter(o => o.recommendation === 'watch').length,
    ignore: mockOpportunities.filter(o => o.recommendation === 'ignore').length,
  }), []);

  const totalProfitPotential = useMemo(() =>
    mockOpportunities
      .filter(o => o.recommendation === 'buy_now')
      .reduce((acc, o) => acc + Math.abs(o.market_gap_value) - 500, 0)
  , []);

  const topLiquidity = useMemo(() =>
    [...mockOpportunities].sort((a, b) => a.liquidity_index_hours - b.liquidity_index_hours).slice(0, 5)
  , []);

  const filtered = useMemo(() => {
    let result = [...mockOpportunities];
    if (activeFilter !== 'all') result = result.filter(o => o.recommendation === activeFilter);
      if (activeFuel !== 'all') result = result.filter(o => o.fuel_type === activeFuel);
      if (mileageFilter === 'lt30') result = result.filter(o => o.mileage_km < 30000);
      if (mileageFilter === '30-60') result = result.filter(o => o.mileage_km >= 30000 && o.mileage_km <= 60000);
      if (mileageFilter === '60-100') result = result.filter(o => o.mileage_km > 60000 && o.mileage_km <= 100000);
      if (mileageFilter === 'gt100') result = result.filter(o => o.mileage_km > 100000);
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        result = result.filter(o => o.brand.toLowerCase().includes(q) || o.model.toLowerCase().includes(q));
      }
      result.sort((a, b) => {
        if (sortBy === 'gap_desc') return a.market_gap_pct - b.market_gap_pct;
        if (sortBy === 'price_asc') return a.price_value - b.price_value;
        if (sortBy === 'liquidity_asc') return a.liquidity_index_hours - b.liquidity_index_hours;
        return 0;
      });
      return result;
    }, [activeFilter, activeFuel, mileageFilter, searchQuery, sortBy]);

  return (
    <div className="app-layout">
      {/* ── Sidebar Navigation ── */}
      <Navigation activePage={activePage} onNavigate={setActivePage} />

      {/* ── Main Content ── */}
      <div className="app-main">

        {/* ── Page : Dashboard ── */}
        {activePage === 'dashboard' && (
          <section className="page animate-fade-in">
            <div className="page-header">
              <div>
                <h1 className="page-title">Tableau de Bord <span className="text-gradient">VO Intelligence</span></h1>
                <p className="page-sub">Vue globale du marché · Données actualisées en temps réel</p>
              </div>
              <div className="live-indicator">
                <span className="live-dot"></span>Scraping actif
              </div>
            </div>

            {/* KPIs */}
            <div className="dashboard-grid" style={{ marginBottom: '2rem' }}>
              <div className="glass-panel kpi-card">
                <h3 className="kpi-label">Opportunités Immédiates</h3>
                <div className="kpi-value" style={{ color: 'var(--status-buy-now)' }}>{counts.buy_now}</div>
                <p className="kpi-sub">Annonces à -20%+ sous le marché</p>
              </div>
              <div className="glass-panel kpi-card">
                <h3 className="kpi-label">Profit Potentiel Total</h3>
                <div className="kpi-value" style={{ color: 'var(--accent-secondary)' }}>
                  {totalProfitPotential.toLocaleString('fr-FR')} €
                </div>
                <p className="kpi-sub">Net estimé (frais 500€/véhicule déduits)</p>
              </div>
              <div className="glass-panel kpi-card">
                <h3 className="kpi-label">Annonces Analysées</h3>
                <div className="kpi-value">1 245</div>
                <p className="kpi-sub">Scraping 24h — Lacentrale / Leboncoin</p>
              </div>
              <div className="glass-panel kpi-card">
                <h3 className="kpi-label">Base Historique</h3>
                <div className="kpi-value" style={{ color: 'var(--text-secondary)' }}>462k</div>
                <p className="kpi-sub">Lignes DuckDB — market_union_v4CLEAN</p>
              </div>
            </div>

            {/* Map + Liquidity */}
            <div className="map-stats-grid">
              <FranceMap />
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 className="kpi-label" style={{ marginBottom: '1rem' }}>Top Modèles — Indice de Liquidité</h3>
                <div className="liquidity-table">
                  {topLiquidity.map(o => (
                    <div key={o.id} className="liquidity-row">
                      <span className="liq-car">{o.brand} {o.model}</span>
                      <div className="liq-bar-wrap">
                        <div className="liq-bar" style={{
                          width: `${Math.max(5, 100 - (o.liquidity_index_hours / 240) * 100)}%`,
                          background: o.liquidity_index_hours < 48 ? 'var(--status-buy-now)' : o.liquidity_index_hours < 96 ? 'var(--status-watch)' : 'var(--text-tertiary)'
                        }} />
                      </div>
                      <span className="liq-time">
                        {o.liquidity_index_hours < 48 ? `${o.liquidity_index_hours}h` : `${Math.round(o.liquidity_index_hours / 24)}j`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Page : Opportunités ── */}
        {activePage === 'opportunities' && (
          <section className="page animate-fade-in">
            <div className="page-header">
              <div>
                <h1 className="page-title">🎯 Flux d'<span className="text-gradient">Opportunités</span></h1>
                <p className="page-sub">Annonces détectées sous le prix médian — cliquez pour voir les détails et le contact vendeur</p>
              </div>
            </div>

            <FilterBar
              activeFilter={activeFilter}
              activeFuel={activeFuel}
              mileageFilter={mileageFilter}
              searchQuery={searchQuery}
              sortBy={sortBy}
              onFilterChange={setActiveFilter}
              onFuelChange={setActiveFuel}
              onMileageChange={setMileageFilter}
              onSearchChange={setSearchQuery}
              onSortChange={setSortBy}
              counts={counts}
            />

            <div style={{ marginBottom: '1rem', color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>
              {filtered.length} résultat{filtered.length > 1 ? 's' : ''}
            </div>

            {filtered.length > 0 ? (
              <div className="opportunities-list">
                {filtered.map((opp, i) => (
                  <div key={opp.id} style={{ animationDelay: `${i * 0.05}s` }}>
                    <OpportunityCard opportunity={opp} onClick={() => setSelectedCar(opp)} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty-state glass-panel">
                <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔍</div>
                <p>Aucun résultat pour cette recherche</p>
              </div>
            )}
          </section>
        )}

        {/* ── Page : Marché & Stats ── */}
        {activePage === 'market' && (
          <section className="page animate-fade-in">
            <div className="page-header">
              <div>
                <h1 className="page-title">📊 Analyse du <span className="text-gradient">Marché</span></h1>
                <p className="page-sub">Normes historiques DuckDB · 462 033 lignes analysées</p>
              </div>
            </div>

            <div className="stats-grid">
              {/* Par source */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 className="kpi-label" style={{ marginBottom: '1rem' }}>Répartition par Source</h3>
                {[
                  { source: 'Craigslist', count: 404000, pct: 87 },
                  { source: 'Fullgas', count: 30000, pct: 7 },
                  { source: 'Cold V3', count: 15000, pct: 3 },
                  { source: 'Cold V4', count: 13000, pct: 3 },
                ].map(s => (
                  <div key={s.source} className="liquidity-row" style={{ marginBottom: '0.75rem' }}>
                    <span className="liq-car">{s.source}</span>
                    <div className="liq-bar-wrap">
                      <div className="liq-bar" style={{ width: `${s.pct}%`, background: 'var(--accent-gradient)' }} />
                    </div>
                    <span className="liq-time">{(s.count / 1000).toFixed(0)}k</span>
                  </div>
                ))}
              </div>

              {/* Seuils de décision */}
              <div className="glass-panel" style={{ padding: '1.5rem' }}>
                <h3 className="kpi-label" style={{ marginBottom: '1rem' }}>Seuils de la Matrice de Décision</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                  {[
                    { label: '🟢 Buy Now', rule: 'Décote ≥ 20%', color: 'var(--status-buy-now)', count: counts.buy_now },
                    { label: '🟡 Watch', rule: 'Décote entre 8% et 20%', color: 'var(--status-watch)', count: counts.watch },
                    { label: '🔴 Ignore', rule: 'Décote < 8% ou prix surévalué', color: 'var(--status-ignore)', count: counts.ignore },
                  ].map(s => (
                    <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.75rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                      <div>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.label}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)', marginTop: '0.15rem' }}>{s.rule}</div>
                      </div>
                      <div style={{ fontSize: '1.5rem', fontWeight: 700, color: s.color }}>{s.count}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* ── Page : Alertes ── */}
        {activePage === 'alerts' && (
          <section className="page animate-fade-in">
            <div className="page-header">
              <div>
                <h1 className="page-title">🔔 Centre d'<span className="text-gradient">Alertes</span></h1>
                <p className="page-sub">Nouvelles opportunités détectées dans les dernières 24h</p>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {mockOpportunities.filter(o => o.recommendation === 'buy_now').map(o => (
                <div
                  key={o.id}
                  className="glass-panel alert-item"
                  onClick={() => { setSelectedCar(o); setActivePage('opportunities'); }}
                >
                  <div className="alert-icon">🚨</div>
                  <div className="alert-content">
                    <strong>{o.brand} {o.model} {o.year}</strong>
                    <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                      {' '}— {o.price_value.toLocaleString('fr-FR')} € affiché vs {o.median_price_value.toLocaleString('fr-FR')} € médian
                    </span>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-tertiary)', marginTop: '0.25rem' }}>
                      📍 {o.location} · ⚡ Part en {o.liquidity_index_hours}h · 📞 {o.seller.phone}
                    </div>
                  </div>
                  <div style={{ color: 'var(--status-buy-now)', fontWeight: 700, fontSize: '1.1rem', whiteSpace: 'nowrap' }}>
                    -{Math.abs(o.market_gap_pct).toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* ── Detail Modal ── */}
      {selectedCar && (
        <DetailModal opportunity={selectedCar} onClose={() => setSelectedCar(null)} />
      )}

      {/* ── Chat Widget ── */}
      <ChatWidget />
    </div>
  );
}

export default App;