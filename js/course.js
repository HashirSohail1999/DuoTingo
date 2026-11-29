// Builds the course: units (one per grammar concept) with their share of the frequency word list.

import { SYLLABUS, LEVELS } from './syllabus.js';
import { CONTENT } from '../content/index.js';
import { GLOSSARY } from './glossary.js';
import { buildLexicon, lookup } from './wordtools.js';

export const LESSONS_GRAMMAR = 4;
export const LESSONS_VOCAB = 3;

/**
 * @param {Array} words entries from data/words.json (sorted by frequency)
 */
export function buildCourse(words) {
  const maxLevel = Math.max(...words.map(w => w.level));
  const n = SYLLABUS.length;
  // Deck level L (1..maxLevel) goes to unit floor((L-1) * n / maxLevel): spreads ~4,200 words over the units.
  const unitOfLevel = L => Math.min(n - 1, Math.floor(((L - 1) * n) / maxLevel));

  const units = SYLLABUS.map((s, index) => ({
    ...s,
    index,
    words: [],
    content: CONTENT[s.id] || null,
  }));
  for (const w of words) units[unitOfLevel(w.level)].words.push(w);
  for (const u of units) u.lessons = u.content ? LESSONS_GRAMMAR : LESSONS_VOCAB;

  const byId = new Map(units.map(u => [u.id, u]));
  const lexicon = buildLexicon(words);
  const reverse = buildReverseIndex(words);

  return {
    units,
    levels: LEVELS.map(l => ({ ...l, units: units.filter(u => u.level === l.id) })),
    unit: id => byId.get(id),
    words,
    lexicon,
    /** Words introduced up to and including the given unit. */
    wordsUpTo: index => units.slice(0, index + 1).flatMap(u => u.words),
    hintDe: token => hintDe(lexicon, token),
    hintEn: token => hintEn(reverse, token),
  };
}

/** Meaning hint for a German token. */
function hintDe(lexicon, token) {
  const clean = token.replace(/[.,!?;:"„“”»«()–]/g, '');
  if (!clean) return null;
  const g = GLOSSARY[clean] ?? GLOSSARY[clean.toLowerCase()];
  if (g) return g;
  const entries = lookup(lexicon, clean);
  if (!entries.length) return null;
  const seen = new Set();
  const out = [];
  for (const e of entries) {
    if (!seen.has(e.en)) { seen.add(e.en); out.push(e.en); }
    if (out.length === 2) break;
  }
  return out.join(' / ');
}

/** German suggestions for an English token. */
function hintEn(reverse, token) {
  const k = token.toLowerCase().replace(/[.,!?;:"()]/g, '');
  const list = reverse.get(k);
  return list ? list.slice(0, 3).join(', ') : null;
}

function buildReverseIndex(words) {
  const idx = new Map();
  for (const w of words) {
    for (const m of w.meanings) {
      for (let part of m.split(/[,;/]/)) {
        part = part.replace(/\(.*?\)/g, '').replace(/^\s*(to|a|an|the)\s+/i, '').trim().toLowerCase();
        if (!part || part.includes(' ')) continue;
        if (!idx.has(part)) idx.set(part, []);
        const list = idx.get(part);
        if (!list.includes(w.de) && list.length < 5) list.push(w.de);
      }
    }
  }
  return idx;
}
