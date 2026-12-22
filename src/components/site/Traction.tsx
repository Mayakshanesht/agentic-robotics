import { FadeUp, Kicker, Section } from "@/components/site/ui";

/** Status only. Accelerator selections are kept apart from the grants. Deals in progress, customer niches and pipeline stay private. */
const tiles = [
  { big: "Pilots", label: "running with industrial companies", detail: "Results are shared under NDA" },
  { big: "Own lab", label: "with real robots in Aachen", detail: "At the Collective Incubator" },
  { big: "Non-dilutive", label: "grant funding", detail: "EXIST Gründungsstipendium · WestAI compute grant" },
  { big: "Selected", label: "for the Nurture programme", detail: "From CDL Paris and HEC Paris" },
];

export function Traction() {
  return (
    <Section id="pilots" className="border-t border-border">
      <FadeUp className="max-w-3xl">
        <Kicker>Where we are</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
          Working with industry from day one.
        </h2>
      </FadeUp>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tiles.map((t, i) => (
          <FadeUp key={t.big} delay={i * 0.07} className="h-full">
            <div className="h-full rounded-2xl border border-border bg-white p-7 shadow-[var(--shadow-card)]">
              <div className="text-2xl font-extrabold leading-tight text-primary lg:text-[1.7rem]">{t.big}</div>
              <div className="mt-2 font-semibold text-foreground">{t.label}</div>
              <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.detail}</div>
            </div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
