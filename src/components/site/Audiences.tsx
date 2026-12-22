import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FadeUp, Kicker, Section } from "@/components/site/ui";

/** One story, told once for each reader: skills are missing, we make them easy to build, and they keep improving. */
const readers = [
  {
    who: "For manufacturers",
    what: "New skills without the long project",
    body: "Show the task instead of programming every move. Start with one video of your work cell and a task description or a couple of demonstrations, on the robots you choose.",
    cta: { label: "See what gets easier", to: "/pilots" },
  },
  {
    who: "For researchers",
    what: "Hard questions, real robots",
    body: "Work on touch, flexible parts and learning from failure. Test your ideas in our lab in Aachen, on tasks that industry needs solved.",
    cta: { label: "See the open questions", to: "/research" },
  },
  {
    who: "For investors",
    what: "The missing layer between robots and work",
    body: "Robots can be bought, skills cannot. We offer the platform to build them, models for the hardest assembly and the system that keeps them improving.",
    cta: { label: "Read the investor page", to: "/investors" },
  },
];

export function Audiences() {
  return (
    <Section id="industrial-physical-ai" className="border-t border-border">
      <FadeUp className="max-w-4xl">
        <Kicker>Industrial physical AI</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[3rem] lg:tracking-[-1.5px]">AI that does real work, with real parts.</h2>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#13233B] lg:text-xl lg:leading-relaxed">
          With physical AI, a robot learns a task from examples instead of following a fixed program. We build it for industry, starting with automotive and manufacturing.
        </p>
      </FadeUp>
      <div className="mt-12 grid gap-y-12 lg:mt-16 lg:grid-cols-3 lg:divide-x lg:divide-border">
        {readers.map((r, i) => (
          <FadeUp key={r.who} delay={i * 0.08} className={`flex flex-col items-start ${i ? "lg:pl-10" : ""} ${i < 2 ? "lg:pr-10" : ""}`}>
            <p className="text-lg font-bold text-primary">{r.who}</p>
            <h3 className="mt-3 text-2xl font-bold leading-snug text-foreground">{r.what}</h3>
            <p className="mb-7 mt-3 text-[17px] leading-relaxed text-[#13233B]">{r.body}</p>
            <Link to={r.cta.to} className="mt-auto inline-flex items-center gap-2 text-[17px] font-semibold text-primary hover:underline">
              {r.cta.label} <ArrowRight size={17} />
            </Link>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
