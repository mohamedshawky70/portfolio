import { ArrowRight, Download, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";
import { SocialLinks } from "@/components/ui/social-links";
import { CodeWindow } from "./code-window";

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] items-center pt-28 pb-20 sm:pt-32"
    >
      <div className="container-page grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
        <div>
          <p
            className="inline-flex animate-fade-up items-center gap-2.5 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1.5 text-sm font-medium text-foreground/85"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="relative flex size-2.5" aria-hidden="true">
              <span className="absolute inset-0 animate-ping-slow rounded-full bg-success/70" />
              <span className="relative size-2.5 rounded-full bg-success" />
            </span>
            {profile.availability}
          </p>

          <h1
            id="hero-title"
            className="mt-6 animate-fade-up text-gradient-name pr-3 pb-3 font-display text-[3.4rem] leading-[1.08] sm:text-7xl lg:text-[5rem] lg:whitespace-nowrap"
            style={{ animationDelay: "0.15s" }}
          >
            {profile.shortName}
            <span className="sr-only"> — {profile.role}</span>
          </h1>

          <p
            aria-hidden="true"
            className="mt-2 animate-fade-up text-xl font-bold text-foreground sm:text-2xl"
            style={{ animationDelay: "0.25s" }}
          >
            {profile.role}
          </p>

          <p
            className="mt-4 max-w-xl animate-fade-up text-base leading-relaxed text-muted-foreground sm:text-lg"
            style={{ animationDelay: "0.35s" }}
          >
            {profile.intro}
          </p>

          <div className="mt-8 flex animate-fade-up flex-wrap items-center gap-3" style={{ animationDelay: "0.45s" }}>
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-primary-strong px-6 py-3 text-[0.95rem] font-semibold text-white shadow-xl shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-primary hover:shadow-primary/45"
            >
              View My Work
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-6 py-3 text-[0.95rem] font-semibold text-foreground backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10"
            >
              <Mail className="size-4 transition-transform duration-300 group-hover:-rotate-12" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          <div
            className="mt-8 flex animate-fade-up flex-wrap items-center gap-x-5 gap-y-4"
            style={{ animationDelay: "0.55s" }}
          >
            <SocialLinks include={["GitHub", "LinkedIn", "Email"]} />
            <span aria-hidden="true" className="hidden h-6 w-px bg-border sm:block" />
            <a
              href={profile.resume}
              download
              className="group inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground"
            >
              <Download
                className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              Resume (PDF)
            </a>
          </div>
        </div>

        <div className="relative animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 rounded-[2rem] bg-[radial-gradient(closest-side,rgb(139_92_246/0.28),transparent)] blur-2xl sm:-inset-6"
          />
          <div className="animate-float">
            <CodeWindow className="mx-auto max-w-md lg:ml-auto" />
          </div>
        </div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to the About section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[0.65rem] font-semibold tracking-[0.3em] text-muted-foreground uppercase transition-colors hover:text-foreground md:flex"
      >
        <span className="flex h-9 w-5.5 justify-center rounded-full border-2 border-current pt-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-current" />
        </span>
        Scroll
      </a>
    </section>
  );
}
