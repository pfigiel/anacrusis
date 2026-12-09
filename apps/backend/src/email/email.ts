// What the app hands to whichever service delivers it; nothing here names a provider.
type Email = {
  to: string
  subject: string
  text: string
}

export type SendEmail = (email: Email) => Promise<void>

// "Name <address>", the sender every email goes out as.
export const sender = () => {
  const from = process.env.EMAIL_FROM ?? ''
  const match = /^(.*?)\s*<([^>]+)>$/.exec(from)

  if (match === null) throw new Error(`EMAIL_FROM must read "Name <address>", not "${from}"`)

  return { name: match[1] ?? '', address: match[2] ?? '' }
}
