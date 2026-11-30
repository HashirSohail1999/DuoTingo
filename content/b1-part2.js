// B1 grammar content, units B1.09–B1.17. Format: see content/README.md

export default {
  'B1.09': {
    tip: [
      'A yes/no question inside another sentence starts with **ob** (whether / if). The verb goes to the **end**:',
      '- Kommt er? → Ich weiß nicht, **ob** er **kommt**.',
      'Do not use wenn here — wenn means "if" only in conditions.',
      'Typical lead-ins: Ich weiß nicht, … / Weißt du, … / Ich frage mich, … / Es ist egal, …',
    ],
    sentences: [
      { de: 'Ich weiß nicht, {ob} er kommt.', en: ['I do not know [if|whether] he is coming.', 'I do not know [if|whether] he will come.'], wrong: ['wenn', 'als'] },
      { de: 'Kannst du mir sagen, ob der Laden heute {offen ist}?', en: 'Can you tell me [if|whether] the [shop|store] is open today?', wrong: ['ist offen', 'offen sein'] },
      { de: 'Sie fragt, {ob} wir Hunger haben.', en: 'She [asks|is asking] [if|whether] we are hungry.', wrong: ['wenn', 'als'] },
      { de: 'Weißt du, ob Tom morgen {kommt}?', en: ['Do you know [if|whether] Tom is coming tomorrow?', 'Do you know [if|whether] Tom will come tomorrow?'], wrong: ['kommst', 'kommen'] },
      { de: 'Ich bin nicht sicher, ob das richtig {ist}.', en: 'I am not sure [if|whether] [that|this|it] is [right|correct].', wrong: ['sind', 'bin'] },
      { de: 'Er hat gefragt, ob du Zeit {hast}.', en: 'He asked [if|whether] you [have|had] time.', wrong: ['hat', 'habt'] },
      { de: ['{Ob} es morgen regnet, weiß niemand.', 'Niemand weiß, ob es morgen regnet.'], en: ['[Nobody|No one] knows [if|whether] it [will rain|is going to rain] tomorrow.', '[Whether|If] it [will rain|rains] tomorrow[|,] [nobody|no one] knows.'], wrong: ['Als', 'Damit'] },
      { de: 'Ich frage mich, ob ich die Prüfung {bestanden habe}.', en: 'I wonder [if|whether] I [passed|have passed] the exam.', wrong: ['habe bestanden', 'bestanden'] },
      { de: ['Frag ihn doch, ob er {mitkommen} will!', 'Frage ihn doch, ob er mitkommen will!', 'Fragt ihn doch, ob er mitkommen will!', 'Fragen Sie ihn doch, ob er mitkommen will!'], en: ['[Just|] ask him [if|whether] he wants to come [along|too]!', "Why don't you ask him [if|whether] he wants to come [along|too]!"], wrong: ['kommt mit', 'mitkommt'] },
      { de: 'Es ist egal, ob du viel oder wenig {verdienst}.', en: 'It does not matter [if|whether] you earn a lot or a little.', wrong: ['verdient', 'verdiene'] },
    ],
    chats: [
      { prompt: { de: 'Kommt Anna heute Abend?', en: 'Is Anna coming tonight?' }, reply: 'Ich weiß nicht, ob sie Zeit hat.', replyEn: "I don't know if she has time.", wrong: ['Ich weiß nicht, ob hat sie Zeit.', 'Ich weiß nicht, wenn sie Zeit hat.'] },
      { prompt: { de: 'Was hat der Kellner gefragt?', en: 'What did the waiter ask?' }, reply: 'Er hat gefragt, ob wir noch etwas trinken möchten.', replyEn: "He asked whether we'd like something else to drink.", wrong: ['Er hat gefragt, ob möchten wir noch etwas trinken.', 'Er hat gefragt, wenn wir noch etwas trinken möchten.'] },
    ],
    reading: [
      { text: 'Paul weiß nicht, ob er im Sommer nach Spanien oder nach Italien fahren soll. Er fragt seine Freundin, ob sie mitkommen möchte. Sie sagt, es ist ihr egal, wohin sie fahren – Hauptsache Sonne!', question: "What matters most to Paul's girlfriend?", options: ['Sunshine', 'Going to Spain', 'Going to Italy'], answer: 0 },
    ],
  },

  'B1.10': {
    tip: [
      'Time clauses send the verb to the **end**:',
      '- **als** — when (a single event or period in the past): **Als** ich klein war, …',
      '- **wenn** — when / whenever (repeated, present or future): **Wenn** ich nach Hause komme, …',
      '- **während** — while; **bevor** — before; **nachdem** — after (with past perfect for the earlier action)',
      '- **seit** — since; **bis** — until; **sobald** — as soon as',
      '**wann** is only a question word — never use it to join clauses.',
    ],
    sentences: [
      { de: ['{Als} ich klein war, wohnte ich in Wien.', 'Ich wohnte in Wien, als ich klein war.'], en: ['When I was [little|small|a child][|,] I lived in Vienna.', 'I lived in Vienna when I was [little|small|a child].'], wrong: ['Wenn', 'Wann'] },
      { de: ['{Wenn} ich nach Hause komme, koche ich immer.', 'Ich koche immer, wenn ich nach Hause komme.'], en: ['[When|Whenever] I [come|get] home[|,] I always cook.', 'I always cook [when|whenever] I [come|get] home.'], wrong: ['Als', 'Wann'] },
      { de: ['{Während} ich koche, höre ich Musik.', 'Ich höre Musik, während ich koche.'], en: ['While I [cook|am cooking][|,] I listen to music.', 'I listen to music while I [cook|am cooking].'], wrong: ['Wann', 'Als'] },
      { de: ['{Bevor} du gehst, mach bitte das Licht aus.', 'Bevor du gehst, mache bitte das Licht aus.', 'Bevor ihr geht, macht bitte das Licht aus.', 'Bevor Sie gehen, machen Sie bitte das Licht aus.'], en: ['Before you [go|leave][|,] please [turn|switch] off the light.', 'Please [turn|switch] off the light before you [go|leave].'], wrong: ['Nachdem', 'Seit'] },
      { de: ['{Nachdem} wir gegessen hatten, gingen wir spazieren.', 'Wir gingen spazieren, nachdem wir gegessen hatten.'], en: ['After we had eaten[|,] we went for a walk.', 'After eating[|,] we went for a walk.', 'We went for a walk after we had eaten.'], wrong: ['Während', 'Seit'] },
      { de: ['{Seit} sie in Berlin wohnt, ist sie glücklicher.', 'Sie ist glücklicher, seit sie in Berlin wohnt.'], en: ['Since she [has been living|has lived] in Berlin[|,] she [is|has been] happier.', 'She [is|has been] happier since she [has been living|has lived|moved] [in|to] Berlin.'], wrong: ['Als', 'Bis'] },
      { de: ['Warte hier, {bis} ich zurückkomme.', 'Wartet hier, bis ich zurückkomme.', 'Warten Sie hier, bis ich zurückkomme.'], en: 'Wait here [until|till] I [come|get] back.', wrong: ['seit', 'als'] },
      { de: ['{Sobald} ich etwas weiß, rufe ich dich an.', 'Ich rufe dich an, sobald ich etwas weiß.'], en: ['As soon as I know [something|anything][|,] I [will call|call|will ring|will phone] you.', 'I [will call|will ring|will phone] you as soon as I know [something|anything].'], wrong: ['Seit', 'Als'] },
      { de: ['Als ich ankam, {war} der Film schon zu Ende.', 'Der Film war schon zu Ende, als ich ankam.'], en: ['When I arrived[|,] the [film|movie] was already over.', 'The [film|movie] was already over when I arrived.'], wrong: ['ist', 'bin'] },
      { de: ['Immer wenn es regnet, bleibe ich zu Hause.', 'Ich bleibe immer zu Hause, wenn es regnet.'], en: ['Whenever it rains[|,] I stay [at home|home].', 'I [always|] stay [at home|home] [whenever|when] it rains.'] },
    ],
    chats: [
      { prompt: { de: 'Wann hast du Deutsch gelernt?', en: 'When did you learn German?' }, reply: 'Als ich in Wien gewohnt habe.', replyEn: 'When I lived in Vienna.', wrong: ['Wenn ich in Wien gewohnt habe.', 'Als ich habe in Wien gewohnt.'] },
      { prompt: { de: 'Wann rufst du mich an?', en: 'When will you call me?' }, reply: 'Sobald ich zu Hause bin.', replyEn: "As soon as I'm home.", wrong: ['Sobald ich bin zu Hause.', 'Seit ich zu Hause bin.'] },
    ],
    reading: [
      { text: 'Als Sofia nach Deutschland kam, sprach sie kein Wort Deutsch. Während sie arbeitete, besuchte sie abends einen Kurs. Nachdem sie die B1-Prüfung bestanden hatte, fand sie eine neue Stelle.', question: 'When did Sofia find a new job?', options: ['After passing the B1 exam', 'When she arrived in Germany', 'While taking an evening course'], answer: 0 },
    ],
  },

  'B1.11': {
    tip: [
      'Two ways to say "although / nevertheless":',
      '- **obwohl** (although) starts a subordinate clause — verb at the **end**: Ich gehe spazieren, **obwohl** es **regnet**.',
      '- **trotzdem** (nevertheless / anyway) is an adverb — it takes position 1, so the **verb follows**: Es regnet, **trotzdem gehe ich** spazieren.',
      'Don\'t confuse them with the preposition **trotz** + genitive (B1.05).',
    ],
    sentences: [
      { de: 'Ich gehe spazieren, {obwohl} es regnet.', en: 'I [am going|go] for a walk [although|even though|though] it is raining.', wrong: ['trotz', 'deshalb'] },
      { de: 'Es regnet, {trotzdem} gehe ich spazieren.', en: ['It is raining[|,] but I am going for a walk anyway.', 'It is raining[|,] [nevertheless|still|nonetheless] I [am going|go] for a walk.'], wrong: ['obwohl', 'trotz'] },
      { de: ['Obwohl er krank {ist}, geht er zur Arbeit.', 'Er geht zur Arbeit, obwohl er krank ist.'], en: ['[Although|Even though|Though] he is [sick|ill][|,] he [goes|is going] to work.', 'He [goes|is going] to work [although|even though] he is [sick|ill].'], wrong: ['sind', 'bin'] },
      { de: 'Er ist müde, trotzdem {arbeitet er} weiter.', en: ['He is tired[|,] but he [keeps working|carries on working|continues working].', 'He is tired[|,] [nevertheless|still] he [keeps working|continues to work].'], wrong: ['er arbeitet', 'arbeiten er'] },
      { de: '{Obwohl} das Hotel teuer war, war es nicht gut.', en: '[Although|Even though] the hotel was expensive[|,] it was not good.', wrong: ['Trotzdem', 'Trotz'] },
      { de: 'Sie hat die Prüfung bestanden, obwohl sie wenig gelernt {hatte}.', en: ['She passed the exam [although|even though] she had studied little.', 'She passed the exam [although|even though] she had not studied much.'], wrong: ['hattest', 'war'] },
      { de: 'Ich mag keinen Kaffee, trotzdem {trinke ich} jeden Morgen eine Tasse.', en: ['I do not like coffee[|,] but I still drink a cup every morning.', 'I do not like coffee[|,] [nevertheless|yet] I drink a cup every morning.'], wrong: ['ich trinke', 'trinken ich'] },
      { de: ['Obwohl wir uns beeilt haben, {haben wir} den Zug verpasst.', 'Wir haben den Zug verpasst, obwohl wir uns beeilt haben.'], en: ['[Although|Even though] we hurried[|,] we missed the train.', 'We missed the train [although|even though] we hurried.'], wrong: ['wir haben', 'sind wir'] },
      { de: 'Wir machen ein Picknick, obwohl es kalt {ist}.', en: 'We [are having|have] a picnic [although|even though] it is cold.', wrong: ['sind', 'bin'] },
      { de: 'Das Essen war lecker, trotzdem {war} ich nicht satt.', en: ['The food was [delicious|tasty][|,] but I was still hungry.', 'The food was [delicious|tasty][|,] [yet|still] I was not full.'], wrong: ['ich war', 'bin'] },
    ],
    chats: [
      { prompt: { de: 'Gehst du trotz der Erkältung zur Arbeit?', en: 'Are you going to work despite your cold?' }, reply: 'Ja, obwohl ich mich nicht gut fühle.', replyEn: "Yes, although I don't feel well.", wrong: ['Ja, obwohl ich fühle mich nicht gut.', 'Ja, trotzdem ich mich nicht gut fühle.'] },
      { prompt: { de: 'War der Film gut?', en: 'Was the film good?' }, reply: 'Er war lang, trotzdem hat er mir gefallen.', replyEn: 'It was long, but I still liked it.', wrong: ['Er war lang, trotzdem er hat mir gefallen.', 'Er war lang, obwohl hat er mir gefallen.'] },
    ],
    reading: [
      { text: 'Obwohl Herr Meier schon siebzig ist, fährt er jeden Tag mit dem Fahrrad. Seine Kinder sagen, das ist gefährlich. Trotzdem fährt er weiter, denn er liebt die frische Luft.', question: 'Why does Herr Meier keep cycling?', options: ['He loves the fresh air', 'His children want him to', 'He has no car'], answer: 0 },
    ],
  },

  'B1.12': {
    tip: [
      'Expressing a result:',
      '- **so** + adjective + **dass** (so … that) — verb at the end: Er war **so** müde, **dass** er sofort **einschlief**.',
      '- **darum / deswegen / deshalb** (that is why) — adverbs in position 1, verb next: Ich habe Hunger, **darum koche** ich jetzt.',
    ],
    sentences: [
      { de: 'Er war {so} müde, dass er sofort einschlief.', en: 'He was so tired [that|] he fell asleep [immediately|straight away|right away].', wrong: ['sehr', 'zu'] },
      { de: 'Es war so kalt, {dass} wir zu Hause blieben.', en: 'It was so cold [that|] we stayed [at home|home].', wrong: ['damit', 'weil'] },
      { de: 'Ich habe Hunger, {darum} koche ich jetzt.', en: ['I am hungry[|,] so I am cooking now.', 'I am hungry[|,] that is why I am cooking now.'], wrong: ['weil', 'obwohl'] },
      { de: 'Der Bus hatte Verspätung, {deswegen} kam ich zu spät.', en: 'The bus was [late|delayed][|,] [so|that is why] I [was|arrived|came] late.', wrong: ['weil', 'damit'] },
      { de: 'Sie sprach so leise, dass niemand sie {verstand}.', en: ['She spoke so quietly [that|] [nobody|no one] understood her.', 'She spoke so quietly [that|] [nobody|no one] could understand her.'], wrong: ['verstanden', 'versteht'] },
      { de: 'Ich hatte kein Geld dabei, darum {konnte ich} nichts kaufen.', en: ['I had no money [on me|with me][|,] so I could not buy anything.', 'I did not have any money [on me|with me][|,] [so|that is why] I could not buy anything.'], wrong: ['ich konnte', 'konnten ich'] },
      { de: 'Das Wetter war so schön, {dass} wir den ganzen Tag draußen waren.', en: 'The weather was so [nice|beautiful|good] [that|] we were outside all day.', wrong: ['als', 'ob'] },
      { de: 'Er ist krank, deswegen {bleibt} er im Bett.', en: 'He is [sick|ill][|,] [so|that is why] he [is staying|stays] in bed.', wrong: ['bleiben', 'bleibst'] },
      { de: 'Der Film war so langweilig, dass ich {eingeschlafen bin}.', en: 'The [film|movie] was so boring [that|] I fell asleep.', wrong: ['bin eingeschlafen', 'eingeschlafen habe'] },
      { de: 'Wir hatten so viel Spaß, dass wir die Zeit {vergaßen}.', en: ['We had so much fun [that|] we forgot the time.', 'We had so much fun [that|] we lost track of time.'], wrong: ['vergessen', 'vergasst'] },
    ],
    chats: [
      { prompt: { de: 'Warum hast du nicht angerufen?', en: "Why didn't you call?" }, reply: 'Mein Handy war kaputt, deswegen konnte ich nicht anrufen.', replyEn: "My phone was broken, so I couldn't call.", wrong: ['Mein Handy war kaputt, deswegen ich konnte nicht anrufen.', 'Mein Handy war kaputt, deswegen konnte nicht ich anrufen.'] },
      { prompt: { de: 'Wie war das Essen?', en: 'How was the food?' }, reply: 'Es war so scharf, dass ich viel Wasser trinken musste.', replyEn: 'It was so spicy that I had to drink a lot of water.', wrong: ['Es war so scharf, dass ich musste viel Wasser trinken.', 'Es war so scharf, damit ich viel Wasser trinken musste.'] },
    ],
    reading: [
      { text: 'Am Samstag war das Wetter so schlecht, dass das Fußballspiel ausfiel. Die Spieler waren enttäuscht, darum gingen sie zusammen ins Kino.', question: 'What did the players do instead?', options: ['They went to the cinema together', 'They played anyway', 'They went home'], answer: 0 },
    ],
  },

  'B1.13': {
    tip: [
      'Two-part conjunctions:',
      '- **entweder … oder** — either … or: Wir fahren **entweder** nach Italien **oder** nach Spanien.',
      '- **nicht … sondern** — not … but (rather): Er kommt **nicht** heute, **sondern** morgen.',
      'Use **sondern** (not aber) after a negation when you correct something.',
      'entweder can start a sentence with or without inversion: Entweder **du hilfst** mir, oder …',
    ],
    sentences: [
      { de: 'Wir fahren {entweder} nach Italien oder nach Spanien.', en: ['We [are going|will go] either to Italy or to Spain.', 'We [are going|will go] to either Italy or Spain.'], wrong: ['weder', 'sowohl'] },
      { de: 'Er kommt nicht heute, {sondern} morgen.', en: ['He is not coming today[|,] but tomorrow.', 'He is coming tomorrow[|,] not today.'], wrong: ['denn', 'oder'] },
      { de: 'Entweder du hilfst mir, {oder} ich mache es allein.', en: 'Either you help me or I [will do|do] it [alone|myself|by myself].', wrong: ['noch', 'sondern'] },
      { de: 'Das ist kein Tee, {sondern} Kaffee.', en: '[That|This|It] is not tea[|,] [but|it is] coffee.', wrong: ['aber', 'oder'] },
      { de: 'Sie wohnt nicht in Berlin, {sondern} in Hamburg.', en: ['She does not live in Berlin[|,] but in Hamburg.', 'She lives in Hamburg[|,] not in Berlin.'], wrong: ['denn', 'oder'] },
      { de: 'Entweder wir gehen ins Kino, oder wir {bleiben} zu Hause.', en: 'Either we go to the [cinema|movies] or we stay [at home|home].', wrong: ['bleibt', 'bleibe'] },
      { de: 'Er ist nicht dumm, {sondern} faul.', en: ['He is not stupid[|,] [but|just] lazy.', 'He is not stupid[|,] he is lazy.'], wrong: ['denn', 'oder'] },
      { de: 'Du kannst entweder heute {oder} morgen kommen.', en: ['You can come either today or tomorrow.', 'You can come today or tomorrow.'], wrong: ['noch', 'sondern'] },
      { de: 'Wir nehmen nicht den Bus, sondern {fahren} mit dem Rad.', en: ['We are not taking the bus[|,] we are [cycling|going by bike].', 'We [do not take|are not taking] the bus[|,] but [ride our bikes|go by bike|cycle].'], wrong: ['fährt', 'fahrt'] },
      { de: 'Entweder ruft er heute an, {oder} er schreibt eine E-Mail.', en: 'Either he [calls|will call] today or he [writes|will write] an [email|e-mail].', wrong: ['sondern', 'noch'] },
    ],
    chats: [
      { prompt: { de: 'Möchtest du Fisch oder Fleisch?', en: 'Would you like fish or meat?' }, reply: 'Nicht Fisch, sondern Gemüse, bitte.', replyEn: 'Not fish, but vegetables, please.', wrong: ['Nicht Fisch, aber Gemüse, bitte.', 'Nicht Fisch, oder Gemüse, bitte.'] },
      { prompt: { de: 'Wann fährst du in den Urlaub?', en: 'When are you going on holiday?' }, reply: 'Entweder im Juli oder im August.', replyEn: 'Either in July or in August.', wrong: ['Entweder im Juli noch im August.', 'Entweder im Juli sondern im August.'] },
    ],
    reading: [
      { text: 'Lena kann sich nicht entscheiden: Entweder sie studiert Medizin, oder sie macht eine Ausbildung als Köchin. Ihr Vater sagt: „Wichtig ist nicht das Geld, sondern dass du glücklich bist.“', question: "What does Lena's father think is important?", options: ['That she is happy', 'Money', 'Studying medicine'], answer: 0 },
    ],
  },

  'B1.14': {
    tip: [
      'Relative pronouns in the **dative**: **dem** (der/das), **der** (die), plural **denen**.',
      '- der Mann, **dem** ich geholfen habe — die Freunde, mit **denen** ich reise',
      'With a preposition, the preposition comes **first**: das Restaurant, **in dem** … — das Buch, **auf das** ich warte',
      '**wo** can refer to places: die Stadt, **wo** wir uns kennengelernt haben.',
      '**was** is used after alles, etwas, nichts, das and superlatives: Alles, **was** du sagst … — das Beste, **was** …',
    ],
    sentences: [
      { de: 'Das ist der Mann, {dem} ich geholfen habe.', en: '[That|This] is the man [who|that|whom|] I helped.', wrong: ['den', 'der'] },
      { de: 'Die Frau, {der} das Auto gehört, wohnt hier.', en: ['The woman [who|that] owns the car lives here.', 'The woman the car belongs to lives here.'], wrong: ['die', 'dem'] },
      { de: 'Das ist das Restaurant, in {dem} man so gut essen kann.', en: '[That|This] is the restaurant [where|in which] [people|one|you] can eat so well.', wrong: ['das', 'den'] },
      { de: 'Die Freunde, mit {denen} ich reise, sind lustig.', en: 'The friends [I travel with|with whom I travel|that I travel with|who I travel with] are [funny|fun].', wrong: ['den', 'die'] },
      { de: 'Das ist das Buch, auf {das} ich so lange gewartet habe.', en: ['[That|This] is the book [that|which|] I [have been waiting|have waited|waited] so long for.', '[That|This] is the book [that|which|] I [have been waiting|have waited|waited] for so long.'], wrong: ['dem', 'den'] },
      { de: 'Das ist die Stadt, {wo} wir uns kennengelernt haben.', en: ['[That|This] is the [city|town] where we met.', '[That|This] is the [city|town] [where|in which] we got to know each other.'], wrong: ['was', 'wer'] },
      { de: 'Alles, {was} du sagst, ist richtig.', en: 'Everything [that|] you say is [right|true|correct].', wrong: ['dass', 'wer'] },
      { de: 'Die Kinder, {denen} wir Geschenke geben, freuen sich.', en: 'The [children|kids] [that|who|] we give [presents|gifts] to are [happy|pleased|delighted].', wrong: ['den', 'die'] },
      { de: 'Das ist das Beste, {was} ich je gegessen habe.', en: '[That|This|It] is the best [thing|] I have ever eaten.', wrong: ['dass', 'wo'] },
      { de: 'Der Kollege, mit {dem} ich arbeite, ist sehr nett.', en: 'The colleague [I work with|with whom I work|that I work with|who I work with] is very nice.', wrong: ['den', 'der'] },
      { de: 'Ich habe etwas gefunden, {was} dir gefallen wird.', en: ['I have found something [that|which|] you will like.', 'I found something [that|which|] you will like.'], wrong: ['dass', 'wer'] },
    ],
    chats: [
      { prompt: { de: 'Wer ist die Frau dort?', en: 'Who is the woman over there?' }, reply: 'Das ist die Nachbarin, der ich oft helfe.', replyEn: "That's the neighbour I often help.", wrong: ['Das ist die Nachbarin, die ich oft helfe.', 'Das ist die Nachbarin, der ich helfe oft.'] },
      { prompt: { de: 'Was hat dir am besten gefallen?', en: 'What did you like best?' }, reply: 'Das Museum, in dem wir gestern waren.', replyEn: 'The museum we were in yesterday.', wrong: ['Das Museum, in das wir gestern waren.', 'Das Museum, in dem wir waren gestern.'] },
    ],
    reading: [
      { text: 'Bei meiner Arbeit habe ich zwei Kollegen, mit denen ich jeden Tag zu Mittag esse. Das Café, in dem wir essen, liegt direkt neben dem Büro. Alles, was es dort gibt, ist frisch und lecker.', question: 'Where is the café?', options: ['Right next to the office', 'In the city centre', 'Inside the office'], answer: 0 },
    ],
  },

  'B1.15': {
    tip: [
      'Verbs with prepositions (warten **auf**, denken **an**, sich interessieren **für** …) use special forms when the object is a **thing**:',
      '- question: **wo(r)** + preposition — **Worauf** wartest du? **Woran** denkst du? **Wofür** interessierst du dich?',
      '- answer / "it": **da(r)** + preposition — Ich warte **darauf**. Ich denke **daran**.',
      'Add **-r-** before a vowel: wo**r**an, da**r**auf, da**r**über.',
      'For **people**, use preposition + pronoun: **Auf wen** wartest du? — Ich warte **auf ihn**.',
    ],
    sentences: [
      { de: 'Ich warte auf den Bus. – Ich warte auch {darauf}.', en: 'I am waiting for the bus. – I am [also waiting for it|waiting for it too].', wrong: ['dafür', 'daran'] },
      { de: '{Worauf} wartest du?', en: 'What are you waiting for?', wrong: ['Wofür', 'Woran'] },
      { de: '{Woran} denkst du?', en: 'What are you thinking [about|of]?', wrong: ['Worauf', 'Wofür'] },
      { de: 'Ich freue mich {darauf}, dich zu sehen.', en: 'I am looking forward to seeing you.', wrong: ['daran', 'dafür'] },
      { de: '{Wofür} interessierst du dich?', en: 'What are you interested in?', wrong: ['Worauf', 'Woran'] },
      { de: 'Hast du Angst vor dem Test? – Nein, ich habe keine Angst {davor}.', en: 'Are you [afraid|scared] of the test? – No, I am not [afraid|scared] of it.', wrong: ['darauf', 'dafür'] },
      { de: 'Wir haben {darüber} gesprochen.', en: 'We [talked|spoke|have talked|have spoken] about it.', wrong: ['darauf', 'daran'] },
      { de: '{Worüber} ärgerst du dich?', en: ['What are you [annoyed|angry] about?', 'What is annoying you?'], wrong: ['Worauf', 'Woran'] },
      { de: 'Erinnerst du dich an den Urlaub? – Ja, ich erinnere mich gern {daran}.', en: 'Do you remember the [holiday|vacation]? – Yes, I [like to remember it|remember it fondly|like remembering it].', wrong: ['darauf', 'dafür'] },
      { de: 'Mit {wem} sprichst du?', en: ['Who are you [talking|speaking] [to|with]?', 'With whom are you [talking|speaking]?'], wrong: ['womit', 'wen'] },
      { de: '{Womit} fährst du zur Arbeit?', en: ['How do you [get|travel|go] to work?', 'What do you take to work?'], wrong: ['Wofür', 'Woran'] },
    ],
    chats: [
      { prompt: { de: 'Worüber habt ihr gesprochen?', en: 'What did you talk about?' }, reply: 'Wir haben über den Urlaub gesprochen.', replyEn: 'We talked about the holiday.', wrong: ['Wir haben auf den Urlaub gesprochen.', 'Wir haben über dem Urlaub gesprochen.'] },
      { prompt: { de: 'Denkst du an meinen Geburtstag?', en: 'Will you remember my birthday?' }, reply: 'Natürlich denke ich daran!', replyEn: "Of course I'll remember it!", wrong: ['Natürlich denke ich darauf!', 'Natürlich denke ich an es!'] },
    ],
    reading: [
      { text: 'Mein Bruder interessiert sich sehr für Fußball. Er spricht jeden Tag darüber und träumt davon, Profi zu werden. Ich interessiere mich leider überhaupt nicht dafür.', question: 'How does the writer feel about football?', options: ['Not interested at all', 'Very interested', 'Wants to be a professional'], answer: 0 },
    ],
  },

  'B1.16': {
    tip: [
      'Order of objects in the middle of the sentence:',
      '- two nouns: **dative before accusative** — Ich gebe **dem Mann das Buch**.',
      '- a pronoun comes **before** a noun — Ich gebe **ihm das Buch**. / Ich gebe **es dem Mann**.',
      '- two pronouns: **accusative before dative** — Ich gebe **es ihm**.',
      'Memory aid: pronouns first, and with two pronouns "acc before dat" (es ihm, sie dir, ihn ihr).',
    ],
    sentences: [
      { de: 'Ich gebe {es dir} morgen.', en: ['I will give it to you tomorrow.', 'I am giving it to you tomorrow.'], wrong: ['dir es', 'es dich'] },
      { de: 'Das Buch? Ich zeige {es ihm} gleich.', en: ['The book? I will show it to him [right away|in a moment|straight away].', 'The book? I am showing it to him [right away|in a moment].'], wrong: ['ihm es', 'es ihn'] },
      { de: 'Die Schlüssel? Ich habe {sie dir} doch gegeben!', en: ['The keys? [But|] I gave them to you!', 'The keys? I did give them to you!'], wrong: ['dir sie', 'sie dich'] },
      { de: 'Kannst du {mir den Zucker} geben?', en: 'Can you [give|pass] me the sugar?', wrong: ['den Zucker mir', 'mich den Zucker'] },
      { de: 'Den Pullover? Ich schenke {ihn} meinem Vater.', en: 'The [sweater|jumper|pullover]? I [am giving|will give] it to my father.', wrong: ['ihm', 'es'] },
      { de: 'Hast du {ihr} das Geschenk gegeben?', en: ['Did you give her the [present|gift]?', 'Have you given her the [present|gift]?'], wrong: ['sie', 'ihn'] },
      { de: 'Ja, ich habe {es ihr} gestern gegeben.', en: 'Yes, I gave it to her yesterday.', wrong: ['ihr es', 'es sie'] },
      { de: 'Der Kellner bringt {uns} die Rechnung.', en: 'The waiter [brings|is bringing] us the [bill|check].', wrong: ['wir', 'unser'] },
      { de: 'Die Fotos? Wir schicken {sie euch} morgen.', en: 'The photos? We [will send|are sending] them to you [all|guys|] tomorrow.', wrong: ['euch sie', 'sie ihr'] },
      { de: 'Erklärst du {es mir} noch einmal?', en: ['[Will|Can|Could] you explain it to me again?', 'Could you explain it to me once more?'], wrong: ['mir es', 'es mich'] },
    ],
    chats: [
      { prompt: { de: 'Hast du Lisa die Nachricht geschickt?', en: 'Did you send Lisa the message?' }, reply: 'Ja, ich habe sie ihr heute Morgen geschickt.', replyEn: 'Yes, I sent it to her this morning.', wrong: ['Ja, ich habe ihr sie heute Morgen geschickt.', 'Ja, ich habe sie sie heute Morgen geschickt.'] },
      { prompt: { de: 'Wo ist mein Handy?', en: 'Where is my phone?' }, reply: 'Ich habe es dir doch schon gegeben.', replyEn: "But I've already given it to you.", wrong: ['Ich habe dir es doch schon gegeben.', 'Ich habe es dich doch schon gegeben.'] },
    ],
    reading: [
      { text: 'Oma hat Geburtstag. Tim hat ihr einen Kuchen gebacken und bringt ihn ihr am Nachmittag. Seine Schwester hat ein Bild gemalt, aber sie zeigt es ihr erst am Abend.', question: "When does Tim's sister show Grandma the picture?", options: ['In the evening', 'In the afternoon', 'In the morning'], answer: 0 },
    ],
  },

  'B1.17': {
    tip: [
      '**je + comparative …, desto + comparative …** — the more …, the more …',
      '- the je-part is a subordinate clause (verb at the **end**)',
      '- the desto-part starts with desto + comparative, then the **verb**',
      '**Je** mehr ich **lerne**, **desto** besser **verstehe** ich.',
      'Short form: **Je** schneller, **desto** besser!',
    ],
    sentences: [
      { de: '{Je} mehr ich lerne, desto besser verstehe ich.', en: 'The more I [learn|study][|,] the better I understand.', wrong: ['Desto', 'Wie'] },
      { de: 'Je früher wir losfahren, {desto} weniger Verkehr gibt es.', en: 'The earlier we [leave|set off][|,] the less traffic there [is|will be].', wrong: ['als', 'so'] },
      { de: 'Je älter er wird, desto ruhiger {wird} er.', en: 'The older he gets[|,] the [calmer|quieter] he [gets|becomes].', wrong: ['er wird', 'werden'] },
      { de: 'Je länger ich warte, desto nervöser {bin} ich.', en: 'The longer I wait[|,] the more nervous I [am|get|become].', wrong: ['ich bin', 'ist'] },
      { de: '{Je} schneller, desto besser!', en: 'The [faster|quicker|sooner][|,] the better!', wrong: ['So', 'Als'] },
      { de: 'Je mehr Leute kommen, desto {lustiger} wird die Party.', en: ['The more people come[|,] the more fun the party [will be|gets|becomes].', 'The more people come[|,] the better the party [will be|gets].'], wrong: ['lustig', 'lustigste'] },
      { de: 'Je öfter du übst, desto leichter {wird} es.', en: 'The more [often|] you [practice|practise][|,] the easier it [gets|becomes|will get].', wrong: ['es wird', 'werden'] },
      { de: 'Je wärmer es ist, desto {mehr} Leute gehen schwimmen.', en: 'The warmer it is[|,] the more people go swimming.', wrong: ['viel', 'meisten'] },
      { de: 'Je weniger ich schlafe, desto müder {bin} ich.', en: 'The less I sleep[|,] the more tired I [am|get|feel].', wrong: ['ich bin', 'sind'] },
      { de: 'Je länger der Film dauerte, desto {langweiliger} fand ich ihn.', en: 'The longer the [film|movie] [went on|lasted][|,] the more boring I found it.', wrong: ['langweilig', 'langweiligste'] },
    ],
    chats: [
      { prompt: { de: 'Wann soll ich kommen?', en: 'When should I come?' }, reply: 'Je früher, desto besser!', replyEn: 'The earlier, the better!', wrong: ['Je früher, je besser desto!', 'Desto früher, je besser!'] },
      { prompt: { de: 'Ist Deutsch schwer?', en: 'Is German hard?' }, reply: 'Am Anfang ja, aber je mehr man übt, desto leichter wird es.', replyEn: 'At first yes, but the more you practise, the easier it gets.', wrong: ['Am Anfang ja, aber je mehr man übt, desto leichter es wird.', 'Am Anfang ja, aber je mehr übt man, desto leichter wird es.'] },
    ],
    reading: [
      { text: 'Je näher der Urlaub kommt, desto aufgeregter sind die Kinder. Sie packen schon ihre Koffer, obwohl die Reise erst in zwei Wochen beginnt.', question: 'When does the trip begin?', options: ['In two weeks', 'Tomorrow', 'Next month'], answer: 0 },
    ],
  },
};
