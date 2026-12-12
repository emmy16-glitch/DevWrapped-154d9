import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chapter, monthState, timelineHighlights, archetype, pctChange } from '../lib/chapters.js';
import { buildMonthly } from '../lib/monthly.js';
import { sample } from '../lib/sample.js';

test('pctChange is null without a previous value instead of inventing growth', () => {
  assert.equal(pctChange(10, 0), null);
  assert.equal(pctChange(15, 10), 50);
  assert.equal(pctChange(5, 10), -50);
});

test('monthly build is calendar-based, covers all twelve months and flags future months', () => {
  const days = [{ date: '2026-01-03', contributionCount: 4 }, { date: '2026-01-20', contributionCount: 2 }, { date: '2026-02-01', contributionCount: 0 }];
  const monthly = buildMonthly({ days, raw: { complete: false, byMonth: {} }, repos: [], asOf: '2026-03-10' });
  assert.equal(monthly.length, 12);
  assert.equal(monthly[0].total, 6);
  assert.deepEqual(monthly[0].weeks, [4, 0, 2, 0]);
  assert.equal(monthly[0].activeDays, 2);
  assert.equal(monthly[2].available, true);
  assert.equal(monthly[3].available, false);
  assert.equal(monthly[0].commits, null, 'no repository-level data must stay null, not zero');
});

test('chapters never invent activity for future or empty months', () => {
  const r = { stats: { total: 6 }, monthly: buildMonthly({ days: [{ date: '2026-01-03', contributionCount: 6 }], repos: [], asOf: '2026-03-10' }) };
  assert.equal(monthState(r, 0), 'active');
  assert.equal(monthState(r, 1), 'empty');
  assert.equal(monthState(r, 8), 'future');
  assert.match(chapter(r, 1).narrative, /No public GitHub contributions/);
  assert.match(chapter(r, 8).narrative, /has not happened yet/);
  assert.equal(chapter(r, 8).repos.length, 0);
});

test('sample report yields chapters, highlights and an archetype', () => {
  const r = sample();
  assert.equal(r.sample, true);
  const c = chapter(r, 8);
  assert.equal(c.state, 'active');
  assert.ok(c.repos.length > 0 && c.mo.keyCommits.length > 0);
  assert.ok(c.delta === null || Number.isInteger(c.delta));
  assert.ok(timelineHighlights(r).length >= 1);
  assert.equal(archetype(r).name, 'The Builder');
  assert.equal(chapter(r, 11).state, 'active');
  const early = sample(); early.monthly[11].available = false;
  assert.equal(chapter(early, 11).state, 'future');
});

test('busiest-month insight compares its share of the full year', () => {
  const r = { stats: { total: 1000 }, monthly: Array.from({ length: 12 }, (_, month) => ({ month, available: month < 3, total: month === 1 ? 360 : month === 0 ? 300 : month === 2 ? 340 : 0, activeDays: month === 1 ? 20 : 10, repos: [] })) };
  assert.match(chapter(r, 1).insight, /36% of your recorded GitHub contributions/);
});

test('large bulk commit diffs do not dominate monthly key-commit highlights', () => {
  const keyCommits = { complete: true, byMonth: { 0: [
    { oid: 'large', message: 'Generated bundle update', date: '2026-01-12', additions: 26000, deletions: 0, url: 'https://github.com/demo/app/commit/large' },
    { oid: 'normal', message: 'Add settings page', date: '2026-01-13', additions: 180, deletions: 24, url: 'https://github.com/demo/app/commit/normal' },
  ] } };
  const monthly = buildMonthly({ days: [{ date: '2026-01-12', contributionCount: 5 }], raw: { complete: false, byMonth: {} }, keyCommits, repos: [], asOf: '2026-01-31' });
  assert.deepEqual(monthly[0].keyCommits.map((commit) => commit.oid), ['normal']);
  assert.equal(monthly[0].bulkCommitsOmitted, 1);
});

test('quiet opening chapters use month-specific context instead of identical repeated copy', () => {
  const r = { monthly: Array.from({ length: 12 }, (_, month) => ({ month, available: true, total: month === 5 ? 13 : 0, activeDays: month === 5 ? 1 : 0, repos: [] })) };
  const jan = chapter(r, 0), feb = chapter(r, 1), may = chapter(r, 4);
  assert.match(jan.narrative, /January/);
  assert.match(feb.narrative, /February/);
  assert.match(may.insight, /June/);
  assert.notEqual(jan.insight, feb.insight);
});
