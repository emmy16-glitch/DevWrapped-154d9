# Instructions for AI coding agents — DevWrapped

Read these instructions before changing the repository.

## 1. Understand the product and current runtime

Read:
1. README.md.
2. docs/DEVWRAPPED_IMPLEMENTATION_MASTER_PLAN.md.
3. docs/ARCHITECTURE.md.
4. docs/DATA_AND_PRIVACY.md.
5. docs/DEVELOPMENT_AND_TESTING.md.
6. docs/DEPLOYMENT_AND_OPERATIONS.md.
7. docs/design-references/README.md.
8. Every tracked PNG in docs/design-references/ at readable resolution.
9. package.json, .env.example, netlify.toml and .nvmrc.
10. The relevant frontend, analytics, GitHub, OAuth, database, AI and test files before editing them.

The current application is **Next.js App Router + React on Netlify**, with Netlify Functions and Netlify Database. Do not treat an old Vite description or an earlier migration conversation as the current architecture.

## 2. Current repository and release branch

Repository: https://github.com/emmy16-glitch/DevWrapped-154d9

Verified on 12 December 2026:
- Default branch: migration/netlify-nextjs-ui.
- It is the only branch currently listed by GitHub.
- GitHub reports no open pull requests.
- A main branch does not currently exist.
- The Netlify Production deployment screenshot shows migration/netlify-nextjs-ui as the production source branch.

This is the canonical source branch while Netlify remains configured this way. Do not create a second implementation, open a PR unnecessarily, rename the branch, force-push, or change the Netlify production branch without a deliberate migration plan and user approval. Always recheck GitHub and Netlify before future merge/deployment operations because the state can change.

Do not say that changes are merged into main. If there is only one branch and no PRs, there is nothing waiting to be merged; commit intended changes directly to the current default branch only when authorized.

## 3. Product rules

DevWrapped turns a developer's actual 2026 GitHub activity into an illustrated annual story. The required flow is:

- Welcome and GitHub connection/public-profile lookup/demo.
- Real repository discovery and analysis progress.
- Grand reveal.
- Wrapped overview and story recap.
- Interactive January–December journey map.
- Twelve monthly chapters.
- Repository details modal.
- Share customization studio.
- Optional public interactive Wrapped.

The illustrated fantasy world is a presentation device, not a game. Do not add XP, coins, quests, competitive scores, levels or forced reward mechanics.

Preserve existing working features. Every visible control must perform its advertised action. Keep mobile a first-class experience and preserve keyboard accessibility, focus states and reduced-motion support.

## 4. Design references

The repository tracks nine PNG references:
- 01-public-wrapped-summary.png
- 02-grand-reveal-curtain-opening.png
- 03-share-customization-studio.png
- 04-welcome-github-connection.png
- 05-github-analysis-and-repository-discovery.png
- 06-interactive-january-december-journey-map.png
- 07-month-chapter-april-builder-phase.png
- 09-scrolling-parallax-journey-map.png
- 10-month-chapter-september-momentum-phase.png

The repository-modal reference (image 08) was supplied separately and is not tracked as a PNG in the current tree. Its requirements are described in the design-reference index and implemented in RepoModal.tsx. Do not claim that image 08 is a tracked file.

Use reference images as visual guidance, not as flattened page backgrounds. Recreate the interface with real components and state.

## 5. Architecture invariants

- Keep the Next.js App Router application and Netlify OpenNext deployment.
- Keep Netlify Functions in netlify/functions/.
- Keep GitHub API/report assembly in lib/github.js and related modules.
- Keep factual calculations deterministic in lib/analytics.js, lib/monthly.js and lib/chapters.js.
- Keep OAuth/session secrets server-side.
- Keep GitHub OAuth scope at read:user unless a separate privacy/security decision approves a change.
- Keep sessions encrypted, HTTP-only and same-origin protected where required.
- Keep AI enrichment optional and evidence-bounded.
- Never send OAuth tokens, private repository details or source code to AI.
- Keep Netlify Database access through @netlify/database.
- Add schema changes as SQL migrations under netlify/database/migrations/.
- Do not add DATABASE_URL for hosted Netlify Database.
- Do not run drizzle-kit push against the hosted database.
- Apply public-report redaction in lib/redact.js before persistence.
- Only the connected owner may publish their own report.
- Keep demo data visibly fictional and non-publishable.

## 6. Data correctness rules

- Use the GitHub contribution calendar for daily and monthly contribution totals.
- Do not distribute annual totals to invent monthly activity.
- Keep commits, pull requests, issues and reviews as separate metrics.
- Keep missing/unavailable data distinct from a measured zero.
- Do not treat current stars as historical stars.
- Do not treat current dependency manifests as proof of when a technology was learned.
- Do not describe a language/dependency signal as proof of mastery.
- Do not infer a project's purpose from its name alone.
- Do not invent commits, repositories, achievements, skills, metrics or historical claims.
- Preserve and explain API coverage limits.

## 7. Safe implementation workflow

1. Inspect the current branch, working files and related tests.
2. Read the relevant documentation and code before editing.
3. Identify the smallest safe change.
4. Implement the actual behavior; do not stop at a plan or mockup.
5. Add or update tests for changed behavior.
6. Update README/docs when product behavior, architecture, setup or operations change.
7. Run npm run check.
8. Review the full diff for secrets, dead controls, regressions and misleading claims.
9. Check GitHub Actions for the exact commit.
10. Verify Netlify Production branch and deployment status before declaring a release live.

Do not force-push or delete history to make branches look clean. Do not close or merge a PR without inspecting its contents and confirming the intended outcome.

## 8. Required commands

Use Node.js 22.

~~~bash
npm install
npm test
npm run typecheck
npm run lint
npm run build
npm run check
~~~

For full local Netlify runtime:

~~~bash
npx netlify login
npx netlify link
npm run dev
~~~

For UI-only Next.js development use npm run dev:next. It does not replace Netlify Functions or Netlify Database integration testing.

## 9. Completion report

When a task is finished, report:
- What changed.
- Which files changed.
- Which tests and builds actually ran.
- The exact CI result for the commit.
- Whether the Netlify production deploy was Published and the deployed SHA.
- Which external integrations were actually exercised.
- Any remaining issue or limitation.

Never claim that OAuth, AI, database publishing or a production deployment passed if it was not actually tested.
