import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { Clip } from "@/components/site/Clip";

/** Hardware first, then the simulated humanoid run. Figures are read off the clips themselves. */
export function Proof() {
  return (
    <Section id="see-it-work" className="border-t border-border">
      <FadeUp className="max-w-3xl">
        <Kicker>See it work</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
          Long tasks, step by step.
        </h2>
      </FadeUp>
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <FadeUp>
          <Clip
            src="/videos/robot-demo.mp4"
            poster="/media/robot-demo-poster.jpg"
            alt="Three real robot arms in our lab hand a screwdriver from one to the next and place it in a box"
            kind="real"
            position="object-top"
          />
          <h3 className="mt-3 text-xl font-bold text-foreground">Three arms, two handovers</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-[#13233B]">
            The arms pass a screwdriver along the bench and place it in the box in 41 seconds, shown at real speed.
          </p>
        </FadeUp>
        <FadeUp delay={0.08}>
          <Clip
            src="/media/g1-walk.mp4"
            poster="/media/g1-walk-poster.jpg"
            alt="A simulated Unitree G1 humanoid walks across a virtual twin of our lab and lifts a screwdriver from the bench"
            kind="sim"
          />
          <h3 className="mt-3 text-xl font-bold text-foreground">Walk to the bench, then pick up the tool</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-[#13233B]">
            A Unitree G1 crosses the virtual twin of our own lab, reaches the bench and lifts a screwdriver without
            falling.
          </p>
        </FadeUp>
      </div>
    </Section>
  );
}
