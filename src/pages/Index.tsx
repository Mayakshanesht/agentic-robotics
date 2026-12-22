import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { Hero } from "@/components/site/Hero";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Products } from "@/components/site/Products";
import { WhoTrains } from "@/components/site/WhoTrains";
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
      <Products />
      <WhoTrains />
      <VideoBlock
        id="film"
        kicker="Watch the film"
        title="Three products in under a minute."
        src="/media/platform-film.mp4"
        poster="/media/platform-film-poster.jpg"
        mobileSrc="/media/platform-film-mobile.mp4"
        mobilePoster="/media/platform-film-mobile-poster.jpg"
        mobileAspect="aspect-[4/5]"
        alt="A film without sound: a task is described and shown to a robot, a model is trained, a robot with dexterous hands is guided by a person, a failed step is tried again and a skill is deployed"
        caption="No sound. Real robots, simulation and illustrations are labelled in the film."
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
