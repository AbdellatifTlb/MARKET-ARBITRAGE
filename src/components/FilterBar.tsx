import type { Recommendation } from '../types';
import './FilterBar.css';

interface Props {
  activeFilter: Recommendation | 'all';
  activeFuel: 'all' | 'Essence' | 'Diesel' | 'Hybride' | 'Électrique';
  mileageFilter: 'all' | 'lt30' | '30-60' | '60-100' | 'gt100';
  searchQuery: string;
  sortBy: string;
  onFilterChange: (f: Recommendation | 'all') => void;
  onFuelChange: (fuel: 'all' | 'Essence' | 'Diesel' | 'Hybride' | 'Électrique') => void;
  onMileageChange: (range: 'all' | 'lt30' | '30-60' | '60-100' | 'gt100') => void;
  onSearchChange: (q: string) => void;
  onSortChange: (s: string) => void;
  counts: Record<string, number>;
}

const FILTERS: Array<{ value: Recommendation | 'all'; label: string }> = [
  { value: 'all', label: '🔍 Toutes' },
  { value: 'buy_now', label: '🟢 Acheter' },
  { value: 'watch', label: '🟡 Surveiller' },
  { value: 'ignore', label: '🔴 Éviter' },
];

const SORTS = [
  { value: 'gap_desc', label: 'Meilleure décote' },
  { value: 'price_asc', label: 'Prix croissant' },
  { value: 'liquidity_asc', label: 'Liquidité (urgent)' },
];

const FUEL_OPTIONS = [
  { value: 'all', label: 'Toutes motorisations' },
  { value: 'Électrique', label: 'Électrique' },
  { value: 'Hybride', label: 'Hybride' },
  { value: 'Essence', label: 'Essence' },
  { value: 'Diesel', label: 'Diesel' },
] as const;

const MILEAGE_OPTIONS = [
  { value: 'all', label: 'Tous kilométrages' },
  { value: 'lt30', label: '< 30k km' },
  { value: '30-60', label: '30-60k km' },
  { value: '60-100', label: '60-100k km' },
  { value: 'gt100', label: '> 100k km' },
] as const;

export function FilterBar({ activeFilter, activeFuel, mileageFilter, searchQuery, sortBy, onFilterChange, onFuelChange, onMileageChange, onSearchChange, onSortChange, counts }: Props) {
  return (
    <div className="filterbar glass-panel">
      <div className="filterbar-search">
        <span className="search-icon">⌕</span>
        <input
          id="search-input"
          type="text"
          placeholder="Rechercher une marque ou un modèle..."
          value={searchQuery}
          onChange={e => onSearchChange(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filterbar-pills">
        {FILTERS.map(f => (
          <button
            key={f.value}
            id={`filter-${f.value}`}
            className={`pill ${activeFilter === f.value ? 'pill-active' : ''}`}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
            <span className="pill-count">{counts[f.value] ?? 0}</span>
          </button>
        ))}
      </div>

      <div className="filterbar-advanced">
        <div className="filterbar-field">
          <label htmlFor="fuel-select">Motorisation</label>
          <select
            id="fuel-select"
            value={activeFuel}
            onChange={e => onFuelChange(e.target.value as any)}
            className="sort-select"
          >
            {FUEL_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
        <div className="filterbar-field">
          <label htmlFor="mileage-select">Kilométrage</label>
          <select
            id="mileage-select"
            value={mileageFilter}
            onChange={e => onMileageChange(e.target.value as any)}
            className="sort-select"
          >
            {MILEAGE_OPTIONS.map(option => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="filterbar-sort">
        <label htmlFor="sort-select" className="sort-label">Trier par</label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={e => onSortChange(e.target.value)}
          className="sort-select"
        >
          {SORTS.map(s => (
            <option key={s.value} value={s.value}>{s.label}</option>
          ))}
        </select>
      </div>
    </div>
  );
}
