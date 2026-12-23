/* About, told by scrolling: big type and one dot. Contact is the last project (js/next.js). */
(function (App) {
  const el = App.el, SITE = window.SITE, NS = "http://www.w3.org/2000/svg";
  const about = document.getElementById("view-about");

  const make = (tag, attrs, text) => {
    const n = document.createElementNS(NS, tag);
    Object.entries(attrs || {}).forEach(([k, v]) => n.setAttribute(k, v));
    if (text) n.textContent = text;
    return n;
  };
  const sentences = t => t.match(/[^.]+\./g).map(x => x.trim());
  const clamp = v => Math.min(1, Math.max(0, v));
  const ease = v => v * v * (3 - 2 * v);

  function render() {
    const s = App.story;
    const [title, hello, turn, clients, motto, setup, ten, decides, knifeLine] = SITE.about.map(b => b.lead || b.p);
    const big = (text, cls) => s.reveal(el("p", { class: cls || "big" }, text));

    /* 1. One dot. */
    const [iam, roles] = sentences(hello);
    const opening = el("section", { class: "open" },
      el("h1", { class: "huge" }, title.replace(/\.$/, ""), el("i", { class: "stop", "aria-hidden": "true" }), el("span", { class: "sr" }, ".")),
      el("p", { class: "mid" }, iam));

    /* 2. One dot, three roles: it makes a line, shapes a composition, then leads the others. */
    const roleList = [...roles.matchAll(/\b(an?) ([A-Z][\w ]*?) when (\w+)/g)].map(m => ({ art: m[1], role: m[2], verb: m[3] }));
    if (!roleList.length) roleList.push({ art: "", role: roles, verb: "" });
    const lerp = (a, b, t) => a + (b - a) * t;
    const mix = (p, q, t) => p.map((x, k) => lerp(x, q[k], t));
    const BASE = 480;
    const ALIGN = [[170, 40], [330, 70], [480, 24], [1060, 50], [1220, 80], [1370, 30], [1480, 18]].map(([x, r]) => [x, BASE - r, r]);
    const MESSY = ALIGN.map((_, i) => [220 + (i * 397) % 1160, 110 + (i * 211) % 330, 14 + (i * 23) % 50]);
    const END = [1500, 200, 40], CENTRE = [800, BASE - 110, 110];
    const wave = x => 300 + Math.sin(x / 110) * 70;
    const stageSvg = make("svg", { viewBox: "0 0 1600 600", "aria-hidden": "true" });
    const trail = make("path", { d: "M80 430 C 260 120, 420 540, 620 300 S 920 110, 1040 360 S 1320 520, 1500 200", fill: "none", stroke: "currentColor", "stroke-width": 10, "stroke-linecap": "round" });
    const crowd = ALIGN.map(() => make("circle", {}));
    const lead = make("circle", {});
    stageSvg.append(trail, ...crowd, lead);
    let trailLen = 0;
    const tlen = () => trailLen || (trailLen = trail.getTotalLength() || 1);
    const drawDot = (c, [x, y, r]) => { c.setAttribute("cx", x); c.setAttribute("cy", y); c.setAttribute("r", Math.max(0, r)); };
    const who = el("p", { class: "big role-who", "aria-hidden": "true" });
    const when = el("p", { class: "mid role-when", "aria-hidden": "true" });
    let shown = -1;
    const showRole = k => {
      if (k === shown) return;
      shown = k;
      if (s.still()) { who.textContent = roles; when.textContent = ""; return; }
      const r = roleList[k];
      who.textContent = "I’m " + r.art + " " + r.role;
      when.textContent = r.verb ? "when " + r.verb + "." : "";
      App.animate(who, [{ opacity: 0, transform: "translateY(.25em)" }, { opacity: 1, transform: "none" }], 420);
      App.animate(when, [{ opacity: 0 }, { opacity: 0, offset: .4 }, { opacity: 1 }], 520);
    };
    const three = s.pinned(3, stageSvg, who, when, el("p", { class: "sr" }, roles));
    s.progress(three, v => {
      const k = Math.min(roleList.length - 1, Math.floor(v * 3));
      const t = clamp((v - k / 3) / .28);
      showRole(k);
      let main, others;
      if (k === 0) {
        const len = tlen(), e = ease(t), pt = trail.getPointAtLength(len * e);
        trail.style.opacity = 1; trail.style.strokeDasharray = len; trail.style.strokeDashoffset = len * (1 - e);
        main = [pt.x, pt.y, 40];
        others = ALIGN.map(() => [pt.x, pt.y, 0]);
      } else if (k === 1) {
        const a = ease(clamp(t / .4)), b = ease(clamp((t - .45) / .55));
        trail.style.strokeDashoffset = 0; trail.style.opacity = 1 - a;
        main = mix(END, CENTRE, ease(t));
        others = ALIGN.map((al, i) => mix(mix([END[0], END[1], 0], MESSY[i], a), al, b));
      } else {
        trail.style.opacity = 0;
        const a = ease(clamp(t / .35)), hx = lerp(900, 1480, ease(clamp((t - .3) / .7)));
        main = mix(CENTRE, [hx, wave(hx), 44], a);
        others = ALIGN.map((al, i) => { const x = hx - (i + 1) * 100; return mix(al, [x, wave(x), 22], a); });
      }
      drawDot(lead, main);
      others.forEach((o, i) => drawDot(crowd[i], o));
    });

    /* 3. Complicated becomes one simple dot, then something people see. */
    const [first, second] = turn.split(/(?<=,) (?=and simple)/);
    const idea = sentences(second);                       // the line about seeing, then what it becomes
    const svg = make("svg", { viewBox: "0 0 1000 1000", "aria-hidden": "true" });
    const dots = Array.from({ length: 36 }, (_, i) => {
      const messy = [500 + Math.cos(i * 2.4) * (90 + i * 11), 500 + Math.sin(i * 2.4) * (90 + i * 11), 8 + (i * 7) % 30];
      const seen = [110 + (i % 6) * 156, 110 + Math.floor(i / 6) * 156, 62];
      const c = make("circle", {});
      svg.append(c);
      return { c, messy, seen };
    });
    const say = el("p", { class: "mid say" });
    const simplify = s.pinned(3, svg, say);
    s.progress(simplify, v => {
      const one = [500, 500, 300];
      const toOne = ease(clamp(v / .4)), toMany = ease(clamp((v - .6) / .3));
      dots.forEach(d => {
        const [x, y, r] = d.messy.map((m, k) => {
          const mid = m + (one[k] - m) * toOne;
          return mid + (d.seen[k] - mid) * toMany;
        });
        d.c.setAttribute("cx", x); d.c.setAttribute("cy", y); d.c.setAttribute("r", r);
      });
      say.textContent = s.still() ? first + " " + idea[0] : v < .5 ? first : idea[0];
    });

    /* 4. Changing size along the way. */
    const [small, habit] = sentences(clients);
    const grow = el("section", { class: "grow-type" }, el("p", {}, small), el("p", {}, habit));
    s.progress(grow, v => grow.style.setProperty("--v", clamp(v * 1.3)));

    /* 5. The motto, at both sizes. */
    const [quiet, loud] = sentences(motto);
    const both = el("section", { class: "motto" }, s.reveal(el("p", { class: "tiny" }, quiet)), big(loud, "huge"));

    /* 6. The dot multiplies: one per collaborator. */
    const parts = sentences(setup);                       // the fourth and fifth are the list and "tools"
    const crew = parts[3].replace(/\.$/, "").split(", ").map(n => el("li", {}, el("i", { "aria-hidden": "true" }), n));
    const tools = el("p", { class: "mid tools-line" }, parts[4]);
    const gather = s.pinned(3, el("p", { class: "mid" }, parts[2]), el("ul", { class: "crew" }, crew), tools);
    s.progress(gather, v => {
      crew.forEach((li, i) => li.classList.toggle("on", v >= .06 + i * .09));
      tools.classList.toggle("on", v > .82);
    });

    /* 8. Ten people, or one good brain. */
    const [many, alone] = sentences(ten);
    const people = Array.from({ length: 10 }, () => el("i"));
    const row = el("div", { class: "ten", "aria-hidden": "true" }, people);
    const count = el("p", { class: "big" });
    const size = s.pinned(2.4, row, count);
    s.progress(size, v => {
      const one = v > .55;
      row.classList.toggle("one", one);
      count.textContent = s.still() ? many + " " + alone : one ? alone : many;
    });

    /* 9 and 10. */
    const [head, ...rest] = sentences(decides);
    const end = el("section", { class: "end" }, big(head, "huge"), big(rest.join(" "), "mid"));

    /* 11. Expertise, then the pocket knife. */
    const expertise = el("section", { class: "expertise" }, el("h2", {}, "Expertise"),
      SITE.expertise.map(([t, text]) => s.reveal(el("div", {}, el("h3", {}, t), el("p", {}, text)))));
    const finale = el("section", { class: "finale" }, big(knifeLine + " " + SITE.configurations));

    /* 3b. What an idea becomes: each word shows a project on hover, and opens it. */
    const PEEK = [["campaign", "summer-of-brothers-sisters"], ["identity", "just-identity"], ["film", "suffrage-cake"],
      ["visual world", "flat-country"], ["something else entirely", "out-of-office"]];
    const float = el("span", { class: "peek-float", "aria-hidden": "true" });
    const placeFloat = e => {
      const w = float.offsetWidth, h = float.offsetHeight;
      let x = e.clientX + 24, y = e.clientY - h / 2;
      if (x + w > innerWidth - 12) x = e.clientX - w - 24;
      y = Math.max(12, Math.min(innerHeight - h - 12, y));
      float.style.transform = `translate(${x}px,${y}px)`;
    };
    const becomes = el("p", { class: "big pad" });
    let left = idea.slice(1).join(" ");
    PEEK.forEach(([word, slug]) => {
      const p = window.PROJECTS.find(x => x.slug === slug), i = left.indexOf(word);
      if (!p || i < 0) return;
      const a = el("a", { class: "peek", href: "#" + slug, title: p.title }, word);
      a.addEventListener("pointerenter", e => {
        if (e.pointerType !== "mouse") return;
        float.replaceChildren(App.media(p.cover, { eager: true }));
        placeFloat(e); float.classList.add("on");
      });
      a.addEventListener("pointermove", e => { if (e.pointerType === "mouse") placeFloat(e); });
      a.addEventListener("pointerleave", () => float.classList.remove("on"));
      a.addEventListener("click", () => float.classList.remove("on"));
      becomes.append(left.slice(0, i), a);
      left = left.slice(i + word.length);
    });
    becomes.append(left);

    /* 12. The open invitation, moved here from the contact page. */
    const N = SITE.next, fact = (label, ...value) => el("div", {}, el("dt", {}, label), el("dd", {}, ...value));
    const invited = el("dl", { class: "you-and-me" }, fact("Client", N.client), fact("Discipline", N.discipline), fact("Year", N.year),
      fact("Size", el("b", {}, "You and me."), el("span", {}, "Start small. Bring in more people when the idea asks for them.")));

    about.replaceChildren(opening, el("figure", { class: "portrait" }, App.media(SITE.portrait)), three, simplify, s.reveal(becomes), grow, both,
      s.reveal(el("p", { class: "big pad" }, parts.slice(0, 2).join(" "))), gather, size, end, expertise, finale, invited, float);
  }

  App.about = { render };
})(window.App);
