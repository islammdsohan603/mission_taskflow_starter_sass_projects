import { integer, pgTable, primaryKey } from "drizzle-orm/pg-core"
import { tagsTable } from "@/db/schema/tags"
import { todosTable } from "@/db/schema/todos"

export const todoTags = pgTable(
	"todo_tags",
	{
		todoId: integer("todo_id")
			.notNull()
			.references(() => todosTable.id, { onDelete: "cascade" }),
		tagId: integer("tag_id")
			.notNull()
			.references(() => tagsTable.id, { onDelete: "cascade" }),
	},
	(t) => [primaryKey({ columns: [t.todoId, t.tagId] })],
)

export type TodoTag = typeof todoTags.$inferSelect
export type NewTodoTag = typeof todoTags.$inferInsert
