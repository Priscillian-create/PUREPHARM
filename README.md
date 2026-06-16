# PURELA PHARMACY

A modern online pharmacy platform built with Next.js 15 App Router, TypeScript, Tailwind CSS, Prisma, Auth.js, Stripe-ready checkout APIs, and production-minded REST routes.

## Quick Start

```bash
npm install
cp .env.example .env
npm run db:generate
npm run db:push
npm run db:seed
npm run dev
```

Open `http://localhost:3000`.

## Database

The Prisma schema supports PostgreSQL by default. To use MySQL, change the datasource provider in `prisma/schema.prisma` from `postgresql` to `mysql` and update `DATABASE_URL`.

## Included Features

- Customer, pharmacist, delivery rider, admin, and super admin roles.
- Email/password, Google, phone OTP flow placeholders, guest checkout, verification and forgot-password screens.
- Product catalog, pharmacy categories, prescriptions, orders, payments, inventory logs, suppliers, notifications, addresses, reviews, delivery tracking, reminders, wishlist, loyalty, referrals, and live chat data models.
- Admin dashboard, pharmacist dashboard, customer dashboard, storefront, search and filter UI.
- REST APIs for products, search, orders, prescriptions, checkout, OTP, webhooks, and notifications.
- SEO metadata, sitemap, Open Graph data, JSON-LD structured data, and deployment notes.

## Deployment Notes

1. Provision PostgreSQL or MySQL.
2. Set all variables in `.env.example`.
3. Run `npm run db:push && npm run db:seed`.
4. Configure Auth.js OAuth redirect URLs.
5. Configure Stripe, Paystack, and Flutterwave webhook endpoints under `/api/webhooks/*`.
6. Use object storage for prescription uploads in production.
7. Put a CDN/WAF in front of the app and enforce HTTPS.
