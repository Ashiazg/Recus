const express = require('express');
const axios = require('axios');
const initDB = require('../db');
const Product = require('../models/Product');
const User = require('../models/User');

const router = express.Router();

router.get('/sync', async (req, res) => {
    try {
        const db = await initDB();

        const [fakeProducts, fakeUsers, jpPosts] = await Promise.all([
            axios.get('https://fakestoreapi.com/products'),
            axios.get('https://fakestoreapi.com/users'),
            axios.get('https://jsonplaceholder.typicode.com/posts')
        ]);

        for (const product of fakeProducts.data) {
            await Product.findOrCreate(product.id, product);
        }

        for (const user of fakeUsers.data) {
            await User.findOrCreate(user.id, user);
        }

        for (const post of jpPosts.data) {
            await db.run(
                `INSERT INTO posts (id, user_id, title, body)
                 VALUES (?, ?, ?, ?)
                 ON CONFLICT(id) DO UPDATE SET
                    user_id = excluded.user_id,
                    title = excluded.title,
                    body = excluded.body`,
                [post.id, post.userId, post.title, post.body]
            );
        }

        res.json({
            ok: true,
            synced: {
                products: fakeProducts.data.length,
                users: fakeUsers.data.length,
                posts: jpPosts.data.length
            },
            message: 'Sincronizacion completada'
        });
    } catch (err) {
        console.error('Error sincronizando datos:', err.message);
        res.status(500).json({ ok: false, error: err.message });
    }
});

module.exports = router;
