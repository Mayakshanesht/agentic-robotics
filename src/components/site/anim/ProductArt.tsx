import { motion, useReducedMotion } from "framer-motion";
import type { Product } from "@/data/products";

const TEAL = "#0D9488";
const NAVY = "#0A3A6B";

/** Abstract artwork, one motif per product. It explains nothing about how the products work. */
export function ProductArt({ id, className = "" }: { id: Product["id"]; className?: string }) {
  const reduce = useReducedMotion();
  const draw = (delay = 0) =>
    reduce ? {} : { initial: { pathLength: 0 }, whileInView: { pathLength: 1 }, viewport: { once: true }, transition: { duration: 1.4, delay, ease: "easeInOut" as const } };
  return (
    <svg viewBox="0 0 320 180" className={className} aria-hidden fill="none" strokeLinecap="round" strokeLinejoin="round">
      {id === "platform" && (
        <>
          {[118, 88, 58].map((y, i) => (
            <motion.path
              key={y}
              d={`M160 ${y - 36} L254 ${y} L160 ${y + 36} L66 ${y} Z`}
              fill={["#CDEBE7", "#E6F5F3", "#FFFFFF"][i]}
              stroke={i === 2 ? TEAL : "#8CCFC8"}
              strokeWidth={i === 2 ? 3 : 2}
              {...draw(i * 0.2)}
            />
          ))}
          <circle cx="160" cy="58" r="9" fill={TEAL} />
          <circle cx="112" cy="58" r="5" fill="#8CCFC8" />
          <circle cx="208" cy="58" r="5" fill="#8CCFC8" />
        </>
      )}
      {id === "models" && (
        <>
          {[0, 1, 2].map((i) => (
            <motion.path
              key={i}
              d={`M36 ${62 + i * 28} C 96 ${10 + i * 28}, 128 ${150 + i * 10}, 180 ${92 + i * 14} S 250 ${50 + i * 26}, 284 ${76 + i * 14}`}
              stroke={[TEAL, "#5EB8AE", NAVY][i]}
              strokeWidth={i === 0 ? 7 : 5}
              {...draw(i * 0.2)}
            />
          ))}
          {[0, 1, 2].map((i) => (
            <circle key={i} cx="284" cy={76 + i * 14} r="6" fill="#fff" stroke={[TEAL, "#5EB8AE", NAVY][i]} strokeWidth="3" />
          ))}
        </>
      )}
      {id === "os" && (
        <>
          <circle cx="160" cy="90" r="66" stroke="#CDEBE7" strokeWidth="10" />
          <motion.path d="M160 24 A66 66 0 1 1 98 67" stroke={TEAL} strokeWidth="10" {...draw()} />
          <path d="M82 76 L98 64 L108 82" stroke={TEAL} strokeWidth="7" />
          {[22, 34, 48].map((h, i) => (
            <rect key={h} x={130 + i * 22} y={116 - h} width="14" height={h} rx="4" fill={["#8CCFC8", "#5EB8AE", NAVY][i]} />
          ))}
        </>
      )}
    </svg>
  );
}
