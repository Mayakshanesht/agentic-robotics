import { Link } from "react-router-dom";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { secondaryButton } from "@/components/site/PageHero";
import { FLEXIBLE_PARTS_CONTACT } from "@/components/site/FlexibleParts";
import { BOOK_A_PILOT_PATH } from "@/data/company";

export function TwoPaths() {
  return (
    <Section id="start" className="border-t border-border">
      <FadeUp className="max-w-3xl">
        <Kicker>Two ways to start</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
          Bring your task, or start from our models.
        </h2>
      </FadeUp>
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <FadeUp className="h-full">
          <div className="flex h-full flex-col items-start rounded-2xl border border-border bg-white p-8 shadow-[var(--shadow-card)]">
            <h3 className="text-2xl font-bold text-foreground">I have a task for my robot</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-[#13233B]">
              Create the skill on the platform with our team beside you, and keep it improving once it runs.
            </p>
            <Link to={BOOK_A_PILOT_PATH} className="btn-pilot mt-8 px-7 py-3.5 text-base">
              Start with one task
            </Link>
          </div>
        </FadeUp>
        <FadeUp delay={0.08} className="h-full">
          <div className="flex h-full flex-col items-start rounded-2xl border border-border bg-white p-8 shadow-[var(--shadow-card)]">
            <h3 className="text-2xl font-bold text-foreground">I have flexible parts or wire harnesses</h3>
            <p className="mt-3 text-[17px] leading-relaxed text-[#13233B]">
              Start from the models we are building for parts that bend, then adapt them to your robot and variants.
            </p>
            <Link to={FLEXIBLE_PARTS_CONTACT} className={`${secondaryButton} mt-8`}>
              Tell us about your part
            </Link>
          </div>
        </FadeUp>
      </div>
    </Section>
  );
}
