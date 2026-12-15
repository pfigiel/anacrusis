import { hashKey, type QueryClient } from '@tanstack/react-query'
import { sessionQuery } from '@/features/auth/api/session-query'

const sessionHash = hashKey(sessionQuery.queryKey)

// Setting the session to null redraws whatever shows it, which clear() would not; everything else
// the session fetched goes too, so the next user sees none of it.
export const forgetSession = (queryClient: QueryClient) => {
  queryClient.setQueryData(sessionQuery.queryKey, null)
  queryClient.removeQueries({ predicate: (query) => query.queryHash !== sessionHash })
}
