# The Football Shelf

Next.js App Router storefront using Supabase for Postgres, authentication, and user carts/orders.

## Start the app

1. Install Node.js 22.x and run `npm install` in this folder.
2. Copy `.env.example` to `.env.local` and set the Supabase project URL and publishable key from your Supabase project's API settings.
3. In Supabase SQL Editor, paste and run [`supabase/schema.sql`](supabase/schema.sql). It creates the catalog, profiles, cart, and order tables, enables row-level security, and seeds all 5 leagues, 26 teams, and 26 jerseys from the supplied MySQL dumps.
4. Run `npm run dev` and open `http://localhost:3000`.

The email/password sign-up, sign-in, forgot-password, and password-reset pages use Supabase Auth. Configure your Supabase Auth URL settings with your local URL (`http://localhost:3000`) and production site URL when deployed. Add `/auth/callback` as an allowed redirect URL.

## Deploy to Vercel

1. Push this repository to GitHub and import it into Vercel. Vercel detects Next.js automatically; keep the project root as the repository root and use the default install, build (`npm run build`), and output settings.
2. In Vercel Project Settings > Environment Variables, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for Production, Preview, and Development as needed. Get both values from the Supabase project API settings. Do not add `SUPABASE_SERVICE_ROLE_KEY` to Vercel; it is only for the trusted-machine legacy user import script.
3. Deploy once to get the Vercel URL. In Supabase Authentication > URL Configuration, set the Site URL to your production domain, then add `http://localhost:3000/**`, `https://*-<your-team>.vercel.app/**`, and your production domain's `/auth/callback` route to the Redirect URLs allow list. Replace `<your-team>` with the Vercel account or team slug. Add any custom production domain you connect as well.
4. Redeploy after setting the Vercel environment variables. Test sign-up confirmation and password reset from the production domain; the callback route is `/auth/callback`.

The project pins the Vercel runtime to Node.js 22.x. Product images in the sourced-products section are loaded from the official retailer image URLs.

## Deploy to Netlify

1. Import this GitHub repository in Netlify. Use the repository root as the base directory; the included `netlify.toml` runs `npm run build`, and `.nvmrc` selects Node.js 22. Leave the Next.js publish/output directory to Netlify's automatic framework setup. Netlify's Next.js adapter is detected automatically; do not add a separate adapter plugin.
2. In the Netlify site's environment variables, add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` for Production and Deploy Previews (and branch deploys if you use them). Get both from the Supabase project API settings. Do not add `SUPABASE_SERVICE_ROLE_KEY`; it is only for the trusted-machine legacy user import script.
3. Deploy to get the Netlify site URL. In Supabase Authentication > URL Configuration, set the Site URL to your production domain. Add `http://localhost:3000/**`, `https://**--<your-site>.netlify.app/**`, and your production domain's `/auth/callback` route to the Redirect URLs allow list. Replace `<your-site>` with the Netlify site name, and add any custom production domain you connect.
4. Redeploy after setting environment variables. Test account confirmation and password reset on the production domain; the callback route is `/auth/callback`.

Netlify documents automatic Next.js setup through its OpenNext adapter, including App Router, server rendering, route handlers, and middleware. The adapter is intentionally not pinned so Netlify can select its compatible version during builds.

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
