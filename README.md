<<<<<<< HEAD

<p align="center">
  <img src="public/portfolio.jpg" alt="Riadh Halila — portfolio preview" width="800">
</p>

<h1 align="center">Riadh Halila — Portfolio</h1>

<p align="center">
  Business, finance & HR operations, now applied to data, AI and automation.<br>
  Built with React, TypeScript, Tailwind CSS and Vite.
</p>

---

## About this site

This is my personal portfolio — a single place to show the path from seven
years of financial operations control at the Central Bank of Tunisia to the
data, AI and automation work I'm building now. It's meant to read less like a
CV and more like a story: real projects, real numbers, no filler.

Design-wise, I went for a "ledger meets data" feel: paper/navy tones, green
and gold accents, a serif for headings and monospace for the data bits — a
nod to the accounting background without looking dated.

## Tech stack

- **React 18** + **TypeScript**
- **Vite** for the build/dev tooling
- **Tailwind CSS** for styling
- **Framer Motion** for the subtle scroll and hover animations

## Running it locally

```bash
npm install
npm run dev
```

The site will be live at `http://localhost:5173`.

To build for production:

```bash
npm run build
npm run preview
```

## Structure

All the content — bio, experience, projects, skills, certifications — lives
in `src/data/`, so updating the site rarely means touching a component. The
UI pieces themselves are in `src/components/`.

## Deployment

The build output in `dist/` is static and works on any host. I currently
deploy it on Vercel:

```bash
vercel --prod
```

---

<p align="center">
  <a href="https://linkedin.com/in/riadh-halila-610081ba">LinkedIn</a> ·
  <a href="https://github.com/RiadhHalila">GitHub</a> ·
  <a href="mailto:riadh_halila@yahoo.com">Email</a>
</p>
=======
# Riadh Halila — Portfolio

A React + TypeScript + Vite + Tailwind portfolio positioning Riadh Halila as a
Business + Finance + Data + AI + Automation professional for the Canadian
market. Design direction: a "ledger meets data-flow" identity — navy/paper
light-dark theme, ledger-green and gold-seal accents, Newsreader (display) +
Inter (body) + IBM Plex Mono (data/labels).

## Project structure

```
riadh-portfolio/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml
│   ├── resume-riadh-halila.pdf   ← add your resume PDF here
│   ├── og-cover.png              ← add a 1200×630 social preview image here
│   └── projects/                 ← add project screenshots here
├── src/
│   ├── data/                     ← ALL editable content lives here
│   │   ├── profile.ts            (name, tagline, links, about, stats)
│   │   ├── experience.ts         (career timeline)
│   │   ├── projects.ts           (featured projects — see below)
│   │   ├── skills.ts             (skills grouped by domain)
│   │   ├── certifications.ts
│   │   └── education.ts
│   ├── components/                (UI — shouldn't normally need edits)
│   │   └── ui/                    (Button, Section primitives)
│   ├── hooks/                     (useTheme, useActiveSection)
│   ├── lib/github.ts              (optional GitHub API helper, opt-in)
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html                     (SEO meta tags, JSON-LD)
├── tailwind.config.js             (design tokens: colors, fonts)
└── vite.config.ts
```

You should almost never need to touch anything outside `src/data/` to update
your name, bio, projects, skills, experience, links or certifications.

## Install

```bash
npm install
```

## Development

```bash
npm run dev
```

Opens a local dev server (default `http://localhost:5173`) with hot reload.

## Build

```bash
npm run build
```

Type-checks (`tsc -b`) and outputs a production build to `dist/`.

## Preview the production build locally

```bash
npm run preview
```

## Deployment

The `dist/` folder is static and deploys to any static host. Two common options:

**Vercel**

```bash
npm i -g vercel
vercel --prod
```

**Netlify**

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=dist
```

Either way: build command `npm run build`, publish directory `dist`.

## Environment variables

Copy `.env.example` to `.env` if you want to enable the optional GitHub API
helper (`src/lib/github.ts`) to pull public repos dynamically:

```
VITE_GITHUB_USERNAME=your-username
```

This is **not called anywhere by default** — the Featured Projects section is
intentionally curated by hand in `src/data/projects.ts`, since a raw GitHub
description isn't enough for recruiter-facing storytelling. Wire
`fetchPublicRepos()` into a component only if you want a supplementary
"More on GitHub" strip.

### Contact form backend

The Contact section posts to a Vercel serverless function
(`api/contact.ts`) which sends the message via
[Resend](https://resend.com). Two env vars are required:

```
RESEND_API_KEY=your-resend-api-key
CONTACT_TO_EMAIL=riadh_halila@yahoo.com
```

Locally, put them in `.env.local` (already gitignored). For production,
add both under **Vercel → Project → Settings → Environment Variables** —
`.env.local` is not deployed, so the function will fail on Vercel until
they're set there too.

The sender address is `onboarding@resend.dev` (Resend's default test
sender, works without domain verification). To send from your own domain
instead, verify it in Resend and update `FROM_EMAIL` in `api/contact.ts`.

## Replacing placeholders

Search the codebase for `__` to find every remaining placeholder:

```bash
grep -rn "__" src/data
```

Key ones to fill in first, in `src/data/profile.ts`:

- `email`, `linkedin` (GitHub is already set to `https://github.com/RiadhHalila`)
- `resumeUrl` — drop your PDF at `public/resume-riadh-halila.pdf` (or change the filename)
- `photo` — drop your headshot at `public/profile-photo.jpg` (or change the filename); until the file exists, the hero shows a ledger-styled placeholder frame with your initials instead of a broken image

In `src/data/experience.ts`, `education.ts`, `certifications.ts`, `achievements.ts`: fill in the
`__DATES__` / `__EMPLOYER__` / `__INSTITUTION__` / `__PERIOD__` /
`__ACHIEVEMENT_PLACEHOLDER__` / `__DATE__` fields as you confirm
the exact details — nothing was invented, so these are intentionally blank
rather than guessed.

Also replace, in `index.html`:

- `__LINKEDIN_URL__` in the JSON-LD block
- the canonical URL and `og:url` if your domain differs from `riadhhalila.com`

## Adding your photos

All photo fields degrade gracefully — if the file isn't there yet, the site
shows a styled placeholder instead of a broken image, so you can deploy
before every asset is ready.

| What                  | Where to drop the file              | Data field                                                                                      |
| --------------------- | ----------------------------------- | ----------------------------------------------------------------------------------------------- |
| Headshot (hero)       | `public/profile-photo.jpg`          | `profile.photo` in `src/data/profile.ts`                                                        |
| Certification badges  | `public/certifications/<name>.jpg`  | `image` in `src/data/certifications.ts`                                                         |
| Hackathon / IEEE card | `public/achievements/<name>.jpg`    | `image` in `src/data/achievements.ts`                                                           |
| Project screenshots   | `public/projects/<slug>/<name>.jpg` | `image` (card cover) and `gallery` (array, shown in the detail modal) in `src/data/projects.ts` |

There's also a **Gallery** block at the bottom of the Certifications section (with a
click-to-enlarge lightbox): it automatically pulls in every certification and
achievement photo above, plus anything you add to `galleryPhotos` in
`src/data/gallery.ts` for extra hackathon/event shots that aren't tied to a
single certification. If nothing is available yet it shows a subtle
placeholder instead of an empty section.

If some project screenshots already live in a GitHub repo's README, either
download them and drop them in `public/projects/<slug>/`, or point `image` /
`gallery` directly at the raw GitHub URL (e.g.
`https://raw.githubusercontent.com/RiadhHalila/<repo>/main/<path>.png`).

## Adding or updating projects

Each project is one object in the `projects` array in `src/data/projects.ts`:

```ts
{
  slug: 'my-new-project',
  title: 'Project Title',
  tagline: 'One-line summary shown on the card.',
  categories: ['Data & BI'],       // from ProjectCategory
  featured: true,                  // featured projects sort first
  technologies: ['Python', 'Pandas'],
  problem: '...',
  objective: '...',
  solution: '...',
  contribution: '...',
  results: [{ label: 'Accuracy', value: '92%' }],
  workflow: [{ label: 'Step 1' }, { label: 'Step 2' }], // optional, renders as a diagram
  repoUrl: 'https://github.com/you/repo',   // or null
  demoUrl: 'https://your-demo.com',          // or null
  image: null,                                // or '/projects/your-image.png'
  githubStars: null,                          // or a number
}
```

Filtering, the detail modal, and the workflow diagram all render automatically
from this data — no component edits needed.

## Connecting GitHub

Already wired up: the Projects section includes a **live** "More on GitHub"
strip that calls the public GitHub API (`api.github.com`) directly from the
visitor's browser at `https://github.com/RiadhHalila` — no build step or
manual sync needed, and no rate-limit exposure on your end since each visit
uses the visitor's own IP quota (60 requests/hour, plenty for a portfolio).

1. It defaults to the `RiadhHalila` account. To point it elsewhere, set
   `VITE_GITHUB_USERNAME` in `.env` (copy `.env.example`).
2. For the curated Featured Projects cards, add the real repo URL to each
   project's `repoUrl` in `src/data/projects.ts` once you confirm it — I
   wasn't able to pull your exact repo names automatically (GitHub's
   `robots.txt` blocks direct page scraping and the API was rate-limited in
   my environment), so those five stay as placeholders until you paste in
   the links, or ask me again once the rate limit resets.

## Contact form

The contact form in `src/components/Contact.tsx` is front-end only — it does
not currently send anywhere. Wire it up to a form service (e.g. Formspree,
Resend, a serverless function) by replacing the `handleSubmit` function.

## Notes on content accuracy

Every fact in `src/data/` reflects only information explicitly confirmed.
Anything not confirmed (specific dates, employer names, quantified
achievements, screenshots, live URLs) is left as an explicit `__PLACEHOLDER__`
rather than invented — search for `__` before publishing to make sure none
remain in content that will be public.

> > > > > > > f30c69d (Implémentation d'une version bilingue)
