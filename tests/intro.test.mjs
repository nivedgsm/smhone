import assert from 'node:assert/strict';
import test from 'node:test';
import {runInNewContext} from 'node:vm';
import {startIntro} from '../components/intro/startIntro.mjs';
import {introTiming} from '../lib/intro-config.mjs';

function setup({seen = false, reduced = false, preview = false, storageBlocked = false} = {}) {
  const root = {dataset: {}, style: {setProperty() {}, removeProperty() {}}};
  const document = Object.assign(new EventTarget(), {documentElement: root, querySelector: () => null});
  const window = new EventTarget();
  const motion = Object.assign(new EventTarget(), {matches: reduced});
  const timers = new Map();
  const storage = {
    getItem() { if (storageBlocked) throw Error('Storage unavailable'); return seen ? '1' : null; },
    setItem() { seen = true; },
  };
  let releases = 0;
  window.addEventListener('smh-hero-ready', () => releases++);
  const environment = {
    window, document, location: {hash: ''}, matchMedia: () => motion, localStorage: storage,
    setTimeout(fn, time) { timers.set(time, fn); return time; },
    clearTimeout(time) { timers.delete(time); }, AbortController, Event,
    requestAnimationFrame(fn) { fn(); return 1; }, cancelAnimationFrame() {},
  };
  const start = () => runInNewContext(`(${startIntro})(${JSON.stringify(introTiming)}, ${preview})`, environment);
  const status = () => ({phase: root.dataset.homeIntro, seen, pending: timers.size, releases});
  return {start, status, window, motion, run: time => timers.get(time)()};
}

test('first visit reaches the hero, records completion, and does not replay', () => {
  const {start, status, run} = setup();
  start();
  start();
  assert.deepEqual(status(), {phase: 'opening', seen: false, pending: 3, releases: 0});
  run(introTiming.heroStart);
  assert.equal(status().phase, 'revealing');
  run(introTiming.total);
  start();
  assert.deepEqual(status(), {phase: undefined, seen: true, pending: 0, releases: 1});
});

test('a click skips, consumes activation, and cancels pending callbacks', () => {
  const {start, status, window} = setup();
  start();
  const click = new Event('click', {cancelable: true});
  window.dispatchEvent(click);
  assert.equal(click.defaultPrevented, true);
  assert.deepEqual(status(), {phase: undefined, seen: true, pending: 0, releases: 1});
});

test('reduced motion and unavailable storage keep the page immediately accessible', () => {
  for (const options of [{reduced: true, preview: true}, {storageBlocked: true}]) {
    const {start, status} = setup(options);
    start();
    assert.deepEqual(status(), {phase: undefined, seen: false, pending: 0, releases: 0});
  }
});

test('development preview can replay without writing the first-visit flag', () => {
  const {start, status, window} = setup({preview: true});
  start();
  window.dispatchEvent(new Event('keydown'));
  assert.equal(status().seen, false);
  start();
  assert.equal(status().phase, 'opening');
});
