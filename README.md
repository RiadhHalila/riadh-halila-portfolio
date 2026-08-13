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
