import type { Request, Response } from "express"

import * as userService from "./users.servies"

export const createUsers = async (req: Request, res: Response) => {
	const result = await userService.createUser(req.body)

	if (!result.ok) {
		res.status(409).json({
			success: false,
			message: result.error,
		})
		return
	}

	res.status(201).json({
		success: true,
		message: "User Created Successfully",
		data: result.data,
	})
}

export const getAllusers = async (_req: Request, res: Response) => {
	const users = await userService.getAllUsers()
	res.status(200).json({
		success: true,
		message: "Users retrieved successfully",
		data: users,
	})
}

export const getUserById = async (req: Request, res: Response) => {
	const id = Number(req.params.id)
	const users = await userService.getUserById(id)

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
}

export const deleteUsers = async (req: Request, res: Response) => {
	const id = Number(req.params.id)

	if (!Number.isInteger(id) || id <= 0) {
		res.status(400).json({
			success: false,
			message: "Invalid user ID",
		})
		return
	}

	const user = userService.deleteUser(id)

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
}
