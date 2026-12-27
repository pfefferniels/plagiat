import assert from "node:assert/strict";
import { test } from "node:test";
import { CHECKLISTE, checklistenbloecke, persoenlicheCheckliste } from "../js/checkliste.js";
import { NORMAL } from "../js/helvetica.js";
import { alsPdf, textbreite, umbrochen } from "../js/pdf.js";

const STIL = { breiten: NORMAL, grad: 11 };
const latin1 = (bytes) => Buffer.from(bytes).toString("latin1");
const pdfZu = (eintrag) => latin1(alsPdf("Test", checklistenbloecke(persoenlicheCheckliste(() => eintrag), (id) => id)));

test("umbrochene Zeilen passen in die Breite und verlieren kein Wort", () => {
  CHECKLISTE.forEach(({ text }) => {
    const zeilen = umbrochen(text, STIL, 200);
    assert.equal(zeilen.join(" "), text);
    zeilen.forEach((zeile) => assert.ok(textbreite(zeile, STIL) <= 200, zeile));
  });
});

test("die Verweistabelle zeigt auf die Objekte", () => {
  const pdf = pdfZu({ versuche: 2 });
  const stellen = [...pdf.matchAll(/^(\d{10}) 00000 n $/gm)].map(([, stelle]) => Number(stelle));
  assert.ok(stellen.length > 0);
  stellen.forEach((stelle, index) => assert.ok(pdf.startsWith(`${index + 1} 0 obj`, stelle)));
});

test("ein nicht darstellbares Zeichen wird gemeldet", () => {
  assert.throws(() => alsPdf("Test", [{ art: "punkt", text: "♯" }]));
});

test("ohne Fehler gibt es keine Hervorhebung", () => {
  assert.ok(!pdfZu(undefined).includes("Achte besonders"));
  assert.ok(pdfZu({ versuche: 1 }).includes("Achte besonders"));
});
