import bcrypt from "bcrypt";

export default async function seedUsers(client) {
    const passwordHash = await bcrypt.hash("admin123", 10);

    const { rows } = await client.query(
        `
        
        INSERT INTO users (email, password_hash, full_name)
        VALUES ($1, $2, $3)
        ON CONFLICT (email) DO NOTHING
        RETURNING id
        `,
        ["admin@fanforterealty.com", passwordHash, "System Admin"]
    );

    if (!rows.length) return;

    const adminId = rows[0].id;

    const roleRes = await client.query("SELECT id FROM roles WHERE name = 'admin'");

    await client.query(`
        
        INSERT INTO user_roles (user_id, role_id)
        VALUES ($1, $2)
        ON CONFLICT DO NOTHING
        `,
        [adminId, roleRes.rows[0].id]
    );

    console.log("Admin user seeded");
}