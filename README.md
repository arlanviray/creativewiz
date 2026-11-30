# Creativewiz

[![CI](https://github.com/arlanviray/creativewiz/actions/workflows/ci.yml/badge.svg)](https://github.com/arlanviray/creativewiz/actions/workflows/ci.yml)

My portfolio website. I'm [Arlan Viray](https://www.linkedin.com/in/arlan-viray-26b4404/), a software engineer, and Creativewiz is the studio name I use for freelance work. The site shows case studies (AI integrations, document automation, websites, ads and apps) and an archive of client work from 2012 onwards for brands including CMC Markets, Meta (Facebook), Hearst and Gophr.

**Live site:** https://www.creativewiz.uk

![Creativewiz home page](docs/screenshot-home.jpg)

![Work page with case-study filters](docs/screenshot-work.jpg)

## Features

- **Case studies.** Nine featured projects, each with a facts strip, challenge, what was built, result and live links. The copy lives in `src/content/caseStudies.ts`.
- **Filterable work page.** Filter case studies by area, plus an archive table of older ads, advertorials and microsites loaded from Contentful, with live demo links.
- **Light and dark mode.** Follows the system setting; the toggle remembers the visitor's choice.
- **Contact form.** A React Router action posts to a PHP endpoint that sends mail over SMTP with PHPMailer, with server-side validation and a honeypot spam check.
- **Live demos of older work.** The original HTML5 ads, advertorials, games and microsites are served as static files from `public/projects`.

## Tech stack

| Area | Tools |
| --- | --- |
| Front end | React 19, TypeScript, React Router 7 (data routers, loaders and actions), Vite 8 |
| Content | Contentful Delivery API, `@contentful/rich-text-react-renderer` |
| Styling | Sass (`@use` modules) with CSS custom properties for light and dark themes |
| Contact form | PHP, PHPMailer, IONOS SMTP |
| Quality | ESLint, Prettier, Vitest + Testing Library, GitHub Actions CI |
| Hosting | IONOS (Apache, `.htaccess` for SPA routing and HTTPS redirects) |

## Getting started

Requires Node.js 20.19 or later (Vite 8).

```bash
git clone https://github.com/arlanviray/creativewiz.git
cd creativewiz
npm install
cp .env.example .env   # then fill in your Contentful space ID and delivery token
npm run dev            # http://localhost:5173
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build the site into `dist/` |
| `npm run preview` | Serve the built `dist/` locally |
| `npm test` | Run the Vitest test suite (`npm run test:watch` to keep it running) |
| `npm run lint` | Lint with ESLint |
| `npm run typecheck` | Type-check with TypeScript |
| `npm run format` | Format with Prettier (`format:check` to verify) |

Every push and pull request runs format check, lint, type check, tests and build in GitHub Actions.

The Vite dev server doesn't run PHP, so the contact form only works when the built site is served by Apache + PHP (for example MAMP, or the live host).

## Content

- **Case studies and page intros:** `src/content/caseStudies.ts` (typed). Screenshots are in `src/assets/work/`; projects without one use drawn card art.
- **Archive:** Contentful `work` entries. Entries covered by a case study (see `replaces`) and entries with `newDeveloper` set are left out.

| Field (`work`) | Used for |
| --- | --- |
| `title`, `year` | Archive row |
| `type`, `advertType` | Archive type label, e.g. "Rollfold ad" |
| `url` | Demo link, shown only for demos hosted on creativewiz.uk |
| `newDeveloper` | Hides sites whose later redesign was built by someone else |

## Project structure

```
src/
  App.tsx              routes: /, /work, /work/:slug, /contact (+ redirects from old URLs)
  content/             case studies, page intros, client list
  layouts/             header (nav, theme toggle, mobile menu), footer, root layout
  pages/               Home, Work (+ archive loader), CaseStudy, Contact, NotFound, ErrorPage
  components/          WorkCard, CardArt
  helpers/             Contentful client, page titles, links, theme mode
  styles/              design tokens (light/dark), base, layout, components, pages
  types/               Contentful content types and helpers
  test/                Vitest setup (tests sit next to the code as *.test.ts(x))
public/
  ContactEnquiry.php   contact form endpoint
  _private/            SMTP config (mail.php is gitignored; .htaccess blocks web access)
  projects/            static demos of past ads, advertorials, games and microsites
  .htaccess            HTTPS + www redirects, SPA routing, cache headers
  og-image.jpg         link-preview image for LinkedIn, Slack etc.
config/
  mail.example.php     template for public/_private/mail.php
```

## Contact form configuration

The SMTP password is never committed. Create the config file from the template:

```bash
cp config/mail.example.php public/_private/mail.php
# edit public/_private/mail.php and set the password
```

`npm run build` copies it to `dist/_private/mail.php`. On the server it sits next to `ContactEnquiry.php`, and `_private/.htaccess` blocks it from the web.

## Deployment

The site is a static build plus one PHP script, deployed to IONOS over SFTP:

1. `npm run build`
2. Upload the contents of `dist/` to the website folder (the root of the hosting space). Only changed files need uploading, usually `index.html`, `assets/`, and any changed PHP or `.htaccess` files.
3. Check https://www.creativewiz.uk and send a test message from the contact page.

## License

© Arlan Viray / Creativewiz. All rights reserved. Client work shown in `public/projects` belongs to the respective brands and is included for portfolio purposes only.
