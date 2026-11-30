import { useState } from "react"
import {
  Form,
  useActionData,
  useNavigation,
  type ActionFunctionArgs,
} from "react-router-dom"
// library
import { toast } from "react-toastify"
import _ from "lodash"
// helpers
import { intros } from "../content/caseStudies"
import { links } from "../helpers/links"
import { pageTitle } from "../helpers/MetaTitles"

export type ContactFormData = {
  name: string
  email: string
  message: string
  website: string // honeypot
}

/** Server reply shown in place of the form; null keeps the form open */
export type ContactResult = { sent: boolean; message: string } | null

function CopyEmail() {
  const [label, setLabel] = useState("Copy")
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setLabel("Copied")
    } catch {
      setLabel("Select it above")
    }
    setTimeout(() => setLabel("Copy"), 1500)
  }
  return (
    <button type="button" className="copy-btn" onClick={copy}>
      {label}
    </button>
  )
}

function Contact() {
  const actionData = useActionData<typeof contactAction>()
  const sending = useNavigation().state === "submitting"

  return (
    <div className="wrap">
      <title>{pageTitle("Contact")}</title>

      <div className="contact">
        <div className="copy">
          <span className="eyebrow">Contact</span>
          <h1>{intros.contact.heading}</h1>
          <p>{intros.contact.text}</p>
          <dl className="direct">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${links.email}`}>{links.email}</a>
                <CopyEmail />
              </dd>
            </div>
            <div>
              <dt>LinkedIn</dt>
              <dd>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  arlan-viray-26b4404
                </a>
              </dd>
            </div>
            <div>
              <dt>GitHub</dt>
              <dd>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  arlanviray
                </a>
              </dd>
            </div>
            <div>
              <dt>CV</dt>
              <dd>
                <a
                  href={links.cvSoftware}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Software engineer (PDF)
                </a>
              </dd>
            </div>
          </dl>
          <p className="note">I usually reply within one working day.</p>
        </div>

        {actionData ? (
          // render the server's message as text, never as HTML
          <div className="form-done" role="status">
            <h2>{actionData.sent ? "Message sent" : "Message not sent"}</h2>
            <p>{actionData.message}</p>
            {!actionData.sent && (
              <p>
                You can also email me at{" "}
                <a href={`mailto:${links.email}`}>{links.email}</a>.
              </p>
            )}
          </div>
        ) : (
          <Form
            method="post"
            action="/contact"
            className="contact-form"
            noValidate
          >
            {/* honeypot: hidden from people, bots fill it in */}
            <input
              className="honeypot"
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
            />
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" autoComplete="name" />
            </div>
            <div className="field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
              />
            </div>
            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" />
            </div>
            <div className="btn-row">
              <button className="btn primary" type="submit" disabled={sending}>
                {sending ? "Sending…" : "Send message"}
              </button>
            </div>
          </Form>
        )}
      </div>
    </div>
  )
}

/** First missing required field as a message, or null if the form is complete */
export const validateContact = (data: ContactFormData): string | null => {
  if (_.isEmpty(_.trim(data.name))) return "Please enter your name."
  if (_.isEmpty(_.trim(data.email))) return "Please enter your email address."
  if (_.isEmpty(_.trim(data.message))) return "Please write a message."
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
  }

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

export default Contact
