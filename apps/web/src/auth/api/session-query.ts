import { queryOptions } from '@tanstack/react-query'
import { authClient } from './auth-client'

export const sessionQuery = queryOptions({
  queryKey: ['session'],
  // null when signed out.
  queryFn: () => authClient.getSession(),
})
