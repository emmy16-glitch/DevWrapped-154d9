# DevWrapped 2026 — Deployment and Operations

This guide covers the current Netlify production setup, environment variables, database migrations, deployment lifecycle, smoke tests and troubleshooting.

## 1. Current production source of truth

Repository: https://github.com/emmy16-glitch/DevWrapped-154d9

Verified repository state on 12 December 2026:

- Default branch: migration/netlify-nextjs-ui.
- It is the only branch currently listed by GitHub.
- There are no open pull requests.
- A branch named main does not currently exist.
- The Netlify Production screen supplied for this project shows production deploys coming from migration/netlify-nextjs-ui.

Treat migration/netlify-nextjs-ui as the canonical application branch while Netlify is configured to deploy it. Do not rename it, change the default branch, create a second main branch or switch the Netlify production branch as part of routine work. If a future migration is necessary, prepare and test it as a separate release plan with explicit Netlify configuration and rollback steps.

The current codebase is Next.js. The Vite + Netlify Functions build described in earlier migration discussions is not the current working tree.

## 2. Netlify build configuration

The repository's netlify.toml defines:

| Setting | Current value |
|---|---|
| Build command | npm run build |
| Publish directory | .next |
| Node version | 22 |
| Functions directory | netlify/functions |
| Functions bundler | esbuild |
| Next.js adapter | Netlify-managed OpenNext adapter |

Netlify automatically detects and manages the Next.js OpenNext adapter. Do not add a second publish pipeline or deploy a static Vite output over this application.

## 3. What happens after a Git push

A push to the production branch can trigger:
- GitHub Actions CI.
- A Netlify production build.

The deployment lifecycle is:

1. Netlify checks out the configured branch and commit.
2. It installs dependencies and runs npm run build.
3. The Next.js/OpenNext adapter prepares the deploy output and functions.
4. Netlify creates a deploy and runs its deploy checks.
5. The new version becomes live only when Netlify marks the production deploy Published.

While a new production deploy is Building, visitors continue seeing the previous published deployment. A successful GitHub Actions build is useful evidence, but it is not the same as a successful Netlify production deploy.

After every production push, inspect the exact commit shown in Netlify. Confirm the deployment is Published before announcing the release.

## 4. Required environment variables

Set secrets in Netlify site environment configuration, not in the repository.

| Variable | Requirement | Purpose |
|---|---|---|
| GITHUB_CLIENT_ID | Required for OAuth | GitHub OAuth App client ID |
| GITHUB_CLIENT_SECRET | Required for OAuth | GitHub OAuth App secret |
| SESSION_SECRET | Required for sessions | Random secret of at least 32 characters |
| GITHUB_TOKEN | Optional | Server-side read-only token for public-profile lookup without OAuth |
| PUBLIC_URL | Recommended | Canonical public origin, including HTTPS |
| AI_MODEL | Optional | Model override; default is gpt-4.1-mini |
| OPENAI_API_KEY | Optional | Direct provider credentials when Netlify AI Gateway is not used |

When Netlify AI Gateway is enabled, the runtime may expose NETLIFY_AI_GATEWAY_KEY and NETLIFY_AI_GATEWAY_URL. The application prefers these when both are available. Do not put secrets in NEXT_PUBLIC_ variables.

For exact OAuth App registration and callback setup, follow NETLIFY_GITHUB_OAUTH_SETUP.md.

## 5. GitHub OAuth configuration

The production GitHub OAuth App callback must exactly match:

~~~text
https://YOUR-PRODUCTION-HOST/api/auth/callback
~~~

Replace the host with the real primary production hostname. Set PUBLIC_URL to the same canonical origin.

The current app requests read:user only. Do not add repo scope without a separate privacy/security review. OAuth is for connecting the signed-in user. Public-profile lookup is a separate server-token path and cannot publish on behalf of another person.

After changing OAuth environment variables:
1. Save the variables in the Production deploy context.
2. Trigger a new production deploy.
3. Wait for Published.
4. Check GET /api/auth/me.
5. Test Connect GitHub and the complete callback.
6. Test logout and reconnect.

Never paste secrets into a deployment note or commit.

## 6. Netlify Database

The application uses @netlify/database and the migration:

netlify/database/migrations/202612110001_create_wrapped_reports.sql

The migration creates the wrapped_reports table, a unique owner_login, a JSONB report, timestamps and a created_at index.

Netlify provisions and manages the database integration and applies committed migrations during deployment. Link the local Netlify CLI to the correct site to test database-backed development.

Important:
- Do not add DATABASE_URL for the hosted Netlify Database integration.
- Do not use drizzle-kit push.
- Do not make manual schema changes that are absent from the repository.
- Add every schema change as a new committed SQL migration.
- Test both the database health route and publish/read/unpublish flows.

GET /api/health executes SELECT 1. A successful response proves the application can reach the database at that moment; it does not prove OAuth, GitHub API or AI Gateway availability.

## 7. AI provider configuration

The report function attempts AI enrichment after factual GitHub report generation. It does not require AI to calculate the factual contribution record.

Provider selection:
1. If both NETLIFY_AI_GATEWAY_KEY and NETLIFY_AI_GATEWAY_URL are available, the OpenAI SDK uses the Netlify AI Gateway endpoint and key.
2. Otherwise the SDK uses the direct OpenAI-compatible environment, including OPENAI_API_KEY.
3. AI_MODEL can override the default model name.

If AI fails, the report should still complete with factual statistics and deterministic chapter content. The UI should display the AI error message without exposing credentials. Inspect the Netlify Function logs for provider diagnostics, but never log tokens, prompts or full report data.

## 8. Production smoke test

After Netlify reports Published, use the primary production URL.

### Availability and configuration
- Open the homepage.
- Request /api/health and confirm the database check succeeds.
- Request /api/auth/me and inspect only the returned configuration flags.
- Confirm the production hostname and OAuth callback are correct.

### GitHub
- Connect a GitHub account.
- Confirm the correct username and avatar.
- Complete OAuth callback.
- Start report generation only after the explicit consent step.
- Confirm real progress events and repository discovery.
- Try public-profile lookup without OAuth if GITHUB_TOKEN is configured.
- Confirm the public lookup cannot publish another person's report.

### AI
- Confirm AI enrichment works when configured.
- Confirm a provider failure does not discard factual GitHub statistics.
- Confirm provider diagnostics do not expose secrets.

### Database and public report
- Publish from the signed-in owner's report.
- Open the returned /wrapped/:id URL in a signed-out browser.
- Confirm the public page and social preview render.
- Verify each visibility option removes the appropriate information.
- Unpublish from the owner session.
- Confirm the old public URL becomes unavailable.

### Mobile and desktop
- Test 360–430px widths and desktop.
- Scroll the journey from January to December.
- Check the bottom dock, safe-area spacing, month markers and chapter navigation.
- Test repository modal, story recap and share-card previews.
- Test Story, Square and Landscape exports.

## 9. Rollback

If a new production deployment causes a regression:

1. Stop making additional production pushes.
2. In Netlify Deploys, identify the last known-good Published deployment.
3. Use Netlify's deploy controls to publish/restore that known-good deployment.
4. Confirm the restored site loads and the critical flows work.
5. Record the failing commit and deployment ID.
6. Fix the issue on the canonical GitHub branch.
7. Run GitHub Actions CI and a Netlify deploy preview or controlled production deploy before releasing again.

Do not delete a working deployment or force-push the production branch as a first response. A Netlify rollback restores deployed code; it does not automatically reverse database migrations or data changes. Database rollback must be planned separately.

## 10. Troubleshooting

| Symptom | Likely cause | First checks |
|---|---|---|
| GitHub sign-in is not configured | Missing OAuth client ID, client secret or session secret | Netlify Production environment variables; redeploy |
| GitHub redirect URI mismatch | Callback URL and production origin differ | OAuth App callback and PUBLIC_URL |
| Public profile lookup asks for a token | GITHUB_TOKEN is not configured | Add a restricted server-side read-only token or use OAuth |
| Report generation fails | GitHub token, GraphQL error, rate limit or network issue | Netlify report Function logs; GitHub quota; retry |
| AI narrative unavailable | Gateway credentials/model/provider quota issue | NETLIFY_AI_GATEWAY settings, OPENAI_API_KEY, AI_MODEL and Function logs |
| Health endpoint returns 503 | Database not provisioned, migration missing or database unavailable | Netlify Database integration and deploy migration logs |
| Public report unavailable | Invalid/unpublished ID or database issue | Confirm share ID and database health |
| New UI not visible | Production deploy is still building or wrong branch is deployed | Netlify deploy status, branch and commit SHA |
| Mobile month nodes are covered | Map scenery/dock stacking or safe-area regression | JourneyMap layers, CSS z-index and scroll runway |
| Share image text is clipped | Format-specific canvas layout | Share Studio format and shareCard drawing logic |

## 11. Deployment records and evidence

For each release, record:
- Git commit SHA and branch.
- GitHub Actions run URL and conclusion.
- Netlify deploy ID.
- Netlify branch/ref and deployed commit SHA.
- Build status and Published timestamp.
- OAuth, GitHub lookup, AI and database smoke-test results.
- Any known limitation or rollback decision.

Do not label a deployment live until Netlify confirms Published and the primary URL has been checked.
