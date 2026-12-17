# AGENTS.md

Guidance for AI coding agents working in this repository.

## What this is

The public website of the **HIVE CAI Lab** (Human Interactions, Values & Experiences with Conversational AI), part of the Centre for Human Inspired AI (CHIA), University of Cambridge. Lab Director & PI: Dr. Malak Sadek. Production URL: https://hive.chia.cam.ac.uk, deployed on Vercel.

It is a **single-page, static, content-driven site**. There are no API routes, no database, no auth, no forms that submit data, and no user-generated content. Almost all day-to-day work is **content updates** (team members, activities, publications, images) rather than feature work.

> `README.md` is leftover boilerplate from the *Nextly* template this site was started from. It does not describe this project. Trust this file and the code instead.

## Stack

- **Next.js 14.2 (App Router)**, React 18, TypeScript (`strict: true`)
- **Tailwind CSS 3.4** (PostCSS), no component library in use
- `next/image` for all images
- `@vercel/analytics` (`<Analytics />` in `src/app/layout.tsx`)
- Package manager: **npm** (`package-lock.json` is committed; don't add a yarn/pnpm lockfile)
- Path alias: `@/*` → `src/*`

## Commands

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint    # next lint (eslint: next/core-web-vitals) — currently clean, keep it that way
npm run build   # production build; run before declaring non-trivial changes done
```

There is no test suite. Verify changes with `npm run lint`, `npm run build`, and by viewing the page in the browser (check mobile and desktop widths — layouts are heavily responsive).

## Layout of the code

```
src/
  app/
    layout.tsx       # <html>, Header/Footer, SEO metadata, Open Graph/Twitter, JSON-LD, Analytics
    page.tsx         # Composes the single page from section components (order matters)
    globals.css      # Tailwind layers + custom classes: .hexagon, .dashed-vertical(-light)
    robots.ts        # Dynamic robots.txt
    sitemap.ts       # Dynamic sitemap.xml
  components/
    Header.tsx            # client; fixed nav that hides on scroll down; NAV_ITEMS anchor links
    LandingImage.tsx      # hero + "Read Our Research Agenda" PDF link  (#home)
    IntroSection.tsx      # mission text via SectionTitle               (#research)
    ResearchPathways.tsx  # client; research themes + publications + spotlight project (#projects)
    TeamSection.tsx       # team, collaborators, institutions, guest speakers, past members (#team)
    ActivitiesSection.tsx # client; news/activities list + ActivitiesCarousel (#activities)
    ActivitiesCarousel.tsx# client; auto-scrolling image carousel
    PrinciplesSection.tsx # lab principles                              (#principles)
    JoinSection.tsx       # client; how to join, MPhil/PhD expandable panels (#join)
    PastMembersToggle.tsx # client; accessible disclosure (aria-expanded/aria-controls)
    Container.tsx, SectionTitle.tsx, Footer.tsx
  lib/getCarouselImages.ts  # server-side fs read of public/img/carousel
public/
  img/                      # all images (team photos, logos, carousel/)
  Research Agenda [July 2026].pdf
  llms.txt                  # guidance for LLM crawlers about this site
```

Unused leftovers from the template (don't build on them; remove only if asked): `css/tailwind.css`, `src/types.ts`, and the dependencies `@headlessui/react`, `@heroicons/react`, `next-themes`, `react-hook-form`.

## Content is data in the components

Content lives as typed arrays/objects at the top of each section component. Edit those, not the rendering logic, unless asked.

### Team — `src/components/TeamSection.tsx`

```ts
type Person = { name: string; role: string; imageSrc?: string; url?: string };
```

Arrays: `teamMembers` (core members only, shown large), `visitingResearchers`, `currentStudents`, `collaborators`, `guestSpeakers`, `previousMembers`, `previousStudents`, plus `collaboratorInstitutions` (logos; optional `sizeClass`, `imageClassName`, `imageStyle` for per-logo tweaks).

- Titles go in `name` (`"Dr. "`, `"Prof. "`, `"Dr.-Ing. "`).
- Current visiting researchers (`visitingResearchers`): `role` is just their home institution(s), no "Visiting Researcher" prefix or brackets, e.g. `"University of Vienna"` or `"Cornell University, Accenture"` (the column heading supplies the title). When they move to `previousMembers`, use `"Visiting Researcher (Home University)"` there.
- In `previousStudents`, prefix where they are now with `"Currently: "` — the renderer bolds that prefix.
- Moving someone from current to past = move their object to the right array; keep their photo.
- Photos go in `public/img/` and are rendered in a hexagon crop (`objectPosition: 50% 30%`), so use roughly square, face-centred images. Filenames are typically lowercase first name or `first-last` (`.jpg`/`.jpeg`/`.png`).
- `teamMembers` uses the large hexagon card (last-row grid placement is computed from array length, `mdColumns = 3`). Every other array renders compactly (`renderCompactPerson`: small hexagon, name and role to its right): `currentStudents` then `visitingResearchers` as full-width three-per-row grids, and collaborators/past people as two-column lists, so no layout classes need adjusting when adding/removing people. `visitingResearchers` and `currentStudents` are sorted by surname at render time (`bySurname`), so array order doesn't matter there.

### Activities — `src/components/ActivitiesSection.tsx`

```ts
type Activity = { text: string; href?: string; monthYear: string; tag: string };
```

- Add new entries to **the top of `DEFAULT_ACTIVITIES`** (newest first). The empty `activities` array is an override hook; leave it empty.
- `monthYear` format: `"Mar 2026"` (note `"Sept"` is used for September).
- `tag` is one of the existing categories: `"Research"`, `"Outreach"`, `"Service"`.
- `text` supports a tiny markdown subset rendered by `renderActivityText`: `[label](url)` links, `**bold**`, `__underline__`. Bold people's names and the lab name (`**Dr. Malak Sadek**`, `**HIVE CAI Lab**`). Nothing else (no italics, nested markup, or HTML).
- `href` makes the whole row clickable (opens in a new tab); use `""` if there is no primary link.

### Carousel — `public/img/carousel/`

Just drop images in; `getCarouselImages()` picks up any `avif|gif|jpg|jpeg|png|webp` at build time, and the carousel shuffles them client-side. No code change needed.

### Research & publications — `src/components/ResearchPathways.tsx`

Research themes are `ResearchSectionConfig` objects in `livingSections` and `shapingSections`. Each has a `publications: { year, hasAward? }[]` list that **drives sort order** (latest publication year desc → award at that year → `originalOrder`). When adding a paper to a theme, add both the publication card in `content` **and** its `{ year }` entry in `publications`. Publication cards follow the existing `<a>` card pattern: venue + year, title, authors (`Sadek, M. & Mougenot, C.` style), one-sentence summary.

This file is large (~860 lines) and has hand-tuned SVG connector logic (`useLayoutEffect` measuring card positions). Avoid touching layout/connector code unless the task is about it.

### Join — `src/components/JoinSection.tsx`

Membership routes, MPhil/PhD expandable panels, and contact email `hive@chia.cam.ac.uk`.

## Styling conventions

- Tailwind utility classes inline; no CSS modules or styled-components. Add shared custom CSS only in `globals.css` `@layer components`.
- Brand tokens (from `tailwind.config.ts`): `hiveGold` `#E8C840` (accent/hover), `hiveDark` `#111111` (text), `hiveGray` `#f5f5f5` (backgrounds). Use these rather than new hex values.
- Font: Century Gothic stack (set on `body`; `font-century` is available).
- Sections are `bg-white`, wrapped in `<Container>` (`max-w-6xl`), with responsive spacing like `py-12 md:py-16`. Mobile-first breakpoints (`sm`/`md`/`lg`/`xl`) are used throughout — keep new UI responsive.
- The hexagon motif (`.hexagon` clip-path + SVG outline) is part of the brand; reuse it.

## Code conventions

- Function components with **named exports** (`export function TeamSection()`), one per file in `src/components/`, PascalCase filenames.
- Add `"use client"` only when the component needs state, effects, or browser APIs. Keep server-only code (e.g. `fs`) in `src/lib/` and call it from `page.tsx`.
- Type props with a local `type`/`interface`; no `any`.
- Double quotes, semicolons, 2-space indent.
- Always use `next/image` for images, with meaningful `alt` (empty `alt=""` only for decorative images, as in the carousel).
- External links: `target="_blank"` with `rel="noopener noreferrer"`.
- Accessibility matters here: keep `aria-label`s on icon/image links, `aria-expanded`/`aria-controls` on toggles, keyboard handlers on clickable rows, and respect `prefers-reduced-motion` for animation (see `ActivitiesCarousel`).
- Escape apostrophes in JSX text (`&apos;`) — ESLint will flag them.

## Writing style for site content

- **British English**: centred, organisation, visualisation, democratisation, programme, honourable.
- Formal, academic tone. Use full official names for institutions, conferences and venues, linking to them on first mention.
- Keep the lab name as **"HIVE CAI Lab"** (CAI is superscripted only in the hero). Don't invent claims, publications, roles, or people — ask if details are missing.

## SEO, security & site-wide files

- `siteUrl` is resolved from `NEXT_PUBLIC_SITE_URL` → `VERCEL_PROJECT_PRODUCTION_URL` → `VERCEL_URL` → `localhost:3000`. This logic is duplicated in `layout.tsx`, `robots.ts` and `sitemap.ts`; change all three together.
- The title/description string is repeated across `metadata`, `openGraph`, `twitter` and `jsonLd` in `layout.tsx`; keep them in sync.
- `next.config.mjs` sets a **strict production CSP** (`default-src 'self'`, `img-src 'self' data: blob:`, `connect-src 'self'`). Remote images, external scripts, iframes/embeds or third-party fonts will be blocked in production. Host assets locally in `public/`; if something external is truly needed, update the CSP deliberately and call it out.
- If you add, rename or remove a page section (anchor id), also update `NAV_ITEMS` in `Header.tsx` and the "Notable-Sections" list (plus `Last-Updated`) in `public/llms.txt`.
- Files with spaces/brackets in `public/` must be linked via `encodeURI` (see `RESEARCH_AGENDA_PDF` in `LandingImage.tsx`). When a new research agenda is published, replace the PDF and update that constant.

## Git & workflow

- Work happens directly on `main`; single maintainer.
- Commit messages are a single descriptive sentence in imperative or past tense, naming the component(s) touched and why, e.g. `Add new activity for X in ActivitiesSection.` or `Update Isabelle Kohout's role in TeamSection from "Research Assistant" to "Affiliated Fellow".`
- Commit new images in the same commit as the code that references them.
- Don't commit `.next/`, `node_modules/`, `.env*`, or `.DS_Store`.
- Keep changes scoped: a content update shouldn't reformat or refactor unrelated code.
