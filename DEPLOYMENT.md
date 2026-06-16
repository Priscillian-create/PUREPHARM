# PURELA PHARMACY Deployment Guide

## Production Stack

- Next.js 15 App Router on Vercel, Render, Fly.io, AWS, Azure, or a Docker host.
- PostgreSQL by default; MySQL is supported by changing Prisma provider and `DATABASE_URL`.
- Object storage for prescriptions and product images.
- Stripe, Paystack, and Flutterwave webhook endpoints.
- SMS provider for phone OTP and order updates.

## Environment

Copy `.env.example` to `.env` locally and configure equivalent variables in production.

Required:

- `DATABASE_URL`
- `AUTH_SECRET`
- `NEXT_PUBLIC_APP_URL`

Optional but production recommended:

- `AUTH_GOOGLE_ID`
- `AUTH_GOOGLE_SECRET`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `PAYSTACK_SECRET_KEY`
- `FLUTTERWAVE_SECRET_KEY`
- `SMS_PROVIDER_API_KEY`

## Database Commands

```bash
npm run db:generate
npm run db:push
npm run db:seed
```

For migration-based production releases, replace `db:push` with Prisma migrations:

```bash
npx prisma migrate dev --name init
npx prisma migrate deploy
```

## Security Checklist

- Enforce HTTPS and secure cookies.
- Store uploaded prescriptions in private object storage.
- Validate file type, size, and malware scan uploads before pharmacist access.
- Add a Redis-backed rate limiter for auth, OTP, prescription uploads, checkout, and webhooks.
- Verify webhook signatures for Stripe, Paystack, and Flutterwave.
- Restrict admin and pharmacist routes with role-based access control.
- Keep audit logs for prescription decisions and inventory changes.

## Launch Checklist

- Seed base categories and verified products.
- Configure OAuth redirect URLs.
- Configure payment provider webhooks:
  - `/api/webhooks/stripe`
  - `/api/webhooks/paystack`
  - `/api/webhooks/flutterwave`
- Run `npm run typecheck` and `npm run build`.
- Smoke-test mobile, tablet, and desktop breakpoints.
