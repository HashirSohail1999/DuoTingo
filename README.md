# DuoTingo

A German course in the style of Duolingo, built around the 4,000 most frequent German words and a grammar syllabus from A1 to C1.

- **Hearts:** Every lesson starts with five hearts, and each mistake costs one. Your hearts are full on the course screen even if you quit a lesson early. Practice uses no hearts.
- **138 units**, one per grammar concept (see `research/german_grammar_syllabus.md`). Each unit also teaches its share of the frequency word list.
- **A1 and A2 are fully written** (68 units with grammar tips, sentences, chats and reading). B1–C1 units currently have vocabulary lessons only — see *Adding content*.
- **Exercise types:** translate with word tiles, type a translation (both directions), match pairs, select the image, type the missing word, tap what you hear, type what you hear, pick the missing word you hear, read and respond, complete the chat, select the meaning, tap the word.
- **Works on phone and PC**, installable as an app, works offline, and syncs progress through a free Supabase database.
- **Fully keyboard-operable.** Shortcuts are listed in Settings.

## 1. Build the word list (once)

Requires [Node.js](https://nodejs.org) 22.13 or newer.

```sh
npm run extract
```

This reads `Deutsch_4000_German_Words_by_Frequency.apkg` and writes `data/words.json` and `audio/*.mp3` (about 57 MB).

## 2. Run it locally

```sh
npm run serve
```

Open http://localhost:8080. Without sync set up, progress is saved in that browser only.

## 3. Set up sync (free Supabase account)

1. Create a project at https://supabase.com.
2. **SQL Editor** → paste the contents of `supabase/schema.sql` → **Run**.
3. **Authentication → Users → Add user → Create new user**: enter your email and a password, and tick *Auto Confirm User*.
4. **Authentication → Sign In / Providers**: turn **off** *Allow new users to sign up*, so nobody else can create an account.
5. **Project Settings → API**: copy the *Project URL* and the *anon public* key into `config.js`.

Open the app, sign in, and do the same on your other devices — progress merges automatically, even after using devices offline.

## 4. Host it

The app is static files, so any static host works. The site must include `data/` and `audio/`.

- **Netlify (simplest):** go to https://app.netlify.com/drop and drag the whole project folder onto the page.
- **Netlify or Vercel from GitHub:** connect the repository. No build command is needed and the publish directory is the project root. `data/` and `audio/` must be committed for this to work.
- **Cloudflare Pages:** same as above. Its limit is 20,000 files, so the 4,214 audio files fit.

Note: the word list, example sentences and recordings come from a third-party Anki deck. Keep the repository and the site private, or for personal use only.

On your phone, open the site and use **Add to Home Screen** to install it like an app.

## Tests

```sh
npm test                 # grading, hearts/sync merging, all content, every generated lesson
node tools/e2e.mjs       # plays lessons in real Chrome using only the keyboard (needs: npm install)
```

## Adding content

Grammar content lives in `content/`. The format is described in `content/README.md`. A unit with no content entry still gets vocabulary lessons. When you add an entry, it automatically gets 4 grammar lessons. Run `npm test` afterwards: it checks every sentence, wrong option and generated lesson.

## Project layout

| Path | What it is |
|---|---|
| `index.html`, `css/`, `js/` | the app (no build step) |
| `js/syllabus.js` | the 138 units in teaching order |
| `content/` | hand-written grammar lessons |
| `js/exercises.js` | turns content and words into exercises |
| `js/text.js` | answer checking |
| `js/state.js` | hearts, XP, streak, progress merging |
| `js/sync.js` | Supabase sync |
| `tools/` | deck extraction, local server, browser test |
| `research/` | grammar syllabus and exercise-type research |
