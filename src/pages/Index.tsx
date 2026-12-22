import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { Hero } from "@/components/site/Hero";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Pillars } from "@/components/site/Pillars";
import { StartHere } from "@/components/site/StartHere";
import { RealLab } from "@/components/site/RealLab";
import { VideoBlock } from "@/components/site/VideoBlock";
import { Traction } from "@/components/site/Traction";
import { InvestorBand } from "@/components/site/InvestorBand";
import { NewsEvents } from "@/components/site/NewsEvents";
import { FaqWidget } from "@/components/FaqWidget";

const Index = () => {
  const location = useLocation();
  useEffect(() => {
    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
    }
  }, [location]);

  return (
    <PageShell
      title="CloudBee Robotics · Build robots that improve themselves"
      description="The agentic physical AI platform for self-improving robots, powered by contact-rich synthetic data. Start with one video of your work cell and a task description or a couple of demonstrations. For automotive and manufacturing."
      path="/"
    >
      <Hero />
      <LogoMarquee />
      <Pillars />
      <VideoBlock
        id="film"
        kicker="Watch the film"
        title="From one demonstration to a working skill."
        src="/media/platform-film.mp4"
        poster="/media/platform-film-poster.jpg"
        mobileSrc="/media/platform-film-mobile.mp4"
        mobilePoster="/media/platform-film-mobile-poster.jpg"
        mobileAspect="aspect-[4/5]"
        alt="A 48 second film without sound: a task is typed in one sentence, a person shows it to a robot, the bench is rebuilt in simulation, practice runs are generated, a model is trained, a failed step is tried again and the skill is deployed"
        caption="48 seconds, no sound. Real robots, simulation and illustrations are labelled in the film."
        more={{ label: "See the web app", to: "/platform#web-app" }}
      />
      <RealLab photosOnly />
      <StartHere />
      <Traction />
      <NewsEvents />
      <InvestorBand />
      <FaqWidget />
    </PageShell>
  );
};

export default Index;
