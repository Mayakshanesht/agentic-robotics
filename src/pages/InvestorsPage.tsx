import { Link } from "react-router-dom";
import { Lock } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { RealLab } from "@/components/site/RealLab";
import { Traction } from "@/components/site/Traction";
import { TeamStrip } from "@/components/site/TeamStrip";
import { FundingStrip } from "@/components/site/FundingStrip";
import { CONTACT_EMAIL, REQUEST_DECK_PATH } from "@/data/company";


const thesis = [
  { title: "1. Synthetic multimodal data", body: "Our own models generate practice runs with vision, touch and force, so skills need far less recording by hand." },
  { title: "2. Foundation models", body: "Trained and designed for real tasks, with a specialty in flexible parts and wire harnesses, still largely handled by people." },
  { title: "3. Recovery and analytics", body: "Robots notice a failed step and try again. Every failure becomes training data and a clear report. In development." },
  { title: "4. Operating system", body: "One system for new and existing robots, with one-click deployment of approved skills. In development." },
];

const underNda = [
  "How the technology works, in technical detail",
  "Pilot results and the companies involved",
  "Commercial terms, plan and round detail",
];

export default function InvestorsPage() {
  return (
    <PageShell
      title="Investors · CloudBee Robotics"
      description="CloudBee Robotics is raising a pre-seed round. An RWTH Aachen spin-off with EXIST and WestAI funding, pilots with industrial companies and its own hardware lab in Aachen."
      path="/investors"
    >
      <section className="bg-hero-gradient pt-28 lg:pt-36">
        <div className="section-container pb-14">
          <FadeUp className="max-w-3xl">
            <Kicker>Investors</Kicker>
            <h1 className="mt-5 text-[2.5rem] font-extrabold leading-[1.05] tracking-[-1.5px] lg:text-[3.25rem]">
              Robots are easy to buy. Skills are hard to build.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#13233B]">
              We are building the agentic physical AI platform where companies create self-improving skills for their own
              robots, and we prove it on one of the hardest problems in manufacturing: flexible parts. We are raising our
              pre-seed round.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link to={REQUEST_DECK_PATH} className="btn-pilot px-7 py-3.5 text-base">
                Request the deck
              </Link>
              <Link
                to="/platform"
                className="inline-flex items-center justify-center rounded-full border border-primary/40 bg-white px-7 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-secondary"
              >
                See the platform
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      <Section className="border-t border-border bg-white">
        <FadeUp className="max-w-3xl">
          <Kicker>The idea</Kicker>
          <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">
            Four parts, one loop.
          </h2>
        </FadeUp>
        <p className="mt-5 max-w-3xl text-lg leading-relaxed text-[#13233B]">
          Each part feeds the next. The hardest parts push the platform forward, and what we learn carries over to the next
          skill.
        </p>
        <dl className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {thesis.map((t) => (
            <div key={t.title} className="border-t-2 border-primary pt-5">
              <dt className="text-xl font-bold text-foreground">{t.title}</dt>
              <dd className="mt-3 text-[17px] leading-relaxed text-[#13233B]">{t.body}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Traction />
      <RealLab />

      <Section className="border-t border-border bg-white">
        <div className="grid gap-10 lg:grid-cols-2">
          <FadeUp>
            <Kicker>What is public</Kicker>
            <p className="mt-5 text-[17px] leading-relaxed text-[#13233B]">
              What we do, what a customer gets, which robots we work with, the sectors we serve and the stage we are at.
              All of it is on this site.
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="rounded-2xl border border-border bg-[#F8FAFC] p-7">
              <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                <Lock size={15} /> Shared under NDA
              </div>
              <ul className="mt-4 space-y-2.5">
                {underNda.map((u) => (
                  <li key={u} className="flex gap-3 text-[15px] leading-relaxed text-[#13233B]">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {u}
                  </li>
                ))}
              </ul>
              <Link to={REQUEST_DECK_PATH} className="btn-pilot mt-6 w-full justify-center py-3">
                Request the deck
              </Link>
            </div>
          </FadeUp>
        </div>
      </Section>

      <FundingStrip />
      <TeamStrip />
    </PageShell>
  );
}
