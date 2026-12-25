export type Screen = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  role: string;
  period: string;
  status: string;
  featured: boolean;
  problem: string;
  work: readonly { title: string; body: string }[];
  /** Layers of the system, from what people touch down to where data lives. */
  system: readonly { layer: string; parts: readonly string[] }[];
  stack: readonly string[];
  /** The first wide screen is the cover. Tall phone screens sit side by side in the gallery. */
  screens?: readonly Screen[];
  links?: readonly { label: string; href: string }[];
};

export const projects: readonly Project[] = [
  {
    slug: "nilefast",
    name: "NileFast",
    summary:
      "A B2B medical supplies marketplace for Sudan, in Arabic and English. I added distance-based delivery pricing, ranked search and more than 1,200 backend tests.",
    role: "Freelance full-stack developer. I joined an existing product and extended its API, admin dashboard and customer app.",
    period: "April 2025 to present",
    status: "API and admin dashboard in production",
    featured: true,
    problem:
      "Clinics and pharmacies needed to compare suppliers, see a clear final price and receive orders across many cities. The team running the marketplace needed control over prices, campaigns and catalogues without calling a developer.",
    work: [
      {
        title: "Delivery pricing",
        body: "A price engine that uses road distance, zones and tiers, in two currencies. Customers see the price breakdown at checkout.",
      },
      {
        title: "Product search",
        body: "Search ranked by relevance and by distance to the supplier, plus an admin tool that runs the same query through three search engines so the team can compare their results.",
      },
      {
        title: "Notifications people can live with",
        body: "Campaigns, customer segments and abandoned-cart reminders, with quiet hours and daily limits so customers are not flooded with messages.",
      },
      {
        title: "Mobile app to web app",
        body: "Turned the Expo mobile app into a full web app with shared code and Arabic right-to-left support, and rebuilt checkout with receipt upload and order tracking on a map.",
      },
      {
        title: "Tests for a live product",
        body: "Added the first automated tests and grew them to more than 1,200 on the backend.",
      },
    ],
    system: [
      { layer: "People use", parts: ["Mobile app", "Web app", "Admin dashboard"] },
      { layer: "API", parts: ["Orders and pricing", "Search", "Notifications"] },
      { layer: "Services", parts: ["Firebase push messages", "Google Maps"] },
      { layer: "Data", parts: ["MongoDB"] },
    ],
    stack: [
      "Node.js", "Express", "MongoDB", "React", "Redux Toolkit", "Material UI",
      "React Native", "Expo", "Firebase", "Google Maps",
    ],
  },
  {
    slug: "real-estate-investment",
    name: "Real-estate investment platform",
    summary:
      "A platform, still in evaluation, where people buy shares in properties and receive rental profit.",
    role: "Freelance full-stack developer. I designed and built the API, most of the admin dashboard and the core of the mobile app.",
    period: "April to July 2026",
    status: "In evaluation, built with simulated identity and payment providers",
    featured: true,
    problem:
      "Selling a property in shares needs careful money handling: who owns what, what each person earns, and how to stop misuse.",
    work: [
      {
        title: "Shares, contracts and rentals",
        body: "Designed the data model and GraphQL API for properties, shares, contracts, rentals and settlements.",
      },
      {
        title: "Monthly settlement",
        body: "Built monthly settlement and profit distribution to shareholders.",
      },
      {
        title: "Fraud rules and risk rating",
        body: "Designed and built a fraud-rules module with 10 configurable rules and replay tooling, and a versioned risk rating that keeps a record of every result.",
      },
      {
        title: "Admin and mobile",
        body: "Built the admin pages for properties, risk, rentals, settlements and finance, and the mobile verification and purchase flow.",
      },
      {
        title: "Replaceable providers",
        body: "Put every outside provider behind an interface, so a simulated one can be replaced by a real one.",
      },
    ],
    system: [
      { layer: "People use", parts: ["Investor mobile app", "Admin dashboard"] },
      { layer: "API", parts: ["Shares and contracts", "Settlement", "Risk and fraud rules"] },
      { layer: "Providers", parts: ["Identity (simulated)", "Payment (simulated)"] },
      { layer: "Data", parts: ["PostgreSQL", "Redis"] },
    ],
    stack: [
      "NestJS", "GraphQL", "Prisma", "PostgreSQL", "Redis", "BullMQ", "React",
      "TanStack Table", "Tailwind CSS", "React Native", "Expo", "Docker", "GitHub Actions",
    ],
  },
  {
    slug: "zed",
    name: "Zed admin dashboard",
    summary: "The operations dashboard for a taxi booking app in Dubai.",
    role: "Full stack developer at Sphere IT. I led development of the admin dashboard and built features in the backend, as part of a larger team.",
    period: "2022 to 2024",
    status: "Delivered at Sphere IT",
    featured: false,
    problem:
      "The operations team needed one place to manage customers, drivers, bookings and fares, and to decide where the service runs.",
    work: [
      {
        title: "Dashboard",
        body: "Led development of the React dashboard for customers, drivers, bookings and fares, with role-based access for admin users.",
      },
      {
        title: "Service areas on a map",
        body: "Built tools for drawing service areas with the Google Maps API.",
      },
      {
        title: "Backend features",
        body: "Built bookings, OTP login, promotions and push notifications with NestJS, GraphQL and PostgreSQL.",
      },
    ],
    system: [
      { layer: "Operations use", parts: ["Admin dashboard", "Service area maps"] },
      { layer: "API", parts: ["Bookings", "Promotions", "Notifications"] },
      { layer: "Data", parts: ["PostgreSQL"] },
    ],
    stack: [
      "React", "TypeScript", "Redux Toolkit", "React Query", "Apollo GraphQL",
      "Material UI", "Google Maps", "NestJS", "MikroORM", "PostgreSQL",
    ],
    screens: [
      {
        src: "/work/zed-dashboard.webp",
        alt: "Zed admin dashboard showing the live map of Dubai with city and area filters",
        width: 1905,
        height: 1012,
      },
    ],
  },
  {
    slug: "autoaid",
    name: "AutoAid admin dashboard",
    summary: "The job management dashboard for a vehicle service app in India.",
    role: "Full stack developer at Sphere IT. I rebuilt the dashboard and delivered it, replacing the old one.",
    period: "2024",
    status: "Delivered at Sphere IT",
    featured: false,
    problem:
      "Staff needed to follow service jobs from request to payment, and match vehicle owners with technicians.",
    work: [
      {
        title: "Rebuilt dashboard",
        body: "Replaced the old dashboard with a new one covering jobs, customers, technicians, services, payments and reports.",
      },
      {
        title: "Working lists",
        body: "Built job tables with search and filters.",
      },
    ],
    system: [
      { layer: "Staff use", parts: ["Jobs", "Technicians", "Payments", "Reports"] },
      { layer: "State", parts: ["Redux Toolkit"] },
    ],
    stack: ["React", "TypeScript", "Redux Toolkit", "Material UI"],
    screens: [
      {
        src: "/work/autoaid-dashboard.webp",
        alt: "AutoAid dashboard showing a table of service jobs filled with test data",
        width: 998,
        height: 566,
      },
    ],
  },
  {
    slug: "e-ticketing",
    name: "E-ticketing and payment simulation",
    summary:
      "An event ticket shop with simulated card and QR payments, where every successful payment is recorded in a double-entry ledger.",
    role: "Personal project, built as a technical challenge. I designed and built all of it.",
    period: "November 2026",
    status: "Open source, runs locally with Docker Compose",
    featured: false,
    problem:
      "Selling a limited number of tickets needs care at two points: two buyers must not get the last ticket, and the money recorded must always match the orders.",
    work: [
      {
        title: "Four services behind one gateway",
        body: "An ASP.NET Core ticket service and NestJS payment, ledger and gateway services, each with its own PostgreSQL schema, and a React shop with a backoffice.",
      },
      {
        title: "No overselling",
        body: "Tickets are reserved in one atomic database update, and a reservation that is not paid expires after 15 minutes.",
      },
      {
        title: "Payments that are safe to repeat",
        body: "Repeating a payment request returns the first result instead of paying twice. A transactional outbox then confirms the order and posts to the ledger, with retries.",
      },
      {
        title: "Double-entry ledger",
        body: "Every payment becomes a balanced, append-only entry. If a paid order can no longer be confirmed, the amount is recorded as a refund owed and not as revenue.",
      },
    ],
    system: [
      { layer: "People use", parts: ["Ticket shop", "Backoffice"] },
      { layer: "API", parts: ["Gateway"] },
      { layer: "Services", parts: ["Tickets (.NET)", "Payments", "Ledger"] },
      { layer: "Data", parts: ["PostgreSQL, one schema per service"] },
    ],
    stack: [
      "NestJS", "ASP.NET Core", "React", "Vite", "TypeScript", "PostgreSQL", "OpenAPI",
      "Docker", "Kubernetes (K3s)", "GitHub Actions",
    ],
    links: [{ label: "View the code on GitHub", href: "https://github.com/ZainElabdeen/e-ticketing" }],
  },
  {
    slug: "raseed",
    name: "Raseed",
    summary:
      "An Arabic-first Android app for mobile airtime sellers in Sudan. It records sales, stock and customer debts on one phone, with no internet connection.",
    role: "Personal project. I designed and built all of it.",
    period: "November 2026",
    status: "Open source, version 1.0 can be downloaded from GitHub",
    featured: false,
    problem:
      "Airtime sellers need to know how much stock is left and who owes them money, on a phone that may have no connection.",
    work: [
      {
        title: "Sales in a few taps",
        body: "Record a sale as cash, Bankak or pay later. Stock and the customer's balance update together, and later payments settle the oldest sales first.",
      },
      {
        title: "Everything stays on the phone",
        body: "No account and no server. All data moves in one backup file, which is checked completely before it replaces anything.",
      },
      {
        title: "Arabic first",
        body: "Right-to-left screens, search that ignores diacritics and letter variants, and Arabic PDF reports to share or print. English is available in the settings.",
      },
    ],
    system: [
      { layer: "Seller uses", parts: ["Sales", "Customers", "Stock", "Reports"] },
      { layer: "Logic", parts: ["Balances", "Stock", "Backup checks"] },
      { layer: "Data", parts: ["SQLite on the phone"] },
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "SQLite", "DataStore"],
    links: [{ label: "View the code on GitHub", href: "https://github.com/ZainElabdeen/rassed-app" }],
  },
  {
    slug: "resume-builder",
    name: "Portfolio and resume builder",
    summary:
      "This website, and a private resume builder behind it with AI evaluation.",
    role: "Personal project. I designed and built all of it.",
    period: "2024 to present",
    status: "Open source",
    featured: false,
    problem:
      "Keeping several versions of a resume in step by hand goes wrong quickly.",
    work: [
      {
        title: "One profile, many resumes",
        body: "Pick the experience, education and skills for each resume, override details where needed, and see a live A4 preview that keeps sections together across pages.",
      },
      {
        title: "Job evaluation",
        body: "Paste a job description to get a match score, strengths, gaps and a suggested resume from a choice of AI providers.",
      },
      {
        title: "Public site without a database",
        body: "The pages you are reading come from typed files in the repository, so they stay up whether or not the private tool does.",
      },
    ],
    system: [
      { layer: "Public", parts: ["Static portfolio"] },
      { layer: "Private", parts: ["Resume editor", "Job evaluator"] },
      { layer: "Data", parts: ["MongoDB", "Typed content files"] },
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Prisma", "MongoDB", "Clerk", "Vercel AI SDK"],
    links: [{ label: "View the code on GitHub", href: "https://github.com/ZainElabdeen/portfolio-web" }],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export const getCover = (project: Project) =>
  project.screens?.find((screen) => screen.width > screen.height);
