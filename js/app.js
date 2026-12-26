const $ = (s) => document.querySelector(s);
const ext = 'target="_blank" rel="noopener"';
$("#list").innerHTML = projects
  .map(
    ({
      cat,
      title,
      repo,
      tags,
      es,
      en,
      body,
      english,
      icon,
      url,
      cta,
      englishCTA,
    }) => {
      const base = "https://github.com/poblo-13/" + repo;
      return `<details data-filter="${cat}"><summary><span class="icon"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7"><path d="${icon}"/></svg></span><div><h3 data-en="${title === "Pizzería" ? "Pizzeria" : title}">${title}</h3><p data-en="${en}">${es}</p></div><div class="tags">${tags.map((x) => "<span>" + x + "</span>").join("")}</div><span class="plus" aria-hidden="true"></span></summary><div class="detail"><p data-en="${english}">${body}</p><div class="actions"><a class="action primary" ${ext} href="${url.startsWith("https") ? url : base + "/" + url}" data-en="${englishCTA}">${cta}</a><a class="action" ${ext} href="${base}" data-en="Source code">Código fuente</a></div></div></details>`;
    },
  )
  .join("");
// Filtros de proyectos
const filters = document.querySelectorAll(".filters button");
filters.forEach(
  (b, i) =>
    (b.onclick = () => {
      filters.forEach((x) => x.setAttribute("aria-pressed", x === b));
      document
        .querySelectorAll("details")
        .forEach((d) => (d.hidden = !!i && Number(d.dataset.filter) !== i));
    }),
);
// Idioma de la interfaz
const translations = document.querySelectorAll("[data-en]");
translations.forEach((e) => (e.dataset.es = e.textContent));
function setLanguage(lang) {
  document.documentElement.lang = lang;
  translations.forEach((e) => (e.textContent = e.dataset[lang]));
  $("#lang").setAttribute("aria-label", lang === "es" ? "English" : "Español");
  document.title =
    "Pablo Pilar Rojas | " + (lang === "es" ? "Portafolio" : "Portfolio");
}
$("#lang").onclick = () => {
  const lang = document.documentElement.lang === "es" ? "en" : "es";
  setLanguage(lang);
  try {
    localStorage.setItem("portfolio-language", lang);
  } catch {}
};
try {
  if (localStorage.getItem("portfolio-language") === "en") setLanguage("en");
} catch {}
function place(id, coords, color) {
  $(id).innerHTML = coords
    .map(
      ([x, y]) =>
        `<g transform="translate(${x} ${y})"><ellipse rx="16" ry="8" cy="9" fill="#002d42" opacity=".32"/><path d="M-12 -1v7a12 7 0 0 0 24 0v-7" fill="#052743"/><ellipse rx="12" ry="7.5" fill="${color}" stroke="white" stroke-width="2"/><ellipse rx="4" ry="2.5" fill="white" opacity=".8"/></g>`,
    )
    .join("");
}
place(
  "#players",
  [
    [219, 280],
    [280, 315],
    [334, 165],
    [412, 235],
    [468, 157],
    [521, 194],
    [396, 97],
  ],
  "#3385f1",
);
place(
  "#team",
  [
    [167, 266],
    [243, 201],
    [343, 267],
    [455, 207],
    [399, 132],
    [301, 239],
    [250, 339],
  ],
  "#04334a",
);
const route = $("#route"),
  ball = $("#ball"),
  lengthPath = route.getTotalLength();
let frame;
$("#play").onclick = () => {
  cancelAnimationFrame(frame);
  let start = performance.now(),
    reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tick(now) {
    let p = Math.min(1, Math.max(0, (now - start) / 3500));
    if (reduced) p = [0, 0.197, 0.418, 0.638, 0.82, 1][Math.floor(p * 5)];
    const pt = route.getPointAtLength(lengthPath * p);
    ball.setAttribute("transform", "translate(" + pt.x + " " + pt.y + ")");
    if (p < 1) frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
};
