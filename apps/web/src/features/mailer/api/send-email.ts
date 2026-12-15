import { json, send } from '@/api/requests'

export const sendEmail = (email: { subject: string; text: string }) =>
  send('/api/mailer', json('POST', email))
