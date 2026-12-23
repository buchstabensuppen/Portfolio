/* "Project / Next": the unfinished case study that is also the Contact page. */
(function (App) {
  const el = App.el, SITE = window.SITE, N = SITE.next;
  const media = (name, ratio) => ({ src: "media/next/" + name + ".svg", ratio, alt: "" });

  /* The last tile: a plus, "Untitled" and an invitation, drawn to any shape. */
  const card = (w, h) => {
    const bg = "#fff", fg = "#000", u = Math.min(w, h), x = w / 2, y = h * .38, a = u * .14;
    const text = (at, to, size, more, words) => '<text fill="' + fg + '" x="' + at + '" y="' + to + '" font-size="' + size + '" font-weight="700" ' + more + '>' + words + '</text>';
    return "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '" font-family="Helvetica,Arial,sans-serif">' +
      '<rect width="' + w + '" height="' + h + '" fill="' + bg + '"/><rect x="3" y="3" width="' + (w - 6) + '" height="' + (h - 6) + '" fill="none" stroke="#000" stroke-width="6"/>' +
      '<path d="M' + (x - a) + ' ' + y + 'H' + (x + a) + 'M' + x + ' ' + (y - a) + 'V' + (y + a) + '" stroke="' + fg + '" stroke-width="' + u * .014 + '"/>' +
      text(x, y + u * .39, u * .22, 'text-anchor="middle" letter-spacing="' + -u * .004 + '"', N.tiles.small) +
      '</svg>');
  };

  /* One tile with the shape of a project, but not a project: filters, counts and "Surprise me" leave it out.
     It opens the "Small talk" page. Further down it turns into the footer (js/dots.js). */
  const tile = (size, slug) => ({
    slug, title: N.tiles[size], client: "", discipline: N.label, year: "",
    categories: [], collaborators: ["You"], experience: "next",
    cover: { src: card(1500, 1000), ratio: "3:2", alt: "" }, wide: { src: card(1500, 1000) }, more: ["media/next/more.svg"]
  });
  const projects = App.nextProjects = [tile("small", N.slug)];
  App.nextProject = projects[0];
  App.isNext = slug => projects.some(p => p.slug === slug);

  /* What the case study shows once a tile is open. */
  App.nextCase = slug => Object.assign({}, projects.find(p => p.slug === slug), {
    title: N.title, client: N.client, discipline: N.discipline, year: N.year,
    cover: innerWidth > 699 ? media("hero-wide", "16:9") : media("hero", "4:5"),
    size: ["You and me.", "Start small. Bring in more people when the idea asks for them."],
    credits: [["Creative lead", "Stephanie Lüscher"], ["Collaborator", "You"]]
  });

  /* One black screen, used twice: as the "Small talk" hover and as the top of the page it opens. */
  App.talkScreen = () => el("span", { class: "talk" },
    el("span", { class: "talk-kicker" }, N.title),
    el("i", { class: "talk-dot", "aria-hidden": "true" }),
    el("span", { class: "talk-big" }, ["Preferably about", "big things."].map(line => el("span", {}, el("span", {}, line + " ")))));

  App.cases = App.cases || {};
  App.cases.next = function (root) {
    root.parentNode.querySelector(".hero").append(App.talkScreen());
    const P = N.possibilities, B = SITE.booking;
    const email = SITE.contact.find(c => c.label === "Email");
    const booked = B.url && !B.url.includes("your-");
    const row = (title, ...body) => el("section", { class: "way" }, el("h2", {}, title), el("div", {}, ...body));

    const write = el("a", { class: "act", href: App.mail() }, P.idea.button);
    const address = el("a", { class: "address", href: App.mail() }, email.value);
    [write, address].forEach(a => a.addEventListener("click", () => { a.href = App.mail(); }));
    const coffee = el("a", { class: "act", target: booked ? "_blank" : null, rel: "noopener",
      href: booked ? B.url : email.href + "?subject=" + encodeURIComponent("Tea or a beer?") }, B.button);
    const pocket = el("button", { type: "button", class: "act" }, P.pocket.button);
    pocket.addEventListener("click", () => document.querySelector(".pocket-dot").click());

    root.append(
      el("p", { class: "next-mail" }, address,
        ...SITE.contact.filter(c => c.href && c.label !== "Email").map(c =>
          el("a", { href: c.href, target: c.href.startsWith("http") ? "_blank" : null, rel: "noopener" }, c.value))),
      el("section", { class: "way" }, el("div", {}, el("p", {}, P.idea.text), write)),
      row(P.coffee.title, el("p", {}, B.text + " " + B.note), coffee),
      row(P.pocket.title, el("p", {}, P.pocket.text), pocket));
  };
})(window.App);
