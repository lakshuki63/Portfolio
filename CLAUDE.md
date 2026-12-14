# CLAUDE.md

Personal portfolio for Lakshuki Hatwar (AI/ML engineer + artist). **Read PLAN.md first.** It holds the design system, content, structure and build phases.

## Conventions
- Next.js 15 App Router, TypeScript, Tailwind v4, Framer Motion, GSAP, Lenis.
- Dark theme only; use the CSS variables in `src/app/globals.css`. Don't hard-code colours.
- All content lives in `src/data/*.ts`; components never hard-code project or profile text.
- Sections go in `src/components/sections/`, reusable pieces go in `src/components/ui/`.
- Use `next/image` for every image; artwork lives in `public/art/`.
- Every animation must respect `prefers-reduced-motion`.
- Mobile-first; test at 360px, 768px and 1440px widths.
- Run `npm run build` before saying a phase is done.
