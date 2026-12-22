import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { FadeUp, Section } from "@/components/site/ui";
import { ProductArt } from "@/components/site/anim/ProductArt";
import { products, type Product } from "@/data/products";

const PANEL = "relative overflow-hidden rounded-[28px] border border-[#DCE6F0] bg-white shadow-[0_30px_80px_-30px_rgba(0,63,143,0.22)]";
const BRAND_LINE = "absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#90D96B] via-[#009A8F] to-[#003F8F]";

function Role({ children }: { children: string }) {
  return <p className="text-lg font-bold text-[#003F8F]">{children}</p>;
}

function More({ p }: { p: Product }) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
      <Link to={p.link.to} className="inline-flex items-center gap-2 text-[17px] font-semibold text-primary hover:underline">
        {p.link.label} <ArrowRight size={17} />
      </Link>
      <span className="text-[15px] text-[#475569]">{p.status}</span>
    </div>
  );
}

/** Homepage: the platform leads with what it can do, the two other products stand beside each other below. */
export function Products() {
  const [platform, ...rest] = products;
  return (
    <Section id="products" className="bg-gradient-to-b from-white via-[#F1F7FC] to-white">
      <FadeUp className="mx-auto max-w-4xl text-center">
        <h2 className="text-[2.4rem] font-extrabold leading-[1.05] tracking-[-1.5px] text-foreground lg:text-[3.75rem] lg:tracking-[-2.5px]">
          Three products for robots at work.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#13233B] lg:text-xl">
          From the first skill to daily operation: we make building skills simple, take on the hardest assembly next, and keep every skill improving.
        </p>
      </FadeUp>

      <FadeUp delay={0.05} className="mt-14 lg:mt-20">
        <article className={PANEL}>
          <span className={BRAND_LINE} />
          <div className="grid items-center gap-6 bg-[radial-gradient(90%_120%_at_100%_0%,#E3EEFA_0%,transparent_60%)] p-7 sm:p-10 lg:grid-cols-[1.05fr_1fr] lg:p-14">
            <div>
              <Role>{platform.role}</Role>
              <h3 className="mt-3 text-[2rem] font-extrabold leading-tight tracking-[-1px] text-foreground lg:text-[2.9rem] lg:tracking-[-1.5px]">{platform.name}</h3>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#13233B] lg:text-xl lg:leading-relaxed">{platform.summary}</p>
              <More p={platform} />
            </div>
            <ProductArt id="platform" className="order-first h-44 w-full lg:order-none lg:h-80" />
          </div>
          <dl className="grid border-t border-[#DCE6F0] sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c, i) => (
              <div
                key={c.title}
                className={`px-7 py-7 sm:px-10 lg:px-8 lg:py-9 ${i ? "border-t border-[#DCE6F0] lg:border-l lg:border-t-0" : "lg:!pl-14"} ${i === 1 ? "sm:border-l sm:border-t-0" : ""} ${i === 3 ? "sm:border-l" : ""}`}
              >
                <dt className="text-xl font-bold text-foreground">{c.title}</dt>
                <dd className="mt-2 text-[16px] leading-relaxed text-[#13233B]">{c.body}</dd>
              </div>
            ))}
          </dl>
        </article>
      </FadeUp>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {rest.map((p, i) => (
          <FadeUp key={p.id} delay={0.05 + i * 0.08} className="h-full">
            <article className={`${PANEL} flex h-full flex-col`}>
              <span className={BRAND_LINE} />
              <div className="bg-[radial-gradient(90%_120%_at_50%_0%,#E6F5F3_0%,transparent_75%)] px-7 pt-10">
                <ProductArt id={p.id} className="mx-auto h-44 w-full max-w-md lg:h-56" />
              </div>
              <div className="flex flex-1 flex-col p-7 sm:p-10">
                <Role>{p.role}</Role>
                <h3 className="mt-3 text-[1.8rem] font-extrabold leading-tight tracking-[-1px] text-foreground lg:text-[2.2rem]">{p.name}</h3>
                <p className="mt-4 text-lg leading-relaxed text-[#13233B]">{p.summary}</p>
                <div className="mt-auto">
                  <More p={p} />
                </div>
              </div>
            </article>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}

const capabilities = [
  { title: "Your own datasets", body: "Generate them with the world models we train, with vision, touch and force." },
  { title: "New AI models", body: "Build and train new model architectures for your robot and task." },
  { title: "Tests and safety", body: "Validate each skill with test cases and a safety analysis." },
  { title: "Self-improvement", body: "Results go back into the data and the next, better model." },
];

/** Opens each product on the products page. */
export function ProductIntro({ id, anchor }: { id: Product["id"]; anchor?: string }) {
  const p = products.find((x) => x.id === id)!;
  return (
    <section id={anchor} className="scroll-mt-16 border-t border-border bg-gradient-to-r from-white via-[#F1F7FC] to-[#E3EEFA] lg:scroll-mt-20">
      <div className="section-container grid items-center gap-8 py-14 md:grid-cols-[1.4fr_1fr] lg:py-20">
        <FadeUp>
          <Role>{p.name}</Role>
          <h2 className="mt-4 text-[2.25rem] font-extrabold leading-[1.05] tracking-[-1.5px] lg:text-[3.25rem]">{p.title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[#13233B] lg:text-xl lg:leading-relaxed">{p.body}</p>
          <p className="mt-5 text-[15px] font-semibold text-[#475569]">{p.status}</p>
        </FadeUp>
        <ProductArt id={id} className="hidden h-60 w-full md:block" />
      </div>
    </section>
  );
}
