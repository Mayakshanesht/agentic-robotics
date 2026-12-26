import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { PageHero, secondaryButton } from "@/components/site/PageHero";
import { ProductIntro } from "@/components/site/Products";
import { WhoTrains } from "@/components/site/WhoTrains";
import { Recovery } from "@/components/site/Recovery";
import { Deployment } from "@/components/site/Deployment";
import { Navigation } from "@/components/site/Navigation";
import { LearnStory } from "@/components/site/LearnStory";
import { VideoBlock } from "@/components/site/VideoBlock";
import { SelfImproving } from "@/components/site/SelfImproving";
import { Robots } from "@/components/site/Robots";
import { FinalCta } from "@/components/site/FinalCta";
import { Validation } from "@/components/site/Validation";
import { WebApp } from "@/components/site/WebApp";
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
      title="Products · CloudBee Robotics"
      description="Three products for robots that improve themselves: a platform for synthetic datasets, training, test cases and safety analysis, foundation models for flexible parts and dexterous assembly, and a self-improving operating system with analytics."
      path="/platform"
    >
      <PageHero
        kicker="Products"
        title="Everything a robot needs to learn, work and improve."
        body="Train skills for your own tasks, start from our models for the hardest assembly work, and run them on an operating system that helps them get better."
      >
        <Link to={BOOK_A_PILOT_PATH} className="btn-pilot px-7 py-3.5 text-base">
          Start with one task
        </Link>
        <Link to="/platform#web-app" className={secondaryButton}>
          See the platform
        </Link>
      </PageHero>

      <ProductIntro id="platform" anchor="platform" />
      <WebApp />
      <div id="data" className="scroll-mt-16">
        <LearnStory />
      </div>
      <Validation />
      <VideoBlock
        id="results"
        kicker="Trained for your task"
        title="The same situation, before and after training."
        src="/media/trained-model.mp4"
        poster="/media/trained-model-poster.jpg"
        alt="In simulation, the same new situation attempted before training on the left and after training on the right"
        caption="Simulation. The same new situation, attempted twice."
        aspect="aspect-[1600/340]"
        splitLabels={{ left: "Before training · fails", right: "After training · succeeds" }}
        mobileSrc="/media/trained-model-mobile.mp4"
        mobilePoster="/media/trained-model-mobile-poster.jpg"
        mobileAspect="aspect-[790/680]"
        tone="white"
      />

      <ProductIntro id="models" anchor="models" />
      <WhoTrains className="bg-white" />

      <ProductIntro id="os" anchor="os" />
      <Deployment />
      <Navigation />
      <Recovery />
      <SelfImproving />
      <Robots />
      <FinalCta />
    </PageShell>
  );
}
