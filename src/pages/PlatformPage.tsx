import { Link } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { PageHero, secondaryButton } from "@/components/site/PageHero";
import { PlatformSteps } from "@/components/site/PlatformSteps";
import { DigitalTwin } from "@/components/site/DigitalTwin";
import { ContactRich } from "@/components/site/ContactRich";
import { VideoBlock } from "@/components/site/VideoBlock";
import { SelfImproving } from "@/components/site/SelfImproving";
import { Benefits } from "@/components/site/Benefits";
import { Proof } from "@/components/site/Proof";
import { Robots } from "@/components/site/Robots";
import { FinalCta } from "@/components/site/FinalCta";
import { WebAppPreview } from "@/components/site/anim/WebAppPreview";
import { BOOK_A_PILOT_PATH } from "@/data/company";

export default function PlatformPage() {
  return (
    <PageShell
      title="Platform · CloudBee Robotics"
      description="Ground, generate, adapt, plan, deploy and improve robot skills in one place, powered by contact-rich synthetic data from one video of your work cell."
      path="/platform"
    >
      <PageHero
        kicker="The platform"
        title="From task to running skill, in one place."
        body="Show your work cell in one video, then describe the task or demonstrate it a couple of times. The platform is built to take it from there: data, model, plan, tests and deployment, with your approval before anything runs."
        aside={<WebAppPreview />}
      >
        <Link to={BOOK_A_PILOT_PATH} className="btn-pilot px-7 py-3.5 text-base">
          Start with one task
        </Link>
        <Link to="/pilots#waitlist" className={secondaryButton}>
          Join the waitlist
        </Link>
      </PageHero>

      <PlatformSteps link={false} />
      <Benefits />
      <DigitalTwin />
      <ContactRich />
      <VideoBlock
        id="trained-model"
        kicker="Before and after"
        title="The same new situation, before and after training."
        body="Before training on generated data, the attempt fails. After it, the task is completed. Neither run was part of the training."
        src="/media/trained-model.mp4"
        poster="/media/trained-model-poster.jpg"
        alt="In simulation, the same new situation attempted by an off-the-shelf model on the left and by the same model trained on generated data on the right"
        caption="Simulation. The same new situation, attempted twice at the same moment."
        aspect="aspect-[1600/340]"
        splitLabels={{ left: "Off the shelf · fails", right: "Trained on our data · succeeds" }}
        mobileSrc="/media/trained-model-mobile.mp4"
        mobilePoster="/media/trained-model-mobile-poster.jpg"
        mobileAspect="aspect-[790/680]"
        tone="white"
      />
      <SelfImproving />
      <Proof />
      <Robots />
      <FinalCta />
    </PageShell>
  );
}
