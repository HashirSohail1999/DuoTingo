// Text utilities: alternative expansion, blanks, tokenising and answer checking.
// Grading is deliberately strict: it never accepts a different word (no fuzzy typo matching),
// only harmless differences: case, punctuation, spacing, English contractions, ä/ae-style spelling.

const MAX_EXPANSIONS = 300;

/** Expand "[a|b] c [d|e]" into all combinations. Groups cannot nest. */
export function expand(str) {
  let results = [''];
  const re = /\[([^\[\]]*)\]/g;
  let last = 0;
  let m;
  while ((m = re.exec(str))) {
    const lit = str.slice(last, m.index);
    const opts = m[1].split('|');
    const next = [];
    for (const r of results) for (const o of opts) {
      if (next.length < MAX_EXPANSIONS) next.push(r + lit + o);
    }
    results = next;
    last = m.index + m[0].length;
  }
  const tail = str.slice(last);
  return results.map(r => tidy(r + tail));
}

/** First option of every [a|b] group. */
export function primary(str) {
  return tidy(str.replace(/\[([^\[\]]*)\]/g, (_, g) => g.split('|')[0]));
}

/** Collapse spaces left over when an option is empty, e.g. "[|very] good". */
function tidy(s) {
  return s.replace(/\s{2,}/g, ' ').replace(/\s+([.,!?;:])/g, '$1').trim();
}

/** Accepts string or array of strings (with [a|b] syntax); returns all accepted forms, primary first. */
export function acceptedForms(src) {
  const list = Array.isArray(src) ? src : [src];
  const out = [];
  for (const s of list) for (const e of expand(stripBlank(s))) if (!out.includes(e)) out.push(e);
  return out;
}

export function primaryOf(src) {
  return stripBlank(primary(Array.isArray(src) ? src[0] : src));
}

// ---- Blanks: "{bin}" marks the grammar-focus word(s) in a German sentence ----

export function hasBlank(s) { return /\{[^{}]+\}/.test(s); }
export function stripBlank(s) { return s.replace(/\{([^{}]+)\}/g, '$1'); }
export function blankText(s) { const m = /\{([^{}]+)\}/.exec(s); return m ? m[1] : null; }
/** Split a sentence around its blank: { before, answer, after } (alternatives resolved to primary). */
export function splitBlank(s) {
  const p = primary(s);
  const m = /\{([^{}]+)\}/.exec(p);
  if (!m) return null;
  return { before: p.slice(0, m.index), answer: m[1], after: p.slice(m.index + m[0].length) };
}

// ---- Tokenising ----

const EDGE_PUNCT = /^[„“"»«(]+|[.,!?;:"“”»«)]+$/g;

/** Words of a sentence without surrounding punctuation, for word tiles. */
export function tokens(s) {
  return s.split(/\s+/).map(t => t.replace(EDGE_PUNCT, '')).filter(Boolean);
}

// ---- Normalising ----

const CONTRACTIONS = {
  "i'm": 'i am', "you're": 'you are', "we're": 'we are', "they're": 'they are',
  "he's": 'he is', "she's": 'she is', "it's": 'it is', "that's": 'that is', "there's": 'there is',
  "what's": 'what is', "where's": 'where is', "who's": 'who is', "how's": 'how is', "here's": 'here is',
  "i've": 'i have', "you've": 'you have', "we've": 'we have', "they've": 'they have',
  "i'll": 'i will', "you'll": 'you will', "he'll": 'he will', "she'll": 'she will', "it'll": 'it will',
  "we'll": 'we will', "they'll": 'they will', "that'll": 'that will',
  "i'd": 'i would', "you'd": 'you would', "he'd": 'he would', "she'd": 'she would', "we'd": 'we would', "they'd": 'they would',
  "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "weren't": 'were not',
  "don't": 'do not', "doesn't": 'does not', "didn't": 'did not',
  "haven't": 'have not', "hasn't": 'has not', "hadn't": 'had not',
  "won't": 'will not', "wouldn't": 'would not', "can't": 'can not', "cannot": 'can not',
  "couldn't": 'could not', "shouldn't": 'should not', "mustn't": 'must not', "let's": 'let us',
};
// Ambiguous contractions: "he's been" = "he has been", "I'd gone" = "I had gone".
const AMBIGUOUS = { "'s": ' has', "'d": ' had' };

function basic(s) {
  return s.normalize('NFC')
    .replace(/[‘’ʼ`´]/g, "'")
    .replace(/[–—]/g, ' ')
    .replace(/[.,!?;:"„“”«»()¿¡…]/g, ' ')
    .replace(/(^|\s)-+(?=\s|$)/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** All normalised readings of a string (several only for ambiguous English contractions). */
export function normalizations(s, lang) {
  const b = basic(s).toLowerCase();
  if (lang !== 'en') return [b];
  const words = b.split(' ');
  const main = words.map(w => CONTRACTIONS[w] || w).join(' ');
  const out = [main];
  // Second reading: "he's" -> "he has", "I'd" -> "I had" (only for real contractions, never possessives).
  const alt = words.map(w => {
    const suf = w.slice(-2);
    if (AMBIGUOUS[suf] && CONTRACTIONS[w] && w !== "let's") return w.slice(0, -2) + AMBIGUOUS[suf];
    return CONTRACTIONS[w] || w;
  }).join(' ');
  if (alt !== main) out.push(alt);
  return out;
}

/** ä→ae, ö→oe, ü→ue, ß→ss (lowercase input). */
export function transliterate(s) {
  return s.replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss');
}

/**
 * Check an answer.
 * @param {string} answer what the learner typed/built
 * @param {string[]} accepted all accepted forms (already expanded); accepted[0] is shown as the correct answer
 * @param {'de'|'en'} lang language of the answer
 * @returns {{correct: boolean, note: string|null, matched: string|null}}
 */
export function check(answer, accepted, lang) {
  if (!basic(answer)) return { correct: false, note: null, matched: null };
  const mine = normalizations(answer, lang);
  // 1. Exact (ignoring case, punctuation, spacing, contractions)
  for (const acc of accepted) {
    const theirs = normalizations(acc, lang);
    if (mine.some(m => theirs.includes(m))) {
      return { correct: true, note: caseNote(answer, acc, lang), matched: acc };
    }
  }
  // 2. German spelling without umlauts/ß (ae, oe, ue, ss)
  if (lang === 'de') {
    const t = transliterate(mine[0]);
    for (const acc of accepted) {
      if (transliterate(normalizations(acc, 'de')[0]) === t) {
        return { correct: true, note: `Watch the spelling: ${acc}`, matched: acc };
      }
    }
  }
  return { correct: false, note: null, matched: null };
}

/** Gentle reminder about German noun capitalisation when only case differs. */
function caseNote(answer, acc, lang) {
  if (lang !== 'de') return null;
  const a = basic(answer).split(' ');
  const b = basic(acc).split(' ');
  if (a.length !== b.length) return null;
  for (let i = 1; i < a.length; i++) {
    if (a[i] !== b[i] && a[i].toLowerCase() === b[i].toLowerCase() && /^[A-ZÄÖÜ]/.test(b[i])) {
      return `German nouns are capitalised: ${acc}`;
    }
  }
  return null;
}

/** Compare two strings for "is this the same sentence" (used to avoid duplicate options). */
export function sameText(a, b, lang = 'de') {
  return normalizations(a, lang)[0] === normalizations(b, lang)[0];
}
