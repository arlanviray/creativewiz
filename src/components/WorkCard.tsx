import { Link } from "react-router-dom"
import CardArt from "./CardArt"
import type { CaseStudy } from "../content/caseStudies"

/** Project card: the whole card links to the case study */
function WorkCard({ study }: { study: CaseStudy }) {
  return (
    <Link className="work-card" to={`/work/${study.slug}`}>
      <div className="shot">
        {study.image ? (
          <img
            src={study.image}
            alt=""
            loading="lazy"
            width={1100}
            height={600}
          />
        ) : (
          study.art && <CardArt art={study.art} />
        )}
      </div>
      <div className="body">
        <div className="meta">
          <span className="mono">{study.kind}</span>
          <span className="mono">{study.year}</span>
        </div>
        <h3>{study.title}</h3>
        <p>{study.summary}</p>
        <div className="tags">
          {study.facts.stack.slice(0, 3).map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}

export default WorkCard
