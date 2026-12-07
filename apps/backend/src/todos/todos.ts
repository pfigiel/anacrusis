import { asc, eq } from 'drizzle-orm'
import { Hono } from 'hono'
import { validator } from 'hono/validator'
import { db } from '../db'
import { todosTable } from './db/todos-table'

const idParam = validator('param', (value, context) => {
  const id = Number(value.id)

  return Number.isInteger(id) ? { id } : context.text('Invalid id', 400)
})

const newTodo = validator('json', (value: { title?: unknown }, context) => {
  const title = typeof value.title === 'string' ? value.title.trim() : ''

  return title === '' ? context.text('Title is required', 400) : { title }
})

const todoChange = validator('json', (value: { done?: unknown }, context) =>
  typeof value.done === 'boolean'
    ? { done: value.done }
    : context.text('Done must be a boolean', 400),
)

export const todos = new Hono()
  .get('/', async (context) =>
    context.json(await db.select().from(todosTable).orderBy(asc(todosTable.id))),
  )
  .post('/', newTodo, async (context) => {
    const [todo] = await db.insert(todosTable).values(context.req.valid('json')).returning()

    return context.json(todo, 201)
  })
  .patch('/:id', idParam, todoChange, async (context) => {
    const [todo] = await db
      .update(todosTable)
      .set(context.req.valid('json'))
      .where(eq(todosTable.id, context.req.valid('param').id))
      .returning()

    return todo === undefined ? context.notFound() : context.json(todo)
  })
  .delete('/:id', idParam, async (context) => {
    await db.delete(todosTable).where(eq(todosTable.id, context.req.valid('param').id))

    return context.body(null, 204)
  })
