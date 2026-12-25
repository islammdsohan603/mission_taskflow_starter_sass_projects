import cookieParser from "cookie-parser"
import cors from "cors"
import { eq } from "drizzle-orm"
import express, { type Request, type Response } from "express"
import { db } from "./db"
import { usersTable } from "./db/schema/users"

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

// get all users data
app.get("/api/users", async (_req: Request, res: Response) => {
	const users = await db.select().from(usersTable)
	res.status(200).json({
		success: true,
		message: "users get successfully",
		data: users,
	})
})

// create a new users

app.post("/api/users", async (req: Request, res: Response) => {
	const [users] = await db.insert(usersTable).values(req.body).returning()
	res.status(201).json({
		success: true,
		message: "User Create succeessfull",
		data: users,
	})
})

// get single users data

app.get("/api/users/:id", async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const [users] = await db
		.select()
		.from(usersTable)
		.where(eq(usersTable.id, id))

	if (!users) {
		res.status(404).json({
			success: false,
			message: "User not found",
		})

		return
	}

	res.status(201).json({
		success: true,
		message: "single user get successfully",
		data: users,
	})
})

// Delete a single user

app.delete("/api/users/:id", async (req: Request, res: Response) => {
	const id = Number(req.params.id)

	if (!Number.isInteger(id) || id <= 0) {
		res.status(400).json({
			success: false,
			message: "Invalid user ID",
		})
		return
	}

	const [user] = await db
		.delete(usersTable)
		.where(eq(usersTable.id, id))
		.returning()

	if (!user) {
		res.status(404).json({
			success: false,
			message: "User not found",
		})
		return
	}

	res.status(200).json({
		success: true,
		message: "User deleted successfully",
		data: user,
	})
})
