# DevWrapped 2026 — Architecture

This document describes the application that is currently implemented in the repository. The product brief describes the intended experience; this document explains how the running system is assembled.

## 1. System overview

DevWrapped is a Next.js application hosted on Netlify. The browser renders the interactive product, Netlify Functions handle authentication, report generation and shared-report operations, GitHub supplies activity and public repository evidence, optional AI enriches the narrative, and Netlify Database stores only reports the owner explicitly publishes.

~~~mermaid
flowchart TD
  Browser[Browser / React UI] --> Next[Next.js App Router]
  Browser --> Auth[Netlify Auth Function]
  Browser --> Report[Netlify Report Function]
  Browser --> Shared[Netlify Shared Report Function]
  Auth --> GitHubOAuth[GitHub OAuth]
  Auth --> Session[Encrypted HTTP-only session]
  Report --> GitHubAPI[GitHub GraphQL API]
  Report --> Analytics[Analytics and monthly evidence]
  Report --> AI[Optional AI Gateway / OpenAI-compatible provider]
  Report --> DB[Netlify Database]
  Next --> DB
  Shared --> DB
~~~

### Runtime responsibilities

| Layer | Responsibility | Main location |
|---|---|---|
| Browser application | Welcome, analysis, reveal, overview, map, chapters, repository modal, story and sharing | src/components/ |
| Next.js routes | Main page, public report page, metadata, Open Graph image and database health check | src/app/ |
| Netlify Functions | OAuth, session status/logout, streamed report generation, public report retrieval and deletion | netlify/functions/ |
| GitHub integration | OAuth token use, GraphQL queries, repository discovery, contribution calendar and commit history | lib/github.js |
| Analytics | Annual totals, categories, technology signals, chapter states and deterministic narrative | lib/analytics.js, lib/chapters.js |
| Monthly evidence | Per-month contributions, public repository activity and dated commit samples | lib/monthly.js |
| AI enrichment | Optional, evidence-constrained narrative and recommendations | lib/intelligence.js |
| Privacy boundary | Remove fields excluded from public visibility choices | lib/redact.js |
| Persistence | Public report JSONB rows in managed PostgreSQL | netlify/database/migrations/ |
| Quality | Unit/regression tests and push/PR validation | tests/, .github/workflows/ci.yml |

## 2. Browser experience and navigation

The main entry point is src/app/page.tsx, which renders the client-side DevWrapped application in src/components/DevWrapped.tsx.

The screen state is managed in the main client component. The experience includes:

- Welcome and entry choices.
- Live analysis and repository discovery.
- Grand reveal.
- Overview and eight-slide story recap.
- Interactive journey map.
- Twelve monthly chapter views.
- Repository detail modal.
- Share customization studio.

A public report is loaded by the server page at src/app/wrapped/[id]/page.tsx and passed into the same application in public mode. Public map/chapter state can be deep-linked through the view and month query parameters. The page also generates canonical, Open Graph and Twitter metadata.

The public image route at src/app/wrapped/[id]/opengraph-image.tsx creates a 1200 × 630 social preview from the stored report. It falls back to generic content if the database is temporarily unavailable.

## 3. HTTP routes

Netlify Function routes are declared in each function's config object.

| Route | Method | Handler | Contract |
|---|---|---|---|
| /api/auth/me | GET | auth.js | Returns login/name/avatar and non-secret configuration flags |
| /api/auth/login | GET | auth.js | Creates a random OAuth state value and redirects to GitHub |
| /api/auth/callback | GET | auth.js | Validates state, exchanges the code and creates the encrypted session |
| /api/auth/logout | POST | auth.js | Same-origin protected session clear |
| /api/report | POST | report.js | Consent-gated report generation and NDJSON progress stream |
| /api/shared/:id | GET | shared.js | Public read of a valid published report ID |
| /api/shared/:id | DELETE | shared.js | Owner-only deletion of the published report |
| /api/health | GET | Next.js route | Runs SELECT 1 against Netlify Database |

### Report request

The client submits a JSON request to /api/report. The request can include a GitHub login, must include consent: true, and can include publish and visibility options. The server validates the username, checks the session, verifies that publishing is requested only for the connected owner, and selects the correct token source.

The response is newline-delimited JSON. Stage events report actual progress; the final report event contains the report; an error event contains a user-facing failure. The client reader is implemented in src/components/api.ts.

The report endpoint has a Netlify platform rate limit of six requests per 60-second window, aggregated by IP and site domain. This is configured at the Netlify Function edge, not in process-local memory.

## 4. Authentication and session lifecycle

The OAuth flow is implemented in netlify/functions/auth.js:

1. The client requests /api/auth/login.
2. The server creates a cryptographically random state value and stores it in a short-lived cookie.
3. GitHub receives an OAuth authorization request with the read:user scope.
4. GitHub returns the browser to /api/auth/callback.
5. The server checks the returned state against the cookie before exchanging the authorization code.
6. The server retrieves the GitHub profile and encrypts the access token and minimal profile identity into the session.
7. The browser receives an HTTP-only session cookie.

Session encryption and parsing are in lib/session.js. The payload is encrypted with AES-256-GCM using a key derived from SESSION_SECRET. The cookie is named dw_session, has a one-hour lifetime, uses HttpOnly and SameSite=Lax, and is Secure on HTTPS. SESSION_SECRET must contain at least 32 characters.

The browser never receives the OAuth token in a JavaScript response. The /api/auth/me endpoint returns identity and configuration flags, not secrets. Logout is a same-origin POST that expires the session cookie.

Public-profile lookup is a different mode. It uses the server-side GITHUB_TOKEN and does not create an OAuth session for the profile being looked up. It cannot access that profile's private account data and cannot publish a report on that person's behalf.

## 5. Report data pipeline

The report pipeline is orchestrated by lib/github.js.

### 5.1 Annual contribution data

The GitHub GraphQL contributions collection is queried for 1 January 2026 through the report's as-of date, capped at the end of 2026. The contribution calendar supplies dated daily contribution counts. The analytics module uses these dates to calculate:

- Annual total contributions represented by the calendar.
- Contributions per month.
- Active days.
- Longest consecutive active-day streak.
- Busiest day and month.

GitHub's separate annual totals for commits, pull requests, issues and reviews are retained as separate metrics. They should not be casually summed and presented as if they were identical to the calendar total.

### 5.2 Repository discovery

The report includes public repositories associated with contribution records and a scan of owned public repositories. The owned-repository scan is paginated, capped at ten pages of 100 repositories, and filters to repositories created or pushed during 2026. Private repositories are excluded from repository detail collection.

Contribution records are requested for commits, pull requests, issues and reviews. Repository metadata includes the repository name, URL, description, primary language, creation/push dates, current stars, topics and ownership relationship where available.

### 5.3 Technology evidence

The implementation inspects a bounded sample of up to 24 public repositories for current dependency/configuration evidence. Supported manifests include package.json, requirements.txt, pyproject.toml, Cargo.toml, go.mod, pom.xml, pubspec.yaml and composer.json. It also detects the presence of a Dockerfile and GitHub Actions workflow directory.

The resulting signals support category and technology evidence. They are current metadata snapshots, not a historical timeline of when the developer learned or used a technology.

### 5.4 Monthly evidence

lib/monthly.js builds all twelve month objects from dated data:

- Daily contribution calendar entries supply each month's total and active days.
- Separate monthly GitHub contribution-collection queries supply commits, pull requests, issues and reviews.
- Monthly repository breakdowns are requested with a maximum of 25 repositories per contribution type.
- Key commit candidates are drawn from up to three of the most active public repositories per month, with up to 20 recent commits per repository, filtered to the connected user's GitHub author ID.
- Commits with 10,000 or more combined additions and deletions are excluded from representative highlights; up to three remaining highlights are retained.

Missing repository-level or commit-level data stays unavailable/null rather than being replaced with a guessed zero.

### 5.5 Analytics and chapters

lib/analytics.js derives annual totals, streaks, categories and technology signals. lib/chapters.js creates deterministic chapter states and narratives from the report data. A month can be active, empty or future. Quiet and future months are not converted into invented accomplishments.

## 6. AI enrichment

lib/intelligence.js uses the OpenAI SDK. When both NETLIFY_AI_GATEWAY_KEY and NETLIFY_AI_GATEWAY_URL are present, they are used as the provider credentials and base URL. Otherwise the SDK uses the configured direct provider environment.

The input is intentionally bounded:

- GitHub login and report as-of date.
- Monthly summary values.
- A limited set of public repository names, descriptions, languages, counts, topics and detected signals.
- A limited set of technology signals and their repository evidence.

OAuth tokens, private repository contents and source code are not included. The system prompt treats repository metadata as untrusted data and instructs the model not to invent numbers, projects, mastery claims or unsupported achievements. The returned project entries are checked against the exact input repository names and output fields are length-limited.

AI is optional. If enrichment fails, the report still contains factual GitHub analytics and deterministic chapter content. Provider errors are converted into actionable UI messages; logs should contain diagnostics only, never credentials or report payloads.

## 7. Public report persistence

The database migration creates the wrapped_reports table with:

- A 36-character lowercase hexadecimal ID.
- One unique row per lowercased owner_login.
- A JSONB report column.
- Created and updated timestamps.
- An index on created_at.

Publishing is initiated by the connected owner from Share Studio. Before insertion, lib/redact.js deep-copies the report and applies the owner's visibility choices:

- Projects off: removes repository lists, category details, project evidence and monthly repository/commit details.
- Commit messages off: removes dated key commit highlights.
- Technology signals off: removes skill and language detail and repository technology signals.
- If project or skill details are hidden, AI prose that could repeat those details is replaced with generic privacy-preserving copy.

The report function inserts the redacted copy and upserts on owner_login, so a user has one current published report in this table. The generated ID is returned to the owner. The public GET route returns the stored redacted report without requiring login. DELETE requires a valid owner session and same-origin request, then deletes the matching row. Unpublishing makes the link unavailable.

## 8. Deployment runtime

The current app is Next.js on Netlify:

- Build command: npm run build.
- Publish directory: .next.
- Node version: 22.
- Netlify Functions directory: netlify/functions.
- Netlify Functions bundler: esbuild.
- Next.js hosting: Netlify-managed OpenNext adapter.

These values are represented in netlify.toml. Do not manually add a second build stack or replace the Next.js adapter with a Vite static deployment.

## 9. Important invariants

1. Do not expose GitHub tokens, OAuth secrets, session secrets or AI keys to browser code.
2. Do not collect private repository source code or send it to AI.
3. Do not publish a report without an explicit owner action.
4. Do not allow public-profile lookup to publish as if it were the owner.
5. Apply public visibility redaction before writing the database row.
6. Never derive monthly activity by distributing annual totals.
7. Keep missing evidence distinct from zero activity.
8. Label current repository stars and current dependency evidence as current snapshots.
9. Keep demo data visibly fictional and non-publishable.
10. Preserve the Netlify production branch until an intentional, tested deployment migration is planned.

## 10. Where to make changes

| Change | Start here | Also review |
|---|---|---|
| Welcome, analysis or reveal UI | src/components/Onboarding.tsx | DevWrapped.tsx, CSS and UX tests |
| Overview/story recap | src/components/Overview.tsx | lib/story-data.js, types and story tests |
| Journey map and month nodes | src/components/JourneyMap.tsx | chapters.js, CSS and journey-layout tests |
| Monthly chapter content | lib/chapters.js | lib/monthly.js, Chapter.tsx and chapter tests |
| GitHub retrieval | lib/github.js | monthly.js, coverage wording and integration tests |
| Annual calculations | lib/analytics.js | types, UI labels and analytics tests |
| Monthly calculations | lib/monthly.js | types, chapter UI and chapter tests |
| AI prompt/provider | lib/intelligence.js | report.js, error messages and privacy documentation |
| OAuth/session | netlify/functions/auth.js | lib/session.js, lib/http.js and OAuth tests |
| Public report redaction | lib/redact.js | report.js, shared.js and redaction tests |
| Database schema | netlify/database/migrations/ | report.js, shared.js, deployment guide and migration tests |
| Share-card drawing | src/components/shareCard.ts | ShareStudio.tsx and UX tests |
| Public report metadata | src/app/wrapped/[id]/ | Open Graph and public-route smoke tests |
| Hosting configuration | netlify.toml | package.json, .nvmrc and deployment guide |

For setup, test commands and operational checks, see the other guides in docs/.
