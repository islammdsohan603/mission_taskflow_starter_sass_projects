import { drizzle } from "drizzle-orm/node-postgres"
import { env } from "@/config/env"
import { relations } from "@/db/relations"

export const db = drizzle({
	connection: { connectionString: env.DATABASE_URL },
	relations,
	logger: true,
})
