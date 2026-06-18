import { useMemo, useState, type MouseEvent } from 'react';
import type { CarOpportunity } from '../data/mockData';
import { getBrandLogo } from '../data/brands';
import { Badge } from './Badge';
import {
  ResponsiveContainer,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import './DetailModal.css';

interface Props {
  opportunity: CarOpportunity;
  onClose: () => void;
}

export function DetailModal({ opportunity: o, onClose }: Props) {
  const [registrationCost, setRegistrationCost] = useState(450);
  const [reconditioningCost, setReconditioningCost] = useState(550);
  const [transportCost, setTransportCost] = useState(280);
  const logoUrl = getBrandLogo(o.brand);

  const opportunityValue = o.market_gap_value <= 0 ? Math.abs(o.market_gap_value) : -o.market_gap_value;
  const totalFees = registrationCost + reconditioningCost + transportCost;
  const profitNet = opportunityValue - totalFees;

  const marketData = useMemo<Array<{ mileage: number; price: number; current?: boolean }>>(() => {
    const baseMedian = o.median_price_value;
    const baseKm = o.mileage_km;
    const spread = Math.max(2000, Math.abs(o.price_value - baseMedian) * 1.2);
    const points = Array.from({ length: 12 }, (_, index) => {
      const offset = (index - 5.5) * 1400;
      const yOffset = ((index - 5.5) ** 2 - 16) * (spread / 24);
      return {
        mileage: Math.max(5000, Math.round(baseKm + offset + (index % 2 ? 400 : -400))),
        price: Math.round(baseMedian + yOffset),
      };
    });
    return [
      ...points,
      { mileage: baseKm, price: o.price_value, current: true },
    ];
  }, [o]);

  const handleBackdropClick = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick} role="dialog" aria-modal="true">
      <div className="modal-panel glass-panel animate-fade-in">
        {/* ── Header Image ── */}
        <div className="modal-image-wrapper">
          <img src={o.imageUrl} alt={`${o.brand} ${o.model}`} className="modal-image" />
          <div className="modal-image-overlay">
            <button id="modal-close-btn" className="modal-close" onClick={onClose} aria-label="Fermer">✕</button>
            <div className="modal-header-content">
              <div className="modal-brand-row">
                <img
                  src={logoUrl}
                  alt={o.brand}
                  className="modal-brand-logo"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
                <div>
                  <h2 className="modal-title">{o.brand} {o.model}</h2>
                  <p className="modal-sub">{o.year} · {o.mileage_km.toLocaleString('fr-FR')} km · {o.fuel_type} · {o.transmission}</p>
                </div>
              </div>
              <Badge type={o.recommendation} />
            </div>
          </div>
        </div>

        <div className="modal-body">
          {/* ── Pricing Section ── */}
          <div className="modal-section">
            <h3 className="modal-section-title">Analyse de Prix</h3>
            <div className="modal-price-grid">
              <div className="price-block">
                <span className="price-block-label">Prix Annoncé</span>
                <span className="price-block-value">{o.price_value.toLocaleString('fr-FR')} €</span>
              </div>
              <div className="price-block">
                <span className="price-block-label">Prix Médian Marché</span>
                <span className="price-block-value muted">{o.median_price_value.toLocaleString('fr-FR')} €</span>
              </div>
              <div className={`price-block highlight ${o.market_gap_value < 0 ? 'positive' : 'negative'}`}>
                <span className="price-block-label">Écart de Prix</span>
                <span className="price-block-value">
                  {o.market_gap_value < 0 ? '' : '+'}{o.market_gap_value.toLocaleString('fr-FR')} €
                  <small> ({o.market_gap_pct.toFixed(1)}%)</small>
                </span>
              </div>
              {o.recommendation === 'buy_now' && (
                <div className="price-block profit">
                  <span className="price-block-label">Profit Net Estimé</span>
                  <span className="price-block-value">+{profitNet.toLocaleString('fr-FR')} €</span>
                  <small className="price-block-note">Après frais fixes estimés (500 €)</small>
                </div>
              )}
            </div>
          </div>

          <div className="modal-section">
            <div className="modal-section-header">
              <h3 className="modal-section-title">💰 Simulateur de Marge</h3>
              <span className="modal-tag">Frais carte grise, reconditionnement et transport</span>
            </div>
            <div className="simulation-grid">
              <div className="simulation-summary">
                <div className="simulation-summary-item">
                  <span>Total frais</span>
                  <strong>{totalFees.toLocaleString('fr-FR')} €</strong>
                </div>
                <div className="simulation-summary-item">
                  <span>Profit net simulé</span>
                  <strong className={profitNet >= 0 ? 'text-green' : 'text-red'}>
                    {profitNet >= 0 ? '+' : '-'}{Math.abs(profitNet).toLocaleString('fr-FR')} €
                  </strong>
                </div>
                <div className="simulation-summary-note">
                  Basé sur un écart marché de {opportunityValue.toLocaleString('fr-FR')} €.
                </div>
                <div className="simulation-legend">
                  <div>Cartes grise = frais administratifs / immatriculation</div>
                  <div>Reconditionnement = remise en état carrosserie et mécanique</div>
                  <div>Transport = logistique / rapatriement véhicule</div>
                </div>
              </div>

              <div className="slider-panel">
                <div className="slider-row">
                  <div className="slider-label-row">
                    <span>Frais carte grise</span>
                    <span>{registrationCost.toLocaleString('fr-FR')} €</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={800}
                    step={25}
                    value={registrationCost}
                    onChange={e => setRegistrationCost(Number(e.target.value))}
                    className="slider-input"
                  />
                </div>
                <div className="slider-row">
                  <div className="slider-label-row">
                    <span>Reconditionnement</span>
                    <span>{reconditioningCost.toLocaleString('fr-FR')} €</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={1500}
                    step={50}
                    value={reconditioningCost}
                    onChange={e => setReconditioningCost(Number(e.target.value))}
                    className="slider-input"
                  />
                </div>
                <div className="slider-row">
                  <div className="slider-label-row">
                    <span>Transport / Logistique</span>
                    <span>{transportCost.toLocaleString('fr-FR')} €</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={900}
                    step={25}
                    value={transportCost}
                    onChange={e => setTransportCost(Number(e.target.value))}
                    className="slider-input"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="modal-section">
            <div className="modal-section-header">
              <h3 className="modal-section-title">📈 Tendance marché</h3>
              <span className="modal-tag">Position de l'annonce vs distribution modèle</span>
            </div>
            <div className="chart-block">
              <ResponsiveContainer width="100%" height={260}>
                <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
                  <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.08)" />
                  <XAxis
                    type="number"
                    dataKey="mileage"
                    name="Kilométrage"
                    tickFormatter={value => `${Math.round(value / 1000)}k`}
                    stroke="var(--text-secondary)"
                    tick={{ fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    type="number"
                    dataKey="price"
                    name="Prix"
                    tickFormatter={value => `${Math.round(value / 1000)}k`}
                    stroke="var(--text-secondary)"
                    tick={{ fontSize: 12 }}
                    width={60}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    cursor={{ stroke: 'rgba(255,255,255,0.15)', strokeDasharray: '3 3' }}
                    formatter={(value) => typeof value === 'number' ? new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(value) : String(value)}
                    labelFormatter={(label) => typeof label === 'number' ? `Kilométrage : ${label.toLocaleString('fr-FR')} km` : String(label)}
                  />
                  <ReferenceLine x={o.mileage_km} stroke="var(--accent-secondary)" strokeDasharray="4 4" />
                  <ReferenceLine y={o.price_value} stroke="var(--accent-secondary)" strokeDasharray="4 4" />
                  <Scatter name="Marché" data={marketData.filter(point => !point.current)} fill="rgba(99,102,241,0.85)" />
                  <Scatter name="Annonce" data={marketData.filter(point => point.current)} fill="var(--status-buy-now)" />
                </ScatterChart>
              </ResponsiveContainer>
              <p className="chart-footnote">Les points représentent la distribution de prix approximative pour ce modèle, positionnant l'annonce par rapport au marché.</p>
            </div>
          </div>

          {/* ── Liquidité ── */}
          <div className="modal-section">
            <h3 className="modal-section-title">⚡ Indice de Liquidité</h3>
            <div className="liquidity-detail">
              <div className="liq-detail-value">
                {o.liquidity_index_hours < 48
                  ? `${o.liquidity_index_hours}h`
                  : `${Math.round(o.liquidity_index_hours / 24)} jours`}
              </div>
              <div className="liq-detail-bar-wrap">
                <div
                  className="liq-detail-bar"
                  style={{
                    width: `${Math.max(5, 100 - (o.liquidity_index_hours / 240) * 100)}%`,
                    background: o.liquidity_index_hours < 48
                      ? 'var(--status-buy-now)'
                      : o.liquidity_index_hours < 96
                      ? 'var(--status-watch)'
                      : 'var(--text-tertiary)'
                  }}
                />
              </div>
              <p className="liq-detail-text">
                Ce modèle disparaît des annonces en moyenne en{' '}
                <strong>{o.liquidity_index_hours < 48 ? `${o.liquidity_index_hours}h` : `${Math.round(o.liquidity_index_hours / 24)} jours`}</strong>.
                Basé sur <strong>{o.listing_count}</strong> annonces historiques (source : {o.source}).
              </p>
            </div>
          </div>

          {/* ── Description ── */}
          <div className="modal-section">
            <h3 className="modal-section-title">Description de l'annonce</h3>
            <p className="modal-description">{o.description}</p>
          </div>

          {/* ── Seller Info ── */}
          <div className="modal-section">
            <h3 className="modal-section-title">Contact Vendeur</h3>
            <div className="seller-card">
              <div className="seller-avatar">
                {o.seller.type === 'agency' ? '🏢' : '👤'}
              </div>
              <div className="seller-info">
                <div className="seller-name">
                  {o.seller.name}
                  <span className={`seller-type-badge ${o.seller.type}`}>
                    {o.seller.type === 'agency' ? 'Agence' : 'Particulier'}
                  </span>
                </div>
                <div className="seller-city">📍 {o.seller.city}</div>
                {o.seller.rating && (
                  <div className="seller-rating">
                    {'★'.repeat(Math.round(o.seller.rating))}{'☆'.repeat(5 - Math.round(o.seller.rating))}
                    <span className="rating-value">{o.seller.rating}/5</span>
                  </div>
                )}
              </div>
              <a
                href={`tel:${o.seller.phone.replace(/\s/g, '')}`}
                id={`call-seller-${o.id}`}
                className="btn btn-primary btn-call"
              >
                📞 {o.seller.phone}
              </a>
            </div>
          </div>

          {/* ── Source ── */}
          <div className="modal-footer-info">
            <span>Source : <strong>{o.source}</strong></span>
            <span>Localisation : <strong>{o.location}</strong></span>
            <span>Fuel : <strong>{o.fuel_type}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
}
