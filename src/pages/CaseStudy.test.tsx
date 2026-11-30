import { render, screen } from "@testing-library/react"
import { createMemoryRouter, RouterProvider } from "react-router-dom"
import CaseStudy from "./CaseStudy"
import { caseStudies } from "../content/caseStudies"

const renderAt = (path: string) => {
  const router = createMemoryRouter(
    [
      { path: "/work", element: <p>Work page</p> },
      { path: "/work/:slug", element: <CaseStudy /> },
    ],
    { initialEntries: [path] },
  )
  render(<RouterProvider router={router} />)
  return router
}

describe("CaseStudy", () => {
  it("shows the facts, sections and links", async () => {
    renderAt("/work/cmc-markets")
    expect(
      await screen.findByRole("heading", { level: 1, name: "CMC Markets" }),
    ).toBeInTheDocument()
    expect(
      screen.getByText("CMC Markets, via Crown and Co"),
    ).toBeInTheDocument()
    expect(
      screen.getByRole("heading", { name: "What I built" }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole("link", { name: /cmcmarkets\.com/ }),
    ).toHaveAttribute("href", "https://www.cmcmarkets.com/")
  })

  it("links to the previous and next projects, wrapping around", async () => {
    renderAt(`/work/${caseStudies[0].slug}`)
    const last = caseStudies[caseStudies.length - 1]
    expect(
      await screen.findByRole("link", { name: new RegExp(last.title) }),
    ).toHaveAttribute("href", `/work/${last.slug}`)
    expect(
      screen.getByRole("link", { name: new RegExp(caseStudies[1].title) }),
    ).toHaveAttribute("href", `/work/${caseStudies[1].slug}`)
  })

  it("redirects old category URLs to the work page", async () => {
    const router = renderAt("/work/advert")
    expect(await screen.findByText("Work page")).toBeInTheDocument()
    expect(router.state.location.pathname).toBe("/work")
  })

  it("shows not found for unknown projects", async () => {
    renderAt("/work/not-a-project")
    expect(
      await screen.findByRole("heading", { name: "Page not found" }),
    ).toBeInTheDocument()
  })
})
