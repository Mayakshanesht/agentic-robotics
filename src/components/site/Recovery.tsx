import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { RecoveryFigure } from "@/components/site/anim/RecoveryFigure";

const points = [
  { title: "It notices", body: "The robot checks each step, so a failed one is caught before the next begins." },
  { title: "It tries again", body: "It goes back to the failed step instead of stopping the whole task." },
  { title: "You see why", body: "A clear report shows how often a skill succeeds, where it struggles and what changed." },
];

export function Recovery() {
  return (
    <Section id="recovery" className="border-t border-border bg-white">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <FadeUp>
          <Kicker>3 · Recovery and analytics</Kicker>
          <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">When a step fails, the robot tries again.</h2>
          <dl className="mt-8 space-y-6">
            {points.map((p) => (
              <div key={p.title}>
                <dt className="text-xl font-bold text-foreground">{p.title}</dt>
                <dd className="mt-1.5 text-[17px] leading-relaxed text-[#13233B]">{p.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-[15px] text-muted-foreground">In development. In pilots, our team reports the results with you.</p>
        </FadeUp>
        <FadeUp delay={0.1} className="flex justify-center">
          <RecoveryFigure />
        </FadeUp>
      </div>
    </Section>
  );
}
