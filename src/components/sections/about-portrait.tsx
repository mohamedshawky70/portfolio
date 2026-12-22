import Image from "next/image";
import { MapPin } from "lucide-react";
import cutout from "@/assets/profile/portrait-cutout.webp";
import { profile } from "@/data/portfolio";
import { TechIcon } from "@/components/ui/tech";

/** Logos that orbit the portrait: core stack with the AI tools spread between them. */
const orbit = [
  "C#",
  "GitHub Copilot",
  ".NET",
  "PostgreSQL",
  "Cursor",
  "SQL Server",
  "Claude Code",
  "Docker",
  "ChatGPT",
  "SignalR",
];

/** Both photo layers must request the same image, so they share one `sizes` value. */
const sizes = "(min-width: 1024px) 384px, (min-width: 640px) 352px, 288px";

/**
 * Animated portrait: the photo sits in a spinning gradient ring, the head
 * breaks out above the ring, tech logos orbit around it and two badges float
 * beside it. Everything is CSS, and all motion stops when reduced motion is on.
 */
export function AboutPortrait() {
  return (
    <figure className="relative mx-auto w-72 sm:w-[22rem] lg:w-96">
      <div className="relative aspect-square">
        <div
          aria-hidden="true"
          className="absolute -inset-12 rounded-full bg-[radial-gradient(closest-side,rgb(57_124_120/0.42),transparent)]"
        />

        {/* Orbit of technology logos */}
        <div
          aria-hidden="true"
          className="[container-type:inline-size] absolute -inset-[11%] animate-orbit rounded-full border border-dashed border-primary/25"
        >
          {orbit.map((name, index) => {
            const angle = (360 / orbit.length) * index;
            return (
              <span
                key={name}
                className="absolute top-1/2 left-1/2 -mt-5 -ml-5 size-10"
                style={{ transform: `rotate(${angle}deg) translateY(-50cqi) rotate(${-angle}deg)` }}
              >
                <span className="grid size-full animate-counter-orbit place-items-center rounded-full border border-border bg-card shadow-lg shadow-black/20">
                  <TechIcon name={name} className="size-5" />
                </span>
              </span>
            );
          })}
        </div>

        {/* Spinning gradient ring and the studio backdrop inside it */}
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,#92d3cf,#397c78,#daf1f0,#2f6a66,#92d3cf)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-1 rounded-full bg-[radial-gradient(circle_at_50%_36%,#3c827d_0%,#1a3a38_40%,#0b1514_78%)]"
        />

        {/* Photo clipped to the circle */}
        <div className="absolute inset-1 overflow-hidden rounded-full">
          <Image
            src={cutout}
            alt={`Portrait of ${profile.name}, ${profile.role}`}
            sizes={sizes}
            placeholder="blur"
            className="absolute top-[-12%] left-[-7%] h-auto w-[114%] max-w-none"
          />
        </div>

        {/* Same photo again, clipped to a band at the top so the head rises above the ring */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-1 [clip-path:inset(-30%_0_66%_0)]">
          <Image
            src={cutout}
            alt=""
            sizes={sizes}
            className="absolute top-[-12%] left-[-7%] h-auto w-[114%] max-w-none"
          />
        </div>

        {/* Floating badges */}
        <div className="absolute -top-3 -right-1 animate-float rounded-2xl border border-border bg-card/85 px-3 py-1.5 shadow-xl shadow-black/20 backdrop-blur-md sm:top-[3%] sm:-right-16 sm:px-3.5 sm:py-2">
          <p className="flex items-center gap-2 text-xs font-semibold text-foreground sm:text-sm">
            <MapPin className="size-4 text-primary-soft" aria-hidden="true" />
            Based in {profile.location}
          </p>
        </div>
        <div className="absolute -bottom-4 -left-1 animate-float rounded-2xl border border-border bg-card/85 px-3 py-2 shadow-xl shadow-black/20 backdrop-blur-md [animation-delay:-3.5s] sm:bottom-[4%] sm:-left-16 sm:px-3.5 sm:py-2.5">
          <p className="flex items-center gap-2.5">
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="absolute inset-0 animate-ping-slow rounded-full bg-success/70" />
              <span className="relative size-2.5 rounded-full bg-success" />
            </span>
            <span className="leading-tight">
              <span className="block text-xs font-bold text-foreground sm:text-sm">Backend Developer</span>
              <span className="block text-[0.7rem] text-muted-foreground sm:text-xs">TecSee GmbH</span>
            </span>
          </p>
        </div>
      </div>
    </figure>
  );
}
