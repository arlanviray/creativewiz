import type { Asset, Entry, EntryFieldTypes, UnresolvedLink } from "contentful"

// Mirrors the content types in the Contentful space (see README "Content model")

export type WorkSkeleton = {
  contentTypeId: "work"
  fields: {
    title: EntryFieldTypes.Symbol
    type: EntryFieldTypes.Text
    advertType?: EntryFieldTypes.Text
    year: EntryFieldTypes.Integer
    thumbnail?: EntryFieldTypes.AssetLink
    image?: EntryFieldTypes.AssetLink
    position?: EntryFieldTypes.Text
    description?: EntryFieldTypes.RichText
    url: EntryFieldTypes.Symbol
    newDeveloper?: EntryFieldTypes.Boolean
  }
}

type IntroFields = {
  header?: EntryFieldTypes.Symbol
  description?: EntryFieldTypes.RichText
}

export type AboutIntroSkeleton = {
  contentTypeId: "aboutIntro"
  fields: IntroFields
}
export type WorkIntroSkeleton = {
  contentTypeId: "workIntro"
  fields: IntroFields
}
export type ContactIntroSkeleton = {
  contentTypeId: "contactIntro"
  fields: IntroFields
}

export type WorkEntry = Entry<WorkSkeleton, undefined, string>
export type WorkFields = WorkEntry["fields"]
export type IntroEntryFields = Entry<
  AboutIntroSkeleton,
  undefined,
  string
>["fields"]

/** URL of a linked asset, or undefined if it's missing or wasn't resolved */
export const assetUrl = (
  asset: Asset<undefined, string> | UnresolvedLink<"Asset"> | undefined,
): string | undefined =>
  asset && "fields" in asset ? asset.fields.file?.url : undefined
