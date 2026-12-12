# DevWrapped 2026 — Release Checklist

Use this checklist before and after any production release.

## 1. Repository and branch

- [ ] Confirm the repository is emmy16-glitch/DevWrapped-154d9.
- [ ] Recheck the current default branch in GitHub.
- [ ] Recheck all branches and confirm no unmerged work is being ignored.
- [ ] Recheck open pull requests; do not create unnecessary PRs.
- [ ] Confirm Netlify Production still deploys the intended branch.
- [ ] Confirm the working tree/diff contains only intended changes.
- [ ] Do not assume a main branch exists; verify it first.

## 2. Code quality

- [ ] Run npm run check.
- [ ] Confirm all tests pass.
- [ ] Confirm TypeScript passes.
- [ ] Confirm ESLint passes.
- [ ] Confirm Next.js production build passes.
- [ ] Review GitHub Actions for the exact release commit.
- [ ] Check for leaked secrets, debug output and unintended sample data.

## 3. Product and responsive checks

- [ ] Welcome, OAuth and public-profile entry paths.
- [ ] Consent before report generation.
- [ ] Analysis progress, retry and error states.
- [ ] Reveal and overview.
- [ ] Story recap.
- [ ] January-to-December journey and month selection.
- [ ] Quiet/future month states.
- [ ] Monthly chapter data and navigation.
- [ ] Repository modal.
- [ ] Share Studio themes, formats, card types and controls.
- [ ] PNG export and caption copy.
- [ ] Mobile safe areas, dock overlap and horizontal overflow.
- [ ] Keyboard navigation and reduced-motion behavior.

## 4. Integration checks

- [ ] Production OAuth callback matches the GitHub OAuth App.
- [ ] Session cookie is created and logout clears it.
- [ ] GitHub profile and repository lookup work.
- [ ] GitHub API errors and rate limits are handled.
- [ ] AI works when configured; factual report still works when AI fails.
- [ ] Netlify Database health check succeeds.
- [ ] Publish works only for the connected owner.
- [ ] Public visibility options redact the stored report correctly.
- [ ] Public report loads while signed out.
- [ ] Unpublish deletes the public report and invalidates its URL.
- [ ] Open Graph/Twitter preview route works.

## 5. Production deployment

- [ ] Trigger/observe the Netlify production deployment from the approved branch.
- [ ] Confirm the deploy's branch and commit SHA.
- [ ] Wait until Netlify reports Published.
- [ ] Confirm the production URL serves the new version.
- [ ] Complete the smoke tests in DEPLOYMENT_AND_OPERATIONS.md.
- [ ] Record the GitHub Actions run and Netlify deploy ID.
- [ ] Keep the last known-good Published deployment available for rollback.

## 6. After release

- [ ] Recheck the production site on a phone and desktop.
- [ ] Recheck OAuth, report generation, AI and database paths.
- [ ] Record unresolved issues honestly.
- [ ] Update this documentation if architecture, configuration or operating steps changed.
- [ ] Do not claim a live integration passed unless it was actually tested.
