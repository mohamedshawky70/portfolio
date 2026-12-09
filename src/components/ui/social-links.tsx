import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { SiCodeforces } from "react-icons/si";
import { socials } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export const socialLinks = [
  { label: "GitHub", href: socials.github, icon: FaGithub },
  { label: "LinkedIn", href: socials.linkedin, icon: FaLinkedinIn },
  { label: "Codeforces", href: socials.codeforces, icon: SiCodeforces },
  { label: "Email", href: socials.email, icon: Mail },
] as const;

type SocialLinksProps = {
  className?: string;
  itemClassName?: string;
  include?: (typeof socialLinks)[number]["label"][];
};

/** Row of round icon links to Mohamed's profiles. */
export function SocialLinks({ className, itemClassName, include }: SocialLinksProps) {
  const items = include ? socialLinks.filter((s) => include.includes(s.label)) : socialLinks;
  return (
    <ul className={cn("flex items-center gap-2", className)}>
      {items.map(({ label, href, icon: Icon }) => {
        const external = href.startsWith("http");
        return (
          <li key={label}>
            <a
              href={href}
              aria-label={label}
              title={label}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className={cn(
                "grid size-10 place-items-center rounded-full border border-border bg-card/60 text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/60 hover:bg-primary/10 hover:text-foreground",
                itemClassName,
              )}
            >
              <Icon className="size-[1.05rem]" aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
