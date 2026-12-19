import { Link } from "react-router-dom"
import WorkCard from "../components/WorkCard"
import { caseStudies, clients, intros } from "../content/caseStudies"
import { links } from "../helpers/links"
import { pageTitle } from "../helpers/MetaTitles"

const services = [
  {
    label: "Web apps & sites",
    heading: "Fast, maintainable front ends",
    text: "React, Next.js and TypeScript builds on headless CMSs, from trading platforms to e-commerce.",
    tags: ["React", "Next.js", "Contentful"],
  },
  {
    label: "AI & MCP",
    heading: "Connecting products to AI clients",
    text: "MCP servers and LLM tool design that let Claude and other assistants work with real business data.",
    tags: ["MCP", "Node.js", "OAuth"],
  },
  {
    label: "Document automation",
    heading: "Templates that don't break",
    text: "smartDX templates driven by XML trade data, checked against production with blacklines.",
    tags: ["smartDX", "XML", "DOCX"],
  },
  {
    label: "Ads, games & microsites",
    heading: "Interactive campaigns",
    text: "HTML5 ads, advertorials and games for luxury and publishing brands, built to strict ad specs.",
    tags: ["HTML5", "GSAP", "Canvas"],
  },
]

const facts = [
  ["Based in", "London, UK"],
  ["Experience", "25+ years"],
  ["Core stack", "TypeScript · React · Node.js"],
  ["Recently", "Scissero · J.P. Morgan"],
  ["Looking for", "Software engineering or document automation roles"],
]

function Home() {
  const { eyebrow, heading, text } = intros.home
  const [before, after] = heading.split("AI integrations")

  return (
    <div className="wrap">
      <title>{pageTitle()}</title>

      <section className="hero">
        <span className="eyebrow">{eyebrow}</span>
        <h1>
          {before}
          <em>AI integrations</em>
          {after}
        </h1>
        <p className="lede">{text}</p>
        <div className="btn-row">
          <Link className="btn primary" to="/work">
            View my work
          </Link>
          <a
            className="btn secondary"
            href={links.cvSoftware}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download CV
          </a>
          <Link className="btn secondary" to="/contact">
            Get in touch
          </Link>
        </div>
      </section>

      <section className="clients" aria-label="Selected clients">
        <span className="eyebrow">Clients include</span>
        <ul>
          {clients.map((client) => (
            <li key={client}>{client}</li>
          ))}
        </ul>
      </section>

      <section className="block">
        <div className="section-head">
          <h2>Selected work</h2>
          <Link className="link-arrow" to="/work">
            All projects →
          </Link>
        </div>
        <div className="card-grid">
          {caseStudies.slice(0, 6).map((study) => (
            <WorkCard key={study.slug} study={study} />
          ))}
        </div>
      </section>

      <section className="block">
        <div className="section-head">
          <h2>What I do</h2>
        </div>
        <div className="services">
          {services.map((service) => (
            <div className="service" key={service.label}>
              <span className="eyebrow">{service.label}</span>
              <h3>{service.heading}</h3>
              <p>{service.text}</p>
              <div className="tags">
                {service.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="block">
        <div className="about">
          <div className="copy">
            <h2>About me</h2>
            <p>
              I started in web design at Dennis Publishing in 2000 and have been
              building for the web ever since: publishing sites, ad campaigns
              for Hearst, Facebook's internal GROW site, and CMC Markets'
              trading website.
            </p>
            <p>
              From 2025 to 2026 I worked with Scissero, first automating
              structured-products documents for J.P. Morgan in smartDX, then as
              a software engineer building the company's MCP server and audit
              logging in TypeScript.
            </p>
            <p>
              Alongside that, from November 2025 to July 2026, I freelanced for
              Meta on evenings and weekends as the sole developer on their
              Audience Network website, built on Meta's in-house modules and
              working closely with the designer.
            </p>
            <p>Creativewiz is the studio name I use for freelance work.</p>
            <div className="btn-row">
              <a
                className="btn secondary"
                href={links.cvSoftware}
                target="_blank"
                rel="noopener noreferrer"
              >
                Software engineer CV
              </a>
              <a
                className="btn secondary"
                href={links.cvDocument}
                target="_blank"
                rel="noopener noreferrer"
              >
                Document automation CV
              </a>
            </div>
          </div>
          <dl className="facts" aria-label="Quick facts">
            {facts.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  )
}

export default Home
