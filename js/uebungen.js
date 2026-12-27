import { el, knopf } from "./dom.js";
import { eintrag, merke } from "./speicher.js";
import { anteilGemeinsam, gemeinsameStellen, istFussnote, laeufe, ohneZitate, vergleiche } from "./textvergleich.js";
import { kurzbeleg, nachweis } from "./quellen.js";
import { ALLE_UEBUNGEN } from "./uebungen-daten.js";

const MINDESTWORTE = 20;

const alsBeleg = (beleg) => (Array.isArray(beleg) ? { vor: "", key: beleg[0], stelle: beleg[1] } : beleg);
const belegeVon = (uebung) => [...(uebung.nachweise ?? []), ...(uebung.belege ?? [])].map(alsBeleg);

const ersteNennung = new Map(
  ALLE_UEBUNGEN.flatMap((uebung) => belegeVon(uebung).map(({ key }) => [key, uebung.id])).reverse());

const formatiert = (uebung) => ({ vor = "", key, stelle }) =>
  vor + (ersteNennung.get(key) === uebung.id ? nachweis : kurzbeleg)(key, stelle);

const quellenzeile = (uebung, nachweise) =>
  nachweise?.length
    ? el("p", { className: "quelle", html: `Nachweise: ${nachweise.map(alsBeleg).map(formatiert(uebung)).join(" ")}` })
    : null;

const tokenKnoten = ({ roh }) =>
  istFussnote(roh) ? el("sup", { textContent: roh.slice(1, -1) }) : document.createTextNode(roh);

const laufKnoten = ({ gemeinsam, tokens }) =>
  gemeinsam ? [el("mark", {}, tokens.map(tokenKnoten))] : tokens.map(tokenKnoten);

const auszugstext = (text, vergleichstext, laenge) =>
  el("div", { className: "auszugstext" }, laeufe(vergleiche(text, vergleichstext, laenge)).flatMap(laufKnoten));

const fussnotenliste = (fussnoten) =>
  fussnoten
    ? el("div", { className: "fussnoten" },
      fussnoten.map(([nummer, text]) => el("p", { html: `<sup>${nummer}</sup> ${text}` })))
    : null;

const auszug = ({ titel, text, fussnoten, konstruiert }, vergleichstext = "") =>
  el("figure", { className: "auszug" },
    el("figcaption", {}, el("b", { textContent: titel }), konstruiert ? " (für diese Übung geschrieben)" : ""),
    auszugstext(text, vergleichstext),
    fussnotenliste(fussnoten));

const gegenueber = ({ quelle, verwendung }) =>
  el("div", { className: "gegenueber" }, auszug(quelle, verwendung.text), auszug(verwendung, quelle.text));

const markierungsschalter = (vergleich) => {
  const schalter = knopf("Gemeinsamen Wortlaut markieren", () => {
    const an = vergleich.classList.toggle("markiert");
    schalter.setAttribute("aria-pressed", String(an));
  }, "leise");
  schalter.setAttribute("aria-pressed", "false");
  return schalter;
};

const quelleKommtSpaeter = (uebung) => uebung.quelle?.nachher || uebung.art === "schaetzung";

const material = (uebung) => {
  if (!uebung.verwendung) return [];
  if (!uebung.quelle || quelleKommtSpaeter(uebung)) return [auszug(uebung.verwendung)];
  const vergleich = gegenueber(uebung);
  return [vergleich, uebung.ohneVergleich ? null : markierungsschalter(vergleich)];
};

const aufgeloest = (uebung) => {
  const vergleich = gegenueber(uebung);
  vergleich.classList.add("markiert");
  return vergleich;
};

const erklaerung = (uebung, urteil) =>
  el("div", { className: "erklaerung" },
    el("p", { className: "urteil", html: urteil }),
    uebung.quelle && uebung.verwendung && quelleKommtSpaeter(uebung) ? aufgeloest(uebung) : null,
    el("div", { html: uebung.erklaerung }),
    quellenzeile(uebung, uebung.belege));

const rueckmeldung = () => el("div", { className: "rueckmeldung", attribute: { "aria-live": "polite" } });

const versuche = (uebung) => eintrag(uebung.id)?.versuche ?? 0;

const verbucheVersuch = (uebung, werte) => merke(uebung.id, { versuche: versuche(uebung) + 1, ...werte });

// Shared by all tasks with one right answer: a wrong pick gives the hint, the right one the explanation.
const antwortknoepfe = (uebung, optionen, klasse) => {
  const feld = rueckmeldung();
  const knoepfe = optionen.map((option) =>
    knopf(option.text, () => (option.richtig ? loese(option, true) : weise(option)), klasse));
  const knopfZu = (option) => knoepfe[optionen.indexOf(option)];

  const loese = (option, neu) => {
    if (neu) verbucheVersuch(uebung, { geloest: true });
    knoepfe.forEach((k) => { k.disabled = true; });
    knopfZu(option).classList.add("richtig");
    feld.replaceChildren(erklaerung(uebung, "Richtig."));
  };
  const weise = (option) => {
    verbucheVersuch(uebung, {});
    knopfZu(option).disabled = true;
    knopfZu(option).classList.add("falsch");
    feld.replaceChildren(el("p", { className: "hinweis", html: `<b>Noch nicht.</b> ${uebung.hinweis}` }));
  };

  if (eintrag(uebung.id)?.geloest) loese(optionen.find((option) => option.richtig), false);
  return { knoepfe, feld };
};

const wahl = (uebung) => {
  const { knoepfe, feld } = antwortknoepfe(uebung, uebung.optionen, "option");
  return [el("div", { className: "optionen" }, knoepfe), feld];
};

const wort = (uebung) => {
  const teile = uebung.satz.match(/[\p{L}\p{N}]+|[^\p{L}\p{N}]+/gu);
  const istWort = (teil) => /\p{L}|\p{N}/u.test(teil);
  const optionen = teile.filter(istWort).map((text) => ({ text, richtig: text === uebung.gesucht }));
  const { knoepfe, feld } = antwortknoepfe(uebung, optionen, "wort");
  const naechster = knoepfe.values();
  return [
    el("p", { className: "satz" }, teile.map((teil) => (istWort(teil) ? naechster.next().value : teil))),
    feld,
  ];
};

const kommissionswahl = (uebung) => {
  const feld = rueckmeldung();
  const richtige = uebung.optionen.find((option) => option.richtig);
  const entscheide = (gewaehlt) => {
    knoepfe.forEach((k) => { k.disabled = true; });
    knoepfe[uebung.optionen.indexOf(gewaehlt)].classList.add("gewaehlt");
    const einig = gewaehlt === richtige;
    feld.replaceChildren(erklaerung(uebung, einig
      ? "Du und die Kommission seid euch einig."
      : `Du: ${gewaehlt.text}<br>Kommission: ${richtige.text}`));
  };
  const knoepfe = uebung.optionen.map((option, index) =>
    knopf(option.text, () => {
      verbucheVersuch(uebung, { geloest: true, wahl: index, einig: option === richtige });
      entscheide(option);
    }, "option"));
  const frueher = uebung.optionen[eintrag(uebung.id)?.wahl];
  if (frueher) entscheide(frueher);
  return [el("div", { className: "optionen" }, knoepfe), feld];
};

const prozent = (anteil) => `${Math.round(anteil * 100)} %`;

const schaetzung = (uebung) => {
  const feld = rueckmeldung();
  const wert = el("output", { textContent: "50 %" });
  const regler = el("input", {
    type: "range", min: 0, max: 100, step: 5, value: 50,
    attribute: { "aria-label": "Geschätzter Anteil in Prozent" },
    oninput: () => { wert.textContent = `${regler.value} %`; },
  });
  const zeige = (geschaetzt) => {
    regler.value = geschaetzt;
    wert.textContent = `${geschaetzt} %`;
    regler.disabled = true;
    aufdecken.disabled = true;
    const anteil = anteilGemeinsam(uebung.verwendung.text, uebung.quelle.text);
    feld.replaceChildren(erklaerung(uebung,
      `Du hast ${geschaetzt} % geschätzt. Gemessen sind es etwa ${prozent(anteil)}, wenn man Folgen von mindestens drei gleichen Wörtern zählt.`));
  };
  const aufdecken = knopf("Aufdecken", () => {
    verbucheVersuch(uebung, { geloest: true, schaetzung: Number(regler.value) });
    zeige(regler.value);
  }, "haupt");
  const frueher = eintrag(uebung.id)?.schaetzung;
  if (frueher !== undefined) zeige(frueher);
  return [el("div", { className: "regler" }, regler, wert, aufdecken), feld];
};

const wortzahl = (text) => text.split(/\s+/).filter(Boolean).length;

const pruefungen = (uebung, text) => {
  const stellen = gemeinsameStellen(ohneZitate(text), uebung.quelle.text, uebung.kettenlaenge);
  return [
    {
      erfuellt: wortzahl(text) >= MINDESTWORTE,
      text: `Mindestens ${MINDESTWORTE} Wörter (jetzt ${wortzahl(text)})`,
    },
    {
      erfuellt: text.includes(uebung.name),
      text: `${uebung.name} wird genannt`,
    },
    {
      erfuellt: new RegExp(`S\\.\\s*${uebung.seite}(?!\\d)`).test(text),
      text: `Der Nachweis nennt die Seite in der Form „S. ${uebung.seite}“`,
    },
    {
      erfuellt: stellen.length === 0,
      text: stellen.length
        ? `Gleicher Wortlaut ohne Anführungszeichen: ${stellen.map((stelle) => `„${stelle}“`).join(", ")}`
        : `Keine ${uebung.kettenlaenge} gleichen Wörter in Folge außerhalb von Anführungszeichen`,
    },
  ];
};

const pruefzeile = ({ erfuellt, text }) =>
  el("li", { className: erfuellt ? "erfuellt" : "offen", textContent: `${erfuellt ? "✓" : "○"} ${text}` });

const werkstatt = (uebung) => {
  const liste = el("ul", { className: "pruefliste", attribute: { "aria-live": "polite" } });
  const feld = rueckmeldung();
  const eingabe = el("textarea", {
    rows: 7, value: eintrag(uebung.id)?.text ?? "",
    attribute: { "aria-label": "Deine Paraphrase" },
    oninput: () => { merke(uebung.id, { text: eingabe.value }); pruefe(); },
  });
  const loesung = () => el("div", { className: "erklaerung" },
    el("p", { className: "urteil", textContent: "Eine mögliche Lösung" }),
    el("p", { html: uebung.loesung }),
    el("p", { textContent: "Vergleiche selbst, denn das kann die Prüfung oben nicht: Stimmt dein Text inhaltlich? Ist erkennbar, dass es sich um eine Vermutung handelt? Ist auch dein Satzbau ein anderer?" }));
  const fertig = knopf("Mit einer Lösung vergleichen", () => {
    merke(uebung.id, { geloest: true, versuche: 1, text: eingabe.value });
    feld.replaceChildren(loesung());
  }, "haupt");
  const pruefe = () => {
    const ergebnis = pruefungen(uebung, eingabe.value);
    liste.replaceChildren(...ergebnis.map(pruefzeile));
    fertig.disabled = !ergebnis.every((pruefung) => pruefung.erfuellt);
  };
  pruefe();
  if (eintrag(uebung.id)?.geloest) feld.replaceChildren(loesung());
  return [
    auszug(uebung.quelle),
    eingabe,
    liste,
    el("p", { className: "klein", textContent: "Geprüft wird nur der Wortlaut, und nur in deinem Browser. Dein Text wird nicht verschickt." }),
    fertig,
    feld,
  ];
};

const ARTEN = { wahl, wort, schaetzung, werkstatt };

const bedienung = (uebung) =>
  (uebung.massstab === "kommission" ? kommissionswahl : ARTEN[uebung.art])(uebung);

export const zeigeUebung = (uebung) =>
  el("article", { className: "uebung" },
    el("p", { className: "frage", html: uebung.frage }),
    material(uebung),
    bedienung(uebung),
    quellenzeile(uebung, uebung.nachweise));
