# PoojaStore Context Memory

This file serves as a persistent record of project state to maintain continuity across Claude context windows.

## Project Summary

Production-ready e-commerce for pooja kits in Hyderabad.
**Tech Stack:** Next.js 16, Tailwind 4, Supabase (Postgres + Auth), Razorpay (deferred), Zod, Vitest, Playwright.

## Current Phase: 4 – Authentication & Guest Checkout

- **Status:** In Progress
- **Branch:** `feat/phase-4-auth` (off main)

## Progress Tracking

### Phase 1: Frontend Foundation

- [x] Homepage layout
- [x] Kit detail pages
- [x] Basic E2E tests

### Phase 2: Database Foundation

- [x] Core schema migrations (1-6) executed on dev DB
- [x] RLS policies & SECURITY DEFINER RPCs hardened
- [x] Seed data loaded (100 pincodes, 4 kits, slots)

### Phase 3: Design & Layout Shells

- [x] Implement Tailwind 4 tokens in `globals.css`
- [x] Configure Google Fonts (Cormorant Garamond, Inter, Noto Telugu/Hindi) in `layout.tsx`
- [x] Create reusable UI components (Button, Card, Input, Badge, Modal, Toast, Skeleton, Tabs) in `src/components/ui/`
  - `cn` helper: `src/lib/utils/cn.ts` (no clsx / tailwind-merge deps)
  - Barrel export: `src/components/ui/index.ts`
  - Component tests: `src/components/ui/ui-components.test.tsx`
- [x] Refactor customer site into route group `src/app/(customer)/`
- [x] Implement `CustomerHeader`, `CustomerFooter`, and `CustomerShell` layouts
- [x] Refactor Home and Kit Detail pages to design tokens & components
- [x] Implement `/kits` catalogue with occasion filtering (`KitsCatalogue`)
- [x] Create shared data module `src/lib/data/kits.ts` for kits source-of-truth
- [x] Implement `AdminSidebar`, `AdminShell`, and basic `Admin` overview
- [x] Draft `docs/DESIGN_SYSTEM.md` (token reference + component catalog)

### Phase 4: Authentication & Guest Checkout (In Progress)

- [x] Create migration `20240101000007_create_customer_profiles_and_guest_logic.sql`
  - `customer_profiles` table with RLS policies
  - `notification_queue` table for reliable order updates
  - `order_session_token` column added to `orders` table (guest order tracking)
  - `handle_new_user()` trigger auto-creates profiles from `auth.users`
- [x] Create Supabase client utilities (`src/lib/supabase/client.ts`, `server.ts`)
- [x] Implement `src/lib/utils/auth-client.ts` with `signIn`, `signUp`, `signOut`, `getSession`, `getUser`
- [ ] Create sign-in page (`src/app/(customer)/account/signin/page.tsx`)
- [ ] Create sign-up page (`src/app/(customer)/account/signup/page.tsx`)
- [ ] Create order tracking page for guest orders (session token flow)
- [ ] Run quality gate (tsc, eslint, vitest, build)
- [ ] Update `docs/CONTEXT_MEMORY.md`

## Quality Gate (Phase 4)

- TypeScript (`npx tsc --noEmit`): clean
- ESLint: clean (2 warnings fixed)
- Vitest: 28 tests passing
- Next.js Build: `npx next build` successful

## Critical Decisions & Constraints

1. **Guest Checkout:** Mandatory — users can order without creating an account. Guest orders are tracked via `order_session_token` (stored in secure cookie).
2. **Customer Profiles:** Auto-created via database trigger when using `signUp()`. No fake users created for guests.
3. **Notification Queue:** Order updates (email/SMS) queued for reliability with retry support.
4. **No Fake Functionality:** All flows work with real Supabase Auth once deployed.

## Next Steps

1. Complete sign-in/sign-up page implementation (Phase 4)
2. Implement guest order tracking
3. Run quality gate and push Phase 4 to GitHub
4. Move to Phase 5 (Admin backend + dashboards)
