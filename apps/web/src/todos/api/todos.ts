import { queryOptions } from '@tanstack/react-query'

export type Todo = { id: number; title: string; done: boolean }

const todosUrl = `${import.meta.env.VITE_API_URL}/todos`

const send = async (url: string, init?: RequestInit) => {
  const response = await fetch(url, init)

  if (!response.ok)
    throw new Error(`${init?.method ?? 'GET'} ${url} failed with ${response.status}`)

  return response
}

const json = (method: string, body: unknown): RequestInit => ({
  method,
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(body),
})

export const todosQuery = queryOptions({
  queryKey: ['todos'],
  queryFn: async () => (await (await send(todosUrl)).json()) as Todo[],
})

export const addTodo = (title: string) => send(todosUrl, json('POST', { title }))

export const changeTodo = ({ id, done }: Pick<Todo, 'id' | 'done'>) =>
  send(`${todosUrl}/${id}`, json('PATCH', { done }))

export const deleteTodo = (id: number) => send(`${todosUrl}/${id}`, { method: 'DELETE' })
