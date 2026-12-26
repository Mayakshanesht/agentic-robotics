import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { Clip } from "@/components/site/Clip";

export function Navigation() {
  return (
    <Section id="navigation" className="border-t border-border">
      <FadeUp className="max-w-3xl">
        <Kicker>Vision-language navigation</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">Say what you need. The robot finds its way.</h2>
        <p className="mt-5 text-lg leading-relaxed text-[#13233B]">
          One plain sentence is enough. The robot looks around, finds what you mean and walks there.
        </p>
      </FadeUp>
      <p className="mt-5 text-[15px] text-muted-foreground">In development. Both clips are simulations, shown at double speed.</p>
      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <FadeUp>
          <Clip
            src="/media/nav-find.mp4"
            poster="/media/nav-find-poster.jpg"
            alt="A simulated humanoid searches an office and stops in front of a yellow toolbox"
            kind="sim"
          />
          <h3 className="mt-3 text-xl font-bold text-foreground">Find the toolbox</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-[#13233B]">The robot does not see it at first, so it goes looking.</p>
        </FadeUp>
        <FadeUp delay={0.08}>
          <Clip
            src="/media/nav-fetch.mp4"
            poster="/media/nav-fetch-poster.jpg"
            alt="A simulated humanoid picks up a red bottle from a desk and carries it to another table"
            kind="sim"
          />
          <h3 className="mt-3 text-xl font-bold text-foreground">Bring the bottle</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-[#13233B]">It picks the bottle up and carries it to another table.</p>
        </FadeUp>
      </div>
    </Section>
  );
}
