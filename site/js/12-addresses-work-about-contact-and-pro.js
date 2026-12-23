/* Addresses: #work, #about, #contact, and #<project slug> for each case study. */
(function (App) {
  const views = { work: "view-work", project: "view-project", about: "view-about" };
  history.scrollRestoration = "manual";
  let current = null;          // { view, slug }
  let cameFromWork = false;

  const parse = () => {
    const key = decodeURIComponent(location.hash.slice(1));
    const project = App.isNext(key) ? App.nextCase(key) : window.PROJECTS.find(p => p.slug === key);
    if (project) return { view: "project", project, slug: project.slug };
    return { view: views[key] && key !== "project" ? key : "work" };
  };

  function route() {
    const next = parse();
    const prev = current;
    if (prev && prev.view === next.view && prev.slug === next.slug) return;

    let from = null;           // where the travelling image starts
    if (prev && prev.view === "work") {
      /* Never come back to a black screen: stop just above the footer. */
      App.overview.state.scrollY = Math.max(0, Math.min(scrollY, document.querySelector(".foot").offsetTop - innerHeight));
      if (next.view === "project") {
        const box = App.overview.box(next.slug);
        const rect = box && box.getBoundingClientRect();
        /* From the menu the tile may be far down the page: then nothing travels. */
        if (rect && rect.bottom > 0 && rect.top < innerHeight) from = { box, rect };
      }
      cameFromWork = next.view === "project";
    }
    let back = null;
    if (prev && prev.view === "project") {
      const box = document.querySelector("#view-project .hero .media");
      if (next.view === "work" && box) back = { box: box.cloneNode(true), rect: box.getBoundingClientRect() };
      App.project.clear();
    }
    if (prev && prev.view === "about") App.story.reset();

    Object.entries(views).forEach(([k, id]) => document.getElementById(id).hidden = k !== next.view);
    document.body.dataset.view = next.view;
    document.querySelectorAll("[data-nav]").forEach(a => {
      const on = a.dataset.nav === (App.isNext(next.slug) ? "contact" : next.view === "project" ? "work" : next.view);
      on ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current");
    });

    const site = window.SITE.name;
    if (next.view === "project") {
      const hero = App.project.render(next.project);
      scrollTo(0, 0);
      if (from) App.project.travel(from.box, from.rect, hero);
      document.title = next.project.title + " | " + site;
      if (prev) (document.querySelector(".case-bar h1")||document.querySelector(".cs-title")).focus({ preventScroll: true });
    } else {
      if (next.view === "about") App.about.render();
      scrollTo(0, next.view === "work" ? App.overview.state.scrollY : 0);
      document.title = next.view === "work" ? site : next.view[0].toUpperCase() + next.view.slice(1) + " | " + site;
      if (back && prev.slug) {
        const target = App.overview.box(prev.slug);
        if (target) {
          const r = target.getBoundingClientRect();
          const off = r.bottom < 0 || r.top > innerHeight;
          if (off && App.isNext(prev.slug)) { current = { view: next.view, slug: next.slug }; return; }
          if (off) target.scrollIntoView({ block: "center" });
          App.project.travel(back.box, back.rect, target);
          const link = App.overview.link(prev.slug);
          link && link.focus({ preventScroll: true });
        }
      }
    }
    current = { view: next.view, slug: next.slug };
  }

  function close() {
    if (cameFromWork) { cameFromWork = false; history.back(); }
    else location.hash = "work";
  }

  /* "Small talk" in any menu stays on the page and glides down to the footer. */
  document.addEventListener("click", e => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const talk = e.target.closest('.head-nav a[data-nav="contact"], .ink-top a[href="#contact"], .pocket nav a[href="#contact"]');
    if (!talk) return;
    e.preventDefault();
    if (talk.closest(".head-nav")) { talk.classList.add("went"); if (e.detail) talk.blur(); }
    const down = () => scrollTo({ top: document.documentElement.scrollHeight, behavior: App.reduced.matches ? "auto" : "smooth" });
    setTimeout(down, 30);
    /* Pictures can lengthen the page on the way down, so finish the last bit. */
    setTimeout(() => { const gap = document.documentElement.scrollHeight - innerHeight - scrollY; if (gap > 2 && gap < 600) down(); }, 1300);
  }, true);

  document.addEventListener("click", e => {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey) return;
    if (e.target.closest("[data-close]")) return close();
    if (e.target.closest("[data-skip]")) { e.preventDefault(); return document.getElementById("main").focus(); }
    /* Moving between projects replaces the history entry, so Close still returns to the grid. */
    const swap = e.target.closest("[data-swap]");
    if (swap) { e.preventDefault(); try { history.replaceState(null, "", swap.getAttribute("href")); } catch (err) { location.hash = swap.getAttribute("href"); }
      return route(); }
    /* "Work" from the About page returns to where you were in the grid. */
    const same = e.target.closest('a[href="#work"]');
    if (same && current.view === "work") { e.preventDefault(); scrollTo({ top: 0, behavior: App.reduced.matches ? "auto" : "smooth" }); }
  });

  document.addEventListener("keydown", e => {
    if (e.metaKey || e.ctrlKey || e.altKey || document.querySelector("dialog[open]") || e.target.closest("video,input,textarea")) return;
    if (current.view === "project") {
      if (e.key === "Escape") close();
      const rel = e.key === "ArrowRight" ? "next" : e.key === "ArrowLeft" ? "prev" : null;
      if (rel) document.querySelector(`[rel="${rel}"]`).click();
    } else if (current.view === "work" && /^[1-5]$/.test(e.key)) App.overview.setSize(+e.key);
  });

  addEventListener("hashchange", route);
  addEventListener("popstate", route);
  route();
})(window.App);
