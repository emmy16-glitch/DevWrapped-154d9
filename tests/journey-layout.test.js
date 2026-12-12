import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('journey month nodes render above foreground scenery and have scroll room above the fixed dock', async () => {
  const css = await readFile(new URL('../src/app/globals.css', import.meta.url), 'utf8');
  assert.match(css, /\.nodes\s*\{\s*z-index:\s*6;/);
  assert.match(css, /\.node\.cur\s*\{\s*z-index:\s*7;/);
  assert.match(css, /\.map-wrap\s*\{[^}]*padding-bottom:\s*calc\(156px\s*\+\s*env\(safe-area-inset-bottom/s);
  assert.match(css, /\.map-dock\s*\{[^}]*bottom:\s*calc\(84px\s*\+\s*env\(safe-area-inset-bottom(?:,\s*0px)?\)/s);
  const map = await readFile(new URL('../src/components/JourneyMap.tsx', import.meta.url), 'utf8');
  assert.match(map, /quietPrefix = firstActive >= 3/);
  assert.match(map, /Quiet start/);
  const app = await readFile(new URL('../src/components/DevWrapped.tsx', import.meta.url), 'utf8');
  assert.match(app, /function defaultMonth\(\) \{ return 0; \}/);

});
