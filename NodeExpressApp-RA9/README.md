# RA9 - Dashboard E-commerce

Proyecto de Node.js y Express para la practica RA9. La aplicacion consume datos de APIs publicas,
los guarda en una base de datos SQLite local y muestra un dashboard con KPIs y graficos de Chart.js.

## Requisitos previos

Antes de arrancar el proyecto hay que tener instalado:

- Node.js
- npm

Para comprobarlo:

```bash
node -v
npm -v
```

## Inicializar el proyecto

1. Abrir una terminal dentro de la carpeta del proyecto.

```text
NodeExpressApp-RA9
```

2. Instalar las dependencias.

```bash
npm install
```

3. Arrancar el servidor.

```bash
npm start
```

Tambien se puede usar nodemon durante el desarrollo:

```bash
npm run dev
```

4. Abrir el dashboard en el navegador.

```text
http://localhost:3000/dashboard
```

Si se abre `http://localhost:3000`, la aplicacion redirige automaticamente al dashboard.

## Sincronizar datos

La primera vez puede que el dashboard no tenga datos. Para cargarlos hay que entrar en:

```text
http://localhost:3000/sync
```

Tambien se puede usar el boton `Sincronitzar` de la barra superior.

La ruta `/sync` descarga datos de:

- `https://fakestoreapi.com/products`
- `https://fakestoreapi.com/users`
- `https://jsonplaceholder.typicode.com/posts`

Despues guarda o actualiza esos datos en `data.sqlite`.

Ejemplo de respuesta:

```json
{
  "ok": true,
  "synced": {
    "products": 20,
    "users": 10,
    "posts": 100
  },
  "message": "Sincronizacion completada"
}
```

## Rutas principales

| Ruta | Descripcion |
| --- | --- |
| `/` | Redirige a `/dashboard` |
| `/dashboard` | Vista principal con KPIs y graficos |
| `/sync` | Descarga datos externos y los guarda en SQLite |
| `/api/stats` | JSON con las agregaciones que usa el dashboard |
| `/api/products` | Lista de productos guardados |
| `/api/users` | Lista de usuarios guardados |
| `/api/posts` | Lista de posts guardados |
| `/api/posts/trend` | Actividad de posts agrupada por usuario |

## Que muestra el dashboard

El dashboard muestra:

- total de productos
- precio medio
- total de usuarios
- numero de categorias
- grafico de top 5 productos por numero de resenas
- grafico de precio medio por categoria

Los graficos se crean con Chart.js dentro de `views/dashboard.ejs`.

## Base de datos

La conexion se configura en `db.js` y se guarda en:

```text
data.sqlite
```

Las tablas se crean automaticamente si no existen:

- `products`: productos de FakeStoreAPI
- `users`: usuarios de FakeStoreAPI
- `posts`: posts de JSONPlaceholder

En la sincronizacion se usa `ON CONFLICT(id) DO UPDATE`, asi que se puede abrir `/sync` varias veces
sin duplicar registros.

## Agregaciones BI

El endpoint `/api/stats` calcula varias estadisticas:

- total de productos
- precio medio
- productos por categoria
- precio medio por categoria
- top 5 productos por valoracion
- top 5 productos por numero de resenas
- productos agrupados por rangos de precio
- usuarios agrupados por ciudad

Tambien existe `/api/posts/trend`, que calcula cuantos posts tiene cada usuario.

## Estructura del proyecto

```text
NodeExpressApp-RA9/
|-- index.js
|-- db.js
|-- package.json
|-- package-lock.json
|-- data.sqlite
|-- middleware/
|   `-- logger.js
|-- models/
|   |-- Product.js
|   `-- User.js
|-- routes/
|   |-- api.js
|   `-- sync.js
|-- views/
|   |-- dashboard.ejs
|   `-- partials/
|       `-- header.ejs
`-- public/
    `-- css/
        `-- style.css
```

## Archivos importantes

| Archivo | Para que sirve |
| --- | --- |
| `index.js` | Arranca Express, configura EJS y carga las rutas |
| `db.js` | Abre SQLite y crea las tablas |
| `routes/sync.js` | Consume APIs externas y guarda los datos |
| `routes/api.js` | Expone los endpoints JSON |
| `models/Product.js` | Consultas y estadisticas de productos |
| `models/User.js` | Consultas y estadisticas de usuarios |
| `views/dashboard.ejs` | Vista principal del dashboard |
| `views/partials/header.ejs` | Cabecera reutilizada |
| `middleware/logger.js` | Muestra las peticiones por consola |
| `public/css/style.css` | Estilos del dashboard |

## Orden recomendado para probarlo

1. Ejecutar `npm install`.
2. Ejecutar `npm start`.
3. Abrir `http://localhost:3000/sync`.
4. Abrir `http://localhost:3000/api/stats` para ver el JSON.
5. Abrir `http://localhost:3000/dashboard` para ver los graficos.

## Posibles problemas

Si el dashboard aparece sin datos, hay que ejecutar primero:

```text
http://localhost:3000/sync
```

Si el puerto `3000` esta ocupado, se puede arrancar con otro puerto:

```bash
PORT=3001 npm start
```

En PowerShell:

```powershell
$env:PORT=3001
npm start
```

Si `/sync` falla, normalmente es porque no hay conexion a internet o alguna API externa no responde.

## Para explicar en la presentacion

Un orden sencillo para la demo:

1. Ensenar `README.md` y los comandos de arranque.
2. Ensenar `index.js` como punto de entrada.
3. Ensenar `/sync` y explicar que descarga datos externos.
4. Ensenar `db.js` y comentar las tablas de SQLite.
5. Abrir `/api/stats` y explicar que es el JSON con agregaciones.
6. Abrir `/dashboard` y mostrar los graficos.
7. Comentar que se han usado rutas, modelos, middleware y partials.
