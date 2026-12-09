import type { ComponentType, CSSProperties } from "react";
import {
  ArrowLeftRight,
  Blocks,
  Boxes,
  Braces,
  BrainCircuit,
  CalendarClock,
  CheckCheck,
  ClipboardList,
  CodeXml,
  Cog,
  Database,
  DatabaseBackup,
  DatabaseZap,
  FileSpreadsheet,
  Fingerprint,
  FolderSync,
  Funnel,
  Gauge,
  GitBranch,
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
  ScrollText,
  SearchCode,
  ShieldAlert,
  Split,
  Store,
  TriangleAlert,
  UserCog,
  Workflow,
  Zap,
} from "lucide-react";
import { DiMsqlServer } from "react-icons/di";
import {
  SiBootstrap,
  SiCloudinary,
  SiCplusplus,
  SiDocker,
  SiDotnet,
  SiGit,
  SiGithub,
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
const VIOLET = "#A78BFA";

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
  OOP: { icon: "ti-boxes", color: VIOLET },
  "Data Structures": { icon: "ti-network", color: VIOLET },
  Algorithms: { icon: "ti-brain-circuit", color: VIOLET },

  // .NET & backend
  ".NET": { icon: "ti-dotnet", color: DOTNET },
  ".NET 6 / 7 / 8 / 9 / 10": { icon: "ti-dotnet", color: DOTNET },
  ".NET Core": { icon: "ti-dotnet", color: DOTNET },
  "ASP.NET Core": { icon: "ti-dotnet", color: DOTNET },
  "ASP.NET Core Web API": { icon: "ti-dotnet", color: DOTNET },
  "ASP.NET Core MVC": { icon: "ti-dotnet", color: DOTNET },
  "ASP.NET MVC": { icon: "ti-dotnet", color: DOTNET },
  "Entity Framework Core": { icon: "ti-database-zap", color: VIOLET },
  "EF Core": { icon: "ti-database-zap", color: VIOLET },
  LINQ: { icon: "ti-list-filter", color: VIOLET },
  Dapper: { icon: "ti-zap", color: "#FACC15" },
  "Minimal APIs": { icon: "ti-braces", color: VIOLET },
  SignalR: { icon: "ti-radio-tower", color: "#38BDF8" },
  Hangfire: { icon: "ti-calendar-clock", color: "#F97316" },
  "Background Services": { icon: "ti-cog", color: VIOLET },
  FluentValidation: { icon: "ti-list-checks", color: "#34D399" },
  AutoMapper: { icon: "ti-arrow-left-right", color: VIOLET },
  Mapster: { icon: "ti-arrow-left-right", color: VIOLET },
  "Result Pattern": { icon: "ti-check-check", color: "#34D399" },
  "Audit Logging": { icon: "ti-clipboard-list", color: VIOLET },

  // API development
  "RESTful API Design": { icon: "ti-api", color: "#22D3EE" },
  "RESTful APIs": { icon: "ti-api", color: "#22D3EE" },
  "REST APIs": { icon: "ti-api", color: "#22D3EE" },
  "API Versioning": { icon: "ti-git-branch", color: VIOLET },
  "Rate Limiting": { icon: "ti-gauge", color: "#F472B6" },
  Middleware: { icon: "ti-layers", color: VIOLET },
  Filters: { icon: "ti-funnel", color: VIOLET },
  "Problem Details": { icon: "ti-triangle-alert", color: "#FBBF24" },
  OpenAPI: { icon: "ti-openapiinitiative", color: "#6BA539" },
  Swagger: { icon: "ti-swagger", color: "#85EA2D" },
  Pagination: { icon: "ti-list-ordered", color: VIOLET },
  CORS: { icon: "ti-globe", color: "#38BDF8" },

  // Databases & caching
  PostgreSQL: { icon: "ti-postgresql", color: "#5B8DEF" },
  "SQL Server": { icon: "ti-msql-server", color: "#E0383E" },
  "EF Core Migrations": { icon: "ti-database-backup", color: VIOLET },
  Redis: { icon: "ti-redis", color: "#FF4438" },
  HybridCache: { icon: "ti-zap", color: "#FACC15" },
  "In-Memory Caching": { icon: "ti-memory-stick", color: VIOLET },
  "Distributed Caching": { icon: "ti-network", color: VIOLET },
  "Output Caching": { icon: "ti-gauge", color: VIOLET },

  // Security
  JWT: { icon: "ti-jsonwebtokens", color: "#FB015B" },
  "JWT & Refresh Tokens": { icon: "ti-jsonwebtokens", color: "#FB015B" },
  "OAuth 2.0": { icon: "ti-brand-oauth", color: "#A3A3A3" },
  "ASP.NET Core Identity": { icon: "ti-fingerprint", color: VIOLET },
  "Role-Based Access Control": { icon: "ti-user-cog", color: VIOLET },
  "Data Protection": { icon: "ti-lock-keyhole", color: VIOLET },

  // Architecture & patterns
  "Clean Architecture": { icon: "ti-layers", color: VIOLET },
  CQRS: { icon: "ti-split", color: VIOLET },
  MediatR: { icon: "ti-workflow", color: VIOLET },
  "Repository & Unit of Work": { icon: "ti-database", color: VIOLET },
  "Generic Repository & Unit of Work": { icon: "ti-database", color: VIOLET },
  "Repository Pattern": { icon: "ti-database", color: VIOLET },
  "Dependency Injection": { icon: "ti-plug", color: VIOLET },
  SOLID: { icon: "ti-blocks", color: VIOLET },

  // Logging & observability
  Serilog: { icon: "ti-scroll-text", color: "#38BDF8" },
  Seq: { icon: "ti-search-code", color: "#38BDF8" },
  OpenTelemetry: { icon: "ti-opentelemetry", color: "#F5A800" },
  "Health Checks": { icon: "ti-heart-pulse", color: "#F43F5E" },
  "Global Exception Handling": { icon: "ti-shield-alert", color: "#FB923C" },

  // Integrations
  SFTP: { icon: "ti-folder-sync", color: "#22D3EE" },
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

  // Front-end pieces used inside the MVC projects
  Bootstrap: { icon: "ti-bootstrap", color: "#9B72E0" },
  jQuery: { icon: "ti-jquery", color: "#3B8FD6" },
  "jQuery DataTables": { icon: "ti-jquery", color: "#3B8FD6" },
};

const fallback: TechMeta = { icon: "ti-code-xml" };

export function getTech(name: string): TechMeta {
  return tech[name] ?? fallback;
}
