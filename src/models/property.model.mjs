import pool from "../config/db.mjs";

export async function getPublishedPropeties() {
    const { rows } = await pool.query(
        `
        
        SELECT *
        FROM properties
        WHERE published_at IS NOT NULL
            AND archived_at IS NULL
        ORDER BY created_at DESC
        `
    );
    return rows;
}

export async function getPropertyBySlug(slug) {
    const { rows } = await pool.query(
        "SELECT * FROM properties WHERE slug = $1",
        [slug]
    );

    return rows[0];
}