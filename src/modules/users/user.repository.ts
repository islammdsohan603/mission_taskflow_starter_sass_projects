import { eq } from "drizzle-orm"
import { db } from "../../db"
import { type NewUser, usersTable } from "../../db/schema/users"

// find by all user
export const findAll = () => {
	return db.select().from(usersTable)
}
// find by id user
export const findById = async (id: number) => {
	const [user] = await db.select().from(usersTable).where(eq(usersTable.id, id))

	return user
}
// find by email user
export const findByemail = async (email: string) => {
	const [user] = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.email, email))

	return user
}
// create new  user
export const create = async (data: NewUser) => {
	const [user] = await db.insert(usersTable).values(data).returning()

	if (!user) {
		throw new Error("Failed to create user")
	}

	return user
}
// update by id user
export const update = async (id: number, data: Partial<NewUser>) => {
	const [user] = await db
		.update(usersTable)
		.set(data)
		.where(eq(usersTable.id, id))
		.returning()

	if (!user) {
		throw new Error("Failed to update user")
	}

	return user
}
// delete by id user
export const remove = async (id: number) => {
	const [user] = await db
		.delete(usersTable)
		.where(eq(usersTable.id, id))
		.returning()

	if (!user) {
		throw new Error("Failed to delete user")
	}

	return user
}
