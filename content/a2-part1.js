// A2 grammar content, units A2.01–A2.11. Format: see content/README.md

export default {
  'A2.01': {
    tip: [
      'The **dative** marks the indirect object — the person who receives something (to whom? = **wem?**).',
      '- der → **dem**, die → **der**, das → **dem**, plural die → **den** (+ -n on the noun)',
      '- ein → **einem**, eine → **einer**, mein → **meinem**, meine → **meiner**',
      'Ich gebe **dem** Mann das Buch. — I give the man the book.',
      'Er zeigt **den** Kinder**n** die Stadt. — Plural nouns add -n in the dative (unless they end in -n or -s).',
    ],
    sentences: [
      { de: 'Ich gebe {dem} Mann das Buch.', en: ['I [give|am giving] the man the book.', 'I [give|am giving] the book to the man.'], wrong: ['den', 'der'] },
      { de: 'Sie hilft {der} Frau.', en: 'She [helps|is helping] the woman.', wrong: ['die', 'dem'] },
      { de: 'Wir schenken {dem} Kind einen Ball.', en: ['We [give|are giving] the child a ball.', 'We [give|are giving] a ball to the child.'], wrong: ['das', 'den'] },
      { de: 'Er zeigt {den} Kindern die Stadt.', en: ['He [shows|is showing] the children the [city|town].', 'He [shows|is showing] the [city|town] to the children.'], wrong: ['die', 'der'] },
      { de: 'Ich schreibe {einer} Freundin eine Karte.', en: ['I [write|am writing] a friend a [card|postcard].', 'I [write|am writing] a [card|postcard] to a friend.'], wrong: ['eine', 'einem'] },
      { de: 'Das Fahrrad gehört {meinem} Bruder.', en: 'The [bike|bicycle] belongs to my brother.', wrong: ['meinen', 'mein'] },
      { de: 'Wir danken {unseren} Eltern.', en: 'We thank our parents.', wrong: ['unsere', 'unserem'] },
      { de: 'Der Kellner bringt {dem} Gast die Suppe.', en: ['The waiter [brings|is bringing] the guest the soup.', 'The waiter [brings|is bringing] the soup to the guest.'], wrong: ['den', 'der'] },
      { de: '{Wem} gibst du den Schlüssel?', en: ['Who are you giving the key to?', 'To whom are you giving the key?', 'Who do you give the key to?'], wrong: ['Wen', 'Wer'] },
      { de: 'Ich erkläre {einem} Kollegen das Problem.', en: ['I [explain|am explaining] the problem to a colleague.', 'I [explain|am explaining] a colleague the problem.'], wrong: ['einen', 'einer'] },
      { de: 'Er antwortet {dem} Lehrer nicht.', en: 'He [does not answer|is not answering] the teacher.', wrong: ['den', 'der'] },
    ],
    chats: [
      { prompt: { de: 'Wem gehört die Tasche?', en: 'Who does the bag belong to?' }, reply: 'Sie gehört der Lehrerin.', replyEn: 'It belongs to the teacher.', wrong: ['Sie gehört die Lehrerin.', 'Sie gehört den Lehrerin.'] },
      { prompt: { de: 'Was schenkst du deiner Mutter?', en: 'What are you giving your mother?' }, reply: 'Ich schenke ihr Blumen.', replyEn: "I'm giving her flowers.", wrong: ['Ich schenke sie Blumen.', 'Ich schenke ihn Blumen.'] },
    ],
    reading: [
      { text: 'Zum Geburtstag schenkt Paul seiner Schwester ein Buch. Seinem Vater gibt er eine Flasche Wein, und den Kindern bringt er Schokolade mit.', question: 'What does Paul give his father?', options: ['A bottle of wine', 'A book', 'Chocolate'], answer: 0 },
    ],
  },

  'A2.02': {
    tip: [
      'Personal pronouns in the dative:',
      '- ich → **mir**, du → **dir**',
      '- er → **ihm**, sie → **ihr**, es → **ihm**',
      '- wir → **uns**, ihr → **euch**, sie → **ihnen**, Sie → **Ihnen**',
      'Kannst du **mir** helfen? — Das Kleid gefällt **ihr**.',
      'Some feelings are expressed with the dative: **Mir** ist kalt. — I am cold.',
    ],
    sentences: [
      { de: 'Kannst du {mir} helfen?', en: 'Can you help me?', wrong: ['mich', 'ich'] },
      { de: 'Ich gebe {dir} meine Nummer.', en: 'I [give|am giving|will give] you my number.', wrong: ['dich', 'du'] },
      { de: 'Wir schreiben {ihm} eine E-Mail.', en: ['We [write|are writing|will write] him an [email|e-mail].', 'We [write|are writing|will write] an [email|e-mail] to him.'], wrong: ['ihn', 'er'] },
      { de: 'Das Kleid gefällt {ihr} sehr.', en: ['She likes the dress [a lot|very much].', 'She really likes the dress.'], wrong: ['sie', 'ihn'] },
      { de: 'Er zeigt {uns} sein neues Auto.', en: 'He [shows|is showing] us his new car.', wrong: ['wir', 'unser'] },
      { de: 'Ich bringe {euch} etwas mit.', en: ['I will bring you [guys|all|] something.', 'I am bringing you [guys|all|] something.'], wrong: ['ihr', 'euer'] },
      { de: 'Wie geht es {Ihnen}?', en: ['How are you?', 'How are you doing?'], wrong: ['Sie', 'dich'] },
      { de: 'Die Kinder? Ich lese {ihnen} eine Geschichte vor.', en: ['The children? I [read|am reading|will read] them a story.', 'The children? I [read|am reading|will read] a story to them.'], wrong: ['sie', 'ihn'] },
      { de: 'Schmeckt {dir} der Kuchen?', en: ['Do you like the cake?', 'Does the cake taste good to you?'], wrong: ['dich', 'du'] },
      { de: '{Mir} ist kalt.', en: ['I am cold.', 'I feel cold.'], wrong: ['Ich', 'Mich'] },
      { de: 'Meine Oma? Ich helfe {ihr} im Garten.', en: 'My [grandma|grandmother]? I [help|am helping] her in the garden.', wrong: ['sie', 'ihm'] },
    ],
    chats: [
      { prompt: { de: 'Soll ich dir helfen?', en: 'Shall I help you?' }, reply: 'Ja, gern! Kannst du mir die Tasche geben?', replyEn: 'Yes, please! Can you give me the bag?', wrong: ['Ja, gern! Kannst du mich die Tasche geben?', 'Ja, gern! Kannst du ich die Tasche geben?'] },
      { prompt: { de: 'Gefällt euch die Musik?', en: 'Do you all like the music?' }, reply: 'Ja, sie gefällt uns sehr.', replyEn: 'Yes, we like it a lot.', wrong: ['Ja, sie gefällt wir sehr.', 'Ja, sie gefällt euch sehr.'] },
    ],
    reading: [
      { text: 'Lena hat morgen eine Prüfung. Ihr Bruder hilft ihr beim Lernen. Er erklärt ihr die Grammatik, und sie kocht ihm dafür ein Abendessen.', question: 'What does Lena do for her brother?', options: ['She cooks him dinner', 'She explains grammar to him', 'She helps him study'], answer: 0 },
    ],
  },

  'A2.03': {
    tip: [
      'Many verbs take a **person in the dative** and a **thing in the accusative**: geben, schenken, zeigen, bringen, schicken, erklären, leihen, kaufen.',
      'Word order:',
      '- two nouns: dative before accusative — Ich gebe **dem Mann das Buch**.',
      '- the thing is a pronoun: it comes first — Ich gebe **es dem Mann**.',
      '- two pronouns: accusative before dative — Ich gebe **es ihm**.',
    ],
    sentences: [
      { de: 'Ich schicke {meiner} Mutter ein Paket.', en: ['I [send|am sending|will send] my mother a [parcel|package].', 'I [send|am sending|will send] a [parcel|package] to my mother.'], wrong: ['meine', 'meinem'] },
      { de: 'Kannst du {mir} das Salz geben?', en: ['Can you [give|pass] me the salt?', 'Can you [give|pass] the salt to me?'], wrong: ['mich', 'ich'] },
      { de: 'Er leiht {seinem} Freund sein Fahrrad.', en: ['He [lends|is lending] his friend his [bike|bicycle].', 'He [lends|is lending] his [bike|bicycle] to his friend.'], wrong: ['seinen', 'sein'] },
      { de: 'Die Lehrerin erklärt {den} Schülern die Aufgabe.', en: ['The teacher [explains|is explaining] the [task|exercise|assignment] to the [students|pupils].', 'The teacher [explains|is explaining] the [students|pupils] the [task|exercise|assignment].'], wrong: ['die', 'der'] },
      { de: 'Wir zeigen {euch} die Fotos.', en: ['We [will show|are showing|show] you [guys|] the photos.', 'We [will show|are showing|show] the photos to you [guys|all|].'], wrong: ['ihr', 'euer'] },
      { de: 'Ich kaufe {meinem} Sohn ein Eis.', en: ['I [buy|am buying|will buy] my son [an|some] ice cream.', 'I [buy|am buying|will buy] [an|some] ice cream for my son.'], wrong: ['meinen', 'mein'] },
      { de: 'Bringst du {mir} einen Kaffee?', en: ['[Will|Can] you bring me a coffee?', 'Are you bringing me a coffee?'], wrong: ['mich', 'ich'] },
      { de: 'Sie schenkt {ihrem} Mann eine Uhr.', en: ['She [gives|is giving] her husband a [watch|clock].', 'She [gives|is giving] a [watch|clock] to her husband.'], wrong: ['ihren', 'ihre'] },
      { de: 'Das Buch? Ich gebe {es} dir morgen.', en: ['The book? I will give it to you tomorrow.', 'The book? I am giving it to you tomorrow.', 'The book? I will give you it tomorrow.'], wrong: ['ihn', 'ihm'] },
      { de: 'Der Arzt gibt {dem} Patienten eine Tablette.', en: ['The doctor [gives|is giving] the patient a [tablet|pill].', 'The doctor [gives|is giving] a [tablet|pill] to the patient.'], wrong: ['das', 'der'] },
    ],
    chats: [
      { prompt: { de: 'Was schenkst du deinem Vater zum Geburtstag?', en: 'What are you giving your father for his birthday?' }, reply: 'Ich schenke ihm ein Buch.', replyEn: "I'm giving him a book.", wrong: ['Ich schenke ihn ein Buch.', 'Ich schenke er ein Buch.'] },
      { prompt: { de: 'Kannst du mir deinen Stift leihen?', en: 'Can you lend me your pen?' }, reply: 'Ja, ich gebe ihn dir gleich.', replyEn: "Yes, I'll give it to you right away.", wrong: ['Ja, ich gebe ihm dir gleich.', 'Ja, ich gebe du ihn gleich.'] },
    ],
    reading: [
      { text: 'Frau Klein ist neu im Büro. Ihr Kollege zeigt ihr das Gebäude und erklärt ihr den Computer. Am Mittag bringt er ihr einen Kaffee.', question: 'What does the colleague bring Frau Klein at noon?', options: ['A coffee', 'A computer', 'Lunch'], answer: 0 },
    ],
  },

  'A2.04': {
    tip: [
      'Nine prepositions can take **dative or accusative**: an, auf, hinter, in, neben, über, unter, vor, zwischen.',
      '- **Wo?** (where — position) → **dative**: Ich bin in **der** Küche.',
      '- **Wohin?** (where to — movement to a place) → **accusative**: Ich gehe in **die** Küche.',
      'Short forms: in dem → **im**, in das → **ins**, an dem → **am**, an das → **ans**.',
    ],
    sentences: [
      { de: 'Die Katze liegt auf {dem} Sofa.', en: 'The cat [is lying|lies|is] on the [sofa|couch].', wrong: ['das', 'den'] },
      { de: 'Die Katze springt auf {das} Sofa.', en: 'The cat [jumps|is jumping] [onto|on] the [sofa|couch].', wrong: ['dem', 'der'] },
      { de: 'Ich bin in {der} Küche.', en: 'I am in the kitchen.', wrong: ['die', 'den'] },
      { de: 'Ich gehe in {die} Küche.', en: 'I [am going|go] [into|to] the kitchen.', wrong: ['der', 'dem'] },
      { de: 'Das Bild hängt über {dem} Bett.', en: 'The picture [hangs|is hanging|is] [above|over] the bed.', wrong: ['das', 'den'] },
      { de: 'Er hängt das Bild über {das} Bett.', en: 'He [hangs|is hanging] the picture [above|over] the bed.', wrong: ['dem', 'der'] },
      { de: 'Der Hund schläft unter {dem} Tisch.', en: 'The dog [sleeps|is sleeping] under the table.', wrong: ['den', 'der'] },
      { de: 'Wir fahren an {den} See.', en: 'We [are going|go|drive|are driving] to the lake.', wrong: ['dem', 'der'] },
      { de: 'Das Auto steht vor {dem} Haus.', en: 'The car is [parked|standing|] in front of the house.', wrong: ['das', 'den'] },
      { de: 'Die Bank ist zwischen {dem} Kino und der Post.', en: 'The bank is between the [cinema|movie theater] and the post office.', wrong: ['das', 'den'] },
      { de: ['Stell die Flasche neben {den} Kühlschrank!', 'Stelle die Flasche neben den Kühlschrank!', 'Stellt die Flasche neben den Kühlschrank!', 'Stellen Sie die Flasche neben den Kühlschrank!'], en: '[Put|Place|Stand] the bottle [next to|beside] the [fridge|refrigerator]!', wrong: ['dem', 'der'] },
      { de: 'Wohin gehst du? – In {den} Park.', en: 'Where are you going? – [To|Into] the park.', wrong: ['dem', 'der'] },
    ],
    chats: [
      { prompt: { de: 'Wo ist mein Handy?', en: 'Where is my phone?' }, reply: 'Es liegt auf dem Tisch.', replyEn: "It's on the table.", wrong: ['Es liegt auf den Tisch.', 'Es liegt auf der Tisch.'] },
      { prompt: { de: 'Wohin legst du die Zeitung?', en: 'Where are you putting the newspaper?' }, reply: 'Ich lege sie auf den Stuhl.', replyEn: "I'm putting it on the chair.", wrong: ['Ich lege sie auf dem Stuhl.', 'Ich lege sie auf der Stuhl.'] },
    ],
    reading: [
      { text: 'In meinem Zimmer steht ein Bett an der Wand. Über dem Bett hängt ein Poster. Neben dem Fenster steht ein Schreibtisch, und unter dem Schreibtisch schläft meine Katze.', question: 'Where does the cat sleep?', options: ['Under the desk', 'On the bed', 'Next to the window'], answer: 0 },
    ],
  },

  'A2.05': {
    tip: [
      'Putting something somewhere (movement, **accusative**, regular verbs):',
      '- **stellen** (upright), **legen** (flat), **setzen** (seated), **hängen** (hang up)',
      'Where something is (position, **dative**, irregular verbs):',
      '- **stehen**, **liegen**, **sitzen**, **hängen**',
      'Ich **stelle** die Vase auf **den** Tisch. → Die Vase **steht** auf **dem** Tisch.',
      'Perfect: ich habe es gelegt / es hat gelegen; ich habe es gehängt / es hat gehangen.',
    ],
    sentences: [
      { de: 'Ich {stelle} die Vase auf den Tisch.', en: 'I [put|am putting|place|stand] the vase on the table.', wrong: ['stehe', 'liege'] },
      { de: 'Die Vase {steht} auf dem Tisch.', en: 'The vase [is|stands|is standing] on the table.', wrong: ['stellt', 'legt'] },
      { de: 'Er {legt} das Handy auf das Bett.', en: 'He [puts|is putting|lays] the [phone|mobile] on the bed.', wrong: ['liegt', 'steht'] },
      { de: 'Das Handy {liegt} auf dem Bett.', en: 'The [phone|mobile] [is|lies|is lying] on the bed.', wrong: ['legt', 'stellt'] },
      { de: 'Das Kind {sitzt} auf dem Stuhl.', en: 'The child [is sitting|sits] on the chair.', wrong: ['setzt', 'sitzen'] },
      { de: 'Die Mutter {setzt} das Kind auf den Stuhl.', en: 'The mother [puts|is putting|sits|seats] the child on the chair.', wrong: ['sitzt', 'sitzen'] },
      { de: 'Ich {hänge} die Jacke an den Haken.', en: 'I [hang|am hanging] the jacket on the hook.', wrong: ['hängt', 'hing'] },
      { de: 'Die Jacke {hängt} an der Tür.', en: 'The jacket [hangs|is hanging|is] on the door.', wrong: ['hänge', 'hängen'] },
      { de: 'Ich habe die Schlüssel auf den Tisch {gelegt}.', en: ['I [have put|put|laid|have laid] the keys on the table.'], wrong: ['gelegen', 'geliegt'] },
      { de: 'Die Schlüssel haben auf dem Tisch {gelegen}.', en: ['The keys [were lying|lay|were] on the table.', 'The keys have been lying on the table.'], wrong: ['gelegt', 'geliegt'] },
      { de: ['{Stell} die Milch bitte in den Kühlschrank!', 'Stelle die Milch bitte in den Kühlschrank!', 'Stellt die Milch bitte in den Kühlschrank!', 'Stellen Sie die Milch bitte in den Kühlschrank!'], en: ['Please put the milk in the [fridge|refrigerator]!', 'Put the milk in the [fridge|refrigerator][|,] please!'], wrong: ['Steh', 'Steht'] },
    ],
    chats: [
      { prompt: { de: 'Wo steht das Wörterbuch?', en: 'Where is the dictionary?' }, reply: 'Es steht im Regal.', replyEn: "It's on the shelf.", wrong: ['Es stellt im Regal.', 'Es steht ins Regal.'] },
      { prompt: { de: 'Wohin hast du die Bilder gehängt?', en: 'Where did you hang the pictures?' }, reply: 'Ich habe sie ins Wohnzimmer gehängt.', replyEn: 'I hung them in the living room.', wrong: ['Ich habe sie im Wohnzimmer gehangen.', 'Ich habe sie ins Wohnzimmer gehangen.'] },
    ],
    reading: [
      { text: 'Nach dem Einkaufen stellt Jan die Getränke in den Keller und legt das Brot auf den Tisch. Die Butter stellt er in den Kühlschrank.', question: 'Where does Jan put the bread?', options: ['On the table', 'In the cellar', 'In the fridge'], answer: 0 },
    ],
  },

  'A2.06': {
    tip: [
      'More time prepositions:',
      '- **seit** + dative — since / for (still true now): Ich wohne **seit** drei Jahr**en** hier. German uses the **present** tense here.',
      '- **bis** — until: bis morgen, bis acht Uhr, bis zum Sonntag',
      '- **zwischen** — between: zwischen vier und fünf Uhr',
      '- **von … an** — from … on: von Montag an',
      '- **an / zu** + holidays: an Ostern, zu Weihnachten',
      '- **über** — more than: über eine Stunde',
    ],
    sentences: [
      { de: 'Ich wohne {seit} drei Jahren in Berlin.', en: 'I have [lived|been living] in Berlin for three years.', wrong: ['vor', 'für'] },
      { de: 'Wir warten {seit} einer Stunde.', en: 'We have been waiting for [an|one] hour.', wrong: ['für', 'vor'] },
      { de: 'Der Laden ist {bis} acht Uhr geöffnet.', en: 'The [shop|store] is open [until|till] eight[| o\'clock].', wrong: ['seit', 'zwischen'] },
      { de: '{Bis} morgen!', en: ['Until tomorrow!', 'See you tomorrow!', 'Till tomorrow!'], wrong: ['Seit', 'Um'] },
      { de: 'Ich komme {zwischen} vier und fünf Uhr.', en: 'I [will come|am coming|come] between four and five[| o\'clock].', wrong: ['von', 'seit'] },
      { de: 'Was machst du {an} Ostern?', en: 'What are you doing [at|for|over] Easter?', wrong: ['im', 'um'] },
      { de: ['Von Montag {an} habe ich Urlaub.', 'Ab Montag habe ich Urlaub.', 'Ich habe ab Montag Urlaub.', 'Ich habe von Montag an Urlaub.'], en: ['From Monday[| on][|,] I [am|will be] on [holiday|vacation].', 'Starting Monday[|,] I [am|will be] on [holiday|vacation].', 'I [am|will be] on [holiday|vacation] from Monday[| on].'], wrong: ['bis', 'seit'] },
      { de: 'Er wartet schon {über} eine Stunde.', en: 'He has [already|] been waiting [for|] [over|more than] an hour.', wrong: ['seit', 'bis'] },
      { de: '{Seit} wann lernst du Deutsch?', en: ['How long have you been learning German?', 'Since when have you been learning German?'], wrong: ['Um', 'Von'] },
      { de: 'Ich bleibe {bis} Sonntag.', en: 'I [am staying|will stay|stay] [until|till] Sunday.', wrong: ['seit', 'zwischen'] },
    ],
    chats: [
      { prompt: { de: 'Wie lange wohnst du schon hier?', en: 'How long have you lived here?' }, reply: 'Seit zwei Jahren.', replyEn: 'For two years.', wrong: ['Vor zwei Jahren.', 'Für zwei Jahren.'] },
      { prompt: { de: 'Bis wann musst du arbeiten?', en: 'Until when do you have to work?' }, reply: 'Bis sechs Uhr.', replyEn: "Until six o'clock.", wrong: ['Seit sechs Uhr.', 'Zwischen sechs Uhr.'] },
    ],
    reading: [
      { text: 'Ich lerne seit einem Jahr Deutsch. Der Kurs ist montags und mittwochs, immer von sechs bis acht Uhr. Bis Juli habe ich noch Unterricht, dann mache ich die Prüfung.', question: 'How long has the writer been learning German?', options: ['For a year', 'Since July', 'For two years'], answer: 0 },
    ],
  },

  'A2.07': {
    tip: [
      'Always **accusative**: **durch** (through), **gegen** (against / into), also für, ohne, um.',
      '- Wir gehen **durch den** Park. — Er ist **gegen einen** Baum gefahren.',
      'Two-way (dative for position, accusative for movement): **hinter** (behind), **neben** (next to).',
      '- Der Garten ist **hinter dem** Haus. — Stell den Stuhl **neben das** Fenster!',
      '**gegenüber** + dative (opposite) can come after the noun: dem Bahnhof **gegenüber**.',
    ],
    sentences: [
      { de: 'Wir gehen {durch} den Park.', en: 'We [walk|are walking|go|are going] through the park.', wrong: ['gegen', 'seit'] },
      { de: 'Das Auto ist {gegen} einen Baum gefahren.', en: ['The car [crashed|drove|ran] into a tree.', 'The car hit a tree.'], wrong: ['seit', 'bei'] },
      { de: 'Der Garten ist {hinter} dem Haus.', en: 'The garden is behind the house.', wrong: ['durch', 'gegen'] },
      { de: 'Sie wohnt {neben} der Schule.', en: 'She lives [next to|beside] the school.', wrong: ['durch', 'gegen'] },
      { de: 'Die Apotheke ist dem Bahnhof {gegenüber}.', en: ['The [pharmacy|chemist] is opposite the [station|train station].', 'The [pharmacy|chemist] is across from the [station|train station].'], wrong: ['neben', 'hinter'] },
      { de: 'Ich bin {gegen} diese Idee.', en: 'I am against this idea.', wrong: ['durch', 'seit'] },
      { de: 'Er fährt {durch} die Stadt.', en: 'He [drives|is driving] through the [city|town].', wrong: ['gegen', 'seit'] },
      { de: ['Stell den Stuhl neben {das} Fenster!', 'Stelle den Stuhl neben das Fenster!', 'Stellt den Stuhl neben das Fenster!', 'Stellen Sie den Stuhl neben das Fenster!'], en: '[Put|Place] the chair [next to|beside|by] the window!', wrong: ['dem', 'der'] },
      { de: 'Die Katze sitzt hinter {dem} Sofa.', en: 'The cat [is sitting|sits] behind the [sofa|couch].', wrong: ['das', 'den'] },
      { de: ['Wir spielen heute {gegen} Bayern München.', 'Heute spielen wir gegen Bayern München.'], en: ['We [play|are playing] against Bayern [Munich|München] today.', 'Today we [play|are playing] against Bayern [Munich|München].'], wrong: ['durch', 'seit'] },
      { de: 'Der Weg führt {durch} den Wald.', en: 'The [path|way|trail] [leads|goes] through the [forest|woods].', wrong: ['gegen', 'seit'] },
    ],
    chats: [
      { prompt: { de: 'Wo ist hier eine Bank?', en: 'Where is there a bank around here?' }, reply: 'Gleich hinter dem Supermarkt.', replyEn: 'Just behind the supermarket.', wrong: ['Gleich hinter den Supermarkt.', 'Gleich hinter der Supermarkt.'] },
      { prompt: { de: 'Bist du für oder gegen den Plan?', en: 'Are you for or against the plan?' }, reply: 'Ich bin gegen den Plan.', replyEn: "I'm against the plan.", wrong: ['Ich bin gegen dem Plan.', 'Ich bin gegen der Plan.'] },
    ],
    reading: [
      { text: 'Mein Weg zur Arbeit ist schön. Ich gehe durch einen kleinen Park und dann über eine Brücke. Mein Büro ist direkt neben dem Rathaus.', question: "Where is the writer's office?", options: ['Next to the town hall', 'In the park', 'Behind the bridge'], answer: 0 },
    ],
  },

  'A2.08': {
    tip: [
      'Past participles for all verb types:',
      '- regular: **ge**-mach-**t**, **ge**-arbeit-**et**',
      '- irregular: **ge**-les-**en**, **ge**-flog-**en** (often a vowel change: fliegen → geflogen)',
      '- separable: the **ge** goes in the middle: an**ge**rufen, zu**ge**macht, auf**ge**standen',
      '- inseparable (be-, ver-, er-, ent-, ge-, zer-) and **-ieren**: no ge — besucht, verstanden, studiert',
      'Use **sein** for movement and change (fahren, fliegen, aufstehen, ankommen) and for sein and bleiben.',
    ],
    sentences: [
      { de: ['Er hat mich gestern {angerufen}.', 'Gestern hat er mich angerufen.'], en: ['He [called|phoned|rang] me yesterday.', 'Yesterday he [called|phoned|rang] me.'], wrong: ['geanrufen', 'anrufte'] },
      { de: 'Ich habe meine Oma {besucht}.', en: 'I [visited|have visited] my [grandma|grandmother|granny].', wrong: ['gebesucht', 'besuchen'] },
      { de: 'Wir haben in Wien {studiert}.', en: ['We studied in Vienna.', 'We have studied in Vienna.'], wrong: ['gestudiert', 'studieren'] },
      { de: 'Der Zug ist pünktlich {angekommen}.', en: ['The train arrived [on time|punctually].', 'The train has arrived on time.'], wrong: ['geankommen', 'ankamt'] },
      { de: 'Hast du die Tür {zugemacht}?', en: ['Did you [close|shut] the door?', 'Have you [closed|shut] the door?'], wrong: ['gezumacht', 'zumachen'] },
      { de: 'Ich habe das Buch schon {gelesen}.', en: ['I have already read the book.', 'I already read the book.', 'I have read the book already.'], wrong: ['gelest', 'gelesst'] },
      { de: 'Sie {ist} um sieben Uhr aufgestanden.', en: 'She got up at seven[| o\'clock].', wrong: ['hat', 'haben'] },
      { de: 'Wir haben den Film nicht {verstanden}.', en: ['We did not understand the [film|movie].', 'We have not understood the [film|movie].'], wrong: ['geversteht', 'verstehten'] },
      { de: 'Wann hat der Kurs {angefangen}?', en: 'When did the course [start|begin]?', wrong: ['geanfangen', 'angefangt'] },
      { de: 'Wo {bist} du gewesen?', en: ['Where have you been?', 'Where were you?'], wrong: ['hast', 'hat'] },
      { de: 'Was hast du ihm {gesagt}?', en: ['What did you [tell|say to] him?', 'What have you told him?'], wrong: ['gesagen', 'sagtet'] },
      { de: ['Ich {bin} letzte Woche nach Rom geflogen.', 'Letzte Woche bin ich nach Rom geflogen.'], en: ['I flew to Rome last week.', 'Last week I flew to Rome.'], wrong: ['habe', 'hat'] },
    ],
    chats: [
      { prompt: { de: 'Hast du schon gegessen?', en: 'Have you eaten yet?' }, reply: 'Ja, ich habe schon gefrühstückt.', replyEn: "Yes, I've already had breakfast.", wrong: ['Ja, ich habe schon gegefrühstückt.', 'Ja, ich bin schon gefrühstückt.'] },
      { prompt: { de: 'Wann bist du nach Hause gekommen?', en: 'When did you get home?' }, reply: 'Ich bin um Mitternacht nach Hause gekommen.', replyEn: 'I got home at midnight.', wrong: ['Ich habe um Mitternacht nach Hause gekommen.', 'Ich bin um Mitternacht nach Hause gekommt.'] },
    ],
    reading: [
      { text: 'Letzten Sommer ist Familie Berger nach Italien gefahren. Sie haben viele Städte besucht und jeden Tag Pizza gegessen. Der Sohn hat sogar ein bisschen Italienisch gelernt.', question: 'What did the son do?', options: ['He learned a bit of Italian', 'He visited friends', 'He cooked pizza'], answer: 0 },
    ],
  },

  'A2.09': {
    tip: [
      'Modal verbs use the **simple past** (Präteritum) much more than the perfect.',
      'Drop the umlaut and add **-te**: können → **konnte**, müssen → **musste**, dürfen → **durfte**, wollen → **wollte**, sollen → **sollte**.',
      '- ich konnte, du konntest, er konnte, wir konnten, ihr konntet, sie konnten',
      'Careful: with an umlaut (könnte, müsste) it means "could / would have to" (Konjunktiv II), not the past.',
    ],
    sentences: [
      { de: ['Ich {konnte} gestern nicht kommen.', 'Gestern konnte ich nicht kommen.'], en: ['I [could not|was not able to] come yesterday.', 'Yesterday I [could not|was not able to] come.'], wrong: ['könnte', 'kann'] },
      { de: 'Wir {mussten} lange warten.', en: 'We had to wait [a long time|for a long time|long].', wrong: ['musstet', 'muss'] },
      { de: 'Er {wollte} Arzt werden.', en: 'He wanted to [become|be] a doctor.', wrong: ['wolltet', 'wollten'] },
      { de: 'Als Kind {durfte} ich nicht fernsehen.', en: ['As a child[|,] I was not allowed to watch [TV|television].', 'As a child[|,] I could not watch [TV|television].'], wrong: ['dürfte', 'darf'] },
      { de: 'Du {solltest} um acht Uhr hier sein.', en: ['You were supposed to be here at eight[| o\'clock].', 'You should be here at eight[| o\'clock].'], wrong: ['solltet', 'sollten'] },
      { de: '{Konntest} du die Aufgabe lösen?', en: ['Were you able to solve the [task|problem|exercise]?', 'Could you solve the [task|problem|exercise]?'], wrong: ['Konnte', 'Konnten'] },
      { de: 'Sie {musste} gestern arbeiten.', en: ['She had to work yesterday.', 'Yesterday she had to work.'], wrong: ['musstest', 'musstet'] },
      { de: 'Wir {wollten} ins Kino gehen, aber es war zu spät.', en: 'We wanted to go to the [cinema|movies][|,] but it was too late.', wrong: ['wolltet', 'wolltest'] },
      { de: 'Ich {musste} lachen.', en: ['I had to laugh.', 'I could not help laughing.'], wrong: ['musst', 'musstest'] },
      { de: 'Warum {konntet} ihr nicht kommen?', en: ['Why could you [all|guys|] not come?', 'Why were you [all|guys|] not able to come?', "Why couldn't you [all|guys|] come?"], wrong: ['konntest', 'konnten'] },
    ],
    chats: [
      { prompt: { de: 'Warum warst du nicht auf der Party?', en: "Why weren't you at the party?" }, reply: 'Ich musste arbeiten.', replyEn: 'I had to work.', wrong: ['Ich musstet arbeiten.', 'Ich muss arbeitete.'] },
      { prompt: { de: 'Was wolltest du als Kind werden?', en: 'What did you want to be as a child?' }, reply: 'Ich wollte Pilot werden.', replyEn: 'I wanted to be a pilot.', wrong: ['Ich wolltest Pilot werden.', 'Ich wollte Pilot wurde.'] },
    ],
    reading: [
      { text: 'Gestern wollte Mia mit ihren Freunden schwimmen gehen. Aber sie konnte nicht, denn sie musste ihrer Mutter im Garten helfen.', question: "Why couldn't Mia go swimming?", options: ['She had to help her mother', 'She was sick', 'It was raining'], answer: 0 },
    ],
  },

  'A2.10': {
    tip: [
      '**Reflexive verbs** need a pronoun that refers back to the subject.',
      'Reflexive pronouns (accusative): **mich, dich, sich, uns, euch, sich** — only er/sie/es and sie/Sie use **sich**.',
      '- ich freue **mich**, du freust **dich**, er freut **sich**, wir freuen **uns**',
      'Common reflexive verbs: sich freuen, sich waschen, sich anziehen, sich setzen, sich beeilen, sich treffen, sich erinnern, sich interessieren, sich fühlen.',
      'Many of these are not reflexive in English: Ich beeile **mich**. — I hurry.',
    ],
    sentences: [
      { de: 'Ich freue {mich} auf das Wochenende.', en: 'I am looking forward to the weekend.', wrong: ['mir', 'sich'] },
      { de: 'Er wäscht {sich} jeden Morgen.', en: ['He washes [himself|] every morning.', 'He [has|takes] a wash every morning.'], wrong: ['ihm', 'er'] },
      { de: 'Du musst {dich} beeilen!', en: 'You [have to|must|need to] hurry[| up]!', wrong: ['dir', 'sich'] },
      { de: 'Wir treffen {uns} um acht Uhr.', en: 'We [are meeting|meet|will meet] at eight[| o\'clock].', wrong: ['sich', 'wir'] },
      { de: ['Setzt {euch} bitte!', 'Setz dich bitte!', 'Setzen Sie sich bitte!'], en: ['Please sit down!', 'Sit down[|,] please!', 'Please take a seat!'], wrong: ['sich', 'ihr'] },
      { de: 'Sie interessiert {sich} für Kunst.', en: 'She is interested in art.', wrong: ['ihr', 'er'] },
      { de: 'Ich ziehe {mich} schnell an.', en: 'I [get|am getting] dressed quickly.', wrong: ['mir', 'sich'] },
      { de: 'Erinnerst du {dich} an mich?', en: 'Do you remember me?', wrong: ['dir', 'sich'] },
      { de: 'Wie fühlen Sie {sich}?', en: ['How do you feel?', 'How are you feeling?'], wrong: ['Sie', 'Ihnen'] },
      { de: ['Ärgere {dich} nicht!', 'Ärger dich nicht!', 'Ärgert euch nicht!', 'Ärgern Sie sich nicht!'], en: ['Do not be annoyed!', 'Do not get [angry|upset|annoyed]!'], wrong: ['dir', 'sich'] },
      { de: 'Die Kinder freuen {sich} über die Geschenke.', en: 'The [children|kids] are [happy|pleased|delighted] about the [presents|gifts].', wrong: ['ihnen', 'sie'] },
    ],
    chats: [
      { prompt: { de: 'Freust du dich auf die Ferien?', en: 'Are you looking forward to the holidays?' }, reply: 'Ja, ich freue mich sehr!', replyEn: "Yes, I'm really looking forward to them!", wrong: ['Ja, ich freue mir sehr!', 'Ja, ich freut mich sehr!'] },
      { prompt: { de: 'Wann treffen wir uns?', en: 'When shall we meet?' }, reply: 'Treffen wir uns um sechs vor dem Kino!', replyEn: "Let's meet at six in front of the cinema!", wrong: ['Treffen wir sich um sechs vor dem Kino!', 'Treffen wir uns um sechs vor das Kino!'] },
    ],
    reading: [
      { text: 'Jeden Morgen steht Herr Lang um sechs Uhr auf. Er duscht, rasiert sich und zieht sich an. Dann setzt er sich an den Tisch und frühstückt.', question: 'What does Mr Lang do after getting dressed?', options: ['He sits down and has breakfast', 'He takes a shower', 'He shaves'], answer: 0 },
    ],
  },

  'A2.11': {
    tip: [
      'With a plural subject, **sich / uns / euch** can mean "each other":',
      '- Wir sehen **uns** morgen. — We will see each other tomorrow.',
      '- Anna und Tom lieben **sich**. — Anna and Tom love each other.',
      '- Kennt ihr **euch**? — Do you know each other?',
      'To make it extra clear, add **gegenseitig**: Wir helfen **uns** gegenseitig.',
    ],
    sentences: [
      { de: 'Wir sehen {uns} morgen.', en: ['We will see each other tomorrow.', 'We [are seeing|see] each other tomorrow.', 'See you tomorrow.'], wrong: ['sich', 'euch'] },
      { de: 'Anna und Tom lieben {sich}.', en: 'Anna and Tom love each other.', wrong: ['uns', 'ihnen'] },
      { de: 'Kennt ihr {euch} schon lange?', en: 'Have you [all|guys|two|] known each other [for long|for a long time|long]?', wrong: ['sich', 'uns'] },
      { de: 'Wir helfen {uns} gegenseitig.', en: ['We help each other.', 'We help one another.'], wrong: ['sich', 'wir'] },
      { de: 'Die beiden Brüder streiten {sich} oft.', en: ['The two brothers [often argue|argue often|often fight|fight often].'], wrong: ['ihnen', 'uns'] },
      { de: 'Wo habt ihr {euch} kennengelernt?', en: ['Where did you [all|guys|two|] meet?', 'Where did you [all|guys|two|] get to know each other?'], wrong: ['sich', 'uns'] },
      { de: 'Wir schreiben {uns} jede Woche.', en: 'We write [to|] each other every week.', wrong: ['sich', 'euch'] },
      { de: 'Lisa und ich treffen {uns} oft.', en: 'Lisa and I [often meet|meet often|often meet up|meet up often].', wrong: ['sich', 'mich'] },
      { de: 'Die Nachbarn grüßen {sich} jeden Morgen.', en: 'The [neighbours|neighbors] [greet|say hello to] each other every morning.', wrong: ['ihnen', 'uns'] },
      { de: 'Seit wann kennen Sie {sich}?', en: ['How long have [you|they] known each other?', 'Since when have [you|they] known each other?'], wrong: ['Ihnen', 'uns'] },
    ],
    chats: [
      { prompt: { de: 'Woher kennt ihr euch?', en: 'How do you two know each other?' }, reply: 'Wir kennen uns aus der Schule.', replyEn: 'We know each other from school.', wrong: ['Wir kennen sich aus der Schule.', 'Wir kennen euch aus der Schule.'] },
      { prompt: { de: 'Seht ihr euch oft?', en: 'Do you see each other often?' }, reply: 'Ja, wir sehen uns fast jeden Tag.', replyEn: 'Yes, we see each other almost every day.', wrong: ['Ja, wir sehen sich fast jeden Tag.', 'Ja, wir sieht uns fast jeden Tag.'] },
    ],
    reading: [
      { text: 'Maria und Jonas haben sich im Urlaub kennengelernt. Jetzt wohnen sie in verschiedenen Städten, aber sie telefonieren jeden Abend und besuchen sich am Wochenende.', question: 'Where did Maria and Jonas meet?', options: ['On holiday', 'At work', 'At school'], answer: 0 },
    ],
  },
};
