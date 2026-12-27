// Progress stays in this browser; nothing is sent anywhere.

const SCHLUESSEL = "plagiat-modul-v1";

const lies = () => {
  try {
    return JSON.parse(localStorage.getItem(SCHLUESSEL)) ?? {};
  } catch (fehler) {
    console.warn("Gespeicherter Stand nicht lesbar, beginne neu.", fehler);
    return {};
  }
};

const schreibe = (stand) => {
  try {
    localStorage.setItem(SCHLUESSEL, JSON.stringify(stand));
  } catch (fehler) {
    console.warn("Stand konnte nicht gespeichert werden.", fehler);
  }
};

export const eintrag = (id) => lies()[id];

export const merke = (id, werte) => {
  const stand = lies();
  schreibe({ ...stand, [id]: { ...stand[id], ...werte } });
  document.dispatchEvent(new CustomEvent("stand-geaendert"));
};

export const loesche = () => {
  localStorage.removeItem(SCHLUESSEL);
};
