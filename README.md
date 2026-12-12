# DevWrapped 2026

**Your year. Your code. Your evolution.**

DevWrapped turns a developer's real GitHub activity into a personal, illustrated year-in-review. It combines contribution analytics, public-project discovery, evidence-backed technology signals, an optional AI-written recap, a scrollable January–December journey, monthly chapters, repository details and customizable share cards.

It is designed to feel like a colourful, premium story experience—not a generic analytics dashboard. The illustrated world is a storytelling device, not a game: there are no XP, coins, quests, reward loops or competitive scores.

## What the product does

A developer can:

1. Connect their own GitHub account with OAuth, or look up a public GitHub profile by username or profile URL.
2. Watch the app discover accessible repositories and analyse the available 2026 contribution record.
3. Experience an animated reveal when the report is ready.
4. Explore a Wrapped overview with annual contribution totals, active days, streaks, repository and technology signals, and a builder-style recap.
5. Travel through an interactive January–December journey map.
6. Open twelve monthly chapters showing supported activity, projects, repository evidence, technology signals, and dated commit highlights where available.
7. Open repository details and follow the real GitHub repository link.
8. Create an eight-slide story recap.
9. Customize a share card with a theme, format, content type, visible statistics, avatar/name, glow and frame options.
10. Download a PNG privately, or—if signed in as the owner—opt in to publish an interactive public Wrapped link.
11. Unpublish a public report later.

The product also has a fictional demo mode. Demo names, numbers, projects and commit messages are invented sample data and are labelled as fictional. Demo reports cannot be published.

## Current repository and production source of truth

**Repository:** [emmy16-glitch/DevWrapped-154d9](https://github.com/emmy16-glitch/DevWrapped-154d9)

Repository state verified on 12 December 2026:

- Default branch: **migration/netlify-nextjs-ui**.
- This is also the production branch shown in the Netlify Production deployment screen.
- It is the only branch currently listed by GitHub.
- GitHub reports no open pull requests.
- There is no current branch named main.

The Next.js application on this branch is the production codebase. Do not attempt to merge into main, create a replacement Vite application, or change Netlify's production branch without first verifying the current repository and Netlify configuration. The branch name contains the word migration, but it is currently the canonical default and production branch.

The current source tree contains the Next.js application, Netlify Functions, Netlify Database migration, shared analytics modules, tests and documentation. The old Vite deployment description should not be treated as the current production architecture.

## Product experience

| Stage | What happens |
|---|---|
| Welcome | Connect GitHub, enter a public profile, or open the fictional demo |
| Analysis | Stream real progress while GitHub data is retrieved and organized |
| Reveal | Present the completed year with an animated curtain/reveal scene |
| Overview | Summarize the developer's year and offer the story recap |
| Journey map | Scroll through an illustrated January–December world |
| Monthly chapter | Inspect monthly activity, projects, skills evidence and highlights |
| Repository modal | Open a contextual view of a selected public repository |
| Share studio | Customize, preview, export and optionally publish the Wrapped |
| Public Wrapped | Let anyone with the link explore the published report without signing in |

The journey starts at January. Empty months are described as quiet months, future months are not presented as completed activity, and monthly activity is never fabricated by dividing annual totals.

## Architecture at a glance

- **Frontend:** Next.js App Router, React 19 and TypeScript.
- **Hosting:** Netlify, using its automatically managed Next.js OpenNext adapter.
- **Server endpoints:** Netlify Functions in the root-level netlify/functions directory.
- **GitHub integration:** GitHub OAuth and GitHub GraphQL API.
- **Analytics:** deterministic JavaScript modules in lib/.
- **AI enrichment:** OpenAI-compatible SDK, using Netlify AI Gateway credentials when available or a configured direct provider key.
- **Persistence:** Netlify Database, a managed PostgreSQL database accessed with @netlify/database.
- **Database schema:** committed SQL migrations in netlify/database/migrations/.
- **Quality checks:** Node.js test runner, TypeScript, ESLint, Next.js production build and GitHub Actions.

Read [the architecture guide](docs/ARCHITECTURE.md) for request flows, route mapping and module responsibilities.

## Technology stack

| Area | Technology |
|---|---|
| Runtime | Node.js 22 |
| Framework | Next.js 16 App Router |
| UI | React 19, TypeScript, CSS |
| Hosting | Netlify |
| Next.js hosting adapter | Netlify-managed OpenNext adapter |
| Serverless endpoints | Netlify Functions |
| GitHub data | GitHub REST and GraphQL APIs |
| Authentication | GitHub OAuth, encrypted HTTP-only session cookie |
| AI | OpenAI SDK with Netlify AI Gateway or direct OpenAI-compatible credentials |
| Database | Netlify Database / PostgreSQL |
| Database access | @netlify/database |
| Tests | node:test and node:assert |
| Static checks | TypeScript and ESLint |
| CI | GitHub Actions |

## Repository map

~~~text
.
├── .github/workflows/ci.yml        # CI on pushes and pull requests
├── .env.example                    # Names of supported environment variables
├── AGENTS.md                       # Instructions for coding agents
├── docs/
│   ├── ARCHITECTURE.md             # Components, routes and data flow
│   ├── DATA_AND_PRIVACY.md         # Data definitions, privacy and redaction
│   ├── DEVELOPMENT_AND_TESTING.md  # Local development and quality checks
│   ├── DEPLOYMENT_AND_OPERATIONS.md# Netlify setup and production operations
│   ├── RELEASE_CHECKLIST.md        # Pre-release and post-deploy checks
│   ├── DEVWRAPPED_IMPLEMENTATION_MASTER_PLAN.md
│   ├── NETLIFY_GITHUB_OAUTH_SETUP.md
│   └── design-references/
├── lib/
│   ├── analytics.js                # Annual totals, categories and skill evidence
│   ├── chapters.js                 # Deterministic chapter narratives and states
│   ├── github.js                   # GitHub GraphQL requests and report assembly
│   ├── http.js                     # Origin, HTTPS and JSON response helpers
│   ├── intelligence.js             # Optional AI enrichment
│   ├── monthly.js                  # Dated monthly activity and commit evidence
│   ├── redact.js                   # Public visibility redaction
│   ├── sample.js                   # Fictional demo report
│   ├── session.js                  # Encrypted session cookie helpers
│   └── story-data.js               # Eight-slide story recap content
├── netlify/
│   ├── database/migrations/        # Versioned PostgreSQL migrations
│   └── functions/
│       ├── auth.js                 # GitHub OAuth and session endpoints
│       ├── report.js               # Rate-limited streamed report generation
│       └── shared.js               # Public report read/unpublish
├── public/
│   ├── art/                        # Original SVG scene artwork
│   └── social-preview.png
├── src/
│   ├── app/                        # Next.js routes, metadata and styles
│   ├── components/                 # Product screens and interactive UI
│   └── server/
└── tests/                          # Analytics, sessions, chapters, UX and privacy tests
~~~

## Getting started

### Requirements

- Node.js 22.x (the repository pins this in .nvmrc and package.json).
- npm.
- A GitHub account for OAuth testing.
- A linked Netlify site and Netlify CLI for testing Netlify Functions and Netlify Database locally.
- Optional AI provider credentials for AI-generated enrichment.

### Clone and install

~~~bash
git clone https://github.com/emmy16-glitch/DevWrapped-154d9.git
cd DevWrapped-154d9
npm install
cp .env.example .env
~~~

Do not commit .env. The example file contains variable names only; it is not a credential file.

### Run locally with Netlify

~~~bash
npx netlify login
npx netlify link
npm run dev
~~~

The dev script runs netlify dev. It provides the Netlify development environment, Next.js app and Netlify Function routes. Linking the correct Netlify site is important when testing Netlify Database.

For UI-only work that does not need Netlify Functions or database access:

~~~bash
npm run dev:next
~~~

The UI-only command is not a full integration environment. OAuth, report generation and database-backed public reports require the Netlify runtime and appropriate configuration.

## Environment configuration

See [.env.example](.env.example) and the [OAuth setup guide](docs/NETLIFY_GITHUB_OAUTH_SETUP.md).

| Variable | Required? | Purpose |
|---|---|---|
| GITHUB_CLIENT_ID | Production OAuth | GitHub OAuth App client ID |
| GITHUB_CLIENT_SECRET | Production OAuth | Server-side OAuth client secret |
| SESSION_SECRET | Production sessions | Random secret, at least 32 characters |
| GITHUB_TOKEN | Public profile lookup | Optional server-side read-only token for looking up a public profile without connecting that account |
| PUBLIC_URL | Recommended in production | Canonical HTTPS site origin used for callbacks and public links |
| AI_MODEL | Optional | AI model name; defaults to gpt-4.1-mini |
| OPENAI_API_KEY | Optional | Direct provider key when not using Netlify AI Gateway |

When Netlify AI Gateway is enabled, the runtime may supply NETLIFY_AI_GATEWAY_KEY and NETLIFY_AI_GATEWAY_URL. The application checks these first. Keep all credentials in server-side Netlify environment variables; never add a NEXT_PUBLIC_ prefix to secrets.

Netlify Database is provisioned through the Netlify site integration. Do not add DATABASE_URL for the hosted Netlify Database integration and do not use drizzle-kit push. Commit schema changes as SQL migrations.

## How report generation works

1. The browser checks the session with GET /api/auth/me.
2. OAuth mode redirects to GitHub and returns through /api/auth/callback. Public-profile mode accepts a username or GitHub profile URL and uses the server-side GITHUB_TOKEN.
3. The browser submits POST /api/report with explicit consent.
4. The report function validates the request and applies Netlify's platform rate limit.
5. The GitHub module retrieves the 2026 contribution calendar, contribution totals by type, public repository metadata, monthly contribution evidence and a bounded sample of dated commits.
6. Analytics modules calculate annual and monthly summaries, project categories and technology evidence.
7. Optional AI enrichment creates a bounded narrative from contribution aggregates and public repository metadata.
8. The function streams progress and then the completed report as newline-delimited JSON (NDJSON).
9. If the signed-in owner chooses to publish, the function redacts the report according to the selected visibility settings and stores the public copy in Netlify Database.

The factual report remains useful when AI enrichment is unavailable. In that case the UI shows an AI-unavailable message and uses deterministic, evidence-based chapter and archetype fallbacks.

## API and page routes

| Route | Method | Purpose |
|---|---|---|
| /api/auth/me | GET | Session and configuration status |
| /api/auth/login | GET | Begin GitHub OAuth |
| /api/auth/callback | GET | Validate OAuth state, exchange code and create session |
| /api/auth/logout | POST | Clear the session cookie |
| /api/report | POST | Consent-gated, rate-limited NDJSON report stream |
| /api/shared/:id | GET | Retrieve a published, redacted report |
| /api/shared/:id | DELETE | Owner-only unpublish |
| /api/health | GET | Check Netlify Database connectivity |
| / | GET | Main DevWrapped application |
| /wrapped/:id | GET | Public interactive Wrapped |
| /wrapped/:id/opengraph-image | GET | Generated social preview image |

The health endpoint checks the database only. It does not prove that GitHub OAuth, GitHub API access or AI credentials are working.

## Data correctness and privacy

DevWrapped is deliberately conservative about what it claims.

- The annual contribution calendar supplies daily contribution counts. Annual total and active-day/streak calculations are derived from those dated days.
- Commit, pull-request, issue and review totals are separate GitHub contribution metrics.
- Public repository names, descriptions, topics, languages and current metadata are collected where accessible.
- Public dependency/configuration manifests are inspected only for a bounded sample of repositories.
- Monthly repository totals are requested for each month; annual totals are never divided to invent a monthly breakdown.
- Dated commit highlights are sampled from a bounded number of the most active public repositories and filtered to the connected user's GitHub author ID.
- A current dependency or language signal is evidence that metadata exists, not proof of mastery or when a skill was learned.
- Current star counts are not historical monthly star counts.
- GitHub activity is not a complete record of work done outside GitHub.
- Private repository names, descriptions, code and dependency manifests are not collected.
- AI receives bounded aggregates and public repository metadata only. It does not receive OAuth tokens or source code.
- Publishing is opt-in. Project, commit-message and technology visibility can be selected before storage. Owners can unpublish.

Read [Data and privacy](docs/DATA_AND_PRIVACY.md) for the exact coverage limits, consent model and public-report redaction rules.

## Sharing

The Share Studio supports five visual themes—Classic, Night, Cyber, Forest and Sunset—and three PNG formats:

- Story: 1080 × 1920 (9:16).
- Square post: 1080 × 1080 (1:1).
- Landscape: 1200 × 630 (approximately 1.9:1).

Users can choose the card content, visible statistics, avatar/name, glow and frame. PNG download and caption copy are available without publishing. Social links and public-link sharing become available when a public report exists. A PNG cannot contain a clickable URL, so users should post the public link and caption alongside the image.

## Quality checks

Run the full local check:

~~~bash
npm run check
~~~

Equivalent individual commands:

~~~bash
npm test
npm run typecheck
npm run lint
npm run build
~~~

GitHub Actions runs the same check on pushes and pull requests. The workflow is in .github/workflows/ci.yml.

The current CI baseline before the documentation consolidation passed 31/31 tests, TypeScript, ESLint and the Next.js production build on commit 0422ffe. A new documentation commit triggers another CI run; use that run as the release result.

See [Development and testing](docs/DEVELOPMENT_AND_TESTING.md).

## Deployment

Netlify Production must continue to build the current default branch, migration/netlify-nextjs-ui, unless the Netlify site is deliberately reconfigured and a replacement production flow is verified.

The repository's netlify.toml sets the Next.js build command, Node 22 and Netlify Functions directory. Netlify automatically manages the OpenNext adapter. A production deploy is not live until Netlify marks it Published; visitors continue seeing the previous published deployment while a new build is in progress.

See [Deployment and operations](docs/DEPLOYMENT_AND_OPERATIONS.md) and [the GitHub OAuth setup guide](docs/NETLIFY_GITHUB_OAUTH_SETUP.md).

## Documentation index

| Document | What it covers |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | System design, routes, data flow and code map |
| [Data and privacy](docs/DATA_AND_PRIVACY.md) | Metric definitions, API limits, consent and redaction |
| [Development and testing](docs/DEVELOPMENT_AND_TESTING.md) | Local setup, commands, tests and safe change patterns |
| [Deployment and operations](docs/DEPLOYMENT_AND_OPERATIONS.md) | Netlify production setup, environment, migrations and troubleshooting |
| [Release checklist](docs/RELEASE_CHECKLIST.md) | Pre-deploy, smoke-test and rollback checklist |
| [Product implementation brief](docs/DEVWRAPPED_IMPLEMENTATION_MASTER_PLAN.md) | Product vision, screen requirements and acceptance standard |
| [GitHub OAuth setup](docs/NETLIFY_GITHUB_OAUTH_SETUP.md) | OAuth App registration and Netlify configuration |
| [Design references](docs/design-references/README.md) | Approved visual reference set and interaction contract |
| [AI coding-agent instructions](AGENTS.md) | Repository rules for coding agents |

## License

See [LICENSE](LICENSE).
