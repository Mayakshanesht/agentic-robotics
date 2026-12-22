import { Link } from "react-router-dom";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { secondaryButton } from "@/components/site/PageHero";

const questions = [
  { q: "How does a robot learn to feel?", a: "Vision ends where contact begins. Touch and force have to become part of what a model learns." },
  { q: "How do you handle parts that bend?", a: "Cables and hoses never look the same twice, so a skill has to adapt while it works." },
  { q: "What carries over from simulation?", a: "Practice in simulation only counts when it holds on the real robot." },
  { q: "How does a robot learn from failure?", a: "A failed step should lead to a second try, and to a better skill next time." },
];

/** For researchers and students: the topics in plain words, without how we approach them. */
export function OpenQuestions() {
  return (
    <Section id="questions" className="border-t border-border bg-white">
      <FadeUp className="max-w-3xl">
        <Kicker>For researchers</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">Four open questions we work on.</h2>
      </FadeUp>
      <dl className="mt-10 divide-y divide-border border-y border-border">
        {questions.map((x) => (
          <div key={x.q} className="grid gap-x-10 gap-y-2 py-6 sm:grid-cols-[1fr_1.2fr] lg:py-7">
            <dt className="text-xl font-bold text-foreground lg:text-2xl">{x.q}</dt>
            <dd className="text-[17px] leading-relaxed text-[#13233B]">{x.a}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-9 flex flex-wrap gap-4">
        <Link to="/careers" className="btn-pilot px-7 py-3.5 text-base">See open roles</Link>
        <Link to="/contact?interest=Research%20Collaboration" className={secondaryButton}>Propose a collaboration</Link>
      </div>
    </Section>
  );
}
