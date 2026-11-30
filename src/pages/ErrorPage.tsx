import { Link, useRouteError } from "react-router-dom"
import { pageTitle } from "../helpers/MetaTitles"

function ErrorPage() {
  const error = useRouteError()
  console.warn(error)

  return (
    <div className="wrap">
      <title>{pageTitle("Something went wrong")}</title>
      <section className="message-page">
        <h1>Something went wrong</h1>
        <p>This page couldn't be loaded. Please try again in a moment.</p>
        <Link className="btn primary" to="/">
          Back to home
        </Link>
      </section>
    </div>
  )
}

export default ErrorPage
