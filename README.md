# kk-backend

kk-backend is a lightweight TypeScript + Express starter focused on modular APIs. A small core sets up the HTTP server and delegates everything else to plugins, so each project can enable only the features it needs.

---

## Project Overview
- **index.ts** – loads environment variables and starts the HTTP server (default port `3001`).
- **src/app.ts** – creates the Express app, exposes `/health`, and invokes the plugin loader.
- **src/plugins/index.ts** – discovers plugin folders, maintains `plugins.config.json`, checks dependencies, and runs plugin lifecycles.
- **src/plugins/types.ts** – shared TypeScript contracts for plugins.
- **src/plugins/core/** – mandatory plugin providing base middleware (JSON parsing, request context, error handling).
- **plugins.config.json** – runtime-managed configuration that stores `enabled` flags and plugin-specific settings.

---

## Quick Start
```bash
npm install
npm run dev        # watch mode with automatic plugin scaffolding
# or
npm run build
npm start
```

Copy `.env.example` to `.env` if you want to override defaults. Supported variables:
- `PORT` – HTTP port (defaults to `3001`).
- `PLUGIN_AUTO_SCAFFOLD` – set to `true` to scaffold plugins even when `npm run dev` is not running.

---

## Working with Plugins
1. Start `npm run dev` so the loader can watch the `src/plugins` directory.
2. Create a folder `src/plugins/<name>`. Starter files (`index.ts`, `routes.ts`, `controller.ts`, `service.ts`, `types.ts`) are generated automatically if missing.
3. Edit the generated code to implement your feature, then set `"enabled": true` in `plugins.config.json` and add any required settings.
4. The loader logs which plugins are enabled, disabled, or skipped (due to dependency issues) each time the server starts.

Plugins export a `ModulePlugin` with optional `beforeInit` and `afterInit` hooks. Dependencies are declared via `deps` and resolved using semantic version ranges.

---

## Useful npm Scripts
- `npm run dev` – watch mode via `tsx`.
- `npm run build` – compile TypeScript to `dist/`.
- `npm start` – run the compiled build.
- `npm run lint` – type-check the project with `tsc --noEmit`.

---

## Health Check
- `GET /health` returns `{ "ok": true }` once the server is up.
# kk-backend
