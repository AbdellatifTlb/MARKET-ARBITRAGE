import type { Recommendation } from './recommendation';
import type { Seller } from './seller';

export interface CarOpportunity {
  id: string;
  brand: string;
  model: string;
  year: number;
  mileage_km: number;
  fuel_type: string;
  transmission: string;
  listing_count: number;
  price_value: number;
  median_price_value: number;
  market_gap_value: number;
  market_gap_pct: number;
  recommendation: Recommendation;
  liquidity_index_hours: number;
  location: string;
  source: string;
  imageUrl: string;
  seller: Seller;
  description: string;
}

export interface FilterCounts {
  all: number;
  buy_now: number;
  watch: number;
  ignore: number;
}

export type SortOption = 'gap_desc' | 'price_asc' | 'liquidity_asc';
