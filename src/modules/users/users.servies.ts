import type { NewUser } from "../../db/schema/users"
import * as userRepository from "./user.repository"

export const getAllUsers = () => {
	return userRepository.findAll()
}

export const getUserById = (id: number) => {
	return userRepository.findById(id)
}

export const createUser = async (payload: NewUser) => {
	const existing = await userRepository.findByemail(payload.email)

	if (existing) {
		return { ok: false as const, error: "Email alredy in use" }
	}

	const user = await userRepository.create(payload)
	return { ok: true as const, data: user }
}

export const deleteUser = async (id: number) => {
	const existingUser = await userRepository.remove(id)

	if (!existingUser) {
		return { ok: false as const, error: "User not Found in DataBase" }
	}

	const user = await userRepository.remove(id)
	return { ok: true as const, data: user }
}
