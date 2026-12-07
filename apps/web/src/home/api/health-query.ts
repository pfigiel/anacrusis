import { queryOptions } from '@tanstack/react-query'

type Health = { status: 'ok' }

export const healthQuery = queryOptions({
  queryKey: ['health'],
  queryFn: async (): Promise<Health> => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/health`)

    if (!response.ok) throw new Error(`/health failed with ${response.status}`)

    return (await response.json()) as Health
  },
})
