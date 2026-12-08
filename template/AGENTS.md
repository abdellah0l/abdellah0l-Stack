# Project brain (humans and AI agents read this first)

## Goal
- App: <name>
- Challenge: <challenge>
- One-liner: <who it is for and what the demo shows>

## Stack
Next.js 16 App Router, TypeScript, tRPC, TanStack Query, Drizzle + Neon Postgres,
Better-Auth, Arcjet, Vercel AI SDK, UploadThing, Tailwind.

## Ownership
| Feature | Owner | Folders |
|---|---|---|
| <feature> | <name> | <paths> |

Shared (lead reviews): `src/drizzle/schema/`, `src/lib/`, `src/server/index.ts`,
`src/server/trpc.ts`, `package.json`.

## Where things go
- Tables: `src/drizzle/schema/app-schema.ts`
- API: one router per feature in `src/server/routers/`, registered in `src/server/index.ts`
- UI primitives: `src/components/ui/`
- Env vars: add to `.env.example`, `src/data/env/server.ts` and `.github/workflows/ci.yml`

## Commands
- `npm run dev`
- `npm run typecheck` / `npm run lint` / `npm run build` (all must pass before a PR)
- `npm run db:push` (your own Neon branch only)

## Rules
1. Never push to `main`. One task, one branch (`feat/...`, `fix/...`), one small PR.
2. The lead merges, after green CI and testing.
3. Never commit `.env`.
4. Keep PRs under ~400 lines and branches under a day. Commits: `feat:`, `fix:`, `chore:`.
5. Pull `main` after standup, mid-day and evening. If `main` is red, fix it before anything else.
6. Announce schema changes to the team before making them.

## Code conventions
- Server-only code (db, secrets, AI calls) is never imported into client components.
- Export each procedure's input schema so the frontend can reuse it.
- Use the primitives in `src/components/ui/` before writing new ones.

## Instructions for AI agents
- Before coding, read `docs/DECISIONS.md` and every file in `docs/progress/`.
- Stay inside your owner's folders. Ask before editing shared files.
- Build against the existing tRPC and Drizzle types. Do not invent endpoints or columns.
- Do not undo anything listed in `docs/DECISIONS.md`.
- Do not add dependencies without asking.
- Before the PR, add 2 lines to your owner's progress file: what works now, what is next.

## Task loop (follow in order)
1. Start: `git switch main && git pull`, then `git switch -c feat/<task>`.
2. Read `docs/DECISIONS.md` and `docs/progress/`, then build only your task.
3. Run `npm run typecheck && npm run lint && npm run build`.
4. Add your progress note, then commit with `feat:`, `fix:` or `chore:`.
5. Run `git pull origin main`, resolve conflicts, rerun step 3.
6. Push the branch and open a PR with clear test steps.
7. Fix review comments on the same branch. Only the lead merges.

## After any merge to main
- Commit your work, then `git pull origin main`.
- If packages changed: `npm install`.
- If the schema changed: `npm run db:push` (your own Neon branch only).

## Agent limits
- Never push to `main`, merge a PR or force push.
- Ask your human before resolving a conflict in code someone else wrote.
- After the lead announces the feature freeze, fix bugs only.
