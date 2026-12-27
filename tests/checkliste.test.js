import assert from "node:assert/strict";
import { test } from "node:test";
import { CHECKLISTE, persoenlicheCheckliste } from "../js/checkliste.js";
import { ALLE_UEBUNGEN } from "../js/uebungen-daten.js";

// Tasks without a wrong answer, or where the commission's view is open to debate.
const OHNE_PUNKT = ["auftakt", "w-paraphrase", "k-rochlitz", "k-reihenfolge", "k-krome", "k-urteil"];

const anlaesse = (stand) => persoenlicheCheckliste((id) => stand[id]).besonders.flatMap((punkt) => punkt.anlaesse);

test("jede Aufgabe gehört zu genau einem Punkt oder ist bewusst ausgenommen", () => {
  assert.deepEqual([...CHECKLISTE.flatMap(({ uebungen }) => uebungen), ...OHNE_PUNKT].sort(),
    ALLE_UEBUNGEN.map(({ id }) => id).sort());
});

test("falsche Antworten heben ihren Punkt hervor, auch wenn die Aufgabe später gelöst wurde", () => {
  assert.deepEqual(anlaesse({
    "s-wohl": { versuche: 2, geloest: true },
    "v-grove": { versuche: 1 },
    "k-blindzitat": { versuche: 1, geloest: true, einig: false },
  }), ["v-grove", "s-wohl", "k-blindzitat"]);
});

test("richtige und fehlende Antworten heben nichts hervor", () => {
  assert.deepEqual(anlaesse({ "s-wohl": { versuche: 1, geloest: true }, "k-blindzitat": { versuche: 1, geloest: true, einig: true } }), []);
});

test("beide Teile zusammen ergeben die ganze Liste", () => {
  const { besonders, ausserdem } = persoenlicheCheckliste((id) => (id === "s-wohl" ? { versuche: 1 } : undefined));
  assert.equal(besonders.length + ausserdem.length, CHECKLISTE.length);
});
