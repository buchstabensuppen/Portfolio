/* Ten ways from the overview grid into one project (preview). Each one is two parts:
   A = what the grid does, B = how the project arrives. The tile's own image always lands as the first image. */
/* From the grid into a project: the camera pushes in on the tile until its picture is the first image. */
(function (App) {
  const el = App.el; window.TXON = true;
  const NAMES = ["Neighbours fade away", "Pushed outward", "Camera push", "Window from the tile", "Row splits open", "Grid collapses into the tile", "Grid becomes the map", "Iris from the tile", "Black room", "The title travels"];
  const cur = 12;
  const EASE = "cubic-bezier(.65,0,.25,1)", EASE2 = "cubic-bezier(.3,0,.1,1)";
  let busy = false;
  const slugs = () => new Set(window.PROJECTS.map(p => p.slug).filter(s => s !== "contact"));
  const anim = (n, f, o) => n.animate(f, Object.assign({ fill: "forwards", easing: EASE }, o));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const until = (fn, max) => new Promise(r => { const t0 = performance.now(); const tick = () => { const v = fn(); if (v || performance.now() - t0 > max) r(v); else requestAnimationFrame(tick); }; tick(); });
  const ctr = r => [r.left + r.width / 2, r.top + r.height / 2];

  async function go(a, x, y) {
    const li = a.closest("li"), grid = document.querySelector("#view-work ul.grid") || li.parentNode;
    const others = [...grid.querySelectorAll(":scope > li")].filter(o => o !== li);
    const media = a.querySelector(".media") || a.querySelector(".frame") || a;
    const r = media.getBoundingClientRect(), [cx, cy] = ctr(r);
    const view = document.getElementById("view-work"), main = document.getElementById("main");
    const info = o => { const b = o.getBoundingClientRect(), [px, py] = ctr(b); const dx = px - cx, dy = py - cy; return { o, b, dx, dy, d: Math.hypot(dx, dy) }; };
    const inf = others.map(info), maxD = Math.max(1, ...inf.map(i => i.d));
    const HH = 76;                                          /* where the first image will sit: just under the project header */
    let phaseA = 700, B = "grow", extra = null;
    const fadeAll = (ms, stag) => inf.forEach(i => anim(i.o, [{ opacity: 1 }, { opacity: 0 }], { duration: ms, delay: stag ? i.d / maxD * stag : 0 }));
    const v = cur;
    if (v === 1) { fadeAll(450, 250); phaseA = 720; }
    if (v === 2) { inf.forEach(i => { const k = (i.d || 1); const m = Math.max(innerWidth, innerHeight) * .7; anim(i.o, [{ transform: "none", opacity: 1 }, { transform: `translate(${i.dx / k * m}px,${i.dy / k * m}px)`, opacity: 0 }], { duration: 650, easing: EASE2 }); }); phaseA = 660; }
    if (v === 3) {
      const s = innerWidth / r.width, tx = -r.left, ty = HH - r.top;
      const t = main || view; t.style.transformOrigin = `${r.left}px ${r.top + scrollY}px`;
      anim(t, [{ transform: "none" }, { transform: `translate(${tx}px,${ty}px) scale(${s})` }], { duration: 1000, easing: "cubic-bezier(.6,0,.2,1)" });
      inf.forEach(i => anim(i.o, [{ opacity: 1 }, { opacity: 1, offset: .35 }, { opacity: 0 }], { duration: 1000 }));
      phaseA = 1000; B = "none"; extra = () => { t.getAnimations().forEach(x => x.cancel()); t.style.transformOrigin = ""; };
    }
    if (v === 4) { fadeAll(260, 0); phaseA = 280; B = "window"; }
    if (v === 5) { inf.forEach(i => { const same = Math.abs(i.dy) < r.height * .6; const t = same ? `translateX(${Math.sign(i.dx) * innerWidth * 1.1}px)` : `translateY(${Math.sign(i.dy) * innerHeight * 1.1}px)`; anim(i.o, [{ transform: "none" }, { transform: t }], { duration: 700, easing: EASE2 }); }); phaseA = 710; }
    if (v === 6) { inf.forEach(i => anim(i.o, [{ transform: "none", opacity: 1 }, { transform: `translate(${-i.dx}px,${-i.dy}px) scale(.08)`, opacity: 0 }], { duration: 700, easing: EASE })); phaseA = 710; }
    if (v === 7) { inf.forEach((i, n) => { const tx = (n / inf.length) * innerWidth - i.b.left - i.b.width / 2 + 40, ty = innerHeight - 30 - i.b.top - i.b.height / 2 + scrollY * 0; anim(i.o, [{ transform: "none", opacity: 1 }, { transform: `translate(${tx}px,${ty}px) scale(.06)`, opacity: 1, offset: .85 }, { transform: `translate(${tx}px,${ty}px) scale(.06)`, opacity: 0 }], { duration: 800, delay: i.d / maxD * 120 }); }); phaseA = 900; B = "grow"; }
    if (v === 8) { fadeAll(220, 0); phaseA = 240; B = "iris"; }
    if (v === 9) { phaseA = 420; B = "black"; }
    if (v === 10) { fadeAll(420, 160); phaseA = 560; B = "title"; }
    if (v === 12) { fadeAll(300, 100); phaseA = 260; B = "blade"; }  /* pocket-knife: the preview folds shut around its bottom-left corner, the case picture swings open from the same hinge */
    if (v === 11) { fadeAll(360, 120); phaseA = 300; B = "zoom"; }  /* the preview zooms into itself and dissolves; the case picture zooms from large to its place */

    /* ghost of the tile's picture, kept above everything while the page changes underneath */
    const ghost = media.cloneNode(true); ghost.querySelectorAll("video").forEach(n => n.remove()); ghost.className = "media tx-ghost";
    Object.assign(ghost.style, { position: "fixed", left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", zIndex: 91, margin: 0, pointerEvents: "none", overflow: "hidden" });
    let black = null;
    if (v === 9) { black = el("i", { class: "tx-bl" }); document.body.append(black); anim(black, [{ opacity: 0 }, { opacity: 1 }], { duration: 400 }); }
    document.body.append(ghost);
    await wait(phaseA);

    /* swap: the page underneath becomes the project */
    const cover = black || el("i", { class: "tx-wh" }); if (!black) document.body.append(cover);
    cover.style.zIndex = 90;
    App.covering = true; location.hash = a.getAttribute("href").slice(1);
    const hero = await until(() => document.querySelector(".cs-open"), 800);
    scrollTo(0, 0);
    others.forEach(o => o.getAnimations().forEach(x => x.cancel())); [main, view].forEach(t => { if (t) { t.getAnimations().forEach(x => x.cancel()); t.style.transformOrigin = ""; } });
    if (extra) extra();
    await wait(30);
    const head = document.querySelector(".cs-head"), title = document.querySelector(".cs-title"), pv = document.getElementById("view-project");
    const hb = head ? head.getBoundingClientRect().bottom : HH, hr = hero ? hero.getBoundingClientRect() : { left: 0, top: hb, width: innerWidth, height: innerWidth * .56 };
    const rest = [head, document.querySelector(".cs-strip")].filter(Boolean);
    rest.forEach(n => { n.style.opacity = "0"; });
    const reveal = () => { rest.forEach(n => { n.style.transition = "opacity .5s"; n.style.opacity = ""; setTimeout(() => { n.style.transition = ""; }, 600); }); if (title && !App.reduced.matches) anim(title, [{ transform: "translateY(60%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 600, easing: EASE2 }); };
    const land = { left: hr.left, top: hr.top, width: hr.width, height: hr.height };
    const D = 950;
    if (B === "none") { Object.assign(ghost.style, { left: land.left + "px", top: land.top + "px", width: land.width + "px", height: land.height + "px" }); reveal(); cover.remove(); await wait(450); }
    if (B === "grow") {
      anim(ghost, [{ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" }, { left: land.left + "px", top: land.top + "px", width: land.width + "px", height: land.height + "px" }], { duration: D });
      await wait(D * .55); reveal(); anim(cover, [{ opacity: 1 }, { opacity: 0 }], { duration: D * .45, easing: "linear" }); await wait(D * .45 + 20);
    }
    if (B === "blade") {
      const hi = hero;
      const root = document.documentElement, ox = root.style.overflowX;
      root.style.overflowX = "hidden"; document.body.style.overflowX = "hidden";
      ghost.style.transformOrigin = "0 100%";
      anim(ghost, [{ transform: "rotate(0)", opacity: 1 }, { transform: "rotate(-80deg)", opacity: 0 }], { duration: 420, easing: "cubic-bezier(.5,0,.8,.4)" });
      anim(cover, [{ opacity: 1 }, { opacity: 0 }], { duration: 360, delay: 100, easing: "linear" });
      if (hi) {
        hi.style.transformOrigin = "0 100%"; hi.style.pointerEvents = "none";
        anim(hi, [
          { opacity: 0, transform: "rotate(75deg)", offset: 0 }, { opacity: 1, transform: "rotate(75deg)", offset: .03 },
          { transform: "rotate(-24deg)", offset: .3 }, { transform: "rotate(11deg)", offset: .52 },
          { transform: "rotate(-4deg)", offset: .72 }, { transform: "none", offset: 1 }
        ], { duration: 1150, delay: 200 });
      }
      await wait(1000); reveal(); await wait(500);
      if (hi) { hi.getAnimations().forEach(x => x.cancel()); hi.style.transformOrigin = ""; hi.style.pointerEvents = ""; }
      root.style.overflowX = ox; document.body.style.overflowX = "";
    }
    if (B === "zoom") {
      const hi = hero && (hero.querySelector("img,video,.media") || hero);
      if (hero) hero.style.overflow = "hidden";
      anim(ghost, [{ transform: "scale(1)", opacity: 1 }, { transform: "scale(1.7)", opacity: 0 }], { duration: 720, easing: "cubic-bezier(.5,0,.2,1)" });
      if (hi) anim(hi, [{ opacity: 0, transform: "scale(1.18)" }, { opacity: 1, transform: "none" }], { duration: 760, delay: 120, easing: "cubic-bezier(.3,0,.2,1)" });
      anim(cover, [{ opacity: 1 }, { opacity: 0 }], { duration: 520, delay: 120, easing: "linear" });
      await wait(420); reveal(); await wait(460);
      if (hi) hi.getAnimations().forEach(x => x.cancel());
      if (hero) hero.style.overflow = "";
    }
    if (B === "title") {
      const tr = title && title.getBoundingClientRect();
      anim(ghost, [{ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" }, { left: land.left + "px", top: land.top + "px", width: land.width + "px", height: land.height + "px" }], { duration: D });
      if (title && tr) { anim(title, [{ transform: `translate(${r.left - tr.left}px,${r.bottom - tr.height - tr.top - 14}px) scale(.5)`, transformOrigin: "0 0", opacity: 0 }, { opacity: 1, offset: .2 }, { transform: "none", transformOrigin: "0 0", opacity: 1 }], { duration: D + 150, easing: EASE }); title.style.zIndex = 95; title.style.position = "relative"; }
      await wait(D * .55); rest.forEach(n => { n.style.transition = "opacity .5s"; n.style.opacity = ""; }); anim(cover, [{ opacity: 1 }, { opacity: 0 }], { duration: D * .45, easing: "linear" }); await wait(D * .45 + 220);
      if (title) { title.style.zIndex = ""; title.style.position = ""; title.getAnimations().forEach(x => x.cancel()); }
    }
    if (B === "window") {
      cover.remove(); ghost.remove();
      if (pv) { anim(pv, [{ clipPath: `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px)` }, { clipPath: "inset(0px 0px 0px 0px)" }], { duration: 900 }); }
      await wait(380); reveal(); await wait(560); if (pv) pv.getAnimations().forEach(x => x.cancel());
    }
    if (B === "iris") {
      cover.remove(); ghost.remove();
      const R = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) + 4;
      if (pv) anim(pv, [{ clipPath: `circle(${Math.max(r.width, r.height) / 2}px at ${cx}px ${cy}px)` }, { clipPath: `circle(${R}px at ${cx}px ${cy}px)` }], { duration: 950 });
      await wait(420); reveal(); await wait(560); if (pv) pv.getAnimations().forEach(x => x.cancel());
    }
    if (B === "black") {
      anim(ghost, [{ left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px" }, { left: land.left + "px", top: land.top + "px", width: land.width + "px", height: land.height + "px" }], { duration: D });
      await wait(D + 60); reveal();
      anim(black, [{ transform: "none" }, { transform: "translateY(-100%)" }], { duration: 650, easing: EASE }); await wait(480); ghost.remove(); await wait(200); black.remove();
    }
    ghost.remove(); cover.remove(); rest.forEach(n => { n.style.opacity = ""; n.style.transition = ""; }); App.covering = false; busy = false;
  }

  addEventListener("click", e => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("#view-work ul.grid a[href^='#']");
    if (!a) return;
    const s = a.getAttribute("href").slice(1); if (!slugs().has(s)) return;
    if (App.reduced.matches || !document.body.animate) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    if (busy) return; busy = true;
    go(a, e.clientX, e.clientY).catch(err => { console.error(err); App.covering = false; busy = false; document.querySelectorAll(".tx-wh,.tx-bl,.tx-ghost").forEach(n => n.remove()); });
  }, true);

})(window.App);
