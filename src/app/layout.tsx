import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { BackgroundEffects } from "@/components/background/background-effects";
import { Footer } from "@/components/layout/footer";
import { MotionProvider } from "@/components/layout/motion-provider";
import { Navbar } from "@/components/layout/navbar";
import { RevealObserver } from "@/components/layout/reveal-observer";
import { ScrollToTop } from "@/components/layout/scroll-to-top";
import { SmoothScroll } from "@/components/layout/smooth-scroll";
import { TechSprite } from "@/components/ui/tech";
import portraitImage from "@/assets/profile/portrait.webp";
import { profile, socials } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const cairo = localFont({
  src: "./fonts/cairo-latin-wght.woff2",
  variable: "--font-cairo",
  weight: "200 1000",
  display: "swap",
});

const kaushan = localFont({
  src: "./fonts/kaushan-script-latin-400.woff2",
  variable: "--font-kaushan",
  weight: "400",
  display: "swap",
});

const jetbrains = localFont({
  src: "./fonts/jetbrains-mono-latin-wght.woff2",
  variable: "--font-jetbrains",
  weight: "100 800",
  display: "swap",
});

const title = `${profile.shortName} — ${profile.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: `%s | ${profile.shortName}`,
  },
  description: profile.description,
  applicationName: `${profile.shortName} Portfolio`,
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  keywords: [
    profile.name,
    "Mohamed Shawky",
    ".NET Backend Developer",
    "Backend Developer Egypt",
    "C#",
    "ASP.NET Core",
    "ASP.NET Core Web API",
    "Entity Framework Core",
    "PostgreSQL",
    "SQL Server",
    "RESTful APIs",
    "Clean Architecture",
    "CQRS",
    "SignalR",
    "Hangfire",
    "Odoo ERP integration",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${profile.shortName} Portfolio`,
    title,
    description: profile.description,
    locale: "en_US",
    firstName: "Mohamed",
    lastName: "Shawky Helmy",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
    { media: "(prefers-color-scheme: light)", color: "#fbfbfd" },
  ],
  colorScheme: "dark light",
};

/** Before first paint: flag that JS runs (enables reveal animations) and apply the saved theme (dark by default). */
const themeScript = `(function(){var d=document.documentElement;d.classList.add("js");try{var t=localStorage.getItem("theme");d.classList.toggle("dark",t!=="light")}catch(e){}})()`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.shortName,
  jobTitle: profile.role,
  description: profile.description,
  url: siteUrl,
  image: new URL(portraitImage.src, siteUrl).toString(),
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressCountry: "EG" },
  sameAs: [socials.github, socials.linkedin, socials.codeforces],
  knowsAbout: [
    "C#",
    ".NET",
    "ASP.NET Core",
    "Entity Framework Core",
    "PostgreSQL",
    "Microsoft SQL Server",
    "RESTful API design",
    "Clean Architecture",
    "CQRS",
    "OAuth 2.0",
    "JWT",
    "SignalR",
    "Redis",
    "Docker",
  ],
  hasCredential: {
    "@type": "EducationalOccupationalCredential",
    credentialCategory: "degree",
    name: "Bachelor's Degree in Computer Science & Artificial Intelligence",
  },
  worksFor: { "@type": "Organization", name: "TecSee GmbH" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`dark ${cairo.variable} ${kaushan.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-primary-strong focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to content
        </a>
        <TechSprite />
        <MotionProvider>
          <BackgroundEffects />
          <SmoothScroll />
          <Navbar />
          <main id="main" tabIndex={-1} className="relative outline-none">
            {children}
          </main>
          <Footer />
          <ScrollToTop />
          <RevealObserver />
        </MotionProvider>
      </body>
    </html>
  );
}
