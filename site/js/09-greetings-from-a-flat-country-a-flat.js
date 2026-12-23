/* Greetings from a flat country: a flat line becomes mountains as you scroll.
   Intro from stephanieluescher.com, peaks from It's Nice That (2019). Other texts are a draft: please rewrite. */
window.App.cases["flat-country"] = function (root, project, s) {
  const { el, chapter } = s;
  const peaks = [["Bitterhügel", 5.1], ["Edamberg", 25.9], ["Hagelhubbel", 20.2], ["Visgrat", 24.3]];

  /* 1. The horizon: flat, then not. */
  const range = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  range.setAttribute("viewBox", "0 0 1000 500"); range.setAttribute("preserveAspectRatio", "none");
  range.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(range.namespaceURI, "path");
  range.append(path);
  const shape = [[0,0],[90,70],[170,40],[290,310],[360,200],[500,440],[610,240],[690,330],[820,120],[900,170],[1000,0]];
  const word = el("p", { class: "flat-word" }, "Flat.");
  const horizon = s.pinned(2.4, word, range);
  s.progress(horizon, v => {
    const k = Math.min(1, v * 1.25);
    path.setAttribute("d", "M" + shape.map(([x, h]) => x + " " + (496 - h * k)).join("L") + "L1000 500L0 500Z");
    word.textContent = k < .5 ? "Flat." : "Better.";
  });

  /* 2. Each peak rises inside its own mountain-shaped window, then the postcard squares up. */
  const climbs = peaks.map(([name, cm], i) => {
    const card = App.media({ src: "media/placeholders/flat-" + (i + 1) + ".svg", ratio: "4:3", alt: name + ", " + cm + " centimetres of food" });
    const height = el("span", { class: "altitude" }, "0.0 cm");
    const ruler = el("i", { class: "ruler", "aria-hidden": "true" });
    ruler.style.setProperty("--cm", cm);
    const scene = s.pinned(1.8, el("h3", {}, name), el("div", { class: "card" }, card), ruler, height);
    s.progress(scene, v => {
      const k = Math.min(1, v * 1.4), e = 1 - (1 - k) * (1 - k);
      const top = 100 - e * 100, side = 50 * (1 - Math.max(0, (k - .65) / .35));
      card.style.clipPath = `polygon(${side}% ${top}%, ${100 - side}% ${top}%, 100% 100%, 0 100%)`;
      height.textContent = (cm * e).toFixed(1) + " cm";
      ruler.style.transform = `scaleY(${e})`;
    });
    return scene;
  });

  root.append(
    horizon,
    chapter("The challenge", "In 2017 I left the Swiss mountains for a country in which the highest mountains are the speed bumps on the road."),
    chapter("Central idea", "As an answer to the lush slopes on the postcards sent by my parents, I decided to create my own alpinist postcards from the low lands."),
    chapter("Thinking", "A mountain is a pile with a good name and an exact height. Give salted fish, biscuits, cheese and sprinkles both, and the postcard does the rest."),
    ...climbs,
    chapter("Execution", "Photographed by Pim Top: sharp, carefully lit, heavily composed, so that a pile of food holds itself like a summit."),
    chapter("My contribution", "A self-initiated project: the concept, the art direction and choosing who to make it with."));
};
