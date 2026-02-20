export async function up (pgm) {
    pgm.createExtension("uuid-ossp", { ifNotExists: true });

    // SOURCE TYPE
    pgm.createType("source", ["web", "seo", "campaign"]);

    // STATUS TYPE
    pgm.createType("status", ["new", "assigned", "responded", "closed"]);

    // SENDER TYPE
    pgm.createType("sender_type", ["user", "staff", "system"]);

    // INQUIRIES
    pgm.createTable("inquiries", {
        id: {
            type: "uuid",
            primaryKey: true,
            default: pgm.func("uuid_generate_v4()"),
        },
        property_id: {
            type: "uuid",
            references: "properties",
            onDelete: "cascade",
        },
        user_id: {
            type: "uuid",
            references: "users",
            onDelete: "cascade",
            notNull: false
        },
        name: { type: "varchar(255)" },
        email: { type: "varchar(255)", notNull: true, unique: true, },
        phone: { type: "varchar(20)" },
        message: { type: "text" },
        source: { type: "source", default: "web" },
        status: { type: "status", default: "new" },
        assigned_to: {
            type: "uuid",
            references: "users",
            onDelete: "cascade",
        },
        created_at: { type: "timestamp", default: pgm.func("current_timestamp") },
        responded_at: { type: "timestamp" },
    });

    // INQUIRY MESSAGES
    pgm.createTable("inquiry_messages", {
        id: {
            type: "uuid",
            primaryKey: true,
            default: pgm.func("uuid_generate_v4()"),
        },
        inquiry_id: {
            type: "uuid",
            references: "inquiries",
            onDelete: "cascade",
        },
        sender_type: { type: "sender_type", default: "user" },
        sender_id: {
            type: "uuid",
            default: pgm.func("uuid_generate_v4()"),
        },
        message: { type: "text" },
        created_at: { type: "timestamp", default: pgm.func("current_timestamp") },
    });

    // SAVED SEARCHES
    pgm.createTable("saved_searches", {
        id: {
            type: "uuid",
            primaryKey: true,
            default: pgm.func("uuid_generate_v4()"),
        },
        user_id: {
            type: "uuid",
            references: "users",
            onDelete: "cascade",
        },
        name: { type: "varchar(255)" },
        search_params: { type: "jsonb" },
        created_at: { type: "timestamp", default: pgm.func("current_timestamp") },
    });
}

export async function down (pgm) {
    pgm.dropTable("inquiries");
    pgm.dropTable("inquiry_messags");
    pgm.dropTable("saved_searches");
}