import pool from "../config/db.mjs";

export async function getRolesForUser(userId) {
    const { rows } = await pool.query(
        `
        SELECT r.name
        FROM roles r
        JOIN user_roles ur ON ur.role_id = r.id
        WHERE ur.user_id = $1
        `,
        [userId]
    );

    return rows.map(r => r.name);
}