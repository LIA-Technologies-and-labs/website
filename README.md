# LIA Technologies & Labs

Official website for LIA Technologies & Labs, a technology consulting and software engineering company.

## Development

Install dependencies with `bun install`, then start the local development server with `bun run dev`.

## Environment

Supabase powered inquiry submission requires `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `VITE_SUPABASE_URL`, and `VITE_SUPABASE_PUBLISHABLE_KEY`. Set `DATABASE_URL` when running Drizzle database commands. Never expose the service role key in browser code.

The contact form stores inquiries in the `project_inquiries` table. Confirm the table exists and test a real submission before publishing. The privacy and terms pages are drafts pending review.

## Deployment

The application uses TanStack Start server rendering and server functions. `vite.config.ts` includes Nitro for a compatible server deployment; a static-only host cannot run the inquiry function. Run `npm run build`, `npm test`, `npm run lint`, and `npx tsc --noEmit` before release.
