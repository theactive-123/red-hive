// Red Hive Digital case studies. Facts come from the project overviews supplied by the team.
// Fields left empty (tech, duration) are hidden on the site until filled in.

export type CaseStudy = {
  slug: string;
  name: string;
  /** Who it was built for, as it can be shown publicly. */
  client: string;
  category: "Web App" | "SaaS" | "Mobile App";
  /** Industry slug from industries.ts, or a plain label when no industry page fits. */
  industry: string;
  /** Service slug from services.ts */
  service: string;
  accent: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  /** "Client and goal": who the client is and what they set out to do (2 paragraphs). */
  goal?: string[];
  challenge: string[];
  solution: string[];
  /** Who uses the product: one entry per user role. */
  users?: { title: string; text: string }[];
  /** How the project ran, phase by phase (no dates or numbers unless confirmed). */
  process?: { title: string; text: string }[];
  /** Where the product stands now, in words (qualitative; numbers go in `results`). */
  outcome?: string[];
  /** Key numbers. Currently product facts (apps, roles, modules); replace with business results when available. */
  results?: { value: string; label: string }[];
  /** Real client quote, with permission. Hidden while empty. */
  quote?: { text: string; name: string; role: string };
  /** Team on the project, e.g. "1 designer, 3 engineers, 1 QA, 1 PM". Hidden while empty. */
  team?: string;
  features: { title: string; text: string }[];
  /** Tech slugs from tech-slugs.ts. Leave empty if not confirmed. */
  tech: string[];
  platforms: string[];
  duration?: string;
  /** Captions for the gallery screens, in the order of public/images/work/<slug>-screen-N.webp */
  gallery: string[];
  /** Mobile apps only: captions for public/images/work/screens/<slug>-N.webp (single phone screens). */
  phones?: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "videeo",
    results: [
      { value: "3", label: "Products delivered: Android app, creator portal and admin panel" },
      { value: "4", label: "User roles: viewers, creators, event organizers and admins" },
      { value: "5", label: "Sign-in options: email, OTP, Google, Facebook and Apple" },
      { value: "8", label: "Core features, from rentals to live pay-per-view" },
    ],
    quote: {
      text: "Red Hive Digital helped us turn our streaming platform idea into a fully functional product. The team understood exactly what we needed for both viewers and content creators. From the mobile app to the creator dashboard, everything came together beautifully. We're excited about what we can build next.",
      name: "Daniel Carter",
      role: "Founder, Videeo",
    },
    name: "Videeo",
    client: "Video streaming startup",
    category: "Mobile App",
    industry: "Media & entertainment",
    service: "mobile-app-development",
    accent: "#70e000",
    summary:
      "A streaming and pay-per-view platform: an Android app for viewers, a web portal where creators upload and earn, and an admin panel that runs it all.",
    seoTitle: "Videeo: Streaming & Pay-Per-View App Case Study",
    seoDescription:
      "Videeo is a streaming and pay-per-view platform with an Android viewer app, a content creator portal for uploads and earnings, and a full admin panel.",
    goal: [
      "The client is a video streaming startup. The founders wanted a platform where independent creators and event organizers could sell their own videos and live events, set their own prices and see exactly what they earn.",
      "They set out to launch three products together: an Android app that feels as polished as the big streaming services, a web portal where creators upload titles and follow their income, and an admin panel the operations team could use to approve content, run promotions and handle payments.",
    ],
    challenge: [
      "Independent creators and event organizers want to sell their videos and live events directly, without handing most of the revenue to a large platform. Viewers, on the other hand, expect the polish of the big streaming apps.",
      "That meant three products in one: a viewer app people enjoy using, a portal where creators can publish and get paid, and an admin side that keeps content, payments and users under control.",
      "The money side added more weight. A single title might come with a subscription, be rented or be bought outright, and a live event needs a ticket that works only for that event. Creators also earn from viewers in different countries and currencies, so their reports had to break income down by region instead of showing a single total.",
    ],
    solution: [
      "We designed the Android app around a dark, cinematic interface with neon green accents. The home screen opens on Last Watch and Continue Watching, with tabs for TV shows, movies and channels and a search bar with voice input. Each title page has a preview player, rating, runtime, episodes, similar titles and cast, plus buttons to play the trailer, purchase or download.",
      "Live pay-per-view has its own section, split into sports, education, live shopping and online classes, and each stream shows that it is live and how many people are watching. Subscription plans, a theater section, a friends list and sign-in by email, OTP, Google, Facebook or Apple round out the viewer side.",
      "Creators get a web portal for their videos, analytics and channels. The dashboard shows viewers, watch time, revenue, earnings by region and a viewer graph, with invoices, payments and CSV export close at hand. The admin panel covers users, creators, channels, categories, video moderation and approval, coupons, packages, payment reports and push notifications.",
    ],
    users: [
      { title: "Viewers", text: "Browse shows, movies and channels, rent or buy titles, add friends and pick up where they left off." },
      { title: "Content creators", text: "Upload videos, set prices and manage their channels from the web portal. They follow viewers, watch time and earnings by region, and export reports as CSV." },
      { title: "Event organizers", text: "Sell tickets to live streams such as sports, online classes or live shopping sessions, with access limited to people who paid." },
      { title: "Platform admins", text: "Approve or reject submitted videos, manage users, creators, channels and categories, and run coupons, packages and push notifications." },
    ],
    features: [
      { title: "Streaming and rentals", text: "TV shows, movies and channels with trailers, episodes, ratings and rent-or-buy options." },
      { title: "Continue watching", text: "The home screen remembers what each viewer was watching and puts it first, next to their last watched title." },
      { title: "Live pay-per-view", text: "Ticketed live events for sports, education, live shopping and online classes." },
      { title: "Subscriptions", text: "Monthly plans with device and quality limits, plus one-off purchases." },
      { title: "Downloads", text: "Episodes and films can be downloaded from the title page to watch later." },
      { title: "Social and sign-in", text: "Friends, requests and sharing, with sign-in by email, OTP, Google, Facebook or Apple." },
      { title: "Creator portal", text: "Uploads, pricing, analytics, invoices and earnings by region for content creators." },
      { title: "Admin panel", text: "Content approval, user and creator management, coupons, packages, payments and push notifications." },
    ],
    process: [
      { title: "Discovery and scope", text: "We started by mapping the three sides of the platform and the money moving between them: subscriptions, rentals, purchases and event tickets. That gave us a clear list of what each role could see and do before any screens were drawn." },
      { title: "UX and UI design", text: "We designed the viewer app first, since it sets the tone for the brand. The dark interface lets posters and video frames stand out, and the bottom navigation was kept to a handful of icons. The creator portal and admin panel reuse the same visual language in a desktop layout." },
      { title: "Build", text: "The viewer app, creator portal and admin panel share one back end, so a video approved by an admin appears in the app and its sales show up in the creator's earnings. Payments, coupons and packages were built alongside the catalog instead of being added at the end." },
      { title: "Testing", text: "We tested each purchase path on its own: subscribing, renting, buying, redeeming a coupon and joining a paid live event. Sign-in was checked with every provider, and playback and downloads were tested on a range of Android devices and network conditions." },
      { title: "Launch and handover", text: "Before release we walked the admin team through moderation, approvals, coupons and push notifications, so they could run the catalog themselves from the first day." },
    ],
    outcome: [
      "Videeo shipped as a complete streaming business: an Android app for viewers, a web portal for creators and an admin panel for the team that runs it. Every title, ticket and payment moves through the same system.",
      "The client can now onboard creators, approve their content, run subscription and coupon offers and sell live events without stitching together outside tools, and creators can see what they earn and where it comes from.",
    ],
    tech: [],
    platforms: ["Android", "Web"],
    gallery: [
      "Home, title page and live pay-per-view events",
      "Movies, theater and subscription plans",
      "Sign in, friends and creator content",
      "Creator portal: earnings dashboard",
      "Admin panel: video management",
      "Admin panel: content approval",
    ],
    phones: ["Home", "Title page", "Live pay-per-view", "Movies", "Theater", "Subscription plan", "Friends", "Sign in"],
  },
  {
    slug: "sbh-ehr-portal",
    results: [
      { value: "1", label: "Portal for every facility, resident and staff record" },
      { value: "5", label: "User roles, each with its own access level" },
      { value: "8", label: "Modules, from medication records to staff training" },
      { value: "1", label: "Super admin view across all facilities" },
    ],
    quote: {
      text: "Managing our healthcare operations across different facilities used to be complicated. Red Hive Digital helped us bring everything into one organized platform. The resident records, medication tracking, and staff management features have made our daily workflows much easier. Their attention to detail really impressed us.",
      name: "Michael Anderson",
      role: "Founder, SBH",
    },
    name: "SBH EHR Portal",
    client: "SBH, behavioral health",
    category: "Web App",
    industry: "healthcare",
    service: "enterprise-software-development",
    accent: "#0c9ca8",
    summary:
      "An electronic health records and operations platform for behavioral health facilities: resident charts, medication records, clinical notes and staff management in one portal.",
    seoTitle: "SBH EHR Portal: Behavioral Health EHR Case Study",
    seoDescription:
      "How Red Hive Digital built the SBH EHR Portal, a behavioral health EHR with resident charts, monthly MAR, therapy notes, staff scheduling and audit logs.",
    goal: [
      "SBH is a behavioral health organization that runs residential facilities. Its staff look after residents around the clock, which means medication passes, clinical notes, vitals and appointments on every shift, alongside the usual staff paperwork.",
      "The goal was to replace binders and scattered spreadsheets with one portal that covers both residents and employees, and that can grow from one facility to several without losing control over who sees what.",
    ],
    challenge: [
      "Behavioral health facilities run on a mix of paper binders, spreadsheets and general-purpose tools. Medication administration records, progress notes and staff paperwork each lived somewhere different, which made audits slow and handovers between shifts risky.",
      "The organization also manages more than one facility, so access had to be scoped per organization and per facility, with a clear record of who changed what.",
      "Medication records are the hardest part to get right. A monthly MAR has to show every scheduled dose time for every day of the month, next to the medication name, instructions, prescriber, expiration date and refill count. Staff need to record each dose without digging through a long form, and the same record has to hold up in an audit later.",
    ],
    solution: [
      "We built a single web portal with three workspaces in the sidebar: administration, residents and employees. The home screen is a resident care dashboard with the current census, upcoming appointments, form records, unread alerts and a chart of recent form activity, plus shortcuts to charts, vitals and the resident list.",
      "Each resident has a profile, chart, vitals, assessments, re-assessments and tracking history. The medication module shows a full month of scheduled doses per medication, with the resident's diagnosis codes, member ID, admit date and facility at the top, and staff initials and administration status in each cell. Therapy progress notes and appointments sit alongside, so a clinician can book a visit and write up the session from the same record.",
      "On the staff side the portal handles employment applications and information, scheduling and timesheets, time off requests, performance tracking and document uploads. Training is organized into modules such as tuberculosis, infection control, fall prevention and assistance with self-administration of medication. Administrators manage organizations, facilities and role capabilities from one admin center, a form builder lets them add new forms, and every change is written to an audit log.",
    ],
    users: [
      { title: "Direct care staff", text: "Record vitals, mark doses on the MAR, write shift notes and check alerts for the residents in their care." },
      { title: "Clinicians and therapists", text: "Write therapy progress notes, run assessments and re-assessments, and book appointments for residents." },
      { title: "Facility managers", text: "Keep an eye on the census, appointments and form activity, and review staff schedules, timesheets, time off and training." },
      { title: "Employees", text: "Complete their employment application and onboarding forms, finish required training, request time off and log mileage." },
      { title: "Super admins", text: "Set up organizations and facilities, invite users, decide what each role can access and review the audit log." },
    ],
    features: [
      { title: "Resident care dashboard", text: "Census, upcoming appointments, form records, unread alerts and form activity on the home screen." },
      { title: "Resident management", text: "Profiles, medical charts, vitals, assessments and tracking for every resident in one place." },
      { title: "Medication administration records", text: "A monthly MAR with dose schedules, refill counts, staff initials and administration status." },
      { title: "Clinical documentation", text: "Therapy progress notes, appointments and re-assessments linked to each resident." },
      { title: "Employee management", text: "Scheduling, timesheets, leave requests, employment forms and performance tracking for staff." },
      { title: "Staff training", text: "Orientation and annual competency modules such as infection control and fall prevention." },
      { title: "Multi-facility administration", text: "Organizations, facilities and role-based access managed from a super-admin center." },
      { title: "Forms, alerts and audit logs", text: "A custom form builder, notifications, mileage tracking, reporting and a full audit trail." },
    ],
    process: [
      { title: "Discovery and scope", text: "We went through the paper forms, binders and spreadsheets the facilities already used, one by one, and sorted them into resident records, clinical documentation and staff records. That inventory became the portal's three workspaces." },
      { title: "Access model", text: "Because the portal holds health records, we designed permissions before screens: organizations contain facilities, users hold roles, and each role has a list of capabilities. The sidebar only shows the tools a person's role allows." },
      { title: "UX and UI design", text: "We kept the layout calm and consistent, with one sidebar, a resident search bar and cards that lead into each module. The MAR got the most design time, since it has to fit a whole month of doses on screen and still be easy to read during a medication pass." },
      { title: "Build and testing", text: "The resident, employee and admin modules were built on a shared data model with audit logging underneath. We then tested with sample residents and staff accounts in each role to confirm that people could see what they needed and nothing more." },
      { title: "Rollout", text: "The portal was set up with the organization, its facility and its admin accounts first, so administrators could invite staff, assign roles and add residents themselves." },
    ],
    outcome: [
      "The SBH EHR Portal is now the single place where resident care and staff administration happen. Medication records, therapy notes, vitals, appointments, training and timesheets share one login and one audit trail.",
      "Administrators can add a facility, set up roles and build new forms on their own, and when an auditor asks who changed a record and when, the answer is already in the log.",
    ],
    tech: [],
    platforms: ["Web"],
    gallery: [
      "Resident care dashboard with census, appointments and form activity",
      "Monthly medication administration record (sample resident data)",
      "Super-admin center for organisations, facilities and roles",
      "Employee information and onboarding forms",
      "Staff training modules",
      "Booking an appointment for a resident",
    ],
  },
  {
    slug: "printgraphi",
    results: [
      { value: "2", label: "Apps: a customer web store and a seller Android app" },
      { value: "3", label: "User roles: customers, print shops and the marketplace team" },
      { value: "8", label: "Core features, from the order pool to the template editor" },
      { value: "1", label: "Order flow from design to delivery" },
    ],
    quote: {
      text: "Red Hive Digital brought our printing marketplace vision to life. They made a complex ordering process feel simple and intuitive. We couldn't be happier with the result.",
      name: "Ryan Mitchell",
      role: "Founder, Printgraphi",
    },
    name: "Printgraphi",
    client: "Online printing marketplace",
    category: "Mobile App",
    industry: "ecommerce-retail",
    service: "mobile-app-development",
    accent: "#1e8ccb",
    summary:
      "A custom-printing marketplace: customers order and design prints on the web, and print shops pick up, manage and deliver those jobs from a seller mobile app.",
    seoTitle: "Printgraphi: Print Marketplace App Case Study",
    seoDescription:
      "Printgraphi is a printing marketplace with a customer web store and template editor, and an Android seller app where print shops accept and manage orders.",
    goal: [
      "The client runs an online printing marketplace. It connects people who need business cards, banners, clothing, booklets and other printed products with independent print shops that produce and deliver them.",
      "They wanted ordering to feel as simple as buying anything else online, and they wanted print shops to run their side from a phone: picking up jobs, tracking them and following their earnings without sitting at a desk.",
    ],
    challenge: [
      "Ordering custom printing online usually means a long form, a file upload and a lot of back and forth. On the other side, independent print shops have no simple way to find work and manage it from the shop floor.",
      "The marketplace had to make ordering easy for customers and give sellers a fast, phone-first tool for taking jobs, without either side needing training.",
      "Print jobs are also full of small choices. A run of business cards involves shape, backside, finish, orientation, paper stock, thickness and corners, and getting one of them wrong means a reprint. Every option the customer picks has to reach the print shop in a form they can read at a glance.",
    ],
    solution: [
      "Customers shop by product (business cards, banners, clothing, booklets and more), choose options like paper stock, finish and corners, then upload their own design or customize a template in the built-in editor before checkout. Templates can be filtered by industry and card texture, and each comes in several color variants. Their account keeps a dashboard, order history with one-click re-order and saved payment methods.",
      "Print shops use an Android app. The dashboard shows earnings, live orders, a monthly performance chart, the order pool and the latest reviews. New jobs arrive in the order pool, which sellers can filter by location, and each order opens to the selected preferences, order total and shipping details with a map, so the seller can accept or reject it in one tap.",
      "Accepted jobs move through ongoing and completed lists with their status and shipping information. The app also covers notifications, review stats, a seller profile, supply requests for boxes and tape, and subscriptions. Both sides work from the same order, so a job placed on the web shows up in the pool and its status flows back to the customer's order history.",
    ],
    users: [
      { title: "Customers", text: "Pick a product, choose its options and upload a design or customize a template. They track orders, re-order past jobs and keep payment methods on file." },
      { title: "Print shop sellers", text: "Browse the order pool, accept jobs that suit their shop and move them through to delivery from the Android app, while keeping an eye on earnings and reviews." },
      { title: "Marketplace team", text: "Handles the supply requests sellers send for packaging and manages seller subscriptions." },
    ],
    features: [
      { title: "Order pool", text: "Sellers see nearby jobs with full print specs and accept or reject them in one tap." },
      { title: "Order management", text: "Ongoing and completed orders with status, details and shipping information." },
      { title: "Seller dashboard", text: "Earnings, live orders, a performance chart and the latest reviews at a glance." },
      { title: "Print options", text: "Shape, finish, orientation, paper stock, thickness and corners chosen at checkout and shown to the seller on every order." },
      { title: "Template editor", text: "Customers pick a template by industry and texture, then customize it in the browser." },
      { title: "Customer accounts", text: "Dashboard, order history with re-order, and saved payment methods." },
      { title: "Notifications", text: "Sellers get alerts for new jobs, order updates and fresh reviews." },
      { title: "Supplies and reviews", text: "Request packaging supplies and track feedback stats from customers." },
    ],
    process: [
      { title: "Discovery and scope", text: "We followed one order from both ends: what the customer chooses on the web and what the print shop needs to see before taking the job. That list of print options became the shared spec behind the product pages and the seller's order details screen." },
      { title: "UX and UI design", text: "Customer screens were designed for desktop and mobile browsers, with the template editor filtered by industry and texture. The seller app was designed phone-first, with a bottom bar for dashboard, order pool, orders, notifications and profile, and large accept and reject buttons." },
      { title: "Build", text: "The customer store, template editor and seller app were built around a single order record, so a status change on the shop floor shows up in the customer's order history." },
      { title: "Testing", text: "We ran orders end to end with different print options, templates and uploaded files, then accepted, rejected and completed them in the seller app to check every status and notification." },
      { title: "Launch and handover", text: "We handed over the marketplace ready to onboard sellers, including the supplies and subscription flows they use once they are active." },
    ],
    outcome: [
      "Printgraphi shipped as a two-sided marketplace: a web store with a template editor for customers and an Android app for print shops. Orders carry their full specification from checkout to the seller's screen.",
      "The client can now bring print shops onto the platform without training them on a desktop system, and customers can design, order and re-order prints in one place.",
    ],
    tech: [],
    platforms: ["Android", "Web"],
    gallery: [
      "Seller app: dashboard, order pool and order details",
      "Seller app: ongoing orders, review stats and notifications",
      "Seller app: supplies, profile and sign in",
      "Customer dashboard",
      "Template editor",
      "Order history",
      "Cart",
    ],
    phones: ["Seller dashboard", "Order pool", "Order details", "Ongoing orders", "Review stats", "Notifications", "Request supplies", "Seller profile"],
  },
  {
    slug: "stockflow-pro",
    results: [
      { value: "1", label: "Account running several companies" },
      { value: "5", label: "User roles, plus custom roles per company" },
      { value: "8", label: "Modules: inventory, POS, purchasing, suppliers and more" },
      { value: "1", label: "Place for inventory, purchasing, sales and reporting" },
    ],
    quote: {
      text: "We needed a platform that could manage multiple businesses without making operations more complicated. Red Hive Digital understood the challenge from day one. They brought inventory, purchasing, sales, and reporting together in one place. Communication was excellent throughout development. The final platform exceeded our expectations.",
      name: "James Bennett",
      role: "Founder, StockFlow Pro",
    },
    name: "StockFlow Pro",
    client: "Multi-company retail and wholesale",
    category: "SaaS",
    industry: "ecommerce-retail",
    service: "saas-development",
    accent: "#483ce4",
    summary:
      "A multi-tenant inventory and point-of-sale platform that runs products, warehouses, purchasing, sales and analytics for several companies from one account.",
    seoTitle: "StockFlow Pro: Inventory & POS SaaS Case Study",
    seoDescription:
      "StockFlow Pro is a multi-company inventory and POS SaaS built with Next.js, TypeScript, Supabase and PostgreSQL: warehouses, purchase orders, sales and roles.",
    goal: [
      "The client works in retail and wholesale across more than one company. Each company has its own products, stock, suppliers and staff, and until now each one was run from its own system.",
      "They wanted one product that could handle all of it: stock across several warehouses, purchasing from suppliers, sales at the counter and reporting, with each company's data kept apart and each person seeing only what their job needs.",
    ],
    challenge: [
      "Businesses that run more than one company or store usually end up with a separate system for each, plus spreadsheets for stock transfers between warehouses. Owners couldn't see sales, stock and purchasing together, and staff had more access than they needed.",
      "The product had to keep each company's data fully separate while letting one owner switch between them without logging in again.",
      "Stock also moves in more ways than a simple shop system expects. Goods arrive on purchase orders, move between warehouses, get adjusted after counts, leave through the point of sale and sometimes come back as returns. Each movement had to update stock levels correctly and leave a record behind.",
    ],
    solution: [
      "We built StockFlow Pro as a multi-tenant SaaS on Next.js and Supabase, with PostgreSQL row-level security keeping every company's data isolated. An owner creates a workspace, adds companies and switches between them from the header.",
      "Inside each company the platform covers the full stock cycle. Products have SKUs, categories, pricing and stock levels. Warehouses hold the stock and transfers move it between them. Purchase orders bring it in from suppliers, who can be given their own access, and invoice reviews check what arrived. Stock adjustments handle counts and corrections.",
      "Sales run through a point-of-sale screen with search by name or SKU, a cart, a payment method and a printable invoice, and card payments taken on a separate terminal are recorded against the sale. Returns have their own flow. Custom roles decide exactly which screens each team member can use, and analytics and activity logs show what is happening across the business.",
    ],
    users: [
      { title: "Owners", text: "Create the workspace, add companies and switch between them from the header, with analytics and activity logs for each one." },
      { title: "Sales staff", text: "Ring up sales at the point of sale, print invoices and process returns." },
      { title: "Inventory and warehouse staff", text: "Add products, adjust stock after counts and transfer stock between warehouses." },
      { title: "Purchasing staff", text: "Raise purchase orders, work with suppliers and review invoices against incoming stock." },
      { title: "Suppliers", text: "Get limited access to the purchasing information that concerns them." },
    ],
    features: [
      { title: "Multi-company workspaces", text: "Separate inventories and teams per company, with one-click switching for owners." },
      { title: "Inventory and warehouses", text: "Product catalog, categories, stock adjustments, multiple warehouses and stock transfers." },
      { title: "Point of sale", text: "A fast checkout screen with cart, totals and printable invoices, plus sales returns." },
      { title: "Purchasing", text: "Purchase orders, supplier access and invoice reviews tied to incoming stock." },
      { title: "Supplier access", text: "Suppliers can be given their own limited view of the purchasing that involves them." },
      { title: "Team management", text: "Add registered users to a company and give them a built-in or custom role." },
      { title: "Custom roles", text: "Build roles from granular permissions such as products:read or sales:write and assign them per company." },
      { title: "Analytics and audit logs", text: "Sales trends, inventory insights and an activity log of every change." },
    ],
    process: [
      { title: "Discovery and data model", text: "We started with the tenancy rules: what belongs to a workspace, what belongs to a company, and what a team member can see in each. Every later screen was built on those decisions." },
      { title: "Security design", text: "Row-level security was designed together with the schema, so isolation between companies is enforced by the database itself as well as by the interface." },
      { title: "UX and UI design", text: "We designed a plain, dense layout for daily work: a sidebar grouped around the stock cycle, quick links on the company overview and a point-of-sale screen that works from search." },
      { title: "Build", text: "We built the modules in the order stock moves: products and warehouses, then purchasing, then sales and returns, then analytics and logs. Permissions were wired into each module as it was added." },
      { title: "Testing and handover", text: "We tested with several companies in one workspace and users on different roles, deliberately trying to reach data they should not see, then walked the client through setting up companies, roles and warehouses." },
    ],
    outcome: [
      "StockFlow Pro runs as a multi-tenant SaaS where one account holds several companies, each with its own inventory, warehouses, purchasing, sales and team.",
      "Owners can now see stock and sales for each company without separate logins, give staff exactly the access their job needs, and trace any stock change back to the person who made it.",
    ],
    tech: ["nextjs", "react", "typescript", "supabase", "postgresql"],
    platforms: ["Web"],
    gallery: [
      "Company overview with quick links to products, inventory, sales and logs",
      "Point-of-sale checkout",
      "Sales analytics",
      "Custom role manager with granular permissions",
      "Creating a purchase order",
      "Adding a product with pricing and stock levels",
    ],
  },
  {
    slug: "flubr",
    results: [
      { value: "2", label: "Sides of the marketplace: brands and influencers" },
      { value: "3", label: "User roles, including platform admins" },
      { value: "8", label: "Core features, from bidding to escrow payments" },
      { value: "1", label: "Place for campaigns, chat and payments" },
    ],
    quote: {
      text: "Building a marketplace that works for both brands and influencers wasn't easy. Red Hive Digital made the entire process feel manageable. They delivered an intuitive platform with campaign management, messaging, and secure payments. The final product is exactly what we envisioned.",
      name: "Alex Morgan",
      role: "Founder, Flubr",
    },
    name: "Flubr",
    client: "Influencer marketing startup",
    category: "Web App",
    industry: "Marketing",
    service: "web-application-development",
    accent: "#6c33ff",
    summary:
      "An influencer marketing platform where brands post campaigns, micro-influencers bid on them, and both sides manage the work, chat and payments in one place.",
    seoTitle: "Flubr: Influencer Marketing Platform Case Study",
    seoDescription:
      "Flubr is an influencer marketing web app: brands launch campaigns, influencers bid and build profiles, and admins manage escrow, payouts and disputes.",
    goal: [
      "The client is an influencer marketing startup. Its focus is micro-influencers, such as food vloggers and lifestyle creators, and the brands that want to reach their audiences.",
      "They wanted a marketplace where a brand can post a campaign, receive bids from suitable influencers and pay them safely, and where influencers can find paid work without cold messaging brands.",
    ],
    challenge: [
      "Brands want to work with smaller, local influencers, but finding them, agreeing on a price and getting paid safely is mostly done over DMs and spreadsheets.",
      "The platform needed two clear experiences, one for brands and one for influencers, plus an admin side that can hold payments in escrow and step in when something goes wrong.",
      "Trust is the hard part. A brand doesn't want to pay before the content is delivered, and an influencer doesn't want to deliver before they know the money is there. The platform needed escrow, clear payout and refund rules, and a way for the team to step in when the two sides disagree.",
    ],
    solution: [
      "Brands create campaigns with a budget, category and project type, review bids and proposals, hire influencers and chat with them. Their dashboard shows spending and campaign analytics.",
      "Influencers build a profile in guided steps with their social accounts, skills, experience and portfolio, and can see how complete it is. The campaign marketplace lets them search jobs and filter by category, project type (such as short reels, tutorials, unboxing or event coverage), price and region, then bid. A stats panel tracks bids made, bids in discussion, completed projects and bids still available, and their dashboard shows earnings and jobs.",
      "Admins manage users, oversee campaigns and run finances from one panel. The finance view tracks total revenue, escrow balance, pending payouts and refunds, with every transaction listed by type, campaign, brand, influencer, amount, fee and status. Disputes, moderation and settings sit in the same panel.",
    ],
    users: [
      { title: "Brands", text: "Post campaigns, compare bids, hire influencers and pay through escrow. They follow spending and campaign progress from the brand dashboard." },
      { title: "Influencers", text: "Build a profile, browse campaigns and brands, bid on work and chat with the brands that hire them. They track bids, jobs and earnings." },
      { title: "Platform admins", text: "Manage users and campaigns, release payouts, issue refunds, resolve disputes and moderate content and accounts." },
    ],
    features: [
      { title: "Campaign marketplace", text: "Brands post campaigns with budget, category and type; influencers filter and bid." },
      { title: "Campaign filters", text: "Search jobs and narrow them by category, project type, price range and region." },
      { title: "Bid management", text: "Brands compare proposals and hire the right influencer for each campaign." },
      { title: "Bid tracking", text: "Influencers see bids made, bids in discussion, completed projects and how many bids they have left." },
      { title: "Brand dashboard", text: "Campaign analytics, spending and hiring in one view." },
      { title: "Influencer profiles", text: "Social accounts, skills, experience and portfolio, set up in guided steps." },
      { title: "Chat", text: "Built-in messaging between brands and influencers for each job." },
      { title: "Admin and escrow", text: "Payouts, refunds, disputes and moderation managed by the platform team." },
    ],
    process: [
      { title: "Discovery and scope", text: "We mapped the life of a campaign from both sides: posted, bid on, hired, delivered, paid, and what happens when it goes wrong. Each step got a clear owner and a clear status, which became the backbone of the dashboards and the finance view." },
      { title: "UX and UI design", text: "Brands and influencers got separate dashboards built from the same visual system, with a bright look suited to creators. The campaign card shows price, category and type at a glance, so influencers can scan many jobs quickly." },
      { title: "Build", text: "We built campaigns, bids, chat and profiles first, then the escrow, payout and refund flows, with every money movement recorded as a transaction the admin team can see." },
      { title: "Testing", text: "We ran full campaigns between test brand and influencer accounts, including refunds and disputes, to check that balances, fees and statuses stayed consistent at every step." },
      { title: "Launch and handover", text: "The platform team was walked through user management, campaign oversight, finances and dispute handling before launch." },
    ],
    outcome: [
      "Flubr shipped with three working sides: brands posting and paying for campaigns, influencers finding and bidding on work, and an admin team holding money in escrow until the job is done.",
      "The client can now run influencer deals inside its own platform, with every bid, message and payment on record, and step in on a dispute with the full history in front of them.",
    ],
    tech: [],
    platforms: ["Web"],
    gallery: [
      "Brand dashboard",
      "Campaign marketplace",
      "Influencer dashboard",
      "Bid management",
      "Chat",
      "Admin dashboard",
      "Admin finances",
    ],
  },
  {
    slug: "chat-portal-ai",
    results: [
      { value: "1", label: "Structured AI report for each finished conversation" },
      { value: "3", label: "User roles: users, admins and team leads" },
      { value: "8", label: "Core features, from real-time chat to the analyses library" },
      { value: "Claude", label: "AI model behind every conversation analysis" },
    ],
    quote: {
      text: "Red Hive Digital helped us turn a complex AI concept into a practical product. The conversation analysis and reporting features work exactly as we needed. Their technical expertise made all the difference.",
      name: "Ethan Brooks",
      role: "Founder, Chat Portal AI",
    },
    name: "Chat Portal AI",
    client: "Conversation intelligence SaaS",
    category: "SaaS",
    industry: "Customer communication",
    service: "ai-development",
    accent: "#6c48f0",
    summary:
      "A real-time messaging platform that uses Claude to analyse finished conversations and turn them into structured reports with key points and recommended actions.",
    seoTitle: "Chat Portal AI: Claude-Powered Chat Analysis Case Study",
    seoDescription:
      "Chat Portal AI combines real-time messaging with Claude AI analysis: automatic conversation reports, key points and next actions, secured with Supabase RLS.",
    goal: [
      "The client is building conversation intelligence software for teams that spend much of their day in chat with customers or users.",
      "They wanted one product that does two jobs: carry live conversations, and once a conversation is over, turn it into a short report someone can act on, without a person reading the whole thread.",
    ],
    challenge: [
      "Teams that talk to customers or users all day have the information they need buried in chat history. Someone has to read every thread to pull out decisions, problems and follow-ups, and most of the time nobody does.",
      "Conversations can contain sensitive details, so the platform needed proper authentication and strict per-user data access from the first version.",
      "Timing mattered too. Analyzing a conversation while it is still running gives half-finished summaries, so the product needed a clear point where a conversation ends and becomes ready for analysis.",
    ],
    solution: [
      "We built a real-time chat workspace where admins and users message each other and share files. Messages show their send time and read status, the thread is grouped by day, and once a conversation is marked as ended the input is locked.",
      "When a conversation is finished, an admin generates an analysis report with one click: Claude reads the thread and returns a structured summary of the main points, important details and recommended actions. Reports are kept in an Analyses section so they can be found later.",
      "Authentication and data access run on Supabase with row-level security, so each user only ever sees their own conversations. Admins get a dashboard with users, active chats, message counts and the latest AI analyses, a conversation list with search and filters, and a choice of light or dark theme.",
    ],
    users: [
      { title: "Users", text: "Sign in, chat with the admin team and share files. They only ever see their own conversations." },
      { title: "Admins", text: "Handle conversations, end them when the topic is closed and generate analysis reports. They see all users, chats and analyses from the dashboard." },
      { title: "Team leads", text: "Read the saved analyses to catch key points and follow-ups without opening each thread." },
    ],
    features: [
      { title: "Real-time messaging", text: "Instant conversations with file attachments and organized chat history." },
      { title: "Conversation status", text: "Ending a conversation locks the thread and marks it ready for analysis." },
      { title: "Claude AI analysis", text: "One-click reports that summarize a conversation and list key points and next actions." },
      { title: "Analyses library", text: "Every report is saved and listed, so past conversations can be reviewed without reopening them." },
      { title: "Admin dashboard", text: "Users, active chats, messages and recent analyses at a glance." },
      { title: "Conversation management", text: "Search and filter every conversation from a central list." },
      { title: "Secure by default", text: "Supabase authentication with row-level security on every table." },
      { title: "Responsive interface", text: "Works on desktop and mobile for both admins and users, in light or dark mode." },
    ],
    process: [
      { title: "Discovery and scope", text: "Before writing code we agreed on what a useful report looks like: a summary, the key points, important details and recommended next actions. That structure shaped both the prompt and the report screen." },
      { title: "Data and security", text: "We designed the database and the row-level security policies together, so every table had an access rule from the start and no conversation could reach the wrong user." },
      { title: "UX and UI design", text: "The interface follows a familiar chat layout, with a sidebar for dashboard, users, conversations and analyses, and one clear Generate analysis button on each finished thread." },
      { title: "Build and AI integration", text: "We built real-time messaging first, then the analysis flow: the finished thread is sent to Claude with clear instructions, and the response is shaped into the report structure before it is saved and shown." },
      { title: "Testing", text: "We tested with conversations of different lengths and topics to check report quality, and with separate user accounts to confirm that each person could reach only their own data." },
    ],
    outcome: [
      "Chat Portal AI shipped as a working chat product with AI analysis built in. Admins can hold conversations, close them and get a structured report in one click.",
      "The client now has a base to build on: secure multi-user messaging, a library of saved analyses and an AI step that can be extended as the product grows.",
    ],
    tech: ["openai", "supabase"],
    platforms: ["Web"],
    gallery: [
      "Admin dashboard with recent conversations and analyses",
      "Sign-in screen",
      "Conversation list",
      "A live conversation",
      "Generating a Claude analysis report",
    ],
  },
  {
    slug: "project-management-tool",
    results: [
      { value: "4", label: "User roles, from team members to billing owners" },
      { value: "8", label: "Modules: workspaces, time tracking, analytics, billing and more" },
      { value: "3+", label: "Ways to view tasks" },
      { value: "1", label: "Platform for work, time and subscriptions" },
    ],
    quote: {
      text: "We wanted to create more than just another task management tool. Red Hive Digital helped us build a complete platform with workspaces, time tracking, analytics, and subscription management. Their team was professional, responsive, and thoughtful throughout development. We're proud of what we've built together.",
      name: "Christopher Reed",
      role: "Founder, Project Management Tool",
    },
    name: "Project Management Tool",
    client: "Project management SaaS company",
    category: "SaaS",
    industry: "Professional services",
    service: "saas-development",
    accent: "#7860e4",
    summary:
      "A project management and team productivity platform with workspaces, tasks, time tracking, employee analytics, subscriptions and an apps center.",
    seoTitle: "Project Management Tool: SaaS Case Study",
    seoDescription:
      "A project management SaaS with workspaces, tasks and subtasks, time tracking, employee analytics, Stripe subscriptions and an add-ons center.",
    goal: [
      "The client is a SaaS company building project management software for growing teams.",
      "They set out to bring projects, tasks, time tracking and team performance into one product, and to sell it to other companies on subscription plans, with each customer able to put its own brand on it.",
    ],
    challenge: [
      "Growing teams tend to track projects in one tool, hours in another and team performance in spreadsheets, so managers can't see workload or progress without asking people directly. The brief was to bring all of that into one place.",
      "The platform also had to work as a product other companies could subscribe to, which meant plans, billing and white-label branding from the first release.",
      "Teams also work in different ways. Some think in lists, others in boards or timelines, and not every customer needs every module. The product had to adapt to each workspace without burying people in settings.",
    ],
    solution: [
      "We built a workspace-based platform where each project space holds tasks and subtasks with priorities, assignees and deadlines, shown in list, board, table or timeline views. The overview greets each person with their active spaces, assigned tasks, completed subtasks and time tracked, followed by task status distribution, hours per space, priority tasks and recent activity.",
      "A built-in timer logs hours against each space and feeds the timesheets, and employee analytics show productivity and task completion per person and per team. A team directory and one search bar across tasks, spaces and apps help people find their way around.",
      "For running it as a business, the platform has tiered subscription plans with Stripe checkout, an apps center where workspaces switch extra modules on and off, and an admin area for roles, permissions and company branding.",
    ],
    users: [
      { title: "Team members", text: "Work through their assigned tasks and subtasks, switch between views and log time with the built-in timer." },
      { title: "Project managers", text: "Set up spaces, assign work, set priorities and deadlines, and follow task status and hours per space." },
      { title: "Workspace owners and admins", text: "Manage roles, permissions, the employee directory and company branding, and choose which apps are switched on." },
      { title: "Billing owners", text: "Pick a plan, check out through Stripe and manage the subscription as the team grows." },
    ],
    features: [
      { title: "Workspaces and tasks", text: "Projects, spaces, tasks and subtasks with priorities, assignments and deadlines." },
      { title: "Multiple task views", text: "List, board, table and timeline views of the same tasks." },
      { title: "Overview dashboard", text: "Task status distribution, hours per space, priority tasks and recent activity on one screen." },
      { title: "Time tracking", text: "A built-in timer and timesheets with time logged per space." },
      { title: "Employee analytics", text: "Productivity and task completion per person and per team." },
      { title: "Subscriptions and billing", text: "Free, Unlimited, Business Pro and Enterprise plans with Stripe checkout." },
      { title: "Apps center", text: "Add-on modules that each workspace can enable or disable." },
      { title: "Admin and branding", text: "Role-based permissions, employee directory and white-label colors and logo." },
    ],
    process: [
      { title: "Discovery and scope", text: "We split the product into two layers early: the project management features teams use every day, and the SaaS layer that handles plans, billing, add-ons and branding. Each layer had its own scope and its own definition of done." },
      { title: "UX and UI design", text: "We designed the overview first, since it is what people open every morning, and kept the sidebar short: overview, projects and spaces, tasks, analytics, time, directory, admin and billing." },
      { title: "Build", text: "Tasks, spaces and time tracking share one data model, so hours and status roll up into the dashboards. Plans, Stripe checkout and the apps center were built so a workspace's plan and enabled modules decide what its members see." },
      { title: "Testing", text: "We tested each plan from sign-up through checkout and upgrade, switched apps on and off, and checked permissions for every role." },
      { title: "Launch and handover", text: "We handed over the admin area with branding, roles and plans ready, so the client could set up and sell to new customers on its own." },
    ],
    outcome: [
      "The product shipped as a subscription platform covering projects, tasks, time tracking and employee analytics, with plans, Stripe billing, an apps center and white-label branding.",
      "The client can now sell it to companies on tiered plans, let each workspace switch on the modules it needs, and give customers their own colors and logo.",
    ],
    tech: [],
    platforms: ["Web"],
    gallery: [
      "Workspace overview with task status and time allocation",
      "Subscription plans",
      "Apps center",
      "Admin, roles and white-label branding",
      "Time tracking and timesheets",
      "Subscription checkout",
    ],
  },
  {
    slug: "spendshift",
    results: [
      { value: "2 min", label: "To complete the spending audit" },
      { value: "0", label: "Bank connections required" },
      { value: "3", label: "User groups served" },
      { value: "8", label: "Core features, from the audit to the paid report" },
    ],
    quote: {
      text: "We wanted to make personal finance insights accessible without asking users to connect their bank accounts. Red Hive Digital understood our vision and created a clean, easy-to-use experience. We're really happy with how everything turned out.",
      name: "Oliver James",
      role: "Founder, SpendShift",
    },
    name: "SpendShift",
    client: "Personal finance startup, Australia",
    category: "Web App",
    industry: "fintech",
    service: "web-application-development",
    accent: "#009024",
    summary:
      "A two-minute spending audit for Australians that finds likely money leaks from a short questionnaire, with no bank connection required.",
    seoTitle: "SpendShift: Personal Finance Audit Web App Case Study",
    seoDescription:
      "SpendShift is a personal finance web app that finds your biggest money leaks in about two minutes from a short quiz, without linking a bank account.",
    goal: [
      "The client is a personal finance startup in Australia. Its audience is people who suspect they are overspending but have never sat down to work out where the money goes.",
      "They wanted a free, quick and private way for those people to see their likely money leaks, and a paid report with a personalized plan for anyone who wants to act on the result.",
    ],
    challenge: [
      "Most budgeting apps ask people to connect their bank on the first screen. Plenty of people won't, so they never find out where their money is going.",
      "SpendShift wanted the opposite: a quick, private way to estimate savings that works without any account or banking data, and then a clear next step for people who want more help.",
      "Without bank data, the estimates have to come from somewhere people trust. The questions needed to be short and concrete, and the result needed to explain how it was worked out, so people would take the numbers seriously.",
    ],
    solution: [
      "We designed and built a short, mobile-friendly audit with a progress bar and one question per screen. People answer simple questions about habits like takeaway and food delivery, subscriptions and unplanned purchases, each with a short note on why it is being asked.",
      "After a short analysis step, the result screen shows an estimated yearly savings range and explains that it comes from category averages and conservative reduction targets. Leaks are listed by category with an impact level, covering things like subscriptions, takeaway, unplanned purchases, convenience spending and insurance, and the top three are explained with a suggested saving for each.",
      "The free result leads into a paid full report with a personalized action plan, which stays locked until purchase. Everything runs without a bank connection, the landing page explains the privacy approach up front, and a cookie banner lets visitors accept or reject optional analytics.",
    ],
    users: [
      { title: "People taking the audit", text: "Answer the questions on their phone and get a savings estimate and their top three money leaks without signing up." },
      { title: "Paying customers", text: "Unlock the full report with every leak, estimated savings and a step-by-step action plan." },
      { title: "The SpendShift team", text: "Looks after the questions, categories and copy, and uses consented analytics to see where people drop out of the audit." },
    ],
    features: [
      { title: "Two-minute audit", text: "A guided questionnaire with progress tracking that works well on phones." },
      { title: "Money-leak estimate", text: "A yearly savings range and the top three categories where money is likely leaking." },
      { title: "Impact ranking", text: "Each leak is labeled high or medium impact, so people know where to start." },
      { title: "Analysis step", text: "A short, transparent analysis screen that shows what is being checked." },
      { title: "Paid full report", text: "A personalized action plan unlocked after the free result." },
      { title: "Private by design", text: "No sign-up, bank connection or payment details needed to get a result." },
      { title: "Cookie consent", text: "Optional analytics and advertising cookies only run if the visitor accepts them." },
      { title: "Built for Australians", text: "Copy, categories and estimates based on Australian spending habits." },
    ],
    process: [
      { title: "Discovery and scope", text: "We worked out which everyday habits could be estimated from a single question and which would need bank data, and kept only the first group. That set the question list and the categories in the result." },
      { title: "UX and UI design", text: "The audit was designed for phones first: one question per screen, large tap targets, a visible progress bar and a way back. The result page leads with the range, then the breakdown, then the offer, so people see something useful before they are asked to pay." },
      { title: "Build", text: "Estimates are worked out from category averages and conservative targets, so every number can be explained on screen. The paid report uses the same answers, so nobody has to repeat the audit." },
      { title: "Testing", text: "We ran the audit with many combinations of answers to check that ranges and leak rankings made sense, and tested it across phone sizes and browsers." },
      { title: "Launch", text: "Privacy copy, the cookie banner and policy links were in place before launch, so the promise on the landing page matched how the site behaves." },
    ],
    outcome: [
      "SpendShift launched as a quick spending audit that people can finish on their phone without creating an account or connecting a bank.",
      "The client now has a free entry point that shows people their likely money leaks, and a paid report for those who want a plan, with the privacy approach clear from the first screen.",
    ],
    tech: [],
    platforms: ["Web", "Mobile web"],
    gallery: [
      "Landing page",
      "Free result with estimated yearly savings",
      "Audit question",
      "Analysing the answers",
      "Upgrade to the full report",
    ],
  },
];

export const getCase = (slug: string) => caseStudies.find((c) => c.slug === slug);
