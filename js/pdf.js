import { FETT, NORMAL } from "./helvetica.js";

const SEITE = { breite: 595, hoehe: 842, rand: 62 };
const KAESTCHEN = { seite: 9, einzug: 22 };

const STILE = {
  titel: { schrift: "F2", breiten: FETT, grad: 20, zeile: 26, davor: 0 },
  abschnitt: { schrift: "F2", breiten: FETT, grad: 13, zeile: 18, davor: 16 },
  punkt: { schrift: "F1", breiten: NORMAL, grad: 11, zeile: 14.5, davor: 7, kaestchen: true },
};

// WinAnsi positions of the characters outside Latin-1.
const WINANSI = { "‚": 0x82, "„": 0x84, "…": 0x85, "‘": 0x91, "’": 0x92, "“": 0x93, "”": 0x94, "–": 0x96 };

const zeichencode = (zeichen) => {
  const code = WINANSI[zeichen] ?? zeichen.codePointAt(0);
  if (code > 0xff) throw new Error(`Zeichen nicht im PDF darstellbar: ${zeichen}`);
  return code;
};
const kodiert = (text) => String.fromCharCode(...Array.from(text, zeichencode));
const pdfText = (text) => `(${kodiert(text).replace(/[\\()]/g, "\\$&")})`;

const zeichenbreite = ({ ascii, weitere }) => (zeichen) => {
  const breite = weitere[zeichen] ?? ascii[zeichen.codePointAt(0) - 32];
  if (breite === undefined) throw new Error(`Keine Breite für: ${zeichen}`);
  return breite;
};
const summe = (zahlen) => zahlen.reduce((a, b) => a + b, 0);
export const textbreite = (text, { breiten, grad }) =>
  (summe(Array.from(text, zeichenbreite(breiten))) * grad) / 1000;

export const umbrochen = (text, stil, breite) =>
  text.split(" ").reduce((zeilen, wort) => {
    const verlaengert = zeilen.length ? `${zeilen.at(-1)} ${wort}` : wort;
    return zeilen.length && textbreite(verlaengert, stil) <= breite
      ? [...zeilen.slice(0, -1), verlaengert]
      : [...zeilen, wort];
  }, []);

const gesetzt = ({ art, text }) => {
  const stil = STILE[art];
  const einzug = stil.kaestchen ? KAESTCHEN.einzug : 0;
  const zeilen = umbrochen(text, stil, SEITE.breite - 2 * SEITE.rand - einzug);
  return { stil, einzug, zeilen, hoehe: stil.davor + zeilen.length * stil.zeile };
};

const aufSeiten = (bloecke) =>
  bloecke.reduce((seiten, block) => {
    const letzte = seiten.at(-1);
    const passt = letzte && summe([...letzte, block].map(({ hoehe }) => hoehe)) <= SEITE.hoehe - 2 * SEITE.rand;
    return passt ? [...seiten.slice(0, -1), [...letzte, block]] : [...seiten, [block]];
  }, []);

const blockbefehle = ({ stil, einzug, zeilen }, oben) => {
  const grundlinie = oben - stil.davor - stil.grad;
  const kaestchen = stil.kaestchen
    ? [`${SEITE.rand} ${(grundlinie - 0.8).toFixed(2)} ${KAESTCHEN.seite} ${KAESTCHEN.seite} re S`]
    : [];
  const text = zeilen.map((zeile, index) =>
    `BT /${stil.schrift} ${stil.grad} Tf ${SEITE.rand + einzug} ${(grundlinie - index * stil.zeile).toFixed(2)} Td ${pdfText(zeile)} Tj ET`);
  return [...kaestchen, ...text];
};

const seiteninhalt = (bloecke) => {
  const oben = (index) => SEITE.hoehe - SEITE.rand - summe(bloecke.slice(0, index).map(({ hoehe }) => hoehe));
  return ["0.8 w", ...bloecke.flatMap((block, index) => blockbefehle(block, oben(index)))].join("\n");
};

const schriftobjekt = (name) => `<< /Type /Font /Subtype /Type1 /BaseFont /${name} /Encoding /WinAnsiEncoding >>`;

const objekte = (titel, inhalte) => {
  const ersteSeite = 6;
  const seitennummer = (index) => ersteSeite + 2 * index;
  return [
    "<< /Type /Catalog /Pages 2 0 R /Lang (de) /ViewerPreferences << /DisplayDocTitle true >> >>",
    `<< /Type /Pages /Count ${inhalte.length} /Kids [${inhalte.map((_, index) => `${seitennummer(index)} 0 R`).join(" ")}] >>`,
    schriftobjekt("Helvetica"),
    schriftobjekt("Helvetica-Bold"),
    `<< /Title ${pdfText(titel)} >>`,
    ...inhalte.flatMap((inhalt, index) => [
      `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${SEITE.breite} ${SEITE.hoehe}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${seitennummer(index) + 1} 0 R >>`,
      `<< /Length ${inhalt.length} >>\nstream\n${inhalt}\nendstream`,
    ]),
  ];
};

const zusammengesetzt = (liste) => {
  const teile = ["%PDF-1.4\n", ...liste.map((objekt, index) => `${index + 1} 0 obj\n${objekt}\nendobj\n`)];
  const anfang = (index) => summe(teile.slice(0, index).map((teil) => teil.length));
  const verweise = liste.map((_, index) => `${String(anfang(index + 1)).padStart(10, "0")} 00000 n \n`);
  const groesse = liste.length + 1;
  return `${teile.join("")}xref\n0 ${groesse}\n0000000000 65535 f \n${verweise.join("")}trailer\n<< /Size ${groesse} /Root 1 0 R /Info 5 0 R >>\nstartxref\n${anfang(teile.length)}\n%%EOF\n`;
};

// Every string here holds one byte per character, so lengths and offsets are byte counts.
export const alsPdf = (titel, bloecke) => {
  const inhalte = aufSeiten(bloecke.map(gesetzt)).map(seiteninhalt);
  return Uint8Array.from(zusammengesetzt(objekte(titel, inhalte)), (zeichen) => zeichen.charCodeAt(0));
};
