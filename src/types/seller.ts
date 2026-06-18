export type SellerType = 'agency' | 'private';

export interface Seller {
  name: string;
  type: SellerType;
  phone: string;
  city: string;
  rating?: number;
}

export const SELLER_TYPE_LABELS: Record<SellerType, string> = {
  agency: 'Professionnel',
  private: 'Particulier',
};
