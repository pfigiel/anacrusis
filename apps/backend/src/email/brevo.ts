import { sender, type SendEmail } from './email'

// https://developers.brevo.com/reference/send-transac-email
export const sendWithBrevo =
  (apiKey: string): SendEmail =>
  async ({ to, subject, text }) => {
    const { name, address } = sender()
    const response = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'api-key': apiKey,
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        sender: { name, email: address },
        to: [{ email: to }],
        subject,
        textContent: text,
      }),
    })

    if (!response.ok) throw new Error(`Brevo answered ${response.status}: ${await response.text()}`)
  }
