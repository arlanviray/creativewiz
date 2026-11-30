import { Link, useRouteError } from "react-router-dom"

function ErrorPage() {
  const error = useRouteError()
  console.warn(error)

  return (
    <>
      <title>Creativewiz | Something went wrong</title>

      <section className="contact-intro">
        <div className="content max-width p-t-96 align-center">
          <div className="h1 theme-color">Something went wrong.</div>
          <div className="description font-size-lg p-b-24">
            This page couldn't be loaded. Please try again in a moment.
          </div>
          <Link className="btn" to="/">
            Back to Homepage
          </Link>
        </div>
      </section>
    </>
  )
}

export default ErrorPage
