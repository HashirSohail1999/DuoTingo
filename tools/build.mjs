// Copies only the files the website needs into deploy/ (ready to upload to Netlify, Vercel, etc.).
// Usage: npm run build
import { cpSync, rmSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SUPABASE_URL } from '../config.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'deploy');
const items = ['index.html', 'config.js', 'manifest.webmanifest', 'icon.svg', 'sw.js', 'css', 'js', 'content', 'data', 'audio'];

for (const need of ['data/words.json', 'audio']) {
  if (!existsSync(join(root, need))) {
    console.error(`Missing ${need}. Run "npm run extract" first.`);
    process.exit(1);
  }
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out);
for (const item of items) cpSync(join(root, item), join(out, item), { recursive: true });

console.log(`Built deploy/ (${items.length} items).`);
if (!SUPABASE_URL) console.log('Note: config.js has no Supabase settings, so the site will save progress per device only.');
