/* The footer is made of the last two tiles. Scrolling on, "Starting small?" and "Big plans?"
   grow out of the grid until together they are the whole screen, black. */
(function (App) {
  const el = App.el, SITE = window.SITE, N = SITE.next, B = SITE.booking;
  const find = label => SITE.contact.find(c => c.label === label) || {};
  const email = find("Email");
  const booked = B.url && !B.url.includes("your-");
  const write = subject => email.href + "?subject=" + encodeURIComponent(subject);
  const link = (c, text) => c.href && el("a", { href: c.href, target: c.href.startsWith("http") ? "_blank" : null, rel: "noopener" }, text || c.value);
  const out = (href, text) => el("a", { class: "go", href, target: href.startsWith("http") ? "_blank" : null, rel: "noopener" }, text);

  const mail = link(email, "Email");
  mail.addEventListener("click", () => { mail.href = App.mail(); });
  const invite = el("a", { class: "go", href: write("Something together") }, N.invite, el("span", { "aria-hidden": "true" }, " ↗"));
  /* One tile, which becomes the whole footer. */
  const panels = [el("section", { class: "panel panel-one" },
    el("img", { class: "was", alt: "" }),
    el("span", { class: "tag", "aria-hidden": "true" }, N.label),
    el("a", { class: "plus", href: write("Untitled project"), "aria-label": "Email me about an untitled project" }),
    el("h2", {}, N.tiles.small, el("span", { class: "sub" }, "No brief too big. No question too small.")),
    el("p", { class: "motto" }, SITE.dots.big.split(/(?<=\.) /).map(t => el("span", {}, t + " "))),
    el("div", { class: "more" }, invite,
      el("p", { class: "lines" }, mail, link(find("Phone"), "Phone"), link(find("Instagram"), "Instagram"), link(find("LinkedIn")), el("a", { href: booked ? B.url : write("Tea or a beer?"), target: booked ? "_blank" : null, rel: "noopener" }, B.button))))];

  const foot = document.querySelector(".foot"), line = foot.querySelector(".foot-line");
  const ink = el("div", { class: "ink off" }, ...panels,
    el("nav", { class: "ink-top", "aria-label": "Footer" },
      el("a", { href: "#work" }, SITE.name),
      el("span", {}, el("a", { href: "#work" }, "Work"), el("a", { href: "#about" }, "Who’s this?"), el("a", { href: "#contact" }, "Small talk"))),
    line);
  foot.append(ink);

  /* Every other page ends on the same words, without the big "Untitled" opening. */
  const again = (href, text) => el("a", { href, target: href.startsWith("http") ? "_blank" : null, rel: "noopener" }, text);
  const post = link(email, "Email");
  post.addEventListener("click", () => { post.href = App.mail(); });
  const back = el("button", { type: "button", class: "to-top" }, SITE.copy.top);
  back.addEventListener("click", () => scrollTo({ top: 0, behavior: App.reduced.matches ? "auto" : "smooth" }));
  foot.after(el("footer", { class: "ender" },
    el("div", { class: "ender-main" },
      el("div", {},
        el("a", { class: "go", href: write("Something together") }, N.invite, el("span", { "aria-hidden": "true" }, " ↗")),
        el("p", { class: "lines" }, post, link(find("Phone"), "Phone"), link(find("Instagram"), "Instagram"), link(find("LinkedIn")), again(booked ? B.url : write("Tea or a beer?"), B.button))),
      el("p", { class: "motto" }, SITE.dots.big.split(/(?<=\.) /).map(t => el("span", {}, t + " ")))),
    el("div", { class: "ender-line" }, back)));

  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = v => v * v * v * (v * (6 * v - 15) + 10);   /* smootherstep: very soft start and end */
  const lerp = (a, b, t) => a + (b - a) * t;
  let waiting = 0, hidden = [], p = 0, last = 0;
  const release = () => { hidden.forEach(t => t.style.opacity = ""); hidden = []; };

  /* Where the two halves end up: side by side on a wide screen, one above the other on a phone. */
  const ends = (w, h) => [{ x: 0, y: 0, w, h }];
  /* Counted from the scroll position where the footer starts to show, never before the first scroll. */
  const trigger = () => Math.max(0, foot.offsetTop + 96 - innerHeight - 56);
  /* After a change of dot or filter the page has a new length: stay with the grid, not in the footer. */
  App.footer = { stayOut() { if (scrollY > trigger()) scrollTo(0, trigger()); soon(); } };
  /* Where they start: where their tiles stood when the footer began, or, on other pages, as two small cards at the foot. */
  function starts(w, h) {
    const tiles = document.body.dataset.view === "work"
      ? App.nextProjects.map(p => App.overview.box(p.slug)).filter(Boolean) : [];
    if (tiles.length === panels.length) return {
      tiles: tiles.map(t => t.closest("li")),
      pictures: tiles.map(t => [...t.querySelectorAll("img")].find(i => getComputedStyle(i).display !== "none")),
      from: tiles.map(t => { const r = t.getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; })
    };
    const cw = Math.min(180, w * .34), ch = cw * 1.25;
    return { tiles: [], pictures: [], from: [{ x: (w - cw) / 2, y: h - ch - 24, w: cw, h: ch }] };
  }

  function draw(now = performance.now()) {
    waiting = 0;
    if (App.reduced.matches) return;              // a still black footer instead
    if (document.body.dataset.view !== "work") { release(); ink.classList.add("off"); ink.classList.remove("full"); return; }
    const w = document.documentElement.clientWidth, h = innerHeight;
    /* The page ends exactly where the footer is full: nothing left to scroll after it. */
    foot.style.height = "96px";
    const seen = scrollY - trigger();
    ink.classList.toggle("off", seen <= 1);
    if (seen <= 1) { release(); ink.classList.remove("full"); p = last = 0; return; }
    /* The first scroll into the footer opens the tile, from where it is, in one slow, soft move (1.7 seconds). */
    const target = seen > 24 ? 1 : 0, step = (last ? Math.min(50, now - last) : 16) / 1700;
    p = target > p ? Math.min(target, p + step) : Math.max(target, p - step);
    if (p !== target) { last = now; waiting = requestAnimationFrame(draw); } else last = 0;
    const a = ease(p);
    const { tiles, pictures, from } = starts(w, h), to = ends(w, h);
    release();
    hidden = tiles; tiles.forEach(t => t.style.opacity = "0");
    panels.forEach((node, i) => {
      const f = from[i], t = to[i];
      Object.assign(node.style, {
        left: lerp(f.x, t.x, a) + "px", top: lerp(f.y, t.y, a) + "px",
        width: lerp(f.w, t.w, a) + "px", height: lerp(f.h, t.h, a) + "px",
        backgroundColor: "var(--sheet)", color: "var(--type)",
        borderColor: p > .96 ? "transparent" : "#000"
      });
      node.style.setProperty("--a", a);
      /* The first moment is the tile's own picture, whatever size it had; then the type takes over. */
      const picture = node.querySelector(".was"), in_ = pictures[i] && p < .04 ? 0 : 1;
      if (pictures[i] && picture.getAttribute("src") !== pictures[i].getAttribute("src")) picture.setAttribute("src", pictures[i].getAttribute("src"));
      picture.style.opacity = 1 - in_;
      node.querySelector("h2").style.opacity = in_;
      node.querySelector(".motto").style.opacity = in_ * clamp(p * 2 - 1);
      node.classList.toggle("rest", !in_);
      node.querySelector(".plus").style.opacity = in_ || 1;
      node.querySelector(".tag").style.opacity = in_ * (1 - clamp(p * 2.5));
    });
    ink.classList.toggle("full", p >= .995);
  }
  const soon = () => { if (!waiting) waiting = requestAnimationFrame(draw); };
  const row = document.querySelector("#view-work>.filters");
  if (row && window.ResizeObserver) new ResizeObserver(() => { if (row.offsetHeight) row.parentNode.style.setProperty("--filters", row.offsetHeight + "px"); }).observe(row);
  addEventListener("scroll", soon, { passive: true });
  addEventListener("resize", soon);
  if (window.ResizeObserver) new ResizeObserver(soon).observe(document.getElementById("main"));
  addEventListener("hashchange", () => { soon(); setTimeout(soon, 80); });
  new MutationObserver(soon).observe(document.getElementById("main"), { childList: true, subtree: true });
  /* Tabbing into the footer brings it into view. */
  ink.addEventListener("focusin", () => { if (!App.reduced.matches && !ink.classList.contains("full")) scrollTo(0, document.documentElement.scrollHeight); });
  draw();
})(window.App);
