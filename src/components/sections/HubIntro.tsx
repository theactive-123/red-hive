import RichText from "@/components/ui/RichText";
import type { HubCopy } from "@/data/page-copy";

/** Text-led intro section for hub pages: heading on the left, paragraphs and key points on the right. */
export default function HubIntro({ copy, className = "" }: { copy: HubCopy; className?: string }) {
  return (
    <section className={`wrap py-20 md:py-28 ${className}`}>
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 data-split className="display-md max-w-[14ch]">
            {copy.heading}
          </h2>
        </div>
        <div className="md:col-span-8">
          <div className="space-y-6">
            {copy.paragraphs.map((p, i) => (
              <p key={i} data-reveal className={`${i === 0 ? "lead" : "text-lg leading-relaxed text-muted"} [&_a]:underline [&_a]:decoration-red [&_a]:decoration-2 [&_a]:underline-offset-4`}>
                <RichText text={p} />
              </p>
            ))}
          </div>
          {copy.points?.length ? (
            <ul className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2">
              {copy.points.map((pt) => (
                <li key={pt.title} data-reveal className="border-t border-line pt-5">
                  <h3 className="text-lg font-bold">{pt.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted [&_a]:underline [&_a]:decoration-red [&_a]:underline-offset-4">
                    <RichText text={pt.text} />
                  </p>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </section>
  );
}
