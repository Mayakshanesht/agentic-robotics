import { Link } from "react-router-dom";
import { Cable, Cpu, Layers } from "lucide-react";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { FLEXIBLE_PARTS_CONTACT } from "@/components/site/FlexibleParts";
import { BOOK_A_PILOT_PATH } from "@/data/company";

/** The whole company in three offers, told apart by who each one is for. */
const offers = [
  {
    icon: Layers,
    title: "Skill platform",
    forWhom: "You have robots and a task",
    body: "Generate skills for your robots, deploy them, monitor them, and turn failures into better versions.",
    status: "Available in guided pilots",
    cta: "Start with one task",
    to: BOOK_A_PILOT_PATH,
  },
  {
    icon: Cable,
    title: "Specialised models",
    forWhom: "You work with parts that bend",
    body: "AI models designed for flexible parts, wire harnesses and delicate assembly.",
    status: "In development, open for pilots",
    cta: "Tell us about your part",
    to: FLEXIBLE_PARTS_CONTACT,
  },
  {
    icon: Cpu,
    title: "Operating system for new robots",
    forWhom: "You are bringing in new robots",
    body: "Lets a new robot generate skills on the fly in the field, and keeps them monitored and improving.",
    status: "In development",
    cta: "Talk to us",
    to: "/contact?interest=Partnership",
  },
];

export function Offers() {
  return (
    <Section id="offers" className="border-t border-border">
      <FadeUp className="max-w-3xl">
        <Kicker>What we offer</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">
          Choose where to start.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-[#13233B]">Three offers for automotive and manufacturing.</p>
      </FadeUp>
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {offers.map(({ icon: Icon, ...o }, i) => (
          <FadeUp key={o.title} delay={i * 0.07} className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-border bg-white p-8 shadow-[var(--shadow-card)]">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-primary">
                <Icon size={22} />
              </span>
              <h3 className="mt-6 text-2xl font-bold leading-tight text-foreground">{o.title}</h3>
              <p className="mt-2 text-[15px] font-semibold text-primary">{o.forWhom}</p>
              <p className="mt-4 text-[17px] leading-relaxed text-[#13233B]">{o.body}</p>
              <div className="mt-auto pt-8">
                <p className="text-sm text-muted-foreground">{o.status}</p>
                <Link to={o.to} className="mt-3 inline-block font-semibold text-primary hover:underline">
                  {o.cta} →
                </Link>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
