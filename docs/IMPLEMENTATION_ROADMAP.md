# PoojaStore – Master Implementation Roadmap

**Supersedes:** `docs/archive/PHASE_3_BACKEND_IMPLEMENTATION_PLAN.md` (archived 2026-11-30; see its archive banner for mapping details)
**Effective from:** 2026-11-30
**Branch:** `feat/product-direction-revision`

---

## Completed Phases

### Phase 1 – Frontend Foundation ✅

- Homepage with hero, kit catalogue, features, and footer
- Kit detail pages (`/kits/[slug]`) with item list, pricing, and Buy Now button
- All data hardcoded; English only
- 4 kits: Daily Puja, Satyanarayana Vratam, Ganesh Chaturthi, Diwali Puja
- E2E tests (Playwright) for homepage and kit pages

### Phase 2 – Database Foundation ✅

- 6 Supabase PostgreSQL migrations executed on development project `zrkyggiovwikicatblml`
- 10 tables, 44 indexes, 30 RLS policies, 3 SECURITY DEFINER RPCs, 3 triggers
- 4 kits, 54 items, 3 delivery slots, 100 pincodes seeded
- 10/10 reservation test scenarios passed
- Full details: `MIGRATION_EXECUTION_REPORT.md`

---

## Phase 3 – Design & Visual Identity

**Status:** Next phase – **no code changes**
**Entry gate:** Visual direction approved by owner

### Objective

Establish the visual identity for PoojaStore before any implementation work. The design system, page layouts, and component library are approved as the source of truth for all subsequent phases.

### Design Direction

The chosen visual style combines:

1. **Premium Spiritual Luxury** – warm golds, deep maroon/burgundy, serif display typography, generous whitespace, subtle textural richness
2. **Modern Indian Minimalist** – clean layouts, muted secondary palette, structured grids, clear hierarchy
3. **Subtle Traditional Heritage** – minimal decorative elements: temple architecture motifs, rangoli-inspired patterns used sparingly, hand-drawn illustration accents

### Deliverables

- [ ] Design direction document (final)
- [ ] Component inventory (buttons, cards, forms, modals, navigation)
- [ ] Page designs (minimum 20 pages):
  - Public: Home, Kit listing, Kit detail, About, Contact, FAQ, Privacy Policy, Terms
  - Auth: Login, Register, Forgot Password
  - Customer: Account, Order history, Order detail, Guest order claim
  - Admin: Dashboard/Analytics, Products, Orders, Customers, Payments, Delivery, Inventory, Reports, Settings
- [ ] Design tokens (colors, typography, spacing, border-radius)
- [ ] Responsive breakpoints and mobile-first layout rules
- [ ] Accessibility notes (contrast ratios, focus states, screen-reader labels)

### Exit Criteria

- All page designs reviewed and approved by owner
- Design tokens documented in `docs/DESIGN_SYSTEM.md`
- No implementation code written during this phase

---

## Phase 4 – Customer Authentication

**Entry gate:** Phase 3 design approved
**Exit gate:** Auth flows tested end-to-end, RLS policies verified

### Database Changes (new migration – do not modify existing)

| Table / Change                    | Purpose                                                                                         |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| `customer_profiles`               | Extended user data (name, phone, preferred_language); linked to `auth.users.id`                 |
| `orders.user_id` (UUID, nullable) | Links registered customer orders; NULL for guest orders                                         |
| `guest_order_access_tokens`       | High-entropy token for guest order access; expires after 7 days or after claim                  |
| `guest_order_claims`              | Records which `auth.users.id` claimed a guest order; prevents double-claim                      |
| RLS policies on `orders`          | Authenticated user can read/update own orders (`user_id = auth.uid()`); admin role can read all |

### Auth Flows

| Flow               | Description                                                                                                                            |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------- |
| Register           | Email + password via Supabase Auth; create `customer_profiles` row on first login (trigger or app-level)                               |
| Login              | Email + password; session via Supabase Auth cookie (SSR-safe)                                                                          |
| Forgot Password    | Supabase Auth email recovery flow                                                                                                      |
| Guest checkout     | No account required; order saved with `user_id = NULL`; high-entropy access token generated and returned once                          |
| Guest order access | Token-based URL: `/orders/[token]`; token expires or is revoked; no order-number enumeration possible                                  |
| Guest order claim  | After registration, customer provides claim code; server validates and links order to `user_id`; one-time claim, prevents double-claim |

### Frontend Changes

- [ ] Login page
- [ ] Register page
- [ ] Forgot password page
- [ ] Account page (profile, order history)
- [ ] Order detail page (authenticated)
- [ ] Guest order access page (token-based, no auth required)
- [ ] Guest order claim flow (post-registration)

### Security Requirements

- Guest access token: minimum 256 bits entropy, stored hashed, expires after 7 days or 5 access attempts
- Order-number alone never grants access
- `customer_profiles` RLS: authenticated users can read/update own profile only
- Admin RLS separate; not exposed in customer flows

### Testing

- [ ] Unit: token generation, claim logic
- [ ] Integration: auth API routes, RLS enforcement
- [ ] E2E: register → login → view orders; guest → claim flow

> **Implementation reference:** Guest order token design (256-bit entropy, SHA-256 hash, 7-day expiry, 5 max attempts, claim flow) is specified in [`docs/PRODUCT_REQUIREMENTS.md`](../PRODUCT_REQUIREMENTS.md#guest-order-token-design) and the original Phase 3 backend plan archived at [`docs/archive/PHASE_3_BACKEND_IMPLEMENTATION_PLAN.md`](archive/PHASE_3_BACKEND_IMPLEMENTATION_PLAN.md) (§4, §5.2).

---

## Phase 5 – Admin Dashboard

**Entry gate:** Phase 4 auth complete
**Exit gate:** All 9 admin modules functional, RLS admin policies verified

### Admin Role Model

- Admin users are identified by a dedicated `admin_users` table (or `profiles.role = 'admin'`)
- Role assignment: manual Supabase Auth update or dedicated service (no public self-service)
- All admin routes verified server-side; not gated by UI hiding
- RLS: `FOR SELECT TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE user_id = auth.uid()))` on catalog/order/payment tables

### 9 Admin Modules

| Module              | Capabilities                                                                                                   |
| ------------------- | -------------------------------------------------------------------------------------------------------------- |
| Analytics Dashboard | Revenue, orders, conversion, popular kits, delivery slot utilization, time-of-day order patterns               |
| Products            | CRUD for pooja kits and kit items; activate/deactivate; image upload; trilingual field editing                 |
| Orders              | View all orders; update status (pending → confirmed → shipped → delivered → cancelled); print delivery slips   |
| Customers           | View customer profiles; order history; contact details; language preference                                    |
| Payments            | View payment records; refund status; failed payment retries; Razorpay dashboard links                          |
| Delivery            | Manage delivery slots; adjust capacity per slot/date; view reservation status                                  |
| Inventory           | View slot inventory; release expired/abandoned reservations; manual capacity overrides                         |
| Reports             | Export CSV/PDF; date-range filters; revenue by kit/slot/day; delivery success rate                             |
| Settings            | Store hours; delivery cutoff times; default slot capacities; language defaults; webhook endpoint configuration |

### Frontend Changes

- [ ] Admin layout (sidebar navigation, top bar)
- [ ] 9 admin pages
- [ ] Admin-only guard (redirect non-admins, 403 API response)

### Database Changes (new migration)

| Table              | Purpose                                                                                                   |
| ------------------ | --------------------------------------------------------------------------------------------------------- |
| `admin_users`      | `user_id UUID` (FK to `auth.users`), `role TEXT DEFAULT 'admin'`, `created_at`, `approved_by UUID`        |
| RLS admin policies | SELECT on all tables for admin users; UPDATE on catalog/inv for admin; no admin DELETE on orders/payments |

### Security Requirements

- Admin RLS on every table with sensitive data
- Admin API routes: check `admin_users` table before returning any data
- Audit log: `admin_audit_log` table for all admin mutations
- Webhook endpoints: service-role only; not accessible to admins directly

---

## Phase 6 – Backend API & Order Lifecycle

**Entry gate:** Phase 4 + Phase 5 complete
**Exit gate:** All API routes tested, order state machine verified

### API Routes

| Route                     | Method                | Auth                 | Description                         |
| ------------------------- | --------------------- | -------------------- | ----------------------------------- |
| `/api/kits`               | GET                   | Public               | List active kits with items         |
| `/api/kits/[slug]`        | GET                   | Public               | Kit detail                          |
| `/api/delivery/pincodes`  | GET                   | Public               | List serviceable pincodes           |
| `/api/delivery/slots`     | GET                   | Public               | List active slots for a date        |
| `/api/orders`             | POST                  | Auth or Guest        | Create order + reservation (atomic) |
| `/api/orders/[id]`        | GET                   | Owner or Guest token | Order detail                        |
| `/api/orders/[id]/status` | GET                   | Owner                | Status polling                      |
| `/api/guest-order/claim`  | POST                  | Auth                 | Claim guest order                   |
| `/api/admin/orders`       | GET                   | Admin                | List all orders                     |
| `/api/admin/orders/[id]`  | PATCH                 | Admin                | Update order status                 |
| `/api/admin/kits`         | GET/POST/PATCH/DELETE | Admin                | Kit CRUD                            |
| `/api/admin/customers`    | GET                   | Admin                | Customer list                       |
| `/api/admin/payments`     | GET                   | Admin                | Payment records                     |
| `/api/admin/delivery`     | GET/PATCH             | Admin                | Slot management                     |
| `/api/admin/reports`      | GET                   | Admin                | Aggregated reports                  |

### Order State Machine

```
created → pending_payment → paid → confirmed → shipped → delivered
                                    ↓
                              cancelled (refunded)
                              failed (expired)
```

- `created`: order + reservation saved
- `pending_payment`: reservation active (30-min expiry)
- `paid`: Razorpay webhook confirmed (Phase 7)
- `confirmed`: admin confirms or auto-confirmed
- `shipped`: admin marks shipped
- `delivered`: admin or system marks delivered
- `cancelled`: customer/admin cancels; reservation released via RPC

### Validation

- All inputs validated with Zod schemas (server-side)
- Prices calculated server-side from `pooja_kits.price_paise`; never trusted from client
- Delivery slot eligibility: pincode serviceable + date valid + cutoff not passed + slot has capacity

### Database Changes

- New migration for order status enum expansion if needed
- `order_events` audit table for state transitions

### Testing

- [ ] Unit: Zod schemas, price calculation, slot eligibility
- [ ] Integration: all API routes
- [ ] E2E: full order lifecycle (guest and authenticated)

> **Implementation reference:** Detailed API endpoint contracts (request/response JSON), Zod schema definitions, and security design (credential management, Supabase access model, price integrity, data exposure rules) from the original Phase 3 backend plan are archived at [`docs/archive/PHASE_3_BACKEND_IMPLEMENTATION_PLAN.md`](archive/PHASE_3_BACKEND_IMPLEMENTATION_PLAN.md) (§3, §4, §5) and remain the implementation reference for this phase. The testing strategy (§7) and 6-sub-phase timeline (§6) also inform Phase 6 execution.

---

## Phase 7 – Cart, Checkout & Payment

**Entry gate:** Phase 6 complete + Razorpay account live
**Exit gate:** Payment flow tested with Razorpay test mode; webhook idempotency verified

### Cart

- Client-side cart (sessionStorage) for guest users
- Server-side cart persistence for authenticated users (future phase, not blocking)
- Cart items: kit + quantity; delivery pincode + slot
- Cart total: computed server-side on checkout

### Checkout Flow

1. Customer confirms cart (kits, quantities, delivery pincode, delivery slot)
2. Server creates order + reservation atomically (calls `reserve_delivery_slot`)
3. Server creates Razorpay order (Razorpay API, server-side)
4. Customer redirected to Razorpay Checkout (client SDK)
5. On payment success:
   - Razorpay webhook received → `/api/webhooks/razorpay`
   - Signature verified server-side
   - Idempotency check: `payment_webhook_events.razorpay_event_id UNIQUE`
   - `confirm_reservation()` called
   - Order status updated to `paid`
6. On payment failure:
   - `cancel_reservation()` called
   - Order status updated to `failed`
   - Customer can retry payment (new Razorpay order)

### Razorpay Setup Requirements (to be completed before this phase)

| Item                                  | Status            |
| ------------------------------------- | ----------------- |
| Razorpay account                      | ❌ Not created    |
| Test mode credentials                 | ❌ Not obtained   |
| Webhook endpoint URL                  | ❌ Not configured |
| Webhook secret                        | ❌ Not set        |
| Webhook signature verification tested | ❌ Not done       |

> **Razorpay is modular.** The payment service layer is designed so that swapping in live credentials or a different PSP does not require restructuring. No live Razorpay configuration exists yet; integration is deferred.
>
> **Implementation reference:** Detailed Razorpay integration design (create-order endpoint, signature verification, webhook handler, idempotency, HMAC-SHA256 timing-safe comparison, retry flow, reservation cancel on failure) from the original Phase 3 backend plan is archived at [`docs/archive/PHASE_3_BACKEND_IMPLEMENTATION_PLAN.md`](archive/PHASE_3_BACKEND_IMPLEMENTATION_PLAN.md) (§3.4, §5.3, §7) and remains the implementation reference for this phase.

### Database Changes

- No new tables required (all tables exist from Phase 2)
- `payments.status` enum: `created`, `authorized`, `paid`, `refunded`, `failed`
- `payment_webhook_events` for idempotency

### Testing

- [ ] Integration: Razorpay webhook handler (mock signatures)
- [ ] Idempotency: duplicate webhook delivery does not double-confirm
- [ ] E2E: full checkout with Razorpay test mode (when credentials available)

---

## Phase 8 – Notifications & Order Tracking

**Entry gate:** Phase 7 complete
**Exit gate:** All notification triggers tested; order tracking page functional

### Notifications

| Event               | Channel              | Recipient        |
| ------------------- | -------------------- | ---------------- |
| Order created       | Email                | Customer         |
| Payment received    | Email                | Customer         |
| Order confirmed     | Email + SMS (future) | Customer         |
| Order shipped       | Email                | Customer         |
| Order delivered     | Email                | Customer         |
| Order cancelled     | Email                | Customer + Admin |
| Low inventory alert | Email                | Admin            |
| Failed payment      | Email                | Customer + Admin |

- Email: Nodemailer or Supabase Edge Function
- SMS: deferred (no provider selected yet)

### Order Tracking

- Public tracking page: `/track/[orderNumber]` – shows status timeline only (no PII)
- Authenticated tracking: `/account/orders/[id]` – full detail
- Guest tracking: `/orders/[token]` – full detail via access token

---

## Phase 9 – Testing & Hardening

**Entry gate:** Phases 6–8 complete
**Exit gate:** All quality gates green; security audit passed

### Test Coverage

- [ ] Unit tests: all utility functions, Zod schemas, price calculation
- [ ] Integration tests: all API routes, RLS enforcement, RPC behavior
- [ ] E2E tests: full checkout (guest + authenticated), admin flows, claim flow
- [ ] Security tests: RLS bypass attempts, token enumeration, webhook replay
- [ ] Performance: concurrent reservation stress test (20+ simultaneous)

### Security Audit

- [ ] RLS policy review (all 30+ policies, including new auth/admin policies)
- [ ] Token security review (guest access tokens, claim codes)
- [ ] Webhook signature verification tested
- [ ] No secrets in frontend bundle (build and inspect)
- [ ] Admin route authorization tested (403 for non-admins)

### Performance

- [ ] Page load < 3s on 3G (Lighthouse)
- [ ] API p95 < 500ms
- [ ] Database query plan review for hot paths (order creation, slot availability)

### Documentation

- [ ] Update `docs/PROJECT_SPEC.md` to reflect final implementation
- [ ] API reference documentation
- [ ] Admin user guide

---

## Phase 10 – Hyderabad Launch

**Entry gate:** Phase 9 complete; all P0 issues resolved
**Exit gate:** Production deployment verified; monitoring in place

### Pre-Launch Checklist

- [ ] Production Supabase project created and isolated from development
- [ ] All migrations applied to production database
- [ ] Production seed data loaded (kits, items, pincodes, slots)
- [ ] Vercel production deployment connected to `main`
- [ ] Environment variables configured in Vercel (production values)
- [ ] Razorpay production credentials live
- [ ] Webhook endpoint registered with Razorpay
- [ ] Custom domain configured and verified
- [ ] Error tracking (Sentry or equivalent) configured
- [ ] Uptime monitoring configured
- [ ] Backup schedule confirmed (Supabase PITR or manual)
- [ ] Admin account created in production
- [ ] Legal pages live (Privacy Policy, Terms of Service)
- [ ] Smoke test in production (all critical flows)
- [ ] Rollback procedure documented and tested

### Post-Launch

- [ ] Daily order monitoring for first 2 weeks
- [ ] Customer support channel live
- [ ] A/B test delivery slot capacity if utilization > 80%
- [ ] Monthly: dependency security audit, performance review

---

## Cross-Phase Constraints

1. **No live Razorpay credentials** exist yet. Phase 7 cannot begin until the owner provides test mode credentials. The payment layer is modular and ready to be wired.
2. **Design approval is blocking** for Phase 3 and everything after it. No implementation work starts until page designs are approved.
3. **Existing migrations are never modified.** All new schema changes are new migration files.
4. **Existing test data in dev DB** (TEST-001 through TEST-005) remains; it does not affect new feature development.
5. **Admin role is not public.** There is no self-service admin sign-up. Admin assignment is a controlled, manual process.
6. **No mobile OTP.** Authentication is email/password only.
7. **Guest checkout is mandatory.** The product cannot require an account to place an order.
