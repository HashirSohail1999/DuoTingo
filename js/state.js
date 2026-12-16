// Learner progress: hearts, XP, streak, unit completion, mistakes, accepted answers.
// Stored in localStorage and synced to Supabase. merge() combines two copies without losing progress.

export const MAX_HEARTS = 5;
export const REFILL_MS = 5 * 60 * 60 * 1000; // one heart every 5 hours
export const MAX_MISTAKES = 80;
const KEY = 'duotingo.progress.v1';
const PREFS_KEY = 'duotingo.prefs.v1';

export function emptyProgress() {
  return {
    v: 1,
    xpDays: {},                                   // { 'YYYY-MM-DD': xp }
    units: {},                                    // { unitId: { done: lessonsCompleted, t } }
    hearts: { n: MAX_HEARTS, at: 0, t: 0 },       // n hearts as of time `at`; t = last change (for merging)
    mistakes: {},                                 // { key: { ex, t } }
    fixed: {},                                    // { key: t } mistakes cleared in practice
    overrides: {},                                // { overrideKey: [answers the learner marked correct] }
    settings: { unlockAll: false, t: 0 },
    updatedAt: 0,
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? sanitize(JSON.parse(raw)) : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(p) {
  localStorage.setItem(KEY, JSON.stringify(p));
}

/** Fill in missing fields from older or partial data. */
export function sanitize(p) {
  const e = emptyProgress();
  if (!p || typeof p !== 'object') return e;
  return {
    v: 1,
    xpDays: obj(p.xpDays),
    units: obj(p.units),
    hearts: { ...e.hearts, ...obj(p.hearts) },
    mistakes: obj(p.mistakes),
    fixed: obj(p.fixed),
    overrides: obj(p.overrides),
    settings: { ...e.settings, ...obj(p.settings) },
    updatedAt: Number(p.updatedAt) || 0,
  };
}
const obj = x => (x && typeof x === 'object' && !Array.isArray(x) ? x : {});

// ---------- device-only preferences (not synced) ----------

export function loadPrefs() {
  const d = { listening: true, sounds: true, keyboardTiles: false, listenPausedUntil: 0 };
  try { return { ...d, ...JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') }; } catch { return d; }
}
export function savePrefs(prefs) {
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

// ---------- legacy heart records ----------

// Current lessons track hearts per attempt. Keep the saved format compatible with older clients.

/** Current hearts after time-based refills. Returns { n, nextAt } (nextAt = time of next heart, or null). */
export function heartsNow(p, now = Date.now()) {
  const h = p.hearts;
  if (h.n >= MAX_HEARTS) return { n: MAX_HEARTS, nextAt: null };
  const gained = Math.floor(Math.max(0, now - h.at) / REFILL_MS);
  const n = Math.min(MAX_HEARTS, h.n + gained);
  if (n >= MAX_HEARTS) return { n: MAX_HEARTS, nextAt: null };
  return { n, nextAt: h.at + (gained + 1) * REFILL_MS };
}

/** Bake time refills into the stored value so further changes start from the right base. */
function settleHearts(p, now) {
  const h = p.hearts;
  if (h.n >= MAX_HEARTS) return { n: MAX_HEARTS, at: now };
  const gained = Math.floor(Math.max(0, now - h.at) / REFILL_MS);
  const n = Math.min(MAX_HEARTS, h.n + gained);
  return n >= MAX_HEARTS ? { n: MAX_HEARTS, at: now } : { n, at: h.at + gained * REFILL_MS };
}

export function loseHeart(p, now = Date.now()) {
  const s = settleHearts(p, now);
  const n = Math.max(0, s.n - 1);
  // The refill clock starts when you drop below the maximum.
  const at = s.n >= MAX_HEARTS ? now : s.at;
  return touch({ ...p, hearts: { n, at, t: now } }, now);
}

export function gainHeart(p, now = Date.now()) {
  const s = settleHearts(p, now);
  const n = Math.min(MAX_HEARTS, s.n + 1);
  return touch({ ...p, hearts: { n, at: n >= MAX_HEARTS ? now : s.at, t: now } }, now);
}

export function refillHearts(p, now = Date.now()) {
  return touch({ ...p, hearts: { n: MAX_HEARTS, at: now, t: now } }, now);
}

// ---------- XP, streak, units ----------

export function dayKey(d = new Date()) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, '0'), day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addXp(p, xp, now = Date.now()) {
  const k = dayKey(new Date(now));
  return touch({ ...p, xpDays: { ...p.xpDays, [k]: (p.xpDays[k] || 0) + xp } }, now);
}

export function totalXp(p) {
  return Object.values(p.xpDays).reduce((a, b) => a + (Number(b) || 0), 0);
}

export function xpToday(p, now = Date.now()) {
  return p.xpDays[dayKey(new Date(now))] || 0;
}

/** Consecutive days with XP, ending today (or yesterday, if today has none yet). */
export function streak(p, now = Date.now()) {
  const d = new Date(now);
  if (!p.xpDays[dayKey(d)]) d.setDate(d.getDate() - 1);
  let count = 0;
  while (p.xpDays[dayKey(d)] > 0) {
    count++;
    d.setDate(d.getDate() - 1);
  }
  return count;
}

export function lessonsDone(p, unitId) {
  return p.units[unitId]?.done || 0;
}

export function completeLesson(p, unitId, lessonIndex, now = Date.now()) {
  const done = Math.max(lessonsDone(p, unitId), lessonIndex + 1);
  return touch({ ...p, units: { ...p.units, [unitId]: { done, t: now } } }, now);
}

export function isUnitComplete(p, unit) {
  return lessonsDone(p, unit.id) >= unit.lessons;
}

export function isUnitUnlocked(p, course, unit) {
  if (unit.index === 0 || p.settings.unlockAll) return true;
  return isUnitComplete(p, course.units[unit.index - 1]);
}

/** The unit the learner should do next: first unlocked unit that is not complete. */
export function currentUnit(p, course) {
  for (const u of course.units) {
    if (!isUnitComplete(p, u) && isUnitUnlocked(p, course, u)) return u;
  }
  return null;
}

// ---------- mistakes and overrides ----------

export function recordMistake(p, ex, now = Date.now()) {
  const mistakes = { ...p.mistakes, [ex.key]: { ex, t: now } };
  const keys = Object.keys(mistakes);
  if (keys.length > MAX_MISTAKES) {
    keys.sort((a, b) => mistakes[a].t - mistakes[b].t);
    for (const k of keys.slice(0, keys.length - MAX_MISTAKES)) delete mistakes[k];
  }
  const fixed = { ...p.fixed };
  delete fixed[ex.key];
  return touch({ ...p, mistakes, fixed }, now);
}

export function clearMistake(p, key, now = Date.now()) {
  if (!p.mistakes[key]) return p;
  const mistakes = { ...p.mistakes };
  delete mistakes[key];
  return touch({ ...p, mistakes, fixed: { ...p.fixed, [key]: now } }, now);
}

export function addOverride(p, overrideKey, answer, now = Date.now()) {
  const list = p.overrides[overrideKey] || [];
  if (list.includes(answer)) return p;
  return touch({ ...p, overrides: { ...p.overrides, [overrideKey]: [...list, answer] } }, now);
}

export function setUnlockAll(p, value, now = Date.now()) {
  return touch({ ...p, settings: { ...p.settings, unlockAll: !!value, t: now } }, now);
}

function touch(p, now) {
  return { ...p, updatedAt: Math.max(now, (p.updatedAt || 0) + 1) };
}

// ---------- merging two copies (phone + PC) ----------

/**
 * Combine two progress copies so nothing is lost:
 * - XP per day and lessons per unit: keep the higher value
 * - hearts and settings: keep the most recently changed
 * - mistakes: keep the newest version of each; a mistake cleared later than it was made stays cleared
 * - accepted answers: union
 */
export function merge(a, b) {
  a = sanitize(a);
  b = sanitize(b);
  const xpDays = { ...a.xpDays };
  for (const [k, v] of Object.entries(b.xpDays)) xpDays[k] = Math.max(xpDays[k] || 0, v || 0);

  const units = { ...a.units };
  for (const [k, v] of Object.entries(b.units)) {
    const cur = units[k];
    units[k] = { done: Math.max(cur?.done || 0, v?.done || 0), t: Math.max(cur?.t || 0, v?.t || 0) };
  }

  const hearts = newer(a.hearts, b.hearts);
  const settings = newer(a.settings, b.settings);

  const fixed = { ...a.fixed };
  for (const [k, t] of Object.entries(b.fixed)) fixed[k] = Math.max(fixed[k] || 0, t);
  const mistakes = {};
  for (const src of [a.mistakes, b.mistakes]) {
    for (const [k, m] of Object.entries(src)) {
      if (!mistakes[k]) mistakes[k] = m;
      else mistakes[k] = newer(mistakes[k], m);
    }
  }
  for (const k of Object.keys(mistakes)) {
    if (fixed[k] && fixed[k] >= mistakes[k].t) delete mistakes[k];
  }

  const overrides = { ...a.overrides };
  for (const [k, list] of Object.entries(b.overrides)) {
    overrides[k] = [...new Set([...(overrides[k] || []), ...list])].sort();
  }
  for (const k of Object.keys(overrides)) overrides[k] = [...overrides[k]].sort();

  return {
    v: 1, xpDays, units, hearts, mistakes, fixed, overrides, settings,
    updatedAt: Math.max(a.updatedAt, b.updatedAt),
  };
}

/** The more recently changed of two records (field t); ties broken by content so merge(a,b) = merge(b,a). */
function newer(x, y) {
  const tx = x?.t || 0, ty = y?.t || 0;
  if (tx !== ty) return ty > tx ? y : x;
  return stableStringify(y) > stableStringify(x) ? y : x;
}

/** Deterministic JSON (sorted keys) for comparing copies. */
export function stableStringify(x) {
  if (Array.isArray(x)) return '[' + x.map(stableStringify).join(',') + ']';
  if (x && typeof x === 'object') {
    return '{' + Object.keys(x).sort().map(k => JSON.stringify(k) + ':' + stableStringify(x[k])).join(',') + '}';
  }
  return JSON.stringify(x);
}

export function sameProgress(a, b) {
  const strip = p => ({ ...sanitize(p), updatedAt: 0 });
  return stableStringify(strip(a)) === stableStringify(strip(b));
}
