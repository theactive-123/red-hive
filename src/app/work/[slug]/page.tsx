import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import { NumberedList, Prose, Split, TechRow } from "@/components/sections/Blocks";
import { PhoneGallery } from "@/components/sections/WorkCategory";
import StickyStory from "@/components/sections/StickyStory";
import Photo from "@/components/ui/Photo";
import { caseGallery, caseHeroes, caseImages } from "@/data/images";
import { caseStudies } from "@/data/work";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { pageMetadata } from "@/lib/seo";
import imageDims from "@/data/image-dims.json";

const dims: Record<string, number[]> = imageDims;

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  return c ? pageMetadata({ title: c.seoTitle, description: c.seoDescription, path: `/work/${c.slug}` }) : {};
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const idx = caseStudies.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const c = caseStudies[idx];
  const next = caseStudies[(idx + 1) % caseStudies.length];
  const service = services.find((s) => s.slug === c.service);
  const industry = industries.find((i) => i.slug === c.industry);

  const facts: [string, React.ReactNode][] = [
    ["Client", c.client],
    ["Industry", industry ? <Link href={`/industries/${industry.slug}`} className="link-line">{industry.name}</Link> : c.industry],
    ["Service", service ? <Link href={`/services/${service.slug}`} className="link-line">{service.short}</Link> : c.service],
    ["Platforms", c.platforms.join(", ")],
    ["Timeline", c.duration],
    ["Team", c.team],
  ].filter(([, v]) => Boolean(v)) as [string, React.ReactNode][];
  const gallery = caseGallery[c.slug] ?? [];

  return (
    <>
      <section className="pt-32 md:pt-44">
        <div className="wrap">
          <Breadcrumbs items={[{ name: "Work", path: "/work" }, { name: c.name, path: `/work/${c.slug}` }]} />
          <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">
            <h1 data-split="hero" className="display-xl md:col-span-8">
              {c.name}
            </h1>
            <p data-reveal className="lead text-fg/80 md:col-span-4">
              {c.summary}
            </p>
          </div>
          <dl className="mt-14 grid grid-cols-2 gap-6 border-t border-line pt-8 md:grid-cols-5">
            {facts.map(([k, v]) => (
              <div key={k} data-reveal>
                <dt className="text-sm text-muted">{k}</dt>
                <dd className="mt-1.5">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="wrap pt-14">
          {caseHeroes[c.slug] && <Photo src={caseHeroes[c.slug].src} alt={caseHeroes[c.slug].alt} priority className="aspect-[6/5] md:aspect-[2/1]" sizes="100vw" drift={false} />}
        </div>
      </section>

      {c.goal?.length ? (
        <Split title="The client and the goal">
          <Prose paragraphs={c.goal} />
        </Split>
      ) : null}
      <Split title="The problem" className={c.goal?.length ? "!pt-0" : ""}>
        <Prose paragraphs={c.challenge} />
      </Split>
      <Split title="What we built" className="!pt-0">
        <Prose paragraphs={c.solution} />
      </Split>

      {c.users?.length ? (
        <Split title="Who uses it" className="!pt-0">
          <NumberedList items={c.users} />
        </Split>
      ) : null}
      {c.phones?.length ? (
        <section className="theme-light bg-card py-20 md:py-28">
          <div className="wrap">
            <h2 data-split className="display-md mb-16">
              The app, screen by screen
            </h2>
            <PhoneGallery c={c} />
          </div>
        </section>
      ) : null}

      {gallery.length > 0 && (
        <section className="wrap py-16 md:py-24">
          <h2 data-split className="display-md mb-12">
            Screens from the product
          </h2>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2">
            {gallery.map((g, i) => (
              <figure key={g.src} data-reveal className={i === 0 ? "md:col-span-2" : ""}>
                <div className="overflow-hidden bg-card">
                  {/* eslint-disable-next-line @next/next/no-img-element -- natural aspect ratio, already optimized WebP */}
                  <img src={g.src} alt={g.alt} width={dims[g.src]?.[0] ?? 1600} height={dims[g.src]?.[1] ?? 900} loading="lazy" decoding="async" className="block h-auto w-full" />
                </div>
                <figcaption className="mt-3 text-sm text-muted">{g.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <StickyStory title="Inside the product" items={c.features} dark />


      {c.tech.length > 0 && (
        <Split title="Tech stack">
          <TechRow slugs={c.tech} />
        </Split>
      )}
      {c.process?.length ? (
        <Split title="How the project ran">
          <NumberedList items={c.process} />
        </Split>
      ) : null}
      {c.results?.length ? (
        <section className="theme-dark py-20 md:py-28">
          <div className="wrap">
            <h2 data-split className="display-md mb-14">
              By the numbers
            </h2>
            <dl className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {c.results.map((r) => (
                <div key={r.label} data-reveal className="border-t border-line pt-6">
                  <dt className="display-md text-red">{r.value}</dt>
                  <dd className="mt-3 text-muted">{r.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ) : null}
      {c.outcome?.length ? (
        <Split title="Where it stands now">
          <Prose paragraphs={c.outcome} />
        </Split>
      ) : null}
      {c.quote ? (
        <section className="wrap pb-20">
          <figure data-reveal className="border-l-2 border-red pl-8">
            <blockquote className="display-sm max-w-4xl">“{c.quote.text}”</blockquote>
            <figcaption className="mt-6 text-muted">
              <span className="font-semibold text-fg">{c.quote.name}</span>, {c.quote.role}
            </figcaption>
          </figure>
        </section>
      ) : null}

      <section className="wrap pb-28">
        <Link href={`/work/${next.slug}`} data-cursor="Next" className="group block border-t border-line pt-10">
          <p className="text-sm font-semibold text-muted">Next project</p>
          <div className="mt-6 grid items-end gap-10 md:grid-cols-2">
            <p className="display-lg transition-colors duration-500 group-hover:text-red">{next.name}</p>
            <div className="overflow-hidden rounded-xl">
              {caseImages[next.slug] && <Photo src={caseImages[next.slug].src} alt={caseImages[next.slug].alt} className="aspect-[6/5]" hoverZoom drift={false} />}
            </div>
          </div>
        </Link>
      </section>
    </>
  );
}
