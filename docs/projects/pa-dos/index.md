---
title: "PA DOS Auto-Filing System"
updated: "May 25, 2026"
type: project
status: in-progress
---

# PA DOS Auto-Filing System

## Overview
Automated annual report filings triggered by Stripe payments. Customer submits form on Readdy site, pays via Stripe, Playwright bot files the report on PA DOS website, extracts receipt, updates Supabase, emails customer via Resend.

## Architecture

```
Readdy Form → Stripe Payment → Webhook → Supabase
  ↓
Vercel Cron → Playwright Bot → PA DOS Website
  ↓
Receipt Extracted → DB Updated → Resend Email to Customer
```

## Tech Stack
- **Frontend:** Readdy.ai form (existing)
- **Backend:** Next.js 14 App Router on Vercel
- **Database:** Supabase (`aylpplunqenhixzxpfhp`)
- **Payments:** Stripe (webhook handler)
- **Filing Bot:** Playwright (headless Chromium)
- **Email:** Resend API
- **Hosting:** Vercel (`pa-form-handler`)
- **Orchestration:** Hermes Kanban

## Current Status

### Phase 1: Data Bridge ✅
- [x] Readdy form identified and mapped
- [x] Supabase schema updated (entity, county, payment columns)
- [x] Vercel form handler deployed
- [x] Stripe webhook handler drafted
- [x] Resend email dispatch working

### Phase 2: Filing Engine 🔄
- [x] Playwright bot scaffold created
- [x] T4: Entity search logic — DONE
- [ ] T5: Filing wizard navigation — RUNNING
- [ ] T6: Payment injection — QUEUED
- [ ] T7: Receipt extraction + DB update — QUEUED
- [ ] T8: Queue processor cron — QUEUED

### Phase 3: Automation ⬜
- [ ] Cron job scheduling
- [ ] Error handling & retry logic
- [ ] Customer notification pipeline
- [ ] Admin dashboard

## Key URLs
- **PA DOS Portal:** https://corpprocessing.dos.state.pa.us/corp-web/
- **Vercel:** https://pa-form-handler.vercel.app
- **Supabase:** https://supabase.com/dashboard/project/aylpplunqenhixzxpfhp
- **GitHub:** propertyloanwizard-coder/pa-form-handler

## Environment Variables
- `RESEND_API_KEY` — configured
- `STRIPE_SECRET_KEY` — configured
- `STRIPE_WEBHOOK_SECRET` — configured
- `SUPABASE_SERVICE_ROLE_KEY` — configured

## Known Issues
- Playwright Chromium install times out in sandbox (600s+)
- PA DOS site may have WAF/CAPTCHA protections
- Readdy form not persisting to Supabase (workaround: Vercel handler)

---

*Last updated: May 25, 2026*
