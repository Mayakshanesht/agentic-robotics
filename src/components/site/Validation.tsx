import { Check, ShieldCheck, TriangleAlert } from "lucide-react";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { KindBadge } from "@/components/site/Clip";

const points = [
  { title: "Generate the dataset", body: "Use the world models we train to create synthetic data for your task, with vision, touch and force." },
  { title: "Validate with test cases", body: "Choose the situations that matter to you and see how the skill handles each one." },
  { title: "Analyse safety", body: "Link your safety requirements to test cases and see what is still open." },
];

const cases = [
  { label: "Part in a new position", ok: true },
  { label: "Different lighting", ok: true },
  { label: "Another part variant", ok: false },
];

/** Outcome level only. The figure is drawn and carries no measured values. */
export function Validation() {
  return (
    <Section id="validation" className="border-t border-border bg-white">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <FadeUp>
          <Kicker>Data, tests and safety</Kicker>
          <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">Tested before it touches your line.</h2>
          <dl className="mt-8 space-y-6">
            {points.map((p) => (
              <div key={p.title}>
                <dt className="text-xl font-bold text-foreground">{p.title}</dt>
                <dd className="mt-1.5 text-[17px] leading-relaxed text-[#13233B]">{p.body}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 text-[15px] text-[#475569]">Supports your own safety assessment. It does not replace certification of the robot cell.</p>
        </FadeUp>
        <FadeUp delay={0.08}>
          <div
            role="img"
            aria-label="Illustration: a list of test cases, two passed and one needing work, and a safety review with one open point"
            className="rounded-[28px] border border-[#DCE6F0] bg-gradient-to-br from-[#E3EEFA] to-[#E6F5F3] p-5 sm:p-9"
          >
            <div className="rounded-2xl bg-white p-6 shadow-[0_30px_80px_-30px_rgba(0,63,143,0.35)] sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className="text-lg font-bold text-foreground">Test cases</span>
                <KindBadge kind="illustration" />
              </div>
              <ul className="mt-4 divide-y divide-[#E2E8F0]">
                {cases.map((c) => (
                  <li key={c.label} className="flex items-center gap-3 py-3.5 text-[16px] font-medium text-foreground">
                    {c.ok ? <Check size={20} strokeWidth={3} className="shrink-0 text-primary" /> : <TriangleAlert size={20} className="shrink-0 text-[#B45309]" />}
                    {c.label}
                    <span className={`ml-auto text-right text-[15px] font-semibold ${c.ok ? "text-primary" : "text-[#B45309]"}`}>{c.ok ? "Passed" : "Needs work"}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center gap-4 rounded-xl bg-[#F1F7FC] p-4">
                <ShieldCheck size={28} className="shrink-0 text-[#003F8F]" />
                <span className="text-[16px] font-semibold text-foreground">
                  Safety review <span className="block text-[15px] font-normal text-[#13233B]">One point to resolve before approval</span>
                </span>
              </div>
            </div>
          </div>
        </FadeUp>
      </div>
    </Section>
  );
}
