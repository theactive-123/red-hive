# Blog post checklist

Every post must pass this before it is scheduled or published. The scheduled publishing task runs through it on publish day.

## Search
- [ ] One target search phrase, used in the `title` or `seoTitle`, the first paragraph and at least one h2.
- [ ] `seoTitle` is 60 characters or less; `seoDescription` is 140-160 characters and contains the phrase.
- [ ] The slug is short, lowercase and hyphenated, and no other post targets the same phrase.
- [ ] `category` is one of: Cost guides, Tech stack, Industries, Process, Case notes.

## Content
- [ ] 1,300-1,800 words; the opening paragraph answers the search directly.
- [ ] Headings in order: h2 for sections, h3 only inside an h2.
- [ ] Facts about Red Hive are true: no invented client counts, results, years, awards or quotes.
- [ ] Price ranges match the shared reference (MVP $10k-$25k; mid-size $25k-$60k; complex $60k-$150k+; dedicated developer $4k-$8k per month; maintenance 15-20% a year) and are described as ranges. Market hourly rates are labelled as market ranges, not Red Hive's prices.
- [ ] Compliance topics (HIPAA, fintech, government) say they are not legal advice and point to official sources.
- [ ] Plain US English; no filler phrases or AI tells (seamless, robust, leverage, delve, "it's not X, it's Y", em dashes).

## Links
- [ ] Links to the assigned page, one service page (`relatedService`) and one case study (`relatedCase`, also linked in the body).
- [ ] One link to /contact near the end.
- [ ] Every internal link points to a page that exists (no redirects, no 404s).
- [ ] `relatedTech` only uses slugs from `src/data/tech-slugs.ts`.

## Author and schema
- [ ] `author: "red-hive-team"` (or a named team member from `authors` in `src/data/posts.ts`).
- [ ] BlogPosting schema validates (Rich Results Test) after publishing.

## Before pushing
- [ ] `npx tsc --noEmit`, `npm run lint` and `npm run build` pass.
- [ ] After deploy: the post loads at /insights/<slug>, appears on /insights and in /sitemap.xml.
- [ ] Has its own designed cover (`public/images/blog/<slug>.webp`, `-wide.webp` and `og/<slug>.jpg`), checked by eye: no overlapping or cut-off text, numbers match the post.
