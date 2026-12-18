// Original illustration: a home at dusk with colorful permanent roofline
// lights. Swap it for a photo of your own install by using <Image> in Hero.tsx.

const palette = ["#ff9ec7", "#c9a7ff", "#8fc9ff", "#8ff0d4", "#fff09a", "#ffc48a"];

type Pt = [number, number];

// Evenly place bulbs along a polyline.
function bulbsAlong(points: Pt[], spacing: number): Pt[] {
  const out: Pt[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i];
    const [x2, y2] = points[i + 1];
    const len = Math.hypot(x2 - x1, y2 - y1);
    const n = Math.max(1, Math.round(len / spacing));
    for (let k = i === 0 ? 0 : 1; k <= n; k++) {
      const t = k / n;
      out.push([Math.round(x1 + (x2 - x1) * t), Math.round(y1 + (y2 - y1) * t)]);
    }
  }
  return out;
}

const mainEave: Pt[] = [
  [150, 446],
  [330, 316],
  [510, 446],
];
const wingEave: Pt[] = [
  [492, 536],
  [688, 536],
];

const bulbs = [...bulbsAlong(mainEave, 22), ...bulbsAlong(wingEave, 22)];

const stars: Pt[] = [
  [80, 90], [190, 150], [300, 70], [420, 130], [560, 60], [690, 120],
  [740, 230], [120, 260], [610, 210], [470, 220], [250, 240], [60, 360],
];

const pathLights: Pt[] = [
  [250, 735],
  [330, 760],
  [600, 735],
  [700, 760],
];

export function HeroArt({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 800 820"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label="Illustration of a home at dusk with colorful permanent lights along the roofline"
      className={className}
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3566" />
          <stop offset="0.5" stopColor="#7a6aa8" />
          <stop offset="0.85" stopColor="#e9a9c4" />
          <stop offset="1" stopColor="#ffd3b0" />
        </linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a4470" />
          <stop offset="1" stopColor="#353054" />
        </linearGradient>
        <linearGradient id="wash" x1="0" y1="0" x2="1" y2="0">
          {palette.map((c, i) => (
            <stop key={c} offset={i / (palette.length - 1)} stopColor={c} />
          ))}
        </linearGradient>
        <radialGradient id="window" cx="0.5" cy="0.5" r="0.7">
          <stop offset="0" stopColor="#fff3c9" />
          <stop offset="1" stopColor="#ffc98a" />
        </radialGradient>
        <filter id="glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="softWash" x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="14" />
        </filter>
        <clipPath id="mainWall">
          <polygon points="180,446 330,338 480,446 480,700 180,700" />
        </clipPath>
      </defs>

      {/* Sky */}
      <rect width="800" height="820" fill="url(#sky)" />
      <circle cx="660" cy="150" r="34" fill="#fff6e0" opacity="0.9" />
      <circle cx="660" cy="150" r="60" fill="#fff6e0" opacity="0.15" />
      {stars.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.2 : 1.4} fill="#fff" opacity="0.8" />
      ))}

      {/* Distant hills */}
      <path d="M0 610 Q200 540 400 590 T800 570 V820 H0Z" fill="#5c5089" opacity="0.7" />

      {/* Main two-story house */}
      <polygon points="180,446 330,338 480,446 480,700 180,700" fill="url(#wall)" />
      {/* Colored light wash on the wall under the eaves */}
      <g clipPath="url(#mainWall)" opacity="0.55">
        <polyline
          points="150,470 330,342 510,470"
          fill="none"
          stroke="url(#wash)"
          strokeWidth="40"
          filter="url(#softWash)"
        />
      </g>
      {/* Roof */}
      <polygon points="140,448 330,306 520,448 506,452 330,326 154,452" fill="#2a2546" />

      {/* Windows */}
      <rect x="220" y="480" width="70" height="60" rx="4" fill="url(#window)" />
      <rect x="370" y="480" width="70" height="60" rx="4" fill="url(#window)" />
      <rect x="300" y="390" width="60" height="44" rx="22" fill="url(#window)" opacity="0.9" />
      <line x1="255" y1="480" x2="255" y2="540" stroke="#d9a86a" strokeWidth="3" />
      <line x1="405" y1="480" x2="405" y2="540" stroke="#d9a86a" strokeWidth="3" />
      <rect x="215" y="585" width="80" height="60" rx="4" fill="url(#window)" />
      {/* Door */}
      <rect x="350" y="590" width="56" height="110" rx="6" fill="#ff9ec7" opacity="0.85" />
      <circle cx="396" cy="648" r="3.5" fill="#3b3566" />
      <circle cx="378" cy="578" r="5" fill="#fff3c9" />
      <circle cx="378" cy="578" r="14" fill="#fff3c9" opacity="0.35" filter="url(#glow)" />

      {/* Garage wing */}
      <rect x="480" y="536" width="190" height="164" fill="url(#wall)" />
      <rect x="480" y="540" width="190" height="40" fill="url(#wash)" opacity="0.28" filter="url(#softWash)" />
      <polygon points="472,538 492,512 688,512 698,538" fill="#2a2546" />
      <rect x="510" y="590" width="130" height="110" rx="4" fill="#2c2749" />
      {[612, 634, 656, 678].map((y) => (
        <line key={y} x1="512" y1={y} x2="638" y2={y} stroke="#4d4675" strokeWidth="2" />
      ))}

      {/* Roofline lights */}
      {bulbs.map(([x, y], i) => {
        const color = palette[i % palette.length];
        const delay = `${(i % 7) * 0.33}s`;
        return (
          <g key={`${x}-${y}-${i}`} className="svg-bulb" style={{ animationDelay: delay }}>
            <circle cx={x} cy={y} r="12" fill={color} opacity="0.55" filter="url(#glow)" />
            <circle cx={x} cy={y} r="4.5" fill="#fff" />
            <circle cx={x} cy={y} r="4.5" fill={color} opacity="0.7" />
          </g>
        );
      })}

      {/* Lawn */}
      <path d="M0 700 H800 V820 H0Z" fill="#3e5f63" />
      <path d="M0 700 H800 V712 H0Z" fill="#4f7a74" />
      {/* Walkway */}
      <path d="M350 700 L406 700 L470 820 L300 820Z" fill="#c7b9d9" opacity="0.55" />

      {/* Bushes */}
      {[
        [175, 700, 46],
        [470, 702, 32],
        [690, 702, 40],
        [100, 708, 34],
      ].map(([cx, cy, r], i) => (
        <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r * 0.7} fill="#2f4a4c" />
      ))}

      {/* Pathway lights */}
      {pathLights.map(([x, y], i) => {
        const color = palette[(i * 2) % palette.length];
        return (
          <g key={i} className="svg-bulb" style={{ animationDelay: `${i * 0.5}s` }}>
            <circle cx={x} cy={y - 26} r="22" fill={color} opacity="0.45" filter="url(#glow)" />
            <rect x={x - 3} y={y - 22} width="6" height="24" fill="#2a2546" />
            <rect x={x - 8} y={y - 32} width="16" height="10" rx="3" fill={color} />
          </g>
        );
      })}
    </svg>
  );
}
