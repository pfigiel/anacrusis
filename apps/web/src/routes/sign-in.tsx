import { createFileRoute, redirect } from '@tanstack/react-router'
import { sessionQuery } from '@/features/auth/api/session-query'
import { SignInScreen } from '@/features/auth/components/SignInScreen'

type Search = { error?: string }

const SignInRoute = () => <SignInScreen googleFailed={Route.useSearch().error !== undefined} />

export const Route = createFileRoute('/sign-in')({
  // Better Auth comes back here with ?error= when Google sign-in fails.
  validateSearch: (search): Search =>
    typeof search.error === 'string' ? { error: search.error } : {},
  beforeLoad: async ({ context }) => {
    if ((await context.queryClient.ensureQueryData(sessionQuery)) !== null)
      throw redirect({ to: '/' })
  },
  component: SignInRoute,
})
