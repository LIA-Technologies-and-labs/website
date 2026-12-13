# LIA Technologies & Labs

Official website for LIA Technologies & Labs, a technology consulting and software engineering company.

## Development

Install dependencies with `bun install`, then start the local development server with `bun run dev`.

Run `bun run build`, `bun run test` and `bun run lint` before publishing changes. TypeScript can be checked with `bunx tsc --noEmit`.

## Environment

Inquiry submission requires `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` on the server. After the storage, privacy notice, and delivery checks are complete, set `INQUIRY_ENABLED=true` to show the form. Until then the contact page clearly says inquiries are unavailable. The `project_inquiries` table must be created using the SQL in `drizzle/migrations/0000_migration.sql`. Set `DATABASE_URL` before running `bun run db:migrate` or `bun run db:generate`. Never expose the service role key in browser code.

The inquiry form stores submissions in Supabase. It does not send email notifications yet. Configure the two server variables in the hosting provider before enabling submissions. A hidden honeypot provides basic bot filtering; add a managed challenge or server side rate limiting before expecting significant public traffic.

The privacy and terms pages are drafts that need legal review. The public site domain is not recorded in this repository yet. Set it before adding canonical URLs or a sitemap.

## Deployment

The application uses TanStack Start server rendering and server functions with Nitro for Vercel deployment. Import this repository in Vercel and use the detected TanStack Start framework settings. Configure `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` as server environment variables before enabling inquiry submissions. The inquiry form remains disabled until `INQUIRY_ENABLED=true` is set.
