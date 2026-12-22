import Image from "next/image";
import avatar from "@/assets/profile/avatar.webp";
import { cn } from "@/lib/utils";

/** Mohamed's photo in a violet gradient ring (navbar and footer brand mark). */
export function Avatar({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative block size-10 shrink-0 rounded-full bg-[conic-gradient(from_140deg,#a78bfa,#7c3aed,#22d3ee,#a78bfa)] p-[2px]",
        className,
      )}
    >
      <Image
        src={avatar}
        alt=""
        sizes="48px"
        priority={priority}
        placeholder="blur"
        className="size-full rounded-full bg-background object-cover"
      />
    </span>
  );
}
