import { useEffect, useMemo, useState } from "react"
import {
  NavLink,
  Navigate,
  Outlet,
  useLoaderData,
  useParams,
} from "react-router-dom"
// library
import _ from "lodash"
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"
// helpers
import { metaTitles } from "../helpers/MetaTitles"
import { client } from "../helpers/Client"
// types
import type {
  IntroEntryFields,
  WorkIntroSkeleton,
  WorkSkeleton,
} from "../types/contentful"

function WorksLayout() {
  const data = useLoaderData<typeof worksLoader>()
  const [workIntro, setWorkIntro] = useState<Partial<IntroEntryFields>>({})
  const { category } = useParams()

  useEffect(() => {
    const getWorkIntro = async () => {
      try {
        const response = await client.getEntries<WorkIntroSkeleton>({
          content_type: "workIntro",
          "sys.id": "1cGsjwEYNn7j4F1dNeiBYe",
        })
        setWorkIntro(response.items[0].fields)
      } catch (error) {
        console.warn(error)
      }
    }

    getWorkIntro()
  }, [])

  // unique types, sorted alphabetically
  const workType = useMemo(
    () => _.orderBy(_.uniq(_.map(data, (item) => item.fields.type))),
    [data],
  )
  const workAdvertType = useMemo(
    () =>
      _.orderBy(
        _.compact(_.uniq(_.map(data, (item) => item.fields.advertType))),
      ),
    [data],
  )

  // /work on its own shows all items
  if (_.isUndefined(category)) {
    return <Navigate to="all" replace />
  }

  const currentType = _.find(workType, (type) => _.kebabCase(type) === category)

  return (
    <>
      <title>
        {metaTitles.work + (currentType ? " | " + currentType : "")}
      </title>

      <section className="work-intro">
        <div className="content max-width p-t-96">
          <div className="h1 theme-color float-left m-r-16">
            {workIntro.header}
          </div>
          <div className="description font-size-lg">
            {workIntro.description &&
              documentToReactComponents(workIntro.description)}
          </div>
        </div>
      </section>

      <section className="work-cards">
        <div className="content max-width p-t-96">
          <div className="p-b-32">
            <div className="workscard-categories">
              <NavLink className="btn" to="all">
                ALL
              </NavLink>
              {_.map(workType, (type) => (
                <NavLink className="btn" to={_.kebabCase(type)} key={type}>
                  {type}
                </NavLink>
              ))}
            </div>
            {category === "advert" && (
              <div className="workscard-subcategories p-t-16">
                {_.map(workAdvertType, (adType) => (
                  <NavLink
                    className="btn-subcat"
                    to={"advert/" + _.kebabCase(adType)}
                    key={adType}
                  >
                    {adType}
                  </NavLink>
                ))}
              </div>
            )}
          </div>

          <Outlet />
        </div>
      </section>
    </>
  )
}

// Route loader function: errors are thrown so the route's errorElement shows
export const worksLoader = async () => {
  const response = await client.getEntries<WorkSkeleton>({
    content_type: "work",
  })
  // get items order by year
  return _.orderBy(response.items, [(obj) => obj.fields.year], ["desc"])
}

export default WorksLayout
