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

### Phase 3: Design System (In Progress)

- [x] Implement Tailwind 4 tokens in `globals.css`
- [x] Configure Google Fonts (Cormorant Garamond, Inter, Noto Telugu/Hindi) in `layout.tsx`
- [x] Create reusable UI components (Button, Card, Input, Badge, Modal, Toast, Skeleton, Tabs) in `src/components/ui/`
  - `cn` helper: `src/lib/utils/cn.ts` (no clsx / tailwind-merge deps in package.json)
  - Barrel export: `src/components/ui/index.ts`
  - Component tests: `src/components/ui/ui-components.test.tsx` (10 cases)
  - Shimmer animation added to `globals.css` (`skeleton-shimmer` keyframes + `prefers-reduced-motion` guard)
- [ ] Finalize layout shells (Customer, Admin)
- [ ] Draft `docs/DESIGN_SYSTEM.md`

## Quality Gate (Phase 3 UI)

- TypeScript (`npx tsc --noEmit`): clean
- ESLint (`npx eslint src/components src/lib/utils`): clean
- Vitest: 28 tests passing across 5 files

## Critical Decisions & Constraints

1. **Guest Checkout:** Mandatory (Phase 4/6).
2. **Razorpay:** Implementation deferred to final phases (Phase 7).
3. **No Mobile OTP:** Email/Password auth only.
4. **Context Management:** All major updates must be mirrored in this file and committed to GitHub.

## Next Steps

1. Finalize customer + admin layout shells.
2. Draft `docs/DESIGN_SYSTEM.md` (token reference + component catalog).
3. Commit & push the Phase 3 UI component library to GitHub.
4. Move to Phase 4 (Customer Authentication).
