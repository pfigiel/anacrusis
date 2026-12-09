import { sendWithBrevo } from './brevo'
import type { SendEmail } from './email'
import { sendWithMailpit } from './mailpit'

const brevoApiKey = process.env.BREVO_API_KEY
const mailpitUrl = process.env.MAILPIT_URL

// To move to another provider, add its module beside brevo.ts and pick it here by its own variable.
export const sendEmail: SendEmail =
  brevoApiKey === undefined
    ? mailpitUrl === undefined
      ? () => Promise.reject(new Error('Set BREVO_API_KEY or MAILPIT_URL to send email'))
      : sendWithMailpit(mailpitUrl)
    : sendWithBrevo(brevoApiKey)
