# FreshDeal Grocery

FreshDeal Grocery is a React + TypeScript + Vite app for whole-food grocery planning, deal comparison, and AI suggestions. It ships in demo-first auth mode with Supabase-ready auth integration behind env flags.

## Quickstart (Demo Mode, No Backend)

1. `cd apps/freshdeal-grocery`
2. `npm install`
3. `npm run dev`
4. Open the app and login with any email.

Demo mode is default. It stores only local display identity and partitions persisted data by `localUserId` generated from email hash.

## Architecture

- Stack: React + TypeScript + Vite
- State: Zustand with persisted storage
- Auth: Adapter-based provider (`demo` default, `supabase` optional)
- Routing: Protected `/app/*` routes require active session
- Data partitioning: localStorage keys are namespaced with `freshdeal:state:<slice>:<localUserId>`
- AI layer: service abstraction with deterministic offline mock fallback

## Phase 1 Delivered

- Grocery list: categories, favorites, recents/history, processed warnings and swap suggestions
- Deals: quick-add, price-per-unit comparison, best deal badge
- Budget: weekly budget with estimated total (best deal if present, else last known price)
- AI assistant:
  - meal text -> list
  - scan list for processed warnings + swaps
  - store split plan
- Local persistence partitioned by user identity

## Phase 2 Included In Code

- CSV import/export utilities for deals and grocery lists
- Pantry inventory + low stock alert helpers/UI
- Meal planner week data + auto list generation
- Quantity consolidation across meal-generated entries
- Price history data + buy-now-vs-wait heuristic
- Provider abstraction and typed domain models for future Supabase tables

## Supabase Real Auth Later

Supabase auth is only enabled when all env vars are present:

- `VITE_ENABLE_SUPABASE_AUTH=true`
- `VITE_SUPABASE_URL=...`
- `VITE_SUPABASE_ANON_KEY=...`

If any are missing or Supabase client import fails, the app automatically falls back to demo mode without runtime error.

## Commands

- `npm run dev` - local dev server
- `npm run test` - run unit tests
- `npm run build` - type-check + production build

## Future Real-Backend Steps

1. Add Supabase table adapters implementing the same provider interfaces used by the store/UI.
2. Persist grocery/deals/pantry/meal-plan records per authenticated Supabase user.
3. Replace local CSV utilities with upload/import jobs and server validation.
4. Add realtime price/deal syncing and conflict handling.
