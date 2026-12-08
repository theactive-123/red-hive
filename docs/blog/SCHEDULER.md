# Scheduled blog publishing (Claude)

A Claude scheduled task runs **every Tuesday and Thursday at 8:40 AM US Eastern** in a dedicated Claude Code session that has this repository checked out. Each run follows these steps exactly.

## Each run

1. `git checkout main && git pull origin main`, then `npm ci` if `node_modules` is missing.
2. Find today's date in US Eastern time. In `docs/blog/PLAN.md`, find the post scheduled for today (status `written`).
   - If none is scheduled today, skip to step 5.
   - If the post is missing from `src/data/blog/batch-*.ts`, write it now following `docs/blog/CHECKLIST.md`.
3. Check the post against every item in `docs/blog/CHECKLIST.md`. Fix anything that fails: wording, links, word count or headings. Check that every internal link in the body (`[text](/path)`) points to a page that exists in the app (no 404, no redirect).
4. Mark it `published` in `docs/blog/PLAN.md`. Run `npx tsc --noEmit`, `npm run lint` and `npm run build`. All three must pass. Then commit with the message `Publish: <post title>` and push to `main` (Vercel deploys it; the post's date makes it go live).
5. Keep the queue full. If fewer than 6 posts with status `written` and a future date remain, write the next ones from the `planned` topics in PLAN.md (2 per run at most), into a new `src/data/blog/batch-N.ts` (register it in `src/data/posts.ts`).
6. Before week 10 (the week of 2027-02-09): if PLAN.md has no topics 25-48, plan 24 new topics on the same Tuesday/Thursday schedule. Use the same table format, each with a target search, one service page and one case study to link to, avoiding searches an existing post already targets. Commit them as `planned`.
7. After pushing, wait about 3 minutes and fetch `https://www.redhivedigital.com/insights/<slug>`. If it doesn't return 200, investigate and fix the build.

## Rules

- Never invent facts about Red Hive Digital (clients, numbers, results, years, awards, quotes). Use the shared price ranges in CHECKLIST.md.
- Only touch blog files (`src/data/blog/*`, `src/data/posts.ts` imports, `docs/blog/*`) unless a build failure requires a fix.
- If something can't be fixed safely, don't push. Leave a note in PLAN.md and stop.
