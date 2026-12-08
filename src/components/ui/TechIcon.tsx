
/** Renders a brand glyph (simple-icons, as a static file) or a monogram when none exists. */
export default function TechIcon({
  icon,
  name,
  className = "h-7 w-7",
  color = "currentColor",
}: {
  icon?: string;
  name: string;
  className?: string;
  color?: string;
}) {
  // Brand glyphs are static files in public/icons/tech (see scripts/build-tech-icons.mjs), drawn
  // through a CSS mask so they still take `color`. Decorative: the name is printed next to them.
  if (icon) {
    const url = `url(/icons/tech/${icon}.svg)`;
    return (
      <span
        aria-hidden="true"
        className={`inline-block shrink-0 ${className}`}
        style={{ backgroundColor: color, WebkitMask: `${url} center / contain no-repeat`, mask: `${url} center / contain no-repeat` }}
      />
    );
  }
  const mono = name
    .replace(/[^A-Za-z0-9 ]/g, "")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
  // The monogram letters come from CSS (attr), so they never appear as page text next to the name.
  return (
    <span
      aria-hidden="true"
      data-mono={mono}
      className={`relative inline-grid shrink-0 place-items-center [container-type:size] after:font-bold after:leading-none after:content-[attr(data-mono)] ${mono.length > 2 ? "after:text-[25cqw]" : "after:text-[31cqw]"} ${className}`}
      style={{ color }}
    >
      <svg viewBox="0 0 24 24" className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
        <path d="M12 1.5 21.1 6.75v10.5L12 22.5 2.9 17.25V6.75Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
      </svg>
    </span>
  );
}
