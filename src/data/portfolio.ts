import type { StaticImageData } from "next/image";
import bookhavenImage from "@/assets/projects/bookhaven.webp";
import onlineExamImage from "@/assets/projects/online-exam.webp";
import techMarketImage from "@/assets/projects/tech-market.webp";

/* -------------------------------------------------------------------------- */
/*  Every fact on the site comes from Mohamed's CV (and his public repos).    */
/*  Edit this file to update content — components only render what is here.  */
/* -------------------------------------------------------------------------- */

export const profile = {
  name: "Mohamed Shawky Helmy",
  shortName: "Mohamed Shawky",
  firstName: "Mohamed",
  initials: "MS",
  role: ".NET Backend Developer",
  location: "Egypt",
  email: "mohmedzeedan2222@gmail.com",
  phone: "+20 10 9174 3467",
  phoneHref: "tel:+201091743467",
  resume: "/Mohamed_Shawky_Helmy_CV.pdf",
  availability: "Open to new opportunities",
  intro:
    "I build secure, maintainable backends with C# and ASP.NET Core — RESTful APIs, background jobs and third-party integrations over REST, SFTP and OAuth 2.0.",
  description:
    "Mohamed Shawky Helmy is a .NET Backend Developer in Egypt building RESTful APIs and integration platforms with C#, ASP.NET Core, EF Core, PostgreSQL and SQL Server, with Clean Architecture, CQRS and JWT-based security.",
} as const;

export const socials = {
  github: "https://github.com/mohamedshawky70",
  linkedin: "https://www.linkedin.com/in/mohamed-shawky-a497611a8/",
  codeforces: "https://codeforces.com/profile/MO.SHAWKY?graphType=all",
  email: `mailto:${profile.email}`,
} as const;

export const navItems = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = "home" | (typeof navItems)[number]["id"];

/* ---------------------------------- About --------------------------------- */

export const about = {
  paragraphs: [
    "I'm Mohamed Shawky Helmy, a .NET Backend Developer from Egypt. I design and build the server side of products — RESTful APIs, background processing and system integrations — with C# and ASP.NET Core, and I care about keeping backends secure, maintainable and easy to extend.",
    "At TecSee GmbH I build AdlerDoo, a multi-marketplace integration platform that centralizes orders and product data from Lidl, PlentyMarkets and other marketplaces in PostgreSQL and forwards them automatically to Odoo ERP. Before that, at Tatweer, I helped migrate a legacy Windows-based ERP system to the web with ASP.NET Core Web APIs.",
    "My day-to-day toolkit covers PostgreSQL and SQL Server with EF Core, caching with Redis and HybridCache, Clean Architecture and CQRS, JWT and OAuth 2.0 security, and observability with Serilog and OpenTelemetry. A competitive-programming background — ICPC ECPC 2022 qualifier with 1,000+ solved problems — keeps my problem solving sharp.",
  ],
  facts: [
    { label: "Location", value: "Egypt" },
    { label: "Focus", value: "Backend · APIs · Integrations" },
    { label: "Degree", value: "B.Sc. Computer Science & AI" },
    { label: "Languages", value: "Arabic (Native) · English (Professional)" },
  ],
  stats: [
    { value: "1,000+", label: "Problems solved on Codeforces & LeetCode" },
    { value: "ICPC", label: "ECPC 2022 qualifier" },
    { value: ".NET 6–10", label: "Versions I've built with" },
  ],
  highlights: [
    {
      icon: "integrations",
      title: "Third-party integrations",
      text: "REST, SFTP and OAuth 2.0 integrations with marketplaces and ERP systems such as Lidl, PlentyMarkets and Odoo.",
    },
    {
      icon: "architecture",
      title: "Clean architecture",
      text: "Clean Architecture, CQRS with MediatR, Repository & Unit of Work, dependency injection and SOLID design.",
    },
    {
      icon: "security",
      title: "Secure APIs",
      text: "JWT with refresh tokens, OAuth 2.0, ASP.NET Core Identity and role-based access control.",
    },
    {
      icon: "performance",
      title: "Performance & reliability",
      text: "Redis and HybridCache caching, rate limiting, Hangfire background jobs, health checks and structured logging.",
    },
  ],
} as const;

/* --------------------------------- Skills --------------------------------- */

export type SkillGroup = {
  id: string;
  title: string;
  icon:
    | "languages"
    | "backend"
    | "api"
    | "data"
    | "architecture"
    | "security"
    | "integrations"
    | "observability"
    | "tools"
    | "ai";
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Languages & Fundamentals",
    icon: "languages",
    items: ["C#", "SQL", "C++", "OOP", "Data Structures", "Algorithms"],
  },
  {
    id: "backend",
    title: "Backend & Frameworks",
    icon: "backend",
    items: [
      ".NET 6 / 7 / 8 / 9 / 10",
      "ASP.NET Core Web API",
      "ASP.NET Core MVC",
      "Entity Framework Core",
      "LINQ",
      "Dapper",
      "Minimal APIs",
      "SignalR",
      "Hangfire",
      "Background Services",
      "FluentValidation",
    ],
  },
  {
    id: "api",
    title: "API Development",
    icon: "api",
    items: [
      "RESTful API Design",
      "API Versioning",
      "Rate Limiting",
      "Middleware",
      "Filters",
      "Problem Details",
      "OpenAPI",
      "Swagger",
      "Pagination",
      "CORS",
    ],
  },
  {
    id: "data",
    title: "Databases & Caching",
    icon: "data",
    items: [
      "PostgreSQL",
      "SQL Server",
      "EF Core Migrations",
      "Redis",
      "HybridCache",
      "In-Memory Caching",
      "Distributed Caching",
      "Output Caching",
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Patterns",
    icon: "architecture",
    items: ["Clean Architecture", "CQRS", "MediatR", "Repository & Unit of Work", "Dependency Injection", "SOLID"],
  },
  {
    id: "security",
    title: "Security",
    icon: "security",
    items: [
      "JWT & Refresh Tokens",
      "OAuth 2.0",
      "ASP.NET Core Identity",
      "Role-Based Access Control",
      "Data Protection",
    ],
  },
  {
    id: "integrations",
    title: "Integrations",
    icon: "integrations",
    items: [
      "REST APIs",
      "SFTP",
      "Odoo ERP",
      "PlentyMarkets",
      "Stripe",
      "WhatsApp Cloud API",
      "Cloudinary",
      "CSV Processing",
    ],
  },
  {
    id: "observability",
    title: "Logging & Observability",
    icon: "observability",
    items: ["Serilog", "Seq", "OpenTelemetry", "Health Checks", "Global Exception Handling"],
  },
  {
    id: "tools",
    title: "Tools & DevOps",
    icon: "tools",
    items: ["Git", "GitHub", "GitLab", "Docker", "Docker Compose", "Visual Studio", "VS Code"],
  },
  {
    id: "ai",
    title: "AI-Assisted Development",
    icon: "ai",
    items: [
      "GitHub Copilot",
      "Cursor",
      "ChatGPT",
      "Claude",
      "Code Generation",
      "Refactoring & Optimization",
      "Debugging & Troubleshooting",
      "Code Review",
      "Unit Test Generation",
      "Large & Legacy Codebases",
    ],
  },
];

/** Logos shown in the tilted marquee at the top of the Skills section. */
export const marqueeRows: { label: string; tech: string }[][] = [
  [
    { label: "C#", tech: "C#" },
    { label: ".NET", tech: ".NET" },
    { label: "ASP.NET Core", tech: "ASP.NET Core" },
    { label: "EF Core", tech: "EF Core" },
    { label: "PostgreSQL", tech: "PostgreSQL" },
    { label: "SQL Server", tech: "SQL Server" },
    { label: "Redis", tech: "Redis" },
    { label: "Docker", tech: "Docker" },
    { label: "SignalR", tech: "SignalR" },
    { label: "Hangfire", tech: "Hangfire" },
  ],
  [
    { label: "JWT", tech: "JWT" },
    { label: "OAuth 2.0", tech: "OAuth 2.0" },
    { label: "Swagger", tech: "Swagger" },
    { label: "OpenAPI", tech: "OpenAPI" },
    { label: "OpenTelemetry", tech: "OpenTelemetry" },
    { label: "Serilog", tech: "Serilog" },
    { label: "MediatR", tech: "MediatR" },
    { label: "Dapper", tech: "Dapper" },
    { label: "LINQ", tech: "LINQ" },
    { label: "SFTP", tech: "SFTP" },
  ],
  [
    { label: "Odoo ERP", tech: "Odoo ERP" },
    { label: "Stripe", tech: "Stripe" },
    { label: "WhatsApp API", tech: "WhatsApp Cloud API" },
    { label: "Cloudinary", tech: "Cloudinary" },
    { label: "Git", tech: "Git" },
    { label: "GitHub", tech: "GitHub" },
    { label: "GitLab", tech: "GitLab" },
    { label: "Visual Studio", tech: "Visual Studio" },
    { label: "VS Code", tech: "VS Code" },
    { label: "C++", tech: "C++" },
  ],
];

/* ------------------------------- Experience ------------------------------- */

export type Experience = {
  role: string;
  company: string;
  period: string;
  start: string;
  end?: string;
  current?: boolean;
  summary: string;
  /** Use **double asterisks** to emphasise key terms. */
  achievements: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    role: "Backend Developer",
    company: "TecSee GmbH",
    period: "Jan 2026 – Present",
    start: "2026-01",
    current: true,
    summary: "Building AdlerDoo, a multi-marketplace integration platform for orders and product data.",
    achievements: [
      "Built **AdlerDoo**, a multi-marketplace integration platform that centralizes orders and product data from **Lidl**, **PlentyMarkets** and other marketplaces in **PostgreSQL** and forwards them automatically to **Odoo ERP**.",
      "Delivered the **Lidl SFTP integration end to end** across the full cycle of products, stock, orders, tracking numbers, delays, cancellations and returns — parsing CSV files into domain entities and uploading updates back to Lidl.",
      "Developed the **PlentyMarkets REST API integration** with **OAuth 2.0** authentication, paginated data retrieval and multi-account support, enabling parallel synchronization across marketplace accounts.",
      "Automated order and product synchronization with Odoo ERP through scheduled **Hangfire** polling jobs.",
    ],
    stack: [
      "C#",
      "ASP.NET Core",
      "EF Core",
      "PostgreSQL",
      "Hangfire",
      "REST APIs",
      "OAuth 2.0",
      "SFTP",
      "CSV",
      "Odoo ERP",
    ],
  },
  {
    role: "Backend Developer",
    company: "Tatweer",
    period: "May 2025 – Oct 2025",
    start: "2025-05",
    end: "2025-10",
    summary: "Moved a legacy Windows-based ERP system to the web with ASP.NET Core Web APIs.",
    achievements: [
      "Migrated a **legacy Windows-based ERP system to a web application**, building ASP.NET Core Web APIs that replaced desktop functionality with scalable web services.",
      "Built and maintained backend APIs for core ERP modules — **HR, Employees, Sales, Purchasing and Reports** — implementing complex business logic and database operations.",
      "Refactored a monolith into **Clean Architecture** with the **Repository pattern** for maintainability and testability.",
      "Secured all API endpoints with **JWT-based authentication and authorization**.",
    ],
    stack: [
      "C#",
      ".NET Core",
      "ASP.NET Core Web API",
      "RESTful APIs",
      "JWT",
      "Clean Architecture",
      "Repository Pattern",
    ],
  },
];

/* -------------------------------- Projects -------------------------------- */

export type ProjectCategory = "professional" | "api" | "web";

export type Endpoint = {
  method: "GET" | "POST" | "PUT" | "DELETE" | "WS";
  path: string;
  note?: string;
};

export type ProjectVisual =
  | { kind: "image"; src: StaticImageData; alt: string }
  | {
      kind: "api";
      title: string;
      badge: string;
      endpoints: Endpoint[];
      footer: string[];
    }
  | { kind: "flow" };

export type Project = {
  id: string;
  title: string;
  name: string;
  category: ProjectCategory;
  framework: string;
  context: string;
  description: string;
  highlights: string[];
  stack: string[];
  github?: string;
  live?: string;
  private?: boolean;
  visual: ProjectVisual;
};

export const projectCategories: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "professional", label: "Professional" },
  { id: "api", label: "Web APIs" },
  { id: "web", label: "Web Apps" },
];

export const projects: Project[] = [
  {
    id: "adlerdoo",
    title: "AdlerDoo — Multi-Marketplace Integration Platform",
    name: "AdlerDoo",
    category: "professional",
    framework: "ASP.NET Core",
    context: "TecSee GmbH · Professional work",
    description:
      "A multi-marketplace integration platform that centralizes orders and product data from Lidl, PlentyMarkets and other marketplaces in PostgreSQL and forwards them automatically to Odoo ERP.",
    highlights: [
      "End-to-end Lidl SFTP integration: products, stock, orders, tracking numbers, delays, cancellations and returns via CSV.",
      "PlentyMarkets REST integration with OAuth 2.0, paginated retrieval and parallel multi-account sync.",
      "Scheduled Hangfire polling jobs keep orders and products in sync with Odoo ERP.",
    ],
    stack: ["C#", "ASP.NET Core", "EF Core", "PostgreSQL", "Hangfire", "OAuth 2.0", "SFTP", "CSV", "Odoo ERP"],
    private: true,
    visual: { kind: "flow" },
  },
  {
    id: "bookhaven",
    title: "BookHaven — Library Management System",
    name: "BookHaven",
    category: "web",
    framework: "ASP.NET Core MVC · .NET 8",
    context: "Personal project",
    description:
      "A book-rental management system built with Clean Architecture — ASP.NET Core Identity roles, email and WhatsApp Cloud API notifications, Cloudinary image hosting for faster page loads, and Excel/PDF reports.",
    highlights: [
      "Clean Architecture with Generic Repository & Unit of Work.",
      "Role-based access with ASP.NET Core Identity.",
      "Email and WhatsApp Cloud API notifications, plus Excel/PDF reporting.",
    ],
    stack: [
      "ASP.NET Core MVC",
      "EF Core",
      "SQL Server",
      "Generic Repository & Unit of Work",
      "AutoMapper",
      "Hangfire",
      "WhatsApp Cloud API",
      "Cloudinary",
      "Bootstrap",
      "jQuery",
    ],
    github: "https://github.com/mohamedshawky70/Library--Management--System",
    live: "https://bookhaven.runasp.net/",
    visual: {
      kind: "image",
      src: bookhavenImage,
      alt: "BookHaven home page with links to the dashboard and the book finder, and a list of newly added books",
    },
  },
  {
    id: "tech-market",
    title: "Tech Market — E-Commerce Platform",
    name: "Tech Market",
    category: "web",
    framework: "ASP.NET Core MVC · .NET 9",
    context: "Personal project",
    description:
      "A full-featured e-commerce application with Stripe payments, order management, ASP.NET Core Identity roles and an admin dashboard for products, categories, users and roles.",
    highlights: [
      "Stripe payments and order management.",
      "Admin dashboard for products, categories, users and roles.",
      "Repository & Unit of Work with paginated jQuery DataTables.",
    ],
    stack: [
      "ASP.NET Core MVC",
      "EF Core",
      "LINQ",
      "SQL Server",
      "Stripe",
      "Repository & Unit of Work",
      "Pagination",
      "jQuery DataTables",
    ],
    github: "https://github.com/mohamedshawky70/Tech_Market",
    live: "https://techmarket.runasp.net/",
    visual: {
      kind: "image",
      src: techMarketImage,
      alt: "Tech Market storefront showing a grid of products with prices and View details buttons",
    },
  },
  {
    id: "education-api",
    title: "Education Management System API",
    name: "Education API",
    category: "api",
    framework: "ASP.NET Core Web API · .NET 9",
    context: "Personal project",
    description:
      "A RESTful API for students, teachers, departments, subjects and enrollments — JWT with refresh tokens, HybridCache to cut query times, rate limiting, API versioning and health checks.",
    highlights: [
      "JWT authentication with refresh tokens and token revocation.",
      "HybridCache on hot reads, rate-limiting policies and versioned endpoints.",
      "FluentValidation, Serilog and audit logging on a Clean Architecture base.",
    ],
    stack: [
      "ASP.NET Core Web API",
      "Clean Architecture",
      "EF Core",
      "SQL Server",
      "FluentValidation",
      "Mapster",
      "Hangfire",
      "Serilog",
      "Audit Logging",
    ],
    github: "https://github.com/mohamedshawky70/Education--Management--System",
    visual: {
      kind: "api",
      title: "School.Api",
      badge: "REST · v2",
      endpoints: [
        { method: "POST", path: "/Auth", note: "JWT" },
        { method: "POST", path: "/Auth/refresh", note: "Refresh token" },
        { method: "GET", path: "/api/v2/Student", note: "Cached · rate-limited" },
        { method: "POST", path: "/api/Teacher" },
        { method: "GET", path: "/api/Assignment/{id}" },
        { method: "PUT", path: "/api/User/toggle-status/{id}" },
      ],
      footer: ["JWT", "HybridCache", "Rate limiting", "API versioning", "Health checks"],
    },
  },
  {
    id: "chat-api",
    title: "Real-Time Chat Application API",
    name: "Chat API",
    category: "api",
    framework: "ASP.NET Core Web API · .NET 10",
    context: "Personal project",
    description:
      "A real-time messaging API built on SignalR with private and group chats, file and media sharing, read receipts, message pinning and user blocking, secured with JWT and refresh tokens.",
    highlights: [
      "SignalR hub for private and group messaging.",
      "File and media sharing, read receipts and message pinning.",
      "User blocking, JWT with refresh tokens and the Result pattern.",
    ],
    stack: [
      "ASP.NET Core Web API",
      "SignalR",
      "EF Core",
      "SQL Server",
      "ASP.NET Core Identity",
      "FluentValidation",
      "Result Pattern",
      "Hangfire",
      "Serilog",
      "CORS",
    ],
    github: "https://github.com/mohamedshawky70/Chat--Application",
    visual: {
      kind: "api",
      title: "ChatApplication.API",
      badge: "SignalR · REST",
      endpoints: [
        { method: "WS", path: "/chatHub", note: "SignalR" },
        { method: "POST", path: "/api/Messages/private" },
        { method: "POST", path: "/api/Messages/room" },
        { method: "PUT", path: "/api/Messages/pin/{messageId}" },
        { method: "PUT", path: "/api/Messages/mark_read/{messageId}" },
        { method: "POST", path: "/api/Auth/refresh-token", note: "JWT" },
      ],
      footer: ["SignalR", "JWT", "Read receipts", "Media sharing", "User blocking"],
    },
  },
  {
    id: "online-exam",
    title: "Online Exam System — Graduation Project",
    name: "Online Exam System",
    category: "web",
    framework: "ASP.NET MVC · .NET 6",
    context: "Graduation project",
    description:
      "My graduation project: an online exam system where teachers create and manage exams, and students join with an exam code and receive their results instantly.",
    highlights: [
      "Exam creation with settings and question management.",
      "Teacher dashboard and exam list.",
      "Instant results when a student submits.",
    ],
    stack: ["ASP.NET MVC", "C#", "SQL Server", "Bootstrap"],
    github: "https://github.com/mohamedshawky70/OnlineExamGraduateProject",
    visual: {
      kind: "image",
      src: onlineExamImage,
      alt: "Online Exam System home page with a Make Exam button and a field to join an exam by ID",
    },
  },
];

/* ------------------------- Education & certificates ----------------------- */

export const education = {
  degree: "Bachelor's Degree in Computer Science & Artificial Intelligence",
  period: "Sep 2019 – Jun 2023",
  grade: "Very Good",
  project: {
    name: "Online Exam System (MVC)",
    github: "https://github.com/mohamedshawky70/OnlineExamGraduateProject",
  },
};

export type Certification = {
  title: string;
  issuer: string;
  date: string;
  icon: "course" | "trophy" | "network" | "code";
  description?: string;
  topics?: string[];
  links?: { label: string; href: string }[];
};

export const certifications: Certification[] = [
  {
    title: "Mastering ASP.NET Core: Concepts to Production-Ready APIs",
    issuer: "Metigator",
    date: "Aug 2026",
    icon: "course",
    topics: [
      "Minimal APIs",
      "Middleware",
      "Filters",
      "OpenAPI",
      "Dapper",
      "Caching",
      "Docker",
      "OpenTelemetry",
      "Background Services",
    ],
  },
  {
    title: "Competitive Programming — ICPC ECPC 2022 Qualifier",
    issuer: "ICPC · ECPC",
    date: "Aug 2022",
    icon: "trophy",
    description:
      "Solved 1,000+ problems on Codeforces and LeetCode using advanced algorithms and optimization techniques.",
    links: [
      {
        label: "Certificate",
        href: "https://github.com/mohamedshawky70/Certificates/blob/main/ECPC%20qualification.png",
      },
      { label: "Codeforces profile", href: "https://codeforces.com/profile/MO.SHAWKY?graphType=all" },
    ],
  },
  {
    title: "CCNA v7 Training Program",
    issuer: "Digital Egypt Youth Program, NTI",
    date: "Sep 2021",
    icon: "network",
    description: "Completed with a score of 92%.",
    links: [
      {
        label: "Certificate",
        href: "https://github.com/mohamedshawky70/Certificates/blob/main/CCNA.pdf",
      },
    ],
  },
  {
    title: "Samsung Innovation Campus — Coding & Programming",
    issuer: "Samsung Egypt",
    date: "Dec 2020",
    icon: "code",
    links: [
      {
        label: "Certificate",
        href: "https://github.com/mohamedshawky70/Certificates/blob/main/SAMSUNG%20INNOVATINO%20CAMPUS.png",
      },
    ],
  },
];

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "English", level: "Professional proficiency" },
];
