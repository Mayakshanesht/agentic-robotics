import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Check, MessageSquareText } from "lucide-react";
import { KindBadge } from "@/components/site/Clip";
import { stepAt, type Mission } from "@/data/missions";

/** The words the robot was given, shown above its video. */
export function CommandBar({ command, compact = false }: { command: string; compact?: boolean }) {
  return (
    <div className={`flex items-start gap-3 bg-[#0A1C33] text-white ${compact ? "px-3.5 py-2.5 sm:px-5 sm:py-3.5" : "px-5 py-4 sm:px-6"}`}>
      <MessageSquareText aria-hidden className={`mt-0.5 shrink-0 text-[#5EEAD4] ${compact ? "h-4 w-4 sm:h-5 sm:w-5" : "h-5 w-5"}`} />
      <p className={`font-semibold leading-snug ${compact ? "text-[13px] sm:text-[17px]" : "text-[17px] sm:text-lg"}`}>
        <span className="sr-only">Command</span> <q>{command}</q>
      </p>
    </div>
  );
}

/** A long task: the command, the robot carrying it out, and the step it is on. */
export function CommandClip({ mission, flip = false }: { mission: Mission; flip?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  const jump = (at: number) => {
    const el = ref.current;
    if (!el) return;
    el.currentTime = at + 0.05;
    if (!reduce) void el.play().catch(() => {});
  };

  return (
    <div className={`grid items-center gap-8 lg:gap-12 ${flip ? "lg:grid-cols-[1fr_1.9fr]" : "lg:grid-cols-[1.9fr_1fr]"}`}>
      <div className={`overflow-hidden rounded-2xl border border-border bg-[#0A1C33] shadow-[var(--shadow-card)] ${flip ? "lg:order-2" : ""}`}>
        <CommandBar command={mission.command} />
        <video
          ref={ref}
          src={mission.src}
          poster={mission.poster}
          controls
          muted
          loop
          playsInline
          preload="none"
          aria-label={mission.alt}
          onTimeUpdate={(e) => setStep(stepAt(mission, e.currentTarget.currentTime))}
          className="aspect-video w-full object-cover"
        />
      </div>
      <div>
        <KindBadge kind="sim" />
        <h3 className="mt-4 text-2xl font-extrabold tracking-[-0.5px] text-foreground">{mission.title}</h3>
        <ol className="mt-5 space-y-1">
          {mission.steps.map((s, i) => (
            <li key={s.text}>
              <button
                type="button"
                aria-current={i === step ? "step" : undefined}
                onClick={() => jump(s.at)}
                className={`flex w-full items-center gap-3.5 rounded-xl px-3 py-2.5 text-left text-[17px] transition-colors ${
                  i === step ? "bg-secondary font-bold text-foreground" : "text-[#475569] hover:text-primary"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[13px] font-bold ${
                    i <= step ? "bg-primary text-white" : "border border-[#CBD5E1] bg-white text-[#475569]"
                  }`}
                >
                  {i < step ? <Check aria-hidden size={15} /> : i + 1}
                </span>
                <span>{s.text}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** The same idea for the homepage carousel: one card, no controls. */
export function CommandCard({
  mission,
  load,
  videoRef,
}: {
  mission: Mission;
  load: boolean;
  videoRef: (el: HTMLVideoElement | null) => void;
}) {
  const [step, setStep] = useState(0);
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-border bg-white shadow-[0_24px_60px_rgba(11,27,51,0.14)]">
      <CommandBar command={mission.command} compact />
      <div className="relative">
        <video
        ref={videoRef}
        src={load ? mission.src : undefined}
        poster={load ? mission.poster : undefined}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={mission.alt}
        onTimeUpdate={(e) => setStep(stepAt(mission, e.currentTarget.currentTime))}
        className="aspect-[2/1] w-full object-cover sm:aspect-video"
      />
        <p className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-foreground shadow-sm sm:hidden">
          {mission.steps[step].text}
        </p>
      </div>
      <ol className="hidden grid-cols-5 sm:grid">
        {mission.steps.map((s, i) => (
          <li
            key={s.text}
            className={`border-t-[3px] px-2 py-3 text-center text-[13px] font-semibold leading-tight transition-colors xl:text-[14px] ${
              i <= step ? "border-primary" : "border-[#E2E8F0]"
            } ${i === step ? "text-foreground" : "text-[#64748B]"}`}
          >
            {s.text}
          </li>
        ))}
      </ol>
    </div>
  );
}
