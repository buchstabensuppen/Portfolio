/* Case studies. Each block type is one small function; add your own here. */
(function (App) {
  const el = App.el;
  const view = document.getElementById("view-project");

  function figure(item, sizes) {
    const fig = el("figure", {}, App.media(item, { sizes }), item.caption && el("figcaption", {}, item.caption));
    if (item.span) fig.style.setProperty("--span", item.span);
    if (item.start) fig.style.setProperty("--start", item.start);
    return fig;
  }

  const BLOCKS = {
    text: b => el("div", { class: "b b-text" }, b.heading && el("h2", {}, b.heading), el("p", {}, b.body)),
    statement: b => el("p", { class: "b b-statement" }, b.body),
    image: b => el("div", { class: "b b-image b-" + (b.span || "large") },
      figure(Object.assign({}, b, { span: null }))),
    row: b => el("div", { class: "b b-row" }, b.items.map(i => figure(i, "(max-width:699px) 100vw, 60vw"))),
    grid: b => {
      const g = el("div", { class: "b b-grid" }, b.items.map(i => figure(i, "33vw")),
        b.caption && el("p", { class: "cap" }, b.caption));
      g.style.setProperty("--n", b.columns || 3);
      return g;
    },
    video: b => {
      const v = el("video", { src: b.src, poster: b.poster, controls: true, playsinline: true, preload: "none", "aria-label": b.caption || "Film" });
      v.style.aspectRatio = App.ratio(b.ratio || "16:9");
      return el("figure", { class: "b b-video" }, v, b.caption && el("figcaption", {}, b.caption));
    },
    specimen: b => {
      const s = el("p", { class: "sample" }, b.sample);
      if (b.font) s.style.fontFamily = b.font;
      return el("div", { class: "b b-specimen" }, el("h2", {}, b.heading), s, b.note && el("p", { class: "cap" }, b.note));
    }
  };

  function facts(p) {
    const row = (k, v) => el("div", {}, el("dt", {}, k), el("dd", {}, v));
    const others = p.collaborators || [];
    return el("dl", { class: "facts" },
      p.client && row("Client", p.client), p.discipline && row("Discipline", p.discipline), p.year && row("Year", p.year),
      row("Size", p.size ? [App.team(p), el("b", {}, p.size[0]), el("span", {}, p.size[1])] : p.collaborators ? [App.team(p), el("b", {}, App.size(others.length + 1).name), el("span", {}, App.size(others.length + 1).text + (others.length ? " Me, with " + others.join(", ").toLowerCase() + "." : ""))] : "To add"));
  }

  function credits(p) {
    const lines = p.credits || [["Creative lead", "Stephanie Lüscher"],
      ...(p.collaborators || []).map(c => [c, "[collaborator name]"])];
    return el("div", { class: "b b-credits" }, el("h2", {}, "Credits"),
      el("dl", {}, lines.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v)))));
  }

  App.project = {
    render(p) {
      /* The next project closes every selection; after it, the portfolio starts again. */
      const list = App.overview.list(), isNext = App.isNext(p.slug);
      const pool = [...((isNext ? list.length : list.includes(p)) ? list : window.PROJECTS), App.nextProject];
      const i = isNext ? pool.length - 1 : pool.indexOf(p);
      const prev = pool[(i - 1 + pool.length) % pool.length], next = pool[(i + 1) % pool.length];
      const hero = el("div", { class: "hero" }, App.media(p.cover, { eager: true }));
      const custom = p.experience && App.cases[p.experience];
      const stage = custom && el("div", { class: "stage x-" + p.experience });
      view.className = "view case case-" + (custom ? "custom" : p.layout || "campaign");
      view.replaceChildren(
        el("div", { class: "case-bar" },
          el("h1", { tabindex: "-1" }, p.title),
          el("span", {}, p.client),
          el("a", { href: "#" + prev.slug, "data-swap": true, rel: "prev" }, "Previous"),
          el("a", { href: "#" + next.slug, "data-swap": true, rel: "next" }, "Next"),
          el("button", { type: "button", class: "close", "data-close": true, "aria-label": "Close" }, el("span", {}, "Close"), el("i", { class: "dot", "aria-hidden": "true" }))),
        hero, facts(p),
        stage || el("div", { class: "blocks" }, (p.blocks || []).map(b => BLOCKS[b.type] ? BLOCKS[b.type](b) : null)),
        credits(p),
        el("a", { class: "after", href: "#" + next.slug, "data-swap": true },
          el("span", { class: "after-frame" }, App.media(next.cover)), el("span", {}, "Next: " + next.title)));
      if (custom) custom(stage, p, App.story);
      return hero.querySelector(".media");
    },

    clear() { App.story.reset(); view.querySelectorAll("video").forEach(v => v.pause()); view.replaceChildren(); },

    /* One image travels from one box to another: small becomes big, and back. */
    travel(source, fromRect, target) {
      if (App.covering) return;   // the big dot is doing the transition
      const to = target.getBoundingClientRect();
      if (App.reduced.matches || !fromRect.width || !to.width) return;
      const ghost = source.cloneNode(true);
      ghost.querySelectorAll("video").forEach(v => v.remove());
      ghost.className = "media ghost";
      Object.assign(ghost.style, { left: to.left + "px", top: to.top + "px", width: to.width + "px", height: to.height + "px" });
      const line = document.createElement("p");
      line.className = "unfolding"; line.textContent = window.SITE.copy.loading;
      const opening = !!target.closest("#view-project");
      document.body.append(ghost);
      if (opening) document.body.append(line);
      target.style.visibility = "hidden";
      const done = () => { ghost.remove(); line.remove(); target.style.visibility = ""; };
      const a = (App.reduced.matches || !ghost.animate ? null : ghost.animate([
        { transform: `translate(${fromRect.left - to.left}px,${fromRect.top - to.top}px) scale(${fromRect.width / to.width},${fromRect.height / to.height})` },
        { transform: "none" }], { duration: 1250, easing: "cubic-bezier(.65,0,.25,1)" }));
      if (!a) return done();
      a.onfinish = a.oncancel = done;
    }
  };
})(window.App);
