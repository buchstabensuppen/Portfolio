/* "What does your idea need?", and the email it helps write. */
(function (App) {
  const el = App.el, SITE = window.SITE, NS = "http://www.w3.org/2000/svg";
  const email = SITE.contact.find(c => c.label === "Email");
  let chosen = SITE.needs.slice(), touched = false;
  const mail = App.mail = () => {
    if (!email.href) return null;
    return email.href + (touched && chosen.length ? "?subject=" + encodeURIComponent("An idea") + "&body=" +
      encodeURIComponent("Hi Stephanie,\n\nMy idea might need: " + chosen.join(", ") + ".\n\n") : "");
  };

  App.needs = function () {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 900 900"); svg.setAttribute("aria-hidden", "true");
    const make = (tag, attrs) => { const n = document.createElementNS(NS, tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); return n; };
    const blades = SITE.needs.map(name => {
      const g = make("g", { class: "blade" });
      const t = make("text", { x: 590, y: 14, "text-anchor": "end" }); t.textContent = name;
      g.append(make("rect", { x: -52, y: -51, width: 682, height: 102, rx: 51 }), t);
      svg.append(g);
      return g;
    });
    svg.append(make("circle", { cx: 230, cy: 680, r: 48 }));

    function draw() {
      const on = SITE.needs.filter(n => chosen.includes(n));
      SITE.needs.forEach((name, i) => {
        const k = on.indexOf(name);
        /* Open blades share the fan evenly, from just below level to just past upright. */
        const angle = k < 0 ? 15 : on.length === 1 ? -45 : 15 - k * (120 / (on.length - 1));
        blades[i].style.transform = `translate(230px,680px) rotate(${angle}deg) scale(${k < 0 ? 0 : 1})`;
      });
    }
    const list = el("div", { class: "needs-list", role: "group", "aria-label": "What your idea needs" }, SITE.needs.map(name => {
      const b = el("button", { type: "button", class: "need", "aria-pressed": String(chosen.includes(name)) }, name);
      b.addEventListener("click", () => {
        touched = true;
        chosen = chosen.includes(name) ? chosen.filter(n => n !== name) : SITE.needs.filter(n => n === name || chosen.includes(n));
        list.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", chosen.includes(x.textContent)));
        draw();
      });
      return b;
    }));
    draw();
    return el("section", { class: "needs" }, el("h2", {}, "What does your idea need?"), svg, list);
  };
})(window.App);
