# DevWrapped 2026 — Approved Design References

The design references define the intended visual language and product flow. They are concept references, not sources of real user data.

## 1. Asset status

The current repository tracks **nine PNG reference assets**:
- Images 01–07.
- Image 09.
- Image 10.

The repository-modal reference (image 08) was supplied separately during the project and is not a tracked PNG in the current repository. Its requirements are represented in this index and in the repository modal implementation. Do not refer to image 08 as a file that can be opened from this repository.

The UI scene artwork used by the app is separately implemented as original lightweight SVG assets in public/art/.

## 2. Image index

| Reference | Screen / purpose | Design and interaction intent |
|---|---|---|
| 01-public-wrapped-summary.png | Public Wrapped summary | Developer identity, avatar, annual statistics, timeline highlights, featured repositories and entry into the full journey |
| 02-grand-reveal-curtain-opening.png | Grand reveal | Opening curtains, particles/confetti, clear journey-ready message and working Begin Journey action |
| 03-share-customization-studio.png | Share customization | Theme and format selection, live preview, content/stat selection, export, public link and real social-share actions |
| 04-welcome-github-connection.png | Welcome/onboarding | DevWrapped identity, GitHub OAuth, public-profile lookup and fictional demo entry |
| 05-github-analysis-and-repository-discovery.png | Analysis | Connected identity/avatar, discovered repositories, actual progress stages and useful loading/error states |
| 06-interactive-january-december-journey-map.png | Full-year journey | Illustrated winding twelve-month path, clickable month markers, jump-to-month navigation, layered scenery and active-month state |
| 07-month-chapter-april-builder-phase.png | Monthly chapter | Chapter title/narrative, monthly statistics, repository cards and expandable evidence sections |
| 08-repository-details-pooltrace-modal.png | Repository detail modal (separately supplied) | Contextual repository information, evidence-backed stack, key moments, close action and real GitHub repository link |
| 09-scrolling-parallax-journey-map.png | Journey map motion | Scroll-linked camera, layered parallax, ambient scenery, glowing path and active-month tooltip |
| 10-month-chapter-september-momentum-phase.png | Expanded monthly chapter | Richer evidence view, commit highlights, month comparisons and interactive sections |

## 3. Data integrity

Any names, repository details, numbers, stars, dates, commit messages, user counts, skills or achievements visible in the mockups are illustrative. They must never be copied into a real report.

All live report values must be derived from the connected or public GitHub data actually retrieved. If the API does not expose a reliable value, show it as unavailable, omit it or explain the limitation. Do not infer historical monthly activity from annual totals.

See docs/DATA_AND_PRIVACY.md for the exact metric definitions and coverage boundaries.

## 4. Product and interaction contract

1. Rebuild the interface as real components. Do not use the screenshots as flattened page backgrounds.
2. Use the real GitHub identity/avatar after OAuth. Keep the mascot fallback if an avatar cannot be loaded.
3. Public-profile mode must work without OAuth and must disclose that it cannot see private account data.
4. Repository cards, languages, contribution counts, commit highlights and project details must come from real GitHub responses.
5. All twelve month nodes must be selectable. Jump-to-month, scroll and map navigation must work.
6. Monthly chapters must distinguish active, quiet and future months.
7. Repository cards must open the contextual repository modal. Close, Escape and Open Repository actions must work.
8. Share Studio controls must update the live preview. PNG export and share/copy actions must work.
9. Public publishing must be opt-in, owner-only and subject to the selected visibility settings.
10. Motion should be purposeful and performant. Respect reduced-motion preferences and keep the app usable on mid-range phones.
11. Every visible control must work; do not leave decorative buttons that appear interactive.
12. Do not fabricate facts or overstate what a contribution, language or dependency proves.

## 5. Responsive and accessibility review

Compare the implemented UI with the references at phone, tablet and desktop widths. In particular:
- Preserve the map's interactive month-node layer above decorative foreground scenery.
- Reserve enough scroll runway for the first/last month nodes to remain reachable around the fixed dock.
- Respect safe-area insets on phones.
- Prevent horizontal overflow and clipped date labels.
- Keep touch targets and text readable.
- Ensure dialogs, controls and navigation work with keyboard and assistive technology.
- Respect prefers-reduced-motion.

The master product specification is in docs/DEVWRAPPED_IMPLEMENTATION_MASTER_PLAN.md. Current code locations and runtime responsibilities are mapped in docs/ARCHITECTURE.md.
