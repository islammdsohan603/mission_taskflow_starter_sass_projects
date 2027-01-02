import { db } from "./db"

db.query.users.findFirst({
	where: {
		id: 1,
	},
	columns: {
		name: true,
	},

	with: {
		profile: {
			columns: {
				bio: true,
			},
		},

		todos: {
			columns: {
				title: true,
			},
			with: {
				tags: true,
			},
		},
	},
})
