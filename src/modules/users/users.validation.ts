import * as z from "zod"

export const createUserSchema = z.object({
	name: z
		.string({ error: "name must be text, 1-255 characters" })
		.trim()
		.min(2, { error: "name must be string and minimaum 2 letters" })
		.max(255, { error: "name must be string and maximaum 225 letters" }),
	age: z
		.int({ error: "age is must number and grtter then 10 years old" })
		.min(10, { error: "age gretter then 10 years old " })
		.max(99),
	email: z.email({ error: "must be valid email " }).max(255).toLowerCase(),
})

export const updateUserSchema = createUserSchema
	.exactPartial()
	.refine((data) => Object.keys(data).length > 0, {
		error: "Send at least one felids to update",
	})

export type CreateUserInputType = z.infer<typeof createUserSchema>

export type updateUserInputType = z.infer<typeof updateUserSchema>
