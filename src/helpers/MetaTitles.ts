const site = "Arlan Viray"

/** Page title, e.g. "Work · Arlan Viray" */
export const pageTitle = (page?: string) =>
  page ? `${page} · ${site}` : `${site} · Software engineer`
