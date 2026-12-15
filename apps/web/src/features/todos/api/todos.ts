import { queryOptions } from '@tanstack/react-query'
import { json, send } from '@/api/requests'

export type Todo = { id: number; title: string; done: boolean }

const todosUrl = '/api/todos'

export const todosQuery = queryOptions({
  queryKey: ['todos'],
  queryFn: async () => (await (await send(todosUrl)).json()) as Todo[],
})

export const addTodo = (title: string) => send(todosUrl, json('POST', { title }))

export const changeTodo = ({ id, done }: Pick<Todo, 'id' | 'done'>) =>
  send(`${todosUrl}/${id}`, json('PATCH', { done }))

export const deleteTodo = (id: number) => send(`${todosUrl}/${id}`, { method: 'DELETE' })
