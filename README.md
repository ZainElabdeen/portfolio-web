# Portfolio and resume builder

The source of [zainelabdeen.vercel.app](https://zainelabdeen.vercel.app), and of a private resume builder behind it with AI evaluation.

- **Public site**: static pages with my work and experience. Their text comes from typed files in `content/`. They stay up if the database, sign-in service or AI provider is down.
- **Private dashboard**: on and off switches for the public content, a profile editor, a resume builder with a live A4 preview, and a job evaluator that compares a job description with my profile.

## How it is kept safe

- One rule in `lib/auth.ts` decides who the admin is: a verified email that matches `ALLOWED_ADMIN_EMAIL`. If the variable is missing, everyone is refused.
- Every server action, API route and dashboard page checks that rule itself. Server actions are public endpoints, so hiding the page is not enough.
- `tests/access.test.ts` loads every action, route and dashboard page and calls each one as a signed-out visitor, as another user, and with an unverified admin email. A new one without a check fails the test run, and so does server code placed where the test would not load it.

## Checks

Every pull request runs these, with placeholder keys and no database:

```bash
npx tsc --noEmit
npx eslint .
npm test
npx next build
```

## Run it

You need Node.js 22.12 or later. The checks run on Node 24.

```bash
cp .env.example .env     # fill in at least DATABASE_URL
npm install              # also generates the Prisma client
npm run dev
```

Open [localhost:3000](http://localhost:3000) for the public site and [/dashboard](http://localhost:3000/dashboard) for the private part. The dashboard also needs the Clerk keys and `ALLOWED_ADMIN_EMAIL`. `.env.example` explains each variable.

`npm run db:seed` **deletes every table** before adding sample data, so it refuses to run unless `ALLOW_SEED_WIPE=yes` is set.

## Switch the design

The site has two designs. They share the same content, except the intro and About text, which v1 takes from `content/classic.ts`. `/` shows the default one, `/v1` and `/v2` always show that design, and visitors can switch with the palette button. Two environment variables control this. Redeploy after changing them.

| Variable | Values | When empty |
| --- | --- | --- |
| `DEFAULT_DESIGN` | `v1` or `v2` | `v1` |
| `SHOW_DESIGN_SWITCH` | `true` or `false` | `true` |

With the button off, `/v1` and `/v2` still open directly.

## Show and hide content

**Dashboard → Public site** turns sections, projects, roles, skill groups and certificates on and off, in both designs. A hidden project also loses its case study page and its sitemap entry.

- Pages stay static. A change rebuilds them, with no deploy. They also refresh once an hour.
- If the database goes down, the running site keeps its last pages, so hidden content stays hidden.
- If a **deploy** happens while the database is down, everything is shown until the database is back and the pages refresh.
- Hiding is not secrecy: the text is still in this public repository. Delete it from `content/` if it must not be read.

## Next.js features used

| Feature | Where |
| --- | --- |
| App Router, layouts and route groups | `app/` |
| Static generation (SSG) with `generateStaticParams` | Home, `/v1`, `/v2`, `/work/[slug]` |
| Incremental static regeneration, by tag and hourly | `lib/site-content.ts`, `actions/site.action.ts` |
| Server Components, with Client Components only for interaction | `components/` |
| Server Actions | `actions/`, for every dashboard change |
| Route Handlers | `app/api/` |
| Proxy | `proxy.ts`, sends signed-out visitors away from the dashboard |
| Metadata, sitemap, robots and generated share images | `app/` |
| `next/image` and `next/font` | Public pages |

## Where things are

```text
content/            Public site text: headline, experience, skills, projects
app/(site)/         Public pages: home, /v1, /v2 and /work/[slug] case studies
app/dashboard/      Private pages: profile, resumes, job evaluator
app/api/ai/         Job evaluator endpoint
actions/            Server actions used by the dashboard
app/api/keep-alive/ Daily database query, so a free Atlas cluster is not paused
components/classic/ Public site, design v1
components/site/    Public site, design v2
components/ui/      shadcn/ui components used by the dashboard
lib/                Admin check, validation, AI providers and prompts
prisma/             MongoDB schema and seed
tests/              Content and access tests
proxy.ts            Sends signed-out visitors away from /dashboard
```

To change public text, edit `content/` and deploy. **Public site** in the dashboard only shows and hides it. The other dashboard pages feed the resume builder and job evaluator, not the public pages.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, shadcn/ui, Prisma with MongoDB, Clerk, Supabase Storage, Vercel AI SDK (OpenAI, Anthropic, Google or OpenRouter), Framer Motion, Tiptap, React Hook Form, Zod and Vitest.

## Saving a resume as PDF

Use **Download PDF** in the resume editor, then choose **Save as PDF**, paper size **A4** and margins **None** in the print window. The app sets the margins itself.

## Licence

The source is available to read. No licence is granted for reuse.
