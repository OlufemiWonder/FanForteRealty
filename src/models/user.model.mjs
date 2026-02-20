import pool from "../config/db.mjs";

export async function findUserByEmail(email) {
    const { rows } = await pool.query(
        "SELECT * FROM user WHERE email = $1",
        [email]
    );
    return rows[0];
}

export async function createUser(data) {
    const { email, passwordHash, fullName } = data;

    const { rows } = await pool.query(
        `
        INSERT INTO users (email, password_hash, full_name)
        VALUES ($1, $2, $3)
        RETURNING *
        `,
        [email, passwordHash, fullName]
    );

    return rows[0];
}