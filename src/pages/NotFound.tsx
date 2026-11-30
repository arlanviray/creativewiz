import { Link } from "react-router-dom"
import { pageTitle } from "../helpers/MetaTitles"

function NotFound() {
  return (
    <div className="wrap">
      <title>{pageTitle("Page not found")}</title>
      <section className="message-page">
        <span className="eyebrow">404</span>
        <h1>Page not found</h1>
        <p>
          This page doesn't exist or has moved. My projects are all on the Work
          page.
        </p>
        <div className="btn-row">
          <Link className="btn primary" to="/work">
            See my work
          </Link>
          <Link className="btn secondary" to="/">
            Home
          </Link>
        </div>
      </section>
    </div>
  )
}

export default NotFound
