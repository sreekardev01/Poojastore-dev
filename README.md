# PoojaStore – Pooja Kit E-commerce for Hyderabad

A production-ready e-commerce platform for curated pooja kits, built for the Hyderabad market with customer authentication, an admin dashboard, multi-language support (English, Telugu, Hindi), same-day delivery, and Razorpay payment integration.

## Project Status

| Phase | Area                                        | Status                        |
| ----- | ------------------------------------------- | ----------------------------- |
| 1     | Frontend Foundation (homepage, kit pages)   | ✅ Complete                   |
| 2     | Database Foundation (6 Supabase migrations) | ✅ Complete                   |
| 3     | Design Direction & Visual Identity          | ✍️ In review – draft proposal |
| 4     | Customer Authentication                     | 📋 Planned                    |
| 5     | Admin Dashboard                             | 📋 Planned                    |
| 6     | Backend API & Order Lifecycle               | 📋 Planned                    |
| 7     | Cart, Checkout & Payment                    | 📋 Planned                    |
| 8     | Notifications & Order Tracking              | 📋 Planned                    |
| 9     | Testing & Hardening                         | 📋 Planned                    |
| 10    | Hyderabad Launch                            | 📋 Planned                    |

> Phase 1 and Phase 2 are fully implemented. Phase 3 (Design) has a **draft proposal in owner review** — no implementation work begins until the visual direction is approved. See `docs/marked-files/Phase_3_Design_Proposal.md` and the companion mockups in `docs/mockups/`.

---

## 🏪 Product Overview

PoojaStore sells **curated pooja kits only** — each kit represents a named pooja (Daily Puja, Satyanarayana Vratam, Ganesh Chaturthi, Diwali Puja) with all included items and exact quantities displayed upfront.

### Core Capabilities

| Capability          | Description                                                                                         |
| ------------------- | --------------------------------------------------------------------------------------------------- |
| Customer accounts   | Supabase Auth (email/password); no mobile OTP                                                       |
| Guest checkout      | No account required; orders secured via high-entropy access token                                   |
| Guest order claim   | After registering, customers can claim past guest orders                                            |
| Admin dashboard     | 9 modules: Analytics, Products, Orders, Customers, Payments, Delivery, Inventory, Reports, Settings |
| Multi-language      | English, Telugu (తెలుగు), Hindi (हिंदी)                                                               |
| Hyderabad delivery  | 100 pincodes, 2 PM same-day cutoff, 3 delivery slots                                                |
| Payment             | Razorpay (integration deferred until account is live)                                               |
| Atomic reservations | Concurrency-safe slot booking via SECURITY DEFINER RPCs                                             |
| Admin roles         | Dedicated admin user verified server-side; not via UI hiding                                        |

---

## 🛠 Tech Stack

| Layer      | Technology                                          |
| ---------- | --------------------------------------------------- |
| Framework  | Next.js 16 (App Router) + TypeScript (strict)       |
| Styling    | Tailwind CSS 4                                      |
| Database   | Supabase (PostgreSQL 17)                            |
| Auth       | Supabase Auth (email/password)                      |
| Admin      | Supabase Auth + role-based access (server-side RLS) |
| Payments   | Razorpay (modular, not yet live)                    |
| Hosting    | Vercel                                              |
| Testing    | Vitest (unit), Playwright (E2E)                     |
| Validation | Zod                                                 |

---

## 📁 Project Structure

```
poojastore/
├── supabase/
│   └── migrations/          # 6 executed migrations (core, orders, RLS, triggers, RPC, seed)
├── src/
│   ├── app/
│   │   ├── page.tsx         # Homepage with hero, catalogue, features
│   │   ├── kits/
│   │   │   └── [slug]/
│   │   │       └── page.tsx # Kit detail pages with Buy Now
│   │   └── layout.tsx       # Root layout with fonts, metadata
│   ├── components/          # Reusable UI components
│   ├── lib/
│   │   ├── delivery/        # Delivery utilities (slots, pincodes)
│   │   ├── supabase/        # Supabase client (SSR)
│   │   └── utils/           # Shared utilities
│   └── types/               # TypeScript types
├── docs/
│   ├── PROJECT_SPEC.md      # Original product specification
│   ├── DEVELOPMENT_WORKFLOW.md
│   ├── PRODUCT_REQUIREMENTS.md      # Business requirements, personas, workflows
│   └── IMPLEMENTATION_ROADMAP.md    # 10-phase master roadmap (Phases 3–10)
├── e2e/                     # Playwright E2E tests
├── public/                  # Static assets
├── .env.example
├── package.json
└── tsconfig.json
```

---

## 🗄 Database Schema (Phase 2 – Implemented)

### Migrations

| #   | Migration                                   | Description                                                                                                |
| --- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| 1   | `20240101000001_create_core_tables.sql`     | `pooja_kits`, `kit_items`, `delivery_pincodes`, `delivery_slots`, `delivery_slot_inventory`                |
| 2   | `20240101000002_create_orders_tables.sql`   | `orders`, `order_items`, `payments`, `payment_webhook_events`, `delivery_reservations`                     |
| 3   | `20240101000003_create_rls_policies.sql`    | 30 RLS policies: public read for active catalog, no public write                                           |
| 4   | `20240101000004_create_triggers.sql`        | `updated_at` triggers on `pooja_kits`, `orders`, `delivery_slot_inventory`                                 |
| 5   | `20240101000005_create_reservation_rpc.sql` | `reserve_delivery_slot`, `confirm_reservation`, `cancel_reservation` (SECURITY DEFINER, service_role only) |
| 6   | `20240101000006_seed_data.sql`              | 4 kits, 54 items, 3 slots, 100 Hyderabad pincodes                                                          |

### Schema Changes Planned (Phase 4 Auth / Phase 5 Admin)

New migrations will be written for Phase 4 and Phase 5; they will **not** modify existing migrations.

| Change                                                              | Phase |
| ------------------------------------------------------------------- | ----- |
| `customer_profiles` table linked to Supabase Auth `auth.users`      | 4     |
| `user_id` column on `orders` (nullable for guest orders)            | 4     |
| `guest_order_access_tokens` table (high-entropy expiring tokens)    | 4     |
| Admin role tracking (`admin_users` table or `profiles.role` column) | 5     |
| Revised RLS policies for authenticated user order access            | 4     |
| Admin-only RLS policies on all catalog/order/payment tables         | 5     |

---

## 🔒 Security Architecture

### RLS Model

- **Catalog tables**: Public SELECT on active/serviceable rows only
- **Order/payment tables**: No public access; owner access via `user_id` match; admin access via dedicated admin role
- **All catalog mutations**: Via `service_role` only (bypasses RLS)
- **No mobile OTP**: Supabase Auth uses email/password only

### RPC Functions

```sql
-- All three functions:
SECURITY DEFINER
SET search_path = public, pg_temp
REVOKE ALL FROM PUBLIC
GRANT EXECUTE TO service_role
```

### Guest Order Security

- Guest orders are accessed via a **high-entropy, expiring access token** stored in `guest_order_access_tokens`
- The token is delivered once (on order confirmation page/email) and cannot be enumerated
- Order number alone is **not** sufficient to access an order
- After registration, a guest order can be claimed via `claim_token`

### Admin Authorization

- Admin access is verified **server-side** via a dedicated admin role, not by hiding UI elements
- All admin API routes check the user's role before returning data
- RLS policies grant admin access to catalog and order/payment tables only to users with the `admin` role
- The `admin` role is assigned via a controlled process (manual Supabase Auth update or a dedicated service), not via a public sign-up flow

### Payment Security

- Razorpay signatures verified server-side before order state changes
- Idempotent webhook processing via `payment_webhook_events.razorpay_event_id UNIQUE`
- No secrets in frontend code
- Razorpay is **not yet live** — no live credentials exist; integration is modular and documented

---

## 🎨 Design Direction

The visual identity is being finalized before Phase 3 implementation. The chosen direction combines:

1. **Premium Spiritual Luxury** – warm golds, deep maroon, serif display typography, generous whitespace
2. **Modern Indian Minimalist** – clean layouts, muted palette, structured grids
3. **Subtle Traditional Heritage** – minimal decorative elements (temple architecture motifs, rangoli-inspired patterns used sparingly)

Design must be approved before implementation of Phase 3 (Design) begins.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- npm or pnpm
- Supabase CLI (for local development)
- No Razorpay account required yet (integration is modular and deferred)

### Installation

```bash
# Clone repository
git clone https://github.com/sreekardev01/Poojastore-dev.git
cd Poojastore-dev

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

| Variable                        | Description                    | Required      |
| ------------------------------- | ------------------------------ | ------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase project URL           | Yes           |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key              | Yes           |
| `SUPABASE_SERVICE_ROLE_KEY`     | Service role key (server-only) | Yes           |
| `RAZORPAY_KEY_ID`               | Razorpay key ID                | No (deferred) |
| `RAZORPAY_KEY_SECRET`           | Razorpay secret (server-only)  | No (deferred) |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID`   | Razorpay key ID (client)       | No (deferred) |
| `NEXT_PUBLIC_APP_URL`           | Public app URL                 | Yes           |

See `.env.example` for the complete list.

---

## 🧪 Testing

```bash
# TypeScript check
npm run typecheck

# Lint
npm run lint

# Unit tests (Vitest)
npm run test:unit

# E2E tests (Playwright)
npm run test:e2e

# All tests
npm test
```

**Quality Gates** (must pass before merge): TypeScript strict, ESLint, Vitest, Playwright.

---

## 📋 Implementation Roadmap

The 10-phase roadmap is documented in [`docs/IMPLEMENTATION_ROADMAP.md`](docs/IMPLEMENTATION_ROADMAP.md).

```
Phase 3 (Design)
  → Phase 4 (Customer Authentication)
    → Phase 5 (Admin Dashboard)
      → Phase 6 (Backend API & Order Lifecycle)
        → Phase 7 (Cart, Checkout & Payment)
          → Phase 8 (Notifications & Order Tracking)
            → Phase 9 (Testing & Hardening)
              → Phase 10 (Hyderabad Launch)
```

Each phase must be completed and verified before the next begins. No implementation work starts until the corresponding design or specification is approved.

---

## 📚 Documentation

| File                                                  | Description                                                                                                    |
| ----------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `CLAUDE.md`                                           | Project instructions for AI assistants                                                                         |
| `docs/PROJECT_SPEC.md`                                | Original product specification (historical reference)                                                          |
| `docs/DEVELOPMENT_WORKFLOW.md`                        | Development process guidelines                                                                                 |
| `docs/PRODUCT_REQUIREMENTS.md`                        | Business requirements, personas, workflows, security                                                           |
| `docs/IMPLEMENTATION_ROADMAP.md`                      | 10-phase master implementation roadmap                                                                         |
| `docs/archive/PHASE_3_BACKEND_IMPLEMENTATION_PLAN.md` | Archived original Phase 3 backend plan (superseded; reference for API contracts, Zod schemas, security design) |
| `MIGRATION_EXECUTION_REPORT.md`                       | Phase 2 execution and verification report                                                                      |
| `docs/marked-files/`                                  | Curated, renamed copies of all project docs (phase- or content-named) — see listing below                      |

### Curated doc copies (`docs/marked-files/`)

Renamed snapshots of the project docs, organized by phase:

| File                                              | Describes                                  |
| ------------------------------------------------- | ------------------------------------------ |
| `Project_Summary.md`                              | Project overview (this README)             |
| `Project_Instructions.md`                         | AI project instructions (CLAUDE.md)        |
| `Agent_Guide.md`                                  | Agent guide (AGENTS.md)                    |
| `Project_Specification.md`                        | Original product specification             |
| `Product_Requirements.md`                         | Business requirements, personas, workflows |
| `Development_Workflow.md`                         | Development process guidelines             |
| `Master_Roadmap_Future_Phases.md`                 | 10-phase master roadmap (Phases 3–10)      |
| `Phase_2_Migration_Execution_Report.md`           | Phase 2 migration execution report         |
| `Phase_2_Migration_Verification_Report.md`        | Phase 2 migration verification report      |
| `Phase_3_Backend_Implementation_Plan.md`          | Phase 3 backend plan                       |
| `Phase_3_Backend_Implementation_Plan_Archived.md` | Archived Phase 3 backend plan              |
| `Phase_3_Design_Proposal.md`                      | Phase 3 design proposal (in review)        |

> These are **copies** for convenient reading; the authoritative sources remain in `docs/` and the repo root.

---

## 🔗 Links

- **Repository**: https://github.com/sreekardev01/Poojastore-dev
- **Supabase Dashboard**: https://supabase.com/dashboard/project/zrkyggiovwikicatblml (development)
- **Vercel Dashboard**: (configured on deploy)
