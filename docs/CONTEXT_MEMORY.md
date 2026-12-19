# PoojaStore Context Memory

This file serves as a persistent record of project state to maintain continuity across Claude context windows.

## Project Summary

Production-ready e-commerce for pooja kits in Hyderabad.
**Tech Stack:** Next.js 16, Tailwind 4, Supabase (Postgres + Auth), Razorpay (deferred), Zod, Vitest, Playwright.

## Current Phase: 3 – Design & Visual Identity

- **Status:** Approved (using Concept C: Contemporary Traditional)
- **Primary Color:** Peacock Blue (`#1F4E5F`)
- **Accent Color:** Marigold (`#D98A2B`)
- **Typography:** Cormorant Garamond (Headings), Inter (Body)
- **Ornamentation:** Subtle jali/arch accents on headers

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

## Quality Gate (Phase 3 Complete)

- TypeScript (`npx tsc --noEmit`): clean
- ESLint: clean across all new/modified files
- Vitest: 28 tests passing
- Next.js Build: `npx next build` successful (static & partial-prerender generation verified)

## Critical Decisions & Constraints

1. **Route Separation:** Customer and Admin visual identities are separate. Route groups used to avoid layout sharing.
2. **Import Hygiene:** Server components must import client UI components directly from their file (avoiding the index barrel) to prevent client-hook leaks into RSC.
3. **No Fake Functionality:** Admin modules not yet built are labeled "Coming in Phase 5" and do not navigate; kit detail delivery widget deferred to Phase 6.

## Next Steps

1. Commit & push branch `feat/phase-3-layouts` to GitHub.
2. Move to Phase 4 (Customer Authentication): Supabase Auth, profiles, and guest order tokens.
3. Establish Hyderabad delivery logic & checkout flow (Phase 6).
