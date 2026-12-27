import assert from "node:assert/strict";
import { test } from "node:test";
import { anteilGemeinsam, gemeinsameStellen, ohneZitate } from "../js/textvergleich.js";

test("identischer Text ist vollständig gemeinsam, trotz Fußnotenzeichen", () => {
  assert.equal(anteilGemeinsam("Er komponierte^3^ fast nur für Klavier.", "Er komponierte fast nur für Klavier."), 1);
});

test("einzelne gleiche Wörter zählen nicht", () => {
  assert.equal(anteilGemeinsam("die Oper von Schumann", "Schumann und die Oper"), 0);
});

test("leerer Text hat keinen gemeinsamen Anteil", () => {
  assert.equal(anteilGemeinsam("", "irgendetwas"), 0);
});

test("gemeinsame Stellen werden im Wortlaut genannt", () => {
  assert.deepEqual(
    gemeinsameStellen("Man sagt, seine Musik eine große Breitenwirkung zu sichern sei klug.", "um seiner Musik eine große Breitenwirkung zu sichern", 4),
    ["Musik eine große Breitenwirkung zu sichern"]);
});

test("gekennzeichnete Zitate bleiben unberücksichtigt", () => {
  const text = ohneZitate("Er wollte „seiner Musik eine große Breitenwirkung“ verschaffen.");
  assert.deepEqual(gemeinsameStellen(text, "seiner Musik eine große Breitenwirkung zu sichern", 4), []);
});

test("eine Auslassung zählt nie als gemeinsamer Wortlaut", () => {
  const text = "zwischen Sprache und Musik […] die Steigerung vom Lied";
  assert.deepEqual(gemeinsameStellen(text, text, 3), ["zwischen Sprache und Musik", "die Steigerung vom Lied"]);
});
