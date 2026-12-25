# Project rules

Commands: `npm run dev`, `npx tsc --noEmit`, `npx eslint .`, `npm test`, `npx next build`. All of the last four must pass before a pull request.

- Public pages in `app/(site)/` stay static and must build with no database, Clerk or AI service. Their text comes from `content/`, read through `getSiteContent()` in `lib/site-content.ts`, which leaves out what the owner hid in the dashboard. Do not import a list from `content/` in a public component: hidden items would show, or ship in the browser code.
- Every server action, API route and dashboard page checks the admin before anything else, with `requireAdmin()` or `denyUnlessAdmin()` from `lib/auth.ts`. `tests/access.test.ts` enforces this.
- The public site has two designs that share `content/`: v1 in `components/classic/` and v2 in `components/site/`. `DEFAULT_DESIGN` picks the one at `/`, and `SHOW_DESIGN_SWITCH` shows or hides the button between them. They share the text in `content/`, except the v1 intro and About, which stay as the owner wrote them in `content/classic.ts`.
- Statements about the owner's work and experience appear only in `content/`. Only the owner adds or changes them. Do not invent numbers, results or client names.
- Never read, print or commit `.env`. Add new variables to `.env.example` with an empty value.
- Never run `npm run db:seed`: it deletes every table.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
