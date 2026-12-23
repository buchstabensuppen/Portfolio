/* Over a project the cursor is a small second image from it. Click: a white dot grows into the project page. */
(function (App) {
  const el = App.el;
  const clickable = node => {
    const a = node && node.closest && node.closest('a[href^="#"]');
    return a && a.querySelector("img,video") ? a : null;
  };
  /* The cursor becomes one other image from the project (the first in "more" in projects.js).
     The card trails the pointer. Each project only shows its own image inside its own picture, so on the way
     from one project to the next the card is cut in two: the old image on one side, the new one on the other. */
  const cards = new Map();                       // project link -> its slice of the card
  const to = { x: 0, y: 0 }, at = { x: 0, y: 0 };
  let live = false, frame = 0;
  const extra = a => {
    const slug = a.getAttribute("href").slice(1);
    const p = App.nextProjects.find(x => x.slug === slug) || window.PROJECTS.find(x => x.slug === slug);
    if (slug === "just-identity") return "images/just-identity/j-cursor.svg";
    return p && p.more && p.more[0];
  };
  const hide = () => {
    live = false; cancelAnimationFrame(frame); frame = 0;
    cards.forEach(c => c.remove()); cards.clear();
    document.documentElement.classList.remove("previewing");
  };
  /* Nothing is drawn over the header or the bar with the dots. */
  const ceiling = () => {
    const head = document.querySelector(".head"), tools = document.querySelector(".tools");
    let y = head ? head.getBoundingClientRect().bottom : 0;
    const t = tools && tools.getBoundingClientRect();
    if (t && t.height && t.top <= y + 1) y = t.bottom;
    return y;
  };
  const draw = () => {
    frame = 0;
    if (!live) return;
    const k = App.reduced.matches ? 1 : .17;
    at.x += (to.x - at.x) * k; at.y += (to.y - at.y) * k;
    /* The card follows the grid: small tiles, small picture; big tiles, big picture. */
    const grid = document.querySelector(".grid"), step = { "1": [.055, 76], "1b": [.072, 100], "2": [.095, 136], "3": [.14, 210], "4": [.2, 300] };
    const [share, most] = step[grid && grid.dataset.size] || step["2"];
    const w = Math.min(innerWidth * share, most), h = w * .75;
    const left = at.x - w / 2, top = at.y - h / 2, roof = ceiling();
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      const pic = a.querySelector(".media") || a.querySelector("img,video");
      let c = cards.get(a);
      const ar = c ? (+c.dataset.r || 4 / 3) : 4 / 3, cw = ar >= 4 / 3 ? w : h * ar, ch = cw / ar, left = at.x - cw / 2, top = at.y - ch / 2;
      const r = pic && pic.getBoundingClientRect(), src = r && r.width && extra(a);
      const cut = src && [Math.max(r.top, roof) - top, left + cw - r.right, top + ch - r.bottom, r.left - left].map(v => Math.max(0, v));
      if (!cut || cut[0] + cut[2] >= ch || cut[1] + cut[3] >= cw) { if (c) { c.remove(); cards.delete(a); } return; }
      if (!c) {
        const im = el("img", { src, alt: "" }); c = el("span", { class: "asset-float", "aria-hidden": "true" }, im); im.addEventListener("load", () => { if (im.naturalWidth && im.naturalHeight) c.dataset.r = im.naturalWidth / im.naturalHeight; });
        document.body.append(c); cards.set(a, c);
      }
      c.style.width = cw + "px"; c.style.aspectRatio = String(ar);
      c.style.translate = left + "px " + top + "px";
      c.style.clipPath = "inset(" + cut.map(v => v + "px").join(" ") + ")";
    });
    frame = requestAnimationFrame(draw);
  };
  document.addEventListener("pointermove", e => {
    const a = e.pointerType === "mouse" && clickable(e.target);
    /* The card also lives in the gaps between projects in the grid. */
    /* no hover cards while the footer is open or opening */
    if (document.querySelector(".ink:not(.off)")) { document.documentElement.classList.remove("previewing"); return hide(); }
    if (e.pointerType !== "mouse" || e.target.closest(".tile-plus") || !(a || e.target.closest(".grid"))) return hide();
    to.x = e.clientX; to.y = e.clientY;
    if (!live) { at.x = to.x; at.y = to.y; live = true; }
    if (!frame) draw();
    document.documentElement.classList.toggle("previewing", !!(a && extra(a)));
  });
  document.documentElement.addEventListener("pointerleave", hide);
  addEventListener("hashchange", hide);
  addEventListener("scroll", hide, { passive: true });

  /* Ten ways into a project, to compare (temporary): picked in the corner of the work page. */
  let tv = 1;
  const D = 620, E = "cubic-bezier(.7,0,.3,1)", F = { duration: D, easing: E, fill: "forwards" };
  const full = bg => { const n = el("i", { class: "wipe", "aria-hidden": "true" }); Object.assign(n.style, { left: "0px", top: "0px", width: innerWidth + "px", height: innerHeight + "px", borderRadius: "0", background: bg || "#fff", overflow: "hidden" }); document.body.append(n); return n; };
  function cover(a, x, y) {
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 4;
    const img = a.querySelector("img"), src = img && (img.currentSrc || img.src), r = (img || a).getBoundingClientRect();
    const dot = bg => { const n = el("i", { class: "wipe", "aria-hidden": "true" }); Object.assign(n.style, { left: x - R + "px", top: y - R + "px", width: 2 * R + "px", height: 2 * R + "px", background: bg }); document.body.append(n); n.animate([{ transform: "scale(" + 14 / R + ")" }, { transform: "none" }], F); return n; };
    const toWhite = n => setTimeout(() => n.animate([{ backgroundColor: getComputedStyle(n).backgroundColor }, { backgroundColor: "#fff" }], { duration: 160, fill: "forwards" }), D - 120);
    const box = `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px)`;
    switch (tv) {
      case 2: { const n = dot("#000"); toWhite(n); return n; }
      case 3: { const n = full("#fff"); if (src) n.style.background = '#fff url("' + src + '") center/cover no-repeat'; n.animate([{ clipPath: box }, { clipPath: "inset(0px 0px 0px 0px)" }], F); return n; }
      case 4: { const n = full(); n.animate([{ transform: "translateY(100%)" }, { transform: "none" }], F); return n; }
      case 5: { const n = full("transparent"); for (let i = 0; i < 6; i++) { const b = el("i"); Object.assign(b.style, { position: "absolute", left: "0", right: "0", top: i * 100 / 6 + "%", height: 100 / 6 + 0.2 + "%", background: "#fff", transformOrigin: "50% 0" }); n.append(b); b.animate([{ transform: "scaleY(0)" }, { transform: "none" }], { duration: D - 150, delay: i * 30, easing: E, fill: "both" }); } return n; }
      case 6: { const n = dot(src ? '#fff url("' + src + '") center/cover no-repeat' : "#fff"); setTimeout(() => n.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 1 }), 0); const w = full(); w.style.opacity = "0"; w.animate([{ opacity: 0 }, { opacity: 0, offset: .7 }, { opacity: 1 }], F); setTimeout(() => n.remove(), D + 700); return w; }
      case 7: { const n = full(); n.animate([{ opacity: 0 }, { opacity: 1 }], F); return n; }
      case 8: { const n = full(); n.animate([{ transform: "translateX(100%)" }, { transform: "none" }], F); return n; }
      case 9: { const n = full("transparent"); const cols = 12, rows = 8; for (let i = 0; i < cols * rows; i++) { const c = el("i"); Object.assign(c.style, { position: "absolute", left: (i % cols) * 100 / cols + "%", top: Math.floor(i / cols) * 100 / rows + "%", width: 100 / cols + 0.1 + "%", height: 100 / rows + 0.1 + "%", background: "#fff" }); n.append(c); c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 120, delay: Math.random() * (D - 120), fill: "both" }); } return n; }
      case 10: { const m = document.getElementById("main"); if (m && m.animate) m.animate([{ transform: "none", transformOrigin: x + "px " + (y + scrollY) + "px" }, { transform: "scale(1.8)", transformOrigin: x + "px " + (y + scrollY) + "px" }], { duration: D, easing: "cubic-bezier(.6,0,.8,.4)" }); const n = full(); n.animate([{ opacity: 0 }, { opacity: 0, offset: .45 }, { opacity: 1 }], F); return n; }
      default: { return dot("#fff"); }
    }
  }

  let busy = false, pass = false;
  /* Capture phase: cover the page first, then let the click happen as usual. */
  document.addEventListener("click", e => {
    if (pass || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = clickable(e.target);
    if (!a || App.reduced.matches || !document.body.animate) return;
    e.preventDefault(); e.stopPropagation();
    if (busy) return;
    busy = true; hide();
    const r = a.getBoundingClientRect();
    const x = e.detail ? e.clientX : r.left + r.width / 2, y = e.detail ? e.clientY : r.top + r.height / 2;
    const wipe = cover(a, x, y);
    setTimeout(() => {
      App.covering = true; pass = true; a.click(); pass = false;
      setTimeout(() => {
        App.covering = false;
        /* The white dot is now the page's background: fading it out only brings in what is on it. */
        wipe.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: "ease-out", fill: "forwards" });
        setTimeout(() => { wipe.remove(); busy = false; }, 440);
      }, 80);
    }, 640);
  }, true);
})(window.App);
