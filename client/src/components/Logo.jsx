import { useMemo } from 'react';
import './Logo.css';

const LEAF_COLORS = ['#7cc576', '#9ed88f', '#57a75b', '#bde59c', '#4f9a52', '#8ed07e'];

function buildLeaves(count, seedInit) {
  let seed = seedInit;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  const out = [];
  for (let i = 0; i < count; i++) {
    const a = rnd() * Math.PI * 2;
    const r = Math.sqrt(rnd());
    out.push({
      x: 130 + Math.cos(a) * r * 76,
      y: 120 + Math.sin(a) * r * 58,
      rx: 5 + rnd() * 5,
      ry: 2.4 + rnd() * 1.9,
      rot: rnd() * 180,
      fill: LEAF_COLORS[i % LEAF_COLORS.length],
    });
  }
  return out;
}

/**
 * GREENHOUSE brand logo — leaf-filled house with a white tree.
 * variant: "nav" (mark + wordmark) | "mark" (icon only) | "stacked" (mark + wordmark + tagline)
 */
export default function Logo({ size = 34, variant = 'nav', id = 'lg', tagline = 'TAGLINE HERE', onDark = false }) {
  const leaves = useMemo(() => buildLeaves(96, 1337), []);
  const clipId = `${id}-house`;

  const mark = (
    <svg
      className="brand-mark"
      viewBox="0 0 260 210"
      width={size * (260 / 210)}
      height={size}
      role="img"
      aria-label="Greenhouse logo"
    >
      <defs>
        <clipPath id={clipId}>
          <path d="M130 18 L238 102 L22 102 Z" />
          <rect x="44" y="100" width="172" height="86" />
          <rect x="180" y="46" width="24" height="42" />
        </clipPath>
      </defs>

      {/* chimney + roof + body silhouette */}
      <rect x="180" y="46" width="24" height="42" rx="2" fill="#2f7d33" />
      <path d="M130 18 L238 102 L22 102 Z" fill="#2f7d33" />
      <rect x="44" y="100" width="172" height="86" rx="4" fill="#2f7d33" />

      <g clipPath={`url(#${clipId})`}>
        {leaves.map((l, i) => (
          <ellipse
            key={i}
            cx={l.x}
            cy={l.y}
            rx={l.rx}
            ry={l.ry}
            fill={l.fill}
            transform={`rotate(${l.rot} ${l.x} ${l.y})`}
          />
        ))}

        {/* white trunk + branches */}
        <g stroke="#ffffff" strokeLinecap="round" fill="none">
          <path d="M130 190 L130 84" strokeWidth="8" />
          <path d="M130 152 L94 118" strokeWidth="5.5" />
          <path d="M130 140 L167 107" strokeWidth="5.5" />
          <path d="M130 126 L101 93" strokeWidth="5" />
          <path d="M130 116 L159 85" strokeWidth="5" />
          <path d="M130 102 L113 71" strokeWidth="4.5" />
          <path d="M130 97 L149 67" strokeWidth="4.5" />
          <path d="M130 86 L130 54" strokeWidth="4.5" />
          <path d="M113 71 L104 56" strokeWidth="3.5" />
          <path d="M149 67 L158 53" strokeWidth="3.5" />
          <path d="M94 118 L82 108" strokeWidth="3.5" />
          <path d="M167 107 L179 97" strokeWidth="3.5" />
        </g>
      </g>
    </svg>
  );

  if (variant === 'mark') return <span className="brand brand-mark-only">{mark}</span>;

  if (variant === 'stacked') {
    return (
      <span className={`brand brand-stacked ${onDark ? 'brand-on-dark' : ''}`}>
        {mark}
        <span className="brand-words">
          <span className="brand-name">
            GREEN<span className="brand-name-light">HOUSE</span>
          </span>
          <span className="brand-tag">{tagline}</span>
        </span>
      </span>
    );
  }

  return (
    <span className="brand brand-nav">
      {mark}
      <span className="brand-name">
        GREEN<span className="brand-name-light">HOUSE</span>
      </span>
    </span>
  );
}
