const initDB = require('../db');

const Product = {
    async findOrCreate(id, data) {
        const db = await initDB();

        await db.run(
            `INSERT INTO products (id, title, price, category, description, image, rating_rate, rating_count)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?)
             ON CONFLICT(id) DO UPDATE SET
                title = excluded.title,
                price = excluded.price,
                category = excluded.category,
                description = excluded.description,
                image = excluded.image,
                rating_rate = excluded.rating_rate,
                rating_count = excluded.rating_count`,
            [
                id,
                data.title,
                data.price,
                data.category,
                data.description || '',
                data.image || '',
                data.rating?.rate || null,
                data.rating?.count || null
            ]
        );
    },

    async getAll() {
        const db = await initDB();
        return db.all('SELECT * FROM products ORDER BY id');
    },

    async count() {
        const db = await initDB();
        const row = await db.get('SELECT COUNT(*) AS total FROM products');
        return row.total;
    },

    async avgPrice() {
        const db = await initDB();
        const row = await db.get('SELECT AVG(price) AS average FROM products');
        return row.average || 0;
    },

    async byCategory() {
        const db = await initDB();
        return db.all(`
            SELECT category AS _id, COUNT(*) AS count
            FROM products
            GROUP BY category
            ORDER BY count DESC
        `);
    },

    async avgPriceByCategory() {
        const db = await initDB();
        return db.all(`
            SELECT category AS _id, ROUND(AVG(price), 2) AS avgPrice
            FROM products
            GROUP BY category
            ORDER BY avgPrice DESC
        `);
    },

    async topByRating(limit = 5) {
        const db = await initDB();
        return db.all(
            `SELECT title, price, category, rating_rate, rating_count
             FROM products
             ORDER BY rating_rate DESC, rating_count DESC
             LIMIT ?`,
            [limit]
        );
    },

    async topByReviews(limit = 5) {
        const db = await initDB();
        return db.all(
            `SELECT title, price, category, rating_rate, rating_count
             FROM products
             ORDER BY rating_count DESC
             LIMIT ?`,
            [limit]
        );
    },

    async priceRanges() {
        const db = await initDB();
        return db.all(`
            SELECT
                CASE
                    WHEN price < 20 THEN '0 - 20'
                    WHEN price < 50 THEN '20 - 50'
                    WHEN price < 100 THEN '50 - 100'
                    ELSE '100+'
                END AS range,
                COUNT(*) AS count
            FROM products
            GROUP BY range
            ORDER BY MIN(price)
        `);
    }
};

module.exports = Product;
