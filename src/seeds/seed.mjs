import pool from "../config/db.mjs";
import seedRoles from "./roles.seed.mjs";
import seedUsers from "./users.seed.mjs";
import seedProperties from "./properties.seed.mjs";

async function runSeeds() {
    const client = await pool.connect();

    try {
        console.log("Seeding database...");
        await client.query("BEGIN");

        await seedRoles(client);
        await seedUsers(client);
        await seedProperties(client);

        await client.query("COMMIT");
        console.log("Seeding Complete");
    } catch (err) {
        await client.query("ROLLBACK");
        console.error("Seed failed", err);
        process.exit(1);
    } finally {
        client.release();
        process.exit();
    }
}

runSeeds();