# next-saas-starter

Production-ready whitelabel SaaS boilerplate.

**Stack:** Next.js 14 · NextAuth v5 · Prisma · MySQL · Stripe · shadcn/ui · Resend

## Quick start

```bash
cp .env.example .env   # fill in your values
npm install
npm run db:push        # sync schema to MySQL
npm run dev
```

## Whitelabel

Edit **`config/brand.ts`** — one file changes the app name, tagline, logo, and pricing plans everywhere.

## Environment variables

| Variable | Where to get it |
|---|---|
| `DATABASE_URL` | Your MySQL host (local or Railway/PlanetScale) |
| `AUTH_SECRET` | `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID/SECRET` | console.cloud.google.com |
| `GITHUB_CLIENT_ID/SECRET` | github.com/settings/applications |
| `STRIPE_SECRET_KEY` | dashboard.stripe.com → Developers → API Keys |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | dashboard.stripe.com → Developers → API Keys |
| `STRIPE_WEBHOOK_SECRET` | `stripe listen --forward-to localhost:3000/api/webhooks/stripe` |
| `STRIPE_PRO_PRICE_ID` | Stripe Dashboard → Products |
| `STRIPE_ENTERPRISE_PRICE_ID` | Stripe Dashboard → Products |
| `RESEND_API_KEY` | resend.com → API Keys |

## Stripe webhook (local dev)

```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

Keep this running alongside `npm run dev`.

## Deploy to Vercel

1. Push to GitHub
2. Import in Vercel
3. Add all environment variables
4. Set production webhook URL in Stripe Dashboard
