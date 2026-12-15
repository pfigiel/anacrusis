import { createFileRoute } from '@tanstack/react-router'
import { ResetPasswordScreen } from '@/features/auth/components/ResetPasswordScreen'

type Search = { token?: string }

const ResetPasswordRoute = () => <ResetPasswordScreen token={Route.useSearch().token} />

export const Route = createFileRoute('/reset-password')({
  // The emailed link lands here with ?token=, or with ?error= once the token is spent.
  validateSearch: (search): Search =>
    typeof search.token === 'string' ? { token: search.token } : {},
  component: ResetPasswordRoute,
})
