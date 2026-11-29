// Extracts the Anki deck (.apkg) into data/words.json and audio/*.mp3.
// Usage: node tools/extract-deck.mjs [path/to/deck.apkg]
// Requires Node 22.13+ (built-in node:sqlite). No npm packages needed.

import { readFileSync, writeFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { inflateRawSync } from 'node:zlib';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { cleanEnglish, splitMeanings, cleanPos, parseForms, usableExample } from '../js/wordtools.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const apkgPath = process.argv[2] || join(root, 'Deutsch_4000_German_Words_by_Frequency.apkg');

/** Minimal ZIP reader (stored + deflate), enough for .apkg files. */
function readZip(buf) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 70000); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('Not a zip file (no end-of-central-directory record).');
  const count = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const files = new Map();
  for (let n = 0; n < count; n++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('Corrupt zip central directory.');
    const method = buf.readUInt16LE(p + 10);
    const compSize = buf.readUInt32LE(p + 20);
    const nameLen = buf.readUInt16LE(p + 28);
    const extraLen = buf.readUInt16LE(p + 30);
    const commentLen = buf.readUInt16LE(p + 32);
    const localOffset = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nameLen);
    p += 46 + nameLen + extraLen + commentLen;
    files.set(name, () => {
      const lNameLen = buf.readUInt16LE(localOffset + 26);
      const lExtraLen = buf.readUInt16LE(localOffset + 28);
      const start = localOffset + 30 + lNameLen + lExtraLen;
      const raw = buf.subarray(start, start + compSize);
      if (method === 0) return raw;
      if (method === 8) return inflateRawSync(raw);
      throw new Error(`Unsupported zip compression method ${method} for ${name}`);
    });
  }
  return files;
}

const zip = readZip(readFileSync(apkgPath));
if (!zip.has('collection.anki2')) throw new Error('collection.anki2 not found in deck.');

const tmp = mkdtempSync(join(tmpdir(), 'duotingo-'));
const dbPath = join(tmp, 'collection.anki2');
writeFileSync(dbPath, zip.get('collection.anki2')());
const media = JSON.parse(zip.get('media')().toString('utf8')); // { "0": "uuid.mp3", ... }
const mediaByName = new Map(Object.entries(media).map(([num, name]) => [name, num]));

const db = new DatabaseSync(dbPath, { readOnly: true });
const notes = db.prepare('select flds from notes').all().map(r => r.flds.split('\x1f'));
db.close();
rmSync(tmp, { recursive: true, force: true });

// Field indexes (Memrise - 4000 German Words by Frequency)
const F = { de: 0, deAlt: 2, deHidden: 3, en: 5, forms: 9, example: 13, pos: 17, audio: 18, level: 19, thing: 20 };

notes.sort((a, b) => (+a[F.level] - +b[F.level]) || (+a[F.thing] - +b[F.thing]));

mkdirSync(join(root, 'audio'), { recursive: true });
mkdirSync(join(root, 'data'), { recursive: true });

const stripHtml = s => s.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim();

const words = [];
let audioCount = 0;
notes.forEach((f, i) => {
  const id = i + 1;
  const de = stripHtml(f[F.de]);
  if (!de) return;
  const enRaw = stripHtml(f[F.en]);
  const pos = cleanPos(stripHtml(f[F.pos]));
  const alts = [f[F.deAlt], f[F.deHidden]]
    .flatMap(s => stripHtml(s).split(','))
    .map(s => s.trim()).filter(Boolean);
  const example = stripHtml(f[F.example]);

  let audio = null;
  const m = /\[sound:([^\]]+)\]/.exec(f[F.audio]);
  if (m && mediaByName.has(m[1]) && zip.has(mediaByName.get(m[1]))) {
    writeFileSync(join(root, 'audio', `${id}.mp3`), zip.get(mediaByName.get(m[1]))());
    audio = `audio/${id}.mp3`;
    audioCount++;
  }

  words.push({
    id,
    level: +f[F.level],
    de,
    alts,
    en: cleanEnglish(enRaw),
    meanings: splitMeanings(enRaw),
    pos,
    forms: parseForms(de, pos, stripHtml(f[F.forms])),
    example: usableExample(example) ? example : null,
    audio,
  });
});

writeFileSync(join(root, 'data', 'words.json'), JSON.stringify(words));
console.log(`Wrote ${words.length} words and ${audioCount} audio files.`);
