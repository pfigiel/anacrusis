import { createFileRoute } from '@tanstack/react-router'
import { ForgotPasswordScreen } from '@/auth/components/ForgotPasswordScreen'

export const Route = createFileRoute('/forgot-password')({
  component: ForgotPasswordScreen,
})
