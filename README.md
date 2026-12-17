# The Football Shelf

Next.js App Router storefront using Supabase for Postgres, authentication, and user carts/orders.

## Start the app

1. Install Node.js 22 or newer and run `npm install` in this folder.
2. Copy `.env.example` to `.env.local` and set the Supabase project URL and publishable key from your Supabase project's API settings.
3. In Supabase SQL Editor, paste and run [`supabase/schema.sql`](supabase/schema.sql). It creates the catalog, profiles, cart, and order tables, enables row-level security, and seeds all 5 leagues, 26 teams, and 26 jerseys from the supplied MySQL dumps.
4. Run `npm run dev` and open `http://localhost:3000`.

The email/password sign-up, sign-in, forgot-password, and password-reset pages use Supabase Auth. Configure your Supabase Auth URL settings with your local URL (`http://localhost:3000`) and production site URL when deployed. Add `/auth/callback` as an allowed redirect URL.

## Existing accounts

The old MySQL dump stores bcrypt password hashes. Supabase Auth supports importing bcrypt hashes through its Admin API, but the service role key must stay on a trusted machine and must never use a `NEXT_PUBLIC_` environment variable. The import script reads the existing data in `DB/shelf_db_users.sql`, imports names and emails, preserves bcrypt passwords, marks existing emails confirmed, and skips accounts already present by email.

Add `SUPABASE_SERVICE_ROLE_KEY` to your local `.env.local`, then run:

```sh
node --env-file=.env.local scripts/import-legacy-users.mjs
```

Remove the service role key from your local environment after the import. The SQL setup creates `public.profiles`; its trigger links imported accounts to profiles and retains each old numeric user ID as `legacy_user_id`. The SQL Editor cannot safely create Supabase Auth accounts, so user import is intentionally a separate Admin API step.

## App routes

- `/` Home and featured jerseys
- `/collections/men`, `/collections/women`, `/collections/kids` Collection pages
- `/jerseys/[id]` Jersey details
- `/login`, `/signup`, `/forgot-password`, `/reset-password` Authentication
- `/cart`, `/checkout`, `/account` Cart and order requests
- `/about`, `/contact`, `/policies/shipping`, `/policies/returns`, `/policies/terms` Store information

Checkout currently submits a pending order request and stores its delivery details. It does not charge a payment method. Connect a payment provider before accepting live payments.

## Useful commands

```sh
npm run dev
npm run build
npm start
```

The retained MySQL dumps under `DB/` are inputs for the migration scripts. `scripts/generate-schema.mjs` regenerates `supabase/schema.sql` from the league, team, and jersey data; `scripts/import-legacy-users.mjs` reads the legacy users dump.
