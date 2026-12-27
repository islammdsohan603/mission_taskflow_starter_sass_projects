import { createUserSchema } from "../modules/users/users.validation"

const result = createUserSchema.safeParse({
	name: "    ",
	age: 20,
	email: "sohail.com",
	role: "users",
})

console.log(result.error?.issues)
