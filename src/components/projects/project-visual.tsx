import Image from "next/image";
import type { ReactNode } from "react";
import { ChevronDown, ChevronRight, Globe, Lock, Plus, Store } from "lucide-react";
import { SiLidl, SiOdoo } from "react-icons/si";
import type { Endpoint, Project } from "@/data/portfolio";
import { TechIcon } from "@/components/ui/tech";
import { cn } from "@/lib/utils";

const methodStyles: Record<Endpoint["method"], string> = {
  GET: "bg-[#61affe]/15 text-[#7dbcff] ring-[#61affe]/40",
  POST: "bg-[#49cc90]/15 text-[#5fe0a3] ring-[#49cc90]/40",
  PUT: "bg-[#fca130]/15 text-[#ffb35c] ring-[#fca130]/40",
  DELETE: "bg-[#f93e3e]/15 text-[#ff6b6b] ring-[#f93e3e]/40",
  WS: "bg-[#a78bfa]/15 text-[#c4b5fd] ring-[#a78bfa]/40",
};

function WindowDots() {
  return (
    <span className="flex gap-1.5" aria-hidden="true">
      <span className="size-2.5 rounded-full bg-[#ff5f57]" />
      <span className="size-2.5 rounded-full bg-[#febc2e]" />
      <span className="size-2.5 rounded-full bg-[#28c840]" />
    </span>
  );
}

/** Terminal-style list of real endpoints from the project's API. */
function ApiVisual({ visual }: { visual: Extract<Project["visual"], { kind: "api" }> }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#0c0c12] bg-[radial-gradient(120%_90%_at_100%_0%,rgb(124_58_237/0.22),transparent_60%)] font-mono text-zinc-300">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
        <WindowDots />
        <span className="truncate text-[0.7rem] text-zinc-400">{visual.title}</span>
        <span className="ml-auto shrink-0 rounded-full bg-violet-500/15 px-2 py-0.5 text-[0.62rem] text-violet-300 ring-1 ring-violet-400/30 ring-inset">
          {visual.badge}
        </span>
      </div>
      <ul className="flex flex-1 flex-col justify-center gap-1.5 px-4 py-2 sm:gap-2">
        {visual.endpoints.map((endpoint, index) => (
          <li
            key={`${endpoint.method}-${endpoint.path}`}
            className={cn(
              "items-center gap-2.5 text-[0.68rem] sm:text-[0.72rem]",
              index > 3 ? "hidden sm:flex" : "flex",
            )}
          >
            <span
              className={cn(
                "w-12 shrink-0 rounded px-1.5 py-0.5 text-center text-[0.6rem] font-bold ring-1 ring-inset",
                methodStyles[endpoint.method],
              )}
            >
              {endpoint.method}
            </span>
            <span className="truncate text-zinc-200">{endpoint.path}</span>
            {endpoint.note && (
              <span className="ml-auto hidden shrink-0 text-[0.62rem] text-zinc-500 sm:inline">{endpoint.note}</span>
            )}
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-4 py-2">
        {visual.footer.map((tag) => (
          <span key={tag} className="rounded bg-white/5 px-1.5 py-0.5 text-[0.6rem] text-zinc-400">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function FlowConnector() {
  return (
    <>
      <span aria-hidden="true" className="relative flex h-3.5 w-px shrink-0 justify-center lg:hidden">
        <span className="h-full w-px animate-flow-y bg-[repeating-linear-gradient(180deg,#a78bfa_0_4px,transparent_4px_8px)] bg-[length:1px_8px]" />
        <ChevronDown className="absolute -bottom-2.5 size-3.5 text-violet-300" />
      </span>
      <span aria-hidden="true" className="relative hidden h-px w-6 shrink-0 items-center lg:flex">
        <span className="h-px w-full animate-flow bg-[repeating-linear-gradient(90deg,#a78bfa_0_5px,transparent_5px_10px)] bg-[length:10px_1px]" />
        <ChevronRight className="absolute -right-2 size-3.5 text-violet-300" />
      </span>
    </>
  );
}

function FlowNode({
  icon,
  title,
  meta,
  className,
}: {
  icon: ReactNode;
  title: string;
  meta: string;
  className?: string;
}) {
  return (
    <div
      className={cn("flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1.5", className)}
    >
      <span className="grid size-6 shrink-0 place-items-center rounded-md bg-white/5">{icon}</span>
      <span className="min-w-0 leading-tight">
        <span className="block text-[0.66rem] font-semibold text-zinc-100 sm:text-[0.7rem]">{title}</span>
        <span className="block font-mono text-[0.55rem] text-zinc-400 sm:text-[0.58rem]">{meta}</span>
      </span>
    </div>
  );
}

/** Data-flow diagram of AdlerDoo: marketplaces → AdlerDoo → Odoo ERP. */
function FlowVisual() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[#0c0c12] bg-[radial-gradient(110%_90%_at_50%_0%,rgb(124_58_237/0.25),transparent_60%)] text-zinc-300">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5 font-mono">
        <WindowDots />
        <span className="truncate text-[0.7rem] text-zinc-400">adlerdoo · sync pipeline</span>
        <span className="ml-auto shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[0.62rem] text-emerald-300 ring-1 ring-emerald-400/30 ring-inset">
          Hangfire jobs
        </span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-2.5 px-4 py-3 lg:flex-row lg:gap-2.5">
        <div className="grid w-full max-w-sm grid-cols-2 gap-1.5 lg:flex lg:w-[37%] lg:max-w-none lg:flex-col">
          <FlowNode
            icon={<SiLidl className="size-3.5 text-[#4d8fe6]" aria-hidden="true" />}
            title="Lidl"
            meta="SFTP · CSV"
          />
          <FlowNode
            icon={<Store className="size-3.5 text-[#f87171]" aria-hidden="true" />}
            title="PlentyMarkets"
            meta="REST · OAuth 2.0"
          />
          <FlowNode
            icon={<Plus className="size-3.5 text-zinc-400" aria-hidden="true" />}
            title="Other marketplaces"
            meta="multi-account sync"
            className="hidden border-dashed lg:flex"
          />
        </div>
        <FlowConnector />
        <div className="flex w-full max-w-[15rem] min-w-0 flex-col items-center rounded-xl border border-violet-400/40 bg-violet-500/10 px-2 py-2.5 text-center shadow-[0_0_30px] shadow-violet-500/25 lg:w-[30%] lg:max-w-none lg:py-3">
          <span className="text-sm font-black tracking-tight text-white sm:text-base">AdlerDoo</span>
          <span className="mt-0.5 font-mono text-[0.55rem] leading-tight text-violet-200/80 sm:text-[0.58rem]">
            ASP.NET Core · EF Core
          </span>
          <span className="mt-1.5 flex flex-wrap justify-center gap-1">
            {["PostgreSQL", "Hangfire"].map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1 rounded bg-white/5 px-1.5 py-0.5 text-[0.56rem] text-zinc-300 sm:text-[0.6rem]"
              >
                <TechIcon name={tech} className="size-3" />
                {tech}
              </span>
            ))}
          </span>
        </div>
        <FlowConnector />
        <div className="w-full max-w-[11rem] min-w-0 lg:w-[25%] lg:max-w-none">
          <FlowNode
            icon={<SiOdoo className="size-3.5 text-[#c27bb0]" aria-hidden="true" />}
            title="Odoo ERP"
            meta="orders & products"
          />
        </div>
      </div>
      <p className="hidden border-t border-white/10 px-4 py-2 font-mono text-[0.6rem] text-zinc-500 sm:block">
        products · stock · orders · tracking · cancellations · returns
      </p>
    </div>
  );
}

type ProjectVisualProps = {
  project: Project;
  priority?: boolean;
  sizes: string;
  className?: string;
};

/** Preview area for a project: a real screenshot or a generated diagram of its backend. */
export function ProjectVisual({ project, priority, sizes, className }: ProjectVisualProps) {
  const { visual } = project;
  const aspect =
    visual.kind === "image"
      ? "aspect-[2/1]"
      : visual.kind === "api"
        ? "aspect-[16/10] lg:aspect-[2/1]"
        : "aspect-[5/4] lg:aspect-[2/1]";
  return (
    <div className={cn("relative overflow-hidden bg-muted", aspect, className)}>
      {visual.kind === "image" && (
        <Image
          src={visual.src}
          alt={visual.alt}
          placeholder="blur"
          priority={priority}
          sizes={sizes}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
      )}
      {visual.kind === "api" && <ApiVisual visual={visual} />}
      {visual.kind === "flow" && <FlowVisual />}
    </div>
  );
}

/** Small status pill: live demo, open source or private company code. */
export function ProjectStatus({ project }: { project: Project }) {
  if (project.live) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success ring-1 ring-success/30 ring-inset">
        <Globe className="size-3.5" aria-hidden="true" />
        Live demo
      </span>
    );
  }
  if (project.private) {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground ring-1 ring-border ring-inset">
        <Lock className="size-3.5" aria-hidden="true" />
        Private · company code
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-foreground/80 ring-1 ring-border ring-inset">
      <TechIcon name="GitHub" className="size-3.5" />
      Open source
    </span>
  );
}
