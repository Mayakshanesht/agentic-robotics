import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { FadeUp, Kicker, Section } from "@/components/site/ui";
import { Clip } from "@/components/site/Clip";
import { ProductArt } from "@/components/site/anim/ProductArt";
import { RecoveryFigure } from "@/components/site/anim/RecoveryFigure";
import { products, type Product } from "@/data/products";

const media: Record<Product["id"], JSX.Element> = {
  platform: (
    <Clip src="/media/app-tour.mp4" poster="/media/app-tour-poster.jpg" kind="sim" label="Web app and simulation" alt="A short tour of the CloudBee web app: a task is described, a model is trained and a robot is connected" />
  ),
  models: (
    <Clip src="/media/teleop-hands.mp4" poster="/media/teleop-hands-poster.jpg" kind="real" label="Real robot, guided by a person" alt="A two-armed robot with dexterous hands follows the movements of a person in our lab" />
  ),
  os: (
    <div className="flex justify-center rounded-2xl bg-gradient-to-br from-[#E6F5F3] to-white p-5 lg:p-10">
      <RecoveryFigure />
    </div>
  ),
};

/** Homepage: the text scrolls past while one large visual stays in view and changes with the product. */
export function Products() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const panels = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(panels.current.indexOf(e.target as HTMLElement))),
      { rootMargin: "-49% 0px -49% 0px" },
    );
    panels.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const current = products[active];

  return (
    <Section id="products" className="border-t border-border bg-white">
      <FadeUp className="max-w-4xl">
        <Kicker>Our products</Kicker>
        <h2 className="mt-4 text-[2.25rem] font-extrabold leading-[1.05] tracking-[-1.5px] lg:text-[3.5rem]">
          Three products. <span className="block text-primary">Robots that keep improving.</span>
        </h2>
      </FadeUp>

      <div className="mt-14 lg:mt-4 lg:grid lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div className="space-y-20 lg:space-y-0">
          {products.map((p, i) => (
            <article
              key={p.id}
              ref={(el) => {
                panels.current[i] = el;
              }}
              className={`flex flex-col justify-center transition-opacity duration-500 lg:min-h-[78vh] ${active === i ? "" : "lg:opacity-35"}`}
            >
              <p className="flex items-center gap-3 text-[15px] font-bold text-primary">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white">{i + 1}</span>
                {p.name}
              </p>
              <h3 className="mt-5 text-[1.9rem] font-extrabold leading-tight tracking-[-1px] text-foreground lg:text-[2.6rem]">{p.title}</h3>
              <p className="mt-4 text-lg leading-relaxed text-[#13233B]">{p.body}</p>
              <ul className="mt-6 space-y-3">
                {p.points.map((x) => (
                  <li key={x} className="flex gap-3 text-[17px] font-medium text-foreground">
                    <Check size={20} strokeWidth={3} className="mt-0.5 shrink-0 text-primary" />
                    {x}
                  </li>
                ))}
              </ul>
              <Link to={p.link.to} className="mt-7 inline-flex w-fit items-center gap-1.5 text-[17px] font-semibold text-primary hover:underline">
                {p.link.label} <ArrowRight size={17} />
              </Link>
              <p className="mt-2 text-[15px] text-[#475569]">{p.status}</p>
              <div className="mt-8 lg:hidden">{media[p.id]}</div>
            </article>
          ))}
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-20 flex h-[calc(100vh-5rem)] flex-col justify-center">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={current.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -24 }}
                transition={{ duration: 0.35 }}
              >
                {media[current.id]}
              </motion.div>
            </AnimatePresence>
            <div className="mt-6 flex gap-2" aria-hidden>
              {products.map((p, i) => (
                <span key={p.id} className={`h-1 rounded-full transition-all duration-500 ${i === active ? "w-14 bg-primary" : "w-7 bg-[#CBD5E1]"}`} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}

/** Abstract overview: how the three products follow each other and close the loop. */
export function ProductLoop() {
  return (
    <div>
      <ol className="grid gap-y-10 md:grid-cols-3">
        {products.map((p, i) => (
          <li key={p.id} className="relative md:px-6 md:first:pl-0 md:last:pr-0">
            <FadeUp delay={i * 0.1}>
              <Link to={p.link.to} className="group block">
                <ProductArt id={p.id} className="h-40 w-full lg:h-48" />
                <h3 className="mt-5 text-center text-xl font-bold text-foreground group-hover:text-primary lg:text-2xl">{p.name}</h3>
                <p className="mx-auto mt-2 max-w-xs text-center text-[17px] leading-relaxed text-[#13233B]">{p.short}</p>
              </Link>
            </FadeUp>
            {i < products.length - 1 && <ArrowRight aria-hidden size={28} className="absolute -right-3.5 top-20 hidden text-primary/50 md:block lg:top-24" />}
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-10 w-fit rounded-full bg-[#E6F5F3] px-6 py-3 text-center text-[16px] font-semibold text-foreground">
        What a robot learns at work goes into its next version.
      </p>
    </div>
  );
}

/** Opens each product on the products page. */
export function ProductIntro({ id, anchor }: { id: Product["id"]; anchor?: string }) {
  const i = products.findIndex((p) => p.id === id);
  const p = products[i];
  return (
    <section id={anchor} className="scroll-mt-16 border-t border-border bg-[#E6F5F3] lg:scroll-mt-20">
      <div className="section-container grid items-center gap-8 py-14 md:grid-cols-[1.5fr_1fr] lg:py-20">
        <FadeUp>
          <p className="text-[15px] font-bold text-primary">Product {i + 1} · {p.name}</p>
          <h2 className="mt-4 text-[2.25rem] font-extrabold leading-[1.05] tracking-[-1.5px] lg:text-[3.25rem]">{p.title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#13233B] lg:text-xl lg:leading-relaxed">{p.body}</p>
          <p className="mt-5 text-[15px] font-semibold text-[#475569]">{p.status}</p>
        </FadeUp>
        <ProductArt id={id} className="hidden h-52 w-full md:block" />
      </div>
    </section>
  );
}
