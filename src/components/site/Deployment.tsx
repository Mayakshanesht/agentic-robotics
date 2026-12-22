import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { Clip } from "@/components/site/Clip";

export function Deployment() {
  return (
    <Section id="deployment" className="border-t border-border bg-white">
      <FadeUp className="max-w-3xl">
        <Kicker>Deployment</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">You approve. One click deploys.</h2>
        <p className="mt-5 text-lg leading-relaxed text-[#13233B]">
          One operating system for new and existing robots, designed so a robot can take on new skills in the field.
        </p>
      </FadeUp>
      <p className="mt-5 text-[15px] text-muted-foreground">One-click deployment is in development. In pilots, our team deploys with you.</p>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <FadeUp>
          <Clip
            src="/videos/robot-demo.mp4"
            poster="/media/robot-demo-poster.jpg"
            alt="Three real robot arms hand a screwdriver from one to the next and place it in a box"
            kind="real"
            position="object-top"
          />
          <h3 className="mt-3 text-xl font-bold text-foreground">Three arms, one task</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-[#13233B]">They pass a screwdriver along and box it, at real speed.</p>
        </FadeUp>
        <FadeUp delay={0.08}>
          <Clip
            src="/media/g1-walk.mp4"
            poster="/media/g1-walk-poster.jpg"
            alt="A simulated humanoid walks across a virtual twin of our lab and lifts a screwdriver from the bench"
            kind="sim"
          />
          <h3 className="mt-3 text-xl font-bold text-foreground">Humanoid, longer task</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-[#13233B]">It walks to the bench in a virtual twin of our lab and lifts a screwdriver.</p>
        </FadeUp>
      </div>
    </Section>
  );
}
