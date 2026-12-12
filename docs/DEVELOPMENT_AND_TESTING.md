# DevWrapped 2026 — Development and Testing

This guide is for developers and coding agents working in the current Next.js + Netlify application.

## 1. Requirements

- Node.js 22.x.
- npm.
- Git.
- GitHub account for OAuth integration tests.
- Netlify CLI and access to the linked Netlify site for local function/database integration.
- Optional AI credentials for provider testing.

The repository uses .nvmrc and package.json to specify Node.js 22.

## 2. Install and run

~~~bash
git clone https://github.com/emmy16-glitch/DevWrapped-154d9.git
cd DevWrapped-154d9
npm install
cp .env.example .env
~~~

The example file contains variable names only. Fill local values only when you need the relevant integration. Do not commit .env or paste credentials into issues, pull requests, logs or chat.

### Full Netlify development environment

~~~bash
npx netlify login
npx netlify link
npm run dev
~~~

This starts netlify dev, which serves the Next.js app with the Netlify Function routes and linked Netlify development integrations. Use the correct Netlify site when linking because Netlify Database access is site/environment-specific.

### UI-only Next.js development

~~~bash
npm run dev:next
~~~

Use this for isolated UI work. It does not replace Netlify Dev for OAuth callbacks, report functions or database-backed routes.

## 3. Available npm scripts

| Command | What it does |
|---|---|
| npm run dev | Starts Netlify Dev |
| npm run dev:next | Starts Next.js directly for UI-only work |
| npm run build | Builds the Next.js production application |
| npm start | Starts the built Next.js server |
| npm test | Runs node:test suites in tests/ |
| npm run typecheck | Runs TypeScript without emitting files |
| npm run lint | Runs ESLint |
| npm run check | Runs tests, typecheck, lint and production build in sequence |

Before committing a code change, run:

~~~bash
npm run check
~~~

## 4. CI workflow

The GitHub Actions workflow is .github/workflows/ci.yml. It runs on pushes and pull requests.

The workflow:
1. Checks out the repository.
2. Sets up the Node version from .nvmrc.
3. Installs npm dependencies.
4. Runs npm run check.

A successful CI run proves that the automated tests, TypeScript, ESLint and Next.js build passed for that commit. It does not prove that live OAuth, GitHub API quota, Netlify Database, AI Gateway or social-sharing integrations are correctly configured in production.

## 5. Test coverage

The test suite currently covers:

| Area | Representative tests |
|---|---|
| Annual analytics | Calendar totals, active days, streaks, project categories and technology evidence |
| Monthly data | Twelve-month structure, date availability, missing repository data and representative commit filtering |
| Chapters | Active/empty/future states, quiet-month copy, month comparisons and timeline highlights |
| Story recap | Eight-slide story content and report-derived values |
| Session security | Cookie encryption, expiry and session handling |
| OAuth status | Configuration flags without exposing credentials |
| Public redaction | Project, commit and technology visibility rules |
| Migration | Required table, constraints and index exist in the SQL migration |
| UX regression | Journey layout, safe-area behavior, onboarding order, share card layout and public sharing rules |

The tests are a mix of pure unit tests and source/markup regression tests. They do not replace a real browser walkthrough on a phone or an end-to-end test using production-like credentials.

## 6. Manual integration test plan

### Entry and identity
- Open the welcome screen.
- Confirm the demo is labelled fictional.
- Test a valid GitHub username.
- Test a GitHub profile URL, including a URL with a repository path or query string.
- Test malformed URLs and invalid usernames.
- Connect GitHub and confirm the actual username/avatar appear.
- Log out and confirm the session is cleared.

### Report generation
- Tick the AI-analysis consent box before starting.
- Confirm the analysis UI reports real stage events rather than a fake percentage.
- Confirm discovered repositories appear as the server returns them.
- Test an account with no qualifying public repositories.
- Test an account with a large repository history.
- Test retry and cancellation after a network/API error.
- Confirm the report's as-of date and coverage disclosure are accurate.

### Journey and chapters
- Confirm a new journey starts at January.
- Select all twelve month markers.
- Scroll from January through December on a phone.
- Confirm the fixed map dock does not cover the month nodes.
- Test the jump-to-month control.
- Open a chapter, use previous/next navigation and return to the map.
- Test quiet months and future months.
- Expand and collapse project, skill, commit and comparison sections.
- Open and close repository details, including Escape and mobile viewport behavior.

### Sharing
- Switch between Story, Post and Landscape.
- Switch all five themes.
- Cycle through card types.
- Toggle statistics, avatar, name, glow and frame.
- Confirm the preview updates and text is not clipped.
- Download PNG and verify the exported dimensions.
- Copy the caption.
- Publish only from the connected owner's own report.
- Test each visibility setting and inspect the resulting public report.
- Open the public URL in a signed-out browser.
- Test social links and unpublish.
- Confirm an unpublished link becomes unavailable.

### External integrations
- Test OAuth callback URL and session cookies on the real Netlify domain.
- Test GitHub GraphQL response and rate-limit handling.
- Test Netlify Database connectivity.
- Test AI Gateway or direct AI provider configuration.
- Test public metadata and Open Graph image generation.

## 7. Safe development patterns

### Keep analytics deterministic

Put factual calculations in lib/analytics.js, lib/monthly.js or lib/chapters.js. Keep UI components focused on presentation and interaction.

If adding a metric:
1. Identify its exact source field.
2. Define what the value means.
3. Keep it distinct from similar GitHub metrics.
4. Preserve unavailable/null separately from zero.
5. Add unit tests.
6. Update the data/privacy guide and relevant UI labels.

### Never invent monthly activity

Monthly totals must be calculated from dated calendar entries or a dated monthly GitHub query. Do not distribute annual counts across months. Do not infer a historical project or skill from a current manifest.

### Keep AI optional and bounded

AI must receive only the data approved for the report. Never add OAuth tokens, secrets, private repository metadata or source code to the prompt. Validate model output against the input evidence and keep factual statistics outside the model's control.

### Keep public redaction centralized

When changing public visibility, update lib/redact.js and add tests. Redaction must happen before persistence, not only in the browser. Ensure AI prose cannot reintroduce hidden project or technology details.

### Add database migrations

For a schema change:
1. Add a new timestamped SQL migration under netlify/database/migrations/.
2. Keep it safe to run in the Netlify migration flow.
3. Update the code that reads/writes the schema.
4. Add or update migration tests.
5. Update architecture and deployment documentation.

Do not add DATABASE_URL for hosted Netlify Database. Do not use drizzle-kit push against it.

### Preserve the production runtime

The current production application is Next.js on Netlify. Do not reintroduce a parallel Vite app or move the production branch casually. Review netlify.toml and the deployment guide before changing the build or hosting adapter.

## 8. Accessibility and responsive review

Test at minimum:
- 360px, 375px, 390px and 430px phone widths.
- Tablet widths.
- Desktop and large desktop.
- Keyboard-only navigation.
- Visible focus states.
- Escape handling for dialogs.
- Screen-reader labels for controls.
- Readable contrast across share themes.
- Reduced-motion preferences.
- No horizontal overflow.
- Safe-area insets and fixed controls on mobile.

The journey map is a major interaction surface. Check that decorative foreground scenery stays behind interactive month nodes and that the fixed dock leaves enough scroll space at the end of the map.

## 9. Before you open or merge a pull request

- Re-read AGENTS.md and the relevant product specification.
- Confirm the change is on the intended branch.
- Review the complete diff.
- Run npm run check.
- Test the affected flow in a browser.
- Update docs and tests.
- Check GitHub Actions.
- Verify the Netlify production branch before merging anything that could trigger a production deployment.

The current repository snapshot has one default branch and no open pull requests. Recheck GitHub before any future merge operation; repository state can change.
