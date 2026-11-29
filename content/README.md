# Content format

Each content file exports an object keyed by unit ID (from `js/syllabus.js`). Register new files in `content/index.js`.

```js
'A2.12': {
  tip: [
    'Paragraph text. **Bold** is allowed.',
    '- A line starting with "- " becomes a list item',
  ],
  sentences: [
    {
      de: 'Hast du {die} rote Schüssel?',           // German. {…} marks the grammar word (the blank)
      en: 'Do you have the red bowl?',               // English
      wrong: ['den', 'der'],                         // 2 definitely-wrong replacements for the blank
    },
    {
      de: ['Morgen {fahre ich} nach Bonn.', 'Ich fahre morgen nach Bonn.'], // extra accepted German forms
      en: ['Tomorrow I [am going|will go] to Bonn.', 'I [am going|will go] to Bonn tomorrow.'],
      wrong: ['ich fahre', 'fahren ich'],
    },
    { de: 'Ich lese gern.', en: 'I like [reading|to read].' },  // no blank: used for translation only
  ],
  chats: [
    { prompt: { de: 'Wie geht es dir?', en: 'How are you?' }, reply: 'Gut, danke.', replyEn: 'Good, thanks.',
      wrong: ['Gut, bitte.', 'Ich heiße gut.'] },
  ],
  reading: [
    { text: 'German text…', question: 'English question?', options: ['right', 'wrong', 'wrong'], answer: 0 },
  ],
}
```

## Rules

- **Alternatives:** `[a|b|c]` expands to every combination. `[|very]` means "optional". The first option of each group is what learners see and what the word tiles are built from.
- **Blank:** use at most one `{…}`, and only in the first German form, never inside `[…]`.
- **Wrong options** must be wrong in this sentence. Watch for forms that are valid elsewhere. For example, *er arbeite* and *sie trinke* are valid subjunctive forms, *Sie haben* also fits "they / you", and *mit* vs *bei* is sometimes debatable.
- **"you":** if the English says "you", the German must make clear which "you" is meant (du / ihr / Sie). Otherwise, list all three as accepted German forms. For ihr, start the English with "You all" or "You [all|guys|]". The tests enforce this rule.
- **Contractions** (*I'm*, *don't*, *can't*) and capitalisation are handled automatically, so you don't need to list them.
- **Spelling** without umlauts (*ae*, *oe*, *ue*, *ss*) is accepted automatically, and the app shows the correct spelling.
- Run `npm test` after every change.
