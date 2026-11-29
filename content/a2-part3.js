// A2 grammar content, units A2.23–A2.33. Format: see content/README.md

export default {
  'A2.23': {
    tip: [
      'A **relative clause** describes a noun. It starts with a relative pronoun and the verb goes to the **end**.',
      'The pronoun takes its **gender** from the noun and its **case** from its job in the relative clause:',
      '- Nominative: der Mann, **der** neben mir wohnt — die Frau, **die** dort steht — das Kind, **das** spielt — die Leute, **die** hier wohnen',
      '- Accusative (only masculine changes): der Tisch, **den** wir gekauft haben',
      'Always put commas around a relative clause. English can drop "that"; German cannot drop the pronoun.',
    ],
    sentences: [
      { de: 'Der Tisch, {den} wir gekauft haben, war kaputt.', en: 'The table [that|which|] we [bought|have bought] was broken.', wrong: ['der', 'dem'] },
      { de: 'Das ist der Mann, {der} neben mir wohnt.', en: '[That|This] is the man [who|that] lives next to me.', wrong: ['den', 'dem'] },
      { de: 'Die Frau, {die} dort steht, ist meine Lehrerin.', en: ['The woman [who|that] is standing [there|over there] is my teacher.', 'The woman standing [there|over there] is my teacher.'], wrong: ['der', 'den'] },
      { de: 'Das Buch, {das} ich lese, ist spannend.', en: 'The book [that|which|] I am reading is [exciting|thrilling|gripping].', wrong: ['den', 'die'] },
      { de: 'Nimmst du die Bücher, {die} auf dem Tisch liegen?', en: ['Are you taking the books [that|which] are [lying|] on the table?', 'Will you take the books [that|which] are on the table?'], wrong: ['das', 'den'] },
      { de: 'Wie heißt der Film, {den} du gestern gesehen hast?', en: ['What is the [film|movie] called [that|which|] you saw yesterday?', 'What is the name of the [film|movie] [that|which|] you saw yesterday?'], wrong: ['der', 'dem'] },
      { de: 'Das ist das Auto, {das} mein Vater fährt.', en: '[That|This] is the car [that|which|] my father drives.', wrong: ['den', 'der'] },
      { de: 'Ich habe einen Freund, {der} in Spanien lebt.', en: 'I have a friend [who|that] lives in Spain.', wrong: ['den', 'das'] },
      { de: 'Die Stadt, {die} ich am meisten mag, ist Wien.', en: 'The city [that|which|] I like [the most|most|best] is Vienna.', wrong: ['der', 'das'] },
      { de: 'Kennst du die Leute, {die} hier wohnen?', en: 'Do you know the people [who|that] live here?', wrong: ['der', 'den'] },
      { de: 'Der Kuchen, {den} meine Oma backt, schmeckt super.', en: 'The cake [that|which|] my [grandma|grandmother] bakes tastes [great|amazing|fantastic|delicious].', wrong: ['der', 'dem'] },
    ],
    chats: [
      { prompt: { de: 'Welcher Pullover gehört dir?', en: 'Which sweater is yours?' }, reply: 'Der Pullover, der auf dem Stuhl liegt.', replyEn: "The sweater that's lying on the chair.", wrong: ['Der Pullover, den auf dem Stuhl liegt.', 'Der Pullover, der liegt auf dem Stuhl.'] },
      { prompt: { de: 'Wer ist das?', en: 'Who is that?' }, reply: 'Das ist die Frau, die ich im Urlaub kennengelernt habe.', replyEn: "That's the woman I met on holiday.", wrong: ['Das ist die Frau, der ich im Urlaub kennengelernt habe.', 'Das ist die Frau, die ich habe im Urlaub kennengelernt.'] },
    ],
    reading: [
      { text: 'Das ist Herr Koch, der seit dreißig Jahren in unserer Straße wohnt. Er hat einen Hund, den alle Kinder lieben. Der Garten, den er jeden Tag pflegt, ist der schönste in der Straße.', question: "Who loves Herr Koch's dog?", options: ['All the children', 'His neighbours', 'Only his wife'], answer: 0 },
    ],
  },

  'A2.24': {
    tip: [
      'In everyday German you can report what someone said with the normal **indicative**:',
      '- **without dass**: normal word order — Er sagt, er **kommt** später.',
      '- **with dass**: verb at the end — Er sagt, dass er später **kommt**.',
      'Change the pronouns as in English: „Ich bin krank.“ → Tom sagt, **er** ist krank.',
      'News and formal texts use Konjunktiv I instead (B2.05).',
    ],
    sentences: [
      { de: 'Er sagt, er {kommt} später.', en: 'He says [that|] he [is coming|will come|comes] later.', wrong: ['kommst', 'kommen'] },
      { de: 'Anna sagt, sie {hat} keine Zeit.', en: 'Anna says [that|] she [has no|does not have] time.', wrong: ['hast', 'haben'] },
      { de: 'Tom hat gesagt, er {ist} krank.', en: ['Tom said [that|] he [is|was] [sick|ill].', 'Tom has said [that|] he is [sick|ill].'], wrong: ['bist', 'sind'] },
      { de: 'Meine Mutter sagt, ich {soll} mehr schlafen.', en: ['My mother says [that|] I should sleep more.', 'My mother says [that|] I am supposed to sleep more.', 'My mother tells me to sleep more.'], wrong: ['sollst', 'sollen'] },
      { de: 'Der Lehrer sagt, wir {müssen} mehr lernen.', en: 'The teacher says [that|] we [have to|must|need to] [study|learn] more.', wrong: ['müsst', 'muss'] },
      { de: 'Paul schreibt, er {wohnt} jetzt in Köln.', en: 'Paul writes [that|] he [now lives in Cologne|lives in Cologne now].', wrong: ['wohnst', 'wohnen'] },
      { de: 'Die Nachbarn sagen, das Konzert {war} toll.', en: 'The [neighbours|neighbors] say [that|] the concert was [great|fantastic|amazing].', wrong: ['waren', 'warst'] },
      { de: 'Im Radio sagen sie, es {wird} morgen regnen.', en: ['On the radio they say [that|] it [will rain|is going to rain] tomorrow.', 'They say on the radio [that|] it [will rain|is going to rain] tomorrow.'], wrong: ['werden', 'wirst'] },
      { de: 'Lisa sagt, dass sie heute {arbeiten muss}.', en: 'Lisa says [that|] she has to work today.', wrong: ['muss arbeiten', 'arbeitet muss'] },
      { de: 'Er hat erzählt, er {hat} eine neue Freundin.', en: ['He [said|told me|told us] [that|] he has a new girlfriend.', 'He mentioned [that|] he has a new girlfriend.'], wrong: ['hast', 'haben'] },
    ],
    chats: [
      { prompt: { de: 'Was hat der Arzt gesagt?', en: 'What did the doctor say?' }, reply: 'Er hat gesagt, ich soll im Bett bleiben.', replyEn: 'He said I should stay in bed.', wrong: ['Er hat gesagt, ich sollst im Bett bleiben.', 'Er hat gesagt, soll ich im Bett bleiben.'] },
      { prompt: { de: 'Kommt Maria zur Party?', en: 'Is Maria coming to the party?' }, reply: 'Sie sagt, sie kommt etwas später.', replyEn: "She says she's coming a bit later.", wrong: ['Sie sagt, sie kommen etwas später.', 'Sie sagt, kommt sie etwas später.'] },
    ],
    reading: [
      { text: 'Mein Bruder hat angerufen. Er sagt, er hat eine neue Stelle in München. Er sagt auch, die Wohnungen dort sind sehr teuer.', question: 'What does the brother say about flats in Munich?', options: ['They are very expensive', 'They are cheap', 'There are many'], answer: 0 },
    ],
  },

  'A2.25': {
    tip: [
      '**welcher?** (which?) chooses from a known group. It takes the same endings as der/die/das:',
      '- **welcher** Bus (der), **welche** Farbe (die), **welches** Buch (das), **welche** Schuhe (plural)',
      '- accusative masculine: **welchen** Film; dative: mit **welchem** Zug, in **welcher** Straße',
      '**was für ein?** (what kind of?) asks about the type. ein takes its normal endings: Was für **einen** Hund habt ihr? Plural and uncountable nouns have no ein: Was für Musik hörst du?',
    ],
    sentences: [
      { de: '{Welches} Buch kaufst du?', en: ['Which book are you buying?', 'Which book [do you buy|will you buy]?'], wrong: ['Welcher', 'Welchen'] },
      { de: '{Welcher} Bus fährt zum Bahnhof?', en: 'Which bus goes to the [train station|station]?', wrong: ['Welchen', 'Welches'] },
      { de: '{Welchen} Film meinst du?', en: 'Which [film|movie] do you mean?', wrong: ['Welcher', 'Welches'] },
      { de: 'Mit {welchem} Zug fährst du?', en: ['Which train are you [taking|going on|travelling on|traveling on]?', 'Which train do you take?'], wrong: ['welchen', 'welcher'] },
      { de: 'Was für {ein} Auto hast du?', en: ['What kind of car do you have?', 'What [sort|type] of car do you have?', 'What car do you have?'], wrong: ['einen', 'eine'] },
      { de: 'Was für {einen} Hund habt ihr?', en: ['What kind of dog do you [all|guys|] have?', 'What [sort|type] of dog do you [all|guys|] have?'], wrong: ['ein', 'eine'] },
      { de: '{Welche} Farbe magst du am liebsten?', en: '[Which|What] [colour|color] do you like best?', wrong: ['Welcher', 'Welches'] },
      { de: 'In {welcher} Straße wohnst du?', en: ['[Which|What] street do you live [on|in]?', 'In which street do you live?'], wrong: ['welche', 'welchem'] },
      { de: 'Was für Musik hörst du gern?', en: ['What kind of music do you like [listening to|to listen to]?', 'What [sort|type] of music do you like [listening to|to listen to]?', 'What music do you like?'] },
      { de: '{Welche} Schuhe gefallen dir?', en: 'Which shoes do you like?', wrong: ['Welcher', 'Welches'] },
    ],
    chats: [
      { prompt: { de: 'Was für ein Handy hast du?', en: 'What kind of mobile phone do you have?' }, reply: 'Ich habe ein ganz altes Handy.', replyEn: 'I have a really old phone.', wrong: ['Ich habe einen ganz altes Handy.', 'Ich habe ein ganz alter Handy.'] },
      { prompt: { de: 'Welchen Kuchen möchtest du?', en: 'Which cake would you like?' }, reply: 'Den Schokoladenkuchen, bitte.', replyEn: 'The chocolate cake, please.', wrong: ['Der Schokoladenkuchen, bitte.', 'Dem Schokoladenkuchen, bitte.'] },
    ],
    reading: [
      { text: 'Im Restaurant fragt der Kellner: „Welchen Wein möchten Sie?“ Herr Braun antwortet: „Was für Weine haben Sie denn?“ Der Kellner zeigt ihm die Karte.', question: 'What does the waiter show Herr Braun?', options: ['The menu', 'The kitchen', 'A bottle of wine'], answer: 0 },
    ],
  },

  'A2.26': {
    tip: [
      'Words for "every / all / someone / no one":',
      '- **jeder / jede / jedes** (every, each) — singular, endings like der/die/das: **jeden** Tag, **jede** Woche',
      '- **alle** (all, everyone) — plural: **Alle** Kinder spielen. **Alle** sind da.',
      '- **jemand** (someone) / **niemand** (no one) — accusative jemand**en** / niemand**en**, dative jemand**em** / niemand**em**',
      '- **einer** (one of them) / **keiner** (none, no one)',
    ],
    sentences: [
      { de: '{Jeder} Schüler hat ein Buch.', en: '[Every|Each] [student|pupil] has a book.', wrong: ['Jede', 'Alle'] },
      { de: '{Alle} Kinder spielen im Garten.', en: 'All[| the] [children|kids] [are playing|play] in the garden.', wrong: ['Jedes', 'Jeder'] },
      { de: 'Hat {jemand} meine Schlüssel gesehen?', en: ['Has [anyone|anybody|someone|somebody] seen my keys?', 'Did [anyone|anybody|someone|somebody] see my keys?'], wrong: ['jemanden', 'jemandem'] },
      { de: 'Hier ist {niemand}.', en: ['[Nobody|No one] is here.', 'There is [nobody|no one] here.'], wrong: ['niemanden', 'niemandem'] },
      { de: ['Ich gehe {jeden} Tag spazieren.', 'Jeden Tag gehe ich spazieren.'], en: ['I go for a walk every day.', 'Every day I go for a walk.'], wrong: ['jeder', 'jedes'] },
      { de: '{Einer} von uns muss gehen.', en: 'One of us [has to|must|needs to] [go|leave].', wrong: ['Einen', 'Einem'] },
      { de: '{Keiner} hat mich angerufen.', en: ['[Nobody|No one] [called|phoned|rang] me.', '[Nobody|No one] has called me.'], wrong: ['Keinen', 'Keinem'] },
      { de: 'Wir sehen uns {jede} Woche.', en: 'We see each other every week.', wrong: ['jeder', 'jeden'] },
      { de: 'Ich kenne hier {niemanden}.', en: ['I do not know anyone here.', 'I know [nobody|no one] here.'], wrong: ['niemandem', 'keinem'] },
      { de: '{Alle} sind schon da.', en: ['[Everyone|Everybody] is already [here|there].', '[Everyone|Everybody] is [here|there] already.'], wrong: ['Jeder', 'Jede'] },
      { de: 'Kann mir {jemand} helfen?', en: 'Can [someone|somebody|anyone|anybody] help me?', wrong: ['jemanden', 'jemandem'] },
    ],
    chats: [
      { prompt: { de: 'Ist jemand zu Hause?', en: 'Is anybody home?' }, reply: 'Nein, es ist niemand da.', replyEn: 'No, nobody is there.', wrong: ['Nein, es ist jemanden da.', 'Nein, es ist niemandem da.'] },
      { prompt: { de: 'Wie oft trainierst du?', en: 'How often do you train?' }, reply: 'Ich trainiere jeden Morgen.', replyEn: 'I train every morning.', wrong: ['Ich trainiere jeder Morgen.', 'Ich trainiere jedes Morgen.'] },
    ],
    reading: [
      { text: 'Auf der Party waren alle meine Freunde. Jeder hat etwas zu essen mitgebracht. Niemand wollte nach Hause gehen, deshalb haben wir bis drei Uhr gefeiert.', question: 'What did everyone bring?', options: ['Something to eat', 'Something to drink', 'Presents'], answer: 0 },
    ],
  },

  'A2.27': {
    tip: [
      '**Possessive pronouns** stand alone instead of a noun (mine, yours…). They take the ending of the missing article:',
      '- der Stift → das ist **meiner**; die Tasche → das ist **meine**; das Auto → das ist **meins**; plural → das sind **meine**',
      '- the same for **deiner**, **seiner**, **ihrer**, **unserer**, **eurer**, **Ihrer**',
      'Neuter -es is usually shortened in speech: mein**s**, dein**s** (also mein**es**, unser**es**).',
    ],
    sentences: [
      { de: 'Wem gehört die Tasche? – Das ist {meine}.', en: ['Who does the bag belong to? – [It|That|This] is mine.', 'Whose bag is [this|that|it]? – [It|That|This] is mine.'], wrong: ['mein', 'meiner'] },
      { de: 'Ist das dein Stift? – Ja, das ist {meiner}.', en: 'Is [that|this] your pen? – Yes[|,] [that|this|it] is mine.', wrong: ['mein', 'meins'] },
      { de: 'Mein Auto ist alt, {deins} ist neu.', en: 'My car is old[|,] yours is new.', wrong: ['dein', 'deiner'] },
      { de: 'Das ist nicht mein Schlüssel, das ist {seiner}.', en: '[That|This] is not my key[|,] [that|this|it] is his.', wrong: ['sein', 'seins'] },
      { de: 'Unser Haus ist kleiner als {eures}.', en: 'Our house is smaller than yours.', wrong: ['euer', 'eurer'] },
      { de: 'Ist das Ihr Mantel? – Nein, {meiner} ist schwarz.', en: 'Is [that|this] your coat? – No[|,] mine is black.', wrong: ['mein', 'meine'] },
      { de: 'Meine Eltern wohnen in Bonn. Wo wohnen {deine}?', en: 'My parents live in Bonn. Where do yours live?', wrong: ['dein', 'deiner'] },
      { de: 'Ich habe mein Handy vergessen. Kann ich {deins} benutzen?', en: 'I [forgot|have forgotten] my [phone|mobile]. Can I use yours?', wrong: ['dein', 'deinen'] },
      { de: 'Das ist nicht ihr Buch, das ist {unseres}.', en: '[That|This] is not [her|their] book[|,] [that|this|it] is ours.', wrong: ['unser', 'unserer'] },
      { de: 'Meine Jacke ist blau. Welche Farbe hat {deine}?', en: 'My jacket is blue. What [colour|color] is yours?', wrong: ['dein', 'deiner'] },
    ],
    chats: [
      { prompt: { de: 'Ist das dein Fahrrad?', en: 'Is that your bike?' }, reply: 'Nein, meins ist rot.', replyEn: 'No, mine is red.', wrong: ['Nein, mein ist rot.', 'Nein, meiner ist rot.'] },
      { prompt: { de: 'Wessen Koffer ist das?', en: 'Whose suitcase is that?' }, reply: 'Das ist seiner.', replyEn: "That's his.", wrong: ['Das ist sein.', 'Das ist seins.'] },
    ],
    reading: [
      { text: 'Nach dem Sport liegen zwei Taschen in der Umkleide. „Ist das deine?“, fragt Max. „Nein, meine ist blau“, sagt Tim. „Dann ist das bestimmt die Tasche von Lukas.“', question: "What colour is Tim's bag?", options: ['Blue', 'Black', 'Red'], answer: 0 },
    ],
  },

  'A2.28': {
    tip: [
      'Polite requests use **Konjunktiv II** forms:',
      '- **hätte gern** (would like): Ich **hätte gern** ein Brot.',
      '- **könnte** (could): **Könnten** Sie mir helfen? **Könntest** du …?',
      '- **würde** (would): **Würden** Sie das Fenster öffnen?',
      'Forms: ich hätte, du hättest, er hätte, wir hätten, ihr hättet, sie/Sie hätten — the same pattern for könnte and würde.',
    ],
    sentences: [
      { de: 'Ich {hätte} gern ein Brot, bitte.', en: 'I would like [a loaf of bread|some bread|a bread][|,] please.', wrong: ['hättest', 'hätten'] },
      { de: '{Könnten} Sie mir bitte helfen?', en: ['Could you please help me?', 'Could you help me[|,] please?'], wrong: ['Könntest', 'Könntet'] },
      { de: '{Würden} Sie das Fenster öffnen?', en: 'Would you [|please] open the window?', wrong: ['Würdest', 'Wurden'] },
      { de: '{Könntest} du mir das Salz geben?', en: 'Could you [give|pass] me the salt?', wrong: ['Könntet', 'Könnten'] },
      { de: 'Wir {hätten} gern zwei Kaffee.', en: 'We would like two [coffees|coffee].', wrong: ['hättet', 'hättest'] },
      { de: '{Hätten} Sie einen Moment Zeit?', en: ['[Do|Would] you have a [moment|minute]?', 'Have you got a [moment|minute]?'], wrong: ['Hättest', 'Hättet'] },
      { de: 'Ich {würde} gern mit Herrn Schmidt sprechen.', en: 'I would like to [speak|talk] [to|with] Mr Schmidt.', wrong: ['wurde', 'würdest'] },
      { de: '{Könnten} wir morgen telefonieren?', en: ['Could we [talk|speak] on the phone tomorrow?', 'Could we [phone|call] tomorrow?'], wrong: ['Könntet', 'Könntest'] },
      { de: '{Würdest} du bitte leiser sprechen?', en: ['Would you please [speak|talk] more quietly?', 'Could you please [speak|talk] more quietly?'], wrong: ['Würdet', 'Würden'] },
      { de: 'Ich {hätte} gern die Rechnung.', en: ['I would like the [bill|check].', 'Could I have the [bill|check]?'], wrong: ['hättest', 'hätten'] },
    ],
    chats: [
      { prompt: { de: 'Was darf es sein?', en: 'What can I get you?' }, reply: 'Ich hätte gern ein Stück Apfelkuchen.', replyEn: "I'd like a piece of apple cake.", wrong: ['Ich hättest gern ein Stück Apfelkuchen.', 'Ich hätte gern einen Stück Apfelkuchen.'] },
      { prompt: { de: 'Könnten Sie mir sagen, wo der Bahnhof ist?', en: 'Could you tell me where the station is?' }, reply: 'Natürlich, gehen Sie hier geradeaus.', replyEn: 'Of course, go straight ahead here.', wrong: ['Natürlich, gehst Sie hier geradeaus.', 'Natürlich, gehen Sie hier geradeaus gehen.'] },
    ],
    reading: [
      { text: 'Im Café sagt Frau Nowak: „Ich hätte gern einen Tee mit Zitrone. Und könnten Sie mir bitte auch ein Glas Wasser bringen?“', question: 'What does Frau Nowak want in her tea?', options: ['Lemon', 'Milk', 'Sugar'], answer: 0 },
    ],
  },

  'A2.29': {
    tip: [
      'Some verbs combine with a second infinitive **without zu**, like modal verbs:',
      '- **gehen**: Wir gehen heute **essen**. Sie geht **joggen**.',
      '- **bleiben**: Ich bleibe im Bett **liegen**.',
      '- **sehen / hören**: Ich höre die Kinder **singen**.',
      '- **lernen**: Ich lerne Auto **fahren**.',
      'The infinitive goes to the end, like after a modal verb.',
    ],
    sentences: [
      { de: 'Wir gehen heute Abend {essen}.', en: ['We are going out to eat [this evening|tonight].', 'We [are going|will go] out for dinner [this evening|tonight].'], wrong: ['zu essen', 'isst'] },
      { de: ['Sie geht jeden Morgen {joggen}.', 'Jeden Morgen geht sie joggen.'], en: ['She goes jogging every morning.', 'Every morning she goes jogging.'], wrong: ['zu joggen', 'joggt'] },
      { de: 'Ich bleibe heute im Bett {liegen}.', en: ['I am staying in bed today.', 'I am going to stay in bed today.'], wrong: ['zu liegen', 'liege'] },
      { de: 'Ich höre die Kinder {singen}.', en: 'I [hear|can hear] the [children|kids] [singing|sing].', wrong: ['zu singen', 'singt'] },
      { de: 'Wir lernen {schwimmen}.', en: ['We [are learning|learn] to swim.', 'We [are learning|learn] how to swim.'], wrong: ['schwimmt', 'geschwommen'] },
      { de: 'Er sieht seinen Freund {kommen}.', en: 'He [sees|can see] his friend [coming|come].', wrong: ['zu kommen', 'kommt'] },
      { de: 'Gehst du mit mir {einkaufen}?', en: ['Will you go shopping with me?', 'Are you going shopping with me?', 'Do you want to go shopping with me?'], wrong: ['zu einkaufen', 'einzukaufen'] },
      { de: 'Sie geht um zehn Uhr {schlafen}.', en: 'She goes to [bed|sleep] at ten[| o\'clock].', wrong: ['zu schlafen', 'schläft'] },
      { de: 'Kommst du mit {tanzen}?', en: ['Are you coming dancing[| with us| with me]?', 'Do you want to come dancing?'], wrong: ['zu tanzen', 'tanzt'] },
      { de: 'Ich lerne gerade Auto {fahren}.', en: ['I am learning to drive[| right now| at the moment].', 'I am learning how to drive.'], wrong: ['zu fahren', 'fahre'] },
    ],
    chats: [
      { prompt: { de: 'Was machst du am Samstag?', en: 'What are you doing on Saturday?' }, reply: 'Ich gehe mit Freunden schwimmen.', replyEn: "I'm going swimming with friends.", wrong: ['Ich gehe mit Freunden zu schwimmen.', 'Ich gehe mit Freunden schwimme.'] },
      { prompt: { de: 'Kannst du Ski fahren?', en: 'Can you ski?' }, reply: 'Nein, aber ich lerne es gerade.', replyEn: "No, but I'm learning right now.", wrong: ['Nein, aber ich lerne es zu gerade.', 'Nein, aber ich lernen es gerade.'] },
    ],
    reading: [
      { text: 'Am Wochenende geht Familie Schulz oft wandern. Die Kinder lernen gerade Fahrrad fahren, deshalb fahren sie manchmal auch zusammen Rad.', question: 'What are the children learning?', options: ['To ride a bike', 'To swim', 'To hike'], answer: 0 },
    ],
  },

  'A2.30': {
    tip: [
      'Many verbs need a fixed preposition. Learn them together:',
      '- warten **auf** + Akk (wait for) — denken **an** + Akk (think of)',
      '- sprechen **über** + Akk (talk about) — sich interessieren **für** + Akk (be interested in)',
      '- Angst haben **vor** + Dat (be afraid of) — träumen **von** + Dat (dream of)',
      '- sich freuen **auf** + Akk (look forward to) / **über** + Akk (be happy about)',
      'The English preposition is often different — "wait **for**" is warten **auf**, not für.',
    ],
    sentences: [
      { de: 'Ich warte {auf} den Bus.', en: 'I am waiting for the bus.', wrong: ['für', 'an'] },
      { de: 'Er denkt oft {an} seine Familie.', en: ['He often thinks [of|about] his family.', 'He thinks [of|about] his family often.'], wrong: ['auf', 'für'] },
      { de: 'Wir sprechen {über} das Wetter.', en: 'We [are talking|talk|are speaking] about the weather.', wrong: ['an', 'auf'] },
      { de: 'Sie interessiert sich {für} Musik.', en: 'She is interested in music.', wrong: ['an', 'über'] },
      { de: 'Hast du Angst {vor} Hunden?', en: 'Are you [afraid|scared] of dogs?', wrong: ['von', 'für'] },
      { de: 'Ich freue mich {auf} die Ferien.', en: 'I am looking forward to the [holidays|vacation].', wrong: ['an', 'für'] },
      { de: 'Er träumt {von} einem großen Haus.', en: 'He [dreams|is dreaming] [of|about] a big house.', wrong: ['an', 'auf'] },
      { de: 'Kannst du mir {bei} den Hausaufgaben helfen?', en: 'Can you help me with [the|my] homework?', wrong: ['für', 'an'] },
      { de: 'Wir fragen den Lehrer {nach} der Antwort.', en: 'We ask the teacher [for|about] the answer.', wrong: ['für', 'von'] },
      { de: 'Ich ärgere mich {über} den Lärm.', en: ['I am annoyed [about|by] the noise.', 'The noise annoys me.'], wrong: ['auf', 'an'] },
      { de: 'Sie telefoniert {mit} ihrer Mutter.', en: ['She [is talking|talks|is speaking|speaks] [on the phone|] with her mother.', 'She is on the phone with her mother.'], wrong: ['zu', 'an'] },
    ],
    chats: [
      { prompt: { de: 'Worauf wartest du?', en: 'What are you waiting for?' }, reply: 'Ich warte auf meinen Freund.', replyEn: "I'm waiting for my friend.", wrong: ['Ich warte für meinen Freund.', 'Ich warte an meinen Freund.'] },
      { prompt: { de: 'Wofür interessierst du dich?', en: 'What are you interested in?' }, reply: 'Ich interessiere mich für Geschichte.', replyEn: "I'm interested in history.", wrong: ['Ich interessiere mich an Geschichte.', 'Ich interessiere mich über Geschichte.'] },
    ],
    reading: [
      { text: 'Lukas freut sich schon auf den Sommer. Er träumt von einer Reise nach Kanada. Seine Freundin hat aber Angst vor Bären und möchte lieber nach Italien fahren.', question: 'Why does his girlfriend prefer Italy?', options: ['She is afraid of bears', 'She speaks Italian', 'It is cheaper'], answer: 0 },
    ],
  },

  'A2.31': {
    tip: [
      'The **passive** focuses on what happens, not who does it.',
      'Form: **werden** (position 2) + **past participle** (at the end):',
      '- Das Auto **wird repariert**. — The car is being repaired.',
      '- Hier **wird** Deutsch **gesprochen**. — German is spoken here.',
      'werden: ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie werden.',
    ],
    sentences: [
      { de: 'Das Auto {wird} repariert.', en: ['The car is being [repaired|fixed].', 'The car [is|gets] [repaired|fixed].'], wrong: ['werdet', 'wirst'] },
      { de: 'Hier {wird} Deutsch gesprochen.', en: 'German is spoken here.', wrong: ['werdet', 'wirst'] },
      { de: 'Die Briefe {werden} heute verschickt.', en: 'The letters [are being|are|will be] sent today.', wrong: ['wird', 'werdet'] },
      { de: 'Das Haus wird neu {gebaut}.', en: ['The house is being [rebuilt|newly built].', 'The house is being built [again|anew].'], wrong: ['baut', 'bauen'] },
      { de: 'Wann {wird} das Essen serviert?', en: ['When is [the food|dinner|the meal] [being served|served]?', 'When will [the food|dinner|the meal] be served?'], wrong: ['werden', 'wirst'] },
      { de: 'Die Kinder werden um acht Uhr {abgeholt}.', en: ['The [children|kids] are [being|] picked up at eight[| o\'clock].', 'The [children|kids] will be picked up at eight[| o\'clock].'], wrong: ['geabholt', 'abholen'] },
      { de: 'In Österreich {wird} viel Kaffee getrunken.', en: ['In Austria a lot of coffee is drunk.', 'A lot of coffee is drunk in Austria.', 'People drink a lot of coffee in Austria.'], wrong: ['werden', 'wirst'] },
      { de: 'Die Straße wird {gesperrt}.', en: ['The [road|street] is being closed.', 'The [road|street] [is|will be] closed.'], wrong: ['sperrt', 'gesperren'] },
      { de: 'Ich {werde} vom Bahnhof abgeholt.', en: ['I am [being|getting] picked up from the [train station|station].', 'I will be picked up from the [train station|station].'], wrong: ['wird', 'werden'] },
      { de: 'Die Fenster {werden} jeden Monat geputzt.', en: ['The windows are cleaned every month.', 'The windows get cleaned every month.'], wrong: ['wird', 'werdet'] },
    ],
    chats: [
      { prompt: { de: 'Warum fährst du mit dem Bus?', en: 'Why are you taking the bus?' }, reply: 'Mein Auto wird gerade repariert.', replyEn: 'My car is being repaired right now.', wrong: ['Mein Auto wird gerade reparieren.', 'Mein Auto werden gerade repariert.'] },
      { prompt: { de: 'Was wird hier gebaut?', en: 'What is being built here?' }, reply: 'Hier wird eine neue Schule gebaut.', replyEn: 'A new school is being built here.', wrong: ['Hier wird eine neue Schule bauen.', 'Hier werden eine neue Schule gebaut.'] },
    ],
    reading: [
      { text: 'In unserer Bäckerei wird das Brot jeden Morgen um vier Uhr gebacken. Um sieben Uhr wird der Laden geöffnet, und die ersten Kunden werden bedient.', question: 'When is the bread baked?', options: ['At four in the morning', 'At seven', 'In the evening'], answer: 0 },
    ],
  },

  'A2.32': {
    tip: [
      'On its own, **werden** means "to become / to get":',
      '- Es **wird** dunkel. — It is getting dark.',
      '- Er **wird** Arzt. — He is going to be a doctor.',
      'Present: ich werde, du **wirst**, er **wird**, wir werden, ihr werdet, sie werden.',
      'Past: **wurde**; perfect: **ist geworden** (with sein!).',
      'Do not confuse it with **würde** (would) — that is Konjunktiv II.',
    ],
    sentences: [
      { de: 'Er {wird} Arzt.', en: ['He is [becoming|going to be] a doctor.', 'He [will become|will be] a doctor.'], wrong: ['werdet', 'wirst'] },
      { de: 'Es {wird} dunkel.', en: ['It is getting dark.', 'It is becoming dark.'], wrong: ['werden', 'wirst'] },
      { de: 'Ich {werde} schnell müde.', en: ['I get tired quickly.', 'I tire quickly.'], wrong: ['wird', 'wirst'] },
      { de: 'Du {wirst} immer größer!', en: ['You are getting taller and taller!', 'You are getting bigger and bigger!', 'You keep getting [taller|bigger]!'], wrong: ['wird', 'werdet'] },
      { de: 'Sie ist Lehrerin {geworden}.', en: 'She [became|has become] a teacher.', wrong: ['gewordet', 'gewerden'] },
      { de: ['Im Herbst {werden} die Blätter gelb.', 'Die Blätter werden im Herbst gelb.'], en: ['In [the autumn|autumn|the fall|fall][|,] the leaves [turn|go|become] yellow.', 'The leaves [turn|go|become] yellow in [the autumn|autumn|the fall|fall].'], wrong: ['wird', 'werdet'] },
      { de: 'Was willst du später {werden}?', en: ['What do you want to be [later|when you grow up]?', 'What do you want to become later?'], wrong: ['wirst', 'wurde'] },
      { de: ['Das Wetter {wurde} plötzlich schlecht.', 'Plötzlich wurde das Wetter schlecht.'], en: ['The weather suddenly [got|turned|became] bad.', 'Suddenly the weather [got|turned|became] bad.'], wrong: ['würde', 'wurden'] },
      { de: 'Wir {werden} langsam alt.', en: ['We are slowly getting old.', 'We are getting old slowly.'], wrong: ['werdet', 'wird'] },
      { de: 'Mein Bruder wird morgen dreißig.', en: 'My brother [turns|is turning|will be|will turn] thirty tomorrow.' },
    ],
    chats: [
      { prompt: { de: 'Was möchtest du werden?', en: 'What would you like to be?' }, reply: 'Ich möchte Ingenieurin werden.', replyEn: "I'd like to be an engineer.", wrong: ['Ich möchte Ingenieurin wird.', 'Ich möchte Ingenieurin geworden.'] },
      { prompt: { de: 'Warum machst du das Licht an?', en: 'Why are you turning on the light?' }, reply: 'Es wird schon dunkel.', replyEn: "It's already getting dark.", wrong: ['Es werdet schon dunkel.', 'Es wirst schon dunkel.'] },
    ],
    reading: [
      { text: 'Im November werden die Tage kürzer und es wird früh dunkel. Viele Menschen werden dann müde und ein bisschen traurig. Im Frühling wird alles wieder besser.', question: 'What happens in November?', options: ['The days get shorter', 'Everything gets better', 'It gets warmer'], answer: 0 },
    ],
  },

  'A2.33': {
    tip: [
      'Three useful ways to build adjectives:',
      '- **un-** = not: möglich → **un**möglich, freundlich → **un**freundlich, wichtig → **un**wichtig',
      '- **-los** = without: Arbeit → arbeits**los**, Kosten → kosten**los** (free of charge), Sprache → sprach**los**',
      '- **-bar** = can be done: lösen → lös**bar**, trinken → trink**bar**, brauchen → brauch**bar** (and **un**brauch**bar**)',
    ],
    sentences: [
      { de: 'Das ist {unmöglich}!', en: '[That|This|It] is impossible!', wrong: ['nichtmöglich', 'möglichlos'] },
      { de: 'Die Aufgabe ist {lösbar}.', en: ['The [task|problem|exercise] is solvable.', 'The [task|problem|exercise] can be solved.'], wrong: ['löslos', 'unlösung'] },
      { de: 'Seit Mai ist er {arbeitslos}.', en: 'He has been [unemployed|out of work|jobless] since May.', wrong: ['unarbeit', 'arbeitbar'] },
      { de: 'Das Wasser ist {trinkbar}.', en: ['The water is [drinkable|safe to drink].', 'You can drink the water.'], wrong: ['trinklos', 'untrinken'] },
      { de: 'Sie ist sehr {unfreundlich}.', en: 'She is very [unfriendly|rude|impolite].', wrong: ['nichtfreundlich', 'freundlos'] },
      { de: 'Der Eintritt ist {kostenlos}.', en: ['Admission is free.', 'Entry is free.', 'The entrance is free.'], wrong: ['unkosten', 'kostenbar'] },
      { de: 'Das Problem ist {unwichtig}.', en: 'The problem is [unimportant|not important].', wrong: ['wichtiglos', 'nichtwichtig'] },
      { de: 'Das Handy ist {unbrauchbar}.', en: 'The [phone|mobile] is [useless|unusable].', wrong: ['brauchlos', 'unbrauchlos'] },
      { de: 'Er war {sprachlos}.', en: 'He was speechless.', wrong: ['unsprach', 'sprachbar'] },
      { de: ['Das Wetter ist heute {unglaublich} schön.', 'Heute ist das Wetter unglaublich schön.'], en: ['The weather is [incredibly|unbelievably] [beautiful|nice|lovely] today.', 'Today the weather is [incredibly|unbelievably] [beautiful|nice|lovely].'], wrong: ['glaublos', 'nichtglaublich'] },
      { de: 'Diese Regel ist mir {unklar}.', en: ['This rule is unclear to me.', 'I do not understand this rule.'], wrong: ['klarlos', 'nichtklar'] },
    ],
    chats: [
      { prompt: { de: 'Was kostet der Eintritt?', en: 'How much is admission?' }, reply: 'Nichts, der Eintritt ist kostenlos.', replyEn: 'Nothing, admission is free.', wrong: ['Nichts, der Eintritt ist unkostenlos.', 'Nichts, der Eintritt ist kostenbar.'] },
      { prompt: { de: 'Kann man das Problem lösen?', en: 'Can the problem be solved?' }, reply: 'Ja, es ist lösbar.', replyEn: "Yes, it's solvable.", wrong: ['Ja, es ist löslos.', 'Ja, es ist unlösbar.'] },
    ],
    reading: [
      { text: 'Das neue Museum ist für Kinder kostenlos. Leider ist es mit dem Auto schwer erreichbar, aber mit dem Bus ist es kein Problem.', question: 'How is the museum best reached?', options: ['By bus', 'By car', 'On foot'], answer: 0 },
    ],
  },
};
