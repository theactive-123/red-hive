"use client";

import { useState } from "react";

/** Category filter for /insights. Every article stays in the HTML; filtering only hides cards with CSS. */
export default function InsightsFilter({ categories, counts }: { categories: readonly string[]; counts: Record<string, number> }) {
  const [active, setActive] = useState<string | null>(null);
  const btn = (on: boolean) =>
    `h-11 px-5 text-[0.95rem] font-medium transition-colors ${on ? "bg-navy text-white" : "bg-card hover:bg-[#e6e6ec]"}`;
  return (
    <div className="mb-12 flex flex-wrap gap-2" role="group" aria-label="Filter articles by category">
      {active && <style>{`.insights-grid > li[data-cat]:not([data-cat="${active}"]){display:none}`}</style>}
      <button type="button" aria-pressed={!active} onClick={() => setActive(null)} className={btn(!active)}>
        All
      </button>
      {categories
        .filter((c) => counts[c])
        .map((c) => (
          <button key={c} type="button" aria-pressed={active === c} onClick={() => setActive(c)} className={btn(active === c)}>
            {c} <span className="ml-1 opacity-60">{counts[c]}</span>
          </button>
        ))}
    </div>
  );
}
