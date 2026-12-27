export const el = (tag, eigenschaften = {}, ...kinder) => {
  const { html, attribute = {}, ...rest } = eigenschaften;
  const knoten = Object.assign(document.createElement(tag), rest);
  Object.entries(attribute).forEach(([name, wert]) => knoten.setAttribute(name, wert));
  if (html !== undefined) knoten.innerHTML = html;
  knoten.append(...kinder.flat().filter((kind) => kind !== null && kind !== undefined && kind !== false));
  return knoten;
};

export const knopf = (text, beiKlick, klasse = "") =>
  el("button", { type: "button", className: klasse, html: text, onclick: beiKlick });
