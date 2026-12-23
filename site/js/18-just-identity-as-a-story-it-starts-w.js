/* JUST identity as a story: it starts with logic and ends with magic. Every moving thing is the work itself. */
(function () {
  const F = {"pile": ["pile.jpg", 1600, 996, null], "flag": ["flag.jpg", 1174, 1174, null], "stairs": ["stairs.jpg", 1080, 1080, null], "door": ["door.jpg", 1600, 900, null], "tip-mobile": ["tip-mobile.jpg", 1000, 1000, null], "egos": ["egos.jpg", 1000, 1000, null], "hashtag": ["hashtag.webp", 223, 223, "hashtag-still.webp"], "tips": ["tips.jpg", 1000, 1000, null], "logo": ["logo.jpg", 1600, 900, null], "slide": ["slide.jpg", 1600, 900, null], "ask": ["ask.jpg", 1600, 900, null], "deck": ["deck.jpg", 1600, 900, null], "st-82": ["st-82.webp", 550, 220, "st-82-still.webp"], "st-yes": ["st-yes.webp", 720, 220, "st-yes-still.webp"], "st-88": ["st-88.webp", 250, 220, "st-88-still.webp"], "v-lasting": ["v-lasting.jpg", 900, 1600, null], "v-sync": ["v-sync.jpg", 900, 1600, null], "v-process": ["v-process.jpg", 900, 1600, null], "book": ["book.jpg", 1500, 1500, null], "question": ["question.webp", 600, 600, "question-still.webp"], "arrow-purple": ["arrow-purple.webp", 600, 600, "arrow-purple-still.webp"], "arrow-green": ["arrow-green.webp", 600, 600, "arrow-green-still.webp"], "j": ["j.webp", 600, 600, "j-still.webp"], "socks": ["socks.jpg", 1500, 1500, null], "st-do": ["st-do.webp", 236, 177, "st-do-still.webp"], "st-smile": ["st-smile.webp", 467, 477, "st-smile-still.webp"]};
  window.CASES = window.CASES || {};
  window.CASES["just-identity"] = el => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const src = (key, frozen) => App.img((frozen || (calm && F[key][3]) ? F[key][3] || F[key][0] : F[key][0]));
    const pic = (key, alt, cls) => el("img", { src: src(key), alt, width: F[key][1], height: F[key][2], class: cls || "", loading: "lazy", decoding: "async", draggable: "false" });
    const svg = (tag, attrs, ...kids) => { const n = document.createElementNS("http://www.w3.org/2000/svg", tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); n.append(...kids); return n; };
    const vars = (node, o) => { Object.entries(o).forEach(([k, v]) => node.style.setProperty(k, v)); return node; };
    const scrubs = [], timers = [];
    /* a scene that holds still while the scroll plays it: --p runs from 0 to 1 */
    const scene = (cls, long, ...kids) => {
      const s = el("section", { class: "j-scene " + cls }, el("div", { class: "j-stage" }, kids));
      vars(s, { "--long": long }); scrubs.push(s); return s;
    };
    /* words that turn from grey to black as you read */
    const read = (title, text) => {
      const words = text.split(" ");
      const p = el("p", { "aria-label": text }, words.flatMap((w, i) => [vars(el("span", { "aria-hidden": "true" }, w), { "--d": i / words.length }), " "]));
      return scene("j-read", 1.7, el("div", {}, el("h3", {}, title), p));
    };
    const button = (label, fn, cls) => { const b = el("button", { type: "button", class: cls || "j-btn" }, label); b.addEventListener("click", fn); return b; };

    /* 1. Logic: four letters find their place on a grid. */
    const LET = [[236, 447, -130, 0], [507, 764, 0, -190], [817, 1085, 0, 190], [1119, 1373, 130, 0]];
    const word = el("div", { class: "media j-word", role: "img", "aria-label": "JUST" }, LET.map(([a, b, x, y], i) => {
      const s = svg("svg", { viewBox: `${a} 289 ${b - a} 322`, "aria-hidden": "true" }, svg("image", { href: App.img("logo.jpg"), width: 1600, height: 900 }));
      s.style.left = (a - 236) / 11.37 + "%"; s.style.width = (b - a) / 11.37 + "%";
      return vars(s, { "--x": x + "%", "--y": y + "%", "--i": i });
    }));
    const first = el("section", { class: "j-open" }, el("div", { class: "w-hero", "data-motion": true }, word), el("p", { class: "j-say" }, "Start with logic."), el("p", { class: "j-hint" }, "Scroll"));

    /* 2. Simplicity: everything loose snaps into one tidy grid. */
    const TIDY = ["slide", "ask", "tip-mobile", "egos", "tips", "j", "deck", "question", "arrow-purple"];
    const LOOSE = [[-30, -50, -20], [30, -80, 14], [-70, 20, -14], [-20, -90, 18], [40, 60, -22], [85, -20, 24], [-35, 60, 10], [20, 75, -18], [70, 35, 16]];
    const tidy = scene("j-tidy", 2.4, el("h2", {}, "Simplicity"), el("div", { class: "j-grid" }, TIDY.map((k, i) =>
      vars(el("figure", { class: F[k][1] > F[k][2] ? "wide" : "" }, pic(k, "JUST design: " + k.replace(/-/g, " "))), { "--x": LOOSE[i][0] + "%", "--y": LOOSE[i][1] + "%", "--r": LOOSE[i][2] + "deg" }))));

    /* 3. Wonder: a dot opens and the colour takes over. */
    const magic = scene("j-magic", 2.6, el("h2", { class: "j-under" }, "Wonder"),
      el("div", { class: "j-burst" }, pic("pile", "A pile of colourful JUST stickers, on top: Start with logic"), el("p", {}, "End with magic.")));

    /* 4. Our team’s laptops: stick them on. */
    const STICK = ["st-yes", "st-do", "st-82", "hashtag", "st-88", "st-smile"];
    const lid = el("div", { class: "j-lid", role: "group", "aria-label": "A laptop lid to put stickers on" });
    let n = 0, top = 1;
    const stick = (x, y) => {
      const k = STICK[n++ % STICK.length];
      const s = pic(k, "", "j-sticker");
      vars(s, { left: x + "%", top: y + "%", "--w": F[k][1] / F[k][2], "--r": Math.round(Math.random() * 30 - 15) + "deg" });
      s.style.zIndex = ++top; lid.append(s);
      while (lid.querySelectorAll(".j-sticker").length > 30) lid.querySelector(".j-sticker").remove();
      return s;
    };
    const somewhere = () => stick(14 + Math.random() * 72, 16 + Math.random() * 68);
    lid.append(pic("j", "", "j-badge"));
    [[22, 26], [76, 68], [70, 24]].forEach(p => stick(...p));
    let held = null;
    const spot = e => { const r = lid.getBoundingClientRect(); return [Math.max(4, Math.min(96, (e.clientX - r.left) / r.width * 100)), Math.max(6, Math.min(94, (e.clientY - r.top) / r.height * 100))]; };
    lid.addEventListener("pointerdown", e => {
      if (e.button) return;
      const on = e.target.closest(".j-sticker");
      held = on || stick(...spot(e)); held.style.zIndex = ++top;
      try { lid.setPointerCapture(e.pointerId); } catch (err) {}
    });
    lid.addEventListener("pointermove", e => { if (!held || !lid.hasPointerCapture(e.pointerId)) return; const [x, y] = spot(e); held.style.left = x + "%"; held.style.top = y + "%"; });
    ["pointerup", "pointercancel"].forEach(t => lid.addEventListener(t, () => (held = null)));
    const laptop = el("section", { class: "j-laptop" },
      el("h2", {}, "Now you."), el("p", {}, "Click the laptop to add a sticker. Drag them around."),
      lid, el("div", { class: "j-base", "aria-hidden": "true" }),
      el("div", { class: "j-btns" }, button("Add a sticker", somewhere), button("Start again", () => { lid.querySelectorAll(".j-sticker").forEach(s => s.remove()); })));

    /* 5. Ask the right question, get the right result: the answer slides up over the question. */
    const ask = scene("j-ask", 2.2,
      el("div", { class: "j-q" }, pic("question", "A question mark made of dots"), el("p", {}, "Ask the right question")),
      el("div", { class: "j-a" }, el("div", {}, ["arrow-purple", "arrow-green", "arrow-purple"].map((k, i) => vars(pic(k, "An arrow made of circles"), { "--d": i * .12 }))), el("p", {}, "Get the right result")));

    /* 6. Stories that play like stories, tips you flip through like cards. */
    const STORY = [["v-lasting", "Story: making things that last"], ["v-sync", "Story: keeping design and development in sync"], ["v-process", "Story: defining the process"]];
    let at = 0;
    const frames = STORY.map(([k, a]) => pic(k, a)), bars = STORY.map(() => el("i"));
    const show = i => { at = (i + 3) % 3; frames.forEach((f, k) => f.classList.toggle("on", k === at)); bars.forEach((b, k) => (b.className = k === at ? "on" : k < at ? "done" : "")); };
    const phone = button([el("span", { class: "j-bars" }, bars), ...frames], () => show(at + 1), "j-phone");
    phone.setAttribute("aria-label", "Next story");
    const CARD = [["tips", "Friday tips: how to stay up to date"], ["egos", "You won’t find big egos here"], ["tip-mobile", "Friday tips: mobile first"]];
    const cards = CARD.map(([k, a], i) => vars(pic(k, a), { "--i": i }));
    const order = cards.slice().reverse();
    const deal = () => order.forEach((c, i) => vars(c, { "--i": i }).classList.toggle("top", !i));
    deal();
    const stack = button(cards, () => { const c = order.shift(); c.classList.add("away"); setTimeout(() => { c.classList.remove("away"); order.push(c); deal(); }, calm ? 0 : 260); }, "j-stack");
    stack.setAttribute("aria-label", "Next tip");
    const social = el("section", { class: "j-social" }, phone, stack);
    show(0);

    /* 7. Out in the world, each thing moving the way it would. */
    const thing = (cls, long, key, alt, say) => scene("j-thing " + cls, long, el("figure", {}, pic(key, alt)), el("p", {}, say));
    const flag = el("section", { class: "j-flag" }, el("figure", {}, pic("flag", "A black flag with the J logo on the building")));
    const stairs = scene("j-stairs", 2, el("figure", {}, pic("stairs", "A pink staircase in the studio"),
      [0, 1, 2, 3, 4, 5].map(i => vars(el("i", { "aria-hidden": "true" }), { "--d": i }))), el("p", {}, "Step by step."));
    const socks = thing("j-socks", 1.8, "socks", "A purple left sock and an orange right sock", "Left. Right. Left.");
    const book = thing("j-book", 1.8, "book", "Spiral book: Work with us, play with us", "Work with us. Play with us.");
    const door = thing("j-door", 1.8, "door", "The JUST wordmark on a glass door", "Come in.");

    const out = (href, text) => el("a", { href, target: "_blank", rel: "noopener" }, text);
    const credits = [
      ["Client", out("https://just.agency/nl", "just.agency")], ["Made at", "JUST"], ["Art Director", "Stephanie Lüscher"], ["Animation", "Liam van Dijk"],
      ["Designer", ["Roland Cos, Simone van Delft, ", out("http://www.melissaakkoc.com/", "Melissa Akkoc")]], ["Creative Director", "Merijn Straathof, Alessandro Carosso"]];
    const end = el("section", { class: "j-end" }, el("p", {}, "Start with logic.", el("br"), "End with magic."),
      el("div", { class: "w-credits" }, el("dl", { "aria-label": "Credits" }, credits.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v))))));

    const body = [
      read("Challenge", "Designing a new identity for the agency you work at is a different kind of challenge. During my time at JUST, I experienced a studio full of energy, curiosity and creative ambition. Yet its visual identity didn’t quite capture that spirit. We wanted to create an identity that felt as much like JUST on the outside as it did on the inside."),
      read("Idea", "Start with logic. End with magic. The new identity is built around two principles that guide JUST’s creative process: Simplicity and Wonder. Every project starts by stripping things back to their essence, creating a clear foundation from which unexpected ideas can emerge. Rather than choosing between simplicity and expressiveness, we embraced the tension between the two."),
      tidy, magic,
      read("Execution", "The contrast between Simplicity and Wonder runs through every element of the identity. From the expressive letterforms in the logo to the combination of clean typography, vibrant colours and playful illustrations. Moving away from the monochrome minimalism typical of design studios, we created a visual language that reflects the energy of the people behind it. A flexible collection of graphic elements and stickers brings little moments of wonder to everything from presentations and Figma files to laptops and the studio itself."),
      laptop, ask, social, flag, stairs, socks, book, door, end];

    function start() {
      let wait = 0;
      const draw = () => {
        wait = 0;
        if (!first.isConnected) { removeEventListener("scroll", soon); removeEventListener("resize", soon); timers.forEach(clearInterval); return; }
        const bar = 60, h = innerHeight - bar;
        scrubs.forEach(s => {
          const r = s.getBoundingClientRect();
          s.style.setProperty("--p", calm ? 1 : Math.max(0, Math.min(1, (bar - r.top) / Math.max(1, r.height - h))).toFixed(4));
        });
      };
      const soon = () => { if (!wait) wait = requestAnimationFrame(draw); };
      addEventListener("scroll", soon, { passive: true }); addEventListener("resize", soon);
      if (!calm) timers.push(setInterval(() => { const r = phone.getBoundingClientRect(); if (!first.isConnected) draw(); else if (r.bottom > 0 && r.top < innerHeight && !phone.matches(":hover,:focus")) show(at + 1); }, 2600));
      requestAnimationFrame(draw);
    }
    return { first, body, start };
  };
})();
/* The project page: the work in the middle, everything else around it. */
(function (App) {
  const el = App.el, view = document.getElementById("view-project");
  if (!view || !App.project) return;
  const orig = { render: App.project.render, clear: App.project.clear };

  /* Challenge, idea, execution: her own paragraphs where they exist, never invented. */
  function story(p) {
    const texts = (p.blocks || []).filter(b => b.type === "text" && b.body).map(b => b.body);
    const own = { "nederland-leest": [texts[0], texts[1], texts[2]], "arte-re": [texts[0], texts[1], null], "out-of-office": [texts[0], texts[1], texts[2]] }[p.slug] || [];
    const gap = ["To come.", "To come.", "To come."];
    return ["Challenge", "Idea", "Execution"].map((h, i) => [h, own[i] || gap[i]]);
  }
  /* A place for a piece of work, in the shape it will have. */
  function slot(kind, ratio) {
    const [w, h] = ratio.split(":").map(Number), shape = w < h ? "vertical" : w === h ? "square" : "horizontal";
    const box = el("figure", { class: "w-m " + shape });
    box.style.setProperty("--r", w / h);
    const label = { img: "Image", gif: "GIF", film: "Film" }[kind] + ", " + ratio;
    if (kind === "film") box.append(el("span", { class: "w-play", "aria-hidden": "true" }));
    box.append(el("figcaption", {}, label));
    return box;
  }
  /* Three rhythms, so neighbouring projects don't read the same. A row is one piece, or two or three side by side. */
  const RHYTHM = [
    [[["img", "16:9"]], [["img", "4:5"], ["gif", "4:5"]], [["film", "16:9"]], [["img", "3:2"]], [["film", "9:16"], ["img", "9:16"], ["gif", "9:16"]]],
    [[["film", "16:9"]], [["img", "9:16"], ["img", "9:16"], ["img", "9:16"]], [["img", "21:9"]], [["gif", "1:1"], ["img", "1:1"]], [["img", "16:9"]]],
    [[["img", "4:5"], ["img", "4:5"]], [["gif", "16:9"]], [["img", "3:2"], ["film", "4:5"]], [["img", "16:9"]], [["img", "1:1"]]]
  ];
  function neighbours(p) {
    const list = App.overview.list(), pool = list.includes(p) ? list : window.PROJECTS, i = pool.indexOf(p);
    return [pool[(i - 1 + pool.length) % pool.length], pool[(i + 1) % pool.length]];
  }
  const piece = (item, eager) => {
    const box = App.media(item, { eager });
    const [w, h] = String(item.ratio || "4:5").split(":").map(Number);
    box.style.setProperty("--r", w / h);
    return box;
  };

  /* One movement per case, made from the work itself. A case without its picture has none yet. */
  const run = (node, frames, o) => node.animate(frames, Object.assign({ duration: 1200, fill: "backwards" }, o));
  const copy = (box, img) => { const c = img.cloneNode(); c.className = "w-copy"; c.alt = ""; c.setAttribute("aria-hidden", "true"); box.append(c); return c; };
  const MOTION = {
    /* the mountain gets stacked, step by step */
    "flat-country": (box, img) => [run(img, [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }], { duration: 1500, easing: "steps(8,end)" })],
    /* the monster opens its eyes, blinks once */
    "datamonster": (box, img) => {
      box.style.background = "#000";
      const open = "ellipse(80% 80% at 50% 55%)", shut = "ellipse(80% 0% at 50% 55%)";
      return [run(img, [{ clipPath: shut }, { clipPath: shut, offset: .15 }, { clipPath: open, offset: .5 }, { clipPath: shut, offset: .64 }, { clipPath: open }], { duration: 1600, easing: "ease-in-out" })];
    },
    /* follow or unfollow: a thumb scrolls the feed and stops */
    "arte-re": (box, img) => [img, copy(box, img), copy(box, img)].map((c, i) => {
      c.style.top = -i * 103 + "%";
      return run(c, [{ transform: "translateY(206%)" }, { transform: "translateY(0)" }], { duration: 1500, easing: "cubic-bezier(.2,.7,.1,1.04)" });
    }),
    /* the camcorder looks for focus */
    "summer-of-brothers-sisters": (box, img) => {
      const rec = el("span", { class: "w-copy w-rec", "aria-hidden": "true" }, el("i"), "REC"); box.append(rec);
      return [run(img, [{ filter: "blur(16px)", transform: "scale(1.12)" }, { filter: "blur(0)", transform: "scale(1.03)", offset: .35 }, { filter: "blur(7px)", transform: "scale(1.06)", offset: .55 }, { filter: "blur(0)", transform: "scale(1)" }], { duration: 1600 }),
        run(rec, [{ opacity: 1 }, { opacity: 1, offset: .4 }, { opacity: 0, offset: .45 }, { opacity: 1, offset: .55 }, { opacity: 1 }], { duration: 2000, fill: "both" })];
    },
    /* elastic waistband */
    "citizenm": (box, img) => {
      box.style.background = "#000";
      return [run(img, [{ transform: "scale(.5,.5)" }, { transform: "scale(1.18,.84)" }, { transform: "scale(.9,1.1)" }, { transform: "scale(1.05,.96)" }, { transform: "scale(1)" }], { duration: 1200, easing: "ease-in-out" })];
    },
    /* the auto-reply types itself, line by line */
    "out-of-office": (box, img) => {
      box.style.background = "#78c8f0";
      const at = v => ({ clipPath: `inset(0 0 ${100 - v}% 0)` });
      return [run(img, [0, 29, 47, 53.5, 71, 100].map(at).map((f, i) => Object.assign(f, { offset: i / 5, easing: "steps(1,end)" })), { duration: 2200 })];
    }
  };
  let live = [], timer;
  function move(slug) {
    const box = view.querySelector(".w-hero .media"), img = box && box.querySelector("img");
    if (!img || !MOTION[slug] || App.reduced.matches) return;
    stop(box, img);
    live = MOTION[slug](box, img);
    const mine = live;
    timer = setTimeout(() => { if (mine === live) stop(box, img); }, 2300);
  }
  function stop(box, img) {
    clearTimeout(timer);
    live.forEach(a => a.cancel()); live = [];
    box.querySelectorAll(".w-copy").forEach(n => n.remove());
    box.style.background = ""; img.style.visibility = ""; img.style.top = "";
  }
  /* a case with its own movement arrives that way, instead of growing out of the tile */
  const travel = App.project.travel;
  App.project.travel = (source, rect, target) => {
    if (target.closest(".w-hero[data-motion]") && !App.reduced.matches) return;
    return travel.call(App.project, source, rect, target);
  };

  function render(p) {
    const [prev, next] = neighbours(p);
    const i = Math.max(0, window.PROJECTS.indexOf(p));
    view.className = "view work";
    const bar = el("div", { class: "case-bar" },
      el("h1", { tabindex: "-1" }, p.title),
      el("a", { href: "#" + prev.slug, "data-swap": true, rel: "prev" }, "Previous"),
      el("a", { href: "#" + next.slug, "data-swap": true, rel: "next" }, "Next"),
      el("button", { type: "button", class: "close", "data-close": true, "aria-label": "Close" }, el("i", { class: "dot", "aria-hidden": "true" })));
    const full = window.CASES && window.CASES[p.slug] && window.CASES[p.slug](el);
    const stage = el("div", { class: "hero w-hero" }, piece(p.cover, true));
    if (MOTION[p.slug]) {
      stage.dataset.motion = "";
      const box = stage.querySelector(".media");
      box.tabIndex = 0; box.setAttribute("role", "button"); box.setAttribute("aria-label", p.title + ", play the movement again");
      box.addEventListener("click", () => move(p.slug));
      box.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); move(p.slug); } });
    }
    const first = el("section", { class: "w-first" }, stage,
      el("p", { class: "w-cap" }, [p.client, p.discipline].filter(Boolean).join(", ") || "Details to come"));
    const words = el("section", { class: "w-story" }, story(p).map(([h, t]) => el("div", {}, el("h3", {}, h), el("p", {}, t))));
    const rows = el("section", { class: "w-rows" }, RHYTHM[i % 3].slice(0, 3).map(row => el("div", { class: "w-row n" + row.length }, row.map(([k, r]) => slot(k, r)))));
    const credits = p.credits || [["Art direction", "Stephanie Lüscher"], ...(p.collaborators || []).map(c => [c, "Name to come"])];
    const cred = el("section", { class: "w-credits" }, el("dl", { "aria-label": "Credits" }, credits.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v)))));
    /* Work leads: the next project large, the empty one small beside it. It leads to the footer. */
    const face = el("span", { class: "e-face", "aria-hidden": "true" }, el("i", { class: "e-plus" }));
    const shot = piece(next.cover);
    face.style.setProperty("--r", shot.style.getPropertyValue("--r"));
    const cap = (a, b) => el("span", { class: "e-cap" }, el("strong", {}, a), el("span", {}, b));
    const after = el("section", { class: "ending", "aria-label": "Where to next" },
      el("a", { class: "e-tile w-next", href: "#" + next.slug, "data-swap": true }, shot, cap("Next project", next.title)),
      el("a", { class: "e-tile e-blank", href: "#work", "data-foot": true }, face, cap("Untitled.", "Start one together")));
    view.replaceChildren(bar, full && full.first ? full.first : first, ...(full ? full.body : [words, rows, cred]), after);
    if (full && full.start) { full.start(); return view.querySelector(".w-hero .media"); }
    move(p.slug);
    return view.querySelector(".w-hero .media");
  }
  App.project.render = p => App.isNext(p.slug) ? orig.render(p) : render(p);

  /* The tile itself grows into the middle of the page, in place of the white dot. */
  addEventListener("click", e => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (window.TXON && e.target.closest && e.target.closest("#view-work ul.grid")) return;
    const a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a) return;
    const slug = a.getAttribute("href").slice(1);
    if (!window.PROJECTS.some(p => p.slug === slug)) return;
    e.preventDefault(); e.stopPropagation();
    if (a.hasAttribute("data-swap")) { try { history.replaceState(null, "", "#" + slug); dispatchEvent(new PopStateEvent("popstate")); } catch (err) { location.hash = slug; } }
    else location.hash = slug;
  }, true);

  const key = location.hash.slice(1), direct = window.PROJECTS.find(p => p.slug === key);
  if (direct) render(direct);
})(window.App);

/* "Who's this?" shows who, the way a project shows its picture. */
(function (App) {
  const link = document.querySelector('.head-nav a:nth-of-type(2)');
  if (!link || !window.SITE || !window.SITE.portrait) return;
  const float = App.el("span", { class: "who-float", "aria-hidden": "true" });
  document.body.append(float);
  const place = e => {
    const w = float.offsetWidth, x = Math.max(12, Math.min(innerWidth - w - 12, e.clientX - w / 2));
    float.style.transform = `translate(${x}px,${Math.max(e.clientY + 20, (document.querySelector(".head") || link).getBoundingClientRect().bottom + 8)}px)`;
  };
  const off = () => float.classList.remove("on");
  link.addEventListener("pointerenter", e => {
    if (e.pointerType !== "mouse") return;
    if (!float.firstChild) float.append(App.media(window.SITE.portrait, { eager: true }));
    float.classList.add("on"); place(e);
  });
  link.addEventListener("pointermove", e => { if (e.pointerType === "mouse") place(e); });
  link.addEventListener("pointerleave", off);
  link.addEventListener("click", off);
  addEventListener("hashchange", off);
})(window.App);

/* "Work" shows the work: hovering the menu item flicks through the project images. */
(function (App) {
  const link = document.querySelector('.head-nav a:nth-of-type(1)');
  if (!link || !window.PROJECTS) return;
  const covers = window.PROJECTS.filter(p => p.cover && p.cover.src).map(p => p.cover);
  if (!covers.length) return;
  const float = App.el("span", { class: "who-float", "aria-hidden": "true" });
  document.body.append(float);
  let i = 0, tick = 0;
  const show = () => { float.replaceChildren(App.media(covers[i++ % covers.length], { eager: true })); };
  const place = e => {
    const w = float.offsetWidth, x = Math.max(12, Math.min(innerWidth - w - 12, e.clientX - w / 2));
    float.style.transform = `translate(${x}px,${Math.max(e.clientY + 20, (document.querySelector(".head") || link).getBoundingClientRect().bottom + 8)}px)`;
  };
  const off = () => { float.classList.remove("on"); clearInterval(tick); tick = 0; };
  link.addEventListener("pointerenter", e => {
    if (e.pointerType !== "mouse") return;
    show(); float.classList.add("on"); place(e);
    if (!App.reduced.matches && !tick) tick = setInterval(show, 260);
  });
  link.addEventListener("pointermove", e => { if (e.pointerType === "mouse") place(e); });
  link.addEventListener("pointerleave", off);
  link.addEventListener("click", off);
  addEventListener("hashchange", off);
})(window.App);

/* The Untitled tiles in the grid: a click brings up the footer instead of opening a page. */
(function (App) {
  addEventListener("click", e => {
    const a = e.target.closest && e.target.closest(".grid a[href^='#']");
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const slug = a.getAttribute("href").slice(1);
    if (!App.isNext || !App.isNext(slug)) return;
    e.preventDefault(); e.stopPropagation();
    const end = () => document.documentElement.scrollHeight - innerHeight;
    scrollTo({ top: end(), behavior: App.reduced.matches ? "auto" : "smooth" });
    setTimeout(() => { if (end() - scrollY > 2) scrollTo({ top: end(), behavior: "auto" }); }, 1300);
  }, true);
})(window.App);

/* Untitled goes to the footer, at the end of the work page. Back brings you to the case again. */
(function (App) {
  addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[data-foot]");
    if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); e.stopPropagation();
    location.hash = "work";
    const end = () => document.documentElement.scrollHeight - innerHeight;
    const down = () => scrollTo({ top: end(), behavior: App.reduced.matches ? "auto" : "smooth" });
    setTimeout(() => { scrollTo(0, Math.max(0, end() - innerHeight * 1.5)); down(); }, 80);
    setTimeout(() => { if (document.body.dataset.view === "work" && end() - scrollY > 2 && end() - scrollY < 600) down(); }, 1300);
  }, true);
})(window.App);
