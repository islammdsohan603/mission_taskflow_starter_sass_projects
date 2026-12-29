import * as userRepository from "@/modules/users/user.repository"
import type {
	CreateUserInputType,
	updateUserInputType,
} from "@/modules/users/users.validation"

// Get all users
export const getAllUsers = () => {
	return userRepository.findAll()
}

// Get user by ID
export const getUserById = (id: number) => {
	return userRepository.findById(id)
}

// Create user
export const createUser = async (payload: CreateUserInputType) => {
	const existing = await userRepository.findByemail(payload.email)

	if (existing) {
		return {
			ok: false as const,
			reason: "EMAIL_EXISTS" as const,
			error: "Email already exists",
		}
	}

	const user = await userRepository.create(payload)

	return {
		ok: true as const,
		data: user,
	}
}

// Delete user
export const deleteUser = async (id: number) => {
	const user = await userRepository.remove(id)

	if (!user) {
		return {
			ok: false as const,
			reason: "NOT_FOUND" as const,
			error: "User not found",
		}
	}

	return {
		ok: true as const,
		data: user,
	}
}

// Update user
export const updateUser = async (id: number, payload: updateUserInputType) => {
	// Check existing user
	const existing = await userRepository.findById(id)

	if (!existing) {
		return {
			ok: false as const,
			reason: "NOT_FOUND" as const,
			error: "User not found",
		}
	}

	// Check empty update body
	if (Object.keys(payload).length === 0) {
		return {
			ok: false as const,
			reason: "EMPTY_UPDATE" as const,
			error: "Please provide at least one field to update",
		}
	}

	// Check email uniqueness
	if (payload.email !== undefined && payload.email !== existing.email) {
		const emailOwner = await userRepository.findByemail(payload.email)

		if (emailOwner) {
			return {
				ok: false as const,
				reason: "EMAIL_EXISTS" as const,
				error: "Email already exists",
			}
		}
	}

	// Update user
	const updated = await userRepository.update(id, payload)

	if (!updated) {
		return {
			ok: false as const,
			reason: "NOT_FOUND" as const,
			error: "User not found",
		}
	}

	return {
		ok: true as const,
		data: updated,
	}
}
