export async function up(pgm) {
    pgm.createExtension("uuid-ossp", { ifNotExists: true });

    // USERS
    pgm.createTable("users", {
        id: {
            type: "uuid",
            primaryKey: true,
            default: pgm.func("uuid_generate_v4()"),
        },
        email: { type: "varchar(255)", notNull: true, unique: true, },
        password_hash: { type: "text" },
        full_name: { type: "varchar(255)" },
        phone: { type: "varchar(255)" },
        auth_provider: {
            type: "varchar(50)",
            default: "local",
        },
        is_active: { type: "boolean", default: true, },
        created_at: { type: "timestamp", default: pgm.func("current_timestamp") },
        last_login_at: { type: "timestamp" },
    });

    // ROLES
    pgm.createTable("roles", {
        id: {
            type: "uuid",
            primaryKey: true,
            default: pgm.func("uuid_generate_v4()"),
        },
        name: { type: "varchar(50)", unique: true, notNull: true },
        description: { type: "text" },
    });

    // USER ROLES
    pgm.createTable("user_roles", {
        user_id: {
            type: "uuid",
            references: "users",
            onDelete: "cascade",
        },
        role_id: {
            type: "uuid",
            references: "roles",
            onDelete: "cascade",
        },
    });

    pgm.addConstraint("user_roles", "user_roles_pk", {
        primaryKey: ["user_id", "role_id"],
    });

    // PROPERTIES
    pgm.createTable("properties", {
        id: {
            type: "uuid",
            primaryKey: true,
            default: pgm.func("uuid_generate_v4()"),
        },
        title: { type: "varchar(255)", notNull: true, },
        slug: { type: "varchar(255)", notNull: true, unique: true },
        description: { type: "text" },
        property_type: { type: "varchar(50)", notNull: true },
        price: { type: "numeric(12,2)", notNull: true },
        currency: { type: "char(3)", default: "NGN" },
        size_sqft: { type: "integer" },
        bedrooms: { type: "integer" },
        bathrooms: { type: "integer" },
        availability_status: {
            type: "varchar(50)",
            default: "available",
        },
        address: { type: "text" },
        city: { type: "varchar(100)" },
        state: { type: "varchar(100)" },
        country: { type: "varchar(100)", default: "Nigeria" },
        latitude: { type: "decimal(9,6)" },
        longitude: { type: "decimal(9,6)" },
        published_at: { type: "timestamp" },
        created_at: { type: "timestamp", default: pgm.func("current_timestamp") },
        updated_at: { type: "timestamp", default: pgm.func("current_timestamp") },
        archived_at: { type: "timestamp" },
    });

    pgm.createIndex("properties", "slug");
    pgm.createIndex("properties", "city");
    pgm.createIndex("properties", "availability_status");
}

export async function down(pgm) {
    pgm.dropTable("properties");
    pgm.dropTable("user_roles");
    pgm.dropTable("roles");
    pgm.dropTable("users");
}