import { FadeUp, Kicker, Section } from "@/components/site/ui";

const reasons = [
  { topic: "Synthetic data", title: "We create the data robots are missing.", body: "Robots need examples of real contact, and collecting them by hand is slow. We train our own world models to generate them, with vision, touch and force." },
  { topic: "Foundation models", title: "We go where automation stops today.", body: "Flexible parts such as wire harnesses are still mostly assembled by hand. We are building our own models for this work." },
  { topic: "Self-improvement", title: "Skills are built to get better in use.", body: "What happens in operation helps to shape the next version, so a skill can grow with the customer's work." },
  { topic: "Analytics", title: "Customers see what works.", body: "Clear reports show how a skill performs and where it struggles, so the decision to add the next task rests on results." },
];

/** The investment case in outcomes. Methods, results and financial details are shared under NDA. */
export function WhyInvest() {
  return (
    <Section id="why-invest" className="border-t border-border">
      <FadeUp className="max-w-3xl">
        <Kicker>Why invest</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">Four strengths, one growing system.</h2>
      </FadeUp>
      <dl className="mt-10 divide-y divide-border border-y border-border">
        {reasons.map((r) => (
          <div key={r.topic} className="grid gap-x-10 gap-y-2 py-7 lg:grid-cols-[0.6fr_1.2fr_1.4fr] lg:py-8">
            <dt className="text-lg font-bold text-primary">{r.topic}</dt>
            <dd className="text-xl font-bold leading-snug text-foreground lg:text-2xl">{r.title}</dd>
            <dd className="text-[17px] leading-relaxed text-[#13233B]">{r.body}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-5 text-[15px] text-[#475569]">The platform runs in guided pilots. Our foundation models and the self-improving OS with analytics are in development.</p>
    </Section>
  );
}
