import { SignedOutError } from '@/features/auth/utils/signed-out-error'

export const send = async (url: string, init?: RequestInit) => {
  const response = await fetch(url, init)

  if (response.status === 401) throw new SignedOutError(url)

  if (!response.ok)
    throw new Error(`${init?.method ?? 'GET'} ${url} failed with ${response.status}`)

  return response
}

export const json = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})
