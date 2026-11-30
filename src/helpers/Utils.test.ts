import {
  getTypeMode,
  isValidEmailAddress,
  isValidPhoneNumber,
  setDarkMode,
  setLightMode,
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
  it("stores the mode and swaps the body class", () => {
    setDarkMode()
    expect(getTypeMode()).toBe("dark")
    expect(document.body).toHaveClass("dark-mode")

    setLightMode()
    expect(getTypeMode()).toBe("light")
    expect(document.body).toHaveClass("light-mode")
    expect(document.body).not.toHaveClass("dark-mode")
  })

  it("returns null before a mode is chosen", () => {
    expect(getTypeMode()).toBeNull()
  })
})
