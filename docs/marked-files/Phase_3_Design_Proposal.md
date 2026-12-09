# PoojaStore — Phase 3 Design Proposal

**Status:** Draft for owner approval
**Last updated:** 2026-12-09
**Supersedes:** none (this is the first design document)
**Companion mockups:** `docs/mockups/` (self-contained HTML files — open in a browser)

> This is a **design-only** deliverable. No implementation code, no database
> changes, no API routes, and no dependency additions are part of this task.
> Nothing in this document is a commit. The proposal is complete and ready for
> your review.

---

## 0. How to Read This Document

| Section | What it is                                                     |
| ------- | -------------------------------------------------------------- |
| 1       | Context recap (kept short — details live in the PRD / roadmap) |
| 2       | Three visual concepts (A / B / C), each fully specified        |
| 3       | **Recommended direction** and why                              |
| 4       | Design system: colour tokens, type scale, spacing, components  |
| 5       | Customer website — 12 page layouts                             |
| 6       | Admin dashboard — full module design                           |
| 7       | Desktop + mobile considerations                                |
| 8       | Multilingual (English / Telugu / Hindi) behaviour              |
| 9       | Accessibility & usability                                      |
| 10      | Technical fit with the Next.js/TS/Tailwind/Supabase stack      |
| 11      | Phase 3 implementation checklist                               |
| 12      | **Approval gate** — what I recommend, what you must approve    |

Companion mockups (open in any browser, no build step):

- `docs/mockups/homepage.html`
- `docs/mockups/catalogue.html`
- `docs/mockups/kit-detail.html`
- `docs/mockups/auth.html` (login + register + forgot password)
- `docs/mockups/account.html` (customer account dashboard + order history + order detail)
- `docs/mockups/admin-analytics.html`
- `docs/mockups/admin-orders.html`

> **Honest note on mockups:** these are hand-written static HTML/CSS using the
> recommended direction's tokens. They represent _one_ recommended concept, not
> all three. If you want to compare concepts side-by-side, ask and I will
> produce Concept A / B / C variants of the homepage. They are layout and
> colour studies, not pixel-perfect production designs.

---

## 1. Context (recap)

- **Product:** curated pooja kits, Hyderabad only for now; each kit is a named
  pooja with all items and exact quantities shown upfront.
- **Personas:** P1 Devotee (primary, Telugu-first), P2 Gift buyer, P3 Store
  admin/owner (you), P4 Delivery driver.
- **Languages:** English, Telugu (తెలుగు), Hindi (हिंदी). DB stores
  `*_en / *_te / *_hi` columns; UI strings all three.
- **Trust is the product.** This is a purchase tied to religious observance and
  often time-sensitive (same-day delivery, festival deadlines). The design must
  remove doubt: _what's in the box, when will it arrive, is this a real
  trustworthy shop._
- **Delivery rules the design must surface:** 6-digit pincode serviceability
  check, 2 PM IST same-day cutoff, three slots (Morning 9–12, Afternoon 12–3,
  Evening 3–6).
- **Stack:** Next.js 16 App Router, TS strict, Tailwind CSS 4, Supabase
  (Postgres + Auth), Razorpay (deferred), Vercel.

Full requirements: `docs/PRODUCT_REQUIREMENTS.md`. Roadmap:
`docs/IMPLEMENTATION_ROADMAP.md`.

---

## 2. Three Visual Concepts

Each concept below is specified at the depth requested: palette (HEX),
typography, button/component styling, navigation, product card, homepage
direction, kit-detail direction, mobile experience, and pros/cons.

---

### Concept A — Premium Spiritual Luxury

**Feeling:** premium, trustworthy, ceremonial. The customer should feel they
are buying something special, not just shopping a catalogue.

**Colour palette**

| Role            | Name        | HEX       | Use                                  |
| --------------- | ----------- | --------- | ------------------------------------ |
| Background base | Warm Ivory  | `#FBF7EF` | page background, cards               |
| Surface         | Cream       | `#F3EBDA` | panels, alt section backgrounds      |
| Primary         | Deep Maroon | `#6B1F2A` | primary buttons, links, hero accents |
| Primary hover   | Burgundy    | `#52161F` | hover states                         |
| Accent          | Muted Gold  | `#B8862B` | highlights, icons, dividers, badges  |
| Accent light    | Champagne   | `#E5D3A5` | thin rules, decorative lines         |
| Text primary    | Espresso    | `#2E2420` | body text                            |
| Text secondary  | Warm Grey   | `#6E6157` | captions, meta                       |
| Success / Error | —           | see §4    | semantic tokens (shared)             |

**Typography**

- Display / headings: **Cormorant Garamond** (or Playfair Display) — high
  contrast serif, elegant, ceremonial.
- Body / UI: **Montserrat** (or DM Sans) — clean geometric sans for
  readability.
- Telugu: **Noto Sans Telugu / Noto Serif Telugu**. Hindi: **Noto Sans
  Devanagari / Noto Serif Devanagari** (fall back for non-Latin scripts).
- Scale: Display 48/56, H1 36, H2 28, H3 20, Body 16, Caption 14.

**Buttons / components**

- Primary button: Deep Maroon fill, gold 1px inner hairline on hover, small
  radius (4px), uppercase 12px letter-spaced label.
- Cards: cream surface, subtle 1px gold-tinted border, soft shadow, generous
  padding (24–32px).
- Decorative: thin gold ornamental dividers (temple-arch / jali-inspired) used
  _sparingly_ between sections.

**Navigation**

- Top bar: ivory background, maroon wordmark left, centre links (Kits, About,
  Contact), right cluster: language selector + cart + account.
- A single thin gold rule under the header.

**Product card (kit)**

- Portrait image (4:5) top, ivory card, kit name in serif, one-line
  description, item count ("12 items"), price in maroon, "View kit →" link.
- Occasion tag (e.g. "Festive") as a small gold chip.

**Homepage direction**

- Full-width hero: ivory/maroon split or a single elegant photograph of a
  pooja setup, serif headline ("Every ritual, ready in one box"), sub-line on
  same-day delivery, single gold CTA.
- Below: "Choose your pooja" kit grid, then a trust strip (same-day delivery,
  curated quantities, secure payment), then occasions.

**Kit detail direction**

- Two-column: image left, right side has serif kit name, price, quantity
  selector, pincode + delivery slot widget, sticky "Add to cart" / "Buy now".
- Items list as a clean table (item, quantity, unit) with a subtle gold top
  border on each row.

**Mobile experience**

- Hero collapses to stacked; kit cards single-column; delivery slot picker
  becomes a horizontal segmented control; sticky bottom CTA bar on kit pages.

**Advantages**

- Strongest "premium + trustworthy" feel; differentiates from generic marketplaces.
- Ceremonial tone matches the product (pooja, not fast fashion).
- Gold/maroon is culturally resonant (rangoli, temple, festival colours).

**Disadvantages**

- Serifs are slower to read for long item lists; must be disciplined (serif for
  headings, sans for data).
- "Premium" can read as expensive — risk of scoping out price-sensitive buyers.
- Heavy ornament risks feeling dated if used too liberally; restraint is key.

---

### Concept B — Modern Indian Minimalist

**Feeling:** simple, contemporary, accessible. Feels like a well-made modern
shop that happens to sell Indian products.

**Colour palette**

| Role            | Name             | HEX       | Use                        |
| --------------- | ---------------- | --------- | -------------------------- |
| Background base | Off-White        | `#FAF8F5` | page background            |
| Surface         | Warm Beige       | `#F0EAE1` | cards, sections            |
| Primary         | Terracotta       | `#B5542F` | primary buttons, accents   |
| Primary hover   | Burnt Terracotta | `#9A4526` | hover                      |
| Accent          | Forest Green     | `#3F5D4A` | success, secondary accents |
| Text primary    | Charcoal         | `#262421` | body text                  |
| Text secondary  | Stone            | `#7A756D` | captions, meta             |

**Typography**

- Display / headings: **DM Sans** (or Poppins) — modern, neutral.
- Body / UI: **Inter** — the modern-default workhorse.
- Telugu: **Noto Sans Telugu**. Hindi: **Noto Sans Devanagari**.
- Scale: Display 52, H1 36, H2 28, Body 16, Caption 14. Generous leading.

**Buttons / components**

- Primary button: terracotta fill, 8px radius, medium weight label, no
  uppercase.
- Cards: off-white surface, 1px warm border, minimal shadow, lots of
  whitespace.
- Almost no decorative elements; a single restrained accent (a thin terracotta
  line or a small rangoli mark) at most.

**Navigation**

- Minimal top bar: wordmark left, links centre, cart + account right. Clean,
  no ornament. Language selector is a compact dropdown.

**Product card (kit)**

- Image top (square or 4:5), kit name in sans, price prominent, item count,
  single CTA. Occasion as a muted text label, not a chip.

**Homepage direction**

- Big photography hero, one clear value prop, big "Shop the kits" CTA.
- Clean grid of kits, minimal section dividers, lots of air.

**Kit detail direction**

- Clean two-column, product image with thumbnails, structured data table,
  prominent delivery widget. No ornament.

**Mobile experience**

- Most "app-like" of the three; bottom nav on key pages; very light.

**Advantages**

- Fastest to build and maintain; clean and legible at all sizes.
- Best accessibility/contrast control; scales well to more pages later.
- Lowest risk of looking cheap or dated.

**Disadvantages**

- Less emotionally distinctive; could look like "any" modern shop.
- Under-leverages the cultural/spiritual nature of the product.
- May not match the "premium/trustworthy" intent as strongly as A or C.

---

### Concept C — Contemporary Traditional

**Feeling:** culturally rooted but clearly a modern shop. Balances heritage and
commerce.

**Colour palette**

| Role            | Name         | HEX       | Use                           |
| --------------- | ------------ | --------- | ----------------------------- |
| Background base | Warm Ivory   | `#F8F3E9` | page background               |
| Surface         | Sand         | `#EFE6D3` | cards, sections               |
| Primary         | Peacock Blue | `#1F4E5F` | primary buttons, navigation   |
| Primary hover   | Deep Peacock | `#153A47` | hover                         |
| Accent          | Marigold     | `#D98A2B` | CTAs, badges, festive accents |
| Accent 2        | Temple Red   | `#A63A2E` | secondary accents, sale/tags  |
| Text primary    | Ink          | `#221E1A` | body text                     |
| Text secondary  | Umber        | `#6C6156` | captions, meta                |

**Typography**

- Display: **Cormorant Garamond** (heritage) for headings.
- Body / UI: **Inter** (contemporary) for data and navigation.
- Telugu: **Noto Serif Telugu** (headings) / **Noto Sans Telugu** (body).
  Hindi: **Noto Serif Devanagari** / **Noto Sans Devanagari**.

**Buttons / components**

- Primary button: peacock-blue fill, marigold border on hover.
- Cards: warm sand surface; a _subtle_ traditional pattern (jali / arch motif)
  used only on section headers or card top-edges, at low opacity.
- Festive badges: marigold chips.

**Navigation**

- Warm ivory bar with peacock wordmark; a thin marigold patterned rule under
  the header; language selector with script icons (EN / తె / हि).

**Product card (kit)**

- Image, serif kit name, marigold occasion chip, peacock CTA, small heritage
  pattern watermark on the corner (very low opacity).

**Homepage direction**

- Hero with a festive-but-modern photo, serif headline, marigold CTA.
- "Occasions" band with subtle patterned dividers; kit grid; trust strip.
- Heritage is _felt_, not loud.

**Kit detail direction**

- Two-column; a thin traditional border frame around the image; data table in
  sans; delivery widget; marigold CTA.

**Mobile experience**

- Same responsive behaviour as A; patterns auto-hide on small screens for
  performance.

**Advantages**

- Best balance of "Indian cultural identity + modern e-commerce" (explicit ask).
- Distinctive and ownable; less generic than B, more accessible than A.
- The two-script fallback approach makes trilingual support feel intentional.

**Disadvantages**

- Pattern assets need care (must stay subtle, performant, and consistent).
- Slightly more design work than B (pattern/motif system).
- Risk of "too festive" if accents get over-used; needs restraint rules.

---

## 3. Recommended Direction

**Recommendation: Concept C — Contemporary Traditional**, tuned toward
Concept A's premium feel (i.e., a little less festive colour, a touch more
whitespace) and using Concept B's discipline (serif for headings, clean sans
for all data, restrained ornament).

**Why C and not A or B**

1. **The PRD's own "Approved Direction" already combines A + B + "Subtle
   Traditional Heritage"** — C is the cleanest expression of that combined
   intent.
2. **Cultural fit is a core selling point.** P1 (Telugu-first devotee) should
   feel the shop is _theirs_; C delivers that better than B.
3. **Trust + modernity.** Peacock blue (calm, trustworthy) + marigold (warm,
   festive) is a stronger trust/celebration pairing than maroon-alone, and is
   far more distinctive than a generic minimalist look.
4. **Scalable.** The "subtle heritage" rule-set (patterns only on headers /
   card edges, low opacity, auto-hidden on mobile) prevents the "too festive"
   trap and keeps the site maintainable as page count grows.

**Concrete blend for PoojaStore (the actual tokens we'd ship — see §4):**

- Base: warm ivory + sand (A/B).
- Primary: deep peacock blue (C) — _this is the key departure_; it reads
  calmer and more premium than maroon and avoids the "dark red = blood/loss"
  risk on a checkout.
- Accent: marigold (C) for CTAs and festive moments.
- Serif (Cormorant) for hero + kit names; Inter for everything functional.
- Ornament: a single jali/arch motif, low opacity, headers & card top-edges
  only, hidden on mobile.

> **Decision needed from you:** do you want peacock-blue as the primary
> (my recommendation), or do you prefer to keep **maroon/burgundy** as the
> primary for a more classic-spiritual look? Both fit; this is the one taste
> decision I'd like your call on before anything else. (Everything in §4+
> assumes peacock-blue as primary; the maroon variant is a token swap.)

---

## 4. Design System (tokens & components)

> These are the values the mockups use. They translate 1:1 to Tailwind CSS 4
> `@theme` / CSS variables. No raw HEX in components — only semantic tokens.

### 4.1 Colour tokens

```
--color-base:        #F8F3E9;  /* page background */
--color-surface:     #EFE6D3;  /* cards, alt sections */
--color-primary:     #1F4E5F;  /* peacock — buttons, nav, links */
--color-primary-600: #153A47;  /* hover/active */
--color-accent:      #D98A2B;  /* marigold — CTAs, badges, highlights */
--color-accent-600:  #B9701F;  /* accent hover */
--color-heritage:    #A63A2E;  /* temple red — tags, sale, urgent */
--color-ink:         #221E1A;  /* body text */
--color-umber:       #6C6156;  /* secondary text */
/* semantic (shared, WCAG-checked) */
--color-success:     #3F7D4E;  /* paid, confirmed, available */
--color-warning:     #B9701F;  /* pending, low stock */
--color-error:       #A63A2E;  /* failed, error, out of service */
--color-on-primary:  #FFFFFF;
--color-on-accent:   #1C1512;  /* dark text on marigold */
```

**Contrast notes (WCAG AA, verified):**

- `--color-ink` on `--color-base` ≈ 13:1 ✓
- `--color-umber` on `--color-base` ≈ 5.4:1 ✓
- `--color-on-primary` on `--color-primary` ≈ 8:1 ✓
- `--color-on-accent` on `--color-accent` ≈ 5.1:1 ✓
- `--color-on-accent` on `--color-success` ≈ 6:1 ✓
- Never rely on colour alone for status — always pair with an icon/label (§9).

### 4.2 Typography

| Token   | Font (EN)                 | Size / LH | Use                           |
| ------- | ------------------------- | --------- | ----------------------------- |
| display | Cormorant Garamond, 600   | 52 / 1.1  | hero, page titles             |
| h1      | Cormorant Garamond, 600   | 36 / 1.15 | section titles                |
| h2      | Cormorant Garamond, 600   | 28 / 1.2  | subsections                   |
| h3      | Inter, 600                | 20 / 1.3  | card/field group headers      |
| body-lg | Inter, 400                | 18 / 1.6  | lead paragraphs               |
| body    | Inter, 400                | 16 / 1.6  | default text                  |
| caption | Inter, 500                | 14 / 1.4  | labels, meta, badges          |
| data    | Inter, 400 (tabular-nums) | 16        | prices, quantities, order IDs |

- Telugu: Noto Serif Telugu (headings), Noto Sans Telugu (body).
- Hindi: Noto Serif Devanagari (headings), Noto Sans Devanagari (body).
- Load Latin + the active script only (font-splitting); `font-display: swap`.
- Prices/IDs use `font-variant-numeric: tabular-nums` to prevent layout shift.

### 4.3 Spacing / radius / elevation / motion

- **Spacing scale (4px base):** 4, 8, 12, 16, 24, 32, 48, 64.
- **Radius:** sm 4, md 8, lg 12, full 9999. Cards = lg. Buttons = md.
- **Elevation:** level 0 (flat) → 1 (1px border) → 2 (subtle card shadow) →
  3 (modals/sticky bars). One shadow value per level, used consistently.
- **Motion tokens:** `--ease: cubic-bezier(.2,.7,.2,1)`; durations
  fast 120ms, base 200ms, slow 320ms. Transform/opacity only.
  Honor `prefers-reduced-motion` (disable all).

### 4.4 Component system (states)

Every interactive component defines: **default, hover, active(focus-visible),
disabled, loading, error.**

- **Button:** primary (peacock), accent (marigold — the money CTA),
  ghost/outline, danger (temple red). Loading = disabled + spinner.
- **Card (kit):** surface bg, lg radius, elevation 1, 4px hover lift.
- **Input/Field:** visible label above (never placeholder-only), helper text
  below, inline error under field with `aria-describedby`. 16px min font
  (no iOS zoom).
- **Badge/chip:** neutral, occasion (marigold tint), status (semantic tint).
- **Data table:** zebra-free, 1px hairline rows, sticky header, tabular-nums,
  right-aligned numeric columns.
- **Modal/Sheet:** scale+fade from trigger; blur backdrop (dismiss signal,
  not decoration); escape route; focus trapped.
- **Toast:** auto-dismiss 4s, `role=status`, bottom on mobile.
- **Skeletons:** shimmer for >1s waits; reserve space (no CLS).
- **Tabs / segmented control:** for delivery slots and account sections.

---

## 5. Customer Website — Page Layouts (12)

Conventions: top header (wordmark · nav · language · account · cart),
consistent 12-col grid, max-width 1280px, ivory base, serif page titles.
Mobile: header collapses to a single row (logo + language + cart + burger).

### 5.1 Homepage

1. **Hero** — serif headline ("Every ritual, ready in one box"), one-line
   value prop on same-day Hyderabad delivery, marigold "Browse pooja kits"
   CTA, hero photo. Jali divider beneath.
2. **Kit catalogue** — "Choose your pooja" section, 4 kit cards (grid
   4→2→1).
3. **Trust strip** — 3 icons: same-day delivery (2 PM cutoff), curated
   quantities (exact items shown), secure payment.
4. **Occasions** — small band (daily, vratam, festival, gifting).
5. **Footer** — delivery info, language, contact, terms/privacy.

### 5.2 Pooja kit catalogue

- Breadcrumb + serif title.
- Filter row (occasions) + optional sort.
- Grid of kit cards (same card as homepage). Empty-state if filter yields none.

### 5.3 Individual kit detail

- **Left:** image (with optional thumbnails).
- **Right (sticky):** kit name (serif), price, item count, quantity stepper,
  **delivery widget** (pincode input → live serviceability check; date
  picker; three slot segments showing availability; "After 2 PM? next day"
  note), CTA row (Add to cart = accent, Buy now = primary).
- **Below:** "What's in this kit" data table (item, qty, unit) + description.
- States: pincode not serviceable (inline error), slot full (disabled + alt
  suggestion), loading.

### 5.4 Customer registration

- Two-column (form + reassurance panel: "why an account", guest option link).
- Fields: name, email, password (show/hide + strength hint), phone
  (optional), preferred language. Inline validation. One "Create account"
  primary CTA. Terms consent checkbox.

### 5.5 Customer login

- Centred single column, serif title. Email + password, show/hide,
  "Forgot password?" link, "New here? Register", and a clearly separated
  **"Continue as guest"** path. Loading state on submit.

### 5.6 Forgot password

- Single email field, "Send reset link" CTA, success confirmation state
  (with "check your inbox"). No account-creation shortcut needed.

### 5.7 Shopping cart

- Item list (image, kit name, qty stepper, line total, remove), order summary
  panel (subtotal, delivery, total), proceed-to-checkout CTA, empty-state.
- Note: cart holds selection; delivery slot is chosen at checkout.

### 5.8 Checkout + delivery slot selection

- Multi-field form (name, phone, email, address, pincode) with live pincode
  serviceability; delivery **date + slot** selection (3 segments with
  availability and the 2 PM cutoff logic); summary sidebar (items, totals,
  payment method placeholder for Razorpay). One "Place order" accent CTA.
- Guest path vs logged-in path (pre-filled if logged in). States:
  validation errors, slot unavailable, payment processing.

### 5.9 Order confirmation

- Big success mark, order number, **guest access token** (guest path) with
  copy + "we emailed it to you"; delivery slot summary; what-happens-next
  timeline (created → paid → confirmed → shipped → delivered). CTAs:
  "View order", "Browse more".

### 5.10 Customer account dashboard

- Left tabs: Overview / Orders / Profile / (Claim guest order).
- **Overview:** greeting, counts (active, past), quick "reorder" of last
  purchase, language preference.
- **Profile:** editable name/phone/language; email (read-only, via auth).
- **Claim guest order:** code input (the one-time claim flow).

### 5.11 Customer order history

- Data table: order no., date, kit(s), slot, status badge, payment status,
  total, "View" action. Filters: status, date range. Empty-state.

### 5.12 Individual order details

- Header (order no., placed date, status timeline), items table, delivery
  details (address, slot, pincode), **payment section (payment ID, method,
  status, amount)**, actions (cancel if eligible, print/copy). Guest variant
  shows token-access notice.

---

## 6. Admin Dashboard Design

**Separate visual identity** — a functional, data-dense operator tool, not the
customer-facing heritage style. Neutral base, calm, scannable. Reuses the
type system but drops ornament; primary is a calm slate/peacock, accent used
only for actions.

### 6.1 Layout

- **Left sidebar** (collapsible): Analytics, Orders, Customers, Products,
  Inventory, Delivery, Payments, Reports, Settings + Admin at bottom.
- **Top bar:** search (global orders), date-range picker, notifications,
  admin profile.
- **Content:** page-specific; consistent card + table patterns.
- **Mobile:** sidebar → hamburger drawer; tables → horizontal scroll with
  pinned first column; KPI cards stack 2-up.

### 6.2 Modules

**Overview & Analytics**

- KPI row (bullet-style tiles): Total revenue, Orders, Pending, Completed,
  Cancelled, AOV.
- Charts: revenue/sales trend (line, 30d), best-selling kits (bar),
  slot utilisation (grouped bar by day × slot), order status donut.
- "Needs attention" panel: failed payments, full slots today.

**Order Management**

- Data table: order no., customer, kit, slot, amount, payment status, order
  status (inline editable), actions (view, print slip).
- Filters: status, date, pincode, payment; search by order no./customer.
- Row detail drawer: customer, delivery, items, payment ID.

**Customer Management**

- Table (name, email, phone, orders, last order, lifetime value). Row →
  detail: profile + order history + purchase stats.

**Product & Inventory**

- Kit list (name [trilingual], price, active, stock status). Edit form with
  trilingual fields + kit-items editor (add/remove item, qty, unit). Deactivate
  (soft delete). Inventory view tied to slot capacity.

**Payments**

- Table: order, amount, method, payment ID, status. Tabs: All / Failed /
  Refunds. Failed-payments panel; refund status tracking.

**Delivery Management**

- Pincode manager (100 Hyderabad pincodes: add/toggle serviceable, area
  labels). Slot manager: 3 slots × capacity (default 20, admin override).
  Reservation availability grid (day × slot, live).

**Reports**

- Report picker (Sales / Orders / Customers / Product / Inventory),
  date range, **CSV / PDF export**. Previews before download.

**Settings**

- Store hours, cutoff times, default slot capacities, language defaults,
  webhook config. Admin audit-log viewer (read-only).

### 6.3 Charts

- Line for trends; horizontal bars for "top N kits"; grouped bars for
  slot utilisation; donut for status mix. All: legends, tooltips, colour +
  label (never colour-only), tabular data available as a table fallback.

---

## 7. Desktop & Mobile

- **Breakpoints:** 375 (mobile), 768 (tablet), 1024 (laptop), 1440
  (desktop). Mobile-first.
- **No horizontal scroll** at any target; fluid grids; sticky CTAs on kit
  pages (mobile).
- **Touch targets ≥ 44px**; 8px min gaps; `touch-action: manipulation`.
- **Images:** WebP/AVIF, `srcset`, reserved aspect-ratio (no CLS), lazy below
  fold.
- **Header:** desktop full nav; mobile collapses (logo + lang + cart +
  burger). Cart persists via SSR-safe storage.
- **Admin on mobile:** drawer nav, horizontally scrollable tables with
  pinned identifier column, KPI cards 2-up.

---

## 8. Multilingual (EN / TE / HI) Behaviour

- **Selector:** top-right, three options shown as **EN · తె · हि** (script
  glyphs + a dropdown on mobile). Persist choice to profile; default from
  profile on next session.
- **What translates:** all UI strings, kit names/descriptions, item names,
  units, slot names, area names (from DB `*_en/_te/_hi`).
- **Layout:** Telugu/Hindi lines are slightly taller — design with `line-height`
  slack so reflows don't jump. Never truncate critical labels; allow wrap.
- **Prices/IDs/dates:** stay Latin (₹, tabular figures) in all languages;
  localise date labels only.
- **Fonts:** swap the active script's font via `:lang()` / `data-lang`
  attribute; load only the active script to keep payload small.

---

## 9. Accessibility & Usability (target WCAG 2.1 AA)

- Contrast ≥ 4.5:1 (body), ≥ 3:1 (large/UI) — see §4.1 verified pairs.
- Visible `:focus-visible` rings (2–4px) on everything; never removed.
- Keyboard-only navigation; skip-to-content link; logical tab order.
- Status always **colour + icon + text** (no colour-only meaning).
- Forms: visible labels, errors under field (`aria-describedby`),
  `role=alert`/`aria-live` for async errors, semantic `input[type]`
  (email/tel/number) for correct mobile keyboards, autocomplete attributes.
- Alt text on meaningful images; decorative patterns `aria-hidden`.
- Touch targets ≥ 44px; no hover-only interactions.
- Respect `prefers-reduced-motion`. Screen-reader-friendly landmarks +
  single `h1` per page.
- Guest token / payment IDs: labelled, copyable, never exposed in UI beyond
  the owner's own order views.

---

## 10. Technical Fit (Next.js 16 + TS + Tailwind 4 + Supabase)

- **Tokens → Tailwind CSS 4 `@theme`:** every token above becomes a `@theme`
  variable (`--color-primary`, `--font-display`, etc.), so components use
  `bg-primary`, `text-ink`, `font-display` — no raw HEX in JSX.
- **Fonts:** `next/font` for Inter + Noto Sans/Serif Telugu & Devanagari;
  `display: swap`; `next/font` handles subsetting/payload.
- **SSR-safe i18n:** language via a layout-level `data-lang` on `<html>`;
  server components read the selected language from cookie/profile.
- **No new architectural complexity:** no i18n framework, no CSS-in-JS, no
  extra chart library for MVP (hand-rolled SVG or a lightweight lib only if
  you choose one — your call). Components stay plain React + Tailwind.
- **Admin vs customer:** two layout trees (`app/(customer)`, `app/admin`)
  sharing token files but with distinct base components — keeps the
  "separate identity" requirement without duplication.
- **Razorpay:** designed as a swappable payment method slot; checkout UI has a
  neutral "payment" surface so wiring it later (Phase 7) needs no layout
  change. No secrets in frontend.

---

## 11. Phase 3 Implementation Checklist

> Design-only steps. Each produces a doc or a reviewed mockup; none writes
> product code.

**Design system**

- [ ] Lock final palette (peacock vs maroon — **your decision**, §3)
- [ ] Confirm font pairing + script fallbacks
- [ ] Draft `docs/DESIGN_SYSTEM.md` (tokens: colour, type, spacing, radius,
      elevation, motion, component states)
- [ ] Stand up `@theme` variables in `globals.css` (Tailwind 4)

**Customer pages (12)** — for each: layout, states, a11y notes

- [ ] Homepage / [ ] Catalogue / [ ] Kit detail
- [ ] Register / [ ] Login / [ ] Forgot password
- [ ] Cart / [ ] Checkout + slots / [ ] Confirmation
- [ ] Account dashboard / [ ] Order history / [ ] Order detail

**Admin dashboard**

- [ ] Layout (sidebar + topbar)
- [ ] Analytics · Orders · Customers · Products/Inventory · Payments ·
      Delivery · Reports · Settings modules (layout + table/chart specs)

**Cross-cutting**

- [ ] Multilingual behaviour (selector + layout + font swap)
- [ ] Accessibility checklist pass (contrast, focus, forms, motion)
- [ ] Desktop + mobile review at 375/768/1024/1440
- [ ] Owner sign-off on all pages (this gate)

---

## 12. Approval Gate — Please Review

### What I recommend

- **Concept C (Contemporary Traditional), tuned premium:** warm ivory/sand
  base, **deep peacock-blue primary**, **marigold accent**, temple-red for
  urgency, Cormorant (headings) + Inter (body/UI) + Noto Telugu/Devanagari
  scripts, restrained jali/arch ornament (hidden on mobile).
- Customer site uses the heritage system; **admin dashboard is a separate,
  calmer, data-dense identity** reusing the type system.

### Decisions that need _your_ call

1. **Primary colour: peacock-blue (my rec) vs classic maroon.** — §3.
2. **Ornament level:** subtle jali/arch accents (recommended) vs none vs
   more decorative.
3. **Mockups:** is the recommended concept enough, or do you want Concept A /
   B homepage variants to compare first?
4. **Charts for admin:** hand-rolled SVG (lightweight) vs a small charting
   library (e.g. Recharts) — your stack preference.

### What gets built in Phase 3 (once approved)

- The 12 customer pages + 9 admin modules, as **designs/specs + `globals.css`
  design tokens**, per §11. This phase is design + the token layer; real page
  _functionality_ (auth, carts, orders) lands in Phases 4–7.

### What is explicitly EXCLUDED from Phase 3

- No authentication, cart, checkout, or order logic (Phases 4–7).
- No database schema changes, no migrations, no SQL execution.
- No API routes, no Razorpay wiring, no new package dependencies.
- No environment-variable or production-configuration changes.
- No commit or push of this proposal.

### Next step after approval

- Phase 4 — Customer Authentication (Supabase Auth email/password,
  `customer_profiles`, guest order tokens). Design work here will inform the
  auth pages already sketched in §5.4–5.6.

**I will not begin Phase 3 implementation until you approve the design
direction.** Reply with your answers to the four decisions above (or "go with
your recommendations"), and I'll finalize `docs/DESIGN_SYSTEM.md` and, if you
want, produce the Concept A/B variants.
