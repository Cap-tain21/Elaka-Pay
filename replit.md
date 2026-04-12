# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## PayElaka App

**PayElaka** is a premium mobile-first web app at `/` for discovering and paying local shops via UPI.

### Architecture
- **Single file**: Pure HTML/CSS/JS — `artifacts/pay-elaka/index.html` (served by Vite dev server)
- **No backend, no framework**: Vanilla JS, no React/Vue/Angular
- **Map**: Leaflet (CDN) with CartoDB Dark Matter tiles
- **QR Codes**: qrcodejs (CDN) for UPI QR generation
- **Storage**: localStorage under key `payelaka_v3`

### Key Features
- Full-screen dark map with colored emoji markers per category (8 categories)
- Glassmorphism dark-theme search bar + scrollable category filter chips
- Slide-up bottom sheet with shop detail, QR code, all actions
- Action buttons: Call, Navigate (Google Maps), Share (Web Share API), Pay UPI, Copy UPI, QR Code
- Admin mode (PIN: 1234) — 4-digit PIN modal → unlock add/edit/delete
- Long-press map to add shop at that location; right-click also works
- + FAB requires admin mode (prompts PIN if not active)
- 5 demo shops preloaded in Lalmonirhat, Bangladesh on first load
- Visit count tracking per shop
- Map/Street/Satellite toggle
- GPS locate with pulsing blue dot + accuracy circle
- Swipe-down gesture to dismiss sheet
- Toast notifications, ESC key support

### Admin PIN
`1234`

### Files
- `artifacts/pay-elaka/index.html` — Complete self-contained app (HTML + CSS + JS)
