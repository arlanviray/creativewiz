import type { Asset, UnresolvedLink } from "contentful"
import { assetUrl } from "./contentful"

describe("assetUrl", () => {
  it("returns the file URL of a resolved asset", () => {
    const asset = {
      fields: { file: { url: "//images.ctfassets.net/photo.jpg" } },
    } as unknown as Asset<undefined, string>
    expect(assetUrl(asset)).toBe("//images.ctfassets.net/photo.jpg")
  })

  it("returns undefined for an unresolved link", () => {
    const link: UnresolvedLink<"Asset"> = {
      sys: { type: "Link", linkType: "Asset", id: "abc" },
    }
    expect(assetUrl(link)).toBeUndefined()
  })

  it("returns undefined when there is no asset", () => {
    expect(assetUrl(undefined)).toBeUndefined()
  })
})
