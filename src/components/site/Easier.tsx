import { ArrowRight } from "lucide-react";
import { FadeUp, Kicker, Section } from "@/components/site/ui";

const changes = [
  { before: "Program every move", after: "Describe the task and show it" },
  { before: "Collect training data by hand", after: "Generate a dataset with our world models" },
  { before: "Find problems on the line", after: "Check test cases before the robot starts" },
  { before: "Start again when a part changes", after: "Improve the skill you already have" },
];

/** What gets easier for a customer, compared with the usual way of automating a task. */
export function Easier() {
  return (
    <Section id="easier" className="border-t border-border bg-white">
      <FadeUp className="max-w-3xl">
        <Kicker>What gets easier</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">Less effort for every new task.</h2>
      </FadeUp>
      <FadeUp delay={0.05}>
        <div className="mt-10 hidden grid-cols-[1fr_auto_1.3fr] gap-x-10 pb-3 text-sm font-bold sm:grid">
          <span className="text-[#475569]">The usual way</span>
          <span className="w-[22px]" />
          <span className="text-primary">With CloudBee</span>
        </div>
        <ul className="mt-8 divide-y divide-border border-y border-border sm:mt-0">
          {changes.map((c) => (
            <li key={c.before} className="grid items-center gap-x-10 gap-y-1 py-6 sm:grid-cols-[1fr_auto_1.3fr]">
              <span className="text-[17px] text-[#475569]">{c.before}</span>
              <ArrowRight size={22} className="hidden text-primary sm:block" />
              <span className="text-xl font-bold text-foreground lg:text-2xl">{c.after}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-[15px] text-[#475569]">Today, our team does this with you in guided pilots. Self-service and improvement during operation are in development.</p>
      </FadeUp>
    </Section>
  );
}
