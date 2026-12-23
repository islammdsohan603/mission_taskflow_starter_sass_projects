import { db } from "./db/index";
import { usersTable } from "./db/schema/users";

const main = async () => {
  try {
    const result = await db.select().from(usersTable);
    console.log(result);
  } catch (err) {
    console.error("Database connection error:", err);
    process.exitCode = 1;
  } finally {
    await db.$client.end();
  }
};

main();
