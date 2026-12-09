# PoojaStore – Project Specification

## Overview

Production-ready e-commerce website for curated pooja kits in Hyderabad.

---

## 1. Database Schema (Supabase/PostgreSQL)

### 1.1 Core Tables

#### `pooja_kits`

```sql
CREATE TABLE pooja_kits (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,           -- URL-friendly identifier
  name_en TEXT NOT NULL,               -- English name
  name_te TEXT NOT NULL,               -- Telugu name
  name_hi TEXT NOT NULL,               -- Hindi name
  description_en TEXT NOT NULL,        -- English description
  description_te TEXT NOT NULL,        -- Telugu description
  description_hi TEXT NOT NULL,        -- Hindi description
  occasion_en TEXT NOT NULL,           -- Occasion in English
  occasion_te TEXT NOT NULL,           -- Occasion in Telugu
  occasion_hi TEXT NOT NULL,           -- Occasion in Hindi
  price_paise INTEGER NOT NULL,        -- Price in paise (INR * 100)
  image_url TEXT,                      -- Main product image
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### `kit_items`

```sql
CREATE TABLE kit_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  kit_id UUID REFERENCES pooja_kits(id) ON DELETE CASCADE,
  name_en TEXT NOT NULL,
  name_te TEXT NOT NULL,
  name_hi TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_en TEXT NOT NULL,               -- e.g., "pcs", "kg", "ml"
  unit_te TEXT NOT NULL,
  unit_hi TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### `orders`

```sql
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number TEXT UNIQUE NOT NULL,   -- Human-readable order ID
  customer_name TEXT NOT NULL,
  customer_phone TEXT NOT NULL,
  customer_email TEXT,
  delivery_address TEXT NOT NULL,
  delivery_latitude DECIMAL(10, 8),
  delivery_longitude DECIMAL(11, 8),
  delivery_date DATE NOT NULL,
  delivery_slot_id UUID REFERENCES delivery_slots(id),
  subtotal_paise INTEGER NOT NULL,
  delivery_fee_paise INTEGER NOT NULL DEFAULT 0,
  total_paise INTEGER NOT NULL,
  razorpay_order_id TEXT,
  razorpay_payment_id TEXT,
  razorpay_signature TEXT,
  payment_status TEXT NOT NULL DEFAULT 'pending', -- 'pending', 'paid', 'failed', 'refunded'
  order_status TEXT NOT NULL DEFAULT 'confirmed', -- 'confirmed', 'preparing', 'dispatched', 'delivered', 'cancelled'
  language TEXT NOT NULL DEFAULT 'en',  -- 'en', 'te', 'hi'
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### `order_items`

```sql
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  kit_id UUID REFERENCES pooja_kits(id),
  kit_name_en TEXT NOT NULL,
  kit_name_te TEXT NOT NULL,
  kit_name_hi TEXT NOT NULL,
  quantity INTEGER NOT NULL DEFAULT 1,
  price_paise INTEGER NOT NULL,        -- Price per kit at time of order
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

#### `delivery_slots`

```sql
CREATE TABLE delivery_slots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slot_name_en TEXT NOT NULL,          -- e.g., "Morning (9 AM - 12 PM)"
  slot_name_te TEXT NOT NULL,
  slot_name_hi TEXT NOT NULL,
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  cutoff_time TIME NOT NULL DEFAULT '14:00:00', -- 2 PM cutoff for same-day
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0
);
```

#### `delivery_areas` (Hyderabad pincodes)

```sql
CREATE TABLE delivery_areas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pincode TEXT UNIQUE NOT NULL,
  area_name_en TEXT NOT NULL,
  area_name_te TEXT NOT NULL,
  area_name_hi TEXT NOT NULL,
  delivery_fee_paise INTEGER NOT NULL DEFAULT 0,
  is_serviceable BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### 1.2 Indexes

```sql
CREATE INDEX idx_pooja_kits_active ON pooja_kits(is_active) WHERE is_active = true;
CREATE INDEX idx_pooja_kits_slug ON pooja_kits(slug);
CREATE INDEX idx_kit_items_kit_id ON kit_items(kit_id);
CREATE INDEX idx_orders_customer_phone ON orders(customer_phone);
CREATE INDEX idx_orders_delivery_date ON orders(delivery_date);
CREATE INDEX idx_orders_payment_status ON orders(payment_status);
CREATE INDEX idx_delivery_areas_pincode ON delivery_areas(pincode);
```

---

## 2. Application Architecture

### 2.1 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Payments**: Razorpay
- **Deployment**: Vercel
- **Validation**: Zod
- **Testing**: Vitest (unit/integration), Playwright (E2E)

### 2.2 Project Structure

```
src/
├── app/
│   ├── (public)/                    # Public pages
│   │   ├── layout.tsx
│   │   ├── page.tsx                 # Home - Kit listing
│   │   ├── kits/
│   │   │   └── [slug]/
│   │   │       └── page.tsx         # Kit detail page
│   │   ├── checkout/
│   │   │   └── page.tsx             # Checkout page
│   │   ├── order/
│   │   │   └── [orderNumber]/
│   │   │       └── page.tsx         # Order confirmation
│   │   └── api/
│   │       ├── kits/
│   │       │   ├── route.ts         # GET - List kits
│   │       │   └── [slug]/
│   │       │       └── route.ts     # GET - Kit detail
│   │       ├── orders/
│   │       │   └── route.ts         # POST - Create order
│   │       ├── delivery-slots/
│   │       │   └── route.ts         # GET - Available slots for date
│   │       ├── validate-pincode/
│   │       │   └── route.ts         # POST - Check delivery availability
│   │       └── razorpay/
│   │           ├── create-order/
│   │           │   └── route.ts     # POST - Create Razorpay order
│   │           └── webhook/
│   │               └── route.ts     # POST - Razorpay webhook
│   └── (admin)/                     # Admin pages (future)
├── components/
│   ├── ui/                          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Card.tsx
│   │   ├── Modal.tsx
│   │   ├── Toast.tsx
│   │   └── LanguageSwitcher.tsx
│   ├── kits/
│   │   ├── KitCard.tsx
│   │   ├── KitGrid.tsx
│   │   └── KitDetail.tsx
│   ├── checkout/
│   │   ├── CheckoutForm.tsx
│   │   ├── DeliverySlotPicker.tsx
│   │   ├── OrderSummary.tsx
│   │   └── PaymentButton.tsx
│   └── order/
│       └── OrderConfirmation.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts                # Browser client
│   │   └── server.ts                # Server client
│   ├── razorpay.ts                  # Razorpay utilities
│   ├── validation/
│   │   ├── order.ts                 # Zod schemas for orders
│   │   └── checkout.ts              # Zod schemas for checkout
│   ├── i18n/
│   │   ├── index.ts                 # Translations
│   │   └── utils.ts                 # Language helpers
│   ├── delivery/
│   │   ├── slots.ts                 # Delivery slot logic
│   │   └── pincode.ts               # Pincode validation
│   └── utils/
│       ├── currency.ts              # Price formatting
│       ├── order-number.ts          # Order number generation
│       └── date.ts                  # Date formatting
├── hooks/
│   ├── useLanguage.ts
│   ├── useCart.ts
│   └── useDeliverySlots.ts
├── types/
│   ├── database.ts                  # Supabase types
│   ├── kits.ts
│   ├── orders.ts
│   └── checkout.ts
└── middleware.ts                    # Language detection
```

---

## 3. API Routes Specification

### 3.1 GET `/api/kits`

**Response**: `{ kits: PoojaKit[] }`

- Returns all active kits with items
- Sorted by `sort_order`

### 3.2 GET `/api/kits/[slug]`

**Response**: `{ kit: PoojaKitWithItems }`

- Returns single kit with all items and quantities

### 3.3 POST `/api/orders`

**Request Body** (validated with Zod):

```typescript
{
  customerName: string,
  customerPhone: string,
  customerEmail?: string,
  deliveryAddress: string,
  deliveryPincode: string,
  deliveryLatitude?: number,
  deliveryLongitude?: number,
  deliveryDate: string,      // ISO date
  deliverySlotId: string,    // UUID
  kitId: string,             // UUID
  quantity: number,
  language: 'en' | 'te' | 'hi',
  notes?: string
}
```

**Response**: `{ order: Order, razorpayOrderId: string }`

- Creates order with `payment_status: 'pending'`
- Creates Razorpay order server-side
- Returns Razorpay order ID for frontend payment

### 3.4 GET `/api/delivery-slots?date=YYYY-MM-DD`

**Response**: `{ slots: DeliverySlot[] }`

- Returns active slots for given date
- Excludes past slots for today

### 3.5 POST `/api/validate-pincode`

**Request**: `{ pincode: string }`
**Response**: `{ serviceable: boolean, deliveryFee: number, areaName: string }`

### 3.6 POST `/api/razorpay/create-order`

**Request**: `{ amount: number, currency: 'INR', receipt: string }`
**Response**: `{ razorpayOrderId: string }`

### 3.7 POST `/api/razorpay/webhook`

- Verifies Razorpay signature
- Updates order `payment_status` to 'paid'
- Handles payment failures

---

## 4. Frontend Pages

### 4.1 Home Page (`/`)

- Hero section with brand
- Grid of pooja kits
- Language switcher (EN/TE/HI)
- Responsive: mobile (1 col), tablet (2 col), desktop (3-4 col)

### 4.2 Kit Detail Page (`/kits/[slug]`)

- Kit image, name, description (localized)
- Occasion badge
- Price
- Complete item list with quantities and units
- "Add to Cart" / "Buy Now" button
- Language switcher

### 4.3 Checkout Page (`/checkout`)

- Customer details form (name, phone, email, address, pincode)
- Pincode validation with real-time feedback
- Delivery date picker (eligible dates only)
- Delivery slot picker (based on date and 2 PM cutoff)
- Order summary with price breakdown
- Razorpay payment integration
- Language switcher

### 4.4 Order Confirmation (`/order/[orderNumber]`)

- Order details
- Payment status
- Delivery info
- Items list
- Print/share option

---

## 5. Key Business Logic

### 5.1 Delivery Date Eligibility

- Today: Available if before 2 PM cutoff
- Tomorrow onwards: Always available
- Max 7 days in advance
- Exclude Sundays (optional - configurable)

### 5.2 Delivery Slots

- Morning: 9 AM - 12 PM
- Afternoon: 12 PM - 3 PM
- Evening: 3 PM - 6 PM
- Same-day: Only slots after current time + buffer

### 5.3 Hyderabad Pincodes

- Pre-populated with major Hyderabad pincodes
- Delivery fee calculation per area
- Serviceable area validation

### 5.4 Multi-language Support

- URL-based: `/en/`, `/te/`, `/hi/` (or cookie/localStorage)
- All user-facing text localized
- RTL not needed for these languages

### 5.5 Payment Flow

1. User submits checkout form
2. Server creates order + Razorpay order
3. Frontend opens Razorpay checkout
4. On success: Razorpay webhook verifies payment
5. Order status updated to 'paid'
6. Redirect to confirmation page

---

## 6. Testing Strategy

### 6.1 Unit Tests (Vitest)

- Currency formatting
- Date formatting
- Order number generation
- Delivery slot logic
- Pincode validation
- Zod validation schemas
- Language utilities

### 6.2 Integration Tests (Vitest)

- API route handlers
- Database operations
- Razorpay order creation
- Webhook verification

### 6.3 E2E Tests (Playwright)

- Home page loads kits
- Kit detail page shows items
- Checkout form validation
- Pincode validation flow
- Delivery date/slot selection
- Payment flow (test mode)
- Order confirmation page
- Language switching
- Mobile responsiveness

---

## 7. Environment Variables

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Razorpay
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=

# App
NEXT_PUBLIC_APP_URL=
NEXT_PUBLIC_DEFAULT_LANGUAGE=en
```

---

## 8. Implementation Phases

### Phase 1: Foundation (Week 1)

- [ ] Project setup: Next.js, TypeScript, Tailwind, ESLint, Prettier
- [ ] Supabase project setup and database schema
- [ ] TypeScript types from Supabase
- [ ] Basic UI component library
- [ ] i18n setup with translations

### Phase 2: Core Features (Week 2)

- [ ] Kit listing page (home)
- [ ] Kit detail page with items
- [ ] API routes for kits
- [ ] Language switching

### Phase 3: Checkout & Delivery (Week 3)

- [ ] Checkout form with validation
- [ ] Pincode validation API
- [ ] Delivery date/slot logic
- [ ] Delivery slots API

### Phase 4: Payments (Week 4)

- [ ] Razorpay integration
- [ ] Order creation API
- [ ] Webhook handler
- [ ] Payment verification

### Phase 5: Order Management (Week 5)

- [ ] Order confirmation page
- [ ] Order status tracking
- [ ] Email/SMS notifications (future)

### Phase 6: Testing & Polish (Week 6)

- [ ] Unit tests
- [ ] Integration tests
- [ ] E2E tests
- [ ] Accessibility audit
- [ ] Performance optimization
- [ ] Production deployment

---

## 9. Seed Data

### 9.1 Pooja Kits

1. **Daily Puja Kit** (नित्य पूजा किट / దినచర్య పూజా కిట్)
2. **Satyanarayana Puja Kit** (सत्यनारायण पूजा किट / సత్యనారాయణ పూజా కిట్)
3. **Ganesh Chaturthi Kit** (गणेश चतुर्थी किट / వినాయక చవితి కిట్)
4. **Diwali Puja Kit** (दिवाली पूजा किट / దీపావళి పూజా కిట్)
5. **Griha Pravesh Kit** (गृह प्रवेश किट / గ్రహ ప్రవేశ కిట్)
6. **Navratri Puja Kit** (नवरात्रि पूजा किट / నవరాత్రి పూజా కిట్)

Each kit has 15-25 items with specific quantities.

### 9.2 Delivery Slots

1. Morning (9:00 - 12:00)
2. Afternoon (12:00 - 15:00)
3. Evening (15:00 - 18:00)

### 9.3 Hyderabad Pincodes

Major areas: 500001, 500002, 500003, 500004, 500005, 500006, 500007, 500008, 500009, 500010, 500011, 500012, 500013, 500014, 500015, 500016, 500017, 500018, 500019, 500020, 500022, 500024, 500025, 500026, 500027, 500028, 500029, 500030, 500031, 500032, 500033, 500034, 500035, 500036, 500037, 500038, 500039, 500040, 500041, 500042, 500043, 500044, 500045, 500046, 500047, 500048, 500049, 500050, 500051, 500052, 500053, 500054, 500055, 500056, 500057, 500058, 500059, 500060, 500061, 500062, 500063, 500064, 500065, 500066, 500067, 500068, 500069, 500070, 500071, 500072, 500073, 500074, 500075, 500076, 500077, 500078, 500079, 500080, 500081, 500082, 500083, 500084, 500085, 500086, 500087, 500088, 500089, 500090, 500091, 500092, 500093, 500094, 500095, 500096, 500097, 500098, 500099, 500100

---

## 10. Acceptance Criteria

### Functional

- [ ] All 6 pooja kits display with correct items and quantities
- [ ] Language switching works for EN/TE/HI
- [ ] Guest checkout completes without registration
- [ ] Pincode validation works for Hyderabad
- [ ] Delivery dates respect 2 PM cutoff
- [ ] Delivery slots show correctly based on date
- [ ] Razorpay payment completes in test mode
- [ ] Webhook verifies payment server-side
- [ ] Order confirmation shows all details

### Non-Functional

- [ ] TypeScript compiles without errors
- [ ] ESLint passes
- [ ] All unit tests pass
- [ ] All integration tests pass
- [ ] All E2E tests pass
- [ ] Mobile responsive (320px+)
- [ ] Tablet responsive (768px+)
- [ ] Desktop responsive (1024px+)
- [ ] Page load < 3s
- [ ] Accessibility: WCAG 2.1 AA

---

## 11. Security Considerations

- All API routes validate input with Zod
- Razorpay webhook signature verification mandatory
- Service role key only used server-side
- No secrets in frontend code
- HTTPS enforced in production
- CORS configured properly
- Rate limiting on API routes (future)
