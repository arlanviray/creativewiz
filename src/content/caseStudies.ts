import cmc from "../assets/work/cmc.jpg"
import gophr from "../assets/work/gophr.jpg"
import leron from "../assets/work/leron.jpg"
import wrappmoji from "../assets/work/wrappmoji.jpg"
import clarks from "../assets/work/clarks.jpg"
import fangshi from "../assets/work/fangshi.jpg"
import classicgames from "../assets/work/classicgames.jpg"

// Featured case studies. Copy approved in the "Creativewiz Case Studies" doc.
// Older work (ads, advertorials, microsites) still comes from Contentful.

export type Category = "web" | "ai" | "ads" | "games"

/** Drawn card art for projects without a screenshot */
export type Art = "mcp" | "doc"

export type CaseStudy = {
  slug: string
  title: string
  /** Contentful titles this replaces, so they aren't repeated in the archive */
  replaces?: string[]
  category: Category
  kind: string
  year: string
  summary: string
  facts: { client: string; role: string; stack: string[] }
  intro: string
  challenge: string
  built: string[]
  result: string
  links?: { label: string; href: string }[]
  image?: string
  art?: Art
}

export const categories: { id: Category | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web apps & sites" },
  { id: "ai", label: "AI & automation" },
  { id: "ads", label: "Ads & campaigns" },
  { id: "games", label: "Games & apps" },
]

export const intros = {
  home: {
    eyebrow: "Software engineer · London",
    heading: "I build AI integrations, document automation and web apps.",
    text: "25 years shipping for J.P. Morgan, Meta, CMC Markets and Hearst. Most recently I led the build of Scissero's MCP server, which connects Claude to 90+ legal-AI tools.",
  },
  work: {
    heading: "Projects from 2012 to today",
    text: "A selection of case studies, followed by an archive of ads, advertorials and microsites. Each case study covers what I was asked to do, what I built and the tech behind it.",
  },
  contact: {
    heading: "Let's talk",
    text: "I'm open to software engineering and document automation roles, and to freelance projects. Send a message or contact me directly.",
  },
}

export const clients = [
  "J.P. Morgan",
  "Meta",
  "CMC Markets",
  "Hearst",
  "Clarins",
  "Tag Heuer",
  "Burberry",
]

export const caseStudies: CaseStudy[] = [
  {
    slug: "scissero-mcp-server",
    title: "Scissero MCP server",
    category: "ai",
    kind: "AI integration",
    year: "2026",
    summary:
      "Connects Claude, Cursor and other AI clients to 90+ legal-AI tools.",
    facts: {
      client: "Scissero (legal tech)",
      role: "Software engineer, lead developer",
      stack: [
        "TypeScript",
        "Node.js",
        "Express",
        "MCP SDK",
        "Zod",
        "Redis",
        "Docker",
        "GitHub Actions",
      ],
    },
    intro:
      "An MCP server that lets lawyers use Scissero's legal-AI products from AI assistants such as Claude.",
    challenge:
      "Scissero's legal-AI products (contract markup, AML screening, due-diligence questionnaires, compliance and document extraction) each had their own web app. The company wanted lawyers to use all of them from AI assistants such as Claude, without a separate integration for every client.",
    built: [
      "A Model Context Protocol (MCP) server exposing 90+ tools across seven back-end services, so any MCP client can run a markup, screen an entity or fill a questionnaire.",
      "Two ways to run it: locally on a user's machine, or as a remote server that claude.ai connects to with OAuth sign-in.",
      "Selectable toolsets, so a client loads only the product areas it needs, plus file upload drop-zones for contracts and documents.",
      "Microsoft Entra / SharePoint sign-in, so each user's playbook folders sync under their own account.",
      "A live tool register page built from the running server, so the documentation always matches the deployed version.",
    ],
    result:
      "I wrote 360+ of the project's 373 commits and shipped 36 releases in four months. The same tools now also power the company's in-app AI assistant.",
    art: "mcp",
  },
  {
    slug: "smartdx-document-automation",
    title: "smartDX for J.P. Morgan",
    category: "ai",
    kind: "Document automation",
    year: "2025–26",
    summary:
      "Automated term sheets and final documents for structured products from XML trade data.",
    facts: {
      client: "J.P. Morgan, via Scissero",
      role: "Document automation developer",
      stack: ["smartDX", "XML", "Word/DOCX templating", "Document comparison"],
    },
    intro:
      "Templates that generate legal documents for structured products straight from trade data.",
    challenge:
      "Structured products such as Phoenix Autocalls come in many variations, and each needs accurate legal documents: a term sheet and a final document. Producing them by hand is slow and error-prone, and a wrong clause in a financial document is a real risk.",
    built: [
      "smartDX templates that generate the documents automatically from each trade's XML data.",
      "Conditional logic that picks the right wording for each product and payoff variation, for example reverse-split barrier features.",
      "A checking process that compares every generated document with the production version, using Word blacklines and HTML diff reports, so differences are caught before release.",
    ],
    result:
      "Template packs for products such as the Phoenix Autocall reverse-split barrier, validated against production documents.",
    art: "doc",
  },
  {
    slug: "cmc-markets",
    title: "CMC Markets",
    category: "web",
    kind: "Website",
    year: "2020–23",
    summary:
      "New front end for a trading website, in multiple languages, with no frameworks.",
    facts: {
      client: "CMC Markets, via Crown and Co",
      role: "Frontend developer",
      stack: [
        "VanillaJS",
        "CSS3",
        "Tailwind",
        "μPlot",
        "Webpack",
        "Gulp",
        "GitLab",
        "Jira",
      ],
    },
    intro:
      "A new front end for the online trading provider's website, built inside its custom back end.",
    challenge:
      "CMC Markets needed its website rebuilt to a new design inside an existing custom back end. Strict SEO and performance targets ruled out third-party frameworks, and the site had to support multiple languages and regional content.",
    built: [
      "The new front end in plain JavaScript and Tailwind, with no framework overhead.",
      "Financial charts with μPlot, a small and fast charting library.",
      "Templates that switch language and regional content without duplicating pages, fed by JSON API calls.",
    ],
    result: "The redesign is live on cmcmarkets.com across its regional sites.",
    links: [{ label: "cmcmarkets.com", href: "https://www.cmcmarkets.com/" }],
    image: cmc,
  },
  {
    slug: "gophr",
    title: "Gophr",
    category: "web",
    kind: "Website",
    year: "2022–25",
    summary:
      "A WordPress page builder that lets the marketing team publish new pages without developers.",
    facts: {
      client: "Gophr (same-day delivery)",
      role: "Frontend developer, freelance",
      stack: ["WordPress", "PHP", "VanillaJS", "CSS", "GSAP"],
    },
    intro: "New page-builder modules and theming for Gophr's marketing site.",
    challenge:
      "Gophr's marketing team needed developers to build every new landing page, and the existing page builder had little flexibility for theming. The new system also had to run alongside the existing pages without breaking them.",
    built: [
      "New page-builder modules the marketing team can combine into pages on their own.",
      "Flexible theming for colours and layouts, which the previous setup lacked.",
      "Old and new pages running side by side, so the migration happened gradually with nothing broken.",
      "Animations with GSAP and CSS3.",
    ],
    result:
      "The marketing team builds and publishes landing pages without waiting for a developer.",
    links: [{ label: "uk.gophr.com", href: "https://uk.gophr.com/" }],
    image: gophr,
  },
  {
    slug: "fangshi",
    title: "FangShi",
    category: "web",
    kind: "Website",
    year: "2024",
    summary:
      "Responsive Next.js website for a piano teacher, managed in Contentful.",
    facts: {
      client: "FangShi (piano teaching)",
      role: "Designer and developer",
      stack: ["Next.js", "Contentful", "Tailwind", "GitHub Actions"],
    },
    intro: "A fast, easy-to-update website for a piano teacher.",
    challenge:
      "A piano teacher needed a site that presents lessons clearly, works well on phones and can be updated without help from a developer.",
    built: [
      "A responsive site in Next.js with Tailwind, optimised to load fast on any device.",
      "Content managed in Contentful, so new pages and updates need no code changes.",
      "Pages built from Contentful as static HTML, so search engines see all the content.",
      "Automatic deploys from GitHub Actions: on demand, or each morning when the content has changed.",
    ],
    result: "Live at fangshi.co.uk, with the code public on GitHub.",
    links: [
      // the site has no SSL certificate yet, so https:// fails
      { label: "fangshi.co.uk", href: "http://www.fangshi.co.uk" },
      {
        label: "GitHub",
        href: "https://github.com/arlanviray/fangshi-pianoteacher",
      },
    ],
    image: fangshi,
  },
  {
    slug: "leron",
    title: "Leron",
    replaces: ["Leron", "Verdura", "Belperron"],
    category: "web",
    kind: "WordPress + Shopify",
    year: "2017",
    summary:
      "A WordPress site with a Shopify store built in, kept in sync automatically.",
    facts: {
      client: "Leron (luxury linens)",
      role: "Full-stack developer",
      stack: ["WordPress", "PHP", "Shopify", "VanillaJS", "SASS"],
    },
    intro:
      "Editorial WordPress pages with Shopify's checkout and product management behind them.",
    challenge:
      "Leron wanted the editorial look and content control of a WordPress site, with Shopify's checkout and product management behind it, without staff maintaining products in two places.",
    built: [
      "A responsive WordPress front end and a custom content management back end.",
      "The Shopify cart integrated directly into the site's pages.",
      "Product data synced from Shopify to WordPress by webhook, so a change in Shopify appears on the site automatically.",
    ],
    result:
      "One seamless shopping experience, with products managed only in Shopify. The same approach was reused for Verdura (2020) and Belperron (2019).",
    links: [{ label: "leron.com", href: "https://www.leron.com/" }],
    image: leron,
  },
  {
    slug: "wrappmoji",
    title: "WrappMoji",
    category: "games",
    kind: "Interactive campaign",
    year: "2021",
    summary:
      "A Christmas campaign where people design their own emoji wrapping paper and share it.",
    facts: {
      client: "Splash Worldwide",
      role: "Developer",
      stack: ["HTML5", "JavaScript", "jQuery", "GSAP", "PHP"],
    },
    intro:
      "Design your own wrapping paper from emoji, then print it or share it.",
    challenge:
      "Splash Worldwide wanted a festive campaign that people would play with and pass on: something personal, printable and easy to share.",
    built: [
      "An emoji picker across nine categories, including a custom set of Splash-branded Christmas emoji (baubles, crackers, jumpers).",
      "Visitors choose up to 10 emoji, and the app generates a full wrapping-paper pattern from 3,000 randomly sized and rotated copies.",
      "Each design is saved in its own link, so it can be reopened, printed or shared without any database.",
      "One-click sharing to Facebook, X (Twitter) and Pinterest, plus copy-link and print buttons.",
    ],
    result: "The campaign is still playable as a live demo.",
    links: [
      {
        label: "Live demo",
        href: "https://html5game-wrappmoji.creativewiz.uk",
      },
    ],
    image: wrappmoji,
  },
  {
    slug: "clarks-rollfold-ads",
    title: "Clarks rollfold ads",
    replaces: ["Walk the line", "Portrait of a lady"],
    category: "ads",
    kind: "Rich media ads",
    year: "2020",
    summary:
      "Expanding ads with product carousels for two Clarks campaigns, built from one reusable template.",
    facts: {
      client: "Clarks",
      role: "Developer",
      stack: ["HTML5", "JavaScript", "jQuery", "GSAP"],
    },
    intro:
      "Rich media ads for the Portrait of a Lady and Walk the Line campaigns.",
    challenge:
      "Clarks ran two campaigns, Portrait of a Lady and Walk the Line, that needed rich ads inside publishers' pages: eye-catching when collapsed, with a full product story when a reader opens them.",
    built: [
      "Rollfold ads that expand in place into a larger panel when the reader engages.",
      "Product carousels that rotate on their own and can be browsed by hand, animated with GSAP.",
      "One shared codebase for both campaigns, so the second ad only needed new images, copy and fonts.",
    ],
    result: "Both ads are still running as live demos.",
    links: [
      {
        label: "Portrait of a Lady",
        href: "https://projects.creativewiz.uk/ads/rollfold/portrait-of-a-lady/8f14e45fceea167a5a36dedd4bea2543",
      },
      {
        label: "Walk the Line",
        href: "https://projects.creativewiz.uk/ads/rollfold/walk-the-line/1679091c5a880faf6fb5e6087eb1b2dc",
      },
    ],
    image: clarks,
  },
  {
    slug: "classicgames",
    title: "ClassicGames",
    category: "games",
    kind: "Mobile app",
    year: "2025",
    summary:
      "A React Native app with several classic games in one, and saved high scores.",
    facts: {
      client: "Personal project",
      role: "Designer and developer",
      stack: ["React Native", "Expo", "JavaScript", "AsyncStorage"],
    },
    intro: "Several classic games in one React Native app.",
    challenge:
      "I wanted a hands-on React Native project that goes beyond a single screen: several games sharing one app, with navigation and data that survive a restart.",
    built: [
      "A custom drawer menu for switching between the games.",
      "Game content loaded from JSON files, so games and words can be added without code changes.",
      "High scores saved on the device with AsyncStorage.",
      "A web build on Expo for trying it in a phone browser, alongside the Expo Go version.",
    ],
    result: "There's a demo page and the code is public on GitHub.",
    links: [
      {
        label: "Demo page",
        href: "https://reactnative.creativewiz.uk/?app=classicgames",
      },
      { label: "GitHub", href: "https://tinyurl.com/2utrzvdm" },
    ],
    image: classicgames,
  },
]

export const getCaseStudy = (slug: string | undefined) =>
  caseStudies.find((c) => c.slug === slug)

/** Contentful titles already covered by a case study */
export const featuredTitles = new Set(
  caseStudies.flatMap((c) => c.replaces ?? [c.title]),
)
