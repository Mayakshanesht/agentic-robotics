import { Link } from "react-router-dom";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { KindBadge } from "@/components/site/Clip";
import { CableInsertion } from "@/components/site/anim/CableInsertion";

export const FLEXIBLE_PARTS_CONTACT = "/contact?interest=Pilot%20Program&topic=flexible-parts";

export function CableFigure() {
  return (
    <div className="relative rounded-2xl border border-border bg-white p-4 shadow-[var(--shadow-card)]">
      <CableInsertion />
      <KindBadge kind="illustration" className="absolute left-7 top-7" />
    </div>
  );
}

export function FlexibleParts() {
  return (
    <Section id="flexible-parts" className="border-t border-border bg-[#E6F5F3]">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <FadeUp>
          <Kicker>Our specialty</Kicker>
          <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
            Working with wire harnesses or flexible parts?
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#13233B]">
            You don't have to start from zero. We are developing AI models specifically for cables, connectors, hoses
            and seals, ready to be adapted to your robot, your parts and your use case.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link to={FLEXIBLE_PARTS_CONTACT} className="btn-pilot px-7 py-3.5 text-base">
              Tell us about your part
            </Link>
            <Link to="/flexible-parts" className="font-semibold text-primary hover:underline">
              How we approach it →
            </Link>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">In development. We are looking for first pilot partners.</p>
        </FadeUp>
        <FadeUp delay={0.1}>
          <CableFigure />
        </FadeUp>
      </div>
    </Section>
  );
}
