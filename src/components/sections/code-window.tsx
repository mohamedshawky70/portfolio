import { CircleCheck } from "lucide-react";
import { SiDotnet } from "react-icons/si";
import { cn } from "@/lib/utils";

type Kind = "kw" | "type" | "prop" | "str" | "punct" | "plain";
type Token = [Kind, string];

const color: Record<Kind, string> = {
  kw: "text-[var(--code-keyword)]",
  type: "text-[var(--code-type)]",
  prop: "text-[var(--code-prop)]",
  str: "text-[var(--code-string)]",
  punct: "text-[var(--code-punct)]",
  plain: "text-foreground",
};

const indent: Token = ["plain", "    "];

const lines: Token[][] = [
  [
    ["kw", "var"],
    ["plain", " developer "],
    ["punct", "="],
    ["kw", " new "],
    ["type", "Developer"],
  ],
  [["punct", "{"]],
  [indent, ["prop", "Name"], ["punct", " = "], ["str", '"Mohamed Shawky"'], ["punct", ","]],
  [indent, ["prop", "Role"], ["punct", " = "], ["str", '".NET Backend Developer"'], ["punct", ","]],
  [
    indent,
    ["prop", "Stack"],
    ["punct", " = ["],
    ["str", '"C#"'],
    ["punct", ", "],
    ["str", '"ASP.NET Core"'],
    ["punct", ", "],
    ["str", '"EF Core"'],
    ["punct", "],"],
  ],
  [
    indent,
    ["prop", "Databases"],
    ["punct", " = ["],
    ["str", '"PostgreSQL"'],
    ["punct", ", "],
    ["str", '"SQL Server"'],
    ["punct", "],"],
  ],
  [indent, ["prop", "OpenToWork"], ["punct", " = "], ["kw", "true"]],
  [["punct", "};"]],
];

/** Editor-style card with a C# object describing Mohamed, revealed line by line. */
export function CodeWindow({ className }: { className?: string }) {
  return (
    <figure
      aria-label="C# snippet describing Mohamed Shawky as a .NET Backend Developer"
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-card/80 shadow-2xl shadow-primary/10 backdrop-blur-md",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-border/80 px-4 py-3">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
        </span>
        <span className="rounded-md bg-muted px-2.5 py-1 font-mono text-[0.7rem] text-foreground/80">Developer.cs</span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[0.7rem] text-muted-foreground">
          <SiDotnet className="size-4 text-[#7C5CFF]" aria-hidden="true" />
          .NET 10
        </span>
      </div>

      <pre className="overflow-x-auto px-4 py-5 font-mono text-[10.5px] leading-[1.85] sm:px-5 sm:text-[12.5px]">
        <code>
          {lines.map((tokens, index) => (
            <span key={index} className="flex animate-fade-in" style={{ animationDelay: `${0.55 + index * 0.09}s` }}>
              <span
                aria-hidden="true"
                className="mr-4 inline-block w-4 shrink-0 text-right text-muted-foreground/50 select-none"
              >
                {index + 1}
              </span>
              <span className="whitespace-pre">
                {tokens.map(([kind, text], i) => (
                  <span key={i} className={color[kind]}>
                    {text}
                  </span>
                ))}
                {index === lines.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-[1.1em] w-[7px] translate-y-[2px] animate-blink bg-primary"
                  />
                )}
              </span>
            </span>
          ))}
        </code>
      </pre>

      <figcaption className="flex items-center gap-2 border-t border-border/80 px-4 py-2.5 font-mono text-[0.68rem] text-muted-foreground sm:px-5">
        <CircleCheck className="size-3.5 text-success" aria-hidden="true" />
        <span>
          <span className="text-success">Build succeeded</span> · 0 warnings · 0 errors
        </span>
      </figcaption>
    </figure>
  );
}
