# Configure GitHub sign-in for DevWrapped on Netlify

This guide configures GitHub OAuth for the current Next.js + Netlify production application.

The OAuth endpoints are implemented in netlify/functions/auth.js and are exposed as:
- GET /api/auth/me
- GET /api/auth/login
- GET /api/auth/callback
- POST /api/auth/logout

If OAuth is not configured, the app displays an explanatory setup message. Public-profile lookup is a separate mode and requires an optional server-side GITHUB_TOKEN.

## 1. Confirm the production site and branch

Repository: https://github.com/emmy16-glitch/DevWrapped-154d9

The repository's default branch and the Netlify Production source branch were verified as migration/netlify-nextjs-ui on 12 December 2026. Confirm the current branch in GitHub and Netlify before making configuration changes. Do not assume a main branch exists.

Open the correct Netlify site and identify its primary production hostname. Use that exact HTTPS origin for the OAuth callback and PUBLIC_URL.

## 2. Create a GitHub OAuth App

While signed in to the GitHub account that owns the OAuth app:

1. Open GitHub Settings.
2. Open Developer settings.
3. Open OAuth Apps.
4. Select New OAuth App.
5. Set the application name to DevWrapped 2026.
6. Set Homepage URL to the primary production site, for example https://YOUR-SITE.netlify.app.
7. Set Authorization callback URL to https://YOUR-SITE.netlify.app/api/auth/callback.
8. Register the app.
9. Copy the Client ID.
10. Generate a Client secret and store it securely.

Replace YOUR-SITE with the actual primary Netlify hostname. Do not use a deploy-specific preview URL as the production callback.

The current implementation requests only the read:user scope. This is intentionally narrow. It does not request the broad repo scope and does not retrieve private repository source code. Do not expand OAuth scopes without a separate privacy/security decision and clear product consent.

## 3. Add Netlify environment variables

In the correct Netlify site, open Site configuration → Environment variables.

Add the following values to the Production deploy context:

| Variable | Value |
|---|---|
| GITHUB_CLIENT_ID | Client ID from the GitHub OAuth App |
| GITHUB_CLIENT_SECRET | Client secret from the GitHub OAuth App |
| SESSION_SECRET | Cryptographically random value of at least 32 characters |
| PUBLIC_URL | Canonical production origin, e.g. https://YOUR-SITE.netlify.app |

Optional:

| Variable | Purpose |
|---|---|
| GITHUB_TOKEN | Server-side read-only token for public-profile URL lookup when the visitor has not connected with OAuth |
| OPENAI_API_KEY | Direct AI provider key if Netlify AI Gateway is not providing credentials |
| AI_MODEL | Model override; defaults to gpt-4.1-mini |

When Netlify AI Gateway is enabled, the runtime may provide NETLIFY_AI_GATEWAY_KEY and NETLIFY_AI_GATEWAY_URL. The app uses these first when both are available. Do not prefix any secret with NEXT_PUBLIC_.

To generate a session secret locally:

~~~bash
openssl rand -base64 48
~~~

Copy the generated value directly into Netlify. Do not commit it or paste it into chat, source files or logs.

## 4. Local OAuth testing

The production OAuth App callback must match the production hostname exactly. For local testing, use a separate development OAuth App with the local Netlify Dev callback, or temporarily configure a dedicated test callback and restore the production callback afterward.

When using Netlify Dev, confirm the local origin and callback path that the CLI reports. Do not assume the Next.js-only dev server provides the Netlify Function routes.

## 5. Redeploy

After saving environment variables:

1. Open Deploys in Netlify.
2. Trigger a deploy of the current production branch (clear cache only if there is a specific reason).
3. Confirm the deploy uses migration/netlify-nextjs-ui or the currently verified production branch.
4. Wait until Netlify reports Published.
5. Open the primary production site and test the OAuth flow.

Visitors continue seeing the previous published version while a new production deployment is Building.

## 6. Test the complete flow

1. Open the primary Netlify site in a private/incognito browser window.
2. Open /api/auth/me and confirm the returned flags show OAuth configured. This endpoint must not expose credentials.
3. Click Connect GitHub.
4. Approve the GitHub OAuth request.
5. Confirm the browser returns to DevWrapped.
6. Confirm the correct GitHub username and avatar appear.
7. Tick the AI-analysis consent box and start the 2026 Wrapped.
8. Confirm analysis stages, repository discovery and the final reveal.
9. Open the Share Studio and confirm only the connected owner can publish their own report.
10. Test logout, reconnect and a second GitHub account.

OAuth connection alone does not automatically send contribution data to AI. Report generation requires explicit consent.

## 7. Data coverage and privacy

- OAuth currently uses read:user.
- The report queries public repository metadata and contribution records.
- Contribution totals/calendar may include aggregate private/internal activity only when GitHub exposes it to the authenticated account.
- Private repository names, descriptions, code and dependency manifests are not collected.
- Public-profile URL lookup uses GITHUB_TOKEN and cannot access private account data.
- Public-profile lookup cannot publish on behalf of the profile owner.
- The GitHub token is encrypted into an HTTP-only session cookie and is not returned to browser JavaScript or sent to the AI provider.
- AI receives bounded contribution aggregates and public repository metadata, not OAuth tokens or source code.
- AI enrichment is optional. If AI credentials are absent, factual analytics and deterministic chapters should still work.
- Public publishing is opt-in and the stored report is redacted according to the owner's visibility choices.

## 8. Troubleshooting

| Problem | Checks |
|---|---|
| GitHub sign-in is not configured | Confirm GITHUB_CLIENT_ID, GITHUB_CLIENT_SECRET and SESSION_SECRET exist in the Production context; redeploy |
| redirect_uri mismatch | Compare the GitHub OAuth callback URL with PUBLIC_URL and the exact production hostname |
| Generic OAuth error | Check Netlify auth Function logs; verify the client ID/secret pair and callback |
| Profile connects but report fails | Check report Function logs, GitHub GraphQL response and API quota |
| Public profile lookup says token missing | Add a restricted server-side GITHUB_TOKEN or use Connect GitHub |
| AI narrative is unavailable | Check Netlify AI Gateway configuration, OPENAI_API_KEY, AI_MODEL, provider quota and report Function logs |
| Database health fails | Confirm Netlify Database is provisioned and its SQL migration has been applied |

Never log or share the OAuth client secret, session secret, GitHub token or AI provider key.
