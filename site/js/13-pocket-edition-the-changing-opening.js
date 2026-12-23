/* Pocket edition, the changing opening line, "Curious?" and the footer. */
(function (App) {
  const el = App.el, SITE = window.SITE;
  const smooth = () => App.reduced.matches ? "auto" : "smooth";

  document.querySelectorAll("[data-copy]").forEach(n => n.textContent = SITE.copy[n.dataset.copy]);
  document.querySelector(".to-top").addEventListener("click", () => scrollTo({ top: 0, behavior: smooth() }));

  /* The time in both cities, next to their names. */
  const where = document.querySelector(".head-cities");
  const towns = where.textContent.split("/").map(t => t.trim());
  const hour = town => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: town === "Zurich" ? "Europe/Zurich" : "Europe/Amsterdam" }).format(new Date());
  const tellTime = () => { where.textContent = towns.map(t => t === "Zurich" || t === "Amsterdam" ? t + " " + hour(t) : t).join(" / "); };
  tellTime();
  setInterval(tellTime, 5000);

  let line = 0;
  const sig = document.querySelector(".head-sig");
  sig.addEventListener("click", () => {
    line = (line + 1) % SITE.openingLines.length;
    sig.querySelector("span").textContent = SITE.openingLines[line];
    App.animate(sig.querySelector(".dot"), [{ transform: "scale(2)" }, { transform: "scale(1)" }], 300);
  });

  /* While the pointer rests on the claim it asks for a click; once clicked, it shows the new line. */
  sig.addEventListener("click", () => sig.classList.add("told"));
  sig.addEventListener("pointerleave", () => sig.classList.remove("told"));

  /* Closes on a click outside the box, on its close button, or on a link inside the site. */
  function dismissable(dialog) {
    dialog.addEventListener("click", e => {
      const r = dialog.getBoundingClientRect();
      const outside = e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
      if (outside || e.target.closest("[data-shut]") || e.target.closest('a[href^="#"]')) dialog.close();
    });
  }
  const shut = () => el("button", { type: "button", class: "shut", "data-shut": true, "aria-label": "Close" }, el("i"));

  document.querySelector('.head-nav a[data-nav="contact"] .hint').replaceChildren(App.talkScreen());
  document.querySelectorAll(".head-nav a").forEach(link => {
    /* Stay up until the new page is underneath, then step aside unseen. */
    link.addEventListener("click", () => requestAnimationFrame(() => requestAnimationFrame(() => link.classList.add("went"))));
    ["pointerleave", "focus"].forEach(type => link.addEventListener(type, () => link.classList.remove("went")));
  });

  /* ---- What are you curious about? */
  const ask = el("dialog", { class: "ask", "aria-label": "Find your way into the work" }, shut(),
    el("h2", {}, "What are you curious about?"),
    el("h3", { class: "mood" }, "Pick a mood."),
    el("ul", {}, SITE.curious.map(q => {
      const b = el("button", { type: "button" }, el("span", { class: "q" }, q.text), el("span", { class: "n" }, q.note));
      b.addEventListener("click", () => {
        ask.close(); scrollTo(0, 0);
        if (q.key !== "surprise") return App.overview.setFilter("curious:" + q.key);
        location.hash = window.PROJECTS[Math.floor(Math.random() * window.PROJECTS.length)].slug;
      });
      return el("li", {}, b);
    })));

  /* ---- A matter of scale: move the dot along the bar, from pocket-sized to large-scale, and let go */
  const counts = App.SCALES.map((people, i) => window.PROJECTS.filter(p => App.scaleOf(p) === i + 1).length);
  const filled = counts.map((n, i) => n ? i + 1 : 0).filter(Boolean);
  const range = el("input", { type: "range", min: "1", max: "5", step: "1", value: String(filled[0] || 1), "aria-label": "A matter of scale. Press Enter to show the projects." });
  const size = () => {
    const at = +range.value, v = filled.reduce((a, b) => Math.abs(b - at) < Math.abs(a - at) ? b : a, filled[0] || 1), n = counts[v - 1];
    range.value = v;
    range.style.setProperty("--v", v);
    range.setAttribute("aria-valuetext", App.SCALES[v - 1] + ", " + n + (n === 1 ? " project" : " projects"));
  };
  const show = () => { ask.close(); scrollTo(0, 0); App.overview.setFilter("curious:scale-" + range.value); };
  let held = false;
  range.addEventListener("input", size);
  range.addEventListener("pointerdown", () => { held = true; });
  range.addEventListener("pointercancel", () => { held = false; });
  range.addEventListener("pointerup", () => { if (held) { held = false; setTimeout(() => { size(); show(); }, 180); } });
  range.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); show(); } });
  size();
  /* One sign per place: a Swiss cross, a tulip, a globe. */
  const signs = {
    swiss: '<path fill="currentColor" d="M2 2h28v28H2z"/><path style="fill:var(--sign-gap)" d="M13 7h6v6h6v6h-6v6h-6v-6H7v-6h6z"/>',
    dutch: '<path fill="currentColor" d="M7 3l4.5 5L16 2l4.5 6L25 3v9a9 9 0 0 1-18 0z"/><path fill="currentColor" d="M14.500 19h3v12h-3zM14.500 30C8 30 5 26 5 21c6 0 9.500 3 9.500 9z"/>',
    international: '<g fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="16" cy="16" r="13"/><ellipse cx="16" cy="16" rx="6" ry="13"/><path d="M3 16h26"/></g>'
  };
  const sign = key => { const i = el("i", { "aria-hidden": "true" }); i.innerHTML = '<svg viewBox="0 0 32 32">' + (signs[key] || '<circle cx="16" cy="16" r="12" fill="currentColor"/>') + '</svg>'; return i; };
  const lands = Object.keys(App.BORDERS).map(key => {
    const count = App.BORDERS[key].filter(slug => window.PROJECTS.some(p => p.slug === slug)).length;
    const b = el("button", { type: "button", "data-land": key }, sign(key), key.charAt(0).toUpperCase() + key.slice(1), el("span", { class: "n" }, count + (count === 1 ? " project" : " projects")));
    b.addEventListener("click", () => { ask.close(); scrollTo(0, 0); App.overview.setFilter("curious:land-" + key); });
    return b;
  });
  document.querySelector(".curious-open").addEventListener("click", () =>
    lands.forEach(b => b.setAttribute("aria-pressed", App.BORDERS[b.dataset.land].length > 0 && (document.querySelector(".readout").textContent.toLowerCase() === "across borders: " + b.dataset.land + "."))));
  ask.append(el("div", { class: "borders" }, el("h3", {}, "Across borders."), el("div", {}, lands)));
  ask.append(el("div", { class: "scale-of" },
    el("h3", {}, "A matter of scale."),
    el("div", { class: "bar" }, el("span", {}, "Pocket-sized"), range, el("span", {}, "Large-scale"))));
  dismissable(ask);

  /* The wall behind it. It lives only while the box is open. */
  let wall, timer;
  function deal() {
    const covers = window.PROJECTS.map(p => p.cover);
    const h = innerWidth > 699 ? innerWidth * .07 : 52, gap = innerWidth > 699 ? Math.min(44, Math.max(12, innerWidth * .022)) : 10;
    /* Enough covers to fill the window, going round again when they run out. */
    const count = Math.ceil(innerWidth / (h * .9 + gap) * (innerHeight / (h + gap) + 1));
    const tiles = Array.from({ length: count }, (_, i) => App.media(covers[i % covers.length], { eager: true }));
    wall.replaceChildren(...tiles);
    clearInterval(timer);
    if (App.reduced.matches) return;
    const step = () => {
      if (!wall) return;
      /* A few covers pass their places on; everything slides to where it now belongs. */
      const all = [...wall.children], before = all.map(t => t.getBoundingClientRect());
      const pick = [...all.keys()].sort(() => Math.random() - .5).slice(0, Math.max(4, Math.round(count / 4)));
      const order = all.slice();
      pick.forEach((i, k) => { order[pick[(k + 1) % pick.length]] = all[i]; });
      wall.append(...order);
      all.forEach((t, i) => {
        const was = before[i], is = t.getBoundingClientRect();
        if (Math.abs(was.left - is.left) < 1 && Math.abs(was.top - is.top) < 1 && Math.abs(was.width - is.width) < 1) return;
        t.animate([{ transformOrigin: "0 0", transform: "translate(" + (was.left - is.left) + "px," + (was.top - is.top) + "px) scale(" + was.width / is.width + "," + was.height / is.height + ")" }, { transformOrigin: "0 0", transform: "none" }],
          { duration: 520, easing: "cubic-bezier(.6,0,.2,1)" });
      });
    };
    /* It is already moving as the box opens. */
    requestAnimationFrame(step);
    timer = setInterval(step, 650);
  }
  const clear = () => { clearInterval(timer); removeEventListener("resize", deal); if (wall) wall.remove(); wall = null; };
  ask.addEventListener("close", clear);
  document.querySelector(".curious-open").addEventListener("click", () => {
    clear();
    wall = el("div", { class: "shuffle", "aria-hidden": "true" });
    document.body.append(wall);
    deal();
    addEventListener("resize", deal);
    ask.showModal();
  });

  /* ---- Pocket edition: the whole portfolio, business-card sized */
  const corner = el("button", { type: "button", class: "pocket-dot", "aria-label": "Pocket edition", title: "My entire portfolio. In your pocket." },
    el("span", {}, "Pocket edition"), el("i"));
  const pocket = el("dialog", { class: "pocket", "aria-label": "Pocket edition" });
  dismissable(pocket);
  document.body.append(ask, corner, pocket);
  corner.addEventListener("click", () => {
    const pdf = SITE.pocketPdf
      ? el("a", { class: "pocket-pdf", href: SITE.pocketPdf, download: true }, SITE.copy.download + " (PDF)")
      : el("span", {}, SITE.copy.download + " (PDF) downloads from the live site.");
    pocket.replaceChildren(shut(),
      el("p", { class: "pocket-name" }, SITE.name),
      el("h2", {}, SITE.signature),
      el("p", {}, SITE.copy.pocket),
      el("div", { class: "pocket-grid" }, [...window.PROJECTS, ...App.nextProjects].map(p =>
        el("a", { href: "#" + p.slug, "aria-label": p.title, title: p.title }, el("img", { src: p.cover.src, alt: "", loading: "lazy" })))),
      el("nav", {}, el("a", { href: "#work" }, "Work"), " / ", el("a", { href: "#about" }, "Who’s this?"), " / ", el("a", { href: "#contact" }, "Small talk")),
      el("p", {}, SITE.contact.filter(c => c.href).flatMap((c, i) => [i ? " / " : "", el("a", { href: c.href }, c.label)])),
      el("p", {}, pdf));
    pocket.showModal();
    App.animate(pocket, [{ transform: "scale(.04)" }, { transform: "scale(1)" }], 420);
  });
})(window.App);
