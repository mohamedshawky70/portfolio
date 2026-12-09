import { profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** Circular "MS" signature mark with a violet gradient ring. */
export function Monogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid size-10 shrink-0 place-items-center rounded-full bg-[conic-gradient(from_140deg,#a78bfa,#7c3aed,#22d3ee,#a78bfa)] p-[2px]",
        className,
      )}
    >
      <span className="grid size-full place-items-center rounded-full bg-background">
        <span className="translate-y-[1px] text-gradient-name font-display text-[0.95em] leading-none">
          {profile.initials}
        </span>
      </span>
    </span>
  );
}
