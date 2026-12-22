// Risk counts read off the live HomeSphere tool. Rows run from critical impact down
// to minimal; columns from remote to expected likelihood. They add up to its 15 risks.
const COUNTS = [
  [0, 1, 0, 0, 0],
  [1, 5, 0, 0, 0],
  [0, 1, 4, 0, 0],
  [0, 0, 2, 1, 0],
  [0, 0, 0, 0, 0],
];
// First column of each row that falls outside the company's risk appetite.
const APPETITE = [1, 1, 2, 3, 5];
const W = 58;
const H = 36;

export default function RiskGrid({ className = '' }) {
  return (
    <svg viewBox={`-2 -2 ${W * 5 + 4} ${H * 5 + 4}`} className={className} role="img" aria-label="15 risks on a five by five grid, 11 of them outside the risk appetite">
      {COUNTS.flatMap((row, y) => row.map((count, x) => {
        const outside = x >= APPETITE[y];
        return (
          <g key={`${x}-${y}`}>
            <rect x={x * W + 1.5} y={y * H + 1.5} width={W - 3} height={H - 3} fill={outside && count ? 'var(--accent)' : 'var(--wash)'} />
            {count > 0 && (
              <text x={(x + 0.5) * W} y={(y + 0.5) * H + 6.5} textAnchor="middle" fontSize="19" fontWeight="700" fontFamily="Besley, serif" fill={outside ? 'var(--accent-ink)' : 'var(--ink)'}>
                {count}
              </text>
            )}
          </g>
        );
      }))}
      <path
        d={`M${W} 0V${2 * H}H${2 * W}V${3 * H}H${3 * W}V${4 * H}H${5 * W}V0Z`}
        fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="6 5"
      />
    </svg>
  );
}
