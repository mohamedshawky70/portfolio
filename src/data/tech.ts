import type { ComponentType, CSSProperties } from "react";
import {
  ArrowLeftRight,
  Blocks,
  Boxes,
  Braces,
  BrainCircuit,
  Bug,
  CalendarClock,
  CheckCheck,
  ClipboardList,
  CodeXml,
  Cog,
  Database,
  DatabaseBackup,
  DatabaseZap,
  FileSpreadsheet,
  FlaskConical,
  FolderTree,
  Fingerprint,
  FolderSync,
  Funnel,
  Gauge,
  GitBranch,
  GitPullRequest,
  Globe,
  HeartPulse,
  Layers,
  ListChecks,
  ListFilter,
  ListOrdered,
  LockKeyhole,
  MemoryStick,
  Network,
  Plug,
  RadioTower,
  RefreshCcw,
  ScrollText,
  SearchCode,
  ShieldAlert,
  Split,
  Store,
  TriangleAlert,
  UserCog,
  WandSparkles,
  Workflow,
  Zap,
} from "lucide-react";
import { BsOpenai } from "react-icons/bs";
import { DiMsqlServer } from "react-icons/di";
import {
  SiBootstrap,
  SiClaude,
  SiClaudecode,
  SiCloudinary,
  SiCplusplus,
  SiCursor,
  SiDocker,
  SiDotnet,
  SiGit,
  SiGithub,
  SiGithubcopilot,
  SiGitlab,
  SiJquery,
  SiJsonwebtokens,
  SiOdoo,
  SiOpenapiinitiative,
  SiOpentelemetry,
  SiPostgresql,
  SiRedis,
  SiStripe,
  SiSwagger,
  SiWhatsapp,
} from "react-icons/si";
import { TbApi, TbBrandCSharp, TbBrandOauth, TbBrandVisualStudio, TbBrandVscode, TbSql } from "react-icons/tb";

export type IconComponent = ComponentType<{
  className?: string;
  style?: CSSProperties;
  size?: number | string;
  "aria-hidden"?: boolean;
}>;

/** Every distinct icon, rendered once into an SVG sprite (see TechSprite). */
export const techIconSet = {
  "ti-code-xml": CodeXml,
  "ti-github-copilot": SiGithubcopilot,
  "ti-cursor": SiCursor,
  "ti-claude": SiClaude,
  "ti-openai": BsOpenai,
  "ti-claude-code": SiClaudecode,
  "ti-wand-sparkles": WandSparkles,
  "ti-refresh": RefreshCcw,
  "ti-bug": Bug,
  "ti-git-pull-request": GitPullRequest,
  "ti-flask": FlaskConical,
  "ti-folder-tree": FolderTree,
  "ti-brand-c-sharp": TbBrandCSharp,
  "ti-sql": TbSql,
  "ti-cplusplus": SiCplusplus,
  "ti-boxes": Boxes,
  "ti-network": Network,
  "ti-brain-circuit": BrainCircuit,
  "ti-dotnet": SiDotnet,
  "ti-database-zap": DatabaseZap,
  "ti-list-filter": ListFilter,
  "ti-zap": Zap,
  "ti-braces": Braces,
  "ti-radio-tower": RadioTower,
  "ti-calendar-clock": CalendarClock,
  "ti-cog": Cog,
  "ti-list-checks": ListChecks,
  "ti-arrow-left-right": ArrowLeftRight,
  "ti-check-check": CheckCheck,
  "ti-clipboard-list": ClipboardList,
  "ti-api": TbApi,
  "ti-git-branch": GitBranch,
  "ti-gauge": Gauge,
  "ti-layers": Layers,
  "ti-funnel": Funnel,
  "ti-triangle-alert": TriangleAlert,
  "ti-openapiinitiative": SiOpenapiinitiative,
  "ti-swagger": SiSwagger,
  "ti-list-ordered": ListOrdered,
  "ti-globe": Globe,
  "ti-postgresql": SiPostgresql,
  "ti-msql-server": DiMsqlServer,
  "ti-database-backup": DatabaseBackup,
  "ti-redis": SiRedis,
  "ti-memory-stick": MemoryStick,
  "ti-jsonwebtokens": SiJsonwebtokens,
  "ti-brand-oauth": TbBrandOauth,
  "ti-fingerprint": Fingerprint,
  "ti-user-cog": UserCog,
  "ti-lock-keyhole": LockKeyhole,
  "ti-split": Split,
  "ti-workflow": Workflow,
  "ti-database": Database,
  "ti-plug": Plug,
  "ti-blocks": Blocks,
  "ti-scroll-text": ScrollText,
  "ti-search-code": SearchCode,
  "ti-opentelemetry": SiOpentelemetry,
  "ti-heart-pulse": HeartPulse,
  "ti-shield-alert": ShieldAlert,
  "ti-folder-sync": FolderSync,
  "ti-odoo": SiOdoo,
  "ti-store": Store,
  "ti-stripe": SiStripe,
  "ti-whatsapp": SiWhatsapp,
  "ti-cloudinary": SiCloudinary,
  "ti-file-spreadsheet": FileSpreadsheet,
  "ti-git": SiGit,
  "ti-github": SiGithub,
  "ti-gitlab": SiGitlab,
  "ti-docker": SiDocker,
  "ti-brand-visual-studio": TbBrandVisualStudio,
  "ti-brand-vscode": TbBrandVscode,
  "ti-bootstrap": SiBootstrap,
  "ti-jquery": SiJquery,
} satisfies Record<string, IconComponent>;

type TechIconId = keyof typeof techIconSet;

export type TechMeta = {
  icon: TechIconId;
  /** Brand colour; omitted to inherit the surrounding text colour. */
  color?: string;
};

const DOTNET = "#7C5CFF";
const TEAL = "#4DA39E";
const TEAL_LIGHT = "#77C5C0";

/**
 * Icon + colour for every technology mentioned on the site.
 * Brand logos come from Simple Icons / Tabler; concepts without a logo use a
 * Lucide icon that describes what the technology does.
 */
const tech: Record<string, TechMeta> = {
  // Languages & fundamentals
  "C#": { icon: "ti-brand-c-sharp", color: "#A179DC" },
  SQL: { icon: "ti-sql", color: "#F29111" },
  "C++": { icon: "ti-cplusplus", color: "#3E8BD3" },
  OOP: { icon: "ti-boxes", color: TEAL },
  "Data Structures": { icon: "ti-network", color: TEAL },
  Algorithms: { icon: "ti-brain-circuit", color: TEAL },

  // .NET & backend
  ".NET": { icon: "ti-dotnet", color: DOTNET },
  ".NET 6 / 7 / 8 / 9 / 10": { icon: "ti-dotnet", color: DOTNET },
  ".NET Core": { icon: "ti-dotnet", color: DOTNET },
  "ASP.NET Core": { icon: "ti-dotnet", color: DOTNET },
  "ASP.NET Core Web API": { icon: "ti-dotnet", color: DOTNET },
  "ASP.NET Core MVC": { icon: "ti-dotnet", color: DOTNET },
  "ASP.NET MVC": { icon: "ti-dotnet", color: DOTNET },
  "Entity Framework Core": { icon: "ti-database-zap", color: TEAL },
  "EF Core": { icon: "ti-database-zap", color: TEAL },
  LINQ: { icon: "ti-list-filter", color: TEAL },
  Dapper: { icon: "ti-zap", color: "#FACC15" },
  "Minimal APIs": { icon: "ti-braces", color: TEAL },
  SignalR: { icon: "ti-radio-tower", color: TEAL_LIGHT },
  Hangfire: { icon: "ti-calendar-clock", color: "#F97316" },
  "Background Services": { icon: "ti-cog", color: TEAL },
  FluentValidation: { icon: "ti-list-checks", color: "#34D399" },
  AutoMapper: { icon: "ti-arrow-left-right", color: TEAL },
  Mapster: { icon: "ti-arrow-left-right", color: TEAL },
  "Result Pattern": { icon: "ti-check-check", color: "#34D399" },
  "Audit Logging": { icon: "ti-clipboard-list", color: TEAL },

  // API development
  "RESTful API Design": { icon: "ti-api", color: TEAL_LIGHT },
  "RESTful APIs": { icon: "ti-api", color: TEAL_LIGHT },
  "REST APIs": { icon: "ti-api", color: TEAL_LIGHT },
  "API Versioning": { icon: "ti-git-branch", color: TEAL },
  "Rate Limiting": { icon: "ti-gauge", color: "#F472B6" },
  Middleware: { icon: "ti-layers", color: TEAL },
  Filters: { icon: "ti-funnel", color: TEAL },
  "Problem Details": { icon: "ti-triangle-alert", color: "#FBBF24" },
  OpenAPI: { icon: "ti-openapiinitiative", color: "#6BA539" },
  Swagger: { icon: "ti-swagger", color: "#85EA2D" },
  Pagination: { icon: "ti-list-ordered", color: TEAL },
  CORS: { icon: "ti-globe", color: TEAL_LIGHT },

  // Databases & caching
  PostgreSQL: { icon: "ti-postgresql", color: "#5B8DEF" },
  "SQL Server": { icon: "ti-msql-server", color: "#E0383E" },
  "EF Core Migrations": { icon: "ti-database-backup", color: TEAL },
  Redis: { icon: "ti-redis", color: "#FF4438" },
  HybridCache: { icon: "ti-zap", color: "#FACC15" },
  "In-Memory Caching": { icon: "ti-memory-stick", color: TEAL },
  "Distributed Caching": { icon: "ti-network", color: TEAL },
  "Output Caching": { icon: "ti-gauge", color: TEAL },

  // Security
  JWT: { icon: "ti-jsonwebtokens", color: "#FB015B" },
  "JWT & Refresh Tokens": { icon: "ti-jsonwebtokens", color: "#FB015B" },
  "OAuth 2.0": { icon: "ti-brand-oauth", color: "#A3A3A3" },
  "ASP.NET Core Identity": { icon: "ti-fingerprint", color: TEAL },
  "Role-Based Access Control": { icon: "ti-user-cog", color: TEAL },
  "Data Protection": { icon: "ti-lock-keyhole", color: TEAL },

  // Architecture & patterns
  "Clean Architecture": { icon: "ti-layers", color: TEAL },
  CQRS: { icon: "ti-split", color: TEAL },
  MediatR: { icon: "ti-workflow", color: TEAL },
  "Repository & Unit of Work": { icon: "ti-database", color: TEAL },
  "Generic Repository & Unit of Work": { icon: "ti-database", color: TEAL },
  "Repository Pattern": { icon: "ti-database", color: TEAL },
  "Dependency Injection": { icon: "ti-plug", color: TEAL },
  SOLID: { icon: "ti-blocks", color: TEAL },

  // Logging & observability
  Serilog: { icon: "ti-scroll-text", color: TEAL_LIGHT },
  Seq: { icon: "ti-search-code", color: TEAL_LIGHT },
  OpenTelemetry: { icon: "ti-opentelemetry", color: "#F5A800" },
  "Health Checks": { icon: "ti-heart-pulse", color: "#F43F5E" },
  "Global Exception Handling": { icon: "ti-shield-alert", color: "#FB923C" },

  // Integrations
  SFTP: { icon: "ti-folder-sync", color: TEAL_LIGHT },
  "Odoo ERP": { icon: "ti-odoo", color: "#B26A9F" },
  PlentyMarkets: { icon: "ti-store", color: "#F87171" },
  Stripe: { icon: "ti-stripe", color: "#635BFF" },
  "WhatsApp Cloud API": { icon: "ti-whatsapp", color: "#25D366" },
  Cloudinary: { icon: "ti-cloudinary", color: "#5B6EF0" },
  "CSV Processing": { icon: "ti-file-spreadsheet", color: "#34D399" },
  CSV: { icon: "ti-file-spreadsheet", color: "#34D399" },

  // Tools & DevOps
  Git: { icon: "ti-git", color: "#F05032" },
  GitHub: { icon: "ti-github" },
  GitLab: { icon: "ti-gitlab", color: "#FC6D26" },
  Docker: { icon: "ti-docker", color: "#2496ED" },
  "Docker Compose": { icon: "ti-docker", color: "#2496ED" },
  "Visual Studio": { icon: "ti-brand-visual-studio", color: "#9B6BD6" },
  "VS Code": { icon: "ti-brand-vscode", color: "#3BA5F5" },

  // AI-assisted development
  "GitHub Copilot": { icon: "ti-github-copilot" },
  Cursor: { icon: "ti-cursor" },
  ChatGPT: { icon: "ti-openai" },
  Claude: { icon: "ti-claude", color: "#D97757" },
  "Claude Code": { icon: "ti-claude-code", color: "#D97757" },
  "Code Generation": { icon: "ti-wand-sparkles", color: TEAL },
  "Refactoring & Optimization": { icon: "ti-refresh", color: TEAL },
  "Debugging & Troubleshooting": { icon: "ti-bug", color: TEAL },
  "Code Review": { icon: "ti-git-pull-request", color: TEAL },
  "Unit Test Generation": { icon: "ti-flask", color: TEAL },
  "Large & Legacy Codebases": { icon: "ti-folder-tree", color: TEAL },

  // Front-end pieces used inside the MVC projects
  Bootstrap: { icon: "ti-bootstrap", color: "#9B72E0" },
  jQuery: { icon: "ti-jquery", color: "#3B8FD6" },
  "jQuery DataTables": { icon: "ti-jquery", color: "#3B8FD6" },
};

const fallback: TechMeta = { icon: "ti-code-xml" };

export function getTech(name: string): TechMeta {
  return tech[name] ?? fallback;
}
