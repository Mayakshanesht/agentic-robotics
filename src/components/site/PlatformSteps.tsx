import { Link } from "react-router-dom";
import { Database, ListTree, RefreshCw, Rocket, ScanLine, SlidersHorizontal } from "lucide-react";
import { FadeUp, Kicker, Section } from "@/components/site/ui";

const steps = [
  { icon: ScanLine, title: "Ground", body: "Film your work cell and describe the task, or show it a couple of times.", get: "A virtual twin of your cell" },
  { icon: Database, title: "Generate", body: "The task is practised in many situations, with vision, touch and force recorded together.", get: "Contact-rich training data" },
  { icon: SlidersHorizontal, title: "Adapt", body: "The AI model is fitted to your robot, your gripper and your parts.", get: "A model for your task" },
  { icon: ListTree, title: "Plan", body: "Long tasks are split into steps, with a way back when one of them fails.", get: "A plan that can recover" },
  { icon: Rocket, title: "Deploy", body: "Review the test results, then approve and deploy in one click.", get: "A tested skill on your robot" },
  { icon: RefreshCw, title: "Improve", body: "Failures become new training data, and a better version is tested for release.", get: "A skill that keeps learning" },
];

export const PLATFORM_STATUS = "Available today through guided pilots with our team. Self-service is in development.";

export function PlatformSteps({ link = true }: { link?: boolean }) {
  return (
    <Section id="platform" className="border-t border-border bg-white">
      <FadeUp className="max-w-3xl">
        <Kicker>One platform</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
          From a video of your cell to a skill on your robot.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-[#13233B]">
          Six steps in one place, so data, model and robot stay in step. You stay in control of what goes live.
        </p>
      </FadeUp>
      <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map(({ icon: Icon, ...s }, i) => (
          <li key={s.title}>
            <FadeUp delay={(i % 3) * 0.06} className="h-full">
              <div className="flex h-full flex-col rounded-2xl border border-border bg-[#F8FAFC] p-7">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-primary">
                    <Icon size={20} />
                  </span>
                  <span className="text-sm font-bold text-muted-foreground">{i + 1}</span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-[#13233B]">{s.body}</p>
                <p className="mt-auto pt-5 text-sm font-semibold text-primary">{s.get}</p>
              </div>
            </FadeUp>
          </li>
        ))}
      </ol>
      <FadeUp className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-[15px] text-muted-foreground">{PLATFORM_STATUS}</p>
        {link && (
          <Link to="/platform" className="font-semibold text-primary hover:underline">
            Explore the platform →
          </Link>
        )}
      </FadeUp>
    </Section>
  );
}
