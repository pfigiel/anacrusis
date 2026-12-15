import { createTransport } from 'nodemailer'

type Email = {
  to: string
  subject: string
  text: string
}

const port = Number(process.env.SMTP_PORT)
const user = process.env.SMTP_USER

// The same SMTP for every server: Mailpit locally, Brevo once deployed.
const transport = createTransport({
  host: process.env.SMTP_HOST,
  port,
  secure: port === 465,
  // Mailpit takes mail without a login; a server that wants one gets it only over TLS.
  requireTLS: user !== undefined,
  auth: user === undefined ? undefined : { user, pass: process.env.SMTP_PASSWORD },
})

export const sendEmail = async ({ to, subject, text }: Email) => {
  // EMAIL_FROM reads "Name <address>", which nodemailer takes as it is.
  await transport.sendMail({ from: process.env.EMAIL_FROM, to, subject, text })
}
