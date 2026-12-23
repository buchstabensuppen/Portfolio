/* Building blocks for custom case studies (content/cases/*.js).
   Scrolling is never taken over: scenes only read where the page already is. */
(function (App) {
  const el = App.el;
  App.cases = App.cases || {};
  let tracked = [], observers = [], queued = false;

  function update() {
    queued = false;
    tracked.forEach(t => {
      const r = t.node.getBoundingClientRect();
      /* 0 when the scene's top reaches the bars, 1 when its bottom reaches the screen's bottom. */
      const span = r.height - (innerHeight - 88);
      const p = span > 0 ? (88 - r.top) / span : (innerHeight - r.top) / (innerHeight * .8);
      const v = Math.min(1, Math.max(0, p));
      if (v !== t.last) { t.last = v; t.fn(v); }
    });
  }
  const queue = () => { if (!queued && tracked.length) { queued = true; requestAnimationFrame(update); } };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", () => { tracked.forEach(t => t.last = -1); queue(); });

  App.story = {
    el,
    still: () => App.reduced.matches,

    /* fn(0…1) as the scene scrolls by. With reduced motion it is called once, finished. */
    progress(node, fn) {
      if (App.reduced.matches) return fn(1);
      tracked.push({ node, fn, last: -1 }); queue();
    },

    /* A tall scene whose content stays put while you scroll through it. length is in screens. */
    pinned(length, ...children) {
      const inner = el("div", { class: "pin" }, children);
      const scene = el("section", { class: "scene" + (App.reduced.matches ? " still" : "") }, inner);
      scene.style.setProperty("--len", length);
      return scene;
    },

    /* Adds .in when the element first appears. */
    reveal(node) {
      node.classList.add("reveal");
      if (App.reduced.matches) return node.classList.add("in"), node;
      const o = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { node.classList.add("in"); o.disconnect(); } }), { threshold: .25 });
      o.observe(node); observers.push(o);
      return node;
    },

    /* The five parts every case study tells. */
    chapter(heading, body) {
      return App.story.reveal(el("section", { class: "chapter" }, el("h2", {}, heading), el("p", {}, body)));
    },

    reset() { tracked = []; observers.forEach(o => o.disconnect()); observers = []; }
  };
})(window.App);
