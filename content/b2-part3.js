// B2 grammar content, units B2.15–B2.21. Format: see content/README.md

export default {
  'B2.15': {
    tip: [
      'Prepositions you will meet in more formal German:',
      '- **aufgrund** + genitive — due to; **dank** + dative/genitive — thanks to',
      '- **durch** + accusative — through / as a result of; **bei** + dative — in case of / with',
      '- **vor** + dative — out of / from (a feeling): vor Schmerzen, vor Freude',
      '- **innerhalb / außerhalb** + genitive — within / outside; **jenseits** + genitive — beyond',
      '- **entlang** usually comes after an accusative noun: den Fluss **entlang**',
    ],
    sentences: [
      { de: ['Er kann {aufgrund} einer Erkältung nicht kommen.', 'Aufgrund einer Erkältung kann er nicht kommen.'], en: ['He can not come [because of|due to] a cold.', '[Because of|Due to] a cold[|,] he can not come.'], wrong: ['statt', 'entlang'] },
      { de: ['{Dank} deiner Hilfe habe ich es geschafft.', 'Ich habe es dank deiner Hilfe geschafft.'], en: ['Thanks to your help[|,] I [managed|did it|made it].', 'I [managed|did it|made it] thanks to your help.'], wrong: ['Statt', 'Entlang'] },
      { de: 'Wir gingen den Fluss {entlang}.', en: 'We walked along the river.', wrong: ['gegenüber', 'jenseits'] },
      { de: ['{Bei} schlechtem Wetter fällt das Konzert aus.', 'Das Konzert fällt bei schlechtem Wetter aus.'], en: ['[In|If there is] bad weather[|,] the concert [will be|is] [cancelled|canceled].', 'The concert [will be|is] [cancelled|canceled] [in|if there is] bad weather.'], wrong: ['Durch', 'Aus'] },
      { de: ['{Durch} den Unfall kam es zu einem langen Stau.', 'Es kam durch den Unfall zu einem langen Stau.'], en: ['[Because of|Due to] the accident[|,] there was a long traffic jam.', 'The accident caused a long traffic jam.'], wrong: ['Bei', 'Wegen'] },
      { de: 'Er konnte {vor} Schmerzen nicht schlafen.', en: 'He could not sleep [because of|for|due to] [the pain|pain].', wrong: ['durch', 'über'] },
      { de: ['{Jenseits} der Berge liegt Italien.', 'Italien liegt jenseits der Berge.'], en: ['Beyond the mountains [lies|is] Italy.', 'Italy [is|lies] [beyond the mountains|on the other side of the mountains].'], wrong: ['Entlang', 'Gegenüber'] },
      { de: ['{Außerhalb} der Öffnungszeiten ist das Büro geschlossen.', 'Das Büro ist außerhalb der Öffnungszeiten geschlossen.'], en: ['Outside [of|] opening hours[|,] the office is closed.', 'The office is closed outside [of|] opening hours.'], wrong: ['Entlang', 'Statt'] },
      { de: ['Innerhalb {eines} Monats muss die Arbeit fertig sein.', 'Die Arbeit muss innerhalb eines Monats fertig sein.'], en: ['The work [must|has to] be finished within a month.', 'Within a month[|,] the work [must|has to] be finished.'], wrong: ['einen', 'ein'] },
      { de: ['Dank {seines} Fleißes hat er die Prüfung bestanden.', 'Er hat die Prüfung dank seines Fleißes bestanden.'], en: ['Thanks to his [hard work|diligence][|,] he passed the exam.', 'He passed the exam thanks to his [hard work|diligence].'], wrong: ['seinen', 'sein'] },
    ],
    chats: [
      { prompt: { de: 'Warum ist der Flug ausgefallen?', en: 'Why was the flight cancelled?' }, reply: 'Aufgrund des schlechten Wetters.', replyEn: 'Due to the bad weather.', wrong: ['Aufgrund das schlechte Wetter.', 'Aufgrund dem schlechten Wetter.'] },
      { prompt: { de: 'Wie hast du die Prüfung geschafft?', en: 'How did you pass the exam?' }, reply: 'Dank der Hilfe meiner Freunde.', replyEn: "Thanks to my friends' help.", wrong: ['Dank die Hilfe meiner Freunde.', 'Dank der Hilfe meine Freunde.'] },
    ],
    reading: [
      { text: 'Aufgrund der hohen Nachfrage öffnet das Museum ab sofort auch montags. Außerhalb der Ferien ist der Eintritt für Schüler kostenlos. Dank einer Spende konnte das Museum außerdem renoviert werden.', question: 'Why could the museum be renovated?', options: ['Thanks to a donation', 'Because of high demand', 'Because it is open on Mondays'], answer: 0 },
    ],
  },

  'B2.16': {
    tip: [
      'Many verbs take a whole **infinitive clause** with **zu** as their object:',
      '- bitten, anbieten, beschließen, vergessen, empfehlen, raten, aufhören, sich freuen darauf …',
      '- Ich möchte Sie bitten, keinen Lärm **zu machen**.',
      'The zu-infinitive goes to the end of its clause; separable verbs put zu in the middle (aus**zu**machen).',
      'With **lassen**, there is no zu: Wir lassen das Dach **reparieren**.',
    ],
    sentences: [
      { de: 'Ich möchte Sie bitten, keinen Lärm {zu machen}.', en: ['I would like to ask you not to make [any|] noise.', 'I would like to ask you to keep the noise down.'], wrong: ['machen', 'zu macht'] },
      { de: 'Er hat mir angeboten, mich nach Hause {zu fahren}.', en: ['He offered to drive me home.', 'He offered me a lift home.'], wrong: ['fahren', 'fährt'] },
      { de: 'Wir haben beschlossen, nach Kanada {auszuwandern}.', en: 'We [have decided|decided] to emigrate to Canada.', wrong: ['zu auswandern', 'auswandern'] },
      { de: 'Sie hat mich gebeten, ihr {zu helfen}.', en: 'She asked me to help her.', wrong: ['helfen', 'zu hilft'] },
      { de: 'Ich freue mich darauf, dich bald {wiederzusehen}.', en: 'I am looking forward to seeing you again soon.', wrong: ['zu wiedersehen', 'wiedersehen'] },
      { de: 'Es ist wichtig, regelmäßig Sport {zu treiben}.', en: 'It is important to [exercise|do sport|do sports] regularly.', wrong: ['treiben', 'zu treibt'] },
      { de: 'Er hat vergessen, das Licht {auszumachen}.', en: 'He forgot to [turn|switch] off the light.', wrong: ['zu ausmachen', 'ausmachen'] },
      { de: 'Ich empfehle dir, früh {zu buchen}.', en: ['I recommend [that you book|booking] early.', 'I recommend you book early.'], wrong: ['buchen', 'zu buchst'] },
      { de: 'Wir lassen das Dach {reparieren}.', en: ['We are having the roof [repaired|fixed].', 'We [have|get] the roof [repaired|fixed].'], wrong: ['zu reparieren', 'repariert'] },
      { de: 'Sie hat aufgehört, Fleisch {zu essen}.', en: 'She [has stopped|stopped] eating meat.', wrong: ['essen', 'zu isst'] },
    ],
    chats: [
      { prompt: { de: 'Was hat der Arzt dir geraten?', en: 'What did the doctor advise you?' }, reply: 'Er hat mir geraten, mehr zu schlafen.', replyEn: 'He advised me to sleep more.', wrong: ['Er hat mir geraten, mehr schlafen.', 'Er hat mir geraten, zu mehr schlafen.'] },
      { prompt: { de: 'Hast du das Fahrrad selbst repariert?', en: 'Did you repair the bike yourself?' }, reply: 'Nein, ich habe es reparieren lassen.', replyEn: 'No, I had it repaired.', wrong: ['Nein, ich habe es zu reparieren lassen.', 'Nein, ich habe es repariert lassen.'] },
    ],
    reading: [
      { text: 'Mein Chef hat mich gebeten, nächste Woche nach München zu fahren. Ich habe mich entschieden, mit dem Zug zu fahren, weil ich unterwegs arbeiten kann. Ich freue mich darauf, die Stadt zu sehen.', question: 'Why does the writer take the train?', options: ['To be able to work on the way', 'Because it is cheaper', 'Because the boss said so'], answer: 0 },
    ],
  },

  'B2.17': {
    tip: [
      'Unreal **wishes** use Konjunktiv II, often with **doch**, **nur** or **doch nur**:',
      '- with wenn (verb at the end): **Wenn** er doch nur **käme**!',
      '- without wenn (verb first): **Hätte** ich doch mehr Zeit!',
      '- **Ich wünschte**, ich **wäre** am Meer.',
      'For the past: **Hätte** ich das nur früher **gewusst**!',
    ],
    sentences: [
      { de: 'Wenn er doch nur {käme}!', en: ['If only he would come!', 'If only he came!'], wrong: ['kommt', 'kam'] },
      { de: '{Hätte} ich doch mehr Zeit!', en: ['If only I had more time!', 'I wish I had more time!'], wrong: ['Habe', 'Hatte'] },
      { de: 'Ich wünschte, ich {wäre} am Meer.', en: 'I wish I [were|was] at the [sea|seaside|beach].', wrong: ['bin', 'war'] },
      { de: 'Wenn ich nur reich {wäre}!', en: ['If only I [were|was] rich!', 'I wish I [were|was] rich!'], wrong: ['bin', 'sei'] },
      { de: '{Wäre} das Wetter doch besser!', en: ['If only the weather [were|was] better!', 'I wish the weather [were|was] better!'], wrong: ['Ist', 'War'] },
      { de: 'Ich wünschte, du {würdest} mir zuhören.', en: 'I wish you would listen to me.', wrong: ['wirst', 'wurdest'] },
      { de: 'Wenn ich das nur früher gewusst {hätte}!', en: ['If only I had known that earlier!', 'I wish I had known that earlier!'], wrong: ['habe', 'hatte'] },
      { de: '{Könnte} ich doch nur fliegen!', en: ['If only I could fly!', 'I wish I could fly!'], wrong: ['Kann', 'Konnte'] },
      { de: 'Ich wünschte, es {gäbe} mehr Parks in der Stadt.', en: 'I wish there were more parks in the [city|town].', wrong: ['gibt', 'gab'] },
      { de: 'Wenn sie doch nur {anrufen} würde!', en: ['If only she would [call|phone|ring]!', 'I wish she would [call|phone|ring]!'], wrong: ['anruft', 'angerufen'] },
    ],
    chats: [
      { prompt: { de: 'Morgen ist schon wieder Montag.', en: 'Tomorrow is Monday again already.' }, reply: 'Ach, wenn doch nur noch Wochenende wäre!', replyEn: 'Oh, if only it were still the weekend!', wrong: ['Ach, wenn doch nur noch Wochenende ist wäre!', 'Ach, wenn doch nur noch Wochenende war!'] },
      { prompt: { de: 'Hast du deine Schlüssel gefunden?', en: 'Did you find your keys?' }, reply: 'Nein. Hätte ich nur besser aufgepasst!', replyEn: "No. If only I'd been more careful!", wrong: ['Nein. Habe ich nur besser aufgepasst!', 'Nein. Hätte ich nur besser aufpassen!'] },
    ],
    reading: [
      { text: 'Lena sitzt im Büro und schaut aus dem Fenster. „Ich wünschte, ich wäre jetzt am Strand“, denkt sie. „Wenn ich doch nur nicht so viel Arbeit hätte!“', question: 'Where does Lena wish she were?', options: ['At the beach', 'At home', 'In the office'], answer: 0 },
    ],
  },

  'B2.18': {
    tip: [
      'In the middle of a sentence, adverbial phrases usually follow the order **Te-Ka-Mo-Lo**:',
      '- **Te**mporal (when?) – **Ka**usal (why?) – **Mo**dal (how?) – **Lo**kal (where?)',
      '- Ich fahre **morgen** **wegen der Arbeit** **mit dem Zug** **nach Berlin**.',
      'This is a guideline, not a law: any element can move to position 1 for emphasis, and the verb stays second.',
      'Short pronouns come before all of these: Ich habe **ihn** gestern im Café getroffen.',
    ],
    sentences: [
      { de: ['Ich fahre morgen mit dem Zug nach Berlin.', 'Morgen fahre ich mit dem Zug nach Berlin.'], en: ['I [am going|will go|am travelling|am traveling] to Berlin by train tomorrow.', 'Tomorrow I [am going|will go|am travelling|am traveling] to Berlin by train.'] },
      { de: ['Er ist gestern wegen des Staus zu spät zur Arbeit gekommen.', 'Gestern ist er wegen des Staus zu spät zur Arbeit gekommen.'], en: ['He was late for work yesterday because of the traffic jam.', 'Yesterday he was late for work because of the traffic jam.', 'He came to work late yesterday because of the traffic jam.'] },
      { de: ['Wir sind am Wochenende mit Freunden in die Berge gefahren.', 'Am Wochenende sind wir mit Freunden in die Berge gefahren.'], en: ['We went to the mountains with friends [at|on] the weekend.', '[At|On] the weekend[|,] we went to the mountains with friends.'] },
      { de: ['Sie arbeitet seit Jahren gern in diesem Büro.', 'Seit Jahren arbeitet sie gern in diesem Büro.'], en: 'She has [enjoyed|liked] working in this office for years.' },
      { de: ['Ich gehe heute Abend wegen meiner Erkältung nicht ins Kino.', 'Heute Abend gehe ich wegen meiner Erkältung nicht ins Kino.'], en: ['I am not going to the [cinema|movies] [tonight|this evening] because of my cold.', '[Tonight|This evening][|,] I am not going to the [cinema|movies] because of my cold.', 'Because of my cold[|,] I am not going to the [cinema|movies] [tonight|this evening].'] },
      { de: ['Die Kinder spielen nachmittags fröhlich im Garten.', 'Nachmittags spielen die Kinder fröhlich im Garten.'], en: ['The [children|kids] play happily in the garden in the afternoon[|s].', 'In the afternoon[|s][|,] the [children|kids] play happily in the garden.'] },
      { de: ['Er fährt jeden Morgen schnell mit dem Fahrrad zur Arbeit.', 'Jeden Morgen fährt er schnell mit dem Fahrrad zur Arbeit.'], en: ['He [rides|cycles] quickly to work every morning.', 'Every morning he [rides|cycles] quickly to work.', 'He rides his bike quickly to work every morning.'] },
      { de: ['Wir haben uns gestern aus Versehen im Wald verlaufen.', 'Gestern haben wir uns aus Versehen im Wald verlaufen.'], en: ['We [accidentally|] got lost in the [forest|woods] yesterday.', 'Yesterday we [accidentally|] got lost in the [forest|woods].'] },
      { de: ['Ich habe meinen Freund gestern im Café {getroffen}.', 'Gestern habe ich meinen Freund im Café getroffen.', 'Ich habe gestern meinen Freund im Café getroffen.'], en: ['I met my friend [in|at] the café yesterday.', 'Yesterday I met my friend [in|at] the café.'], wrong: ['treffen', 'traf'] },
      { de: ['{Morgen} fliege ich geschäftlich nach Paris.', 'Ich fliege morgen geschäftlich nach Paris.'], en: ['Tomorrow I [am flying|will fly|fly] to Paris on business.', 'I [am flying|will fly] to Paris on business tomorrow.'], wrong: ['Gestern', 'Letzte Woche'] },
    ],
    chats: [
      { prompt: { de: 'Wann fährst du nach Hamburg?', en: 'When are you going to Hamburg?' }, reply: 'Ich fahre am Freitag mit dem Auto nach Hamburg.', replyEn: "I'm driving to Hamburg on Friday.", wrong: ['Ich am Freitag fahre mit dem Auto nach Hamburg.', 'Ich fahre am Freitag mit dem Auto nach Hamburg fahre.'] },
      { prompt: { de: 'Warum warst du nicht im Büro?', en: "Why weren't you at the office?" }, reply: 'Ich bin heute wegen des Streiks zu Hause geblieben.', replyEn: 'I stayed at home today because of the strike.', wrong: ['Ich heute bin wegen des Streiks zu Hause geblieben.', 'Ich bin heute wegen des Streiks geblieben zu Hause.'] },
    ],
    reading: [
      { text: 'Letzten Sommer ist Familie Wagner wegen der hohen Preise nicht ans Meer gefahren. Stattdessen haben sie zwei Wochen gemütlich mit dem Fahrrad an der Donau Urlaub gemacht.', question: "Why didn't the Wagners go to the sea?", options: ['Because of the high prices', 'Because of the weather', "Because they don't like the sea"], answer: 0 },
    ],
  },

  'B2.19': {
    tip: [
      'Where does **nicht** go?',
      '- negating the whole sentence: as late as possible — after objects and time words, but **before** the second verb part, adjectives, and place/direction phrases: Ich verstehe dich **nicht**. Wir sind **nicht** ins Kino gegangen. Das Essen ist **nicht** sehr gut.',
      '- negating one part: directly **before** that part, often with sondern: Ich habe **nicht** das Buch gelesen, **sondern** den Film gesehen.',
      'Nouns with ein or no article are negated with **kein**.',
    ],
    sentences: [
      { de: 'Ich habe {nicht} das Buch gelesen, sondern den Film gesehen.', en: ['I did not read the book[|,] [but|I] [watched|saw] the [film|movie].', 'I did not read the book but [watched|saw] the [film|movie].'], wrong: ['kein', 'keine'] },
      { de: 'Ich {verstehe dich nicht}.', en: 'I do not understand you.', wrong: ['nicht verstehe dich', 'dich nicht verstehe'] },
      { de: ['Wir sind gestern {nicht ins Kino gegangen}.', 'Gestern sind wir nicht ins Kino gegangen.'], en: ['We did not go to the [cinema|movies] yesterday.', 'Yesterday we did not go to the [cinema|movies].'], wrong: ['ins Kino gegangen nicht', 'gegangen nicht ins Kino'] },
      { de: 'Das Essen ist {nicht sehr gut}.', en: 'The food is not very good.', wrong: ['sehr gut nicht', 'sehr nicht gut'] },
      { de: 'Er hat {mir nicht geholfen}.', en: ['He did not help me.', 'He has not helped me.'], wrong: ['mir geholfen nicht', 'nicht geholfen mir'] },
      { de: 'Sie wohnt {nicht in Berlin}, sondern in München.', en: ['She does not live in Berlin[|,] but in Munich.', 'She lives in Munich[|,] not in Berlin.'], wrong: ['in Berlin nicht', 'in nicht Berlin'] },
      { de: 'Er kommt {nicht} aus Spanien, sondern aus Portugal.', en: ['He does not come from Spain[|,] but from Portugal.', 'He is not from Spain[|,] but from Portugal.', 'He is from Portugal[|,] not [from|] Spain.'], wrong: ['kein', 'keine'] },
      { de: 'Das ist {kein} schlechter Film.', en: '[That|This|It] is not a bad [film|movie].', wrong: ['nicht', 'keinen'] },
      { de: 'Warum bist du gestern {nicht gekommen}?', en: 'Why did you not come yesterday?', wrong: ['gekommen nicht', 'nicht bist gekommen'] },
      { de: 'Ich fahre {nicht gern Auto}.', en: ['I do not like driving.', 'I do not like to drive.', 'I do not enjoy driving.'], wrong: ['gern Auto nicht', 'Auto gern nicht'] },
    ],
    chats: [
      { prompt: { de: 'Hast du Hunger?', en: 'Are you hungry?' }, reply: 'Nein, ich habe keinen Hunger.', replyEn: "No, I'm not hungry.", wrong: ['Nein, ich habe nicht Hunger.', 'Nein, ich nicht habe Hunger.'] },
      { prompt: { de: 'Kommt Peter morgen?', en: 'Is Peter coming tomorrow?' }, reply: 'Nein, er kommt nicht morgen, sondern übermorgen.', replyEn: "No, he's not coming tomorrow, but the day after.", wrong: ['Nein, er kommt morgen nicht, sondern übermorgen.', 'Nein, er nicht kommt morgen, sondern übermorgen.'] },
    ],
    reading: [
      { text: 'Ich mag den Winter nicht besonders. Es ist nicht nur kalt, sondern auch dunkel. Trotzdem fahre ich nicht in den Süden, denn ich fahre nicht gern lange mit dem Auto.', question: "Why doesn't the writer go south?", options: ["They don't like long car journeys", 'They like winter', 'They have no car'], answer: 0 },
    ],
  },

  'B2.20': {
    tip: [
      'Ways to express a passive meaning without werden:',
      '- **man** + active verb: Hier **spricht man** Deutsch.',
      '- **sich lassen** + infinitive (= can be done): Das **lässt sich** leicht reparieren.',
      '- **sein + zu** + infinitive (= can / must be done): Das Problem **ist** leicht **zu lösen**. Die Aufgabe **ist** bis Freitag **zu erledigen**.',
      '- adjectives in **-bar**: trinkbar, lösbar, erreichbar.',
    ],
    sentences: [
      { de: 'Das {lässt} sich leicht reparieren.', en: ['[That|This|It] can be [repaired|fixed] easily.', '[That|This|It] can easily be [repaired|fixed].'], wrong: ['lasst', 'lassen'] },
      { de: 'Die Aufgabe {ist} bis Freitag zu erledigen.', en: 'The task [must|has to|needs to] be [done|completed|finished] by Friday.', wrong: ['hat', 'wird'] },
      { de: 'Hier {spricht} man Deutsch.', en: ['German is spoken here.', 'Here [people|they] speak German.'], wrong: ['sprechen', 'sprecht'] },
      { de: 'Das Problem ist leicht zu {lösen}.', en: ['The problem is easy to solve.', 'The problem can easily be solved.'], wrong: ['gelöst', 'löst'] },
      { de: 'Diese Tür {lässt} sich nicht öffnen.', en: ['This door can not be opened.', 'This door will not open.'], wrong: ['lassen', 'lasst'] },
      { de: 'Der Text ist kaum zu {verstehen}.', en: ['The text is hardly [understandable|comprehensible].', 'The text can hardly be understood.', 'The text is almost impossible to understand.'], wrong: ['verstanden', 'versteht'] },
      { de: 'Das Wasser ist nicht {trinkbar}.', en: ['The water is not drinkable.', 'The water is not safe to drink.'], wrong: ['trinkend', 'getrunken'] },
      { de: ['Man {hat} das Haus im letzten Jahr renoviert.', 'Das Haus wurde im letzten Jahr renoviert.'], en: ['The house was renovated last year.', 'They renovated the house last year.'], wrong: ['haben', 'wurde'] },
      { de: 'Der Fehler ist leicht zu {finden}.', en: 'The [mistake|error] is easy to find.', wrong: ['gefunden', 'findet'] },
      { de: 'Das {lässt} sich nicht ändern.', en: ['[That|This|It] can not be changed.', 'Nothing can be done about it.'], wrong: ['lasst', 'lassen'] },
    ],
    chats: [
      { prompt: { de: 'Kann man das Fenster öffnen?', en: 'Can the window be opened?' }, reply: 'Nein, es lässt sich nicht öffnen.', replyEn: "No, it can't be opened.", wrong: ['Nein, es lässt sich nicht geöffnet.', 'Nein, es lasst sich nicht öffnen.'] },
      { prompt: { de: 'Ist der Antrag kompliziert?', en: 'Is the application complicated?' }, reply: 'Nein, das Formular ist leicht auszufüllen.', replyEn: 'No, the form is easy to fill in.', wrong: ['Nein, das Formular ist leicht zu ausfüllen.', 'Nein, das Formular ist leicht ausgefüllt zu.'] },
    ],
    reading: [
      { text: 'Die neue Software lässt sich leicht installieren. Die Anleitung ist einfach zu verstehen, und alle Probleme sind schnell lösbar. Man braucht dafür keine Hilfe.', question: 'What is true about the software?', options: ['It is easy to install', 'You need help to use it', 'The instructions are hard to understand'], answer: 0 },
    ],
  },

  'B2.21': {
    tip: [
      'Many **adjectives and nouns** also need a fixed preposition:',
      '- stolz **auf** + Akk, interessiert **an** + Dat, zufrieden **mit**, abhängig **von**, bekannt **für**, verantwortlich **für**, gewöhnt **an** + Akk, froh **über** + Akk',
      '- die Angst **vor** + Dat, die Lust **auf** + Akk, das Interesse **an** + Dat',
      'The da-/wo- forms from B1.15 work here too: Ich bin zufrieden **damit**. **Wovor** hast du Angst?',
    ],
    sentences: [
      { de: 'Ich bin stolz {auf} dich.', en: 'I am proud of you.', wrong: ['an', 'für'] },
      { de: 'Er hat Angst {vor} der Prüfung.', en: 'He is [afraid|scared] of the exam.', wrong: ['von', 'für'] },
      { de: 'Sie ist interessiert {an} Kunst.', en: 'She is interested in art.', wrong: ['für', 'über'] },
      { de: 'Bist du zufrieden {mit} deiner Arbeit?', en: 'Are you [satisfied|happy|content] with your [work|job]?', wrong: ['über', 'von'] },
      { de: 'Ich habe keine Lust {auf} Pizza.', en: ['I do not feel like pizza.', 'I am not in the mood for pizza.'], wrong: ['für', 'an'] },
      { de: 'Er ist {an} das kalte Wetter gewöhnt.', en: 'He is [used|accustomed] to the cold weather.', wrong: ['auf', 'zu'] },
      { de: 'Die Stadt ist bekannt {für} ihre Museen.', en: 'The [city|town] is [known|famous] for its museums.', wrong: ['über', 'an'] },
      { de: 'Wer ist verantwortlich {für} das Projekt?', en: ['Who is responsible for the project?', 'Who is in charge of the project?'], wrong: ['über', 'an'] },
      { de: 'Kinder sind abhängig {von} ihren Eltern.', en: ['Children are dependent on their parents.', 'Children depend on their parents.'], wrong: ['an', 'auf'] },
      { de: 'Wir haben großes Interesse {an} Ihrem Angebot.', en: ['We are very interested in your offer.', 'We have [great|a great deal of] interest in your offer.'], wrong: ['auf', 'über'] },
      { de: 'Sie ist froh {über} das Ergebnis.', en: 'She is [happy|glad|pleased] about the result.', wrong: ['an', 'für'] },
    ],
    chats: [
      { prompt: { de: 'Wovor hast du Angst?', en: 'What are you afraid of?' }, reply: 'Ich habe Angst vor Spinnen.', replyEn: "I'm afraid of spiders.", wrong: ['Ich habe Angst von Spinnen.', 'Ich habe Angst für Spinnen.'] },
      { prompt: { de: 'Bist du mit dem Hotel zufrieden?', en: 'Are you happy with the hotel?' }, reply: 'Ja, ich bin sehr zufrieden damit.', replyEn: "Yes, I'm very satisfied with it.", wrong: ['Ja, ich bin sehr zufrieden darauf.', 'Ja, ich bin sehr zufrieden mit es.'] },
    ],
    reading: [
      { text: 'Meine Schwester ist sehr stolz auf ihren Sohn. Er ist erst zehn, aber er interessiert sich schon für Physik und ist begeistert von Raketen. Nur vor der Dunkelheit hat er noch Angst.', question: 'What is the boy still afraid of?', options: ['The dark', 'Rockets', 'Physics'], answer: 0 },
    ],
  },
};
