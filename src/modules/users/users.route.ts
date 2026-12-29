import { Router } from "express"
import { validateRequest } from "@/middleware/validateRequest"
import * as usersController from "@/modules/users/users.controller"

import { createUserSchema, updateUserSchema } from "./users.validation"

export const userRouter = Router()

userRouter.post(
	"/",
	validateRequest(createUserSchema),
	usersController.createUsers,
)
userRouter.get("/", usersController.getAllusers)
userRouter.get("/:id", usersController.getUserById)
userRouter.delete("/:id", usersController.deleteUsers)
userRouter.patch(
	"/:id",
	validateRequest(updateUserSchema),
	usersController.updateUsers,
)
