import type { Post } from "../posts";

export const blogBatch2: Post[] = [
  {
    slug: "nextjs-vs-react",
    title: "Next.js vs React: When to Use Which",
    seoTitle: "Next.js vs React: When to Use Which for Your Product",
    seoDescription:
      "Next.js vs React explained for product teams: what Next.js adds on top of React, when a plain React app is the simpler choice, and how hosting and cost differ.",
    excerpt:
      "React is the UI library and Next.js is a framework built around it. The real choice is whether your product needs what Next.js adds, and for a lot of logged-in tools it doesn't.",
    date: "2027-01-07",
    readMinutes: 6,
    category: "Tech stack",
    tags: ["Next.js", "React", "Frontend architecture", "SEO", "Web apps"],
    relatedTech: ["react", "nextjs", "typescript", "nodejs"],
    relatedService: "web-application-development",
    relatedCase: "stockflow-pro",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "Every Next.js app is a React app. React gives you components, state and a way to render a user interface. Next.js wraps React with routing, server rendering, data loading, a build pipeline and a server runtime. So the comparison is really this: do you need those extras, or would they only add moving parts?",
      },
      {
        type: "p",
        text: "Our rule of thumb: if the product has public pages that need to rank in search, load fast for first-time visitors or share a codebase with your marketing site, use [Next.js](/technologies/nextjs). If it is a tool people use after logging in, an embedded widget, or a frontend that talks to an API your team already runs in another language, a plain React app built with Vite is often the simpler and cheaper choice.",
      },
      { type: "h2", text: "What React gives you on its own" },
      {
        type: "p",
        text: "[React](/technologies/react) handles the view layer. You describe screens as components, React keeps them in sync with your data, and the huge ecosystem covers forms, tables, charts and state management. What React leaves to you is everything around the screens: how URLs map to pages, how data gets fetched and cached, how the app is built and where it is hosted.",
      },
      {
        type: "p",
        text: "For a single-page app, that is a short list. You add a router such as React Router or TanStack Router, a data library such as TanStack Query, and a bundler. Vite is the usual pick now that Create React App has been deprecated. The output is a folder of static files you can put on any CDN.",
      },
      { type: "h2", text: "What Next.js adds on top" },
      {
        type: "ul",
        items: [
          "File-based routing: folders in the app directory become URLs, with layouts that persist between pages.",
          "Server rendering and React Server Components: pages can be rendered on the server, so the browser gets real HTML instead of an empty shell that fills in later.",
          "Static generation and caching: pages that rarely change can be built ahead of time and refreshed on a schedule or on demand.",
          "Server code in the same project: route handlers and server actions let you write API endpoints and form handlers next to the pages that use them.",
          "Built-in image, font and script optimization, plus metadata APIs for titles, descriptions and social cards.",
          "Middleware that runs before a request reaches a page, useful for redirects, locale detection and auth checks.",
        ],
      },
      {
        type: "p",
        text: "Each of these is useful. Each also means a server to run, a framework to keep up to date and a rendering model your team has to understand. The question is whether your product uses enough of them to pay for that.",
      },
      { type: "h2", text: "When a plain React app is the better fit" },
      { type: "h3", text: "Dashboards and internal tools behind a login" },
      {
        type: "p",
        text: "Search engines never see a logged-in dashboard, so server rendering for SEO doesn't matter. Users load the app once and then click around for an hour, so first-load speed matters less than how fast each interaction feels. A React SPA served from a CDN, calling a separate API, handles this well and is very cheap to host.",
      },
      { type: "h3", text: "Your backend already exists in another language" },
      {
        type: "p",
        text: "If your API is written in Django, Laravel, .NET or Go and owned by a backend team, the server side of Next.js mostly goes unused. You end up running a Node server whose only job is to serve a frontend. A static React build avoids that extra layer.",
      },
      { type: "h3", text: "Embedded widgets and apps inside other apps" },
      {
        type: "p",
        text: "Chat widgets, booking forms dropped into a customer's site, Shopify app admin screens and browser extensions all need a small JavaScript bundle that mounts into someone else's page. That is plain React territory.",
      },
      { type: "h3", text: "Offline-first or desktop-style apps" },
      {
        type: "p",
        text: "Apps that cache data locally, run inside Electron or behave like a desktop editor do most of their work in the browser. Server rendering adds little here.",
      },
      { type: "h2", text: "When Next.js earns its place" },
      {
        type: "ul",
        items: [
          "Marketing site, blog and product in one codebase, so pricing pages, docs and the app share components and a design system.",
          "Content that needs to rank: e-commerce category pages, listings, directories, help centers and programmatic landing pages.",
          "Public pages with personalised data, such as a product page that shows stock for the visitor's region.",
          "A small team that wants frontend and lightweight backend logic in one TypeScript project instead of two repositories.",
          "SaaS products where the signup funnel and the app are closely linked. We covered that setup in detail in [why we build SaaS products on Next.js](/insights/nextjs-for-saas).",
        ],
      },
      { type: "h2", text: "Side-by-side comparison" },
      {
        type: "table",
        head: ["Question", "Plain React (Vite)", "Next.js"],
        rows: [
          ["Public pages need to rank in search", "Possible with extra work (prerendering)", "Built in"],
          ["Hosting", "Static files on any CDN", "Node server, serverless platform or container"],
          ["Backend code", "Separate API project", "Can live in the same project"],
          ["Learning curve", "Lower: client-side only", "Higher: server and client components, caching rules"],
          ["Upgrade effort", "Small, mostly library updates", "Larger, major versions change conventions"],
          ["Best for", "Dashboards, internal tools, widgets", "Content-heavy sites, SaaS with public pages, e-commerce"],
        ],
      },
      { type: "h2", text: "The trade-offs that show up later" },
      {
        type: "p",
        text: "Hosting is the first one. A static React build costs very little to serve and almost never goes down. A Next.js app needs a runtime: a managed platform, serverless functions or a container you operate. That is still affordable for most products, but it is one more thing to monitor, and costs can grow with traffic in ways a CDN bill doesn't.",
      },
      {
        type: "p",
        text: "The second is the mental model. In the App Router, components run on the server by default and you opt into client behaviour. That is a good default for performance, and it is also where we see the most bugs on teams new to it: secrets leaking into client bundles, data cached longer than expected, or a page that should be dynamic quietly rendered as static.",
      },
      {
        type: "p",
        text: "The third is upgrades. Next.js moves quickly, and major versions have changed routing, caching defaults and request APIs. Budget time each year to stay current, or you will end up stuck on an old version with security patches you can't easily apply. A React SPA has upgrades too, but they tend to be smaller and spread across individual libraries.",
      },
      {
        type: "quote",
        text: "Pick the framework for the pages your customers actually visit, not for the features you might use one day.",
      },
      { type: "h2", text: "How we decide on client projects" },
      {
        type: "p",
        text: "We start with three questions. Who sees the pages before logging in? Where does the business logic live? Who will maintain the frontend after launch? If the answers are a lot of public visitors, logic that fits comfortably in TypeScript, and a small team, we go with Next.js. If the answers are only logged-in users, an existing API and a separate backend team, we usually recommend React with Vite.",
      },
      {
        type: "p",
        text: "For [StockFlow Pro](/work/stockflow-pro), a multi-company inventory and point-of-sale platform, we used Next.js with Supabase and PostgreSQL. The product needed a public front door, authenticated workspaces and server-side logic close to the database, and one TypeScript codebase kept that manageable. For an internal admin tool sitting on top of an existing Python API, we would make the opposite call.",
      },
      {
        type: "p",
        text: "Both choices are reversible, with some effort. Most React components move into a Next.js project with small changes, and plenty of teams start with a SPA and add Next.js later when the marketing side grows.",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Can we migrate from React to Next.js later?" },
      {
        type: "p",
        text: "Yes. Components, hooks and styling usually carry over. The work is in routing, data fetching and deciding which parts become server components. For a mid-size app, plan it as a project of its own, not a weekend job.",
      },
      { type: "h3", text: "Do we have to host Next.js on Vercel?" },
      {
        type: "p",
        text: "No. Next.js runs on any Node.js host, in Docker containers, on AWS, Google Cloud or Azure, and on Cloudflare through adapters. Some features are easiest on Vercel, so check the deployment docs for your version before you commit to a host.",
      },
      { type: "h3", text: "Is Next.js faster than React?" },
      {
        type: "p",
        text: "For the first page load on a public page, usually yes, because the browser gets HTML right away. For interactions inside a logged-in app, the difference is small, and a well-built SPA can feel just as quick.",
      },
      { type: "h3", text: "Which one is easier to hire for?" },
      {
        type: "p",
        text: "Any React developer can work in either, but Next.js experience with server components and caching is a narrower skill. If your in-house team is small and junior, a plain React app is easier to hand over.",
      },
      {
        type: "p",
        text: "If you're weighing the two for a new product or a rebuild, our [web application development](/services/web-application-development) team can look at your pages, users and existing backend and recommend a setup. [Get in touch](/contact) and we'll talk it through.",
      },
    ],
  },
  {
    slug: "saas-pricing-models",
    title: "SaaS Pricing Models: How to Price Your First Software Product",
    seoTitle: "SaaS Pricing Models: How to Price Your First Product",
    seoDescription:
      "A practical guide to SaaS pricing models: flat rate, per seat, tiered, usage-based, freemium and hybrid, how to pick a value metric and set your first price.",
    excerpt:
      "Your first price will be wrong, and that's fine. What matters is choosing a pricing model that grows with the value customers get, and building billing so you can change it without a rewrite.",
    date: "2027-01-12",
    readMinutes: 6,
    category: "Process",
    tags: ["SaaS pricing", "Pricing models", "Subscriptions", "Stripe", "Product strategy"],
    relatedTech: ["nextjs", "typescript", "nodejs", "postgresql"],
    relatedService: "saas-development",
    relatedCase: "project-management-tool",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "Most first-time SaaS founders should start with two or three tiers priced on one value metric, such as seats, projects or locations, with an annual option. That structure is easy for buyers to understand, easy to bill and easy to change once real customers show you what they value.",
      },
      {
        type: "p",
        text: "Below we walk through the main SaaS pricing models, how to pick the metric you charge on, how to choose a first number, and what each model means for the software you need to build. If you're still working out what the product itself will cost to develop, we covered that separately in [how much a SaaS MVP costs](/insights/saas-mvp-cost).",
      },
      { type: "h2", text: "Start with the value metric" },
      {
        type: "p",
        text: "A value metric is the unit your price scales with. A good one rises as the customer gets more out of the product, is easy for them to predict and is easy for you to measure. Seats work for collaboration tools because more people using it means more value. Locations work for restaurant software. Contacts work for email tools. API calls or processed documents work for infrastructure and AI products.",
      },
      {
        type: "p",
        text: "A weak metric creates friction. Charging per seat for a tool that one admin uses on behalf of a whole team leads to shared logins. Charging per gigabyte for a product where storage isn't the point makes customers watch the wrong number. Before picking a model, write down the one or two things that grow when a customer is getting real results from your product.",
      },
      { type: "h2", text: "The main SaaS pricing models" },
      { type: "h3", text: "Flat rate" },
      {
        type: "p",
        text: "One product, one price, for example $49 a month. Simple to sell and simple to build. The downside is that a five-person shop and a 500-person company pay the same, so you leave money on the table with larger customers or price out smaller ones.",
      },
      { type: "h3", text: "Per user (per seat)" },
      {
        type: "p",
        text: "The price multiplies by the number of users. It is familiar to B2B buyers and grows naturally as teams adopt the product. Watch for customers limiting seats to save money, which also limits how embedded your product becomes.",
      },
      { type: "h3", text: "Tiered" },
      {
        type: "p",
        text: "Several packages, often called something like Starter, Pro and Business, each with more features or higher limits. Tiers let you serve different segments with one product. The risk is tier design by committee: too many plans and too many features per row until nobody can tell which plan they need.",
      },
      { type: "h3", text: "Usage-based" },
      {
        type: "p",
        text: "Customers pay for what they consume: messages sent, minutes processed, documents generated. It suits APIs, infrastructure and AI-heavy products where your own costs rise with usage. Buyers sometimes find bills hard to predict, so many teams add a monthly minimum or prepaid credits.",
      },
      { type: "h3", text: "Freemium" },
      {
        type: "p",
        text: "A free plan with limits, plus paid plans above it. Freemium is a distribution strategy more than a pricing model. It works when free users spread the product to others or cost you very little to serve. It hurts when the free tier is generous enough that nobody upgrades, or when support for free users eats your team's week.",
      },
      { type: "h3", text: "Hybrid" },
      {
        type: "p",
        text: "A base subscription plus usage or add-ons, for example $99 a month including three seats and 1,000 AI credits, with extra seats and credits billed on top. Most mature SaaS products end up here. For a first launch, keep the hybrid simple: one base fee and at most one metered component.",
      },
      { type: "h2", text: "Comparing the models" },
      {
        type: "table",
        head: ["Model", "Works well for", "Main risk", "Build effort"],
        rows: [
          ["Flat rate", "Narrow tools with similar-sized customers", "Underpricing large accounts", "Low"],
          ["Per seat", "Collaboration and team tools", "Shared logins, seat rationing", "Low to medium"],
          ["Tiered", "Products serving several segments", "Confusing plan tables", "Medium: feature gating"],
          ["Usage-based", "APIs, AI features, infrastructure", "Unpredictable bills, metering bugs", "High: metering and invoicing"],
          ["Freemium", "Products that spread through users", "Low conversion, support load", "Medium: limits and upgrade prompts"],
          ["Hybrid", "Products with both seats and variable costs", "Complexity creeping in", "Medium to high"],
        ],
      },
      { type: "h2", text: "How to set your first price" },
      {
        type: "ul",
        items: [
          "Price against the alternative. What does the customer spend today on spreadsheets, staff hours or the tool you replace? Your price should be a clear fraction of that.",
          "Check your margins. Add up hosting, third-party APIs, AI tokens, payment fees and support per customer. Usage-heavy features need a price that covers them at the top end of usage, not the average.",
          "Talk to buyers before you publish. Ask ten target customers how they buy software like this today and what they pay. Their budget owner and approval limits matter as much as their enthusiasm.",
          "Offer annual billing at a discount. A common convention is two months free for paying a year upfront. It improves cash flow and gives you a year to prove value.",
          "Leave room to go up. It is easier to grandfather early customers at a launch price and raise prices for new ones than to cut prices later.",
        ],
      },
      { type: "h2", text: "Free trial or free plan" },
      {
        type: "p",
        text: "A time-limited free trial suits products where value shows up within days and setup takes some effort, such as B2B tools with integrations or data imports. A free plan suits products that are useful in a small way forever and get more useful as a team grows. If you can't decide, start with a 14-day trial. It is easier to add a free plan later than to take one away from people already using it.",
      },
      {
        type: "p",
        text: "Whether to ask for a card upfront is a separate decision. Asking for one filters for serious buyers and lifts trial-to-paid conversion. Skipping it brings in more signups and more tire-kickers. Test both if your traffic allows it.",
      },
      { type: "h2", text: "What your pricing model means for the build" },
      {
        type: "p",
        text: "Pricing decisions turn into code. A flat-rate product needs a checkout and a subscription status. A tiered product needs entitlements: a central place that says which plan includes which features and limits, checked by both the interface and the API. Usage-based pricing needs metering, which means recording every billable event reliably, reporting it to your billing provider and showing customers their usage before the invoice surprises them.",
      },
      {
        type: "ul",
        items: [
          "Billing provider: Stripe Billing covers most needs for subscriptions, proration, coupons, invoices and customer self-service.",
          "Entitlements stored in your own database, so changing a plan's limits is a configuration change, not a deploy.",
          "Upgrade and downgrade flows with proration, and clear rules for what happens to data above a lower plan's limit.",
          "Failed payment handling: retries, reminder emails and a grace period before access is limited.",
          "Sales tax or VAT handling if you sell across states or countries.",
        ],
      },
      {
        type: "p",
        text: "On the [project management platform](/work/project-management-tool) we built, the brief included tiered subscription plans with Stripe checkout from the first release, plus an apps center where workspaces switch extra modules on and off. Building plans and add-ons as data from day one meant pricing could change without touching the product code. That is the setup we recommend in most [SaaS development](/services/saas-development) projects.",
      },
      { type: "h2", text: "Pricing mistakes we see often" },
      {
        type: "ul",
        items: [
          "Five or more tiers at launch. Two or three is enough until you have data.",
          "Hiding all prices behind a contact form for a product with a self-serve signup. Show a starting price at least.",
          "Feature gates that block the moment of value, so trial users never see why they should pay.",
          "Hard-coding plan names and limits across the codebase, which turns every pricing change into a project.",
          "Never revisiting the price. Review it at least once a year against what customers use and what you've added.",
        ],
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Should we show prices on our website?" },
      {
        type: "p",
        text: "For self-serve products under a few hundred dollars a month, yes. Buyers expect it and hidden prices push them to competitors. For enterprise deals with custom terms, show starting prices for smaller plans and a contact option for the top tier.",
      },
      { type: "h3", text: "How do we raise prices for existing customers?" },
      {
        type: "p",
        text: "Give plenty of notice, explain what has improved since they signed up and consider keeping early customers on their current price for a set period. Make sure your billing setup can hold customers on legacy plans.",
      },
      { type: "h3", text: "How do we price AI features?" },
      {
        type: "p",
        text: "Model costs scale with use, so include a fair allowance in each plan and charge for heavy usage through credits or a higher tier. Track cost per account from the start so you can see who is profitable.",
      },
      {
        type: "p",
        text: "If you're planning a SaaS product and want billing, plans and entitlements designed so pricing can change as you learn, [talk to our team](/contact). We'll go through your model and what it means for the first release.",
      },
    ],
  },
  {
    slug: "fintech-app-development",
    title: "Fintech App Development: Compliance, Features and Costs",
    seoTitle: "Fintech App Development: Compliance, Features, Costs",
    seoDescription:
      "Fintech app development in the US: which regulations apply (PCI DSS, KYC/AML, GLBA, state licensing), core features, security basics and typical cost ranges.",
    excerpt:
      "Building a fintech app is ordinary app development plus a layer of regulation, partners and security decisions that need to be made before the first screen is designed. Here is how to plan that layer.",
    date: "2027-01-14",
    readMinutes: 6,
    category: "Industries",
    tags: ["Fintech", "Compliance", "PCI DSS", "KYC", "App security", "Payments"],
    relatedTech: ["react-native", "nodejs", "postgresql", "aws", "typescript"],
    relatedService: "web-application-development",
    relatedCase: "spendshift",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "The screens in a fintech app are rarely the hard part. The hard part is the set of decisions behind them: which money activities you actually perform, which licensed partner handles the regulated pieces, what customer data you store and how you prove it is protected. Get those right early and the build looks a lot like any other web or mobile product. Get them wrong and you redesign after a bank partner or auditor reviews your plans.",
      },
      {
        type: "p",
        text: "This guide covers the US rules that most often apply, the features most fintech products share, security practices worth building in from the first sprint, and typical cost ranges. It is general information, not legal advice. Every fintech founder should have a lawyer who specialises in financial services review their model before launch.",
      },
      { type: "h2", text: "Work out what you are regulated as" },
      {
        type: "p",
        text: "Fintech covers very different businesses. A budgeting tool that reads spending data has very different obligations from an app that holds customer funds or moves money between people. Start by listing exactly what your product does with money and data, then map each activity to the rules that typically follow.",
      },
      {
        type: "table",
        head: ["Product type", "What usually comes with it"],
        rows: [
          ["Budgeting or financial wellness tool", "Privacy and data security obligations; bank data aggregator agreements if you link accounts"],
          ["Accepting card payments", "PCI DSS, usually reduced in scope by using a payment processor's hosted fields"],
          ["Wallets, transfers or payouts", "Money transmission rules: state licenses or a licensed partner, plus KYC and AML programs"],
          ["Banking features (accounts, cards)", "A sponsor bank, usually through a banking-as-a-service provider, with their compliance requirements"],
          ["Lending", "Lending licenses by state, fair lending and disclosure rules"],
          ["Investing or trading", "SEC and FINRA rules, usually through a registered broker-dealer partner"],
        ],
      },
      { type: "h2", text: "The compliance basics" },
      { type: "h3", text: "PCI DSS for card data" },
      {
        type: "p",
        text: "If your system stores, processes or transmits card numbers, the [PCI Data Security Standard](https://www.pcisecuritystandards.org/) applies. Most startups avoid holding card data at all by using a processor such as Stripe, Adyen or Braintree with hosted payment fields or tokenization. Card numbers then go straight to the processor, and your compliance work shrinks to a much shorter self-assessment.",
      },
      { type: "h3", text: "KYC and anti-money laundering" },
      {
        type: "p",
        text: "Businesses that move money for others generally need to verify customer identity, screen against sanctions lists and monitor for suspicious activity under the Bank Secrecy Act. Money services businesses register with [FinCEN](https://www.fincen.gov/). In practice, many startups use their banking or payments partner's KYC flow, or an identity verification vendor, and build their own review queue for flagged accounts.",
      },
      { type: "h3", text: "Privacy and data security" },
      {
        type: "p",
        text: "The Gramm-Leach-Bliley Act covers how financial institutions handle consumer financial information, and the FTC's Safeguards Rule sets security program requirements for many non-bank financial companies. State privacy laws such as California's add further rights. Expect to need a written security program, a privacy notice and vendor oversight.",
      },
      { type: "h3", text: "Licensing and partners" },
      {
        type: "p",
        text: "Money transmitter licenses are issued state by state, and getting all of them takes time and capital. That is why most early fintech products partner with a licensed provider or sponsor bank. The partner's requirements then shape your product: onboarding steps, transaction limits, disclosures and reporting. Read their compliance requirements before you design onboarding.",
      },
      { type: "h2", text: "Core features most fintech apps share" },
      {
        type: "ul",
        items: [
          "Onboarding with identity verification, document upload and a clear status when review is pending.",
          "Account linking through an aggregator such as Plaid, MX or Finicity, with consent screens and reconnect flows when links break.",
          "A ledger: an internal, append-only record of every balance change, reconciled daily against your partner's records.",
          "Transaction history with search, categories, receipts and exports.",
          "Payments and transfers with limits, confirmation screens and clear failure messages.",
          "Notifications for every money movement, login from a new device and security changes.",
          "An admin and support console with role-based access, case notes and an audit trail.",
          "Statements, tax documents and the disclosures your partners or regulators require.",
        ],
      },
      { type: "h2", text: "Security to build in from the first sprint" },
      {
        type: "p",
        text: "Security reviews from bank partners and enterprise customers ask the same questions. It is far cheaper to answer yes from day one than to retrofit.",
      },
      {
        type: "ul",
        items: [
          "Multi-factor authentication, device binding on mobile and step-up checks for sensitive actions such as changing a payout account.",
          "Encryption in transit and at rest, with secrets in a managed vault rather than in config files.",
          "Least-privilege access for staff, with every admin action logged.",
          "Idempotent payment endpoints, so a retried request never moves money twice.",
          "Rate limiting and fraud checks on signup, login and transfers.",
          "An independent penetration test before launch and after major changes.",
        ],
      },
      { type: "h2", text: "A sensible build order" },
      {
        type: "p",
        text: "Fintech projects go more smoothly when the regulated pieces are settled before the visible ones. The order we usually follow looks like this.",
      },
      {
        type: "ul",
        items: [
          "Model the money flows on paper first: who pays whom, where funds sit at each step, which partner holds them and what happens on a refund, chargeback or failed transfer.",
          "Choose partners and read their integration and compliance guides before design starts. Their onboarding and disclosure rules will shape your screens.",
          "Build the ledger and partner integrations in a sandbox early, with automated reconciliation, because these take the longest to get right.",
          "Design onboarding and the core money screens around the partner's requirements, then test them with real users for clarity.",
          "Build the admin and support console alongside the customer app, not after it. Support staff will need it on launch day.",
          "Run a security review and penetration test, fix what it finds, then launch to a small group with conservative limits before opening up.",
        ],
      },
      {
        type: "p",
        text: "This order front-loads the risky work. If a partner integration turns out harder than expected, you learn it in week three, not week eleven.",
      },
      { type: "h2", text: "Typical costs and timelines" },
      {
        type: "p",
        text: "These are our typical ranges for the software itself. A real estimate depends on scope, and fintech projects tend to sit toward the upper end of each band because of compliance work, partner integrations and testing.",
      },
      {
        type: "table",
        head: ["Scope", "Typical range", "Timeline"],
        rows: [
          ["Focused MVP: one platform, core flows, simple admin", "$10k to $25k", "6 to 10 weeks"],
          ["Mid-size product: web and mobile, partner integrations, admin console", "$25k to $60k", "3 to 5 months"],
          ["Complex platform: ledgers, multiple partners, real-time monitoring", "$60k to $150k+", "5 to 9 months"],
          ["Ongoing maintenance", "About 15% to 20% of the build cost per year", "Ongoing"],
        ],
      },
      {
        type: "p",
        text: "Budget separately for partner fees (per verification, per linked account, per transaction), legal review, security testing and any audits your partners require. Those vary widely, so get quotes early. Market hourly rates also vary: roughly $120 to $200 for US onshore teams, $50 to $90 nearshore and $25 to $60 offshore.",
      },
      { type: "h2", text: "Start with the smallest regulated footprint" },
      {
        type: "p",
        text: "The quickest way to a launch is often to touch less money and less data. [SpendShift](/work/spendshift), a personal finance web app we built, runs a short spending audit from a questionnaire and returns likely money leaks and a savings estimate, with no bank connection at all. Skipping account linking removed a whole category of data handling and made the privacy story simple to explain on the landing page.",
      },
      {
        type: "p",
        text: "Not every product can work that way, but the principle holds: launch with the least sensitive version that proves people want it, then add linked accounts, payments or stored funds once you have users and a partner in place. Our [web application development](/services/web-application-development) work in fintech usually starts with that scoping exercise. You can read more about our approach on the [fintech industry page](/industries/fintech).",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Do we need our own money transmitter license?" },
      {
        type: "p",
        text: "Not necessarily. Many startups operate under a licensed partner's program at first. Whether your model needs its own licenses is a legal question for a financial services lawyer.",
      },
      { type: "h3", text: "Native or cross-platform for a fintech mobile app?" },
      {
        type: "p",
        text: "Cross-platform frameworks such as React Native and Flutter are widely used in fintech and support biometrics, secure storage and device checks. Go native if you need deep platform features such as wallet provisioning that your partner's SDK only supports natively.",
      },
      { type: "h3", text: "How long does a bank partner review take?" },
      {
        type: "p",
        text: "It depends on the partner and your product. Plan for several weeks of back and forth on policies, flows and security answers, and start the conversation while the product is still being designed.",
      },
      {
        type: "p",
        text: "If you're planning a fintech product and want a team to map the compliance decisions to a build plan and estimate, [contact us](/contact) with a short description of what your app does with money and data.",
      },
    ],
  },
  {
    slug: "web-app-vs-mobile-app",
    title: "Web App vs Mobile App: Which Should You Build First?",
    seoTitle: "Web App vs Mobile App: Which Should You Build First?",
    seoDescription:
      "Web app vs mobile app: when to launch on the web first, when mobile should come first, middle paths like PWAs and cross-platform, and how costs differ.",
    excerpt:
      "Most products should start on the web, but not all of them. The right first platform depends on where and how often people use your product, and on whether it needs the phone itself.",
    date: "2027-01-19",
    readMinutes: 6,
    category: "Tech stack",
    tags: ["Mobile apps", "Web apps", "PWA", "MVP", "Product strategy"],
    relatedTech: ["react", "react-native", "flutter", "nextjs"],
    relatedService: "mobile-app-development",
    relatedCase: "printgraphi",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "For most B2B products and most first versions, build a responsive web app first. It reaches every device with one codebase, ships updates instantly and costs less to change while you're still learning what users want. Build a mobile app first when the core job happens away from a desk, depends on the phone's hardware or relies on a daily habit driven by notifications.",
      },
      {
        type: "p",
        text: "Plenty of products need both eventually. The useful question is which one proves the idea fastest and which users need which platform. Often the answer is different for each side of the product.",
      },
      { type: "h2", text: "The quick answer" },
      {
        type: "table",
        head: ["If your product...", "Start with"],
        rows: [
          ["Is used at a desk, in long sessions, with lots of data entry", "Web"],
          ["Sells to businesses that buy through IT or procurement", "Web"],
          ["Needs to rank in search or be shared by link", "Web"],
          ["Uses the camera, GPS, Bluetooth or background location", "Mobile"],
          ["Depends on push notifications and daily habits", "Mobile"],
          ["Is used on the move: drivers, field staff, shoppers in store", "Mobile"],
          ["Has two sides with different needs, like buyers and sellers", "Often one of each"],
        ],
      },
      { type: "h2", text: "Reasons to start on the web" },
      {
        type: "ul",
        items: [
          "One codebase covers desktop, tablet and phone browsers, so the first version costs less.",
          "No app store review. You can ship fixes the same day and run experiments freely.",
          "No install step. A link in an email or ad takes people straight into the product, which matters a lot when you're testing demand.",
          "Admin panels, reporting and back-office tools belong on the web anyway, and most products need them from day one.",
          "Payments for digital goods and subscriptions avoid app store commissions when handled on the web.",
        ],
      },
      {
        type: "p",
        text: "A web-first launch also leaves room to learn. Once you can see which features people use on their phones, you know what the mobile app should focus on instead of porting every screen.",
      },
      { type: "h2", text: "Reasons to start with mobile" },
      {
        type: "ul",
        items: [
          "Hardware access: scanning, photos, maps, step counts, Bluetooth devices and background location work far better in a native or cross-platform app.",
          "Push notifications that reliably bring people back. Web push exists, including on iPhone for web apps added to the home screen, but fewer users turn it on.",
          "Speed on the go: one tap from the home screen, offline support and biometric login.",
          "Consumer expectations. In categories like fitness, dating, food delivery or streaming, people look for the app first.",
          "Store discovery, which helps a little in some categories, though rarely enough to replace marketing.",
        ],
      },
      { type: "h2", text: "Middle paths worth considering" },
      { type: "h3", text: "Progressive web apps" },
      {
        type: "p",
        text: "A PWA is a web app that can be installed to the home screen, cache data for offline use and send push notifications on supported platforms. It is a solid option for simple tools used regularly. Hardware access and background tasks are still limited compared with a store app, especially on iOS.",
      },
      { type: "h3", text: "Cross-platform mobile" },
      {
        type: "p",
        text: "Flutter and React Native build iOS and Android apps from one codebase, which brings the cost of mobile much closer to a single platform. We compared the two in [Flutter vs React Native](/insights/flutter-vs-react-native). For most startups this is how we'd build mobile, unless the product relies on a platform feature that only native code handles well.",
      },
      { type: "h3", text: "Web app plus a focused companion app" },
      {
        type: "p",
        text: "Many successful products run the full experience on the web and ship a small mobile app for the one task people do on the go: approving requests, logging time, scanning receipts. The companion app can be built later and stays small.",
      },
      { type: "h2", text: "Cost and timeline differences" },
      {
        type: "p",
        text: "Using our typical ranges, a focused MVP on one platform with core flows and a simple admin runs about $10k to $25k over 6 to 10 weeks. Adding a second platform, or doing web and mobile together, moves most products into the mid-size range of $25k to $60k over 3 to 5 months. These are ranges; your estimate depends on scope.",
      },
      {
        type: "p",
        text: "Mobile also carries costs that web apps don't. Apple's Developer Program costs $99 a year and Google Play charges a one-time $25 registration. Each release goes through review, which can take a day or more and sometimes comes back with changes. Digital subscriptions sold inside the app generally pay the store a commission of 15% to 30%, depending on the program. And each new iOS and Android version brings compatibility work, which belongs in your maintenance budget of roughly 15% to 20% of the build cost per year.",
      },
      { type: "h2", text: "Split the platforms by user role" },
      {
        type: "p",
        text: "When a product has more than one type of user, the best answer is often a different platform for each. [Printgraphi](/work/printgraphi) is a good example. Customers design and order prints on the web, where a template editor and a big screen make sense. Print shops work from an Android seller app, where they see nearby jobs in an order pool, accept them in one tap and manage deliveries while away from a desk.",
      },
      {
        type: "p",
        text: "Each side got the platform that matched how and where its users work, and neither had to carry features it didn't need. The same thinking applies to marketplaces, field service tools and delivery products: put the desk work on the web and the on-the-move work on the phone.",
      },
      { type: "h2", text: "Adding the second platform later" },
      {
        type: "p",
        text: "Whichever platform you start with, a few early decisions make the second one much cheaper. The biggest is the backend. If all business logic lives behind a clean API, with authentication, permissions and validation on the server, a mobile app becomes a new client for the same system. If logic is scattered through web pages or server-rendered templates, some of it has to be rewritten before mobile can use it.",
      },
      {
        type: "ul",
        items: [
          "Design the API for more than one client from day one, with versioning so older app releases keep working after you change things.",
          "Use token-based authentication that works for browsers and mobile apps alike, and plan for social sign-in on iOS, where Apple requires Sign in with Apple if you offer other third-party logins.",
          "Keep a shared design system of colors, type and components, so the second platform looks like the same product.",
          "Store files, images and notifications in services that both platforms can reach.",
          "Track analytics events with the same names on web and mobile so you can compare behaviour across them.",
        ],
      },
      {
        type: "p",
        text: "With that groundwork, the second platform is mostly interface work, and it can be scoped to the tasks people actually do there.",
      },
      { type: "h2", text: "Questions to settle before you decide" },
      {
        type: "ul",
        items: [
          "Where is the user when they need the product: at a desk, on a job site, on the couch?",
          "How often do they use it: once a week for an hour, or ten times a day for thirty seconds?",
          "Does any core feature need the camera, location, sensors or offline access?",
          "How will your first users find you: search, sales calls, ads, app stores?",
          "How will you charge, and does that interact with app store payment rules?",
          "Who will maintain the product after launch, and can they support two codebases?",
        ],
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Can we reuse code between web and mobile?" },
      {
        type: "p",
        text: "Partly. With React on the web and React Native on mobile, you can share business logic, API clients and types. Screens are usually built separately because layouts and interactions differ. Your backend and API are shared in full.",
      },
      { type: "h3", text: "Should we launch on iOS or Android first?" },
      {
        type: "p",
        text: "Go where your users are. In the US, iPhone has a large share of consumer users, while some field and logistics teams use company-issued Android devices. A cross-platform build lets you ship both at once for little extra effort.",
      },
      { type: "h3", text: "Will a mobile app help us raise money?" },
      {
        type: "p",
        text: "Investors care more about usage and retention than about the platform. A web app with engaged users is a stronger story than an app store listing with few downloads.",
      },
      {
        type: "p",
        text: "If you're deciding where to launch, our [mobile app development](/services/mobile-app-development) and [web application](/services/web-application-development) teams can map your users and features to a platform plan and a budget. [Send us a short brief](/contact) and we'll come back with a recommendation.",
      },
    ],
  },
  {
    slug: "software-requirements-document-template",
    title: "How to Write a Software Requirements Document (With Template)",
    seoTitle: "Software Requirements Document Template and Guide",
    seoDescription:
      "A practical software requirements document template for custom web and mobile apps: the sections to include, how to write features and what to leave out.",
    excerpt:
      "A good requirements document is short enough to read in one sitting and precise enough to estimate from. Here is the template we give clients, section by section, with examples.",
    date: "2027-01-21",
    readMinutes: 6,
    category: "Process",
    tags: ["Requirements", "Product planning", "Scoping", "MVP", "Templates"],
    relatedTech: ["typescript", "postgresql", "nextjs"],
    relatedService: "mvp-development",
    relatedCase: "stockflow-pro",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "A software requirements document tells a development team what to build, for whom and how they'll know it works. For a custom web or mobile app, it should cover goals, users and roles, features written as user stories with acceptance criteria, non-functional needs, integrations, data, what is out of scope and the questions still open. Ten to twenty pages is plenty for most products.",
      },
      {
        type: "p",
        text: "The template below is the one we share with clients before an estimate. You don't need to fill every section perfectly. A rough version with honest gaps gets you a far better quote than a polished document that hides the hard parts.",
      },
      { type: "h2", text: "What the document is for" },
      {
        type: "p",
        text: "A requirements document has three jobs. It lets a team estimate cost and time with fewer assumptions. It gives designers and developers a shared reference when questions come up mid-build. And it defines what done looks like, so acceptance at the end of a phase isn't a debate.",
      },
      {
        type: "p",
        text: "It should describe behaviour and outcomes, and stay quiet on implementation unless you have a real constraint. Writing that the app must use a particular database because your team already runs it is a useful constraint. Specifying table names is not your job, and it ties the hands of the people best placed to decide.",
      },
      { type: "h2", text: "The template, section by section" },
      { type: "h3", text: "1. Overview and goals" },
      {
        type: "p",
        text: "One page. What problem the product solves, who has the problem, what happens today without it and what success looks like six months after launch. Include two or three measurable goals, such as cutting order processing time or getting a first set of paying customers.",
      },
      { type: "h3", text: "2. Users and roles" },
      {
        type: "p",
        text: "List each type of user and what they're allowed to do. A table works well: role, description, main tasks, permissions. Be explicit about admin roles, because support staff, finance and super admins usually need different access, and roles are expensive to rework after launch.",
      },
      { type: "h3", text: "3. Features as user stories" },
      {
        type: "p",
        text: "Group features by area (onboarding, orders, billing, reporting). Write each one as a user story: as a role, I want to do something, so that I get some outcome. Under each story, add acceptance criteria: the specific conditions that must be true for it to count as done. Mark each story as must-have, should-have or later.",
      },
      { type: "h3", text: "4. Non-functional requirements" },
      {
        type: "ul",
        items: [
          "Platforms and browsers: which devices, which OS versions, responsive or not.",
          "Performance: expected users, data volumes and any response-time targets.",
          "Security and compliance: authentication, data sensitivity, HIPAA, PCI or SOC 2 needs.",
          "Accessibility: the WCAG level you're aiming for.",
          "Availability, backups and data retention.",
          "Languages, time zones and currencies.",
        ],
      },
      { type: "h3", text: "5. Integrations" },
      {
        type: "p",
        text: "Every outside system: payments, email, SMS, maps, CRM, accounting, single sign-on, existing internal APIs. For each, note what data flows in which direction, how often, and whether you already have an account and API access. Integrations are the most common source of estimate surprises, so detail here pays off.",
      },
      { type: "h3", text: "6. Data and reporting" },
      {
        type: "p",
        text: "The main things the system stores (customers, orders, products), any data you need to migrate from old systems, and the reports or exports people need. Attach sample spreadsheets if that is how reporting works today.",
      },
      { type: "h3", text: "7. Out of scope" },
      {
        type: "p",
        text: "A plain list of what this phase will not include. It is the most useful section for keeping budgets intact, and the one most people skip.",
      },
      { type: "h3", text: "8. Constraints, assumptions and open questions" },
      {
        type: "p",
        text: "Deadlines and why they exist, budget range, technology you must use or avoid, who signs off, and every question you haven't answered yet. Open questions are fine. Unlisted ones become change requests.",
      },
      { type: "h2", text: "Writing one feature well" },
      {
        type: "p",
        text: "The difference between a vague requirement and a useful one is usually a few sentences. Here is the same feature written both ways.",
      },
      {
        type: "table",
        head: ["Vague", "Estimable"],
        rows: [
          ["Users can manage inventory.", "As a warehouse manager, I want to transfer stock between warehouses so that each location has what it needs."],
          ["It should be secure.", "Only users with the stock:transfer permission can create a transfer. Every transfer is recorded in the activity log with user, time, quantities and both warehouses."],
          ["Notifications as needed.", "When a transfer is created, the receiving warehouse manager gets an email and an in-app notification."],
          ["Handle errors.", "A transfer can't exceed available stock at the source. If it does, the form shows the available quantity and blocks submission."],
        ],
      },
      {
        type: "p",
        text: "That example comes from the kind of permission model we built for [StockFlow Pro](/work/stockflow-pro), where custom roles are assembled from granular permissions such as products:read or sales:write and assigned per company. Writing permissions at that level in the requirements is what made the role builder straightforward to estimate and test.",
      },
      { type: "h2", text: "How detailed should it be?" },
      {
        type: "p",
        text: "For an MVP, aim for the must-have stories with acceptance criteria, rough notes on the should-haves and a firm out-of-scope list. Ten pages is often enough. A detailed spec for every edge case in a product nobody has used yet is wasted effort, because real users will change your priorities within weeks of launch.",
      },
      {
        type: "p",
        text: "For enterprise or regulated software, go further: full role and permission matrices, audit requirements, data retention rules, integration specs and sign-off workflows. Mistakes in those areas are costly to fix after launch, and auditors will ask for the documentation anyway.",
      },
      { type: "h2", text: "Common mistakes" },
      {
        type: "ul",
        items: [
          "Describing the solution instead of the problem, for example asking for a dashboard when the real need is knowing which orders are late.",
          "Leaving out the admin side. Someone has to manage users, fix data and handle refunds.",
          "No acceptance criteria, so done means whatever each person remembers from a call.",
          "Copying features from a competitor without knowing which ones their customers use.",
          "Treating the document as frozen. It should be updated as decisions are made, with a short change log.",
        ],
      },
      { type: "quote", text: "If two people can read a requirement and build different things, it isn't finished yet." },
      { type: "h2", text: "How we use it in our process" },
      {
        type: "p",
        text: "When a client sends a requirements document, we read it, list our questions and assumptions, and return a phased estimate. If there is no document yet, we run a short discovery phase and write one together, with wireframes for the main flows. Either way, the document becomes the baseline for design and sprint planning. You can see how that fits into the full project on our [process page](/process).",
      },
      {
        type: "p",
        text: "For early-stage founders, our [MVP development](/services/mvp-development) work starts with cutting the requirements down to the smallest set of stories that proves the idea. The document makes that conversation concrete, because every feature is a line you can move to later.",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Is a PRD the same as an SRS?" },
      {
        type: "p",
        text: "They overlap. A product requirements document (PRD) usually focuses on the problem, users and features. A software requirements specification (SRS) adds technical and non-functional detail. For most custom builds, one document covering both works best.",
      },
      { type: "h3", text: "Should we include wireframes?" },
      {
        type: "p",
        text: "Rough sketches of the main screens help a lot, even hand-drawn ones. Leave polished visual design for the design phase.",
      },
      { type: "h3", text: "How long does it take to write one?" },
      {
        type: "p",
        text: "For an MVP, a founder who knows the users well can draft a useful first version in a few focused days. Expect another week or two of back and forth once a development team reads it and starts asking questions. That time is well spent: every question answered on paper is cheaper than one answered in code.",
      },
      { type: "h3", text: "Should we ask for an NDA before sharing it?" },
      {
        type: "p",
        text: "If it makes you comfortable, yes. Most development firms will sign a mutual NDA before reviewing a detailed document. For a first conversation, a short brief without sensitive details is usually enough.",
      },
      { type: "h3", text: "Who should write it?" },
      {
        type: "p",
        text: "The person who understands the users and the business best, usually the founder or product owner, with input from the people who will use the system. A development partner can then fill technical gaps and challenge assumptions.",
      },
      {
        type: "p",
        text: "If you have a draft, or just a list of features in an email, [send it over](/contact). We'll return questions, assumptions and a phased estimate.",
      },
    ],
  },
  {
    slug: "fixed-price-vs-time-and-materials",
    title: "Fixed Price vs Time and Materials Contracts",
    seoTitle: "Fixed Price vs Time and Materials: Which Contract Fits?",
    seoDescription:
      "Fixed price vs time and materials contracts for software: how each works, who carries the risk, when each fits, and hybrid models that protect both sides.",
    excerpt:
      "Fixed price suits a clearly defined scope. Time and materials suits a product that will change as you learn. Most good software contracts mix the two, phase by phase.",
    date: "2027-01-26",
    readMinutes: 6,
    category: "Process",
    tags: ["Contracts", "Software budgeting", "Project management", "Outsourcing", "Pricing"],
    relatedTech: ["react", "nodejs", "postgresql"],
    relatedService: "web-application-development",
    relatedCase: "flubr",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "Choose fixed price when the scope is small, well defined and unlikely to change, such as a discovery phase, a clearly specified feature or a rebuild of something that already exists. Choose time and materials when you're building a new product and expect to learn and adjust as you go. For most custom software projects, the best answer is a mix: a fixed-price discovery phase, then time and materials with a budget cap and regular reviews.",
      },
      {
        type: "p",
        text: "The difference between the two comes down to who carries the risk of the unknown, and how much flexibility you keep. Here is how each works in practice and how to protect yourself under either.",
      },
      { type: "h2", text: "How each model works" },
      { type: "h3", text: "Fixed price" },
      {
        type: "p",
        text: "The vendor agrees to deliver a defined scope for a set fee, usually paid in milestones. If the work takes longer than estimated, the vendor absorbs the cost. In return, any change to the scope goes through a change request with its own price and timeline.",
      },
      { type: "h3", text: "Time and materials" },
      {
        type: "p",
        text: "You pay for the hours actually worked at agreed rates, usually billed every two weeks or monthly. You can reprioritise at any point. If the work takes longer, you pay for it, so the controls are visibility and regular reviews rather than a fixed number.",
      },
      { type: "h2", text: "Side-by-side comparison" },
      {
        type: "table",
        head: ["", "Fixed price", "Time and materials"],
        rows: [
          ["Who carries overrun risk", "Vendor", "Client"],
          ["Flexibility to change scope", "Low: change requests", "High: reprioritise each sprint"],
          ["Upfront effort", "High: detailed spec needed", "Lower: start with a backlog"],
          ["Price includes", "A risk buffer for unknowns", "Only the hours worked"],
          ["Budget certainty", "High, if scope holds", "Moderate, managed with caps and forecasts"],
          ["Best for", "Small, well-defined work", "New products, evolving scope, ongoing development"],
        ],
      },
      { type: "h2", text: "When fixed price fits" },
      {
        type: "ul",
        items: [
          "Discovery and design phases with a clear list of deliverables: requirements, wireframes, architecture and an estimate.",
          "A well-specified feature, integration or migration where the inputs and outputs are known.",
          "Rebuilding an existing app on a new stack, where the current product acts as the spec.",
          "Organisations whose budgeting or procurement rules require a fixed number upfront.",
        ],
      },
      {
        type: "p",
        text: "Be aware of the hidden cost. Any sensible vendor adds a buffer to a fixed quote to cover the risk they're taking on. If the project goes smoothly, you've paid for risk that didn't happen. And because every change is a negotiation, fixed price contracts can push both sides to argue about scope instead of building the best product.",
      },
      { type: "h2", text: "When time and materials fits" },
      {
        type: "ul",
        items: [
          "A new product or MVP where user feedback will change priorities.",
          "Work with many unknowns, such as third-party APIs you haven't tested or data you haven't seen.",
          "Ongoing development and maintenance after launch.",
          "Teams that want to be closely involved, reviewing work every sprint.",
        ],
      },
      {
        type: "p",
        text: "Time and materials only works if you can see where the hours go. Insist on sprint plans, demos of working software, time reports by feature or epic and a burn-down against budget. Without those, it turns into an open tab.",
      },
      { type: "h2", text: "Hybrid models that work well" },
      { type: "h3", text: "Fixed discovery, then time and materials" },
      {
        type: "p",
        text: "A short fixed-price discovery phase produces requirements, designs and an estimate range. The build then runs on time and materials against that estimate. This is the model we use most, and it is described on our [process page](/process).",
      },
      { type: "h3", text: "Capped time and materials" },
      {
        type: "p",
        text: "Hours are billed as worked, up to an agreed ceiling for a phase. If the team approaches the cap, you decide together whether to cut scope, extend the budget or stop. This gives you most of the flexibility with a clear upper limit.",
      },
      { type: "h3", text: "Fixed price per milestone" },
      {
        type: "p",
        text: "Each phase is priced once the previous one is done, so each quote is based on what the team now knows. It works for longer projects where the later phases are still vague at the start.",
      },
      { type: "h3", text: "Dedicated team or retainer" },
      {
        type: "p",
        text: "A set number of people or hours per month for ongoing product work. It suits products that are live and growing, where there is always a backlog.",
      },
      { type: "h2", text: "Rough budget math" },
      {
        type: "p",
        text: "Whichever model you pick, cost comes down to hours multiplied by rates. Typical US market rates are $120 to $200 an hour for onshore teams, $50 to $90 nearshore in Latin America and $25 to $60 offshore; our dedicated developers cost $4k to $8k per month. With our team, a focused MVP of one platform with core flows and a simple admin usually lands between $10k and $25k over 6 to 10 weeks. A mid-size product with web and mobile, integrations and an admin panel runs $25k to $60k over 3 to 5 months. These are ranges, and a real estimate depends on scope.",
      },
      {
        type: "p",
        text: "On a fixed quote, expect those numbers to include a buffer. On time and materials, expect the estimate to be a range that narrows as the project goes on. A vendor that gives you a single precise number for a new product before seeing a requirements document is guessing.",
      },
      { type: "h2", text: "A worked example" },
      {
        type: "p",
        text: "Here is a hypothetical to show how the same project plays out under each model. A discovery phase estimates a web MVP at 400 to 550 hours. With a team billing $40 an hour, that is roughly $16k to $22k on time and materials, inside the typical $10k to $25k MVP range.",
      },
      {
        type: "p",
        text: "A fixed-price quote for the same scope would usually be pitched at or above the top of that range, because the vendor is pricing in the chance that it runs long. If the work lands at 450 hours, the time and materials client pays about $18k and the fixed-price client pays the full quote. If an integration turns out to be much harder than expected and the work reaches 650 hours, the time and materials client pays about $26k and the fixed-price client pays nothing extra, unless the overrun came from a change they requested.",
      },
      {
        type: "p",
        text: "Now add the most common real-world event: halfway through, early users ask for a feature nobody planned. Under time and materials, you weigh it against the backlog and decide. Under fixed price, it becomes a change request with its own quote and approval cycle, and the timeline moves. Neither outcome is wrong. The model you choose decides how those moments are handled, so pick the one that matches how certain your scope really is.",
      },
      { type: "h2", text: "Protect yourself under either model" },
      {
        type: "ul",
        items: [
          "Acceptance criteria for each milestone or feature, agreed before the work starts.",
          "A written change request process: who can ask, how it's priced and who approves.",
          "Full ownership of the code and designs transferred to you on payment, with the repository in your account from day one.",
          "A termination clause that lets you leave with everything built so far, with reasonable notice.",
          "A warranty period for fixing defects after launch, separate from new features.",
          "Regular demos of working software, not only status reports.",
        ],
      },
      {
        type: "p",
        text: "For a two-sided product like [Flubr](/work/flubr), an influencer marketing platform with separate experiences for brands and influencers plus an admin side for escrow, payouts and disputes, this structure matters. Requirements on each side tend to shift once both groups start using it, so flexible budgeting with clear checkpoints usually beats a single fixed quote. That's the setup we recommend for most [web application development](/services/web-application-development) projects.",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Is fixed price cheaper?" },
      {
        type: "p",
        text: "Not usually. It is more predictable, but the quote includes a risk margin and changes cost extra. Time and materials can come in lower if the team and scope are well managed, or higher if they aren't.",
      },
      { type: "h3", text: "Can we switch models mid-project?" },
      {
        type: "p",
        text: "Yes, and it is common. Many projects start on fixed price for discovery, move to time and materials for the build and finish on a monthly retainer for support.",
      },
      { type: "h3", text: "What should a time and materials report show?" },
      {
        type: "p",
        text: "Hours by person and by feature, what was finished, what is in progress, budget spent against the estimate and a forecast to completion. If the report doesn't help you make a decision, ask for a better one.",
      },
      {
        type: "p",
        text: "If you want to talk through which structure fits your project and budget, [get in touch](/contact). We'll suggest a phase plan and the contract model for each phase.",
      },
    ],
  },
  {
    slug: "how-to-choose-a-software-development-company",
    title: "How to Choose a Software Development Company: 12 Questions",
    seoTitle: "How to Choose a Software Development Company: 12 Questions",
    seoDescription:
      "How to choose a software development company: 12 questions to ask before you sign, red flags to watch for and how to compare proposals fairly for your app.",
    excerpt:
      "Portfolios and hourly rates tell you less than you'd think. These 12 questions show how a software company actually works, who will build your product and what happens when things go wrong.",
    date: "2027-01-28",
    readMinutes: 6,
    category: "Process",
    tags: ["Vendor selection", "Outsourcing", "Software agencies", "Due diligence", "Hiring"],
    relatedTech: ["react", "nodejs", "aws"],
    relatedService: "enterprise-software-development",
    relatedCase: "videeo",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "To choose a software development company, shortlist three or four firms that have built products similar in type and complexity to yours, give them the same brief, and compare how they answer the questions below. Pay most attention to who will actually do the work, how they handle changing scope and who owns the code. Price matters, but only once you're comparing the same scope and the same level of seniority.",
      },
      {
        type: "p",
        text: "We've been on the other side of this conversation many times. These are the questions we'd ask if we were hiring a team ourselves.",
      },
      { type: "h2", text: "Before you contact anyone" },
      {
        type: "ul",
        items: [
          "Write a short brief: the problem, the users, the must-have features and any deadline that is real.",
          "Have a budget range in mind. A range helps a vendor suggest the right scope instead of guessing.",
          "Decide who on your side makes decisions and how much time they can give each week.",
          "List any compliance needs, existing systems or technology you must keep.",
        ],
      },
      {
        type: "p",
        text: "If you don't have a full requirements document, that's fine. A two-page brief is enough for a first conversation, and a good firm will help you fill the gaps.",
      },
      { type: "h2", text: "The 12 questions" },
      { type: "h3", text: "1. What have you built that is similar to this?" },
      {
        type: "p",
        text: "Ask for products, not logos. A firm that has built a marketplace with payments, a multi-tenant SaaS or a healthcare portal has already met the problems you're about to hit. Ask them to walk you through one project screen by screen.",
      },
      { type: "h3", text: "2. Who exactly will work on my project?" },
      {
        type: "p",
        text: "Get names, roles and seniority. Ask whether the people in the sales meeting will be involved after signing, and how much of their time your project gets.",
      },
      { type: "h3", text: "3. How do you turn my idea into an estimate?" },
      {
        type: "p",
        text: "Good answers involve questions back to you, stated assumptions and a range. A firm that sends a precise number after a single call either has a template it forces every project into or is guessing.",
      },
      { type: "h3", text: "4. What does your process look like week to week?" },
      {
        type: "p",
        text: "You want to hear about sprints, demos of working software, a shared backlog and a named point of contact. Ask to see a real sprint report from a past project, with client details removed.",
      },
      { type: "h3", text: "5. How do you handle changes in scope?" },
      {
        type: "p",
        text: "Scope always changes. The question is whether there is a clear way to price and approve changes, and whether you can swap features in and out without a fight.",
      },
      { type: "h3", text: "6. Who owns the code, designs and accounts?" },
      {
        type: "p",
        text: "You should own everything you pay for. The code should live in a repository under your organisation, and hosting, domains and app store accounts should be in your name from the start.",
      },
      { type: "h3", text: "7. How do you test and review code?" },
      {
        type: "p",
        text: "Look for code review on every change, automated tests on the important paths, a staging environment and a QA step before release. Ask what happens when a bug reaches production.",
      },
      { type: "h3", text: "8. How do you handle security and compliance?" },
      {
        type: "p",
        text: "For sensitive data, ask about access controls, secrets management, audit logging and experience with the rules that apply to you, such as HIPAA or PCI DSS. Ask whether they'll sign the agreements your industry needs.",
      },
      { type: "h3", text: "9. What does the contract look like?" },
      {
        type: "p",
        text: "Fixed price, time and materials or a hybrid? Which milestones, what acceptance criteria and what termination terms? Read the contract before you fall in love with the proposal.",
      },
      { type: "h3", text: "10. What happens after launch?" },
      {
        type: "p",
        text: "Ask about the warranty period, support response times and ongoing maintenance. A typical budget for maintenance is roughly 15% to 20% of the initial build cost per year, covering updates, security patches and small improvements.",
      },
      { type: "h3", text: "11. Can we talk to past clients?" },
      {
        type: "p",
        text: "Ask for one or two references from projects like yours, and ask those clients what went wrong and how the firm handled it. Every project has problems. How they're handled tells you more than a clean case study.",
      },
      { type: "h3", text: "12. If we stop working together, how does handover work?" },
      {
        type: "p",
        text: "Documentation, environment setup, credentials and a handover call should all be standard. A firm that is comfortable answering this is usually one you won't want to leave.",
      },
      { type: "h2", text: "Questions a good firm will ask you" },
      {
        type: "p",
        text: "Pay attention to what the firm asks in return. A team that understands software delivery will want to know who your users are and how you'll reach them, which features you'd cut first if the budget tightened, what happens if the deadline slips, which systems the product must connect to and who on your side can approve decisions quickly.",
      },
      {
        type: "p",
        text: "They should also ask what success looks like after launch. If the only questions are about colors and logos, the firm is thinking about screens and has not yet asked about the business behind them. If they push back on part of your plan with a clear reason, that is usually a good sign: you want a partner who will tell you when a feature isn't worth its cost.",
      },
      { type: "h2", text: "Onshore, nearshore or offshore" },
      {
        type: "p",
        text: "Location affects price, overlap in working hours and how easy communication feels. US onshore teams usually charge $120 to $200 an hour and share your time zone. Nearshore teams in Latin America typically charge $50 to $90 and overlap most of the US working day. Offshore teams in South and Southeast Asia charge roughly $25 to $60, and rates in Eastern Europe vary widely, with less overlap in hours.",
      },
      {
        type: "p",
        text: "Lower rates don't always mean a lower total. What matters is the combination of rate, seniority, communication and how much of your own time the project needs. A mixed model, with a US-based lead and a distributed delivery team, is common and can work well when the process questions above have good answers. Ask each firm where the people on your project are based and which hours they'll be available for calls.",
      },
      { type: "h2", text: "Red flags" },
      {
        type: "ul",
        items: [
          "A firm quote before they've asked you serious questions.",
          "Reluctance to put the code repository in your name.",
          "Senior people in sales calls who disappear once the contract is signed.",
          "No demos of working software until the end of the project.",
          "Claims that they can build anything in any technology, very fast.",
          "Pressure to sign quickly because of a discount that expires.",
        ],
      },
      { type: "h2", text: "Comparing proposals fairly" },
      {
        type: "p",
        text: "Proposals rarely line up neatly. Put them in a simple table so you're comparing the same things.",
      },
      {
        type: "table",
        head: ["Compare", "What to look for"],
        rows: [
          ["Scope", "Does each proposal include the same features, platforms and admin tools? Note what is missing."],
          ["Team", "Number of people, seniority and time allocation."],
          ["Timeline", "Phases and milestones, and whether discovery and testing are included."],
          ["Price and model", "Total range, contract type and what triggers extra cost."],
          ["Rates", "Typical US market ranges: $120 to $200 an hour onshore, $50 to $90 nearshore, $25 to $60 offshore."],
          ["After launch", "Warranty, support terms and maintenance cost."],
        ],
      },
      {
        type: "p",
        text: "A large gap between quotes usually means the firms understood different scopes, so ask each one to list their assumptions. Use our typical ranges as a sanity check too: a focused MVP typically runs $10k to $25k, a mid-size product $25k to $60k, and a complex platform $60k to $150k or more. These are ranges, not quotes. Finally, weigh how each firm made you feel during the sales process. Were answers clear and prompt? Did they admit what they didn't know? The way a team communicates before you sign is usually the best version of how it will communicate during the project.",
      },
      { type: "h2", text: "How we answer these ourselves" },
      {
        type: "p",
        text: "We expect every one of these questions, and we'd rather you ask them before signing than after. You can look at products we've built, such as [Videeo](/work/videeo), a streaming and pay-per-view platform made up of an Android viewer app, a creator web portal and an admin panel. Ask us to walk you through how those three parts fit together. For larger organisations, our [enterprise software development](/services/enterprise-software-development) page explains how we handle roles, integrations and security reviews, and our [process page](/process) shows the phases from discovery to support.",
      },
      {
        type: "p",
        text: "If you're shortlisting firms now, [contact us](/contact) with your brief. We'll answer these 12 questions for your project specifically, and tell you honestly if we're not the right fit.",
      },
    ],
  },
  {
    slug: "telehealth-app-development",
    title: "Building a HIPAA-Ready Telehealth App",
    seoTitle: "Telehealth App Development: Building HIPAA-Ready",
    seoDescription:
      "Telehealth app development guide: HIPAA basics, BAAs, video and messaging vendors, core patient and provider features, security controls and cost ranges.",
    excerpt:
      "A telehealth app is a video call wrapped in scheduling, intake, records, messaging and billing, and every one of those touches protected health information. Here is how to build it HIPAA-ready from the start.",
    date: "2027-02-02",
    readMinutes: 6,
    category: "Industries",
    tags: ["Telehealth", "HIPAA", "Healthcare apps", "Video visits", "Security"],
    relatedTech: ["react-native", "nodejs", "postgresql", "aws"],
    relatedService: "mobile-app-development",
    relatedCase: "sbh-ehr-portal",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "Telehealth app development is mostly the work around the video call: booking, intake forms, identity checks, visit notes, secure messaging, prescriptions, payments and the admin tools that keep a practice running. Because nearly all of it involves protected health information (PHI), HIPAA shapes the architecture, the vendors you can use and the way you log access, from the very first sprint.",
      },
      {
        type: "p",
        text: "There is no official HIPAA certification for software. HIPAA-ready means the app has the technical safeguards a covered entity needs, runs on vendors that will sign business associate agreements, and is operated with the right policies. This article is general guidance, not legal advice. Read the source material at [HHS.gov](https://www.hhs.gov/hipaa/index.html) and have a healthcare attorney review your plans.",
      },
      { type: "h2", text: "What HIPAA asks of a telehealth app" },
      {
        type: "p",
        text: "HIPAA has three main rules that matter for software. The Privacy Rule governs how PHI can be used and shared. The Security Rule requires administrative, physical and technical safeguards for electronic PHI, starting with a documented risk analysis. The Breach Notification Rule sets out who must be told, and when, if PHI is exposed.",
      },
      {
        type: "p",
        text: "If you're building the app for a clinic or health system, you are likely their business associate and will sign a business associate agreement (BAA) with them. Every vendor that stores or processes PHI for you, including cloud hosting, video, email and SMS, needs to sign a BAA with you in turn. That one requirement rules out a lot of popular tools and should drive vendor choices before any code is written.",
      },
      { type: "h2", text: "Core features" },
      { type: "h3", text: "Patient side" },
      {
        type: "ul",
        items: [
          "Account creation with identity verification and consent to telehealth.",
          "Provider search and booking by specialty, availability and state.",
          "Digital intake: history, medications, insurance card upload and symptom questionnaires.",
          "A virtual waiting room and one-tap join for video visits, with a test of camera and microphone.",
          "Secure messaging, visit summaries, lab results and prescriptions.",
          "Payments for self-pay visits and copays.",
        ],
      },
      { type: "h3", text: "Provider and admin side" },
      {
        type: "ul",
        items: [
          "Schedule management across providers, locations and time zones.",
          "Patient charts with intake answers, visit notes and history, or an integration with an existing EHR.",
          "E-prescribing through a certified network.",
          "Role-based access for providers, nurses, front desk and billing staff.",
          "Reporting, audit logs and tools to manage organisations and clinics.",
        ],
      },
      { type: "h2", text: "Choosing vendors that will sign a BAA" },
      {
        type: "p",
        text: "Most of a telehealth app is assembled from services. Each one that touches PHI needs a BAA, and often a specific paid plan or configuration to be covered.",
      },
      {
        type: "table",
        head: ["Component", "What to check"],
        rows: [
          ["Cloud hosting", "AWS, Google Cloud and Azure all offer BAAs, but only certain services are covered. Use only those for PHI."],
          ["Video", "Pick a video API that signs a BAA and supports encrypted sessions. Avoid storing recordings unless there is a clear clinical need."],
          ["Messaging, SMS and email", "Use providers that sign BAAs, and keep PHI out of notification text. Send a link to log in instead."],
          ["Analytics and tracking", "Standard analytics and ad pixels can expose PHI. HHS has issued guidance on online tracking technologies; keep them off authenticated pages."],
          ["Payments", "Card processors are generally outside HIPAA for payment processing, but keep visit details out of payment descriptions."],
          ["Support tools", "Helpdesk and chat tools see PHI when patients write in. They need BAAs too."],
        ],
      },
      { type: "h2", text: "Security controls to build in" },
      {
        type: "ul",
        items: [
          "Encryption in transit everywhere and at rest for databases, file storage and backups.",
          "Strong authentication with multi-factor login for staff and automatic session timeouts.",
          "Role-based access scoped to organisation, clinic and patient relationship, following the minimum necessary standard.",
          "An audit log of who viewed, created, changed or exported PHI, kept tamper-resistant and searchable.",
          "No PHI in application logs, error trackers or push notification text.",
          "Backups with tested restores, and a documented incident response plan.",
          "Mobile safeguards: no PHI in local storage without encryption, screenshot protection on sensitive screens where appropriate, and remote logout.",
        ],
      },
      {
        type: "quote",
        text: "The audit log is the feature nobody demos and everybody needs the day something goes wrong.",
      },
      { type: "h2", text: "Rules beyond HIPAA" },
      {
        type: "p",
        text: "Telehealth carries other obligations that affect product design. Providers generally need to be licensed in the state where the patient is located during the visit, so booking flows should check patient location against provider licensure. Rules for prescribing controlled substances over telemedicine have changed several times in recent years, so check the DEA's current guidance before building prescribing features. Consent requirements and insurance billing rules also vary by state and payer.",
      },
      { type: "h2", text: "A sensible first release" },
      {
        type: "p",
        text: "Teams often try to launch telehealth with every feature a large health system offers. A tighter first release gets real visits happening sooner and shows you where patients and providers actually struggle.",
      },
      {
        type: "ul",
        items: [
          "One patient platform: a cross-platform mobile app or a responsive web app, depending on how patients will find you.",
          "Booking with availability, reminders and state checks for one or two specialties.",
          "Intake forms and consent, stored against the patient record.",
          "Video visits with a waiting room and a fallback when connections fail.",
          "A provider web portal for the day's schedule, intake review and visit notes.",
          "An admin area for users, providers, roles and the audit log.",
          "Self-pay payments, with insurance billing and EHR integration planned for the next phase.",
        ],
      },
      {
        type: "p",
        text: "Each of these still needs the full set of HIPAA safeguards. Scope gets smaller, never the security. Once visits are running, real usage tells you whether insurance billing, group sessions, remote monitoring devices or deeper EHR integration should come next, and in what order.",
      },
      { type: "h2", text: "Costs and timelines" },
      {
        type: "p",
        text: "Using our typical ranges: a focused telehealth MVP on one platform with booking, intake, video visits and a simple admin usually sits at the top of the $10k to $25k band, or above it, over 6 to 10 weeks, because security work adds effort. A product with patient mobile apps, a provider web portal and EHR or payment integrations typically falls in the $25k to $60k range over 3 to 5 months. Multi-organisation platforms with real-time features, many integrations and formal compliance programs reach $60k to $150k or more over 5 to 9 months. These are ranges; your scope sets the real number.",
      },
      {
        type: "p",
        text: "Add vendor costs for video minutes, SMS, e-prescribing and BAA-eligible plans, plus a security risk assessment and penetration test before launch. Plan on maintenance of roughly 15% to 20% of the build cost per year.",
      },
      { type: "h2", text: "What we carry over from building an EHR" },
      {
        type: "p",
        text: "Our [SBH EHR Portal](/work/sbh-ehr-portal) project for behavioral health facilities covers resident charts, monthly medication administration records, therapy notes and staff management across several facilities. Two parts of that build apply directly to telehealth: access scoped per organisation and per facility through role capabilities, and an audit log that records every change. Designing those as core features, instead of adding them late, is the single best decision you can make in a healthcare product.",
      },
      {
        type: "p",
        text: "For telehealth specifically, we usually recommend a cross-platform patient app and a web portal for providers and admins, built through our [mobile app development](/services/mobile-app-development) team. You can read more about our healthcare work on the [healthcare industry page](/industries/healthcare).",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Can we use a standard video calling tool?" },
      {
        type: "p",
        text: "Only if the vendor signs a BAA and the plan you're on is covered. Consumer versions of popular calling apps usually aren't. A video API built into your own app gives you more control over the patient experience.",
      },
      { type: "h3", text: "Do we need to integrate with an EHR?" },
      {
        type: "p",
        text: "If your customers are existing practices, usually yes, at least for scheduling and visit notes. Many EHRs support FHIR APIs, but access terms vary by vendor. New virtual-first practices sometimes start with charting built into the telehealth platform.",
      },
      { type: "h3", text: "Who is responsible for HIPAA compliance, us or the developer?" },
      {
        type: "p",
        text: "Both, in different ways. The developer builds the safeguards. You, as the covered entity or business associate operating the app, are responsible for policies, risk analysis, training and how the system is used.",
      },
      {
        type: "p",
        text: "If you're planning a telehealth product, [contact us](/contact) with your target users and the care you'll deliver. We'll outline the architecture, the vendors that fit and a phased estimate.",
      },
    ],
  },
];
