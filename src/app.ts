import cookieParser from "cookie-parser"
import cors from "cors"
import express, { type Request, type Response } from "express"

import { globalErrorHandler } from "./error/globalErrorHandler"
import { userRouter } from "./modules/users/users.route"

export const app = express()

// ----------------------------------
// Application Middleware
// ----------------------------------

const corsOptions = {
	origin: ["http://localhost:3000"],
	optionsSuccessStatus: 200,
}

app.use(cors(corsOptions))
app.use(cookieParser())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ----------------------------------
// Root Route
// ----------------------------------

app.get("/", (_req: Request, res: Response) => {
	res.status(200).json({
		success: true,
		message: "Welcome to Taskflow API",
		author: "MD.SOHANG ENGINEER",
	})
})

// ----------------------------------
// API Routes
// ----------------------------------

app.use("/api/users", userRouter)

// ----------------------------------
// Not Found Middleware
// ----------------------------------

app.use((_req: Request, res: Response) => {
	res.status(404).json({
		success: false,
		message: "Route not found",
	})
})

// ----------------------------------
// Global Error Handler
// ----------------------------------

app.use(globalErrorHandler)
