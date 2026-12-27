// Finds wording that two texts share, as runs of at least `laenge` identical words.

const TOKEN = /\^[^^]+\^|\s+|[^\s^]+/g;
const FUSSNOTE = /^\^[^^]+\^$/;

const normalisiert = (token) => token.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

export const istFussnote = (token) => FUSSNOTE.test(token);

export const zerlege = (text) =>
  (text.match(TOKEN) ?? []).map((roh) => ({ roh, wort: istFussnote(roh) ? "" : normalisiert(roh) }));

const woerter = (tokens) => tokens.filter((token) => token.wort);

const ketten = (worte, laenge) =>
  worte.slice(0, Math.max(0, worte.length - laenge + 1))
    .map((_, start) => worte.slice(start, start + laenge).map((token) => token.wort).join(" "));

const gemeinsameWorte = (tokens, vergleichstext, laenge) => {
  const worte = woerter(tokens);
  const bekannt = new Set(ketten(woerter(zerlege(vergleichstext)), laenge));
  const treffer = ketten(worte, laenge).flatMap((kette, start) =>
    bekannt.has(kette) ? worte.slice(start, start + laenge) : []);
  return new Set(treffer);
};

const hatNachbarn = (markiert, index) =>
  markiert.slice(0, index).findLast((m) => m !== null) === true
  && markiert.slice(index + 1).find((m) => m !== null) === true;

// Whitespace and footnote marks between two shared words count as shared, so a run stays in one piece.
const istAuslassung = (token) => token.roh.startsWith("[…]");

const mitZwischenraeumen = (tokens, gemeinsam) => {
  const markiert = tokens.map((token) =>
    (token.wort || istAuslassung(token) ? gemeinsam.has(token) : null));
  return tokens.map((token, index) => ({
    ...token,
    gemeinsam: markiert[index] ?? hatNachbarn(markiert, index),
  }));
};

export const vergleiche = (text, vergleichstext, laenge = 3) => {
  const tokens = zerlege(text);
  return mitZwischenraeumen(tokens, gemeinsameWorte(tokens, vergleichstext, laenge));
};

export const anteilGemeinsam = (text, vergleichstext, laenge = 3) => {
  const tokens = zerlege(text);
  const gesamt = woerter(tokens).length;
  return gesamt ? gemeinsameWorte(tokens, vergleichstext, laenge).size / gesamt : 0;
};

const ZITAT = /„[^“”"]*[“”"]|"[^"]*"|»[^«]*«/g;

export const ohneZitate = (text) => text.replace(ZITAT, " · ");

const schliesstAn = (lauf, token) => lauf?.gemeinsam === token.gemeinsam;

export const laeufe = (tokens) =>
  tokens.reduce((bisher, token) => {
    const letzter = bisher.at(-1);
    return schliesstAn(letzter, token)
      ? [...bisher.slice(0, -1), { ...letzter, tokens: [...letzter.tokens, token] }]
      : [...bisher, { gemeinsam: token.gemeinsam, tokens: [token] }];
  }, []);

export const gemeinsameStellen = (text, vergleichstext, laenge) =>
  laeufe(vergleiche(text, vergleichstext, laenge))
    .filter((lauf) => lauf.gemeinsam)
    .map((lauf) => lauf.tokens.map((token) => token.roh).join("").trim());
