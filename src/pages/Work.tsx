import { useState } from "react"
import { useLoaderData } from "react-router-dom"
import _ from "lodash"
import WorkCard from "../components/WorkCard"
import {
  caseStudies,
  categories,
  featuredTitles,
  intros,
  type Category,
} from "../content/caseStudies"
import { client } from "../helpers/Client"
import { pageTitle } from "../helpers/MetaTitles"
import type { WorkSkeleton } from "../types/contentful"

export type ArchiveItem = {
  id: string
  year: number
  title: string
  type: string
  /** link to a live demo hosted on creativewiz.uk, if there is one */
  demo?: string
}

const typeLabels: Record<string, string> = {
  Wordpress: "WordPress site",
  "WP-Shopify": "WordPress + Shopify",
  Website: "Website",
  Advertorial: "Advertorial",
  Microsite: "Microsite",
  "HTML5 Game": "HTML5 game",
}

/** Archive label for a Contentful work entry, e.g. "Rollfold ad" */
export const archiveType = (type: string, advertType?: string) =>
  type === "Advert"
    ? `${advertType ?? "Display"} ad`
    : (typeLabels[type] ?? type)

/** Only link to demos we host: client sites have often been rebuilt since */
export const demoUrl = (url: string | undefined) =>
  url && /(^|\.)creativewiz\.uk$/.test(new URL(url).hostname) ? url : undefined

export const archiveLoader = async (): Promise<{
  items: ArchiveItem[]
  failed: boolean
}> => {
  try {
    const response = await client.getEntries<WorkSkeleton>({
      content_type: "work",
      limit: 200,
    })
    const items = response.items
      // skip work shown as a case study, and sites later rebuilt by others
      .filter((item) => !featuredTitles.has(item.fields.title))
      .filter((item) => !item.fields.newDeveloper)
      .map((item) => ({
        id: item.sys.id,
        year: item.fields.year,
        title: item.fields.title,
        type: archiveType(item.fields.type, item.fields.advertType),
        demo: demoUrl(item.fields.url),
      }))
    return {
      items: _.orderBy(items, ["year", "title"], ["desc", "asc"]),
      failed: false,
    }
  } catch (error) {
    console.warn(error)
    // the case studies don't need Contentful, so the page still works
    return { items: [], failed: true }
  }
}

function Work() {
  const { items, failed } = useLoaderData<typeof archiveLoader>()
  const [filter, setFilter] = useState<Category | "all">("all")
  const shown = caseStudies.filter(
    (c) => filter === "all" || c.category === filter,
  )

  return (
    <div className="wrap">
      <title>{pageTitle("Work")}</title>

      <section className="page-intro">
        <span className="eyebrow">Work</span>
        <h1>{intros.work.heading}</h1>
        <p>{intros.work.text}</p>
      </section>

      <div className="filters" role="group" aria-label="Filter projects">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={filter === cat.id}
            onClick={() => setFilter(cat.id)}
          >
            {cat.label}
            <span className="count">
              {cat.id === "all"
                ? caseStudies.length
                : caseStudies.filter((c) => c.category === cat.id).length}
            </span>
          </button>
        ))}
      </div>

      <div className="card-grid">
        {shown.map((study) => (
          <WorkCard key={study.slug} study={study} />
        ))}
      </div>

      <section className="archive" aria-labelledby="archive-heading">
        <div className="section-head">
          <h2 id="archive-heading">Archive</h2>
          <span className="mono">
            Ads, advertorials, microsites and earlier sites
          </span>
        </div>
        {failed ? (
          <p className="status">
            The archive couldn't be loaded just now. Please try again later.
          </p>
        ) : (
          <div className="table-scroll">
            <table className="archive-table">
              <thead>
                <tr>
                  <th scope="col">Year</th>
                  <th scope="col">Project</th>
                  <th scope="col">Type</th>
                  <th scope="col">Demo</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id}>
                    <td className="year">{item.year}</td>
                    <td>{item.title}</td>
                    <td>{item.type}</td>
                    <td>
                      {item.demo ? (
                        <a
                          href={item.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          View
                          <span className="visually-hidden">
                            {" "}
                            {item.title} demo
                          </span>
                        </a>
                      ) : (
                        <span className="mono" aria-label="No demo">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  )
}

export default Work
