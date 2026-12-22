import { Check, RotateCcw, X } from "lucide-react";

const steps = [
  { label: "Pick up the cable", state: "ok" },
  { label: "Insert the connector", state: "fail", note: "Not seated" },
  { label: "Try again", state: "retry", note: "Seated" },
  { label: "Close the clip", state: "ok" },
] as const;

const runs = [0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0];

/** Drawn example of one run and its report. Carries no measured values. */
export function RecoveryFigure() {
  return (
    <div
      role="img"
      aria-label="Illustration: a robot notices that a connector is not seated, tries again and finishes the task. A report below marks which runs needed a second try."
      className="w-full max-w-[540px] rounded-2xl border border-border bg-white p-4 shadow-[var(--shadow-elevated)] sm:p-7"
    >
      <div className="flex items-center justify-between text-[13px] font-semibold text-muted-foreground">
        <span>One run</span>
        <span className="rounded-full border border-border px-2.5 py-0.5 text-xs">Illustration</span>
      </div>
      <ol className="mt-3 space-y-1.5 sm:mt-4 sm:space-y-2.5">
        {steps.map((s) => {
          const bad = s.state === "fail";
          const Icon = bad ? X : s.state === "retry" ? RotateCcw : Check;
          return (
            <li
              key={s.label}
              className={`flex items-center gap-3 rounded-xl border px-3 py-1.5 sm:px-4 sm:py-3 ${bad ? "border-[#F3C9A5] bg-[#FFF7ED]" : s.state === "retry" ? "border-primary/40 bg-secondary" : "border-border bg-[#F8FAFC]"}`}
            >
              <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white ${bad ? "bg-[#B45309]" : "bg-primary"}`}>
                <Icon size={13} strokeWidth={3} />
              </span>
              <span className="text-[14px] font-semibold text-foreground sm:text-[16px]">{s.label}</span>
              {"note" in s && <span className={`ml-auto text-[13px] font-medium ${bad ? "text-[#B45309]" : "text-primary"}`}>{s.note}</span>}
            </li>
          );
        })}
      </ol>
      <div className="mt-6 hidden sm:block">
        <div className="text-[13px] font-semibold text-muted-foreground">Recent runs</div>
        <div className="mt-2.5 flex gap-1.5">
          {runs.map((r, i) => (
            <span key={i} className={`h-8 flex-1 rounded ${r ? "bg-[#F0A868]" : "bg-[#5EB8AE]"}`} />
          ))}
        </div>
        <div className="mt-3 flex gap-5 text-[13px] text-[#13233B]">
          <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-[#5EB8AE]" /> First try</span>
          <span className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-sm bg-[#F0A868]" /> Needed a second try</span>
        </div>
      </div>
    </div>
  );
}
