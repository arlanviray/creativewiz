import { render, screen } from "@testing-library/react"
import { createMemoryRouter, Outlet, RouterProvider } from "react-router-dom"
import WorksCategory from "./WorksCategory"
import WorksAdvertCategory from "./WorksAdvertCategory"
import { makeWork } from "../test/fixtures"

const works = [
  makeWork({ title: "Gophr", type: "Website" }),
  makeWork({ title: "CMC Markets", type: "Website" }),
  makeWork({ title: "WrappMoji", type: "HTML5 Game" }),
  makeWork({ title: "Clarins", type: "Advert", advertType: "Rollfold" }),
  makeWork({ title: "Timberland", type: "Advert", advertType: "Leaderboard" }),
]

// same shape as the real routes: children read the parent's "works" loader data
const renderAt = (path: string) => {
  const router = createMemoryRouter(
    [
      {
        id: "works",
        path: "/work",
        loader: () => works,
        element: <Outlet />,
        children: [
          { path: ":category", element: <WorksCategory /> },
          { path: ":category/:subcategory", element: <WorksAdvertCategory /> },
        ],
      },
      { path: "/error", element: <p>Page not found.</p> },
    ],
    { initialEntries: [path] },
  )
  render(<RouterProvider router={router} />)
  return router
}

const titles = () =>
  screen
    .queryAllByText(/Gophr|CMC Markets|WrappMoji|Clarins|Timberland/)
    .map((el) => el.textContent)

describe("WorksCategory", () => {
  it("shows every item for /work/all", async () => {
    renderAt("/work/all")
    await screen.findByText("Gophr")
    expect(titles()).toHaveLength(5)
  })

  it("filters by type using lodash's kebab-case URL", async () => {
    renderAt("/work/html-5-game") // _.kebabCase("HTML5 Game")
    await screen.findByText("WrappMoji")
    expect(titles()).toEqual(["WrappMoji"])
  })

  it("sends unknown categories to the not-found page", async () => {
    const router = renderAt("/work/not-a-category")
    await screen.findByText("Page not found.")
    expect(router.state.location.pathname).toBe("/error")
  })
})

describe("WorksAdvertCategory", () => {
  it("filters adverts by format", async () => {
    renderAt("/work/advert/rollfold")
    await screen.findByText("Clarins")
    expect(titles()).toEqual(["Clarins"])
  })

  it("sends unknown ad formats to the not-found page", async () => {
    renderAt("/work/advert/skyscraper")
    expect(await screen.findByText("Page not found.")).toBeInTheDocument()
  })

  it("only allows formats under /work/advert", async () => {
    renderAt("/work/website/rollfold")
    expect(await screen.findByText("Page not found.")).toBeInTheDocument()
  })
})
