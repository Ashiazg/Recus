const express = require('express');
const path = require('path');
const axios = require('axios');

const logger = require('./middleware/logger');
const apiRoutes = require('./routes/api');
const syncRoutes = require('./routes/sync');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares basicos de Express
app.use(logger);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Plantillas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Rutas separadas en modulos
app.use(apiRoutes);
app.use(syncRoutes);

app.get('/dashboard', async (req, res) => {
    try {
        // Reutilizo el endpoint JSON para pintar la vista del dashboard.
        const { data: stats } = await axios.get(`http://localhost:${PORT}/api/stats`, {
            timeout: 8000
        });

        res.render('dashboard', {
            title: 'Dashboard RA9',
            stats
        });
    } catch (err) {
        console.error('Error cargando dashboard:', err.message);
        res.status(500).send('No se ha podido cargar el dashboard: ' + err.message);
    }
});

app.get('/', (req, res) => {
    res.redirect('/dashboard');
});

app.use((req, res) => {
    res.status(404).send('<h2>404 - Pagina no encontrada</h2><a href="/dashboard">Volver al dashboard</a>');
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
    console.log(`Dashboard: http://localhost:${PORT}/dashboard`);
    console.log(`Sync:      http://localhost:${PORT}/sync`);
    console.log(`API stats: http://localhost:${PORT}/api/stats`);
});
