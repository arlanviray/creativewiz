import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router-dom"
import WorksCard from "./WorksCard"
import { makeWork } from "../test/fixtures"

const renderCard = (item: ReturnType<typeof makeWork>) =>
  render(
    <MemoryRouter>
      <WorksCard item={item} />
    </MemoryRouter>,
  )

describe("WorksCard", () => {
  it("shows the title, year and type, and links to the detail page", () => {
    const item = makeWork({ title: "Gophr", year: 2024, type: "Website" })
    renderCard(item)

    expect(screen.getByText("Gophr")).toBeInTheDocument()
    expect(screen.getByText(/2024 \| Website/)).toBeInTheDocument()
    expect(screen.getByRole("link", { name: "Learn more" })).toHaveAttribute(
      "href",
      `/work/detail/${item.sys.id}`,
    )
  })

  it("shortens Advert to Ad and adds the ad format", () => {
    renderCard(makeWork({ type: "Advert", advertType: "Rollfold" }))
    expect(screen.getByText(/\| Ad \| Rollfold/)).toBeInTheDocument()
  })

  it("disables the links for sites rebuilt by another developer", () => {
    renderCard(makeWork({ title: "Oliver Burns", newDeveloper: true }))

    expect(screen.queryByRole("link")).not.toBeInTheDocument()
    expect(
      screen.getByText("New design. Built by another dev"),
    ).toBeInTheDocument()
  })

  it("uses the image title as alt text", () => {
    renderCard(makeWork({ title: "Clarins" }))
    expect(screen.getByRole("img", { name: "Clarins" })).toBeInTheDocument()
  })
})
