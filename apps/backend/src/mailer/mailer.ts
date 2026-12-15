import { Hono } from 'hono'
import { validator } from 'hono/validator'
import { signedIn, type SignedIn } from '../auth'
import { sendEmail } from '../email'

const message = validator('json', (value: { subject?: unknown; text?: unknown }, context) => {
  const subject = typeof value.subject === 'string' ? value.subject.trim() : ''
  const text = typeof value.text === 'string' ? value.text.trim() : ''

  return subject === '' || text === ''
    ? context.text('Subject and text are required', 400)
    : { subject, text }
})

// Sends only to the user's own address, so the page cannot relay mail to strangers.
export const mailer = new Hono<SignedIn>().use(signedIn).post('/', message, async (context) => {
  await sendEmail({ to: context.var.user.email, ...context.req.valid('json') })

  return context.body(null, 204)
})
