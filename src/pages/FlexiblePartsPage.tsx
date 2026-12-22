import { Link } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { CableFigure, FLEXIBLE_PARTS_CONTACT } from "@/components/site/FlexibleParts";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { WhoTrains } from "@/components/site/WhoTrains";
import { FinalCta } from "@/components/site/FinalCta";

const reasons = [
  { title: "They never look the same twice", body: "A cable bends differently every time it is picked up, so a fixed program has nothing fixed to aim at." },
  { title: "The hand hides the part", body: "At the moment of contact the camera is blocked. Whether a connector is seated has to be felt." },
  { title: "Variants keep changing", body: "Lengths, connectors and routes differ by model and option, which makes hand-built automation hard to justify." },
];

const steps = [
  { title: "Start from a specialised model", body: "One built for parts that bend, instead of an empty one." },
  { title: "Adapt it to you", body: "Your robot, your gripper and your part variants." },
  { title: "Test against your criteria", body: "We agree with you what success means before we begin." },
  { title: "Deploy and improve", body: "The skill runs and keeps learning through the CloudBee platform." },
];

const useCases = ["Connector insertion", "Cable routing and clipping", "Wire harness handling", "Hoses and seals"];

export default function FlexiblePartsPage() {
  return (
    <PageShell
      title="Flexible parts and wire harnesses · CloudBee Robotics"
      description="We are developing AI models specifically for wire harnesses, cables, connectors, hoses and seals, ready to be adapted to your robot and use case."
      path="/flexible-parts"
    >
      <PageHero
        kicker="CloudBee Foundation Models"
        title="Models made for parts that bend."
        body="Cables, hoses and seals change shape when touched, and cameras alone can't tell when a connector is seated. We are building our own foundation models for flexible parts, wire harnesses and other dexterous assembly in automotive and manufacturing."
        aside={<CableFigure />}
      >
        <Link to={FLEXIBLE_PARTS_CONTACT} className="btn-pilot px-7 py-3.5 text-base">
          Tell us about your part
        </Link>
      </PageHero>

      <Section className="border-t border-border bg-white">
        <FadeUp className="max-w-3xl">
          <Kicker>Why it is hard</Kicker>
          <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
            Rigid automation needs rigid parts.
          </h2>
        </FadeUp>
        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-3">
          {reasons.map((r, i) => (
            <FadeUp key={r.title} delay={i * 0.06}>
              <h3 className="border-t-2 border-primary pt-5 text-xl font-bold text-foreground">{r.title}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-[#13233B]">{r.body}</p>
            </FadeUp>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <FadeUp>
            <Kicker>How it works for you</Kicker>
            <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
              You don't start from zero.
            </h2>
            <h3 className="mt-10 text-lg font-bold text-foreground">Use cases we are designing for</h3>
            <ul className="mt-4 space-y-2.5">
              {useCases.map((u) => (
                <li key={u} className="flex items-center gap-3 text-[17px] text-[#13233B]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {u}
                </li>
              ))}
            </ul>
          </FadeUp>
          <ol className="space-y-4">
            {steps.map((s, i) => (
              <li key={s.title}>
                <FadeUp delay={i * 0.05}>
                  <div className="flex gap-5 rounded-2xl border border-border bg-white p-6">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary font-bold text-white">{i + 1}</span>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{s.title}</h3>
                      <p className="mt-1 text-[16px] leading-relaxed text-[#13233B]">{s.body}</p>
                    </div>
                  </div>
                </FadeUp>
              </li>
            ))}
          </ol>
        </div>
        <FadeUp className="mt-12 rounded-2xl bg-[#E6F5F3] p-7">
          <p className="text-lg font-semibold text-foreground">In development. We are looking for first pilot partners.</p>
          <p className="mt-2 text-[16px] leading-relaxed text-[#13233B]">
            Send us the part and the step you want to automate, and we will tell you honestly whether it fits.
          </p>
        </FadeUp>
      </Section>
      <WhoTrains className="bg-white" />
      <FinalCta />
    </PageShell>
  );
}
