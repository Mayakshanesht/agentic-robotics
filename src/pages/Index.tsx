import { useEffect } from "react";
import { isGerman } from "@/i18n";
import { useLocation } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { Hero } from "@/components/site/Hero";
import { LogoMarquee } from "@/components/site/LogoMarquee";
import { Products } from "@/components/site/Products";
import { Audiences } from "@/components/site/Audiences";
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

  const film = isGerman() ? "platform-film-de" : "platform-film";

  return (
    <PageShell
      title="CloudBee Robotics · Industrial physical AI"
      description="Industrial physical AI for automotive and manufacturing. An agentic physical AI platform for self-improving robots, powered by contact-rich synthetic data. Start with one video of your work cell and a task description or a couple of demonstrations."
      path="/"
    >
      <Hero />
      <LogoMarquee />
      <Products />
      <Audiences />
      <VideoBlock
        id="film"
        kicker="Watch the film"
        title="See it in under a minute."
        src={`/media/${film}.mp4`}
        poster={`/media/${film}-poster.jpg`}
        mobileSrc={`/media/${film}-mobile.mp4`}
        mobilePoster={`/media/${film}-mobile-poster.jpg`}
        mobileAspect="aspect-[4/5]"
        alt="A film without sound: a task is described and shown to a robot, a model is trained, a robot with dexterous hands is guided by a person, a failed step is tried again and a skill is deployed"
        caption="No sound. Real robots, simulation and illustrations are labelled in the film."
        more={{ label: "See the web app", to: "/platform#web-app" }}
      />
      <RealLab photosOnly />
      <Traction />
      <NewsEvents />
      <InvestorBand />
      <FaqWidget />
    </PageShell>
  );
};

export default Index;
