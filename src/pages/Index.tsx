import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { Hero } from "@/components/site/Hero";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Offers } from "@/components/site/Offers";
import { RealLab } from "@/components/site/RealLab";
import { LearnStory } from "@/components/site/LearnStory";
import { Traction } from "@/components/site/Traction";
import { InvestorBand } from "@/components/site/InvestorBand";
import { FinalCta } from "@/components/site/FinalCta";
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
      <Offers />
      <LearnStory />
      <RealLab photosOnly />
      <Traction />
      <InvestorBand />
      <FinalCta />
      <FaqWidget />
    </PageShell>
  );
};

export default Index;
