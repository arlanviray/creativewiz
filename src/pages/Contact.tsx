import {
  Form,
  useActionData,
  useLoaderData,
  type ActionFunctionArgs,
} from "react-router-dom"
// library
import { toast } from "react-toastify"
import _ from "lodash"
import { documentToReactComponents } from "@contentful/rich-text-react-renderer"
// helpers
import { metaTitles } from "../helpers/MetaTitles"
import { client } from "../helpers/Client"
// types
import type { ContactIntroSkeleton } from "../types/contentful"

export type ContactFormData = {
  name: string
  email: string
  message: string
  website: string // honeypot
}

/** Server reply shown in place of the form; null keeps the form open */
export type ContactResult = { sent: boolean; message: string } | null

function Contact() {
  const data = useLoaderData<typeof contactLoader>()
  const actionData = useActionData<typeof contactAction>()

  return (
    <>
      <title>{metaTitles.contact}</title>

      <section className="contact-intro">
        <div className="content max-width p-t-96 align-center">
          <div className="h1 theme-color">{data.header}</div>
          <div className="description font-size-lg">
            {data.description && documentToReactComponents(data.description)}
          </div>
        </div>
      </section>

      <section className="contact-form">
        <div className="content max-width-md p-t-48">
          {(() => {
            if (actionData) {
              // render as text, never as HTML
              return <div className="h2 align-center">{actionData.message}</div>
            } else {
              return (
                <Form method="post" action="/contact">
                  {/* honeypot: hidden from people, bots fill it in */}
                  <input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: "absolute", left: "-9999px" }}
                  />
                  <div className="input-wrapper">
                    <input
                      type="text"
                      name="name"
                      id="name"
                      className="form-input"
                      placeholder="Name"
                    />
                    <label htmlFor="name" className="form-label">
                      Name
                    </label>
                  </div>
                  <div className="input-wrapper">
                    <input
                      type="email"
                      name="email"
                      id="email"
                      className="form-input"
                      placeholder="Email Address"
                    />
                    <label htmlFor="email" className="form-label">
                      Email Address
                    </label>
                  </div>
                  <div className="input-wrapper">
                    <textarea
                      name="message"
                      id="message"
                      className="form-input"
                      placeholder="Message"
                    ></textarea>
                    <label htmlFor="message" className="form-label">
                      Message
                    </label>
                  </div>
                  <div className="form-submit align-right">
                    <button className="btn-button" type="submit">
                      Send Message
                    </button>
                  </div>
                </Form>
              )
            }
          })()}
        </div>
      </section>
    </>
  )
}

// Route loader function
export const contactLoader = async () => {
  // console.log("contactLoader")

  // errors are thrown so the route's errorElement shows
  const response = await client.getEntries<ContactIntroSkeleton>({
    content_type: "contactIntro",
    "sys.id": "599Dcth7WsUpy8gE8SL05",
  })
  return response.items[0].fields
}

// Route action function
/** First missing required field as a message, or null if the form is complete */
export const validateContact = (data: ContactFormData): string | null => {
  if (_.isEmpty(_.trim(data.name))) return "Name is empty!"
  if (_.isEmpty(_.trim(data.email))) return "Email is empty!"
  if (_.isEmpty(_.trim(data.message))) return "Message is empty!"
  return null
}

export const contactAction = async ({
  request,
}: ActionFunctionArgs): Promise<ContactResult> => {
  const fData = await request.formData()
  const field = (key: string) => String(fData.get(key) ?? "")
  const submitData: ContactFormData = {
    name: field("name"),
    email: field("email"),
    message: field("message"),
    website: field("website"),
  }

  const error = validateContact(submitData)
  if (error) {
    toast.error(error, { toastId: error })
    return null
  } else {
    // submit to php email
    try {
      const response = await fetch("/ContactEnquiry.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submitData),
      })
      const data: { sent: boolean; message: string } = await response.json()
      // validation errors: keep the form so the visitor can fix it
      if (response.status === 422) {
        toast.error(data.message, { toastId: "server" })
        return null
      }
      return data
    } catch (error) {
      console.warn(error)
      return {
        sent: false,
        message: "Something went wrong. Please try again later.",
      }
    }
  }
}

export default Contact
