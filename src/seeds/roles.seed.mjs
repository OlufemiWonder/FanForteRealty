export default async function seedRoles(client) {
    const roles = [
        { name: "admin", description: "System Administrator" },
        { name: "sales", description: "Sales staff" },
        { name: "marketing", description: "Marketing Staff" },
        { name: "operations", description: "Operations Staff" },
        { name: "user", description: "Regular user" },
    ];

    for (const role of roles) {
        await client.query(
            `
            
            INSERT INTO roles (name, description)
            VALUES ($1, $2)
            ON CONFLICT (name) DO NOTHING
            `,
            [role.name, role.description]
        );
    }

    console.log("Roles seeded");
}