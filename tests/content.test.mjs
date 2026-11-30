// Validates all hand-written content and every generated lesson.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { CONTENT } from '../content/index.js';
import { SYLLABUS } from '../js/syllabus.js';
import { acceptedForms, primaryOf, splitBlank, check, tokens, sameText, primary } from '../js/text.js';
import { buildCourse } from '../js/course.js';
import { buildLesson, prepareSentences, youTag } from '../js/exercises.js';
import { IMAGES } from '../js/images.js';

const ids = new Set(SYLLABUS.map(s => s.id));

test('content units exist in the syllabus', () => {
  for (const id of Object.keys(CONTENT)) assert.ok(ids.has(id), `unknown unit ${id}`);
  for (const s of SYLLABUS.filter(s => ['A1', 'A2', 'B1', 'B2'].includes(s.level))) assert.ok(CONTENT[s.id], `${s.id} has no content`);
});

for (const [id, unit] of Object.entries(CONTENT)) {
  test(`content ${id}`, () => {
    assert.ok(Array.isArray(unit.tip) && unit.tip.length > 0, 'tip');
    assert.ok(unit.sentences.length >= 8, 'at least 8 sentences');
    const seen = new Set();
    unit.sentences.forEach((s, i) => {
      const where = `${id} sentence ${i}`;
      const deList = Array.isArray(s.de) ? s.de : [s.de];
      const enList = Array.isArray(s.en) ? s.en : [s.en];
      for (const str of [...deList, ...enList]) {
        assert.equal((str.match(/\[/g) || []).length, (str.match(/\]/g) || []).length, `${where}: unbalanced [] in ${str}`);
        assert.ok(!/\[[^\]]*[{}][^\]]*\]/.test(str), `${where}: blank inside alternatives in ${str}`);
      }
      deList.slice(1).forEach(d => assert.ok(!/[{}]/.test(d), `${where}: only the first German form may have a blank`));
      enList.forEach(e => assert.ok(!/[{}]/.test(e), `${where}: English cannot have a blank`));

      const deForms = acceptedForms(s.de);
      const enForms = acceptedForms(s.en);
      for (const f of [...deForms, ...enForms]) assert.ok(!/[[\]{}|]/.test(f), `${where}: leftover syntax in "${f}"`);
      assert.ok(deForms.length && enForms.length);
      assert.ok(check(primaryOf(s.de), deForms, 'de').correct, `${where}: German primary must be accepted`);
      assert.ok(check(primaryOf(s.en), enForms, 'en').correct, `${where}: English primary must be accepted`);
      assert.ok(!/\s{2,}/.test(primaryOf(s.de)) && !/\s{2,}/.test(primaryOf(s.en)), `${where}: double space`);

      const key = primaryOf(s.de).toLowerCase();
      assert.ok(!seen.has(key), `${where}: duplicate sentence`);
      seen.add(key);

      const blank = splitBlank(deList[0]);
      if (s.wrong) {
        assert.ok(blank, `${where}: has wrong options but no {blank}`);
        assert.equal((deList[0].match(/\{/g) || []).length, 1, `${where}: exactly one blank`);
        assert.ok(s.wrong.length >= 2, `${where}: needs 2 wrong options`);
        assert.equal(new Set(s.wrong.map(w => w.toLowerCase())).size, s.wrong.length, `${where}: duplicate wrong options`);
        for (const w of s.wrong) {
          assert.notEqual(w.toLowerCase(), blank.answer.toLowerCase(), `${where}: wrong option equals the answer`);
          const replaced = blank.before + w + blank.after;
          assert.ok(!check(replaced, deForms, 'de').correct, `${where}: wrong option "${w}" produces an accepted sentence`);
        }
      }
      if (blank) assert.ok(primary(deList[0]).includes(`{${blank.answer}}`));

      // English → German prompts mentioning "you" must say which "you" (or accept every form).
      const enP = primaryOf(s.en);
      if (/\byou(r|rs)?\b/i.test(enP)) {
        assert.ok(youTag(enP, primaryOf(s.de)) || deForms.length > 1, `${where}: ambiguous "you" in "${enP}"`);
      }
    });
    for (const [i, c] of unit.chats.entries()) {
      assert.ok(c.prompt.de && c.prompt.en && c.reply && c.replyEn, `${id} chat ${i}`);
      assert.equal(c.wrong.length, 2, `${id} chat ${i}: 2 wrong replies`);
      for (const w of c.wrong) assert.ok(!sameText(w, c.reply), `${id} chat ${i}: wrong equals reply`);
    }
    for (const [i, r] of unit.reading.entries()) {
      assert.equal(r.options.length, 3, `${id} reading ${i}`);
      assert.ok(r.answer >= 0 && r.answer < r.options.length);
      assert.equal(new Set(r.options).size, 3);
    }
  });
}

const wordsPath = new URL('../data/words.json', import.meta.url);

test('generated lessons are valid for every unit and setting', { skip: !existsSync(wordsPath) && 'run npm run extract first' }, () => {
  const course = buildCourse(JSON.parse(readFileSync(wordsPath, 'utf8')));
  assert.equal(course.units.length, SYLLABUS.length);
  assert.ok(course.units.every(u => u.words.length > 0), 'every unit gets words');
  const settings = [
    { listening: true, tts: true }, { listening: true, tts: false }, { listening: false, tts: false },
  ];
  let count = 0;
  for (const unit of course.units) {
    const S = prepareSentences(unit);
    for (let li = 0; li < unit.lessons; li++) {
      for (const st of settings) {
        for (const seed of ['a', 'b']) {
          const exs = buildLesson(course, unit, li, { ...st, seed: `${unit.id}:${li}:${seed}` });
          const where = `${unit.id} lesson ${li} ${JSON.stringify(st)} ${seed}`;
          assert.ok(exs.length >= 8, `${where}: only ${exs.length} exercises`);
          const keys = exs.map(e => e.key);
          assert.equal(new Set(keys).size, keys.length, `${where}: duplicate exercise`);
          for (const ex of exs) {
            count++;
            assert.deepEqual(JSON.parse(JSON.stringify(ex)), ex, `${where}: not JSON-safe`);
            if (!st.listening) assert.ok(!['hearTap', 'hearType', 'hearPick'].includes(ex.type), `${where}: listening while off`);
            if (!st.tts) assert.ok(!ex.speak, `${where}: speech without voice`);
            validateExercise(ex, where, S);
          }
        }
      }
    }
  }
  assert.ok(count > 5000);
});

function validateExercise(ex, where, S) {
  const w = `${where} ${ex.key}`;
  switch (ex.type) {
    case 'bank': case 'hearTap': {
      const lang = ex.answerLang;
      // The tiles can build the correct answer, and that answer is accepted.
      const built = tokens(ex.accepted[0]);
      const pool = ex.tiles.map(t => t.text);
      for (const t of built) {
        const i = pool.indexOf(t);
        assert.ok(i >= 0, `${w}: tile "${t}" missing`);
        pool.splice(i, 1);
      }
      assert.ok(check(built.join(' '), ex.accepted, lang).correct, `${w}: tiles answer not accepted`);
      // Distractors are never needed and never duplicate answer words.
      for (const d of pool) assert.ok(!built.some(b => b.toLowerCase() === d.toLowerCase()), `${w}: distractor duplicates answer word`);
      break;
    }
    case 'type': case 'hearType': case 'fill':
      assert.ok(ex.accepted.length > 0 && ex.accepted.every(a => a.trim()), `${w}: accepted`);
      break;
    case 'meaning': case 'hearPick': case 'read': case 'chat': case 'point': case 'image': {
      const opts = ex.type === 'point' ? ex.tokens : ex.options;
      assert.ok(ex.answer >= 0 && ex.answer < opts.length, `${w}: answer index`);
      if (ex.type !== 'point') {
        const texts = opts.map(o => (typeof o === 'string' ? o : o.de).toLowerCase());
        assert.equal(new Set(texts).size, texts.length, `${w}: duplicate options`);
      }
      if (ex.type === 'image') {
        assert.equal(new Set(ex.options.map(o => o.emoji)).size, ex.options.length, `${w}: duplicate pictures`);
        assert.equal(ex.options[ex.answer].de, ex.word.de);
        for (const o of ex.options) assert.equal(IMAGES[o.de], o.emoji);
      }
      if (ex.type === 'meaning' && !ex.word) {
        const s = S.find(x => x.dePrimary === ex.prompt);
        for (const [i, o] of ex.options.entries()) {
          if (i !== ex.answer) assert.ok(!s.enForms.some(f => sameText(f, o, 'en')), `${w}: distractor is a correct translation`);
        }
      }
      if (ex.type === 'point') {
        const t = ex.tokens[ex.answer].replace(/[.,!?;:"„“”»«()–]/g, '').toLowerCase();
        assert.equal(ex.tokens.filter(x => x.replace(/[.,!?;:"„“”»«()–]/g, '').toLowerCase() === t).length, 1, `${w}: ambiguous target`);
      }
      break;
    }
    case 'match':
      assert.equal(ex.pairs.length, 5, `${w}: 5 pairs`);
      assert.equal(new Set(ex.pairs.map(p => p.de.toLowerCase())).size, 5, `${w}: duplicate German`);
      assert.equal(new Set(ex.pairs.map(p => p.en.toLowerCase())).size, 5, `${w}: duplicate English`);
      assert.deepEqual([...ex.right].sort(), ex.pairs.map(p => p.id).sort());
      break;
    default:
      assert.fail(`${w}: unknown type ${ex.type}`);
  }
}
