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
- **Frontend**: React + Vite at `artifacts/pay-elaka/`
- **No backend**: All data persists in `localStorage` only
- **Map**: Leaflet + react-leaflet with CartoDB light tiles
- **Animations**: Framer Motion spring animations throughout
- **QR Codes**: qrcode.react for UPI QR generation

### Key Features
- Full-screen map with custom colored emoji markers per category
- Glassmorphism floating search bar + category filter chips
- Draggable bottom sheet (Uber-style) for shop list and detail views
- UPI ID copy + QR code generation
- Call, Navigate, Share, Copy UPI action buttons
- Admin mode (PIN: 1234) — long press map to add shop, edit/delete shops
- 5 demo shops preloaded in New Delhi on first load
- Visit count tracking

### Files
- `src/App.tsx` — Main orchestrator component
- `src/types.ts` — Shop type, categories, colors, icons
- `src/store.ts` — localStorage CRUD operations + demo data
- `src/hooks/useShops.ts` — React state hook wrapping store
- `src/components/MapView.tsx` — Leaflet map with markers
- `src/components/SearchBar.tsx` — Floating glassmorphism search + categories
- `src/components/BottomSheet.tsx` — Draggable snap bottom sheet
- `src/components/ShopCard.tsx` — Detailed shop view with actions
- `src/components/ShopListSheet.tsx` — Animated shop list
- `src/components/ShopForm.tsx` — Add/edit shop form modal
- `src/components/AdminPinModal.tsx` — 4-digit PIN entry
