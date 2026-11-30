import { toast } from "react-toastify"
import { contactAction, validateContact, type ContactFormData } from "./Contact"

// the Contentful client needs real credentials; the action doesn't use it
vi.mock("../helpers/Client", () => ({ client: {} }))
vi.mock("react-toastify", () => ({ toast: { error: vi.fn() } }))

const form: ContactFormData = {
  name: "Ada",
  email: "ada@example.com",
  message: "Hello",
  website: "",
}

const submit = (data: Partial<ContactFormData> = {}) =>
  contactAction({
    request: new Request("http://localhost/contact", {
      method: "POST",
      body: new URLSearchParams({ ...form, ...data }),
    }),
    params: {},
    context: {},
  } as Parameters<typeof contactAction>[0])

const mockFetch = (status: number, body: unknown) =>
  vi.stubGlobal(
    "fetch",
    vi.fn().mockResolvedValue({ status, json: () => Promise.resolve(body) }),
  )

afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

describe("validateContact", () => {
  it("accepts a complete form", () => {
    expect(validateContact(form)).toBeNull()
  })

  it.each([
    ["name", "Name is empty!"],
    ["email", "Email is empty!"],
    ["message", "Message is empty!"],
  ] as const)("reports a missing %s", (field, message) => {
    expect(validateContact({ ...form, [field]: "   " })).toBe(message)
  })
})

describe("contactAction", () => {
  it("does not call the server when a field is missing", async () => {
    mockFetch(200, {})
    await expect(submit({ name: "" })).resolves.toBeNull()
    expect(fetch).not.toHaveBeenCalled()
    expect(toast.error).toHaveBeenCalledWith(
      "Name is empty!",
      expect.anything(),
    )
  })

  it("posts the form as JSON and returns the server's reply", async () => {
    const reply = {
      sent: true,
      message: "Thank you for contacting Creativewiz!",
    }
    mockFetch(200, reply)

    await expect(submit()).resolves.toEqual(reply)
    expect(fetch).toHaveBeenCalledWith(
      "/ContactEnquiry.php",
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify(form),
      }),
    )
  })

  it("keeps the form open and shows the message on a validation error", async () => {
    mockFetch(422, {
      sent: false,
      message: "Please enter a valid email address.",
    })

    await expect(submit()).resolves.toBeNull()
    expect(toast.error).toHaveBeenCalledWith(
      "Please enter a valid email address.",
      expect.anything(),
    )
  })

  it("returns a friendly message when the request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("offline")))
    vi.spyOn(console, "warn").mockImplementation(() => {})

    await expect(submit()).resolves.toEqual({
      sent: false,
      message: "Something went wrong. Please try again later.",
    })
  })
})
