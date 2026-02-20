export default async function seedProperties (client) {
    await client.query(`
        INSERT INTO properties
            (title, slug, property_type, price, city, state, bedrooms, bathrooms)
        VALUES
            ('Luxury 3 Bedroom Apartment', 'luxury-3-bedroom-apartment', 'apartment', '45000000', 'Lekki', 'Lagos', 3, 3),
            ('Modern Duplex', 'modern-duplex', 'duplex', '85000000', 'Ajah', 'Lagos', 4, 4)
        ON CONFLICT DO NOTHING
    `);

    console.log("Properties seeded");
}