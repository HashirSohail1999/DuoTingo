import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  emptyProgress, heartsNow, loseHeart, gainHeart, refillHearts, merge, addXp, streak, completeLesson, lessonsDone,
  recordMistake, clearMistake, addOverride, sameProgress, MAX_HEARTS, REFILL_MS, dayKey,
} from '../js/state.js';

const T0 = new Date(2026, 10, 29, 12, 0, 0).getTime();

test('hearts start full and refill over time', () => {
  let p = emptyProgress();
  assert.equal(heartsNow(p, T0).n, MAX_HEARTS);
  p = loseHeart(p, T0);
  p = loseHeart(p, T0 + 1000);
  assert.equal(heartsNow(p, T0 + 2000).n, 3);
  // first refill 5h after the first loss
  assert.equal(heartsNow(p, T0 + REFILL_MS - 1).n, 3);
  assert.equal(heartsNow(p, T0 + REFILL_MS).n, 4);
  assert.equal(heartsNow(p, T0 + 2 * REFILL_MS).n, 5);
  assert.equal(heartsNow(p, T0 + 50 * REFILL_MS).n, 5);
});

test('hearts never go below zero, gain caps at max', () => {
  let p = emptyProgress();
  for (let i = 0; i < 8; i++) p = loseHeart(p, T0 + i);
  assert.equal(heartsNow(p, T0 + 10).n, 0);
  p = gainHeart(p, T0 + 20);
  assert.equal(heartsNow(p, T0 + 30).n, 1);
  let q = emptyProgress();
  q = gainHeart(q, T0);
  assert.equal(heartsNow(q, T0).n, MAX_HEARTS);
});

test('a full refill restores depleted hearts immediately and survives sync', () => {
  let depleted = emptyProgress();
  for (let i = 0; i < MAX_HEARTS; i++) depleted = loseHeart(depleted, T0 + i);
  const refilled = refillHearts(depleted, T0 + MAX_HEARTS);
  assert.deepEqual(heartsNow(merge(refilled, depleted), T0 + MAX_HEARTS), { n: MAX_HEARTS, nextAt: null });
  assert.equal(heartsNow(depleted, T0 + MAX_HEARTS).n, 0);
});

test('losing a heart keeps the running refill clock', () => {
  let p = emptyProgress();
  p = loseHeart(p, T0);                       // 4, clock starts at T0
  p = loseHeart(p, T0 + REFILL_MS / 2);        // 3
  const h = heartsNow(p, T0 + REFILL_MS);      // one refill at T0 + 5h
  assert.equal(h.n, 4);
  assert.equal(h.nextAt, T0 + 2 * REFILL_MS);
});

test('streak counts consecutive days', () => {
  let p = emptyProgress();
  const day = 24 * 3600 * 1000;
  p = addXp(p, 10, T0 - 2 * day);
  p = addXp(p, 10, T0 - day);
  assert.equal(streak(p, T0), 2);           // today not done yet: still counts up to yesterday
  p = addXp(p, 10, T0);
  assert.equal(streak(p, T0), 3);
  assert.equal(streak(p, T0 + 2 * day), 0);  // missed a day
});

test('merge keeps the best of both devices', () => {
  let phone = emptyProgress();
  let pc = emptyProgress();
  phone = completeLesson(phone, 'A1.01', 1, T0);        // 2 lessons
  pc = completeLesson(pc, 'A1.01', 3, T0 + 5);           // 4 lessons
  pc = completeLesson(pc, 'A1.02', 0, T0 + 6);
  phone = addXp(phone, 30, T0);
  pc = addXp(pc, 20, T0);
  phone = loseHeart(phone, T0 + 100);                    // most recent heart change
  pc = loseHeart(loseHeart(pc, T0 + 10), T0 + 20);
  phone = addOverride(phone, 'k', 'a');
  pc = addOverride(pc, 'k', 'b');

  const m = merge(phone, pc);
  assert.equal(lessonsDone(m, 'A1.01'), 4);
  assert.equal(lessonsDone(m, 'A1.02'), 1);
  assert.equal(m.xpDays[dayKey(new Date(T0))], 30);
  assert.equal(heartsNow(m, T0 + 200).n, 4);             // phone's change was latest
  assert.deepEqual(m.overrides.k.sort(), ['a', 'b']);
  assert.ok(sameProgress(merge(phone, pc), merge(pc, phone)));
});

test('cleared mistakes stay cleared after merge', () => {
  const ex = { key: 'A1.01:bank:0', type: 'bank' };
  let a = recordMistake(emptyProgress(), ex, T0);
  const b = a;                                   // other device still has the mistake
  a = clearMistake(a, ex.key, T0 + 10);
  const m = merge(a, b);
  assert.equal(m.mistakes[ex.key], undefined);
  // but a new mistake made later comes back
  const c = recordMistake(b, ex, T0 + 20);
  assert.ok(merge(a, c).mistakes[ex.key]);
});

test('merge tolerates missing or broken data', () => {
  const m = merge(null, { units: 'nonsense', hearts: { n: 2, at: T0, t: 5 } });
  assert.equal(heartsNow(m, T0).n, 2);
  assert.deepEqual(m.units, {});
});
