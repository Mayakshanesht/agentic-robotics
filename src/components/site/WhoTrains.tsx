import { Link } from "react-router-dom";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { FLEXIBLE_PARTS_CONTACT } from "@/components/site/FlexibleParts";
import { secondaryButton } from "@/components/site/PageHero";

const sides = [
  {
    who: "You train",
    what: "New models for your own tasks",
    body: "You choose the work. We make it simple with synthetic data from our world models and tools to build, train and improve new AI models.",
    with: "On the CloudBee Platform",
    cta: { label: "See the platform", to: "/platform#web-app" },
  },
  {
    who: "We build",
    what: "Models for the most demanding assembly",
    body: "This is our next goal: dexterous assembly in automotive and manufacturing, above all flexible parts such as wire harnesses.",
    with: "CloudBee Foundation Models",
    cta: { label: "Tell us about your part", to: FLEXIBLE_PARTS_CONTACT },
  },
];

/** Sets the expectation: which models customers train themselves, and which ones we specialise in. */
export function WhoTrains({ className = "" }: { className?: string }) {
  return (
    <Section id="who-trains" className={`border-t border-border ${className}`}>
      <FadeUp className="max-w-3xl">
        <Kicker>Who trains what</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">Your tasks are yours to train. The hardest ones are our focus.</h2>
      </FadeUp>
      <div className="mt-12 grid gap-y-12 md:grid-cols-2 md:divide-x md:divide-border">
        {sides.map((s, i) => (
          <FadeUp key={s.who} delay={i * 0.08} className={`flex flex-col items-start ${i ? "md:pl-12" : "md:pr-12"}`}>
            <span className="text-[2.5rem] font-extrabold leading-none tracking-[-1.5px] text-primary lg:text-[3.25rem]">{s.who}</span>
            <h3 className="mt-5 text-2xl font-bold leading-snug text-foreground">{s.what}</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-[#13233B]">{s.body}</p>
            <p className="mb-7 mt-4 text-[15px] font-semibold text-[#475569]">{s.with}</p>
            <Link to={s.cta.to} className={`${secondaryButton} mt-auto`}>{s.cta.label}</Link>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
