import { Link } from "react-router-dom";
import { Clip } from "@/components/site/Clip";
import { FadeUp, Kicker, Section } from "@/components/site/ui";

const steps = [
  { src: "app-1-describe", label: "Web app", title: "1. Describe", body: "Type what the robot should do.", alt: "A task is typed in one sentence in the CloudBee web app" },
  { src: "app-2-twin", label: "Real and simulated", title: "2. Rebuild", body: "Your workspace becomes a digital twin.", alt: "A real robot bench beside the same bench in simulation" },
  { src: "app-3-dataset", label: "Simulation", title: "3. Generate", body: "One demonstration becomes a full dataset.", alt: "A growing grid of simulated practice runs of the same task" },
  { src: "app-4-train", label: "Web app", title: "4. Train", body: "Train a model on your data and watch it improve.", alt: "The web app shows the training error falling as a model learns" },
  { src: "app-5-connect", label: "Web app", title: "5. Connect", body: "Link your robot, ready for deployment.", alt: "The connection screen of the web app, where a robot is linked and tested" },
];

/** The product itself. Recordings carry no client, module or price information. */
export function WebApp() {
  return (
    <Section id="web-app" className="border-t border-border bg-white">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
        <FadeUp>
          <Kicker>The web app</Kicker>
          <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">Build a skill in your browser.</h2>
          <p className="mt-5 text-lg leading-relaxed text-[#13233B]">
            Describe the task, generate the data, train the model and connect your robot, all in one place.
          </p>
          <p className="mt-4 text-[15px] text-muted-foreground">In development. Today, we run it with you in guided pilots.</p>
          <Link to="/pilots#waitlist" className="mt-6 inline-block font-semibold text-primary hover:underline">
            Join the waitlist →
          </Link>
        </FadeUp>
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
      <div className="mt-14 grid gap-8 md:grid-cols-6">
        {steps.map((s, i) => (
          <FadeUp key={s.src} delay={i * 0.06} className={i < 3 ? "md:col-span-2" : "md:col-span-3"}>
            <Clip src={`/media/${s.src}.mp4`} poster={`/media/${s.src}-poster.jpg`} alt={s.alt} kind="sim" label={s.label} aspect="aspect-[960/460]" controls={false} />
            <h3 className="mt-3 text-xl font-bold text-foreground">{s.title}</h3>
            <p className="mt-1.5 text-[16px] leading-relaxed text-[#13233B]">{s.body}</p>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
