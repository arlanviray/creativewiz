# Creativewiz

[![CI](https://github.com/arlanviray/creativewiz/actions/workflows/ci.yml/badge.svg)](https://github.com/arlanviray/creativewiz/actions/workflows/ci.yml)

Portfolio website for **Creativewiz**, the web development studio of [Arlan Viray](https://www.linkedin.com/in/arlan-viray-26b4404/). It showcases client work from 2012 onwards: websites, HTML5 ads, advertorials, games and microsites for brands including CMC Markets, Meta (Facebook), Hearst and Gophr.

**Live site:** https://www.creativewiz.uk

![Creativewiz home page](docs/screenshot-home.jpg)

![Work page with filterable project cards](docs/screenshot-work.jpg)

## Features

- **Content managed in Contentful.** Page intros and every portfolio item come from a headless CMS, so new work can be added without a code change.
- **Filterable portfolio.** Filter by type (Website, Wordpress, Ad, HTML5 Game…) and by ad format (Rollfold, Leaderboard, Billboard…), each with its own URL.
- **Light and dark mode**, remembered between visits, plus a random accent colour theme per visit.
- **Contact form.** A React Router action posts to a PHP endpoint that sends mail over SMTP with PHPMailer, with server-side validation and a honeypot spam check.
- **Live demos of older work.** The original HTML5 ads, advertorials, games and microsites are served as static files from `public/projects`.

## Tech stack

| Area | Tools |
| --- | --- |
| Front end | React 19, TypeScript, React Router 7 (data routers, loaders and actions), Vite 8 |
| Content | Contentful Delivery API, `@contentful/rich-text-react-renderer` |
| Styling | SASS partials per base / layout / page / component |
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

## Content model (Contentful)

| Content type | Used for | Key fields |
| --- | --- | --- |
| `aboutIntro` | Home page intro | `header`, `description` (rich text) |
| `workIntro` | Work page intro | `header`, `description` |
| `contactIntro` | Contact page intro | `header`, `description` |
| `work` | Portfolio items | `title`, `type`, `advertType`, `year`, `thumbnail`, `image`, `position`, `description`, `url`, `newDeveloper` |

`newDeveloper` greys out a card and disables its link, for sites whose later redesign was built by someone else.

## Project structure

```
src/
  App.tsx              routes: home, work/:category, work/:category/:subcategory, work/detail/:id, contact
  layouts/             header, footer, root and work layouts (the work loader lives here)
  pages/               Home, WorksCategory, WorksAdvertCategory, WorksDetail, Contact, NotFound
  components/          WorksCard
  helpers/             Contentful client, meta titles, utilities (theme mode, animate-on-view)
  types/               Contentful content types (WorkSkeleton etc.) and helpers
  test/                Vitest setup and fixtures (tests sit next to the code as *.test.ts(x))
  css/                 SASS partials: base, layouts, pages, components
public/
  ContactEnquiry.php   contact form endpoint
  _private/            SMTP config (mail.php is gitignored; .htaccess blocks web access)
  projects/            static demos of past ads, advertorials, games and microsites
  .htaccess            HTTPS + www redirects and SPA routing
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
