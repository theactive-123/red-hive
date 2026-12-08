// Long-form intro copy for hub pages. Paragraphs can contain inline links written as [label](/path).

export type HubCopy = { heading: string; paragraphs: string[]; points?: { title: string; text: string }[] };

/** Intro sections for /work/mobile-apps, /work/web-apps and /work/saas (keyed by path). */
export const workCategoryCopy: Record<string, HubCopy> = {
  "/work/mobile-apps": {
    heading: "Mobile apps we design and build",
    paragraphs: [
      "We build iOS and Android apps for products where the phone is the main way people use the service: watching and paying for content, accepting jobs on the move, checking an order on the way out the door. Almost every one of these apps sits next to a web portal and an admin panel, so we plan the API, the data model and the back office together with the app screens. That work is what our [mobile app development](/services/mobile-app-development) service covers.",
      "Two examples from this page. [Videeo](/work/videeo) is a streaming and pay-per-view platform with an Android app for viewers, a web portal where creators upload titles and track earnings, and an admin panel for moderation, coupons and payments. [Printgraphi](/work/printgraphi) is a print marketplace: customers design and order prints on the web, and print shops pick up, manage and ship those jobs from a seller app.",
      "We choose the stack per project. [Flutter](/technologies/flutter) or [React Native](/technologies/react-native) make sense when one codebase should cover both stores. Native [Swift](/technologies/swift) and [Kotlin](/technologies/kotlin) make sense when the app depends heavily on the camera, Bluetooth, background location or platform widgets. Screens are designed and tested as a clickable prototype first through our [UI/UX design](/services/ui-ux-design) work, then built in two-week sprints with test builds on TestFlight and Google Play internal testing.",
      "After launch we keep an eye on crash reports and store reviews, and we update the app for each new iOS and Android release as part of [maintenance and support](/services/maintenance-support).",
    ],
    points: [
      { title: "One back end for every app", text: "The viewer app, the creator portal and the admin panel read from the same API, so a price change or a ban applies everywhere at once." },
      { title: "Payments that pass review", text: "Apple and Google have different rules for digital content and physical goods. We pick in-app purchases or an external processor to match, before the first build goes to review." },
      { title: "Built for weak signal", text: "Lists are cached, actions queue when the connection drops, and uploads resume instead of starting over." },
      { title: "Store releases handled", text: "Signing, screenshots, privacy labels, review notes and phased rollouts are part of the job, not something left for your team." },
    ],
  },
  "/work/web-apps": {
    heading: "Web apps built around real workflows",
    paragraphs: [
      "Most of the web applications we build replace a process that was running on spreadsheets, email threads or a tool that stopped fitting the business. They run in the browser, work on a phone when they need to, and give each type of user (staff, managers, customers, admins) the screens and permissions that match their job. Our [web application development](/services/web-application-development) service covers this work from first workshop to launch.",
      "The case studies here show the range. [SBH EHR Portal](/work/sbh-ehr-portal) brings resident charts, medication administration records, clinical notes and staff scheduling for behavioral health facilities into one portal. [Flubr](/work/flubr) is an influencer marketplace where brands post campaigns, influencers bid, and both sides handle chat and escrow payments in one place. [SpendShift](/work/spendshift) is a two-minute spending audit that finds likely money leaks without asking anyone to connect a bank account.",
      "We start by mapping roles and the handful of workflows that matter most, because those decide the data model. On the front end we usually work in React or [Next.js](/technologies/nextjs), with a Node.js or [Django](/technologies/django) back end on PostgreSQL. You get a staging site from the first sprint, so you can click through real features every two weeks instead of reading status reports.",
    ],
    points: [
      { title: "Permissions planned first", text: "Who can see and change what is designed before the first screen, so access rules don't turn into patches later." },
      { title: "Audit trails where records matter", text: "Clinical, financial and payout data gets a history of who changed what and when." },
      { title: "Connected to your other tools", text: "Payments, email, calendars, accounting and legacy systems are wired in through our [API integration](/services/api-integration) work." },
      { title: "Fast on ordinary devices", text: "Server rendering, small bundles and paginated tables keep the app quick on an older laptop or a phone on mobile data." },
    ],
  },
  "/work/saas": {
    heading: "SaaS products from first plan to paying customers",
    paragraphs: [
      "A SaaS product has to do more than its core feature. It needs sign-up, workspaces, roles, billing, usage limits, an admin view for your own team and a way to ship updates without breaking anyone's account. We build all of that as part of our [SaaS development](/services/saas-development) service, and we plan the tenancy model and the billing rules before writing feature code, since both are expensive to change later.",
      "Three SaaS case studies sit on this page. [StockFlow Pro](/work/stockflow-pro) runs inventory, warehouses, purchasing and point of sale for several companies from one account, with custom roles built from granular permissions. [Chat Portal AI](/work/chat-portal-ai) is a real-time messaging workspace where an admin can turn a finished conversation into a structured report written by Claude. [Project Management Tool](/work/project-management-tool) covers workspaces, tasks, time tracking, employee analytics and Stripe subscriptions across four plans.",
      "For a new product we usually start with a focused first release through [MVP development](/services/mvp-development), get it in front of paying users, then grow it in two-week sprints. The stack depends on the product, but a typical build is a TypeScript front end, a Node.js or Python API, PostgreSQL with row-level isolation between tenants, and hosting on AWS or a managed platform.",
    ],
    points: [
      { title: "Tenant isolation", text: "Every query is scoped to a workspace or company, and we test that one customer can never see another customer's data." },
      { title: "Billing that matches your pricing", text: "Plans, trials, seats, add-ons and failed-payment handling are set up in Stripe and reflected in the app's feature limits." },
      { title: "An admin side for your team", text: "Support staff can look up accounts, change plans and see activity logs without asking a developer." },
      { title: "AI features where they help", text: "Summaries, search and classification built through our [AI development](/services/ai-development) work, with costs and data handling planned up front." },
    ],
  },
};

/** Intro section for /industries. */
export const industriesCopy: HubCopy | null = {
  heading: "Software that fits how your industry works",
  paragraphs: [
    "Every industry adds its own rules to a software project. Some are legal, like privacy and payment regulations. Others are practical: drivers with patchy signal, front-desk staff who need an answer in two clicks, guests who book on a phone at midnight. We find out which rules apply to your product during discovery, then design the data model, access controls and hosting around them.",
    "In regulated work the details carry most of the weight. For [healthcare](/industries/healthcare) that means role-based access to patient records, audit logs and hosting with a signed business associate agreement. [SBH EHR Portal](/work/sbh-ehr-portal), our records platform for behavioral health facilities, is the kind of system where those controls matter. For [fintech](/industries/fintech) it means keeping card data out of your own systems through a payment processor, clear consent screens and collecting as little personal financial data as possible. [SpendShift](/work/spendshift), for example, gives a spending estimate without asking for a bank connection.",
    "Operational industries put the pressure on speed and reliability instead. In [e-commerce and retail](/industries/ecommerce-retail) we build storefronts, inventory and point-of-sale tools like [StockFlow Pro](/work/stockflow-pro) and marketplaces like [Printgraphi](/work/printgraphi). For [logistics](/industries/logistics) and [on-demand](/industries/on-demand) services we build dispatch, tracking and driver apps that keep working offline. We also work with [education](/industries/education), [real estate](/industries/real-estate) and [travel and hospitality](/industries/travel-hospitality) teams on portals, booking flows and internal tools.",
    "Each industry page below lists the problems we usually see, what we build and the standards that tend to apply. If your sector isn't listed, [tell us about it](/contact). The engineering approach carries over, and we will be upfront about anything we need to learn.",
  ],
  points: [
    { title: "Compliance planned at the start", text: "HIPAA, PCI DSS, FERPA or GDPR requirements shape the architecture from week one rather than being added before launch." },
    { title: "Access rules per role", text: "Clinicians, agents, drivers, customers and admins each see only the data their job needs." },
    { title: "Built for the field", text: "Offline modes, large tap targets and fast screens for people working on their feet." },
    { title: "Integrations with industry systems", text: "EHRs, payment processors, carriers, booking engines and MLS feeds connected through documented APIs." },
  ],
};

/** Intro for /insights (100-150 words). */
export const insightsCopy: HubCopy | null = {
  heading: "Practical guides from the Red Hive team",
  paragraphs: [
    "These articles answer the questions we hear most often from founders and product teams before a project starts. How much does a web app, mobile app or SaaS product cost in the US, and what drives that number up or down? How long does an MVP take? Should you pick React or Vue, Flutter or native, Django or Node.js? What changes when you build for healthcare, fintech or logistics?",
    "Everything here is written by the people at Red Hive who plan and build these products, and we keep the advice specific: real cost ranges, the trade-offs between stacks, and the mistakes we see teams make. If a guide raises a question about your own project, [send it to us](/contact) and we'll give you a straight answer.",
  ],
};
