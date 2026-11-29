// Turns unit content and words into lesson exercises.
// Every exercise is a plain JSON object (so mistakes can be stored and replayed).
//
// Types (numbers = the Duolingo exercise list the user chose):
//   bank (1)      translate German → English with word tiles
//   bankRev (1,3) translate English → German with word tiles
//   type (2)      type the English translation
//   typeRev (2,3) type the German translation
//   match (4)     tap the matching pairs
//   image (5)     select the correct image
//   fill (7)      type the missing word
//   hearTap (8)   listen, then build the sentence from tiles
//   hearType (9)  listen, then type what you hear (sentence or word)
//   hearPick (10) listen and pick the missing word
//   read (12)     read and respond
//   chat (13)     complete the chat
//   meaning (14)  select the correct meaning (sentence or word)
//   point (15)    tap the word that means …

import { acceptedForms, primaryOf, splitBlank, tokens, sameText } from './text.js';
import { IMAGES } from './images.js';
import { bareWord, usableExample } from './wordtools.js';
import { makeRng } from './rng.js';

const TEMPLATES_GRAMMAR = [
  ['match', 'meaning', 'bank', 'hearPick', 'image', 'point', 'bank', 'fill', 'hearTap', 'wordMeaning', 'chat', 'bankRev'],
  ['bank', 'fill', 'hearTap', 'match', 'bankRev', 'point', 'chat', 'type', 'hearPick', 'image', 'read', 'fill'],
  ['typeRev', 'fill', 'hearType', 'bank', 'chat', 'type', 'meaning', 'read', 'fill', 'typeRev', 'hearTap', 'match'],
  ['typeRev', 'type', 'fill', 'hearType', 'chat', 'typeRev', 'read', 'fill', 'hearType', 'typeRev', 'point', 'wordHear'],
];
const TEMPLATES_VOCAB = [
  ['match', 'image', 'wordMeaning', 'wordHear', 'deckPoint', 'wordMeaning', 'match', 'image', 'wordHear', 'dictation'],
  ['wordMeaning', 'wordHear', 'match', 'deckPoint', 'image', 'dictation', 'wordMeaning', 'wordHear', 'match', 'deckPoint'],
  ['wordHear', 'dictation', 'wordMeaning', 'match', 'deckPoint', 'wordHear', 'image', 'dictation', 'wordMeaning', 'match'],
];
const FALLBACK = ['bank', 'meaning', 'fill', 'type', 'bankRev', 'match', 'wordMeaning', 'point', 'deckPoint', 'image', 'chat', 'read'];

const LISTEN_TTS = new Set(['hearTap', 'hearPick', 'hearType', 'dictation']);
const LISTEN_ANY = new Set([...LISTEN_TTS, 'wordHear']);

/**
 * Build the exercises for one lesson.
 * @param {object} course
 * @param {object} unit
 * @param {number} lessonIndex
 * @param {{seed: string, listening: boolean, tts: boolean}} opts
 */
export function buildLesson(course, unit, lessonIndex, opts) {
  const pool = makePool(course, unit, lessonIndex, opts);
  const templates = unit.content ? TEMPLATES_GRAMMAR : TEMPLATES_VOCAB;
  const template = templates[lessonIndex % templates.length];
  const out = [];
  for (const t of template) {
    let ex = make(t, pool);
    if (!ex) for (const f of FALLBACK) { ex = make(f, pool); if (ex) break; }
    if (ex) out.push(ex);
  }
  return out;
}

/** A few exercises from a unit, for practice sessions. */
export function buildSample(course, unit, count, opts) {
  const lessonIndex = makeRng(opts.seed + ':l').int(unit.lessons);
  return buildLesson(course, unit, lessonIndex, opts).slice(0, count);
}

function makePool(course, unit, lessonIndex, opts) {
  const rng = makeRng(opts.seed);
  const chunks = splitWords(unit.words, unit.lessons);
  const fresh = chunks[Math.min(lessonIndex, chunks.length - 1)] || [];
  const all = chunks.slice(0, lessonIndex + 1).flat();
  return {
    course, unit, rng, opts,
    S: prepareSentences(unit),
    chats: unit.content?.chats || [],
    reading: unit.content?.reading || [],
    fresh, all,
    used: new Set(),
    usage: new Map(),
  };
}

function splitWords(words, n) {
  const size = Math.ceil(words.length / n) || 1;
  const chunks = [];
  for (let i = 0; i < n; i++) chunks.push(words.slice(i * size, (i + 1) * size));
  return chunks;
}

export function prepareSentences(unit) {
  return (unit.content?.sentences || []).map((s, idx) => {
    const deList = Array.isArray(s.de) ? s.de : [s.de];
    const first = deList[0];
    const blank = splitBlank(first);
    return {
      idx,
      deForms: acceptedForms(s.de),
      dePrimary: primaryOf(s.de),
      enForms: acceptedForms(s.en),
      enPrimary: primaryOf(s.en),
      blank,
      wrong: s.wrong || null,
    };
  });
}

function make(type, pool) {
  if (LISTEN_ANY.has(type) && !pool.opts.listening) return null;
  if (LISTEN_TTS.has(type) && !pool.opts.tts) return null;
  const gen = GENERATORS[type];
  return gen ? gen(pool) : null;
}

// ---------- helpers ----------

function pickSentence(pool, kind, filter = () => true) {
  const cands = pool.S.filter(s => filter(s) && !pool.used.has(`${kind}:${s.idx}`));
  if (!cands.length) return null;
  const minUse = Math.min(...cands.map(s => pool.usage.get(s.idx) || 0));
  const best = cands.filter(s => (pool.usage.get(s.idx) || 0) === minUse);
  const s = pool.rng.pick(best);
  pool.used.add(`${kind}:${s.idx}`);
  pool.usage.set(s.idx, minUse + 1);
  return s;
}

function claim(pool, key) {
  if (pool.used.has(key)) return false;
  pool.used.add(key);
  return true;
}

function distractorTokens(pool, lang, answerTokens, n) {
  const have = new Set(answerTokens.map(t => t.toLowerCase()));
  const cands = new Set();
  for (const s of pool.S) {
    for (const t of tokens(lang === 'de' ? s.dePrimary : s.enPrimary)) {
      if (!have.has(t.toLowerCase())) cands.add(t);
    }
  }
  return pool.rng.shuffle([...cands]).slice(0, n);
}

function makeTiles(pool, answer, lang) {
  const ans = tokens(answer);
  const extra = distractorTokens(pool, lang, ans, ans.length > 8 ? 2 : 3);
  return pool.rng.shuffle([...ans, ...extra]).map((text, i) => ({ id: i, text }));
}

/** Extra context for English → German prompts, so "you" is not ambiguous. */
export function youTag(en, de) {
  if (!/\byou(r|rs|rself|rselves)?\b/i.test(en)) return null;
  const t = tokens(de);
  const lower = t.map(x => x.toLowerCase());
  if (lower.some(x => ['du', 'dich', 'dir', 'dein', 'deine', 'deinen', 'deinem', 'deiner', 'deines', 'deins'].includes(x))) return 'informal, one person';
  if (/\byou (all|guys)\b/i.test(en) || lower.some(x => ['euch', 'euer', 'eure', 'euren', 'eurem', 'eurer', 'eures', 'euers'].includes(x))) return 'informal, several people';
  if (t.slice(1).some(x => ['Sie', 'Ihnen', 'Ihr', 'Ihre', 'Ihren', 'Ihrem', 'Ihrer', 'Ihres'].includes(x)) || t[0] === 'Sie') return 'polite';
  if (lower.includes('ihr')) return 'informal, several people';
  return null;
}

/** Simple words that work as options/pairs. */
function simpleWord(w) {
  return !/[,/(]|\.\.\./.test(w.de) && w.meanings.length > 0;
}
function meaningChunks(w) {
  return new Set(w.meanings.flatMap(m => m.split(/[,;/]/)).map(x => x.replace(/\(.*?\)/g, '').trim().toLowerCase()).filter(Boolean));
}
function overlaps(a, b) {
  const ca = meaningChunks(a);
  for (const c of meaningChunks(b)) if (ca.has(c)) return true;
  return bareWord(a.de).toLowerCase() === bareWord(b.de).toLowerCase();
}
function pickWords(pool, count, filter) {
  const freshC = pool.rng.shuffle(pool.fresh.filter(filter));
  const allC = pool.rng.shuffle(pool.all.filter(filter));
  const earlier = pool.rng.shuffle(pool.course.wordsUpTo(pool.unit.index).filter(filter));
  const chosen = [];
  for (const w of [...freshC, ...allC, ...earlier]) {
    if (chosen.length >= count) break;
    if (chosen.some(c => c === w || overlaps(c, w))) continue;
    chosen.push(w);
  }
  return chosen.length === count ? chosen : null;
}

// ---------- generators ----------

const GENERATORS = {
  bank(pool) {
    const s = pickSentence(pool, 'bank');
    if (!s) return null;
    return {
      type: 'bank', key: `${pool.unit.id}:bank:${s.idx}`, overrideKey: `${pool.unit.id}:s${s.idx}:en`,
      prompt: s.dePrimary, promptLang: 'de', answerLang: 'en',
      accepted: s.enForms, tiles: makeTiles(pool, s.enPrimary, 'en'),
    };
  },

  bankRev(pool) {
    const s = pickSentence(pool, 'bankRev');
    if (!s) return null;
    return {
      type: 'bank', key: `${pool.unit.id}:bankRev:${s.idx}`, overrideKey: `${pool.unit.id}:s${s.idx}:de`,
      prompt: s.enPrimary, promptLang: 'en', answerLang: 'de', context: youTag(s.enPrimary, s.dePrimary),
      accepted: s.deForms, tiles: makeTiles(pool, s.dePrimary, 'de'),
    };
  },

  type(pool) {
    const s = pickSentence(pool, 'type');
    if (!s) return null;
    return {
      type: 'type', key: `${pool.unit.id}:type:${s.idx}`, overrideKey: `${pool.unit.id}:s${s.idx}:en`,
      prompt: s.dePrimary, promptLang: 'de', answerLang: 'en', accepted: s.enForms,
    };
  },

  typeRev(pool) {
    const s = pickSentence(pool, 'typeRev');
    if (!s) return null;
    return {
      type: 'type', key: `${pool.unit.id}:typeRev:${s.idx}`, overrideKey: `${pool.unit.id}:s${s.idx}:de`,
      prompt: s.enPrimary, promptLang: 'en', answerLang: 'de', context: youTag(s.enPrimary, s.dePrimary),
      accepted: s.deForms,
    };
  },

  fill(pool) {
    const s = pickSentence(pool, 'fill', x => x.blank);
    if (!s) return null;
    return {
      type: 'fill', key: `${pool.unit.id}:fill:${s.idx}`, overrideKey: `${pool.unit.id}:s${s.idx}:blank`,
      before: s.blank.before, after: s.blank.after, translation: s.enPrimary,
      accepted: [s.blank.answer], answerLang: 'de',
    };
  },

  hearPick(pool) {
    const s = pickSentence(pool, 'hearPick', x => x.blank && x.wrong?.length >= 2);
    if (!s) return null;
    const options = pool.rng.shuffle([s.blank.answer, ...s.wrong.slice(0, 2)]);
    return {
      type: 'hearPick', key: `${pool.unit.id}:hearPick:${s.idx}`,
      speak: s.dePrimary, before: s.blank.before, after: s.blank.after,
      options, answer: options.indexOf(s.blank.answer), translation: s.enPrimary,
    };
  },

  hearTap(pool) {
    const s = pickSentence(pool, 'hearTap', x => tokens(x.dePrimary).length <= 10);
    if (!s) return null;
    return {
      type: 'hearTap', key: `${pool.unit.id}:hearTap:${s.idx}`, overrideKey: null,
      speak: s.dePrimary, answerLang: 'de', accepted: [s.dePrimary],
      tiles: makeTiles(pool, s.dePrimary, 'de'), translation: s.enPrimary,
    };
  },

  hearType(pool) {
    const s = pickSentence(pool, 'hearType', x => tokens(x.dePrimary).length <= 10);
    if (!s) return null;
    return {
      type: 'hearType', key: `${pool.unit.id}:hearType:${s.idx}`, overrideKey: null,
      speak: s.dePrimary, answerLang: 'de', accepted: [s.dePrimary], translation: s.enPrimary,
    };
  },

  meaning(pool) {
    const s = pickSentence(pool, 'meaning');
    if (!s) return null;
    const others = pool.rng.shuffle(pool.S.filter(o =>
      o.idx !== s.idx && !s.enForms.some(f => sameText(f, o.enPrimary, 'en'))));
    const distract = [];
    for (const o of others) {
      if (distract.length === 2) break;
      if (!distract.some(d => sameText(d, o.enPrimary, 'en'))) distract.push(o.enPrimary);
    }
    if (distract.length < 2) return null;
    const options = pool.rng.shuffle([s.enPrimary, ...distract]);
    return {
      type: 'meaning', key: `${pool.unit.id}:meaning:${s.idx}`,
      prompt: s.dePrimary, promptLang: 'de', options, answer: options.indexOf(s.enPrimary),
    };
  },

  wordMeaning(pool) {
    const ok = w => simpleWord(w) && w.en.length <= 45;
    const target = pickWords(pool, 1, w => ok(w) && !pool.used.has(`wm:${w.id}`))?.[0];
    if (!target) return null;
    const distract = [];
    for (const w of pool.rng.shuffle(pool.course.wordsUpTo(pool.unit.index + 1).filter(ok))) {
      if (distract.length === 2) break;
      if (w === target || overlaps(w, target) || distract.some(d => overlaps(d, w))) continue;
      distract.push(w);
    }
    if (distract.length < 2) return null;
    pool.used.add(`wm:${target.id}`);
    const options = pool.rng.shuffle([target.en, ...distract.map(d => d.en)]);
    return {
      type: 'meaning', key: `${pool.unit.id}:wordMeaning:${target.id}`,
      prompt: target.de, promptLang: 'de', word: true, audioUrl: target.audio,
      options, answer: options.indexOf(target.en),
    };
  },

  match(pool) {
    const ok = w => simpleWord(w) && w.meanings[0].length <= 28 && w.de.length <= 28;
    const words = pickWords(pool, 5, w => ok(w) && !pool.used.has(`m:${w.id}`));
    if (!words) return null;
    words.forEach(w => pool.used.add(`m:${w.id}`));
    return {
      type: 'match', key: `${pool.unit.id}:match:${words.map(w => w.id).join(',')}`,
      pairs: words.map(w => ({ id: w.id, de: w.de, en: w.meanings[0], audio: w.audio })),
      right: pool.rng.shuffle(words.map(w => w.id)),
    };
  },

  image(pool) {
    const hasImg = w => IMAGES[w.de] && !pool.used.has(`img:${w.id}`);
    const target = pickWords(pool, 1, hasImg)?.[0];
    if (!target) return null;
    const allImg = pool.course.words.filter(w => IMAGES[w.de]);
    const options = [target];
    for (const w of pool.rng.shuffle(allImg)) {
      if (options.length === 4) break;
      if (options.some(o => o.de === w.de || IMAGES[o.de] === IMAGES[w.de] || overlaps(o, w))) continue;
      options.push(w);
    }
    if (options.length < 4) return null;
    pool.used.add(`img:${target.id}`);
    const shuffled = pool.rng.shuffle(options);
    return {
      type: 'image', key: `${pool.unit.id}:image:${target.id}`,
      word: { de: target.de, audio: target.audio, en: target.meanings[0] },
      options: shuffled.map(w => ({ de: w.de, emoji: IMAGES[w.de], en: w.meanings[0] })),
      answer: shuffled.indexOf(target),
    };
  },

  point(pool) {
    const lex = pool.course.lexicon;
    for (const s of pool.rng.shuffle(pool.S)) {
      if (pool.used.has(`point:${s.idx}`)) continue;
      const toks = s.dePrimary.split(/\s+/);
      const clean = toks.map(t => t.replace(/[.,!?;:"„“”»«()–]/g, ''));
      const cands = [];
      clean.forEach((t, i) => {
        const entries = (lex.get(t.toLowerCase()) || []).filter(e => bareWord(e.de).toLowerCase() === t.toLowerCase());
        if (entries.length !== 1) return;
        const e = entries[0];
        if (!['noun', 'verb', 'adj', 'adv'].includes(e.pos)) return;
        if (e.pos === 'noun' && !/^[A-ZÄÖÜ]/.test(t)) return;
        const m = e.meanings[0];
        if (e.meanings.length > 1 || m.length > 30 || m.includes('(')) return;
        if (clean.filter(x => x.toLowerCase() === t.toLowerCase()).length !== 1) return;
        cands.push({ i, meaning: m });
      });
      if (!cands.length) continue;
      const c = pool.rng.pick(cands);
      pool.used.add(`point:${s.idx}`);
      return { type: 'point', key: `${pool.unit.id}:point:${s.idx}`, tokens: toks, meaning: c.meaning, answer: c.i, translation: s.enPrimary };
    }
    return null;
  },

  deckPoint(pool) {
    const ok = w => w.example && ['noun', 'verb', 'adj', 'adv'].includes(w.pos) && w.meanings.length === 1
      && w.meanings[0].length <= 30 && !w.meanings[0].includes('(') && !pool.used.has(`dp:${w.id}`);
    for (const w of [...pool.rng.shuffle(pool.fresh), ...pool.rng.shuffle(pool.all)]) {
      if (!ok(w)) continue;
      const toks = w.example.split(/\s+/);
      const clean = toks.map(t => t.replace(/[.,!?;:"„“”»«()–]/g, '').toLowerCase());
      const bare = bareWord(w.de).toLowerCase();
      const hits = clean.reduce((n, t) => n + (t === bare ? 1 : 0), 0);
      if (hits !== 1) continue;
      pool.used.add(`dp:${w.id}`);
      return { type: 'point', key: `${pool.unit.id}:deckPoint:${w.id}`, tokens: toks, meaning: w.meanings[0], answer: clean.indexOf(bare) };
    }
    return null;
  },

  chat(pool) {
    const free = pool.chats.map((c, i) => i).filter(i => !pool.used.has(`chat:${i}`));
    if (!free.length) return null;
    const i = pool.rng.pick(free);
    pool.used.add(`chat:${i}`);
    const c = pool.chats[i];
    const options = pool.rng.shuffle([c.reply, ...c.wrong]);
    return {
      type: 'chat', key: `${pool.unit.id}:chat:${i}`, prompt: c.prompt,
      options, answer: options.indexOf(c.reply), replyEn: c.replyEn,
    };
  },

  read(pool) {
    const free = pool.reading.map((r, i) => i).filter(i => !pool.used.has(`read:${i}`));
    if (!free.length) return null;
    const i = pool.rng.pick(free);
    pool.used.add(`read:${i}`);
    const r = pool.reading[i];
    const order = pool.rng.shuffle(r.options.map((_, k) => k));
    return {
      type: 'read', key: `${pool.unit.id}:read:${i}`, text: r.text, question: r.question,
      options: order.map(k => r.options[k]), answer: order.indexOf(r.answer),
    };
  },

  wordHear(pool) {
    const ok = w => w.audio && simpleWord(w) && !pool.used.has(`wh:${w.id}`);
    const w = pickWords(pool, 1, ok)?.[0];
    if (!w) return null;
    pool.used.add(`wh:${w.id}`);
    const accepted = [...new Set([w.de, bareWord(w.de), ...w.alts.filter(a => !/[,/(]/.test(a))])];
    return {
      type: 'hearType', key: `${pool.unit.id}:wordHear:${w.id}`, overrideKey: null,
      audioUrl: w.audio, answerLang: 'de', accepted, translation: w.en, word: true,
    };
  },

  dictation(pool) {
    const ok = w => w.example && usableExample(w.example) && !/\d/.test(w.example)
      && w.example.split(/\s+/).length <= 12 && !pool.used.has(`dict:${w.id}`);
    for (const w of [...pool.rng.shuffle(pool.fresh), ...pool.rng.shuffle(pool.all)]) {
      if (!ok(w)) continue;
      pool.used.add(`dict:${w.id}`);
      return {
        type: 'hearType', key: `${pool.unit.id}:dictation:${w.id}`, overrideKey: null,
        speak: w.example, answerLang: 'de', accepted: [w.example], translation: null,
      };
    }
    return null;
  },
};

export const EXERCISE_TITLES = {
  bank: ex => ex.answerLang === 'en' ? 'Translate this sentence' : 'Write this in German',
  type: ex => ex.answerLang === 'en' ? 'Type the translation' : 'Type this in German',
  match: () => 'Tap the matching pairs',
  image: () => 'Select the correct image',
  fill: () => 'Type the missing word',
  hearTap: () => 'Tap what you hear',
  hearType: ex => ex.word ? 'Type the word you hear' : 'Type what you hear',
  hearPick: () => 'Select the missing word',
  read: () => 'Read and respond',
  chat: () => 'Complete the chat',
  meaning: ex => ex.word ? 'What does this word mean?' : 'Select the correct meaning',
  point: () => 'Tap the word',
};
