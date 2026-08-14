<p align="center">
  <img src="public/images/portfolio.jpg" alt="Portfolio preview" width="800">
</p>

<h1 align="center">Riadh Halila — Portfolio</h1>

<p align="center">
  Business, finance & HR operations, now applied to data, AI and automation.
</p>

---

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- Framer Motion (scroll/hover animations)
- Resend + Vercel serverless function (contact form)
- Bilingual (EN/FR) via a lightweight React context — no i18n library

## Structure

```
public/
  images/         all photos (gallery, certifications, projects, profile)
  robots.txt, sitemap.xml, resume PDFs (EN/FR), favicon
src/
  data/           all content — bio, experience, projects, skills, certifications, education
  components/     UI, one file per section
  i18n/           language context + EN/FR strings
api/
  contact.ts      serverless function, sends contact form via Resend
```

Content lives in `src/data/` — updating text, projects, or experience rarely
means touching a component.

## Running locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deployment

Deployed on Vercel. Two environment variables are required for the contact
form (Project → Settings → Environment Variables):

```
RESEND_API_KEY=...
CONTACT_TO_EMAIL=...
```

## Links

[LinkedIn](https://linkedin.com/in/riadh-halila-610081ba) ·
[GitHub](https://github.com/RiadhHalila) ·
[Email](mailto:riadh_halila@yahoo.com)
