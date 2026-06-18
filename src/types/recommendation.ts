export type Recommendation = 'buy_now' | 'watch' | 'ignore';

export const RECOMMENDATION_LABELS: Record<Recommendation, string> = {
  buy_now: 'Acheter',
  watch: 'Surveiller',
  ignore: 'Éviter',
};
