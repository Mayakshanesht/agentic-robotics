import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { Clip } from "@/components/site/Clip";

/** Real hardware only. Export new photos as .jpg into public/media and register them in the media review. */
const photos = [
  { src: "/media/lab-hands.jpg", alt: "A white two-armed robot with dexterous hands reaching over a steel bottle on a table", caption: "Two arms with dexterous hands" },
  { src: "/media/lab-bench.jpg", alt: "Six small black robot arms clamped to a white bench", caption: "Six arms on one bench" },
  { src: "/media/lab-room.jpg", alt: "Our lab in Aachen, with a bench of robot arms and a workstation", caption: "Our lab in Aachen" },
];

export function RealLab({ photosOnly = false }: { photosOnly?: boolean }) {
  return (
    <Section id="lab" className="border-t border-border bg-white">
      <FadeUp className="max-w-3xl">
        <Kicker>Our lab</Kicker>
        <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">
          Real robots, in our own lab.
        </h2>
      </FadeUp>
      {!photosOnly && (
      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <FadeUp>
          <Clip
            src="/media/teleop-hands.mp4"
            poster="/media/teleop-hands-poster.jpg"
            alt="A person wearing a headset moves their arms and hands, and a two-armed robot with dexterous hands follows"
            kind="real"
          />
          <h3 className="mt-3 text-xl font-bold text-foreground">Show it with your own hands</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-[#13233B]">
            The robot follows a person's arms and fingers. This is how we record demonstrations.
          </p>
        </FadeUp>
        <FadeUp delay={0.08}>
          <Clip
            src="/videos/robot-demo.mp4"
            poster="/media/robot-demo-poster.jpg"
            alt="Three real robot arms hand a screwdriver from one to the next and place it in a box"
            kind="real"
            position="object-top"
          />
          <h3 className="mt-3 text-xl font-bold text-foreground">Three arms, one task</h3>
          <p className="mt-2 text-[16px] leading-relaxed text-[#13233B]">
            They pass a screwdriver along the bench and place it in the box, shown at real speed.
          </p>
        </FadeUp>
      </div>
      )}
      <div className="mt-10 grid gap-5 sm:grid-cols-3">
        {photos.map((p, i) => (
          <FadeUp key={p.src} delay={i * 0.06}>
            <figure>
              <img
                src={p.src}
                alt={p.alt}
                width={960}
                height={720}
                loading="lazy"
                className="aspect-[4/3] w-full rounded-2xl border border-border object-cover"
              />
              <figcaption className="mt-3 text-[15px] font-medium text-[#13233B]">{p.caption}</figcaption>
            </figure>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
