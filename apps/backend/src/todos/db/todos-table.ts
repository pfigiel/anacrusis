import { boolean, index, integer, pgTable, text } from 'drizzle-orm/pg-core'
import { usersTable } from '../../auth/db'

export const todosTable = pgTable(
  'todos',
  {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    userId: text()
      .notNull()
      .references(() => usersTable.id, { onDelete: 'cascade' }),
    title: text().notNull(),
    done: boolean().notNull().default(false),
  },
  (table) => [index().on(table.userId)],
)
