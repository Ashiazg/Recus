const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

let db = null;

async function initDB() {
    if (db) {
        return db;
    }

    db = await open({
        filename: './data.sqlite',
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY,
            title TEXT NOT NULL,
            price REAL NOT NULL,
            category TEXT,
            description TEXT,
            image TEXT,
            rating_rate REAL,
            rating_count INTEGER
        );

        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY,
            email TEXT,
            username TEXT,
            name TEXT,
            city TEXT,
            phone TEXT
        );

        CREATE TABLE IF NOT EXISTS posts (
            id INTEGER PRIMARY KEY,
            user_id INTEGER,
            title TEXT,
            body TEXT
        );
    `);

    return db;
}

module.exports = initDB;
