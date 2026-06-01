# Exercici provincies, tasques i components

Projecte fet amb Vue 3, TypeScript i Vue Router.

El projecte te tres exercicis:

- `Ex. 1`: selectors de provincia i poblacio.
- `Ex. 2`: buscador de tasques.
- `Ex. 3`: maqueta d'una web de noticies.

## Requisits

Cal tenir instal.lat:

- Node.js 20 o superior
- npm

## Instal.lacio

Primer s'ha d'entrar a la carpeta:

```sh
cd exerciciProvincias
```

Despres s'instal.len les dependencies:

```sh
npm install
```

## Inicialitzar el projecte

Per iniciar la web:

```sh
npm run dev
```

Despres s'ha d'obrir l'adreca que surt a la terminal, normalment:

```txt
http://localhost:5173
```

Des del menu superior es pot entrar als tres exercicis.

## Notes

L'exercici 2 carrega les tasques des de:

```txt
https://jsonplaceholder.typicode.com/todos
```

Per aixo fa falta tenir connexio a internet per veure la llista de tasques.

## Altres comandes

Per comprovar TypeScript:

```sh
npm run type-check
```

Per generar la versio final:

```sh
npm run build
```
