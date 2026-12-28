import cookieParser from "cookie-parser"
import cors from "cors"

import express, { type Request, type Response } from "express"
import { globalErrorHandler } from "./error/globalErrorHandler"
import { userRouter } from "./modules/users/users.route"

export const app = express()

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "Welcome to Taskflow API",
		author: "MD.SOHANG ENGINEER",
	})
})

//   users data
app.use("/api/users", userRouter)

// Not Found Middleware
app.use((_req: Request, res: Response) => {
	res.status(404).json({ message: "Route not found" })
})

// global error handler

app.use(globalErrorHandler)
