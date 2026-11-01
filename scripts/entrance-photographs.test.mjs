// Lifecycle tests use deterministic image, media, and GSAP clocks; no browser or network is simulated visually.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import ts from 'typescript';
import vm from 'node:vm';

const source = await readFile(new URL('../components/animations/entrance-photographs.tsx', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true } }).outputText;
const flush = () => new Promise(resolve => setImmediate(resolve));

function harness({ reduced = false } = {}) {
  const requests = [];
  const animations = [];
  const media = Object.assign(new EventTarget(), { matches: reduced });
  const document = Object.assign(new EventTarget(), { hidden: false });
  const window = Object.assign(new EventTarget(), { matchMedia: () => media });
  const events = [];
  window.addEventListener('portfolio:photo-cut', () => events.push('cut'));
  function image() {
    let src;
    return {
      complete: false, naturalWidth: 0, onload: null, onerror: null, style: {},
      get src() { return src; },
      set src(value) { src = value; this.complete = false; this.naturalWidth = 0; requests.push(value); },
      decode: async () => {},
      removeAttribute() { src = undefined; this.complete = false; this.naturalWidth = 0; },
    };
  }
  const images = [image(), image()];
  const frames = images.map(image => ({ dataset: {}, style: { setProperty(key, value) { this[key] = value; } }, querySelector: () => image }));
  const root = { querySelectorAll: () => frames };
  const set = (targets, values) => { for (const target of Array.isArray(targets) ? targets : [targets]) Object.assign(target.style, values); };
  class Animation {
    constructor(duration, complete) { this.remaining = duration; this.complete = complete; this.killed = false; this.isPaused = false; animations.push(this); }
    kill() { this.killed = true; return this; }
    paused(value) { this.isPaused = value; return this; }
  }
  const gsap = {
    set,
    fromTo(target, from, to) { set(target, from); return new Animation(to.duration, () => { set(target, to); to.onComplete?.(); }); },
    delayedCall(delay, callback) { return new Animation(delay, callback); },
    timeline(options) {
      const steps = [];
      const timeline = new Animation(0, () => { for (const step of steps) set(step.target, step.values); options.onComplete(); });
      timeline.to = (target, values, position = 0) => { steps.push({ target, values }); timeline.remaining = Math.max(timeline.remaining, position + values.duration); return timeline; };
      return timeline;
    },
  };
  let setup;
  let count = 0;
  const handle = { current: null };
  const react = {
    useRef(initial) { return { current: count++ === 0 ? root : initial }; },
    useEffect(effect) { setup = effect; },
    useImperativeHandle(ref, create) { ref.current = create(); },
  };
  const exported = {};
  vm.runInNewContext(compiled, { exports: exported, Event, document, window, require(name) {
    if (name === 'react') return react;
    if (name === 'react/jsx-runtime') return { jsx: () => null, jsxs: () => null };
    if (name === 'gsap') return gsap;
    throw Error(`Unexpected dependency: ${name}`);
  } });
  exported.EntrancePhotographs({ ref: handle });
  const cleanup = setup();
  function tick(seconds) {
    let remaining = seconds;
    while (remaining > 1e-8) {
      const running = animations.filter(a => !a.killed && !a.isPaused);
      if (!running.length) break;
      const step = Math.min(remaining, ...running.map(a => a.remaining));
      for (const animation of running) animation.remaining -= step;
      remaining -= step;
      for (const animation of running) if (!animation.killed && animation.remaining <= 1e-8) { animation.killed = true; animation.complete(); }
    }
  }
  return {
    requests, events, frames, images, cleanup,
    stop: () => handle.current.stop(), tick,
    async loaded(slot) { images[slot].complete = true; images[slot].naturalWidth = 1000; images[slot].onload?.(); await flush(); },
    fail(slot) { images[slot].onerror?.(); },
    hidden(value) { document.hidden = value; document.dispatchEvent(new Event('visibilitychange')); },
    reduced(value) { media.matches = value; media.dispatchEvent(new Event('change')); },
    running: () => animations.filter(a => !a.killed),
  };
}

test('loads only current/next, visits all five originals, and loops back to portrait', async () => {
  const h = harness();
  assert.deepEqual(h.requests, ['/images/portrait.webp']);
  await h.loaded(0);
  assert.equal(h.requests.length, 2);
  await h.loaded(1);
  h.tick(5.59); assert.equal(h.events.length, 0);
  h.tick(.01); assert.equal(h.events.length, 1);
  for (let cycle = 0; cycle < 4; cycle++) {
    h.tick(1.12);
    const nextSlot = cycle % 2;
    await h.loaded(nextSlot);
    h.tick(3.6);
  }
  assert.deepEqual(h.requests.slice(0, 6), ['/images/portrait.webp', '/images/ivan-vit-chennai-podium.webp', '/images/ivan-speaking-microphone.webp', '/images/hackclub.webp', '/images/candid.webp', '/images/portrait.webp']);
  assert.equal(h.events.length, 5);
  h.cleanup(); assert.equal(h.running().length, 0);
});

test('holds the outgoing photograph until its replacement has decoded', async () => {
  const h = harness(); await h.loaded(0);
  h.tick(60);
  assert.equal(h.frames[0].style.opacity, 1);
  assert.equal(h.events.length, 0);
  assert.equal(h.requests.length, 2);
  await h.loaded(1);
  assert.equal(h.events.length, 1);
  assert.equal(h.frames[0].style.opacity, 1);
  h.tick(1.12);
  assert.equal(h.frames[1].style.opacity, 1);
  assert.equal(h.frames[0].style.opacity, 0);
  h.cleanup();
});

test('pauses holds and in-progress cuts while the document is hidden', async () => {
  const h = harness(); await h.loaded(0); await h.loaded(1);
  h.tick(2); h.hidden(true); h.tick(60);
  assert.equal(h.events.length, 0);
  h.hidden(false); h.tick(3.6);
  assert.equal(h.events.length, 1);
  h.tick(.4); h.hidden(true); h.tick(60);
  assert.equal(h.requests.length, 2);
  h.hidden(false); h.tick(.72);
  assert.equal(h.requests.length, 3);
  h.cleanup();
});

test('reduced motion loads one stable photograph; live preference changes stop cycling', async () => {
  const h = harness({ reduced: true }); await h.loaded(0); h.tick(100);
  assert.equal(h.requests.length, 1);
  assert.equal(h.events.length, 0);
  h.reduced(false); await h.loaded(1); h.tick(3.6); h.tick(.4);
  assert.equal(h.events.length, 1);
  h.reduced(true); h.tick(100);
  assert.equal(h.events.length, 1);
  assert.equal(h.frames[0].style.opacity, 1);
  assert.equal(h.images[1].src, undefined);
  h.cleanup();
});

test('Enter stops timers, loads, media listeners, and cuts without replacing visible layers', async () => {
  const h = harness(); await h.loaded(0); await h.loaded(1); h.tick(5.6); h.tick(.4);
  const before = h.frames.map(frame => ({ ...frame.style }));
  h.stop(); h.hidden(true); h.hidden(false); h.reduced(true); h.tick(100); await h.loaded(1);
  assert.equal(h.requests.length, 2);
  assert.equal(h.events.length, 1);
  assert.deepEqual(h.frames.map(frame => ({ ...frame.style })), before);
  assert.equal(h.running().length, 0);
  h.cleanup();
});

test('failed next images are skipped while the current image remains visible', async () => {
  const h = harness(); await h.loaded(0); h.fail(1);
  assert.equal(h.requests.at(-1), '/images/ivan-speaking-microphone.webp');
  h.tick(10); assert.equal(h.frames[0].style.opacity, 1); assert.equal(h.events.length, 0);
  await h.loaded(1); h.tick(1.12);
  assert.equal(h.frames[1].dataset.photograph, 'microphone');
  h.cleanup();
});

test('failed initial photographs have a bounded fallback, including all-requests-fail', () => {
  const h = harness();
  for (let i = 0; i < 5; i++) h.fail(0);
  assert.equal(h.requests.length, 5);
  h.tick(100); assert.equal(h.events.length, 0);
  h.stop(); assert.equal(h.running().length, 0);
});
