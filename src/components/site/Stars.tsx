import type { CSSProperties } from "react";

const STAR =
  "M24 0c2.2 13.6 10.4 21.8 24 24-13.6 2.2-21.8 10.4-24 24C21.8 34.4 13.6 26.2 0 24 13.6 21.8 21.8 13.6 24 0z";

/** Four-point star, echoing the star in the NyotaOne emblem. Decorative. */
export function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <path fill="currentColor" d={STAR} />
    </svg>
  );
}

const points: [x: number, y: number, size: number][] = [
  [30, 150, 14],
  [130, 60, 22],
  [250, 120, 12],
  [360, 40, 30],
  [470, 130, 16],
  [400, 240, 12],
  [220, 250, 18],
];

/** A loose constellation of gently twinkling stars joined by a dotted line. Decorative. */
export function Constellation({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 300" fill="none" aria-hidden="true" className={className}>
      <polyline
        points={points.map(([x, y]) => `${x},${y}`).join(" ")}
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeDasharray="1 7"
        strokeLinecap="round"
      />
      {points.map(([x, y, size], index) => (
        <g
          key={`${x}-${y}`}
          className="twinkle"
          style={
            {
              "--twinkle-delay": `${index * -0.7}s`,
              "--twinkle-duration": `${3.5 + (index % 3)}s`,
            } as CSSProperties
          }
        >
          <path
            d={STAR}
            fill="currentColor"
            transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 48})`}
          />
        </g>
      ))}
    </svg>
  );
}
