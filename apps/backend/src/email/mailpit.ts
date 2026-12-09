import { sender, type SendEmail } from './email'

// Mailpit, from compose.yaml, keeps every email instead of delivering it: https://mailpit.axllent.org
export const sendWithMailpit =
  (url: string): SendEmail =>
  async ({ to, subject, text }) => {
    const { name, address } = sender()
    const response = await fetch(`${url}/api/v1/send`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        From: { Name: name, Email: address },
        To: [{ Email: to }],
        Subject: subject,
        Text: text,
      }),
    })

    if (!response.ok)
      throw new Error(`Mailpit answered ${response.status}: ${await response.text()}`)
  }
