import { ChartLine, Hand, RefreshCw, Rocket } from "lucide-react";
import { FadeUp, Kicker, Section } from "@/components/site/ui";

const benefits = [
  { icon: Rocket, title: "Onboard new robots with ease", body: "Designed to make every new robot quicker and cheaper to bring in, because skills are adapted instead of built from zero." },
  { icon: Hand, title: "Robots that can feel", body: "We build our own models that generate training data with touch and force, for work where contact decides the result." },
  { icon: RefreshCw, title: "Robots that improve", body: "When a task fails, that failure becomes training data for the next version. You approve what goes live." },
  { icon: ChartLine, title: "Analytics you can act on", body: "See how a skill performs, where it fails and what changed. Reported with you in pilots, with live monitoring in development." },
];

export function Benefits() {
  return (
    <Section id="benefits" className="border-t border-border bg-white">
      <FadeUp className="max-w-3xl">
        <Kicker>Why it matters</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
          Robots that feel, recover and get better.
        </h2>
      </FadeUp>
      <div className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
        {benefits.map(({ icon: Icon, ...b }, i) => (
          <FadeUp key={b.title} delay={(i % 2) * 0.06}>
            <div className="flex gap-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon size={20} />
              </span>
              <div>
                <h3 className="text-xl font-bold text-foreground">{b.title}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-[#13233B]">{b.body}</p>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
