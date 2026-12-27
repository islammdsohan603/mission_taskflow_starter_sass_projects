import * as z from "zod"

import { createUserSchema } from "../modules/users/users.validation"

const result = createUserSchema.safeParse({
	name: "    ",
	age: 20,
	email: "sohail.com",
	role: "users",
})

if (!result.success) {
	console.log("Message:", result.error.issues[0]?.message)
	console.log("error:", z.flattenError(result.error))
}
