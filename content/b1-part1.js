// B1 grammar content, units B1.01–B1.08. Format: see content/README.md

export default {
  'B1.01': {
    tip: [
      'The **simple past** (Präteritum) is used in writing and storytelling.',
      '- regular verbs: stem + **-te**: mach**te**, wohn**te**, arbeit**ete**',
      '- irregular verbs change the vowel and have no ending for ich / er: kommen → **kam**, gehen → **ging**, schreiben → **schrieb**, fahren → **fuhr**, finden → **fand**, lesen → **las**',
      '- mixed verbs: vowel change + -te: bringen → **brachte**, denken → **dachte**, wissen → **wusste**',
      'Endings: ich kam, du kam**st**, er kam, wir kam**en**, ihr kam**t**, sie kam**en**.',
    ],
    sentences: [
      { de: ['Gestern {kam} er spät nach Hause.', 'Er kam gestern spät nach Hause.'], en: ['Yesterday he [came|got] home late.', 'He [came|got] home late yesterday.'], wrong: ['kommte', 'kamte'] },
      { de: 'Wir {gingen} zusammen ins Kino.', en: 'We went to the [cinema|movies] together.', wrong: ['gehten', 'gangen'] },
      { de: 'Sie {schrieb} ihm einen langen Brief.', en: ['She wrote him a long letter.', 'She wrote a long letter to him.'], wrong: ['schreibte', 'schriebte'] },
      { de: 'Ich {wusste} die Antwort nicht.', en: 'I did not know the answer.', wrong: ['wisste', 'weißte'] },
      { de: 'Der Zug {fuhr} um sechs Uhr ab.', en: 'The train [left|departed] at six[| o\'clock].', wrong: ['fahrte', 'fuhrte'] },
      { de: 'Er {dachte} lange nach.', en: ['He thought [about it|] for a long time.', 'He thought it over for a long time.'], wrong: ['denkte', 'dachtete'] },
      { de: ['Damals {wohnten} wir in Hamburg.', 'Wir wohnten damals in Hamburg.'], en: ['[Back then|At that time][|,] we lived in Hamburg.', 'We lived in Hamburg [back then|at that time].'], wrong: ['wohnen', 'wohnte'] },
      { de: 'Sie {las} die Zeitung.', en: 'She read the [newspaper|paper].', wrong: ['leste', 'lass'] },
      { de: ['Plötzlich {klingelte} das Telefon.', 'Das Telefon klingelte plötzlich.'], en: ['Suddenly the [phone|telephone] rang.', 'The [phone|telephone] suddenly rang.'], wrong: ['klangelte', 'klingte'] },
      { de: 'Wir {fanden} das Restaurant sehr gut.', en: ['We found the restaurant very good.', 'We thought the restaurant was very good.'], wrong: ['findeten', 'fandten'] },
      { de: 'Es {war} einmal ein König.', en: ['Once upon a time there was a king.', 'There was once a king.'], wrong: ['ist', 'wurde'] },
      { de: 'Er {brachte} ihr Blumen mit.', en: ['He brought her flowers.', 'He brought flowers for her.'], wrong: ['bringte', 'brang'] },
    ],
    chats: [
      { prompt: { de: 'Wie endet die Geschichte?', en: 'How does the story end?' }, reply: 'Der Prinz fand die Prinzessin und sie heirateten.', replyEn: 'The prince found the princess and they got married.', wrong: ['Der Prinz findete die Prinzessin und sie heirateten.', 'Der Prinz fand die Prinzessin und sie heiratet.'] },
      { prompt: { de: 'Warum warst du nicht da?', en: "Why weren't you there?" }, reply: 'Ich wusste nicht, dass die Party heute war.', replyEn: "I didn't know that the party was today.", wrong: ['Ich wisste nicht, dass die Party heute war.', 'Ich weißte nicht, dass die Party heute war.'] },
    ],
    reading: [
      { text: 'Als Kind lebte Maria auf einem Bauernhof. Jeden Morgen stand sie früh auf und half ihrem Vater bei den Tieren. Am Nachmittag spielte sie mit ihrem Hund im Wald.', question: 'What did Maria do in the afternoon?', options: ['She played with her dog in the forest', 'She helped with the animals', 'She went to school'], answer: 0 },
    ],
  },

  'B1.02': {
    tip: [
      'The **past perfect** (Plusquamperfekt) describes something that happened **before** another past event.',
      'Form: **hatte / war** + past participle — the same choice of haben or sein as in the perfect.',
      '- Nachdem er gegessen **hatte**, ging er spazieren.',
      '- Als wir ankamen, **war** der Zug schon abgefahren.',
      'It often appears with **nachdem** (after) and **bevor** (before).',
    ],
    sentences: [
      { de: 'Nachdem er gegessen {hatte}, ging er spazieren.', en: ['After he had eaten[|,] he went for a walk.', 'After eating[|,] he went for a walk.', 'He went for a walk after he had eaten.'], wrong: ['hat', 'war'] },
      { de: 'Als wir ankamen, {war} der Zug schon abgefahren.', en: ['When we arrived[|,] the train had already left.', 'The train had already left when we arrived.'], wrong: ['hatte', 'ist'] },
      { de: 'Ich hatte meinen Schlüssel {vergessen}.', en: 'I had forgotten my [key|keys].', wrong: ['vergesst', 'vergaß'] },
      { de: 'Sie war vorher noch nie in Berlin {gewesen}.', en: 'She had never been [to|in] Berlin before.', wrong: ['gewest', 'war'] },
      { de: 'Er war müde, weil er schlecht geschlafen {hatte}.', en: 'He was tired because he had [slept badly|not slept well].', wrong: ['hat', 'war'] },
      { de: 'Bevor ich nach Deutschland kam, {hatte} ich schon Deutsch gelernt.', en: ['Before I came to Germany[|,] I had already [learned|learnt] German.', 'I had already [learned|learnt] German before I came to Germany.'], wrong: ['habe', 'war'] },
      { de: 'Wir hatten den Film schon {gesehen}.', en: 'We had already seen the [film|movie].', wrong: ['gesieht', 'sahen'] },
      { de: 'Als ich anrief, {waren} sie schon gegangen.', en: ['When I [called|phoned|rang][|,] they had already [left|gone].', 'They had already [left|gone] when I [called|phoned|rang].'], wrong: ['hatten', 'sind'] },
      { de: 'Nachdem der Regen aufgehört {hatte}, gingen die Kinder raus.', en: ['After the rain had stopped[|,] the [children|kids] went [outside|out].', 'The [children|kids] went [outside|out] after the rain had stopped.'], wrong: ['hat', 'war'] },
      { de: 'Sie hatte das Essen schon {gekocht}, als die Gäste kamen.', en: 'She had already cooked the [food|meal] when the guests [came|arrived].', wrong: ['kochte', 'gekochen'] },
    ],
    chats: [
      { prompt: { de: 'Warum warst du gestern so müde?', en: 'Why were you so tired yesterday?' }, reply: 'Ich hatte die ganze Nacht nicht geschlafen.', replyEn: "I hadn't slept all night.", wrong: ['Ich war die ganze Nacht nicht geschlafen.', 'Ich hatte die ganze Nacht nicht schlafen.'] },
      { prompt: { de: 'Hast du den Bus noch bekommen?', en: 'Did you still catch the bus?' }, reply: 'Nein, er war schon weggefahren.', replyEn: 'No, it had already left.', wrong: ['Nein, er hatte schon weggefahren.', 'Nein, er war schon wegfahren.'] },
    ],
    reading: [
      { text: 'Als Lisa nach Hause kam, war die Wohnung dunkel. Ihre Mitbewohnerin war schon ins Bett gegangen, aber sie hatte einen Zettel auf den Tisch gelegt: „Pizza ist im Kühlschrank!“', question: 'What had the roommate done before going to bed?', options: ['Left a note on the table', 'Eaten all the pizza', 'Turned on the light'], answer: 0 },
    ],
  },

  'B1.03': {
    tip: [
      'The **future** (Futur I): **werden** (position 2) + **infinitive** (at the end).',
      '- Ich **werde** dich **anrufen**. — Morgen **wird** es **regnen**.',
      'In everyday German the present tense + a time word often replaces it: Ich rufe dich morgen an.',
      'werden + **wohl** expresses an assumption about now: Er **wird wohl** krank **sein**. — He is probably sick.',
    ],
    sentences: [
      { de: ['Morgen {wird} es regnen.', 'Es wird morgen regnen.'], en: ['It [will rain|is going to rain] tomorrow.', 'Tomorrow it [will rain|is going to rain].'], wrong: ['würde', 'werden'] },
      { de: 'Ich {werde} dich anrufen.', en: ['I will [call|phone|ring] you.', 'I am going to [call|phone|ring] you.'], wrong: ['wird', 'wirst'] },
      { de: ['Wir werden nächstes Jahr nach Kanada {fliegen}.', 'Nächstes Jahr werden wir nach Kanada fliegen.'], en: ['We [will fly|are going to fly] to Canada next year.', 'Next year we [will fly|are going to fly] to Canada.'], wrong: ['fliegen werden', 'geflogen'] },
      { de: '{Wirst} du mir helfen?', en: ['Will you help me?', 'Are you going to help me?'], wrong: ['Wird', 'Werdet'] },
      { de: 'Er wird wohl krank {sein}.', en: ['He is probably [sick|ill].', 'He must be [sick|ill].'], wrong: ['ist', 'gewesen'] },
      { de: 'Die Prüfung {wird} nicht leicht sein.', en: ['The exam will not be easy.', 'The exam is not going to be easy.'], wrong: ['werdet', 'wirst'] },
      { de: 'Ihr {werdet} das schon schaffen.', en: ['You [all|guys|] will manage [it|that].', 'You [all|guys|] will do it.'], wrong: ['wird', 'werden'] },
      { de: 'In zehn Jahren werden alle Autos elektrisch {fahren}.', en: ['In ten years[|,] all cars will be electric.', 'In ten years[|,] all cars will run on electricity.'], wrong: ['fahrt', 'fährt'] },
      { de: 'Sie werden sicher bald {kommen}.', en: ['[They|You] will [surely|certainly|definitely] come soon.', '[They|You] will [surely|certainly|definitely] be here soon.'], wrong: ['kommt', 'gekommen'] },
      { de: 'Das {wird} teuer werden.', en: ['That will be expensive.', 'That is going to be expensive.', 'That will get expensive.'], wrong: ['werdet', 'wirst'] },
    ],
    chats: [
      { prompt: { de: 'Was machst du nach dem Studium?', en: 'What are you going to do after your studies?' }, reply: 'Ich werde ein Jahr reisen.', replyEn: "I'm going to travel for a year.", wrong: ['Ich wird ein Jahr reisen.', 'Ich werde ein Jahr reise.'] },
      { prompt: { de: 'Wo ist Peter?', en: 'Where is Peter?' }, reply: 'Er wird wohl noch im Büro sein.', replyEn: "He's probably still at the office.", wrong: ['Er wird wohl noch im Büro ist.', 'Er werde wohl noch im Büro sein.'] },
    ],
    reading: [
      { text: 'Nächste Woche wird Anna dreißig. Sie wird eine große Party im Garten machen. Ihr Bruder wird für alle Gäste kochen, und ihre Freundin wird Musik machen.', question: 'Who will cook for the guests?', options: ["Anna's brother", "Anna's friend", 'Anna'], answer: 0 },
    ],
  },

  'B1.04': {
    tip: [
      'The **genitive** shows possession — "of" or English \'s. It comes **after** the noun it describes.',
      '- masculine / neuter: **des** / **eines** / **meines** + noun with **-(e)s**: das Auto **meines** Vater**s**, die Farbe **des** Haus**es**',
      '- feminine / plural: **der** / **einer** / **meiner** (no ending on the noun): das Zimmer **meiner** Schwester',
      'Question word: **wessen?** (whose?). In speech, von + dative is often used instead: das Auto von meinem Vater.',
    ],
    sentences: [
      { de: 'Das ist das Auto {meines} Vaters.', en: ["[That|This|It] is my father's car.", '[That|This|It] is the car of my father.'], wrong: ['meinem', 'meinen'] },
      { de: 'Die Farbe {des} Hauses ist schön.', en: 'The [colour|color] of the house is [beautiful|nice|lovely].', wrong: ['dem', 'das'] },
      { de: 'Das Ende {des} Films war traurig.', en: ['The end of the [film|movie] was sad.', 'The ending of the [film|movie] was sad.'], wrong: ['dem', 'der'] },
      { de: 'Der Name {der} Straße ist schwer.', en: 'The name of the street is [hard|difficult][| to say| to pronounce].', wrong: ['die', 'den'] },
      { de: 'Das ist das Zimmer {meiner} Schwester.', en: ["[That|This|It] is my sister's room.", '[That|This|It] is the room of my sister.'], wrong: ['meine', 'meinem'] },
      { de: 'Die Eltern {meines} Freundes sind sehr nett.', en: ["My [friend's|boyfriend's] parents are very nice.", 'The parents of my [friend|boyfriend] are very nice.'], wrong: ['meinen', 'meinem'] },
      { de: ['Am Anfang {der} Woche habe ich viel Arbeit.', 'Ich habe am Anfang der Woche viel Arbeit.'], en: ['At the [beginning|start] of the week[|,] I have [a lot of|lots of] work.', 'I have [a lot of|lots of] work at the [beginning|start] of the week.'], wrong: ['die', 'den'] },
      { de: 'Das Dach {des} Hauses ist kaputt.', en: ['The roof of the house is [broken|damaged].', "The house's roof is [broken|damaged]."], wrong: ['dem', 'das'] },
      { de: 'Die Kinder {der} Nachbarn spielen im Garten.', en: ['The [children|kids] of the [neighbours|neighbors] [are playing|play] in the garden.', "The [neighbours'|neighbors'] [children|kids] [are playing|play] in the garden."], wrong: ['den', 'die'] },
      { de: 'Wessen Tasche ist das?', en: 'Whose bag is [that|this]?' },
    ],
    chats: [
      { prompt: { de: 'Wessen Fahrrad ist das?', en: 'Whose bike is that?' }, reply: 'Das ist das Fahrrad meines Bruders.', replyEn: "That's my brother's bike.", wrong: ['Das ist das Fahrrad meinem Bruder.', 'Das ist das Fahrrad meines Bruder.'] },
      { prompt: { de: 'Wie war das Konzert?', en: 'How was the concert?' }, reply: 'Der Anfang des Konzerts war toll.', replyEn: 'The beginning of the concert was great.', wrong: ['Der Anfang dem Konzert war toll.', 'Der Anfang des Konzert war toll.'] },
    ],
    reading: [
      { text: 'Das Haus meiner Großeltern steht am Rand eines kleinen Dorfes. Die Fenster des Wohnzimmers zeigen auf einen See. Im Garten des Hauses wachsen Äpfel.', question: 'What can you see from the living room windows?', options: ['A lake', 'A village', 'Apple trees'], answer: 0 },
    ],
  },

  'B1.05': {
    tip: [
      'These prepositions take the **genitive**:',
      '- **wegen** (because of), **trotz** (despite), **während** (during), **statt / anstatt** (instead of)',
      '- **innerhalb** (within / inside), **außerhalb** (outside)',
      'Wegen **des** Regens bleiben wir zu Hause. — Trotz **der** Kälte gehen wir schwimmen.',
      'In speech, wegen and trotz are often used with the dative (wegen dem Regen); in writing, use the genitive.',
    ],
    sentences: [
      { de: ['{Wegen} des Regens bleiben wir zu Hause.', 'Wir bleiben wegen des Regens zu Hause.'], en: ['Because of the rain[|,] we [are staying|stay|will stay] [at home|home].', 'We [are staying|stay|will stay] [at home|home] because of the rain.'], wrong: ['Trotz', 'Statt'] },
      { de: ['{Während} des Essens sprechen wir nicht.', 'Wir sprechen während des Essens nicht.'], en: ['During the meal[|,] we do not [talk|speak].', 'We do not [talk|speak] during the meal.'], wrong: ['Statt', 'Trotz'] },
      { de: ['{Trotz} des schlechten Wetters gehen wir spazieren.', 'Wir gehen trotz des schlechten Wetters spazieren.'], en: ['[Despite|In spite of] the bad weather[|,] we [are going|go] for a walk.', 'We [are going|go] for a walk [despite|in spite of] the bad weather.'], wrong: ['Wegen', 'Statt'] },
      { de: ['{Statt} eines Autos kauft er ein Fahrrad.', 'Er kauft statt eines Autos ein Fahrrad.'], en: ['Instead of a car[|,] he [buys|is buying] a [bike|bicycle].', 'He [buys|is buying] a [bike|bicycle] instead of a car.'], wrong: ['Trotz', 'Während'] },
      { de: 'Das Hotel liegt {außerhalb} der Stadt.', en: 'The hotel is [located|] outside [the city|town|the town].', wrong: ['während', 'wegen'] },
      { de: 'Bitte bezahlen Sie {innerhalb} einer Woche.', en: 'Please pay within [a|one] week.', wrong: ['außerhalb', 'statt'] },
      { de: ['Wegen {des} Staus kam ich zu spät.', 'Ich kam wegen des Staus zu spät.'], en: ['Because of the traffic jam[|,] I was late.', 'I was late because of the traffic jam.'], wrong: ['der', 'die'] },
      { de: ['Trotz {der} Kälte gehen wir schwimmen.', 'Wir gehen trotz der Kälte schwimmen.'], en: ['[Despite|In spite of] the cold[|,] we [are going|go] swimming.', 'We [go|are going] swimming [despite|in spite of] the cold.'], wrong: ['die', 'den'] },
      { de: ['Während {der} Ferien arbeite ich in einem Café.', 'Ich arbeite während der Ferien in einem Café.'], en: ['During the [holidays|vacation][|,] I work in a café.', 'I work in a café during the [holidays|vacation].'], wrong: ['die', 'dem'] },
      { de: 'Er hat {wegen} seiner Erkältung abgesagt.', en: 'He [cancelled|canceled] because of his cold.', wrong: ['trotz', 'statt'] },
    ],
    chats: [
      { prompt: { de: 'Warum ist das Konzert ausgefallen?', en: 'Why was the concert cancelled?' }, reply: 'Wegen des Sturms.', replyEn: 'Because of the storm.', wrong: ['Trotz des Sturms.', 'Wegen den Sturms.'] },
      { prompt: { de: 'Wann soll ich das Formular schicken?', en: 'When should I send the form?' }, reply: 'Bitte innerhalb von drei Tagen.', replyEn: 'Within three days, please.', wrong: ['Bitte außerhalb von drei Tagen.', 'Bitte während drei Tage.'] },
    ],
    reading: [
      { text: 'Trotz des Regens fand das Stadtfest statt. Während des Nachmittags spielten mehrere Bands, und wegen des großen Erfolgs gibt es das Fest nächstes Jahr wieder.', question: 'Why will the festival happen again next year?', options: ['Because it was very successful', 'Because of the rain', 'Because the bands asked'], answer: 0 },
    ],
  },

  'B1.06': {
    tip: [
      '**Konjunktiv II** talks about unreal or hypothetical things, wishes and advice.',
      '- **wäre** (would be), **hätte** (would have), **könnte** (could), **müsste**, **dürfte**, **sollte** (should)',
      '- all other verbs: **würde** + infinitive — Ich **würde** gern mitkommen.',
      'Unreal condition: **Wenn** ich Zeit **hätte**, **würde** ich mitkommen. — If I had time, I would come.',
      'Advice: Du **solltest** mehr schlafen. — An deiner Stelle **würde** ich …',
    ],
    sentences: [
      { de: ['Wenn ich Zeit {hätte}, würde ich mitkommen.', 'Ich würde mitkommen, wenn ich Zeit hätte.'], en: ['If I had time[|,] I would come [along|with you|too].', 'I would come [along|with you|too] if I had time.'], wrong: ['habe', 'hatte'] },
      { de: ['Wenn ich reich {wäre}, würde ich um die Welt reisen.', 'Ich würde um die Welt reisen, wenn ich reich wäre.'], en: ['If I [were|was] rich[|,] I would travel around the world.', 'I would travel around the world if I [were|was] rich.'], wrong: ['war', 'bin'] },
      { de: 'An deiner Stelle {würde} ich zum Arzt gehen.', en: ["If I were you[|,] I would go to the doctor[|'s].", "In your place[|,] I would go to the doctor[|'s]."], wrong: ['wurde', 'würdest'] },
      { de: 'Du {solltest} mehr Wasser trinken.', en: 'You should drink more water.', wrong: ['solltet', 'sollten'] },
      { de: '{Könntest} du mir morgen helfen?', en: 'Could you help me tomorrow?', wrong: ['Könntet', 'Konnten'] },
      { de: 'Ich {wäre} gern am Meer.', en: ['I would like to be at the [sea|seaside|beach].', 'I wish I [were|was] at the [sea|seaside|beach].'], wrong: ['würde', 'wärst'] },
      { de: ['Wenn es nicht so kalt {wäre}, könnten wir schwimmen gehen.', 'Wir könnten schwimmen gehen, wenn es nicht so kalt wäre.'], en: ['If it [were|was] not so cold[|,] we could go swimming.', 'We could go swimming if it [were|was] not so cold.'], wrong: ['ist', 'war'] },
      { de: 'Ich {hätte} gern mehr Freizeit.', en: ['I would like [more|to have more] free time.', 'I wish I had more free time.'], wrong: ['hättest', 'hätten'] },
      { de: 'Was {würdest} du an meiner Stelle tun?', en: 'What would you do [in my place|if you were me|in my position]?', wrong: ['würde', 'würdet'] },
      { de: ['Wenn ich du {wäre}, würde ich das Angebot annehmen.', 'Ich würde das Angebot annehmen, wenn ich du wäre.'], en: ['If I [were|was] you[|,] I would [accept|take] the offer.', 'I would [accept|take] the offer if I [were|was] you.'], wrong: ['bin', 'war'] },
      { de: 'Es {wäre} schön, wenn du kommen könntest.', en: 'It would be [nice|lovely|great] if you could come.', wrong: ['ist', 'war'] },
    ],
    chats: [
      { prompt: { de: 'Was würdest du mit einer Million Euro machen?', en: 'What would you do with a million euros?' }, reply: 'Ich würde ein Haus am Meer kaufen.', replyEn: 'I would buy a house by the sea.', wrong: ['Ich werde ein Haus am Meer kaufen würde.', 'Ich würde ein Haus am Meer kaufe.'] },
      { prompt: { de: 'Ich habe Kopfschmerzen.', en: 'I have a headache.' }, reply: 'Du solltest dich hinlegen.', replyEn: 'You should lie down.', wrong: ['Du solltest dich hinlegst.', 'Du sollst dich hinlegen solltest.'] },
    ],
    reading: [
      { text: 'Tim träumt oft: „Wenn ich mehr Geld hätte, würde ich nicht mehr arbeiten. Ich würde in einem Haus am Strand wohnen und jeden Tag surfen.“ Aber leider muss er morgen wieder ins Büro.', question: 'What would Tim do every day if he had more money?', options: ['Go surfing', 'Go to the office', 'Buy a car'], answer: 0 },
    ],
  },

  'B1.07': {
    tip: [
      'After many verbs, nouns and adjectives, a second verb comes with **zu** + infinitive at the end:',
      '- Ich habe keine Lust, heute **zu arbeiten**.',
      '- Es ist schwer, Deutsch **zu lernen**.',
      'With separable verbs, zu goes **between** prefix and verb: an**zu**rufen, ab**zu**schließen, wieder**zu**sehen.',
      'Typical triggers: versuchen, vergessen, anfangen, aufhören, vorhaben, hoffen, Lust haben, Zeit haben, es ist schwer / wichtig / verboten.',
      'Modal verbs never take zu: Ich muss arbeiten.',
    ],
    sentences: [
      { de: 'Ich habe keine Lust, heute {zu arbeiten}.', en: ['I do not feel like working today.', 'I have no desire to work today.'], wrong: ['arbeiten', 'arbeite'] },
      { de: 'Es ist schwer, Deutsch {zu lernen}.', en: ['It is [hard|difficult] to learn German.', 'Learning German is [hard|difficult].'], wrong: ['lernen', 'zu lerne'] },
      { de: ['Vergiss nicht, die Tür {abzuschließen}!', 'Vergesst nicht, die Tür abzuschließen!', 'Vergessen Sie nicht, die Tür abzuschließen!'], en: 'Do not forget to lock the door!', wrong: ['zu abschließen', 'abschließen'] },
      { de: 'Er versucht, ruhig {zu bleiben}.', en: 'He [tries|is trying] to [stay|remain|keep] calm.', wrong: ['bleiben', 'zu bleibt'] },
      { de: 'Hast du Zeit, mir {zu helfen}?', en: ['Do you have time to help me?', 'Have you got time to help me?'], wrong: ['helfen', 'zu hilfst'] },
      { de: 'Ich habe vor, nächstes Jahr nach Spanien {zu fahren}.', en: ['I [plan|am planning|intend] to go to Spain next year.', 'Next year I [plan|am planning|intend] to go to Spain.'], wrong: ['fahren', 'zu fahre'] },
      { de: 'Es macht Spaß, mit dir {zu reden}.', en: ['It is fun [to talk|talking] [to|with] you.', 'Talking [to|with] you is fun.'], wrong: ['reden', 'zu redest'] },
      { de: 'Sie hat angefangen, Gitarre {zu spielen}.', en: 'She [has started|started] [to play|playing] [the guitar|guitar].', wrong: ['spielen', 'zu spielt'] },
      { de: 'Wir hoffen, euch bald {wiederzusehen}.', en: 'We hope to see you [all|guys|] again soon.', wrong: ['zu wiedersehen', 'wiedersehen'] },
      { de: 'Es ist verboten, hier {zu parken}.', en: ['It is forbidden to park here.', 'Parking here is forbidden.', 'Parking is not allowed here.'], wrong: ['parken', 'zu parkt'] },
    ],
    chats: [
      { prompt: { de: 'Hast du Lust, ins Kino zu gehen?', en: 'Do you feel like going to the cinema?' }, reply: 'Ja, ich habe Lust, einen Film zu sehen.', replyEn: 'Yes, I feel like watching a film.', wrong: ['Ja, ich habe Lust, einen Film sehen.', 'Ja, ich habe Lust, zu einen Film sehen.'] },
      { prompt: { de: 'Was hast du am Wochenende vor?', en: 'What are you planning to do at the weekend?' }, reply: 'Ich habe vor, meine Oma zu besuchen.', replyEn: "I'm planning to visit my grandma.", wrong: ['Ich habe vor, meine Oma besuchen.', 'Ich habe vor, meine Oma zu besuche.'] },
    ],
    reading: [
      { text: 'Jana hat beschlossen, gesünder zu leben. Sie versucht, jeden Tag zu Fuß zur Arbeit zu gehen, und sie hat aufgehört, Süßigkeiten zu essen.', question: 'What has Jana stopped doing?', options: ['Eating sweets', 'Walking to work', 'Working'], answer: 0 },
    ],
  },

  'B1.08': {
    tip: [
      '**um … zu** + infinitive expresses a purpose (in order to). The infinitive goes to the end:',
      '- Ich lerne Deutsch, **um** in Berlin **zu studieren**.',
      'Use it only when both parts have the **same subject**. With different subjects use damit (A2.21).',
      'With separable verbs: um Geld ab**zu**heben, um ein**zu**kaufen.',
    ],
    sentences: [
      { de: 'Ich lerne Deutsch, um in Berlin {zu studieren}.', en: ['I [am learning|learn] German [in order to|to] study in Berlin.', 'I [am learning|learn] German so that I can study in Berlin.'], wrong: ['studieren', 'zu studiere'] },
      { de: 'Er spart Geld, um ein Auto {zu kaufen}.', en: 'He [is saving|saves] money [in order to|to] buy a car.', wrong: ['kaufen', 'zu kauft'] },
      { de: 'Wir fahren in die Stadt, um {einzukaufen}.', en: ['We [are going|go|drive] [into|to] [town|the city] [in order to|to] go shopping.', 'We [are going|go] [into|to] [town|the city] to do some shopping.'], wrong: ['zu einkaufen', 'einkaufen'] },
      { de: 'Sie steht früh auf, um joggen {zu gehen}.', en: 'She gets up early [in order to|to] go jogging.', wrong: ['gehen', 'zu geht'] },
      { de: ['{Um} pünktlich zu sein, nehme ich ein Taxi.', 'Ich nehme ein Taxi, um pünktlich zu sein.'], en: ['[To|In order to] be on time[|,] I [am taking|take|will take] a taxi.', 'I [am taking|take|will take] a taxi [to|in order to] be on time.'], wrong: ['Damit', 'Weil'] },
      { de: 'Ich brauche eine Brille, um gut {zu sehen}.', en: 'I need glasses [in order to|to] see well.', wrong: ['sehen', 'zu sehe'] },
      { de: 'Er ruft an, um sich {zu entschuldigen}.', en: 'He [calls|is calling|rings|phones] [in order to|to] [apologise|apologize].', wrong: ['entschuldigen', 'zu entschuldigt'] },
      { de: 'Sie geht zur Bank, um Geld {abzuheben}.', en: ['She [goes|is going] to the bank [in order to|to] withdraw money.', 'She [goes|is going] to the bank to get money.'], wrong: ['zu abheben', 'abheben'] },
      { de: 'Wir gehen früh ins Bett, um morgen fit {zu sein}.', en: ['We [go|are going] to bed early [in order to|to|so as to] be fit tomorrow.', 'We [go|are going] to bed early so we are fit tomorrow.'], wrong: ['sein', 'zu sind'] },
      { de: 'Ich schreibe dir, um dir {zu danken}.', en: ['I am writing [to you|] [in order to|to] thank you.', 'I write to thank you.'], wrong: ['danken', 'zu danke'] },
    ],
    chats: [
      { prompt: { de: 'Warum gehst du in die Bibliothek?', en: 'Why are you going to the library?' }, reply: 'Um für die Prüfung zu lernen.', replyEn: 'To study for the exam.', wrong: ['Um für die Prüfung lernen.', 'Damit für die Prüfung zu lernen.'] },
      { prompt: { de: 'Wozu brauchst du das Messer?', en: 'What do you need the knife for?' }, reply: 'Um das Brot zu schneiden.', replyEn: 'To cut the bread.', wrong: ['Um das Brot schneiden.', 'Um zu das Brot schneiden.'] },
    ],
    reading: [
      { text: 'Viele Menschen kommen nach Deutschland, um zu arbeiten oder zu studieren. Paolo ist hier, um Ingenieur zu werden. Er besucht jeden Abend einen Sprachkurs, um besser Deutsch zu sprechen.', question: 'Why does Paolo attend a language course?', options: ['To speak better German', 'To become an engineer', 'To find a job'], answer: 0 },
    ],
  },
};
