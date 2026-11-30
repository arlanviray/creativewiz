import { Link, Navigate, useParams } from "react-router-dom"
import CardArt from "../components/CardArt"
import { caseStudies, getCaseStudy } from "../content/caseStudies"
import { pageTitle } from "../helpers/MetaTitles"
import NotFound from "./NotFound"

// category URLs from the old site, e.g. /work/all or /work/advert
const oldCategories = new Set([
  "all",
  "advert",
  "advertorial",
  "html-5-game",
  "microsite",
  "wp-shopify",
  "website",
  "wordpress",
])

function CaseStudy() {
  const { slug } = useParams()
  const study = getCaseStudy(slug)

  if (!study) {
    return slug && oldCategories.has(slug) ? (
      <Navigate to="/work" replace />
    ) : (
      <NotFound />
    )
  }

  const index = caseStudies.indexOf(study)
  const prev =
    caseStudies[(index - 1 + caseStudies.length) % caseStudies.length]
  const next = caseStudies[(index + 1) % caseStudies.length]

  return (
    <div className="wrap">
      <title>{pageTitle(study.title)}</title>

      <div className="crumb">
        <Link to="/work">← All projects</Link>
      </div>

      <section className="cs-head">
        <span className="eyebrow">
          Case study · {study.kind} · {study.year}
        </span>
        <h1>{study.title}</h1>
        <p>{study.intro}</p>
      </section>

      <div className="cs-hero">
        <div className="shot">
          {study.image ? (
            <img
              src={study.image}
              alt={`${study.title} screenshot`}
              width={1100}
              height={600}
            />
          ) : (
            study.art && <CardArt art={study.art} />
          )}
        </div>
      </div>

      <dl className="factstrip">
        <div>
          <dt>Client</dt>
          <dd>{study.facts.client}</dd>
        </div>
        <div>
          <dt>My role</dt>
          <dd>{study.facts.role}</dd>
        </div>
        <div>
          <dt>Year</dt>
          <dd>{study.year}</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>{study.facts.stack.join(" · ")}</dd>
        </div>
      </dl>

      <div className="cs-body">
        <h2>The challenge</h2>
        <div className="txt">
          <p>{study.challenge}</p>
        </div>

        <h2>What I built</h2>
        <div className="txt">
          <ul>
            {study.built.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        <h2>Result</h2>
        <div className="txt">
          <p>{study.result}</p>
          {study.links && (
            <div className="btn-row">
              {study.links.map((link) => (
                <a
                  key={link.href}
                  className="btn secondary"
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label} ↗
                </a>
              ))}
            </div>
          )}
        </div>
      </div>

      <nav className="pager" aria-label="More projects">
        <Link to={`/work/${prev.slug}`}>
          <span>← Previous</span>
          <b>{prev.title}</b>
        </Link>
        <Link to={`/work/${next.slug}`}>
          <span>Next →</span>
          <b>{next.title}</b>
        </Link>
      </nav>
    </div>
  )
}

export default CaseStudy
