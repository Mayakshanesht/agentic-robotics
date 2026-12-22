import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Bot, MapPin, Rocket, Brain, FlaskConical, ScanEye, Server, Wrench, Globe2, ChevronDown } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PageHero } from "@/components/site/PageHero";
import { JobApplicationDialog } from "@/components/JobApplicationDialog";
import { CONTACT_EMAIL } from "@/data/company";

const INTERNSHIP_ROLE = "Mandatory internship (Pflichtpraktikum)";

const internshipAreas = [
  { icon: ScanEye, title: "3D computer vision", body: "Help robots understand the space and the parts in front of them." },
  { icon: Brain, title: "Agentic AI", body: "Help robots plan longer tasks and recover when a step fails." },
  { icon: Server, title: "Foundation models and compute infrastructure", body: "Train and evaluate robot models, and keep the compute behind them running." },
  { icon: Bot, title: "Hardware deployment", body: "Bring skills onto real arms and hands in our lab, and test them there." },
];

const values = [
  { icon: FlaskConical, title: "Research-first", body: "We work at the frontier, not behind it." },
  { icon: Wrench, title: "Build to ship", body: "Research that doesn't deploy doesn't count." },
  { icon: Globe2, title: "Made for industry", body: "Our questions come from automotive and manufacturing." },
];

export default function Careers() {
  const [openRole, setOpenRole] = useState<string | null>(null);
  const [details, setDetails] = useState<Record<string, boolean>>({});
  const toggle = (k: string) => setDetails((d) => ({ ...d, [k]: !d[k] }));

  return (
    <PageShell
      title="Careers - CloudBee Robotics"
      description="Work on industrial physical AI at CloudBee Robotics in Aachen, Germany. Three mandatory internships in 3D computer vision, agentic AI, foundation models and compute, and hardware deployment, plus full-time roles."
      path="/careers"
    >
      <PageHero
        kicker="Careers"
        title="Build robots that improve themselves."
        body="We build industrial physical AI in a small team in Aachen. You work on real robots from the start."
      />

      {/* Open roles */}
      <section className="section-spacing border-t border-border">
        <div className="section-container">
          <div className="max-w-3xl mb-10">
            <div className="text-[13px] font-bold uppercase tracking-[3px] text-primary mb-4">Open Roles</div>
            <h2 className="text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">Join us in Aachen.</h2>
          </div>

          {/* Mandatory internships */}
          <div id="internships" className="scroll-mt-28 mb-6 rounded-2xl border border-accent-blue/40 bg-white p-8 lg:p-10">
            <div className="text-[13px] font-bold uppercase tracking-[3px] text-primary mb-4">Now hiring · 3 positions</div>
            <h3 className="font-display font-bold text-2xl lg:text-3xl text-foreground">
              Three mandatory internships (Pflichtpraktikum)
            </h3>
            <p className="mt-4 text-[15px] text-muted-foreground leading-relaxed max-w-3xl">
              For students whose degree requires an internship. Unpaid and on-site in Aachen. You work with our team and our robots, in one
              or more of these areas:
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {internshipAreas.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-4 rounded-xl border border-border bg-[#F8FAFC] p-5">
                  <Icon size={20} className="mt-0.5 shrink-0 text-accent-blue" />
                  <div>
                    <div className="font-semibold text-foreground">{title}</div>
                    <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground leading-relaxed max-w-3xl">
              In your message, tell us your university and degree, the area you prefer, and the dates and length your
              degree requires.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-6 border-t border-border">
              <button onClick={() => setOpenRole(INTERNSHIP_ROLE)} className="btn-pilot">
                Apply for an internship
              </button>
              <p className="text-sm text-muted-foreground">
                Or email{" "}
                <a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(INTERNSHIP_ROLE)}`}
                  className="font-semibold text-accent-blue hover:underline break-all"
                >
                  {CONTACT_EMAIL}
                </a>
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 lg:p-10 mb-6 border-accent-blue/40 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 px-3 py-1 text-xs font-semibold bg-accent-blue text-primary-foreground rounded-bl-lg">
              Featured
            </div>
            <div className="flex items-start gap-4 mb-2">
              <Rocket className="text-accent-blue mt-1" size={22} />
              <div>
                <h3 className="font-display font-bold text-2xl lg:text-3xl text-foreground">
                  Research Scientist / Founding AI Engineer
                </h3>
                <div className="text-sm text-muted-foreground mt-1">Agentic AI & Robotics</div>
                <div className="text-xs text-muted-foreground mt-2">
                  Aachen, Germany · EU-based preferred · Full-time
                </div>
              </div>
            </div>
            <button onClick={() => toggle("rs")} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-blue hover:gap-2 transition-all">
              {details.rs ? "Hide details" : "View details"}
              <ChevronDown size={15} className={`transition-transform ${details.rs ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence initial={false}>
              {details.rs && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
                  className="mt-4 text-sm text-muted-foreground leading-relaxed overflow-hidden"
                >
                  Join our core team at the intersection of robotics, synthetic data, embodied AI, and robotic foundation models. PhD-level or strong industry experience in generative AI, multimodal systems, or robotics simulation.
                </motion.p>
              )}
            </AnimatePresence>
            <div className="mt-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-6 border-t border-border">
              <button onClick={() => setOpenRole("Research Scientist / Founding AI Engineer")} className="btn-pilot">
                Apply Now
              </button>
              <div className="text-xs text-muted-foreground">
                Candidates based in Europe/Germany or willing to relocate strongly preferred.
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8"
          >
            <div className="flex items-start gap-4 mb-3">
              <Brain className="text-accent-green mt-1" size={20} />
              <div>
                <h3 className="font-display font-bold text-xl text-foreground">Open Application</h3>
                <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
                  Don't see a role that fits? We're always interested in exceptional people - simulation, embedded, full-stack, or research backgrounds welcome.
                </p>
              </div>
            </div>
            <button onClick={() => setOpenRole("Open Application")} className="inline-flex items-center gap-2 mt-4 text-accent-blue font-semibold hover:gap-3 transition-all">
              Submit Open Application <ArrowRight size={14} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="section-spacing border-t border-border bg-surface/30">
        <div className="section-container">
          <div className="max-w-3xl mb-10">
            <div className="text-[13px] font-bold uppercase tracking-[3px] text-primary mb-4">How we work</div>
            <h2 className="text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.5rem]">Small team, real robots.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="glass-card p-6"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent-blue/10 text-accent-blue flex items-center justify-center mb-4">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display font-semibold text-base mb-2 text-foreground">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <JobApplicationDialog
        role={openRole ?? ""}
        open={!!openRole}
        onClose={() => setOpenRole(null)}
      />
    </PageShell>
  );
}
