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
- **Map**: Leaflet (CDN) with CartoDB Voyager tiles (Apple Maps-style light)
- **QR Codes**: qrcodejs (CDN) for UPI QR generation
- **Storage**: localStorage under key `payelaka_v4`

### Design Philosophy — Apple Minimal
- Full-screen map, zero chrome — only two FABs visible (locate + add)
- Tap a pin → bottom sheet slides up: shop name, UPI ID, QR code, Pay/Copy
- Long-press map → modal with just Name + UPI ID to add a shop
- Auto-GPS on load with smooth flyTo and pulsing blue dot
- Swipe sheet down to dismiss; ESC closes everything

### Files
- `artifacts/pay-elaka/index.html` — Complete self-contained app (HTML + CSS + JS)
