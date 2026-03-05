# GALI Backend API (Next.js)

Backend API en Next.js (App Router) para centralizar todo acceso a TMDB.

## Puerto

Este backend corre en `http://localhost:3001`.

## Configuración

1. Copia `.env.example` a `.env.local`.
2. Configura al menos una credencial de TMDB:
	- `TMDB_API_KEY`, o
	- `TMDB_API_TOKEN`.

## Ejecutar

```bash
npm install
npm run dev
```

## Endpoints

Base: `/api/movies`

- `GET /popular?page=1`
- `GET /top-rated?page=1`
- `GET /upcoming?page=1`
- `GET /search?query=batman&page=1`
- `GET /discover?type=popular|top_rated&genre=28&page=1`
- `GET /:id`
- `GET /:id/credits`
- `GET /:id/similar?page=1`

## Notas

- La validación de payloads se hace con schemas compartidos en `packages/contracts`.
- Este proyecto se mantiene en Next.js (no Express).
