import type { WorkEntry, WorkFields } from "../types/contentful"

let nextId = 1

/** Minimal Contentful "work" entry for tests */
export const makeWork = (fields: Partial<WorkFields> = {}): WorkEntry =>
  ({
    sys: { id: `work-${nextId++}` },
    metadata: { tags: [] },
    fields: {
      title: "Example",
      type: "Website",
      year: 2024,
      url: "https://example.com",
      ...fields,
    },
  }) as unknown as WorkEntry
