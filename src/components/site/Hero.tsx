import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { FileText, Hand, Video } from "lucide-react";
import { BOOK_A_PILOT } from "@/components/Navbar";
import { Kicker } from "@/components/site/ui";
import { KindBadge, type ClipKind } from "@/components/site/Clip";
import { secondaryButton } from "@/components/site/PageHero";

type Stage = { tab: string; caption: string; src: string; poster: string; kind: ClipKind };

/** Real hardware first, then how a skill gets there. */
const stages: Stage[] = [
  { tab: "Real arms", caption: "Three arms pass a screwdriver along and box it", src: "/videos/robot-demo.mp4", poster: "/media/robot-demo-poster.jpg", kind: "real" },
  { tab: "Your cell", caption: "One video becomes a virtual twin of the cell", src: "/media/twin-room.mp4", poster: "/media/twin-room-poster.jpg", kind: "sim" },
  { tab: "Practice", caption: "One task, practised in many generated situations", src: "/media/dataset-generation.mp4", poster: "/media/dataset-generation-poster.jpg", kind: "sim" },
  { tab: "Humanoid", caption: "A humanoid walks to the bench and picks up a tool", src: "/media/g1-walk-hero.mp4", poster: "/media/g1-walk-hero-poster.jpg", kind: "sim" },
];

const inputs = [
  { icon: Video, label: "One video of your work cell" },
  { icon: FileText, label: "A task description" },
  { icon: Hand, label: "Or a couple of demonstrations" },
];

const STAGE_MS = 8000;

export function Hero() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [held, setHeld] = useState(false);
  const stage = stages[idx];

  useEffect(() => {
    if (reduce || held) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % stages.length), STAGE_MS);
    return () => clearTimeout(t);
  }, [idx, held, reduce]);

  return (
    <section className="bg-hero-gradient pt-28 lg:pt-32">
      <div className="section-container grid items-center gap-12 pb-16 lg:grid-cols-[1.05fr_1fr] lg:pb-24">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <Kicker>The agentic physical AI platform</Kicker>
          <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[1.04] tracking-[-1.5px] sm:text-5xl lg:text-[3.6rem]">
            Build robots that <span className="text-primary">improve themselves.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#13233B]">
            Create dexterous skills for your own robots, powered by contact-rich synthetic data. For automotive and
            manufacturing teams.
          </p>

          <div className="mt-8 max-w-xl">
            <div className="text-sm font-semibold text-foreground">All you need to start</div>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-3">
              {inputs.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-3 rounded-xl border border-border bg-white p-3.5 text-sm font-medium leading-snug text-[#13233B] sm:flex-col sm:items-start">
                  <Icon size={18} className="shrink-0 text-primary" />
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link to={BOOK_A_PILOT} className="btn-pilot px-7 py-3.5 text-base">
              Start with one task
            </Link>
            <Link to="/platform" className={secondaryButton}>
              See the platform
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">For robotic arms, humanoids and dexterous hands.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          className="min-w-0"
        >
          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-[var(--shadow-elevated)]">
            <div className="relative aspect-[4/3] bg-[#0A1C33]">
              <AnimatePresence mode="sync">
                <motion.video
                  key={stage.src}
                  src={stage.src}
                  poster={stage.poster}
                  autoPlay={!reduce}
                  controls={Boolean(reduce)}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={stage.caption}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 px-5 pt-4">
              <KindBadge kind={stage.kind} />
              <p className="text-[15px] font-semibold text-foreground">{stage.caption}</p>
            </div>
            <div className="grid grid-cols-4 gap-2 p-4" role="group" aria-label="Choose a clip">
              {stages.map((s, i) => (
                <button
                  key={s.tab}
                  type="button"
                  aria-pressed={i === idx}
                  onClick={() => {
                    setIdx(i);
                    setHeld(true);
                  }}
                  className={`rounded-lg px-1.5 py-2.5 text-xs font-semibold transition-colors sm:text-[13px] ${
                    i === idx ? "bg-secondary text-primary" : "text-muted-foreground hover:text-primary"
                  }`}
                >
                  {s.tab}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
