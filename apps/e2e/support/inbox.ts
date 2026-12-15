import { expect } from '@playwright/test'
import { mailpitUrl } from './servers'

type Search = { messages: { ID: string; Subject: string }[] }

// The text of the newest email to the address with this subject, once it arrives.
export const textFrom = async (to: string, subject: string) => {
  let id: string | undefined

  await expect
    .poll(async () => {
      const query = encodeURIComponent(`to:"${to}" subject:"${subject}"`)
      const search = (await (
        await fetch(`${mailpitUrl}/api/v1/search?query=${query}`)
      ).json()) as Search

      id = search.messages[0]?.ID

      return id
    })
    .toBeDefined()

  const message = (await (await fetch(`${mailpitUrl}/api/v1/message/${id}`)).json()) as {
    Text: string
  }

  return message.Text
}

// The link in the newest email to the address with this subject, once it arrives.
export const linkFrom = async (to: string, subject: string) => {
  const link = /https?:\/\/\S+/.exec(await textFrom(to, subject))?.[0]

  if (link === undefined) throw new Error(`No link in "${subject}" to ${to}`)

  return link
}
