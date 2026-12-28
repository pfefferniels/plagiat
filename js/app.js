import { el, knopf } from "./dom.js";
import { checklistenbloecke, CHECKLISTENTITEL, persoenlicheCheckliste } from "./checkliste.js";
import { alsPdf } from "./pdf.js";
import { eintrag, loesche } from "./speicher.js";
import { ausZweiterHand, verzeichnis } from "./quellen.js";
import { belegtext, STUFENFOLGE } from "./stufen.js";
import { zeigeUebung } from "./uebungen.js";

const inhalt = document.querySelector("#inhalt");
const navigation = document.querySelector("#stufen");

const geloest = (uebung) => Boolean(eintrag(uebung.id)?.geloest);
const anzahlGeloest = (stufe) => stufe.uebungen.filter(geloest).length;

const navigationspunkt = (aktiv) => ({ id, titel, stand }) =>
  el("a", { href: `#${id}`, attribute: id === aktiv ? { "aria-current": "page" } : {} },
    titel, stand ? el("span", { className: "stand", textContent: stand }) : null);

const zeigeNavigation = (aktiv) => {
  const stufen = STUFENFOLGE.map((stufe) => ({
    id: stufe.id, titel: stufe.titel, stand: `${anzahlGeloest(stufe)}/${stufe.uebungen.length}`,
  }));
  const seiten = [{ id: "start", titel: "Einleitung" }, ...stufen,
    { id: "checkliste", titel: "Checkliste" }, { id: "nachweise", titel: "Nachweise" }];
  navigation.replaceChildren(...seiten.map(navigationspunkt(aktiv)));
  const punkt = navigation.querySelector("[aria-current]");
  navigation.scrollLeft = punkt.offsetLeft - (navigation.clientWidth - punkt.offsetWidth) / 2;
};

const ueberschrift = (text, verborgen = false) =>
  el("h1", { textContent: text, tabIndex: -1, className: verborgen ? "nur-vorgelesen" : "" });
const verweis = (ziel, text, klasse = "") => el("a", { href: `#${ziel}`, className: `knopf ${klasse}`, textContent: text });

const startseite = () => [
  ueberschrift("Plagiate erkennen und vermeiden"),
  el("p", { html: `In einer wissenschaftlichen Arbeit soll an jeder Stelle erkennbar sein, wer spricht: man selbst, eine Quelle oder die Forschung. Die meisten Beispiele dieser Übung stammen aus Dissertationen, deren Autorinnen den Doktorgrad verloren haben, und aus einem Beschluss der Universität Frankfurt über die musikwissenschaftliche Dissertation von <a href="https://de.wikipedia.org/wiki/Mathias_D%C3%B6pfner" target="_blank" rel="noopener">Mathias Döpfner</a>.` }),
  el("p", { textContent: "Die Übung besteht aus sechs Teilen:" }),
  el("ol", { className: "stufenliste" }, STUFENFOLGE.map(({ id, titel }) =>
    el("li", {}, el("a", { href: `#${id}`, textContent: titel })))),
  verweis("auftakt", "Beginnen", "haupt"),
];

const naechsteSeite = (stufe) => STUFENFOLGE[STUFENFOLGE.indexOf(stufe) + 1]?.id ?? "checkliste";

const blaettern = (stufe, nummer) => {
  const letzte = nummer === stufe.uebungen.length;
  return el("nav", { className: "blaettern", attribute: { "aria-label": "Aufgaben" } },
    nummer > 1 ? verweis(`${stufe.id}/${nummer - 1}`, "Zurück") : null,
    letzte ? verweis(naechsteSeite(stufe), "Weiter", "haupt") : verweis(`${stufe.id}/${nummer + 1}`, "Nächste Aufgabe", "haupt"));
};

const einleitung = (stufe) =>
  el("div", { className: "einleitung" },
    el("div", { html: stufe.einleitung }),
    stufe.belege ? el("p", { className: "quelle", html: `Nachweise: ${belegtext(stufe.belege)}` }) : null);

const stufenseite = (stufe, nummer) => [
  ueberschrift(stufe.titel, stufe.titelVerborgen),
  nummer === 1 && stufe.einleitung ? einleitung(stufe) : null,
  stufe.uebungen.length > 1
    ? el("p", { className: "zaehler", textContent: `Aufgabe ${nummer} von ${stufe.uebungen.length}` })
    : null,
  zeigeUebung(stufe.uebungen[nummer - 1]),
  nummer === stufe.uebungen.length ? el("p", { className: "fazit", textContent: stufe.fazit }) : null,
  blaettern(stufe, nummer),
];

const neuBeginnen = () => {
  const frage = el("span", { hidden: true }, "Der ganze Stand wird gelöscht. ",
    knopf("Ja, löschen", () => { loesche(); location.hash = "start"; }, "leise"));
  return el("p", {}, knopf("Von vorn beginnen", () => { frage.hidden = false; }, "leise"), " ", frage);
};

const aufgabenname = (id) => {
  const stufe = STUFENFOLGE.find(({ uebungen }) => uebungen.some((uebung) => uebung.id === id));
  return `${stufe.titel}\u00a0${stufe.uebungen.findIndex((uebung) => uebung.id === id) + 1}`;
};

const ladeHerunter = (bytes, dateiname) => {
  const adresse = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  el("a", { href: adresse, download: dateiname }).click();
  setTimeout(() => URL.revokeObjectURL(adresse), 60_000);
};

const ladeCheckliste = () =>
  ladeHerunter(alsPdf(CHECKLISTENTITEL, checklistenbloecke(persoenlicheCheckliste(eintrag), aufgabenname)), "checkliste-vor-der-abgabe.pdf");

const checklistenseite = () => [
  ueberschrift("Deine Checkliste"),
  el("p", { textContent: "Für deine nächste Arbeit gibt es eine Checkliste als PDF. Sie richtet sich nach deinen Antworten: Was dir in den Aufgaben schwergefallen ist, steht oben. Am besten lädst du sie herunter, wenn du alle Teile bearbeitet hast." }),
  el("p", {}, knopf("Checkliste als PDF herunterladen", ladeCheckliste, "haupt")),
  neuBeginnen(),
  el("nav", { className: "blaettern", attribute: { "aria-label": "Seiten" } }, verweis("nachweise", "Weiter", "haupt")),
];

const quellenliste = (titel, eintraege) => [
  el("h2", { textContent: titel }),
  el("ul", { className: "verzeichnis" }, eintraege.map((html) => el("li", { html }))),
];

const nachweisseite = () => [
  ueberschrift("Nachweise"),
  quellenliste("Untersuchte Texte und Dokumente", verzeichnis("quellen")),
  quellenliste("Nicht im Original eingesehen", ausZweiterHand()),
  quellenliste("Literatur und Regelwerke", verzeichnis("literatur")),
  quellenliste("Vorlagen für dieses Modul", verzeichnis("material")),
  el("h2", { textContent: "Lizenzen" }),
  el("p", { textContent: "Texte aus VroniPlag Wiki und Wikipedia: CC BY-SA. Mehrere Aufgaben folgen Beispielen des Projekts Refairenz (CC BY 4.0) und wurden dafür mit musikwissenschaftlichem Material neu geschrieben. Die Zitate aus Büchern bleiben Eigentum ihrer Rechteinhaber." }),
];

const SEITEN = { start: startseite, checkliste: checklistenseite, nachweise: nachweisseite };

const begrenzt = (nummer, hoechste) => Math.min(Math.max(Number.parseInt(nummer, 10) || 1, 1), hoechste);

const seiteZu = (id, nummer) => {
  const stufe = STUFENFOLGE.find((kandidat) => kandidat.id === id);
  if (stufe) return { id, knoten: stufenseite(stufe, begrenzt(nummer, stufe.uebungen.length)) };
  const bekannt = id in SEITEN ? id : "start";
  return { id: bekannt, knoten: SEITEN[bekannt]() };
};

const aktuelleAdresse = () => location.hash.slice(1).split("/");

const zeigeSeite = () => {
  const { id, knoten } = seiteZu(...aktuelleAdresse());
  inhalt.replaceChildren(...knoten.flat().filter(Boolean));
  zeigeNavigation(id);
  window.scrollTo(0, 0);
};

window.addEventListener("hashchange", () => {
  zeigeSeite();
  inhalt.querySelector("h1").focus({ preventScroll: true });
});
document.addEventListener("stand-geaendert", () => zeigeNavigation(aktuelleAdresse()[0]));
zeigeSeite();
