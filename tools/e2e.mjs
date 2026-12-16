// End-to-end test in a real browser, using only the keyboard to play lessons.
// Usage: node tools/e2e.mjs [path-to-chrome] [screenshot-dir]
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { check, tokens } from '../js/text.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const chrome = process.argv[2] || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const shots = process.argv[3] || join(root, 'e2e-shots');
mkdirSync(shots, { recursive: true });
const PORT = 8123;
const BASE = `http://localhost:${PORT}/`;

const server = spawn(process.execPath, [join(root, 'tools/serve.mjs'), String(PORT)], { stdio: 'ignore' });
await new Promise(r => setTimeout(r, 600));

const errors = [];
let failures = 0;
const ok = (cond, msg) => { if (cond) console.log('  ✔', msg); else { failures++; console.log('  ✖', msg); } };

const browser = await chromium.launch({ executablePath: chrome, headless: true });

async function newPage({ voice = false, savedHearts, viewport = { width: 1280, height: 860 } } = {}) {
  const ctx = await browser.newContext({ viewport, serviceWorkers: 'block' });
  await ctx.route(`${BASE}config.js`, route => route.fulfill({ contentType: 'text/javascript',
    body: 'export const SUPABASE_URL = ""; export const SUPABASE_ANON_KEY = "";',
  }));
  await ctx.addInitScript(({ voice, savedHearts }) => {
    window.__DUOTINGO_E2E = true;
    if (savedHearts !== undefined) {
      const now = Date.now();
      localStorage.setItem('duotingo.progress.v1', JSON.stringify({ hearts: { n: savedHearts, at: now, t: now } }));
    }
    if (voice) {
      const fake = { lang: 'de-DE', name: 'Fake German', default: true, localService: true, voiceURI: 'fake' };
      speechSynthesis.getVoices = () => [fake];
      speechSynthesis.speak = () => {};
    }
  }, { voice, savedHearts });
  const page = await ctx.newPage();
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error' && !/favicon|net::ERR/.test(m.text())) errors.push(`console: ${m.text()}`); });
  await page.goto(BASE);
  await page.waitForSelector('.home');
  return page;
}

const current = page => page.evaluate(() => window.__duotingoCurrent);
const footState = page => page.getAttribute('.lesson-foot', 'data-state');
const focusedText = page => page.evaluate(() => document.activeElement?.textContent?.trim());
const press = (page, key) => page.keyboard.press(key);
const heartsLeft = page => page.getAttribute('.hearts-pill', 'aria-label');
const homeHearts = page => page.locator('.stats .stat').nth(2).textContent();

/** Answer the current exercise using the keyboard. Returns the exercise. */
async function answer(page, { wrong = false } = {}) {
  const ex = await current(page);
  const digit = i => String((i + 1) % 10);
  switch (ex.type) {
    case 'bank': case 'hearTap': {
      const indices = [];
      if (wrong) {
        const i = ex.tiles.findIndex(tile => !check(tile.text, ex.accepted, ex.answerLang).correct);
        if (i < 0) throw new Error(`No wrong tile for ${ex.key}`);
        indices.push(i);
      } else {
        for (const t of tokens(ex.accepted[0])) {
          const i = ex.tiles.findIndex((x, k) => x.text === t && !indices.includes(k));
          if (i < 0) throw new Error(`Missing tile ${t} for ${ex.key}`);
          indices.push(i);
        }
      }
      for (const i of indices) {
        if (i < 10) await press(page, digit(i));
        else {
          await page.locator('.tile-bank .tile').nth(i).click();
          await page.locator('.ex-title').focus();
        }
      }
      break;
    }
    case 'type': case 'hearType': case 'fill':
      await page.keyboard.type(wrong ? 'xyz' : ex.accepted[0]);
      break;
    case 'meaning': case 'hearPick': case 'read': case 'chat': case 'image': case 'point': {
      const n = ex.type === 'point' ? ex.tokens.length : ex.options.length;
      const i = wrong ? (ex.answer + 1) % n : ex.answer;
      if (i < 10) await press(page, digit(i));
      else await page.locator('.option').nth(i).click();
      break;
    }
    case 'match':
      for (let i = 0; i < ex.pairs.length; i++) {
        await press(page, String(i + 1));
        const r = ex.right.indexOf(ex.pairs[i].id);
        await press(page, String((r + 6) % 10));
      }
      await page.waitForSelector('.lesson-foot[data-state="correct"]');
      return ex;
  }
  await press(page, 'Enter');
  await page.waitForSelector('.lesson-foot[data-state="correct"], .lesson-foot[data-state="wrong"]');
  return ex;
}

async function skipMatching(page) {
  while ((await current(page)).type === 'match') {
    await answer(page);
    await press(page, 'Enter');
  }
}

/** Play until the result screen; returns the list of exercise types seen. */
async function playToEnd(page, { wrongFirst = false } = {}) {
  const types = [];
  let first = true;
  for (let guard = 0; guard < 60; guard++) {
    if (await page.$('.result')) break;
    const ex = await answer(page, { wrong: wrongFirst && first });
    types.push(ex.type);
    const st = await footState(page);
    if (!(wrongFirst && first)) ok(st === 'correct', `${ex.type} answered correctly (${ex.key})`);
    first = false;
    ok(await focusedText(page) === 'Continue', 'focus moved to Continue');
    await press(page, 'Enter');
    await page.waitForTimeout(80);
  }
  return types;
}

try {
  // ---------- 1. Home and a full lesson by keyboard ----------
  console.log('Home + lesson (desktop, no German voice)');
  let page = await newPage({ savedHearts: 2 });
  ok((await homeHearts(page)).endsWith('5'), 'home shows five hearts with an older save');
  ok(await focusedText(page) === 'Start lesson', 'Start lesson button has focus on load');
  await page.screenshot({ path: join(shots, '01-home-desktop.png'), fullPage: false });
  await press(page, 'Enter');
  await page.waitForSelector('.lesson');
  ok(await heartsLeft(page) === '5 hearts left', 'lesson starts with five hearts with an older save');
  await page.screenshot({ path: join(shots, '02-exercise-desktop.png') });

  // wrong answer on the first non-matching exercise: costs a heart, then gets repeated
  await skipMatching(page);
  const firstEx = await answer(page, { wrong: true });
  ok(await footState(page) === 'wrong', `wrong answer marked wrong (${firstEx.type})`);
  ok((await page.textContent('.hearts-pill')).includes('4'), 'heart lost (4 left)');
  await page.screenshot({ path: join(shots, '03-wrong-feedback.png') });
  await press(page, 'Enter');
  const types = await playToEnd(page);
  ok(types.includes(firstEx.type), 'the wrongly answered exercise came back');
  ok(await page.isVisible('text=Lesson complete!'), 'lesson complete screen');
  await page.screenshot({ path: join(shots, '04-result.png') });
  ok(await focusedText(page) === 'Continue', 'Continue focused on result');
  await press(page, 'Enter');
  await page.waitForSelector('.home');
  ok((await page.textContent('.unit:first-child .unit-status')).includes('1 of 4'), 'unit shows 1 of 4 lessons');
  ok((await homeHearts(page)).endsWith('5'), 'completing a lesson refills all hearts');
  console.log('  types:', [...new Set(types)].join(', '));

  // ---------- 2. "My answer was right" refunds the heart ----------
  console.log('Override');
  await press(page, 'Enter'); // Start lesson (focused)
  await page.waitForSelector('.lesson');
  let found = false;
  for (let g = 0; g < 20 && !found; g++) {
    const ex = await current(page);
    if (['type', 'bank', 'fill'].includes(ex.type)) {
      const before = await page.textContent('.hearts-pill');
      await answer(page, { wrong: true });
      const btn = page.locator('button:has-text("My answer was right")');
      ok(await btn.isVisible(), 'override button offered');
      await btn.click();
      ok(await footState(page) === 'correct', 'override marks answer correct');
      ok(await page.textContent('.hearts-pill') === before, 'heart refunded');
      found = true;
      await press(page, 'Enter');
    } else {
      await answer(page);
      await press(page, 'Enter');
    }
    await page.waitForTimeout(50);
  }
  ok(found, 'found a typed exercise to override');

  // ---------- 3. Escape → quit dialog ----------
  console.log('Quit with Escape');
  await skipMatching(page);
  await answer(page, { wrong: true });
  ok(await heartsLeft(page) === '4 hearts left', 'one heart was spent before quitting');
  await press(page, 'Escape');
  await page.waitForSelector('dialog[open]');
  ok(await focusedText(page) === 'Keep going', 'dialog focuses the safe option');
  await press(page, 'Tab');
  await press(page, 'Enter');
  await page.waitForSelector('.home');
  ok((await homeHearts(page)).endsWith('5'), 'home shows five hearts after quitting early');

  // ---------- 4. Practice ----------
  console.log('Practice');
  await page.click('text=Start practice');
  await page.waitForSelector('.lesson');
  await playToEnd(page);
  ok(await page.isVisible('text=Practice complete!'), 'practice completed');
  await press(page, 'Enter');
  await page.waitForSelector('.home');
  ok((await homeHearts(page)).endsWith('5'), 'home shows five hearts after practice');

  console.log('Running out of hearts and retrying');
  await page.getByRole('button', { name: 'Start lesson', exact: true }).click();
  ok(await heartsLeft(page) === '5 hearts left', 'the next lesson starts with five hearts');
  for (const remaining of [4, 3, 2, 1, 0]) {
    await skipMatching(page);
    await answer(page, { wrong: true });
    const remainingLabel = `${remaining} heart${remaining === 1 ? '' : 's'} left`;
    ok(await heartsLeft(page) === remainingLabel, `${remainingLabel} after a mistake`);
    await press(page, 'Enter');
  }
  await page.getByRole('heading', { name: 'You ran out of hearts' }).waitFor();
  await page.getByRole('button', { name: 'Try again' }).click();
  ok(await heartsLeft(page) === '5 hearts left', 'retry starts immediately with five hearts');
  await page.getByRole('button', { name: 'Quit', exact: true }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Quit' }).click();
  await page.waitForSelector('.home');

  // ---------- 5. Unlock all + a vocabulary unit ----------
  console.log('Settings + vocabulary unit');
  await page.click('button[aria-label="Settings"]');
  await page.check('text=Unlock all units');
  await page.click('text=← Back');
  await page.waitForSelector('.home');
  await page.click('button[aria-label="Start B2.10 sobald, sofern, indem, ohne dass"]');
  await page.waitForSelector('.lesson');
  const vtypes = await playToEnd(page);
  console.log('  types:', [...new Set(vtypes)].join(', '));
  await page.context().close();

  // ---------- 6. With a German voice: listening exercises ----------
  console.log('Listening exercises (fake German voice)');
  page = await newPage({ voice: true });
  await page.click('button[aria-label="Settings"]');
  await page.check('text=Unlock all units');
  await page.click('text=← Back');
  const seen = new Set();
  for (const unit of ['A1.02', 'A1.13', 'A1.28']) {
    for (let k = 0; k < 3; k++) {
      await page.waitForSelector('.home');
      await page.locator('.unit', { has: page.locator('.unit-id', { hasText: unit }) }).locator('.unit-actions button').first().click();
      await page.waitForSelector('.lesson');
      (await playToEnd(page)).forEach(t => seen.add(t));
      await press(page, 'Enter');
    }
  }
  console.log('  types:', [...seen].join(', '));
  for (const t of ['bank', 'type', 'fill', 'hearTap', 'hearType', 'hearPick', 'meaning', 'match', 'chat', 'read', 'point', 'image']) {
    ok(seen.has(t), `exercise type ${t} was played`);
  }
  await page.context().close();

  // ---------- 7. Mobile layout ----------
  console.log('Mobile');
  page = await newPage({ viewport: { width: 390, height: 844 } });
  await page.screenshot({ path: join(shots, '05-home-mobile.png') });
  await page.click('text=Start lesson');
  await page.waitForSelector('.lesson');
  await page.screenshot({ path: join(shots, '06-exercise-mobile.png') });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  ok(!overflow, 'no horizontal scrolling on mobile');
  await answer(page);
  await page.screenshot({ path: join(shots, '07-feedback-mobile.png') });
  await page.context().close();
} catch (e) {
  failures++;
  console.error('E2E crashed:', e);
} finally {
  await browser.close();
  server.kill();
}

if (errors.length) { failures += errors.length; console.log('Browser errors:\n' + errors.join('\n')); }
console.log(failures ? `\n${failures} problem(s)` : '\nAll end-to-end checks passed');
process.exit(failures ? 1 : 0);
