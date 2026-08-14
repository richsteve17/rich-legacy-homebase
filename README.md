# Agency Management Dashboard

Agency management dashboard — recruitment, analytics, and data tracking for a streaming talent agency.

## Getting started

1. Copy `.env.example` to `.env` and fill in `DATABASE_URL` and `JWT_SECRET`.
2. Set `ADMIN_EMAIL` / `ADMIN_PASSWORD` to seed an admin account on first boot.
3. Run migrations: `pnpm drizzle-kit migrate`
4. Start the app: `pnpm dev`
5. Sign in at `/admin/login` with the seeded admin credentials.