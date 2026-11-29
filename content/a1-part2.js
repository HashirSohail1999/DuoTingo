// A1 grammar content, units A1.13–A1.24. Format: see content/README.md

export default {
  'A1.13': {
    tip: [
      'The **accusative** is the case of the direct object — the thing or person the action is done to.',
      'Only the **masculine** article changes:',
      '- der → **den**: Ich sehe **den** Mann.',
      '- ein → **einen**: Ich habe **einen** Bruder.',
      'Feminine, neuter and plural stay the same: die Zeitung, das Haus, eine Katze.',
    ],
    sentences: [
      { de: 'Ich sehe {den} Mann.', en: 'I [see|can see] the man.', wrong: ['der', 'dem'] },
      { de: 'Wir kaufen {einen} Tisch.', en: 'We [are buying|buy] a table.', wrong: ['ein', 'eine'] },
      { de: 'Er hat {einen} Bruder.', en: 'He has a brother.', wrong: ['ein', 'eine'] },
      { de: 'Sie trinkt {einen} Tee.', en: 'She [is drinking|drinks|is having] [a|a cup of] tea.', wrong: ['ein', 'eine'] },
      { de: 'Ich nehme {den} Salat.', en: ['I [will|am going to] [take|have] the salad.', 'I [take|am taking|have|am having] the salad.'], wrong: ['der', 'dem'] },
      { de: 'Kennst du {den} Film?', en: 'Do you know the [film|movie]?', wrong: ['der', 'dem'] },
      { de: 'Ich brauche {einen} Stift.', en: 'I need a [pen|pencil].', wrong: ['ein', 'eine'] },
      { de: 'Er liest {die} Zeitung.', en: 'He [reads|is reading] the [newspaper|paper].', wrong: ['den', 'der'] },
      { de: 'Siehst du {das} Haus?', en: '[Do you see|Can you see] the house?', wrong: ['den', 'dem'] },
      { de: 'Ich suche {den} Bahnhof.', en: 'I am looking for the [train station|station|railway station].', wrong: ['der', 'dem'] },
      { de: 'Sie hat {eine} Katze.', en: 'She has a cat.', wrong: ['einen', 'ein'] },
      { de: 'Wir haben {einen} Garten.', en: 'We have a [garden|yard].', wrong: ['ein', 'eine'] },
    ],
    chats: [
      { prompt: { de: 'Was möchten Sie?', en: 'What would you like?' }, reply: 'Ich nehme einen Kaffee, bitte.', replyEn: "I'll have a coffee, please.", wrong: ['Ich nehme ein Kaffee, bitte.', 'Ich nehme der Kaffee, bitte.'] },
      { prompt: { de: 'Hast du einen Hund?', en: 'Do you have a dog?' }, reply: 'Ja, ich habe einen Hund.', replyEn: 'Yes, I have a dog.', wrong: ['Ja, ich habe ein Hund.', 'Ja, ich habe der Hund.'] },
    ],
    reading: [
      { text: 'Im Café bestellt Max einen Kuchen und einen Kaffee. Seine Freundin nimmt eine Suppe und ein Wasser.', question: "What does Max's girlfriend order to drink?", options: ['Water', 'Coffee', 'Tea'], answer: 0 },
    ],
  },

  'A1.14': {
    tip: [
      'Pronouns also have accusative forms:',
      '- ich → **mich**, du → **dich**',
      '- er → **ihn**, sie → **sie**, es → **es**',
      '- wir → **uns**, ihr → **euch**, sie / Sie → **sie / Sie**',
      'Use the pronoun that matches the noun\'s gender: der Kuchen → **ihn**, die Lampe → **sie**, das Buch → **es**.',
    ],
    sentences: [
      { de: 'Ich liebe {dich}.', en: 'I love you.', wrong: ['du', 'dir'] },
      { de: 'Kennst du {ihn}?', en: 'Do you know him?', wrong: ['er', 'ihm'] },
      { de: 'Er besucht {mich} morgen.', en: 'He [is visiting|will visit|visits] me tomorrow.', wrong: ['ich', 'mir'] },
      { de: 'Wir sehen {euch} später.', en: ['We will see you [all|guys|] later.', 'We [see|are seeing] you [all|guys|] later.'], wrong: ['ihr', 'euer'] },
      { de: 'Ich frage {sie}.', en: 'I [ask|am asking|will ask] [her|them].', wrong: ['ihr', 'ihnen'] },
      { de: 'Der Kuchen? Ich esse {ihn} jetzt.', en: 'The cake? I [am eating|will eat|eat] it now.', wrong: ['er', 'es'] },
      { de: 'Die Lampe? Ich kaufe {sie}.', en: 'The lamp? I [am buying|will buy|buy|am going to buy] it.', wrong: ['ihn', 'er'] },
      { de: 'Rufst du {uns} an?', en: '[Will you call|Are you calling|Do you call|Will you ring|Are you going to call] us?', wrong: ['wir', 'unser'] },
      { de: 'Ich verstehe {Sie} nicht.', en: 'I do not understand [you|them].', wrong: ['Ihnen', 'Ihr'] },
      { de: 'Das Buch? Ich lese {es} gerade.', en: 'The book? I am reading it [right now|at the moment|now].', wrong: ['ihn', 'er'] },
      { de: 'Wir brauchen {dich}.', en: 'We need you.', wrong: ['du', 'dir'] },
      { de: 'Siehst du {mich}?', en: '[Do you see|Can you see] me?', wrong: ['ich', 'mir'] },
    ],
    chats: [
      { prompt: { de: 'Kennst du Herrn Müller?', en: 'Do you know Mr Müller?' }, reply: 'Ja, ich kenne ihn gut.', replyEn: 'Yes, I know him well.', wrong: ['Ja, ich kenne er gut.', 'Ja, ich kenne ihm gut.'] },
      { prompt: { de: 'Wo ist meine Brille?', en: 'Where are my glasses?' }, reply: 'Ich sehe sie nicht.', replyEn: "I don't see them.", wrong: ['Ich sehe ihn nicht.', 'Ich sehe ihr nicht.'] },
    ],
    reading: [
      { text: 'Anna hat einen neuen Nachbarn. Sie findet ihn sehr nett. Morgen besucht er sie zum Kaffee.', question: 'Who visits whom tomorrow?', options: ['The neighbour visits Anna', 'Anna visits the neighbour', 'Nobody visits anyone'], answer: 0 },
    ],
  },

  'A1.15': {
    tip: [
      'Possessive articles say who something belongs to:',
      '- **mein** (my), **dein** (your), **sein** (his / its), **ihr** (her / their)',
      '- **unser** (our), **euer** (your, plural), **Ihr** (your, polite)',
      'They take the same endings as ein: **mein** Bruder, **meine** Mutter, **mein** Haus, **meine** Eltern.',
      'Masculine objects get -en: Ich besuche **meinen** Opa.',
      'euer loses its e before an ending: **eure** Kinder.',
    ],
    sentences: [
      { de: 'Das ist {mein} Bruder.', en: '[That|This] is my brother.', wrong: ['meine', 'meinen'] },
      { de: 'Wo ist {deine} Mutter?', en: 'Where is your mother?', wrong: ['dein', 'deinen'] },
      { de: '{Sein} Auto ist neu.', en: 'His car is new.', wrong: ['Seine', 'Seinen'] },
      { de: '{Ihre} Tochter heißt Lea.', en: ['[Her|Their|Your] daughter is called Lea.', "[Her|Their|Your] daughter's name is Lea."], wrong: ['Ihr', 'Ihren'] },
      { de: 'Das ist {unser} Haus.', en: '[That|This] is our house.', wrong: ['unsere', 'unseren'] },
      { de: 'Ist das {euer} Hund?', en: 'Is [that|this] your dog?', wrong: ['eure', 'euren'] },
      { de: '{Meine} Eltern wohnen in Bonn.', en: 'My parents live in Bonn.', wrong: ['Mein', 'Meinen'] },
      { de: 'Wie ist {Ihr} Name?', en: 'What is your name?', wrong: ['Ihre', 'Ihren'] },
      { de: '{Unsere} Wohnung ist klein.', en: 'Our [apartment|flat] is small.', wrong: ['Unser', 'Unseren'] },
      { de: 'Ich besuche {meinen} Opa.', en: 'I [am visiting|visit|will visit] my [grandpa|grandfather|granddad].', wrong: ['mein', 'meine'] },
      { de: 'Er sucht {seine} Schlüssel.', en: 'He is looking for his keys.', wrong: ['sein', 'seiner'] },
      { de: 'Wo sind {eure} Kinder?', en: 'Where are your [children|kids]?', wrong: ['euer', 'euren'] },
    ],
    chats: [
      { prompt: { de: 'Wer ist das auf dem Foto?', en: 'Who is that in the photo?' }, reply: 'Das ist meine Schwester.', replyEn: 'That is my sister.', wrong: ['Das ist mein Schwester.', 'Das ist meinen Schwester.'] },
      { prompt: { de: 'Wie heißt dein Hund?', en: "What is your dog's name?" }, reply: 'Mein Hund heißt Bello.', replyEn: 'My dog is called Bello.', wrong: ['Meine Hund heißt Bello.', 'Meinen Hund heißt Bello.'] },
    ],
    reading: [
      { text: 'Das ist meine Familie. Mein Vater heißt Jürgen und meine Mutter heißt Petra. Unser Hund heißt Max.', question: "What is the mother's name?", options: ['Petra', 'Jürgen', 'Max'], answer: 0 },
    ],
  },

  'A1.16': {
    tip: [
      '**dieser** means "this". It takes the same endings as der / die / das:',
      '- **dieser** Tisch (der), **diese** Lampe (die), **dieses** Buch (das), **diese** Schuhe (plural)',
      '- Masculine object: Ich nehme **diesen** Pullover.',
      'In speech, der / die / das can also mean "this one / that one":',
      '- Welcher Mantel ist deiner? – **Der** hier.',
    ],
    sentences: [
      { de: '{Dieser} Tisch ist neu.', en: 'This table is new.', wrong: ['Diese', 'Dieses'] },
      { de: '{Diese} Lampe ist schön.', en: 'This lamp is [beautiful|nice|pretty].', wrong: ['Dieser', 'Dieses'] },
      { de: '{Dieses} Buch ist gut.', en: 'This book is good.', wrong: ['Dieser', 'Diese'] },
      { de: '{Diese} Schuhe sind teuer.', en: 'These shoes are expensive.', wrong: ['Dieser', 'Dieses'] },
      { de: 'Ich nehme {diesen} Pullover.', en: ['I [will|am going to] take this [sweater|jumper|pullover].', 'I [take|am taking] this [sweater|jumper|pullover].'], wrong: ['dieser', 'dieses'] },
      { de: 'Kennst du {diese} Frau?', en: 'Do you know this woman?', wrong: ['dieser', 'diesen'] },
      { de: 'Welcher Mantel ist deiner? – {Der} hier.', en: ['Which coat is yours? This one.', 'Which coat is yours? This one here.'], wrong: ['Die', 'Das'] },
      { de: ['{Diese} Woche habe ich viel Arbeit.', 'Ich habe diese Woche viel Arbeit.'], en: ['This week I have [a lot of|lots of|much] work.', 'I have [a lot of|lots of|much] work this week.'], wrong: ['Dieser', 'Dieses'] },
      { de: 'Wie findest du {dieses} Hotel?', en: ['What do you think of this hotel?', 'How do you like this hotel?'], wrong: ['dieser', 'diesen'] },
      { de: '{Dieser} Mann ist mein Chef.', en: 'This man is my boss.', wrong: ['Diese', 'Diesen'] },
      { de: 'Ich kaufe {diese} Blumen.', en: 'I [am buying|buy|will buy] these flowers.', wrong: ['dieser', 'dieses'] },
    ],
    chats: [
      { prompt: { de: 'Welches Kleid gefällt dir?', en: 'Which dress do you like?' }, reply: 'Dieses Kleid hier.', replyEn: 'This dress here.', wrong: ['Dieser Kleid hier.', 'Diese Kleid hier.'] },
      { prompt: { de: 'Wie viel kostet dieser Rucksack?', en: 'How much does this backpack cost?' }, reply: 'Dieser Rucksack kostet 40 Euro.', replyEn: 'This backpack costs 40 euros.', wrong: ['Diese Rucksack kostet 40 Euro.', 'Dieses Rucksack kostet 40 Euro.'] },
    ],
    reading: [
      { text: 'Im Geschäft sagt Eva: „Dieser Rock ist zu kurz, aber diese Hose ist perfekt. Ich nehme die Hose.“', question: 'What does Eva buy?', options: ['The trousers', 'The skirt', 'Nothing'], answer: 0 },
    ],
  },

  'A1.17': {
    tip: [
      'Modal verbs say whether you can, must or want to do something:',
      '- **können** can — **müssen** must / have to — **dürfen** may / be allowed to',
      '- **wollen** want to — **sollen** should — **möchten** would like to',
      'ich and er/sie/es have the same form and no ending: ich **kann**, er **kann**; ich **muss**, er **muss**.',
      '- du **kannst**, wir **können**, ihr **könnt**',
      'The second verb goes to the end in the infinitive: Ich **muss** heute **arbeiten**.',
    ],
    sentences: [
      { de: '{Kannst} du Gitarre spielen?', en: 'Can you play [the guitar|guitar]?', wrong: ['Kann', 'Könnt'] },
      { de: 'Ich {muss} heute arbeiten.', en: 'I [must|have to|need to] work today.', wrong: ['musst', 'müssen'] },
      { de: ['Hier {darf} man nicht rauchen.', 'Man darf hier nicht rauchen.', '[Du darfst hier|Hier darfst du] nicht rauchen.', '[Ihr dürft hier|Hier dürft ihr] nicht rauchen.', '[Sie dürfen hier|Hier dürfen Sie] nicht rauchen.'], en: ['You [may not|are not allowed to|can not|must not] smoke here.', '[One|People] [may not|are not allowed to|can not|must not] smoke here.', 'Smoking is not allowed here.'], wrong: ['dürfen', 'darfst'] },
      { de: 'Er {will} Arzt werden.', en: 'He wants to [be|become] a doctor.', wrong: ['willst', 'wollen'] },
      { de: 'Was {soll} ich machen?', en: ['What should I do?', 'What am I supposed to do?', 'What shall I do?'], wrong: ['sollst', 'sollen'] },
      { de: '{Möchtest} du einen Tee?', en: ['Would you like [a|some|a cup of] tea?', 'Do you want [a|some|a cup of] tea?'], wrong: ['Möchte', 'Möchten'] },
      { de: 'Wir {können} morgen kommen.', en: 'We can come tomorrow.', wrong: ['kann', 'könnt'] },
      { de: 'Ihr {müsst} leise sein.', en: 'You [all|guys|] [must|have to|need to] be quiet.', wrong: ['muss', 'müssen'] },
      { de: 'Ich {möchte} ein Wasser, bitte.', en: 'I would like [a|some] water[|,] please.', wrong: ['möchtest', 'möchten'] },
      { de: 'Meine Eltern {wollen} ein Haus kaufen.', en: 'My parents want to buy a house.', wrong: ['will', 'wollt'] },
      { de: 'Du {darfst} das nicht sagen.', en: 'You [must not|may not|are not allowed to|can not] say that.', wrong: ['darf', 'dürft'] },
      { de: '{Kann} ich Ihnen helfen?', en: ['Can I help you?', 'May I help you?'], wrong: ['Kannst', 'Können'] },
    ],
    chats: [
      { prompt: { de: 'Kannst du heute Abend kommen?', en: 'Can you come this evening?' }, reply: 'Nein, ich muss lernen.', replyEn: 'No, I have to study.', wrong: ['Nein, ich muss lerne.', 'Nein, ich musst lernen.'] },
      { prompt: { de: 'Was möchten Sie trinken?', en: 'What would you like to drink?' }, reply: 'Ich möchte einen Orangensaft.', replyEn: 'I would like an orange juice.', wrong: ['Ich möchtest einen Orangensaft.', 'Ich möchte trinke einen Orangensaft.'] },
    ],
    reading: [
      { text: 'Morgen hat Jonas eine Prüfung. Er muss heute viel lernen. Er möchte ins Kino gehen, aber er kann nicht.', question: "Why can't Jonas go to the cinema?", options: ['He has to study for an exam', 'He has no money', 'The cinema is closed'], answer: 0 },
    ],
  },

  'A1.18': {
    tip: [
      'With a modal verb, the sentence forms a **bracket** (Satzklammer):',
      '- the modal verb is in position 2,',
      '- the main verb goes to the very **end** in the infinitive.',
      'Ich **will** meine Tante **besuchen**.',
      'Kannst du mir **helfen**?',
      'Everything else goes inside the bracket.',
    ],
    sentences: [
      { de: 'Ich will meine Tante {besuchen}.', en: 'I want to visit my aunt.', wrong: ['besuche', 'besucht'] },
      { de: 'Wir müssen jetzt {gehen}.', en: 'We [must|have to|need to] [go|leave] now.', wrong: ['gehe', 'geht'] },
      { de: 'Kannst du mir {helfen}?', en: 'Can you help me?', wrong: ['hilfst', 'helfe'] },
      { de: 'Er möchte einen Kaffee {trinken}.', en: 'He would like to [drink|have] [a|some] coffee.', wrong: ['trinkt', 'trinke'] },
      { de: ['Hier darf man nicht {parken}.', 'Man darf hier nicht parken.', '[Du darfst hier|Hier darfst du] nicht parken.', '[Ihr dürft hier|Hier dürft ihr] nicht parken.', '[Sie dürfen hier|Hier dürfen Sie] nicht parken.'], en: ['You [may not|are not allowed to|can not|must not] park here.', '[One|People] [may not|are not allowed to|can not] park here.', 'Parking is not allowed here.'], wrong: ['parkt', 'parke'] },
      { de: 'Ihr sollt die Hausaufgaben {machen}.', en: ['You [all|guys|] should do [the|your] homework.', 'You [all|guys|] are supposed to do [the|your] homework.'], wrong: ['macht', 'machst'] },
      { de: 'Ich kann heute nicht {kommen}.', en: ['I can not come today.', 'I am not able to come today.'], wrong: ['komme', 'kommt'] },
      { de: 'Sie will in Berlin {studieren}.', en: 'She wants to study in Berlin.', wrong: ['studiert', 'studiere'] },
      { de: 'Möchtest du etwas {essen}?', en: ['Would you like to eat something?', 'Would you like something to eat?', 'Do you want to eat something?', 'Do you want something to eat?'], wrong: ['isst', 'esse'] },
      { de: ['Wir können morgen Fußball {spielen}.', 'Morgen können wir Fußball spielen.'], en: ['We can play [football|soccer] tomorrow.', 'Tomorrow we can play [football|soccer].'], wrong: ['spielt', 'spiele'] },
    ],
    chats: [
      { prompt: { de: 'Was willst du am Wochenende machen?', en: 'What do you want to do at the weekend?' }, reply: 'Ich will lange schlafen.', replyEn: 'I want to sleep in.', wrong: ['Ich will schlafe lange.', 'Ich will lange schläft.'] },
      { prompt: { de: 'Können wir uns morgen treffen?', en: 'Can we meet tomorrow?' }, reply: 'Ja, ich kann um zehn Uhr kommen.', replyEn: 'Yes, I can come at ten o\'clock.', wrong: ['Ja, ich kann komme um zehn Uhr.', 'Ja, ich kann um zehn Uhr kommt.'] },
    ],
    reading: [
      { text: 'Lena will nächstes Jahr nach Spanien fahren. Deshalb muss sie jetzt Spanisch lernen. Sie kann schon ein bisschen sprechen.', question: 'Why is Lena learning Spanish?', options: ['She wants to go to Spain', 'She has a Spanish friend', 'She needs it for work'], answer: 0 },
    ],
  },

  'A1.19': {
    tip: [
      'Many verbs have a **separable prefix**: an, auf, aus, ein, mit, zu, zurück, fern…',
      'In a normal sentence the prefix goes to the **end**:',
      '- anfangen → Der Kurs **fängt** um neun Uhr **an**.',
      '- aufstehen → Ich **stehe** um sieben Uhr **auf**.',
      '- einkaufen → Wir **kaufen** am Samstag **ein**.',
      'In the infinitive (e.g. after a modal verb) it stays joined: Ich muss früh **aufstehen**.',
    ],
    sentences: [
      { de: 'Der Unterricht fängt um neun Uhr {an}.', en: 'The [lesson|class|lessons|classes] [start|starts|begin|begins] at nine[| o\'clock].', wrong: ['auf', 'aus'] },
      { de: 'Ich {stehe} jeden Tag um sieben Uhr auf.', en: ['I get up at seven[| o\'clock] every day.', 'Every day I get up at seven[| o\'clock].'], wrong: ['aufstehe', 'steht'] },
      { de: 'Wann kommst du {zurück}?', en: ['When are you coming back?', 'When will you come back?', 'When do you come back?'], wrong: ['zu', 'auf'] },
      { de: 'Wir kaufen am Samstag {ein}.', en: 'We [go shopping|are going shopping|shop|do the shopping] on Saturday.', wrong: ['an', 'aus'] },
      { de: 'Mach bitte das Fenster {zu}!', en: ['Please [close|shut] the window!', '[Close|Shut] the window[|,] please!'], wrong: ['an', 'ab'] },
      { de: '{Rufst} du mich heute an?', en: '[Will you call|Are you calling|Will you ring|Are you going to call] me today?', wrong: ['Anrufst', 'Ruft'] },
      { de: 'Der Zug {kommt} um acht Uhr an.', en: 'The train [arrives|is arriving] at eight[| o\'clock].', wrong: ['ankommt', 'kommen'] },
      { de: 'Siehst du gern {fern}?', en: 'Do you like [watching|to watch] [TV|television]?', wrong: ['an', 'weg'] },
      { de: 'Ich räume heute mein Zimmer {auf}.', en: 'I [am tidying|tidy|will tidy|am cleaning up|will clean up] my room today.', wrong: ['an', 'ab'] },
      { de: 'Kommst du {mit}?', en: 'Are you coming [along|with us|with me|too]?', wrong: ['ein', 'zu'] },
      { de: 'Er {macht} das Licht aus.', en: ['He [turns|is turning|switches|is switching] off the light.', 'He [turns|is turning|switches|is switching] the light off.'], wrong: ['ausmacht', 'machen'] },
    ],
    chats: [
      { prompt: { de: 'Wann stehst du am Sonntag auf?', en: 'When do you get up on Sunday?' }, reply: 'Ich stehe erst um zehn Uhr auf.', replyEn: 'I don\'t get up until ten o\'clock.', wrong: ['Ich aufstehe erst um zehn Uhr.', 'Ich stehe auf erst um zehn Uhr.'] },
      { prompt: { de: 'Wann fängt der Film an?', en: 'When does the film start?' }, reply: 'Er fängt um acht Uhr an.', replyEn: 'It starts at eight o\'clock.', wrong: ['Er anfängt um acht Uhr.', 'Er fangen um acht Uhr an.'] },
    ],
    reading: [
      { text: 'Jeden Morgen steht Herr Weber um sechs Uhr auf. Um sieben Uhr fährt er los. Am Abend kommt er um sechs Uhr zurück und sieht fern.', question: 'What time does Mr Weber leave the house?', options: ['At seven', 'At six', 'At eight'], answer: 0 },
    ],
  },

  'A1.20': {
    tip: [
      'The **imperative** gives instructions. There are three forms:',
      '- **du**: verb stem, no pronoun — **Geh** nach Hause! **Komm** mit!',
      '- **ihr**: like the present tense, no pronoun — **Geht** nach Hause!',
      '- **Sie**: verb first, then Sie — **Gehen Sie** nach Hause!',
      'e → i verbs keep the change in the du-form: sprechen → **Sprich**! lesen → **Lies**! nehmen → **Nimm**!',
      'But a → ä does not: fahren → **Fahr**!',
      'sein is irregular: **Sei** / **Seid** / **Seien Sie** leise!',
    ],
    sentences: [
      { de: ['{Geh} bitte nach Hause!', 'Geht bitte nach Hause!', 'Gehen Sie bitte nach Hause!'], en: ['Please go home!', 'Go home[|,] please!'], wrong: ['Gehst', 'Gehen'] },
      { de: ['{Kommt} bitte mit!', 'Komm bitte mit!', 'Kommen Sie bitte mit!'], en: ['Please come [along|with me|with us]!', 'Come [along|with me|with us][|,] please!'], wrong: ['Kommst', 'Kommen'] },
      { de: ['{Kommen} Sie bitte herein!', 'Komm bitte herein!', 'Kommt bitte herein!'], en: ['Please come in!', 'Come in[|,] please!'], wrong: ['Kommt', 'Komm'] },
      { de: ['{Hilf} mir bitte!', 'Helft mir bitte!', 'Helfen Sie mir bitte!'], en: ['Please help me!', 'Help me[|,] please!'], wrong: ['Helf', 'Hilfst'] },
      { de: ['{Sprich} bitte langsam!', 'Sprecht bitte langsam!', 'Sprechen Sie bitte langsam!'], en: ['Please speak slowly!', 'Speak slowly[|,] please!'], wrong: ['Sprech', 'Sprichst'] },
      { de: ['{Seid} bitte leise!', 'Sei bitte leise!', 'Seien Sie bitte leise!'], en: ['Please be quiet!', 'Be quiet[|,] please!'], wrong: ['Sind', 'Ist'] },
      { de: ['{Nimm} doch noch ein Stück Kuchen!', 'Nehmt doch noch ein Stück Kuchen!', 'Nehmen Sie doch noch ein Stück Kuchen!'], en: ['[Have|Take] another piece of cake!', '[Have|Take] another slice of cake!'], wrong: ['Nehm', 'Nimmst'] },
      { de: ['{Warte} hier!', 'Wartet hier!', 'Warten Sie hier!'], en: 'Wait here!', wrong: ['Wartest', 'Warten'] },
      { de: ['{Sei} nicht so traurig!', 'Seid nicht so traurig!', 'Seien Sie nicht so traurig!'], en: 'Do not be so sad!', wrong: ['Bist', 'Ist'] },
      { de: ['{Lies} den Text!', 'Lest den Text!', 'Lesen Sie den Text!'], en: 'Read the text!', wrong: ['Les', 'Liest'] },
      { de: ['{Fahren} Sie bitte langsamer!', 'Fahr bitte langsamer!', 'Fahrt bitte langsamer!'], en: ['Please drive [more slowly|slower]!', 'Drive [more slowly|slower][|,] please!'], wrong: ['Fährt', 'Fährst'] },
    ],
    chats: [
      { prompt: { de: 'Ich verstehe das nicht.', en: "I don't understand that." }, reply: 'Hör gut zu, ich erkläre es noch einmal.', replyEn: "Listen carefully, I'll explain it again.", wrong: ['Hörst gut zu, ich erkläre es noch einmal.', 'Hören gut zu, ich erkläre es noch einmal.'] },
      { prompt: { de: 'Mir ist kalt.', en: "I'm cold." }, reply: 'Dann zieh doch eine Jacke an!', replyEn: 'Then put on a jacket!', wrong: ['Dann ziehst doch eine Jacke an!', 'Dann ziehen doch eine Jacke an!'] },
    ],
    reading: [
      { text: 'Mama schreibt auf einen Zettel: „Kauf bitte Brot und Milch! Füttere die Katze und mach deine Hausaufgaben!“', question: 'Which animal should the child feed?', options: ['The cat', 'The dog', 'The fish'], answer: 0 },
    ],
  },

  'A1.21': {
    tip: [
      '**und** (and), **oder** (or), **aber** (but) and **denn** (because) join two sentences.',
      'They do not change the word order — the verb stays in position 2 after them:',
      '- Ich bleibe zu Hause, **denn** ich **bin** krank.',
      '- Das Hotel ist schön, **aber** teuer.',
      'Put a comma before aber and denn.',
    ],
    sentences: [
      { de: 'Ich trinke Kaffee {und} esse ein Brötchen.', en: 'I [drink|am drinking] coffee and [eat|am eating] a [roll|bread roll].', wrong: ['denn', 'weil'] },
      { de: 'Möchten Sie Tee {oder} Kaffee?', en: 'Would you like tea or coffee?', wrong: ['denn', 'aber'] },
      { de: 'Das Hotel ist schön, {aber} teuer.', en: 'The hotel is [nice|beautiful|lovely][|,] but expensive.', wrong: ['denn', 'oder'] },
      { de: 'Ich bleibe zu Hause, {denn} ich bin krank.', en: 'I [am staying|stay|will stay] [at home|home][|,] [because|as|since] I am [sick|ill].', wrong: ['aber', 'oder'] },
      { de: 'Er ist müde, {aber} er arbeitet noch.', en: ['He is tired[|,] but he is still working.', 'He is tired[|,] but he still works.'], wrong: ['oder', 'denn'] },
      { de: 'Wir gehen ins Kino {oder} wir bleiben hier.', en: 'We [go|are going|will go] to the [cinema|movies] or we [stay|will stay|are staying] here.', wrong: ['denn', 'aber'] },
      { de: 'Ich lerne Deutsch, {denn} ich wohne in Wien.', en: 'I [am learning|learn] German[|,] [because|as|since] I live in Vienna.', wrong: ['oder', 'und'] },
      { de: 'Anna {und} Tom sind Geschwister.', en: 'Anna and Tom are [siblings|brother and sister].', wrong: ['oder', 'aber'] },
      { de: 'Es regnet, {aber} es ist warm.', en: 'It is raining[|,] but it is warm.', wrong: ['denn', 'oder'] },
      { de: 'Er kommt nicht, denn er {hat} keine Zeit.', en: 'He [is not coming|does not come][|,] [because|as|since] he [has no|does not have] time.', wrong: ['haben', 'hast'] },
    ],
    chats: [
      { prompt: { de: 'Kommst du heute mit?', en: 'Are you coming along today?' }, reply: 'Nein, denn ich muss arbeiten.', replyEn: 'No, because I have to work.', wrong: ['Nein, denn ich arbeiten muss.', 'Nein, denn muss ich arbeiten.'] },
      { prompt: { de: 'Möchtest du Wasser oder Saft?', en: 'Would you like water or juice?' }, reply: 'Saft, bitte.', replyEn: 'Juice, please.', wrong: ['Ja, bitte.', 'Nein, ich bin Saft.'] },
    ],
    reading: [
      { text: 'Ich mag den Sommer, denn es ist warm. Im Winter ist es kalt, aber ich gehe gern Ski fahren.', question: 'Why does the writer like summer?', options: ['Because it is warm', 'Because of skiing', 'Because it is cold'], answer: 0 },
    ],
  },

  'A1.22': {
    tip: [
      '**dann** (then), **zuerst** / **erst** (first) and **danach** (afterwards) are adverbs, not joining words.',
      'When they start a clause they take position 1, so the verb comes next and the subject follows it:',
      '- Zuerst frühstücke ich, **dann gehe ich** zur Arbeit.',
      'Not: "dann ich gehe".',
    ],
    sentences: [
      { de: 'Zuerst frühstücke ich, dann {gehe ich} zur Arbeit.', en: 'First I [have|eat] breakfast[|,] [|and] then I [go|walk] to work.', wrong: ['ich gehe', 'gehen ich'] },
      { de: 'Ich mache die Hausaufgaben, dann {spiele ich} Fußball.', en: ['I do [the|my] homework[|,] [|and] then I play [football|soccer].', 'I [will do|am doing] [the|my] homework[|,] [|and] then I [will play|am playing|play] [football|soccer].'], wrong: ['ich spiele', 'spielen ich'] },
      { de: 'Wir kaufen ein, dann {kochen wir}.', en: 'We [go shopping|shop|do the shopping][|,] [|and] then we [cook|are cooking|will cook].', wrong: ['wir kochen', 'kocht wir'] },
      { de: 'Erst lernst du, dann {darfst du} fernsehen.', en: 'First you [study|learn][|,] [|and] then you [may|can|are allowed to] watch [TV|television].', wrong: ['du darfst', 'dürfen du'] },
      { de: 'Zuerst fahren wir nach Köln, dann {fahren wir} nach Bonn.', en: 'First we [go|drive|travel|are going|will go] to Cologne[|,] [|and] then we [go|drive|travel|are going|will go] to Bonn.', wrong: ['wir fahren', 'fahrt wir'] },
      { de: 'Ich dusche, dann {ziehe ich} mich an.', en: 'I [shower|take a shower|have a shower][|,] [|and] then I get dressed.', wrong: ['ich ziehe', 'ziehen ich'] },
      { de: 'Wir essen zu Abend, dann {sehen wir} einen Film.', en: ['We [eat|have] dinner[|,] [|and] then we [watch|see] a [film|movie].', 'We [are having|will have] dinner[|,] [|and] then we [are watching|will watch] a [film|movie].'], wrong: ['wir sehen', 'seht wir'] },
      { de: 'Zuerst ruft er an, dann {kommt er}.', en: 'First he [calls|phones|rings|will call][|,] [|and] then he [comes|will come|is coming].', wrong: ['er kommt', 'kommen er'] },
    ],
    chats: [
      { prompt: { de: 'Was machst du nach der Arbeit?', en: 'What do you do after work?' }, reply: 'Ich gehe einkaufen, dann koche ich.', replyEn: 'I go shopping, then I cook.', wrong: ['Ich gehe einkaufen, dann ich koche.', 'Ich gehe einkaufen, dann kochen ich.'] },
      { prompt: { de: 'Wie komme ich zum Bahnhof?', en: 'How do I get to the train station?' }, reply: 'Gehen Sie geradeaus, dann sehen Sie den Bahnhof.', replyEn: 'Go straight ahead, then you will see the station.', wrong: ['Gehen Sie geradeaus, dann Sie sehen den Bahnhof.', 'Gehen Sie geradeaus, dann sieht Sie den Bahnhof.'] },
    ],
    reading: [
      { text: 'Am Morgen trinke ich zuerst einen Kaffee. Dann lese ich die Zeitung. Danach fahre ich mit dem Bus zur Arbeit.', question: 'What does the writer do first in the morning?', options: ['Drinks a coffee', 'Reads the newspaper', 'Takes the bus'], answer: 0 },
    ],
  },

  'A1.23': {
    tip: [
      'Some common verbs take the **dative** instead of the accusative:',
      '- **helfen** (help), **danken** (thank), **gehören** (belong to), **gefallen** (please / be liked by)',
      'Dative pronouns: **mir, dir, ihm, ihr, uns, euch, ihnen / Ihnen**',
      '- Kann ich **dir** helfen? — Can I help you?',
      '- Das Buch gehört **mir**. — The book belongs to me.',
      '- Es geht **mir** gut. — I am fine.',
      'The question word is **wem?** (to whom?).',
    ],
    sentences: [
      { de: 'Kann ich {dir} helfen?', en: 'Can I help you?', wrong: ['dich', 'du'] },
      { de: 'Ich danke {Ihnen} sehr.', en: ['Thank you very much.', 'I thank you very much.', 'Thank you so much.'], wrong: ['Sie', 'dich'] },
      { de: '{Wem} gehört die Jacke?', en: ['Who does the jacket belong to?', 'To whom does the jacket belong?', 'Whose jacket is [it|this|that]?'], wrong: ['Wer', 'Wen'] },
      { de: 'Es geht {mir} gut.', en: ['I am [fine|well|good|doing well|doing fine].', 'I feel good.'], wrong: ['mich', 'ich'] },
      { de: 'Das Buch gehört {mir}.', en: ['The book belongs to me.', 'The book is mine.'], wrong: ['mich', 'ich'] },
      { de: 'Der Film gefällt {uns}.', en: ['We like the [film|movie].', 'The [film|movie] pleases us.'], wrong: ['wir', 'unser'] },
      { de: 'Hilfst du {mir}?', en: '[Will you help|Are you helping|Can you help|Do you help] me?', wrong: ['mich', 'ich'] },
      { de: 'Wie geht es {dir}?', en: ['How are you?', 'How are you doing?'], wrong: ['dich', 'du'] },
      { de: 'Ich helfe {ihm}.', en: 'I [help|am helping|will help] him.', wrong: ['ihn', 'er'] },
      { de: 'Gefällt {dir} die Wohnung?', en: 'Do you like the [apartment|flat]?', wrong: ['dich', 'du'] },
      { de: 'Wir danken {euch}!', en: ['We thank you [all|]!', 'Thank you [all|]!', 'Thanks!'], wrong: ['ihr', 'euer'] },
      { de: 'Das Auto gehört {ihr}.', en: ['The car belongs to her.', 'The car is hers.', 'It is her car.'], wrong: ['sie', 'ihn'] },
    ],
    chats: [
      { prompt: { de: 'Wie geht es Ihnen?', en: 'How are you?' }, reply: 'Danke, es geht mir gut.', replyEn: "Thanks, I'm fine.", wrong: ['Danke, es geht mich gut.', 'Danke, es geht ich gut.'] },
      { prompt: { de: 'Gefällt dir das Geschenk?', en: 'Do you like the present?' }, reply: 'Ja, es gefällt mir sehr.', replyEn: 'Yes, I like it a lot.', wrong: ['Ja, es gefällt mich sehr.', 'Ja, ich gefällt es sehr.'] },
    ],
    reading: [
      { text: 'Mein Opa ist alt und kann nicht gut sehen. Ich helfe ihm jeden Samstag beim Einkaufen. Er dankt mir immer mit einem Stück Schokolade.', question: 'How does Grandpa thank the writer?', options: ['With a piece of chocolate', 'With money', 'With a book'], answer: 0 },
    ],
  },

  'A1.24': {
    tip: [
      'These prepositions are always followed by the **dative**: **aus, bei, mit, nach, seit, von, zu**.',
      'Dative articles: der → **dem**, die → **der**, das → **dem**, ein → **einem**, eine → **einer**.',
      '- mit **dem** Auto, aus **der** Schweiz, bei **meiner** Freundin',
      'Short forms: zu dem → **zum**, zu der → **zur**, von dem → **vom**, bei dem → **beim**.',
    ],
    sentences: [
      { de: 'Ich fahre mit {dem} Auto.', en: ['I [go|drive|travel|am going|am driving] by car.', 'I [go|drive|travel] with the car.'], wrong: ['den', 'das'] },
      { de: 'Er kommt aus {der} Schweiz.', en: 'He [comes|is] from Switzerland.', wrong: ['die', 'dem'] },
      { de: 'Ich wohne bei {meiner} Freundin.', en: ['I [live|am living|am staying] with my [girlfriend|friend].', "I [live|am staying] at my [girlfriend's|friend's][| place| house]."], wrong: ['meine', 'meinem'] },
      { de: ['Nach {dem} Essen gehen wir spazieren.', 'Wir gehen nach dem Essen spazieren.'], en: ['After [the meal|eating|dinner|lunch][|,] we [go|are going|will go] for a walk.', 'We [go|are going|will go] for a walk after [the meal|eating|dinner|lunch].'], wrong: ['das', 'den'] },
      { de: 'Wir gehen zu {meinem} Bruder.', en: ["We [go|are going] to my brother's[| place| house].", 'We [go|are going] to see my brother.'], wrong: ['mein', 'meinen'] },
      { de: 'Das Geschenk ist von {meiner} Mutter.', en: 'The [present|gift] is from my mother.', wrong: ['meine', 'meinen'] },
      { de: 'Ich gehe {zum} Arzt.', en: ['I [go|am going] to the doctor.', "I [go|am going] to the doctor's."], wrong: ['zu', 'zur'] },
      { de: 'Sie geht {zur} Schule.', en: 'She [goes|is going] to school.', wrong: ['zum', 'zu'] },
      { de: 'Ich komme gerade aus {dem} Kino.', en: 'I [am just coming|have just come|just came] from the [cinema|movies|movie theater|movie theatre].', wrong: ['das', 'der'] },
      { de: 'Er spricht mit {seinem} Chef.', en: 'He [is speaking|speaks|is talking|talks] [with|to] his boss.', wrong: ['sein', 'seinen'] },
      { de: 'Kommst du mit {mir}?', en: ['Are you coming with me?', 'Will you come with me?'], wrong: ['mich', 'ich'] },
      { de: 'Wir fahren mit {der} U-Bahn.', en: ['We [go|travel|are going|are travelling|are traveling] by [subway|underground|metro|tube].', 'We [take|are taking] the [subway|underground|metro|tube].'], wrong: ['die', 'dem'] },
    ],
    chats: [
      { prompt: { de: 'Wie kommst du zur Arbeit?', en: 'How do you get to work?' }, reply: 'Ich fahre mit dem Fahrrad.', replyEn: 'I go by bike.', wrong: ['Ich fahre mit das Fahrrad.', 'Ich fahre mit den Fahrrad.'] },
      { prompt: { de: 'Woher kommt Maria?', en: 'Where is Maria from?' }, reply: 'Sie kommt aus Italien.', replyEn: 'She is from Italy.', wrong: ['Sie kommt aus die Italien.', 'Sie kommt von Italien.'] },
    ],
    reading: [
      { text: 'Nach der Schule geht Ben zu seinem Freund Leon. Sie spielen zusammen. Um sechs Uhr fährt Ben mit dem Bus nach Hause.', question: 'How does Ben get home?', options: ['By bus', 'By bike', 'On foot'], answer: 0 },
    ],
  },
};
