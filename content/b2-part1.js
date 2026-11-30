// B2 grammar content, units B2.01–B2.07. Format: see content/README.md

export default {
  'B2.01': {
    tip: [
      'The passive (werden + past participle) in every tense:',
      '- present: Das Haus **wird** gebaut.',
      '- simple past: Das Haus **wurde** gebaut.',
      '- perfect: Das Haus **ist** gebaut **worden**. (note: **worden**, not geworden)',
      '- with a modal: Das Haus **muss** gebaut **werden**.',
      'The doer, if mentioned, follows **von** + dative: Der Dieb wurde **von der Polizei** gefasst.',
    ],
    sentences: [
      { de: 'Das Haus {wurde} vor hundert Jahren gebaut.', en: 'The house was built [a|one] hundred years ago.', wrong: ['würde', 'worden'] },
      { de: 'Das Auto ist schon repariert {worden}.', en: 'The car has already been [repaired|fixed].', wrong: ['geworden', 'wurde'] },
      { de: 'Die Straße muss repariert {werden}.', en: 'The [road|street] [must|has to|needs to] be repaired.', wrong: ['worden', 'wird'] },
      { de: 'Der Brief {wurde} gestern geschickt.', en: 'The letter was sent yesterday.', wrong: ['würde', 'wird'] },
      { de: 'Die Fenster {werden} jeden Tag geöffnet.', en: 'The windows are opened every day.', wrong: ['wird', 'worden'] },
      { de: 'Das Problem kann leicht gelöst {werden}.', en: ['The problem can be solved easily.', 'The problem can easily be solved.'], wrong: ['worden', 'wurde'] },
      { de: 'Wann {ist} das Museum eröffnet worden?', en: ['When was the museum opened?', 'When has the museum been opened?'], wrong: ['hat', 'wurde'] },
      { de: 'Die Kinder {wurden} vom Bus abgeholt.', en: 'The [children|kids] were picked up by the bus.', wrong: ['wurde', 'worden'] },
      { de: 'Das Formular muss bis Freitag ausgefüllt {werden}.', en: ['The form [must|has to|needs to] be filled [in|out] by Friday.', 'The form [must|has to] be completed by Friday.'], wrong: ['worden', 'wird'] },
      { de: 'Der Dieb ist von der Polizei gefasst {worden}.', en: ['The thief has been caught by the police.', 'The thief was caught by the police.'], wrong: ['geworden', 'werden'] },
      { de: 'Hier darf nicht geraucht {werden}.', en: ['Smoking is not [allowed|permitted] here.', 'No smoking here.'], wrong: ['worden', 'wird'] },
    ],
    chats: [
      { prompt: { de: 'Ist das Paket schon angekommen?', en: 'Has the package arrived yet?' }, reply: 'Ja, es ist heute Morgen geliefert worden.', replyEn: 'Yes, it was delivered this morning.', wrong: ['Ja, es ist heute Morgen geliefert geworden.', 'Ja, es hat heute Morgen geliefert worden.'] },
      { prompt: { de: 'Wann wurde der Kölner Dom gebaut?', en: 'When was Cologne Cathedral built?' }, reply: 'Er wurde über sechshundert Jahre lang gebaut.', replyEn: 'It was built over a period of more than six hundred years.', wrong: ['Er würde über sechshundert Jahre lang gebaut.', 'Er wurde über sechshundert Jahre lang bauen.'] },
    ],
    reading: [
      { text: 'Die Brücke in unserer Stadt wurde vor fünfzig Jahren gebaut. Letztes Jahr ist sie leider beschädigt worden. Jetzt muss sie repariert werden, deshalb ist sie gesperrt.', question: 'Why is the bridge closed?', options: ['It has to be repaired', 'It is fifty years old', 'There is a festival'], answer: 0 },
    ],
  },

  'B2.02': {
    tip: [
      'The **stative passive** (Zustandspassiv) describes the **result** of an action: **sein** + past participle.',
      '- Die Tür **wird** geschlossen. — The door is being closed (action).',
      '- Die Tür **ist** geschlossen. — The door is closed (state).',
      'Past: Die Tür **war** geschlossen.',
    ],
    sentences: [
      { de: 'Die Tür {ist} geschlossen.', en: 'The door is [closed|shut].', wrong: ['hat', 'seid'] },
      { de: 'Das Geschäft ist heute {geöffnet}.', en: 'The [shop|store] is open today.', wrong: ['öffnet', 'geöffnen'] },
      { de: 'Der Tisch {ist} schon gedeckt.', en: 'The table is already [set|laid].', wrong: ['hat', 'seid'] },
      { de: 'Alle Plätze sind {reserviert}.', en: ['All [the|] [seats|places|tables] are reserved.', 'All [the|] seats are booked.'], wrong: ['reservieren', 'gereserviert'] },
      { de: 'Das Problem {ist} gelöst.', en: 'The problem is solved.', wrong: ['hat', 'seid'] },
      { de: ['Die Stadt war im Winter mit Schnee {bedeckt}.', 'Im Winter war die Stadt mit Schnee bedeckt.'], en: ['The [city|town] was covered [with|in] snow in [the winter|winter].', 'In [the winter|winter][|,] the [city|town] was covered [with|in] snow.'], wrong: ['bedecken', 'gebedeckt'] },
      { de: 'Ist der Computer {eingeschaltet}?', en: ['Is the computer [switched|turned] on?', 'Is the computer on?'], wrong: ['geeinschaltet', 'einschalten'] },
      { de: 'Das Restaurant {ist} montags geschlossen.', en: 'The restaurant is closed [on Mondays|Mondays].', wrong: ['hat', 'seid'] },
      { de: 'Die Hausaufgaben sind schon {gemacht}.', en: ['The homework is already done.', 'The homework has already been done.'], wrong: ['machen', 'gemachen'] },
      { de: 'Der Brief {ist} schon geschrieben.', en: ['The letter is already written.', 'The letter has already been written.'], wrong: ['hat', 'seid'] },
    ],
    chats: [
      { prompt: { de: 'Können wir hier sitzen?', en: 'Can we sit here?' }, reply: 'Nein, leider ist der Tisch reserviert.', replyEn: 'No, unfortunately the table is reserved.', wrong: ['Nein, leider hat der Tisch reserviert.', 'Nein, leider ist der Tisch reservieren.'] },
      { prompt: { de: 'Ist die Bank noch offen?', en: 'Is the bank still open?' }, reply: 'Nein, sie ist schon geschlossen.', replyEn: "No, it's already closed.", wrong: ['Nein, sie hat schon geschlossen gewesen.', 'Nein, sie ist schon schließen.'] },
    ],
    reading: [
      { text: 'Als wir im Hotel ankamen, war unser Zimmer schon vorbereitet. Das Bett war gemacht, und auf dem Tisch stand eine Flasche Wasser. Nur das Fenster war leider verschlossen.', question: 'What was the problem with the room?', options: ['The window was locked', 'The bed was not made', 'There was no water'], answer: 0 },
    ],
  },

  'B2.03': {
    tip: [
      '**Konjunktiv II in the past** talks about things that did not happen: **hätte / wäre** + past participle.',
      '- **Wenn** ich das **gewusst hätte**, **wäre** ich **gekommen**. — If I had known, I would have come.',
      '- Ich **wäre** gern **mitgekommen**. — I would have liked to come.',
      'Choose hätte or wäre the same way as haben or sein in the perfect.',
      'Wishes and regrets: **Hätte** ich nur mehr gelernt! — If only I had studied more!',
    ],
    sentences: [
      { de: ['Wenn ich das gewusst {hätte}, wäre ich gekommen.', 'Ich wäre gekommen, wenn ich das gewusst hätte.'], en: ['If I had known [that|][|,] I would have come.', 'I would have come if I had known [that|].'], wrong: ['habe', 'hatte'] },
      { de: 'Ich {wäre} gern mitgekommen.', en: ['I would have liked to come [along|too].', 'I would gladly have come along.'], wrong: ['hätte', 'war'] },
      { de: 'Wir {hätten} fast den Zug verpasst.', en: 'We [almost|nearly] missed the train.', wrong: ['hättet', 'wären'] },
      { de: ['Wenn es nicht geregnet {hätte}, wären wir schwimmen gegangen.', 'Wir wären schwimmen gegangen, wenn es nicht geregnet hätte.'], en: ['If it had not rained[|,] we would have gone swimming.', 'We would have gone swimming if it had not rained.'], wrong: ['wäre', 'hatte'] },
      { de: 'An deiner Stelle {hätte} ich das nicht gesagt.', en: ['If I were you[|,] I would not have said that.', 'In your place[|,] I would not have said that.'], wrong: ['habe', 'wäre'] },
      { de: ['Ohne deine Hilfe {wäre} ich nicht fertig geworden.', 'Ich wäre ohne deine Hilfe nicht fertig geworden.'], en: ['Without your help[|,] I would not have [finished|managed].', 'I would not have [finished|managed] without your help.'], wrong: ['hätte', 'war'] },
      { de: 'Fast {wäre} ich hingefallen.', en: 'I [almost|nearly] fell [over|down].', wrong: ['hätte', 'wärst'] },
      { de: ['Wenn du früher gekommen {wärst}, hättest du ihn getroffen.', 'Du hättest ihn getroffen, wenn du früher gekommen wärst.'], en: ['If you had come earlier[|,] you would have met him.', 'You would have met him if you had come earlier.'], wrong: ['hättest', 'warst'] },
      { de: 'Das {hätte} ich nicht gedacht.', en: 'I would [not|never] have thought [that|so].', wrong: ['hättest', 'wäre'] },
      { de: 'Hätte ich nur mehr {gelernt}!', en: 'If only I had [studied|learned|learnt] more!', wrong: ['lernen', 'gelernen'] },
    ],
    chats: [
      { prompt: { de: 'Warum bist du nicht zur Party gekommen?', en: "Why didn't you come to the party?" }, reply: 'Ich wäre gern gekommen, aber ich war krank.', replyEn: 'I would have liked to come, but I was sick.', wrong: ['Ich hätte gern gekommen, aber ich war krank.', 'Ich wäre gern kommen, aber ich war krank.'] },
      { prompt: { de: 'Der Test war so schwer!', en: 'The test was so hard!' }, reply: 'Wir hätten mehr lernen sollen.', replyEn: 'We should have studied more.', wrong: ['Wir hätten mehr lernen gesollt.', 'Wir wären mehr lernen sollen.'] },
    ],
    reading: [
      { text: 'Gestern hat Jan seinen Zug verpasst. „Wenn ich früher aufgestanden wäre, hätte ich ihn bekommen“, sagt er. Jetzt muss er zwei Stunden auf den nächsten Zug warten.', question: 'Why did Jan miss his train?', options: ['He got up too late', 'The train was early', 'He lost his ticket'], answer: 0 },
    ],
  },

  'B2.04': {
    tip: [
      'With a modal verb, the unreal past uses a **double infinitive** at the end:',
      '- **hätte** + infinitive + modal infinitive: Du **hättest** mich **anrufen sollen**.',
      '- should have = hätte … sollen; could have = hätte … können; would have had to = hätte … müssen',
      'The modal stays an infinitive — never "gesollt", "gekonnt" here.',
    ],
    sentences: [
      { de: 'Du hättest mich anrufen {sollen}.', en: 'You should have [called|phoned|rung] me.', wrong: ['gesollt', 'sollst'] },
      { de: 'Wir hätten früher losfahren {müssen}.', en: ['We [should|ought to] have left earlier.', 'We would have had to leave earlier.'], wrong: ['gemusst', 'müsste'] },
      { de: 'Ich hätte dir helfen {können}.', en: 'I could have helped you.', wrong: ['gekonnt', 'kann'] },
      { de: 'Er {hätte} das nicht sagen sollen.', en: 'He should not have said that.', wrong: ['hättet', 'wäre'] },
      { de: 'Sie hätte den Job bekommen {können}.', en: 'She could have [got|gotten] the job.', wrong: ['gekonnt', 'könnte'] },
      { de: 'Ihr hättet mir das früher sagen {müssen}.', en: ['You [all|guys|] should have told me that earlier.', 'You [all|guys|] would have had to tell me that earlier.'], wrong: ['gemusst', 'müsst'] },
      { de: 'Das hättest du nicht {tun} sollen.', en: 'You should not have done that.', wrong: ['getan', 'tust'] },
      { de: 'Wir hätten den Bus nehmen {können}.', en: 'We could have taken the bus.', wrong: ['gekonnt', 'konnten'] },
      { de: 'Ich hätte gestern arbeiten {müssen}.', en: ['I would have had to work yesterday.', 'I should have worked yesterday.'], wrong: ['gemusst', 'musste'] },
      { de: 'Du {hättest} besser aufpassen sollen.', en: ['You should have paid more attention.', 'You should have been more careful.'], wrong: ['hattest', 'wärst'] },
    ],
    chats: [
      { prompt: { de: 'Ich habe den Termin vergessen.', en: 'I forgot the appointment.' }, reply: 'Du hättest ihn dir aufschreiben sollen.', replyEn: 'You should have written it down.', wrong: ['Du hättest ihn dir aufschreiben gesollt.', 'Du hast ihn dir aufschreiben hättest.'] },
      { prompt: { de: 'Warum hast du mir nicht geholfen?', en: "Why didn't you help me?" }, reply: 'Ich hätte dir gern geholfen, aber ich hatte keine Zeit.', replyEn: 'I would have liked to help you, but I had no time.', wrong: ['Ich wäre dir gern geholfen, aber ich hatte keine Zeit.', 'Ich hätte dir gern helfen, aber ich hatte keine Zeit.'] },
    ],
    reading: [
      { text: 'Nach dem Urlaub sagt Tina: „Wir hätten mehr Sonnencreme mitnehmen sollen. Am zweiten Tag hatte ich einen schlimmen Sonnenbrand. Wir hätten auch ein Hotel näher am Strand buchen können.“', question: 'What happened to Tina on the second day?', options: ['She got a bad sunburn', 'She lost her suitcase', 'She missed the beach'], answer: 0 },
    ],
  },

  'B2.05': {
    tip: [
      '**Konjunktiv I** is used for **indirect speech** in news, reports and formal writing. It shows that you are only reporting.',
      'Form: stem + **-e** (er/sie/es): er komm**e**, er hab**e**, er könn**e**, er werd**e**, er wiss**e**.',
      '**sein** is irregular: ich sei, du sei(e)st, er **sei**, wir seien, sie **seien**.',
      'Er sagt: „Ich bin krank.“ → Er sagt, er **sei** krank.',
      'When Konjunktiv I looks the same as the indicative (wir haben → wir haben), use Konjunktiv II instead (sie hätten).',
    ],
    sentences: [
      { de: 'Er sagt, er {sei} krank.', en: 'He says [that|] he is [sick|ill].', wrong: ['seie', 'sein'] },
      { de: 'Sie behauptet, sie {habe} keine Zeit.', en: 'She claims [that|] she [has no|does not have] time.', wrong: ['haben', 'habst'] },
      { de: 'Der Minister erklärte, die Lage {sei} unter Kontrolle.', en: 'The minister [explained|stated|declared|said] [that|] the situation [was|is] under control.', wrong: ['seie', 'sind'] },
      { de: 'Laut Zeitung {komme} der Präsident morgen nach Berlin.', en: 'According to the [newspaper|paper][|,] the president [is coming|will come] to Berlin tomorrow.', wrong: ['kommen', 'kommst'] },
      { de: 'Er sagt, er {könne} nicht kommen.', en: 'He says [that|] he can not come.', wrong: ['könnt', 'können'] },
      { de: 'Sie meint, das {werde} schon klappen.', en: 'She thinks [that|] it [will|is going to] work out.', wrong: ['werden', 'wirst'] },
      { de: 'Der Sprecher sagte, man {wisse} noch nichts Genaues.', en: ['The [spokesperson|spokesman] said [that|] nothing [precise|definite|specific] [was|is] known yet.', 'The [spokesperson|spokesman] said [that|] they did not know anything [precise|definite|specific] yet.'], wrong: ['wissen', 'weißt'] },
      { de: 'Sie fragt, ob er Zeit {habe}.', en: 'She asks [if|whether] he has time.', wrong: ['haben', 'habst'] },
      { de: 'Die Polizei teilte mit, der Fahrer {sei} verletzt.', en: 'The police [announced|reported|said|stated] [that|] the driver [was|is] injured.', wrong: ['seie', 'sind'] },
      { de: 'Die Firma erklärt, es {gebe} keine Probleme.', en: ['The company [says|states|explains] [that|] there are no problems.'], wrong: ['geben', 'gibst'] },
    ],
    chats: [
      { prompt: { de: 'Was hat der Wetterbericht gesagt?', en: 'What did the weather report say?' }, reply: 'Er sagte, morgen werde es sonnig.', replyEn: 'It said it would be sunny tomorrow.', wrong: ['Er sagte, morgen werden es sonnig.', 'Er sagte, morgen es werde sonnig.'] },
      { prompt: { de: 'Was steht in dem Artikel?', en: 'What does the article say?' }, reply: 'Dort steht, die Preise seien gestiegen.', replyEn: 'It says that prices have risen.', wrong: ['Dort steht, die Preise sei gestiegen.', 'Dort steht, die Preise seien gestiegen sind.'] },
    ],
    reading: [
      { text: 'In der Zeitung steht, das neue Stadion sei fast fertig. Der Bürgermeister sagte, die Eröffnung finde im Mai statt. Er hoffe, dass viele Besucher kommen.', question: 'When will the stadium open, according to the mayor?', options: ['In May', 'Next year', 'It is already open'], answer: 0 },
    ],
  },

  'B2.06': {
    tip: [
      'To report something that happened in the **past**, use Konjunktiv I of **haben / sein** + past participle:',
      '- „Ich habe das Buch gelesen.“ → Er sagt, er **habe** das Buch **gelesen**.',
      '- „Ich war in Paris.“ → Sie erzählte, sie **sei** in Paris **gewesen**.',
      'Plural: sie **seien** geflohen; for haben use Konjunktiv II: sie **hätten** … (because "sie haben" looks like the indicative).',
    ],
    sentences: [
      { de: 'Er sagt, er {habe} das Buch gelesen.', en: 'He says [that|] he [has read|read] the book.', wrong: ['sei', 'haben'] },
      { de: 'Sie erzählte, sie {sei} in Paris gewesen.', en: ['She said [that|] she had been [in|to] Paris.', 'She told [me|us] [that|] she had been [in|to] Paris.'], wrong: ['habe', 'seien'] },
      { de: 'Der Zeuge sagte, er habe den Unfall {gesehen}.', en: 'The witness said [that|] he [had seen|saw] the accident.', wrong: ['sehen', 'gesieht'] },
      { de: 'Laut Polizei {seien} die Täter geflohen.', en: 'According to the police[|,] the [perpetrators|criminals|culprits|offenders] [had fled|fled|have fled|escaped|had escaped].', wrong: ['habe', 'sei'] },
      { de: 'Sie behauptete, sie {habe} nichts davon gewusst.', en: ['She claimed [that|] she had known nothing about it.', 'She claimed [that|] she [had not known|did not know] anything about it.'], wrong: ['sei', 'hätten'] },
      { de: 'Er erklärte, er sei zu spät {gekommen}, weil der Zug Verspätung hatte.', en: ['He explained [that|] he [had been|was] late because the train was [delayed|late].', 'He explained [that|] he had come late because the train was [delayed|late].'], wrong: ['kommen', 'kam'] },
      { de: 'Man berichtete, das Spiel {sei} abgesagt worden.', en: ['It was reported [that|] the [game|match] had been [cancelled|canceled].', 'They reported [that|] the [game|match] had been [cancelled|canceled].'], wrong: ['habe', 'seien'] },
      { de: 'Der Politiker sagte, er habe nie Geld {genommen}.', en: ['The politician said [that|] he had never taken money.', 'The politician said [that|] he never took money.'], wrong: ['nehmen', 'genahmen'] },
      { de: 'Meine Kollegin meinte, sie {habe} die E-Mail schon geschickt.', en: 'My colleague [said|thought] [that|] she had already sent the [email|e-mail].', wrong: ['sei', 'haben'] },
      { de: 'Die Firma teilte mit, sie {habe} zwei neue Mitarbeiter eingestellt.', en: ['The company announced [that|] it had [hired|taken on] two new [employees|staff members|workers].', 'The company said [that|] it had [hired|taken on] two new [employees|staff members|workers].'], wrong: ['sei', 'hätten'] },
    ],
    chats: [
      { prompt: { de: 'Was hat Tom über das Wochenende erzählt?', en: 'What did Tom say about the weekend?' }, reply: 'Er sagte, er sei in den Bergen gewesen.', replyEn: 'He said he had been in the mountains.', wrong: ['Er sagte, er habe in den Bergen gewesen.', 'Er sagte, er sei in den Bergen sein.'] },
      { prompt: { de: 'Hat der Chef die Präsentation gesehen?', en: 'Has the boss seen the presentation?' }, reply: 'Er sagt, er habe sie noch nicht angeschaut.', replyEn: "He says he hasn't looked at it yet.", wrong: ['Er sagt, er sei sie noch nicht angeschaut.', 'Er sagt, er habe sie noch nicht anschauen.'] },
    ],
    reading: [
      { text: 'Der Zeuge erklärte der Polizei, er habe einen Mann mit einer roten Jacke gesehen. Der Mann sei schnell weggelaufen und in ein blaues Auto gestiegen.', question: 'What colour was the car, according to the witness?', options: ['Blue', 'Red', 'Black'], answer: 0 },
    ],
  },

  'B2.07': {
    tip: [
      '**Futur II** = **werden** + past participle + **haben / sein**.',
      '- something completed by a point in the future: Bis morgen **wird** er es **geschafft haben**.',
      '- an assumption about the past (often with wohl / schon): Er **wird** den Zug **verpasst haben**. — He has probably missed the train.',
    ],
    sentences: [
      { de: ['Bis morgen {wird} er es geschafft haben.', 'Er wird es bis morgen geschafft haben.'], en: ['By tomorrow[|,] he will have [done|managed] it.', 'He will have [done|managed] it by tomorrow.'], wrong: ['würde', 'wurde'] },
      { de: ['In einem Jahr werde ich mein Studium beendet {haben}.', 'Ich werde mein Studium in einem Jahr beendet haben.'], en: ['In [a|one] year[|,] I will have [finished|completed] my [studies|degree].', 'I will have [finished|completed] my [studies|degree] in [a|one] year.'], wrong: ['sein', 'hatte'] },
      { de: 'Er wird wohl den Zug verpasst {haben}.', en: ['He has probably missed the train.', 'He probably missed the train.', 'He must have missed the train.'], wrong: ['sein', 'hat'] },
      { de: 'Sie wird schon nach Hause gegangen {sein}.', en: ['She has probably gone home already.', 'She will have gone home already.', 'She must have gone home already.'], wrong: ['haben', 'ist'] },
      { de: ['Bis du kommst, {werde} ich das Essen gekocht haben.', 'Ich werde das Essen gekocht haben, bis du kommst.'], en: ['By the time you [come|arrive][|,] I will have cooked [the food|the meal|dinner].', 'I will have cooked [the food|the meal|dinner] by the time you [come|arrive].'], wrong: ['wird', 'würde'] },
      { de: 'Die Kinder werden schon {eingeschlafen} sein.', en: ['The [children|kids] will have fallen asleep already.', 'The [children|kids] have probably fallen asleep already.', 'The [children|kids] must have fallen asleep [already|by now].'], wrong: ['einschlafen', 'eingeschlafen haben'] },
      { de: 'Wir werden um acht Uhr {angekommen} sein.', en: 'We will have arrived [by|at] eight[| o\'clock].', wrong: ['ankommen', 'angekommt'] },
      { de: ['Bis Freitag {wirst} du die Arbeit erledigt haben.', 'Du wirst die Arbeit bis Freitag erledigt haben.'], en: ['By Friday[|,] you will have [finished|done|completed] the work.', 'You will have [finished|done|completed] the work by Friday.'], wrong: ['wird', 'werdet'] },
      { de: 'Er wird es vergessen {haben}.', en: ['He will have forgotten [it|].', 'He has probably forgotten [it|].', 'He must have forgotten [it|].'], wrong: ['sein', 'hatte'] },
      { de: ['Bis zum Sommer werden sie das Haus {verkauft} haben.', 'Sie werden das Haus bis zum Sommer verkauft haben.'], en: ['By [the summer|summer][|,] they will have sold the house.', 'They will have sold the house by [the summer|summer].'], wrong: ['verkaufen', 'verkauf'] },
    ],
    chats: [
      { prompt: { de: 'Warum antwortet Paul nicht?', en: "Why isn't Paul answering?" }, reply: 'Er wird sein Handy zu Hause vergessen haben.', replyEn: 'He has probably left his phone at home.', wrong: ['Er wird sein Handy zu Hause vergessen sein.', 'Er wird sein Handy zu Hause vergessen hat.'] },
      { prompt: { de: 'Bist du morgen mit dem Bericht fertig?', en: 'Will you be finished with the report tomorrow?' }, reply: 'Ja, bis morgen werde ich ihn geschrieben haben.', replyEn: "Yes, by tomorrow I'll have written it.", wrong: ['Ja, bis morgen werde ich ihn geschrieben sein.', 'Ja, bis morgen wird ich ihn geschrieben haben.'] },
    ],
    reading: [
      { text: 'Die Bauarbeiten am neuen Bahnhof dauern noch lange. Der Bürgermeister sagt: „Bis Ende nächsten Jahres werden wir alles fertiggestellt haben.“ Viele Bürger glauben ihm aber nicht.', question: 'What do many citizens think?', options: ["They don't believe the mayor", 'The station is already finished', 'The work is going fast'], answer: 0 },
    ],
  },
};
