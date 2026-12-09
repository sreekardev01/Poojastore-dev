# PoojaStore – Product Requirements Document

**Version:** 1.0
**Last updated:** 2026-11-30
**Supersedes:** Sections of `docs/PROJECT_SPEC.md` where they conflict

---

## 1. Business Objectives

### Primary

Build a premium, trust-first e-commerce experience for Hyderabad's pooja kit market. Customers should be able to browse curated kits, understand exactly what is included, choose a same-day delivery slot, and complete payment — with or without an account.

### Secondary

- Provide the owner with a powerful admin dashboard to manage inventory, orders, customers, and payments in real time
- Support multi-language (English, Telugu, Hindi) to serve Hyderabad's diverse customer base
- Build a foundation that can be extended to new pooja occasions, delivery zones, and payment providers without rework

---

## 2. Target Personas

### P1 – Devotee (Primary Customer)

- **Profile:** Household member in Hyderabad, 25–65 years, plans a specific pooja (Daily Puja, Satyanarayana Vratam, Ganesh Chaturthi, Diwali Puja)
- **Needs:** Knows which pooja to buy; wants a curated kit with all items at the right quantities; wants same-day delivery; comfortable paying via UPI/card
- **Pain points:** Assembling a kit from multiple stores is time-consuming; unclear what quantities are needed; no reliable same-day delivery in Hyderabad for religious items
- **Language:** Telugu primary; comfortable with English

### P2 – Gift Buyer (Secondary Customer)

- **Profile:** Buying a pooja kit for a relative or friend (e.g., new home pooja, festival gift)
- **Needs:** Quick checkout, gift wrapping option (future), reliable delivery to a specific address
- **Pain points:** Doesn't know which kit to buy; needs occasion-based guidance

### P3 – Store Admin / Owner

- **Profile:** PoojaStore owner; manages inventory, delivery logistics, and customer service
- **Needs:** Real-time view of orders, delivery slot utilization, payment status; ability to update kit contents and prices quickly; reports for financial reconciliation
- **Pain points:** Manual order tracking via phone/WhatsApp; no visibility into slot utilization; cannot quickly adjust capacity when a delivery slot is full

### P4 – Delivery Driver (Operational)

- **Profile:** Hyderabad-based delivery personnel
- **Needs:** Daily delivery route list, order details, customer contact info
- **Pain points:** No structured delivery manifest; order details communicated verbally

---

## 3. Core User Workflows

### 3.1 Browsing (Guest or Customer)

1. Land on homepage → see hero + 4 kit cards
2. Click a kit card → kit detail page
3. See all included items with quantities and units
4. See price in paise (displayed as ₹)
5. Select quantity, pincode, delivery date and slot
6. Proceed to checkout

### 3.2 Guest Checkout

1. Fill in name, phone, email, address, pincode
2. Select delivery date and slot
3. Click "Place Order"
4. Server creates order + reservation
5. Payment page (Razorpay, when live)
6. On success: confirmation page with order number and **guest access token**
7. Token URL sent to customer email
8. Customer can access order at `/orders/[token]` without account

### 3.3 Registered Customer Checkout

1. Log in (or register inline at checkout)
2. Same steps as guest, but order is linked to `user_id`
3. No guest token issued
4. Customer views orders at `/account/orders`

### 3.4 Guest Order Claim (Post-Registration)

1. Customer registers an account
2. Goes to `/account/claim` and enters the claim code (delivered with the original order confirmation)
3. Server validates code, links order to `user_id`, revokes guest token
4. Order now appears in account order history
5. One-time claim; cannot be claimed by a second account

### 3.5 Admin Order Management

1. Log in as admin → `/admin`
2. Dashboard shows: today's orders, pending payments, slot utilization
3. Navigate to Orders → filter by date, status, pincode
4. Update order status (pending → confirmed → shipped → delivered)
5. Print delivery slip (PDF)
6. View payment status; initiate refund (future)

### 3.6 Admin Product Management

1. Navigate to Products
2. Create/edit kit: name (trilingual), description (trilingual), price, images, active status
3. Manage kit items: add/remove items, set quantity and unit
4. Deactivate a kit (soft delete) — historical orders retain item snapshot

---

## 4. Functional Requirements

### 4.1 Catalog

| ID    | Requirement                                                                    |
| ----- | ------------------------------------------------------------------------------ |
| FR-01 | Display all active pooja kits on homepage with name, description, price, image |
| FR-02 | Kit detail page shows all included items with name, quantity, and unit         |
| FR-03 | Prices stored in paise (integer), displayed in ₹                               |
| FR-04 | Kits support trilingual display (English, Telugu, Hindi)                       |
| FR-05 | Admin can create, update, and deactivate kits                                  |
| FR-06 | Deactivated kits remain in historical orders (item snapshot)                   |

### 4.2 Delivery

| ID    | Requirement                                                                          |
| ----- | ------------------------------------------------------------------------------------ |
| FR-07 | Customer enters 6-digit pincode; system validates against `delivery_pincodes`        |
| FR-08 | Non-serviceable pincodes show clear error, no checkout possible                      |
| FR-09 | Delivery slots: Morning (9–12), Afternoon (12–3), Evening (3–6)                      |
| FR-10 | Same-day cutoff: 2:00 PM IST (Asia/Kolkata); orders after cutoff → next eligible day |
| FR-11 | Slot capacity: default 20 orders per slot per day; admin can override                |
| FR-12 | Atomic reservation: no overbooking under concurrent load                             |
| FR-13 | Reservation expires after 30 minutes if payment not completed                        |
| FR-14 | Expired reservations automatically release capacity on next reservation attempt      |

### 4.3 Orders

| ID    | Requirement                                                                                                    |
| ----- | -------------------------------------------------------------------------------------------------------------- |
| FR-15 | Guest checkout: no account required; order created with `user_id = NULL`                                       |
| FR-16 | Guest orders accessible via high-entropy token; token expires after 7 days                                     |
| FR-17 | Registered orders linked to `user_id`; accessible via `/account/orders`                                        |
| FR-18 | Guest orders can be claimed after registration via one-time claim code                                         |
| FR-19 | Order status: `created`, `pending_payment`, `paid`, `confirmed`, `shipped`, `delivered`, `cancelled`, `failed` |
| FR-20 | All order state transitions logged in `order_events`                                                           |
| FR-21 | Order total = subtotal + delivery fee (CHECK constraint in DB)                                                 |

### 4.4 Payments

| ID    | Requirement                                                                         |
| ----- | ----------------------------------------------------------------------------------- |
| FR-22 | Razorpay integration (UPI, cards, netbanking, wallet)                               |
| FR-23 | Payment verified server-side via Razorpay signature before state change             |
| FR-24 | Webhook processing is idempotent (`razorpay_event_id UNIQUE`)                       |
| FR-25 | Failed payments: customer can retry; reservation released on final failure          |
| FR-26 | Refunds: admin-initiated; status tracked in `payments.status`                       |
| FR-27 | No payment secrets in frontend code                                                 |
| FR-28 | Razorpay integration is modular; no live credentials exist yet (Phase 7 entry gate) |

### 4.5 Customer Accounts

| ID    | Requirement                                                                      |
| ----- | -------------------------------------------------------------------------------- |
| FR-29 | Register: email + password (Supabase Auth); no mobile OTP                        |
| FR-30 | Login: email + password; session via SSR-safe cookie                             |
| FR-31 | Forgot password: Supabase Auth email recovery                                    |
| FR-32 | Customer profile: name, phone, preferred_language (en/te/hi)                     |
| FR-33 | Order history: all orders where `user_id = current user` or claimed guest orders |
| FR-34 | Guest claim: one-time; code invalidated after claim                              |

### 4.6 Admin Dashboard

| ID    | Requirement                                                                                |
| ----- | ------------------------------------------------------------------------------------------ |
| FR-35 | Admin login: separate admin role; verified server-side                                     |
| FR-36 | Analytics: revenue, order count, popular kits, slot utilization, time-of-day patterns      |
| FR-37 | Products: full CRUD on kits and kit items; trilingual editing                              |
| FR-38 | Orders: list, filter, status update, print delivery slip                                   |
| FR-39 | Customers: list, view profile, order history                                               |
| FR-40 | Payments: view records, refund status, failed payment list                                 |
| FR-41 | Delivery: manage slots, adjust capacity, view reservations                                 |
| FR-42 | Inventory: view slot capacity; release expired/abandoned reservations                      |
| FR-43 | Reports: CSV/PDF export; date-range; revenue by kit/slot/day                               |
| FR-44 | Settings: store hours, cutoff times, default capacities, language defaults, webhook config |
| FR-45 | Admin audit log: all admin mutations logged in `admin_audit_log`                           |
| FR-46 | No admin self-service sign-up; role assigned via controlled process                        |

### 4.7 Multilingual

| ID    | Requirement                                                                        |
| ----- | ---------------------------------------------------------------------------------- |
| FR-47 | All user-facing UI strings in English, Telugu, Hindi                               |
| FR-48 | Database stores trilingual fields (`*_en`, `*_te`, `*_hi`)                         |
| FR-49 | Customer can select preferred language; stored in profile; applied on next session |
| FR-50 | Kit names, descriptions, item names, units, slot names, area names all trilingual  |

### 4.8 Notifications

| ID    | Requirement                                                                         |
| ----- | ----------------------------------------------------------------------------------- |
| FR-51 | Email on: order created, payment received, confirmed, shipped, delivered, cancelled |
| FR-52 | Admin email: failed payment, low inventory alert                                    |
| FR-53 | SMS: deferred (no provider selected)                                                |
| FR-54 | Public order tracking: `/track/[orderNumber]` shows status timeline only (no PII)   |

---

## 5. Non-Functional Requirements

### 5.1 Security

| ID     | Requirement                                                                                           |
| ------ | ----------------------------------------------------------------------------------------------------- |
| NFR-01 | No secrets in frontend code; `SUPABASE_SERVICE_ROLE_KEY` server-only                                  |
| NFR-02 | All inputs validated server-side with Zod                                                             |
| NFR-03 | RLS enforced on all tables; no public write access                                                    |
| NFR-04 | Admin authorization verified server-side; not gated by UI hiding                                      |
| NFR-05 | Guest order tokens: minimum 256 bits entropy, stored hashed, expire after 7 days or 5 access attempts |
| NFR-06 | Razorpay signatures verified before any order state change                                            |
| NFR-07 | Webhook processing idempotent; duplicate events do not double-confirm                                 |
| NFR-08 | Customer/payment records not exposed through public APIs                                              |
| NFR-09 | Database transactions and RPCs for all atomic multi-row operations                                    |
| NFR-10 | No mobile OTP; email/password only                                                                    |

### 5.2 Performance

| ID     | Requirement                                                            |
| ------ | ---------------------------------------------------------------------- |
| NFR-11 | Homepage Lighthouse performance ≥ 80                                   |
| NFR-12 | API p95 response time < 500 ms                                         |
| NFR-13 | Concurrent reservation: no overbooking under 20+ simultaneous requests |
| NFR-14 | Kit detail page: all items rendered in < 1 request (no N+1)            |

### 5.3 Availability

| ID     | Requirement                                                    |
| ------ | -------------------------------------------------------------- |
| NFR-15 | 99.5% monthly uptime target (production)                       |
| NFR-16 | Automatic rollback procedure documented for Vercel deployments |
| NFR-17 | Supabase PITR or manual backup daily                           |

### 5.4 Accessibility

| ID     | Requirement                                             |
| ------ | ------------------------------------------------------- |
| NFR-18 | WCAG 2.1 AA: contrast ratios, focus states, ARIA labels |
| NFR-19 | Keyboard navigation for all interactive elements        |
| NFR-20 | Screen-reader friendly form labels and error messages   |

### 5.5 Compatibility

| ID     | Requirement                                                                |
| ------ | -------------------------------------------------------------------------- |
| NFR-21 | Responsive: mobile-first; tested at 375px, 768px, 1024px, 1440px           |
| NFR-22 | Browsers: latest 2 versions of Chrome, Firefox, Safari, Edge               |
| NFR-23 | Telugu and Hindi fonts: Devanagari script rendering on all target browsers |

---

## 6. Design Direction

### Visual Style (Approved Direction)

The visual identity combines three influences:

1. **Premium Spiritual Luxury**
   - Warm gold palette (#C9A227, #E8C547, #F5E6B8)
   - Deep maroon/burgundy accents (#5C1A1A, #7A2E2E)
   - Serif display typography (e.g., Playfair Display, Cormorant Garamond)
   - Generous whitespace; subtle textural backgrounds

2. **Modern Indian Minimalist**
   - Clean grid layouts; structured hierarchy
   - Muted secondary palette (warm neutrals: #F7F4EF, #EDE8E0)
   - Sans-serif body typography (e.g., Inter, DM Sans)
   - No visual clutter; purposeful decoration only

3. **Subtle Traditional Heritage**
   - Temple architecture motifs used sparingly (header dividers, section backgrounds)
   - Rangoli-inspired geometric patterns as accent elements only
   - Hand-drawn illustration style for kit images (consistent illustration set)
   - No heavy ornamentation; heritage is felt, not dominant

### Page Design Count

Minimum 20 page designs required before Phase 3 implementation begins:

| Category  | Pages                                                                                                  |
| --------- | ------------------------------------------------------------------------------------------------------ |
| Public    | Home, Kit listing, Kit detail, About, Contact, FAQ, Privacy Policy, Terms (8)                          |
| Auth      | Login, Register, Forgot Password (3)                                                                   |
| Customer  | Account, Order history, Order detail, Guest order claim (4)                                            |
| Admin     | Dashboard/Analytics, Products, Orders, Customers, Payments, Delivery, Inventory, Reports, Settings (9) |
| **Total** | **24 pages minimum**                                                                                   |

### Design Tokens (To be documented in `docs/DESIGN_SYSTEM.md`)

- Color palette (primary, secondary, accent, neutral, semantic)
- Typography scale (display, heading, body, caption)
- Spacing scale (4px base)
- Border-radius (consistent across components)
- Elevation/shadow levels
- Component states (default, hover, active, disabled, error, loading)

---

## 7. Database Design Notes

### Existing (Phase 2 – Do Not Modify)

All 6 migrations are applied to the development database. New schema changes are new migration files only.

### Planned Changes

| Phase | Change                                                                                                         |
| ----- | -------------------------------------------------------------------------------------------------------------- |
| 4     | `customer_profiles`, `orders.user_id`, `guest_order_access_tokens`, `guest_order_claims`, revised RLS for auth |
| 5     | `admin_users`, admin RLS policies, `admin_audit_log`, `order_events`                                           |
| 6     | `order_events` (if not created in Phase 5)                                                                     |
| 7     | No new tables (Phase 2 schema is sufficient)                                                                   |
| 8     | `notification_preferences` (future)                                                                            |

### Guest Order Token Design

```
guest_order_access_tokens:
  order_id UUID PK (FK to orders)
  token_hash TEXT NOT NULL UNIQUE    -- SHA-256 of the actual token
  access_count INTEGER NOT NULL DEFAULT 0
  max_attempts INTEGER NOT NULL DEFAULT 5
  expires_at TIMESTAMPTZ NOT NULL    -- created_at + 7 days
  claimed_at TIMESTAMPTZ             -- set when order is claimed
  created_at TIMESTAMPTZ
```

- Token is delivered once (confirmation page + email); not stored in plain text
- Each access increments `access_count`; at `max_attempts` the token is permanently invalidated
- `claimed_at` being non-NULL prevents re-access after claim

---

## 8. Future Expansion (Out of Scope for Current Roadmap)

- Mobile app (React Native or Flutter)
- Gift wrapping and gift message
- Subscription: monthly pooja kit delivery
- New delivery zones beyond Hyderabad (Guntur, Vijayawada, Warangal)
- Vendor/supplier marketplace
- AI-based kit recommendations
- WhatsApp order notifications
- Multi-city launch
- International payment methods
- Dark mode

---

## 9. Success Metrics

| Metric                                | Target (first 3 months post-launch) |
| ------------------------------------- | ----------------------------------- |
| Conversion rate (visit → order)       | ≥ 5%                                |
| Guest → registered account conversion | ≥ 20%                               |
| Same-day delivery fulfillment rate    | ≥ 95%                               |
| Payment success rate                  | ≥ 90%                               |
| Admin dashboard daily active usage    | Owner checks ≥ 3×/day               |
| Customer NPS                          | ≥ 50                                |
| Telugu/Hindi page usage               | ≥ 30% of sessions                   |
