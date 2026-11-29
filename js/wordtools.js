// Helpers for cleaning deck data and looking words up. Shared by the browser app and Node tools.

/** Remove Memrise disambiguation hints like "(z~)", "(noch ~)", "(i~)". */
export function stripHints(s) {
  return s.replace(/\s*\([^)]*~[^)]*\)/g, '').replace(/\s{2,}/g, ' ').trim();
}

/** "1) a; 2) one (of)" -> ["a", "one (of)"]; "to show (z~)" -> ["to show"] */
export function splitMeanings(raw) {
  const s = stripHints(raw);
  if (!/^\s*1\)/.test(s)) return s ? [s] : [];
  return s.split(/\s*\d\)\s*/).map(x => x.replace(/;\s*$/, '').trim()).filter(Boolean);
}

/** Display string for the English meaning. */
export function cleanEnglish(raw) {
  return splitMeanings(raw).join('; ');
}

/** "1) adv; 2) adj" -> "adv"; "noun" -> "noun"; "" -> "" */
export function cleanPos(raw) {
  const first = raw.split(/\s*\d\)\s*/).map(x => x.replace(/;\s*$/, '').trim()).filter(Boolean)[0];
  return first || '';
}

/** Parse the "Plural and inflected forms" field. */
export function parseForms(de, pos, raw) {
  if (!raw) return null;
  if (pos === 'noun') return { plural: raw.split(',')[0].trim() };
  if (pos === 'verb') {
    const parts = raw.split(';').map(x => x.trim());
    if (parts.length === 3) return { present3: parts[0], past: parts[1], perfect: parts[2] };
  }
  return { other: raw };
}

/** True for a single clean example sentence (no "1) ... 2) ..." or "a / b" variants). */
export function usableExample(s) {
  return !!s && !/\d\)/.test(s) && !s.includes(' / ') && s.length <= 140;
}

const ARTICLES = /^(der|die|das)\s+/i;

/** "der Block" -> "Block"; "sich freuen" -> "freuen" */
export function bareWord(de) {
  return de.replace(ARTICLES, '').replace(/^sich\s+/i, '').trim();
}

/** Article of a noun entry, or null. */
export function articleOf(de) {
  const m = /^(der|die|das)\s/i.exec(de);
  return m ? m[1].toLowerCase() : null;
}

const ADJ_ENDINGS = ['e', 'en', 'em', 'er', 'es'];

/**
 * Build a lookup from surface forms (lowercase) to word entries, used for tap-a-word hints.
 * Hints only: grading never depends on this.
 */
export function buildLexicon(words) {
  const lex = new Map();
  const add = (form, w) => {
    const k = form.toLowerCase().trim();
    if (!k || k.includes(' ')) return;
    if (!lex.has(k)) lex.set(k, []);
    const list = lex.get(k);
    if (!list.includes(w)) list.push(w);
  };
  for (const w of words) {
    const bare = bareWord(w.de);
    add(bare, w);
    for (const a of w.alts || []) add(bareWord(a), w);
    if (w.forms?.plural) add(bareWord(w.forms.plural), w);
    if (w.forms?.present3) {
      add(w.forms.present3.split(' ')[0], w);
      add(w.forms.past.split(' ')[0], w);
      add(w.forms.perfect.split(' ').at(-1), w);
    }
    if (w.pos === 'adj') for (const e of ADJ_ENDINGS) add(bare + e, w);
  }
  return lex;
}

/** Look a token up in the lexicon, trying the exact form first. */
export function lookup(lex, token) {
  const t = token.toLowerCase().replace(/[.,!?;:"„“”»«()]/g, '');
  return lex.get(t) || [];
}
