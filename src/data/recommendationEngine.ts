import type { CarOpportunity } from './mockData';
import { mockOpportunities } from './mockData';

export interface UserPreferences {
  budget_min: number;
  budget_max: number;
  fuel_type?: string[];
  consumption_max?: number;
  power_min?: number;
  priority?: 'eco' | 'sport' | 'comfort' | 'balanced';
}

export function recommendCars(preferences: UserPreferences): CarOpportunity[] {
  let results = [...mockOpportunities];

  // Filter by budget
  results = results.filter(car => 
    car.price_value >= preferences.budget_min && 
    car.price_value <= preferences.budget_max
  );

  // Filter by fuel type
  if (preferences.fuel_type && preferences.fuel_type.length > 0) {
    results = results.filter(car => preferences.fuel_type!.includes(car.fuel_type));
  }

  // Filter by consumption
  if (preferences.consumption_max) {
    results = results.filter(car => car.fuel_consumption_l100km <= preferences.consumption_max!);
  }

  // Filter by power
  if (preferences.power_min) {
    results = results.filter(car => car.power_hp >= preferences.power_min!);
  }

  // Sort by priority
  if (preferences.priority === 'eco') {
    results.sort((a, b) => a.fuel_consumption_l100km - b.fuel_consumption_l100km);
  } else if (preferences.priority === 'sport') {
    results.sort((a, b) => b.power_hp - a.power_hp);
  } else if (preferences.priority === 'comfort') {
    results.sort((a, b) => b.max_speed - a.max_speed);
  } else {
    // balanced: sort by market_gap_pct (best deals first)
    results.sort((a, b) => a.market_gap_pct - b.market_gap_pct);
  }

  return results.slice(0, 5); // Return top 5 matches
}

export function getCarSummary(car: CarOpportunity): string {
  return `💰 ${car.brand} ${car.model} (${car.year})
  💵 Prix: ${car.price_value.toLocaleString('fr-FR')}€
  ⛽ Consommation: ${car.fuel_consumption_l100km}L/100km
  🏎️ Puissance: ${car.power_hp}ch
  0-100: ${car.acceleration_0_100}s
  Statut: ${car.recommendation === 'buy_now' ? '🟢 Bon Deal' : car.recommendation === 'watch' ? '🟡 À surveiller' : '🔴 À éviter'}
  Location: ${car.location}`;
}
