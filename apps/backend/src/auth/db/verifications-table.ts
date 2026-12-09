import { index, pgTable, text, timestamp } from 'drizzle-orm/pg-core'

// Short-lived values Better Auth checks a request against, such as the state of a Google sign-in.
export const verificationsTable = pgTable(
  'verifications',
  {
    id: text().primaryKey(),
    identifier: text().notNull(),
    value: text().notNull(),
    expiresAt: timestamp().notNull(),
    createdAt: timestamp().notNull().defaultNow(),
    updatedAt: timestamp()
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [index().on(table.identifier)],
)
