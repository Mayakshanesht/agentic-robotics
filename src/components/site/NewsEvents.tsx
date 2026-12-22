import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { news } from "@/data/blog";
import foundersFestival from "@/assets/events/founders-festival.webp";
import deloitteFinal from "@/assets/events/deloitte-final.webp";
import guestLecture from "@/assets/hero/slide-lecture.webp";
import ideationPitch from "@/assets/hero/slide-pitch.webp";

/** Photos that clearly show people outside the team are not published (GDPR). */
const photos = [
  {
    src: foundersFestival,
    alt: "The CloudBee Robotics team at their booth at the Founders Festival in Aachen",
    caption: "Founders Festival, Aachen",
    cell: "sm:row-span-2",
    position: "object-[50%_70%]",
  },
  {
    src: guestLecture,
    alt: "Mayur Waghchoure giving a guest lecture at the RWTH International Academy",
    caption: "Guest lecture, RWTH International Academy",
    cell: "",
    position: "object-[70%_40%]",
  },
  {
    src: ideationPitch,
    alt: "Mayur Waghchoure pitching CloudBee Robotics at the RWTH Innovation Ideation programme",
    caption: "RWTH Innovation Ideation programme",
    cell: "",
    position: "object-[50%_30%]",
  },
  {
    src: deloitteFinal,
    alt: "Mayur Waghchoure on stage at the Deloitte Problem-Solution Fit final",
    caption: "Finalist, Deloitte Problem-Solution Fit",
    cell: "sm:col-span-2",
    position: "object-[22%_50%] sm:object-center",
  },
];

export function NewsEvents() {
  return (
    <Section id="news-events" className="border-t border-border bg-white">
      <FadeUp className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <Kicker>News and events</Kicker>
          <h2 className="mt-4 text-[2rem] font-extrabold leading-tight tracking-[-1px] lg:text-[2.75rem]">Meet us in person.</h2>
        </div>
        <Link to="/blog#news" className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
          All news <ArrowRight size={16} />
        </Link>
      </FadeUp>

      <div className="mt-10 grid gap-4 sm:auto-rows-[260px] sm:grid-cols-3 lg:auto-rows-[300px]">
        {photos.map((p, i) => (
          <FadeUp key={p.caption} delay={i * 0.06} className={p.cell}>
            <figure className="relative h-72 overflow-hidden rounded-2xl border border-border sm:h-full">
              <img src={p.src} alt={p.alt} loading="lazy" className={`h-full w-full object-cover ${p.position}`} />
              <figcaption className="absolute bottom-3 left-3 max-w-[calc(100%-1.5rem)] rounded-full bg-white/95 px-3.5 py-1.5 text-[13px] font-semibold text-[#13233B]">
                {p.caption}
              </figcaption>
            </figure>
          </FadeUp>
        ))}
      </div>

      <FadeUp delay={0.1}>
        <ul className="mt-10 border-t border-border">
          {news.slice(0, 4).map((n) => {
            const row = "group grid gap-x-8 gap-y-1 border-b border-border py-5 sm:grid-cols-[11rem_1fr_auto] sm:items-center";
            const inner = (
              <>
                <span className="text-[15px] text-muted-foreground">{n.date}</span>
                <span className="text-lg font-semibold leading-snug text-foreground group-hover:text-primary">{n.title}</span>
                <ArrowUpRight size={18} className="hidden text-primary sm:block" aria-hidden />
              </>
            );
            return (
              <li key={n.title}>
                {n.link.startsWith("/") ? (
                  <Link to={n.link} className={row}>{inner}</Link>
                ) : (
                  <a href={n.link} target="_blank" rel="noopener noreferrer" className={row}>{inner}</a>
                )}
              </li>
            );
          })}
        </ul>
      </FadeUp>
    </Section>
  );
}
