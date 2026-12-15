import { createFileRoute } from '@tanstack/react-router'
import { MailerScreen } from '@/features/mailer/components/MailerScreen'

export const Route = createFileRoute('/_signed-in/mailer')({
  component: MailerScreen,
})
