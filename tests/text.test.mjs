import { test } from 'node:test';
import assert from 'node:assert/strict';
import { expand, primary, acceptedForms, check, splitBlank, tokens, normalizations } from '../js/text.js';

test('expand alternatives', () => {
  assert.deepEqual(expand('[I am|I am] tired.').length, 2);
  assert.deepEqual(expand('The [film|movie] is [good|great].'), [
    'The film is good.', 'The film is great.', 'The movie is good.', 'The movie is great.',
  ]);
  assert.deepEqual(expand('My German is not [|very] good yet.'), ['My German is not good yet.', 'My German is not very good yet.']);
  assert.deepEqual(expand("at nine[| o'clock]."), ['at nine.', "at nine o'clock."]);
});

test('primary form', () => {
  assert.equal(primary('You [all|guys|] come.'), 'You all come.');
  assert.equal(primary('[|very] good'), 'good');
});

test('accepted forms strip blanks and dedupe', () => {
  assert.deepEqual(acceptedForms(['Ich {bin} müde.', 'Ich bin müde.']), ['Ich bin müde.']);
});

test('splitBlank', () => {
  assert.deepEqual(splitBlank('Morgen {fahre ich} nach Stuttgart.'), { before: 'Morgen ', answer: 'fahre ich', after: ' nach Stuttgart.' });
});

test('tokens drop edge punctuation only', () => {
  assert.deepEqual(tokens('Wie geht es dir?'), ['Wie', 'geht', 'es', 'dir']);
  assert.deepEqual(tokens("Karl's friends, o'clock."), ["Karl's", 'friends', "o'clock"]);
  assert.deepEqual(tokens('„Kommst du mit?“'), ['Kommst', 'du', 'mit']);
});

test('check: case, punctuation and spacing are ignored', () => {
  assert.equal(check('ich bin  müde', ['Ich bin müde.'], 'de').correct, true);
  assert.equal(check('Ich bin müde!!', ['Ich bin müde.'], 'de').correct, true);
});

test('check: wrong words are never accepted', () => {
  assert.equal(check('Ich bist müde.', ['Ich bin müde.'], 'de').correct, false);
  assert.equal(check('Ich sehe den Mann', ['Ich sehe dem Mann'], 'de').correct, false);
  assert.equal(check('kleinen', ['kleinem'], 'de').correct, false);
  assert.equal(check('He has a horse.', ['He has a house.'], 'en').correct, false);
  assert.equal(check('', ['x'], 'de').correct, false);
  assert.equal(check('   ', ['x'], 'de').correct, false);
});

test('check: umlaut spellings accepted with a note', () => {
  const r = check('Ich bin muede', ['Ich bin müde.'], 'de');
  assert.equal(r.correct, true);
  assert.match(r.note, /spelling/);
  assert.equal(check('Strasse', ['Straße'], 'de').correct, true);
  // but "schon" is not "schön"
  assert.equal(check('schon', ['schön'], 'de').correct, false);
});

test('check: German noun capitalisation note', () => {
  const r = check('ich habe einen hund', ['Ich habe einen Hund.'], 'de');
  assert.equal(r.correct, true);
  assert.match(r.note, /capitalised/);
});

test('check: English contractions', () => {
  assert.equal(check("I'm tired", ['I am tired.'], 'en').correct, true);
  assert.equal(check("I don't understand you", ['I do not understand you.'], 'en').correct, true);
  assert.equal(check("I can't come today", ['I can not come today.'], 'en').correct, true);
  assert.equal(check('I cannot come today', ['I can not come today.'], 'en').correct, true);
  assert.equal(check("He's been here", ['He has been here.'], 'en').correct, true);
  assert.equal(check("It's cold", ['It is cold.'], 'en').correct, true);
  assert.equal(check("Why aren't you sleeping?", ["Why aren't you sleeping?"], 'en').correct, true);
  assert.equal(check('Why are you not sleeping', ['Why are you not sleeping?'], 'en').correct, true);
  // possessive 's is not a contraction
  assert.equal(check("Karl's friends are coming today", ["Karl's friends are coming today."], 'en').correct, true);
  assert.equal(check('Karl is friends are coming today', ["Karl's friends are coming today."], 'en').correct, false);
});

test('normalizations keep possessives', () => {
  assert.deepEqual(normalizations("Anna's car", 'en'), ["anna's car"]);
});
