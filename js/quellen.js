// References after Gardner/Springfeld. Every entry was consulted on 27.12.2026 unless it says otherwise;
// works known only through another source are cited there with "zit. nach".

const ABRUF = "abgerufen am 27.12.2026";
const VRONIPLAG = "https://vroniplag.fandom.com/de/wiki/";

const link = (url) => `<a href="${url}" target="_blank" rel="noopener">${url}</a>`;

const fragment = (kuerzel, stelle) => {
  const titel = `„${kuerzel}/Fragment ${stelle}“`;
  const url = `${VRONIPLAG}${kuerzel}/Fragment_${stelle.replace(" ", "_")}`;
  return {
    gruppe: "quellen",
    voll: `${titel}, <i>VroniPlag Wiki</i>, ${link(url)}, ${ABRUF}`,
    kurz: titel,
    verzeichnis: `${titel}, <i>VroniPlag Wiki</i>, ${link(url)}, ${ABRUF}.`,
  };
};

const wikipedia = (titel, oldid, datum) => {
  const url = `https://de.wikipedia.org/w/index.php?title=${titel.replace(" ", "_")}&amp;oldid=${oldid}`;
  const voll = `„${titel}“, <i>Wikipedia. Die freie Enzyklopädie</i>, ${link(url)}, letzte Änderung ${datum}, ${ABRUF}`;
  return { gruppe: "quellen", voll, kurz: `„${titel}“, <i>Wikipedia</i>`, verzeichnis: `${voll}.` };
};

const refairenz = (titel, stand, seite) => {
  const url = `https://www.plagiatspraevention.uni-konstanz.de/lehrmaterial/${seite}/`;
  const aenderung = stand ? `, letzte Änderung ${stand}` : "";
  const voll = `Projekt Refairenz, „${titel}“, <i>Plagiatsprävention</i>, Universität Konstanz, ${link(url)}${aenderung}, ${ABRUF}`;
  return { gruppe: "material", voll, kurz: `Projekt Refairenz, „${titel}“`, verzeichnis: `${voll} (CC BY 4.0).` };
};

export const QUELLEN = {
  jl176: fragment("Jl", "176 01"),
  jl178: fragment("Jl", "178 01"),
  jl182: fragment("Jl", "182 01"),
  jl183: fragment("Jl", "183 09"),
  jl191: fragment("Jl", "191 06"),
  uo201: fragment("Uo", "201 01"),
  wpRobert: wikipedia("Robert Schumann", "56060308", "31.1.2009"),
  wpClara: wikipedia("Clara Schumann", "54817749", "2.1.2009"),
  dissJl: {
    gruppe: "quellen",
    voll: "Dissertation Jl (vollständig unter „Nachweise“)",
    kurz: "Dissertation Jl",
    verzeichnis: `Lukjanov, Julia, <i>Die antike Konzeption des Liebesbegriffes in der deutschen und russischen Literatur und Musik im 19. Jahrhundert anhand der Werke von E. T. A. Hoffmann, A. Puschkin, R. Schumann und P. Tschaikowski</i>, Diss. Humboldt-Universität zu Berlin, 2009, ${link("https://doi.org/10.18452/16104")}, ${ABRUF}. [Im Modul: Dissertation Jl. Vermerk des Repositoriums: Entzug des Doktorgrades am 10.1.2020.]`,
  },
  urteil: {
    gruppe: "quellen",
    voll: `Verwaltungsgericht Berlin, Urteil vom 21.2.2020, 12 K 412.17, <i>openJur</i>, ${link("https://openjur.de/u/2262371.html")}, ${ABRUF}`,
    kurz: "VG Berlin, 12 K 412.17",
    verzeichnis: `Verwaltungsgericht Berlin, Urteil vom 21.2.2020, 12 K 412.17, <i>openJur</i>, ${link("https://openjur.de/u/2262371.html")}, ${ABRUF}. [Betrifft die Dissertation mit dem VroniPlag-Kürzel Uo.]`,
  },
  beschluss: {
    gruppe: "quellen",
    voll: `Kommission zum Umgang mit wissenschaftlichem Fehlverhalten, <i>Beschluss vom 5.12.2022 zur Dissertation „Musikkritik in Deutschland nach 1945“</i>, Goethe-Universität Frankfurt am Main, ${link("https://www.uni-frankfurt.de/131192024/")}, ${ABRUF}`,
    kurz: "Kommission Frankfurt, <i>Beschluss</i>",
    verzeichnis: `Kommission zum Umgang mit wissenschaftlichem Fehlverhalten, <i>Beschluss vom 5.12.2022 zur Dissertation „Musikkritik in Deutschland nach 1945“</i>, Goethe-Universität Frankfurt am Main, ${link("https://www.uni-frankfurt.de/131192024/")}, ${ABRUF}.`,
  },
  grove: {
    gruppe: "quellen",
    voll: `Philipp Spitta, Art. „Schumann, Robert“, in: <i>A Dictionary of Music and Musicians</i>, hrsg. von George Grove, Bd. 3, London 1883, S. 384–421`,
    kurz: "Spitta, „Schumann, Robert“",
    verzeichnis: `Spitta, Philipp, Art. „Schumann, Robert“, in: <i>A Dictionary of Music and Musicians</i>, hrsg. von George Grove, Bd. 3, London 1883, S. 384–421. [Eingesehen als Transkription auf Wikisource.]`,
  },
  traeumerei: {
    gruppe: "quellen",
    voll: `Robert Schumann, „Träumerei“, in: <i>Kinderszenen</i> op. 15, digitale Edition mit Harmonieanalyse, hrsg. von Johannes Hentschel u. a., Version 2.3, ${link("https://github.com/DCMLab/schumann_kinderszenen")}, ${ABRUF}`,
    kurz: "Schumann, „Träumerei“",
    verzeichnis: `Schumann, Robert, „Träumerei“, in: <i>Kinderszenen</i> op. 15, digitale Edition mit Harmonieanalyse, hrsg. von Johannes Hentschel u. a., Version 2.3, ${link("https://github.com/DCMLab/schumann_kinderszenen")}, ${ABRUF}.`,
  },
  verfahrensordnung: {
    gruppe: "literatur",
    voll: `„Verfahrensordnung der Eberhard Karls Universität Tübingen zum Umgang mit Fehlverhalten in der Wissenschaft (Neufassung)“, in: <i>Amtliche Bekanntmachungen der Universität Tübingen</i> 14 (2023), S. 194 ff.`,
    kurz: "„Verfahrensordnung“, Universität Tübingen",
    verzeichnis: `„Verfahrensordnung der Eberhard Karls Universität Tübingen zum Umgang mit Fehlverhalten in der Wissenschaft (Neufassung)“, in: <i>Amtliche Bekanntmachungen der Universität Tübingen</i> 14 (2023), S. 194 ff.`,
  },
  gardnerSpringfeld: {
    gruppe: "literatur",
    voll: `Matthew Gardner und Sara Springfeld, <i>Musikwissenschaftliches Arbeiten. Eine Einführung</i>, Kassel ²2018 (Bärenreiter Studienbücher Musik, 19), S. 262–284`,
    kurz: "Gardner und Springfeld, <i>Musikwissenschaftliches Arbeiten</i>",
    verzeichnis: `Gardner, Matthew und Springfeld, Sara, <i>Musikwissenschaftliches Arbeiten. Eine Einführung</i>, Kassel ²2018 (Bärenreiter Studienbücher Musik, 19).`,
  },
  handleitungA: {
    gruppe: "material",
    voll: `Musikwissenschaftliches Institut der Universität Tübingen, <i>A Kleine Handleitung in vierzig Punkten</i>, Stand 15.4.2021`,
    kurz: "<i>Handleitung A</i>",
    verzeichnis: `Musikwissenschaftliches Institut der Universität Tübingen, <i>A Kleine Handleitung in vierzig Punkten. Zum guten Gelingen von Hausarbeiten sowie Bachelor- und Masterarbeiten</i>, Stand 15.4.2021. [Im Modul: Handleitung A.]`,
  },
  ilias: {
    gruppe: "material",
    voll: `Projekt Studienstart der Philosophischen Fakultät, „Lernmodul – Neue Wege zum wissenschaftlichen Arbeiten“, ${link("https://ovidius.uni-tuebingen.de/ilias3/goto.php?target=lm_2927536&amp;client_id=pr02")}, letzte Änderung 10.5.2021, abgerufen am 18.12.2023`,
    kurz: "Projekt Studienstart, „Lernmodul“",
    verzeichnis: `Projekt Studienstart der Philosophischen Fakultät, „Lernmodul – Neue Wege zum wissenschaftlichen Arbeiten“, ${link("https://ovidius.uni-tuebingen.de/ilias3/goto.php?target=lm_2927536&amp;client_id=pr02")}, letzte Änderung 10.5.2021, abgerufen am 18.12.2023.`,
  },
  ki: {
    gruppe: "material",
    voll: `Musikwissenschaftliches Institut der Universität Tübingen, <i>Handleitung Generative KI</i>, Entwurf, Stand 16.12.2024`,
    kurz: "<i>Handleitung Generative KI</i>",
    verzeichnis: `Musikwissenschaftliches Institut der Universität Tübingen, <i>Handleitung Generative KI</i>, Entwurf, Stand 16.12.2024.`,
  },
  arbeitsblatt: refairenz("Arbeitsblatt ‚Intertextuelle Fehler‘", "16.2.2016", "arbeitsblatt"),
  wissenstest: refairenz("E-Learning-Module. Wissenstest", "", "dozentenmaterial"),
  workshop: refairenz("Folien Workshop Plagiate vermeiden", "1.3.2017", "dozentenmaterial"),
};

// Works seen only through the documents above.
const AUS_ZWEITER_HAND = [
  "Andres, Helmut, <i>Beiträge zur Geschichte der Musikkritik</i>, Greifswald 1938.",
  "Birett, Herbert, <i>Stummfilm-Musik. Materialsammlung</i>, Berlin 1970.",
  "Dolinski, Kurt, <i>Die Anfänge der musikalischen Fachpresse in Deutschland. Geschichtliche Grundlagen</i>, Berlin 1940.",
  "Döpfner, Mathias O. C., <i>Musikkritik in Deutschland nach 1945. Inhaltliche und formale Tendenzen. Eine kritische Analyse</i>, Frankfurt am Main 1991.",
  "Oppelt, Ulrike, <i>Film und Propaganda im Ersten Weltkrieg. Propaganda als Medienrealität im Aktualitäten- und Dokumentarfilm</i>, Stuttgart 2002. [Im Modul: Dissertation Uo. Entzug des Doktorgrades vom Verwaltungsgericht Berlin bestätigt.]",
  "Rauchfleisch, Udo, <i>Robert Schumann. Eine psychoanalytische Annäherung</i>, Göttingen 2004.",
  "Schlüpmann, Heide, <i>Unheimlichkeit des Blicks. Das Drama des frühen deutschen Kinos</i>, Basel 1990.",
];

const quelle = (key) => {
  if (!(key in QUELLEN)) throw new Error(`Unbekannte Quelle: ${key}`);
  return QUELLEN[key];
};

const mitStelle = (text, stelle) => `${text}${stelle ? `, ${stelle}` : ""}.`;

export const nachweis = (key, stelle) => mitStelle(quelle(key).voll, stelle);
export const kurzbeleg = (key, stelle) =>
  mitStelle(`<a href="#nachweise">${quelle(key).kurz}</a>`, stelle);

const alphabetisch = new Intl.Collator("de", { ignorePunctuation: true });
const sortierschluessel = (html) => html.replace(/<[^>]+>/g, "").replace(/^[„‚]/, "");

const sortiert = (eintraege) =>
  eintraege.toSorted((a, b) => alphabetisch.compare(sortierschluessel(a), sortierschluessel(b)));

export const verzeichnis = (gruppe) =>
  sortiert(Object.values(QUELLEN)
    .filter((eintrag) => eintrag.gruppe === gruppe)
    .map((eintrag) => eintrag.verzeichnis));

export const ausZweiterHand = () => sortiert(AUS_ZWEITER_HAND);
