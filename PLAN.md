# Lakshuki Hatwar: Portfolio Build Plan

A dark, animated portfolio that shows two sides of you: **AI/ML engineer** and **artist (@anamikaaa_art)**.
References: https://squidwardcodes.web.app/ and https://ennisz.com/

This plan is written to be followed step by step with **Claude Code**. Each phase has a prompt you can paste straight in.

---

## 1. Concept

**"Code by day, canvas by night."** The site is one long, smooth-scrolling dark page. Large type and slow reveals carry it. It has two acts:

1. **The Engineer**: hero, about, featured projects, skills.
2. **The Artist**: a full-bleed gallery of your artwork that you can click to open.

The two acts meet in the middle in a transition section: a line-art or code-to-brushstroke effect.

### Design system (dark theme)

| Token | Value | Use |
|---|---|---|
| `--bg` | `#0a0a0b` | page background (near-black, not pure black) |
| `--surface` | `#141416` | cards |
| `--border` | `#26262b` | hairlines |
| `--text` | `#ededed` | body |
| `--muted` | `#8a8a93` | secondary text |
| `--accent` | `#e63946` (Spider-red) | links, highlights, cursor |
| `--accent-2` | `#58a6ff` (code-blue) | tech tags, engineer section |

- **Fonts** (Google Fonts): a display font for big headings, e.g. *Clash Display*, *Syne* or *Space Grotesk*. Use *Inter* for body text and *JetBrains Mono* for tags and code-like labels.
- **Feel:** film grain overlay, a custom cursor that grows over links, a marquee strip, magnetic buttons and text that reveals on scroll.
- **Respect `prefers-reduced-motion`**: turn the heavy animations off for those users.

---

## 2. Tech stack

| Need | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** | good SEO, image optimisation, easy Vercel deploy |
| Styling | **Tailwind CSS v4** | fast dark theming with CSS variables |
| Animation | **Framer Motion** + **GSAP ScrollTrigger** | reveals, page transitions, pinned scroll sections |
| Smooth scroll | **Lenis** | the "premium" scroll feel |
| Gallery lightbox | **yet-another-react-lightbox** | zoom and swipe on mobile |
| Icons | **lucide-react** + **react-icons** (simple-icons for tech logos) | |
| Hosting | **Vercel** (you already use it) | free, auto-deploys from GitHub |

> Simpler alternative: Vite + React. It also works, but Next.js gives you `next/image`, which matters for a gallery full of large art files.

---

## 3. Site map

```
/            → single page with sections below
/art         → full gallery page (optional, phase 6)
/projects/[slug] → optional case-study pages (phase 7)
```

Sections on `/`:

1. **Navbar**: logo "LH", links (Work · Art · About · Contact), resume button.
2. **Hero**: big animated name, rotating subtitle ("AI & ML Engineer / Artist / Builder"), your Spider-Man artwork as a dark, faded background or parallax layer, and a scroll cue.
3. **About**: short bio (IIIT Nagpur, B.Tech CSE AI&ML), photo or self-portrait, quick facts.
4. **Featured Projects**: 4–6 large cards with hover preview, tech tags, GitHub and live links.
5. **More Projects**: compact grid or list of the rest, with a filter (AI/ML · Web · Research).
6. **Skills**: logo marquee or grouped grid (Languages / AI-ML / Full-Stack / Tools).
7. **Currently Learning**: LLMs, RAG, MLOps, AI System Design.
8. **Transition**: "Beyond code…" section that changes the mood into the art.
9. **Art Gallery**: masonry grid, hover tilt, lightbox, link to Instagram.
10. **Contact**: big "Let's build something" CTA, email, LinkedIn, GitHub, Instagram.
11. **Footer**: credits and a "back to top" link.

---

## 4. Your content (already collected; put it in `src/data/`)

### Profile
- **Name:** Lakshuki Hatwar
- **Role:** B.Tech CSE (AI & ML) student, IIIT Nagpur. Aspiring AI & ML engineer.
- **Bio:** builds projects that combine AI with practical software engineering. Interests: ML, Deep Learning, LLMs, full-stack AI apps. Draws and paints, and art taught patience, observation and attention to detail.
- **Links:** GitHub `lakshuki63` · LinkedIn `lakshuki-hatwar-a80090324` · Instagram `anamikaaa_art` · email (use the one on your GitHub profile)

### Featured projects
| Project | One-liner | Tech | Links |
|---|---|---|---|
| **Icarus-X** | AI-powered space-weather forecasting with interactive dashboard | Python, FastAPI, React, PostgreSQL | github.com/lakshuki63/Icarus-X · live: vercelicarus.vercel.app |
| **Pravah / Pravah 2.0** | AI travel planner: personalised itineraries with Gemini + Maps | FastAPI, React, Gemini API, Docker, Google Maps | github.com/lakshuki63/Pravah |
| **RA-WOA** | Reinforcement-Adaptive Whale Optimization Algorithm | Python, NumPy | github.com/lakshuki63/RA-WOA |
| **AiVidya** | All-in-one AI platform | JavaScript | aividya-xi.vercel.app |
| **EODC_MARL** | Energy optimisation in data centres using multi-agent RL | Python, RL | github.com/lakshuki63/EODC_MARL |
| **Parkify** | Smart parking management system | React/PHP, Node, MongoDB | parkify.great-site.net |

### More projects
| Project | Note |
|---|---|
| **SIH**: AI-driven Life Cycle Assessment tool for metallurgy & mining (Smart India Hackathon) | Jupyter |
| **Jigyasa**: semantic research workspace | |
| **Youtube_transcript_RAG**: RAG over YouTube transcripts | Jupyter |
| **YT_mcp_client**: MCP client for YouTube | Python |
| **Vidyut** | vidyut-4fom.vercel.app |
| **civicsync** | TypeScript |
| **Gridlock**, **TarTal** | Python |
| **Currency Converter**: real-time | currency-convertor-pink.vercel.app |

> 👉 Fill in the one-liners for Vidyut, civicsync, Gridlock, TarTal and Jigyasa yourself; you know them best.

### Skills
- **Languages:** Python, C++, C, Java, JavaScript, TypeScript, HTML, CSS
- **AI/ML:** TensorFlow, PyTorch, scikit-learn, Pandas, NumPy, CNNs, Transformers, LangChain, Hugging Face, RAG
- **Full-stack:** React, Next.js, FastAPI, Node.js, Tailwind, Firebase
- **DB & tools:** PostgreSQL, MySQL, MongoDB, Docker, Git, Linux, VS Code, Figma

---

## 5. Getting your artwork in (do this before Phase 5)

Instagram doesn't let websites pull images automatically without an API token, so do it manually. It's the most reliable way and gives the best quality.

1. Collect **12–20 of your best pieces** in original resolution: from your phone or gallery, or from your `anamika_art` repo. Also take `spider.jpg` from your `lakshuki63` profile repo.
2. Rename them clearly, e.g. `spiderman.jpg`, `portrait-01.jpg`, `watercolor-sunset.jpg`.
3. Put them in `public/art/`.
4. Ask Claude Code to compress them (prompt in Phase 5) so the site stays fast.
5. Pick **one hero piece**. The Spider-Man artwork works well for a dark theme with red accents.

Optional: put a short title, medium (digital / watercolour / pencil) and year for each piece in `src/data/art.ts`.

---

## 6. Folder structure

```
Portfolio/
├── public/
│   ├── art/              ← your artworks
│   ├── projects/         ← project screenshots
│   └── resume.pdf
├── src/
│   ├── app/
│   │   ├── layout.tsx    ← fonts, Lenis, cursor, grain
│   │   ├── page.tsx      ← assembles sections
│   │   └── globals.css   ← theme tokens
│   ├── components/
│   │   ├── sections/     ← Hero, About, Projects, Skills, Art, Contact…
│   │   └── ui/           ← Cursor, Marquee, MagneticButton, RevealText…
│   └── data/
│       ├── profile.ts
│       ├── projects.ts
│       ├── skills.ts
│       └── art.ts
├── CLAUDE.md             ← instructions Claude Code reads automatically
└── PLAN.md               ← this file
```

---

## 7. Build phases: paste these prompts into Claude Code

Open a terminal in the `Portfolio` folder, run `claude`, and work **one phase at a time**. After each phase, check the site in your browser (`npm run dev` → http://localhost:3000) before moving on.

> **Tip:** Take screenshots of the parts you like on the two reference sites and **drag them into Claude Code** along with the prompt. Claude can see images, and that works far better than describing them.

### Phase 0: Setup
```
Read PLAN.md. Scaffold a Next.js 15 App Router project with TypeScript, Tailwind v4, ESLint
and src/ directory in this folder (keep PLAN.md, CLAUDE.md, README.md).
Install framer-motion, gsap, lenis, lucide-react, react-icons, yet-another-react-lightbox.
Set up the dark theme tokens from PLAN.md section 1 in globals.css and load the fonts with next/font.
Then run the dev server and confirm it builds.
```

### Phase 1: Data layer
```
Create src/data/profile.ts, projects.ts, skills.ts and art.ts with typed data using the content
in PLAN.md section 4. Projects need: slug, title, tagline, description, tech[], category
('ai-ml' | 'web' | 'research'), github, live?, image?, featured boolean.
```

### Phase 2: Layout & global effects
```
Build the global layout: sticky minimal Navbar with blur background, smooth scrolling with Lenis,
a custom cursor (dot + ring that grows on links, hidden on touch devices), a subtle film-grain
overlay, and a Footer. Respect prefers-reduced-motion.
```

### Phase 3: Hero + About
```
Build the Hero section: huge display-font name "Lakshuki Hatwar" with a staggered letter reveal,
a rotating subtitle (AI & ML Engineer / Artist / Builder), my artwork public/art/spiderman.jpg as a
darkened parallax background, and a scroll indicator. Then the About section with my bio,
quick facts (IIIT Nagpur, CSE AI&ML) and a reveal-on-scroll animation.
[attach reference screenshots here]
```

### Phase 4: Projects + Skills
```
Build the Featured Projects section as large alternating cards with hover image preview,
tech tags in JetBrains Mono, GitHub/live buttons. Below it, a filterable "More projects" list
(All / AI-ML / Web / Research) with animated layout changes. Then a Skills section with
infinite logo marquees grouped by category, and a small "Currently learning" block.
```

### Phase 5: Art gallery
```
First, write a script that compresses every image in public/art/ to WebP (max 1800px wide)
using sharp, and generates src/data/art.ts with width/height for each.
Then build the Art section: a "Beyond code" transition heading, a masonry gallery with
hover tilt + slight zoom, opening a lightbox on click, and a "See more on Instagram @anamikaaa_art"
button. Use next/image with blur placeholders.
```

### Phase 6: Contact + polish
```
Build the Contact section: giant "Let's build something together" text, magnetic buttons
for Email, LinkedIn, GitHub, Instagram, and a copy-email-to-clipboard button.
Add a page loader (short counter 0→100), section-to-section scroll animations with GSAP,
and make everything fully responsive down to 360px wide.
```

### Phase 7: SEO, performance, accessibility
```
Add metadata, Open Graph image, favicon, sitemap and robots. Run `npm run build` and
fix all errors/warnings. Check accessibility: alt text on all images, focus styles,
keyboard navigation, colour contrast. Make sure Lighthouse scores are 90+.
```

### Phase 8: Deploy
```
Commit everything and push to GitHub.
```
Then go to **vercel.com → Add New Project → import `lakshuki63/Portfolio` → Deploy**. Every push to GitHub redeploys the site automatically. Later you can add a custom domain (e.g. `lakshuki.dev`) in Vercel settings.

---

## 8. Using Claude Code well

- **One phase per conversation chunk.** Use `/clear` between big phases to keep context clean. `CLAUDE.md` and `PLAN.md` keep it on track.
- **Show, don't tell:** paste screenshots of the references *and* of your own site when something looks off ("this spacing feels cramped, see screenshot").
- **Ask it to verify:** "run the build and fix errors", "check it on a mobile viewport".
- **Commit after each working phase:** "commit this with a good message". You can always roll back.
- **Use Plan Mode** (Shift+Tab) for big changes, so Claude shows its plan before editing.
- **Iterate on feel:** "make the hero animation slower and more dramatic", "more whitespace", "accent colour is too strong".

---

## 9. Checklist

- [ ] Phase 0: project runs locally
- [ ] Phase 1: data files filled (incl. missing project one-liners)
- [ ] Artwork collected into `public/art/`
- [ ] Resume PDF in `public/resume.pdf`
- [ ] Phases 2–6 built and checked on desktop + mobile
- [ ] Phase 7: build passes, Lighthouse 90+
- [ ] Deployed on Vercel
- [ ] Link added to GitHub profile README, LinkedIn and Instagram bio
