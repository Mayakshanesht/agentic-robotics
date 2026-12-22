import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { ImproveLoop } from "@/components/site/anim/ImproveLoop";
import { useIsMobile } from "@/hooks/use-mobile";

const stations = [
  { label: "It works", body: "The skill does its task on your robot." },
  { label: "It notices", body: "Parts, places and conditions change. The robot sees when something no longer fits." },
  { label: "It learns", body: "What went wrong helps to shape a better version of the skill." },
  { label: "You approve", body: "A tested version is offered to you. Nothing changes without your decision." },
];

const STEP_MS = 2800;

export function SelfImproving() {
  const reduce = useReducedMotion();
  const isMobile = useIsMobile();
  const [lap, setLap] = useState(0);
  const step = lap % stations.length;

  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setLap((l) => l + 1), STEP_MS);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <Section id="self-improving" className="border-t border-border">
      <FadeUp className="max-w-3xl">
        <Kicker>Self-improving</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
          Built to learn from every failure.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-[#13233B]">
          Work cells change. We are building a loop that keeps skills up to date, with you in control.
        </p>
      </FadeUp>

      <div className="mt-12 grid items-center gap-10 lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] lg:gap-12">
        <FadeUp className="mx-auto w-full max-w-[520px]">
          <ImproveLoop step={step} lap={lap} labels={!isMobile} />
        </FadeUp>

        <FadeUp delay={0.1}>
          <ol className="space-y-3">
            {stations.map((s, i) => {
              const active = i === step;
              return (
                <li
                  key={s.label}
                  className={`rounded-2xl border p-5 transition-colors duration-500 ${
                    active ? "border-primary/40 bg-white shadow-[var(--shadow-card)]" : "border-border bg-transparent"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-bold transition-colors duration-500 ${
                        active ? "border-primary bg-primary text-white" : "border-border bg-white text-muted-foreground"
                      }`}
                    >
                      {i + 1}
                    </span>
                    <h3 className="text-lg font-bold text-foreground">{s.label}</h3>
                  </div>
                  <p className="mt-2 pl-10 text-[17px] leading-relaxed text-[#13233B]">{s.body}</p>
                </li>
              );
            })}
          </ol>
        </FadeUp>
      </div>

    </Section>
  );
}
