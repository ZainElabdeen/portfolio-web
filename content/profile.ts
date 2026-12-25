export const profile = {
  name: "Zainelabdeen Elgraeed",
  role: "Senior full-stack engineer",
  location: "Abu Dhabi, UAE",
  email: "zainco30@gmail.com",
  linkedin: "https://www.linkedin.com/in/zainelabdeen-salah/",
  github: "https://github.com/ZainElabdeen",
  cv: "/CV.pdf",
  photo: "/zainelabdeen.webp",
  headline:
    "Senior full-stack engineer and technical lead building fintech, marketplace and real-estate products, from backend to web and mobile.",
  highlights: ["Abu Dhabi", "UAE Golden Visa", "8+ years of experience"],
  intro:
    "I design the architecture and write the code, mostly with React, React Native, Node.js and NestJS, for products people use in Arabic and English. I’m currently technical lead at a Saudi fintech.",
  about: [
    "I build complete products: the web and mobile apps people use, and the backend systems behind them. As a technical lead I own architecture decisions and still write code myself.",
    "I have worked on fintech, mobility, B2B e-commerce and real-estate products, some built new and some taken over while they were already live. I enjoy turning unclear business needs into simple, reliable software.",
  ],
  facts: [
    { label: "Based in", value: "Abu Dhabi, with a UAE Golden Visa" },
    { label: "Languages", value: "Arabic (native), English (professional)" },
    { label: "Working in software since", value: "2018" },
  ],
  description:
    "Senior full-stack engineer in Abu Dhabi. React, React Native, Node.js and NestJS products in Arabic and English, from interface to backend.",
} as const;

export type Role = {
  /** Anchor on the homepage. Other pages link to it, so keep it stable. */
  id: string;
  company: string;
  title: string;
  place: string;
  start: string;
  end: string;
  points: readonly string[];
};

export const experience: readonly Role[] = [
  {
    id: "saftaja",
    company: "Saftaja",
    title: "Senior Full Stack Developer (Technical Lead)",
    place: "Riyadh, remote, part-time",
    start: "Oct 2024",
    end: "Present",
    points: [
      "Lead architecture and engineering for compliance, merchant onboarding and terminal management products, from database and API design to web, mobile and deployment.",
      "Built the platform first as a NestJS monolith while requirements were still changing, then split it into domain-based services behind a single GraphQL gateway.",
      "Built transaction monitoring with Kafka and Flink SQL, with case management workflows for compliance teams.",
      "Built key features of a React 19 admin portal and an Expo mobile app in Arabic and English.",
      "Built multi-tenant foundations with API keys, usage plans and metering, using PostgreSQL Row-Level Security to isolate customer data.",
    ],
  },
  {
    id: "freelance",
    company: "Freelance",
    title: "Full Stack Developer",
    place: "Remote, alongside Saftaja",
    start: "Apr 2025",
    end: "Present",
    points: [
      "Extend NileFast, a live medical supplies marketplace: API, admin dashboard and customer app.",
      "Built the backend of a real-estate investment platform, with most of its admin dashboard and the core of its mobile app.",
    ],
  },
  {
    id: "sphere-it",
    company: "Sphere IT",
    title: "Full Stack Developer",
    place: "Dubai",
    start: "Mar 2022",
    end: "Oct 2024",
    points: [
      "Led development of the admin dashboard for Zed, a taxi booking app in Dubai, covering customers, drivers, bookings and fares.",
      "Built map tools for drawing service areas with the Google Maps API, and role-based access for admin users.",
      "Built backend features for Zed with NestJS, GraphQL and PostgreSQL, including bookings, OTP login, promotions and push notifications.",
      "Rebuilt and delivered the admin dashboard of AutoAid, a vehicle service app in India.",
    ],
  },
  {
    id: "musafer",
    company: "Musafer Information Technology",
    title: "Full Stack Engineer",
    place: "Khartoum",
    start: "Oct 2019",
    end: "Mar 2022",
    points: [
      "Built a customer-facing dashboard with React, Redux-Saga, Apollo Client and Material UI, in Arabic and English.",
      "Contributed to NestJS microservices that communicate through Kafka, gRPC and WebSockets, working with the backend team.",
      "Architected and deployed an on-premise Kubernetes cluster with KubeSpray, and validated its resilience and scalability for production services in the Dev/Test environment.",
    ],
  },
  {
    id: "nano",
    company: "Nano Technology",
    title: "Full Stack Developer",
    place: "Khartoum",
    start: "Apr 2018",
    end: "Oct 2019",
    points: [
      "Built responsive dashboards with React and Redux, and REST APIs with Node.js, Express and Sequelize.",
      "Added real-time features through Socket.io.",
    ],
  },
  {
    id: "gezira",
    company: "University of Gezira",
    title: "System Administrator, earlier Teaching Assistant",
    place: "Wad Medani",
    start: "Feb 2013",
    end: "Apr 2018",
    points: [
      "Ran web, DNS, mail and backup servers on FreeBSD, CentOS and Windows Server (2017 to 2018).",
      "Supported engineering students in networking, internet programming and image processing (2013 to 2015).",
    ],
  },
];

export const skills = [
  {
    id: "frontend",
    name: "Frontend",
    items: "React, Next.js, TypeScript, Redux Toolkit, React Query, Apollo Client, Zustand, React Hook Form, Tailwind CSS, Material UI",
  },
  {
    id: "mobile",
    name: "Mobile",
    items: "React Native, Expo, Expo Router, React Native Web, Firebase Cloud Messaging, over-the-air updates",
  },
  {
    id: "backend",
    name: "Backend",
    items: "Node.js, NestJS, Express, GraphQL, REST and OpenAPI, BullMQ, gRPC, WebSockets, Python (Django, FastAPI)",
  },
  {
    id: "data",
    name: "Data and streaming",
    items: "PostgreSQL, MongoDB, Redis, Prisma, Kafka, Flink SQL, Elasticsearch",
  },
  {
    id: "architecture",
    name: "Architecture",
    items: "Domain-driven design, microservices, modular monoliths, event-driven systems, multi-tenant SaaS, monorepos",
  },
  {
    id: "delivery",
    name: "Delivery and testing",
    items: "Docker, Kubernetes, Helm, GitLab CI, GitHub Actions, OpenTelemetry, Grafana, Jest, Vitest, React Testing Library, Cypress",
  },
] as const;

export type Certificate = { id: string; name: string; issuer: string; year: number };

export const education = {
  degree: "B.Sc. (Honours) in Computer Engineering Technology",
  school: "University of Gezira, Sudan",
  years: "2007 to 2012",
  certificates: [
    { id: "full-stack-developer", name: "Full Stack Developer: Front-End & Back-End From Scratch", issuer: "Meta", year: 2026 },
    { id: "front-end-developer", name: "Front-End Developer Professional Certificate", issuer: "Meta", year: 2026 },
    { id: "react-native", name: "React Native Specialization", issuer: "Meta", year: 2026 },
    { id: "django", name: "Django Web Framework", issuer: "Meta", year: 2026 },
    { id: "python", name: "Programming in Python", issuer: "Meta", year: 2026 },
    { id: "containers-on-aws", name: "Containerized Applications on AWS", issuer: "Coursera", year: 2025 },
    { id: "cypress", name: "Cypress End-to-End Testing", issuer: "Udemy", year: 2024 },
    { id: "tailwind", name: "Learn Tailwind CSS", issuer: "Scrimba", year: 2024 },
    { id: "javascript-security", name: "JavaScript Security", issuer: "Coursera", year: 2022 },
    { id: "containers", name: "Introduction to Containers with Docker, Kubernetes & OpenShift", issuer: "Coursera", year: 2021 },
    { id: "kubernetes", name: "Fundamentals of Kubernetes Deployment", issuer: "Coursera", year: 2021 },
    { id: "ansible", name: "Introduction to Ansible: The Fundamentals", issuer: "Coursera", year: 2021 },
    { id: "node-testing", name: "Node.js Unit Testing In-Depth", issuer: "Udemy", year: 2020 },
    { id: "node-server", name: "Server-side Development with NodeJS, Express and MongoDB", issuer: "Coursera", year: 2019 },
    { id: "agile", name: "Agile Software Development", issuer: "Coursera", year: 2019 },
    { id: "react-web", name: "Full-Stack Web Development with React", issuer: "Coursera", year: 2018 },
    { id: "react-native-coursera", name: "Multiplatform Mobile App Development with React Native", issuer: "Coursera", year: 2018 },
  ] satisfies readonly Certificate[],
  publication:
    "Evaluating the Performance of Common Background Subtraction Techniques, IJCSEE, 2013",
} as const;
