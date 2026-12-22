import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { FLEXIBLE_PARTS_CONTACT } from "@/components/site/FlexibleParts";
import { BOOK_A_PILOT_PATH } from "@/data/company";

const starts = [
  { who: "I have a robot and a task", what: "Create and improve the skill with our team in a pilot.", to: BOOK_A_PILOT_PATH },
  { who: "I work with cables or flexible parts", what: "Start from the models we are building for parts that bend.", to: FLEXIBLE_PARTS_CONTACT },
  { who: "I am bringing in new robots", what: "Talk to us about running them on our operating system.", to: "/contact?interest=Partnership" },
];

export function StartHere() {
  return (
    <Section id="start" className="border-t border-border">
      <FadeUp className="max-w-3xl">
        <Kicker>Start here</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">What do you need?</h2>
      </FadeUp>
      <ul className="mt-10 divide-y divide-border border-y border-border">
        {starts.map((s) => (
          <li key={s.who}>
            <Link to={s.to} className="group grid items-center gap-x-8 gap-y-1 py-6 sm:grid-cols-[1fr_1.2fr_auto] lg:py-7">
              <span className="text-xl font-bold text-foreground transition-colors group-hover:text-primary lg:text-2xl">{s.who}</span>
              <span className="text-[17px] leading-relaxed text-[#13233B]">{s.what}</span>
              <ArrowRight size={22} className="hidden text-primary transition-transform group-hover:translate-x-1 sm:block" />
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
