# PoojaStore - Pooja Kit E-commerce for Hyderabad

A production-ready e-commerce platform for curated pooja kits, built for the Hyderabad market with multi-language support (English, Telugu, Hindi), same-day delivery, and Razorpay payment integration.

## 🏪 Project Overview

PoojaStore sells **curated pooja kits only** - each kit represents a named pooja (Daily Puja, Satyanarayana Vratam, Ganesh Chaturthi, Diwali Puja) with all included items and exact quantities displayed upfront.

### Key Features

- **Multi-language**: English, Telugu (తెలుగు), Hindi (हिंदी)
- **Guest Checkout**: Mandatory - no account required
- **Hyderabad Delivery**: 100+ pincodes covered, 2 PM same-day cutoff
- **Delivery Slots**: Morning (9-12), Afternoon (12-3), Evening (3-6)
- **Payment**: Razorpay integration with server-side verification
- **Atomic Reservations**: Concurrency-safe delivery slot booking

---

## 🛠 Tech Stack

| Layer      | Technology                                    |
| ---------- | --------------------------------------------- |
| Framework  | Next.js 16 (App Router) + TypeScript (strict) |
| Styling    | Tailwind CSS                                  |
| Database   | Supabase (PostgreSQL 17)                      |
| Auth       | Supabase Auth (server-side only)              |
| Payments   | Razorpay                                      |
| Hosting    | Vercel                                        |
| Testing    | Vitest (unit), Playwright (E2E)               |
| Validation | Zod                                           |

---

## 📁 Project Structure

```
poojastore/
├── supabase/
│   └── migrations/          # Database migrations (6 files)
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
├── e2e/                     # Playwright E2E tests
├── public/                  # Static assets
├── .env.example             # Environment template
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

---

## 🗄 Database Schema (Phase 2)

### Migrations (in execution order)

| #   | Migration                                   | Description                                                                                                             |
| --- | ------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| 1   | `20240101000001_create_core_tables.sql`     | Core catalog: `pooja_kits`, `kit_items`, `delivery_pincodes`, `delivery_slots`, `delivery_slot_inventory`               |
| 2   | `20240101000002_create_orders_tables.sql`   | Orders & payments: `orders`, `order_items`, `payments`, `payment_webhook_events`, `delivery_reservations`               |
| 3   | `20240101000003_create_rls_policies.sql`    | Row Level Security - public read for catalog, no public write, all mutations via service_role                           |
| 4   | `20240101000004_create_triggers.sql`        | `updated_at` triggers on `pooja_kits`, `orders`, `delivery_slot_inventory`                                              |
| 5   | `20240101000005_create_reservation_rpc.sql` | Atomic RPCs: `reserve_delivery_slot`, `confirm_reservation`, `cancel_reservation` (SECURITY DEFINER, service_role only) |
| 6   | `20240101000006_seed_data.sql`              | 4 kits, 54 items, 3 slots, 100 Hyderabad pincodes                                                                       |

### Key Tables

**Catalog (Public Read)**

- `pooja_kits` - Kit metadata (slug, names, descriptions, prices, images)
- `kit_items` - Items per kit with quantities & units (trilingual)
- `delivery_pincodes` - 100 Hyderabad pincodes with area names
- `delivery_slots` - 3 delivery windows with 14:00 cutoff
- `delivery_slot_inventory` - Capacity tracking per slot/date

**Orders (No Public Access)**

- `orders` - Customer info, delivery details, pricing, status
- `order_items` - Historical snapshots (JSONB) of kit contents at purchase
- `payments` - Multiple attempts per order, Razorpay IDs
- `payment_webhook_events` - Idempotent webhook processing (razorpay_event_id UNIQUE)
- `delivery_reservations` - Atomic slot reservations with expiry

---

## 🔒 Security Architecture

### Row Level Security (RLS)

- **Catalog tables**: Public SELECT on active/serviceable rows only
- **Order/Payment tables**: No public access (USING false)
- **All writes**: Via `service_role` only (bypasses RLS)
- **No authenticated policies**: Eliminates attack surface from compromised tokens

### RPC Functions (Migration 5)

```sql
-- All three functions:
SECURITY DEFINER
SET search_path = public, pg_temp
REVOKE ALL FROM PUBLIC
GRANT EXECUTE TO service_role
```

- `reserve_delivery_slot()` - Atomic: expire old → lock inventory → check capacity → reserve
- `confirm_reservation()` - Payment success → mark confirmed
- `cancel_reservation()` - Payment failure → release capacity exactly once

### Payment Security

- Server-side Razorpay signature verification
- Idempotent webhook processing via `payment_webhook_events.razorpay_event_id UNIQUE`
- No secrets in frontend code

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20+
- pnpm (recommended) or npm
- Supabase CLI (for local development)
- Razorpay account (for payments)

### Installation

```bash
# Clone repository
git clone https://github.com/sreekardev01/Poojastore-dev.git
cd Poojastore-dev

# Install dependencies
pnpm install

# Copy environment template
cp .env.example .env.local

# Start Supabase locally (optional)
supabase start

# Run development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

| Variable                        | Description                    | Required |
| ------------------------------- | ------------------------------ | -------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase project URL           | Yes      |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key              | Yes      |
| `SUPABASE_SERVICE_ROLE_KEY`     | Service role key (server-only) | Yes      |
| `RAZORPAY_KEY_ID`               | Razorpay key ID                | Yes      |
| `RAZORPAY_KEY_SECRET`           | Razorpay secret (server-only)  | Yes      |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID`   | Razorpay key ID (client)       | Yes      |

See `.env.example` for complete list.

---

## 🧪 Testing

```bash
# TypeScript check
pnpm type-check

# Lint
pnpm lint

# Unit tests (Vitest)
pnpm test

# E2E tests (Playwright)
pnpm test:e2e

# All checks (CI pipeline)
pnpm check:all
```

**Quality Gates** (must pass before merge):

1. TypeScript strict mode - no errors
2. ESLint - no errors
3. Vitest - all tests pass
4. Playwright - all E2E tests pass

---

## 📦 Deployment

### Vercel (Production)

1. Connect GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy on push to `main`

### Database Migrations

```bash
# Apply to production
supabase db push --project-ref <prod-ref>

# Or via Supabase Dashboard SQL Editor (run migrations 1-6 in order)
```

---

## 🌐 Multi-Language Support

All user-facing text stored in database with three columns:

- `*_en` - English
- `*_te` - Telugu (తెలుగు)
- `*_hi` - Hindi (हिंदी)

Applied to:

- Kit names, descriptions, occasions
- Kit item names, units
- Delivery slot names
- Pincode area names
- UI strings (via i18n)

---

## 📦 Delivery Logic

### Same-Day Cutoff

- **2:00 PM IST (Asia/Kolkata)** - orders before cutoff eligible for same-day
- Orders after cutoff → next eligible day

### Delivery Slots

| Slot      | Time          | Cutoff |
| --------- | ------------- | ------ |
| Morning   | 9:00 - 12:00  | 14:00  |
| Afternoon | 12:00 - 15:00 | 14:00  |
| Evening   | 15:00 - 18:00 | 14:00  |

### Capacity Management

- Default: 20 orders per slot per day
- Atomic reservation via `reserve_delivery_slot()` RPC
- 30-minute reservation expiry (configurable 5-120 min)
- Automatic expiry cleanup on new reservation attempts

---

## 💳 Payment Flow

1. **Create Order** → Server creates order + reservation
2. **Create Razorpay Order** → Server calls Razorpay API
3. **Client Checkout** → Razorpay SDK handles payment UI
4. **Webhook** → Razorpay calls `/api/webhooks/razorpay`
5. **Verify Signature** → Server validates `X-Razorpay-Signature`
6. **Idempotent Processing** → Check `payment_webhook_events.razorpay_event_id`
7. **Confirm Reservation** → `confirm_reservation()` on success
8. **Cancel Reservation** → `cancel_reservation()` on failure

---

## 📋 Development Workflow

### Branch Strategy

- `main` - Production ready
- Feature branches from `main`
- PR required for all changes

### Commit Convention

```
type(scope): description

[optional body]

[optional footer]
```

Types: `feat`, `fix`, `docs`, `refactor`, `test`, `chore`

### Pre-Commit Checks

```bash
pnpm check:all  # Runs type-check, lint, test, test:e2e
```

---

## 📚 Documentation

| File                               | Description                            |
| ---------------------------------- | -------------------------------------- |
| `CLAUDE.md`                        | Project instructions for AI assistants |
| `docs/PROJECT_SPEC.md`             | Detailed product specification         |
| `docs/DEVELOPMENT_WORKFLOW.md`     | Development process guidelines         |
| `supabase/migrations/*.sql`        | Database schema with comments          |
| `MIGRATION_VERIFICATION_REPORT.md` | Phase 2 verification report            |

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feat/amazing-feature`)
3. Make changes with tests
4. Run `pnpm check:all`
5. Submit PR with description

---

## 📄 License

Proprietary - PoojaStore project for Hyderabad market.

---

## 👥 Team

- **Backend/Database**: Supabase PostgreSQL with RLS
- **Frontend**: Next.js App Router + Tailwind
- **Payments**: Razorpay integration
- **DevOps**: Vercel deployment

---

## 🔗 Links

- **Repository**: https://github.com/sreekardev01/Poojastore-dev
- **Supabase Dashboard**: https://supabase.com/dashboard/project/zrkyggiovwikicatblml
- **Vercel Dashboard**: (configured on deploy)
- **Razorpay Dashboard**: (configured per environment)
