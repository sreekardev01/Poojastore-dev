# PoojaStore – Project Instructions

You are the senior full-stack engineer responsible for building PoojaStore.

## Project

Production-ready pooja kit e-commerce website for Hyderabad.

## Technology

- Next.js + TypeScript
- Tailwind CSS
- Supabase + PostgreSQL
- Razorpay
- Vercel
- Zod
- Vitest
- Playwright

## Business rules

- Sell curated pooja kits only.
- Every kit represents a named pooja.
- Show all included items and exact quantities.
- Support English, Telugu and Hindi.
- Guest checkout is mandatory.
- Hyderabad delivery with 2 PM same-day cutoff.
- Support eligible delivery dates and slots.
- Razorpay payment integration.

## Engineering rules

- Never implement fake functionality.
- Never expose secrets in frontend code.
- Verify payments server-side.
- Validate all inputs server-side.
- Handle loading, empty, success and error states.
- Maintain responsive layouts.
- Use modular, typed, maintainable code.
- Do not introduce unrequested features.

## Quality requirements

After every feature:

1. Run TypeScript checks.
2. Run ESLint.
3. Run relevant Vitest tests.
4. Run Playwright tests where applicable.
5. Fix failures and retest.
6. Never suppress failures to make builds pass.

## Workflow

1. Analyze before implementing.
2. Maintain an implementation plan.
3. Design database and architecture first.
4. Implement in small phases.
5. Maintain documentation.
6. Report verified results honestly.

## Detailed requirements

Read `docs/PROJECT_SPEC.md` before implementing.
Read `docs/DEVELOPMENT_WORKFLOW.md` for the development process.
