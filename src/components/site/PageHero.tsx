import type { ReactNode } from "react";
import { FadeUp, Kicker } from "@/components/site/ui";

/** Shared page opening: one kicker, one headline, one paragraph, then actions. */
export function PageHero({ kicker, title, body, children, aside }: { kicker: string; title: ReactNode; body: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="bg-hero-gradient pt-28 lg:pt-36">
      <div className={`section-container pb-14 lg:pb-20 ${aside ? "grid items-center gap-12 lg:grid-cols-2" : ""}`}>
        <FadeUp className="min-w-0 max-w-3xl">
          <Kicker>{kicker}</Kicker>
          <h1 className="mt-5 text-[2.5rem] font-extrabold leading-[1.05] tracking-[-1.5px] lg:text-[3.25rem]">{title}</h1>
          <p className="mt-6 text-lg leading-relaxed text-[#13233B]">{body}</p>
          {children && <div className="mt-8 flex flex-wrap items-center gap-4">{children}</div>}
        </FadeUp>
        {aside && <FadeUp delay={0.1} className="min-w-0">{aside}</FadeUp>}
      </div>
    </section>
  );
}

export const secondaryButton =
  "inline-flex items-center justify-center rounded-full border border-primary/40 bg-white px-7 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary";
