const express = require('express');
const initDB = require('../db');
const Product = require('../models/Product');
const User = require('../models/User');

const router = express.Router();

router.get('/api/stats', async (req, res) => {
    try {
        const [
            totalProducts,
            avgPrice,
            totalUsers,
            byCategory,
            avgPriceByCategory,
            topByRating,
            topByReviews,
            priceRanges,
            usersByCity
        ] = await Promise.all([
            Product.count(),
            Product.avgPrice(),
            User.count(),
            Product.byCategory(),
            Product.avgPriceByCategory(),
            Product.topByRating(5),
            Product.topByReviews(5),
            Product.priceRanges(),
            User.byCity()
        ]);

        res.json({
            totalProducts,
            avgPrice,
            totalUsers,
            byCategory,
            avgPriceByCategory,
            topByRating,
            topByReviews,
            priceRanges,
            usersByCity
        });
    } catch (err) {
        console.error('Error en /api/stats:', err.message);
        res.status(500).json({ error: err.message });
    }
});

router.get('/api/products', async (req, res) => {
    try {
        const products = await Product.getAll();
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/api/users', async (req, res) => {
    try {
        const users = await User.getAll();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/api/posts', async (req, res) => {
    try {
        const db = await initDB();
        const posts = await db.all('SELECT * FROM posts ORDER BY id LIMIT 50');
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/api/posts/trend', async (req, res) => {
    try {
        const db = await initDB();
        const trend = await db.all(`
            SELECT p.user_id, u.username, COUNT(p.id) AS post_count
            FROM posts p
            LEFT JOIN users u ON u.id = p.user_id
            GROUP BY p.user_id
            ORDER BY post_count DESC
            LIMIT 10
        `);

        res.json(trend);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
