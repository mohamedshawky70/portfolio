import { getTech, techIconSet } from "@/data/tech";
import { cn } from "@/lib/utils";

/**
 * Hidden SVG sprite with one <symbol> per technology icon. Rendered once in the
 * layout so the many chips on the page reuse the same path data via <use>.
 */
export function TechSprite() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" className="absolute size-0 overflow-hidden">
      <defs>
        {Object.entries(techIconSet).map(([id, Icon]) => (
          <symbol key={id} id={id} viewBox="0 0 24 24">
            <Icon size={24} />
          </symbol>
        ))}
      </defs>
    </svg>
  );
}

/** Logo (or descriptive icon) for a technology, tinted with its brand colour. */
export function TechIcon({ name, className }: { name: string; className?: string }) {
  const { icon, color } = getTech(name);
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("size-4 shrink-0", className)}
      style={color ? { color } : undefined}
    >
      <use href={`#${icon}`} />
    </svg>
  );
}

type TechChipProps = {
  name: string;
  size?: "sm" | "md";
  className?: string;
};

/** Pill showing a technology icon and its name. */
export function TechChip({ name, size = "md", className }: TechChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/60 font-medium text-foreground/85 transition-colors duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-foreground",
        size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-[0.8rem]",
        className,
      )}
    >
      <TechIcon name={name} className={size === "sm" ? "size-3.5" : "size-4"} />
      {name}
    </span>
  );
}
