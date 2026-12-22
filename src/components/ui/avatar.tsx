import Image from "next/image";
import avatar from "@/assets/profile/avatar.webp";
import { cn } from "@/lib/utils";

/** Mohamed's photo in a teal gradient ring (navbar and footer brand mark). */
export function Avatar({ className, priority }: { className?: string; priority?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative block size-10 shrink-0 rounded-full bg-[conic-gradient(from_140deg,#92d3cf,#397c78,#daf1f0,#92d3cf)] p-[2px]",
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
