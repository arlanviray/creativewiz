import { render, screen, within } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { createMemoryRouter, RouterProvider } from "react-router-dom"
import Work, { archiveLoader, archiveType, demoUrl } from "./Work"
import { caseStudies } from "../content/caseStudies"

const getEntries = vi.fn()
vi.mock("../helpers/Client", () => ({
  client: { getEntries: (...a: unknown[]) => getEntries(...a) },
}))

const entry = (
  fields: Record<string, unknown>,
  id = String(Math.random()),
) => ({
  sys: { id },
  fields: { type: "Advert", year: 2020, url: "https://example.com", ...fields },
})

const renderWork = () => {
  const router = createMemoryRouter(
    [{ path: "/work", element: <Work />, loader: archiveLoader }],
    {
      initialEntries: ["/work"],
    },
  )
  render(<RouterProvider router={router} />)
}

afterEach(() => vi.clearAllMocks())

describe("archive helpers", () => {
  it("labels ad formats and site types", () => {
    expect(archiveType("Advert", "Rollfold")).toBe("Rollfold ad")
    expect(archiveType("Wordpress")).toBe("WordPress site")
    expect(archiveType("Something new")).toBe("Something new")
  })

  it("only links demos hosted on creativewiz.uk", () => {
    expect(demoUrl("https://projects.creativewiz.uk/ads/x")).toBe(
      "https://projects.creativewiz.uk/ads/x",
    )
    expect(demoUrl("https://www.runnersworld.co.uk/")).toBeUndefined()
    expect(demoUrl("https://creativewiz.uk.evil.com/")).toBeUndefined()
    expect(demoUrl(undefined)).toBeUndefined()
  })
})

describe("archiveLoader", () => {
  it("drops case-study items and sites rebuilt by others, newest first", async () => {
    getEntries.mockResolvedValue({
      items: [
        entry({ title: "Gucci", year: 2016, advertType: "Billboard" }),
        entry({ title: "CMC Markets", type: "Website", year: 2023 }),
        entry({
          title: "Beyond",
          type: "Website",
          year: 2014,
          newDeveloper: true,
        }),
        entry({
          title: "Clarins",
          year: 2021,
          advertType: "Rollfold",
          url: "https://projects.creativewiz.uk/c",
        }),
      ],
    })
    const { items, failed } = await archiveLoader()
    expect(failed).toBe(false)
    expect(items.map((i) => i.title)).toEqual(["Clarins", "Gucci"])
    expect(items[0]).toMatchObject({
      type: "Rollfold ad",
      demo: "https://projects.creativewiz.uk/c",
    })
  })

  it("reports a failure instead of throwing", async () => {
    getEntries.mockRejectedValue(new Error("offline"))
    vi.spyOn(console, "warn").mockImplementation(() => {})
    await expect(archiveLoader()).resolves.toEqual({ items: [], failed: true })
  })
})

describe("Work page", () => {
  it("filters case studies by category", async () => {
    getEntries.mockResolvedValue({ items: [] })
    renderWork()
    const grid = await screen.findByText("CMC Markets")
    expect(grid).toBeInTheDocument()

    await userEvent.click(
      screen.getByRole("button", { name: /AI & automation/ }),
    )
    const cards = screen
      .getAllByRole("link")
      .filter((a) => a.getAttribute("href")?.startsWith("/work/"))
    const ai = caseStudies.filter((c) => c.category === "ai")
    expect(cards).toHaveLength(ai.length)
    expect(screen.queryByText("CMC Markets")).not.toBeInTheDocument()
  })

  it("still shows the case studies when the archive fails", async () => {
    getEntries.mockRejectedValue(new Error("offline"))
    vi.spyOn(console, "warn").mockImplementation(() => {})
    renderWork()
    expect(
      await screen.findByText(/archive couldn't be loaded/),
    ).toBeInTheDocument()
    expect(screen.getByText("Scissero MCP server")).toBeInTheDocument()
  })

  it("links archive demos and marks items without one", async () => {
    getEntries.mockResolvedValue({
      items: [
        entry({
          title: "Clarins",
          advertType: "Rollfold",
          url: "https://projects.creativewiz.uk/c",
        }),
        entry({
          title: "Runner's World",
          type: "Website",
          url: "https://www.runnersworld.co.uk/",
        }),
      ],
    })
    renderWork()
    const table = await screen.findByRole("table")
    expect(
      within(table).getByRole("link", { name: /Clarins demo/ }),
    ).toHaveAttribute("href", "https://projects.creativewiz.uk/c")
    expect(within(table).getAllByRole("link")).toHaveLength(1)
  })
})
