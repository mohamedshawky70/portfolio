# Mohamed Shawky — .NET Backend Developer Portfolio

Personal portfolio of **Mohamed Shawky Helmy**, a .NET Backend Developer building RESTful APIs and
integration platforms with C#, ASP.NET Core, EF Core, PostgreSQL and SQL Server.

![Portfolio preview](src/app/opengraph-image.png)

## Highlights

- Dark-first design (with a light theme) — starfield and light-ray backdrop, script signature hero and a C# code card
- Sections: Hero, About, Technical Skills, Professional Experience, Featured Projects, Education & Certifications, Contact
- Interactive project showcase: filters, keyboard-accessible tab list, hover marquee, real screenshots and generated API / data-flow diagrams
- Fully responsive (mobile, tablet, desktop) with smooth scrolling and subtle micro-interactions
- SEO: metadata, Open Graph / Twitter cards, JSON-LD `Person` schema, sitemap, robots and web manifest
- Accessibility: semantic landmarks, skip link, focus styles, ARIA tabs and dialog, reduced-motion support
- No backend: the contact form opens the visitor's email app with the message pre-filled

## Tech stack

| Area      | Tools                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack), React 19                                      |
| Language  | TypeScript                                                                                              |
| Styling   | Tailwind CSS v4                                                                                         |
| Animation | [Motion](https://motion.dev), [Lenis](https://lenis.darkroom.engineering) smooth scroll, CSS animations |
| Icons     | [Lucide](https://lucide.dev), [React Icons](https://react-icons.github.io/react-icons/) (brand logos)   |
| Fonts     | Cairo, Kaushan Script, JetBrains Mono — self-hosted with `next/font/local`                              |
| Hosting   | Vercel                                                                                                  |

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts:

```bash
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm run format     # Prettier (+ Tailwind class sorting)
```

## Editing content

All text, links and project data live in **`src/data/portfolio.ts`** — components only render what is there.

- Profile, social links and availability → `profile`, `socials`
- Skills (grouped) and the logo marquee → `skillGroups`, `marqueeRows`
- Experience, projects, education, certifications, languages → matching exports
- Technology icons and brand colours → `src/data/tech.ts`
- Project screenshots → `src/assets/projects/`
- Resume PDF → `public/Mohamed_Shawky_Helmy_CV.pdf`

## Project structure

```
src/
  app/                 layout, page, metadata files (icons, OG image, sitemap, robots, manifest), global styles, fonts
  components/
    background/        starfield canvas and light rays
    layout/            navbar, mobile menu, theme toggle, smooth scroll, footer, back-to-top
    sections/          hero, about, skills, experience, projects, education, contact
    projects/          project showcase, detail panel / card, visuals
    ui/                shared building blocks (section heading, reveal, tech chips and icon sprite, …)
  data/                portfolio content and the technology icon registry
  lib/                 helpers
```

## Deployment

The site is a fully static Next.js app deployed on Vercel. Every push to `main` triggers a new production deployment.
Set `NEXT_PUBLIC_SITE_URL` if you add a custom domain (it falls back to the Vercel production URL).

## License

Code © Mohamed Shawky Helmy. Fonts are licensed under the SIL Open Font License (see `src/app/fonts/OFL.txt`).
