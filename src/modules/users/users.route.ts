import { Router } from "express"
import * as usersController from "./users.controller"

export const userRouter = Router()

userRouter.post("/", usersController.createUsers)
userRouter.get("/", usersController.getAllusers)
userRouter.get("/:id", usersController.getUserById)
userRouter.delete("/:id", usersController.deleteUsers)
userRouter.patch("/:id", usersController.updateUsers)
