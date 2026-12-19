# PoojaStore — Design System

Source of truth for visual tokens, component usage, and layout identity.
Tailwind CSS 4 (CSS-first, no `tailwind.config.ts`). All tokens live in the
`@theme` block in `src/app/globals.css`; components consume them via utilities.

## 1. Brand: Concept C — Contemporary Traditional

A heritage-ritual shop that still reads modern and trustworthy.

- **Customer site:** ivory base, deep peacock-blue primary, marigold accent,
  temple-red (heritage) for danger/error. Serif (Cormorant Garamond) for
  display + kit names; Inter for everything functional.
- **Admin site:** a separate, functional identity. Dark navy sidebar, neutral
  warm base, Inter throughout. No heritage ornament.

## 2. Color tokens

Defined in `@theme` (`src/app/globals.css`). Available as Tailwind utilities
(e.g. `bg-base`, `text-primary`, `border-accent`).

| Token                 | Value     | Role                                       |
| --------------------- | --------- | ------------------------------------------ |
| `--color-base`        | `#f8f3e9` | Page background (ivory)                    |
| `--color-surface`     | `#efe6d3` | Cards, raised panels                       |
| `--color-primary`     | `#1f4e5f` | Peacock blue — nav, primary buttons, links |
| `--color-primary-600` | `#153a47` | Primary hover / pressed                    |
| `--color-accent`      | `#d98a2b` | Marigold — CTAs, badges, highlights        |
| `--color-accent-600`  | `#b9701f` | Accent hover                               |
| `--color-heritage`    | `#a63a2e` | Temple red — danger / error surface        |
| `--color-ink`         | `#221e1a` | Primary text                               |
| `--color-umber`       | `#6c6156` | Secondary / muted text                     |
| `--color-success`     | `#3f7d4e` | Semantic: success                          |
| `--color-warning`     | `#b9701f` | Semantic: warning                          |
| `--color-error`       | `#a63a2e` | Semantic: error                            |
| `--color-on-primary`  | `#ffffff` | Text/icon on primary                       |
| `--color-on-accent`   | `#1c1512` | Text/icon on accent                        |

Opacity modifiers work on any of these: `bg-primary/10`, `border-accent/30`, etc.

**Admin (separate identity, not on the customer token set):**
sidebar `#0f2530`, content base `#f4f1ea`. Use direct values in admin
components; do not mix customer heritage tokens into the admin shell.

## 3. Typography

| Token            | Value                         |
| ---------------- | ----------------------------- |
| `--font-display` | `'Cormorant Garamond', serif` |
| `--font-sans`    | `'Inter', sans-serif`         |

- Body: `font-sans` (default on `<body>`).
- Headings / kit names / hero: `font-display`.
- Telugu & Hindi content will render in Noto fonts once i18n is wired
  (later phase). No translation content is faked today.

## 4. Spacing, radius, motion

- **Spacing scale (4px base):** `1 .25rem · 2 .5 · 3 .75 · 4 1 · 6 1.5 · 8 2 · 12 3 · 16 4`.
- **Border radius:** `sm 4px · md 8px · lg 12px`.
- **Easing:** `--ease-in-out-pooja: cubic-bezier(0.2, 0.7, 0.2, 1)` — use
  `ease-in-out-pooja` for transitions.

## 5. Layout helpers

- **`container-pooja`** — max-width `1280px`, centered, used for content rows.
- **`skeleton-shimmer`** — animated placeholder surface for loading states.

## 6. Component catalog (`src/components/ui/`)

Import from the per-file module or the `@/components/ui` barrel. **Server
components must import client-only pieces (e.g. `Toast`, `Modal`) directly
from their file, not through the barrel**, because the barrel re-exports a
client-only module.

| Component                                                      | Purpose                  | Notes                                                                                               |
| -------------------------------------------------------------- | ------------------------ | --------------------------------------------------------------------------------------------------- |
| `Button`                                                       | Actions                  | variants `primary\|accent\|ghost\|danger`, sizes `sm\|md\|lg`, `isLoading` shows spinner + disables |
| `Card`, `CardHeader`, `CardTitle`, `CardContent`, `CardFooter` | Surface + sections       | `rounded-lg`, `bg-surface`, subtle shadow + hover lift                                              |
| `Input`                                                        | Labeled field            | `label`, `error`, `helperText`; auto id; `role="alert"` on error                                    |
| `Badge`                                                        | Chips / tags             | variants `neutral\|occasion\|success\|warning\|error\|primary`                                      |
| `Skeleton`                                                     | Loading placeholder      | `width`/`height`, `rounded`                                                                         |
| `Modal`                                                        | Dialog                   | focus trap, Escape to close, restores focus                                                         |
| `Toast` / `useToast`                                           | Ephemeral notifications  | **client-only**; wrap tree in `ToastProvider`                                                       |
| `Tabs`, `TabPanel`                                             | Tabbed / segmented views | `variant: 'tabs' \| 'segmented'`                                                                    |

## 7. Layout shells

### Customer — `src/app/(customer)/layout.tsx` → `CustomerShell`

Route-group wrapper around all customer routes. `CustomerShell` owns language
state and renders:

- `CustomerHeader` — sticky, `border-b-2 border-accent bg-white`; wordmark
  `Pooja`+`Store` (Store in accent); `LanguageSelector` (EN/తె/हि); cart →
  `/cart` with count badge; `Sign in` → `/account/signin`.
- `<main className="flex-1">…</main>`
- `CustomerFooter` — `bg-primary`, 4 columns + bottom bar.

### Admin — `src/app/admin/layout.tsx` → `AdminShell`

Separate tree (not under `(customer)`). `AdminShell` is a `lg` two-column grid:

- `AdminSidebar` — `w-60 bg-[#0f2530]`. Overview is live; the other module
  links are placeholders labelled "Coming in Phase 5" (non-navigating), so no
  broken routes.
- Sticky top bar (`PoojaStore Admin` + global search) over `bg-[#f4f1ea]`
  content.

## 8. Data

- Kits: `src/lib/data/kits.ts` — single source of truth for the 4 curated kits
  (`KITS`, `getKitBySlug`). Homepage, catalogue, and kit detail all read this.
- Currency: `src/lib/utils/currency.ts` — `formatPrice(paise)` for API/DB
  paise values; `formatINR(rupees)` for whole-rupey display.
- Class merge: `src/lib/utils/cn.ts` (no clsx / tailwind-merge dependency).
