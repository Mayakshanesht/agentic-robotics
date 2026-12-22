import { motion, useReducedMotion } from "framer-motion";

const loop = { duration: 6, repeat: Infinity, times: [0, 0.35, 0.5, 0.85, 1], ease: "easeInOut" as const };

/** A plug on a bending cable finds its socket; the force trace shows the moment it seats. */
export function CableInsertion() {
  const reduce = useReducedMotion();
  const x = [0, 62, 84, 84, 0];
  const cable = [
    "M0 150 C 70 150, 70 60, 140 80 S 190 120, 216 120",
    "M0 150 C 80 170, 110 80, 170 90 S 250 120, 278 120",
    "M0 150 C 90 160, 130 100, 190 100 S 270 120, 300 120",
    "M0 150 C 90 160, 130 100, 190 100 S 270 120, 300 120",
    "M0 150 C 70 150, 70 60, 140 80 S 190 120, 216 120",
  ];
  return (
    <svg viewBox="0 0 480 300" className="h-auto w-full" role="img" aria-label="Illustration: a plug on a flexible cable is pushed into a socket, and the force signal rises at the moment it seats">
      <rect width="480" height="300" rx="16" fill="#F8FAFC" />
      <motion.path
        d={reduce ? cable[2] : cable[0]}
        initial={{ d: reduce ? cable[2] : cable[0] }}
        animate={reduce ? undefined : { d: cable }}
        transition={loop}
        fill="none"
        stroke="#0F766E"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <motion.g initial={{ x: reduce ? 84 : 0 }} animate={reduce ? undefined : { x }} transition={loop}>
        <rect x="212" y="100" width="58" height="40" rx="7" fill="#0A1C33" />
        <rect x="270" y="108" width="26" height="24" rx="3" fill="#5EB8AE" />
        <path d="M226 74 v22 M254 74 v22" stroke="#64748B" strokeWidth="10" strokeLinecap="round" />
        <path d="M226 166 v-22 M254 166 v-22" stroke="#64748B" strokeWidth="10" strokeLinecap="round" />
      </motion.g>
      <path d="M354 88 h70 v64 h-70 v-18 h30 v-28 h-30 z" fill="#CBD5E1" />
      <line x1="40" y1="262" x2="440" y2="262" stroke="#E2E8F0" strokeWidth="2" />
      <text x="40" y="206" fontSize="13" fontWeight="600" fill="#64748B">Force at the fingertips</text>
      <motion.path
        d="M40 260 H 180 L 210 250 L 226 218 L 238 238 H 390 L 410 260 H 440"
        fill="none"
        stroke="#0D9488"
        strokeWidth="3.5"
        strokeLinejoin="round"
        initial={{ pathLength: reduce ? 1 : 0 }}
        animate={reduce ? undefined : { pathLength: [0, 0.38, 0.55, 1, 1] }}
        transition={loop}
      />
      <motion.text
        x="250"
        y="222"
        fontSize="13"
        fontWeight="700"
        fill="#0F766E"
        initial={{ opacity: reduce ? 1 : 0 }}
        animate={reduce ? undefined : { opacity: [0, 0, 1, 1, 0] }}
        transition={loop}
      >
        seated
      </motion.text>
    </svg>
  );
}
