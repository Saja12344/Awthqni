# Awthqni

Awthqni is a full-stack web application organized into a client, server, and shared codebase. The repository also includes database configuration and scripts for development.

## Project structure

- `client/` — frontend application
- `server/` — backend routes and server logic
- `shared/` — types or utilities shared by client and server
- `script/` — project scripts
- `drizzle.config.ts` — database tooling configuration

## Requirements

- Node.js 18+
- npm
- A configured database and environment variables required by the app

## Run locally

```bash
npm install
npm run dev
```

Check `package.json` for the available build and start commands. Do not commit secrets or local environment files.
