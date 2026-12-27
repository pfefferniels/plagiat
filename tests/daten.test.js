import assert from "node:assert/strict";
import { test } from "node:test";
import { nachweis, QUELLEN } from "../js/quellen.js";
import { gemeinsameStellen, ohneZitate } from "../js/textvergleich.js";
import { ALLE_UEBUNGEN } from "../js/uebungen-daten.js";
import { STUFENFOLGE } from "../js/stufen.js";

const belege = (eintrag) => [...(eintrag.nachweise ?? []), ...(eintrag.belege ?? [])];
const schluessel = (beleg) => (Array.isArray(beleg) ? beleg[0] : beleg.key);
const benutzt = new Set([...ALLE_UEBUNGEN, ...STUFENFOLGE].flatMap(belege).map(schluessel));

test("jede Kennung kommt einmal vor", () => {
  assert.equal(new Set(ALLE_UEBUNGEN.map(({ id }) => id)).size, ALLE_UEBUNGEN.length);
});

test("jede Auswahlaufgabe hat genau eine Lösung", () => {
  ALLE_UEBUNGEN.filter(({ art }) => art === "wahl").forEach(({ id, optionen }) =>
    assert.equal(optionen.filter(({ richtig }) => richtig).length, 1, id));
});

test("jedes gesuchte Wort steht genau einmal im Satz", () => {
  ALLE_UEBUNGEN.filter(({ art }) => art === "wort").forEach(({ id, satz, gesucht }) =>
    assert.equal(satz.split(/[^\p{L}\p{N}]+/u).filter((wort) => wort === gesucht).length, 1, id));
});

test("jeder echte Auszug ist nachgewiesen", () => {
  ALLE_UEBUNGEN.filter(({ quelle, verwendung }) => quelle || verwendung).forEach((uebung) =>
    assert.ok(belege(uebung).length > 0, uebung.id));
});

test("alle Nachweise lassen sich auflösen, und das Verzeichnis enthält nur Benutztes", () => {
  benutzt.forEach((key) => assert.ok(nachweis(key)));
  assert.deepEqual(Object.keys(QUELLEN).filter((key) => !benutzt.has(key)), []);
});

test("die Musterlösung besteht die eigene Prüfung", () => {
  const { loesung, quelle, kettenlaenge } = ALLE_UEBUNGEN.find(({ art }) => art === "werkstatt");
  assert.deepEqual(gemeinsameStellen(ohneZitate(loesung), quelle.text, kettenlaenge), []);
});
