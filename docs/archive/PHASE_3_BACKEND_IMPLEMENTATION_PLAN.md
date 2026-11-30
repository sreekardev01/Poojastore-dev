> **ARCHIVED** — This plan was drafted on 2026-11-30 against the pre-revision product scope (guest-checkout-only backend, no auth, no admin dashboard). It was superseded by [`docs/IMPLEMENTATION_ROADMAP.md`](../IMPLEMENTATION_ROADMAP.md) when the product direction was revised.
>
> **Retained as reference.** The detailed API endpoint contracts (§3), Zod schemas (§4), security design (§5), and testing strategy (§7) remain the implementation reference for **Phase 6 (Backend API & Order Lifecycle)** and **Phase 7 (Cart, Checkout & Payment)** in the new roadmap. The six sub-phases in §6 map onto the new phases as follows:
>
> | Old sub-phase                                        | New roadmap phase |
> | ---------------------------------------------------- | ----------------- |
> | 3.1 Foundation (Supabase clients, types, validation) | Phase 6           |
> | 3.2 Catalog & Delivery APIs                          | Phase 6           |
> | 3.3 Order Creation                                   | Phase 6           |
> | 3.4 Razorpay (create-order, verify, webhook)         | Phase 7           |
> | 3.5 Order Status & Checkout                          | Phase 7           |
> | 3.6 Trilingual i18n                                  | Phase 6 / Phase 7 |
>
> Items in this plan that are **no longer valid** under the new direction:
>
> - Guest checkout as the _only_ checkout path → now optional; registered customers are the primary flow (Phases 4–6)
> - No admin routes → Phase 5 adds a full admin dashboard and admin API routes
> - No order history / account pages → Phases 4 and 8 add `/account/orders` and public tracking
> - "No account system" listed as a known limitation (§8) → removed; customer accounts are now core
>
> Do not use this document as the source of truth for phase scope, database changes, or requirements — those live in `docs/IMPLEMENTATION_ROADMAP.md` and `docs/PRODUCT_REQUIREMENTS.md`.

---

# Phase 3 — Backend Integration Implementation Plan

**Project:** PoojaStore
**Date:** 2026-11-30
**Status:** DRAFT — Pending Approval (ARCHIVED, superseded)
**Scope:** Read-only analysis and implementation planning only. No files modified. No SQL executed. No Supabase changes. No deployment.

---

## 1. Current Architecture Assessment

### 1.1 Application Structure

The Next.js 16 App Router application currently contains:

| Area                            | Status         | Details                                                                                                                                                            |
| ------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/app/page.tsx`              | ⚠️ Static      | 4 kits with hardcoded data (names, descriptions, items, prices in rupees). No Supabase integration. No language switching.                                         |
| `src/app/kits/[slug]/page.tsx`  | ⚠️ Static      | 4 kit detail pages with hardcoded `Record<string, Kit>`. `generateStaticParams()`. No Supabase integration.                                                        |
| `src/app/layout.tsx`            | ⚠️ Placeholder | Metadata still says "Create Next App". No i18n. No language context.                                                                                               |
| `src/lib/delivery/pincode.ts`   | ⚠️ Hardcoded   | 100 pincodes in a local array. `AREA_NAMES` record differs from DB seed data. Delivery fee always 0.                                                               |
| `src/lib/delivery/slots.ts`     | ⚠️ Hardcoded   | 3 slots as string IDs (`'morning'`, `'afternoon'`, `'evening'`). 2 PM cutoff logic. 7-day max advance booking. Does not match DB UUIDs.                            |
| `src/lib/utils/currency.ts`     | ✅ Complete    | `formatPrice(paise)` and `parsePrice(rupees, paise)` — correct paise/rupee handling.                                                                               |
| `src/lib/utils/order-number.ts` | ✅ Complete    | `generateOrderNumber()` → `POJYYMMDD` + 6 random alphanumeric chars.                                                                                               |
| `src/test/setup.ts`             | ✅ Minimal     | `import '@testing-library/jest-dom'` — ready for Vitest.                                                                                                           |
| `e2e/home.e2e.ts`               | ⚠️ Stale       | Tests expect frontend-only hardcoded data (e.g., "Mukhi Arati", "Rice (Kaimkui)") that does not exist in the DB seed. Will need updating when data source changes. |
| `package.json`                  | ⚠️ Unused deps | `@supabase/supabase-js`, `@supabase/ssr`, `razorpay`, `zod` are installed but no code references them.                                                             |
| `.env.example`                  | ✅ Exists      | Lists all 7 required env vars. No `.env.local` exists yet.                                                                                                         |
| `next.config.ts`                | ❌ Missing     | No Next.js config file. No `images`, `env`, or `experimental` configuration.                                                                                       |
| `tailwind.config.ts`            | ❌ Missing     | No Tailwind config file found (Tailwind 4 may not require one, but confirm).                                                                                       |

### 1.2 Missing Directories / Files

None of the following exist yet:

- `src/lib/supabase/` — no `server.ts` (service_role) or `client.ts` (anon)
- `src/components/` — no UI components at all
- `src/types/` — no TypeScript type definitions
- `src/app/api/` — no API route handlers
- `src/app/checkout/` — no checkout page
- `src/app/order/` — no order confirmation/status page
- `src/lib/validation/` — no Zod schemas
- `src/lib/razorpay.ts` — no Razorpay integration
- `src/lib/i18n/` — no internationalization

### 1.3 Database State (Confirmed from Migration Reports)

The development Supabase project (`zrkyggiovwikicatblml`) is fully migrated:

| Component     | Count                                        | Status                                                                                                        |
| ------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Tables        | 10                                           | ✅ All created, RLS enabled                                                                                   |
| Indexes       | 44                                           | ✅ Including 2 partial unique                                                                                 |
| RLS policies  | 30                                           | ✅ Public read for catalog, no public write                                                                   |
| RPC functions | 3                                            | ✅ `reserve_delivery_slot`, `confirm_reservation`, `cancel_reservation` — SECURITY DEFINER, service_role only |
| Triggers      | 3                                            | ✅ `updated_at` on kits, orders, slot_inventory                                                               |
| Seed data     | 4 kits, 54 items, 3 slots, 100 pincodes      | ✅ All present                                                                                                |
| Test data     | 5 orders, 5 reservations, ~15 inventory rows | ⚠️ Left in DB from Phase 2 reservation tests                                                                  |

### 1.4 Data Inconsistencies (Frontend vs Database)

| Data                | Frontend (hardcoded)                                                                      | Database (seed)                                                                                                                 | Impact                                |
| ------------------- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Kit names           | "Mukhi Arati Kit", "Satyanarayana Vratam Kit", "Ganesh Chaturthi Kit", "Diwali Pooja Kit" | "Daily Puja Kit", "Satyanarayana Puja Kit", "Ganesh Chaturthi Kit", "Diwali Puja Kit"                                           | Different names                       |
| Kit items           | 6-8 items per kit, English-only, includes "Mukhi Arati", "Rice (Kaimkui)", "Rice Flour"   | 10-16 items per kit, trilingual, different items (e.g., "Eco-friendly Ganesha Idol", "Durva Grass", "Panchamritam Ingredients") | Different items, different quantities |
| Prices              | ₹599, ₹899, ₹799, ₹999 (displayed in rupees)                                              | 59900, 89900, 79900, 99900 (stored in paise)                                                                                    | Same values, different units          |
| Pincode 500003 area | "Banjara Hills"                                                                           | "Khairatabad"                                                                                                                   | Different area name                   |
| Pincode 500050 area | (not in frontend array)                                                                   | "Khairatabad"                                                                                                                   | Missing in frontend                   |
| Slot IDs            | String: `'morning'`, `'afternoon'`, `'evening'`                                           | UUID: e.g., `771ad7f2-…`                                                                                                        | Cannot match                          |
| Trilingual content  | English only                                                                              | English + Telugu + Hindi                                                                                                        | Frontend not rendering te/hi columns  |

**Resolution:** The database is the source of truth. All hardcoded frontend data must be replaced with Supabase-backed data. The E2E tests in `e2e/home.e2e.ts` will need updating to match DB data.

---

## 2. Missing Functionality

### 2.1 Complete Functionality Inventory

| #   | Module                                | What Exists                                                           | What Is Missing                                                                                                                                                                                                              |
| --- | ------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Supabase server-side integration      | `@supabase/supabase-js` + `@supabase/ssr` in `package.json`           | `src/lib/supabase/server.ts` (service_role client), `src/lib/supabase/client.ts` (anon client), env var wiring                                                                                                               |
| 2   | Catalog retrieval                     | Hardcoded data in `page.tsx` and `kits/[slug]/page.tsx`               | API route `GET /api/catalog/kits`, `GET /api/catalog/kits/[slug]` querying Supabase with anon key (public read via RLS)                                                                                                      |
| 3   | Pincode serviceability                | Hardcoded array in `src/lib/delivery/pincode.ts`                      | API route `GET /api/delivery/pincodes?pincode=XXXXXX` querying `delivery_pincodes` via Supabase                                                                                                                              |
| 4   | Delivery slot availability            | Hardcoded slots in `src/lib/delivery/slots.ts`                        | API route `GET /api/delivery/slots?date=YYYY-MM-DD` querying `delivery_slots` + `delivery_slot_inventory` via service_role                                                                                                   |
| 5   | Guest checkout                        | Nothing                                                               | `POST /api/orders` API route with Zod-validated input (name, phone, email, address, pincode, date, slot, kit selection)                                                                                                      |
| 6   | Order creation                        | `generateOrderNumber()` utility exists                                | Server-side logic: create `orders` row + `order_items` rows (with kit content snapshot) in a single Supabase transaction via service_role                                                                                    |
| 7   | Atomic reservation                    | 3 RPCs exist and are tested (10/10 scenarios passed)                  | Server-side call to `reserve_delivery_slot()` RPC after order creation; link `reservation_id` to order                                                                                                                       |
| 8   | Razorpay order creation               | `razorpay` SDK in `package.json`                                      | `POST /api/payment/create-razorpay-order` — server-side Razorpay order creation, return `razorpay_order_id` + `razorpay_payment_id` to client                                                                                |
| 9   | Payment signature verification        | Nothing                                                               | `POST /api/payment/verify` — verify `razorpay_order_id`, `razorpay_payment_id`, `razorpay_signature` using HMAC-SHA256 with `RAZORPAY_KEY_SECRET`                                                                            |
| 10  | Razorpay webhook handling             | `payment_webhook_events` table exists with unique `razorpay_event_id` | `POST /api/webhooks/razorpay` — signature verification, idempotent processing, confirm/cancel reservation, update order status                                                                                               |
| 11  | Order confirmation & failure handling | Nothing                                                               | Server-side logic: on payment success → `confirm_reservation()` + update `orders.payment_status` + `order_status`; on failure → `cancel_reservation()` + update `orders.payment_status`; on reservation expiry → auto-cancel |

### 2.2 Frontend Gaps (Out of Scope for Phase 3 Backend, but Noted)

- No checkout page (`/checkout`) — links from kit detail pages are dead
- No order confirmation page (`/order/[orderNumber]`)
- No language switching (DB stores trilingual data, frontend renders English only)
- No cart or quantity selector
- No loading, empty, error, or success states on any page

---

## 3. Proposed API Endpoints

### 3.1 Endpoint Summary

| #   | Method | Path                                 | Auth                        | Purpose                                                |
| --- | ------ | ------------------------------------ | --------------------------- | ------------------------------------------------------ |
| 1   | `GET`  | `/api/catalog/kits`                  | Public (anon key)           | List all active kits with items, trilingual            |
| 2   | `GET`  | `/api/catalog/kits/[slug]`           | Public (anon key)           | Single kit by slug with items, trilingual              |
| 3   | `GET`  | `/api/delivery/pincodes`             | Public (anon key)           | Check pincode serviceability + area name + fee         |
| 4   | `GET`  | `/api/delivery/slots`                | Public (anon key)           | List active slots with availability for a date         |
| 5   | `POST` | `/api/orders`                        | Guest (no auth)             | Create order + reserve delivery slot                   |
| 6   | `POST` | `/api/payment/create-razorpay-order` | Guest (no auth)             | Create Razorpay order for a Poojastore order           |
| 7   | `POST` | `/api/payment/verify`                | Guest (no auth)             | Verify client-side payment signature                   |
| 8   | `POST` | `/api/webhooks/razorpay`             | Webhook (signature)         | Razorpay webhook: idempotent payment event processing  |
| 9   | `GET`  | `/api/orders/[orderNumber]`          | Guest (order number lookup) | Check order status (by order number only, no PII leak) |

### 3.2 Endpoint Details

#### `GET /api/catalog/kits`

- **Request:** `?language=en|te|hi` (default `en`)
- **Response (200):**
  ```json
  {
    "kits": [
      {
        "slug": "daily-puja",
        "name": "Daily Puja Kit",
        "description": "Complete kit for daily worship...",
        "occasion": "Daily Puja",
        "pricePaise": 59900,
        "items": [{ "name": "Ghee", "quantity": 1, "unit": "Bottle", "sortOrder": 1 }]
      }
    ]
  }
  ```
- **Error (500):** `{ "error": "Failed to fetch catalog" }`
- **Implementation:** Supabase anon client → `pooja_kits` where `is_active = true`, nested `kit_items`. RLS enforces public read.

#### `GET /api/catalog/kits/[slug]`

- **Request:** `/api/catalog/kits/daily-puja?language=en`
- **Response (200):** Single kit object (same shape as array item above)
- **Response (404):** `{ "error": "Kit not found" }`
- **Implementation:** Supabase anon client → `pooja_kits` where `slug = ?slug AND is_active = true`, nested `kit_items`.

#### `GET /api/delivery/pincodes`

- **Request:** `?pincode=500001&language=en`
- **Response (200):**
  ```json
  {
    "serviceable": true,
    "areaName": "Secunderabad",
    "deliveryFeePaise": 0
  }
  ```
- **Response (200, not serviceable):**
  ```json
  { "serviceable": false, "areaName": null, "deliveryFeePaise": 0 }
  ```
- **Response (400, invalid pincode):** `{ "error": "Invalid pincode" }`
- **Implementation:** Supabase anon client → `delivery_pincodes` where `pincode = ? AND is_serviceable = true`. RLS enforces public read of serviceable rows.

#### `GET /api/delivery/slots`

- **Request:** `?date=2026-12-01&language=en` (date = delivery date)
- **Response (200):**
  ```json
  {
    "date": "2026-12-01",
    "cutoffTime": "14:00:00",
    "sameDayEligible": true,
    "slots": [
      {
        "id": "771ad7f2-…",
        "name": "Morning",
        "startTime": "09:00:00",
        "endTime": "12:00:00",
        "available": true,
        "availableCount": 18
      }
    ]
  }
  ```
- **Response (400, past date or > 7 days ahead):** `{ "error": "Invalid delivery date" }`
- **Implementation:** Supabase service_role client → `delivery_slots` where `is_active = true AND start_date <= ?date` (slots are daily, no date column — availability computed from `delivery_slot_inventory`). Query `delivery_slot_inventory` for `delivery_slot_id` + `delivery_date` to get `capacity - booked_count`. Cutoff logic: if `date = today` and current IST time > 14:00, `sameDayEligible = false`.

#### `POST /api/orders`

- **Request body:**
  ```json
  {
    "customer": {
      "name": "Ravi Kumar",
      "phone": "+919848000000",
      "email": "ravi@example.com",
      "language": "en"
    },
    "delivery": {
      "addressLine1": "12-3-456, Road No 10",
      "addressLine2": "Near Park",
      "landmark": "Beside Temple",
      "pincode": "500001",
      "area": "Secunderabad",
      "date": "2026-12-01",
      "slotId": "771ad7f2-…"
    },
    "items": [{ "slug": "daily-puja", "quantity": 1 }],
    "notes": "Ring the bell"
  }
  ```
- **Response (201):**
  ```json
  {
    "orderNumber": "POJ261201A3X9K2",
    "orderId": "uuid-…",
    "razorpayOrderId": null,
    "subtotalPaise": 59900,
    "deliveryFeePaise": 0,
    "totalPaise": 59900,
    "reservationId": "uuid-…"
  }
  ```
- **Response (400, validation):** `{ "error": "…" , "details": { … } }`
- **Response (409, slot full):** `{ "error": "Delivery slot no longer available", "code": "SLOT_UNAVAILABLE" }`
- **Response (500):** `{ "error": "Failed to create order" }`
- **Implementation (server-side, service_role):**
  1. Validate input with Zod schema
  2. Fetch kit data from Supabase (server-side, service_role) — get `price_paise` for each slug
  3. Calculate `subtotal_paise` = Σ(kit_price × quantity). **Server-side price calculation; never trust client prices.**
  4. Fetch `delivery_fee_paise` from `delivery_pincodes`
  5. Calculate `total_paise` = `subtotal_paise` + `delivery_fee_paise`
  6. Generate `order_number` using `generateOrderNumber()`
  7. **Single Supabase transaction (service_role):**
     a. INSERT into `orders` (status: `pending`, payment_status: `pending`)
     b. INSERT into `order_items` for each kit (snapshot kit items as JSONB)
     c. Call RPC `reserve_delivery_slot(order_id, slot_id, date, 30, quantity)`
     d. If RPC returns `success = false`, roll back entire transaction and return 409
  8. Return order number + total + reservation ID

#### `POST /api/payment/create-razorpay-order`

- **Request body:**
  ```json
  { "orderNumber": "POJ261201A3X9K2" }
  ```
- **Response (200):**
  ```json
  {
    "razorpayOrderId": "order_Nx3…",
    "amountPaise": 59900,
    "currency": "INR"
  }
  ```
- **Response (404):** `{ "error": "Order not found" }`
- **Response (409, already paid):** `{ "error": "Order already has a payment", "code": "ALREADY_PAID" }`
- **Implementation:**
  1. Look up order by `order_number` via service_role
  2. Check `payment_status` — if `paid`, return 409
  3. Call Razorpay API: `POST /orders` with `amount` (paise/100 → rupees), `currency: INR`, `receipt: order_number`
  4. Update `orders.razorpay_order_id`
  5. Return Razorpay order ID to client for checkout SDK

#### `POST /api/payment/verify`

- **Request body:**
  ```json
  {
    "orderNumber": "POJ261201A3X9K2",
    "razorpayPaymentId": "pay_Nx4…",
    "razorpayOrderId": "order_Nx3…",
    "razorpaySignature": "abc123…"
  }
  ```
- **Response (200, verified):**
  ```json
  { "verified": true, "orderId": "uuid-…", "orderNumber": "POJ261201A3X9K2" }
  ```
- **Response (400, invalid signature):** `{ "verified": false, "error": "Payment verification failed" }`
- **Implementation:**
  1. Compute HMAC-SHA256(`razorpay_order_id + "|" + razorpay_payment_id`, `RAZORPAY_KEY_SECRET`)
  2. Compare with `razorpay_signature` (timing-safe comparison)
  3. If verified: update `orders.payment_status = 'paid'`, call `confirm_reservation()` RPC
  4. If not verified: return 400. Do NOT update order status (webhook is the authoritative source).
  5. Insert a `payments` row with `status = 'paid'`, `razorpay_payment_id`, `verified_at = NOW()`

#### `POST /api/webhooks/razorpay`

- **Request:** Razorpay webhook JSON body with `X-Razorpay-Signature` header
- **Response (200, processed):** `{ "status": "processed" }`
- **Response (200, duplicate):** `{ "status": "duplicate", "message": "Event already processed" }`
- **Response (400, invalid signature):** `{ "error": "Invalid webhook signature" }`
- **Response (500):** `{ "error": "Webhook processing failed" }`
- **Implementation:**
  1. Verify `X-Razorpay-Signature` = HMAC-SHA256(raw_body, `RAZORPAY_WEBHOOK_SECRET`)
  2. Extract `event_id` from payload
  3. **Idempotency check:** SELECT from `payment_webhook_events` where `razorpay_event_id = ?`. If exists and `processing_status = 'processed'`, return 200 duplicate.
  4. INSERT into `payment_webhook_events` with `processing_status = 'pending'`
  5. On `payment.captured`:
     a. Look up order by `razorpay_order_id` from payload
     b. Update `orders.payment_status = 'paid'`, `order_status = 'confirmed'`
     c. Call `confirm_reservation()` RPC
     d. INSERT/UPDATE `payments` row
     e. Mark `payment_webhook_events.processing_status = 'processed'`
  6. On `payment.failed`:
     a. Look up order by `razorpay_order_id`
     b. Update `orders.payment_status = 'failed'`
     c. Call `cancel_reservation()` RPC (releases capacity exactly once)
     d. Mark `payment_webhook_events.processing_status = 'processed'`
  7. On `payment.refunded`:
     a. Update `orders.payment_status = 'refunded'`
     b. Mark webhook as processed

#### `GET /api/orders/[orderNumber]`

- **Request:** `/api/orders/POJ261201A3X9K2`
- **Response (200):**
  ```json
  {
    "orderNumber": "POJ261201A3X9K2",
    "status": "confirmed",
    "paymentStatus": "paid",
    "deliveryDate": "2026-12-01",
    "slotName": "Morning",
    "totalPaise": 59900,
    "items": [{ "name": "Daily Puja Kit", "quantity": 1 }]
  }
  ```
- **Response (404):** `{ "error": "Order not found" }`
- **Security:** Returns only order-level status, no customer PII (name, phone, address are NOT exposed). Order number is the lookup key; no UUID or customer email is accepted.
- **Implementation:** Supabase service_role → `orders` where `order_number = ?`, joined with `delivery_slots` for slot name, joined with `order_items` for item names.

---

## 4. Request / Response Contracts (Zod Schemas)

All API inputs validated with Zod server-side. No client-provided values are trusted for price, quantity, or status.

### 4.1 Shared Schemas

```typescript
// src/lib/validation/schemas.ts

// Language
export const LanguageSchema = z.enum(['en', 'te', 'hi']);

// Pincode
export const PincodeSchema = z.string().regex(/^\d{6}$/);

// Phone (Indian)
export const PhoneSchema = z.string().regex(/^(\+91)?[6-9]\d{9}$/);

// Email
export const EmailSchema = z.string().email().optional().or(z.literal(''));

// Date (ISO format)
export const DeliveryDateSchema = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
```

### 4.2 `POST /api/orders` Request Schema

```typescript
export const CreateOrderRequestSchema = z.object({
  customer: z.object({
    name: z.string().min(2).max(100),
    phone: PhoneSchema,
    email: EmailSchema,
    language: LanguageSchema.default('en'),
  }),
  delivery: z.object({
    addressLine1: z.string().min(5).max(255),
    addressLine2: z.string().max(255).optional().or(z.literal('')),
    landmark: z.string().max(255).optional().or(z.literal('')),
    pincode: PincodeSchema,
    area: z.string().max(100),
    date: DeliveryDateSchema,
    slotId: z.string().uuid(),
  }),
  items: z
    .array(
      z.object({
        slug: z.string().min(1),
        quantity: z.number().int().min(1).max(10),
      })
    )
    .min(1)
    .max(20),
  notes: z.string().max(500).optional().or(z.literal('')),
});
```

### 4.3 `POST /api/payment/create-razorpay-order` Request Schema

```typescript
export const CreateRazorpayOrderRequestSchema = z.object({
  orderNumber: z.string().regex(/^POJ\d{10}$/),
});
```

### 4.4 `POST /api/payment/verify` Request Schema

```typescript
export const VerifyPaymentRequestSchema = z.object({
  orderNumber: z.string().regex(/^POJ\d{10}$/),
  razorpayPaymentId: z.string().min(1),
  razorpayOrderId: z.string().min(1),
  razorpaySignature: z.string().min(1),
});
```

### 4.5 `POST /api/webhooks/razorpay`

- No Zod schema for body (raw JSON from Razorpay).
- Validate `event_id` exists, `event` is a known type, `payload.entity` matches expected structure.
- Verify `X-Razorpay-Signature` header before processing.

---

## 5. Security Design

### 5.1 Credential Management

| Credential                      | Scope                  | Location                                      |
| ------------------------------- | ---------------------- | --------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Browser + Server       | `.env.local`, exposed to client bundle        |
| `SUPABASE_SERVICE_ROLE_KEY`     | **Server only**        | `.env.local`, never in `NEXT_PUBLIC_*`        |
| `RAZORPAY_KEY_ID`               | Browser (checkout SDK) | `.env.local` as `NEXT_PUBLIC_RAZORPAY_KEY_ID` |
| `RAZORPAY_KEY_SECRET`           | **Server only**        | `.env.local`, HMAC signature verification     |
| `RAZORPAY_WEBHOOK_SECRET`       | **Server only**        | `.env.local`, webhook signature verification  |

**Rule:** `SUPABASE_SERVICE_ROLE_KEY`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` are never sent to the browser. No `NEXT_PUBLIC_` prefix on these.

### 5.2 Supabase Access Model

- **Catalog reads** (kits, items, pincodes, slots): Use **anon key** — RLS policies allow public SELECT on active/serviceable rows. No service_role needed.
- **Order creation, payment, webhooks**: Use **service_role key** — bypasses RLS. All mutations happen server-side only.
- **`delivery_slot_inventory`**: No public read access (RLS `USING (false)`). Slot availability is computed server-side via service_role.
- **RPCs** (`reserve_delivery_slot`, `confirm_reservation`, `cancel_reservation`): `REVOKE ALL FROM PUBLIC`, `GRANT EXECUTE TO service_role` only. Can only be called from server-side code with service_role key.

### 5.3 Price Integrity

- Prices are **never accepted from the client**. The server fetches `price_paise` from `pooja_kits` and calculates totals.
- `delivery_fee_paise` is fetched from `delivery_pincodes` server-side.
- `total_paise` must equal `subtotal_paise + delivery_fee_paise` (enforced by DB CHECK constraint `total_equals_subtotal_plus_delivery`).
- The client receives only the final `total_paise` to pass to Razorpay.

### 5.4 Payment Security

- **Client-side verification:** `POST /api/payment/verify` computes HMAC-SHA256 and compares using `crypto.timingSafeEqual` (not `===`).
- **Webhook verification:** `POST /api/webhooks/razorpay` verifies `X-Razorpay-Signature` = HMAC-SHA256(raw_body, `RAZORPAY_WEBHOOK_SECRET`).
- **Idempotency:** `payment_webhook_events.razorpay_event_id` is UNIQUE. Duplicate webhooks return 200 without re-processing.
- **Reservation safety:** `cancel_reservation()` uses `FOR UPDATE` row locking and checks `status IN ('active', 'pending')` before cancelling. Double-cancel is a no-op (returns `success = false`).
- **No PII in webhooks:** Webhook responses do not echo customer data.

### 5.5 API Security

- **Rate limiting:** Add `next-rate-limit` or Vercel built-in rate limiting on `POST /api/orders` and `POST /api/payment/*` (e.g., 5 requests/minute per IP).
- **No auth for checkout:** Guest checkout is mandatory. No session, no cookies, no JWT. The order number (16-char alphanumeric) is the only lookup key for order status.
- **CORS:** Restrict to `NEXT_PUBLIC_APP_URL` origin only.
- **Input sanitization:** All user-input fields (name, address, notes) are Zod-validated with length limits. No raw SQL — all queries go through Supabase client (parameterized).

### 5.6 Data Exposure

- `GET /api/orders/[orderNumber]` returns order status, delivery date, slot name, items, and total only. **No customer name, phone, email, or address is returned.**
- `payments` and `payment_webhook_events` are never exposed through any API.
- `delivery_reservations` is never exposed through any API.

---

## 6. Implementation Sequence

The sequence is ordered by dependency. Each step can be independently tested.

### Phase 3.1 — Foundation (Day 1)

| Step | Task                                                                                               | Files                           |
| ---- | -------------------------------------------------------------------------------------------------- | ------------------------------- |
| 1.1  | Create `src/lib/supabase/server.ts` — service_role client (for API routes)                         | `src/lib/supabase/server.ts`    |
| 1.2  | Create `src/lib/supabase/client.ts` — anon client (for client components + catalog API)            | `src/lib/supabase/client.ts`    |
| 1.3  | Create `src/types/` — TypeScript interfaces for kits, items, slots, orders, payments               | `src/types/index.ts`            |
| 1.4  | Create `src/lib/validation/schemas.ts` — all Zod schemas                                           | `src/lib/validation/schemas.ts` |
| 1.5  | Create `src/lib/razorpay.ts` — Razorpay SDK init + order creation + signature verification helpers | `src/lib/razorpay.ts`           |
| 1.6  | Create `next.config.ts` — basic config                                                             | `next.config.ts`                |
| 1.7  | Create `.env.local` from `.env.example` with dev values                                            | `.env.local`                    |

**Verification:** `npm run type-check` passes. No runtime errors.

### Phase 3.2 — Catalog & Delivery APIs (Day 2)

| Step | Task                                                                                                     | Files                                      |
| ---- | -------------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| 2.1  | `GET /api/catalog/kits` — list active kits with items (anon client)                                      | `src/app/api/catalog/kits/route.ts`        |
| 2.2  | `GET /api/catalog/kits/[slug]` — single kit by slug (anon client)                                        | `src/app/api/catalog/kits/[slug]/route.ts` |
| 2.3  | `GET /api/delivery/pincodes` — check serviceability (anon client)                                        | `src/app/api/delivery/pincodes/route.ts`   |
| 2.4  | `GET /api/delivery/slots` — list slots with availability (service_role, reads `delivery_slot_inventory`) | `src/app/api/delivery/slots/route.ts`      |
| 2.5  | Update `src/app/page.tsx` to fetch from `GET /api/catalog/kits` instead of hardcoded data                | `src/app/page.tsx`                         |
| 2.6  | Update `src/app/kits/[slug]/page.tsx` to fetch from `GET /api/catalog/kits/[slug]`                       | `src/app/kits/[slug]/page.tsx`             |
| 2.7  | Delete `src/lib/delivery/pincode.ts` and `src/lib/delivery/slots.ts` (replaced by API routes)            | —                                          |
| 2.8  | Update `e2e/home.e2e.ts` to match DB seed data                                                           | `e2e/home.e2e.ts`                          |

**Verification:** `npm run type-check`, `npm run lint`, `npm test`, `npm run test:e2e`. Homepage and kit pages render DB data. Pincodes and slots come from API.

### Phase 3.3 — Order Creation & Reservation (Day 3)

| Step | Task                                                                                                                         | Files                                        |
| ---- | ---------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| 3.1  | `POST /api/orders` — Zod validation + server-side price calc + Supabase transaction (INSERT orders + order_items + call RPC) | `src/app/api/orders/route.ts`                |
| 3.2  | Integration test: create order, verify DB rows, verify reservation, verify slot capacity decremented                         | `src/app/api/orders/__tests__/route.test.ts` |

**Verification:** Unit tests for order creation. Verify `orders`, `order_items`, `delivery_reservations` rows created. Verify slot capacity updated.

### Phase 3.4 — Razorpay Integration (Day 4)

| Step | Task                                                                                                                                               | Files                                                   |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------- |
| 4.1  | `POST /api/payment/create-razorpay-order` — create Razorpay order, store `razorpay_order_id` on Poojastore order                                   | `src/app/api/payment/create-razorpay-order/route.ts`    |
| 4.2  | `POST /api/payment/verify` — HMAC-SHA256 signature verification, update payment status, call `confirm_reservation()`                               | `src/app/api/payment/verify/route.ts`                   |
| 4.3  | `POST /api/webhooks/razorpay` — signature verification, idempotent processing, `payment.captured` / `payment.failed` / `payment.refunded` handlers | `src/app/api/webhooks/razorpay/route.ts`                |
| 4.4  | Unit tests for webhook idempotency, signature verification, reservation confirm/cancel                                                             | `src/app/api/webhooks/razorpay/__tests__/route.test.ts` |

**Verification:** Webhook tests (mock Razorpay payloads). Verify idempotency (duplicate event returns 200 without re-processing). Verify `confirm_reservation` called on `payment.captured`. Verify `cancel_reservation` called on `payment.failed`.

### Phase 3.5 — Order Status & Checkout Page (Day 5)

| Step | Task                                                                                                                            | Files                                       |
| ---- | ------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 5.1  | `GET /api/orders/[orderNumber]` — status lookup by order number only                                                            | `src/app/api/orders/[orderNumber]/route.ts` |
| 5.2  | Create `src/app/checkout/page.tsx` — guest checkout form (name, phone, address, pincode, date, slot, kit selection)             | `src/app/checkout/page.tsx`                 |
| 5.3  | Create `src/app/order/[orderNumber]/page.tsx` — order confirmation / status page                                                | `src/app/order/[orderNumber]/page.tsx`      |
| 5.4  | Wire checkout form → `POST /api/orders` → `POST /api/payment/create-razorpay-order` → Razorpay SDK → `POST /api/payment/verify` | Checkout page + Razorpay SDK integration    |
| 5.5  | Update `layout.tsx` metadata (remove "Create Next App")                                                                         | `src/app/layout.tsx`                        |

**Verification:** Full end-to-end flow in dev: browse kit → checkout → pay (test mode) → order confirmed. `npm run test:e2e` covers the flow.

### Phase 3.6 — Trilingual Support (Day 6, if in scope)

| Step | Task                                                                                        | Files                                 |
| ---- | ------------------------------------------------------------------------------------------- | ------------------------------------- |
| 6.1  | Create `src/lib/i18n/` — language context, `useLanguage()` hook, `t()` translation function | `src/lib/i18n/`                       |
| 6.2  | Add language switcher component to header                                                   | `src/components/LanguageSwitcher.tsx` |
| 6.3  | Update all pages to render `*_en`, `*_te`, `*_hi` columns based on selected language        | Multiple files                        |
| 6.4  | Add UI string translations (button labels, form labels, error messages)                     | `src/lib/i18n/strings/`               |

**Verification:** All pages render in English, Telugu, and Hindi. `npm run test:e2e` with language switching.

---

## 7. Testing Strategy

### 7.1 Unit Tests (Vitest)

| Module           | Test File                                      | Key Scenarios                                            |
| ---------------- | ---------------------------------------------- | -------------------------------------------------------- |
| Zod schemas      | `src/lib/validation/__tests__/schemas.test.ts` | Valid/invalid phone, pincode, email, date, order request |
| Currency utils   | `src/lib/utils/__tests__/currency.test.ts`     | Paise ↔ rupee conversion, edge cases                     |
| Order number     | `src/lib/utils/__tests__/order-number.test.ts` | Format, uniqueness, date embedding                       |
| Razorpay helpers | `src/lib/__tests__/razorpay.test.ts`           | Signature computation, order creation (mock)             |
| Delivery slots   | `src/lib/__tests__/slots.test.ts`              | Cutoff logic, date range validation                      |
| API routes       | `src/app/api/**/__tests__/route.test.ts`       | Mock Supabase + Razorpay, test 200/400/404/409/500 paths |

**Tools:** `vitest`, `@testing-library/jest-dom`, `msw` for API mocking.

### 7.2 Integration Tests (Vitest + Supabase)

| Test                       | Scenario                                                                                                                   |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Order creation             | Create order → verify `orders`, `order_items`, `delivery_reservations` rows in DB → verify slot `booked_count` incremented |
| Order creation (slot full) | Fill slot to capacity → attempt order → expect 409 → verify no rows created                                                |
| Razorpay order creation    | Create order → call `create-razorpay-order` → verify `razorpay_order_id` stored                                            |
| Payment verification       | Valid signature → verify `payment_status = 'paid'` → verify `confirm_reservation` called                                   |
| Webhook: payment.captured  | Simulate webhook → verify idempotent (send same event twice) → verify `order_status = 'confirmed'`                         |
| Webhook: payment.failed    | Simulate webhook → verify `cancel_reservation` called → verify `booked_count` decremented                                  |

**Setup:** Use Supabase dev project. Clean test data between runs.

### 7.3 E2E Tests (Playwright)

| Test          | Scenario                                                                             |
| ------------- | ------------------------------------------------------------------------------------ |
| Homepage      | Kit cards render with DB data (names, prices, items). Language switcher present.     |
| Kit detail    | `/kits/daily-puja` renders correct items from DB. "Buy Now" links to `/checkout`.    |
| Pincode check | Enter 500001 → shows "Secunderabad" (DB name, not old "Banjara Hills").              |
| Checkout flow | Fill form → select slot → submit → verify order created, Razorpay opens (test mode). |
| Order status  | `/order/POJ…` shows correct status.                                                  |
| Responsive    | Mobile / tablet / desktop breakpoints (existing Playwright projects).                |

### 7.4 Quality Gates (per CLAUDE.md)

After each implementation phase:

1. `npx tsc --noEmit` — zero errors
2. `npm run lint` — zero errors
3. `npm test` — all Vitest tests pass
4. `npm run test:e2e` — all Playwright tests pass
5. No failures suppressed or skipped

---

## 8. Dependencies and Risks

### 8.1 External Dependencies

| Dependency                                  | Status                                | Risk                                                                                                                                                                   |
| ------------------------------------------- | ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Supabase dev project `zrkyggiovwikicatblml` | Migrated, seeded, RLS + RPCs verified | Low — stable. Need `.env.local` with correct URLs/keys.                                                                                                                |
| Razorpay test account                       | Not configured yet                    | **Medium** — Need test-mode `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, `RAZORPAY_WEBHOOK_SECRET` before Phase 3.4. Without these, payment integration cannot be tested. |
| Vercel                                      | Not connected                         | Low — deployment is post-Phase 3.                                                                                                                                      |
| `razorpay` npm package (v2.9.8)             | Installed                             | Verify API compatibility with current Razorpay endpoints.                                                                                                              |
| `@supabase/ssr` (v0.12.7)                   | Installed                             | Verify compatibility with Next.js 16.                                                                                                                                  |

### 8.2 Data Risks

| Risk                                                   | Mitigation                                                                                                                                                                      |
| ------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Frontend hardcoded data diverges from DB               | Phase 3.2 replaces all hardcoded data with API calls. Old `src/lib/delivery/pincode.ts` and `slots.ts` are deleted.                                                             |
| E2E tests expect old hardcoded data                    | Update `e2e/home.e2e.ts` in Phase 3.2 step 2.8.                                                                                                                                 |
| Test data from Phase 2 reservation tests remains in DB | Clean up `orders`, `order_items`, `payments`, `delivery_reservations` rows with `TEST-*` order numbers before Phase 3.3 testing. (Requires user approval since it modifies DB.) |
| `delivery_slot_inventory` has rows from Phase 2 tests  | Same as above — clean up before availability tests.                                                                                                                             |

### 8.3 Architectural Risks

| Risk                                                                | Mitigation                                                                                                                                                                                                                                            |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `next.config.ts` missing                                            | Create in Phase 3.1. Tailwind 4 may not need a config file, but Next.js itself benefits from an explicit config.                                                                                                                                      |
| No `src/components/` directory                                      | Create as needed in Phase 3.5 (LanguageSwitcher, KitCard, CheckoutForm, etc.).                                                                                                                                                                        |
| `@supabase/ssr` cookie-based session not needed for anon-only reads | For catalog pages, can use simple `createClient` from `@supabase/supabase-js` with anon key in client components. Service_role client is only used in API route handlers (server-side). No cookie management needed since guest checkout has no auth. |
| Vercel serverless function timeout (10s)                            | Supabase queries are fast (< 500ms). Razorpay API calls are fast. Webhook processing is fast. No risk of timeout.                                                                                                                                     |
| No `src/lib/i18n/` yet                                              | Phase 3.6. All API responses include all 3 languages; client picks the right column. No i18n framework needed — just a language state variable.                                                                                                       |

### 8.4 Security Risks

| Risk                                     | Mitigation                                                                                                                                                                                                        |
| ---------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Service_role key leaked in client bundle | **Never** import `SUPABASE_SERVICE_ROLE_KEY` in any client component or page. Only in `src/app/api/**` route handlers. Add ESLint rule: `no-restricted-imports` for `src/lib/supabase/server.ts` in client files. |
| Client forges payment verification       | `POST /api/payment/verify` computes signature server-side. Client can send any values; verification fails if signature doesn't match. Webhook is the authoritative confirmation path.                             |
| Webhook replay / replay attacks          | `razorpay_event_id` UNIQUE constraint + idempotency check prevents re-processing.                                                                                                                                 |
| Slot overbooking under concurrency       | RPC uses `FOR UPDATE` row locking + `ON CONFLICT DO NOTHING` on inventory creation. Verified in Phase 2 (10/10 scenarios).                                                                                        |
| PII exposure via order lookup            | `GET /api/orders/[orderNumber]` returns only order-level fields. No name, phone, email, or address in response.                                                                                                   |

### 8.5 Known Limitations

- **No account system:** Guest checkout means no order history lookup by customer. The order number is the only key. This is by design.
- **No inventory management:** Kits have no stock tracking. `pooja_kits` has no `stock_quantity` column. If stock management is needed in the future, a migration will be required.
- **No refund handling:** `payments` table has a `refunded` status, but no refund workflow is implemented. Razorpay refund API would be a future phase.
- **No delivery tracking:** `orders` has `order_status` values up to `delivered`, but no courier integration or tracking number field.
- **Razorpay test mode only:** Production Razorpay credentials and webhook configuration are not in scope for Phase 3.

---

## Appendix A — File Creation / Modification Summary

### New Files (17)

| File                                                 | Phase |
| ---------------------------------------------------- | ----- |
| `src/lib/supabase/server.ts`                         | 3.1   |
| `src/lib/supabase/client.ts`                         | 3.1   |
| `src/types/index.ts`                                 | 3.1   |
| `src/lib/validation/schemas.ts`                      | 3.1   |
| `src/lib/razorpay.ts`                                | 3.1   |
| `next.config.ts`                                     | 3.1   |
| `.env.local`                                         | 3.1   |
| `src/app/api/catalog/kits/route.ts`                  | 3.2   |
| `src/app/api/catalog/kits/[slug]/route.ts`           | 3.2   |
| `src/app/api/delivery/pincodes/route.ts`             | 3.2   |
| `src/app/api/delivery/slots/route.ts`                | 3.2   |
| `src/app/api/orders/route.ts`                        | 3.3   |
| `src/app/api/payment/create-razorpay-order/route.ts` | 3.4   |
| `src/app/api/payment/verify/route.ts`                | 3.4   |
| `src/app/api/webhooks/razorpay/route.ts`             | 3.4   |
| `src/app/api/orders/[orderNumber]/route.ts`          | 3.5   |
| `src/app/checkout/page.tsx`                          | 3.5   |
| `src/app/order/[orderNumber]/page.tsx`               | 3.5   |

### Modified Files (5)

| File                           | Change                                | Phase     |
| ------------------------------ | ------------------------------------- | --------- |
| `src/app/page.tsx`             | Replace hardcoded kits with API fetch | 3.2       |
| `src/app/kits/[slug]/page.tsx` | Replace hardcoded kits with API fetch | 3.2       |
| `src/app/layout.tsx`           | Fix metadata, add language context    | 3.5 / 3.6 |
| `e2e/home.e2e.ts`              | Update expected data to match DB      | 3.2       |
| `src/lib/delivery/pincode.ts`  | Delete (replaced by API)              | 3.2       |
| `src/lib/delivery/slots.ts`    | Delete (replaced by API)              | 3.2       |

### Test Files (6+)

| File                                                    | Phase |
| ------------------------------------------------------- | ----- |
| `src/lib/validation/__tests__/schemas.test.ts`          | 3.1   |
| `src/lib/__tests__/razorpay.test.ts`                    | 3.4   |
| `src/app/api/orders/__tests__/route.test.ts`            | 3.3   |
| `src/app/api/webhooks/razorpay/__tests__/route.test.ts` | 3.4   |
| `e2e/checkout.e2e.ts`                                   | 3.5   |
| `e2e/order-status.e2e.ts`                               | 3.5   |

---

## Appendix B — Environment Variables Required

| Variable                        | Value Source                                       | Required By                                           |
| ------------------------------- | -------------------------------------------------- | ----------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Supabase dashboard → Settings → API                | Catalog API routes, client                            |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase dashboard → Settings → API                | Catalog API routes, client                            |
| `SUPABASE_SERVICE_ROLE_KEY`     | Supabase dashboard → Settings → API (secret)       | Order creation, payment, webhook API routes           |
| `NEXT_PUBLIC_RAZORPAY_KEY_ID`   | Razorpay dashboard → API Keys                      | Checkout page (Razorpay SDK)                          |
| `RAZORPAY_KEY_SECRET`           | Razorpay dashboard → API Keys (secret)             | `create-razorpay-order`, `verify`, webhook API routes |
| `RAZORPAY_WEBHOOK_SECRET`       | Razorpay dashboard → Webhooks                      | Webhook API route                                     |
| `NEXT_PUBLIC_APP_URL`           | `http://localhost:3000` (dev) / `https://…` (prod) | CORS, Razorpay return URL                             |
| `NEXT_PUBLIC_DEFAULT_LANGUAGE`  | `en`                                               | i18n default                                          |

---

## Approval Required

This plan is ready for review. **No implementation will begin until explicit approval is received.**

Approval checklist:

- [ ] API endpoint designs approved
- [ ] Zod schema contracts approved
- [ ] Security model approved (anon vs service_role split, price integrity, webhook idempotency)
- [ ] Implementation sequence approved (6 sub-phases over ~6 days)
- [ ] Testing strategy approved
- [ ] Test data cleanup (Phase 2 TEST-* records) approved or deferred
- [ ] Razorpay test credentials available before Phase 3.4
- [ ] Trilingual support in scope for Phase 3 (Phase 3.6) or deferred to Phase 4
