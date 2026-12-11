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

interface CelestialStar {
  id: string;
  x: number;
  y: number;
  r: number;
  accent?: boolean;
  twinkleClass?: string;
}

/**
 * Coordinates derived from standard J2000 Right Ascension (~18.1h–19.4h)
 * and Declination (~-25° to -40.6°) for key stars in Sagittarius:
 * - Alnasl (γ2 Sgr): ~18.10h, -30.4°
 * - Kaus Borealis (λ Sgr): ~18.47h, -25.4°
 * - Kaus Media (δ Sgr): ~18.35h, -29.8°
 * - Kaus Australis (ε Sgr): ~18.40h, -34.4°
 * - Phi Sgr (φ Sgr): ~18.76h, -27.0°
 * - Nunki (σ Sgr): ~18.92h, -26.3°
 * - Ascella (ζ Sgr): ~19.04h, -29.9°
 * - Tau Sgr (τ Sgr): ~19.12h, -27.7°
 * - Rukbat (α Sgr): ~19.40h, -40.6°
 */
const SAGITTARIUS_STARS: CelestialStar[] = [
  {
    id: "alnasl",
    x: 64,
    y: 128,
    r: 2.3,
    accent: true,
    twinkleClass: "animate-star-twinkle-a",
  },
  {
    id: "kaus-media",
    x: 108,
    y: 122,
    r: 2.5,
    twinkleClass: "animate-star-twinkle-b",
  },
  {
    id: "kaus-borealis",
    x: 126,
    y: 78,
    r: 2.6,
    accent: true,
    twinkleClass: "animate-star-twinkle-c",
  },
  {
    id: "kaus-australis",
    x: 116,
    y: 168,
    r: 3.1,
    accent: true,
    twinkleClass: "animate-star-twinkle-a",
  },
  {
    id: "phi-sgr",
    x: 170,
    y: 94,
    r: 2.1,
    twinkleClass: "animate-star-twinkle-b",
  },
  {
    id: "nunki",
    x: 194,
    y: 87,
    r: 2.8,
    accent: true,
    twinkleClass: "animate-star-twinkle-c",
  },
  {
    id: "ascella",
    x: 212,
    y: 123,
    r: 2.5,
    twinkleClass: "animate-star-twinkle-a",
  },
  {
    id: "tau-sgr",
    x: 224,
    y: 101,
    r: 2.0,
    twinkleClass: "animate-star-twinkle-b",
  },
  {
    id: "rukbat",
    x: 266,
    y: 230,
    r: 2.1,
    twinkleClass: "animate-star-twinkle-c",
  },
];

const CELESTIAL_DUST: ReadonlyArray<readonly [number, number, number]> = [
  [52, 86, 0.9],
  [84, 58, 1.1],
  [148, 62, 0.85],
  [162, 148, 1.0],
  [184, 156, 0.8],
  [238, 72, 1.1],
  [252, 142, 0.85],
  [142, 198, 0.9],
  [205, 184, 0.75],
  [92, 206, 0.8],
];

export function SagittariusConstellation({
  className = "",
}: {
  className?: string;
}) {
  return (
    <div className={`relative select-none ${className}`}>
      <svg
        viewBox="0 0 360 280"
        fill="none"
        role="img"
        aria-label="Celestial illustration of Sagittarius with a delicate bow and arrow and star map"
        className="w-full h-auto overflow-visible"
      >
        <defs>
          <radialGradient id="sgr-champagne-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#C6A969" stopOpacity="0.16" />
            <stop offset="65%" stopColor="#738A7D" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#0E1F18" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft champagne ambient glow */}
        <g
          className="animate-celestial-glow"
          style={{ transformOrigin: "180px 140px" }}
        >
          <ellipse
            cx="182"
            cy="138"
            rx="132"
            ry="104"
            fill="url(#sgr-champagne-glow)"
          />
        </g>

        {/* Delicate orbital & astrolabe hairlines */}
        <circle
          cx="182"
          cy="138"
          r="116"
          stroke="#3D5245"
          strokeWidth="0.7"
          strokeDasharray="2 5"
          opacity="0.45"
        />
        <ellipse
          cx="182"
          cy="138"
          rx="138"
          ry="54"
          transform="rotate(-18 182 138)"
          stroke="#C6A969"
          strokeWidth="0.65"
          opacity="0.28"
        />

        {/* Subtle celestial dust */}
        <g fill="#C6A969">
          {CELESTIAL_DUST.map(([cx, cy, r], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={r} opacity="0.42" />
          ))}
        </g>

        {/* Sagittarius constellation star lines (bow + teapot asterism) */}
        <g
          stroke="#738A7D"
          strokeWidth="0.95"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.65"
        >
          {/* Bow curve: Kaus Borealis -> Kaus Media -> Kaus Australis */}
          <polyline points="126,78 108,122 116,168" />
          {/* Arrow shaft line from Kaus Media toward Alnasl */}
          <line x1="108" y1="122" x2="64" y2="128" strokeDasharray="2.5 2.5" />
          {/* Teapot body & handle: Kaus Borealis -> Phi -> Nunki -> Ascella -> Kaus Media */}
          <polyline points="126,78 170,94 194,87 212,123 108,122" />
          {/* Handle extension: Nunki -> Tau Sgr -> Ascella */}
          <polyline points="194,87 224,101 212,123" />
          {/* Lower southern link toward Rukbat */}
          <line
            x1="212"
            y1="123"
            x2="266"
            y2="230"
            strokeDasharray="2 4"
            opacity="0.5"
          />
        </g>

        {/* Artistic Archer Bow & Arrow in restrained champagne-gold */}
        <g stroke="#C6A969" strokeLinecap="round" strokeLinejoin="round">
          {/* Graceful recurve bow stave */}
          <path d="M142 36C86 78 86 198 142 240" strokeWidth="1.35" />
          {/* Delicate inner stave accent */}
          <path
            d="M137 48C94 84 94 192 137 228"
            strokeWidth="0.6"
            opacity="0.45"
          />
          {/* Subtle bow tips */}
          <path d="M139 32L146 39M139 244L146 237" strokeWidth="1.1" />

          {/* Fine bowstring */}
          <line
            x1="142"
            y1="36"
            x2="142"
            y2="240"
            strokeWidth="0.7"
            opacity="0.55"
          />

          {/* Slender arrow shaft angled across the composition */}
          <line x1="56" y1="138" x2="256" y2="138" strokeWidth="1.15" />

          {/* Refined arrowhead */}
          <path d="M242 132.5L258 138L242 143.5" strokeWidth="1.25" />

          {/* Delicate tail fletching */}
          <path
            d="M66 138L54 132.5M66 138L54 143.5M74 138L63 133.5M74 138L63 142.5"
            strokeWidth="0.85"
            opacity="0.8"
          />
        </g>

        {/* Accurately placed constellation stars */}
        {SAGITTARIUS_STARS.map((star) => {
          const fill = star.accent ? "#C6A969" : "#F7F5EE";
          return (
            <g
              key={star.id}
              className={star.twinkleClass}
              style={{ transformOrigin: `${star.x}px ${star.y}px` }}
            >
              <circle
                cx={star.x}
                cy={star.y}
                r={star.r * 2.7}
                stroke={fill}
                strokeWidth="0.65"
                opacity="0.32"
              />
              <circle cx={star.x} cy={star.y} r={star.r} fill={fill} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
