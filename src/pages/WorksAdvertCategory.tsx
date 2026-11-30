import { Navigate, useParams, useRouteLoaderData } from "react-router-dom"
// library
import _ from "lodash"
// components
import WorksCard from "../components/WorksCard"
// types
import type { WorkEntry } from "../types/contentful"

function WorksSubCategory() {
  // data comes from the parent "works" route, so it's only fetched once
  const data = useRouteLoaderData("works") as WorkEntry[]
  const { category, subcategory } = useParams()

  // unknown ad type: show the not-found page (re-checked whenever the URL changes)
  const isValid =
    category === "advert" &&
    _.some(data, (item) => _.kebabCase(item.fields.advertType) === subcategory)
  if (!isValid) {
    return <Navigate to="/error" replace />
  }

  return (
    <div className="workscard-container">
      {_.map(data, (item) => {
        if (subcategory === _.kebabCase(item.fields.advertType)) {
          return <WorksCard item={item} key={item.sys.id} />
        }
      })}
    </div>
  )
}

export default WorksSubCategory
