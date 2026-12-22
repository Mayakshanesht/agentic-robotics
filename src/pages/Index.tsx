import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { Hero } from "@/components/site/Hero";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { LearnStory } from "@/components/site/LearnStory";
import { PlatformSteps } from "@/components/site/PlatformSteps";
import { FlexibleParts } from "@/components/site/FlexibleParts";
import { Proof } from "@/components/site/Proof";
import { Robots } from "@/components/site/Robots";
import { TwoPaths } from "@/components/site/TwoPaths";
import { Traction } from "@/components/site/Traction";
import { LatestPosts } from "@/components/site/LatestPosts";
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
      <LearnStory />
      <PlatformSteps />
      <FlexibleParts />
      <Proof />
      <Robots />
      <TwoPaths />
      <Traction />
      <InvestorBand />
      <LatestPosts />
      <FinalCta />
      <FaqWidget />
    </PageShell>
  );
};

export default Index;
