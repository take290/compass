# CLAUDE.md

Guidance for Claude Code (and other AI assistants) working in this repository.

## Project overview

**Compass** is a Japanese-language accommodation platform MVP that ties booking
discounts to a "manner score" earned through verified stays and completed
post-stay quests (cleanup, lights-off, lock-check). The app supports
token-based group invites where every member must upload a student-ID photo
before the booking auto-confirms.

UI copy is Japanese (`<html lang="ja">`). Preserve Japanese strings when
refactoring.

## Repository layout

npm workspaces monorepo. The root `package.json` fan-outs `dev` / `build` to
both workspaces.

```
compass/
├── package.json                  # workspaces: frontend, backend
├── backend/
│   ├── package.json
│   ├── tsconfig.json             # CommonJS, ES2022, strict
│   ├── drizzle.config.ts         # drizzle-kit config (mysql2 driver)
│   └── src/
│       ├── index.ts              # Express app; mounts tRPC at /trpc; exports AppRouter type
│       ├── trpc.ts               # initTRPC.create() — exports router, publicProcedure
│       ├── db/
│       │   ├── index.ts          # Drizzle client over @tidbcloud/serverless
│       │   └── schema.ts         # MySQL tables: users, bookings, groupMembers, quests, mannerLogs
│       └── routers/
│           ├── booking.ts        # createBooking
│           ├── invite.ts         # createGroupInvite
│           ├── quest.ts          # reportQuest, approveQuest
│           └── verification.ts   # verifyMember
└── frontend/
    ├── package.json
    ├── tsconfig.json             # ESNext, strict, jsx: react-jsx
    ├── vite.config.ts            # react + @tailwindcss/vite plugins
    ├── index.html                # <html lang="ja">, Plus Jakarta Sans preload
    └── src/
        ├── main.tsx              # React 19 root
        ├── App.tsx               # BrowserRouter with all 7 routes
        ├── index.css             # Tailwind v4 @import + CSS custom properties (brand/teal theme)
        ├── lib/
        │   └── trpc.ts           # EMPTY — frontend is not wired to tRPC yet
        └── pages/
            ├── HomeLayout is defined inline in App.tsx (not a separate file)
            ├── InvitePage.tsx        # student-ID verification flow
            ├── QuestPage.tsx         # task reporting (trash / lights / lock)
            ├── ListingDetailPage.tsx # listing details
            ├── ProfilePage.tsx       # score, rank, badges, history
            ├── HostPage.tsx          # organizer quest approvals
            └── HowItWorksPage.tsx    # feature explanation
```

There is **no** `README.md`, `.env.example`, `.gitignore` at the repo root, nor
any ESLint / Prettier / Biome config. Don't add them unprompted.

## Tech stack

| Layer      | Package                    | Version          | Notes                             |
| ---------- | -------------------------- | ---------------- | --------------------------------- |
| Backend    | express                    | ^4.19.2          | HTTP server                       |
|            | @trpc/server               | ^10.45.1         | Mounted at `/trpc` via express adapter |
|            | drizzle-orm                | ^0.30.1          | MySQL-core schema                 |
|            | @tidbcloud/serverless      | ^0.1.1           | TiDB Serverless driver (MySQL-compatible) |
|            | drizzle-kit                | ^0.20.17         | Migrations (no npm script — run via `npx`) |
|            | zod                        | ^3.23.6          | Input validation on every procedure |
|            | stripe                     | ^15.1.0          | Currently mocked in `quest.approveQuest` |
|            | cors, dotenv               | —                | —                                 |
|            | tsx                        | ^4.7.2           | Dev watcher                       |
|            | typescript                 | ^5.4.5           | strict, CommonJS, ES2022          |
| Frontend   | react, react-dom           | ^19.0.0          | React 19                          |
|            | react-router-dom           | ^6.23.0          | BrowserRouter, 7 routes in App.tsx |
|            | tailwindcss                | ^4.0.0-alpha.15  | **v4 alpha** — `@import "tailwindcss"` syntax |
|            | @tailwindcss/vite          | ^4.0.0-alpha.15  | Plugin (no postcss config)        |
|            | lucide-react               | ^0.373.0         | All icons                         |
|            | vite                       | ^6.0.0           | Dev server on port 5173           |
|            | typescript                 | ^5.4.5           | strict, `noUnusedLocals`, `noUnusedParameters` |

## Development workflow

```bash
# From repo root
npm install              # installs root + both workspaces
npm run dev              # runs dev in every workspace (backend:3000, frontend:5173)
npm run build            # tsc for backend, tsc -b && vite build for frontend

# Individual workspace
npm run dev -w backend   # tsx watch src/index.ts  → http://localhost:3000
npm run dev -w frontend  # vite                    → http://localhost:5173
npm run preview -w frontend
```

**Database migrations.** No npm script exists. Run drizzle-kit directly from
`backend/`:

```bash
cd backend
npx drizzle-kit generate   # generate SQL from schema.ts
npx drizzle-kit push       # push schema to the TiDB instance
```

Migrations land in `backend/drizzle/` (as configured in
`backend/drizzle.config.ts`).

## Environment variables

Create `backend/.env` (no `.env.example` is checked in):

| Var                 | Purpose                               | Default / example |
| ------------------- | ------------------------------------- | ----------------- |
| `DATABASE_URL`      | TiDB Serverless MySQL URL             | `mysql://user:pass@host/db?ssl={"rejectUnauthorized":true}` |
| `FRONTEND_URL`      | Allowed CORS origin                   | `http://localhost:5173` |
| `PORT`              | Backend listen port                   | `3000`            |
| `STRIPE_SECRET_KEY` | Used only in mocked transfer path     | `sk_test_...`     |

The frontend reads no env vars today (no tRPC client yet).

## Backend architecture

- **Entry.** `backend/src/index.ts` creates the Express app, adds CORS against
  `FRONTEND_URL`, mounts `trpcExpress.createExpressMiddleware` at `/trpc`, and
  exposes `GET /` as a health check.
- **Router composition.** `appRouter` in `index.ts` merges the four feature
  routers (`invite`, `verification`, `booking`, `quest`). Its type is exported
  as `AppRouter` — this is the single contract any future frontend tRPC client
  should import.
- **tRPC context.** `createContext: () => ({})` — empty. `backend/src/trpc.ts`
  uses `initTRPC.create()` and exports `publicProcedure` only. **There is no
  auth layer.** Every procedure is public. Extend context here (e.g., to carry
  DB handle or session) when adding auth.
- **DB access.** `backend/src/db/index.ts` creates a Drizzle client over the
  TiDB Serverless driver. Import `db` and query via Drizzle's builder
  (`db.insert`, `db.update`, `db.query.*`, `db.transaction`).
- **Schema.** `backend/src/db/schema.ts` defines five MySQL-core tables:
  - `users` — `id`, `name`, `isVerified` (0/1), `mannerScore`, `rank`, `walletBalance`, `createdAt`
  - `bookings` — `id`, `organizerId`, `status` (pending|confirmed|cancelled), `paymentStatus` (unpaid|paid), `basePrice`, `discountRate`, `createdAt`
  - `groupMembers` — `id`, `bookingId`, `userId` (nullable), `inviteToken` (unique), `verificationStatus` (pending|uploaded|verified)
  - `quests` — `id`, `bookingId`, `taskType` (trash|lights|lock), `photoUrl`, `status` (pending|reported|approved)
  - `mannerLogs` — `id`, `userId`, `pointChange`, `reason`, `createdAt`
- **Validation.** Every mutation input goes through a Zod schema inline on the
  procedure. Match this pattern.

### Business rules worth remembering

Don't re-derive these — they're already encoded in the routers:

- **Discount** (`booking.createBooking`): `1% per 100 manner points`, capped at
  `30%`. Organizer is inserted into `groupMembers` with `verified` status
  automatically.
- **Quest approval** (`quest.approveQuest`): `+10` manner points, rank
  thresholds **Bronze > 50**, **Silver > 200**, **Gold > 500**; `+¥500` to
  `walletBalance`; Stripe transfer is currently mocked (`console.log`).
- **Group verification** (`verification.verifyMember`): when the last member
  flips to `verified`, the booking auto-transitions to `confirmed`.
- **Invites** (`invite.createGroupInvite`): UUID tokens, one row per seat.

## Frontend architecture

- **Routing.** All routes live in `frontend/src/App.tsx` inside
  `<BrowserRouter>`:
  - `/` — `HomeLayout` (declared inline in `App.tsx`)
  - `/invite/:token` — `InvitePage`
  - `/quest` — `QuestPage`
  - `/listing/:id` — `ListingDetailPage`
  - `/profile` — `ProfilePage`
  - `/host` — `HostPage`
  - `/how-it-works` — `HowItWorksPage`
- **State.** No global store (no Redux / Zustand / Context). Each page owns
  its state via `useState`. Don't introduce a store unless the task asks for it.
- **Styling.** Tailwind v4 alpha is loaded by `@tailwindcss/vite` and
  `@import "tailwindcss"` at the top of `index.css`. Theme tokens (colors,
  shadows, radii) are CSS custom properties defined on `:root` in `index.css`
  — e.g. `--brand: #A78BFA`, `--teal: #06B6D4`. Pages use **inline React
  `style` objects** that reference these vars rather than Tailwind utility
  classes for most dynamic styling. **Keep this pattern** — don't migrate
  pages to utility classes or CSS modules.
- **Icons.** `lucide-react` only.
- **tRPC client.** `frontend/src/lib/trpc.ts` is an empty file. There is no
  live RPC link today; pages work off local mock data. If you wire tRPC up:
  1. `npm i @trpc/client @trpc/react-query @tanstack/react-query -w frontend`
  2. Import `type { AppRouter }` from the backend package
  3. Populate `lib/trpc.ts` with `createTRPCReact<AppRouter>()`

## Coding conventions

- **TypeScript.** `strict: true` in both workspaces; frontend additionally
  sets `noUnusedLocals` and `noUnusedParameters`. Satisfy the compiler rather
  than suppressing.
- **Modules.** Backend compiles to CommonJS (ES2022 target); frontend is
  ESNext + `jsx: react-jsx`.
- **No path aliases.** Use relative imports.
- **Naming.** `PascalCase.tsx` for React components/pages,
  `camelCase.ts` for modules and backend files. Functions and variables:
  `camelCase`; types and components: `PascalCase`.
- **Validation.** Zod on every backend input; don't hand-roll checks.
- **No ESLint / Prettier / Biome.** If you need formatting, match the
  surrounding file. Do not add a formatter config unprompted.
- **Comments.** The existing code is sparse on comments — follow suit.

## Type sharing

The backend exports `AppRouter` (`backend/src/index.ts:18`). That is the only
shared type contract. Until the frontend tRPC client is wired up, there is no
runtime coupling between the two workspaces.

## Git workflow

- Feature branches follow `claude/<slug>` (e.g. the current branch
  `claude/add-claude-documentation-kV8dd`).
- Commit on the assigned branch; push with
  `git push -u origin <branch>`.
- **Do not open a PR** unless the user explicitly asks.
- `.gitignore` is not present at the repo root — be deliberate when staging
  files (never add `node_modules/`, `dist/`, or `.env`).

## Gotchas for Claude

- **Don't add lint/format tooling** (ESLint, Prettier, Biome, Husky). None is
  configured and adding it would churn the whole codebase.
- **Don't migrate the styling approach.** Inline `style` objects + CSS
  custom properties is intentional.
- **`frontend/src/lib/trpc.ts` is empty.** Don't assume a live tRPC client
  exists.
- **Stripe is mocked.** `quest.approveQuest` only `console.log`s the transfer
  — treat real Stripe integration as pending work.
- **Tailwind v4 alpha** uses `@import "tailwindcss"`, not v3's
  `@tailwind base; @tailwind components; @tailwind utilities;`. Plugins load
  via `@tailwindcss/vite`, not PostCSS.
- **UI strings are Japanese.** Preserve them when refactoring; don't
  translate.
- **All tRPC procedures are public** — when adding auth, extend
  `backend/src/trpc.ts` with a context and introduce a `protectedProcedure`
  rather than sprinkling checks inside routers.
- **No migrations script.** `drizzle-kit` commands are run ad-hoc via `npx`
  from `backend/`.
