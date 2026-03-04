# FreshDeal Grocery

FreshDeal Grocery is a React + TypeScript + Vite app for whole-food grocery planning, deal comparison, and AI suggestions. It uses Supabase auth for sign-up, sign-in, and email verification.

## Quickstart (Supabase Auth Required)

1. `cd apps/freshdeal-grocery`
2. `npm install`
3. Copy `.env.example` to `.env.local`
4. Fill in Supabase values:
   - `VITE_ENABLE_SUPABASE_AUTH=true`
   - `VITE_SUPABASE_URL=...`
   - `VITE_SUPABASE_ANON_KEY=...`
5. `npm run dev`

Without these values, auth initialization will fail with a configuration error.

## Architecture

- Stack: React + TypeScript + Vite
- State: Zustand with persisted storage
- Auth: Supabase email auth (OTP sign-in + email/password signup verification)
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

## Supabase Config

Supabase auth requires all env vars:

- `VITE_ENABLE_SUPABASE_AUTH=true`
- `VITE_SUPABASE_URL=...`
- `VITE_SUPABASE_ANON_KEY=...`

If any are missing (or the client import fails), the app does not fall back to demo mode and shows a startup auth configuration error.

## Commands

- `npm run dev` - local dev server
- `npm run test` - run unit tests
- `npm run build` - type-check + production build

## Future Real-Backend Steps

1. Add Supabase table adapters implementing the same provider interfaces used by the store/UI.
2. Persist grocery/deals/pantry/meal-plan records per authenticated Supabase user.
3. Replace local CSV utilities with upload/import jobs and server validation.
4. Add realtime price/deal syncing and conflict handling.
