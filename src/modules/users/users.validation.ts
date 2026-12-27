import * as z from "zod"

export const createUserSchema = z.object({
	name: z.string().trim().min(2).max(255),
	age: z.int().min(2),
	email: z.email().max(255).toLowerCase(),
})
