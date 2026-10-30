import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';

const source = await readFile(new URL('../lib/crimson-thread.ts', import.meta.url), 'utf8');
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } });
const { threadPoint, threadLight } = await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`);

test('the spine joins with continuous position and tangent at period boundaries', () => {
  for (const [compact, width, period] of [[false, 1536, 2400], [true, 390, 1900]]) {
    for (const seam of [-period, 0, period, 10 * period]) {
      const a = threadPoint(seam - .01, width, compact);
      const b = threadPoint(seam, width, compact);
      const c = threadPoint(seam + .01, width, compact);
      assert(Math.hypot(c.x - a.x, c.y - a.y) < 1, 'No jump at a repeated curve');
      assert(Math.abs((b.x - a.x) - (c.x - b.x)) < .001, 'Continuous horizontal tangent');
      assert(Math.abs((b.y - a.y) - (c.y - b.y)) < .001, 'Continuous vertical tangent');
    }
  }
});

test('long pages stay finite and the desktop route contains an organic returning loop', () => {
  let returns = 0;
  let last = threadPoint(0, 1536, false);
  for (let distance = 8; distance < 100000; distance += 8) {
    const point = threadPoint(distance, 1536, false);
    assert(Number.isFinite(point.x) && Number.isFinite(point.y));
    assert(point.x > -100 && point.x < 1636, 'Spine remains near the viewport');
    if (point.y < last.y) returns++;
    last = point;
  }
  assert(returns > 0, 'Some bends return upward instead of a repeating vertical descent');
});

test('the moving wake is bounded and continuous at its loop seam', () => {
  for (const seconds of [0, 1, 100, 10000]) {
    const flow = seconds * 48 + Math.sin(seconds * .19) * 24 + Math.sin(seconds * .071) * 44;
    assert(Math.abs(threadLight(flow - .001, seconds) - threadLight(flow + .001, seconds)) < .001);
    for (let distance = 0; distance < 4000; distance += 13) {
      const light = threadLight(distance, seconds);
      assert(light >= 0 && light <= 1 && Number.isFinite(light));
    }
  }
  assert(Math.abs(threadLight(200, 4) - threadLight(200, 16)) > .1, 'Light moves while scroll position stays fixed');
});
