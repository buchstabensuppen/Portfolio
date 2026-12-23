/* The overview: grid, filters and the five dot scales. */
(function (App) {
  const el = App.el;
  /* Columns for the five dots, by screen width. Change these to retune the grid. */
  const COLUMNS = [
    { max: 699,      cols: [5, 4, 3, 2, 1],  start: 3 },
    { max: 1023,     cols: [6, 4, 3, 2, 1],  start: 3 },
    { max: 1599,     cols: [8, 6, 4, 2, 1],  start: 3 },
    { max: 2199,     cols: [10, 8, 5, 3, 1], start: 3 },
    { max: Infinity, cols: [12, 9, 6, 4, 1], start: 3 }
  ];
  /* How much text each dot shows (see css/overview.css). */
  const DETAIL = ["1", "1b", "2", "3", "4"];
  const range = () => COLUMNS.find(c => innerWidth <= c.max);

  const store = {
    get() { try { return JSON.parse(sessionStorage.getItem("sl-view")) || {}; } catch (e) { return {}; } },
    set(v) { try { sessionStorage.setItem("sl-view", JSON.stringify(v)); } catch (e) {} }
  };
  const saved = store.get();
  const state = { filter: saved.filter || "all", size: saved.size || null, scrollY: 0 };
  const size = () => state.size || range().start;
  /* A filter remembered from an earlier version may no longer exist. */
  if (String(state.filter).startsWith("time:") || /^curious:(small|heart)$/.test(state.filter)) state.filter = "all";
  const persist = () => store.set({ filter: state.filter, size: state.size });

  const grid = document.querySelector(".grid");
  const readout = document.querySelector(".readout");
  const status = document.getElementById("status");
  const filterButtons = [...document.querySelectorAll("[data-filter]")];
  const scaleButtons = [...document.querySelectorAll("[data-scale]")];
  const tiles = new Map();

  const matches = (p, f) => f === "all" || (f.startsWith("curious:land-") ? App.BORDERS[f.slice(13)].includes(p.slug) : f.startsWith("curious:scale-") ? App.scaleOf(p) === +f.slice(14) : f.startsWith("curious:") ? (p.curious || []).includes(f.slice(8)) : p.categories.includes(f));

  function showReadout(p) {
    if (p && App.isNext(p.slug)) p = null;
    readout.replaceChildren();
    if (!p) { const q = window.SITE.curious.find(c => "curious:" + c.key === state.filter), k = /^curious:scale-(\d)$/.exec(state.filter), land = /^curious:land-(\w+)$/.exec(state.filter); readout.textContent = q ? q.text : land ? "Across borders: " + land[1].charAt(0).toUpperCase() + land[1].slice(1) + "." : k ? "A matter of scale: " + App.SCALES[k[1] - 1] + "." : ""; return; }
    /* Four fields: project, client, category, creative challenge. Placeholders show what is still missing. */
    readout.append(
      el("b", {}, p.title),
      el("span", {}, p.client || "[Client]"),
      el("span", {}, p.discipline || "[Category]"),
      el("span", { class: "r3" }, p.challenge || "[Creative challenge]"));
  }

  /* Hover: play the preview film. Mouse only. */
  function preview(tile, p) {
    let video = null;
    const box = tile.querySelector(".media");
    const start = () => {
      showReadout(p);
      if (!App.hover.matches || App.reduced.matches) return;
      if (p.hoverImage && !(tile.closest(".grid") && tile.closest(".grid").dataset.size === "4")) { video = el("img", { class: "hov", src: p.hoverImage, alt: "", "aria-hidden": "true", decoding: "async" }); video.style.cssText = "position:absolute;inset:0;width:100%;height:100%;object-fit:cover"; box.append(video); }
      if (p.preview) {
        video = el("video", { src: p.preview, muted: true, loop: true, playsinline: true, "aria-hidden": "true" });
        video.muted = true; box.append(video); video.play().catch(() => {});
      }
    };
    const stop = () => {
      showReadout(null); 
      if (video) { video.remove(); video = null; }
    };
    tile.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") start(); });
    tile.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") stop(); });
    tile.addEventListener("focusin", () => showReadout(p));
    tile.addEventListener("focusout", () => showReadout(null));
    tile.addEventListener("click", stop);
  }

  /* A round button over the drawn cross: it starts an email, the rest of the tile opens as before. */
  function mailPlus(tile, link) {
    const address = (window.SITE.contact.find(c => c.label === "Email") || {}).href;
    if (!address || !window.ResizeObserver) return;
    const plus = el("a", { class: "tile-plus", href: address + "?subject=" + encodeURIComponent("Untitled project"),
      "aria-label": "Email me about an untitled project" });
    tile.append(plus);
    const place = () => {
      const img = link.querySelector(".frame img:not(.wide)"), box = link.querySelector(".frame .media");
      if (!img || !box) return;
      const r = box.getBoundingClientRect(), t = tile.getBoundingClientRect();
      if (!r.width) return;
      /* The card is 3:2 inside its box; the cross sits at the middle, 38% down. */
      const h = Math.min(r.height, r.width / 1.5), size = Math.max(36, h * .34);
      Object.assign(plus.style, { width: size + "px", height: size + "px",
        left: r.left - t.left + r.width / 2 - size / 2 + "px", top: r.top - t.top + (r.height - h) / 2 + h * .38 - size / 2 + "px" });
    };
    const watch = new ResizeObserver(place);
    watch.observe(tile); watch.observe(link);
    addEventListener("resize", place);
  }

  function build() {
    /* The next project (two tiles) is always built last, and no filter ever hides it. */
    [...window.PROJECTS, ...App.nextProjects].forEach((p, n) => {
      const link = el("a", { href: "#" + p.slug, "aria-label": [p.title, p.client, p.discipline, p.year].filter(Boolean).join(", ") },
        el("span", { class: "frame" }, App.media(p.cover, { eager: n < 16, sizes: "(max-width:699px) 50vw, 25vw" })),
        el("span", { class: "meta" },
          el("b", {}, el("span", {}, p.title), App.team(p)),
          el("span", { class: "info" }, el("span", {}, p.client), el("span", {}, p.discipline), el("span", {}, p.year))));
      const tile = el("li", { class: "tile" }, link);
      /* Optional horizontal image for the full page view ("wide" in projects.js). */
      if (p.wide) {
        const box = link.querySelector(".media");
        box.classList.add("has-wide");
        box.append(el("img", { class: "wide", src: p.wide.src, alt: p.wide.alt || "", loading: "lazy", decoding: "async" }));
      }
      tile.style.setProperty("--r", App.ratio(p.cover.ratio));
      preview(tile, p);
      tiles.set(p.slug, tile);
      grid.append(tile);
      if (App.isNext(p.slug)) mailPlus(tile, link);
    });
    filterButtons.forEach(b => {
      const f = b.dataset.filter;
      b.append(el("sup", {}, String(window.PROJECTS.filter(p => matches(p, f)).length)));
      b.addEventListener("click", () => setFilter(f));
    });
  }

  const boxOf = tile => tile.querySelector(".media");
  const visibleTiles = () => [...tiles.values()].filter(t => !t.hidden);
  const rects = () => new Map(visibleTiles().map(t => [t, boxOf(t).getBoundingClientRect()]));
  const near = r => r.bottom > -innerHeight * .5 && r.top < innerHeight * 1.5;

  /* Move every image from where it was to where it now is. */
  function flip(before) {
    visibleTiles().forEach(t => {
      const box = boxOf(t), now = box.getBoundingClientRect(), was = before.get(t);
      box.getAnimations && box.getAnimations().forEach(a => a.cancel());
      if (!was) {                       // newly arrived: grows out of a point
        if (near(now)) {
          box.style.transformOrigin = "50% 50%";
          const a = App.animate(box, [{ transform: "scale(0)" }, { transform: "scale(1)" }]);
          const reset = () => box.style.transformOrigin = "";
          a ? a.onfinish = reset : reset();
        }
        return;
      }
      if (!near(now) && !near(was)) return;
      App.animate(box, [
        { transform: `translate(${was.left - now.left}px,${was.top - now.top}px) scale(${was.width / now.width})` },
        { transform: "none" }]);
      const meta = t.querySelector(".meta");
      App.animate(meta, [{ opacity: 0 }, { opacity: 0, offset: .6 }, { opacity: 1 }]);
    });
  }

  const shownImg = t => [...boxOf(t).querySelectorAll("img")].find(i => getComputedStyle(i).display !== "none");
  const snapshot = () => new Map(visibleTiles().map(t => {
    const i = shownImg(t);
    return [t, { r: boxOf(t).getBoundingClientRect(), src: i ? i.currentSrc || i.src : "" }];
  }));
  const central = shot => {
    const far = v => Math.hypot(v.r.left + v.r.width / 2 - innerWidth / 2, v.r.top + v.r.height / 2 - innerHeight / 2);
    const first = [...shot].sort((a, b) => far(a[1]) - far(b[1]))[0];
    return first && first[0];
  };
  let stage = null;
  const clearStage = () => { if (stage) { stage.remove(); stage = null; grid.style.visibility = ""; } };

  /* Every change of dot is one camera move: zooming in for a bigger dot, out for a smaller one.
     The image in the middle of the screen travels to its new place. The old grid flies along with the
     camera and fades; the new grid arrives from the same move. */
  function zoom(before, after, hero, into) {
    const tools = document.querySelector(".tools");
    const head = document.querySelector(".head").offsetHeight;
    const under = getComputedStyle(tools).position === "sticky" ? Math.max(head, tools.getBoundingClientRect().bottom) : head;
    const A = before.get(hero).r, B = after.get(hero).r;
    let k = B.width / A.width;
    k = into ? Math.max(k, 1.3) : Math.min(k, 1 / 1.3);
    /* Where the camera that turns "from" into "to" puts the rectangle r. */
    const camera = (r, from, to, f) => ({
      left: to.left + to.width / 2 + (r.left - from.left - from.width / 2) * f,
      top: to.top + to.height / 2 + (r.top - from.top - from.height / 2) * f,
      width: r.width * f, height: r.height * f
    });
    const box = r => ({ left: r.left + "px", top: r.top - under + "px", width: r.width + "px", height: r.height + "px" });
    const opts = { duration: 1000, easing: "cubic-bezier(.76,0,.24,1)", fill: "both" };
    stage = el("div", { class: "zoomer", "aria-hidden": "true" });
    stage.style.top = under + "px";
    const card = (from, to, src, fade) => {
      const c = el("span", {}, el("img", { src, alt: "" }));
      stage.append(c);
      c.animate([box(from), box(to)], opts);
      if (fade) c.animate(fade.map(([offset, opacity]) => ({ offset, opacity })), { duration: opts.duration, fill: "both" });
      return c;
    };
    before.forEach((v, t) => {
      if (t !== hero && near(v.r)) card(v.r, camera(v.r, A, B, k), v.src, [[0, 1], [.3, 1], [.6, 0], [1, 0]]);
    });
    after.forEach((v, t) => {
      if (t !== hero && near(v.r)) card(camera(v.r, B, A, 1 / k), v.r, v.src, [[0, 0], [.4, 0], [.75, 1], [1, 1]]);
    });
    const c = card(A, B, before.get(hero).src);
    if (after.get(hero).src !== before.get(hero).src) {
      const next = el("img", { src: after.get(hero).src, alt: "" });
      c.append(next);
      next.animate([{ opacity: 0 }, { opacity: 0, offset: .35 }, { opacity: 1, offset: .7 }, { opacity: 1 }], opts);
    }
    grid.style.visibility = "hidden";
    document.body.append(stage);
    const mine = stage;
    setTimeout(() => { if (stage === mine) clearStage(); }, 1020);
  }

  function layout() {
    const s = size();
    grid.style.setProperty("--cols", range().cols[s - 1]);
    grid.dataset.size = DETAIL[s - 1];
    scaleButtons.forEach(b => {
      const on = +b.dataset.scale === s;
      b.setAttribute("aria-checked", on);
      b.tabIndex = on ? 0 : -1;
    });
    filterButtons.forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === state.filter));
    const ask = document.querySelector(".curious-open");
    ask.setAttribute("aria-pressed", /^curious:/.test(state.filter));
  }

  function apply(filter) {
    window.PROJECTS.forEach(p => { tiles.get(p.slug).hidden = !matches(p, filter); });
  }

  let run = 0;
  function setFilter(filter) {
    if (filter === state.filter) return;
    const id = ++run;
    state.filter = filter; persist(); layout(); showReadout(null);
    const count = window.PROJECTS.filter(p => matches(p, filter)).length;
    status.textContent = count + " projects shown";
    const leaving = visibleTiles().filter(t => {
      const p = window.PROJECTS.find(q => tiles.get(q.slug) === t);
      return p && !matches(p, filter) && near(boxOf(t).getBoundingClientRect());
    });
    const finish = () => {
      if (id !== run) return;
      const before = rects();
      apply(filter);
      leaving.forEach(t => { boxOf(t).style.transform = ""; boxOf(t).style.transformOrigin = ""; });
      const bar = document.querySelector(".head").offsetHeight;
      if (scrollY > bar && grid.getBoundingClientRect().top < 0) scrollTo(0, 0);
      flip(before);
      App.footer && App.footer.stayOut();
    };
    if (!leaving.length || App.reduced.matches) return finish();
    leaving.forEach(t => {
      const box = boxOf(t);
      box.style.transformOrigin = "50% 50%"; box.style.transform = "scale(0)";
      App.animate(box, [{ transform: "scale(1)" }, { transform: "scale(0)" }], 200);
    });
    setTimeout(finish, 200);
  }

  function setSize(s) {
    s = Math.min(5, Math.max(1, s));
    if (s === size()) return;
    clearStage();
    const from = size();
    visibleTiles().forEach(t => boxOf(t).getAnimations && boxOf(t).getAnimations().forEach(a => a.cancel()));
    const before = snapshot();
    /* The camera follows the image in the middle of the screen. */
    const anchor = central(before);
    state.size = s; persist(); layout();
    if (anchor) {
      const now = boxOf(anchor).getBoundingClientRect(), was = before.get(anchor).r;
      if (s === 5) {
        /* Full page view: bring one image exactly into the screen. */
        const tools = document.querySelector(".tools");
        const under = document.querySelector(".head").offsetHeight + (getComputedStyle(tools).position === "sticky" ? tools.offsetHeight : 0);
        scrollBy(0, anchor.getBoundingClientRect().top - under);
      } else if (scrollY > 0) {
        scrollBy(0, now.top + now.height / 2 - was.top - was.height / 2);
      }
    }
    status.textContent = "Scale " + s + " of 5";
    App.footer && App.footer.stayOut();
    if (anchor && !App.reduced.matches && grid.animate) zoom(before, snapshot(), anchor, s > from);
  }
  addEventListener("hashchange", clearStage);

  scaleButtons.forEach(b => {
    b.addEventListener("click", () => setSize(+b.dataset.scale));
    b.addEventListener("keydown", e => {
      const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      const next = (size() - 1 + step + 5) % 5 + 1;
      setSize(next); scaleButtons[next - 1].focus();
    });
  });

  /* Pinch the grid: spread for bigger, pinch for smaller. */
  let pinch = null;
  const spread = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  grid.addEventListener("touchstart", e => { if (e.touches.length === 2) pinch = spread(e.touches); }, { passive: true });
  grid.addEventListener("touchmove", e => {
    if (!pinch || e.touches.length !== 2) return;
    const d = spread(e.touches), k = d / pinch;
    if (k > 1.3 || k < .77) { setSize(size() + (k > 1 ? 1 : -1)); pinch = d; }
  }, { passive: true });
  grid.addEventListener("touchend", () => { pinch = null; }, { passive: true });

  addEventListener("resize", () => layout());

  build(); apply(state.filter); layout(); showReadout(null);

  App.overview = {
    state, setSize, setFilter,
    box: slug => { const t = tiles.get(slug); return t && !t.hidden ? boxOf(t) : null; },
    link: slug => { const t = tiles.get(slug); return t && t.querySelector("a"); },
    /* Projects in the current filter, for previous / next. */
    list: () => window.PROJECTS.filter(p => matches(p, state.filter))
  };
})(window.App);
