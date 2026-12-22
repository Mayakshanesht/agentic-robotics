import { PageShell } from "@/components/PageShell";

export default function Impressum() {
  return (
    <PageShell
      title="Impressum - CloudBee Robotics"
      description="Legal information / Impressum for CloudBee Robotics, Aachen, Germany."
      path="/impressum"
    >
      <section className="pt-32 lg:pt-40 pb-20">
        <div className="section-container max-w-3xl">
          <h1 className="font-display font-bold text-4xl lg:text-5xl mb-8">Impressum</h1>
          <div className="prose prose-invert max-w-none space-y-6 text-muted-foreground">
            <Section title="Angaben gemäß § 5 DDG">
              <p>
                CloudBee Robotics<br />
                c/o Collective Incubator<br />
                Jülicher Str. 209q-s<br />
                52070 Aachen<br />
                Deutschland
              </p>
            </Section>

            <Section title="Vertreten durch">
              <p>Mayur Waghchoure</p>
            </Section>

            <Section title="Kontakt">
              <p>
                E-Mail: mayur.waghchoure@cloudbeerobotics.de<br />
                Web: cloudbeerobotics.de
              </p>
            </Section>

            <Section title="Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV">
              <p>Mayur Waghchoure, Anschrift wie oben</p>
            </Section>

            <Section title="Haftungsausschluss">
              <p>
                Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
              </p>
            </Section>
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display font-semibold text-lg text-foreground mb-2">{title}</h2>
      <div className="text-sm leading-relaxed">{children}</div>
    </div>
  );
}
