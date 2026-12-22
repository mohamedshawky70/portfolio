import { navItems, profile } from "@/data/portfolio";
import { Avatar } from "@/components/ui/avatar";
import { SocialLinks } from "@/components/ui/social-links";

async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-card/40 backdrop-blur-sm">
      <div className="container-page grid grid-cols-1 gap-10 py-12 md:grid-cols-[1.4fr_1fr_auto] md:items-start">
        <div className="space-y-4">
          <a href="#home" className="inline-flex items-center gap-3">
            <Avatar className="size-11" />
            <span className="leading-tight">
              <span className="block font-bold">{profile.name}</span>
              <span className="block text-sm text-muted-foreground">{profile.role}</span>
            </span>
          </a>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Building secure, maintainable backends and integrations with C# and ASP.NET Core.
          </p>
        </div>

        <nav aria-label="Footer">
          <p className="mb-3 font-mono text-[0.7rem] font-semibold tracking-[0.28em] text-muted-foreground uppercase">
            Explore
          </p>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-foreground/80 transition-colors hover:text-primary">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="mb-3 font-mono text-[0.7rem] font-semibold tracking-[0.28em] text-muted-foreground uppercase">
            Connect
          </p>
          <SocialLinks />
        </div>
      </div>

      <div className="border-t border-border/70">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-center text-xs text-muted-foreground sm:flex-row sm:text-left">
          <p>
            © <CopyrightYear /> {profile.name}. All rights reserved.
          </p>
          <p>Designed &amp; built with Next.js, TypeScript and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
