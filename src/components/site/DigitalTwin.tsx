import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { Clip, type ClipKind } from "@/components/site/Clip";
import { useIsMobile } from "@/hooks/use-mobile";

const bench: { src: string; kind: ClipKind; title: string; body: string; alt: string }[] = [
  { src: "bench-real", kind: "real", title: "The real bench", body: "Our robot moves a steel bottle, seen from above at 1.5x speed.", alt: "Overhead view of a real robot hand moving a steel bottle across a bench in our lab" },
  { src: "bench-twin", kind: "sim", title: "Its twin", body: "The same bench and task, rebuilt in simulation.", alt: "The same overhead view in simulation, with a virtual robot hand moving the bottle" },
  { src: "practice-close", kind: "sim", title: "One practice run", body: "A closer look at the grasp, the lift and setting it down.", alt: "Close view of a simulated robot hand grasping, lifting and placing a steel bottle" },
];

/** Real cell beside its twin, then an explorable 3D version. The 3D bundle loads only in view. */
export function DigitalTwin() {
  const onPhone = useIsMobile();
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = video.current;
    if (!el || reduce) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduce]);

  return (
    <Section id="digital-twin" className="border-t border-border bg-white">
      <FadeUp className="max-w-3xl">
        <Kicker>1 · Synthetic data</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
          One walk through your cell with a phone. Then a room a robot can practise in.
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-[#13233B]">
          We rebuild your cell as a twin and put your task through it thousands of times, across the variety a real
          line produces. Every run records what the robot sees and what it feels.
        </p>
      </FadeUp>

      <FadeUp delay={0.08} className="mt-10">
        <div className="-mx-6 overflow-hidden border border-x-0 border-border bg-[#0A1C33] shadow-[var(--shadow-card)] md:mx-0 md:rounded-2xl md:border-x">
          <video
            ref={video}
            src={onPhone ? "/media/twin-compare-mobile.mp4" : "/media/twin-compare.mp4"}
            poster={onPhone ? "/media/twin-compare-mobile-poster.jpg" : "/media/twin-compare-poster.jpg"}
            controls
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="One phone video of a room becomes its digital twin, shown side by side with the filmed room, then variations of it"
            className={`${onPhone ? "aspect-[640/724]" : "aspect-[1280/362]"} w-full`}
          />
        </div>
        <p className="mt-3 px-6 text-sm text-muted-foreground md:px-0">
          {onPhone ? "Filmed above, the twin below." : "Filmed on the left, the twin on the right."} One video in, a
          twin and its variations out.
        </p>
      </FadeUp>

      <h3 className="mt-14 text-2xl font-bold text-foreground">The same bench, real and simulated.</h3>
      <div className="mt-6 grid gap-8 md:grid-cols-3">
        {bench.map((c, i) => (
          <FadeUp key={c.src} delay={i * 0.06}>
            <Clip src={`/media/${c.src}.mp4`} poster={`/media/${c.src}-poster.jpg`} alt={c.alt} kind={c.kind} aspect="aspect-[4/3]" controls={false} />
            <h4 className="mt-3 text-xl font-bold text-foreground">{c.title}</h4>
            <p className="mt-1.5 text-[16px] leading-relaxed text-[#13233B]">{c.body}</p>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
