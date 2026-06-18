import type { CarBrand } from '../types';

export const CAR_BRANDS: CarBrand[] = [
  { id: 'toyota', name: 'Toyota', logoPath: '/brands/toyota.svg', country: 'JP' },
  { id: 'ford', name: 'Ford', logoPath: '/brands/ford.svg', country: 'US' },
  { id: 'honda', name: 'Honda', logoPath: '/brands/honda.svg', country: 'JP' },
  { id: 'chevrolet', name: 'Chevrolet', logoPath: '/brands/chevrolet.svg', country: 'US' },
  { id: 'hyundai', name: 'Hyundai', logoPath: '/brands/hyundai.svg', country: 'KR' },
  { id: 'nissan', name: 'Nissan', logoPath: '/brands/nissan.svg', country: 'JP' },
  { id: 'kia', name: 'Kia', logoPath: '/brands/kia.svg', country: 'KR' },
  { id: 'jeep', name: 'Jeep', logoPath: '/brands/jeep.svg', country: 'US' },
  { id: 'audi', name: 'Audi', logoPath: '/brands/audi.svg', country: 'DE' },
  { id: 'suzuki', name: 'Suzuki', logoPath: '/brands/suzuki.svg', country: 'JP' },
  { id: 'renault', name: 'Renault', logoPath: '/brands/renault.svg', country: 'FR' },
  { id: 'peugeot', name: 'Peugeot', logoPath: '/brands/peugeot.svg', country: 'FR' },
];

const brandMap = new Map(CAR_BRANDS.map(b => [b.id, b]));

export function getBrand(brandName: string): CarBrand | undefined {
  const key = brandName.toLowerCase().replace(/\s+/g, '-');
  return brandMap.get(key);
}

export function getBrandLogo(brandName: string): string {
  return getBrand(brandName)?.logoPath
    ?? `https://ui-avatars.com/api/?name=${encodeURIComponent(brandName)}&background=6366f1&color=fff&size=64`;
}
