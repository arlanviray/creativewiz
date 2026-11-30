import {
  applyTypeMode,
  currentTypeMode,
  getTypeMode,
  isValidEmailAddress,
  isValidPhoneNumber,
  setTypeMode,
} from "./Utils"

describe("isValidEmailAddress", () => {
  it.each(["arlan@example.com", "first.last@sub.example.co.uk"])(
    "accepts %s",
    (email) => expect(isValidEmailAddress(email)).toBe(true),
  )

  it.each(["", "plainaddress", "a@b", "missing@domain."])(
    "rejects %s",
    (email) => expect(isValidEmailAddress(email)).toBe(false),
  )
})

describe("isValidPhoneNumber", () => {
  it.each(["555-123-4567", "555.123.4567", "5551234567"])(
    "accepts %s",
    (phone) => expect(isValidPhoneNumber(phone)).toBe(true),
  )

  it("needs the same separator between groups", () => {
    expect(isValidPhoneNumber("555-123.4567")).toBe(false)
  })

  it("rejects text", () => {
    expect(isValidPhoneNumber("not a number")).toBe(false)
  })
})

describe("light/dark mode", () => {
  it("follows the system setting until a mode is chosen", () => {
    vi.stubGlobal("matchMedia", (query: string) => ({
      matches: query.includes("dark"),
    }))
    expect(getTypeMode()).toBeNull()
    expect(currentTypeMode()).toBe("dark")
    vi.unstubAllGlobals()
  })

  it("saves the chosen mode and sets data-theme on <html>", () => {
    setTypeMode("dark")
    expect(getTypeMode()).toBe("dark")
    expect(document.documentElement.dataset.theme).toBe("dark")
    expect(currentTypeMode()).toBe("dark")

    setTypeMode("light")
    expect(document.documentElement.dataset.theme).toBe("light")
  })

  it("ignores unknown stored values", () => {
    localStorage.setItem("cw-theme", "purple")
    expect(getTypeMode()).toBeNull()
  })

  it("clears data-theme when no mode is given", () => {
    applyTypeMode("dark")
    applyTypeMode(null)
    expect(document.documentElement.dataset.theme).toBeUndefined()
  })
})
