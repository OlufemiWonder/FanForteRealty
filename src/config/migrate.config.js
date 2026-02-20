import "dotenv/config";

export default {
    databaseUrl: process.env.DATABASE_URL,
    migrationsTable: "pg_migrations",
    migrationsSchema: "public",
    dir: "src/migrations",
    ssl: process.env.PGSSL === "true"
        ? { rejectUnauthorized: false }
        : false,
};