// A1 grammar content, units A1.25–A1.35. Format: see content/README.md

export default {
  'A1.25': {
    tip: [
      'These prepositions are always followed by the **accusative**: **für** (for), **ohne** (without), **um** (around / at), also durch, gegen.',
      '- für **meinen** Freund, ohne **dich**, um **den** See',
      'Accusative pronouns: mich, dich, ihn, sie, es, uns, euch, sie / Sie.',
      '**um** also gives clock times: um acht Uhr — at eight o\'clock.',
    ],
    sentences: [
      { de: 'Das Geschenk ist für {meinen} Freund.', en: 'The [present|gift] is for my [friend|boyfriend].', wrong: ['meinem', 'mein'] },
      { de: 'Ich gehe nicht ohne {dich}.', en: 'I [am not going|will not go|do not go] without you.', wrong: ['dir', 'du'] },
      { de: 'Er geht um {die} Ecke.', en: 'He [goes|is going|walks|is walking] around the corner.', wrong: ['der', 'dem'] },
      { de: 'Ich kaufe Blumen für {dich}.', en: 'I [am buying|buy|will buy] flowers for you.', wrong: ['dir', 'du'] },
      { de: 'Er trinkt Tee ohne Milch.', en: 'He [drinks|is drinking] tea without milk.' },
      { de: 'Wir arbeiten für {eine} große Firma.', en: 'We work for a [big|large] [company|firm].', wrong: ['einer', 'einen'] },
      { de: 'Ohne {einen} Schirm werde ich nass.', en: ['Without an umbrella I [get|will get] wet.', 'I [get|will get] wet without an umbrella.'], wrong: ['einem', 'ein'] },
      { de: 'Der Film beginnt um halb acht.', en: ['The [film|movie] [starts|begins] at half past seven.', 'The [film|movie] [starts|begins] at seven thirty.'] },
      { de: 'Ist der Brief für {mich}?', en: 'Is the letter for me?', wrong: ['mir', 'ich'] },
      { de: 'Sie fährt ohne {ihren} Mann in den Urlaub.', en: 'She [goes|is going] on [holiday|vacation] without her husband.', wrong: ['ihrem', 'ihr'] },
      { de: 'Wir laufen um {den} See.', en: 'We [walk|run|are walking|are running] around the lake.', wrong: ['dem', 'der'] },
    ],
    chats: [
      { prompt: { de: 'Für wen ist der Kuchen?', en: 'Who is the cake for?' }, reply: 'Der Kuchen ist für meinen Vater.', replyEn: 'The cake is for my father.', wrong: ['Der Kuchen ist für meinem Vater.', 'Der Kuchen ist für mein Vater.'] },
      { prompt: { de: 'Nimmst du Milch in den Kaffee?', en: 'Do you take milk in your coffee?' }, reply: 'Nein, ich trinke ihn ohne Milch.', replyEn: 'No, I drink it without milk.', wrong: ['Nein, ich trinke ihn ohne mit Milch.', 'Nein, ich trinke ihm ohne Milch.'] },
    ],
    reading: [
      { text: 'Ich kaufe ein Buch für meine Schwester. Sie hat am Sonntag Geburtstag. Die Party beginnt um drei Uhr.', question: 'When does the party start?', options: ['At three o\'clock', 'On Saturday', 'At one o\'clock'], answer: 0 },
    ],
  },

  'A1.26': {
    tip: [
      'Time expressions:',
      '- **am** + days and parts of the day: am Montag, am Abend, am Wochenende',
      '- **um** + clock times: um neun Uhr',
      '- **im** + months and seasons: im Mai, im Sommer',
      '- **von … bis**: von Montag bis Freitag',
      '- **ab** (from … on), **vor** (before), **nach** (after), **in** (in — future)',
      'vor, nach and in take the dative: vor **dem** Konzert, nach **der** Arbeit, in **einer** Stunde.',
    ],
    sentences: [
      { de: ['{Am} Montag habe ich frei.', 'Ich habe am Montag frei.'], en: ['On Monday I [am off|have the day off|am free|have off].', 'I [am off|have the day off|am free|have off] on Monday.'], wrong: ['Im', 'Um'] },
      { de: 'Der Kurs beginnt {um} neun Uhr.', en: 'The course [starts|begins] at nine[| o\'clock].', wrong: ['am', 'im'] },
      { de: ['{Im} Sommer fahren wir ans Meer.', 'Wir fahren im Sommer ans Meer.'], en: ['In [the summer|summer][|,] we [go|drive|travel] to the [sea|seaside|beach|coast].', 'We [go|drive|travel] to the [sea|seaside|beach|coast] in [the summer|summer].'], wrong: ['Am', 'Um'] },
      { de: 'Das Geschäft ist {von} Montag bis Freitag geöffnet.', en: 'The [shop|store] is open from Monday [to|until|till|through] Friday.', wrong: ['ab', 'am'] },
      { de: ['{Ab} Februar arbeite ich in Wien.', 'Ich arbeite ab Februar in Wien.'], en: ['From February[| on][|,] I [work|will work|am working|will be working] in Vienna.', 'Starting in February[|,] I [work|will work|will be working] in Vienna.', 'I [will work|will be working|am working] in Vienna from February[| on].'], wrong: ['Am', 'Um'] },
      { de: 'Wir treffen uns {vor} dem Konzert.', en: 'We [meet|are meeting|will meet] before the concert.', wrong: ['um', 'am'] },
      { de: ['{Nach} der Arbeit gehe ich schwimmen.', 'Ich gehe nach der Arbeit schwimmen.'], en: ['After work[|,] I [go|am going] swimming.', 'I [go|am going] swimming after work.'], wrong: ['Um', 'Am'] },
      { de: ['{Im} Mai habe ich Geburtstag.', 'Ich habe im Mai Geburtstag.'], en: ['My birthday is in May.', 'In May I have my birthday.', 'I have my birthday in May.'], wrong: ['Am', 'Um'] },
      { de: 'Ich komme {in} einer Stunde.', en: 'I [will come|am coming|will be there|will be back|come] in [an|one] hour.', wrong: ['um', 'am'] },
      { de: ['{Am} Wochenende schlafe ich lange.', 'Ich schlafe am Wochenende lange.'], en: ['[At|On] the weekend[|,] I sleep [late|in|long].', 'I sleep [late|in|long] [at|on] the weekend.', 'I sleep [late|in|long] on weekends.'], wrong: ['Im', 'Um'] },
    ],
    chats: [
      { prompt: { de: 'Wann hast du Geburtstag?', en: 'When is your birthday?' }, reply: 'Im Oktober.', replyEn: 'In October.', wrong: ['Am Oktober.', 'Um Oktober.'] },
      { prompt: { de: 'Wann treffen wir uns?', en: 'When shall we meet?' }, reply: 'Am Freitag um sieben Uhr.', replyEn: 'On Friday at seven o\'clock.', wrong: ['Im Freitag um sieben Uhr.', 'Am Freitag am sieben Uhr.'] },
    ],
    reading: [
      { text: 'Das Museum ist von Dienstag bis Sonntag geöffnet. Am Montag ist es geschlossen. Die Öffnungszeiten sind von zehn bis achtzehn Uhr.', question: 'On which day is the museum closed?', options: ['Monday', 'Sunday', 'Tuesday'], answer: 0 },
    ],
  },

  'A1.27': {
    tip: [
      'Where are you going?',
      '- **nach** + cities and countries without an article: nach Paris, nach Italien; also **nach Hause** (home)',
      '- **in** + accusative for places with an article: in **die** Stadt, ins Kino',
      '- **zu** + people and buildings: zum Arzt, zu meiner Oma',
      'Where are you?',
      '- **in** + dative: in Hamburg, **im** Park',
      '- **bei** + people and companies: bei meinen Eltern, bei Siemens',
      '- **zu Hause** (at home)',
      'Where are you from? **aus**: aus Kanada, aus der Schweiz.',
    ],
    sentences: [
      { de: 'Ich fahre {nach} Paris.', en: 'I [am going|go|drive|am driving|travel|am travelling|am traveling] to Paris.', wrong: ['zu', 'an'] },
      { de: 'Er wohnt {in} Hamburg.', en: 'He lives in Hamburg.', wrong: ['nach', 'zu'] },
      { de: 'Ich komme {aus} Kanada.', en: 'I [come|am] from Canada.', wrong: ['von', 'nach'] },
      { de: 'Wir sind {im} Park.', en: 'We are in the park.', wrong: ['zum', 'auf'] },
      { de: 'Das Buch liegt {auf} dem Tisch.', en: 'The book [is lying|is|lies] on the table.', wrong: ['in', 'an'] },
      { de: 'Ich arbeite {bei} Siemens.', en: 'I work [at|for] Siemens.', wrong: ['in', 'zu'] },
      { de: 'Das Bild hängt {an} der Wand.', en: 'The picture [hangs|is hanging|is] on the wall.', wrong: ['auf', 'in'] },
      { de: 'Wir fahren {in} die Stadt.', en: 'We [are going|go|drive|are driving] [into|to] [the city|town|the town].', wrong: ['nach', 'zu'] },
      { de: 'Sie wohnt {bei} ihren Eltern.', en: 'She lives with her parents.', wrong: ['zu', 'nach'] },
      { de: 'Fahrt ihr {ans} Meer?', en: 'Are you [all|guys|] [going|driving|travelling|traveling] to the [sea|seaside|coast|beach]?', wrong: ['im', 'auf'] },
      { de: 'Ich gehe {nach} Hause.', en: 'I [am going|go|will go] home.', wrong: ['zu', 'in'] },
      { de: 'Ich bin {zu} Hause.', en: 'I am [at home|home].', wrong: ['nach', 'in'] },
    ],
    chats: [
      { prompt: { de: 'Wo bist du gerade?', en: 'Where are you right now?' }, reply: 'Ich bin im Supermarkt.', replyEn: "I'm in the supermarket.", wrong: ['Ich bin nach Supermarkt.', 'Ich bin aus Supermarkt.'] },
      { prompt: { de: 'Wohin fährst du im Urlaub?', en: 'Where are you going on holiday?' }, reply: 'Ich fahre nach Italien.', replyEn: "I'm going to Italy.", wrong: ['Ich fahre in Italien.', 'Ich fahre zu Italien.'] },
    ],
    reading: [
      { text: 'Sophie kommt aus Frankreich. Sie studiert in Heidelberg und wohnt bei einer Familie. Im Sommer fährt sie nach Hause zu ihren Eltern.', question: 'Where does Sophie study?', options: ['In Heidelberg', 'In France', 'At home'], answer: 0 },
    ],
  },

  'A1.28': {
    tip: [
      'The **perfect tense** (Perfekt) is the normal way to talk about the past in speech.',
      'Form: **haben** or **sein** (position 2) + **past participle** (at the end).',
      '- Ich **habe** schon **gegessen**.',
      '- Wir **sind** nach Wien **gefahren**.',
      'Use **sein** with verbs of movement or change (fahren, gehen, kommen) and with bleiben and passieren. Most other verbs use haben.',
      'Regular participles: **ge**-stem-**t** (gemacht, gearbeitet). Irregular ones end in -en (gegessen, geschlafen).',
      'Verbs ending in -ieren and verbs starting with ver-, be-, er- have no ge-: passiert, verstanden.',
    ],
    sentences: [
      { de: 'Ich habe schon {gegessen}.', en: ['I have already eaten.', 'I already ate.', 'I have eaten already.'], wrong: ['gegesst', 'geessen'] },
      { de: 'Wir {sind} nach Wien gefahren.', en: ['We [went|drove|travelled|traveled] to Vienna.', 'We have [gone|driven|travelled|traveled] to Vienna.'], wrong: ['haben', 'hat'] },
      { de: ['Er hat gestern viel {gearbeitet}.', 'Gestern hat er viel gearbeitet.'], en: ['He worked a lot yesterday.', 'Yesterday he worked a lot.', 'He did a lot of work yesterday.'], wrong: ['arbeitet', 'gearbeiten'] },
      { de: 'Hast du gut {geschlafen}?', en: ['Did you sleep well?', 'Have you slept well?'], wrong: ['geschlaft', 'schläfst'] },
      { de: 'Sie {ist} zu Hause geblieben.', en: ['She stayed [at home|home].', 'She has stayed [at home|home].'], wrong: ['hat', 'habe'] },
      { de: 'Was hast du {gemacht}?', en: ['What did you do?', 'What have you done?'], wrong: ['gemachen', 'macht'] },
      { de: 'Ich habe das nicht {verstanden}.', en: ['I did not understand [that|this|it].', 'I have not understood [that|this|it].'], wrong: ['geverstanden', 'verstehe'] },
      { de: 'Wir haben einen Film {gesehen}.', en: ['We [saw|watched] a [film|movie].', 'We have [seen|watched] a [film|movie].'], wrong: ['gesieht', 'sehen'] },
      { de: 'Habt ihr Kaffee {getrunken}?', en: ['Did you [all|guys|] [drink|have] coffee?', 'Have you [all|guys|] [drunk|had] coffee?'], wrong: ['getrinkt', 'trinkt'] },
      { de: 'Ich {bin} spät nach Hause gekommen.', en: ['I came home late.', 'I got home late.', 'I have come home late.'], wrong: ['habe', 'hat'] },
      { de: 'Was ist {passiert}?', en: ['What happened?', 'What has happened?'], wrong: ['gepassiert', 'passiere'] },
      { de: 'Er hat mich {gefragt}.', en: ['He asked me.', 'He has asked me.'], wrong: ['gefragen', 'fragt'] },
    ],
    chats: [
      { prompt: { de: 'Was hast du am Wochenende gemacht?', en: 'What did you do at the weekend?' }, reply: 'Ich habe meine Eltern besucht.', replyEn: 'I visited my parents.', wrong: ['Ich habe meine Eltern gebesucht.', 'Ich bin meine Eltern besucht.'] },
      { prompt: { de: 'Bist du mit dem Zug gefahren?', en: 'Did you go by train?' }, reply: 'Nein, ich bin mit dem Auto gefahren.', replyEn: 'No, I went by car.', wrong: ['Nein, ich habe mit dem Auto gefahren.', 'Nein, ich bin mit dem Auto gefahrt.'] },
    ],
    reading: [
      { text: 'Gestern hat Julia lange geschlafen. Dann hat sie mit ihrer Freundin gefrühstückt. Am Nachmittag sind sie zusammen ins Kino gegangen.', question: 'What did Julia do in the afternoon?', options: ['She went to the cinema', 'She slept', 'She had breakfast'], answer: 0 },
    ],
  },

  'A1.29': {
    tip: [
      'For **sein** and **haben**, Germans normally use the simple past (Präteritum) instead of the perfect:',
      '- ich **war**, du **warst**, er **war**, wir **waren**, ihr **wart**, sie **waren**',
      '- ich **hatte**, du **hattest**, er **hatte**, wir **hatten**, ihr **hattet**, sie **hatten**',
      'Ich **war** gestern nicht da. — I was not there yesterday.',
    ],
    sentences: [
      { de: ['Ich {war} gestern nicht da.', 'Gestern war ich nicht da.'], en: ['I was not [there|here] yesterday.', 'Yesterday I was not [there|here].'], wrong: ['bin', 'hatte'] },
      { de: 'Sie {hatte} keine Zeit.', en: ['She had no time.', 'She did not have [|any] time.'], wrong: ['hattet', 'war'] },
      { de: 'Wo {warst} du gestern?', en: 'Where were you yesterday?', wrong: ['war', 'wart'] },
      { de: 'Wir {hatten} Glück.', en: ['We were lucky.', 'We had luck.', 'We got lucky.'], wrong: ['hattet', 'waren'] },
      { de: 'Das Wetter {war} schön.', en: 'The weather was [nice|beautiful|lovely|good].', wrong: ['warst', 'hatte'] },
      { de: '{Hattest} du einen schönen Urlaub?', en: 'Did you have a [nice|good|lovely] [holiday|vacation]?', wrong: ['Hatte', 'Hattet'] },
      { de: 'Ihr {wart} sehr laut.', en: 'You [all|guys|] were very loud.', wrong: ['waren', 'warst'] },
      { de: 'Er {hatte} Hunger.', en: 'He was hungry.', wrong: ['war', 'hattest'] },
      { de: 'Die Kinder {waren} müde.', en: 'The [children|kids] were tired.', wrong: ['war', 'wart'] },
      { de: 'Ich {hatte} Kopfschmerzen.', en: ['I had a headache.', 'I had headaches.'], wrong: ['war', 'hattest'] },
      { de: 'Wie {war} der Film?', en: 'How was the [film|movie]?', wrong: ['hatte', 'warst'] },
    ],
    chats: [
      { prompt: { de: 'Wie war dein Wochenende?', en: 'How was your weekend?' }, reply: 'Es war super!', replyEn: 'It was great!', wrong: ['Es hatte super!', 'Es warst super!'] },
      { prompt: { de: 'Warum warst du nicht in der Schule?', en: "Why weren't you at school?" }, reply: 'Ich hatte Fieber.', replyEn: 'I had a fever.', wrong: ['Ich war Fieber.', 'Ich hattest Fieber.'] },
    ],
    reading: [
      { text: 'Letzte Woche war ich in Hamburg. Das Wetter war schlecht, aber ich hatte viel Spaß. Das Hotel war klein und gemütlich.', question: 'How was the weather in Hamburg?', options: ['Bad', 'Sunny', 'Hot'], answer: 0 },
    ],
  },

  'A1.30': {
    tip: [
      'Polite wishes:',
      '- **möchte** (would like): ich möchte, du möchtest, er möchte, wir möchten, ihr möchtet, sie möchten',
      '- **würde gern** + infinitive (would like to): ich würde, du würdest, er würde, wir würden, ihr würdet, sie würden',
      'Ich **möchte** ein Eis. — I would like an ice cream.',
      'Ich **würde gern** ins Kino **gehen**. — I would like to go to the cinema.',
    ],
    sentences: [
      { de: 'Ich {möchte} mehr Deutsch lernen.', en: ['I would like to learn more German.', 'I want to learn more German.'], wrong: ['möchtest', 'mag'] },
      { de: 'Ich {würde} gern ins Kino gehen.', en: 'I would [like|love] to go to the [cinema|movies].', wrong: ['wurde', 'wird'] },
      { de: '{Möchtest} du etwas trinken?', en: ['Would you like something to drink?', 'Would you like to drink something?', 'Do you want something to drink?'], wrong: ['Möchte', 'Möchten'] },
      { de: 'Wir {würden} gern mitkommen.', en: 'We would [like|love] to come [along|with you|too].', wrong: ['würdet', 'würde'] },
      { de: 'Er {möchte} ein Eis.', en: ['He would like [an|some] ice cream.', 'He wants [an|some] ice cream.'], wrong: ['möchtest', 'möchten'] },
      { de: '{Würdest} du gern in Berlin wohnen?', en: 'Would you like to live in Berlin?', wrong: ['Würde', 'Würdet'] },
      { de: 'Was {möchten} Sie bestellen?', en: 'What would you like to order?', wrong: ['möchtet', 'möchte'] },
      { de: '{Möchtet} ihr eine Pause machen?', en: ['Would you [all|guys|] like to take a break?', 'Do you [all|guys|] want to take a break?'], wrong: ['Möchtest', 'Möchten'] },
      { de: 'Sie {würde} gern nach Japan reisen.', en: 'She would [like|love] to travel to Japan.', wrong: ['würdest', 'wurde'] },
      { de: 'Ich {möchte} nicht mehr warten.', en: ['I do not want to wait any [longer|more].', 'I would not like to wait any [longer|more].', 'I do not want to wait anymore.'], wrong: ['möchten', 'möchtest'] },
    ],
    chats: [
      { prompt: { de: 'Was möchtest du essen?', en: 'What would you like to eat?' }, reply: 'Ich möchte eine Pizza.', replyEn: 'I would like a pizza.', wrong: ['Ich möchtest eine Pizza.', 'Ich möchten eine Pizza.'] },
      { prompt: { de: 'Was würdest du gern machen?', en: 'What would you like to do?' }, reply: 'Ich würde gern schwimmen gehen.', replyEn: "I'd like to go swimming.", wrong: ['Ich würde gern schwimmen gehe.', 'Ich würdest gern schwimmen gehen.'] },
    ],
    reading: [
      { text: 'Tom möchte im Sommer Urlaub machen. Er würde gern nach Griechenland fliegen, aber das ist zu teuer. Jetzt fährt er an die Ostsee.', question: 'Where is Tom going now?', options: ['To the Baltic Sea', 'To Greece', 'Nowhere'], answer: 0 },
    ],
  },

  'A1.31': {
    tip: [
      '**man** means "one / you / people" in general. It takes the er/sie/es verb form:',
      '- Hier spricht **man** Deutsch. — German is spoken here.',
      'Other useful words: **etwas** (something), **nichts** (nothing), **alles** (everything), **viel** (a lot / much).',
      '**welche** means "some / any" when you refer back to a noun: Hast du **welche**?',
    ],
    sentences: [
      { de: ['Kann {man} hier [Fahrkarten|Tickets] kaufen?', '[Kann ich|Kannst du|Können Sie] hier [Fahrkarten|Tickets] kaufen?'], en: ['Can [you|one|I] buy tickets here?', 'Can [you|one|I] buy train tickets here?'], wrong: ['ihr', 'wir'] },
      { de: 'Möchten Sie {etwas} trinken?', en: ['Would you like something to drink?', 'Would you like to drink something?'], wrong: ['nichts', 'alles'] },
      { de: 'Ich esse jetzt {nichts}.', en: ['I am not eating anything [now|right now].', 'I am eating nothing [now|right now].'], wrong: ['kein', 'keine'] },
      { de: 'Er versteht {alles}.', en: 'He understands everything.', wrong: ['alle', 'allem'] },
      { de: 'Hier spricht {man} Deutsch.', en: ['German is spoken here.', 'Here [people|they|you] speak German.', '[People|They|You] speak German here.', 'One speaks German here.'], wrong: ['ihr', 'wir'] },
      { de: 'Das ist {viel} Geld.', en: ['[That|This|It] is a lot of money.', '[That|This|It] is [lots of|much] money.'], wrong: ['viele', 'vielen'] },
      { de: 'Ich habe {etwas} für dich.', en: 'I have something for you.', wrong: ['nichts', 'alles'] },
      { de: '{Alles} ist gut.', en: 'Everything is [fine|good|okay|ok|all right|alright].', wrong: ['Alle', 'Allem'] },
      { de: 'Er sagt {nichts}.', en: ['He [says|is saying] nothing.', 'He does not say anything.', 'He is not saying anything.'], wrong: ['kein', 'keine'] },
      { de: 'Ich habe keine Milch mehr. Hast du {welche}?', en: ['I have no milk left. Do you have [some|any]?', 'I have no more milk. Do you have [some|any]?', 'I do not have any [more|] milk. Do you have [some|any]?'], wrong: ['welcher', 'welches'] },
    ],
    chats: [
      { prompt: { de: 'Möchtest du noch etwas essen?', en: 'Would you like something else to eat?' }, reply: 'Nein danke, ich möchte nichts mehr.', replyEn: "No thanks, I don't want anything else.", wrong: ['Nein danke, ich möchte kein mehr.', 'Nein danke, ich möchte nicht mehr etwas.'] },
      { prompt: { de: 'Was macht man hier am Abend?', en: 'What do people do here in the evening?' }, reply: 'Man geht ins Restaurant oder ins Kino.', replyEn: 'People go to a restaurant or to the cinema.', wrong: ['Man gehen ins Restaurant oder ins Kino.', 'Mann geht ins Restaurant oder ins Kino.'] },
    ],
    reading: [
      { text: 'In der Bibliothek darf man nicht laut sprechen. Man kann dort viele Bücher lesen, und alles ist kostenlos.', question: 'What is true about the library?', options: ['Everything is free', 'You can talk loudly', 'There are few books'], answer: 0 },
    ],
  },

  'A1.32': {
    tip: [
      'After **sein**, **werden** and **bleiben**, an adjective has **no ending**:',
      '- Das Haus ist **klein**. — Die Suppe ist **heiß**.',
      'As an adverb (describing a verb) it has no ending either — German does not add anything like English -ly:',
      '- Sie singt **schön**. — She sings beautifully.',
      '- Er arbeitet **langsam**. — He works slowly.',
    ],
    sentences: [
      { de: 'Das Haus ist {klein}.', en: 'The house is small.', wrong: ['kleine', 'kleines'] },
      { de: 'Er hört {schlecht}.', en: ['He does not hear well.', 'He hears [badly|poorly].'], wrong: ['schlechte', 'schlechtes'] },
      { de: 'Der Film ist {langweilig}.', en: 'The [film|movie] is boring.', wrong: ['langweilige', 'langweiligen'] },
      { de: 'Sie singt {schön}.', en: 'She sings [beautifully|nicely|well].', wrong: ['schöne', 'schönen'] },
      { de: 'Die Suppe ist {heiß}.', en: 'The soup is hot.', wrong: ['heiße', 'heißen'] },
      { de: 'Du fährst zu {schnell}.', en: 'You [drive|are driving] too fast.', wrong: ['schnelle', 'schnellen'] },
      { de: 'Ich lese gern.', en: ['I like [reading|to read].', 'I enjoy reading.'] },
      { de: 'Das Wetter ist heute {schön}.', en: ['The weather is [nice|beautiful|lovely|good] today.', 'Today the weather is [nice|beautiful|lovely|good].'], wrong: ['schöne', 'schönes'] },
      { de: 'Die Kinder spielen {laut}.', en: 'The [children|kids] [play|are playing] loudly.', wrong: ['laute', 'lauten'] },
      { de: 'Mein Deutsch ist noch nicht {gut}.', en: 'My German is not [|very] good yet.', wrong: ['gute', 'guter'] },
      { de: 'Er arbeitet sehr {langsam}.', en: 'He works very slowly.', wrong: ['langsame', 'langsamen'] },
    ],
    chats: [
      { prompt: { de: 'Wie ist deine neue Wohnung?', en: 'How is your new flat?' }, reply: 'Sie ist hell und ruhig.', replyEn: "It's bright and quiet.", wrong: ['Sie ist helle und ruhige.', 'Sie ist hell und ruhiges.'] },
      { prompt: { de: 'Wie spricht er Deutsch?', en: 'How does he speak German?' }, reply: 'Er spricht sehr gut Deutsch.', replyEn: 'He speaks German very well.', wrong: ['Er spricht sehr gute Deutsch.', 'Er spricht sehr guter Deutsch.'] },
    ],
    reading: [
      { text: 'Mein Zimmer ist klein, aber hell. Die Nachbarn sind nett und es ist sehr ruhig. Nur die Miete ist ein bisschen teuer.', question: 'What is the problem with the room?', options: ['The rent is a bit expensive', 'It is dark', 'It is loud'], answer: 0 },
    ],
  },

  'A1.33': {
    tip: [
      'Numbers: eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf.',
      '13–19: drei**zehn**, vier**zehn**… (but **sechzehn**, **siebzehn**). Tens: zwanzig, dreißig, vierzig…',
      '21 = einundzwanzig ("one-and-twenty").',
      'Telling the time:',
      '- 7:30 — **halb acht** (half to eight!)',
      '- 3:15 — **Viertel nach** drei; 11:45 — **Viertel vor** zwölf',
      '- 8:50 — zehn **vor** neun; 9:10 — zehn **nach** neun',
    ],
    sentences: [
      { de: 'Es ist {halb} acht.', en: ['It is half past seven.', 'It is seven thirty.'], wrong: ['halbe', 'Hälfte'] },
      { de: 'Es ist Viertel {nach} drei.', en: ['It is [a quarter|quarter] past three.', 'It is three fifteen.'], wrong: ['vor', 'um'] },
      { de: 'Ich bin dreißig Jahre alt.', en: ['I am thirty years old.', 'I am thirty.'] },
      { de: 'Das kostet zwanzig Euro.', en: ['[That|This|It] costs twenty euros.', '[That|This|It] is twenty euros.'] },
      { de: 'Es ist zehn {vor} neun.', en: ['It is ten [to|before|of] nine.', 'It is eight fifty.'], wrong: ['nach', 'um'] },
      { de: 'Ich habe drei Geschwister.', en: 'I have three [siblings|brothers and sisters].' },
      { de: 'Mein Bruder ist {zwölf}.', en: 'My brother is twelve[| years old].', wrong: ['zwanzig', 'zwei'] },
      { de: 'Heute ist der erste Mai.', en: ['Today is the first of May.', 'Today is May [first|the first].', 'It is the first of May today.'] },
      { de: 'Wie spät ist es?', en: ['What time is it?', 'What is the time?'] },
      { de: 'Es ist {Viertel} vor zwölf.', en: ['It is [a quarter|quarter] [to|before|of] twelve.', 'It is eleven forty-five.', 'It is eleven forty five.'], wrong: ['Hälfte', 'halb'] },
    ],
    chats: [
      { prompt: { de: 'Wie spät ist es?', en: 'What time is it?' }, reply: 'Es ist Viertel nach zwei.', replyEn: "It's quarter past two.", wrong: ['Es ist Viertel um zwei.', 'Es ist Viertel halb zwei.'] },
      { prompt: { de: 'Wie alt ist deine Schwester?', en: 'How old is your sister?' }, reply: 'Sie ist sechzehn Jahre alt.', replyEn: 'She is sixteen years old.', wrong: ['Sie hat sechzehn Jahre alt.', 'Sie ist sechzehn Jahren alt.'] },
    ],
    reading: [
      { text: 'Der Bus Nummer zwölf fährt alle zwanzig Minuten. Der erste Bus fährt um halb sechs, der letzte um Mitternacht.', question: 'How often does bus number twelve run?', options: ['Every twenty minutes', 'Every twelve minutes', 'Every hour'], answer: 0 },
    ],
  },

  'A1.34': {
    tip: [
      'To show who something belongs to, add **-s** to a name — with **no apostrophe**:',
      '- **Karls** Freunde — Karl\'s friends',
      '- **Annas** Auto — Anna\'s car',
      'Names ending in -s, -ß, -x or -z get only an apostrophe: Thomas\' Fahrrad.',
      'In speech, **von** + dative is also common: die Freunde **von Karl**.',
    ],
    sentences: [
      { de: '{Karls} Freunde kommen heute.', en: "Karl's friends [are coming|come] today.", wrong: ['Karl', 'Karlen'] },
      { de: 'Das ist {Annas} Auto.', en: "[That|This|It] is Anna's car.", wrong: ['Anna', 'Annen'] },
      { de: '{Peters} Schwester wohnt in Rom.', en: "Peter's sister lives in Rome.", wrong: ['Peter', 'Petern'] },
      { de: 'Wo ist {Marias} Tasche?', en: "Where is Maria's bag?", wrong: ['Maria', 'Marien'] },
      { de: '{Deutschlands} Hauptstadt ist Berlin.', en: ["Germany's capital is Berlin.", 'The capital of Germany is Berlin.'], wrong: ['Deutschland', 'Deutschlandes'] },
      { de: 'Die Nummer des Wagens ist falsch.', en: ['The [number|registration number] of the car is wrong.', "The car's [number|registration number] is wrong."] },
      { de: '{Omas} Kuchen ist der beste.', en: "[Grandma's|Granny's|Grandmother's|Gran's] cake is the best.", wrong: ['Oma', 'Omen'] },
      { de: ['Die Freunde von Karl kommen heute.', 'Karls Freunde kommen heute.'], en: ["Karl's friends [are coming|come] today.", "The friends of Karl[|'s] [are coming|come] today."] },
      { de: 'Kennst du {Lisas} Bruder?', en: "Do you know Lisa's brother?", wrong: ['Lisa', 'Lisen'] },
      { de: '{Pauls} Wohnung ist sehr groß.', en: "Paul's [apartment|flat] is very [big|large].", wrong: ['Paul', 'Paulen'] },
    ],
    chats: [
      { prompt: { de: 'Wessen Jacke ist das?', en: 'Whose jacket is that?' }, reply: 'Das ist Saras Jacke.', replyEn: "That is Sara's jacket.", wrong: ['Das ist Sara Jacke.', 'Das ist Saren Jacke.'] },
      { prompt: { de: 'Wer ist Michael?', en: 'Who is Michael?' }, reply: 'Er ist Julias Bruder.', replyEn: "He is Julia's brother.", wrong: ['Er ist Julia Bruder.', 'Er ist Julian Bruder.'] },
    ],
    reading: [
      { text: 'Heute ist Ninas Geburtstag. Ninas Eltern machen eine Party im Garten. Ninas beste Freundin bringt einen Kuchen mit.', question: 'Who brings a cake?', options: ["Nina's best friend", "Nina's parents", 'Nina'], answer: 0 },
    ],
  },

  'A1.35': {
    tip: [
      'German builds new words from old ones:',
      '- **-in** makes the female form: Lehrer → Lehrer**in**, Kollege → Kolleg**in**',
      '- **-ung** turns verbs into nouns (always die): wohnen → die Wohn**ung**, lösen → die Lös**ung**',
      '- **-er** makes a person: arbeiten → der Arbeit**er**, teilnehmen → der Teilnehm**er**',
      '- **compounds**: the last word gives the gender — die Reise + der Führer = **der** Reiseführer',
      '- **un-** (not), **-los** (without), **-bar** (can be done): **un**bekannt, arbeits**los**, erreich**bar**',
    ],
    sentences: [
      { de: 'Meine {Kollegin} heißt Frau Braun.', en: ['My [colleague|coworker|co-worker] is called [Ms|Mrs|Miss] Braun.', "My [colleague's|coworker's|co-worker's] name is [Ms|Mrs|Miss] Braun."], wrong: ['Kollege', 'Kollegen'] },
      { de: 'Die {Wohnung} ist neu.', en: 'The [apartment|flat] is new.', wrong: ['Wohnen', 'Wohnheit'] },
      { de: 'Seine Frau ist {Lehrerin}.', en: 'His wife is a teacher.', wrong: ['Lehrer', 'Lehrerinnen'] },
      { de: 'Wir suchen einen {Reiseführer}.', en: 'We are looking for a [guidebook|travel guide|tour guide|guide].', wrong: ['Reisenführer', 'Reiseführung'] },
      { de: 'Dieser Sänger ist {unbekannt}.', en: 'This singer is unknown.', wrong: ['nichtbekannt', 'bekanntlos'] },
      { de: 'Mein Bruder ist {arbeitslos}.', en: 'My brother is [unemployed|out of work|jobless].', wrong: ['unarbeit', 'arbeitbar'] },
      { de: 'Ich bin morgen {erreichbar}.', en: ['I [am|will be] [reachable|available] tomorrow.', 'You can reach me tomorrow.'], wrong: ['erreichlos', 'unerreich'] },
      { de: 'Ich brauche ein {Passfoto}.', en: 'I need a passport [photo|picture|photograph].', wrong: ['Fotopass', 'Passesfoto'] },
      { de: 'Die {Lösung} ist einfach.', en: 'The solution is [simple|easy].', wrong: ['Lösen', 'Löseung'] },
      { de: 'Der Himmel ist {hellblau}.', en: 'The sky is light blue.', wrong: ['blauhell', 'hellblaue'] },
      { de: 'Viele {Teilnehmer} sind krank.', en: 'Many participants are [sick|ill].', wrong: ['Teilnehmen', 'Teilnehmung'] },
    ],
    chats: [
      { prompt: { de: 'Was ist deine Schwester von Beruf?', en: 'What does your sister do for a living?' }, reply: 'Sie ist Ärztin.', replyEn: 'She is a doctor.', wrong: ['Sie ist Arztin.', 'Sie ist Ärzterin.'] },
      { prompt: { de: 'Hast du eine Wohnung gefunden?', en: 'Have you found a flat?' }, reply: 'Ja, und sie ist sehr schön.', replyEn: "Yes, and it's very nice.", wrong: ['Ja, und er ist sehr schön.', 'Ja, und sie sind sehr schön.'] },
    ],
    reading: [
      { text: 'Unsere Reisegruppe hat zwanzig Teilnehmer. Die Reiseleiterin heißt Frau Schulz. Sie ist sehr freundlich und kennt die Stadt gut.', question: 'Who is Frau Schulz?', options: ['The tour guide', 'A participant', 'The bus driver'], answer: 0 },
    ],
  },
};
