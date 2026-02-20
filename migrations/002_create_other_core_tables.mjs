export async function up(pgm) {
    pgm.createExtension("uuid-ossp", { ifNotExists: true });

    // CREATE TYPE
    pgm.createType("media_type", ['image', 'video', 'doc', 'virtual_tour']);

    // PROPERTY MEDIA
    pgm.createTable("property_media", {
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
        media_type: {
            type: "media_type",
            default: "image",
        },
        url: { type: "text" },
        thumbnail_url: { type: "text" },
        sort_order: { type: "integer" },
        created_at: { type: "timestamp", default: pgm.func("current_timestamp") },
    });

    // pgm.addConstraint("property_media", "property_media_pk", {
    //     primaryKey: ["property_id"],
    // });

    // RELATED PROPERTIES
    pgm.createTable("related_properties", {
        property_id: {
            type: "uuid",
            references: "properties",
            onDelete: "cascade",
        },
        related_property_id: {
            type: "uuid",
            references: "properties",
            onDelete: "cascade",
        },
        score: {
            type: "float"
        }
    });

    pgm.addConstraint("related_properties", "related_properties_pk", {
        primaryKey: ["property_id"],
    });

    // SAVED PROPERTIES
    pgm.createTable("saved_properties", {
        user_id: {
            type: "uuid",
            references: "users",
            onDelete: "cascade",
        },
        property_id: {
            type: "uuid",
            references: "properties",
            onDelete: "cascade",
        },
        created_at: {
            type: "timestamp",
            default: pgm.func("current_timestamp"),
        }
    });

    pgm.addConstraint("saved_properties", "saved_properties_pk", {
        primaryKey: ["user_id", "property_id"],
    });
}

export async function down(pgm) {
    pgm.dropTable("property_media");
    pgm.dropTable("related_properties");
    pgm.dropTable("saved_properties");
}