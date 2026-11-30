// B1 grammar content, units B1.18–B1.25. Format: see content/README.md

export default {
  'B1.18': {
    tip: [
      'The **present participle** (Partizip I) = infinitive + **-d**: schlafen → schlafen**d**, lachen → lachen**d**.',
      '- before a noun it takes normal adjective endings: das schlafend**e** Kind, kochend**es** Wasser, die steigend**en** Preise',
      '- after sein or as an adverb it has no ending: Der Film war spannend. Die Kinder kamen **lachend** nach Hause.',
      'It describes something happening at the same time — English "-ing".',
    ],
    sentences: [
      { de: 'Das {schlafende} Kind ist süß.', en: 'The sleeping child is [sweet|cute].', wrong: ['schlafend', 'geschlafene'] },
      { de: 'Wir hörten die {singenden} Vögel.', en: ['We heard the singing birds.', 'We [heard|could hear] the birds singing.'], wrong: ['singende', 'gesungenen'] },
      { de: 'Vorsicht, {kochendes} Wasser!', en: '[Careful|Caution|Watch out][|,] boiling water!', wrong: ['kochend', 'kochendem'] },
      { de: 'Die Kinder kamen {lachend} nach Hause.', en: 'The [children|kids] came home laughing.', wrong: ['lachende', 'gelacht'] },
      { de: 'Das ist ein {spannendes} Buch.', en: '[That|This|It] is [an exciting|a thrilling|a gripping] book.', wrong: ['spannend', 'gespannte'] },
      { de: ['Im {kommenden} Jahr ziehen wir um.', 'Wir ziehen im kommenden Jahr um.'], en: ['[In the coming year|Next year][|,] we [are moving|will move].', 'We [are moving|will move] [next year|in the coming year].'], wrong: ['kommende', 'gekommenen'] },
      { de: 'Sie trank ein {erfrischendes} Getränk.', en: 'She drank a refreshing drink.', wrong: ['erfrischend', 'erfrischte'] },
      { de: 'Der Film war sehr {spannend}.', en: 'The [film|movie] was very [exciting|thrilling|gripping].', wrong: ['spannende', 'spannenden'] },
      { de: 'Er stand {schweigend} am Fenster.', en: ['He stood silently [at|by] the window.', 'He stood [at|by] the window in silence.'], wrong: ['schweigende', 'geschwiegen'] },
      { de: 'Die {steigenden} Preise sind ein Problem.', en: '[The rising|Rising] prices are a problem.', wrong: ['steigende', 'steigend'] },
    ],
    chats: [
      { prompt: { de: 'Wie war das Spiel?', en: 'How was the match?' }, reply: 'Es war sehr spannend!', replyEn: 'It was very exciting!', wrong: ['Es war sehr spannende!', 'Es war sehr gespannt!'] },
      { prompt: { de: 'Was ist das für ein Geräusch?', en: "What's that noise?" }, reply: 'Das ist der bellende Hund vom Nachbarn.', replyEn: "That's the neighbour's barking dog.", wrong: ['Das ist der bellend Hund vom Nachbarn.', 'Das ist der gebellte Hund vom Nachbarn.'] },
    ],
    reading: [
      { text: 'Am Bahnhof sah ich einen weinenden Jungen. Er hatte seine Mutter verloren. Eine freundliche Frau nahm ihn lächelnd an die Hand und brachte ihn zur Information.', question: 'What did the friendly woman do?', options: ['She took the boy to the information desk', 'She bought him a ticket', 'She called the police'], answer: 0 },
    ],
  },

  'B1.19': {
    tip: [
      'Modal verbs can also show how sure you are about information:',
      '- **sollen** = "is said to / supposedly" (you heard it from others): Der Film **soll** sehr gut sein.',
      '- **können** = "might / could" (it is possible): Sie **können** im Stau stehen.',
      '- **Das kann nicht sein!** — That can\'t be (true)!',
      'For hearsay about the past, use sollen + past infinitive: Er **soll** gelogen **haben**.',
    ],
    sentences: [
      { de: 'Der neue Film {soll} sehr gut sein.', en: ['The new [film|movie] is [supposed|said] to be very good.', 'They say the new [film|movie] is very good.'], wrong: ['sollt', 'sollen'] },
      { de: 'Er {soll} sehr reich sein.', en: ['He is [supposed|said] to be very rich.', 'People say he is very rich.'], wrong: ['sollst', 'sollen'] },
      { de: ['Morgen soll es {regnen}.', 'Es soll morgen regnen.'], en: ['It is supposed to rain tomorrow.', 'Tomorrow it is supposed to rain.', 'They say it will rain tomorrow.'], wrong: ['regnet', 'geregnet'] },
      { de: 'Sie {können} im Stau stehen.', en: '[They|You] [could|might|may] be [stuck in traffic|in a traffic jam].', wrong: ['könnt', 'kannst'] },
      { de: 'Das {kann} nicht sein!', en: '[That|This|It] can not be [true|right|]!', wrong: ['könnt', 'kannst'] },
      { de: 'Der Minister {soll} gelogen haben.', en: ['The minister is said to have lied.', 'The minister supposedly lied.', 'They say the minister lied.'], wrong: ['sollen', 'sollt'] },
      { de: 'Das Restaurant soll sehr teuer {sein}.', en: 'The restaurant is [supposed|said] to be very expensive.', wrong: ['ist', 'gewesen'] },
      { de: 'Sie kann noch im Büro {sein}.', en: 'She [could|might|may] still be [in|at] the office.', wrong: ['ist', 'gewesen'] },
      { de: 'Es {kann} sein, dass er heute nicht kommt.', en: ['It [could|may|might] be that he [is not coming|does not come|will not come] today.', 'Maybe he [is not coming|will not come] today.'], wrong: ['könnt', 'kannst'] },
      { de: ['In Spanien soll es jetzt sehr heiß {sein}.', 'Es soll jetzt in Spanien sehr heiß sein.'], en: ['It is [supposed|said] to be very hot in Spain [now|right now].', 'Apparently it is very hot in Spain [now|right now].'], wrong: ['ist', 'sind'] },
    ],
    chats: [
      { prompt: { de: 'Kennst du das neue Café?', en: 'Do you know the new café?' }, reply: 'Nein, aber es soll sehr gemütlich sein.', replyEn: "No, but it's supposed to be very cosy.", wrong: ['Nein, aber es soll sehr gemütlich ist.', 'Nein, aber es sollen sehr gemütlich sein.'] },
      { prompt: { de: 'Wo ist Lisa? Sie ist schon eine Stunde zu spät.', en: "Where is Lisa? She's already an hour late." }, reply: 'Sie kann im Stau stehen.', replyEn: 'She might be stuck in traffic.', wrong: ['Sie kann im Stau steht.', 'Sie kannst im Stau stehen.'] },
    ],
    reading: [
      { text: 'In der Zeitung steht, dass in der Stadt ein neues Schwimmbad gebaut werden soll. Es soll sehr modern sein und einen Whirlpool haben. Viele Leute freuen sich schon darauf.', question: 'What is the new swimming pool supposed to have?', options: ['A whirlpool', 'A sauna', 'A restaurant'], answer: 0 },
    ],
  },

  'B1.20': {
    tip: [
      '**derselbe / dieselbe / dasselbe** (the same) — both parts change: **der**selb**e**, **den**selb**en**, **dem**selb**en**, **der**selb**en**.',
      '- Wir haben **denselben** Lehrer. — Wir wohnen in **derselben** Straße.',
      'Words for "some / a few" (plural): **einige**, **manche**, **wenige**, **ein paar** (no ending).',
      '- **Einige** Leute waren da. — An **manchen** Tagen … — nur **wenige** Freunde — **ein paar** Euro',
    ],
    sentences: [
      { de: 'Wir haben {denselben} Lehrer.', en: 'We have the same teacher.', wrong: ['derselbe', 'demselben'] },
      { de: 'Sie trägt {dasselbe} Kleid wie gestern.', en: 'She [is wearing|wears] the same dress as yesterday.', wrong: ['derselbe', 'denselben'] },
      { de: 'Wir wohnen in {derselben} Straße.', en: 'We live [in|on] the same street.', wrong: ['dieselbe', 'demselben'] },
      { de: '{Einige} Leute waren schon da.', en: '[Some|A few] people were already there.', wrong: ['Einiger', 'Einigen'] },
      { de: '{Manche} Kinder essen kein Gemüse.', en: 'Some [children|kids] do not eat vegetables.', wrong: ['Mancher', 'Manchen'] },
      { de: 'Ich habe nur {wenige} Freunde in dieser Stadt.', en: 'I have [only a few|only few|few] friends in this [city|town].', wrong: ['wenigen', 'weniges'] },
      { de: 'Kannst du mir {ein paar} Euro leihen?', en: 'Can you lend me [a few|a couple of] euros?', wrong: ['einen paar', 'ein paare'] },
      { de: 'Wir haben {dieselbe} Idee.', en: 'We have the same idea.', wrong: ['derselbe', 'dasselbe'] },
      { de: 'Er hat {einige} Fehler gemacht.', en: 'He [made|has made] [some|a few|several] mistakes.', wrong: ['einiges', 'einigen'] },
      { de: ['An {manchen} Tagen bin ich sehr müde.', 'Ich bin an manchen Tagen sehr müde.'], en: ['[On some days|Some days][|,] I am very tired.', 'I am very tired [on some days|some days].'], wrong: ['manche', 'mancher'] },
    ],
    chats: [
      { prompt: { de: 'Seid ihr in derselben Klasse?', en: 'Are you in the same class?' }, reply: 'Ja, wir haben sogar denselben Lehrer.', replyEn: 'Yes, we even have the same teacher.', wrong: ['Ja, wir haben sogar derselbe Lehrer.', 'Ja, wir haben sogar demselben Lehrer.'] },
      { prompt: { de: 'Waren viele Leute auf der Party?', en: 'Were there many people at the party?' }, reply: 'Nein, nur ein paar.', replyEn: 'No, only a few.', wrong: ['Nein, nur einiger.', 'Nein, nur wenig paar.'] },
    ],
    reading: [
      { text: 'Tom und Max sind Zwillinge. Sie gehen in dieselbe Schule und haben dieselben Freunde. Manche Leute können sie nicht unterscheiden, aber einige Lehrer erkennen sie sofort.', question: 'Who can tell the twins apart immediately?', options: ['Some teachers', 'Their friends', 'Nobody'], answer: 0 },
    ],
  },

  'B1.21': {
    tip: [
      'Adverbs compare just like adjectives: comparative **-er** (+ als), superlative **am …-sten**.',
      '- Sie singt **besser** als ich. — Wer kommt **am frühesten**?',
      'Irregular: oft → **öfter** → am häufigsten; gern → **lieber** → am **liebsten**; viel → **mehr** → am **meisten**; gut → **besser** → am **besten**.',
      'As adverbs they never take endings.',
    ],
    sentences: [
      { de: 'Ich gehe {öfter} ins Kino als früher.', en: 'I go to the [cinema|movies] more often than [before|I used to|in the past].', wrong: ['oft', 'öfterer'] },
      { de: 'Sie singt {besser} als ich.', en: 'She sings better than [me|I do|I].', wrong: ['guter', 'gutter'] },
      { de: 'Er arbeitet {mehr} als seine Kollegen.', en: 'He works more than his colleagues.', wrong: ['viel', 'mehrer'] },
      { de: 'Wer kommt am {frühesten}?', en: 'Who [comes|is coming|arrives] [the earliest|earliest|first]?', wrong: ['früheste', 'früher'] },
      { de: 'Ich esse am {liebsten} Fisch.', en: ['I like [eating|] fish [best|most].', 'Most of all I like [eating|to eat] fish.'], wrong: ['liebste', 'gernsten'] },
      { de: 'Du fährst {schneller} als ich.', en: 'You drive faster than [me|I do|I].', wrong: ['schnell', 'schnellst'] },
      { de: 'Wir sehen uns jetzt {seltener}.', en: 'We see each other [less often|more rarely|less frequently] now.', wrong: ['selten', 'seltenst'] },
      { de: 'Er spricht am {lautesten}.', en: 'He [speaks|talks] [the loudest|loudest].', wrong: ['lauteste', 'lauter'] },
      { de: ['Heute bin ich {früher} aufgestanden als sonst.', 'Ich bin heute früher aufgestanden als sonst.'], en: ['Today I got up earlier than usual.', 'I got up earlier than usual today.'], wrong: ['früh', 'frühste'] },
      { de: 'Ich trinke {lieber} Wasser als Saft.', en: ['I prefer [water|drinking water] to juice.', 'I would rather drink water than juice.', 'I like water more than juice.'], wrong: ['gerner', 'liebste'] },
    ],
    chats: [
      { prompt: { de: 'Wie oft gehst du schwimmen?', en: 'How often do you go swimming?' }, reply: 'Im Sommer öfter als im Winter.', replyEn: 'More often in summer than in winter.', wrong: ['Im Sommer oft als im Winter.', 'Im Sommer öfter wie im Winter.'] },
      { prompt: { de: 'Was machst du am liebsten?', en: 'What do you like doing most?' }, reply: 'Am liebsten lese ich Bücher.', replyEn: 'Most of all, I like reading books.', wrong: ['Am gernsten lese ich Bücher.', 'Am liebsten ich lese Bücher.'] },
    ],
    reading: [
      { text: 'Früher fuhr Anna jeden Tag mit dem Auto zur Arbeit. Jetzt fährt sie lieber mit dem Fahrrad. So kommt sie sogar schneller ins Büro, weil sie nicht im Stau steht.', question: 'Why is Anna faster now?', options: ["She doesn't get stuck in traffic", 'She leaves earlier', 'Her office moved'], answer: 0 },
    ],
  },

  'B1.22': {
    tip: [
      'Exclamations:',
      '- **Was für ein** + noun: **Was für ein** schöner Tag!',
      '- **Wie** + adjective (verb at the end): **Wie** schön das **ist**!',
      '- **So ein** + noun: **So ein** Zufall!',
      'Particles add emotion: Das ist **aber** lecker! (surprise) — Das geht **doch** nicht! (protest)',
    ],
    sentences: [
      { de: '{Was} für ein schöner Tag!', en: 'What a [beautiful|lovely|nice] day!', wrong: ['Wie', 'Welch'] },
      { de: '{Wie} schön das ist!', en: 'How [beautiful|lovely|nice] [that|this|it] is!', wrong: ['Was', 'Welche'] },
      { de: 'Das ist {aber} lecker!', en: '[That|This|It] is [really|so] [delicious|tasty]!', wrong: ['oder', 'sondern'] },
      { de: '{So} ein Zufall!', en: 'What a coincidence!', wrong: ['Wie', 'Als'] },
      { de: 'Was für {ein} Glück!', en: ['What luck!', 'How lucky!'], wrong: ['einen', 'eine'] },
      { de: 'Wie groß du {geworden bist}!', en: ['How [big|tall] you have [become|grown|gotten]!', 'You have grown so much!'], wrong: ['bist geworden', 'geworden hast'] },
      { de: 'Das geht {doch} nicht!', en: ['That is not [possible|okay|ok]!', 'That just will not work!'], wrong: ['sondern', 'oder'] },
      { de: 'Was für ein {langweiliger} Film!', en: 'What a boring [film|movie]!', wrong: ['langweilige', 'langweiligen'] },
      { de: 'Wie {schnell} die Zeit vergeht!', en: ['How [fast|quickly] time [flies|passes]!', 'Time flies!'], wrong: ['schnelle', 'schneller'] },
      { de: 'Das hätte ich nie gedacht!', en: 'I would never have thought [that|so|it]!' },
    ],
    chats: [
      { prompt: { de: 'Ich habe im Lotto gewonnen!', en: 'I won the lottery!' }, reply: 'Was für ein Glück!', replyEn: 'What luck!', wrong: ['Was für einen Glück!', 'Wie für ein Glück!'] },
      { prompt: { de: 'Schau mal, der Sonnenuntergang!', en: 'Look, the sunset!' }, reply: 'Wie schön!', replyEn: 'How beautiful!', wrong: ['Was schön!', 'Welch schön!'] },
    ],
    reading: [
      { text: 'Als Maria die Tür öffnete, riefen alle: „Überraschung!“ Was für eine tolle Party! Ihre Freunde hatten alles vorbereitet. „Wie lieb von euch!“, sagte Maria.', question: 'How did Maria feel about the surprise?', options: ['She was touched and happy', 'She was angry', 'She was bored'], answer: 0 },
    ],
  },

  'B1.23': {
    tip: [
      'A condition can start with the **verb** instead of wenn — common in written and formal German:',
      '- **Wenn** es regnet, … = **Regnet** es, …',
      '- **Sollte** es regnen, bleiben wir zu Hause. — Should it rain, …',
      '- **Hätte** ich mehr Zeit, würde ich mehr lesen.',
      'The main clause then starts with its verb (or an imperative): **Hast** du Fragen, **ruf** mich an!',
    ],
    sentences: [
      { de: ['{Sollte} es regnen, bleiben wir zu Hause.', 'Wenn es regnet, bleiben wir zu Hause.'], en: ['[Should it rain|If it rains|If it should rain][|,] we [will stay|stay] [at home|home].', 'We [will stay|stay] [at home|home] if it rains.'], wrong: ['Soll', 'Wenn'] },
      { de: ['Hast du Fragen, {ruf} mich an!', 'Hast du Fragen, rufe mich an!', 'Habt ihr Fragen, ruft mich an!', 'Haben Sie Fragen, rufen Sie mich an!', 'Wenn du Fragen hast, ruf mich an!'], en: ['If you have [any|] questions[|,] [call|phone|ring] me!', '[Call|Phone|Ring] me if you have [any|] questions!'], wrong: ['rufst', 'rufen'] },
      { de: ['{Kommt} er zu spät, fangen wir ohne ihn an.', 'Wenn er zu spät kommt, fangen wir ohne ihn an.'], en: ['If he [comes|is] late[|,] we [will start|start] without him.', 'We [will start|start] without him if he [comes|is] late.'], wrong: ['Kam', 'Wenn'] },
      { de: 'Sollten Sie Fragen haben, {rufen} Sie uns an.', en: '[Should you have|If you have] [any|] questions[|,] [please|] [call|phone|ring] us.', wrong: ['ruft', 'rufst'] },
      { de: ['Hätte ich mehr Zeit, {würde} ich mehr lesen.', 'Wenn ich mehr Zeit hätte, würde ich mehr lesen.'], en: ['If I had more time[|,] I would read more.', 'I would read more if I had more time.'], wrong: ['werde', 'wurde'] },
      { de: ['Ist das Wetter schön, {gehen} wir an den See.', 'Wenn das Wetter schön ist, gehen wir an den See.'], en: ['If the weather is [nice|good][|,] we [go|will go] to the lake.', 'We [go|will go] to the lake if the weather is [nice|good].'], wrong: ['geht', 'gehe'] },
      { de: ['{Hast} du Hunger, nimm dir etwas aus dem Kühlschrank.', 'Wenn du Hunger hast, nimm dir etwas aus dem Kühlschrank.'], en: 'If you are hungry[|,] [take|help yourself to] something from the [fridge|refrigerator].', wrong: ['Hat', 'Habe'] },
      { de: ['Wäre ich reich, {würde} ich ein Schloss kaufen.', 'Wenn ich reich wäre, würde ich ein Schloss kaufen.'], en: ['If I [were|was] rich[|,] I would buy a castle.', 'I would buy a castle if I [were|was] rich.'], wrong: ['werde', 'wurde'] },
      { de: ['Fällt der Zug aus, {nehmen} wir den Bus.', 'Wenn der Zug ausfällt, nehmen wir den Bus.'], en: ['If the train is [cancelled|canceled][|,] we [will take|take] the bus.', 'We [will take|take] the bus if the train is [cancelled|canceled].'], wrong: ['nimmt', 'nehmt'] },
      { de: ['Sollte ich mich verspäten, {wartet} nicht auf mich.', 'Sollte ich mich verspäten, warte nicht auf mich.', 'Sollte ich mich verspäten, warten Sie nicht auf mich.'], en: ['Should I be late[|,] do not wait for me.', 'If I am late[|,] do not wait for me.'], wrong: ['warten', 'wartest'] },
    ],
    chats: [
      { prompt: { de: 'Was machen wir, wenn es regnet?', en: 'What do we do if it rains?' }, reply: 'Regnet es, gehen wir ins Museum.', replyEn: "If it rains, we'll go to the museum.", wrong: ['Regnet es, wir gehen ins Museum.', 'Regnet es, gehen ins Museum wir.'] },
      { prompt: { de: 'Und wenn ich den Weg nicht finde?', en: "And what if I can't find the way?" }, reply: 'Findest du ihn nicht, ruf mich einfach an.', replyEn: "If you can't find it, just call me.", wrong: ['Findest du ihn nicht, du rufst mich einfach an.', 'Findest du ihn nicht, ruf mich einfach an mich.'] },
    ],
    reading: [
      { text: 'Im Hotel hängt ein Schild: „Sollten Sie etwas brauchen, wählen Sie bitte die Nummer 9. Möchten Sie morgens geweckt werden, sagen Sie es bitte an der Rezeption.“', question: 'What should guests dial if they need something?', options: ['The number 9', 'The number 1', 'The reception number 0'], answer: 0 },
    ],
  },

  'B1.24': {
    tip: [
      '**lassen** + infinitive has two meanings:',
      '- **have something done** (by someone else): Ich **lasse** mein Auto **reparieren**.',
      '- **let / allow**: Wir **lassen** die Kinder lange **schlafen**.',
      '**Lass uns** … = Let\'s …: **Lass uns** ins Kino gehen!',
      'Forms: ich lasse, du **lässt**, er **lässt**, wir lassen, ihr lasst. Past: ließ. In the perfect it stays an infinitive: Ich habe mein Auto reparieren **lassen**.',
    ],
    sentences: [
      { de: 'Ich {lasse} mein Auto reparieren.', en: ['I am having my car [repaired|fixed].', 'I [have|get] my car [repaired|fixed].', 'I am getting my car [repaired|fixed].'], wrong: ['lässt', 'lassen'] },
      { de: 'Sie lässt sich die Haare {schneiden}.', en: ['She is having her hair cut.', 'She [has|gets] her hair cut.', 'She is getting her hair cut.'], wrong: ['geschnitten', 'schneidet'] },
      { de: ['{Lass} mich in Ruhe!', 'Lasst mich in Ruhe!', 'Lassen Sie mich in Ruhe!'], en: ['Leave me alone!', 'Let me be!'], wrong: ['Lässt', 'Lässe'] },
      { de: 'Wir lassen die Kinder lange {schlafen}.', en: 'We let the [children|kids] sleep [late|long|in].', wrong: ['schlafe', 'geschlafen'] },
      { de: 'Er hat sein Handy zu Hause {liegen lassen}.', en: 'He [left|has left] his [phone|mobile] at home.', wrong: ['lassen liegen', 'liegt lassen'] },
      { de: '{Lässt} du mich bitte vorbei?', en: ['[Will|Can|Could] you let me [past|through|by][|,] please?', 'Please let me [past|through|by]?'], wrong: ['Lasst', 'Lassen'] },
      { de: 'Ich lasse dich nicht allein {gehen}.', en: ['I will not let you go alone.', 'I am not letting you go alone.'], wrong: ['gehst', 'gegangen'] },
      { de: 'Wo {lässt} du deine Wäsche waschen?', en: ['Where do you have your laundry [washed|done]?', 'Where do you get your laundry [washed|done]?'], wrong: ['lasst', 'lässe'] },
      { de: ['{Lass} uns ins Kino gehen!', 'Lasst uns ins Kino gehen!', 'Gehen wir ins Kino!'], en: 'Let us go to the [cinema|movies]!', wrong: ['Lässt', 'Lässe'] },
      { de: 'Meine Eltern ließen mich nie lange {fernsehen}.', en: 'My parents never let me watch [TV|television] for [long|a long time].', wrong: ['ferngesehen', 'fernsehe'] },
    ],
    chats: [
      { prompt: { de: 'Hast du dir die Haare selbst geschnitten?', en: 'Did you cut your hair yourself?' }, reply: 'Nein, ich habe sie mir beim Friseur schneiden lassen.', replyEn: "No, I had it cut at the hairdresser's.", wrong: ['Nein, ich habe sie mir beim Friseur schneiden.', 'Nein, ich habe sie mir beim Friseur lassen schneiden.'] },
      { prompt: { de: 'Was machen wir heute Abend?', en: 'What shall we do this evening?' }, reply: 'Lass uns Pizza bestellen!', replyEn: "Let's order pizza!", wrong: ['Lass wir Pizza bestellen!', 'Lass uns Pizza bestellt!'] },
    ],
    reading: [
      { text: 'Frau Schmidt hat keine Zeit, ihr Haus selbst zu putzen. Deshalb lässt sie jede Woche eine Putzfrau kommen. Ihren Garten lässt sie von ihrem Nachbarn pflegen.', question: "Who looks after Frau Schmidt's garden?", options: ['Her neighbour', 'A cleaner', 'She does it herself'], answer: 0 },
    ],
  },

  'B1.25': {
    tip: [
      'Some masculine nouns add **-(e)n** in every case except the nominative singular (the "n-declension"):',
      '- der Student → den / dem / des Student**en**; der Junge → den Junge**n**; der Herr → Herr**n**',
      'Typical groups: people and animals ending in **-e** (Junge, Kollege, Kunde), foreign words in **-ent, -ant, -ist, -at** (Student, Präsident, Polizist, Tourist), and Mensch, Herr, Nachbar.',
      'Most masculine nouns are not like this: den Schüler, dem Lehrer.',
    ],
    sentences: [
      { de: 'Ich kenne den {Studenten}.', en: 'I know the student.', wrong: ['Student', 'Studentes'] },
      { de: 'Das ist gut für den {Menschen}.', en: '[That|This|It] is good for [people|humans|human beings|the human being].', wrong: ['Mensch', 'Menschs'] },
      { de: 'Hast du den {Jungen} gesehen?', en: ['Did you see the boy?', 'Have you seen the boy?'], wrong: ['Junge', 'Junges'] },
      { de: 'Ich spreche mit dem {Kunden}.', en: 'I am [speaking|talking] [to|with] the [customer|client].', wrong: ['Kunde', 'Kundes'] },
      { de: 'Das ist das Büro des {Präsidenten}.', en: ["[That|This] is the president's office.", '[That|This] is the office of the president.'], wrong: ['Präsident', 'Präsidents'] },
      { de: 'Wir fragen einen {Polizisten}.', en: 'We [ask|are asking|will ask] a [police officer|policeman].', wrong: ['Polizist', 'Polizists'] },
      { de: 'Sehr geehrter {Herr} Müller,', en: 'Dear Mr Müller,', wrong: ['Herrn', 'Herren'] },
      { de: 'Ich schreibe {Herrn} Müller eine E-Mail.', en: ['I [am writing|write|will write] Mr Müller an [email|e-mail].', 'I [am writing|write|will write] an [email|e-mail] to Mr Müller.'], wrong: ['Herr', 'Herren'] },
      { de: 'Der Lehrer lobt den {Schüler}.', en: 'The teacher [praises|is praising] the [student|pupil].', wrong: ['Schülern', 'Schülers'] },
      { de: 'Kennst du den Namen des {Touristen}?', en: ["Do you know the tourist's name?", 'Do you know the name of the tourist?'], wrong: ['Tourist', 'Tourists'] },
      { de: 'Wir haben einen neuen {Kollegen}.', en: 'We have a new [colleague|coworker|co-worker].', wrong: ['Kollege', 'Kolleges'] },
    ],
    chats: [
      { prompt: { de: 'Wen hast du im Supermarkt getroffen?', en: 'Who did you meet at the supermarket?' }, reply: 'Ich habe einen Kollegen getroffen.', replyEn: 'I met a colleague.', wrong: ['Ich habe einen Kollege getroffen.', 'Ich habe ein Kollegen getroffen.'] },
      { prompt: { de: 'Mit wem hast du telefoniert?', en: 'Who were you on the phone with?' }, reply: 'Mit Herrn Weber von der Bank.', replyEn: 'With Mr Weber from the bank.', wrong: ['Mit Herr Weber von der Bank.', 'Mit Herren Weber von der Bank.'] },
    ],
    reading: [
      { text: 'Gestern hat ein Tourist einen Polizisten nach dem Weg gefragt. Der Polizist hat dem Touristen den Weg zum Bahnhof erklärt und ihm einen Stadtplan gegeben.', question: 'What did the police officer give the tourist?', options: ['A city map', 'A train ticket', 'His phone number'], answer: 0 },
    ],
  },
};
