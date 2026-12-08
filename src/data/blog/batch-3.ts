import type { Post } from "../posts";

export const blogBatch3: Post[] = [
  {
    slug: "app-maintenance-cost",
    title: "App Maintenance Costs After Launch",
    seoTitle: "App Maintenance Cost: What to Budget After Launch",
    seoDescription:
      "What app maintenance cost looks like after launch: the 15-20% yearly rule, store fees, OS updates, hosting, monitoring and how to keep the bill predictable.",
    excerpt:
      "Spending does not stop at launch. Here is what app maintenance actually covers, what a realistic yearly budget looks like, and which costs surprise founders most in the first year.",
    date: "2027-02-04",
    readMinutes: 6,
    category: "Cost guides",
    tags: ["App maintenance", "Mobile apps", "Budgeting", "Post-launch", "Hosting costs"],
    relatedTech: ["react-native", "flutter", "firebase", "aws"],
    relatedService: "mobile-app-development",
    relatedCase: "videeo",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "Plan to spend roughly 15-20% of your initial build cost every year to keep an app healthy after launch. For an app that cost $80,000 to build, that means somewhere around $12,000 to $16,000 a year before you add a single new feature. Third-party services such as hosting, email, SMS and app store accounts come on top, and they grow with your user count.",
      },
      {
        type: "p",
        text: "That range is a typical US market figure, not a quote. The real number depends on how many platforms you ship, how many outside services you connect to, and how quickly your users expect fixes. Below is what the money pays for and how to keep it under control.",
      },
      { type: "h2", text: "What app maintenance actually covers" },
      {
        type: "p",
        text: "Maintenance is the work needed to keep the app you already have working, secure and available in the stores. It is different from new feature development, although most teams buy both from the same people. A typical maintenance scope includes:",
      },
      {
        type: "ul",
        items: [
          "Bug fixes for issues users report and crashes your monitoring catches.",
          "Compatibility updates for new iOS and Android versions, new screen sizes and new devices.",
          "Dependency and SDK upgrades: frameworks, payment SDKs, analytics, maps, push notification libraries.",
          "Security patches for the backend, the database and any admin panel.",
          "Store compliance work when Apple or Google change their policies or required API levels.",
          "Server upkeep: backups, monitoring, log review, certificate renewals and scaling adjustments.",
          "Small changes that are too minor to call features, such as copy edits, a new field on a form or an extra export.",
        ],
      },
      {
        type: "p",
        text: "If nobody owns this list, it does not go away. It piles up until an OS update breaks login or a store warning gives you 30 days to update, and then the fix costs more because it is urgent and several versions behind.",
      },
      { type: "h2", text: "The 15-20% rule in real numbers" },
      {
        type: "p",
        text: "Here is how the yearly rule plays out against the build ranges we use across our cost guides. These are ranges for planning, and your own figure depends on scope.",
      },
      {
        type: "table",
        head: ["Type of app", "Typical build cost", "Yearly maintenance (15-20%)"],
        rows: [
          ["Focused MVP: one platform, core flows, simple admin", "$25k-$60k", "$3,750-$12,000"],
          ["Mid-size product: web and mobile or iOS and Android, integrations, admin panel", "$60k-$150k", "$9,000-$30,000"],
          ["Complex platform: multi-tenant, compliance, real-time, many integrations", "$150k-$400k+", "$22,500-$80,000+"],
        ],
      },
      {
        type: "p",
        text: "Apps at the lower end of each band tend to have fewer integrations and a stable feature set. Apps at the top usually handle payments, video, health data or real-time features, where every SDK update needs careful testing.",
      },
      { type: "h2", text: "Third-party costs that sit outside the build budget" },
      {
        type: "p",
        text: "Development time is only part of the yearly bill. These line items are paid to vendors, not to your development team, and they are easy to forget when you plan the launch.",
      },
      {
        type: "ul",
        items: [
          "Store accounts: the Apple Developer Program is $99 a year, and a Google Play developer account has a one-time $25 registration fee. Check the current figures on developer.apple.com and the Play Console before you budget.",
          "Hosting and databases: AWS, Google Cloud, Azure, Firebase or Supabase. Small apps can run for tens of dollars a month; apps with video, heavy file storage or real-time features can run into thousands.",
          "Transactional email and SMS: password resets, receipts, one-time passcodes. SMS in particular scales directly with sign-ups.",
          "Crash reporting, error tracking and uptime monitoring.",
          "Maps, search, video streaming and AI APIs, which usually bill per request or per minute.",
          "Payment processing fees, which come out of revenue rather than the budget but still change your margins.",
        ],
      },
      {
        type: "p",
        text: "A streaming app like [Videeo](/work/videeo), with an Android viewer app, a creator portal and an admin panel, has a very different vendor bill from a simple booking app. Video storage, delivery and payments all bill by usage. If your product has anything similar, model those costs at 1,000, 10,000 and 100,000 users before launch.",
      },
      { type: "h2", text: "The yearly OS cycle and store requirements" },
      {
        type: "p",
        text: "Apple releases a major iOS version every year, and Google releases a major Android version on a similar cadence. Most apps keep working, but each release tends to change something: permission prompts, background task rules, notification behavior or how the keyboard and safe areas work. Somebody needs to test your app on the betas and fix what breaks before your users update.",
      },
      {
        type: "p",
        text: "Google Play also requires apps to target a recent Android API level. When the deadline passes, apps that have not been updated can stop being offered to new users on newer devices. Apple periodically requires builds to use a recent Xcode and SDK. Neither of these is optional, so they belong in the maintenance plan rather than the wish list.",
      },
      {
        type: "h3",
        text: "Cross-platform apps are not maintenance-free",
      },
      {
        type: "p",
        text: "Flutter and React Native let one codebase serve both stores, which usually lowers maintenance compared with two native apps. You still upgrade the framework itself, and native modules such as payments, camera or Bluetooth occasionally lag behind a new OS version. Budget a few days each year for a framework upgrade even if nothing else changes.",
      },
      { type: "h2", text: "What pushes maintenance costs up" },
      {
        type: "p",
        text: "Two apps with the same build cost can have very different maintenance bills. These are the factors we look at when we estimate ongoing work:",
      },
      {
        type: "ul",
        items: [
          "Number of platforms. iOS, Android, a web app and an admin panel are four things to keep current.",
          "Number of integrations. Each payment provider, CRM, shipping API or login provider can change its API or deprecate an SDK.",
          "Test coverage. Apps with automated tests can take updates quickly. Apps without them need manual regression testing every time.",
          "Code quality at handover. Rushed builds with no documentation cost more to maintain, whoever does the work.",
          "Regulated data. Health, finance and children's data bring audit logs, access reviews and more careful release processes.",
          "Response expectations. A guaranteed four-hour response for critical issues costs more than next-business-day.",
        ],
      },
      { type: "h2", text: "How to pay for maintenance" },
      {
        type: "p",
        text: "There are three common ways to structure it, and the right one depends on how much the app changes month to month.",
      },
      {
        type: "table",
        head: ["Model", "How it works", "Fits best when"],
        rows: [
          ["Monthly retainer", "A fixed block of hours each month for fixes, updates and small changes", "The app is live with paying users and changes regularly"],
          ["Pay as you go", "Hourly billing when something needs doing", "The app is stable, low-traffic and rarely changes"],
          ["In-house developer", "A salaried engineer owns the app", "You ship features every week and the product is your core business"],
        ],
      },
      {
        type: "p",
        text: "Hourly rates vary widely by region. US onshore teams typically charge $120-$200 an hour, nearshore teams in Latin America $50-$90, and offshore teams $25-$60. A retainer with an agency is usually cheaper than a full-time hire until you need someone working on the product most days of the week. Our [maintenance and support](/services/maintenance-support) plans are retainers sized to the app, with a clear list of what is included.",
      },
      { type: "h2", text: "Ways to keep the bill predictable" },
      {
        type: "ul",
        items: [
          "Ask for maintenance pricing before you sign the build contract, so you compare total cost over two or three years rather than launch price alone.",
          "Insist on automated tests for login, payments and the main user flow. They pay for themselves the first time a dependency update breaks something.",
          "Set up crash reporting and uptime alerts on day one, so issues are found by monitoring rather than by one-star reviews.",
          "Keep a running list of SDKs and API versions with their end-of-support dates.",
          "Do updates in small batches every month instead of one painful upgrade a year.",
          "Make sure you own the store accounts, cloud accounts and source code. Changing maintenance providers is easy when everything is in your name.",
        ],
      },
      {
        type: "quote",
        text: "The cheapest maintenance is the update you make while it is still small.",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Can I skip maintenance for a while after launch?" },
      {
        type: "p",
        text: "You can pause feature work, but skipping updates entirely is risky. Within a year you will likely face at least one OS release, one store requirement and several security patches. Leaving them for later makes each one more expensive.",
      },
      { type: "h3", text: "Is maintenance cheaper for a cross-platform app?" },
      {
        type: "p",
        text: "Usually, because there is one codebase to update instead of two. The savings are smaller than the build savings, since store compliance, backend upkeep and third-party integrations cost the same either way.",
      },
      { type: "h3", text: "Does the original developer have to do the maintenance?" },
      {
        type: "p",
        text: "No, as long as you own the code and accounts and the project is documented. Expect a new team to spend some paid time getting familiar with the codebase first.",
      },
      {
        type: "p",
        text: "If you are planning a new app, ask for a build estimate and a maintenance estimate together. Our [mobile app development](/services/mobile-app-development) team scopes both from the start. If you already have an app that needs an owner, [get in touch](/contact) and we can review where it stands.",
      },
    ],
  },
  {
    slug: "ai-features-startup-budget",
    title: "AI Features in Apps: What Is Realistic on a Startup Budget",
    seoTitle: "Add AI to Your App on a Startup Budget: What Is Realistic",
    seoDescription:
      "Want to add AI to your app with startup money? What fits an MVP budget, what each AI feature type costs to build and run, and where founders overspend.",
    excerpt:
      "Most startups can afford one well-chosen AI feature in their first release. Here is how to pick it, what it costs to build and run, and which AI ideas to leave for later.",
    date: "2027-02-09",
    readMinutes: 6,
    category: "Cost guides",
    tags: ["AI features", "Startup budget", "MVP", "LLM costs", "Product scope"],
    relatedTech: ["openai", "nextjs", "supabase", "python"],
    relatedService: "mvp-development",
    relatedCase: "chat-portal-ai",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "On a typical startup budget, you can add AI to your app in a useful way, but usually only one AI feature in the first release, and usually a simple one. A focused MVP in the US market runs $25k-$60k over 8-12 weeks. A single AI feature built on a hosted model, such as summarizing, drafting or extracting data, fits inside that if you cut something else. A multi-step AI agent that runs your customers' workflows does not.",
      },
      {
        type: "p",
        text: "This post is about scope and money: which AI features fit which budget, what they cost to build and to run, and how to avoid spending your runway on a demo. For the engineering side (RAG, evaluations, tool calling and privacy), read our [practical guide to adding AI features](/insights/adding-ai-to-your-app).",
      },
      { type: "h2", text: "Why AI scope matters more on a small budget" },
      {
        type: "p",
        text: "Calling a model API is cheap and quick. Making the result reliable enough that customers trust it is where the time goes: prompt work, handling bad outputs, designing the interface around uncertainty, and testing with real data. On a large budget that work is absorbed. On an MVP budget it competes directly with sign-up, billing and the core workflow your product exists to do.",
      },
      {
        type: "p",
        text: "So the useful question is narrower: which single AI feature would most change whether someone pays you, and can it be made good enough in a few weeks?",
      },
      { type: "h2", text: "Four tiers of AI features and what they cost" },
      {
        type: "p",
        text: "We group AI features into rough tiers by build effort. The dollar figures below are derived from typical US onshore rates of $120-$200 an hour for one developer, so treat them as planning ranges. Nearshore and offshore teams cost less per hour, and a real estimate depends on your data, your users and how polished the feature needs to be.",
      },
      {
        type: "table",
        head: ["Tier", "Examples", "Typical build effort", "Rough added cost (US onshore)"],
        rows: [
          ["1. Single prompt", "Summarize a thread, draft a reply, rewrite text, classify a ticket", "1-2 weeks", "$5k-$16k"],
          ["2. Structured extraction", "Pull fields from invoices, resumes or forms into your database, with a review screen", "2-4 weeks", "$10k-$32k"],
          ["3. Answers from your data (RAG)", "Ask questions over help docs, contracts or a customer's own records, with citations", "4-8 weeks", "$20k-$64k"],
          ["4. Agents and automation", "Multi-step tasks that call tools, update records or act on the user's behalf", "8+ weeks", "Usually beyond an MVP budget"],
        ],
      },
      {
        type: "p",
        text: "Tier 1 fits almost any MVP. Tier 2 fits if extraction is the core value of the product. Tier 3 can fit, but it will take a large share of the budget, so it should be the product rather than an extra. Tier 4 belongs in a later phase, once you know which workflows users actually repeat.",
      },
      { type: "h2", text: "A realistic example" },
      {
        type: "p",
        text: "[Chat Portal AI](/work/chat-portal-ai) is a good picture of a well-scoped first AI feature. The product is a real-time chat workspace. When a conversation ends, an admin clicks once and Claude reads the thread and returns a structured report: main points, important details and recommended actions.",
      },
      {
        type: "p",
        text: "That is a tier 1 feature sitting on top of a normal product. It runs on demand rather than on every message, it works with text the product already stores, and a person reads the result before acting on it. Each of those choices keeps the build smaller and the running costs lower.",
      },
      { type: "h2", text: "Running costs: estimate before you build" },
      {
        type: "p",
        text: "AI features have a cost every time someone uses them. Model providers charge per token, which is roughly per word of input and output. You can estimate this before writing any code with a simple formula:",
      },
      {
        type: "ul",
        items: [
          "Uses per user per month, multiplied by active users.",
          "Multiplied by the average tokens per request (input plus output).",
          "Multiplied by the provider's current price per token for the model you plan to use.",
        ],
      },
      {
        type: "p",
        text: "Prices change often and differ a lot between small and large models, so pull current figures from your provider's pricing page rather than from a blog post. What matters is the shape of the result. A summary triggered once per conversation is cheap. A feature that runs on every keystroke or every page view can cost more than your hosting. If the monthly AI cost per user is a meaningful share of what you charge per user, change the design before you build it.",
      },
      {
        type: "p",
        text: "Also count the costs around the model: logging prompts and results for debugging, storage for embeddings if you use retrieval, and monitoring. These are small next to the build cost, but they belong in the monthly estimate.",
      },
      {
        type: "h3",
        text: "Design choices that keep running costs low",
      },
      {
        type: "ul",
        items: [
          "Trigger AI on a button click instead of automatically.",
          "Use a smaller, cheaper model by default and a larger one only for hard cases.",
          "Send only the text the task needs, not whole documents.",
          "Cache results so the same input never hits the model twice.",
          "Put AI usage limits into your pricing plans from day one.",
        ],
      },
      { type: "h2", text: "Where startup AI budgets go wrong" },
      {
        type: "p",
        text: "The failures we see in AI scoping are fairly consistent, and most of them come from treating AI as the product before there is a product.",
      },
      {
        type: "ul",
        items: [
          "Building a chatbot because it is expected. A general chat box is hard to make useful and hard to test. A button that does one specific job is easier for users and cheaper to build.",
          "Training or fine-tuning a model too early. Hosted models with good prompts cover most MVP needs. Custom training needs data you probably do not have yet.",
          "Skipping the review step. If users cannot check and edit AI output before it goes anywhere, every mistake becomes a support ticket.",
          "Promising accuracy before testing. Agree on what good enough means, with examples, before telling customers what the feature will do.",
          "Ignoring the fallback. Model APIs have outages and rate limits. The rest of the product should still work when the AI does not.",
          "No way to measure quality. Without a small set of test inputs and expected results, every prompt change is a guess.",
        ],
      },
      { type: "h2", text: "How to fit AI into an MVP plan" },
      {
        type: "p",
        text: "When we scope an [MVP](/services/mvp-development) that includes AI, we treat the AI feature like any other feature: it has to earn its place against sign-up, payments and the core workflow. A plan that usually works looks like this:",
      },
      {
        type: "ul",
        items: [
          "Weeks 1-2: confirm the job the AI feature does and collect 20-50 real examples of input and expected output.",
          "Weeks 2-3: prototype the prompt against those examples before building any interface around it.",
          "Middle of the build: wire the feature into the product with a review step, logging and a usage limit.",
          "Before launch: run the example set again, check the cost per use, and release to a subset of users first.",
        ],
      },
      {
        type: "p",
        text: "If the prototype in week three is not good enough, you have lost a few days rather than half the budget, and you can swap in a simpler feature. That checkpoint is the most useful thing a small team can add to an AI project.",
      },
      {
        type: "quote",
        text: "Pick the AI feature you can test in week three, not the one that looks best in a pitch deck.",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Should we build our own model?" },
      {
        type: "p",
        text: "Almost certainly not at the MVP stage. Hosted models from providers such as OpenAI and Anthropic are good enough for most product features, and they let you spend the budget on the parts of the product that are actually yours.",
      },
      { type: "h3", text: "Can we add AI later if we skip it now?" },
      {
        type: "p",
        text: "Yes, and that is often the better order. If your data is stored cleanly and your backend has a sensible structure, an AI feature can be added in a later release without rework.",
      },
      { type: "h3", text: "How do investors view AI in an MVP?" },
      {
        type: "p",
        text: "That varies, and it is outside what we can advise on. From a product point of view, one AI feature that users rely on is easier to explain than several that nobody uses.",
      },
      {
        type: "p",
        text: "If you have an AI idea and a fixed budget, we can help you decide which part to build first and what it will cost to run. Our [AI development](/services/ai-development) work starts with that scoping step. [Contact us](/contact) with your idea and your budget range.",
      },
    ],
  },
  {
    slug: "government-software-contracts-small-firms",
    title: "Government Software Contracts for Small Firms: How They Work",
    seoTitle: "Government Software Contracts: A Guide for Small Firms",
    seoDescription:
      "How government software contracts work for small firms: SAM.gov, UEI, NAICS codes, RFPs, state and local procurement, subcontracting and accessibility rules.",
    excerpt:
      "Government software work runs on registrations, codes and formal solicitations. Here is how the process works for small firms and agencies alike, from SAM.gov and NAICS codes to RFPs, subcontracting and accessibility.",
    date: "2027-02-11",
    readMinutes: 6,
    category: "Process",
    tags: ["Government contracts", "Public sector", "SAM.gov", "Procurement", "Accessibility"],
    relatedTech: ["aws", "azure", "postgresql", "nextjs"],
    relatedService: "enterprise-software-development",
    relatedCase: "sbh-ehr-portal",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "Government software contracts are awarded through a formal procurement process: the agency publishes a need, vendors respond in a set format by a set deadline, and the award goes to the response that best meets the stated criteria. For a small firm, the work is less about winning a pitch and more about being registered, findable and able to answer exactly what was asked.",
      },
      {
        type: "p",
        text: "This guide explains the main pieces: registrations, codes, the types of solicitation, how state and local buying differs from federal, and the accessibility and security requirements that shape the software itself. It is a general overview, not legal or contracting advice. The official sources linked below are where the rules actually live.",
      },
      { type: "h2", text: "Federal, state and local: three different markets" },
      {
        type: "p",
        text: "People say government contracts as if it were one market. It is several. Federal agencies buy under the Federal Acquisition Regulation (FAR). Each state has its own procurement code, and counties, cities, school districts and special districts often have their own rules on top of that. A small software firm can work in any of them, but the paperwork and the size of typical projects differ.",
      },
      {
        type: "table",
        head: ["Market", "Typical buyers", "Where opportunities appear", "What it is like for small firms"],
        rows: [
          ["Federal", "Departments, agencies, military branches", "SAM.gov contract opportunities", "Large volume, heavy compliance, many small business set-asides"],
          ["State", "State agencies, boards, commissions", "Each state's procurement portal", "Statewide programs, often with pre-approved vendor lists"],
          ["Local and special districts", "Counties, cities, school districts, utilities, transit", "Local portals, bid notices, cooperative contracts", "Smaller projects, faster decisions, closer working relationships"],
        ],
      },
      {
        type: "p",
        text: "Many small software firms start with local government. Projects such as a permitting portal, a 311 app or an accessible website rebuild are a sensible size, and the people who will use the software are easier to reach.",
      },
      { type: "h2", text: "Registrations and codes you need" },
      {
        type: "p",
        text: "Before you can be paid on a federal contract, your business needs an active registration in the System for Award Management at [SAM.gov](https://sam.gov). Registration is free. It assigns your Unique Entity ID (UEI), and the process also issues a CAGE code. Registration must be renewed every year. Be wary of third parties that charge to register you, since the official process costs nothing.",
      },
      {
        type: "ul",
        items: [
          "UEI: the identifier agencies use to find and pay your business.",
          "CAGE code: a facility identifier used across federal systems.",
          "NAICS codes: industry codes that describe what you sell. Each solicitation lists one, and it decides which size standard applies.",
          "Size standards: the Small Business Administration sets the revenue or headcount limit for being small under each NAICS code. Check them at sba.gov.",
          "Capability statement: a one or two page summary of what you do, your codes and identifiers, and relevant past work. Agencies and primes ask for it often.",
          "State and local vendor registration: most states and many cities require their own vendor account before you can bid or be paid.",
        ],
      },
      {
        type: "p",
        text: "For custom software, the most common NAICS codes are 541511 (Custom Computer Programming Services), 541512 (Computer Systems Design Services) and 541519 (Other Computer Related Services). Hosting work may fall under 518210, and design-heavy work under 541430. These are the codes we list on our [government contracts](/government-contracts) page. Our own SAM.gov registration is in progress, and we will publish our UEI and CAGE code there once it is complete.",
      },
      { type: "h2", text: "RFI, RFQ and RFP: what each one asks for" },
      {
        type: "p",
        text: "Agencies use different solicitation types depending on how well they understand what they need.",
      },
      {
        type: "ul",
        items: [
          "RFI (Request for Information): the agency is researching options. Responding is optional and nothing is awarded, but it is a good way to shape a future solicitation and get noticed.",
          "RFQ (Request for Quote): the requirement is well defined and price is the main factor. Common for smaller, clearly scoped purchases.",
          "RFP (Request for Proposal): the agency wants a technical approach, staffing plan, timeline and price, and scores proposals against published criteria.",
        ],
      },
      {
        type: "p",
        text: "Whatever the format, read the evaluation criteria first and answer them in the order and structure they are listed. Evaluators score against a checklist. A proposal that is technically excellent but hard to score usually loses to one that maps each requirement to a clear answer. A compliance matrix, a table listing every requirement and where your response addresses it, makes their job easier.",
      },
      {
        type: "p",
        text: "Small firms should also watch for sources sought notices on SAM.gov. These are a form of market research, and a strong response can show an agency that enough capable small businesses exist to set a future contract aside for them.",
      },
      {
        type: "h3",
        text: "Thresholds decide how formal the process is",
      },
      {
        type: "p",
        text: "Small purchases below set dollar thresholds can often be bought with a quote or a simplified process. Larger purchases need full competition. Federal thresholds are set in the FAR and adjusted periodically for inflation, and state and local thresholds vary widely. Check current figures on acquisition.gov or the buyer's own procurement rules. For small firms, work that fits under these thresholds is often the most realistic starting point.",
      },
      { type: "h2", text: "Subcontracting to a prime contractor" },
      {
        type: "p",
        text: "Large government IT contracts usually go to a prime contractor, which then brings in specialists. Subcontracting lets a small firm do government work without carrying the full contract, the past performance requirements or the administrative load of a prime.",
      },
      {
        type: "p",
        text: "Typical subcontract scopes for a software firm include UX and interface design, front-end development, a mobile app on top of an existing system, or accessibility remediation. Federal rules also encourage primes to subcontract to small businesses on larger contracts, which is one reason primes look for capable small partners.",
      },
      { type: "h2", text: "Accessibility and security shape the software" },
      {
        type: "p",
        text: "Two requirement areas show up in almost every public sector software project, and both affect design and engineering from day one rather than at the end.",
      },
      {
        type: "ul",
        items: [
          "Accessibility: federal agencies follow Section 508. Under the Department of Justice ADA Title II rule published in April 2024, state and local government web content and mobile apps must meet WCAG 2.1 Level AA. Entities serving 50,000 or more people must comply by April 24, 2026, and smaller entities and special districts by April 26, 2027. Buyers often ask for a VPAT or Accessibility Conformance Report.",
          "Security: expect requirements around encryption, role-based access, audit logging and U.S. data hosting, often with controls mapped to NIST SP 800-53. Some data needs AWS GovCloud or Azure Government. Federal cloud services may also need FedRAMP authorization.",
        ],
      },
      {
        type: "p",
        text: "These requirements overlap heavily with regulated private sector work. The [SBH EHR Portal](/work/sbh-ehr-portal), a behavioral health records platform we built, needed role-based access scoped by organization and facility plus a full audit trail. That is the same kind of control a county case management system needs.",
      },
      { type: "h2", text: "How agencies can make small vendors work" },
      {
        type: "p",
        text: "For agencies reading this, small firms can be a good fit for projects with a clear scope and a direct line to the people using the software. A few practices help both sides:",
      },
      {
        type: "ul",
        items: [
          "Start with a paid discovery phase before a large build, so the full procurement is based on real requirements.",
          "Phase the work so each phase delivers something usable and can be bought separately.",
          "Ask for ownership of source code, documentation and data in the contract, so there is no lock-in.",
          "Publish questions and answers to all bidders, and give small firms enough time to respond.",
        ],
      },
      {
        type: "p",
        text: "For larger systems, our [enterprise software development](/services/enterprise-software-development) approach follows the same pattern: fixed milestones, regular demos and acceptance criteria agreed up front.",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Do I need SAM.gov registration for state or local contracts?" },
      {
        type: "p",
        text: "Not always. SAM.gov is required for federal awards, and some state and local projects require it when they use federal grant money. Most states and cities also have their own vendor registration.",
      },
      { type: "h3", text: "How long does a government procurement take?" },
      {
        type: "p",
        text: "It varies a lot. A small purchase can move in weeks. A full RFP often takes months from publication to award, and budget cycles can add more time.",
      },
      { type: "h3", text: "Is past government experience required?" },
      {
        type: "p",
        text: "Many RFPs ask for past performance, but relevant commercial work often counts. Subcontracting is a common way to build government references.",
      },
      {
        type: "p",
        text: "If your agency has a solicitation, a draft requirement or an accessibility deadline coming up, send it to us. We will tell you whether it fits and how we would approach it. [Contact us](/contact) or use the proposal form on our government page.",
      },
    ],
  },
  {
    slug: "inventory-management-software-build-vs-buy",
    title: "Inventory Management Software: Build vs Buy",
    seoTitle: "Custom Inventory Management Software: Build vs Buy",
    seoDescription:
      "Should you buy off-the-shelf or build custom inventory management software? Costs, trade-offs and the signs that a custom system will pay for itself.",
    excerpt:
      "Off-the-shelf inventory tools work well until your business stops fitting their model. Here is how to tell which side of that line you are on, what custom inventory software costs, and what a hybrid looks like.",
    date: "2027-02-16",
    readMinutes: 6,
    category: "Case notes",
    tags: ["Inventory management", "Build vs buy", "Point of sale", "Multi-tenant SaaS", "Retail software"],
    relatedTech: ["nextjs", "typescript", "supabase", "postgresql"],
    relatedService: "saas-development",
    relatedCase: "stockflow-pro",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "Buy inventory software if your business works the way the product expects: one company, standard stock movements, and a sales channel the tool already integrates with. Build custom inventory management software when the workarounds cost more than the build, usually because you run several companies or locations, have unusual workflows, or plan to sell the system to others.",
      },
      {
        type: "p",
        text: "Most of the businesses that ask us about this already use an off-the-shelf tool, plus a few spreadsheets that fill the gaps. The spreadsheets are the useful clue. They show exactly where the product stops matching the business.",
      },
      { type: "h2", text: "What off-the-shelf tools do well" },
      {
        type: "p",
        text: "Established inventory products have spent years on the basics, and it is hard to beat them on price for a standard business. They usually handle:",
      },
      {
        type: "ul",
        items: [
          "Product catalogs with variants, SKUs and barcodes.",
          "Stock levels per location, low-stock alerts and reorder points.",
          "Purchase orders and receiving.",
          "Integrations with common accounting tools, ecommerce platforms and shipping carriers.",
          "Mobile apps for counting and receiving stock.",
        ],
      },
      {
        type: "p",
        text: "If your needs fit inside that list, buy. A monthly subscription is cheaper than any custom build for a long time, and someone else handles updates, hosting and security.",
      },
      { type: "h2", text: "Signs you have outgrown the product" },
      {
        type: "p",
        text: "The case for building usually shows up as friction that the team has learned to live with. Watch for these patterns:",
      },
      {
        type: "ul",
        items: [
          "You run more than one company and need a separate account and login for each, with no combined view.",
          "Stock transfers between warehouses happen in a spreadsheet, then get keyed into the system by hand.",
          "Staff have more access than they should, because the roles on offer are too coarse.",
          "Your workflow has steps the tool does not model, such as kitting, batch tracking, consignment stock or approval before a purchase order goes out.",
          "Per-user or per-location pricing has grown faster than the business.",
          "You need data the tool will not export, or an integration it does not offer.",
          "You want to offer the system to other businesses as a product.",
        ],
      },
      {
        type: "p",
        text: "One or two of these can usually be solved with a plugin or an integration. When several apply at once, a custom system starts to make financial sense.",
      },
      { type: "h2", text: "Build vs buy side by side" },
      {
        type: "table",
        head: ["Factor", "Buy (off-the-shelf)", "Build (custom)"],
        rows: [
          ["Upfront cost", "Low: setup and data import", "Typically $60k-$150k for a mid-size system, more for a multi-tenant platform"],
          ["Ongoing cost", "Subscription per user, location or order volume", "Roughly 15-20% of the build cost per year, plus hosting"],
          ["Time to start", "Days to weeks", "3-6 months for a mid-size system"],
          ["Fit to workflow", "You adapt to the product", "The product follows your workflow"],
          ["Roles and permissions", "Whatever the vendor offers", "As granular as you need"],
          ["Integrations", "Those the vendor supports", "Any system with an API"],
          ["Ownership", "Vendor owns the product and roadmap", "You own the code and the data"],
        ],
      },
      {
        type: "p",
        text: "These are typical US market ranges, and a real estimate depends on scope. A simple internal stock tracker with one warehouse could sit in the $25k-$60k MVP range. A multi-company platform with point of sale, purchasing and analytics is a mid-size to complex build.",
      },
      { type: "h2", text: "What a custom system looks like in practice" },
      {
        type: "p",
        text: "[StockFlow Pro](/work/stockflow-pro) is an example of where custom made sense. It was built for businesses that run more than one company or store and usually end up with a separate system for each, plus spreadsheets for stock transfers between warehouses. Owners could not see sales, stock and purchasing together, and staff had more access than they needed.",
      },
      {
        type: "p",
        text: "We built it as a multi-tenant SaaS on Next.js and Supabase, with PostgreSQL row-level security keeping each company's data separate. An owner creates a workspace, adds companies and switches between them from the header without logging in again. Inside each company it covers the full stock cycle:",
      },
      {
        type: "ul",
        items: [
          "Product catalog, categories and stock adjustments.",
          "Multiple warehouses and stock transfers between them.",
          "Purchase orders, supplier access and invoice reviews tied to incoming stock.",
          "A point-of-sale checkout with printable invoices and sales returns.",
          "Custom roles built from granular permissions, such as products:read or sales:write, assigned per company.",
          "Sales and inventory analytics, plus an activity log of every change.",
        ],
      },
      {
        type: "p",
        text: "Each of those items exists in some off-the-shelf product. The combination of multi-company workspaces, fine-grained roles and one login is what the market did not offer in a single tool.",
      },
      { type: "h2", text: "What drives the cost of a custom inventory system" },
      {
        type: "p",
        text: "Inventory software looks simple from the outside: products in, products out. The cost sits in the details that make stock numbers trustworthy. These are the items that move an estimate most:",
      },
      {
        type: "ul",
        items: [
          "Number of companies, locations and warehouses, and whether stock moves between them.",
          "Point of sale, including offline checkout, receipt printing, barcode scanners and cash drawer hardware.",
          "Costing method. Average cost, FIFO and batch or serial tracking each change how every stock movement is recorded.",
          "Integrations with accounting, ecommerce storefronts, marketplaces and shipping carriers.",
          "Roles and approvals, such as purchase orders that need sign-off above a set amount.",
          "Reporting depth: a few fixed reports versus custom analytics and exports.",
        ],
      },
      {
        type: "p",
        text: "Integrations and point-of-sale hardware tend to cause the biggest surprises, because they depend on third-party systems you do not control. Test each one with a small prototype early in the build, before the rest of the system depends on it.",
      },
      {
        type: "p",
        text: "Data correctness is the other cost people underestimate. Every stock movement should be recorded as an entry in a ledger rather than as an edit to a quantity field, so you can always explain how a number was reached. That takes more design time up front and saves many hours of reconciliation later.",
      },
      { type: "h2", text: "The hybrid option" },
      {
        type: "p",
        text: "Build vs buy is not always all or nothing. Some businesses keep a commercial tool as the system of record and build around it:",
      },
      {
        type: "ul",
        items: [
          "A custom dashboard that pulls data from several accounts into one view.",
          "A small app for a workflow the product does not support, such as kitting or quality checks, that writes back through the vendor's API.",
          "An integration service that syncs stock between the inventory tool, an online store and accounting.",
        ],
      },
      {
        type: "p",
        text: "A hybrid costs less than a full build and keeps vendor-managed basics in place. The trade-off is dependence on the vendor's API, its rate limits and its pricing. Our [API integration](/services/api-integration) work often starts here before a client decides whether a full build is worth it.",
      },
      { type: "h2", text: "Questions to answer before you decide" },
      {
        type: "ul",
        items: [
          "How many hours a week does your team spend on workarounds, such as spreadsheets, double entry and manual reconciliation? Multiply by a loaded hourly cost.",
          "What will your subscription cost in three years at your expected growth?",
          "Which two or three workflows would change most with a better system?",
          "Do you need to own the data and the code, for example because you plan to sell the software or raise money on it?",
          "Who will own the system after launch, internally or with a partner?",
        ],
      },
      {
        type: "quote",
        text: "The spreadsheets your team keeps next to the inventory system are the best requirements document you have.",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Can a custom system integrate with our accounting software?" },
      {
        type: "p",
        text: "Usually yes. Most accounting and ecommerce platforms have APIs. The work is in mapping your data correctly, such as tax, units and returns, and deciding which system is the source of truth for each field.",
      },
      { type: "h3", text: "How do we move data from our current tool?" },
      {
        type: "p",
        text: "Export products, stock levels, suppliers and open orders, clean them, and import them into the new system during a planned cutover, often over a weekend with a stock count right after.",
      },
      { type: "h3", text: "How long until a custom system pays for itself?" },
      {
        type: "p",
        text: "Compare the build and yearly maintenance with what you pay now in subscriptions, plus the staff time spent on workarounds. If the gap closes within two to three years and the system also removes errors you can name, the case is usually strong. If it takes longer, a hybrid is often the better first step.",
      },
      { type: "h3", text: "Could we sell our custom inventory system later?" },
      {
        type: "p",
        text: "If it is built as multi-tenant SaaS from the start, yes. Adding multi-tenancy to a single-company system later is a large change, so decide early. Our [SaaS development](/services/saas-development) projects make that call in the first weeks. For retail-specific needs, see our [ecommerce and retail](/industries/ecommerce-retail) work.",
      },
      {
        type: "p",
        text: "If your team is running inventory across several tools and spreadsheets, [tell us how it works today](/contact). We will tell you honestly whether buying, building or a hybrid fits best.",
      },
    ],
  },

  {
    slug: "progressive-web-apps-pros-cons-costs",
    title: "Progressive Web Apps: Pros, Cons and Costs",
    seoTitle: "Progressive Web App Development: Pros, Cons and Costs",
    seoDescription:
      "Progressive web app development explained: what PWAs do well, where iOS still limits them, how costs compare with native apps, and when a PWA is the right call.",
    excerpt:
      "A progressive web app gives you one codebase that installs on phones and works offline, without going through app review. Here is where that trade pays off, where it falls short, and what it costs.",
    date: "2027-02-18",
    readMinutes: 6,
    category: "Tech stack",
    tags: ["Progressive web apps", "PWA", "Mobile web", "Offline apps", "App costs"],
    relatedTech: ["react", "nextjs", "typescript", "firebase"],
    relatedService: "web-application-development",
    relatedCase: "spendshift",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "A progressive web app (PWA) is a website built so it can be installed on a phone or desktop, open full screen from an icon, keep working with a poor connection, and on most platforms send push notifications. You build and maintain one web codebase instead of a web app plus separate iOS and Android apps, and you ship updates without waiting for store review.",
      },
      {
        type: "p",
        text: "The catch is that browsers, and Safari on iOS in particular, still give web apps less access to the device than native apps get. Progressive web app development makes sense when your product lives mostly in forms, content, dashboards and checkout. It makes less sense when the app depends on background processing, Bluetooth or deep integration with the phone.",
      },
      { type: "h2", text: "What makes a website a PWA" },
      {
        type: "p",
        text: "There is no separate PWA framework. A PWA is a normal web app, often built with React or Next.js, plus a few additions:",
      },
      {
        type: "ul",
        items: [
          "A web app manifest: a small file with the app name, icons, colors and start URL, which lets browsers offer to install it.",
          "A service worker: a script that runs in the background of the browser, caches files and data, and handles push messages.",
          "HTTPS everywhere, which is required for service workers.",
          "A responsive, touch-friendly interface that feels at home on a phone.",
        ],
      },
      {
        type: "p",
        text: "The hard part is not adding these files. It is designing the offline behavior: what users can see and do without a connection, how changes made offline sync later, and what happens when two devices edit the same record.",
      },
      {
        type: "p",
        text: "A practical pattern is to cache the app shell and recently viewed data, queue form submissions while offline, and show a clear status when the device is offline or a sync is pending. Users forgive limits they can see. They do not forgive losing a form they spent ten minutes filling in.",
      },
      { type: "h2", text: "Where PWAs work well" },
      {
        type: "ul",
        items: [
          "One codebase for every platform. The same app runs in desktop browsers, on Android and on iOS.",
          "No install barrier. People can use the app from a link, then install it once they find it useful.",
          "Instant updates. Every user gets the new version the next time they open it, with no store review and no old versions to support.",
          "Search and sharing. Pages can be indexed by search engines and shared as normal links.",
          "Lower build and maintenance cost than a web app plus two native apps.",
          "Offline support for read-heavy and form-heavy apps, such as field checklists, catalogs and inspection forms.",
        ],
      },
      {
        type: "p",
        text: "[SpendShift](/work/spendshift), a two-minute spending audit we built for an Australian personal finance startup, is a good example of the web-first thinking behind PWAs. It runs in the browser on phones and desktops, needs no sign-up or download, and gets people to a result in a couple of minutes. Asking users to install an app first would have defeated the point.",
      },
      { type: "h2", text: "Where PWAs fall short" },
      {
        type: "p",
        text: "Support has improved a lot, but some gaps remain, and they matter more on iOS than on Android.",
      },
      {
        type: "ul",
        items: [
          "Installation on iOS is manual. Users add the app through the Share menu and Add to Home Screen. There is no install prompt like the one Chrome shows on Android.",
          "Push notifications on iOS only work for web apps added to the home screen, and only on iOS 16.4 and later.",
          "Hardware access is limited. Web Bluetooth, NFC and some sensor APIs are unavailable in Safari. Background location and long-running background tasks are not available to web apps in the way they are to native apps.",
          "Storage can be cleared. Browsers may remove stored data under storage pressure, and Safari can clear data for sites that have not been used for a while unless the app was added to the home screen. Keep the server as the source of truth.",
          "App store presence. A PWA is not in the App Store by default. On Google Play you can publish one using a Trusted Web Activity wrapper, but Apple expects apps in its store to offer more than a repackaged website.",
          "Performance for heavy graphics, video editing or complex animation is still better in native code.",
        ],
      },
      {
        type: "h3",
        text: "Check the device features before you choose",
      },
      {
        type: "p",
        text: "Write down every device feature the product needs in its first year: camera, push, location, payments, biometrics, file access, Bluetooth, background sync. Then test each one in Safari on a real iPhone. That one exercise settles most PWA-versus-native decisions in an afternoon.",
      },
      { type: "h2", text: "What a PWA costs compared with native apps" },
      {
        type: "p",
        text: "The figures below are typical US market ranges, and a real estimate depends on scope. The main saving with a PWA comes from building one client instead of two or three.",
      },
      {
        type: "table",
        head: ["Approach", "What you get", "Typical build range"],
        rows: [
          ["PWA, focused MVP", "One web app that installs on phones and desktops, core flows, simple admin", "$25k-$60k, 8-12 weeks"],
          ["PWA with offline sync and push", "Offline data entry, background sync, notifications, admin panel, integrations", "$60k-$150k, 3-6 months"],
          ["Web app plus cross-platform mobile app", "A web app and one Flutter or React Native app for both stores", "$60k-$150k, 3-6 months"],
          ["Web app plus two native apps", "Separate Swift and Kotlin apps alongside the web app", "Upper end of mid-size, or $150k+ with complex features"],
        ],
      },
      {
        type: "p",
        text: "Ongoing maintenance is roughly 15-20% of the build cost per year in every case. A PWA saves on store submissions and on supporting old app versions, but browser updates still need testing. Offline sync is the single biggest cost driver within PWA projects, so decide early how much of the app truly needs to work offline.",
      },
      { type: "h2", text: "PWA, cross-platform or native?" },
      {
        type: "p",
        text: "A rough way to decide:",
      },
      {
        type: "ul",
        items: [
          "Choose a PWA when most users arrive from search or links, the app is mainly forms, content or dashboards, and fast updates matter more than store presence.",
          "Choose cross-platform (Flutter or React Native) when you need store presence, reliable push on iOS, or device features the web does not offer, but want one codebase. Our [Flutter vs React Native](/insights/flutter-vs-react-native) comparison covers that choice.",
          "Choose native when the app depends on heavy graphics, background work, or the newest platform features on day one.",
        ],
      },
      {
        type: "p",
        text: "Many products do well starting as a PWA and adding a store app later, once there is proof that users want to install something. Because the backend and API stay the same, that second step reuses most of the work. You can see the frameworks we work with on our [technologies](/technologies) page, including [Next.js](/technologies/nextjs) for web apps that need fast pages and good SEO.",
      },
      {
        type: "quote",
        text: "Test every device feature you need on a real iPhone before you commit to a PWA. The answer is usually clear within an afternoon.",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Can a PWA take payments?" },
      {
        type: "p",
        text: "Yes. Card payments through providers such as Stripe work as they do on any website, and many browsers support Apple Pay and Google Pay on the web. Digital goods sold inside a PWA are not subject to app store billing rules, because the app is not distributed through the store.",
      },
      { type: "h3", text: "Will a PWA work offline on iPhone?" },
      {
        type: "p",
        text: "Yes, service workers and offline caching work in Safari. Plan for the browser clearing stored data in some cases, and sync anything important to the server as soon as there is a connection.",
      },
      { type: "h3", text: "Do PWAs show up in search results?" },
      {
        type: "p",
        text: "Yes. A PWA is a website, so its public pages can be indexed like any other. That is a real advantage over a store app for products where people search before they sign up. Pages behind a login are not indexed, just as with any web app.",
      },
      { type: "h3", text: "Can we turn a PWA into a store app later?" },
      {
        type: "p",
        text: "Yes. On Android you can wrap it for Google Play. For the App Store, most teams build a cross-platform app that reuses the same backend and API, which is far less work than starting over.",
      },
      {
        type: "p",
        text: "If you are deciding between a PWA and a store app, our [web application development](/services/web-application-development) team can test your must-have features on real devices and give you a scoped estimate for each option. [Contact us](/contact) with a short description of the product.",
      },
    ],
  },
  {
    slug: "wordpress-vs-headless-cms",
    title: "WordPress vs Headless CMS for Business Sites",
    seoTitle: "Headless CMS vs WordPress for Business Websites",
    seoDescription:
      "Headless CMS vs WordPress for a business site: how each works, costs, performance, security, editing experience, and which one fits your team and content.",
    excerpt:
      "WordPress runs a large share of business websites for good reasons, and headless setups solve problems WordPress was never built for. Here is how to tell which one your site needs.",
    date: "2027-02-23",
    readMinutes: 6,
    category: "Tech stack",
    tags: ["WordPress", "Headless CMS", "Business websites", "Next.js", "Content management"],
    relatedTech: ["wordpress", "strapi", "nextjs", "react"],
    relatedService: "web-application-development",
    relatedCase: "flubr",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "Pick WordPress if your website is mainly pages and posts, your marketing team wants to build and change pages without a developer, and your budget is modest. Pick a headless CMS when the same content has to feed a website and an app, when the site is tightly connected to a product with its own login, or when page speed and front-end control justify a higher build cost.",
      },
      {
        type: "p",
        text: "Neither is better in general. They put the complexity in different places. WordPress keeps everything in one system that non-developers can run. A headless setup splits content from presentation, which gives developers more control and editors a cleaner content model, at the cost of a second system to build and host.",
      },
      { type: "h2", text: "How each approach works" },
      {
        type: "p",
        text: "Traditional WordPress stores your content in a database and renders pages with a PHP theme on the same server. Editors write in the block editor, pick a template and publish. Plugins add forms, SEO, ecommerce, translations and almost anything else.",
      },
      {
        type: "p",
        text: "A headless CMS stores and edits content but does not render pages. The front end is a separate application, often built with Next.js and React, that requests content through an API and builds the pages. Strapi, Sanity, Contentful and Payload are common choices. WordPress itself can also run headless, with its REST or GraphQL API feeding a separate front end.",
      },
      { type: "h2", text: "Side-by-side comparison" },
      {
        type: "table",
        head: ["Factor", "WordPress (traditional)", "Headless CMS"],
        rows: [
          ["Editing experience", "Visual page building, live preview, familiar to most marketers", "Structured fields and content types; preview needs extra setup"],
          ["Who changes layouts", "Editors, within the theme and block options", "Usually developers, unless page-building blocks are designed in"],
          ["Performance", "Good with caching and a careful theme; plugins can slow it down", "Very fast when pages are pre-rendered and served from a CDN"],
          ["Security upkeep", "Core, theme and plugin updates are frequent and necessary", "Smaller public attack surface; the CMS can sit behind a login"],
          ["Multiple channels", "Built for one website", "One content source for web, mobile apps and other screens"],
          ["Hosting", "One server or managed WordPress host", "A CMS host plus front-end hosting"],
          ["Build cost", "Lower; themes and plugins cover a lot", "Higher; the front end is custom code"],
          ["Developer pool", "Very large", "Smaller, and needs JavaScript framework skills"],
        ],
      },
      { type: "h2", text: "When WordPress is the right call" },
      {
        type: "ul",
        items: [
          "A marketing site, blog or resource center where editors publish several times a week.",
          "A team that wants to create landing pages without opening a ticket.",
          "A limited budget, where a good theme and a handful of well-chosen plugins cover the requirements.",
          "A need for a specific plugin ecosystem, such as membership, events or multilingual content, that would be expensive to rebuild.",
        ],
      },
      {
        type: "p",
        text: "The main WordPress risks are plugin sprawl and skipped updates. A site with forty plugins, several of them abandoned, becomes slow and fragile. Keep the plugin list short, choose actively maintained ones, and put updates on a schedule. See our [WordPress](/technologies/wordpress) page for how we set these sites up.",
      },
      { type: "h2", text: "When a headless CMS earns its cost" },
      {
        type: "ul",
        items: [
          "The same content appears on a website and in a mobile app, such as product information, help articles or store locations.",
          "The marketing site and the product share a codebase, design system or login, as is common for SaaS companies.",
          "Page speed matters enough to justify a custom front end, for example for a large content site competing in search.",
          "Content is highly structured, like a catalog, directory or knowledge base, where fields and relationships matter more than page layout.",
          "Your security team wants the editing system off the public internet.",
        ],
      },
      {
        type: "p",
        text: "Platforms like [Flubr](/work/flubr), an influencer marketing web app with separate experiences for brands, influencers and admins, show the kind of product where content and application blur together. In projects like that, the public pages often sit in the same Next.js codebase as the app, and a headless CMS lets the marketing team edit their pages without touching application code. [Strapi](/technologies/strapi) is a common choice when the client wants to self-host the CMS.",
      },
      {
        type: "p",
        text: "Plan editor preview from the start. Editors expect to see a page before it goes live, and in a headless setup preview has to be built on purpose: a draft mode in the front end that fetches unpublished content. Teams that skip it end up publishing pages just to check them.",
      },
      { type: "h2", text: "Costs to expect" },
      {
        type: "p",
        text: "A business site is usually smaller than the app projects in our other cost guides, so the useful comparison is relative rather than absolute.",
      },
      {
        type: "ul",
        items: [
          "Build: a headless site usually costs more than a WordPress site of the same size, because the front end, preview and page-building blocks are custom work.",
          "Hosting: WordPress needs one good managed host. Headless needs a CMS (self-hosted or SaaS, which may charge per seat or per content volume) plus front-end hosting.",
          "Maintenance: WordPress needs frequent plugin and core updates. Headless needs framework and dependency updates, usually less often but by a developer. Either way, budget roughly 15-20% of the build cost per year.",
          "Content changes: on WordPress, editors handle most changes. On headless, new page types or layouts usually need developer time.",
        ],
      },
      {
        type: "p",
        text: "Hourly rates for that work range from about $120-$200 for US onshore teams to $25-$60 offshore, so who maintains the site affects the yearly cost as much as which platform you choose.",
      },
      { type: "h2", text: "Questions to settle before you choose" },
      {
        type: "p",
        text: "Before comparing platforms, answer these with the people who will run the site:",
      },
      {
        type: "ul",
        items: [
          "Who publishes content, how often, and how technical are they?",
          "Does any content need to appear outside the website, such as in an app, a kiosk or a partner site?",
          "How many page templates do you need, and how often will new ones be designed?",
          "Which integrations matter: CRM, marketing automation, search, ecommerce, memberships?",
          "Who will update and monitor the site after launch, and what is their budget?",
          "How much traffic do you expect from search, and how competitive is your market?",
        ],
      },
      {
        type: "p",
        text: "If the answers point to a busy marketing team, mostly pages and a single website, WordPress is the practical choice. If they point to structured content, several channels and a development team that will be around after launch, headless is worth the extra build cost. Mixed answers are common, and that is where headless WordPress or a lighter headless setup with a few flexible page blocks fits.",
      },
      { type: "h2", text: "The middle ground: headless WordPress" },
      {
        type: "p",
        text: "You can keep WordPress as the editing tool and build the front end in Next.js. Editors keep the interface they know, and the public site gets the speed and control of a custom front end. The trade-off is that many WordPress plugins that change the front end, such as page builders, form plugins and some SEO features, no longer work as they did, so those features have to be rebuilt in the front end.",
      },
      {
        type: "p",
        text: "This option suits teams with years of WordPress content and trained editors who need a faster front end. It suits a new site less, since a purpose-built headless CMS usually gives editors a cleaner structure from the start.",
      },
      {
        type: "quote",
        text: "Choose the CMS your editors will actually use every week. A beautiful architecture nobody publishes with is a failed project.",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Is headless better for SEO?" },
      {
        type: "p",
        text: "Not automatically. Search engines care about content, speed, structure and metadata. A well-built WordPress site can rank as well as a headless one. Headless makes very fast pages easier to achieve, which helps, but only if the metadata and structure are handled properly.",
      },
      { type: "h3", text: "Can we move from WordPress to headless later?" },
      {
        type: "p",
        text: "Yes. Content can be exported and migrated, or WordPress can stay as the CMS behind a new front end. Plan redirects carefully so existing URLs keep their search rankings.",
      },
      { type: "h3", text: "Which is more secure?" },
      {
        type: "p",
        text: "Both can be secure. Most WordPress incidents come from outdated plugins and themes, so the issue is upkeep more than the platform. Headless reduces what is exposed publicly, but the CMS and API still need updates and access control.",
      },
      {
        type: "p",
        text: "Compare the options on our [technologies](/technologies) page, or ask our [web development](/services/web-application-development) team which fits your site and editors. [Get in touch](/contact) with a link to your current site and what you want to change.",
      },
    ],
  },
  {
    slug: "software-project-estimates",
    title: "Software Project Estimates: Why Quotes Differ So Much",
    seoTitle: "Software Development Estimates: Why Quotes Differ",
    seoDescription:
      "Why a software development estimate can range from $30k to $300k for the same idea: scope assumptions, rates, risk, pricing models and how to compare quotes.",
    excerpt:
      "Three agencies, one brief, three very different numbers. Here is why software quotes vary so widely, what each number usually assumes, and how to compare them fairly before you sign.",
    date: "2027-02-25",
    readMinutes: 6,
    category: "Process",
    tags: ["Software estimates", "Project scoping", "Pricing models", "Hiring an agency", "Budgeting"],
    relatedTech: ["nextjs", "nodejs", "postgresql", "react"],
    relatedService: "mvp-development",
    relatedCase: "project-management-tool",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "Software quotes for the same idea often differ by a factor of three or more, and usually nobody is lying. Each team is estimating a different product. One quote assumes a simple admin panel and no tests. Another includes design, automated testing, a staging environment and three months of support. The hourly rate behind each one can also differ fourfold depending on where the team is.",
      },
      {
        type: "p",
        text: "The way to compare quotes is to make the assumptions visible. Below is what drives a software development estimate, why the numbers spread, and the questions that turn three incomparable figures into a fair comparison.",
      },
      { type: "h2", text: "A brief is not a scope" },
      {
        type: "p",
        text: "A two-page brief leaves hundreds of decisions open. Take one line, such as users can sign up and manage their team. It could mean email and password with a single role. It could also mean social login, invitations, three roles with custom permissions, single sign-on for enterprise customers and an audit log. The first is a few days of work. The second is several weeks.",
      },
      {
        type: "p",
        text: "Payments, notifications and reporting have the same problem. Send receipts could be one email template, or it could be branded PDFs, tax handling for several regions and a customer billing portal.",
      },
      {
        type: "p",
        text: "Every agency fills those gaps with its own assumptions. Cautious teams assume the larger version and quote high. Teams that want the deal assume the smaller version and quote low, then raise the price through change requests later. Neither is visible from the headline number.",
      },
      { type: "h2", text: "Five reasons quotes differ" },
      {
        type: "h3",
        text: "1. Hourly rates and location",
      },
      {
        type: "p",
        text: "Typical rates are $120-$200 an hour for US onshore teams, $50-$90 for nearshore teams in Latin America, and $25-$60 for offshore teams, with Eastern Europe varying widely. The same 600 hours of work can be priced anywhere from about $15,000 to $120,000 on rate alone.",
      },
      {
        type: "h3",
        text: "2. What is included",
      },
      {
        type: "p",
        text: "UX and UI design, project management, QA, automated tests, DevOps setup, app store submission, documentation and post-launch support are each sometimes included and sometimes not. Missing items still cost money later, either from the same vendor or from someone else.",
      },
      {
        type: "h3",
        text: "3. Quality assumptions",
      },
      {
        type: "p",
        text: "Code with automated tests, code review and monitoring takes longer to write and far less time to maintain. A quote without them is cheaper to build and more expensive to own.",
      },
      {
        type: "h3",
        text: "4. Risk buffers",
      },
      {
        type: "p",
        text: "Fixed-price quotes include a margin for the unknowns the vendor is taking on. The vaguer the brief, the larger that margin should be. A fixed price that seems low for a vague brief usually means the vendor plans to define scope narrowly.",
      },
      {
        type: "h3",
        text: "5. Team experience with your type of product",
      },
      {
        type: "p",
        text: "A team that has built subscription billing, multi-tenancy or real-time chat before knows where the hard parts are and estimates them properly. A team doing it for the first time either pads heavily or misses them.",
      },
      { type: "h2", text: "What a realistic range looks like" },
      {
        type: "p",
        text: "For context, these are the typical US market ranges we use across our cost guides. A real estimate depends on scope, and our [SaaS MVP cost guide](/insights/saas-mvp-cost) breaks one category down in more detail.",
      },
      {
        type: "table",
        head: ["Project type", "Typical range", "Typical timeline"],
        rows: [
          ["Focused MVP: one platform, core flows, simple admin", "$25k-$60k", "8-12 weeks"],
          ["Mid-size product: web and mobile, integrations, admin panel", "$60k-$150k", "3-6 months"],
          ["Complex platform: multi-tenant SaaS, compliance, real-time, many integrations", "$150k-$400k+", "6-12 months"],
          ["Ongoing maintenance", "Roughly 15-20% of build cost per year", "Ongoing"],
        ],
      },
      {
        type: "p",
        text: "If one quote falls well below the range for your project type, look for what it leaves out. If one sits far above, ask what risk or scope it is pricing in that the others are not.",
      },
      { type: "h2", text: "Fixed price, time and materials, or phased" },
      {
        type: "table",
        head: ["Model", "How it works", "Good for", "Watch out for"],
        rows: [
          ["Fixed price", "One price for a defined scope", "Well-specified projects and tight budgets", "Change requests for anything not written down"],
          ["Time and materials", "You pay for hours actually worked", "Evolving products and ongoing work", "Needs a budget cap and regular reporting"],
          ["Phased", "A paid discovery, then a fixed or capped price per phase", "New products with open questions", "Requires decisions at each phase gate"],
        ],
      },
      {
        type: "p",
        text: "For new products we usually recommend the phased model. A short discovery produces user flows, wireframes and a feature list with estimates, and the build quote that follows is based on decisions rather than guesses. You can read how that works in our [process](/process).",
      },
      { type: "h2", text: "What goes into a careful estimate" },
      {
        type: "p",
        text: "A useful estimate is built from the bottom up rather than guessed from the size of the idea. When we estimate a product, the work usually goes like this:",
      },
      {
        type: "ul",
        items: [
          "List every user role and the screens each one needs.",
          "Break each screen into user stories small enough to estimate in hours or days.",
          "Add the work that is not a screen: authentication, roles, notifications, integrations, admin tools, data migration, infrastructure and deployment.",
          "Add design, QA, project management and release work as explicit lines.",
          "Give a range for each item, wider where the requirement is still unclear, and note the assumption behind it.",
          "Mark the riskiest items, such as an unfamiliar third-party API, and suggest a small spike to test them early.",
        ],
      },
      {
        type: "p",
        text: "The output is a document you can argue with. If a line looks expensive, you can cut it, simplify it or move it to a later phase, and see the effect on the total straight away. That is far more useful than a single figure at the bottom of an email.",
      },
      { type: "h2", text: "How to compare quotes fairly" },
      {
        type: "p",
        text: "Send every vendor the same questions and put the answers in one spreadsheet:",
      },
      {
        type: "ul",
        items: [
          "Which features are included, broken down by screen or user story, with hours or cost per item?",
          "Is design included, and how many rounds of revisions?",
          "What testing is included: manual QA, automated tests, or both?",
          "Who owns the source code, cloud accounts and store accounts at the end?",
          "What happens when scope changes, and how are changes priced?",
          "How often will we see working software?",
          "What does support cost after launch?",
          "Who exactly will work on the project, and where are they based?",
        ],
      },
      {
        type: "p",
        text: "A vendor who answers these clearly is usually a vendor who has thought about your project properly. A vendor who cannot break the number down probably has not.",
      },
      { type: "h2", text: "An example of scope hiding in a brief" },
      {
        type: "p",
        text: "Our [project management tool](/work/project-management-tool) case study shows how much one sentence can contain. A brief such as a project management app for teams turned into workspaces, tasks and subtasks with several views, a built-in timer and timesheets, employee analytics, tiered subscription plans with Stripe checkout, an apps center for add-on modules, and white-label branding with role-based permissions.",
      },
      {
        type: "p",
        text: "A vendor quoting only tasks and projects would come in far lower than one quoting the full list. Both would be honest estimates of different products. Writing the full list down before asking for quotes is the fastest way to get numbers you can compare.",
      },
      {
        type: "quote",
        text: "When two quotes are far apart, compare the assumptions before you compare the prices.",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "Why won't an agency give a price from a short call?" },
      {
        type: "p",
        text: "A ballpark range is reasonable after a short call. A firm price is not, because the assumptions would be guesses. A paid discovery phase is how you turn a range into a number you can hold the vendor to.",
      },
      { type: "h3", text: "Should I pick the lowest quote?" },
      {
        type: "p",
        text: "Only if it includes the same scope, quality and support as the others. Compare total cost over the first two years, including maintenance and likely change requests.",
      },
      { type: "h3", text: "Why do estimates grow during a project?" },
      {
        type: "p",
        text: "Mostly because decisions change scope: a new role, an extra integration, a report someone asked for after seeing a demo. Track each change against the original estimate so the growth is visible and agreed before it shows up on an invoice.",
      },
      { type: "h3", text: "How accurate are estimates usually?" },
      {
        type: "p",
        text: "Estimates get more accurate as decisions get made. Early ranges are wide by nature. Expect them to narrow after discovery and again after the first few sprints.",
      },
      {
        type: "p",
        text: "If you have quotes that do not line up, or you want an estimate based on clear assumptions, our [MVP development](/services/mvp-development) team can scope your product feature by feature. [Send us your brief](/contact) and we will reply with a range and the assumptions behind it.",
      },
    ],
  },
  {
    slug: "app-launch-checklist",
    title: "App Launch Checklist: The Last 30 Days",
    seoTitle: "App Launch Checklist: The Last 30 Days Before Release",
    seoDescription:
      "An app launch checklist for the final 30 days: store accounts, testing, privacy labels, review prep, monitoring, analytics and what to do on launch day.",
    excerpt:
      "The last month before launch is where small oversights turn into rejected builds and one-star reviews. This week-by-week checklist covers the stores, testing, privacy, monitoring and launch day itself.",
    date: "2027-03-02",
    readMinutes: 6,
    category: "Process",
    tags: ["App launch", "App Store", "Google Play", "QA testing", "Release planning"],
    relatedTech: ["swift", "kotlin", "react-native", "firebase"],
    relatedService: "mobile-app-development",
    relatedCase: "printgraphi",
    author: "red-hive-team",
    body: [
      {
        type: "p",
        text: "Thirty days before launch, the app should be feature complete. Use the final month for testing, store preparation, monitoring and a launch plan. New features wait for version 1.1. Most launch delays we see come from store accounts, review rejections and last-minute privacy paperwork, all of which can be handled early.",
      },
      {
        type: "p",
        text: "Use this app launch checklist week by week. It assumes an iOS and Android app with a backend, but most items apply to a web app too.",
      },
      { type: "h2", text: "Before the 30 days start" },
      {
        type: "p",
        text: "This checklist assumes a few things are already in place. If they are not, the 30-day clock should not start yet.",
      },
      {
        type: "ul",
        items: [
          "All features for version 1.0 are built and have passed basic testing on staging.",
          "The backend runs on the infrastructure it will use in production, not on a developer's personal account.",
          "You know who will approve the final build, the store listing and the launch announcement.",
          "There is a budget and a team for the first few months after launch.",
        ],
      },
      {
        type: "p",
        text: "If any of these are missing, add two or three weeks to the plan. Moving a launch date on day 25 costs far less than releasing an app nobody can support.",
      },
      { type: "h2", text: "Days 30-22: accounts, access and feature freeze" },
      {
        type: "ul",
        items: [
          "Freeze features. Anything not done now goes on the list for version 1.1.",
          "Confirm the Apple Developer Program and Google Play Console accounts are in your company's name, not the developer's. Organization accounts need a D-U-N-S number for Apple, which can take time to obtain.",
          "Check Google Play's testing requirement. New personal developer accounts must run a closed test with a minimum number of testers for a set period before they can publish to production. Check the current rules in the Play Console help.",
          "Make sure your team owns the cloud, domain, email, analytics and payment accounts, and that the development team has access rather than ownership.",
          "Set up production infrastructure separately from staging, with its own database, keys and environment variables.",
          "Replace test keys for maps, payments and push notifications with production keys, and restrict each key to your app.",
          "Write down the release version numbers and build process so anyone on the team can produce a release build.",
        ],
      },
      { type: "h2", text: "Days 21-15: testing on real devices" },
      {
        type: "p",
        text: "Simulators miss things. Test on real phones, including an older, slower device and a small screen.",
      },
      {
        type: "ul",
        items: [
          "Distribute beta builds through TestFlight on iOS and internal or closed testing tracks on Google Play.",
          "Run the main flows end to end: sign-up, login, password reset, the core action of the app, payments and account deletion.",
          "Test poor connections, airplane mode, interrupted payments and the app being killed mid-task.",
          "Check push notifications on both platforms, including what happens when a user taps one with the app closed.",
          "Test with large text sizes, VoiceOver and TalkBack. Accessibility problems are easier to fix now than after reviews mention them.",
          "Check that deep links and universal links open the right screen from email, SMS and the web.",
          "Load test the backend with realistic traffic, especially if launch includes press or a paid campaign.",
        ],
      },
      {
        type: "h3",
        text: "Two-sided apps need both sides tested together",
      },
      {
        type: "p",
        text: "Marketplaces add a step. In [Printgraphi](/work/printgraphi), customers order and design prints on the web while print shops accept, manage and deliver those jobs from an Android seller app. Testing either side alone misses the hand-offs. Run full scenarios across both: a customer places an order, a seller accepts it, the status updates, and both sides receive the right notifications.",
      },
      { type: "h2", text: "Days 14-8: store listings and privacy" },
      {
        type: "p",
        text: "Store listings and privacy forms take longer than most teams expect, and inaccurate answers are a common reason for rejection.",
      },
      {
        type: "ul",
        items: [
          "Prepare screenshots for each required device size, an app icon, a short and long description, keywords, a support URL and a marketing URL.",
          "Publish a privacy policy at a public URL and link it in both stores and inside the app.",
          "Complete Apple's App Privacy details and Google Play's Data safety form. List data collected by third-party SDKs too, such as analytics, crash reporting and ads.",
          "If users can create an account, they must be able to delete it. Apple requires account deletion inside the app, and Google Play requires a way to request deletion, including from the web.",
          "Set the age rating questionnaires honestly.",
          "Prepare a demo account and clear notes for app reviewers, especially if features sit behind a login, a subscription or a physical location.",
          "If you sell digital content or subscriptions, set up in-app purchases and check how store billing rules apply to your product.",
        ],
      },
      { type: "h3", text: "Common reasons apps get rejected" },
      {
        type: "ul",
        items: [
          "Crashes or broken links found during review.",
          "A login wall with no demo account provided.",
          "Privacy details that do not match what the app or its SDKs actually collect.",
          "Placeholder text, test content or features marked as coming soon.",
          "Digital purchases that bypass the store's billing rules where those rules apply.",
          "No way to delete an account.",
        ],
      },
      {
        type: "p",
        text: "Almost all of these are avoidable with a final pass by someone who did not build the app. Give them the store listing, the reviewer notes and a fresh install, and ask them to try to break it.",
      },
      {
        type: "p",
        text: "Read Apple's [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) and the Google Play [Developer Policy Center](https://play.google.com/about/developer-content-policy/) before you submit. Both are long, but the sections on privacy, payments and user-generated content cause most rejections.",
      },
      { type: "h2", text: "Days 7-3: submit, monitor and prepare support" },
      {
        type: "ul",
        items: [
          "Submit for review at least a week before your target date. Apple review is often quick, but a rejection and resubmission can add days.",
          "Use a manual or phased release so an approved build does not go live before you are ready.",
          "Turn on crash reporting, error tracking and uptime alerts for the release build and production backend, and route alerts to someone who will act on them.",
          "Confirm analytics events fire in production for sign-up, the core action and purchases. You cannot measure launch success without them.",
          "Set up a support inbox and write replies for the questions you expect, such as login problems, refunds and how to delete an account.",
          "Prepare a rollback plan for the backend and know how to pause a phased release.",
          "Write the launch announcement, email and social posts, and get them approved.",
        ],
      },
      {
        type: "p",
        text: "Test the release build itself, not just the last staging build. Signing, environment settings and build flags differ, and a release build pointing at the staging API is a common and avoidable mistake.",
      },
      { type: "h2", text: "Launch day and the week after" },
      {
        type: "ul",
        items: [
          "Release in the morning on a weekday, when the team is available to respond. Avoid Fridays and the day before a holiday.",
          "Download the app from the store yourself on both platforms and complete sign-up as a new user.",
          "Watch crash rates, error logs, server load and sign-up numbers every few hours for the first two days.",
          "Reply to every early store review, especially the negative ones. Early reviews shape the ratings new users see.",
          "Keep a hotfix build ready. Fix critical issues first and batch the rest into a planned update.",
          "After a week, compare actual numbers against what you expected and decide what goes into version 1.1.",
        ],
      },
      {
        type: "quote",
        text: "Submit a week early. The best launch day is the one where you press release on a build that was approved days ago.",
      },
      { type: "h2", text: "Common questions" },
      { type: "h3", text: "How long does app store review take?" },
      {
        type: "p",
        text: "Apple reviews many submissions within a day or two, and Google Play review times vary, with new accounts sometimes taking longer. Neither is guaranteed, so plan for at least one rejection and resubmission.",
      },
      { type: "h3", text: "Should we launch on both platforms at once?" },
      {
        type: "p",
        text: "If the app was built for both, usually yes, but a staggered launch is fine when one platform is clearly more important to your users. A phased release on each platform limits the damage from any bug you missed.",
      },
      { type: "h3", text: "What should happen after launch?" },
      {
        type: "p",
        text: "Plan the first update before launch. Most apps need a fix release within the first two weeks, and a maintenance plan for OS updates and store requirements from then on.",
      },
      {
        type: "p",
        text: "If you are close to launch and want a second pair of eyes on your release plan, or you need a team to take an app through the stores, our [mobile app development](/services/mobile-app-development) team can help. [Contact us](/contact) with your target date and where the app stands today.",
      },
    ],
  },
];
