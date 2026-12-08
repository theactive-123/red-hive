"use client";

import Link from "next/link";
import { useState } from "react";
import { testimonials } from "@/data/testimonials";

/**
 * All quotes are rendered in the HTML (stacked in one grid cell) so search engines and
 * screen readers get every one; the arrows only change which one is visible.
 */
export default function Testimonials() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((i + d + testimonials.length) % testimonials.length);

  return (
    <div className="grid gap-10 md:grid-cols-12">
      <div className="flex items-start justify-between md:col-span-3 md:flex-col md:justify-between">
        <h2 className="display-sm">What clients say</h2>
        <div className="flex items-center gap-3">
          <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:bg-fg hover:text-bg">
            ←
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-line transition-colors hover:bg-fg hover:text-bg">
            →
          </button>
          <span className="ml-2 text-sm tabular-nums text-muted" aria-live="polite">
            {String(i + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
          </span>
        </div>
      </div>
      <div className="grid md:col-span-9">
        {testimonials.map((t, n) => (
          <figure
            key={t.name}
            className={`[grid-area:1/1] transition-[opacity,transform,visibility] duration-500 ease-out ${n === i ? "visible translate-y-0 opacity-100" : "invisible translate-y-3 opacity-0"}`}
          >
            <blockquote className="font-display text-[clamp(1.4rem,2.3vw,2.1rem)] font-semibold leading-[1.15] tracking-[-0.02em]">“{t.quote}”</blockquote>
            <figcaption className="mt-10 flex items-center gap-4">
              <span aria-hidden className="cut grid h-12 w-12 place-items-center bg-red text-sm font-semibold text-white [--cut:10px]">
                {t.name
                  .split(" ")
                  .map((w) => w[0])
                  .join("")}
              </span>
              <span>
                <span className="block font-medium">{t.name}</span>
                <span className="block text-sm text-muted">
                  {t.role}
                  {t.company ? (
                    <>
                      ,{" "}
                      {t.url?.startsWith("/") ? (
                        <Link href={t.url} className="underline decoration-red underline-offset-4">
                          {t.company}
                        </Link>
                      ) : t.url ? (
                        <a href={t.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                          {t.company}
                        </a>
                      ) : (
                        t.company
                      )}
                    </>
                  ) : null}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
