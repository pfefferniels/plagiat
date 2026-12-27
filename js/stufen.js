import { nachweis } from "./quellen.js";
import { STUFEN } from "./uebungen-daten.js";

const FORMEN = `
  <p>„Wer geistiges Eigentum anderer in seine Arbeit übernimmt, ohne dieses als die Ideen oder Ergebnisse anderer zu kennzeichnen und somit als die eigenen ausgibt, begeht ein Plagiat.“ So steht es im Lernmodul der Fakultät. In der Praxis begegnen dir vor allem diese Formen:</p>
  <dl class="begriffe">
    <dt>Übernahme ohne Nachweis</dt><dd>Wortlaut, Gedanke oder Information stammen von jemand anderem, und das steht nirgends.</dd>
    <dt>Verunglückte Paraphrase</dt><dd>Die Vorlage ist genannt, der Text folgt ihr aber fast Wort für Wort.</dd>
    <dt>Scheinparaphrase</dt><dd>„Vgl.“ kündigt eine sinngemäße Wiedergabe an, tatsächlich ist die Stelle wörtlich übernommen.</dd>
    <dt>Bauernopfer</dt><dd>Die Vorlage wird für ein Detail genannt. Dass viel mehr aus ihr stammt, bleibt verborgen.</dd>
    <dt>Übersetzung ohne Nachweis</dt><dd>Ein fremdsprachiger Text wird übersetzt und als eigener ausgegeben.</dd>
  </dl>
  <p>Nicht jeder dieser Fehler ist schon ein Plagiat. „Plagiat“ ist die Bewertung, der Fehler im Text ist der Befund. In der Verfahrensordnung der Universität Tübingen heißt es: „unbefugte Verwertung unter Anmaßung der Autorschaft“.</p>`;

export const STUFENFOLGE = [
  {
    id: "auftakt", titel: "Schätzen", titelVerborgen: true,
    fazit: "Sorgfältig aussehende Fußnoten sagen noch nichts darüber, wer im Text spricht.",
  },
  {
    id: "vergleichen", titel: "Vergleichen",
    einleitung: FORMEN,
    belege: [["ilias"], ["arbeitsblatt"], ["workshop"], ["verfahrensordnung", "hier S. 195"]],
    fazit: "Drei Fragen genügen meist: Ist klar, wer spricht? Sind es eigene Worte oder ein gekennzeichnetes Zitat? Führt der Nachweis zur richtigen Stelle?",
  },
  {
    id: "spuren", titel: "Verstehen",
    einleitung: "<p>Übernommene Texte verraten sich oft durch Kleinigkeiten. Hier siehst du vier Stellen, an denen beim Abschreiben etwas schiefging. Sie zeigen auch, warum Plagiate der Sache schaden.</p>",
    fazit: "Wer paraphrasiert, muss verstehen. Wer abschreibt, übernimmt auch Fehler und erzeugt neue.",
  },
  {
    id: "kommission", titel: "Bewerten",
    einleitung: `<p>Der Fall betrifft unser Fach. Mathias Döpfner wurde 1990 in Frankfurt mit einer musikwissenschaftlichen Arbeit promoviert: <i>Musikkritik in Deutschland nach 1945</i>. 2022 wurde der Vorwurf laut, er habe Teile aus einer Dissertation von Helmut Andres (1938) übernommen. Die Universität setzte eine Kommission ein und hat deren Beschluss veröffentlicht.</p>
      <p>Du bekommst sieben Punkte aus dem Beschluss. Entscheide zuerst selbst, dann siehst du, was die Kommission geschrieben hat. Du kannst mit guten Gründen anderer Meinung sein.</p>`,
    belege: [["beschluss"]],
    fazit: "Die Grenze zwischen Fachwissen und fremder Leistung ist oft eine Frage des Urteils. Genau deshalb hilft im Zweifel ein Nachweis.",
  },
  {
    id: "werkstatt", titel: "Probieren",
    einleitung: "<p>Entscheide, was einen Nachweis braucht, wähle die passende Fußnote nach Gardner und Springfeld und schreibe am Ende selbst eine Paraphrase.</p>",
    fazit: "Vollständiger Nachweis beim ersten Mal, danach Kurztitel. „Zit. nach“, wenn du das Original nicht gesehen hast.",
  },
  {
    id: "vorbeugen", titel: "Vorbeugen",
    einleitung: "<p>Die meisten dieser Situationen entstehen lange vor der Abgabe. Was tust du?</p>",
    fazit: "Trenne beim Exzerpieren Zitat, Zusammenfassung und eigene Idee. Dann erledigt sich vieles von selbst.",
  },
].map((stufe) => ({ ...stufe, uebungen: STUFEN[stufe.id] }));

const beleg = ([key, stelle]) => nachweis(key, stelle);
export const belegtext = (belege = []) => belege.map(beleg).join(" ");
