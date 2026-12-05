# zaklab.dev

Personal portfolio of **Zakaria Lahgaz**, full-stack web developer (Laravel · React · Node.js · MongoDB).

Live: https://zaklab.dev

## Stack

| | |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router), React 19, TypeScript (strict) |
| Styling | Tailwind CSS v4, design tokens in `app/globals.css` |
| Fonts | IBM Plex Sans + Mono, plus Instrument Serif italic for accent words, self-hosted at build time by `next/font` |
| Theme | `next-themes` (follows the system setting; toggle in the header) |
| Motion | GSAP (ScrollTrigger, SplitText), loaded lazily once the page is idle |
| Runtime deps | `next`, `react`, `react-dom`, `next-themes`, `gsap`. Nothing else. |

Every page is pre-rendered to static HTML at build time. Client components are small and few: theme toggle, nav scroll-spy, mobile menu, copy-email button, local clock and the motion layer.

## Run it

Requires Node.js 20.9+.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the production build
npm run lint
```

No environment variables are needed.

## Edit content

All copy lives in `content/`. You never need to touch a component to update the site.

| File | What it controls |
|---|---|
| `content/site.ts` | Name, role, hero text, availability, email, résumé path, social links |
| `content/services.ts` | The three "What I do" columns |
| `content/experience.ts` | Work history, education and training |
| `content/skills.ts` | Skill groups and spoken languages |
| `content/about.ts` | The large About statement and paragraphs |
| `content/projects.ts` | Case studies (see below) |
| `public/Zakaria-Lahgaz-Resume.pdf` | The résumé the buttons link to. Replace the file and keep the name. |

### Add a project

1. Put images in `public/work/<slug>/`. Use `.webp` or `.avif` at about 1600 px wide.
2. Add an entry to the `projects` array in `content/projects.ts`. Use the Learning Platform entry as an example. Its case study is available at `/work/learning-platform`.
3. That's all. The "Selected work" section, the nav link, `/work/<slug>`, its social share image and its sitemap entry are all generated from that entry.

Case studies follow **problem → key decisions → result → next time**. Lead the `summary` with the outcome, and use a number when you have one.

## Design

Editorial layout: oversized type, numbered sections, one accent colour, lots of space. The hero name is
set at up to 15rem and rises out of a mask on load (CSS only, so it runs before JavaScript). Sections are
built from `components/ui/Section.tsx` (index, big title with one serif italic word, optional aside).

## Motion

Motion is progressive enhancement, handled by one client component (`components/motion/Motion.tsx`). GSAP,
ScrollTrigger and SplitText are imported lazily once the browser is idle, so they never block first paint.
Elements opt in with data attributes:

| Attribute | Effect |
|---|---|
| `data-reveal` | Fades and rises in when scrolled into view (only if it starts below the fold) |
| `data-split` | Text reveals line by line out of a mask |
| `data-magnetic` | Button drifts toward the mouse (`<ButtonLink magnetic>`) |
| `data-marquee` | Stack ribbon; scrolling briefly speeds it up |
| `data-footer-mark` | Footer wordmark rises as you reach the bottom |
| `data-autohide` | Header hides while scrolling down and returns on scroll up (stays while focused) |
| `data-progress` | Reading-progress bar under the header |
| `data-spotlight` | Soft accent glow that follows the mouse (desktop only, CSS) |

With `prefers-reduced-motion` nothing animates, and without JavaScript every element is simply visible.
Hover effects (row wipes, underlines) are CSS in `app/globals.css`.

## Brand

The logo is the **Caret Z**: a Z caught mid-keystroke, its last stroke a text caret (it also reads "Zl").
Masters live in `public/brand/`:

| File | Use |
|---|---|
| `zaklab-symbol.svg` / `-on-dark.svg` | Symbol in colour for light / dark backgrounds |
| `zaklab-symbol-black.svg` / `-white.svg` | One-colour versions |
| `zaklab-lockup.svg` / `-on-dark.svg` | Symbol + "zaklab" wordmark (IBM Plex Sans SemiBold, outlined; OFL licence) |
| `zaklab-app-icon.svg`, `zaklab-avatar-1024.png` | App icon, and the avatar for GitHub or LinkedIn |

Colours: ink `#17181A` / emerald `#047857` on light, and `#E8EAED` / mint `#34D399` on dark (`#0B0F14`).
The favicon (`app/icon.svg`, `app/favicon.ico`) uses a small-size cut with a wider gap before the caret, so it
stays open at 16 px. In the UI the symbol is `components/ui/LogoLoader.tsx`: `mode="intro"` types the logo once in the header; the
default `loop` mode is a ready-made loading indicator. There is deliberately no `app/loading.tsx`: every page
is static, and a route-level loading boundary would hide the page from visitors without JavaScript.

## Deploy

Built for [Vercel](https://vercel.com). Import the repo and keep the defaults; it needs no configuration or environment variables. Point the `zaklab.dev` domain at the project in **Settings → Domains**.

If you deploy under another domain, change `site.url` in `content/site.ts`. Canonical URLs, Open Graph tags and the sitemap are all built from it.

## Quality bar

Checked before each release:

- `npm run build` and `npm run lint` pass with zero warnings.
- Lighthouse: Performance 100 on desktop and 93–98 on the throttled mobile profile; 100 for Accessibility, Best Practices and SEO.
- axe-core (WCAG 2.2 AA plus best practices): zero violations in light and dark themes at 375 px and 1280 px.
- Keyboard: skip link, visible focus everywhere, mobile menu is a native `<dialog>` (focus trapped, Esc closes).
- No horizontal scroll at 375, 768, 1280 or 1920 px.
- Every colour pair passes AA contrast (ratios noted in `app/globals.css`).

## Project structure

```
app/
  layout.tsx            fonts, metadata, theme provider, header/footer
  page.tsx              home: hero → marquee → services → work → experience → skills → about → contact
  work/[slug]/          case-study pages + per-project share image
  opengraph-image.tsx   1200×630 share card, rendered at build time
  sitemap.ts robots.ts  icon.svg apple-icon.png favicon.ico
components/
  layout/               Header, MobileMenu, NavLinks, Footer, LocalTime, SkipLink, ThemeToggle
  sections/             Hero, Marquee, Services, Work, Experience, Skills, About, Contact
  work/                 ProjectCard, CaseStudy
  ui/                   ButtonLink, Icon (inline SVG), Section, LogoLoader
  motion/               Motion (all GSAP behaviour)
  seo/                  PersonJsonLd, shared share-card renderer
content/                all copy and data
```

## Open items

Search the code for `TODO(zak)`. Each marker is something only the site owner can fill in.
