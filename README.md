# Gathr — AI Event Operating System for NGO/UN Events

A subscription SaaS where development-sector event organisers get seven AI agents
(Marketing, Finance, Operations, Support, Analytics, Website, Sponsor) plus event
management tools: dashboard, participant roster with QR check-in, budget tracker,
task board, attendee support chat, and post-event reports.

**Monetisation:** free tier (10 agent runs, no card), then Basic $29/mo (100 runs)
and Pro $99/mo (500 runs + Reports). Quotas are enforced server-side before any
AI call. Payments run through Lemon Squeezy (merchant of record — cards, PayPal,
global VAT handled for you).

## Stack

- Next.js (App Router), deployed on Vercel
- Supabase — email/password auth + Postgres (identity, plan, usage only)
- Anthropic API (`claude-sonnet-4-6`), called only from server routes
- Lemon Squeezy — subscriptions; webhook updates the user's plan
- Event data stays client-side (localStorage) with JSON export/import

## Local development

```bash
npm install
cp .env.example .env.local   # fill in the values below
npm run dev
```

## Setup — step by step

### 1. Supabase (free tier is fine)

1. Create a project at [supabase.com](https://supabase.com).
2. In the SQL editor, run `supabase/migrations/0001_init.sql`.
3. Authentication → Providers → Email: enabled by default. (Optionally disable
   "Confirm email" while testing.)
4. Project Settings → API: copy the URL, anon key and service role key into
   `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (server-only — never expose)

### 2. Anthropic

1. Create an API key at [console.anthropic.com](https://console.anthropic.com).
2. Set `ANTHROPIC_API_KEY` in `.env.local`. The key is used only in
   `app/api/agent/route.js` and never reaches the browser.

### 3. Lemon Squeezy (this is how you get paid)

1. Create a store at [lemonsqueezy.com](https://www.lemonsqueezy.com) and
   complete identity/payout verification so payouts reach your bank.
2. Create one product, **Gathr**, with two subscription variants:
   - **Basic** — $29/month
   - **Pro** — $99/month
3. Copy each variant's ID into `LEMONSQUEEZY_VARIANT_BASIC` / `LEMONSQUEEZY_VARIANT_PRO`.
4. For each variant, copy the hosted checkout link (Share → copy link) into
   `NEXT_PUBLIC_LS_CHECKOUT_BASIC` / `NEXT_PUBLIC_LS_CHECKOUT_PRO`.
5. Settings → Webhooks → add a webhook pointing to
   `https://YOUR-DOMAIN/api/webhooks/lemonsqueezy` with events
   `subscription_created`, `subscription_updated`, `subscription_cancelled`,
   `subscription_expired`. Set a signing secret and put it in
   `LEMONSQUEEZY_WEBHOOK_SECRET`.
6. Test with Lemon Squeezy **test mode** first: subscribe with the test card,
   confirm the webhook flips your profile to `basic`/`pro` in Supabase, then
   switch the store to live mode.

The checkout links carry `checkout[custom][user_id]`, so the webhook knows which
account to upgrade. Cancellations and expiries automatically drop the account
back to the free plan.

### 4. Deploy to Vercel

1. Push this repo to GitHub and import it in [vercel.com](https://vercel.com).
2. Add every variable from `.env.example` in Project → Settings → Environment
   Variables.
3. Deploy, then point the Lemon Squeezy webhook at the production URL.
4. Optionally add a custom domain (Vercel → Domains).

## How the paywall works

1. Every `POST /api/agent` call verifies the Supabase session server-side.
2. The profile's `runs_used` is checked against `runs_limit` **before** any
   Anthropic call. Over the limit → HTTP 402 with an upgrade message, and no
   AI cost is incurred.
3. On success, `runs_used` is incremented and the run is written to `usage_log`.
4. Paid plans reset their allowance every 30 days (rolling
   `current_period_start`). The free plan's 10 runs are a one-time allowance.
5. The Reports section requires the Pro plan — enforced server-side, not just
   hidden in the UI.
6. Agent routes are rate-limited to 10 requests/minute per user.

## Security notes

- `ANTHROPIC_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` exist only as server env
  vars; `.env.local` is git-ignored from the first commit.
- Row Level Security is enabled on every table; users can read/update only
  their own rows. Quota accounting uses the service role from server routes.
- The Lemon Squeezy webhook verifies the HMAC-SHA256 signature before touching
  the database.

## Marketing

See [docs/MARKETING.md](docs/MARKETING.md) for the launch plan, positioning,
channel strategy and ready-to-use copy.
