import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/sections/Breadcrumbs";
import InsightsList from "@/components/sections/InsightsList";
import TechIcon from "@/components/ui/TechIcon";
import JsonLd from "@/components/seo/JsonLd";
import { authors, posts, type Block } from "@/data/posts";
import { getTechs } from "@/data/technologies";
import { services } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import RichText from "@/components/ui/RichText";
import { caseStudies } from "@/data/work";
import { blogCovers, caseImages } from "@/data/images";
import Image from "next/image";
import { site } from "@/data/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) return {};
  const base = pageMetadata({ title: p.seoTitle, description: p.seoDescription, path: `/insights/${p.slug}`, keywords: p.tags });
  const cover = blogCovers[p.slug];
  const images = cover ? [{ url: cover.og, width: 1200, height: 630, alt: p.title }] : base.openGraph?.images;
  return {
    ...base,
    openGraph: { ...base.openGraph, type: "article", publishedTime: p.date, modifiedTime: p.updated ?? p.date, images },
    ...(cover ? { twitter: { ...base.twitter, images: [cover.og] } } : {}),
  };
}

const authorOf = (k?: string) => (k ? authors[k] : undefined);
const fmt = (d: string) => new Date(d + "T00:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

function renderBlock(b: Block, i: number) {
  switch (b.type) {
    case "h2":
      return <h2 key={i}>{b.text}</h2>;
    case "h3":
      return <h3 key={i}>{b.text}</h3>;
    case "p":
      return (
        <p key={i}>
          <RichText text={b.text} />
        </p>
      );
    case "ul":
      return (
        <ul key={i}>
          {b.items.map((it) => (
            <li key={it}>
              <RichText text={it} />
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote key={i} className="my-10 border-l-2 border-red pl-6 font-display text-2xl leading-snug text-navy">
          {b.text}
        </blockquote>
      );
    case "table":
      return (
        <div key={i} className="overflow-x-auto">
          <table>
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, ci) => (
                    <td key={ci}>
                      <RichText text={c} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function PostPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const p = posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const techs = getTechs(p.relatedTech);
  const service = services.find((s) => s.slug === p.relatedService);
  const related = caseStudies.find((c) => c.slug === p.relatedCase);
  const author = authorOf(p.author);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.seoDescription,
          datePublished: p.date,
          dateModified: p.updated ?? p.date,
          mainEntityOfPage: `${site.url}/insights/${p.slug}`,
          image: blogCovers[p.slug] ? [`${site.url}${blogCovers[p.slug]!.wide.src}`, `${site.url}${blogCovers[p.slug]!.card.src}`, `${site.url}${blogCovers[p.slug]!.og}`] : `${site.url}/og.png`,
          author:
            author && author.type !== "Organization"
              ? { "@type": "Person", name: author.name, jobTitle: author.role, description: author.bio, ...(author.url ? { url: author.url } : {}), ...(author.image ? { image: `${site.url}${author.image}` } : {}) }
              : { "@type": "Organization", name: author?.name ?? `${site.name} team`, url: `${site.url}/about`, description: author?.bio, logo: `${site.url}/logo.png` },
          publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/logo.png` } },
          keywords: p.tags.join(", "),
        }}
      />
      <article>
        <header className="wrap pt-32 md:pt-44">
          <Breadcrumbs items={[{ name: "Insights", path: "/insights" }, { name: p.category, path: `/insights/${p.slug}` }]} />
          <p data-reveal className="tag mt-12">
            {p.category} · {fmt(p.date)} · {p.readMinutes} min read
          </p>
          <h1 data-split="hero" className="display-lg mt-6 max-w-[18ch]">
            {p.title}
          </h1>
          <p data-reveal className="lead mt-10 max-w-3xl text-fg/80">
            {p.excerpt}
          </p>
          <p data-reveal className="mt-6 text-sm text-muted">
            By <span className="font-semibold text-fg">{author?.name ?? `the ${site.name} team`}</span>
            {p.updated && <> · Updated {fmt(p.updated)}</>}
          </p>
        </header>
        {blogCovers[p.slug] && (
          <div className="wrap mt-14">
            <Image
              src={blogCovers[p.slug]!.wide.src}
              alt={blogCovers[p.slug]!.wide.alt}
              width={2000}
              height={1000}
              priority
              sizes="(min-width: 1440px) 1340px, 94vw"
              className="cut-tl aspect-[2/1] w-full object-cover [--cut:40px]"
            />
          </div>
        )}
        <div className="wrap mt-16 grid gap-14 border-t border-line pt-14 pb-24 md:grid-cols-12">
          <aside className="order-2 space-y-10 md:order-1 md:col-span-3 md:sticky md:top-28 md:self-start">
            {service && (
              <div>
                <p className="tag mb-3">Related service</p>
                <Link href={`/services/${service.slug}`} className="link-line text-lg font-medium">
                  {service.short}
                </Link>
              </div>
            )}
            {techs.length > 0 && (
              <div>
                <p className="tag mb-3">Mentioned</p>
                <ul className="space-y-2">
                  {techs.map((t) => (
                    <li key={t.slug}>
                      <Link href={`/technologies/${t.slug}`} className="inline-flex items-center gap-2.5">
                        <TechIcon icon={t.icon} name={t.name} className="h-4 w-4" />
                        <span className="link-line">{t.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </aside>
          <div className="order-1 md:order-2 md:col-span-8 md:col-start-5">
            <div className="prose-rh">{p.body.map(renderBlock)}</div>
            {related && (
              <Link href={`/work/${related.slug}`} className="group mt-14 grid gap-6 border-t border-line pt-10 sm:grid-cols-[200px_1fr] sm:items-center">
                {caseImages[related.slug] && (
                  <Image src={caseImages[related.slug].src} alt={caseImages[related.slug].alt} width={400} height={333} className="aspect-[6/5] w-full object-cover" />
                )}
                <span>
                  <span className="tag">Related case study</span>
                  <span className="mt-2 block text-2xl font-bold transition-colors group-hover:text-red">{related.name}</span>
                  <span className="mt-2 block text-muted">{related.summary}</span>
                </span>
              </Link>
            )}
            {author && (
              <div className="mt-14 flex gap-5 bg-card p-6 md:p-8">
                {author.image && <Image src={author.image} alt={author.name} width={64} height={64} className="h-14 w-14 shrink-0" />}
                <div>
                  <p className="font-bold">{author.name}</p>
                  <p className="text-sm text-muted">{author.role}</p>
                  <p className="mt-3 leading-relaxed text-muted">{author.bio}</p>
                  {author.url && (
                    <a href={author.url} target="_blank" rel="noopener noreferrer" className="link-line mt-3 inline-block text-sm font-semibold">
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
      <section className="wrap pb-24">
        <p className="tag mb-8">Keep reading</p>
        <InsightsList limit={2} exclude={p.slug} />
      </section>
    </>
  );
}
