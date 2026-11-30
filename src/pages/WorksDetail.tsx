import { useEffect, useState } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
// library
import _ from "lodash"
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"
// helpers
import { metaTitles } from "../helpers/MetaTitles"
import { client } from "../helpers/Client"
// types
import {
  assetUrl,
  type WorkFields,
  type WorkSkeleton,
} from "../types/contentful"

function WorksDetail() {
  const navigate = useNavigate()
  const [workDetail, setWorkDetail] = useState<Partial<WorkFields>>({})
  const { id } = useParams()

  useEffect(() => {
    const getWorkDetail = async () => {
      try {
        const response = await client.getEntries<WorkSkeleton>({
          content_type: "work",
          "sys.id": id,
        })
        // console.log(response.items[0].fields)
        setWorkDetail(response.items[0].fields)
      } catch (error) {
        console.warn(error)
        // redirect
        navigate("/error", { replace: true })
      }
    }

    getWorkDetail()
  }, [id, navigate]) // reload when moving from one project to another

  const { type, advertType, image, position, title, description, year, url } =
    workDetail
  const imageUrl = assetUrl(image)
  const bgPosition = position ? position : "center top"
  const isAdvert = type === "Advert"
  const linkUrl = isAdvert
    ? "advert/" + _.kebabCase(advertType)
    : _.kebabCase(type)
  const linkText = isAdvert ? advertType : type
  const viewText =
    type && ["Website", "Wordpress", "WP-Shopify"].includes(type)
      ? "Site"
      : type

  return (
    <>
      {title && (
        <title>{metaTitles.work + " | " + linkText + " | " + title}</title>
      )}

      <section className="work-details">
        {(() => {
          if (imageUrl) {
            return (
              <div
                className="image"
                style={{
                  backgroundImage: `url("${imageUrl}")`,
                  backgroundPosition: bgPosition,
                }}
              ></div>
            )
          } else {
            return <div className="noimage theme-bg"></div>
          }
        })()}
        <div className="content max-width">
          <div className="info">
            <div className="row">
              <div className="col">
                <div className="h1 theme-color">{title}</div>
                <div className="nowrap">
                  <strong>
                    {year} | {type === "Advert" ? "Ad" : type}
                    {advertType ? " | " + advertType : ""}
                  </strong>
                </div>
              </div>
              <div className="col">
                <a
                  className="btn"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View {viewText}
                </a>
                <div className="p-t-8">
                  <Link className="btn-card" to={"/work/" + linkUrl}>
                    All {linkText}
                  </Link>
                </div>
              </div>
            </div>
            <div className="description font-size-md">
              {description && documentToReactComponents(description)}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default WorksDetail
