import { Navigate, useParams, useRouteLoaderData } from "react-router-dom"
// library
import _ from "lodash"
// components
import WorksCard from "../components/WorksCard"
// types
import type { WorkEntry } from "../types/contentful"

function WorksCategory() {
  // data comes from the parent "works" route, so it's only fetched once
  const data = useRouteLoaderData("works") as WorkEntry[]
  const { category } = useParams()

  // unknown category: show the not-found page (re-checked whenever the URL changes)
  const isValid =
    category === "all" ||
    _.some(data, (item) => _.kebabCase(item.fields.type) === category)
  if (!isValid) {
    return <Navigate to="/error" replace />
  }

  return (
    <div className="workscard-container">
      {_.map(data, (item) => {
        if (category === _.kebabCase(item.fields.type) || category === "all") {
          return <WorksCard item={item} key={item.sys.id} />
        }
      })}
    </div>
  )
}

export default WorksCategory
