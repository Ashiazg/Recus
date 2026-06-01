const initDB = require('../db');

const User = {
    async findOrCreate(id, data) {
        const db = await initDB();
        const fullName = `${data.name?.firstname || ''} ${data.name?.lastname || ''}`.trim();

        await db.run(
            `INSERT INTO users (id, email, username, name, city, phone)
             VALUES (?, ?, ?, ?, ?, ?)
             ON CONFLICT(id) DO UPDATE SET
                email = excluded.email,
                username = excluded.username,
                name = excluded.name,
                city = excluded.city,
                phone = excluded.phone`,
            [
                id,
                data.email || null,
                data.username || null,
                fullName,
                data.address?.city || null,
                data.phone || null
            ]
        );
    },

    async getAll() {
        const db = await initDB();
        return db.all('SELECT * FROM users ORDER BY id');
    },

    async count() {
        const db = await initDB();
        const row = await db.get('SELECT COUNT(*) AS total FROM users');
        return row.total;
    },

    async byCity() {
        const db = await initDB();
        return db.all(`
            SELECT city AS _id, COUNT(*) AS count
            FROM users
            WHERE city IS NOT NULL
            GROUP BY city
            ORDER BY count DESC
        `);
    }
};

module.exports = User;
