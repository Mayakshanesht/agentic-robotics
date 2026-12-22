import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { RecoveryFigure } from "@/components/site/anim/RecoveryFigure";
import { KindBadge, type ClipKind } from "@/components/site/Clip";
import { secondaryButton } from "@/components/site/PageHero";
import { BOOK_A_PILOT_PATH } from "@/data/company";
import lecture from "@/assets/hero/slide-lecture.webp";
import pitch from "@/assets/hero/slide-pitch.webp";

type Slide = {
  tab: string;
  title: [string, string];
  body: string;
  cta: { label: string; to: string };
  more: { label: string; to: string };
  /** Without a clip or photos, the slide shows the recovery illustration. */
  clip?: string;
  poster?: string;
  position?: string;
  /** Large screens: where the footage starts and how it fades into the page. */
  frame?: string;
  kind: ClipKind;
  caption: string;
  alt?: string;
  /** Replaces the default badge text. */
  label?: string;
  /** Shows the whole clip in a frame instead of cropping it to the edge. */
  framed?: boolean;
  /** Two photos that take turns while the slide is shown. */
  photos?: { src: string; alt: string; position: string }[];
  ms?: number;
};

const FADE_WIDE =
  "lg:[mask-image:linear-gradient(to_right,transparent,rgba(0,0,0,0.1)_16%,rgba(0,0,0,0.55)_34%,black_50%)]";
const FADE_SHORT =
  "lg:left-[24%] lg:w-[76%] lg:[mask-image:linear-gradient(to_right,transparent,rgba(0,0,0,0.6)_14%,black_28%)]";
const FADE_ARMS =
  "lg:left-[8%] lg:w-[92%] lg:[mask-image:linear-gradient(to_right,transparent,rgba(0,0,0,0.6)_12%,black_24%)]";

/** The promise first, then the web app, one slide for each of the four things we build, and the people behind it. */
const slides: Slide[] = [
  {
    tab: "Overview",
    title: ["Build robots that", "improve themselves."],
    body: "Data, models, recovery and deployment in one platform. For automotive and manufacturing.",
    cta: { label: "Start with one task", to: BOOK_A_PILOT_PATH },
    more: { label: "See the platform", to: "/platform" },
    clip: "/media/learn-1-show.mp4",
    poster: "/media/learn-1-show-poster.jpg",
    position: "object-[22%_50%]",
    frame: FADE_WIDE,
    kind: "real",
    caption: "Guided by a person",
    alt: "A two-armed robot with dexterous hands grasps a steel bottle in our lab, guided by a person",
  },
  {
    tab: "Web app",
    title: ["Build a skill in", "your browser."],
    body: "Describe the task, generate the data, train the model and connect your robot. In development, used today in guided pilots.",
    cta: { label: "See the web app", to: "/platform#web-app" },
    more: { label: "Join the waitlist", to: "/pilots#waitlist" },
    clip: "/media/app-tour.mp4",
    poster: "/media/app-tour-poster.jpg",
    framed: true,
    kind: "sim",
    label: "Web app",
    caption: "With simulation",
    alt: "A tour of the CloudBee web app: a task is described, a dataset is generated, a model is trained and a robot is connected",
    ms: 25000,
  },
  {
    tab: "Data",
    title: ["Data that knows", "how things feel."],
    body: "Synthetic training data with vision, touch and force, generated from one video or a few demonstrations.",
    cta: { label: "See how it works", to: "/platform#data" },
    more: { label: "Start a pilot", to: BOOK_A_PILOT_PATH },
    clip: "/media/data-runs.mp4",
    poster: "/media/data-runs-poster.jpg",
    position: "object-center",
    frame: FADE_SHORT,
    kind: "sim",
    caption: "One task, many practice runs",
    alt: "A grid of simulated practice runs of the same grasping task, each slightly different",
  },
  {
    tab: "Models",
    title: ["Models made for", "delicate work."],
    body: "We train and design foundation models for your robot and task, with a focus on flexible parts and wire harnesses.",
    cta: { label: "See our models", to: "/platform#models" },
    more: { label: "Flexible parts", to: "/flexible-parts" },
    clip: "/media/teleop-hands.mp4",
    poster: "/media/teleop-hands-poster.jpg",
    position: "object-[50%_50%] lg:object-[4%_50%]",
    frame: FADE_SHORT,
    kind: "real",
    caption: "Recording a demonstration",
    alt: "A robot with two dexterous hands follows the arm and hand movements of a person wearing a headset",
  },
  {
    tab: "Recovery",
    title: ["When a step fails,", "it tries again."],
    body: "Robots that notice and recover from failures, with analytics that show you what happened. In development.",
    cta: { label: "See the loop", to: "/platform#recovery" },
    more: { label: "Talk to us", to: "/contact?interest=Partnership" },
    kind: "illustration",
    caption: "Example of one run",
  },
  {
    tab: "Deployment",
    title: ["One system.", "One click to deploy."],
    body: "An operating system for new and existing robots that puts approved skills to work. In development.",
    cta: { label: "See deployment", to: "/platform#deployment" },
    more: { label: "For investors", to: "/investors" },
    clip: "/media/arms-screwdriver.mp4",
    poster: "/media/arms-screwdriver-poster.jpg",
    position: "object-[0%_50%]",
    frame: FADE_ARMS,
    kind: "real",
    caption: "Passing a screwdriver, 2x speed",
    alt: "Robot arms in our lab pass a screwdriver along the bench and place it in an orange box, shown at double speed",
  },
  {
    tab: "Company",
    title: ["Built in Aachen,", "shown in person."],
    body: "We build in our own robot lab and present the work ourselves, to customers, students and investors.",
    cta: { label: "Meet the team", to: "/team" },
    more: { label: "For investors", to: "/investors" },
    kind: "real",
    label: "Photo",
    caption: "Mayur, our founder",
    photos: [
      { src: lecture, alt: "Mayur Waghchoure giving a guest lecture at the RWTH International Academy", position: "object-[72%_40%]" },
      { src: pitch, alt: "Mayur Waghchoure presenting CloudBee Robotics beside a large screen", position: "object-[60%_35%]" },
    ],
    ms: 10000,
  },
];

const SLIDE_MS = 8000;

export function Hero() {
  const reduce = useReducedMotion();
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const [seen, setSeen] = useState<Set<number>>(() => new Set([0]));
  const [second, setSecond] = useState(false);
  const running = !paused && !reduce;

  const go = (i: number) => setIdx((i + slides.length) % slides.length);

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % slides.length), slides[idx].ms ?? SLIDE_MS);
    return () => clearTimeout(t);
  }, [idx, running]);

  // Photo slides start on the first photo and move to the second halfway through.
  useEffect(() => {
    if (!slides[idx].photos) return;
    setSecond(false);
    if (!running) return;
    const t = setTimeout(() => setSecond(true), (slides[idx].ms ?? SLIDE_MS) / 2);
    return () => clearTimeout(t);
  }, [idx, running]);

  // Load the current clip and the next one, never all of them up front.
  useEffect(() => {
    setSeen((s) => new Set([...s, idx, (idx + 1) % slides.length]));
  }, [idx]);

  // Each slide shows its action from the beginning.
  useEffect(() => {
    const v = videos.current[idx];
    if (v) v.currentTime = 0;
  }, [idx]);

  useEffect(() => {
    videos.current.forEach((v, i) => {
      if (!v) return;
      if (i === idx && running) void v.play().catch(() => {});
      else v.pause();
    });
  }, [idx, running, seen]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="What CloudBee Robotics offers"
      className="relative overflow-hidden border-b border-border bg-white pt-16 lg:pt-20"
    >
      {/* Footage: full width on phones, fading into the page from the right on larger screens. */}
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:right-0 lg:top-20 lg:aspect-auto lg:w-[66%]">
        {slides.map((s, i) => {
          const look = `absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${s.position} ${s.frame} ${i === idx ? "opacity-100" : "opacity-0"}`;
          if (s.photos) {
            return (
              <div
                key={s.tab}
                aria-hidden={i !== idx}
                className={`absolute inset-0 transition-opacity duration-1000 lg:left-[30%] lg:[mask-image:linear-gradient(to_right,transparent,black_22%)] ${i === idx ? "opacity-100" : "opacity-0"}`}
              >
                {seen.has(i) &&
                  s.photos.map((p, n) => (
                    <img
                      key={p.src}
                      src={p.src}
                      alt={p.alt}
                      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${p.position} ${n === 0 || second ? "opacity-100" : "opacity-0"}`}
                    />
                  ))}
              </div>
            );
          }
          if (s.clip && s.framed) {
            return (
              <div
                key={s.tab}
                aria-hidden={i !== idx}
                className={`absolute inset-0 flex items-center justify-center bg-gradient-to-l from-[#E6F5F3] to-white px-4 pb-8 pt-4 transition-opacity duration-1000 lg:justify-end lg:pb-20 lg:pl-[16%] lg:pr-[4%] lg:pt-4 ${i === idx ? "opacity-100" : "opacity-0"}`}
              >
                <video
                  ref={(el) => {
                    videos.current[i] = el;
                  }}
                  src={seen.has(i) ? s.clip : undefined}
                  poster={seen.has(i) ? s.poster : undefined}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={s.alt}
                  className="aspect-video max-h-full w-full rounded-2xl border border-border bg-white object-cover shadow-[0_24px_60px_rgba(11,27,51,0.14)]"
                />
              </div>
            );
          }
          if (!s.clip) {
            return (
              <div
                key={s.tab}
                aria-hidden={i !== idx}
                className={`absolute inset-0 flex items-center justify-center bg-gradient-to-l from-[#E6F5F3] to-white px-5 pb-6 pt-3 transition-opacity duration-1000 lg:justify-end lg:pb-24 lg:pl-[24%] lg:pr-[9%] lg:pt-8 ${i === idx ? "opacity-100" : "opacity-0"}`}
              >
                <RecoveryFigure />
              </div>
            );
          }
          return (
          <video
            key={s.clip}
            ref={(el) => {
              videos.current[i] = el;
            }}
            src={seen.has(i) ? s.clip : undefined}
            poster={seen.has(i) ? s.poster : undefined}
            muted
            loop
            playsInline
            preload={i === 0 ? "auto" : "metadata"}
            aria-label={s.alt}
            aria-hidden={i !== idx}
            className={look}
          />
          );
        })}
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent lg:hidden" />
      </div>

      <div className="section-container relative flex flex-col lg:min-h-[min(760px,calc(100vh-5rem))]">
        <div className="grid flex-1 items-start py-8 lg:items-center lg:py-16">
          {slides.map((s, i) => {
            const active = i === idx;
            const Title = i === 0 ? "h1" : "h2";
            return (
              <div
                key={s.tab}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}: ${s.tab}`}
                aria-hidden={!active}
                className={`col-start-1 row-start-1 max-w-[36rem] transition-[opacity,transform,visibility] duration-700 ${
                  active ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"
                }`}
              >
                <Title className="text-[2.6rem] font-extrabold leading-[1.04] tracking-[-1.5px] text-foreground sm:text-6xl lg:whitespace-nowrap lg:text-[3.6rem] lg:tracking-[-2px] xl:text-[4rem]">
                  {s.title[0]} <span className="block text-primary">{s.title[1]}</span>
                </Title>
                <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-[#13233B] lg:text-xl lg:leading-relaxed">{s.body}</p>
                <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                  <Link to={s.cta.to} className="btn-pilot px-7 py-3.5 text-base">
                    {s.cta.label}
                  </Link>
                  <Link to={s.more.to} className={secondaryButton}>
                    {s.more.label}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 pb-7">
          <div className="grid w-full grid-cols-7 gap-2 sm:w-auto sm:gap-3" role="group" aria-label="Choose a slide">
            {slides.map((s, i) => (
              <button key={s.tab} type="button" aria-pressed={i === idx} onClick={() => go(i)} className="group text-left sm:w-[5.25rem]">
                <span className="block h-[3px] overflow-hidden rounded-full bg-[#CBD5E1]">
                  {i === idx && (
                    <span
                      key={`${idx}-${running}`}
                      className="block h-full w-full origin-left bg-primary"
                      style={running ? { animation: `slide-fill ${s.ms ?? SLIDE_MS}ms linear both` } : undefined}
                    />
                  )}
                </span>
                <span className={`mt-2.5 block text-[13px] font-semibold max-sm:sr-only sm:text-sm ${i === idx ? "text-foreground" : "text-[#475569] group-hover:text-primary"}`}>{s.tab}</span>
              </button>
            ))}
          </div>
          <div className="flex w-full items-center justify-between gap-4 sm:w-auto lg:mr-20">
            <span className={`inline-flex min-h-8 items-center gap-2.5 rounded-full bg-white/90 py-1 pr-3.5 text-[13px] font-medium text-[#13233B] pl-1`}>
              <KindBadge kind={slides[idx].kind} label={slides[idx].label} className="shrink-0 whitespace-nowrap" />
              {slides[idx].caption}
            </span>
            <span className="flex gap-1.5">
              <RoundButton label="Previous slide" onClick={() => go(idx - 1)}>
                <ChevronLeft size={18} />
              </RoundButton>
              {!reduce && (
                <RoundButton label={paused ? "Play slides" : "Pause slides"} onClick={() => setPaused(!paused)}>
                  {paused ? <Play size={15} /> : <Pause size={15} />}
                </RoundButton>
              )}
              <RoundButton label="Next slide" onClick={() => go(idx + 1)}>
                <ChevronRight size={18} />
              </RoundButton>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function RoundButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-primary hover:text-primary"
    >
      {children}
    </button>
  );
}
