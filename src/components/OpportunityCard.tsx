import type { CarOpportunity } from '../data/mockData';
import { getBrandLogo } from '../data/brands';
import { Badge } from './Badge';
import './OpportunityCard.css';

interface Props {
  opportunity: CarOpportunity;
  onClick: () => void;
}

export function OpportunityCard({ opportunity: o, onClick }: Props) {
  const isUnderMarket = o.market_gap_value < 0;
  const logoUrl = getBrandLogo(o.brand);

  return (
    <div
      className="glass-panel opportunity-card hover-lift animate-fade-in"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
    >
      {/* ── Image ── */}
      <div className="card-image-wrapper">
        <img
          src={o.imageUrl}
          alt={`${o.brand} ${o.model}`}
          className="card-image"
          loading="lazy"
        />
        <div className="card-badge-container">
          <Badge type={o.recommendation} />
        </div>
        {/* Brand Logo overlay */}
        <div className="card-brand-logo-wrapper">
          <img
            src={logoUrl}
            alt={o.brand}
            className="card-brand-logo"
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
        </div>
      </div>

      {/* ── Content ── */}
      <div className="card-content">
        {/* Title row */}
        <div className="card-header">
          <div>
            <h3 className="car-title">{o.brand} {o.model}</h3>
            <p className="car-subtitle">
              {o.year} · {o.mileage_km.toLocaleString('fr-FR')} km · {o.fuel_type}
            </p>
          </div>
          <div className="price-tag">
            {o.price_value.toLocaleString('fr-FR')} €
          </div>
        </div>

        {/* Metrics */}
        <div className="metrics-grid">
          <div className="metric-item">
            <span className="metric-label">Prix Médian</span>
            <span className="metric-value">{o.median_price_value.toLocaleString('fr-FR')} €</span>
          </div>
          <div className="metric-item">
            <span className="metric-label">Écart</span>
            <span className={`metric-value ${isUnderMarket ? 'text-green' : 'text-red'}`}>
              {isUnderMarket ? '-' : '+'}{Math.abs(o.market_gap_value).toLocaleString('fr-FR')} €
              <small style={{ fontSize: '0.7rem', marginLeft: '0.25rem' }}>
                ({Math.abs(o.market_gap_pct).toFixed(1)}%)
              </small>
            </span>
          </div>
          <div className="metric-item highlight">
            <span className="metric-label">Indice Liquidité</span>
            <span className="metric-value text-gradient">
              ⚡ {o.liquidity_index_hours < 48
                ? `${o.liquidity_index_hours}h`
                : `${Math.round(o.liquidity_index_hours / 24)} jours`}
            </span>
          </div>
        </div>

        {/* Seller Preview */}
        <div className="card-seller-preview">
          <span className={`seller-dot ${o.seller.type}`}></span>
          <span className="seller-preview-name">{o.seller.name}</span>
          <span className="seller-preview-phone">{o.seller.phone}</span>
        </div>

        {/* Footer */}
        <div className="card-footer">
          <div className="confidence-indicator">
            <span className="dot"></span>
            {o.listing_count} annonces · {o.source}
          </div>
          <button
            className="card-detail-btn"
            onClick={(e) => { e.stopPropagation(); onClick(); }}
          >
            Voir détails →
          </button>
        </div>
      </div>
    </div>
  );
}
