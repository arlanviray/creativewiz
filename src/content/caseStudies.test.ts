import {
  caseStudies,
  categories,
  featuredTitles,
  getCaseStudy,
} from "./caseStudies"

describe("case studies", () => {
  it("have unique, URL-safe slugs", () => {
    const slugs = caseStudies.map((c) => c.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
    slugs.forEach((slug) => expect(slug).toMatch(/^[a-z0-9-]+$/))
  })

  it("each have a picture: a screenshot or drawn art", () => {
    caseStudies.forEach((c) => expect(Boolean(c.image || c.art)).toBe(true))
  })

  it("use a known category and web links", () => {
    const ids = categories.map((c) => c.id)
    caseStudies.forEach((c) => {
      expect(ids).toContain(c.category)
      c.links?.forEach((link) => expect(link.href).toMatch(/^https?:\/\//))
    })
  })

  // only sites without a working certificate may use http://
  it("use https except for known http-only sites", () => {
    const httpOnly = ["www.fangshi.co.uk"]
    caseStudies.forEach((c) =>
      c.links?.forEach((link) => {
        const url = new URL(link.href)
        if (url.protocol === "http:") expect(httpOnly).toContain(url.hostname)
      }),
    )
  })

  it("list the Contentful titles they replace", () => {
    expect(featuredTitles.has("Verdura")).toBe(true)
    expect(featuredTitles.has("Walk the line")).toBe(true)
    expect(featuredTitles.has("CMC Markets")).toBe(true)
  })

  it("can be looked up by slug", () => {
    expect(getCaseStudy("cmc-markets")?.title).toBe("CMC Markets")
    expect(getCaseStudy("nope")).toBeUndefined()
    expect(getCaseStudy(undefined)).toBeUndefined()
  })
})
