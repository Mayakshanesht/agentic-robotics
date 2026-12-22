import { Link } from "react-router-dom";
import { ArrowRight, BrainCircuit, ChartLine, Layers3, Rocket } from "lucide-react";
import { FadeUp, Kicker, Section } from "@/components/site/ui";

/** The four things we build, in the order a skill passes through them. */
export const pillars = [
  {
    id: "data",
    icon: Layers3,
    title: "Synthetic multimodal data",
    body: "Practice runs with vision, touch and force, generated from one video or a few demonstrations.",
    status: "In guided pilots",
  },
  {
    id: "models",
    icon: BrainCircuit,
    title: "Foundation models",
    body: "We train and design models for your robot and task, with a focus on flexible parts and wire harnesses.",
    status: "In pilots, flexible parts in development",
  },
  {
    id: "recovery",
    icon: ChartLine,
    title: "Recovery and analytics",
    body: "Robots notice a failed step and try again. You see what went wrong, and the next version learns from it.",
    status: "In development",
  },
  {
    id: "deployment",
    icon: Rocket,
    title: "Operating system",
    body: "One system for new and existing robots, built for one-click deployment once you approve a skill.",
    status: "In development",
  },
];

export function Pillars() {
  return (
    <Section id="what-we-build" className="border-t border-border">
      <FadeUp className="max-w-3xl">
        <Kicker>What we build</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">Four parts, one loop.</h2>
        <p className="mt-5 text-lg leading-relaxed text-[#13233B]">
          Each part feeds the next, so a skill keeps improving after it goes live.
        </p>
      </FadeUp>
      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map(({ icon: Icon, ...p }, i) => (
          <li key={p.id} className="relative">
            <FadeUp delay={i * 0.06} className="h-full">
              <Link
                to={`/platform#${p.id}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-white p-7 shadow-[var(--shadow-card)] transition-colors hover:border-primary/50"
              >
                <span className="flex items-center justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon size={22} />
                  </span>
                  <span className="text-sm font-bold text-muted-foreground">{i + 1}</span>
                </span>
                <h3 className="mt-6 text-xl font-bold leading-snug text-foreground">{p.title}</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-[#13233B]">{p.body}</p>
                <span className="mt-auto flex items-end justify-between gap-3 pt-7 text-sm">
                  <span className="text-muted-foreground">{p.status}</span>
                  <ArrowRight size={16} className="mb-0.5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </FadeUp>
          </li>
        ))}
      </ol>
    </Section>
  );
}
