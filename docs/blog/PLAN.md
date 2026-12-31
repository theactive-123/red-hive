# Red Hive Digital blog plan

Publishing schedule: **2 posts a week, Tuesday and Thursday, 9:00 AM US Eastern**, at `/insights/<slug>`.

## How publishing works

- Every post lives in `src/data/posts.ts` (older posts) or `src/data/blog/batch-N.ts` (scheduled posts).
- A post's `date` is its publish date. The site only lists posts whose date is today or earlier (US Eastern), so a post goes live on the first deploy on or after its date.
- Vercel deploys on every push to `main`. A scheduled Claude task runs at 8:40 AM ET every Tuesday and Thursday: it checks the post due that day against `docs/blog/CHECKLIST.md`, makes a small commit and pushes to `main`, which deploys the site with the new post live by about 9:00 AM ET.
- The same task keeps the queue full: when fewer than 6 written, unpublished posts remain, it plans and writes the next ones (topics 25 onward are added before week 10).

## Status values

`planned` (topic only) → `written` (post in a batch file, not yet live) → `published` (date reached and deployed).

## Schedule (first 12 weeks)

Topic 3 and topic 10 from the original list (React Native vs Flutter, How Much Does a SaaS MVP Cost?) already exist as published articles (`/insights/flutter-vs-react-native`, `/insights/saas-mvp-cost`). Two new articles on the same searches would compete with each other in Google, so those slots use different topics, and the older articles stay the pages for those searches.

| # | Publish date | Title | Target search | Links to | Slug | File | Status |
|---|---|---|---|---|---|---|---|
| 1 | 2026-12-10 (Thu) | How Much Does It Cost to Build an App in 2027? (US Price Guide) | app development cost | /services/mobile-app-development | `app-development-cost-2027` | batch-1.ts | published |
| 2 | 2026-12-15 (Tue) | MVP Timeline: From Idea to App Store in 12 Weeks | how long to build an mvp | /services/mvp-development | `mvp-timeline-12-weeks` | batch-1.ts | published |
| 3 | 2026-12-17 (Thu) | Native vs Cross-Platform App Development: Costs and Trade-offs | native vs cross platform app development | /services/mobile-app-development | `native-vs-cross-platform-app-development` | batch-1.ts | published |
| 4 | 2026-12-22 (Tue) | Logistics App Development: Features, Integrations and Costs | logistics app development | /work/stockflow-pro | `logistics-app-development` | batch-1.ts | published |
| 5 | 2026-12-24 (Thu) | HIPAA-Compliant App Development: A Plain-English Guide | hipaa compliant app development | /work/sbh-ehr-portal | `hipaa-compliant-app-development` | batch-1.ts | published |
| 6 | 2026-12-29 (Tue) | Offshore vs Onshore Development: An Honest Comparison | offshore software development | /process | `offshore-vs-onshore-development` | batch-1.ts | published |
| 7 | 2026-12-31 (Thu) | Django vs Node.js for SaaS Backends | django vs node | /technologies/django | `django-vs-nodejs-saas-backend` | batch-1.ts | published |
| 8 | 2027-01-05 (Tue) | Hiring Nuxt Developers: What to Look For and What It Costs | hire nuxt developers | /technologies/nuxt | `hiring-nuxt-developers` | batch-1.ts | written |
| 9 | 2027-01-07 (Thu) | Next.js vs React: When to Use Which | next.js vs react | /technologies/nextjs | `nextjs-vs-react` | batch-2.ts | written |
| 10 | 2027-01-12 (Tue) | SaaS Pricing Models: How to Price Your First Software Product | saas pricing models | /services/saas-development | `saas-pricing-models` | batch-2.ts | written |
| 11 | 2027-01-14 (Thu) | Fintech App Development: Compliance, Features and Costs | fintech app development | /industries/fintech | `fintech-app-development` | batch-2.ts | written |
| 12 | 2027-01-19 (Tue) | Web App vs Mobile App: Which Should You Build First? | web app vs mobile app | /services/mobile-app-development | `web-app-vs-mobile-app` | batch-2.ts | written |
| 13 | 2027-01-21 (Thu) | How to Write a Software Requirements Document (With Template) | software requirements document template | /process | `software-requirements-document-template` | batch-2.ts | written |
| 14 | 2027-01-26 (Tue) | Fixed Price vs Time and Materials Contracts | fixed price vs time and materials | /process | `fixed-price-vs-time-and-materials` | batch-2.ts | written |
| 15 | 2027-01-28 (Thu) | How to Choose a Software Development Company: 12 Questions | how to choose a software development company | /contact | `how-to-choose-a-software-development-company` | batch-2.ts | written |
| 16 | 2027-02-02 (Tue) | Building a HIPAA-Ready Telehealth App | telehealth app development | /work/sbh-ehr-portal | `telehealth-app-development` | batch-2.ts | written |
| 17 | 2027-02-04 (Thu) | App Maintenance Costs After Launch | app maintenance cost | /services/mobile-app-development | `app-maintenance-cost` | batch-3.ts | written |
| 18 | 2027-02-09 (Tue) | AI Features in Apps: What Is Realistic on a Startup Budget | add ai to app | /services/mvp-development | `ai-features-startup-budget` | batch-3.ts | written |
| 19 | 2027-02-11 (Thu) | Government Software Contracts for Small Firms: How They Work | government software contracts | /government-contracts | `government-software-contracts-small-firms` | batch-3.ts | written |
| 20 | 2027-02-16 (Tue) | Inventory Management Software: Build vs Buy | custom inventory management software | /work/stockflow-pro | `inventory-management-software-build-vs-buy` | batch-3.ts | written |
| 21 | 2027-02-18 (Thu) | Progressive Web Apps: Pros, Cons and Costs | progressive web app development | /technologies | `progressive-web-apps-pros-cons-costs` | batch-3.ts | written |
| 22 | 2027-02-23 (Tue) | WordPress vs Headless CMS for Business Sites | headless cms vs wordpress | /technologies | `wordpress-vs-headless-cms` | batch-3.ts | written |
| 23 | 2027-02-25 (Thu) | Software Project Estimates: Why Quotes Differ So Much | software development estimate | /process | `software-project-estimates` | batch-3.ts | written |
| 24 | 2027-03-02 (Tue) | App Launch Checklist: The Last 30 Days | app launch checklist | /services/mobile-app-development | `app-launch-checklist` | batch-3.ts | written |

## Topics 25-48

To be planned by the scheduled task before week 10 (week of 2027-02-09), using: Search Console queries in positions 5-20, technology pages with impressions, and gaps in the service and industry pages. Each new topic gets one service page and one case study to link to.
