import type { Seller } from '../types';
import { SELLER_TYPE_LABELS } from '../types';
import './SellerInfo.css';

interface Props {
  seller: Seller;
  compact?: boolean;
}

function formatPhone(phone: string): string {
  return phone.replace(/\s/g, '');
}

export function SellerInfo({ seller, compact = false }: Props) {
  const telHref = `tel:${formatPhone(seller.phone)}`;

  if (compact) {
    return (
      <div className="seller-info seller-info--compact">
        <a href={telHref} className="seller-phone-link">
          <span className="phone-icon">📞</span>
          {seller.phone}
        </a>
      </div>
    );
  }

  return (
    <div className="seller-info">
      <div className="seller-header">
        <div className="seller-avatar">
          {seller.type === 'agency' ? '🏢' : '👤'}
        </div>
        <div className="seller-details">
          <span className="seller-name">{seller.name}</span>
          <span className="seller-meta">
            <span className={`seller-type seller-type--${seller.type}`}>
              {SELLER_TYPE_LABELS[seller.type]}
            </span>
            {seller.rating !== undefined && (
              <span className="seller-rating">★ {seller.rating.toFixed(1)}</span>
            )}
            <span className="seller-city">{seller.city}</span>
          </span>
        </div>
      </div>
      <a href={telHref} className="seller-phone-btn">
        <span className="phone-icon">📞</span>
        <span className="phone-number">{seller.phone}</span>
        <span className="phone-cta">Appeler</span>
      </a>
    </div>
  );
}
