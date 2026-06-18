import { useState } from 'react';
import { getBrandLogo } from '../data/brands';
import './BrandLogo.css';

interface Props {
  brand: string;
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
}

export function BrandLogo({ brand, size = 'md', showName = false }: Props) {
  const [error, setError] = useState(false);
  const logoSrc = error
    ? `https://ui-avatars.com/api/?name=${encodeURIComponent(brand)}&background=6366f1&color=fff&size=64`
    : getBrandLogo(brand);

  return (
    <div className={`brand-logo brand-logo--${size}`} title={brand}>
      <img
        src={logoSrc}
        alt={`Logo ${brand}`}
        className="brand-logo__img"
        onError={() => setError(true)}
      />
      {showName && <span className="brand-logo__name">{brand}</span>}
    </div>
  );
}
