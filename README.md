<div align="center">
  <a href="https://ball-plus-eight.vercel.app" aria-label="Open the Ball+ app">
    <img src="https://raw.githubusercontent.com/antoniopolonijr/ball-plus/main/public/ballplus.svg" alt="Ball+ logo" width="76" height="76" />
  </a>

  <h1>Ball+</h1>
  <p><strong>Fair teams. Better games.</strong></p>
  <p>Plan your match, balance your teams, and spend more time on the pitch.</p>

  <p>
    <a href="https://github.com/antoniopolonijr/ball-plus/actions/workflows/ci.yml">
      <img src="https://github.com/antoniopolonijr/ball-plus/actions/workflows/ci.yml/badge.svg?branch=main" alt="CI status" />
    </a>
    <a href="https://ball-plus-eight.vercel.app">
      <img src="https://img.shields.io/badge/Live%20demo-Open%20Ball%2B-087A58?logo=vercel&logoColor=white" alt="Live demo" />
    </a>
    <img src="https://img.shields.io/badge/Next.js-16-000000?logo=next.js" alt="Next.js 16" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  </p>
</div>

---

## What is Ball+?

**Ball+ is a football (soccer) team organizer that helps groups turn a player list into balanced teams.** Add players, define their positions and skill levels, configure the match, and generate lineups with a rotation guide.

It supports two ways to organize a match:

- **Quick Game** — start without creating an account. Your setup and generated result are kept in the browser.
- **Saved Games** — sign in to create named games, keep player lists and match settings, and return to your work later.

The goal is simple: make team organization faster, more transparent, and easier to share with everyone playing.

<p align="center">
  <a href="https://ball-plus-eight.vercel.app"><strong>Try the live app →</strong></a>
  &nbsp;·&nbsp;
  <a href="https://github.com/antoniopolonijr/ball-plus">Explore the source code</a>
</p>

## Product features

| Feature | What it does |
| --- | --- |
| **Player management** | Add players individually or paste a list of names. Assign a position and a skill level to each player. |
| **Match configuration** | Choose the number of teams and players per team, edit team names and colors, and review match recommendations before generating. |
| **Balanced team generation** | Distribute goalkeepers first, then use skill tiers, positions, and team sizes to guide the distribution. |
| **Lineup and rotation guide** | Visualize each team on a pitch, see starting players and the bench, and review the rotation order. |
| **Shareable results** | Copy the team list, download it as a PNG image, or share the image with supported browsers and devices. |
| **Saved games** | Create, rename, update, and delete personal games. Player lists, team settings, and generated results are persisted. |
| **Game cover images** | Add or remove a private cover image for a saved game. |
| **Personalized experience** | Use the app with light or dark theme support and a responsive interface. |

### How team balancing works

Ball+ uses a **position-aware and skill-aware distribution heuristic**, rather than claiming to find a mathematically optimal solution. Goalkeepers are assigned first; outfield players are then distributed in high-, low-, and medium-skill groups. The generator considers player positions and team sizes while building the teams.

Each generated team also receives a rotation order. Goalkeepers and outfield players have separate rotation sequences, and the app identifies who starts on the pitch and who begins on the bench.

## Technology stack

| Area | Technologies |
| --- | --- |
| **Application** | Next.js 16 · React 19 · TypeScript |
| **Styling and UI** | Tailwind CSS 4 · shadcn/ui · Radix UI · Lucide |
| **Client state** | Zustand |
| **Server and data** | Next.js Server Actions and Route Handlers · Drizzle ORM · Neon PostgreSQL |
| **Authentication** | Hexclave |
| **File storage** | Vercel Blob (private access) |
| **Testing** | Vitest · Testing Library · Happy DOM · Playwright |
| **Code quality and delivery** | Biome · GitHub Actions · Vercel |

## Architecture highlights

The project is organized around feature modules. The same team-generator interface and state model power both Quick Game and Saved Games, while each experience uses a persistence strategy suited to its lifecycle.

### Two persistence strategies, one generator

- **Quick Game** uses a shared Zustand store with the `persist` middleware. Player data, team configuration, and the latest generated result are stored in browser `localStorage`.
- **Saved Games** create a game-scoped Zustand store initialized from the database. Changes are debounced and serialized before being written through a Server Action, preventing an older, slower request from overwriting newer state.

### Server-side ownership checks

Saved-game operations resolve the signed-in user through Hexclave and scope database reads and writes by the game's owner ID. Cover images use a private Vercel Blob store and an authenticated route that checks ownership before returning the image.

### Data model

Neon PostgreSQL stores each game and its metadata. The player list, team configuration, and generated result are represented as typed JSONB fields, while Drizzle ORM provides the schema and migration workflow.

### Request and persistence flow

```mermaid
flowchart TD
    UI["Next.js App Router UI"] --> Quick["Quick Game"]
    UI --> Saved["Saved Games"]

    Quick --> Local["Zustand + localStorage"]
    Saved --> Store["Game-scoped Zustand store"]
    Store --> Actions["Server Actions / Route Handlers"]

    Actions --> Auth["Hexclave authentication"]
    Actions --> DB[("Neon PostgreSQL\nvia Drizzle")]
    Actions --> Blob["Private Vercel Blob"]
```

## Getting started

### Prerequisites

- Node.js 22+
- npm
- A Hexclave project for authentication
- A Neon PostgreSQL database

### 1. Clone and install

```bash
git clone https://github.com/antoniopolonijr/ball-plus.git
cd ball-plus
npm ci
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
# Hexclave
NEXT_PUBLIC_HEXCLAVE_PROJECT_ID=
HEXCLAVE_SECRET_SERVER_KEY=

# Neon PostgreSQL
# Both URLs must point to the same database.
DATABASE_URL=
DATABASE_URL_UNPOOLED=
```

Use your own development resources. `DATABASE_URL` is the pooled connection used by the application; `DATABASE_URL_UNPOOLED` is the direct connection used by Drizzle migrations.

The Hexclave project must be configured for the sign-in methods you intend to use. The checked-in `hexclave.config.ts` enables password and Google sign-in.

> Keep `.env` and all credentials out of version control. Never use production secrets for local or automated tests.

### 3. Apply database migrations

```bash
npm run db:migrate
```

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Testing and quality checks

The repository includes unit tests for deterministic logic and browser-based tests for complete user journeys.

### Unit tests

```bash
npm test
npm run test:coverage
```

Vitest runs in Happy DOM with React Testing Library. The current suite contains **51 unit tests across 10 test files**.

### End-to-end tests

Playwright covers public navigation, Quick Game, authentication, saved-game persistence, cross-user authorization, and private cover upload/removal.

```bash
# Create the local E2E environment file
cp .env.test.local.example .env.test.local

# Install the browser used by the test suite
npx playwright install chromium

# Run the browser tests
npm run test:e2e
```

E2E tests require a **dedicated TEST environment**: a Hexclave test project, a Neon test database, and two test accounts. A separate private Vercel Blob test store is needed for the cover-upload scenario. The Blob token is optional for local runs; the cover test skips itself when it is not configured.

See [`test/e2e/README.md`](test/e2e/README.md) for the full environment setup, required variables, test accounts, and focused Playwright commands. Make sure database migrations are applied to the dedicated test database before running authenticated E2E tests.

### Other useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run Biome checks |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:e2e:ui` | Open the Playwright UI |
| `npm run test:e2e:debug` | Debug Playwright tests |
| `npm run db:generate` | Generate Drizzle migrations from schema changes |
| `npm run db:migrate` | Apply pending Drizzle migrations |

## Continuous integration

GitHub Actions runs on pull requests and pushes targeting `dev` and `main`.

| Job | Checks |
| --- | --- |
| **Quality checks** | Validate test environment, install dependencies, typecheck, lint, run unit tests, and build the application. |
| **End-to-end tests** | Validate the isolated test environment, install Chromium, apply Neon test migrations, and run the complete Playwright suite. |

The current CI configuration treats the test environment as required: missing secrets fail the job instead of silently skipping the build or browser tests. Configure the `TEST_*` credentials and service resources in **GitHub → Settings → Secrets and variables → Actions**. The complete list and purpose of each secret are documented in [`test/e2e/README.md`](test/e2e/README.md).

The latest validated run completed with **51 unit tests and all 9 Playwright tests passing**, alongside successful typecheck, lint, database migrations, and production build.

## Project structure

```text
.
├── src/
│   ├── app/                 # App Router pages, layouts, and API routes
│   ├── components/          # Shared layout, theme, and UI components
│   ├── db/                  # Drizzle client and PostgreSQL schema
│   ├── features/
│   │   ├── auth/            # Sign-in and sign-up UI
│   │   ├── game/            # A single saved game and autosave lifecycle
│   │   ├── games/           # Saved-game collection and management
│   │   ├── home/            # Landing page
│   │   ├── quick-game/      # Account-free game experience
│   │   └── team-generator/  # Shared generator, state, types, and utilities
│   ├── hexclave/            # Authentication client and server setup
│   └── styles/              # Global styles
├── drizzle/                 # SQL migrations and snapshots
├── test/
│   ├── e2e/                 # Playwright user journeys
│   └── unit/                # Vitest unit tests
├── .github/workflows/       # GitHub Actions CI
├── .env.test.local.example # E2E environment template
├── playwright.config.ts
└── vitest.config.ts
```

## Author

Built by **[Antonio Poloni](https://antoniopolonijr.github.io/index.html)**.

[GitHub](https://github.com/antoniopolonijr) · [LinkedIn](https://www.linkedin.com/in/antonio-br%C3%A1s-poloni-j%C3%BAnior-27148390/) · [Portfolio](https://antoniopolonijr.github.io/index.html)
