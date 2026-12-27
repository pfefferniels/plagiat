// Exercise content. In excerpts, ^12^ is a footnote mark and […] an omission.
// "konstruiert" marks texts written for this module.

const RAUCHFLEISCH = "Udo Rauchfleisch, <i>Robert Schumann. Eine psychoanalytische Annäherung</i>, Göttingen 2004";

const FORMEN = [
  "Übernahme ohne Nachweis",
  "Verunglückte Paraphrase",
  "Scheinparaphrase",
  "Bauernopfer",
  "Übersetzung ohne Nachweis",
  "In Ordnung",
];

const NACHWEISARTEN = [
  "Kein Nachweis nötig",
  "Fußnote",
  "Anführungszeichen und Fußnote",
  "Taktangabe und Notenausgabe",
];

const URTEILE = ["Hier fehlt ein Nachweis", "Kein Nachweis nötig", "Grenzfall"];

const auswahl = (texte, richtig) => {
  if (!texte.includes(richtig)) throw new Error(`Lösung fehlt in der Auswahl: ${richtig}`);
  return texte.map((text) => ({ text, richtig: text === richtig }));
};

const ABITUR_ARBEIT = `Das Abitur macht Schumann mit dem zweitbesten Prädikat. Seine Mutter entscheidet gemeinsam mit dem Vormund, dass Schumann Rechtswissenschaften studieren soll, beide sehen in seinem Hang zur Kunst und vornehmlich zur Musik keine reelle Zukunft.

Schumann fügt sich dem Wunsch und schreibt sich am 29. März 1828 an der Leipziger Universität als Jurastudent ein.^428^

Leipzig beeindruckt Schumann sehr. Er berichtet seiner Mutter, er „gehe regelmäßig in die Kollegien“, und verbringt seine Zeit mit Musik, Schreiben und Lesen, besucht zwischenzeitlich philosophische Vorlesungen, verbringt aber auch manchen Vormittag im Schlafrock bei „lyrischer Faulenzerei“.^429^

Einen Hörsaal mit juristischen Veranstaltungen betritt Schumann in Leipzig nie. Manchmal plagt ihn das schlechte Gewissen, wovon seine Tage- und Jahrbücher zeugen.

„Es überläuft mich eiskalt, wenn ich denke, was aus mir werden soll.“^430^`;

const ABITUR_WIKIPEDIA = `Das Abitur machte Schumann mit dem zweitbesten Prädikat „omnino dignus“. Derweil hatte seine Mutter gemeinsam mit dem Vormund entschieden, dass Schumann Rechtswissenschaften studieren solle, da beide in seinem Hang zur Kunst und vornehmlich zur Musik keine Zukunft sahen. Schumann fügte sich dem Wunsch und schrieb sich am 29. März 1828 an der Leipziger Universität als Jurastudent ein.

[…] Er schrieb seiner Mutter, er „gehe regelmäßig in die Kollegien“ und verbrachte seine Zeit mit Musik, Schreiben und Lesen, besuchte zwischenzeitlich philosophische Vorlesungen, verbrachte aber auch manchen Vormittag im Schlafrock bei „lyrischer Faulenzerey“. Einen Hörsaal mit juristischen Veranstaltungen hat Schumann in Leipzig wohl nie betreten. Manchmal plagte ihn das schlechte Gewissen, worüber seine Tage- und Jahrbücher Rechenschaft geben:

„Es überläuft mich eiskalt, wenn ich denke, was aus mir werden soll.“`;

const IMPRESARIO = `Wieck sah sich als Claras Impresario, der die oft mit Strapazen verbundenen Konzertreisen organisierte. Er trug Sorge dafür, dass Einladungen zu Konzerten ausgesprochen wurden, der Veranstaltungsort passend gewählt war und dass die zur Verfügung gestellten Instrumente funktionierten.`;

const MANAGER = `Der Vater Wieck sieht sich als Claras Manager, der die oft mit Strapazen verbundenen Konzertreisen organisiert. Er sorgt dafür, dass Einladungen zu Konzerten ausgesprochen werden, der Veranstaltungsort passend ist und die zur Verfügung gestellten Instrumente funktionieren.`;

const OPERNANGST = `Offensichtlich bestand bei Robert Schumann die Angst, dass unbewusste Konflikte ausbrechen würden, wenn er seine Opernpläne verwirklichte. Es waren wohl vor allem zwei Konfliktbereiche, hinter denen zwei ambivalent erlebte Wünsche standen: Zum einen war es das Streben nach einer Steigerung der Ausdrucksintensität und nach einer Bewältigung seiner inneren Konflikte im Grenzbereich zwischen Sprache und Musik, gleichsam als Wiederholung seiner »Liederjahr«-Erfahrung. Den anderen Konfliktbereich sehe ich in seinem Wunsch, durch Schaffung einer Oper seiner Musik eine große Breitenwirkung zu sichern und damit Clara an Popularität zu überflügeln.`;

const auftakt = [
  {
    id: "auftakt", art: "schaetzung",
    frage: "Die Passage wirkt gut belegt. Schätze: Wie viel ihres Wortlauts steht so auch in einem Text, der in der ganzen Arbeit nirgends genannt wird?",
    verwendung: {
      titel: "Dissertation Jl, S. 176",
      text: ABITUR_ARBEIT,
      fussnoten: [
        ["428", "Vgl. Meier, B. Robert Schumann. S. 15."],
        ["429", "Vgl. Schumann, R. Briefe. Jansen, G. (Hrsg.)"],
        ["430", "Vgl. Schumann, R. Tagebücher. Bd. I. Hrsg. Von Eismann, G. S. 84."],
      ],
    },
    quelle: { titel: "Wikipedia, „Robert Schumann“, 31.1.2009", text: ABITUR_WIKIPEDIA },
    nachweise: [["dissJl", "S. 176"], ["wpRobert"], ["jl176"]],
    erklaerung: `<p>Die Vorlage ist der Wikipedia-Artikel über Robert Schumann. Aus dem Präteritum wurde das Präsens, einzelne Wörter fielen weg, der Rest blieb stehen. In der Arbeit kommt das Wort „Wikipedia“ nicht vor.</p>
      <p>Die Fußnoten machen es schwerer, das zu bemerken. Sie nennen eine Biografie, Briefe und Tagebücher, der Wortlaut dazwischen stammt aber aus dem Artikel. Ob die Verfasserin die genannten Bücher ebenfalls benutzt hat, lässt sich von außen nicht entscheiden. Der Doktorgrad wurde 2020 entzogen.</p>`,
  },
];

const vergleichen = [
  {
    id: "v-manager", art: "wahl",
    frage: "Zu dieser Passage gibt es in der Arbeit keine Fußnote. Was liegt vor?",
    quelle: { titel: "Wikipedia, „Clara Schumann“, 2.1.2009", text: IMPRESARIO },
    verwendung: { titel: "Dissertation Jl, S. 182", text: MANAGER },
    nachweise: [["wpClara"], ["jl182"]],
    optionen: auswahl(FORMEN, "Übernahme ohne Nachweis"),
    hinweis: "Achte zuerst darauf, was fehlt: Wird die Vorlage an dieser Stelle überhaupt genannt?",
    erklaerung: "<p>Aus dem „Impresario“ wurde ein „Manager“, aus dem Präteritum das Präsens. Satzbau und Reihenfolge der Gedanken sind geblieben, die Vorlage wird nicht genannt. VroniPlag nennt solche leicht bearbeiteten Übernahmen „Verschleierung“.</p>",
  },
  {
    id: "v-manager-fussnote", art: "wahl",
    frage: "Gedankenspiel: derselbe Text, diesmal mit Fußnote. Reicht das?",
    quelle: { titel: "Wikipedia, „Clara Schumann“, 2.1.2009", text: IMPRESARIO },
    verwendung: {
      titel: "Veränderte Fassung", konstruiert: true,
      text: `${MANAGER}^1^`,
      fussnoten: [["1", "Vgl. „Clara Schumann“, <i>Wikipedia. Die freie Enzyklopädie</i>, […]."]],
    },
    nachweise: [["wpClara"], ["jl182"], ["arbeitsblatt", "Beispiel 1 (Vorbild für diese Aufgabe)"]],
    optionen: auswahl(FORMEN, "Verunglückte Paraphrase"),
    hinweis: "Die Vorlage ist jetzt genannt. Sind es aber auch eigene Worte?",
    erklaerung: "<p>Die Herkunft ist nun klar, die Formulierung wird trotzdem als eigene ausgegeben. Eine Paraphrase gibt den Gedanken in eigenem Satzbau wieder. Wer nur Wörter austauscht, schreibt den fremden Satz weiter. Entweder wörtlich zitieren oder die Vorlage zuklappen und neu formulieren.</p>",
  },
  {
    id: "v-edison", art: "wahl",
    frage: "Stummfilmmusik: Hier gibt es eine Fußnote mit „Vgl.“. Was liegt vor?",
    quelle: { titel: "Birett 1970, S. 6", text: `Er verstand aber seine Schöpfungen als Kunst. Angeblich hat Edison von ihm den Brauch der Musikbegleitung übernommen und an seine Nachfolger weitergegeben.` },
    verwendung: {
      titel: "Dissertation Uo, S. 201",
      text: `Er kam nicht vom Variété, sondern aus einer wissenschaftlichen Vortragstätigkeit und verstand seine Schöpfungen als Kunst. Angeblich hat Edison von ihm den Brauch der Musikbegleitung übernommen und an seine Nachfolger weitergegeben.^84^`,
      fussnoten: [["84", "Vgl. ebd., S. 5f."]],
    },
    nachweise: [
      { vor: "Herbert Birett, <i>Stummfilm-Musik. Materialsammlung</i>, Berlin 1970, S. 6, zit. nach: ", key: "uo201" },
      ["arbeitsblatt", "Beispiel 2 (Vorbild für diese Aufgabe)"],
    ],
    optionen: auswahl(FORMEN, "Scheinparaphrase"),
    hinweis: "Was verspricht „Vgl.“ über den Wortlaut? Vergleiche den letzten Satz Wort für Wort.",
    erklaerung: "<p>„Vgl.“ kündigt eine sinngemäße Wiedergabe an. Der letzte Satz ist aber wörtlich übernommen und bräuchte Anführungszeichen. VroniPlag ordnet das ganze, wesentlich längere Fragment als „Bauernopfer“ ein. Für diesen einzelnen Satz passt „Scheinparaphrase“ genauer. Die Begriffe überschneiden sich.</p>",
  },
  {
    id: "v-oper", art: "wahl",
    frage: "Die Vorlage ist ein Buch von Udo Rauchfleisch. Die Dissertation verweist in den Fußnoten 464 und 465 auf ihn. Was liegt vor?",
    quelle: {
      titel: "Rauchfleisch 2004, S. 105, 113 und 114",
      text: `Das Zögern im Hinblick auf die Realisierung der Opernpläne ist aus mancherlei Gründen, die ich noch erörtern werde, verständlich und spricht im Grunde für Robert Schumanns selbstkritische Haltung, da seine Faszination für die Oper letztlich eine »unglückliche Liebe« war. […]

Zum einen war es das Streben nach einer Steigerung der Ausdrucksintensität und nach einer Bewältigung seiner inneren Konflikte im Grenzbereich zwischen Sprache und Musik […]

Die Steigerung vom Lied zur Oper und die Bevorzugung monumentaler Opernstoffe, wie er sie in seinem Projektierbuch vermerkt hat, legen zeugnis von seiner Ansicht ab, nur noch in dieser großartigen Form seinen Gefühlen Ausdruck verleihen und sie gleichzeitig beherrschen zu können.`,
    },
    verwendung: {
      titel: "Dissertation Jl, S. 183",
      text: `Das Zögern im Hinblick auf die Realisierung der Opernpläne ist aus mancherlei Gründen verständlich und spricht im Grunde für Robert Schumanns selbstkritische Haltung, da seine Faszination für die Oper letztlich eine „unglückliche Liebe“ ist. Er zögert sieben Jahre, bevor er seine Pläne ausführt.^462^ […]

Zum einen ist dieser Wunsch das Streben nach einer Steigerung der Ausdrucksintensität und nach einer Bewältigung seiner inneren Konflikte im Grenzbereich zwischen Sprache und Musik […]^464^

Die Steigerung vom Lied zur Oper und die Bevorzugung monumentaler Opernstoffe, wie er sie in seinem Projektierbuch^465^ vermerkt hat, bezeugen seine Absicht, nur noch in dieser großartigen Form seinen Gefühlen Ausdruck zu verleihen und sie gleichzeitig beherrschen zu können.`,
      fussnoten: [
        ["462", "Vgl. Wörner, K.H. Robert Schumann. S. 292ff."],
        ["464", "Vgl. Rauchfleisch, U. Robert Schumann. Leben und Werk. Eine Psychobiographie. S. 55."],
        ["465", "Vgl. ebenda. Eine psychoanalytische Annäherung. S. 114."],
      ],
    },
    nachweise: [
      ["dissJl", "S. 183"],
      { vor: `${RAUCHFLEISCH}, S. 105, 113 und 114, zit. nach: `, key: "jl183" },
    ],
    optionen: auswahl(FORMEN, "Bauernopfer"),
    hinweis: "Worauf bezieht sich Fußnote 465? Steht sie am Ende des Satzes oder hinter einem einzelnen Wort?",
    erklaerung: `<p>Das benutzte Buch erscheint nur in Fußnote 465, und die hängt am Wort „Projektierbuch“. Der Nachweis deckt ein Detail ab, die Deutung ringsum wirkt dadurch wie eine eigene. Fußnote 464 führt zu einem anderen Buch desselben Autors, das „ebenda“ in 465 stimmt also nicht.</p>
      <p>Das Verwaltungsgericht Berlin beschreibt die Wirkung in einem anderen Fall so: „Der Leser wird über den Umfang der Übernahme im Unklaren gelassen“.</p>`,
    belege: [["urteil", "Rn. 48"]],
  },
  {
    id: "v-ordnung", art: "wahl",
    frage: "Noch einmal dieselbe Vorlage, von jemand anderem verwendet. Was liegt vor?",
    quelle: { titel: "Rauchfleisch 2004, S. 113", text: `Nicht anders können wir es erklären, dass er mindestens sieben Jahre, von 1840 bis 1847, zögerte, seine Pläne zu verwirklichen. […] Den anderen Konfliktbereich sehe ich in seinem Wunsch, durch Schaffung einer Oper seiner Musik eine große Breitenwirkung zu sichern und damit Clara an Popularität zu überflügeln.` },
    verwendung: {
      titel: "Hausarbeit", konstruiert: true,
      text: `Von den ersten Opernplänen bis zur Ausführung vergingen mindestens sieben Jahre. Udo Rauchfleisch deutet dieses Zögern psychoanalytisch: Schumann habe mit einer Oper ein größeres Publikum gewinnen und bekannter werden wollen als seine Frau, und dieser Wunsch sei ihm nicht geheuer gewesen.^1^ Ob die Briefe diese Deutung tragen, wird im folgenden Kapitel geprüft.`,
      fussnoten: [["1", `Vgl. ${RAUCHFLEISCH}, S. 113.`]],
    },
    nachweise: [{ vor: `${RAUCHFLEISCH}, S. 113, zit. nach: `, key: "jl183" }],
    optionen: auswahl(FORMEN, "In Ordnung"),
    hinweis: "Prüfe drei Dinge: Ist klar, wer spricht? Sind es eigene Worte? Führt die Fußnote zur richtigen Stelle?",
    erklaerung: "<p>Der Name steht im Text, der Konjunktiv kennzeichnet die fremde Deutung, der Satzbau ist eigen, und die Fußnote nennt die Seite. Der letzte Satz ist erkennbar ein eigener Gedanke. „Vgl.“ ist hier richtig, weil tatsächlich sinngemäß wiedergegeben wird.</p>",
  },
  {
    id: "v-grove", art: "wahl",
    frage: "Die Vorlage ist englisch, die Hausarbeit deutsch, eine Fußnote fehlt. Was liegt vor?",
    quelle: { titel: "Spitta 1883, S. 389", text: `But the narrow view taken of criticism in that periodical, its inane mildness of judgment—Schumann used to call it 'Honigpinselei' or 'Honey-daubing'—its lenity towards the reigning insipidity and superficiality, could not but provoke contradiction from young people of high aims.` },
    verwendung: { titel: "Hausarbeit", konstruiert: true, text: `Die enge Auffassung von Kritik in der Allgemeinen musikalischen Zeitung, ihre nichtssagende Milde im Urteil, die Schumann „Honigpinselei“ nannte, und ihre Nachsicht gegenüber der herrschenden Oberflächlichkeit mussten bei jungen Leuten mit hohen Zielen Widerspruch hervorrufen.` },
    nachweise: [["grove", "hier S. 389"], ["arbeitsblatt", "Beispiel 6 (Vorbild für diese Aufgabe)"]],
    ohneVergleich: true,
    optionen: auswahl(FORMEN, "Übersetzung ohne Nachweis"),
    hinweis: "Kein Wort ist gleich. Übersetze den deutschen Satz im Kopf zurück.",
    erklaerung: "<p>Beim Übersetzen wechselt die Sprache, der Gedanke bleibt Spittas Gedanke. Nötig wären sein Name im Text oder eine Fußnote, bei wörtlicher Übersetzung außerdem Anführungszeichen und der Zusatz „Übersetzung d. Verf.“. Eine Vergleichssoftware, die nur gleiche Wörter sucht, findet diese Stelle nicht.</p>",
  },
];

const spuren = [
  {
    id: "s-verkrustung", art: "wort",
    frage: "In diesem Satz über die Kinodebatte um 1910 ist beim Abschreiben ein Fehler passiert. Klicke auf das Wort, das nicht passt.",
    satz: "Im Kunsterzieherkreis unter Lichtwarkschem Einfluss wollte man durch die Verurteilung des Kinodramas einer ‚Verkrustung‘ des Films entgegenwirken.",
    gesucht: "Verkrustung",
    nachweise: [{ vor: "Dissertation Uo, S. 76, zit. nach: ", key: "urteil", stelle: "Rn. 52" }],
    hinweis: "Was könnten Kunsterzieher am Kinodrama gefürchtet haben? Ein Substantiv ergibt in diesem Zusammenhang wenig Sinn.",
    erklaerung: "<p>In der Vorlage, einem Buch von Heide Schlüpmann, steht „Verkunstung“: Der Film sollte wohl nicht zur Kunst erhoben werden. Aus der „Verkunstung“ wurde eine „Verkrustung“. Das Gericht zitiert die Stelle mit einem „(sic!)“, das hier weggelassen ist, und spricht von einem Fehler „bei der Übernahme aus der nicht zitierten Quelle“. Wer einen Gedanken in eigenen Worten wiedergibt, bemerkt so etwas, weil er ihn dafür verstanden haben muss.</p>",
  },
  {
    id: "s-wohl", art: "wort",
    frage: "Die Dissertation schreibt: „Einen Hörsaal mit juristischen Veranstaltungen betritt Schumann in Leipzig nie.“ Hier ist der Satz der Vorlage. Welches Wort ging verloren und veränderte die Aussage?",
    satz: "Einen Hörsaal mit juristischen Veranstaltungen hat Schumann in Leipzig wohl nie betreten.",
    gesucht: "wohl",
    nachweise: [["wpRobert"], ["jl176"]],
    hinweis: "Such nach dem Wort, mit dem die Vorlage zeigt, wie sicher sie ist.",
    erklaerung: "<p>Das „wohl“ kennzeichnet eine Vermutung. Ohne das Wort wird daraus eine Tatsachenbehauptung, für die niemand einsteht: Die Vorlage hat sie so nie aufgestellt, und die Arbeit nennt keinen Beleg. Auch beim ehrlichen Paraphrasieren verschwinden solche Einschränkungen leicht.</p>",
  },
  {
    id: "s-fussnote", art: "wahl",
    frage: "Die Fußnoten 442 bis 444 nennen Literatur. Fußnote 445 enthält einen Kommentar. Von wem stammt er wahrscheinlich?",
    verwendung: {
      titel: "Dissertation Jl, S. 178",
      text: `Schumann drückt dabei vielen seiner Besprechungen von Werken und Aufführungen seinen Stempel auf: den der poetisierenden Kritik.^445^ Durch Schumann entwickelt sich diese Art des Schreibens geradezu zu einer Gattung.`,
      fussnoten: [["445", "Das war zwar nicht ganz neu, schon E. T. A. Hoffmann, der Jahrzehnte zuvor unter dem Pseudonym Johannes Kreisler für die Allgemeine musikalische Zeitung geschrieben hatte, bemühte einen ähnlichen Stil."]],
    },
    quelle: { titel: "Wikipedia, „Robert Schumann“, 31.1.2009", nachher: true, text: `Schumann drückte dabei vielen seiner Besprechungen von Werken und Aufführungen seinen Stempel auf: den der poetisierenden Kritik. Das war zwar nicht ganz neu, schon E. T. A. Hoffmann, der Jahrzehnte zuvor unter dem Pseudonym Johannes Kreisler für die Allgemeine musikalische Zeitung geschrieben hatte, bemühte einen ähnlichen Stil. Durch Schumann entwickelte sich diese Art des Schreibens geradezu zu einer Gattung.` },
    nachweise: [["dissJl", "S. 178"], ["wpRobert"], ["jl178"]],
    optionen: [
      { text: "Von der Verfasserin. Sie ergänzt eine eigene Beobachtung." },
      { text: "Aus derselben Vorlage wie der Haupttext.", richtig: true },
      { text: "Aus einem Buch über E. T. A. Hoffmann." },
    ],
    hinweis: "Lies Haupttext und Fußnote ohne Unterbrechung hintereinander.",
    erklaerung: "<p>Der Satz stand in der Vorlage mitten im Text und wurde in die Fußnote verschoben. Dort klingt er wie eine eigene Anmerkung. Das Berliner Gericht hat für einen ähnlichen Fall festgehalten, dass auch inhaltliche Ausführungen in Fußnoten nachgewiesen werden müssen.</p>",
    belege: [["urteil", "Rn. 76"]],
  },
  {
    id: "s-beide", art: "wahl",
    frage: "Haupttext und Fußnote widersprechen sich fast. Was ist vermutlich geschehen?",
    verwendung: {
      titel: "Dissertation Jl, S. 191",
      text: `Beide haben eine enge Bindung an die Mutter, geradezu eine Verpflichtung zu unbedingter Treue, wobei sich Robert Schumann im Grunde permanent schuldig fühlt, weil er diese Verpflichtung nicht erfüllt.^486^`,
      fussnoten: [["486", "Die Schuldgefühle bei Tschaikowski richteten sich eher in Richtung des Vaters und der jüngeren Brüder. […]"]],
    },
    quelle: { titel: "Rauchfleisch 2004, S. 17", nachher: true, text: `Auf der einen Seite finden wir eine symbiotische Züge aufweisende, sehr enge Bindung an die Mutter, geradezu eine Verpflichtung zu unbedingter Treue, wobei sich der Sohn im Grund permanent schuldig fühlte, weil er diese Verpflichtung nicht voll erfüllte.` },
    nachweise: [["dissJl", "S. 191"], { vor: `${RAUCHFLEISCH}, S. 17, zit. nach: `, key: "jl191" }],
    optionen: [
      { text: "Zwei Biografien widersprechen sich, die Arbeit gibt beide wieder." },
      { text: "Eine Aussage über Schumann wurde auf Tschaikowski ausgedehnt.", richtig: true },
      { text: "Die Fußnote ist beim Kürzen an die falsche Stelle gerutscht." },
    ],
    hinweis: "Über wen könnte die Vorlage gesprochen haben, bevor „Beide“ am Satzanfang stand?",
    erklaerung: "<p>Rauchfleisch schreibt an dieser Stelle über Schumann. Die Arbeit setzt „Beide“ davor und behauptet damit etwas über Tschaikowski, das in der Vorlage nicht steht. Mit einem Nachweis wäre das aufgefallen. Ein Plagiat schadet also auch dem Inhalt: Niemand kann mehr prüfen, worauf eine Aussage beruht.</p>",
  },
];

const kommission = [
  {
    id: "k-reichardt", art: "wahl", massstab: "kommission",
    frage: "Bei Andres (S. 22) wird Reichardt mit einer fast gleichen Auswahl von Gesprächs- und Briefpartnern vorgestellt. Andres wird nicht genannt.",
    verwendung: { titel: "Döpfner 1991, S. 38", text: `J. F. Reichardt war ein gebildeter Musiker und Journalist mit romantischem Einschlag, der sich mit geistigen und künstlerischen Größen seiner Zeit wie Goethe, Fichte, Pestalozzi und Kant auseinandergesetzt und mit ihnen Briefwechsel führte.` },
    nachweise: [["beschluss", "S. 8"]],
    optionen: auswahl(URTEILE, "Hier fehlt ein Nachweis"),
    erklaerung: "<p>Die einzelnen Fakten sind bekannt. Jemanden gerade über diese vier Namen zu charakterisieren, ist jedoch eine Auswahl, die jemand getroffen hat. Man hätte Reichardts Stellung „auch ganz anders und über andere Referenzen beschreiben können“. Die Kommission sah ein Text- und Ideenplagiat.</p>",
  },
  {
    id: "k-rochlitz", art: "wahl", massstab: "kommission",
    frage: "Auch dieser Satz steht ähnlich bei Andres, und auch hier wird er nicht genannt.",
    verwendung: { titel: "Döpfner 1991, im Anschluss an S. 38–39", text: `Rochlitz wird hauptberuflich ‚Schriftleiter‘ der in dem Verlag ‚Breitkopf und Härtel‘ erscheinenden ‚Allgemeinen Musikalischen Zeitung‘` },
    nachweise: [["beschluss", "S. 8"]],
    optionen: auswahl(URTEILE, "Kein Nachweis nötig"),
    erklaerung: "<p>Der Vorwurf war für die Kommission „unbegründet“: Es handle sich um in der Fachöffentlichkeit „hinlänglich bekannte historische Fakten“, die auch anderswo zu finden sind. Maßstab ist also das Wissen des Fachs. Was dir neu ist, kann dort längst Allgemeingut sein. Im Zweifel ist ein Nachweis nie falsch.</p>",
  },
  {
    id: "k-soziologie", art: "wahl", massstab: "kommission",
    frage: "Andres (S. 56) beginnt eine vergleichbare Überlegung mit den Worten: „Wir befinden uns auf dem Boden soziologischer Betrachtungsweise …“. Er wird nicht genannt.",
    verwendung: { titel: "Döpfner 1991, S. 32", text: `Begreift man Musikkritik als Entwicklung und Spiegelbild eines Musiklebens und der öffentlichen Meinung, dann setzt dies auch soziologische Betrachtungsaspekte voraus.` },
    nachweise: [["beschluss", "S. 6–7"]],
    optionen: auswahl(URTEILE, "Hier fehlt ein Nachweis"),
    erklaerung: "<p>Übernommen ist hier die Perspektive. Sie ergibt sich laut Kommission „nicht aus sich oder aus der Sache selbst heraus“, deshalb wertet sie die Stelle als Ideenplagiat. Auch ein Blickwinkel, eine Methode oder eine Fragestellung kann nachweispflichtig sein.</p>",
  },
  {
    id: "k-reihenfolge", art: "wahl", massstab: "kommission",
    frage: "Ein Gutachter bemängelte, dass Döpfner die Musikkritiker weitgehend in derselben Reihenfolge behandelt wie Andres, vom Barock bis zur Romantik. Er sprach von einem „dominierenden Strukturplagiat“.",
    nachweise: [["beschluss", "S. 11–12"]],
    optionen: auswahl(URTEILE, "Kein Nachweis nötig"),
    erklaerung: "<p>Eine geschichtliche Abfolge hat ihre Grundlage „eben in der geschichtlichen Entwicklung selbst“, man könne sie hier kaum anders anordnen. Anders wäre es, wenn auch Einordnungen und Bewertungen mitübernommen werden. Vorsicht bei der Übertragung: Eine Argumentation, die nicht einfach der Chronologie folgt, kann durchaus fremdes geistiges Eigentum sein.</p>",
  },
  {
    id: "k-krome", art: "wahl", massstab: "kommission",
    frage: "Döpfner fasst eine ältere Dissertation über Musikzeitschriften zusammen und nennt sie auch. Inhalt und Aufbau der Zusammenfassung ähneln aber stark der bei Dolinski (S. 8), der ungenannt bleibt.",
    verwendung: { titel: "Döpfner 1991, S. 19", text: `Unter dem Titel „Die Anfänge des musikalischen Journalismus in Deutschland“ beschäftigt sich die 1896 veröffentlichte Untersuchung mit den ersten Musikzeitschriften […]. In chronologischer Reihenfolge werden die jeweiligen Periodika mittels Inhaltsangaben und Textproben dargestellt.` },
    nachweise: [["beschluss", "S. 6"]],
    optionen: auswahl(URTEILE, "Grenzfall"),
    erklaerung: "<p>Die Kommission führt die Stelle unter den Verstößen auf, nennt sie aber selbst einen „Grenzfall“: Ob Döpfner das Buch nicht doch in der Hand hatte, ließ sich „kaum sicher“ klären. Für den Forschungsstand deiner Hausarbeit heißt das: Fasse Literatur nach eigener Lektüre zusammen. Stützt du dich auf die Zusammenfassung anderer, nenne sie.</p>",
  },
  {
    id: "k-blindzitat", art: "wahl", massstab: "kommission",
    frage: "Im Literaturverzeichnis stehen drei Titel, die in der Arbeit nirgends zitiert werden. Alle drei stehen auch bei Andres, teils mit denselben Fehlern in der Titelangabe.",
    nachweise: [["beschluss", "S. 9–10"]],
    optionen: [
      { text: "Unschön, aber unproblematisch: Zu viel Literatur schadet nicht." },
      { text: "Ein Formfehler im Literaturverzeichnis." },
      { text: "Eine Täuschung: Das Verzeichnis gibt Lektüre vor, die nicht stattgefunden hat.", richtig: true },
    ],
    erklaerung: "<p>Es geht um die „Erweckung des Eindrucks, ein Buch verarbeitet zu haben, das in Wahrheit gar nicht gelesen worden ist“. Das Suchen und Durchsehen hatte ein anderer erledigt. Gemeinsame Fehler sind dafür ein starkes Indiz. Dasselbe passiert, wenn man Literaturangaben ungeprüft aus Wikipedia oder von einer KI übernimmt.</p>",
  },
  {
    id: "k-urteil", art: "wahl", massstab: "kommission",
    frage: "Das Gesamtbild: Die Verstöße liegen in einem einleitenden historischen Abschnitt und machen höchstens 5 % der Arbeit aus. Der Hauptteil ist nicht betroffen. Wie entscheidest du?",
    nachweise: [["beschluss", "S. 13–15"]],
    optionen: [
      { text: "Verfahren wegen Geringfügigkeit einstellen" },
      { text: "Fehlverhalten feststellen, Doktorgrad bleibt", richtig: true },
      { text: "Entzug des Doktorgrades empfehlen" },
    ],
    erklaerung: "<p>Die Kommission wählte den „mittleren Weg“. Für eine Einstellung waren die Verstöße zu erheblich. Für einen Entzug prägten sie die Arbeit weder im Umfang noch im Gewicht genug. Man kann das anders sehen, und es lohnt sich, die Gründe mit deinen zu vergleichen. Auf eine Hausarbeit lässt sich der Maßstab nicht übertragen: Dort geht es um eine einzelne Prüfungsleistung.</p>",
  },
];

const GENOVEVA = "In einer Hausarbeit über Schumanns <i>Genoveva</i> steht:";

const werkstatt = [
  {
    id: "w-urauffuehrung", art: "wahl",
    frage: `${GENOVEVA} „Die Oper wurde am 25. Juni 1850 in Leipzig unter Schumanns Leitung uraufgeführt.“`,
    optionen: auswahl(NACHWEISARTEN, "Kein Nachweis nötig"),
    hinweis: "Ist das unter Fachleuten strittig? Wie viele Lexika nennen dieses Datum?",
    erklaerung: "<p>Ein unstrittiges Datum, das in jedem Nachschlagewerk steht. Anders wäre es, wenn die Forschung darüber streitet oder jemand das Datum erst kürzlich ermittelt hat, etwa bei der Datierung einer Handschrift.</p>",
    nachweise: [["grove"]],
  },
  {
    id: "w-deutung", art: "wahl",
    frage: `${GENOVEVA} „Hinter dem jahrelangen Zögern stand die Furcht vor Konflikten, die Schumann sich nicht eingestand.“ Der Gedanke stammt von Rauchfleisch, die Formulierung von dir.`,
    optionen: auswahl(NACHWEISARTEN, "Fußnote"),
    hinweis: "Der Wortlaut ist deiner. Und die Deutung?",
    erklaerung: "<p>Eine Deutung gehört der Person, die sie entwickelt hat. Noch besser als eine Fußnote allein ist der Name im Text: „Rauchfleisch vermutet hinter dem Zögern …“. Dann ist auch klar, dass es eine Vermutung ist.</p>",
    nachweise: [{ vor: `${RAUCHFLEISCH}, S. 113, zit. nach: `, key: "jl183" }],
  },
  {
    id: "w-liebe", art: "wahl",
    frage: `${GENOVEVA} „Die Oper blieb für Schumann eine unglückliche Liebe.“ Das Bild hast du bei Rauchfleisch gefunden.`,
    optionen: auswahl(NACHWEISARTEN, "Anführungszeichen und Fußnote"),
    hinweis: "Es sind nur zwei Wörter. Sind sie austauschbar?",
    erklaerung: "<p>Auch zwei Wörter können ein Zitat sein, wenn sie eine Sache auf besondere Weise fassen. Das Projekt Refairenz nennt die „besonders prägnante Art, einen Inhalt zu formulieren“ und ebenso Begriffe, die jemand geprägt hat. Feste Wendungen des Fachs wie „in der Reprise“ brauchen dagegen nie einen Nachweis.</p>",
    nachweise: [{ vor: `${RAUCHFLEISCH}, S. 105, zit. nach: `, key: "jl183" }, ["arbeitsblatt", "Musterlösung B9"]],
  },
  {
    id: "w-analyse", art: "wahl",
    frage: `In einer Hausarbeit über Schumanns <i>Träumerei</i> steht: „Das hohe a² harmonisiert Schumann gegen Ende anders als beim ersten Mal.“ Das hast du selbst in den Noten gesehen.`,
    optionen: auswahl(NACHWEISARTEN, "Taktangabe und Notenausgabe"),
    hinweis: "Du zitierst niemanden. Wie kann eine Leserin die Beobachtung trotzdem nachprüfen?",
    erklaerung: "<p>Eigene Analyse braucht keinen Literaturnachweis, aber sie hat eine Grundlage: den Notentext. Hier geht es um T. 6 (A-Dur-Septakkord) und T. 22 (G-Dur-Septakkord mit None), und die müsste eine Leserin sonst suchen. Überflüssig ist die Taktangabe, wenn die Stelle ohnehin klar ist, etwa bei „Das Stück beginnt in F-Dur“. Hast du die Beobachtung dagegen in einem Aufsatz gelesen und in den Noten nur bestätigt gefunden, gehört auch der Aufsatz in die Fußnote.</p>",
    belege: [["traeumerei", "T. 6 und 22"]],
  },
  {
    id: "w-erstnachweis", art: "wahl",
    frage: "Du hast Rauchfleischs Buch gelesen und verweist zum ersten Mal darauf. Welche Fußnote folgt Gardner und Springfeld?",
    optionen: [
      { text: "Rauchfleisch, Udo (2004): Robert Schumann: Eine psychoanalytische Annäherung. Göttingen, S. 113." },
      { text: "Rauchfleisch 2004, S. 113." },
      { text: `${RAUCHFLEISCH}, S. 113.`, richtig: true },
    ],
    hinweis: "In der Fußnote steht der Vorname vorn. Titel und Untertitel trennt ein Punkt.",
    erklaerung: "<p>Vorname Nachname, <i>Titel. Untertitel</i>, Ort Jahr, Seite. Beim ersten Mal vollständig, mit Punkt am Ende.</p>",
    nachweise: [["gardnerSpringfeld"]],
  },
  {
    id: "w-kurzform", art: "wahl",
    frage: "Zwei Seiten später verweist du noch einmal auf das Buch, dazwischen stehen andere Fußnoten.",
    optionen: [
      { text: "Rauchfleisch, <i>Robert Schumann</i>, S. 114.", richtig: true },
      { text: "Ebd., S. 114." },
      { text: "Rauchfleisch, a. a. O." },
    ],
    hinweis: "„Ebd.“ verweist immer auf die unmittelbar vorangehende Fußnote.",
    erklaerung: "<p>Nachname, <i>Kurztitel</i>, Seite. Der Kurztitel zahlt sich aus, sobald du zwei Bücher derselben Person benutzt. Genau daran scheiterte das „ebenda“ in Fußnote 465 im zweiten Teil.</p>",
    nachweise: [["gardnerSpringfeld"]],
  },
  {
    id: "w-zitnach", art: "wahl",
    frage: "Du kennst Rauchfleischs Satz nur, weil ein Aufsatz von Meier ihn zitiert. Das Buch ist nicht zu beschaffen.",
    optionen: [
      { text: "Nur Rauchfleisch nachweisen. Von ihm ist schließlich der Satz." },
      { text: "Nur Meier nachweisen. Dort habe ich es gelesen." },
      { text: "Rauchfleisch nachweisen und „zit. nach“ Meier ergänzen.", richtig: true },
    ],
    hinweis: "Die Fußnote soll zwei Fragen beantworten: Wer hat es gesagt? Wo hast du es gelesen?",
    erklaerung: "<p>Wer nur das Original nennt, gibt eine Lektüre vor, die es nicht gab. Das Berliner Gericht hält das bei wörtlicher Übernahme für eine Täuschung: Genannt werde die „Letztquelle“, verschwiegen die „Zwischenquelle“. Am besten bleibt, das Original zu besorgen. Dieses Modul zitiert Rauchfleisch, Birett und Döpfner aus demselben Grund mit „zit. nach“ oder über den Beschluss.</p>",
    nachweise: [["urteil", "Rn. 51"], ["handleitungA", "Nr. 26"]],
  },
  {
    id: "w-paraphrase", art: "werkstatt",
    frage: "Jetzt du: Gib den Gedanken in zwei oder drei Sätzen wieder, so wie er in deiner Hausarbeit stehen könnte. Setze den Nachweis in Klammern ans Ende.",
    quelle: { titel: "Rauchfleisch 2004, S. 113", text: OPERNANGST },
    kettenlaenge: 4,
    name: "Rauchfleisch",
    seite: "113",
    nachweise: [{ vor: `${RAUCHFLEISCH}, S. 113, zit. nach: `, key: "jl183" }],
    loesung: `Rauchfleisch nimmt an, dass Schumann die Oper aus zwei widersprüchlichen Gründen zugleich suchte und mied: Sie versprach ihm einen stärkeren Ausdruck, als das Lied erlaubte, und einen Erfolg, der den seiner Frau übertreffen sollte. Beides habe Konflikte berührt, denen er lieber auswich. (${RAUCHFLEISCH}, S. 113.)`,
  },
];

const vorbeugen = [
  {
    id: "p-exzerpt", art: "wahl",
    frage: "Du liest Spittas Schumann-Artikel und machst dir Notizen. Mit welcher Notiz bist du in vier Wochen auf der sicheren Seite?",
    optionen: [
      { text: "AmZ: Kritik zu milde, „Honigpinselei“ (Spitta)" },
      { text: "Spitta S. 389: AmZ urteilt zu milde, Sch. nennt das „Honigpinselei“. → Eigene Idee: Rezensionen von 1833 darauf prüfen!", richtig: true },
      { text: "The narrow view taken of criticism in that periodical, its inane mildness of judgment" },
    ],
    hinweis: "Kannst du später noch unterscheiden, was Zitat, was Zusammenfassung und was deine Idee ist?",
    erklaerung: "<p>Seite, Anführungszeichen, eigene Idee abgesetzt: Drei Handgriffe, die später Stunden sparen. Die dritte Notiz ist die gefährlichste, denn sie ist wörtlich abgeschrieben und sieht nicht so aus. Viele Plagiate entstehen vermutlich hier, lange vor dem Schreiben.</p>",
    nachweise: [["grove", "hier S. 389"], ["handleitungA", "I, Nr. 4"]],
  },
  {
    id: "p-herkunft", art: "wahl",
    frage: "Der Abend vor der Abgabe. In einem Absatz fehlt der Nachweis, und du weißt nicht mehr, woher du die Information hast. Das Buch steht sicher im Literaturverzeichnis.",
    optionen: [
      { text: "So lassen. Im Literaturverzeichnis steht das Buch ja." },
      { text: "Den wahrscheinlichsten Titel in die Fußnote setzen." },
      { text: "Suchen, und wenn die Zeit nicht reicht, den Absatz streichen.", richtig: true },
    ],
    hinweis: "Welche der drei Lösungen behauptet nichts, was du nicht weißt?",
    erklaerung: "<p>Eine geratene Fußnote ist eine falsche Angabe. Das Literaturverzeichnis allein genügt auch nicht: „Allein das Aufführen einer Quelle im Literaturverzeichnis stellt keine Kenntlichmachung in diesem Sinne dar“, so das Verwaltungsgericht Berlin. Es fehlt die Verbindung zwischen Text und Fundstelle.</p>",
    nachweise: [["urteil", "Rn. 76"], ["wissenstest", "Aufgabe „Fehlende Quellenangabe“ (Vorbild)"]],
  },
  {
    id: "p-tempokurve", art: "wahl",
    frage: "Du findest in einem Aufsatz eine Tabelle mit gemessenen Tempi von zehn Aufnahmen und zeichnest daraus selbst ein Diagramm. Was steht darunter?",
    optionen: [
      { text: "„Eigene Darstellung“" },
      { text: "„Eigene Darstellung nach“ und der Nachweis der Tabelle", richtig: true },
      { text: "Nichts, die Messwerte sind Fakten." },
    ],
    hinweis: "Zwei Leistungen stecken in dem Bild: messen und zeichnen.",
    erklaerung: "<p>Das Diagramm ist deins, die Messung nicht. Mit „Eigene Darstellung nach …“ wird beides sichtbar. Dasselbe gilt für Notenbeispiele, Formschemata und Stemmata, die du nach einer Vorlage neu setzt.</p>",
    nachweise: [["arbeitsblatt", "Beispiel 5 (Vorbild für diese Aufgabe)"]],
  },
  {
    id: "p-freundin", art: "wahl",
    frage: "Eine Kommilitonin hat zu eurem gemeinsamen Referatsthema ein paar sehr gelungene Sätze geschrieben. Sie sagt: „Nimm sie ruhig.“",
    optionen: [
      { text: "In Ordnung, sie hat es ja erlaubt." },
      { text: "Nicht ohne Kennzeichnung. Die Sätze sind nicht von mir.", richtig: true },
      { text: "In Ordnung, solange wir nicht dieselbe Dozentin haben." },
    ],
    hinweis: "Wem gegenüber erklärst du mit deiner Unterschrift, dass die Arbeit von dir ist?",
    erklaerung: "<p>Die Erlaubnis klärt das Verhältnis zwischen euch. Deine Leserinnen und Leser werden trotzdem getäuscht. Miteinander reden und Entwürfe kommentieren ist dagegen erwünscht. Verdankst du einem Gespräch eine wichtige Idee, sag es in einer Fußnote.</p>",
    nachweise: [["wissenstest", "Aufgabe „Kooperatives Arbeiten“ (Vorbild)"]],
  },
  {
    id: "p-ki", art: "wahl",
    frage: "Eine KI hat dir einen Absatz über die <i>Neue Zeitschrift für Musik</i> formuliert. Du hast ihn geprüft, alles stimmt.",
    optionen: [
      { text: "Übernehmen. Eine KI ist keine Autorin, also gibt es kein Plagiat." },
      { text: "Übernehmen und ein paar Wörter ändern." },
      { text: "Nicht übernehmen. Die Literatur selbst lesen und den Absatz selbst schreiben.", richtig: true },
    ],
    hinweis: "Die Eigenständigkeitserklärung fragt danach, ob du den Text geschrieben hast.",
    erklaerung: "<p>Im Kurs gilt: Texte nicht von der KI ausformulieren lassen, und jede ungekennzeichnete Übernahme ist ein Plagiat. Dazu kommt ein fachlicher Grund: Du weißt nicht, aus welcher Literatur der Absatz schöpft, und kannst sie deshalb auch nicht nennen. Regeln anderer Seminare können abweichen, frag nach.</p>",
    nachweise: [["ki"]],
  },
  {
    id: "p-eigene", art: "wahl",
    frage: "Zwei Absätze aus deiner Hausarbeit vom letzten Semester würden perfekt in die neue passen.",
    optionen: [
      { text: "Übernehmen, es ist ja mein eigener Text." },
      { text: "Vorher mit der Lehrperson klären und die Übernahme kennzeichnen.", richtig: true },
      { text: "Umformulieren, dann merkt es niemand." },
    ],
    hinweis: "Für welche Leistung hast du damals schon eine Note bekommen?",
    erklaerung: "<p>Fremdes geistiges Eigentum ist hier nicht im Spiel. Eine Prüfungsleistung soll aber neu erbracht sein, und viele Eigenständigkeitserklärungen verlangen genau diese Zusicherung. Eigene frühere Arbeiten lassen sich weiterführen, wenn das offen geschieht.</p>",
  },
];

export const STUFEN = { auftakt, vergleichen, spuren, kommission, werkstatt, vorbeugen };
export const ALLE_UEBUNGEN = Object.values(STUFEN).flat();
