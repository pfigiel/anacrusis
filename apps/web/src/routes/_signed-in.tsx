import { createFileRoute, redirect } from '@tanstack/react-router'
import { sessionQuery } from '@/features/auth/api/session-query'

// Every route under _signed-in/ needs a session, and sends anyone without one to sign in.
export const Route = createFileRoute('/_signed-in')({
  beforeLoad: async ({ context }) => {
    if ((await context.queryClient.ensureQueryData(sessionQuery)) === null)
      throw redirect({ to: '/sign-in' })
  },
})
