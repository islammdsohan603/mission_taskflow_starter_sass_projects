import type { Request, Response } from "express"
import * as z from "zod"
import * as userService from "./users.servies"
import { createUserSchema } from "./users.validation"

// Create user
export const createUsers = async (req: Request, res: Response) => {
	try {
		const parsed = createUserSchema.safeParse(req.body)
		if (!parsed.success) {
			res.status(400).json({
				success: false,
				message: parsed.error.issues[0]?.message ?? "Validation failed",
				error: z.flattenError(parsed.error),
			})
			return
		}
		const result = await userService.createUser(parsed.data)

		if (!result.ok) {
			res.status(409).json({
				success: false,
				message: result.error,
			})
			return
		}

		res.status(201).json({
			success: true,
			message: "User created successfully",
			data: result.data,
		})
	} catch (error) {
		console.error(error)

		res.status(500).json({
			success: false,
			message: "Internal server error",
		})
	}
}

// Get all users
export const getAllusers = async (_req: Request, res: Response) => {
	try {
		const users = await userService.getAllUsers()

		res.status(200).json({
			success: true,
			message: "Users retrieved successfully",
			data: users,
		})
	} catch (error) {
		console.error(error)

		res.status(500).json({
			success: false,
			message: "Internal server error",
		})
	}
}

// Get single user
export const getUserById = async (req: Request, res: Response) => {
	try {
		const id = Number(req.params.id)

		if (!Number.isInteger(id) || id <= 0) {
			return res.status(400).json({
				success: false,
				message: "Invalid user ID",
			})
		}

		const user = await userService.getUserById(id)

		if (!user) {
			res.status(404).json({
				success: false,
				message: "User not found",
			})
		}

		res.status(200).json({
			success: true,
			message: "User retrieved successfully",
			data: user,
		})
	} catch (error) {
		console.error(error)

		res.status(500).json({
			success: false,
			message: "Internal server error",
		})
	}
}

// Delete user
export const deleteUsers = async (req: Request, res: Response) => {
	try {
		const id = Number(req.params.id)

		if (!Number.isInteger(id) || id <= 0) {
			return res.status(400).json({
				success: false,
				message: "Invalid user ID",
			})
		}

		const result = await userService.deleteUser(id)

		if (!result.ok) {
			res.status(404).json({
				success: false,
				message: result.error,
			})
			return
		}

		res.status(200).json({
			success: true,
			message: "User deleted successfully",
			data: result.data,
		})
	} catch (error) {
		console.error(error)

		res.status(500).json({
			success: false,
			message: "Internal server error",
		})
	}
}

// Update user
export const updateUsers = async (req: Request, res: Response) => {
	try {
		const id = Number(req.params.id)

		if (!Number.isInteger(id) || id <= 0) {
			return res.status(400).json({
				success: false,
				message: "Invalid user ID",
			})
		}

		const result = await userService.updateUser(id, req.body)

		if (!result.ok) {
			const statusCode =
				result.reason === "NOT_FOUND"
					? 404
					: result.reason === "EMAIL_EXISTS"
						? 409
						: 400

			res.status(statusCode).json({
				success: false,
				message: result.error,
			})
			return
		}

		res.status(200).json({
			success: true,
			message: "User updated successfully",
			data: result.data,
		})
	} catch (error) {
		console.error(error)

		res.status(500).json({
			success: false,
			message: "Internal server error",
		})
	}
}
