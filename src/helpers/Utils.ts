// Light/dark mode: follows the system setting until the visitor picks one with the toggle.
// index.html applies a saved choice before first paint, so there is no flash.
export type TypeMode = "light" | "dark"

const lsName = "cw-theme"

export const getTypeMode = (): TypeMode | null => {
  try {
    const value = localStorage.getItem(lsName)
    return value === "light" || value === "dark" ? value : null
  } catch {
    return null
  }
}

export const applyTypeMode = (mode: TypeMode | null) => {
  if (mode) document.documentElement.dataset.theme = mode
  else delete document.documentElement.dataset.theme
}

export const setTypeMode = (mode: TypeMode) => {
  try {
    localStorage.setItem(lsName, mode)
  } catch {
    // private mode or blocked storage: the choice just won't persist
  }
  applyTypeMode(mode)
}

/** The mode on screen right now: the saved choice, else the system setting */
export const currentTypeMode = (): TypeMode => {
  const saved = getTypeMode()
  if (saved) return saved
  return typeof matchMedia === "function" &&
    matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

// Others
export const isValidEmailAddress = (email: string) => {
  const pattern = new RegExp(
    /^(("[\w-\s]+")|([\w-]+(?:\.[\w-]+)*)|("[\w-\s]+")([\w-]+(?:\.[\w-]+)*))(@((?:[\w-]+\.)*\w[\w-]{0,66})\.([a-z]{2,6}(?:\.[a-z]{2})?)$)|(@\[?((25[0-5]\.|2[0-4][0-9]\.|1[0-9]{2}\.|[0-9]{1,2}\.))((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\.){2}(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[0-9]{1,2})\]?$)/i,
  )
  return pattern.test(email)
}

export const isValidPhoneNumber = (phone: string) => {
  const pattern = new RegExp(/\(?([0-9]{3})\)?([ .-]?)([0-9]{3})\2([0-9]{4})$/i)
  return pattern.test(phone)
}
