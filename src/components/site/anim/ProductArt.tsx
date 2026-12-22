import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { Product } from "@/data/products";

const GREEN = "#90D96B";
const TEAL = "#009A8F";
const ROYAL = "#003F8F";

/** Abstract artwork in the logo colours, one motif per product. It explains nothing about how the products work. */
export function ProductArt({ id, className = "" }: { id: Product["id"]; className?: string }) {
  const reduce = useReducedMotion();
  const g = `art${useId().replace(/:/g, "")}`;
  const draw = (delay = 0) =>
    reduce ? {} : { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 1.6, delay, ease: "easeInOut" as const } };
  return (
    <svg viewBox="0 0 320 180" className={className} aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={g} gradientUnits="userSpaceOnUse" x1="40" y1="30" x2="280" y2="150">
          <stop offset="0" stopColor={GREEN} />
          <stop offset="0.45" stopColor={TEAL} />
          <stop offset="1" stopColor={ROYAL} />
        </linearGradient>
      </defs>
      {id === "platform" && (
        <>
          {[128, 104, 80, 56].map((y, i) => (
            <motion.path
              key={y}
              d={`M160 ${y - 42} L270 ${y} L160 ${y + 42} L50 ${y} Z`}
              fill="#fff"
              fillOpacity={0.72}
              stroke={`url(#${g})`}
              strokeWidth={i === 3 ? 3 : 1.6}
              strokeOpacity={0.4 + i * 0.2}
              {...draw(i * 0.15)}
            />
          ))}
          <path d="M105 56 L160 35 L215 56 L160 77 Z" stroke={`url(#${g})`} strokeWidth="1.6" strokeOpacity="0.7" />
          <circle cx="160" cy="56" r="8" fill={ROYAL} />
          {[[105, 56, GREEN], [160, 35, TEAL], [215, 56, ROYAL], [160, 77, TEAL]].map(([x, y, c]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" fill={c as string} />
          ))}
        </>
      )}
      {id === "models" &&
        [0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <motion.path
              d={`M20 ${50 + i * 20} C 90 ${-6 + i * 20}, 130 ${152 + i * 4}, 190 ${80 + i * 11} S 262 ${48 + i * 18}, 296 ${66 + i * 13}`}
              stroke={`url(#${g})`}
              strokeWidth={i === 2 ? 5 : 2.4}
              strokeOpacity={i === 2 ? 1 : 0.6}
              {...draw(i * 0.12)}
            />
            <circle cx="296" cy={66 + i * 13} r={i === 2 ? 6 : 4} fill="#fff" stroke={ROYAL} strokeWidth="2.4" />
          </g>
        ))}
      {id === "os" && (
        <>
          <circle cx="160" cy="90" r="78" stroke={`url(#${g})`} strokeWidth="1.4" strokeOpacity="0.35" />
          <motion.path d="M160 30 A60 60 0 1 1 103 71" stroke={`url(#${g})`} strokeWidth="7" {...draw()} />
          <path d="M91 84 L102 68 L117 80" stroke={GREEN} strokeWidth="6" />
          <motion.path d="M128 110 L146 98 L162 102 L192 72" stroke={ROYAL} strokeWidth="4" {...draw(0.4)} />
          <circle cx="192" cy="72" r="6" fill={ROYAL} />
        </>
      )}
    </svg>
  );
}
