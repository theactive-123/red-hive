# Scheduled blog publishing (Claude)

A Claude scheduled task runs **every Tuesday and Thursday at 8:40 AM US Eastern** in a dedicated Claude Code session that has this repository checked out. Each run follows these steps exactly.

## Each run

1. `git checkout main && git pull origin main`, then `npm ci` if `node_modules` is missing.
2. Find today's date in US Eastern time. In `docs/blog/PLAN.md`, find the post scheduled for today (status `written`).
   - If none is scheduled today, skip to step 5.
   - If the post is missing from `src/data/blog/batch-*.ts`, write it now following `docs/blog/CHECKLIST.md`.
3. Check the post against every item in `docs/blog/CHECKLIST.md`. Fix anything that fails: wording, links, word count or headings. Check that every internal link in the body (`[text](/path)`) points to a page that exists in the app (no 404, no redirect).
3b. Check the post has a cover: `public/images/blog/<slug>.webp` must exist. If it doesn't, follow "Cover images" below before publishing.
4. Mark it `published` in `docs/blog/PLAN.md`. Run `npx tsc --noEmit`, `npm run lint` and `npm run build`. All three must pass. Then commit with the message `Publish: <post title>` and push to `main` (Vercel deploys it; the post's date makes it go live).
5. Keep the queue full. If fewer than 6 posts with status `written` and a future date remain, write the next ones from the `planned` topics in PLAN.md (2 per run at most), into a new `src/data/blog/batch-N.ts` (register it in `src/data/posts.ts`). Make a cover for each new post in the same run (see "Cover images").
6. Before week 10 (the week of 2027-02-09): if PLAN.md has no topics 25-48, plan 24 new topics on the same Tuesday/Thursday schedule. Use the same table format, each with a target search, one service page and one case study to link to, avoiding searches an existing post already targets. Commit them as `planned`.
7. After pushing, wait about 3 minutes and fetch `https://www.redhivedigital.com/insights/<slug>`. If it doesn't return 200, investigate and fix the build.

## Cover images

Every post needs its own designed cover. Covers are code, not stock photos or third-party AI images: `scripts/build-blog-covers.mjs` renders them with the pre-installed Chromium from the art in `scripts/blog-covers/covers.mjs`.

1. Add an entry for the slug in `scripts/blog-covers/covers.mjs`. Copy the entry that is closest in shape and change it:
   - `theme`: `dark`, `red` or `light`. Don't use the same theme as the two posts before it in date order, so the /insights grid stays varied.
   - `kicker`: category, plus a topic where helpful (e.g. `Industries · Fintech`).
   - `hook`: 2 to 6 words that sell the post, with one phrase in `<em>` (shown in red gradient). Not the full title.
   - `sub`: one short line for the wide hero.
   - `els`: 2 to 4 pieces from `scripts/blog-covers/widgets.mjs` (browser, phone, costCard, timeline, checklist, shield, code, doc, chat, pricing, chart, routeMap, clocks, videoCall, quoteRange, stat, installPrompt, profile, cmsFlow, chip, or `versus(...)` for "X vs Y" posts). Use real screens from `public/images/work/` that match the post's related case study. Numbers on the art must match the post and the price ranges in CHECKLIST.md.
2. Run `npm run covers -- <slug>`. It writes the card, wide and share images to `public/images/blog/` and updates `src/data/blog/covers.json`.
3. Open `public/images/blog/<slug>.webp` and `<slug>-wide.webp` and look at them. No text may overlap other text, run off the edge or be cut off; chips stay at y ≤ 630 in stage coordinates. Fix and re-render until both look clean.
4. Commit the images and `covers.json` with the post.

## Rules

- Never invent facts about Red Hive Digital (clients, numbers, results, years, awards, quotes). Use the shared price ranges in CHECKLIST.md.
- Only touch blog files (`src/data/blog/*`, `src/data/posts.ts` imports, `docs/blog/*`, `scripts/blog-covers/covers.mjs`, `public/images/blog/*`) unless a build failure requires a fix.
- If something can't be fixed safely, don't push. Leave a note in PLAN.md and stop.
