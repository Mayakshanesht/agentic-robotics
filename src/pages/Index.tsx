import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { Hero } from "@/components/site/Hero";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Pillars } from "@/components/site/Pillars";
import { StartHere } from "@/components/site/StartHere";
import { RealLab } from "@/components/site/RealLab";
import { LearnStory } from "@/components/site/LearnStory";
import { Traction } from "@/components/site/Traction";
import { InvestorBand } from "@/components/site/InvestorBand";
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
      <LearnStory />
      <RealLab photosOnly />
      <StartHere />
      <Traction />
      <InvestorBand />
      <FaqWidget />
    </PageShell>
  );
};

export default Index;
