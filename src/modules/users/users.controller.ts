import type { Request, Response } from "express"
import * as userService from "@/modules/users/users.servies"
import { sendResponse } from "@/utils/sendResponse"

// Create user
export const createUsers = async (req: Request, res: Response) => {
	try {
		const result = await userService.createUser(req.body)

		if (!result.ok) {
			sendResponse(res, {
				statusCode: 409,
				success: false,
				message: "User Confict",
			})
			return
		}

		sendResponse(res, {
			statusCode: 200,
			success: true,
			message: "User Create Successfully",
			data: result,
		})
	} catch (error) {
		console.error(error)

		sendResponse(res, {
			statusCode: 500,
			success: false,
			message: "Internal Server Error",
		})
	}
}

// Get all users
export const getAllusers = async (_req: Request, res: Response) => {
	try {
		const users = await userService.getAllUsers()

		sendResponse(res, {
			statusCode: 200,
			success: true,
			message: "Users retrieved successfully",
			data: users,
		})
	} catch (error) {
		console.error(error)

		sendResponse(res, {
			statusCode: 500,
			success: false,
			message: "Internal Server Error",
		})
	}
}

// Get single user
export const getUserById = async (req: Request, res: Response) => {
	try {
		const id = Number(req.params.id)

		if (!Number.isInteger(id) || id <= 0) {
			sendResponse(res, {
				statusCode: 404,
				success: false,
				message: "User id not Found",
			})

			return
		}

		const user = await userService.getUserById(id)

		if (!user) {
			sendResponse(res, {
				statusCode: 404,
				success: false,
				message: "User not Found",
			})

			return
		}

		sendResponse(res, {
			statusCode: 200,
			success: true,
			message: "User retrieved successfully",
		})
	} catch (error) {
		console.error(error)

		sendResponse(res, {
			statusCode: 500,
			success: false,
			message: "Internal Server Error",
		})
	}
}

// Delete user
export const deleteUsers = async (req: Request, res: Response) => {
	try {
		const id = Number(req.params.id)

		if (!Number.isInteger(id) || id <= 0) {
			sendResponse(res, {
				statusCode: 404,
				success: false,
				message: "Invalid user ID",
			})
			return
		}

		const result = await userService.deleteUser(id)

		if (!result.ok) {
			sendResponse(res, {
				statusCode: 404,
				success: false,
				message: "User Not Found",
			})
			return
		}

		sendResponse(res, {
			statusCode: 200,
			success: true,
			message: "User deleted successfully",
		})
	} catch (error) {
		console.error(error)

		sendResponse(res, {
			statusCode: 500,
			success: false,
			message: "Internal Server Error",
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
