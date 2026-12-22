import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export type ClipKind = "real" | "sim" | "illustration";

const LABEL: Record<ClipKind, string> = { real: "Real robot", sim: "Simulation", illustration: "Illustration" };

/** Every demo says what it is, so a simulated run is never mistaken for hardware. */
export function KindBadge({ kind, label, className = "" }: { kind: ClipKind; label?: string; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
        kind === "real" ? "bg-primary text-white" : "border border-border bg-white text-[#13233B]"
      } ${className}`}
    >
      {kind === "real" && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
      {label ?? LABEL[kind]}
    </span>
  );
}

/** One of our own clips. Plays muted while on screen, never under reduced motion. */
export function Clip({
  src,
  poster,
  alt,
  kind,
  label,
  aspect = "aspect-video",
  position = "object-center",
  controls = true,
  className = "",
}: {
  src: string;
  poster: string;
  alt: string;
  kind: ClipKind;
  /** Replaces the badge text when a clip mixes sources, e.g. "Real and simulated". */
  label?: string;
  aspect?: string;
  /** Which part of the frame to keep when it is cropped, e.g. "object-top". */
  position?: string;
  controls?: boolean;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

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
  }, [reduce, src]);

  return (
    <div>
      <div className={`overflow-hidden rounded-2xl border border-border bg-[#0A1C33] shadow-[var(--shadow-card)] ${className}`}>
        <video
          ref={ref}
          src={src}
          poster={poster}
          controls={controls}
          muted
          loop
          playsInline
          preload="none"
          aria-label={alt}
          className={`${aspect} ${position} w-full object-cover`}
        />
      </div>
      <KindBadge kind={kind} label={label} className="mt-4" />
    </div>
  );
}
