// Cover art for each blog post. One entry per slug.
// Stage coordinates are px in a 1000 x 770 box; z lifts an element towards the viewer.
import * as w from "./widgets.mjs";

const at = (x, y, width, z = 0, rot = "") => `left:${x}px;top:${y}px;${width ? `width:${width}px;` : ""}--z:${z}px;${rot ? `--rot:${rot};` : ""}`;
const shot = (slug, n) => `work/${slug}-screen-${n}.webp`;
const mob = (slug, n) => `work/screens/${slug}-${n}.webp`;

const vsTile = (cls, k, n, pts, img) =>
  `<div class="vs-tile ${cls}" style="{{S}}"><p class="vs-k">${k}</p><p class="vs-n">${n}</p><div class="vs-pts">${pts.map((p) => `<p>${p}</p>`).join("")}</div>${img ? `<div class="vs-shot"><img src="${img}" alt=""></div>` : ""}</div>`;
const place = (html, style) => html.replace("{{S}}", style);
const vsMid = (style) => `<div class="vs-mid" style="${style}">VS</div>`;

/** Two-sided comparison scene. */
const versus = ({ a, b, chipA, chipB }) => [
  place(vsTile("a", a.k, a.n, a.pts, a.img), at(40, 70, 420, 0, "rotateY(10deg)")),
  place(vsTile("b", b.k, b.n, b.pts, b.img), at(530, 120, 420, 60, "rotateY(-10deg)")),
  vsMid(at(437, 300, 110, 220)),
  chipA ? w.chip(chipA, at(10, 630, 0, 200)) : "",
  chipB ? w.chip(chipB, at(660, 70, 0, 240), true) : "",
];
const flatTilt = "rotateY(0deg) rotateX(4deg)";

export const covers = {
  "app-development-cost-2027": {
    theme: "dark",
    kicker: "US price guide 2027",
    hook: "<em>$10k</em> to $150k+",
    sub: "What an app really costs, tier by tier.",
    els: [
      w.browser({ src: shot("videeo", 1), url: "videeo.app/creator", style: at(150, 40, 700, -40) }),
      w.phone({ src: mob("videeo", 2), style: at(760, 170, 210, 120) }),
      w.costCard({
        title: "Typical build budget",
        rows: [
          ["Focused MVP", "$10k–$25k", 22],
          ["Mid-size product", "$25k–$60k", 52],
          ["Complex platform", "$60k–$150k+", 96],
        ],
        style: at(10, 400, 420, 200),
      }),
      w.chip("6–10 weeks for an MVP", at(500, 630, 0, 230), true),
    ],
  },

  "mvp-timeline-12-weeks": {
    theme: "red",
    kicker: "Process",
    hook: "Idea to App Store in <em>12 weeks</em>",
    sub: "A realistic week-by-week MVP plan.",
    tilt: "rotateY(-14deg) rotateX(8deg)",
    els: [
      w.browser({ src: shot("spendshift", 1), url: "spendshift.app", style: at(260, 10, 700, -60) }),
      w.timeline({
        title: "MVP plan · weeks",
        phases: [
          ["Discovery", 0, 2],
          ["Design", 1, 3],
          ["Build", 3, 7],
          ["QA & beta", 8, 3],
          ["Launch", 10, 2],
        ],
        style: at(20, 300, 640, 160),
      }),
      w.chip("Scope locked in week 2", at(640, 630, 0, 220)),
    ],
  },

  "native-vs-cross-platform-app-development": {
    theme: "dark",
    kicker: "Tech stack",
    hook: "Native or <em>cross&#8209;platform?</em>",
    sub: "Cost, speed and where performance still matters.",
    tilt: flatTilt,
    els: [
      ...versus({
        a: { k: "Option A", n: "Native", pts: ["Swift + Kotlin", "Two codebases", "Full device access"] },
        b: { k: "Option B", n: "Cross-platform", pts: ["Flutter / React Native", "One codebase", "Faster to ship"] },
      }),
      w.phone({ src: mob("printgraphi", 1), style: at(150, 390, 160, 140, "rotateZ(-8deg)") }),
      w.phone({ src: mob("printgraphi", 3), style: at(700, 410, 160, 180, "rotateZ(8deg)") }),
    ],
  },

  "logistics-app-development": {
    theme: "dark",
    kicker: "Industries · Logistics",
    hook: "Every shipment, <em>tracked</em>",
    sub: "Features, integrations and real costs.",
    els: [
      w.browser({ src: shot("stockflow-pro", 1), url: "stockflow.pro/dispatch", style: at(220, 20, 760, -60) }),
      w.routeMap({ style: at(0, 330, 430, 170) }),
      w.chip("ERP + carrier APIs synced", at(560, 630, 0, 220)),
      w.chip("Live driver tracking", at(700, 470, 0, 260), true),
    ],
  },

  "hipaa-compliant-app-development": {
    theme: "dark",
    kicker: "Industries · Healthcare",
    hook: "<em>HIPAA-ready</em> by design",
    sub: "A plain-English guide to compliant apps.",
    els: [
      w.browser({ src: shot("sbh-ehr-portal", 1), url: "portal.clinic/records", style: at(230, 50, 740, -40) }),
      w.shield({ label: "PHI encrypted", style: at(20, 260, 230, 220) }),
      w.checklist({ items: ["Access controls & audit logs", "Encryption at rest + in transit", "Signed BAAs with vendors"], style: at(560, 470, 420, 160) }),
    ],
  },

  "offshore-vs-onshore-development": {
    theme: "dark",
    kicker: "Process",
    hook: "Offshore vs onshore, <em>honestly</em>",
    sub: "Cost, time zones and how work really flows.",
    tilt: "rotateY(-10deg) rotateX(6deg)",
    els: [
      w.browser({ src: shot("project-management-tool", 1), url: "pm.team/sprint-14", style: at(200, 10, 760, -60) }),
      w.clocks({
        zones: [
          ["Houston", "09:00"],
          ["London", "15:00"],
          ["Manila", "23:00"],
        ],
        style: at(20, 400, 560, 180),
      }),
      w.chip("Plan for overlap hours", at(640, 630, 0, 220), true),
    ],
  },

  "django-vs-nodejs-saas-backend": {
    theme: "dark",
    kicker: "Tech stack",
    hook: "Django <em>vs</em> Node.js",
    sub: "Which backend fits your SaaS.",
    tilt: "rotateY(-12deg) rotateX(6deg)",
    els: [
      w.code({
        title: "models.py",
        lines: [
          [["k", "class "], ["f", "Invoice"], ["", "(models.Model):"]],
          [["", "    total = models."], ["f", "DecimalField"], ["", "()"]],
          [["", "    status = models."], ["f", "CharField"], ["", "("], ["n", "max_length=20"], ["", ")"]],
          [["c", "    # admin, ORM and auth included"]],
        ],
        style: at(0, 60, 520, 40),
      }),
      w.code({
        title: "server.ts",
        lines: [
          [["k", "const "], ["", "app = "], ["f", "fastify"], ["", "()"]],
          [["", "app."], ["f", "get"], ["", "("], ["s", "'/invoices'"], ["", ", "], ["k", "async "], ["", "() => {"]],
          [["", "  "], ["k", "return "], ["", "db.invoice."], ["f", "findMany"], ["", "()"]],
          [["", "})"]],
        ],
        style: at(430, 360, 560, 160),
      }),
      vsMid(at(440, 210, 110, 240)),
      w.chip("Python", at(40, 340, 0, 120)),
      w.chip("TypeScript", at(820, 300, 0, 220), true),
    ],
  },

  "hiring-nuxt-developers": {
    theme: "light",
    kicker: "Tech stack · Hiring",
    hook: "Hire <em>Nuxt</em> developers",
    sub: "What to look for and what it costs.",
    els: [
      w.browser({ src: shot("flubr", 1), url: "flubr.com", style: at(250, 30, 730, -60) }),
      w.profile({ name: "Senior Nuxt Dev", role: "Vue 3 · Nuxt 3 · 6 yrs", skills: ["Nuxt 3", "Pinia", "SSR", "TypeScript", "Vitest"], style: at(0, 330, 440, 180) }),
      w.costCard({ title: "Dedicated developer", rows: [["Monthly", "$4k–$8k", 60]], style: at(560, 540, 360, 220) }),
    ],
  },

  "nextjs-vs-react": {
    theme: "dark",
    kicker: "Tech stack",
    hook: "Next.js <em>or</em> plain React?",
    sub: "When each one is the right call.",
    tilt: flatTilt,
    els: versus({
      a: { k: "Library", n: "React", pts: ["Client-side SPA", "You pick the router", "Great for dashboards"], img: shot("stockflow-pro", 2) },
      b: { k: "Framework", n: "Next.js", pts: ["SSR + static pages", "SEO out of the box", "API routes built in"], img: shot("stockflow-pro", 3) },
      chipA: "Same React components",
      chipB: "Ranks in Google",
    }),
  },

  "saas-pricing-models": {
    theme: "red",
    kicker: "Process · SaaS",
    hook: "Price your SaaS <em>right</em>",
    sub: "Seats, usage or flat tiers.",
    tilt: "rotateY(-12deg) rotateX(8deg)",
    els: [
      w.pricing({
        tiers: [
          ["Starter", "$19", "/mo"],
          ["Growth", "$49", "/mo", true],
          ["Scale", "$129", "/mo"],
        ],
        style: at(30, 90, 760, 80),
      }),
      w.chart({ title: "MRR · example", value: "$48.2k", delta: "+18%", pts: [12, 18, 16, 28, 34, 33, 46, 58, 64, 80, 92], style: at(600, 470, 380, 200) }),
      w.chip("Annual plans: 2 months free", at(20, 630, 0, 220), true),
    ],
  },

  "fintech-app-development": {
    theme: "dark",
    kicker: "Industries · Fintech",
    hook: "Money moves, <em>safely</em>",
    sub: "Compliance, features and costs.",
    els: [
      w.browser({ src: shot("spendshift", 2), url: "spendshift.app/budgets", style: at(220, 10, 760, -60) }),
      w.chart({ title: "Savings · example", value: "$1,240", delta: "+12.4%", pts: [20, 26, 22, 38, 44, 40, 58, 63, 72, 86], style: at(0, 350, 400, 170) }),
      w.shield({ label: "PCI · SOC 2", style: at(760, 400, 190, 230) }),
    ],
  },

  "web-app-vs-mobile-app": {
    theme: "light",
    kicker: "Tech stack",
    hook: "Web app or <em>mobile app</em> first?",
    sub: "Where to start, and when to add the other.",
    tilt: "rotateY(-8deg) rotateX(6deg)",
    els: [
      w.browser({ src: shot("printgraphi", 1), url: "printgraphi.com/order", style: at(0, 60, 700, 0) }),
      vsMid(at(610, 300, 110, 200)),
      w.phone({ src: mob("printgraphi", 2), style: at(720, 100, 230, 120) }),
      w.chip("Reach: any browser", at(40, 630, 0, 200)),
      w.chip("Push + App Store", at(700, 630, 0, 240), true),
    ],
  },

  "software-requirements-document-template": {
    theme: "dark",
    kicker: "Process · Template",
    hook: "Write it down <em>first</em>",
    sub: "A requirements doc your developers will use.",
    tilt: "rotateY(-18deg) rotateX(10deg) rotateZ(2deg)",
    els: [
      w.browser({ src: shot("stockflow-pro", 4), url: "stockflow.pro", style: at(420, 0, 560, -120) }),
      w.doc({ title: "StockFlow MVP — Requirements", sections: ["Goals & users", "Core workflows", "Integrations", "Out of scope"], style: at(60, 50, 460, 60) }),
      w.checklist({ title: "Ready for estimate", items: ["User roles defined", "Flows step by step", "Done = launch criteria"], style: at(560, 420, 400, 200) }),
    ],
  },

  "fixed-price-vs-time-and-materials": {
    theme: "red",
    kicker: "Process · Contracts",
    hook: "Fixed price <em>or</em> T&amp;M?",
    sub: "Pick the contract that fits your scope.",
    tilt: flatTilt,
    els: [
      place(vsTile("a", "Contract A", "Fixed price", ["Set scope, set cost", "Change requests", "Best after discovery"]), at(40, 70, 420, 0, "rotateY(10deg)")),
      place(vsTile("a", "Contract B", "Time &amp; materials", ["Pay for hours used", "Change anytime", "Best for evolving products"]), at(530, 120, 420, 60, "rotateY(-10deg)")),
      vsMid(at(437, 300, 110, 220)),
      w.costCard({ title: "Budget certainty", rows: [["Fixed", "High", 90], ["T&M", "Flexible", 55]], style: at(250, 470, 480, 200) }),
    ],
  },

  "how-to-choose-a-software-development-company": {
    theme: "dark",
    kicker: "Process · Buyer's guide",
    hook: "<em>12 questions</em> before you sign",
    sub: "How to choose a development partner.",
    els: [
      w.browser({ src: shot("videeo", 3), url: "videeo.app", style: at(330, 30, 640, -80) }),
      w.checklist({
        title: "Vetting checklist",
        items: ["Shipped products like yours?", "Who writes the code?", "How do you estimate?", "Who owns the IP?", "What happens after launch?"],
        done: 4,
        style: at(0, 160, 470, 140),
      }),
      w.stat({ big: "12", small: "questions", style: at(600, 500, 200, 220) }),
    ],
  },

  "telehealth-app-development": {
    theme: "dark",
    kicker: "Industries · Healthcare",
    hook: "Care on <em>any screen</em>",
    sub: "Building a HIPAA-ready telehealth app.",
    els: [
      w.browser({ src: shot("sbh-ehr-portal", 2), url: "portal.clinic/visits", style: at(330, 20, 640, -80) }),
      w.videoCall({ style: at(0, 160, 470, 140) }),
      w.shield({ label: "HIPAA", style: at(720, 430, 170, 220) }),
      w.chip("Visit notes saved to EHR", at(420, 630, 0, 240), true),
    ],
  },

  "app-maintenance-cost": {
    theme: "light",
    kicker: "Cost guides",
    hook: "The cost of <em>after launch</em>",
    sub: "Plan 15–20% of the build cost every year.",
    els: [
      w.phone({ src: mob("videeo", 4), style: at(620, 40, 230, 40) }),
      w.costCard({
        title: "Yearly maintenance",
        rows: [
          ["Focused MVP", "$1.5k–$5k", 18],
          ["Mid-size product", "$3.75k–$12k", 42],
          ["Complex platform", "$9k–$30k+", 95],
        ],
        style: at(20, 160, 470, 160),
      }),
      w.chip("iOS + Android OS updates", at(560, 610, 0, 220), true),
    ],
  },

  "ai-features-startup-budget": {
    theme: "dark",
    kicker: "Cost guides · AI",
    hook: "AI features on a <em>startup budget</em>",
    sub: "What is realistic, and what it costs.",
    els: [
      w.browser({ src: shot("chat-portal-ai", 1), url: "chatportal.ai", style: at(300, 20, 680, -60) }),
      w.chat({
        msgs: [
          ["u", "Summarize this contract"],
          ["a", "Done. 3 risks found, payment terms on page 4."],
          ["typing", ""],
        ],
        style: at(0, 240, 440, 160),
      }),
      w.costCard({ title: "AI feature build", rows: [["One focused feature", "$5k–$20k", 45]], style: at(560, 520, 400, 220) }),
    ],
  },

  "government-software-contracts-small-firms": {
    theme: "light",
    kicker: "Process · Public sector",
    hook: "Win <em>government</em> software work",
    sub: "How contracts work for small firms.",
    tilt: "rotateY(-16deg) rotateX(9deg) rotateZ(1.5deg)",
    els: [
      w.doc({ title: "Capability Statement", sections: ["Core competencies", "Past performance", "NAICS 541511 · 541512", "Differentiators"], style: at(60, 40, 440, 40) }),
      w.checklist({ title: "Bid readiness", items: ["SAM.gov registration", "Capability statement", "Past performance", "Teaming partners"], done: 3, style: at(540, 240, 420, 160) }),
      w.chip("Small-business set-asides", at(100, 630, 0, 220), true),
    ],
  },

  "inventory-management-software-build-vs-buy": {
    theme: "dark",
    kicker: "Case notes",
    hook: "Inventory software: <em>build or buy?</em>",
    sub: "When custom pays for itself.",
    tilt: flatTilt,
    els: versus({
      a: { k: "Off the shelf", n: "Buy", pts: ["Live in weeks", "Per-seat fees forever", "Your process bends to it"] },
      b: { k: "Custom", n: "Build", pts: ["Fits your workflow", "You own it", "Integrates with anything"], img: shot("stockflow-pro", 5) },
      chipA: "Per-seat fees vs one-off build",
      chipB: "StockFlow Pro",
    }),
  },

  "progressive-web-apps-pros-cons-costs": {
    theme: "red",
    kicker: "Tech stack",
    hook: "Install it <em>from the web</em>",
    sub: "Progressive web apps: pros, cons and costs.",
    els: [
      w.browser({ src: shot("spendshift", 3), url: "spendshift.app", style: at(260, 20, 720, -60) }),
      w.installPrompt({ name: "SpendShift", style: at(0, 330, 470, 180) }),
      w.chip("Works offline", at(60, 520, 0, 200)),
      w.chip("No app store fees", at(640, 630, 0, 240), true),
    ],
  },

  "wordpress-vs-headless-cms": {
    theme: "dark",
    kicker: "Tech stack",
    hook: "WordPress <em>or</em> headless?",
    sub: "The right CMS for a business site.",
    tilt: "rotateY(-12deg) rotateX(6deg)",
    els: [
      w.browser({ src: shot("flubr", 2), url: "flubr.com", style: at(260, 10, 720, -60) }),
      w.cmsFlow({ style: at(0, 280, 380, 160) }),
      w.chip("WordPress: edit in minutes", at(560, 550, 0, 200)),
      w.chip("Headless: speed + any frontend", at(530, 630, 0, 230), true),
    ],
  },

  "software-project-estimates": {
    theme: "light",
    kicker: "Process",
    hook: "Why quotes differ <em>so much</em>",
    sub: "Same brief, five very different numbers.",
    els: [
      w.browser({ src: shot("project-management-tool", 2), url: "pm.team/estimate", style: at(320, 20, 660, -80) }),
      w.quoteRange({
        title: "Same brief, example quotes",
        quotes: [
          ["Freelancer", 4, 22, "$8k"],
          ["Agency A", 18, 48, "$32k"],
          ["Agency B", 30, 62, "$45k"],
          ["Agency C", 55, 96, "$110k"],
        ],
        style: at(0, 270, 520, 160),
      }),
      w.chip("Scope is the real variable", at(560, 630, 0, 220), true),
    ],
  },

  "app-launch-checklist": {
    theme: "red",
    kicker: "Process · Launch",
    hook: "The last <em>30 days</em>",
    sub: "Your app launch checklist.",
    els: [
      w.phone({ src: mob("printgraphi", 4), style: at(560, 20, 230, 40, "rotateZ(4deg)") }),
      w.phone({ src: mob("printgraphi", 5), style: at(760, 120, 200, -40, "rotateZ(8deg)") }),
      w.checklist({ title: "Launch checklist", items: ["Store listings + screenshots", "Crash reporting live", "Beta feedback fixed", "Support inbox ready", "Press the button"], done: 4, style: at(0, 130, 470, 160) }),
      w.stat({ big: "T-30", small: "days to launch", style: at(380, 560, 240, 240) }),
    ],
  },

  // Older posts
  "adding-ai-to-your-app": {
    theme: "dark",
    kicker: "Tech stack · AI",
    hook: "AI features that <em>ship</em>",
    sub: "A practical guide for product teams.",
    els: [
      w.browser({ src: shot("chat-portal-ai", 2), url: "chatportal.ai", style: at(300, 20, 680, -60) }),
      w.chat({
        msgs: [
          ["u", "Which orders are late this week?"],
          ["a", "4 orders. 2 are waiting on the same supplier."],
        ],
        style: at(0, 260, 460, 160),
      }),
      w.chip("RAG over your own data", at(580, 550, 0, 220), true),
      w.chip("Guardrails + logging", at(620, 630, 0, 200)),
    ],
  },

  "nextjs-for-saas": {
    theme: "dark",
    kicker: "Tech stack",
    hook: "One codebase. <em>Whole SaaS.</em>",
    sub: "Why we build SaaS products on Next.js.",
    els: [
      w.browser({ src: shot("project-management-tool", 3), url: "pm.team/dashboard", style: at(280, 10, 700, -60) }),
      w.code({
        title: "app/dashboard/page.tsx",
        lines: [
          [["k", "export default async function "], ["f", "Page"], ["", "() {"]],
          [["", "  "], ["k", "const "], ["", "projects = "], ["k", "await "], ["f", "db"], ["", ".projects()"]],
          [["", "  "], ["k", "return "], ["", "<"], ["f", "Board"], ["", " items={projects} />"]],
          [["", "}"]],
        ],
        style: at(0, 360, 560, 170),
      }),
      w.chip("Server components", at(700, 630, 0, 220), true),
    ],
  },

  "saas-mvp-cost": {
    theme: "red",
    kicker: "Cost guides · SaaS",
    hook: "What a SaaS MVP <em>costs</em>",
    sub: "Budgets, timelines and where the money goes.",
    els: [
      w.browser({ src: shot("stockflow-pro", 6), url: "stockflow.pro", style: at(260, 20, 720, -60) }),
      w.costCard({
        title: "Typical build budget",
        rows: [
          ["Focused MVP", "$10k–$25k", 22],
          ["Mid-size product", "$25k–$60k", 52],
          ["Complex platform", "$60k–$150k+", 96],
        ],
        style: at(0, 330, 450, 180),
      }),
      w.chip("8–12 weeks", at(640, 630, 0, 220)),
    ],
  },

  "flutter-vs-react-native": {
    theme: "dark",
    kicker: "Tech stack",
    hook: "Flutter <em>vs</em> React Native",
    sub: "Which cross-platform framework to pick.",
    tilt: flatTilt,
    els: [
      ...versus({
        a: { k: "Google", n: "Flutter", pts: ["Dart", "Own rendering engine", "Pixel-perfect UI"] },
        b: { k: "Meta", n: "React Native", pts: ["JavaScript / TS", "Native components", "Shares web skills"] },
      }),
      w.phone({ src: mob("videeo", 1), style: at(150, 390, 160, 140, "rotateZ(-8deg)") }),
      w.phone({ src: mob("videeo", 5), style: at(700, 410, 160, 180, "rotateZ(8deg)") }),
    ],
  },
};
