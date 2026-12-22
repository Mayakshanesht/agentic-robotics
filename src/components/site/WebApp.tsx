import { Link } from "react-router-dom";
import { Clip } from "@/components/site/Clip";
import { FadeUp, Kicker, Section } from "@/components/site/ui";

/** The product itself. Recordings carry no client, module or price information. */
export function WebApp() {
  return (
    <Section id="web-app" className="border-t border-border bg-white">
      <div className="grid gap-x-14 gap-y-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <FadeUp>
          <Kicker>The web app</Kicker>
          <h2 className="mt-4 text-[2.25rem] font-extrabold leading-[1.05] tracking-[-1.5px] lg:text-[3.5rem]">Build a skill in your browser.</h2>
        </FadeUp>
        <FadeUp delay={0.05}>
          <p className="text-lg leading-relaxed text-[#13233B] lg:text-xl">
            One place for your whole team, from the first sentence to a connected robot.
          </p>
          <p className="mt-3 text-[15px] text-muted-foreground">
            In development. Today, we run it with you in guided pilots.{" "}
            <Link to="/pilots#waitlist" className="whitespace-nowrap font-semibold text-primary hover:underline">
              Join the waitlist →
            </Link>
          </p>
        </FadeUp>
      </div>
      {/* Wider than the text column on large screens, so the app itself is readable. */}
      <div className="relative left-1/2 mt-10 w-[min(1400px,calc(100vw-3rem))] -translate-x-1/2 lg:mt-14">
        <FadeUp delay={0.08}>
          <Clip
            src="/media/app-tour.mp4"
            poster="/media/app-tour-poster.jpg"
            alt="A tour of the CloudBee web app without sound: a project is created, the task is described, a dataset is ready, the robot performs the task in simulation, a model is trained and a robot is connected"
            kind="sim"
            label="Web app and simulation"
          />
        </FadeUp>
      </div>
    </Section>
  );
}
