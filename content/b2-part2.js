// B2 grammar content, units B2.08–B2.14. Format: see content/README.md

export default {
  'B2.08': {
    tip: [
      'Adjectives in the **genitive**:',
      '- after an article (des, der, eines, meiner …): always **-en** — während **der** lang**en** Fahrt, das Haus **des** alt**en** Mannes',
      '- without an article: masculine and neuter **-en** (der Geschmack frisch**en** Brotes), feminine and plural **-er** (die Meinung viel**er** Leute)',
      'Masculine and neuter nouns add **-(e)s**: des alten Mann**es**, des schlechten Wetter**s**.',
    ],
    sentences: [
      { de: 'Er konnte während der {langen} Fahrt nicht schlafen.', en: 'He could not sleep during the long [journey|drive|trip|ride].', wrong: ['lange', 'langer'] },
      { de: 'Das ist das Haus des {alten} Mannes.', en: ["[That|This] is the old man's house.", '[That|This] is the house of the old man.'], wrong: ['alte', 'alter'] },
      { de: ['Wegen des {schlechten} Wetters bleiben wir zu Hause.', 'Wir bleiben wegen des schlechten Wetters zu Hause.'], en: ['Because of the bad weather[|,] we [are staying|stay|will stay] [at home|home].', 'We [are staying|stay|will stay] [at home|home] because of the bad weather.'], wrong: ['schlechte', 'schlechtes'] },
      { de: ['Trotz des {hohen} Preises kaufte sie das Kleid.', 'Sie kaufte das Kleid trotz des hohen Preises.'], en: ['[Despite|In spite of] the high price[|,] she bought the dress.', 'She bought the dress [despite|in spite of] the high price.'], wrong: ['hohe', 'hoher'] },
      { de: 'Das ist das Auto eines {guten} Freundes.', en: ["[That|This] is a good friend's car.", '[That|This] is the car of a good friend.'], wrong: ['guter', 'gute'] },
      { de: 'Die Farbe der {neuen} Wohnung gefällt mir.', en: ['I like the [colour|color] of the new [apartment|flat].', 'The [colour|color] of the new [apartment|flat] pleases me.'], wrong: ['neue', 'neuer'] },
      { de: ['Am Ende des {ersten} Kapitels stirbt der Held.', 'Der Held stirbt am Ende des ersten Kapitels.'], en: ['At the end of the first chapter[|,] the hero dies.', 'The hero dies at the end of the first chapter.'], wrong: ['erste', 'erstes'] },
      { de: 'Die Meinung {vieler} Leute ist anders.', en: ['The opinion of many people is different.', "Many people's opinion is different."], wrong: ['viele', 'vielen'] },
      { de: 'Der Geschmack {frischen} Brotes ist wunderbar.', en: 'The taste of fresh bread is wonderful.', wrong: ['frisches', 'frischem'] },
      { de: ['Innerhalb der {nächsten} Woche bekommen Sie eine Antwort.', 'Sie bekommen innerhalb der nächsten Woche eine Antwort.'], en: ['Within the next week[|,] you will [get|receive] an answer.', 'You will [get|receive] an answer within the next week.'], wrong: ['nächste', 'nächster'] },
    ],
    chats: [
      { prompt: { de: 'Warum warst du so müde?', en: 'Why were you so tired?' }, reply: 'Wegen der langen Reise.', replyEn: 'Because of the long journey.', wrong: ['Wegen der lange Reise.', 'Wegen die langen Reise.'] },
      { prompt: { de: 'Wessen Fahrrad ist das?', en: 'Whose bike is that?' }, reply: 'Das Fahrrad meines kleinen Bruders.', replyEn: "My little brother's bike.", wrong: ['Das Fahrrad meines kleiner Bruders.', 'Das Fahrrad meinem kleinen Bruder.'] },
    ],
    reading: [
      { text: 'Während des langen Winters bleiben viele Menschen lieber zu Hause. Wegen der kalten Temperaturen und des starken Windes gehen sie nur selten spazieren.', question: 'Why do people rarely go for walks in winter?', options: ['Because of the cold and the wind', 'Because of the snow', 'Because it is dark'], answer: 0 },
    ],
  },

  'B2.09': {
    tip: [
      'More two-part conjunctions:',
      '- **nicht nur … sondern auch** — not only … but also',
      '- **sowohl … als auch** — both … and',
      '- **weder … noch** — neither … nor (already negative: no nicht or kein)',
      '- **zwar … aber** — (it\'s true that) … but',
    ],
    sentences: [
      { de: 'Sie spricht {nicht nur} Deutsch, sondern auch Spanisch.', en: ['She speaks not only German but also Spanish.', 'She speaks not just German[|,] but Spanish too.'], wrong: ['weder', 'sowohl'] },
      { de: 'Ich trinke {weder} Kaffee noch Tee.', en: ['I drink neither coffee nor tea.', 'I do not drink [either coffee or tea|coffee or tea].'], wrong: ['entweder', 'sowohl'] },
      { de: 'Wir haben sowohl einen Hund {als auch} eine Katze.', en: 'We have both a dog and a cat.', wrong: ['oder auch', 'noch'] },
      { de: 'Das Hotel war {zwar} schön, aber zu teuer.', en: ['The hotel was [nice|beautiful|lovely][|,] but too expensive.', 'Although the hotel was [nice|beautiful|lovely][|,] it was too expensive.'], wrong: ['weder', 'sowohl'] },
      { de: 'Er ist weder reich {noch} berühmt.', en: 'He is neither rich nor famous.', wrong: ['oder', 'als auch'] },
      { de: 'Nicht nur die Kinder, {sondern} auch die Eltern hatten Spaß.', en: ['Not only the [children|kids] but also the parents had fun.', 'Not just the [children|kids][|,] but the parents had fun too.'], wrong: ['aber', 'als'] },
      { de: ['Sowohl im Sommer {als auch} im Winter ist die Stadt schön.', 'Die Stadt ist sowohl im Sommer als auch im Winter schön.'], en: ['The [city|town] is beautiful both in summer and in winter.', 'Both in summer and in winter[|,] the [city|town] is beautiful.'], wrong: ['noch', 'sondern'] },
      { de: 'Es war zwar kalt, {aber} sonnig.', en: ['It was cold[|,] but sunny.', 'It was cold[|,] but it was sunny.'], wrong: ['sondern', 'noch'] },
      { de: 'Ich habe {weder} Zeit noch Lust.', en: ['I have neither [time|the time] nor [desire|the desire|the inclination].', 'I do not have the time or the desire.'], wrong: ['entweder', 'nicht nur'] },
      { de: 'Sie kann sowohl singen {als auch} tanzen.', en: ['She can both sing and dance.', 'She can sing and dance.'], wrong: ['oder', 'noch'] },
    ],
    chats: [
      { prompt: { de: 'Möchtest du Fleisch oder Fisch?', en: 'Would you like meat or fish?' }, reply: 'Weder noch, ich bin Vegetarierin.', replyEn: "Neither, I'm a vegetarian.", wrong: ['Entweder noch, ich bin Vegetarierin.', 'Weder oder, ich bin Vegetarierin.'] },
      { prompt: { de: 'Wie war der Urlaub?', en: 'How was the holiday?' }, reply: 'Zwar kurz, aber sehr schön.', replyEn: 'Short, but very nice.', wrong: ['Zwar kurz, sondern sehr schön.', 'Zwar kurz, noch sehr schön.'] },
    ],
    reading: [
      { text: 'Das neue Restaurant ist nicht nur günstig, sondern auch sehr gemütlich. Man kann dort sowohl mittags als auch abends essen. Die Portionen sind zwar klein, aber sehr lecker.', question: 'What is the drawback of the restaurant?', options: ['The portions are small', 'It is expensive', 'It is only open at noon'], answer: 0 },
    ],
  },

  'B2.10': {
    tip: [
      'More subordinating conjunctions (verb at the **end**):',
      '- **sobald** — as soon as; **sofern** — provided that',
      '- **indem** — by (doing): Er lernt, **indem** er viel liest. — He learns by reading a lot.',
      '- **ohne dass** — without (someone doing): …, ohne dass wir es merkten.',
      '- **(an)statt** … **zu** / **(an)statt dass** — instead of',
      '- **während** — while / whereas (contrast)',
    ],
    sentences: [
      { de: 'Er lernt, {indem} er viel liest.', en: 'He learns by reading a lot.', wrong: ['statt', 'um'] },
      { de: 'Wir fahren los, {sobald} du fertig bist.', en: 'We [will leave|are leaving|leave] as soon as you are [ready|finished|done].', wrong: ['seit', 'indem'] },
      { de: 'Ich komme mit, {sofern} ich Zeit habe.', en: 'I [will come|am coming] [along|] [provided that|provided|if|as long as] I have time.', wrong: ['indem', 'statt'] },
      { de: 'Sie ging weg, {ohne dass} wir es merkten.', en: ['She left without us noticing [it|].', 'She left without our noticing.'], wrong: ['ohne zu', 'statt'] },
      { de: ['{Während} ich gern koche, isst mein Mann lieber im Restaurant.', 'Mein Mann isst lieber im Restaurant, während ich gern koche.'], en: ['[While|Whereas] I like [cooking|to cook][|,] my husband prefers [eating|to eat] [in restaurants|out|at a restaurant].', 'My husband prefers [eating|to eat] [in restaurants|out] [while|whereas] I like [cooking|to cook].'], wrong: ['Wenn', 'Sobald'] },
      { de: 'Man spart Geld, {indem} man weniger Auto fährt.', en: ['People save money by driving less.', 'You save money by driving less.', 'One saves money by driving less.'], wrong: ['statt', 'um'] },
      { de: ['{Anstatt} zu lernen, spielt er Computerspiele.', 'Er spielt Computerspiele, anstatt zu lernen.'], en: ['Instead of studying[|,] he plays computer games.', 'He plays computer games instead of studying.'], wrong: ['Ohne dass', 'Indem'] },
      { de: ['Sobald der Film {beginnt}, schalte ich das Handy aus.', 'Ich schalte das Handy aus, sobald der Film beginnt.'], en: ['As soon as the [film|movie] [starts|begins][|,] I [turn|switch] off my phone.', 'I [turn|switch] off my phone as soon as the [film|movie] [starts|begins].'], wrong: ['beginnen', 'begann'] },
      { de: 'Er hat das Auto genommen, ohne dass sein Vater es {wusste}.', en: 'He took the car without his father knowing[| about it].', wrong: ['wissen', 'gewusst'] },
      { de: 'Sofern nichts dazwischenkommt, {sehen} wir uns morgen.', en: ['[Provided that|Provided|If] nothing comes up[|,] we will see each other tomorrow.', 'If nothing comes up[|,] see you tomorrow.'], wrong: ['seht', 'sieht'] },
    ],
    chats: [
      { prompt: { de: 'Wann gehen wir?', en: 'When are we going?' }, reply: 'Sobald es aufhört zu regnen.', replyEn: 'As soon as it stops raining.', wrong: ['Sobald es hört auf zu regnen.', 'Sofort es aufhört zu regnen.'] },
      { prompt: { de: 'Wie hast du so gut Deutsch gelernt?', en: 'How did you learn German so well?' }, reply: 'Indem ich jeden Tag deutsche Filme gesehen habe.', replyEn: 'By watching German films every day.', wrong: ['Indem ich habe jeden Tag deutsche Filme gesehen.', 'Damit ich jeden Tag deutsche Filme gesehen habe.'] },
    ],
    reading: [
      { text: 'Mein Bruder und ich sind sehr verschieden. Während ich gern früh aufstehe, schläft er bis mittags. Er hat sein Studium beendet, ohne dass er viel gelernt hat. Ich dagegen musste immer hart arbeiten.', question: 'How did the brother finish his studies?', options: ['Without studying much', 'By working hard', 'By getting up early'], answer: 0 },
    ],
  },

  'B2.11': {
    tip: [
      'Connecting adverbs link sentences. They take **position 1** (or sit in the middle), so the verb comes right after them:',
      '- **daher / deshalb / folglich** — therefore, so',
      '- **dennoch / trotzdem / jedoch** — nevertheless, however',
      '- **dagegen** — on the other hand, by contrast',
      'Er war krank, **daher konnte** er nicht kommen. — Viele fahren Auto. Immer mehr nutzen **jedoch** das Fahrrad.',
    ],
    sentences: [
      { de: 'Die Prüfung war schwer. {Dennoch} hat er sie bestanden.', en: ['The exam was [hard|difficult]. [Nevertheless|Nonetheless|Still|Even so][|,] he passed it.', 'The exam was [hard|difficult][|,] but he still passed it.'], wrong: ['Obwohl', 'Trotz'] },
      { de: 'Er war krank, {daher} konnte er nicht kommen.', en: 'He was [sick|ill][|,] [so|therefore|that is why] he could not come.', wrong: ['weil', 'denn'] },
      { de: 'Gestern war es kalt. Heute ist es {dagegen} warm.', en: ['Yesterday it was cold. Today[|,] [on the other hand|by contrast|however][|,] it is warm.', 'Yesterday it was cold. Today it is warm[|,] [though|however].'], wrong: ['obwohl', 'während'] },
      { de: 'Es gab einen Unfall, {folglich} kamen wir zu spät.', en: 'There was an accident[|,] [so|consequently|therefore|as a result][|,] we [were|arrived] late.', wrong: ['weil', 'denn'] },
      { de: 'Das Angebot klingt gut, {jedoch} ist es sehr teuer.', en: 'The offer sounds good[|,] [but|however|yet][|,] it is very expensive.', wrong: ['obwohl', 'weil'] },
      { de: 'Er hat viel gelernt, dennoch {hat} er die Prüfung nicht bestanden.', en: ['He studied a lot[|,] [but|yet|nevertheless] he did not pass the exam.', 'He studied a lot[|,] but still failed the exam.'], wrong: ['er hat', 'haben'] },
      { de: 'Der Zug hatte Verspätung, daher {verpassten} wir den Anschluss.', en: 'The train was [late|delayed][|,] [so|therefore|that is why] we missed [the|our] connection.', wrong: ['wir verpassten', 'verpasst'] },
      { de: 'Viele Menschen fahren Auto. Immer mehr nutzen {jedoch} das Fahrrad.', en: ['Many people drive. [However|But][|,] more and more [people|] use [bikes|bicycles|the bike].', 'Many people drive cars. More and more[|,] however[|,] use [bikes|bicycles].'], wrong: ['obwohl', 'denn'] },
      { de: 'Sie hatte keinen Schlüssel, {folglich} musste sie warten.', en: ['She had no key[|,] [so|consequently|therefore] she had to wait.', 'She did not have a key[|,] [so|consequently|therefore] she had to wait.'], wrong: ['weil', 'obwohl'] },
      { de: 'Das Wetter war schlecht. Wir sind {trotzdem} gewandert.', en: ['The weather was bad. We went hiking anyway.', 'The weather was bad. [Nevertheless|Still][|,] we went hiking.'], wrong: ['obwohl', 'weil'] },
    ],
    chats: [
      { prompt: { de: 'Hast du die Wohnung genommen?', en: 'Did you take the flat?' }, reply: 'Nein, sie war schön, jedoch viel zu klein.', replyEn: 'No, it was nice, but far too small.', wrong: ['Nein, sie war schön, obwohl viel zu klein.', 'Nein, sie war schön, weil viel zu klein.'] },
      { prompt: { de: 'Warum ist Lisa nicht da?', en: "Why isn't Lisa here?" }, reply: 'Sie hatte Fieber, daher ist sie zu Hause geblieben.', replyEn: 'She had a fever, so she stayed at home.', wrong: ['Sie hatte Fieber, daher sie ist zu Hause geblieben.', 'Sie hatte Fieber, weil ist sie zu Hause geblieben.'] },
    ],
    reading: [
      { text: 'Die Stadt hat einen neuen Park gebaut. Viele Bürger freuen sich darüber. Einige kritisieren jedoch die hohen Kosten. Dennoch ist der Park am Wochenende immer voll.', question: 'What do some citizens criticise?', options: ['The high costs', 'The location', 'The opening hours'], answer: 0 },
    ],
  },

  'B2.12': {
    tip: [
      '**wer** (whoever) starts a relative clause without a noun before it. The main clause often begins with **der**:',
      '- **Wer** viel arbeitet, (der) braucht Urlaub. — Its case changes: **Wem** das nicht gefällt, … / **Wen** ich liebe, …',
      '**was** refers to a whole clause: Er hat bestanden, **was** mich freut.',
      'With a preposition after alles, nichts, etwas, das Letzte or a whole clause, use **wo(r)** + preposition: das Letzte, **woran** ich mich erinnere — alles, **worüber** wir gesprochen haben.',
    ],
    sentences: [
      { de: '{Wer} nicht mitkommen will, kann hier bleiben.', en: ['Whoever does not want to come[| along] can stay here.', 'Anyone who does not want to come[| along] can stay here.'], wrong: ['Der', 'Was'] },
      { de: 'Das Letzte, {woran} ich mich erinnere, ist der Unfall.', en: 'The last thing [that|] I remember is the accident.', wrong: ['worauf', 'wofür'] },
      { de: '{Wer} viel arbeitet, braucht Urlaub.', en: ['[Whoever|Anyone who] works a lot needs [a holiday|a vacation|time off].', 'People who work a lot need [a holiday|a vacation|time off].'], wrong: ['Was', 'Den'] },
      { de: 'Das ist alles, {worüber} wir gesprochen haben.', en: ['[That|This] is everything [that|] we talked about.', '[That|This] is all we talked about.'], wrong: ['worauf', 'woran'] },
      { de: 'Es gibt nichts, {wofür} ich mich mehr interessiere.', en: 'There is nothing [that|] I am more interested in.', wrong: ['worauf', 'woran'] },
      { de: '{Wem} das nicht gefällt, der kann gehen.', en: '[Whoever|Anyone who] does not like it can [go|leave].', wrong: ['Wer', 'Wen'] },
      { de: '{Wen} ich liebe, geht dich nichts an.', en: '[Who|Whom] I love is none of your business.', wrong: ['Wer', 'Wem'] },
      { de: 'Er hat die Prüfung bestanden, {was} mich sehr freut.', en: ['He passed the exam[|,] which makes me very happy.', 'He has passed the exam[|,] which pleases me a lot.'], wrong: ['das', 'dass'] },
      { de: 'Sie kam zu spät, {worüber} sich alle ärgerten.', en: ['She came late[|,] which annoyed everyone.', 'She was late[|,] which made everyone angry.'], wrong: ['darüber', 'worauf'] },
      { de: '{Wer} zuletzt lacht, lacht am besten.', en: ['He who laughs last laughs [best|longest].', 'Whoever laughs last laughs best.'], wrong: ['Der', 'Wen'] },
    ],
    chats: [
      { prompt: { de: 'Wer darf beim Spiel mitmachen?', en: 'Who can take part in the game?' }, reply: 'Wer Lust hat, kann mitmachen.', replyEn: 'Anyone who wants to can join in.', wrong: ['Der Lust hat, kann mitmachen.', 'Wen Lust hat, kann mitmachen.'] },
      { prompt: { de: 'Woran denkst du gerade?', en: 'What are you thinking about right now?' }, reply: 'An etwas, worüber ich nicht sprechen möchte.', replyEn: "Something I don't want to talk about.", wrong: ['An etwas, worauf ich nicht sprechen möchte.', 'An etwas, worüber ich möchte nicht sprechen.'] },
    ],
    reading: [
      { text: 'Wer in Deutschland studieren möchte, braucht gute Deutschkenntnisse. Das Erste, worauf die Universitäten achten, ist ein Sprachzertifikat. Wer keins hat, muss oft eine Prüfung machen.', question: 'What do universities look at first?', options: ['A language certificate', 'Good grades', 'Work experience'], answer: 0 },
    ],
  },

  'B2.13': {
    tip: [
      '**jener** (that, formal / written) takes the same endings as dieser: **jener** Mann, in **jener** Zeit, in **jenem** Hotel.',
      '**derjenige / diejenige / dasjenige** (the one who) — both parts change, usually followed by a relative clause: **Derjenige**, der zuerst kommt, … / Wir suchen **diejenigen**, die …',
      '**solch-** (such) takes adjective endings: **solche** Autos, mit **solchen** Leuten, bei **solchem** Wetter, eine **solche** Chance.',
    ],
    sentences: [
      { de: '{Solche} Autos gibt es jetzt überall.', en: ['Such cars are everywhere now.', 'Cars like that are everywhere now.', 'There are cars like that everywhere now.'], wrong: ['Solcher', 'Solches'] },
      { de: '{Derjenige}, der zuerst kommt, bekommt den besten Platz.', en: ['The one who [comes|arrives] first gets the best [seat|place].', 'Whoever [comes|arrives] first gets the best [seat|place].'], wrong: ['Diejenige', 'Denjenigen'] },
      { de: 'Ich möchte nicht in {jenem} Hotel wohnen.', en: ['I would not like to stay in that hotel.', 'I do not want to stay in that hotel.'], wrong: ['jenes', 'jenen'] },
      { de: 'So ein Wetter habe ich noch nie erlebt.', en: ['I have never experienced weather like this.', 'I have never [experienced|seen] such weather.'] },
      { de: 'Wir suchen {diejenigen}, die das Fenster kaputt gemacht haben.', en: 'We are looking for [those|the ones|the people] who broke the window.', wrong: ['derjenige', 'denjenigen'] },
      { de: ['Mit {solchen} Leuten möchte ich nichts zu tun haben.', 'Ich möchte mit solchen Leuten nichts zu tun haben.'], en: ['I do not want to have anything to do with [such people|people like that].', 'I want nothing to do with [such people|people like that].'], wrong: ['solche', 'solcher'] },
      { de: ['In {jener} Zeit gab es noch keine Handys.', 'Es gab in jener Zeit noch keine Handys.'], en: '[In|At] that time[|,] there were no [mobile phones|cell phones|mobiles] yet.', wrong: ['jene', 'jenen'] },
      { de: 'Eine {solche} Chance bekommt man nur einmal.', en: ['Such a chance comes only once.', 'You only get a chance like this once.', 'One only gets such a chance once.'], wrong: ['solch', 'solches'] },
      { de: '{Diejenige}, die das Buch geschrieben hat, ist meine Tante.', en: ['The [woman|one] who wrote the book is my aunt.'], wrong: ['Derjenige', 'Dasjenige'] },
      { de: ['Bei {solchem} Wetter bleibe ich zu Hause.', 'Ich bleibe bei solchem Wetter zu Hause.'], en: ['In [weather like this|such weather][|,] I stay [at home|home].', 'I stay [at home|home] in [weather like this|such weather].'], wrong: ['solchen', 'solches'] },
    ],
    chats: [
      { prompt: { de: 'Wer bekommt den Preis?', en: 'Who gets the prize?' }, reply: 'Derjenige, der die meisten Punkte hat.', replyEn: 'The one who has the most points.', wrong: ['Derjenige, die die meisten Punkte hat.', 'Denjenigen, der die meisten Punkte hat.'] },
      { prompt: { de: 'Hast du schon mal so einen großen Hund gesehen?', en: 'Have you ever seen such a big dog?' }, reply: 'Nein, einen solchen Hund habe ich noch nie gesehen.', replyEn: "No, I've never seen a dog like that.", wrong: ['Nein, einen solcher Hund habe ich noch nie gesehen.', 'Nein, ein solchen Hund habe ich noch nie gesehen.'] },
    ],
    reading: [
      { text: 'Früher gab es in diesem Dorf keine Supermärkte. In jener Zeit kauften die Leute auf dem Markt ein. Solche Märkte gibt es heute nur noch selten.', question: 'Where did people shop in the past?', options: ['At the market', 'In supermarkets', 'Online'], answer: 0 },
    ],
  },

  'B2.14': {
    tip: [
      '**irgend-** makes words vague (some … or other / any … at all):',
      '- **irgendein** (some/any — endings like ein), **irgendetwas** / irgendwas (something), **irgendjemand** / irgendwer (someone)',
      '- **irgendwo** (somewhere), **irgendwann** (sometime), **irgendwie** (somehow)',
      '**mehrere** (several) and **sämtliche** (all, every single) are plural and take der-word endings: mehrere Fehler, sämtliche Plätze.',
      '**mehrmals** = several times.',
    ],
    sentences: [
      { de: 'Sie möchte {irgendetwas} Neues sehen.', en: 'She [wants|would like] to see something new.', wrong: ['irgendwer', 'irgendwo'] },
      { de: 'Hat {irgendjemand} meine Brille gesehen?', en: ['Has [anyone|anybody] seen my glasses?', 'Did [anyone|anybody] see my glasses?'], wrong: ['irgendwas', 'irgendwie'] },
      { de: ['Gib mir {irgendein} Buch, egal welches.', 'Gebt mir irgendein Buch, egal welches.', 'Geben Sie mir irgendein Buch, egal welches.'], en: ['Give me any book[|,] it does not matter which.', 'Give me [some|any] book[|,] no matter which[| one].'], wrong: ['irgendeinen', 'irgendeine'] },
      { de: 'Ich habe {mehrere} Fehler gefunden.', en: 'I [found|have found] [several|a number of|multiple] mistakes.', wrong: ['mehrerer', 'mehreren'] },
      { de: '{Sämtliche} Plätze waren besetzt.', en: ['All[| the] seats were taken.', 'All the places were occupied.', 'Every seat was taken.'], wrong: ['Sämtlicher', 'Sämtlichen'] },
      { de: 'Wir treffen uns {irgendwann} nächste Woche.', en: ['We will meet [sometime|some time] next week.', 'We are meeting [sometime|some time] next week.'], wrong: ['irgendwer', 'irgendwas'] },
      { de: 'Er wohnt {irgendwo} in Bayern.', en: 'He lives somewhere in Bavaria.', wrong: ['irgendwie', 'irgendwann'] },
      { de: ['Ich habe es {irgendwie} geschafft.', 'Irgendwie habe ich es geschafft.'], en: ['I [managed|have managed] it somehow.', 'Somehow I [managed|did] it.'], wrong: ['irgendwo', 'irgendwer'] },
      { de: 'Kannst du mir {irgendeine} Zeitung mitbringen?', en: ['Can you bring me [a|any] newspaper?', 'Can you bring me some newspaper or other?'], wrong: ['irgendein', 'irgendeinen'] },
      { de: 'Ich war schon {mehrmals} in Wien.', en: ['I have [already|] been [to|in] Vienna several times.'], wrong: ['mehrere', 'mehrerer'] },
    ],
    chats: [
      { prompt: { de: 'Was möchtest du essen?', en: 'What would you like to eat?' }, reply: 'Egal, irgendetwas mit Nudeln.', replyEn: "Doesn't matter, something with pasta.", wrong: ['Egal, irgendwer mit Nudeln.', 'Egal, irgendwo mit Nudeln.'] },
      { prompt: { de: 'Wie viele Bewerbungen hast du geschrieben?', en: 'How many applications have you written?' }, reply: 'Mehrere, aber noch keine Antwort.', replyEn: 'Several, but no answer yet.', wrong: ['Mehrerer, aber noch keine Antwort.', 'Mehreren, aber noch keine Antwort.'] },
    ],
    reading: [
      { text: 'Irgendjemand hat gestern Abend sämtliche Fahrräder vor der Schule beschädigt. Die Polizei hat mehrere Zeugen befragt, aber bisher hat niemand irgendetwas gesehen.', question: 'What happened to the bicycles?', options: ['All of them were damaged', 'Several were stolen', 'One was found'], answer: 0 },
    ],
  },
};
