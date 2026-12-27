export const CHECKLISTENTITEL = "Checkliste vor der Abgabe";

export const CHECKLISTE = [
  { text: "Jedes wörtliche Zitat ist gekennzeichnet, auch wenn es nur aus zwei Wörtern besteht: durch Anführungszeichen oder, bei längeren Zitaten, durch Einrückung.", uebungen: ["v-edison", "w-liebe"] },
  { text: "Jede fremde Deutung, These, Auswahl oder Perspektive hat einen Nachweis mit Seite.", uebungen: ["v-manager", "w-deutung", "k-reichardt", "k-soziologie"] },
  { text: "Die Person, deren Gedanken ich wiedergebe, ist im Text oder in der Fußnote erkennbar, und zwar für die ganze Passage.", uebungen: ["v-oper", "v-ordnung"] },
  { text: "Meine Paraphrasen habe ich ohne Blick auf die Vorlage geschrieben und danach mit ihr verglichen.", uebungen: ["v-manager-fussnote", "s-verkrustung"] },
  { text: "Auch übersetzte Sätze und Gedanken haben einen Nachweis.", uebungen: ["v-grove"] },
  { text: "Einschränkungen wie „wohl“ oder „vermutlich“ habe ich mitübernommen.", uebungen: ["s-wohl"] },
  { text: "Wenn ich auf einen Text verweise, behaupte ich nur, was dort wirklich steht, und nur über die Person, um die es dort geht.", uebungen: ["s-beide"] },
  { text: "Kommentare in meinen Fußnoten sind von mir oder haben selbst einen Nachweis.", uebungen: ["s-fussnote"] },
  { text: "Beim ersten Mal ist der Nachweis vollständig, danach stehen Nachname, Kurztitel und Seite. „Ebd.“ bezieht sich immer auf die Fußnote direkt davor.", uebungen: ["w-erstnachweis", "w-kurzform"] },
  { text: "Was ich nur aus zweiter Hand kenne, steht mit „zit. nach“ da.", uebungen: ["w-zitnach"] },
  { text: "Alles im Literaturverzeichnis habe ich benutzt, und alles Benutzte steht im Literaturverzeichnis.", uebungen: ["k-blindzitat"] },
  { text: "Unstrittiges Fachwissen steht ohne Nachweis da. Wo ich unsicher war, habe ich einen gesetzt.", uebungen: ["w-urauffuehrung"] },
  { text: "Eigene Beobachtungen am Notentext lassen sich nachprüfen: Die Notenausgabe ist genannt, und Takte stehen da, wo man die Stelle sonst suchen müsste.", uebungen: ["w-analyse"] },
  { text: "Unter jeder Abbildung nach fremden Daten oder Vorlagen steht „Eigene Darstellung nach …“ mit Nachweis.", uebungen: ["p-tempokurve"] },
  { text: "In meinen Notizen sind Zitat, Zusammenfassung und eigene Idee getrennt, jeweils mit Seite.", uebungen: ["p-exzerpt"] },
  { text: "Kein Nachweis ist geraten. Was ich nicht belegen konnte, habe ich gestrichen.", uebungen: ["p-herkunft"] },
  { text: "Die Sätze sind von mir. Nichts stammt ungekennzeichnet von anderen, von einer KI oder aus einer früheren Arbeit.", uebungen: ["p-freundin", "p-ki", "p-eigene"] },
];

const danebengelegen = (eintrag) =>
  Boolean(eintrag) && (eintrag.einig === false || (eintrag.versuche ?? 0) > (eintrag.geloest ? 1 : 0));

export const persoenlicheCheckliste = (eintragZu) => {
  const punkte = CHECKLISTE.map(({ text, uebungen }) =>
    ({ text, anlaesse: uebungen.filter((id) => danebengelegen(eintragZu(id))) }));
  return {
    besonders: punkte.filter(({ anlaesse }) => anlaesse.length > 0),
    ausserdem: punkte.filter(({ anlaesse }) => anlaesse.length === 0),
  };
};

const punktblock = (aufgabenname) => ({ text, anlaesse }) =>
  ({ art: "punkt", text: anlaesse.length ? `${text} (${anlaesse.map(aufgabenname).join(", ")})` : text });

export const checklistenbloecke = ({ besonders, ausserdem }, aufgabenname) => {
  const abschnitt = (titel, punkte) =>
    punkte.length ? [{ art: "abschnitt", text: titel }, ...punkte.map(punktblock(aufgabenname))] : [];
  return [
    { art: "titel", text: CHECKLISTENTITEL },
    ...abschnitt("Achte besonders darauf", besonders),
    ...(besonders.length ? abschnitt("Außerdem", ausserdem) : ausserdem.map(punktblock(aufgabenname))),
  ];
};
