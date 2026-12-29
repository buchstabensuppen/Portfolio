/* Small shared helpers. */
window.App = window.App || {};
/* Where a picture or film lives: images/<case>/<file>. The file name starts with the case it belongs to. */
App.img = function (name) {
  var dirs = [["gz-", "more-green-less-heat"], ["sv-", "stormvloed"], ["sd-", "summer-of-dreams"], ["sc-", "suffrage-cake"], ["kbw-", "kinderboekenweek"], ["ooo-", "out-of-office"], ["fc-", "flat-country"], ["fp-", "fifteen-percent"], ["sb-", "summer-of-brothers-sisters"], ["re-", "arte-re"], ["dm-", "datamonster"], ["cm-", "citizenm"]];
  for (var i = 0; i < dirs.length; i++) if (name.indexOf(dirs[i][0]) === 0) return "images/" + dirs[i][1] + "/" + name;
  return "images/just-identity/" + name;
};

(function (App) {
  App.reduced = matchMedia("(prefers-reduced-motion: reduce)");
  App.hover = matchMedia("(hover: hover) and (pointer: fine)");

  App.el = function (tag, attrs, ...kids) {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v === undefined || v === null || v === false) continue;
      if (k === "class") node.className = v;
      else node.setAttribute(k, v === true ? "" : v);
    }
    node.append(...kids.flat().filter(k => k !== null && k !== undefined && k !== false));
    return node;
  };

  App.ratio = function (r) {
    const [w, h] = String(r || "4:5").split(":").map(Number);
    return w / h;
  };

  /* A sized box that holds one image; reserves its space before the file loads. */
  App.media = function (item, opts) {
    opts = opts || {};
    const [w, h] = String(item.ratio || "4:5").split(":").map(Number);
    const img = App.el("img", {
      src: item.src, srcset: item.srcset, sizes: item.srcset ? (opts.sizes || "100vw") : null,
      alt: item.alt || "", width: w * 100, height: h * 100,
      loading: opts.eager ? "eager" : "lazy", decoding: "async"
    });
    const box = App.el("span", { class: "media" }, img);
    box.style.setProperty("--r", w / h);
    return box;
  };

  /* The size of the creative setup. */
  App.size = n => n === 1 ? { name: "Independent", text: "One person." }
    : n < 6 ? { name: "Small collaboration", text: "A few good brains." }
    : { name: "Full production", text: "A whole creative collective." };

  /* A matter of scale: the five dots, by how many people made a project (you included). */
  App.SCALES = ["one person", "two people", "three people", "four people", "five or more people"];
  App.scaleOf = p => Math.min(5, 1 + (p.collaborators || []).length);

  /* Across borders: which projects belong to which filter. Move a name to change it. */
  App.BORDERS = {
    swiss: ["tibits", "kleine-brunegg", "kolliker-immobilien", "walk-in-closet", "anergo"],
    dutch: ["flat-country", "nederland-leest", "datamonster", "suffrage-cake", "fifteen-percent", "agom", "kinderboekenweek", "ourdomain", "just-identity", "bevrijdingsfestival", "naturalis-bugs", "hans-brinker", "mytomorrows", "opkop", "stormvloed", "de-sleutels", "naturalis-closed", "out-of-office"],
    international: ["arte-re", "summer-of-brothers-sisters", "citizenm"]
  };

  App.team = function (project) {
    if (!project.collaborators) return null;
    const n = (project.collaborators || []).length + 1;
    const label = App.size(n).name + ", " + (n === 1 ? "one person" : n + " people");
    return App.el("span", { class: "team", role: "img", "aria-label": label, title: label },
      Array.from({ length: n }, () => App.el("i")));
  };

  App.animate = function (node, frames, ms) {
    if (App.reduced.matches || !node.animate) return null;
    return node.animate(frames, { duration: ms || 520, easing: "cubic-bezier(.2,.7,.1,1)" });
  };
})(window.App);
