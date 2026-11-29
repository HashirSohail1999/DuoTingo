// App shell: loading, home screen (course path), settings, sign-in, practice.

import { h, clear, announce, modal, renderTip, formatDuration } from './dom.js';
import { buildCourse } from './course.js';
import { buildLesson, buildSample } from './exercises.js';
import { runSession } from './lesson.js';
import { loadVoices, ttsAvailable } from './audio.js';
import { createSync, syncConfigured } from './sync.js';
import {
  loadProgress, saveProgress, loadPrefs, savePrefs, heartsNow, totalXp, xpToday, streak,
  lessonsDone, isUnitComplete, isUnitUnlocked, currentUnit, setUnlockAll, emptyProgress, MAX_HEARTS,
} from './state.js';

const root = document.getElementById('app');
let course = null;
let progress = loadProgress();
const prefs = loadPrefs();
let syncStatus = { state: syncConfigured ? 'idle' : 'off', detail: '' };
let heartTimer = null;

const sync = createSync({
  get: () => progress,
  set: p => { progress = p; saveProgress(p); refreshHomeStats(); },
  onStatus: (state, detail = '') => { syncStatus = { state, detail }; renderSyncBadge(); },
});

const app = {
  root,
  get course() { return course; },
  progress: () => progress,
  update(fn) {
    progress = fn(progress);
    saveProgress(progress);
    sync.schedule();
  },
  prefs,
  savePrefs: () => savePrefs(prefs),
  listeningOn: () => prefs.listening && Date.now() > (prefs.listenPausedUntil || 0),
  home: () => showHome(),
  startPractice: () => startPractice(),
};

// ---------------- boot ----------------

async function boot() {
  root.append(h('main', { id: 'main', class: 'loading' }, h('p', {}, 'Loading DuoTingo…')));
  try {
    const res = await fetch('data/words.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    course = buildCourse(await res.json());
  } catch (e) {
    clear(root).append(h('main', { id: 'main', class: 'loading' },
      h('h1', {}, 'Could not load the word list'),
      h('p', {}, 'data/words.json is missing. Run "npm run extract" (see README.md), then reload.'),
      h('p', { class: 'muted' }, String(e.message || e))));
    return;
  }
  loadVoices();
  await sync.init();
  if (syncConfigured && !sync.user && !sessionStorage.getItem('duotingo.skipLogin')) showLogin();
  else showHome();
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

// ---------------- home ----------------

let homeRefs = null;

function showHome() {
  document.title = 'DuoTingo';
  clearInterval(heartTimer);
  const cur = currentUnit(progress, course);

  const statsEl = h('div', { class: 'stats' });
  const syncBadge = h('button', { class: 'icon-btn sync-badge', type: 'button', onclick: () => sync.syncNow() });
  const header = h('header', { class: 'top' },
    h('div', { class: 'top-inner' },
      h('span', { class: 'brand' }, 'DuoTingo'),
      statsEl,
      h('div', { class: 'top-actions' },
        syncBadge,
        h('button', { class: 'icon-btn', type: 'button', 'aria-label': 'Settings', onclick: showSettings }, '⚙️'))));

  const levelNav = h('nav', { class: 'level-nav', 'aria-label': 'Levels' },
    course.levels.map(l => h('a', { href: `#level-${l.id}`, class: 'level-link' }, l.id)));

  const continueCard = cur
    ? h('section', { class: 'card continue-card', 'aria-labelledby': 'continue-h' },
      h('h2', { id: 'continue-h' }, 'Continue learning'),
      h('p', {}, `${cur.id} · ${cur.title}`),
      h('p', { class: 'muted' }, `Lesson ${Math.min(lessonsDone(progress, cur.id) + 1, cur.lessons)} of ${cur.lessons}`),
      h('div', { class: 'row' },
        h('button', { class: 'btn btn-primary', type: 'button', onclick: () => startLesson(cur, lessonsDone(progress, cur.id)) }, 'Start lesson'),
        cur.content ? h('button', { class: 'btn btn-secondary', type: 'button', onclick: () => showTip(cur) }, 'Grammar tip') : null))
    : h('section', { class: 'card continue-card' }, h('h2', {}, 'Course complete! 🎉'), h('p', {}, 'Keep practising to stay sharp.'));

  const practiceCard = h('section', { class: 'card practice-card', 'aria-labelledby': 'practice-h' },
    h('h2', { id: 'practice-h' }, 'Practice'),
    h('p', { class: 'muted' }, 'Review your mistakes and earlier units. No hearts lost — finish to earn one back.'),
    h('button', { class: 'btn btn-secondary', type: 'button', onclick: startPractice }, 'Start practice'));

  const levels = course.levels.map(l => renderLevel(l));

  const main = h('main', { id: 'main', class: 'home', tabindex: '-1' },
    h('h1', { class: 'sr-only' }, 'DuoTingo — German course'),
    h('p', { class: 'sr-only' }, 'In the unit list, use the up and down arrow keys to move between units.'),
    continueCard, practiceCard, levelNav, levels);
  main.addEventListener('keydown', unitListKeys);
  clear(root).append(header, main);
  homeRefs = { statsEl, syncBadge };
  refreshHomeStats();
  renderSyncBadge();
  heartTimer = setInterval(refreshHomeStats, 30000);

  const startBtn = continueCard.querySelector('button');
  (startBtn || main).focus();
}

function renderLevel(level) {
  const done = level.units.filter(u => isUnitComplete(progress, u)).length;
  const items = level.units.map(u => {
    const unlocked = isUnitUnlocked(progress, course, u);
    const n = lessonsDone(progress, u.id);
    const complete = n >= u.lessons;
    const status = complete ? 'Complete' : !unlocked ? 'Locked' : n > 0 ? `${n} of ${u.lessons} lessons` : 'Not started';
    const startLabel = complete ? 'Review' : n > 0 ? 'Continue' : 'Start';
    return h('li', { class: 'unit' + (complete ? ' unit-done' : '') + (!unlocked ? ' unit-locked' : '') },
      h('div', { class: 'unit-info' },
        h('span', { class: 'unit-icon', 'aria-hidden': 'true' }, complete ? '✅' : unlocked ? '📘' : '🔒'),
        h('div', {},
          h('h3', { class: 'unit-title' }, h('span', { class: 'unit-id' }, u.id), ' ', u.title),
          h('p', { class: 'unit-status muted' }, status, u.content ? '' : ' · vocabulary'))),
      h('div', { class: 'unit-actions' },
        h('button', {
          class: 'btn btn-small ' + (complete ? 'btn-secondary' : 'btn-primary'), type: 'button', disabled: !unlocked,
          'aria-label': `${startLabel} ${u.id} ${u.title}`,
          onclick: () => startLesson(u, complete ? Math.floor(Math.random() * u.lessons) : n),
        }, unlocked ? startLabel : 'Locked'),
        u.content ? h('button', { class: 'btn btn-small btn-ghost', type: 'button', 'aria-label': `Grammar tip for ${u.title}`, onclick: () => showTip(u) }, 'Tip') : null));
  });
  return h('section', { class: 'level', id: `level-${level.id}`, 'aria-labelledby': `level-h-${level.id}`, tabindex: '-1' },
    h('h2', { id: `level-h-${level.id}`, class: 'level-title' }, `${level.id} · ${level.name}`,
      h('span', { class: 'level-count muted' }, ` ${done}/${level.units.length}`)),
    h('ol', { class: 'units' }, items));
}

/** Up/Down arrows move between units (same button column); Home/End jump to first/last unit. */
function unitListKeys(e) {
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(e.key)) return;
  const unitEl = e.target.closest?.('.unit');
  if (!unitEl) return;
  const all = [...document.querySelectorAll('.unit')];
  const col = [...unitEl.querySelectorAll('button')].indexOf(e.target);
  const pos = all.indexOf(unitEl);
  const order = e.key === 'ArrowDown' ? all.slice(pos + 1)
    : e.key === 'ArrowUp' ? all.slice(0, pos).reverse()
      : e.key === 'Home' ? all : all.slice().reverse();
  for (const u of order) {
    const btns = [...u.querySelectorAll('button:not([disabled])')];
    const target = btns[Math.min(col, btns.length - 1)];
    if (target) { e.preventDefault(); target.focus(); return; }
  }
}

function refreshHomeStats() {
  if (!homeRefs || !homeRefs.statsEl.isConnected) return;
  const { n, nextAt } = heartsNow(progress);
  const s = streak(progress);
  const xp = totalXp(progress);
  const today = xpToday(progress);
  const heartTitle = n >= MAX_HEARTS ? 'Hearts full' : `Next heart in ${formatDuration(nextAt - Date.now())}`;
  clear(homeRefs.statsEl).append(
    h('span', { class: 'stat', title: `${s}-day streak` }, h('span', { 'aria-hidden': 'true' }, '🔥 '), h('span', { class: 'sr-only' }, 'Streak: '), `${s}`, h('span', { class: 'sr-only' }, ' days')),
    h('span', { class: 'stat', title: `${today} XP today` }, h('span', { 'aria-hidden': 'true' }, '⚡ '), h('span', { class: 'sr-only' }, 'Total XP: '), `${xp}`),
    h('span', { class: 'stat', title: heartTitle }, h('span', { 'aria-hidden': 'true' }, '❤️ '), h('span', { class: 'sr-only' }, 'Hearts: '), `${n}`,
      n < MAX_HEARTS ? h('span', { class: 'stat-sub' }, ` · ${formatDuration(nextAt - Date.now())}`) : null));
}

const SYNC_LABELS = {
  off: ['💾', 'Saved on this device only'],
  signedOut: ['☁️', 'Not signed in — tap to sync'],
  idle: ['☁️', 'Sync ready'],
  syncing: ['🔄', 'Syncing…'],
  synced: ['✅', 'Synced'],
  offline: ['📴', 'Offline — will sync later'],
  error: ['⚠️', 'Sync problem'],
};

function renderSyncBadge() {
  if (!homeRefs || !homeRefs.syncBadge.isConnected) return;
  const [icon, label] = SYNC_LABELS[syncStatus.state] || SYNC_LABELS.idle;
  const full = label + (syncStatus.detail ? `: ${syncStatus.detail}` : '');
  homeRefs.syncBadge.textContent = icon;
  homeRefs.syncBadge.setAttribute('aria-label', full);
  homeRefs.syncBadge.title = full;
  homeRefs.syncBadge.onclick = syncStatus.state === 'signedOut' ? showLogin : syncStatus.state === 'off' ? showSettings : () => sync.syncNow();
}

async function showTip(unit) {
  await modal({
    title: `${unit.id} · ${unit.title}`,
    body: h('div', { class: 'tip', lang: 'en' }, renderTip(unit.content.tip)),
    buttons: [{ label: 'Got it', value: 'ok', primary: true }],
  });
}

// ---------------- sessions ----------------

function sessionOpts(seedBase) {
  return {
    seed: `${seedBase}:${Date.now()}`,
    listening: app.listeningOn(),
    tts: ttsAvailable(),
  };
}

async function startLesson(unit, lessonIndex) {
  if (heartsNow(progress).n <= 0) {
    const { nextAt } = heartsNow(progress);
    const v = await modal({
      title: 'No hearts left',
      body: h('p', {}, `Practise to earn a heart, or wait ${formatDuration(nextAt - Date.now())} for the next one.`),
      buttons: [{ label: 'Practise', value: 'practice', primary: true }, { label: 'Not now', value: 'no' }],
    });
    if (v === 'practice') startPractice();
    return;
  }
  const idx = Math.min(lessonIndex, unit.lessons - 1);
  const exercises = buildLesson(course, unit, idx, sessionOpts(`${unit.id}:${idx}`));
  if (!exercises.length) { announce('This lesson has no exercises yet.'); return; }
  document.title = `${unit.title} — DuoTingo`;
  runSession(app, { kind: 'lesson', unit, lessonIndex: idx, exercises });
}

function startPractice() {
  const opts = sessionOpts('practice');
  const mistakeList = Object.values(progress.mistakes).sort((a, b) => b.t - a.t).slice(0, 6).map(m => m.ex)
    .filter(ex => opts.listening || !['hearTap', 'hearType', 'hearPick'].includes(ex.type))
    .filter(ex => opts.tts || ex.audioUrl || !ex.speak);
  const doneUnits = course.units.filter(u => lessonsDone(progress, u.id) > 0);
  const pool = doneUnits.length ? doneUnits : [course.units[0]];
  const extra = [];
  let guard = 0;
  while (mistakeList.length + extra.length < 10 && guard++ < 20) {
    const u = pool[Math.floor(Math.random() * pool.length)];
    for (const ex of buildSample(course, u, 3, { ...opts, seed: opts.seed + ':' + guard })) {
      if (mistakeList.length + extra.length >= 10) break;
      if (![...mistakeList, ...extra].some(x => x.key === ex.key)) extra.push(ex);
    }
  }
  const exercises = [...mistakeList, ...extra].sort(() => Math.random() - 0.5);
  document.title = 'Practice — DuoTingo';
  runSession(app, { kind: 'practice', exercises });
}

// ---------------- settings ----------------

function showSettings() {
  clearInterval(heartTimer);
  document.title = 'Settings — DuoTingo';
  const toggle = (label, checked, onchange, desc) => {
    const id = 'set-' + Math.random().toString(36).slice(2);
    return h('div', { class: 'setting' },
      h('input', { type: 'checkbox', id, checked, onchange: e => onchange(e.target.checked), 'aria-describedby': desc ? id + '-d' : null }),
      h('label', { for: id }, label),
      desc ? h('p', { id: id + '-d', class: 'muted setting-desc' }, desc) : null);
  };

  const account = syncConfigured
    ? (sync.user
      ? h('div', {},
        h('p', {}, `Signed in as ${sync.user.email}.`),
        h('div', { class: 'row' },
          h('button', { class: 'btn btn-secondary', type: 'button', onclick: async () => { await sync.syncNow(); announce('Sync finished.'); } }, 'Sync now'),
          h('button', { class: 'btn btn-ghost', type: 'button', onclick: async () => { await sync.signOut(); showSettings(); } }, 'Sign out')))
      : h('div', {}, h('p', {}, 'Not signed in. Sign in to sync between devices.'),
        h('button', { class: 'btn btn-primary', type: 'button', onclick: showLogin }, 'Sign in')))
    : h('p', {}, 'Sync is not set up, so progress is saved in this browser only. See README.md → "Set up sync".');

  const ttsNote = ttsAvailable() ? null : h('p', { class: 'muted' }, 'This browser has no German voice, so sentence listening exercises are skipped. Word recordings still play.');

  const shortcuts = [
    ['Enter', 'Check answer / continue'],
    ['1 – 9, 0', 'Choose an option or word tile'],
    ['Backspace', 'Remove the last word tile'],
    ['Ctrl + Space', 'Replay audio (add Shift for slow)'],
    ['Escape', 'Close a hint, or quit the lesson'],
    ['Tab / Shift + Tab', 'Move between controls'],
    ['Arrow keys', 'Move between options in a list'],
  ];

  const main = h('main', { id: 'main', class: 'page', tabindex: '-1' },
    h('div', { class: 'page-head' },
      h('button', { class: 'btn btn-ghost', type: 'button', onclick: showHome }, '← Back'),
      h('h1', {}, 'Settings')),
    h('section', { class: 'card', 'aria-labelledby': 's-learn' },
      h('h2', { id: 's-learn' }, 'Learning'),
      toggle('Listening exercises', prefs.listening, v => { prefs.listening = v; prefs.listenPausedUntil = 0; savePrefs(prefs); }, 'Turn off if you usually learn without sound (this device only).'),
      ttsNote,
      toggle('Sound effects', prefs.sounds, v => { prefs.sounds = v; savePrefs(prefs); }),
      toggle('Type instead of using word tiles', prefs.keyboardTiles, v => { prefs.keyboardTiles = v; savePrefs(prefs); }, 'You can also switch inside an exercise.'),
      toggle('Unlock all units', progress.settings.unlockAll, v => { app.update(p => setUnlockAll(p, v)); }, 'Skip ahead to any grammar topic.')),
    h('section', { class: 'card', 'aria-labelledby': 's-acc' }, h('h2', { id: 's-acc' }, 'Account & sync'), account),
    h('section', { class: 'card', 'aria-labelledby': 's-keys' },
      h('h2', { id: 's-keys' }, 'Keyboard shortcuts'),
      h('dl', { class: 'shortcuts' }, shortcuts.flatMap(([k, d]) => [h('dt', {}, h('kbd', {}, k)), h('dd', {}, d)]))),
    h('section', { class: 'card', 'aria-labelledby': 's-reset' },
      h('h2', { id: 's-reset' }, 'Reset'),
      h('p', { class: 'muted' }, 'Delete all progress on this device. If you are signed in, synced progress will come back on the next sync.'),
      h('button', {
        class: 'btn btn-danger', type: 'button', onclick: async () => {
          const v = await modal({ title: 'Reset all progress?', body: h('p', {}, 'This cannot be undone on this device.'), buttons: [{ label: 'Cancel', value: 'no', primary: true }, { label: 'Reset', value: 'yes', danger: true }] });
          if (v === 'yes') { progress = emptyProgress(); saveProgress(progress); announce('Progress reset.'); showHome(); }
        },
      }, 'Reset progress')));
  clear(root).append(main);
  main.focus();
}

// ---------------- login ----------------

function showLogin() {
  clearInterval(heartTimer);
  document.title = 'Sign in — DuoTingo';
  const err = h('p', { class: 'error', role: 'alert' });
  const email = h('input', { type: 'email', id: 'login-email', autocomplete: 'username', required: true });
  const pass = h('input', { type: 'password', id: 'login-pass', autocomplete: 'current-password', required: true });
  const submit = h('button', { class: 'btn btn-primary btn-wide', type: 'submit' }, 'Sign in');
  const form = h('form', { class: 'login-form card', novalidate: true },
    h('div', { class: 'field' }, h('label', { for: 'login-email' }, 'Email'), email),
    h('div', { class: 'field' }, h('label', { for: 'login-pass' }, 'Password'), pass),
    err, submit);
  form.addEventListener('submit', async e => {
    e.preventDefault();
    err.textContent = '';
    if (!email.value || !pass.value) { err.textContent = 'Enter your email and password.'; (email.value ? pass : email).focus(); return; }
    submit.disabled = true;
    submit.textContent = 'Signing in…';
    try {
      await sync.signIn(email.value.trim(), pass.value);
      showHome();
    } catch (ex) {
      err.textContent = `Sign-in failed: ${ex.message}`;
      submit.disabled = false;
      submit.textContent = 'Sign in';
      pass.focus();
    }
  });
  const main = h('main', { id: 'main', class: 'page login' },
    h('h1', {}, 'DuoTingo'),
    h('p', { class: 'muted' }, 'Sign in to keep your progress in sync between your devices.'),
    form,
    h('button', {
      class: 'btn btn-ghost', type: 'button',
      onclick: () => { sessionStorage.setItem('duotingo.skipLogin', '1'); showHome(); },
    }, 'Continue without syncing'));
  clear(root).append(main);
  email.focus();
}

boot();
