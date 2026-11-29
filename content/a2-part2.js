// A2 grammar content, units A2.12–A2.22. Format: see content/README.md

export default {
  'A2.12': {
    tip: [
      'After **der / die / das** (and dieser, welcher, jeder) the adjective ending is simple:',
      '- **-e** in the nominative singular (der neu**e** Lehrer, die alt**e** Frau, das klein**e** Kind) and for feminine/neuter accusative',
      '- **-en** everywhere else: masculine accusative (den rot**en** Pullover), all datives (dem groß**en** Haus) and all plurals (die schön**en** Blumen)',
      'The article already shows the case, so the adjective only needs a weak ending.',
    ],
    sentences: [
      { de: 'Der {neue} Lehrer ist nett.', en: 'The new teacher is nice.', wrong: ['neuen', 'neuer'] },
      { de: 'Ich kaufe den {roten} Pullover.', en: 'I [am buying|buy|will buy|am going to buy] the red [sweater|jumper|pullover].', wrong: ['rote', 'roter'] },
      { de: 'Die {alte} Frau wohnt allein.', en: 'The old woman lives alone.', wrong: ['alten', 'alter'] },
      { de: 'Das {kleine} Kind schläft.', en: 'The [little|small] child [is sleeping|sleeps].', wrong: ['kleinen', 'kleines'] },
      { de: 'Wir wohnen in dem {großen} Haus.', en: 'We live in the [big|large] house.', wrong: ['große', 'großes'] },
      { de: 'Die {schönen} Blumen sind für dich.', en: 'The [beautiful|lovely|pretty] flowers are for you.', wrong: ['schöne', 'schöner'] },
      { de: 'Kennst du die {neue} Kollegin?', en: 'Do you know the new colleague?', wrong: ['neuen', 'neuer'] },
      { de: 'Ich fahre mit dem {schnellen} Zug.', en: ['I [am taking|take] the fast train.', 'I [go|am going|travel] on the fast train.'], wrong: ['schnelle', 'schneller'] },
      { de: 'Er trinkt den {heißen} Tee.', en: 'He [is drinking|drinks] the hot tea.', wrong: ['heiße', 'heißer'] },
      { de: 'Das Buch liegt auf dem {alten} Tisch.', en: 'The book [is|lies|is lying] on the old table.', wrong: ['alte', 'alter'] },
      { de: 'Die {jungen} Leute tanzen.', en: 'The young people [are dancing|dance].', wrong: ['junge', 'junger'] },
    ],
    chats: [
      { prompt: { de: 'Welche Jacke nimmst du?', en: 'Which jacket are you taking?' }, reply: 'Ich nehme die blaue Jacke.', replyEn: "I'll take the blue jacket.", wrong: ['Ich nehme die blauen Jacke.', 'Ich nehme die blauer Jacke.'] },
      { prompt: { de: 'Wie findest du den neuen Film?', en: 'What do you think of the new film?' }, reply: 'Der neue Film ist super!', replyEn: 'The new film is great!', wrong: ['Der neuen Film ist super!', 'Der neuer Film ist super!'] },
    ],
    reading: [
      { text: 'Im Schaufenster liegen zwei Taschen: die kleine Tasche ist rot, die große Tasche ist schwarz. Sara kauft die kleine rote Tasche, denn die große ist zu teuer.', question: 'Which bag does Sara buy?', options: ['The small red one', 'The big black one', 'Both bags'], answer: 0 },
    ],
  },

  'A2.13': {
    tip: [
      'After **ein / kein / mein** the adjective must show the gender where the article does not:',
      '- masculine nominative: ein neu**er** Computer',
      '- neuter nominative and accusative: ein groß**es** Haus',
      '- feminine nominative and accusative: eine schwarz**e** Katze',
      '- everything else **-en**: einen gut**en** Job, in einer klein**en** Wohnung, mit einem nett**en** Mann',
    ],
    sentences: [
      { de: 'Das ist ein {neuer} Computer.', en: '[That|This|It] is a new computer.', wrong: ['neue', 'neuen'] },
      { de: 'Sie hat eine {schwarze} Katze.', en: 'She has a black cat.', wrong: ['schwarzen', 'schwarzer'] },
      { de: 'Wir haben ein {großes} Haus.', en: 'We have a [big|large] house.', wrong: ['große', 'großen'] },
      { de: 'Ich suche einen {guten} Job.', en: 'I am looking for a good job.', wrong: ['guter', 'gute'] },
      { de: 'Er wohnt in einer {kleinen} Wohnung.', en: 'He lives in a small [apartment|flat].', wrong: ['kleine', 'kleiner'] },
      { de: 'Das ist ein {schönes} Geschenk.', en: '[That|This|It] is a [beautiful|lovely|nice] [present|gift].', wrong: ['schöne', 'schönen'] },
      { de: 'Mein Bruder hat einen {alten} Hund.', en: 'My brother has an old dog.', wrong: ['alter', 'alte'] },
      { de: 'Ich trinke ein {kaltes} Bier.', en: 'I [am drinking|drink|am having] a cold beer.', wrong: ['kalte', 'kalten'] },
      { de: 'Sie spricht mit einem {netten} Mann.', en: 'She [is talking|talks|is speaking|speaks] [to|with] a nice man.', wrong: ['nette', 'netter'] },
      { de: 'Das ist keine {gute} Idee.', en: '[That|This|It] is not a good idea.', wrong: ['guten', 'guter'] },
      { de: 'Wir wünschen dir einen {schönen} Tag!', en: ['We wish you a [nice|lovely|good] day!', 'Have a [nice|lovely|good] day!'], wrong: ['schöner', 'schöne'] },
    ],
    chats: [
      { prompt: { de: 'Was suchst du?', en: 'What are you looking for?' }, reply: 'Ich suche einen warmen Mantel.', replyEn: "I'm looking for a warm coat.", wrong: ['Ich suche einen warmer Mantel.', 'Ich suche einen warme Mantel.'] },
      { prompt: { de: 'Wie ist deine neue Wohnung?', en: 'How is your new flat?' }, reply: 'Es ist eine helle Wohnung mit einem großen Balkon.', replyEn: "It's a bright flat with a big balcony.", wrong: ['Es ist eine hellen Wohnung mit einem großen Balkon.', 'Es ist eine helle Wohnung mit einem großer Balkon.'] },
    ],
    reading: [
      { text: 'Tim hat ein kleines Auto und einen großen Hund. Am Wochenende fährt er mit seinem Hund an einen ruhigen See.', question: 'Where does Tim go at the weekend?', options: ['To a quiet lake', 'To the city', 'To a big park'], answer: 0 },
    ],
  },

  'A2.14': {
    tip: [
      'With **no article**, the adjective takes the ending the article would have had:',
      '- kalt**er** Kaffee (der), kalt**e** Milch (die), kalt**es** Wasser (das), kalt**e** Getränke (plural)',
      '- accusative masculine: Ich mag schwarz**en** Kaffee.',
      '- dative: mit warm**er** Milch, mit frisch**em** Gemüse, bei nett**en** Leuten',
      'Typical uses: food and drink, plurals, greetings (Liebe Grüße!, Guten Tag!).',
    ],
    sentences: [
      { de: 'Ich trinke gern {kalte} Milch.', en: 'I like [to drink|drinking] cold milk.', wrong: ['kalten', 'kalter'] },
      { de: 'Sie haben {gelbe} Blumen.', en: '[They|You] have yellow flowers.', wrong: ['gelben', 'gelber'] },
      { de: '{Frisches} Brot schmeckt gut.', en: 'Fresh bread tastes good.', wrong: ['Frische', 'Frischen'] },
      { de: 'Ich mag {schwarzen} Kaffee.', en: 'I like black coffee.', wrong: ['schwarzer', 'schwarze'] },
      { de: '{Guter} Wein ist teuer.', en: 'Good wine is expensive.', wrong: ['Gute', 'Guten'] },
      { de: 'Er isst gern {italienisches} Essen.', en: ['He likes Italian food.', 'He likes [eating|to eat] Italian food.'], wrong: ['italienische', 'italienischen'] },
      { de: 'Wir trinken Tee mit {warmer} Milch.', en: 'We [drink|are drinking] tea with warm milk.', wrong: ['warme', 'warmen'] },
      { de: '{Liebe} Grüße aus Berlin!', en: '[Love|Best wishes|Greetings|Kind regards] from Berlin!', wrong: ['Lieben', 'Lieber'] },
      { de: '{Alte} Häuser sind oft schön.', en: 'Old houses are often [beautiful|nice|pretty].', wrong: ['Alten', 'Alter'] },
      { de: 'Ich wohne bei {netten} Leuten.', en: 'I [live|am staying] with nice people.', wrong: ['nette', 'netter'] },
      { de: 'Ich esse Nudeln mit {frischem} Gemüse.', en: 'I [eat|am eating] [pasta|noodles] with fresh vegetables.', wrong: ['frischen', 'frische'] },
    ],
    chats: [
      { prompt: { de: 'Was möchtest du trinken?', en: 'What would you like to drink?' }, reply: 'Heißen Tee, bitte.', replyEn: 'Hot tea, please.', wrong: ['Heißer Tee, bitte.', 'Heiße Tee, bitte.'] },
      { prompt: { de: 'Wie war das Wetter im Urlaub?', en: 'How was the weather on holiday?' }, reply: 'Wir hatten schönes Wetter.', replyEn: 'We had nice weather.', wrong: ['Wir hatten schöne Wetter.', 'Wir hatten schönen Wetter.'] },
    ],
    reading: [
      { text: 'Auf dem Markt gibt es frisches Obst, grünen Salat und leckeren Käse. Ich kaufe immer rote Äpfel und frische Eier.', question: 'What colour are the apples the writer buys?', options: ['Red', 'Green', 'Yellow'], answer: 0 },
    ],
  },

  'A2.15': {
    tip: [
      '**Comparative**: add **-er** (+ **als** = than): schnell → schnell**er** als.',
      '**Superlative**: **am …-sten** after a verb, or **der/die/das …-ste** before a noun: am schnell**sten**, das schnell**ste** Auto.',
      'Many short adjectives add an umlaut: alt → **ä**lter, groß → gr**ö**ßer, lang → l**ä**nger, warm → w**ä**rmer.',
      'Irregular: gut → **besser** → am **besten**; gern → **lieber** → am **liebsten**; viel → **mehr** → am **meisten**; hoch → **höher** → am **höchsten**.',
    ],
    sentences: [
      { de: 'Mein Bruder ist {älter} als ich.', en: 'My brother is older than [me|I am|I].', wrong: ['alter', 'älterer'] },
      { de: ['Im Sommer sind die Tage {länger}.', 'Die Tage sind im Sommer länger.'], en: ['In [the summer|summer][|,] the days are longer.', 'The days are longer in [the summer|summer].'], wrong: ['langer', 'längere'] },
      { de: 'Ich trinke {lieber} Tee.', en: ['I prefer [tea|to drink tea|drinking tea].', 'I would rather drink tea.'], wrong: ['gerner', 'gernst'] },
      { de: 'Das ist das {beste} Restaurant in der Stadt.', en: '[That|This|It] is the best restaurant in [town|the town|the city].', wrong: ['guteste', 'besser'] },
      { de: 'Am {liebsten} esse ich Pizza.', en: ['I like [eating|] pizza best.', 'Most of all I like [eating|to eat] pizza.', 'I like pizza most of all.'], wrong: ['liebste', 'gernsten'] },
      { de: 'Berlin ist {größer} als Hamburg.', en: 'Berlin is [bigger|larger] than Hamburg.', wrong: ['großer', 'großerer'] },
      { de: 'Der Zug ist {schneller} als der Bus.', en: 'The train is faster than the bus.', wrong: ['schnell', 'schnellste'] },
      { de: 'Wer läuft am {schnellsten}?', en: 'Who runs [the fastest|fastest]?', wrong: ['schneller', 'schnellste'] },
      { de: ['Heute ist es {wärmer} als gestern.', 'Es ist heute wärmer als gestern.'], en: ['Today it is warmer than yesterday.', 'It is warmer today than [it was|] yesterday.'], wrong: ['warmer', 'wärmerer'] },
      { de: 'Mein Deutsch wird immer {besser}.', en: ['My German is getting better and better.', 'My German keeps getting better.'], wrong: ['guter', 'gutter'] },
      { de: 'Das ist der {höchste} Berg in Deutschland.', en: '[That|This|It] is the highest mountain in Germany.', wrong: ['hochste', 'hoheste'] },
      { de: 'Sie hat {mehr} Zeit als ich.', en: 'She has more time than [me|I do|I].', wrong: ['viel', 'mehrere'] },
    ],
    chats: [
      { prompt: { de: 'Was ist besser: Tee oder Kaffee?', en: 'What is better: tea or coffee?' }, reply: 'Ich finde Tee besser.', replyEn: 'I think tea is better.', wrong: ['Ich finde Tee guter.', 'Ich finde Tee am besser.'] },
      { prompt: { de: 'Welche Stadt gefällt dir am besten?', en: 'Which city do you like best?' }, reply: 'Am besten gefällt mir Wien.', replyEn: 'I like Vienna best.', wrong: ['Am gutesten gefällt mir Wien.', 'Am besser gefällt mir Wien.'] },
    ],
    reading: [
      { text: 'Ben ist zwölf, Lisa ist vierzehn und Max ist neun Jahre alt. Lisa ist am ältesten, aber Ben ist am größten.', question: 'Who is the oldest?', options: ['Lisa', 'Ben', 'Max'], answer: 0 },
    ],
  },

  'A2.16': {
    tip: [
      'Comparing:',
      '- **different**: comparative + **als** — Sie ist größer **als** ihre Schwester.',
      '- **the same**: **so** / **genauso** + adjective + **wie** — Er ist **so** groß **wie** sein Vater.',
      '- **not the same**: **nicht so … wie** — Der Film ist **nicht so** gut **wie** das Buch.',
      'Do not mix them: "größer wie" and "so groß als" are wrong in standard German.',
    ],
    sentences: [
      { de: 'Er ist {so} groß wie sein Vater.', en: 'He is as tall as his father.', wrong: ['als', 'wie'] },
      { de: 'Sie ist größer {als} ihre Schwester.', en: 'She is taller than her sister.', wrong: ['wie', 'so'] },
      { de: 'Der Film ist nicht so gut {wie} das Buch.', en: 'The [film|movie] is not as good as the book.', wrong: ['als', 'so'] },
      { de: 'Ich bin älter {als} du.', en: 'I am older than you.', wrong: ['wie', 'so'] },
      { de: ['Heute ist es genauso kalt {wie} gestern.', 'Es ist heute genauso kalt wie gestern.'], en: ['Today it is [just|] as cold as yesterday.', 'It is [just|] as cold today as [it was|] yesterday.'], wrong: ['als', 'so'] },
      { de: 'Mein Auto ist schneller {als} deins.', en: 'My car is faster than yours.', wrong: ['wie', 'so'] },
      { de: 'Er spricht {so} gut Deutsch wie ein Deutscher.', en: 'He speaks German as well as a German.', wrong: ['als', 'wie'] },
      { de: 'Das Wetter ist besser {als} letzte Woche.', en: 'The weather is better than last week.', wrong: ['wie', 'so'] },
      { de: 'Sie kocht {genauso} gut wie ihre Mutter.', en: 'She cooks [just|] as well as her mother.', wrong: ['als', 'genau als'] },
      { de: 'Es ist später {als} ich dachte.', en: 'It is later than I thought.', wrong: ['wie', 'so'] },
    ],
    chats: [
      { prompt: { de: 'Ist Berlin so groß wie London?', en: 'Is Berlin as big as London?' }, reply: 'Nein, London ist größer als Berlin.', replyEn: 'No, London is bigger than Berlin.', wrong: ['Nein, London ist größer wie so Berlin.', 'Nein, London ist so größer als Berlin.'] },
      { prompt: { de: 'Wie war die Prüfung?', en: 'How was the exam?' }, reply: 'Sie war leichter, als ich dachte.', replyEn: 'It was easier than I thought.', wrong: ['Sie war leichter, so ich dachte.', 'Sie war so leichter, als ich dachte.'] },
    ],
    reading: [
      { text: 'Paul ist so alt wie Jan, aber er ist kleiner als Jan. Beide spielen Fußball, aber Paul spielt besser als Jan.', question: 'Who plays football better?', options: ['Paul', 'Jan', 'They play equally well'], answer: 0 },
    ],
  },

  'A2.17': {
    tip: [
      '**dass** (that) starts a subordinate clause. In a subordinate clause the conjugated verb goes to the **end**:',
      '- Du bist müde. → Ich weiß, dass du müde **bist**.',
      'Separable verbs join up again at the end: Der Zug kommt an. → …, dass der Zug um acht Uhr **ankommt**.',
      'There is always a comma before dass. In English "that" is often left out; in German, dass cannot be.',
    ],
    sentences: [
      { de: 'Ich weiß, dass du müde {bist}.', en: 'I know [that|] you are tired.', wrong: ['bin', 'ist'] },
      { de: 'Er sagt, dass er heute nicht {kommt}.', en: 'He says [that|] he [is not coming|does not come|will not come] today.', wrong: ['kommst', 'kommen'] },
      { de: 'Ich hoffe, dass das Wetter schön {wird}.', en: 'I hope [that|] the weather [will be|is going to be|gets] [nice|good].', wrong: ['wirst', 'werden'] },
      { de: 'Es ist wichtig, dass ihr pünktlich {seid}.', en: 'It is important [that|] you [all|guys|] are [on time|punctual].', wrong: ['sind', 'ist'] },
      { de: 'Wir glauben, dass Anna recht {hat}.', en: 'We [think|believe] [that|] Anna is right.', wrong: ['hast', 'habt'] },
      { de: 'Ich finde, dass der Film zu lang {ist}.', en: 'I think [that|] the [film|movie] is too long.', wrong: ['sind', 'bin'] },
      { de: 'Weißt du, dass Tom ein neues Auto {hat}?', en: '[Do|Did] you know [that|] Tom has a new car?', wrong: ['hast', 'habt'] },
      { de: 'Sie sagt, dass sie keine Zeit {hat}.', en: 'She says [that|] she [has no|does not have] time.', wrong: ['habt', 'hast'] },
      { de: 'Schön, dass du da {bist}!', en: ['[It is|] [nice|great|good] that you are here!', '[I am|] glad [that|] you are here!'], wrong: ['ist', 'bin'] },
      { de: 'Ich bin sicher, dass er die Prüfung {schafft}.', en: 'I am sure [that|] he [will pass|passes|is going to pass] the exam.', wrong: ['schaffst', 'schaffen'] },
      { de: 'Er sagt, dass der Zug um acht Uhr {ankommt}.', en: 'He says [that|] the train [arrives|will arrive|is arriving] at eight[| o\'clock].', wrong: ['kommt an', 'ankommen'] },
    ],
    chats: [
      { prompt: { de: 'Kommt Peter heute?', en: 'Is Peter coming today?' }, reply: 'Nein, er hat gesagt, dass er krank ist.', replyEn: "No, he said that he's sick.", wrong: ['Nein, er hat gesagt, dass er ist krank.', 'Nein, er hat gesagt, dass ist er krank.'] },
      { prompt: { de: 'Was denkst du über die Wohnung?', en: 'What do you think about the flat?' }, reply: 'Ich denke, dass sie zu teuer ist.', replyEn: "I think it's too expensive.", wrong: ['Ich denke, dass sie ist zu teuer.', 'Ich denke, dass ist sie zu teuer.'] },
    ],
    reading: [
      { text: 'Lisa schreibt ihrer Freundin: „Ich freue mich, dass du nächste Woche kommst. Ich hoffe, dass das Wetter schön bleibt, denn ich möchte mit dir wandern gehen.“', question: 'What does Lisa want to do with her friend?', options: ['Go hiking', 'Go shopping', 'Go to the cinema'], answer: 0 },
    ],
  },

  'A2.18': {
    tip: [
      '**weil** (because) also sends the verb to the **end**:',
      '- Ich bleibe zu Hause, weil ich krank **bin**.',
      '- With two verbs, the conjugated one is last: …, weil sie schlecht geschlafen **hat**.',
      'If the weil-clause comes first, the main clause starts with its verb: Weil es regnet, **bleiben wir** zu Hause.',
      'Compare **denn** (A1.21), which keeps normal word order: …, denn ich **bin** krank.',
    ],
    sentences: [
      { de: 'Ich bleibe zu Hause, weil ich krank {bin}.', en: 'I [am staying|stay|will stay] [at home|home] because I am [sick|ill].', wrong: ['ist', 'sein'] },
      { de: 'Er kommt nicht, weil er keine Zeit {hat}.', en: 'He [is not coming|does not come|will not come] because he [has no|does not have] time.', wrong: ['hast', 'haben'] },
      { de: 'Wir lernen Deutsch, weil wir in Wien {wohnen}.', en: 'We [are learning|learn] German because we live in Vienna.', wrong: ['wohnt', 'wohne'] },
      { de: 'Sie ist müde, weil sie schlecht {geschlafen hat}.', en: 'She is tired because she [slept badly|did not sleep well|has slept badly|slept poorly].', wrong: ['hat geschlafen', 'geschlafen'] },
      { de: 'Ich esse nichts, weil ich keinen Hunger {habe}.', en: 'I [am not eating|do not eat] anything because I am not hungry.', wrong: ['hat', 'haben'] },
      { de: ['Weil es {regnet}, bleiben wir zu Hause.', 'Wir bleiben zu Hause, weil es regnet.'], en: ['Because it is raining[|,] we [are staying|stay|will stay] [at home|home].', 'We [are staying|stay|will stay] [at home|home] because it is raining.'], wrong: ['regnen', 'regnest'] },
      { de: ['Weil ich keine Zeit habe, {kann ich} nicht kommen.', 'Ich kann nicht kommen, weil ich keine Zeit habe.'], en: ['Because I [have no|do not have] time[|,] I can not come.', 'I can not come because I [have no|do not have] time.'], wrong: ['ich kann', 'können ich'] },
      { de: 'Er ist glücklich, weil er eine neue Stelle {gefunden hat}.', en: 'He is happy because he [has found|found] a new job.', wrong: ['hat gefunden', 'findet hat'] },
      { de: 'Warum lernst du? – Weil ich morgen eine Prüfung {habe}.', en: 'Why are you [studying|learning]? – Because I have [an exam|a test] tomorrow.', wrong: ['hat', 'haben'] },
      { de: 'Ich nehme ein Taxi, weil der Bus nicht {kommt}.', en: 'I [am taking|take|will take] a taxi because the bus [is not coming|does not come].', wrong: ['kommst', 'kommen'] },
    ],
    chats: [
      { prompt: { de: 'Warum bist du so spät?', en: 'Why are you so late?' }, reply: 'Weil ich den Bus verpasst habe.', replyEn: 'Because I missed the bus.', wrong: ['Weil ich habe den Bus verpasst.', 'Weil habe ich den Bus verpasst.'] },
      { prompt: { de: 'Warum lernst du Deutsch?', en: 'Why are you learning German?' }, reply: 'Weil ich in Deutschland arbeiten möchte.', replyEn: "Because I'd like to work in Germany.", wrong: ['Weil ich möchte in Deutschland arbeiten.', 'Weil möchte ich in Deutschland arbeiten.'] },
    ],
    reading: [
      { text: 'Heute geht Jonas nicht zur Schule, weil er Fieber hat. Seine Mutter bleibt auch zu Hause, weil sie ihm helfen möchte.', question: "Why does Jonas's mother stay at home?", options: ['She wants to help him', 'She is sick', 'It is Sunday'], answer: 0 },
    ],
  },

  'A2.19': {
    tip: [
      '**wenn** means "if" and also "when / whenever" (for repeated or future events). The verb goes to the **end**:',
      '- Wenn ich Zeit **habe**, komme ich.',
      'When the wenn-clause comes first, the main clause starts with its verb: Wenn ich müde bin, **trinke ich** Kaffee.',
      '**immer wenn** = whenever.',
      'For a single event in the past, use **als** instead (B1.10).',
    ],
    sentences: [
      { de: ['Wenn ich Zeit {habe}, komme ich.', 'Ich komme, wenn ich Zeit habe.'], en: ['If I have time[|,] I [will come|come|am coming].', 'I [will come|come] [if|when] I have time.', 'When I have time[|,] I [will come|come].'], wrong: ['hat', 'haben'] },
      { de: ['Schreib mir, wenn du Zeit {hast}.', 'Schreibe mir, wenn du Zeit hast.', 'Schreibt mir, wenn ihr Zeit habt.', 'Schreiben Sie mir, wenn Sie Zeit haben.'], en: ['Write [to me|me] [when|if] you have time.', '[Text|Message] me [when|if] you have time.'], wrong: ['habt', 'hat'] },
      { de: ['Wenn es {regnet}, bleiben wir zu Hause.', 'Wir bleiben zu Hause, wenn es regnet.'], en: ['[If|When] it rains[|,] we [stay|will stay] [at home|home].', 'We [stay|will stay] [at home|home] [if|when] it rains.'], wrong: ['regnen', 'regnest'] },
      { de: ['Wenn ich müde bin, {trinke ich} Kaffee.', 'Ich trinke Kaffee, wenn ich müde bin.'], en: ['[When|If] I am tired[|,] I drink coffee.', 'I drink coffee [when|if] I am tired.'], wrong: ['ich trinke', 'trinken ich'] },
      { de: 'Was machst du, wenn du nach Hause {kommst}?', en: 'What [do|will] you do when you [come|get] home?', wrong: ['kommt', 'komme'] },
      { de: ['Wenn das Wetter schön {ist}, gehen wir schwimmen.', 'Wir gehen schwimmen, wenn das Wetter schön ist.'], en: ['[If|When] the weather is [nice|good][|,] we [go|will go|are going] swimming.', 'We [go|will go] swimming [if|when] the weather is [nice|good].'], wrong: ['sind', 'sein'] },
      { de: ['Ruf mich an, wenn du {ankommst}.', 'Rufe mich an, wenn du ankommst.', 'Ruft mich an, wenn ihr ankommt.', 'Rufen Sie mich an, wenn Sie ankommen.'], en: '[Call|Phone|Ring] me when you [arrive|get there|get here].', wrong: ['kommst an', 'ankommen'] },
      { de: 'Wenn du {willst}, können wir ins Kino gehen.', en: 'If you want[|,] we can go to the [cinema|movies].', wrong: ['will', 'wollt'] },
      { de: 'Immer wenn ich ihn sehe, {lacht} er.', en: ['Whenever I see him[|,] he laughs.', 'Every time I see him[|,] he laughs.'], wrong: ['lache', 'lachen'] },
    ],
    chats: [
      { prompt: { de: 'Kommst du morgen mit?', en: 'Are you coming along tomorrow?' }, reply: 'Ja, wenn ich nicht arbeiten muss.', replyEn: "Yes, if I don't have to work.", wrong: ['Ja, wenn ich muss nicht arbeiten.', 'Ja, wenn muss ich nicht arbeiten.'] },
      { prompt: { de: 'Was machst du am Wochenende?', en: 'What are you doing at the weekend?' }, reply: 'Wenn das Wetter gut ist, fahre ich ans Meer.', replyEn: "If the weather is good, I'm going to the sea.", wrong: ['Wenn das Wetter ist gut, fahre ich ans Meer.', 'Wenn das Wetter gut ist, ich fahre ans Meer.'] },
    ],
    reading: [
      { text: 'Wenn Oma Geburtstag hat, kommt die ganze Familie. Wenn das Wetter schön ist, essen alle im Garten. Wenn es regnet, feiern sie im Wohnzimmer.', question: 'Where does the family eat if the weather is nice?', options: ['In the garden', 'In the living room', 'In a restaurant'], answer: 0 },
    ],
  },

  'A2.20': {
    tip: [
      'A W-question inside another sentence becomes a subordinate clause — the verb goes to the **end**:',
      '- Wo **wohnt** er? → Ich weiß nicht, wo er **wohnt**.',
      '- Wann **kommt** der Zug? → Weißt du, wann der Zug **kommt**?',
      'Polite requests often use this form: Können Sie mir sagen, wie spät es **ist**?',
    ],
    sentences: [
      { de: 'Ich weiß nicht, wo er {wohnt}.', en: 'I do not know where he lives.', wrong: ['wohnst', 'wohnen'] },
      { de: 'Kannst du mir sagen, wie spät es {ist}?', en: ['Can you tell me what time it is?', 'Can you tell me how late it is?'], wrong: ['bist', 'sind'] },
      { de: 'Weißt du, wann der Zug {kommt}?', en: 'Do you know when the train [comes|is coming|arrives|will arrive]?', wrong: ['kommst', 'kommen'] },
      { de: 'Ich frage mich, warum sie nicht {antwortet}.', en: 'I wonder why she [is not answering|does not answer|is not replying|does not reply].', wrong: ['antwortest', 'antworten'] },
      { de: 'Wissen Sie, wo der Bahnhof {ist}?', en: 'Do you know where the [train station|station] is?', wrong: ['sind', 'bist'] },
      { de: 'Er hat nicht gesagt, wann er {kommt}.', en: 'He did not say when he [is coming|would come|will come].', wrong: ['kommst', 'kommen'] },
      { de: 'Ich verstehe nicht, was du {meinst}.', en: 'I do not understand what you mean.', wrong: ['meint', 'meine'] },
      { de: 'Weißt du, wie viel das {kostet}?', en: 'Do you know how much [that|this|it] costs?', wrong: ['kosten', 'kostest'] },
      { de: ['Sag mir, wohin du {fährst}!', 'Sage mir, wohin du fährst!', 'Sagt mir, wohin ihr fahrt!', 'Sagen Sie mir, wohin Sie fahren!'], en: 'Tell me where you are [going|driving|travelling|traveling]!', wrong: ['fahrst', 'fährt'] },
      { de: 'Wir wissen nicht, wer das Fenster kaputt gemacht {hat}.', en: 'We do not know who broke the window.', wrong: ['haben', 'hast'] },
    ],
    chats: [
      { prompt: { de: 'Entschuldigung, wissen Sie, wo die Post ist?', en: 'Excuse me, do you know where the post office is?' }, reply: 'Ja, sie ist gleich da vorne.', replyEn: "Yes, it's just up ahead.", wrong: ['Ja, wo die Post ist.', 'Ja, ist sie gleich da vorne wo.'] },
      { prompt: { de: 'Wann beginnt das Konzert?', en: 'When does the concert start?' }, reply: 'Ich weiß nicht, wann es beginnt.', replyEn: "I don't know when it starts.", wrong: ['Ich weiß nicht, wann beginnt es.', 'Ich weiß nicht, wann es beginnen.'] },
    ],
    reading: [
      { text: 'Ein Tourist fragt eine Frau: „Können Sie mir sagen, wie ich zum Museum komme?“ Die Frau erklärt ihm, dass er geradeaus gehen und dann links abbiegen muss.', question: 'Where does the tourist want to go?', options: ['To the museum', 'To the station', 'To a hotel'], answer: 0 },
    ],
  },

  'A2.21': {
    tip: [
      '**damit** (so that) gives a purpose. It is a subordinate clause, so the verb goes to the **end**:',
      '- Ich spreche langsam, **damit** du mich **verstehst**.',
      'damit is used especially when the two parts have **different subjects** (ich … du).',
      'With the same subject you can also use um … zu (B1.08).',
    ],
    sentences: [
      { de: 'Ich spreche langsam, damit du mich {verstehst}.', en: 'I [speak|am speaking] slowly so [that|] you [understand|can understand] me.', wrong: ['versteht', 'verstehe'] },
      { de: 'Wir fahren früh los, damit wir pünktlich {sind}.', en: 'We [are leaving|leave|set off] early so [that|] we are on time.', wrong: ['seid', 'ist'] },
      { de: ['Mach das Fenster zu, damit es nicht so kalt {wird}.', 'Mache das Fenster zu, damit es nicht so kalt wird.', 'Macht das Fenster zu, damit es nicht so kalt wird.', 'Machen Sie das Fenster zu, damit es nicht so kalt wird.'], en: '[Close|Shut] the window so [that|] it does not get so cold.', wrong: ['wirst', 'werden'] },
      { de: 'Ich gebe dir meine Nummer, damit du mich {anrufen} kannst.', en: 'I [give|am giving|will give] you my number so [that|] you can [call|phone|ring] me.', wrong: ['anrufst', 'rufst an'] },
      { de: 'Sie lernt viel, damit sie die Prüfung {besteht}.', en: 'She [studies|is studying] a lot so [that|] she [passes|will pass] the exam.', wrong: ['bestehst', 'bestehen'] },
      { de: 'Wir flüstern, damit das Baby nicht {aufwacht}.', en: 'We [whisper|are whispering] so [that|] the baby [does not wake up|will not wake up].', wrong: ['wacht auf', 'aufwachen'] },
      { de: 'Er erklärt es zweimal, damit alle es {verstehen}.', en: 'He [explains|is explaining] it twice so [that|] everyone [understands|can understand] it.', wrong: ['versteht', 'verstehst'] },
      { de: 'Ich stelle den Wecker, damit ich nicht {verschlafe}.', en: 'I [set|am setting] the alarm[| clock] so [that|] I [do not|will not] oversleep.', wrong: ['verschläft', 'verschlafen'] },
      { de: ['Kauf Milch, damit wir morgen Kaffee mit Milch {trinken} können.', 'Kaufe Milch, damit wir morgen Kaffee mit Milch trinken können.', 'Kauft Milch, damit wir morgen Kaffee mit Milch trinken können.', 'Kaufen Sie Milch, damit wir morgen Kaffee mit Milch trinken können.'], en: 'Buy milk so [that|] we can [drink|have] coffee with milk tomorrow.', wrong: ['trinkt', 'getrunken'] },
      { de: 'Der Lehrer spricht laut, damit ihn alle {hören}.', en: 'The teacher [speaks|is speaking] loudly so [that|] everyone [can hear|hears] him.', wrong: ['hört', 'hörst'] },
    ],
    chats: [
      { prompt: { de: 'Warum schreibst du dir alles auf?', en: 'Why are you writing everything down?' }, reply: 'Damit ich nichts vergesse.', replyEn: "So that I don't forget anything.", wrong: ['Damit ich vergesse nichts.', 'Damit vergesse ich nichts.'] },
      { prompt: { de: 'Warum gehst du so früh ins Bett?', en: 'Why are you going to bed so early?' }, reply: 'Damit ich morgen fit bin.', replyEn: "So that I'm fit tomorrow.", wrong: ['Damit ich bin morgen fit.', 'Damit bin ich morgen fit.'] },
    ],
    reading: [
      { text: 'Frau Weber hängt einen Zettel an die Tür, damit der Postbote das Paket beim Nachbarn abgibt. Sie ist heute nicht zu Hause, weil sie arbeiten muss.', question: 'Why does Frau Weber put a note on the door?', options: ['So the parcel is left with the neighbour', 'So her neighbour visits', 'So the postman rings twice'], answer: 0 },
    ],
  },

  'A2.22': {
    tip: [
      '**deshalb** (that is why / so) is an adverb, not a joining word. It takes position 1 of its clause, so the **verb comes next**, then the subject:',
      '- Es regnet, deshalb **bleiben wir** zu Hause.',
      'Not: "deshalb wir bleiben".',
      'darum and deswegen work the same way.',
    ],
    sentences: [
      { de: 'Peter muss lernen, deshalb {kommt er} nicht mit.', en: ['Peter has to study[|,] so he [is not coming|does not come|will not come] [along|with us].', 'Peter has to study[|,] that is why he is not coming [along|with us].'], wrong: ['er kommt', 'kommen er'] },
      { de: 'Es regnet, deshalb {bleiben wir} zu Hause.', en: ['It is raining[|,] so we [are staying|stay|will stay] [at home|home].', 'It is raining[|,] that is why we [are staying|stay] [at home|home].'], wrong: ['wir bleiben', 'bleibt wir'] },
      { de: 'Ich bin krank, deshalb {gehe ich} zum Arzt.', en: ['I am [sick|ill][|,] so I [am going|go] to the doctor[|\'s].', 'I am [sick|ill][|,] that is why I [am going|go] to the doctor[|\'s].'], wrong: ['ich gehe', 'gehen ich'] },
      { de: 'Der Bus kam nicht, deshalb {sind wir} gelaufen.', en: ['The bus did not come[|,] so we [walked|went on foot].', 'The bus did not come[|,] that is why we walked.'], wrong: ['wir sind', 'haben wir'] },
      { de: 'Sie hat Hunger, deshalb {macht sie} ein Brot.', en: ['She is hungry[|,] so she [is making|makes] [a sandwich|some bread].', 'She is hungry[|,] that is why she [is making|makes] a sandwich.'], wrong: ['sie macht', 'machen sie'] },
      { de: 'Ich hatte keine Zeit, deshalb {habe ich} nicht angerufen.', en: ['I had no time[|,] so I did not [call|phone|ring].', 'I did not have time[|,] [so|that is why] I did not [call|phone|ring].'], wrong: ['ich habe', 'bin ich'] },
      { de: 'Das Hotel war zu teuer, deshalb {haben wir} ein anderes gesucht.', en: 'The hotel was too expensive[|,] [so|that is why] we looked for [another|a different] one.', wrong: ['wir haben', 'sind wir'] },
      { de: 'Morgen ist Feiertag, deshalb {sind} die Geschäfte geschlossen.', en: 'Tomorrow is a [public holiday|bank holiday|holiday][|,] [so|that is why] the [shops|stores] [are|will be] closed.', wrong: ['ist', 'seid'] },
      { de: 'Er wohnt weit weg, deshalb {fährt er} mit dem Auto.', en: 'He lives far away[|,] [so|that is why] he [drives|goes by car|takes the car].', wrong: ['er fährt', 'fahren er'] },
      { de: 'Ich mag keinen Fisch, deshalb {esse ich} Fleisch.', en: 'I do not like fish[|,] [so|that is why] I [eat|am eating|will eat|am having] meat.', wrong: ['ich esse', 'essen ich'] },
    ],
    chats: [
      { prompt: { de: 'Warum nimmst du einen Schirm mit?', en: 'Why are you taking an umbrella?' }, reply: 'Es soll regnen, deshalb nehme ich ihn mit.', replyEn: "It's supposed to rain, so I'm taking it.", wrong: ['Es soll regnen, deshalb ich nehme ihn mit.', 'Es soll regnen, deshalb nehme ihn ich mit.'] },
      { prompt: { de: 'Kommst du heute Abend?', en: 'Are you coming tonight?' }, reply: 'Nein, ich bin müde, deshalb bleibe ich zu Hause.', replyEn: "No, I'm tired, so I'm staying at home.", wrong: ['Nein, ich bin müde, deshalb ich bleibe zu Hause.', 'Nein, ich bin müde, deshalb bleiben ich zu Hause.'] },
    ],
    reading: [
      { text: 'Anna hat ihren Schlüssel vergessen, deshalb kann sie nicht in ihre Wohnung. Sie ruft ihren Freund an, denn er hat einen zweiten Schlüssel.', question: 'Why does Anna call her boyfriend?', options: ['He has a spare key', 'She is lonely', 'He forgot his key'], answer: 0 },
    ],
  },
};
