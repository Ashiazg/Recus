# Exercici Register

Projecte fet amb Vue 3, TypeScript, Vue Router, Bootstrap i `vee-validate`.

Te dues versions del formulari:

- `Register 1`: formulari amb validacio manual.
- `Register 2`: formulari amb Bootstrap i `vee-validate`.

## Requisits

Cal tenir instal.lat:

- Node.js 20 o superior
- npm

## Instal.lacio

Primer s'ha d'entrar a la carpeta:

```sh
cd exerciciRegister
```

Despres s'instal.len les dependencies:

```sh
npm install
```

## Inicialitzar el projecte

Per provar nomes la web:

```sh
npm run dev
```

Normalment s'obrira a:

```txt
http://localhost:5173
```

## Inicialitzar la API falsa

Els formularis envien les dades a:

```txt
http://localhost:3001/users
```

Per aixo, per provar el registre complet s'ha d'obrir una segona terminal i executar:

```sh
npx json-server --watch public/db.json --port 3001
```

Si demana instal.lar `json-server`, s'accepta i ja queda la API funcionant.

## Ordre recomanat

1. Obrir una terminal i executar la API falsa.
2. Obrir una altra terminal i executar `npm run dev`.
3. Entrar a `Register 1` o `Register 2` i enviar el formulari.

## Altres comandes

Per comprovar TypeScript:

```sh
npm run type-check
```

Per generar la versio final:

```sh
npm run build
```
