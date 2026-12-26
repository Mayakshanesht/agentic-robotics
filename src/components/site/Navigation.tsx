import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { CommandClip } from "@/components/site/CommandClip";
import { fetchMission, findMission } from "@/data/missions";

const reasons = [
  { title: "Whole tasks, not single moves", body: "Finding, fetching, carrying and placing belong together in real work. One command covers all of it." },
  { title: "Not tied to one station", body: "A fixed robot waits for work to arrive. A robot that finds its way can go where it is needed." },
  { title: "Made for industry", body: "Bring a tool, supply the line with parts, take a finished piece to the next station." },
];

export function Navigation() {
  return (
    <Section id="navigation" className="border-t border-border">
      <FadeUp className="max-w-3xl">
        <Kicker>Vision-language navigation</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">One command. The robot does the whole task.</h2>
        <p className="mt-5 text-lg leading-relaxed text-[#13233B]">
          Tell the robot what you need in plain words. It looks for the right things, finds its way and works through the task step by step.
        </p>
      </FadeUp>
      <p className="mt-5 text-[15px] text-muted-foreground">In development. Both videos are simulations in an office scene, shown at double speed.</p>
      <div className="mt-12 space-y-14 lg:space-y-20">
        <FadeUp>
          <CommandClip mission={fetchMission} />
        </FadeUp>
        <FadeUp>
          <CommandClip mission={findMission} flip />
        </FadeUp>
      </div>
      <FadeUp className="mt-16 border-t border-border pt-10 lg:mt-20">
        <h3 className="text-2xl font-extrabold tracking-[-0.5px] text-foreground lg:text-[1.75rem]">Why this matters</h3>
        <dl className="mt-7 grid gap-8 md:grid-cols-3 lg:gap-12">
          {reasons.map((r) => (
            <div key={r.title}>
              <dt className="text-lg font-bold text-foreground">{r.title}</dt>
              <dd className="mt-2 text-[16px] leading-relaxed text-[#13233B]">{r.body}</dd>
            </div>
          ))}
        </dl>
      </FadeUp>
    </Section>
  );
}
