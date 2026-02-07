# Backend — MongoDB Migration

## Prerequisites

1. A running MongoDB instance.
2. Copy `.env.dist` to `.env` and set `MONGO_URI` with your real credentials:
   ```
   MONGO_URI=mongodb://<user>:<password>@localhost:27017/locator-sandbox?authSource=admin
   ```
3. Install dependencies:
   ```bash
   pnpm install
   # or
   npm install
   ```

## Export seed data

Exports the static TypeScript data arrays to JSON files in `migrations/seed-data/`:

```bash
pnpm seed:export
# or
npm run seed:export
```

This only needs to be run once, or whenever the source data in `src/db/` changes.

## Run migrations

```bash
pnpm migrate:up       # apply pending migrations
pnpm migrate:down     # rollback the last applied migration
pnpm migrate:status   # show which migrations have been applied

# or
npm run migrate:up
npm run migrate:down
npm run migrate:status
```

Migrations will fail if `MONGO_URI` is not set in `.env`.
