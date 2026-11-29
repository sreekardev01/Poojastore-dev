# PoojaStore – Development Workflow

## Overview

This document defines the development process for building PoojaStore, ensuring consistent, high-quality delivery.

---

## 1. Development Principles

### 1.1 Core Rules

- **No fake functionality** - Every button, form, and API must work
- **Server-side validation** - Never trust client-side data
- **Security first** - Secrets only in environment variables, never in code
- **Test before claiming** - Feature is done only when tests pass
- **Incremental delivery** - Small, verifiable steps over big bang

### 1.2 Definition of Done

A feature is complete when:

- [ ] TypeScript compiles without errors
- [ ] ESLint passes
- [ ] Unit tests pass (Vitest)
- [ ] Integration tests pass (Vitest)
- [ ] E2E tests pass (Playwright)
- [ ] Manual verification in browser
- [ ] No console errors
- [ ] Responsive on mobile, tablet, desktop
- [ ] Accessible (keyboard navigation, screen readers)

---

## 2. Branch Strategy

### 2.1 Branches

- `main` - Production-ready code
- `develop` - Integration branch
- `feature/*` - Feature branches from `develop`
- `fix/*` - Bug fixes from `develop` or `main`
- `release/*` - Release preparation from `develop`

### 2.2 Workflow

```
1. Create feature branch from develop
2. Implement in small commits
3. Run quality checks locally
4. Push and create PR to develop
5. CI runs: TypeScript, ESLint, Vitest, Playwright
6. Code review
7. Merge to develop
8. Release branch cut from develop
9. Deploy to staging
10. Merge to main, deploy to production
```

---

## 3. Commit Standards

### 3.1 Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### 3.2 Types

- `feat` - New feature
- `fix` - Bug fix
- `refactor` - Code restructuring
- `test` - Adding tests
- `docs` - Documentation
- `chore` - Maintenance
- `style` - Formatting
- `perf` - Performance

### 3.3 Examples

```
feat(kits): add kit detail page with item list

fix(checkout): validate pincode before enabling delivery slots

refactor(api): extract order creation to service layer

test(delivery): add unit tests for slot eligibility logic
```

---

## 4. Code Quality Gates

### 4.1 Pre-commit (Husky)

```json
{
  "pre-commit": "lint-staged"
}
```

### 4.2 lint-staged Config

```json
{
  "*.{ts,tsx}": ["eslint --fix", "prettier --write"],
  "*.{json,md,css}": ["prettier --write"]
}
```

### 4.3 CI Pipeline (GitHub Actions)

```yaml
name: CI
on: [push, pull_request]
jobs:
  quality:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm run test:unit
      - run: npm run test:integration
      - run: npm run test:e2e
```

---

## 5. Testing Protocol

### 5.1 Test Pyramid

```
         /\
        /  \     E2E (Playwright) - Few, critical paths
       /----\
      /      \   Integration (Vitest) - API routes, services
     /--------\
    /          \  Unit (Vitest) - Many, fast, isolated
```

### 5.2 Running Tests

```bash
# Unit tests
npm run test:unit

# Integration tests
npm run test:integration

# E2E tests
npm run test:e2e

# All tests
npm run test

# Watch mode
npm run test:watch
```

### 5.3 Test Coverage Targets

- Unit: >80% coverage
- Integration: All API routes
- E2E: All critical user flows

---

## 6. Local Development Setup

### 6.1 Prerequisites

- Node.js 20+
- npm 10+
- Git
- Supabase CLI (optional)
- Vercel CLI (optional)

### 6.2 Setup Steps

```bash
# Clone repository
git clone <repo-url>
cd poojastore

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Fill in environment variables
# - Supabase credentials
# - Razorpay credentials
# - App URL

# Run database migrations (if using Supabase CLI)
supabase db push

# Start development server
npm run dev
```

### 6.3 Available Scripts

```json
{
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "typecheck": "tsc --noEmit",
  "lint": "next lint",
  "lint:fix": "next lint --fix",
  "test": "npm run test:unit && npm run test:integration && npm run test:e2e",
  "test:unit": "vitest run --project=unit",
  "test:integration": "vitest run --project=integration",
  "test:e2e": "playwright test",
  "test:watch": "vitest watch",
  "db:push": "supabase db push",
  "db:studio": "supabase studio",
  "format": "prettier --write ."
}
```

---

## 7. Database Workflow

### 7.1 Migrations

- Use Supabase migrations for schema changes
- Name: `YYYYMMDDHHMMSS_description.sql`
- Review SQL before applying
- Test migration on local before pushing

### 7.2 Seed Data

```bash
# Apply seed data
supabase db seed

# Or via SQL
psql -f supabase/seed.sql
```

### 7.3 Type Generation

```bash
# Generate TypeScript types from Supabase
npx supabase gen types typescript --local > src/types/database.ts
```

---

## 8. Feature Implementation Checklist

### 8.1 For Each Feature

- [ ] Analyze requirements
- [ ] Design API contracts (request/response)
- [ ] Create Zod validation schemas
- [ ] Implement database queries
- [ ] Build API routes
- [ ] Build UI components
- [ ] Connect frontend to API
- [ ] Add unit tests
- [ ] Add integration tests
- [ ] Add E2E tests
- [ ] Run all quality checks
- [ ] Manual browser testing
- [ ] Update documentation

### 8.2 API Route Checklist

- [ ] Input validation with Zod
- [ ] Authentication/authorization (if needed)
- [ ] Database operations with error handling
- [ ] Proper HTTP status codes
- [ ] Consistent response format
- [ ] Rate limiting (future)
- [ ] Logging for debugging

### 8.3 UI Component Checklist

- [ ] TypeScript interfaces for props
- [ ] Responsive design (mobile-first)
- [ ] Accessibility (ARIA, keyboard)
- [ ] Loading states
- [ ] Error states
- [ ] Empty states
- [ ] Success states
- [ ] Dark mode support (future)

---

## 9. Debugging & Troubleshooting

### 9.1 Common Issues

#### TypeScript Errors

```bash
# Check specific file
npx tsc --noEmit src/path/to/file.ts

# Full check
npm run typecheck
```

#### ESLint Errors

```bash
# Check and fix
npm run lint:fix

# Check specific file
npx eslint src/path/to/file.ts
```

#### Test Failures

```bash
# Run specific test file
npx vitest run src/path/to/file.test.ts

# Run with UI
npx vitest --ui
```

#### Supabase Issues

```bash
# Check local status
supabase status

# Reset local database
supabase db reset

# View logs
supabase logs
```

### 9.2 Browser Console

- Always check console for errors after changes
- Network tab for failed API calls
- Application tab for localStorage/cookies

---

## 10. Deployment

### 10.1 Vercel Deployment

1. Connect repository to Vercel
2. Configure environment variables
3. Deploy preview on PR
4. Deploy production on merge to main

### 10.2 Environment Variables (Vercel)

```
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY
NEXT_PUBLIC_RAZORPAY_KEY_ID
RAZORPAY_KEY_SECRET
RAZORPAY_WEBHOOK_SECRET
NEXT_PUBLIC_APP_URL
NEXT_PUBLIC_DEFAULT_LANGUAGE
```

### 10.3 Pre-deployment Checklist

- [ ] All tests pass in CI
- [ ] Build succeeds locally
- [ ] Environment variables configured
- [ ] Database migrations applied
- [ ] Webhook URLs updated
- [ ] DNS configured (custom domain)

---

## 11. Monitoring & Maintenance

### 11.1 Post-deployment

- Verify critical flows in production
- Check error tracking (Sentry - future)
- Monitor API latency
- Check payment success rates

### 11.2 Regular Maintenance

- Dependency updates (monthly)
- Security audit (quarterly)
- Database cleanup (archived orders)
- Performance review

---

## 12. Communication

### 12.1 PR Description Template

```markdown
## Summary

Brief description of changes

## Changes

- Item 1
- Item 2

## Testing

- [ ] Unit tests added/pass
- [ ] Integration tests added/pass
- [ ] E2E tests added/pass
- [ ] Manual testing done

## Screenshots (if UI)

[Attach screenshots]

## Checklist

- [ ] TypeScript passes
- [ ] ESLint passes
- [ ] No console errors
- [ ] Responsive tested
```

### 12.2 Issue Template

```markdown
## Description

Clear description of issue

## Steps to Reproduce

1. Step 1
2. Step 2

## Expected Behavior

What should happen

## Actual Behavior

What happens

## Environment

- Browser: [Chrome/Firefox/Safari]
- Device: [Mobile/Tablet/Desktop]
- OS: [iOS/Android/Windows/Mac/Linux]
```

---

## 13. Emergency Procedures

### 13.1 Hotfix Process

1. Create `fix/critical-issue` from `main`
2. Implement minimal fix
3. Test thoroughly
4. PR to `main` with "hotfix" label
5. Deploy immediately
6. Backport to `develop`

### 13.2 Rollback

```bash
# Vercel rollback
vercel rollback <deployment-url>

# Or redeploy previous commit
vercel --prod <previous-commit-sha>
```

---

## 14. Tools & Extensions

### 14.1 Recommended VS Code Extensions

- ESLint
- Prettier
- Tailwind CSS IntelliSense
- TypeScript Vue Plugin (Volar)
- Vitest
- Playwright Test for VS Code
- Supabase

### 14.2 Settings (`.vscode/settings.json`)

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "vitest.enable": true
}
```

---

## 15. Glossary

| Term    | Definition                                          |
| ------- | --------------------------------------------------- |
| Kit     | A curated pooja package with specific items         |
| Slot    | Delivery time window (morning/afternoon/evening)    |
| Pincode | Indian postal code (6 digits)                       |
| Paise   | 1/100 of INR (used for integer pricing)             |
| Webhook | Server-to-server callback (Razorpay payment status) |
| i18n    | Internationalization (multi-language support)       |
| E2E     | End-to-end testing (browser automation)             |
