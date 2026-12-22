import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { PageHero, secondaryButton } from "@/components/site/PageHero";
import { Pillars } from "@/components/site/Pillars";
import { Recovery } from "@/components/site/Recovery";
import { Deployment } from "@/components/site/Deployment";
import { LearnStory } from "@/components/site/LearnStory";
import { DigitalTwin } from "@/components/site/DigitalTwin";
import { ContactRich } from "@/components/site/ContactRich";
import { VideoBlock } from "@/components/site/VideoBlock";
import { SelfImproving } from "@/components/site/SelfImproving";
import { Robots } from "@/components/site/Robots";
import { FinalCta } from "@/components/site/FinalCta";
import { WebAppPreview } from "@/components/site/anim/WebAppPreview";
import { BOOK_A_PILOT_PATH } from "@/data/company";

export default function PlatformPage() {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
    return () => clearTimeout(t);
  }, [hash]);

  return (
    <PageShell
      title="Platform · CloudBee Robotics"
      description="Synthetic multimodal data, foundation models, recovery with analytics, and an operating system with one-click deployment: one platform for robots that improve themselves."
      path="/platform"
    >
      <PageHero
        kicker="The platform"
        title="From one video to a robot that keeps improving."
        body="Show your work cell in one video and describe the task, or demonstrate it a couple of times. The platform is built to take it from there, and nothing runs without your approval."
        aside={<WebAppPreview />}
      >
        <Link to={BOOK_A_PILOT_PATH} className="btn-pilot px-7 py-3.5 text-base">
          Start with one task
        </Link>
        <Link to="/pilots#waitlist" className={secondaryButton}>
          Join the waitlist
        </Link>
      </PageHero>

      <Pillars />
      <div id="data" className="scroll-mt-16">
        <DigitalTwin />
        <ContactRich />
      </div>
      <LearnStory />
      <VideoBlock
        id="models"
        kicker="2 · Foundation models"
        title="Trained for your task. Designed for touch."
        body="We adapt leading foundation models to your robot and design our own where touch decides the result. Below is one new situation, before and after training on our data."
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
      <Recovery />
      <SelfImproving />
      <Deployment />
      <Robots />
      <FinalCta />
    </PageShell>
  );
}
