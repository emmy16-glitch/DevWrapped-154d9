import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8');

test('welcome keeps the three paths visible and places consent before profile submission', async () => {
  const [welcome, css] = await Promise.all([read('../src/components/Onboarding.tsx'), read('../src/app/globals.css')]);
  assert.ok(welcome.indexOf('className="consent"') < welcome.indexOf('className="lookup"'));
  assert.match(welcome, /around 30 seconds/);
  assert.doesNotMatch(welcome, /Analyze public repos instantly/);
  assert.match(welcome, /fictional demo journey/);
  assert.match(css, /\.welcome-spacer\s*\{\s*flex:\s*0 0 10px/);
});

test('analysis uses one honest progress system and demo skips fake connection steps', async () => {
  const [onboarding, app] = await Promise.all([read('../src/components/Onboarding.tsx'), read('../src/components/DevWrapped.tsx')]);
  assert.doesNotMatch(onboarding, /className="stage-pills"|className="pp-steps"/);
  assert.match(onboarding, /Usually around 30 seconds/);
  assert.match(app, /const runDemo = \(\) =>/);
  assert.match(app, /setScreen\("reveal"\)/);
});

test('public publishing is owner-only, commit messages default off and social links require a public URL', async () => {
  const [studio, api] = await Promise.all([read('../src/components/ShareStudio.tsx'), read('../netlify/functions/report.js')]);
  assert.match(studio, /commits: false/);
  assert.match(studio, /!publicMode && isOwner && Boolean\(report\.connected\) && !report\.sample/);
  assert.match(studio, /const links = shareUrl \?/);
  assert.match(studio, /no automatic expiry/);
  assert.match(api, /if \(publish && !own\)/);
});

test('share cards avoid host subdomains, fit chips and distinguish landscape from story archetypes', async () => {
  const card = await read('../src/components/shareCard.ts');
  assert.match(card, /function chips[\s\S]*fit\(c, raw/);
  assert.match(card, /if \(land\) heading\("2026 at a glance"\)/);
  assert.match(card, /THE YEAR IN A SENTENCE/);
  assert.match(card, /c\.fillText\("DevWrapped", fx, fy\)/);
  assert.doesNotMatch(card, /c\.fillText\(o\.url/);
  assert.match(card, /rgba\(9,12,38,\.97\)/);
});

test('chapters show partial December, comparative insights and simpler navigation', async () => {
  const [chapter, overview, repo] = await Promise.all([read('../src/components/Chapter.tsx'), read('../src/components/Overview.tsx'), read('../src/components/RepoModal.tsx')]);
  assert.match(chapter, /December figures include activity through/);
  assert.match(chapter, /other \/ unclassified/);
  assert.match(chapter, /mo\.issues === 1 \? "issue" : "issues"/);
  assert.doesNotMatch(chapter, /className="journey-strip"|className="ch-progress"[\s\S]*<ol/);
  assert.match(overview, /Watch the story recap/);
  assert.match(overview, /className="data-trust"/);
  assert.match(repo, /compact\(v\)/);
  assert.match(repo, /SHORT\[i\]/);
});

test('public report chapters are deep-linkable and December dates are human-readable', async () => {
  const [app, ui, overview] = await Promise.all([read('../src/components/DevWrapped.tsx'), read('../src/components/ui.tsx'), read('../src/components/Overview.tsx')]);
  assert.match(app, /searchParams\.set\("view", "chapter"\)/);
  assert.match(app, /searchParams\.set\("month", String\(m \+ 1\)\)/);
  assert.match(app, /requestedView === "chapter" && validDeepMonth/);
  assert.match(ui, /export const dateLabel/);
  assert.match(overview, /dateLabel\(report\.asOf\)/);
});
