export type Recommendation = 'buy_now' | 'watch' | 'ignore';

type Seller = {
  type: 'agency' | 'private';
  name: string;
  phone: string;
  city: string;
  rating?: number;
};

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

export const mockOpportunities: CarOpportunity[] = [
  {
    id: "1",
    brand: "Toyota",
    model: "Camry",
    year: 2019,
    mileage_km: 64000,
    fuel_type: "Hybride",
    transmission: "Automatique",
    listing_count: 312,
    price_value: 13337,
    median_price_value: 17500,
    market_gap_value: -4163,
    market_gap_pct: -23.8,
    recommendation: 'buy_now',
    liquidity_index_hours: 24,
    location: "Lyon",
    source: "Leboncoin",
    seller: {
      type: 'agency',
      name: 'Auto Lyon Prestige',
      phone: '04 72 00 11 22',
      city: 'Lyon',
      rating: 4.7,
    },
    description: "Berline hybride 2019 en excellent état, carnet d'entretien complet, première main. Contrôle technique OK.",
    imageUrl: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "2",
    brand: "Ford",
    model: "F-150",
    year: 2018,
    mileage_km: 88000,
    fuel_type: "Diesel",
    transmission: "Automatique",
    listing_count: 540,
    price_value: 22337,
    median_price_value: 29000,
    market_gap_value: -6663,
    market_gap_pct: -22.97,
    recommendation: 'buy_now',
    liquidity_index_hours: 36,
    location: "Marseille",
    source: "Lacentrale",
    seller: {
      type: 'private',
      name: 'Patrick',
      phone: '06 14 58 22 90',
      city: 'Marseille',
      rating: 4.1,
    },
    description: "Pick-up américain F-150, très propre, pneumatiques récents, prêt pour export ou revente nationale.",
    imageUrl: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "3",
    brand: "Kia",
    model: "Niro",
    year: 2021,
    mileage_km: 32000,
    fuel_type: "Hybride",
    transmission: "Automatique",
    listing_count: 85,
    price_value: 15900,
    median_price_value: 20500,
    market_gap_value: -4600,
    market_gap_pct: -22.4,
    recommendation: 'buy_now',
    liquidity_index_hours: 24,
    location: "Lyon",
    source: "Leboncoin",
    seller: {
      type: 'agency',
      name: 'Lyon Auto Market',
      phone: '04 78 45 33 10',
      city: 'Lyon',
      rating: 4.4,
    },
    description: "SUV urbain hybride, faible kilométrage, historique limpide et frais d'entretien maîtrisés.",
    imageUrl: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "4",
    brand: "Jeep",
    model: "Renegade",
    year: 2020,
    mileage_km: 45000,
    fuel_type: "Essence",
    transmission: "Manuelle",
    listing_count: 120,
    price_value: 14200,
    median_price_value: 18000,
    market_gap_value: -3800,
    market_gap_pct: -21.1,
    recommendation: 'buy_now',
    liquidity_index_hours: 36,
    location: "Marseille",
    source: "Lacentrale",
    seller: {
      type: 'private',
      name: 'Claire',
      phone: '06 98 11 44 55',
      city: 'Marseille',
      rating: 4.2,
    },
    description: "Renegade essence avec équipement complet, idéal première voiture ou véhicule de courtage.",
    imageUrl: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "5",
    brand: "Audi",
    model: "A3",
    year: 2019,
    mileage_km: 55000,
    fuel_type: "Diesel",
    transmission: "Manuelle",
    listing_count: 250,
    price_value: 20000,
    median_price_value: 23500,
    market_gap_value: -3500,
    market_gap_pct: -14.9,
    recommendation: 'watch',
    liquidity_index_hours: 72,
    location: "Paris",
    source: "Autoscout24",
    seller: {
      type: 'agency',
      name: 'Paris Premium Auto',
      phone: '01 45 67 90 23',
      city: 'Paris',
      rating: 4.8,
    },
    description: "Compacte premium, historique constructeur, peinture et intérieur très soignés.",
    imageUrl: "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=400&q=80"
  },
  {
    id: "6",
    brand: "Renault",
    model: "Clio",
    year: 2022,
    mileage_km: 15000,
    fuel_type: "Essence",
    transmission: "Manuelle",
    listing_count: 500,
    price_value: 14800,
    median_price_value: 15000,
    market_gap_value: -200,
    market_gap_pct: -1.3,
    recommendation: 'ignore',
    liquidity_index_hours: 144,
    location: "Lille",
    source: "Leboncoin",
    seller: {
      type: 'agency',
      name: 'Lille Auto Pro',
      phone: '03 20 55 44 33',
      city: 'Lille',
      rating: 4.5,
    },
    description: "Clio récente, peinture originelle, idéale flotte urbaine ou reprise de stock.",
    imageUrl: "https://images.unsplash.com/photo-1624649174577-ab1781b0a880?auto=format&fit=crop&w=400&q=80"
  }
];