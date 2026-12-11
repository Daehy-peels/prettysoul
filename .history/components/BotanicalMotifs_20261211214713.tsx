export function BotanicalSprig({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 160"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M60 150C58 110 62 65 60 14"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M60 122C42 114 28 98 26 82C42 84 55 98 60 122Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M60 104C78 96 92 80 94 64C78 66 65 80 60 104Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M60 76C44 68 33 54 32 40C46 42 56 54 60 76Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M60 56C74 49 84 37 85 24C72 26 63 37 60 56Z"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

export function SagittariusConstellation({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 260 140"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle constellation lines */}
      <path
        d="M32 98L76 74L118 82L152 46L214 28M118 82L134 114L178 96L152 46M76 74L64 42L108 34L152 46"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeDasharray="3 3"
        opacity="0.55"
      />
      {/* Stars */}
      {[
        [32, 98, 2],
        [76, 74, 2.5],
        [118, 82, 2],
        [152, 46, 3],
        [214, 28, 2.5],
        [134, 114, 2],
        [178, 96, 2],
        [64, 42, 1.8],
        [108, 34, 2],
      ].map(([cx, cy, r], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={r} fill="currentColor" />
          <circle
            cx={cx}
            cy={cy}
            r={r * 2.6}
            stroke="currentColor"
            strokeWidth="0.5"
            opacity="0.3"
          />
        </g>
      ))}
    </svg>
  );
}
