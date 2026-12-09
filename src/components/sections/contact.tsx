import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile, socials } from "@/data/portfolio";
import { CopyButton } from "@/components/ui/copy-button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContactForm } from "./contact-form";

type Method = {
  label: string;
  value: string;
  href?: string;
  icon: ReactNode;
  external?: boolean;
  copy?: string;
};

const methods: Method[] = [
  {
    label: "Email",
    value: profile.email,
    href: socials.email,
    icon: <Mail className="size-5" aria-hidden="true" />,
    copy: profile.email,
  },
  {
    label: "LinkedIn",
    value: "in/mohamed-shawky",
    href: socials.linkedin,
    icon: <FaLinkedinIn className="size-[1.15rem]" aria-hidden="true" />,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/mohamedshawky70",
    href: socials.github,
    icon: <FaGithub className="size-5" aria-hidden="true" />,
    external: true,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: profile.phoneHref,
    icon: <Phone className="size-5" aria-hidden="true" />,
  },
  {
    label: "Location",
    value: profile.location,
    icon: <MapPin className="size-5" aria-hidden="true" />,
  },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 sm:py-32">
      <div className="container-page">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact"
          title="Get in Touch"
          subtitle="Have a backend role or a project in mind? Let's talk."
        />

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[1fr_1.15fr]">
          <Reveal className="h-full">
            <div className="relative isolate flex h-full flex-col overflow-hidden rounded-3xl border border-border glass p-6 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-36 -bottom-36 -z-10 hidden size-72 sm:block"
              >
                <div className="orb-ring absolute inset-0 animate-spin-slow rounded-full" />
                <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(closest-side,rgb(139_92_246/0.2),transparent)]" />
              </div>
              <p className="inline-flex w-fit items-center gap-2 rounded-full bg-success/12 px-3 py-1 text-xs font-semibold text-success ring-1 ring-success/30 ring-inset">
                <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
                {profile.availability}
              </p>
              <h3 className="mt-5 text-2xl leading-snug font-bold">Let&apos;s build reliable backends together.</h3>
              <p className="mt-2 text-muted-foreground">
                Reach out by email, LinkedIn or the form — I&apos;m open to backend developer roles and conversations
                about APIs and integrations.
              </p>

              <ul className="mt-7 space-y-3">
                {methods.map((method) => {
                  const content = (
                    <>
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary-soft ring-1 ring-primary/20 transition-colors duration-300 ring-inset group-hover:bg-primary-strong group-hover:text-white">
                        {method.icon}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[0.65rem] tracking-[0.2em] text-muted-foreground uppercase">
                          {method.label}
                        </span>
                        <span className="block font-semibold [overflow-wrap:anywhere] text-foreground">
                          {method.value}
                        </span>
                      </span>
                    </>
                  );
                  return (
                    <li key={method.label} className="flex items-center gap-2">
                      {method.href ? (
                        <a
                          href={method.href}
                          {...(method.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          className="group flex min-w-0 flex-1 items-center gap-4 rounded-2xl border border-transparent p-2 transition-all duration-300 hover:border-border hover:bg-background/50"
                        >
                          {content}
                          {method.external && (
                            <>
                              <ArrowUpRight
                                className="size-4 shrink-0 text-muted-foreground transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                                aria-hidden="true"
                              />
                              <span className="sr-only">(opens in a new tab)</span>
                            </>
                          )}
                        </a>
                      ) : (
                        <div className="group flex min-w-0 flex-1 items-center gap-4 p-2">{content}</div>
                      )}
                      {method.copy && (
                        <CopyButton value={method.copy} label={`Copy ${method.label.toLowerCase()} address`} />
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="h-full">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
