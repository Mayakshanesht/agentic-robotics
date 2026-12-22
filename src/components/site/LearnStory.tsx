import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { KindBadge, type ClipKind } from "@/components/site/Clip";

type Step = { title: string; body: string; clip: string; alt: string; kind: ClipKind };

/** One run of the platform, start to finish. Numbers come from the run shown in the clips. */
const steps: Step[] = [
  {
    title: "Show it once",
    body: "A person guides the real robot hands to pick up a bottle.",
    clip: "learn-1-show",
    alt: "In our lab, a person guides a real two-armed robot with dexterous hands to grasp a steel bottle",
    kind: "real",
  },
  {
    title: "Practise it 140 times",
    body: "That one demonstration becomes 140 varied runs, with touch and force.",
    clip: "learn-2-multiply",
    alt: "A grid of simulated practice runs, each with the bottle and robot in a slightly different situation",
    kind: "sim",
  },
  {
    title: "Learn the skill",
    body: "The trained model reaches, grasps, lifts and sets the bottle down by itself.",
    clip: "learn-3-learn",
    alt: "In simulation, the trained model grasps the bottle, lifts it and places it back on the table",
    kind: "sim",
  },
  {
    title: "Test it on new scenes",
    body: "It completed 10 of 12 scenes it had never seen. Next stop: the real robot.",
    clip: "learn-4-test",
    alt: "Four simulated scenes the model had not seen, each ending with the bottle placed",
    kind: "sim",
  },
];

const STEP_MS = 7000;

export function LearnStory() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const near = useInView(box, { once: true, margin: "400px" });
  const visible = useInView(box, { amount: 0.3 });
  const [idx, setIdx] = useState(0);
  const [held, setHeld] = useState(false);
  const auto = visible && !held && !reduce;

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % steps.length), STEP_MS);
    return () => clearTimeout(t);
  }, [auto, idx]);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === idx && visible && !reduce) {
        v.currentTime = 0;
        void v.play().catch(() => {});
      } else v.pause();
    });
  }, [idx, visible, reduce, near]);

  return (
    <Section id="one-demo" className="border-t border-border">
      <FadeUp className="max-w-3xl">
        <Kicker>See how a robot learns</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">
          One demonstration. <span className="block text-primary">140 practice runs.</span>
        </h2>
      </FadeUp>

      <div ref={box} className="mt-10 grid gap-6 lg:grid-cols-[1.65fr_1fr] lg:gap-10">
        <div className="min-w-0 self-start lg:order-1">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-border bg-[#0A1C33] shadow-[var(--shadow-elevated)]">
            {steps.map((s, i) => (
              <video
                key={s.clip}
                ref={(el) => {
                  videos.current[i] = el;
                }}
                src={near ? `/media/${s.clip}.mp4` : undefined}
                poster={near ? `/media/${s.clip}-poster.jpg` : undefined}
                muted
                loop
                playsInline
                preload="metadata"
                aria-label={s.alt}
                aria-hidden={i !== idx}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${i === idx ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <KindBadge kind={steps[idx].kind} />
            <span className="text-sm text-muted-foreground">
              {steps[idx].kind === "real" ? "Guided by a person" : "Virtual robot, same task"}
            </span>
          </div>
        </div>

        <ol className="lg:order-2">
          {steps.map((s, i) => {
            const active = i === idx;
            return (
              <li key={s.clip}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setIdx(i);
                    setHeld(true);
                  }}
                  className="group relative block w-full py-4 pl-6 text-left lg:py-5"
                >
                  <span aria-hidden className="absolute inset-y-0 left-0 w-[3px] overflow-hidden bg-border">
                    {active && (
                      <span
                        key={`${idx}-${auto}`}
                        className="absolute inset-0 origin-top bg-primary"
                        style={auto ? { animation: `learn-fill ${STEP_MS}ms linear both` } : undefined}
                      />
                    )}
                  </span>
                  <span className={`block text-xl font-bold transition-colors ${active ? "text-foreground" : "text-muted-foreground group-hover:text-primary"}`}>
                    {s.title}
                  </span>
                  <span className={`mt-1.5 block text-[16px] leading-relaxed ${active ? "text-[#13233B]" : "text-muted-foreground"}`}>{s.body}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
