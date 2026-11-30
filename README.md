# Deepak — Full Stack Developer · Portfolio

Premium dark-mode personal portfolio built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + GSAP ScrollTrigger + Lenis + Lucide**.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start
```

Deploy on Vercel: push to GitHub → Import Project → default Next.js settings work as-is.

## Project structure

```
app/
  layout.tsx        # fonts, SEO metadata, Open Graph, nav/footer shell
  page.tsx          # concise home page
  about/page.tsx    # professional background
  skills/page.tsx   # categorized technical skills
  projects/page.tsx # featured and additional projects
  experience/page.tsx
  education/page.tsx
  contact/page.tsx
  template.tsx      # reduced-motion-aware route transition
  globals.css       # design tokens, typography scale, component classes
  robots.ts         # robots.txt
  sitemap.ts        # sitemap.xml
  icon.svg          # favicon
components/
  Nav, Hero, Marquee, Impact, ProjectSection, Statement, Services,
  Process, Experience, Certifications, MoreProjects, Contact, Footer
  Reveal, Magnetic, Counter, BrowserFrame     # reusable primitives
  SmoothScroll, ScrollProgress, CursorGlow    # global motion layer
data/
  site.ts           # profile, nav, stats, services, process, experience, certs
  projects.ts       # all project content (typed)
public/assets/      # optimised product screenshots and original certificate images
public/deepak-fullstack-resume.pdf
```

## Editing content

Profile details, skills, experience, certificates and project data live in `data/`. Longer page introductions remain in their page components.

- Add or edit a featured project → `data/projects.ts` (title, subtitle, description, technologies, features, gallery, verified liveUrl/githubUrl, result).
- Change profile, navigation, skill categories, experience, certifications or additional projects → `data/site.ts`.
- New screenshots or certificate images → add them in `public/assets/` and reference them from the relevant data.
- Replace the downloadable resume at `public/deepak-fullstack-resume.pdf` to update the Home page download.

## Motion system

| Layer | Used for |
| --- | --- |
| Framer Motion | entrance animations, scroll reveals, statement words, scroll progress |
| GSAP + ScrollTrigger | the process timeline line that fills on scroll |
| Lenis | smooth scrolling (auto-disabled for reduced motion) |
| CSS | marquee, ambient orbs, hover/magnetic transitions |

Every animation checks `prefers-reduced-motion`, and pointer effects (cursor glow, magnetic buttons) only run on fine-pointer desktop devices.

## Performance & accessibility

- `next/image` with lazy loading everywhere except the first project shot (`priority`).
- Screenshots pre-compressed to 1600px `.webp`.
- Semantic landmarks, skip link, visible focus rings, 44px touch targets, alt text on every screenshot, WCAG AA contrast.

## Before going live

1. Replace `https://deepak-portfolio.vercel.app` in `app/layout.tsx`, `app/robots.ts` and `app/sitemap.ts` with your real domain.
2. Optionally add `public/og.png` (1200×630) and reference it in `metadata.openGraph.images`.
