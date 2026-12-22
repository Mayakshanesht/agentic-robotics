import { Link } from "react-router-dom";
import { FadeUp, Kicker, Section } from "@/components/site/ui";

const robots = [
  { name: "Robotic arms", good: "Insertion, fastening, handling and two-arm tasks", status: "Running on real robots in our lab" },
  { name: "Dexterous hands", good: "Connectors, cables, flexible and delicate parts", status: "Real hands in our lab, skills in simulation" },
  { name: "Humanoids", good: "Longer tasks that combine walking and handling", status: "In simulation, open for pilots" },
];

export function Robots() {
  return (
    <Section id="robots" className="border-t border-border bg-white">
      <FadeUp className="max-w-3xl">
        <Kicker>Your robots</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
          Designed to be hardware-agnostic.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-[#13233B]">
          Bring the robots you already use. Skills go live through one deployment layer, so they can be adapted as your
          hardware changes.
        </p>
      </FadeUp>
      <div className="mt-10 divide-y divide-border border-y border-border">
        {robots.map((r) => (
          <div key={r.name} className="grid gap-2 py-6 md:grid-cols-[1fr_1.7fr_1.3fr] md:items-center md:gap-8">
            <h3 className="text-xl font-bold text-foreground">{r.name}</h3>
            <p className="text-[16px] leading-relaxed text-[#13233B]">{r.good}</p>
            <span className="w-fit rounded-full md:justify-self-end bg-secondary px-3 py-1 text-sm font-semibold text-secondary-foreground">{r.status}</span>
          </div>
        ))}
      </div>
      <p className="mt-6 text-[15px] text-muted-foreground">
        Using a different robot, such as a quadruped or mobile platform?{" "}
        <Link to="/contact" className="font-semibold text-primary hover:underline">
          Talk to us
        </Link>
      </p>
    </Section>
  );
}
