import './FranceMap.css';

// Données fictives de régions avec les coordonnées SVG approximatives
const REGIONS = [
  { id: 'paris', name: 'Paris', x: 295, y: 168, count: 4, type: 'buy_now' },
  { id: 'lyon', name: 'Lyon', x: 320, y: 310, count: 2, type: 'buy_now' },
  { id: 'marseille', name: 'Marseille', x: 315, y: 395, count: 3, type: 'watch' },
  { id: 'bordeaux', name: 'Bordeaux', x: 185, y: 340, count: 1, type: 'buy_now' },
  { id: 'nantes', name: 'Nantes', x: 155, y: 245, count: 2, type: 'watch' },
  { id: 'toulouse', name: 'Toulouse', x: 230, y: 375, count: 1, type: 'buy_now' },
  { id: 'strasbourg', name: 'Strasbourg', x: 400, y: 175, count: 2, type: 'ignore' },
  { id: 'lille', name: 'Lille', x: 295, y: 110, count: 3, type: 'watch' },
  { id: 'rennes', name: 'Rennes', x: 140, y: 200, count: 1, type: 'ignore' },
];

const COLOR_MAP = {
  buy_now: '#10b981',
  watch: '#f59e0b',
  ignore: '#ef4444',
};

export function FranceMap() {
  return (
    <div className="france-map-container glass-panel">
      <div className="france-map-header">
        <h3>Carte des Opportunités</h3>
        <div className="map-legend">
          <span className="legend-item"><span className="legend-dot" style={{ background: '#10b981' }}></span> Buy Now</span>
          <span className="legend-item"><span className="legend-dot" style={{ background: '#f59e0b' }}></span> Watch</span>
          <span className="legend-item"><span className="legend-dot" style={{ background: '#ef4444' }}></span> Éviter</span>
        </div>
      </div>
      <div className="france-map-wrapper">
        <svg viewBox="0 0 500 500" className="france-svg">
          {/* Silhouette de la France (simplifié) */}
          <path
            d="M155,90 L210,70 L270,60 L340,80 L400,100 L430,140 L440,190 L430,240 L415,280 L420,330 L410,380 L380,420 L350,450 L300,460 L250,455 L210,440 L175,410 L145,380 L130,340 L110,300 L95,260 L90,215 L100,170 L115,130 Z"
            fill="rgba(99,102,241,0.05)"
            stroke="rgba(99,102,241,0.2)"
            strokeWidth="2"
          />
          {/* Points de données */}
          {REGIONS.map(region => (
            <g key={region.id} className="map-point-group">
              <circle
                cx={region.x}
                cy={region.y}
                r={12 + region.count * 2}
                fill={COLOR_MAP[region.type as keyof typeof COLOR_MAP]}
                opacity={0.15}
                className="map-pulse"
              />
              <circle
                cx={region.x}
                cy={region.y}
                r={8}
                fill={COLOR_MAP[region.type as keyof typeof COLOR_MAP]}
                stroke="rgba(255,255,255,0.3)"
                strokeWidth={1.5}
              />
              <text
                x={region.x}
                y={region.y + 22}
                textAnchor="middle"
                fill="var(--text-secondary)"
                fontSize="10"
                fontFamily="Inter, sans-serif"
              >
                {region.name}
              </text>
              <text
                x={region.x}
                y={region.y + 4}
                textAnchor="middle"
                fill="white"
                fontSize="8"
                fontWeight="bold"
                fontFamily="Inter, sans-serif"
              >
                {region.count}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
