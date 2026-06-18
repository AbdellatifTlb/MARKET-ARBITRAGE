import './Badge.css';

interface BadgeProps {
  type: 'buy_now' | 'watch' | 'ignore';
}

export function Badge({ type }: BadgeProps) {
  const labels = {
    buy_now: '🟢 Acheter',
    watch: '🟡 Surveiller',
    ignore: '🔴 Éviter'
  };

  return (
    <span className={`badge badge-${type}`}>
      {labels[type]}
    </span>
  );
}
