/* Case study system: one modular, data-driven page for every project. */
(function (App) {
  const el = App.el, view = document.getElementById("view-project");
  const RH = [
    [["img", "16:9"], ["img", "4:5"], ["gif", "4:5"], ["film", "16:9"], ["img", "3:2"], ["img", "9:16"], ["img", "9:16"], ["gif", "1:1"]],
    [["film", "16:9"], ["img", "9:16"], ["img", "9:16"], ["img", "21:9"], ["gif", "1:1"], ["img", "1:1"], ["img", "16:9"], ["img", "4:5"]],
    [["img", "4:5"], ["img", "4:5"], ["gif", "16:9"], ["img", "3:2"], ["film", "4:5"], ["img", "16:9"], ["img", "1:1"], ["img", "3:2"]]
  ];
  const STK = [["dots", 1.0], ["100", 2.699], ["arrows", 1.04], ["coffee-time", 2.377], ["end-with-magic", 1.222], ["feedback-please", 2.745], ["happy-face", .639], ["hashtag", 1.208], ["high-five", .847], ["hive-mind", 1.451], ["recap", 3.386], ["lets-do-it", 1.528], ["yesss", 3.556], ["lets-start", 1.794], ["lets-talk", 1.574], ["newbie", 4.254], ["question", .762], ["sad-face", .665]];
  const F = {"pile": ["pile.jpg", 1600, 996, null], "flag": ["flag.jpg", 1600, 995, null], "scarf": ["scarf.jpg", 1600, 900, null], "cardstill": ["cardstill.jpg", 900, 1366, null], "values1": ["values1.jpg", 563, 1000, null], "values2": ["values2.jpg", 563, 1000, null], "values3": ["values3.jpg", 563, 1000, null], "values4": ["values4.jpg", 563, 1000, null], "tip1": ["tip1.jpg", 900, 900, null], "tip2": ["tip2.jpg", 900, 900, null], "tip3": ["tip3.jpg", 900, 900, null], "slogan1": ["slogan1.jpg", 1920, 1080, null], "slogan2": ["slogan2.jpg", 1920, 1080, null], "stickers": ["stickers.jpg", 1282, 1185, null], "icons-grid": ["icons-grid.jpg", 1920, 1284, null], "book": ["book.jpg", 1000, 1000, null], "poster": ["poster.jpg", 884, 1000, null], "social1": ["social1.jpg", 1920, 750, null], "stickerpile": ["stickerpile.jpg", 1600, 996, null], "social2": ["social2.jpg", 1920, 799, null], "typebook": ["typebook.jpg", 1600, 996, null], "hoodie": ["hoodie.jpg", 1000, 1000, null], "studio1": ["studio1.jpg", 1000, 1000, null], "studio2": ["studio2.jpg", 1000, 1000, null], "studio3": ["studio3.jpg", 1000, 1000, null], "studio4": ["studio4.jpg", 1000, 1000, null], "stairs": ["stairs.jpg", 1080, 1080, null], "door": ["door.jpg", 1600, 900, null], "tip-mobile": ["tip-mobile.jpg", 1000, 1000, null], "egos": ["egos.jpg", 1000, 1000, null], "hashtag": ["hashtag.webp", 223, 223, "hashtag-still.webp"], "tips": ["tips.jpg", 1000, 1000, null], "logo": ["logo.jpg", 1600, 900, null], "slide": ["slide.jpg", 1600, 900, null], "ask": ["ask.jpg", 1600, 900, null], "deck": ["deck.jpg", 1600, 900, null], "st-82": ["st-82.webp", 550, 220, "st-82-still.webp"], "st-yes": ["st-yes.webp", 720, 220, "st-yes-still.webp"], "st-88": ["st-88.webp", 250, 220, "st-88-still.webp"], "v-lasting": ["v-lasting.jpg", 900, 1600, null], "v-sync": ["v-sync.jpg", 900, 1600, null], "v-process": ["v-process.jpg", 900, 1600, null], "book": ["book.jpg", 1500, 1500, null], "question": ["question.webp", 600, 600, "question-still.webp"], "arrow-purple": ["arrow-purple.webp", 600, 600, "arrow-purple-still.webp"], "arrow-green": ["arrow-green.webp", 600, 600, "arrow-green-still.webp"], "j": ["j.webp", 600, 600, "j-still.webp"], "socks": ["socks.jpg", 1500, 1500, null], "st-do": ["st-do.webp", 236, 177, "st-do-still.webp"], "st-smile": ["st-smile.webp", 467, 477, "st-smile-still.webp"]};
  const JUST = {
    order: ["logo", "j", "deck", "slide", "ask", "v-lasting", "v-sync", "v-process", "tip-mobile", "egos", "tips", "st-yes", "hashtag", "question", "arrow-purple", "arrow-green", "st-82", "st-do", "book", "socks", "flag", "stairs", "door"],
    text: [["Challenge", "Designing a new identity for the agency you work at is a different kind of challenge. During my time at JUST, I experienced a studio full of energy, curiosity and creative ambition. Yet its visual identity didn\u2019t quite capture that spirit. We wanted to create an identity that felt as much like JUST on the outside as it did on the inside."], ["Idea", "Start with logic. End with magic. The new identity is built around two principles that guide JUST\u2019s creative process: Simplicity and Wonder. Every project starts by stripping things back to their essence, creating a clear foundation from which unexpected ideas can emerge. Rather than choosing between simplicity and expressiveness, we embraced the tension between the two."], ["Execution", "The contrast between Simplicity and Wonder runs through every element of the identity. From the expressive letterforms in the logo to the combination of clean typography, vibrant colours and playful illustrations. Moving away from the monochrome minimalism typical of design studios, we created a visual language that reflects the energy of the people behind it. A flexible collection of graphic elements and stickers brings little moments of wonder to everything from presentations and Figma files to laptops and the studio itself."]],
    credits: [["Client", "just.agency"], ["Made at", "JUST"], ["Art Director", "Stephanie L\u00fcscher"], ["Animation", "Liam van Dijk"], ["Designer", "Roland Cos, Simone van Delft, Melissa Akkoc"], ["Creative Director", "Merijn Straathof, Alessandro Carosso"]]
  };
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  Object.assign(F, {"fc-wide": ["fc-wide.jpg", 2000, 1179, null], "fc-cheese": ["fc-cheese.jpg", 1440, 1800, null], "fc-stamppot": ["fc-stamppot.jpg", 1440, 1800, null], "fc-stroop": ["fc-stroop.jpg", 1440, 1800, null], "fc-bitter": ["fc-bitter.jpg", 1240, 1749, null], "fc-hagel": ["fc-hagel.jpg", 1240, 1749, null], "fc-herring": ["fc-herring.jpg", 1240, 1749, null], "fc-edamberg-card": ["fc-edamberg-card.jpg", 2000, 1124, null], "fc-visgrat-card": ["fc-visgrat-card.jpg", 2000, 1125, null], "fc-hagel-card": ["fc-hagel-card.jpg", 2000, 1124, null], "fc-bitter-card": ["fc-bitter-card.jpg", 2000, 1125, null]});
  Object.assign(F, {"fc-visgrat-front": ["fc-visgrat-front.jpg", 884, 1300, null], "fc-visgrat-back": ["fc-visgrat-back.jpg", 884, 1300, null], "fc-hagel-front": ["fc-hagel-front.jpg", 778, 1153, null], "fc-hagel-back": ["fc-hagel-back.jpg", 778, 1153, null], "fc-bitter-front": ["fc-bitter-front.jpg", 883, 1300, null], "fc-bitter-back": ["fc-bitter-back.jpg", 883, 1300, null]});
  const WMSVG = "<svg viewBox=\"0 0 1521 358\" role=\"img\" aria-label=\"stormvloed\" fill=\"#000\"><g class=\"wm-l\" style=\"--i:0\"><path d=\"M128.749 221.014C124.142 213.2 117.379 204.546 108.551 195.074L72.4656 155.87C65.884 148.875 61.2542 142.197 58.5761 135.814C55.8981 129.454 54.5591 121.936 54.5591 113.282V105.559C54.5591 97.7459 55.9662 92.0221 58.735 88.4333C61.5038 84.8445 65.7705 83.0274 71.5351 83.0274C77.2996 83.0274 81.7933 84.8218 84.494 88.4333C87.172 92.0448 88.511 97.7459 88.511 105.559V115.44C88.511 123.889 90.7805 130.499 95.2969 135.337C99.8132 140.175 106.1 142.583 114.111 142.583C122.123 142.583 128.727 140.175 133.243 135.337C137.759 130.499 140.029 123.867 140.029 115.44V107.104C140.029 86.5253 133.901 70.2168 121.669 58.1785C109.436 46.1402 92.7323 40.1211 71.5578 40.1211C50.3832 40.1211 32.7945 46.4128 20.0398 58.9508C7.28514 71.5342 0.9305 88.5014 0.9305 109.898V118.529C0.9305 134.588 3.2454 148.375 7.85252 159.891C12.4823 171.407 20.766 183.559 32.681 196.301L66.2925 231.189C74.9166 240.434 80.5677 248.157 83.2458 254.335C85.9238 260.513 87.2401 268.94 87.2401 279.638V292.289C87.2401 307.508 80.9762 315.117 68.4258 315.117C62.457 315.117 57.8499 313.073 54.5364 308.939C51.2456 304.827 49.6116 298.649 49.6116 290.427V254.925H0V287.02C0 309.234 6.26386 326.633 18.8143 339.171C31.3647 351.731 48.4314 358 70.0145 358C91.5976 358 108.823 351.777 121.669 339.33C134.514 326.883 140.937 309.847 140.937 288.246V274.05C140.937 262.739 140.052 253.017 138.327 244.886C136.579 236.754 133.379 228.782 128.749 220.968V221.014Z\"/></g><g class=\"wm-l\" style=\"--i:2\"><path d=\"M341.173 40.1211C318.042 40.1211 299.969 46.5032 286.979 59.2674C273.966 72.0317 267.471 89.9288 267.471 112.959V285.163C267.471 307.988 273.966 325.84 286.979 338.718C299.992 351.573 318.042 358 341.173 358C364.305 358 382.036 351.573 395.049 338.718C408.062 325.863 414.58 308.011 414.58 285.163V112.959C414.58 90.1333 408.085 72.2815 395.049 59.4037C382.036 46.5486 364.1 40.1211 341.173 40.1211ZM359.132 288.865C359.132 303.877 353.138 311.395 341.173 311.395C329.209 311.395 322.896 303.877 322.896 288.865V109.257C322.896 94.2442 328.981 86.7264 341.173 86.7264C353.366 86.7264 359.132 94.2442 359.132 109.257V288.865Z\"/></g><g class=\"wm-l\" style=\"--i:3\"><path d=\"M525.18 42.1777H521.478C514.074 42.1777 506.919 46.1393 500.014 54.0172C493.132 61.9177 488.544 72.5347 486.296 85.8456V44.6226H437.213V352.856H492.451V120.617C492.451 113.848 494.359 108.619 498.174 104.929C501.99 101.239 507.282 99.3829 514.073 99.3829H522.091C533.402 99.3829 539.058 93.7461 539.058 82.4726V56.3262C539.058 51.8213 537.877 48.3352 535.515 45.8677C533.152 43.4002 529.7 42.1777 525.18 42.1777V42.1777Z\"/></g><g class=\"wm-l\" style=\"--i:4\"><path d=\"M743.362 40.1211C732.26 40.1211 722.589 43.451 714.37 50.1333C706.129 56.8157 700.181 65.4689 696.48 76.138C694.21 64.4495 689.533 55.5246 682.45 49.3632C675.367 43.2018 665.945 40.1211 654.23 40.1211C642.515 40.1211 633.094 43.315 624.762 49.6577C616.43 56.0229 610.323 64.4269 606.418 74.8922V44.425H555.518V352.857H610.731V110.615C610.731 103.842 612.479 98.4504 615.976 94.441C619.472 90.4542 623.99 88.4381 629.552 88.4381C634.501 88.4381 638.247 90.0918 640.813 93.3537C643.378 96.6382 644.65 101.146 644.65 106.9V352.834H699.886V110.615C699.886 103.842 701.634 98.4504 705.13 94.441C708.627 90.4542 713.144 88.4381 718.707 88.4381C728.787 88.4381 733.827 94.5995 733.827 106.9V352.834H789.041V93.6934C789.041 77.0668 784.931 63.9965 776.713 54.4373C768.472 44.9007 757.37 40.1211 743.385 40.1211H743.362Z\"/></g><g class=\"wm-l\" style=\"--i:5\"><path d=\"M876.841 298.819L856.599 45.2637H804.471L837.892 352.856H912.722L946.436 45.2637H897.083L876.841 298.819Z\"/></g><g class=\"wm-l\" style=\"--i:7\"><path d=\"M1115.81 40.1211C1092.68 40.1211 1074.61 46.5032 1061.62 59.2674C1048.6 72.0317 1042.11 89.9288 1042.11 112.959V285.163C1042.11 307.988 1048.6 325.84 1061.62 338.718C1074.63 351.573 1092.68 358 1115.81 358C1138.94 358 1156.67 351.573 1169.69 338.718C1182.7 325.863 1189.22 308.011 1189.22 285.163V112.959C1189.22 90.1333 1182.72 72.2815 1169.69 59.4037C1156.67 46.5486 1138.74 40.1211 1115.81 40.1211V40.1211ZM1133.77 288.865C1133.77 303.877 1127.78 311.395 1115.81 311.395C1103.85 311.395 1097.53 303.877 1097.53 288.865V109.257C1097.53 94.2442 1103.62 86.7264 1115.81 86.7264C1128 86.7264 1133.77 94.2442 1133.77 109.257V288.865Z\"/></g><g class=\"wm-l\" style=\"--i:8\"><path d=\"M1282.29 40.1211C1259.43 40.1211 1241.47 46.5486 1228.38 59.4037C1215.31 72.2588 1208.76 89.9061 1208.76 112.323V285.163C1208.76 307.988 1215.31 325.84 1228.38 338.718C1241.45 351.573 1259.52 358 1282.59 358C1305.66 358 1323.16 351.664 1335.09 339.013C1347.03 326.362 1353 308.42 1353 285.163V254.91H1303.27V289.773C1303.27 297.382 1301.73 303.105 1298.66 306.898C1295.57 310.714 1290.63 312.622 1283.82 312.622C1277 312.622 1272.02 310.714 1268.84 306.898C1265.63 303.105 1264.04 297.382 1264.04 289.773V212.915H1354.84V112.346C1354.84 89.7244 1348.41 72.0317 1335.55 59.2674C1322.68 46.5032 1304.91 40.1211 1282.27 40.1211H1282.29ZM1299.88 174.986H1263.75V107.395C1263.75 100.195 1265.29 94.7438 1268.38 91.0417C1271.47 87.3397 1275.91 85.4773 1281.66 85.4773C1287.41 85.4773 1291.88 87.3397 1295.09 91.0417C1298.29 94.7438 1299.88 100.195 1299.88 107.395V174.986Z\"/></g><g class=\"wm-l\" style=\"--i:6\"><path d=\"M991.053 0C982.713 0 976.122 2.39931 971.234 7.22055C966.369 12.0418 963.926 18.9681 963.926 27.9768V352.856H1018.45V27.9994C1018.45 18.9681 1016.01 12.0644 1011.14 7.24319C1006.25 2.42194 999.572 0.022635 991.03 0.022635L991.053 0Z\"/></g><g class=\"wm-l\" style=\"--i:9\"><path d=\"M1513.12 7.23759C1508.18 2.40497 1501.44 0 1492.81 0C1484.19 0 1477.74 2.40497 1472.8 7.23759C1467.89 12.0702 1465.42 19.0129 1465.42 28.0428L1465.13 69.4265C1455.69 50.1186 1441.14 40.4534 1421.45 40.4534C1406.26 40.4534 1394.63 45.6944 1386.55 56.1764C1378.44 66.6585 1374.39 81.2471 1374.39 99.965V298.806C1374.39 317.524 1378.44 332.044 1386.55 342.436C1394.65 352.827 1406.28 358 1421.45 358C1432.72 358 1442.45 354.71 1450.67 348.131C1458.86 341.551 1465.13 331.591 1469.43 318.227V353.689H1520.18L1520.47 28.0655C1520.47 19.0129 1518 12.0929 1513.09 7.26028L1513.12 7.23759ZM1465.45 271.376C1465.45 284.739 1463.91 294.178 1460.83 299.736C1457.75 305.295 1452.84 308.063 1446.07 308.063C1435.21 308.063 1429.78 301.279 1429.78 287.711V111.355C1429.78 97.5827 1435.21 90.7082 1446.07 90.7082C1452.84 90.7082 1457.75 93.4308 1460.83 98.876C1463.91 104.321 1465.45 113.828 1465.45 127.395V271.376Z\"/></g><g class=\"wm-l\" style=\"--i:1\"><path d=\"M233.239 352.856C242.297 352.856 249.221 350.683 254.057 346.36C258.892 342.014 261.299 336.084 261.299 328.501C261.299 320.918 258.892 315.237 254.057 310.891C249.221 306.568 242.275 304.395 233.239 304.395H230.333C230.243 302.222 230.424 299.664 230.424 297.152V86.8051H256.1V44.6588H230.424V27.9768C230.424 18.9455 227.95 12.0418 223.023 7.22055C218.074 2.39931 211.309 0 202.66 0C194.01 0 187.54 2.39931 182.591 7.22055C177.665 12.0418 175.19 18.9681 175.19 27.9768V44.6588H150.195V86.8051H175.19V304.87C175.19 334.499 188.97 350.366 216.485 352.562L233.217 352.856H233.239Z\"/></g></svg>";
  const FC = { text: [["Problem", "In 2017 I left the Swiss mountains for a country in which the highest mountains are the speed bumps on the road. Every now and then my parents send me a typical postcard of the mountains back home. Every breakfast, lunch and dinner I\u2019d sit and the postcards hanging over my dining table stare back at me."], ["Idea", "That\u2019s when it came to me. As an answer to the lush slopes on the postcards sent by my parents, I decided to create my own alpinist postcards from the low lands. Because where the Netherlands has no scenery at high altitude, it does have many typical foods only the Dutch seem to enjoy, and no one else."], ["Execution", "Greetings from a flat country is a mountain range which shows the summits of Dutch cuisine. Nothing monumental or grandiose, just the simplest reflection of my new culture, food."]] };
  const real = k => { const [f, w, h, still] = F[k]; const fig = el("figure", { class: "o-m o-real" }, el("img", { src: App.img((calm && still ? still : f)), alt: k.replace(/-/g, " "), width: w, height: h, loading: "lazy", decoding: "async" })); fig.style.setProperty("--r", w / h); return fig; };
  const R = s => { const [w, h] = String(s).split(":").map(Number); return w / h; };
  const slot = ([k, r]) => {
    const f = el("figure", { class: "o-m" }, k === "film" ? el("span", { class: "o-play", "aria-hidden": "true" }) : "", el("figcaption", {}, { img: "Image", gif: "GIF", film: "Film" }[k] + " to come, " + r));
    f.style.setProperty("--r", R(r)); return f;
  };
  const cover = p => {
    if (p.slug === "just-identity") { const f = real("pile"); f.classList.add("o-cover"); return f; }
    if (p.slug === "flat-country") { const f = real("fc-wide"); f.classList.add("o-cover"); return f; } const b = App.media(p.cover, { eager: true }); b.style.setProperty("--r", R(p.cover.ratio || "4:5")); const f = el("figure", { class: "o-m o-cover" }, b); f.style.setProperty("--r", R(p.cover.ratio || "4:5")); return f; };
  const rows = (items, pattern) => { const out = []; let i = 0, k = 0; while (i < items.length && k < 40) { const n = pattern[k++ % pattern.length]; out.push(el("div", { class: "o-row" }, items.slice(i, i + n))); i += n; } return out; };
  const story = p => {
    if (p.slug === "just-identity") return JUST.text;
    if (p.slug === "flat-country") return FC.text;
    const t = (p.blocks || []).filter(b => b.type === "text" && b.body).map(b => b.body);
    const own = { "nederland-leest": [t[0], t[1], t[2]], "arte-re": [t[0], t[1], t[2]], "citizenm": [t[0], t[1], t[2]], "out-of-office": [t[0], t[1], t[2]], "kinderboekenweek": [t[0], t[1], t[2]], "stormvloed": [t[0], t[1], t[2]], "summer-of-dreams": [t[0], t[1], t[2]], "suffrage-cake": [t[0], t[1], t[2]], "fifteen-percent": [t[0], t[1], t[2]], "summer-of-brothers-sisters": [t[0], t[1], t[2]], "more-green-less-heat": [t[0], t[1], t[2]] }[p.slug] || [];
    return (p.slug === "out-of-office" ? ["Problem", "Solution", "Execution"] : ["Challenge", "Idea", "Execution"]).map((h, i) => [h, own[i] || "To come."]);
  };
  const block = ([h, t]) => el("div", { class: "o-t" }, el("h3", {}, h), el("p", {}, t));
  const credits = p => { const c = p.slug === "just-identity" ? JUST.credits : p.credits || [["Art direction", "Stephanie Lüscher"], ...(p.collaborators || []).map(x => [x, "Name to come"])]; return el("dl", { class: "o-cred", "aria-label": "Credits" }, c.map(([k, v]) => el("div", {}, el("dt", {}, k), el("dd", {}, v)))); };
  const meta = p => el("p", { class: "o-meta" }, [p.client, p.discipline, p.year].filter(Boolean).join(", ") || "Details to come");
  const head = p => el("header", { class: "o-head" }, el("h2", {}, p.title), meta(p));

  const A = (p, m) => { const a = [cover(p), ...m]; a.forEach(x => x.classList.remove("o-cover")); return a; };
  const fig = (x, i, n, c) => el("div", { class: "cm-fig " + (c || "") }, x, el("p", { class: "cm-cap" }, el("span"), el("span", {}, (i + 1) + " / " + n)));
  const SZ = [22, 38, 64];
  let sz = 2; try { const v = sessionStorage.getItem("ng-sz"); if (v !== null && +v >= 0 && +v < 3) sz = +v; } catch (e) {}
  const gapPx = () => Math.min(44, Math.max(12, innerWidth * .022));
  function justify(box, items) {
    const W = box.clientWidth; if (!W) return;
    const g = gapPx(), t = SZ[sz] * innerHeight / 100;
    const rows = []; let row = [], sum = 0;
    items.forEach(it => { const r = +it.style.getPropertyValue("--r") || 1; row.push(it); sum += r; const h = (W - g * (row.length - 1)) / sum; if (h <= t) { rows.push({ row, last: false }); row = []; sum = 0; } });
    /* a short last row joins the one above, so every row fills the width */
    if (row.length) { if (rows.length) rows[rows.length - 1].row.push(...row); else rows.push({ row, last: true }); }
    box.replaceChildren(...rows.map(({ row, last }) => { const d = el("div", { class: "ng-row" + (last ? " last" : "") }, row); row.forEach(it => { const r = +it.style.getPropertyValue("--r") || 1; it.style.flex = last ? "0 0 " + Math.round(t * r) + "px" : r + " 1 0"; it.style.maxWidth = last ? "100%" : ""; }); return d; }));
  }
  const scales = (onChange) => { const g = el("div", { class: "ng-sc", role: "group", "aria-label": "Image size" }); const bs = [1, 3, 5].map((d, i) => { const b = el("button", { type: "button", "aria-label": ["Small", "Medium", "Large"][i] + " images", "aria-pressed": String(i === sz) }, el("i")); b.style.setProperty("--d", [8, 16, 26][i] + "px"); b.addEventListener("click", () => { sz = i; try { sessionStorage.setItem("ng-sz", i); } catch (e) {} bs.forEach((x, k) => x.setAttribute("aria-pressed", String(k === i))); onChange(); }); return b; }); g.append(...bs); return g; };
  const NAMEOF = { pile: "Sticker pile", logo: "Logo", j: "J", deck: "Deck", slide: "Slide", ask: "Ask the right question", "v-lasting": "Making things that last", "v-sync": "In sync", "v-process": "Our process", "tip-mobile": "Mobile first", egos: "No big egos", tips: "Friday tips", "st-yes": "Sticker, Yes", hashtag: "Hashtag", question: "Question mark", "arrow-purple": "Arrow, purple", "arrow-green": "Arrow, green", "st-82": "Sticker, 82", "st-do": "Sticker, Let's do it", book: "Book", socks: "Socks", flag: "Flag", stairs: "Stairs", door: "Door" };
  Object.assign(F, window.CASE_ASSETS);
  Object.assign(NAMEOF, window.CASE_NAMES);
  const MEDIUM = k => (F[k] && F[k][3]) ? "Animation" : "Still";
  /* ---------- configurable case content (JUST is the template) ---------- */
  const CASES = window.CASE_LAYOUTS;
  const compose = (p) => {
    const n = RH[Math.max(0, window.PROJECTS.indexOf(p)) % 3].map(slot);
    return { blocks: [["open", p], ["text", 0], ["full", n[0]], ["pair", n[1], n[2]], ["text", 1], ["asym", n[3], [n[4]]], ["two3", n[5], "r"], ["text", 2], ["bleed", n[6]], ["trio", n[7], slot(RH[0][1]), slot(RH[0][2])]], zoom: [] };
  };
  /* ---------- page ---------- */
  let variant = "A"; try { const v = sessionStorage.getItem("cs-var"); if (v === "A" || v === "B") variant = v; } catch (e) {}
  let collapsed = false;
  let mode = "1"; try { const m = "1"; if (m === "1" || m === "2") mode = m; } catch (e) {}
  const N = x => typeof x === "string" ? real(x) : x;
  function build(p) {
    const cfg0 = CASES[p.slug] || (p.slug === "stormvloed" ? (c => Object.assign({}, c, { blocks: [...c.blocks, ["live", "It’s alive", "https://stormvloed.nl/projecten"]] }))(compose(p)) : compose(p)), tx = story(p), reg = [], assets = [];
    const cfg = Object.assign({}, cfg0);
    const intro2 = mode === "2" && cfg0.intro;
    if (intro2) cfg.blocks = cfg0.blocks.filter(b => b[0] !== "open" && b[0] !== "text" && !(b[0] === "full" && b[1] === cfg0.intro.enter));
    const live = [];
    const pool = (() => { const l = App.overview.list(); return l.includes(p) ? l : window.PROJECTS; })();
    const i0 = pool.indexOf(p), prev = pool[(i0 + pool.length - 1) % pool.length], next = pool[(i0 + 1) % pool.length];
    const asset = (k, cls) => {
      let f; if (typeof k === "string") { f = real(k); const d = F[k]; if (d && d[3] && !calm) { f.dataset.moving = App.img(d[0]); f.dataset.still = App.img(d[3]); } f.dataset.name = NAMEOF[k] || k; f.dataset.med = MEDIUM(k); }
      else if (k && k.slug) { f = cover(k); f.dataset.name = k.title; f.dataset.med = "Still"; }
      else { f = N(k); f.dataset.name = "Image to come"; f.dataset.med = "Still"; }
      f.classList.add("cs-a"); if (cls) f.classList.add(...cls.split(" ")); f.tabIndex = 0; f.setAttribute("role", "button"); f.setAttribute("aria-label", "Open " + f.dataset.name + " in viewer");
      f.dataset.zoom = cfg.zoom && typeof k === "string" && cfg.zoom.includes(k) ? "1" : "";
      assets.push(f); reg.push({ el: f, kind: "img" }); return f;
    };
    const jlIn = (s, fn) => { let done = false; const io = new IntersectionObserver(es => { if (!done && es.some(e => e.isIntersecting)) { done = true; io.disconnect(); fn(); } }, { threshold: .45 }); io.observe(s); };
    const textBlock = i => { const x = tx[i]; const s = el("section", { class: "cs-text", "data-label": x[0] }, el("p", { class: "cs-lab" }, x[0]), (() => { const m = String(x[1]).match(/^([\s\S]+?[.!?”])\s+([\s\S]*)$/); return el("p", { class: "cs-big" }, el("span", { class: "cs-lead" }, m ? m[1] : x[1]), m ? " " + m[2] : ""); })()); reg.push({ el: s, kind: "text", label: x[0] }); return s; };
if (!window.__vmClick) { window.__vmClick = 1; document.addEventListener("click", e => { const bx = e.target.closest && e.target.closest(".cs-vbox"), fr = bx && bx.querySelector("iframe"); if (fr && fr.__toggle) fr.__toggle(); }); }
(function () { const P = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { const r = P.apply(this, arguments); if (r && r.catch) r.catch(e => { if (e && e.name === "NotAllowedError") { this.controls = true; this.setAttribute("playsinline", ""); } }); return r; }; })();
const recVid = (n, label) => { const v = el("video", { src: App.img("cm-rec" + n + ".mp4"), poster: App.img("cm-rec" + n + "-still.jpg"), playsinline: true, loop: true, muted: true, preload: "metadata", "aria-label": label }); v.muted = true; v.style.cursor = "pointer"; if (calm) v.controls = true; else { if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && e.intersectionRatio >= .45) v.play().catch(() => {}); else if (!e.isIntersecting) v.pause(); }), { threshold: [0, .45, .6] }).observe(v); v.addEventListener("click", () => { if (v.paused) v.play().catch(() => {}); else v.pause(); }); } const w = el("div", { class: "cs-rvw" }); const bar = el("i", { class: "cs-rvb", "aria-hidden": "true" }); bar.innerHTML = "<b></b><b></b><b></b><u>citizenm.design</u>"; w.append(v, bar); return w; };
const vmFrame = (id, hash, label) => { const f = el("iframe", { src: "https://player.vimeo.com/video/" + id + (hash ? "?h=" + hash + "&" : "?") + "title=0&byline=0&portrait=0&badge=0&loop=1&playsinline=1&api=1&dnt=1&autopause=0&controls=" + (matchMedia("(pointer:coarse)").matches ? 1 : 0) + "&pip=0&keyboard=0&transparent=0", title: label, loading: "lazy", allow: "autoplay; fullscreen; picture-in-picture", allowfullscreen: "" }); let vis = false, ready = false, playing = false; const send = m => { try { f.contentWindow.postMessage(JSON.stringify(m), "https://player.vimeo.com"); } catch (_) {} }; const go = () => { send({ method: "setVolume", value: 1 }); send({ method: "play" }); }; window.addEventListener("message", e => { if (e.source !== f.contentWindow) return; try { const d = typeof e.data === "string" ? JSON.parse(e.data) : e.data; if (d.event === "play") playing = true; else if (d.event === "pause" || d.event === "ended") playing = false; else if (d.event === "ready") { send({ method: "addEventListener", value: "play" }); send({ method: "addEventListener", value: "pause" }); } } catch (_) {} }); f.addEventListener("load", () => { ready = true; send({ method: "addEventListener", value: "play" }); send({ method: "addEventListener", value: "pause" }); if (vis) { go(); setTimeout(() => { if (vis) go(); }, 700); } }); if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting && e.intersectionRatio >= .45; if (!ready) return; if (vis) go(); else if (!e.isIntersecting) send({ method: "pause" }); }), { threshold: [0, .45, .6] }).observe(f); f.__toggle = () => { if (playing) send({ method: "pause" }); else go(); }; return f; };
    const B = {
      open: k => { const f = asset(k, "cs-open"); const im0 = f.querySelector("img"); if (im0) { im0.loading = "eager"; im0.setAttribute("fetchpriority", "high"); } const s = el("section", { class: "cs-sec cs-bleed" }, f); return s; },
      sdzzz: () => { const s = el("section", { class: "cs-sec cs-zzz" }); const zl = ["Z", "z", "z", ".", ".", "."].map((c, i) => '<span class="zz-o" style="--i:' + i + '"><span class="zz-i" style="--i:' + i + '">' + c + '</span></span>').join(""); s.innerHTML = '<p class="zz-l zz-1">Nothing to do.</p><p class="zz-l zz-2">Nowhere to go.</p><p class="zz-l zz-3" aria-label="Zzz...">' + zl + '</p>'; if (!calm) { let q = 0; const upd = () => { q = 0; const r = s.getBoundingClientRect(), vh = innerHeight; const p = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))); s.style.setProperty("--z", p.toFixed(4)); }; addEventListener("scroll", () => { if (!q) q = requestAnimationFrame(upd); }, { passive: true }); requestAnimationFrame(upd); } else s.style.setProperty("--z", "0"); return s; },
      crumbs: (v) => { const L = [[[0, 83, 54, 260, 160], [10, 90, 70, 340, -120], [16, 86, 40, 200, 220], [18, 93, 36, 420, 90]], [[12, 91, 64, 300, -140], [3, 84, 44, 220, 180], [14, 88, 60, 380, 100], [17, 94, 34, 460, -200]], [[1, 85, 48, 280, 130], [9, 92, 72, 360, -90], [19, 87, 38, 240, 260]], [[2, 89, 50, 260, -170], [13, 83, 66, 340, 110], [5, 93, 42, 220, 200], [15, 86, 58, 400, -80]]][v | 0] || []; const s = el("section", { class: "cs-sec cs-crumbs", "aria-hidden": "true" }); const cs = L.map(([i, x, w, sp, rt]) => { const im = el("img", { src: App.img("sc-crumb" + i + ".png"), alt: "", width: 100, height: 100, loading: "lazy", decoding: "async" }); im.style.cssText = "left:" + x + "%;width:" + w + "px"; s.append(im); return [im, sp, rt]; }); if (!calm) { let q = 0; const upd = () => { q = 0; const r = s.getBoundingClientRect(), vh = innerHeight; if (r.top > vh + 400 || r.top < -400) return; const p = Math.max(0, Math.min(1, (vh - r.top) / (vh + 200))); const o = Math.min(1, p / .15, (1 - p) / .15); cs.forEach(([im, sp, rt]) => { im.style.transform = "translateY(" + ((p - .5) * sp).toFixed(1) + "px) rotate(" + (p * rt).toFixed(1) + "deg)"; im.style.opacity = o.toFixed(2); }); }; addEventListener("scroll", () => { if (!q) q = requestAnimationFrame(upd); }, { passive: true }); requestAnimationFrame(upd); } else cs.forEach(([im]) => { im.style.opacity = ".9"; }); return s; },
      jword: () => { const s = el("section", { class: "cs-sec cs-jl cs-jword" }); s.innerHTML = '<svg viewBox="359 496 463 133" role="img" aria-label="JUST logo">' + ["M455.423 496.878V498.795C455.423 535.034 455.423 571.279 455.423 607.518C455.423 608.935 454.727 609.646 453.334 609.65C450.013 609.65 446.692 609.797 443.383 609.613C438.53 609.343 436.343 611.653 436.588 616.328C436.772 619.74 436.625 623.165 436.625 626.584C436.625 627.135 436.625 627.686 436.625 628.348H395.454C395.424 627.803 395.362 627.215 395.356 626.633C395.344 622.803 395.369 618.974 395.344 615.145C395.32 611.573 393.432 609.699 389.866 609.644C388.132 609.619 386.392 609.668 384.664 609.57C380.528 609.343 376.337 605.704 375.669 601.826C374.836 597.011 377.097 592.569 381.257 590.688C388.279 587.52 395.179 592.875 395.332 599.541C395.369 601.226 395.32 602.91 395.369 604.595C395.454 607.616 397.354 609.595 400.381 609.607C409.572 609.656 422.422 609.656 431.613 609.607C434.621 609.588 436.582 607.591 436.606 604.577C436.655 598.708 436.631 592.838 436.631 586.969C436.631 563.952 436.631 519.877 436.631 496.859H455.423V496.878Z", "M566.912 572.884C566.912 593.506 553.008 608.486 533.871 608.486C514.734 608.486 500.83 593.519 500.83 572.884V496H480.84V573.271C480.84 605.19 503.139 628.359 533.871 628.359C564.603 628.359 586.902 605.19 586.902 573.271V496H566.912V572.884Z", "M628.726 628.242C628.726 627.552 628.726 626.948 628.726 626.351C628.726 622.5 628.75 618.65 628.713 614.799C628.683 611.46 626.692 609.488 623.349 609.421C621.561 609.384 619.76 609.445 617.972 609.347C613.8 609.119 609.707 605.601 609.007 601.714C608.122 596.803 610.383 592.257 614.586 590.353C621.622 587.168 628.572 592.565 628.701 599.255C628.732 600.95 628.689 602.644 628.738 604.338C628.824 607.363 630.747 609.378 633.771 609.384C649.287 609.421 664.797 609.415 680.313 609.384C683.268 609.378 685.253 607.381 685.265 604.443C685.315 595.152 685.315 585.862 685.265 576.571C685.247 573.478 683.066 571.587 679.686 571.581C663.709 571.569 647.738 571.575 631.761 571.575C631.251 571.575 630.735 571.532 630.225 571.581C629.094 571.686 628.695 571.205 628.707 570.072C628.75 566.122 628.738 562.167 628.713 558.212C628.689 554.676 626.722 552.686 623.208 552.655C619.318 552.624 615.422 552.606 611.532 552.667C610.272 552.686 609.842 552.279 609.842 550.998C609.879 539.502 609.885 527.999 609.842 516.503C609.842 515.117 610.322 514.754 611.63 514.778C615.52 514.846 619.41 514.821 623.306 514.791C626.79 514.76 628.683 512.85 628.713 509.338C628.744 505.488 628.72 501.637 628.726 497.787C628.726 497.232 628.726 496.678 628.726 496H685.186C685.222 496.573 685.29 497.164 685.29 497.75C685.302 501.6 685.272 505.451 685.308 509.301C685.345 512.905 687.232 514.704 690.839 514.803C693.58 514.883 696.32 514.526 699.024 515.573C703.934 517.477 706.601 523.915 704.524 528.751C702.398 533.698 697.746 535.743 692.584 534.635C689.069 533.877 685.665 529.909 685.395 526.108C685.253 524.112 685.333 522.103 685.29 520.107C685.216 516.861 683.231 514.815 679.993 514.809C664.686 514.784 649.373 514.784 634.066 514.809C630.741 514.815 628.744 516.873 628.732 520.224C628.707 529.207 628.707 538.189 628.732 547.172C628.744 550.733 630.674 552.624 634.287 552.63C650.313 552.649 666.339 552.63 682.365 552.643C685.64 552.643 685.278 552.341 685.29 555.655C685.302 559.148 685.272 562.635 685.308 566.129C685.345 569.622 687.256 571.532 690.741 571.562C694.686 571.593 698.625 571.606 702.57 571.556C703.768 571.538 704.18 571.951 704.174 573.158C704.143 584.71 704.137 596.255 704.174 607.807C704.174 609.131 703.67 609.458 702.453 609.439C698.766 609.384 695.073 609.569 691.398 609.378C687.631 609.187 685.081 611.626 685.253 615.471C685.431 619.315 685.272 623.172 685.302 627.016C685.308 627.977 685.05 628.365 684.006 628.365C665.878 628.334 647.757 628.341 629.629 628.341C629.426 628.341 629.223 628.304 628.72 628.248L628.726 628.242Z", "M715.758 496.877V513.597H758.378V628.359H779.213V513.597H821.82V496.877H715.758Z"].map((d, i) => '<path class="jl-l" style="--i:' + i + '" d="' + d + '" fill="#fff"/>').join("") + '</svg>'; jlIn(s, () => { const L = [...s.querySelectorAll(".jl-l")]; if (calm) return; L.forEach((p, i) => p.animate([{ transform: "translateY(38px)", opacity: 0 }, { transform: "translateY(-6px)", opacity: 1, offset: .7 }, { transform: "none", opacity: 1 }], { duration: 900, delay: i * 140, easing: "cubic-bezier(.2,.8,.2,1)", fill: "backwards" })); }); return s; },
      jmark: () => {
        const outer = el("section", { class: "cs-sec cs-jms" }), s = el("div", { class: "cs-jl cs-jmark" }); s.innerHTML = '<svg viewBox="340 270 358 540" role="img" aria-label="JUST short logo"><path class="jm-bar" d="M578 285H686V686H578Z" fill="#fff"/><path class="jm-hook" d="M578 686L491 686A22 22 0 0 1 469 664L469 638.5A58.5 58.5 0 1 0 410.5 697L443 697A26 26 0 0 1 469 723L469 796L578 796Z" fill="#00C46D"/></svg>';
        outer.append(s);
        /* sized in pixels from the stage, so no browser has to resolve percentage heights */
        const sv = s.querySelector("svg"), fit = () => { const w = s.clientWidth * .2685, h = w * 540 / 358; if (!w) return; sv.style.cssText = "position:absolute;left:50%;top:50%;width:" + w.toFixed(1) + "px;height:" + h.toFixed(1) + "px;margin:" + (-h / 2).toFixed(1) + "px 0 0 " + (-w / 2).toFixed(1) + "px;transform:none;max-height:none"; };
        fit(); addEventListener("resize", fit); if (window.ResizeObserver) new ResizeObserver(fit).observe(s); requestAnimationFrame(fit);
        const bar = s.querySelector(".jm-bar"), hook = s.querySelector(".jm-hook"), cols = ["#00C46D", "#0064FF", "#FFC852", "#A23EF1", "#FF7A41", "#F3A0D6"];
        let ci = 0; const col = i => { if (i !== ci) { ci = i; hook.style.fill = cols[ci]; } };
        s.addEventListener("click", () => { col((ci + 1) % cols.length); hook.animate([{ transform: hook.style.transform || "none" }, { transform: "translate(0,-14px) scale(1.04,.96)" }, { transform: hook.style.transform || "none" }], { duration: 520, easing: "cubic-bezier(.3,1.5,.5,1)" }); });
        s.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); s.click(); } }); s.tabIndex = 0;
        if (calm) { outer.classList.add("calm"); return outer; }
        const K = x => Math.max(0, Math.min(1, x)), IO = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, OB = x => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
        let seen = false, q = 0;
        const draw = () => {
          if (!outer.isConnected) { if (seen) { removeEventListener("scroll", on); removeEventListener("resize", on); } return; } seen = true;
          const r = outer.getBoundingClientRect(), span = r.height - s.offsetHeight, p = span > 0 ? K((-r.top + 56) / span) : 0;
          bar.style.transform = "scaleY(" + IO(K(p / .38)).toFixed(4) + ")";
          const h = K((p - .32) / .38), e = OB(h);
          hook.style.transform = "translate(" + (-120 * (1 - e)).toFixed(1) + "px," + (60 * (1 - e)).toFixed(1) + "px) scale(" + (.2 + .8 * e).toFixed(3) + ")"; hook.style.opacity = K(h * 3);
          if (p > .78) col(Math.min(cols.length - 1, Math.floor((p - .78) / .22 * cols.length)));
        };
        const on = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
        addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); requestAnimationFrame(draw); return outer;
      },
      jpal: () => {
        const C = [["#A23EF1", ["Pantone 266C", "Pantone 527U"], "RGB 162/62/241"], ["#FFC852", ["Pantone Yellow 012C", "Pantone Yellow 012U"], "RGB 255/200/82"], ["#FF7A41", ["Pantone 165C", "Pantone 165U"], "RGB 255/122/65"], ["#0064FF", ["Pantone 285C"], "RGB 0/100/255"], ["#00C46D", [], "RGB 0/196/109"], ["#F3A0D6", [], "RGB 243/160/214"]];
        const s = el("section", { class: "cs-sec cs-jpal" }), st = el("div", { class: "jp-stick", role: "img", "aria-label": "JUST colour palette: purple, yellow, orange, blue, green, pink" });
        const T = C.map(([c, n, rgb]) => { const t = el("div", { class: "jp-t" }, el("p", {}, ...n.flatMap(x => [x, el("br")]), rgb)); t.style.background = c; st.append(t); return t; });
        const I1 = el("img", { class: "jp-i", src: App.img("marks-split.jpg"), alt: "", "aria-hidden": "true" }), I2 = el("img", { class: "jp-i", src: App.img("marks-six.jpg"), alt: "", "aria-hidden": "true" }); if (!calm) st.append(I1, I2);
        s.append(st);
        let seen = false; const L = (a, b, m) => a + (b - a) * m, E = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, K = x => Math.max(0, Math.min(1, x));
        const draw = () => {
          if (!s.isConnected) { if (seen) { removeEventListener("scroll", on); removeEventListener("resize", on); } return; } seen = true;
          const r = s.getBoundingClientRect(), span = r.height - st.offsetHeight;
          const p = calm || span <= 0 ? 1 : K(-r.top / span), cols = innerWidth < 700 ? 2 : 3, rows = 6 / cols, m = E(K((p - .8) / .2));
          const big = Math.min(innerWidth * .018, 22), small = Math.max(10, Math.min(innerWidth * .008, 13));
          T.forEach((t, k) => {
            const e = calm ? 1 : E(K((p - .3 - k * .1) / .1)), cx = k % cols, cy = Math.floor(k / cols);
            t.style.left = L(0, cx * 100 / cols, m) + "%"; t.style.top = L(0, cy * 100 / rows, m) + "%"; t.style.width = L(100, 100 / cols, m) + "%"; t.style.height = L(100, 100 / rows, m) + "%";
            t.style.clipPath = "inset(" + (100 * (1 - e)) + "% 0 0 0)"; t.style.fontSize = L(big, small, m) + "px";
          });
          I1.style.opacity = calm ? 0 : K(1 - (p - .1) / .08); I2.style.opacity = calm ? 0 : Math.min(K((p - .1) / .08), K(1 - (p - .26) / .05));
        };
        let q = 0; const on = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
        addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); draw(); if (calm) s.classList.add("calm"); return s;
      },
      jfilm: (src, still, label) => {
        const FT = [["parabola", 803, 586], ["offbit", 738, 575], ["ten-point", 799, 610], ["bubble-pixel", 768, 634], ["purple-haze", 827, 626], ["mona", 736, 591], ["mondwest", 700, 560]], N = FT.length;
        const v = el("video", { src: App.img(src), poster: App.img(still), playsinline: true, muted: true, preload: "auto", width: 1280, height: 720, "aria-label": label }); v.muted = true;
        const pov = el("div", { class: "jf-ov", "aria-hidden": "true" }), sl = FT.map(f => { const d = el("div", { class: "jf-s" }, el("img", { src: App.img("ft-" + f[0] + ".svg"), alt: "", width: f[1], height: f[2], decoding: "async" })); pov.append(d); return d; });
        const sec = el("section", { class: "cs-sec cs-jfilm" }, el("div", { class: "jf-stick" }, v, pov));
        if (calm) { v.controls = true; v.muted = false; sec.classList.add("calm"); return sec; }
        const K = x => Math.max(0, Math.min(1, x)), TF = .5; let seen = false, q = 0, cur = -2;
        const draw = () => {
          if (!sec.isConnected) { if (seen) { removeEventListener("scroll", on); removeEventListener("resize", on); } return; } seen = true;
          const r = sec.getBoundingClientRect(), span = r.height - sec.firstChild.offsetHeight, p = span > 0 ? K((-r.top + 56) / span) : 0;
          /* the film plays first, then every typeface for "End with magic" comes in on its last frame */
          if (v.duration) { const t = K(p / TF) * (v.duration - .05); if (Math.abs(v.currentTime - t) > .01) v.currentTime = t; }
          const i = p < TF + .04 ? -1 : Math.min(N - 1, Math.floor(K((p - TF - .04) / (1 - TF - .04)) * N));
          if (i !== cur) { cur = i; pov.style.opacity = i >= 0 ? 1 : 0; sl.forEach((d, j) => { d.style.opacity = j === i ? 1 : 0; }); }
        };
        const on = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
        addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); v.addEventListener("loadedmetadata", draw); requestAnimationFrame(draw); return sec;
      },
      jfonts: () => {
        const FT = [["parabola", "Parabole", 803, 586], ["offbit", "Offbit", 738, 575], ["ten-point", "Ten Point", 799, 610], ["bubble-pixel", "Bubble Pixel", 768, 634], ["purple-haze", "Purple Haze", 827, 626], ["mona", "Mona", 736, 591], ["mondwest", "PP Mondwest", 700, 560]], N = FT.length;
        /* one stage: the two-sided card turns, then it becomes the film's last frame, then the blue half cycles through the typefaces */
        const base = el("img", { class: "jf-base", src: App.img("idea-end.jpg"), alt: "Start with logic. End with magic.", width: 1280, height: 720 });
        const ov = el("div", { class: "jf-ov", "aria-hidden": "true" }), sl = FT.map((f, i) => { const d = el("div", { class: "jf-s" }, el("img", { src: App.img("ft-" + f[0] + ".svg"), alt: "", width: f[2], height: f[3], loading: "lazy", decoding: "async" })); ov.append(d); return d; });
        const lay = el("div", { class: "jf-lent", role: "img", "aria-label": "Lenticular postcard: Start with logic on one side, End with magic on the other" }), card = el("div", { class: "jx-card" });
        const A = el("img", { class: "jx-a", src: App.img("card-logic.jpg"), alt: "", width: 720, height: 1008, decoding: "async" }), B = el("img", { class: "jx-b", src: App.img("card-magic.jpg"), alt: "", width: 720, height: 1008, decoding: "async" }), sh = el("div", { class: "jx-sheen" });
        for (let e = 1; e <= 7; e++) { const d = el("div", { class: "jx-edge" }); d.style.transform = "translateZ(" + (-e * 1.1).toFixed(1) + "px)"; card.append(d); }
        card.append(A, B, sh); lay.append(card);
        const sec = el("section", { class: "cs-sec cs-jfonts" }, el("div", { class: "jf-stick" }, base, ov, lay));
        if (calm) { sec.classList.add("calm"); ov.remove(); lay.remove(); return sec; }
        const K = x => Math.max(0, Math.min(1, x)), IO = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2, W = 6, TF = .74, TC = .80;
        const mk = w => { const x = w.toFixed(2); return "repeating-linear-gradient(90deg,#000 0px " + x + "px,transparent " + x + "px " + W + "px)"; };
        let seen = false, q = 0, cur = -2;
        const draw = () => {
          if (!sec.isConnected) { if (seen) { removeEventListener("scroll", on); removeEventListener("resize", on); } return; } seen = true;
          const r = sec.getBoundingClientRect(), span = r.height - sec.firstChild.offsetHeight, p = span > 0 ? K((-r.top + 56) / span) : 0;
          /* phase 1: the typefaces come in on the film's last frame */
          const i = p >= TC ? -1 : Math.min(N - 1, Math.floor(K(p / TF) * N));
          if (i !== cur) { cur = i; ov.classList.toggle("on", i >= 0); sl.forEach((d, j) => { d.style.opacity = j === i ? 1 : 0; }); }
          /* phase 2: the postcard turns to close the block */
          const pc = K((p - TC) / (1 - TC)), f = IO(K((pc - .12) / .76)), wB = W * f;
          lay.style.opacity = K((p - TF) / (TC - TF)).toFixed(3); lay.style.visibility = p < TF * .98 ? "hidden" : "visible";
          B.style.webkitMaskImage = B.style.maskImage = f <= 0 ? "linear-gradient(#0000,#0000)" : f >= 1 ? "linear-gradient(#000,#000)" : mk(wB);
          A.style.webkitMaskImage = A.style.maskImage = f >= 1 ? "linear-gradient(#0000,#0000)" : f <= 0 ? "linear-gradient(#000,#000)" : "repeating-linear-gradient(90deg,transparent 0px " + wB.toFixed(2) + "px,#000 " + wB.toFixed(2) + "px " + W + "px)";
          card.style.transform = "rotateX(" + (6 * Math.sin(Math.PI * pc)).toFixed(2) + "deg) rotateY(" + (-62 + 124 * pc).toFixed(2) + "deg)";
          sh.style.backgroundPosition = (100 - pc * 100).toFixed(1) + "% 0"; sh.style.opacity = (.5 * Math.sin(Math.PI * pc)).toFixed(3);
        };
        const on = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
        addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); requestAnimationFrame(draw); return sec;
      },
      jask: () => {
        const sec = el("section", { class: "cs-sec cs-jask" }), st = el("div", { class: "jq-stick" }), box = el("div", { class: "jq-box", role: "img", "aria-label": "Ask the right question. Get the right result." });
        const mk = (f, cls) => { const i = el("img", { class: cls, src: App.img(f), alt: "", width: 1920, height: 1080, decoding: "async" }); return i; };
        const w1 = mk("ask-white.svg", "jq-i"), w2 = mk("ask-white.svg", "jq-i"), org = el("div", { class: "jq-o" }), b1 = mk("ask-black.svg", "jq-i"), b2 = mk("ask-black.svg", "jq-i");
        box.append(w1, w2, org, b1, b2); st.append(box); sec.append(st);
        if (calm) { sec.classList.add("calm"); org.style.clipPath = "inset(50% 0 0 0)"; return sec; }
        const K = x => Math.max(0, Math.min(1, x)), E = x => 1 - Math.pow(1 - x, 3), P = (p, a, b) => K((p - a) / (b - a));
        const rv = (im, y0, y1, x0, x1, t, step) => { let x = x0 + (x1 - x0) * t; if (step) x = Math.min(x1, x0 + Math.ceil((x - x0) / step) * step); if (t <= 0) x = 0; im.style.clipPath = "inset(" + (y0 / 10.8).toFixed(2) + "% " + (100 - x / 19.2).toFixed(2) + "% " + (100 - y1 / 10.8).toFixed(2) + "% 0)"; };
        let seen = false, q = 0;
        const draw = () => {
          if (!sec.isConnected) { if (seen) { removeEventListener("scroll", on); removeEventListener("resize", on); } return; } seen = true;
          const r = sec.getBoundingClientRect(), span = r.height - st.offsetHeight, p = span > 0 ? K((-r.top + 56) / span) : 0;
          rv(w1, 90, 270, 80, 910, P(p, .06, .22)); rv(w2, 270, 460, 95, 1750, P(p, .22, .5));
          org.style.clipPath = "inset(" + ((1 - E(P(p, .58, .72)) * .5) * 100).toFixed(2) + "% 0 0 0)";
          rv(b1, 600, 805, 900, 1860, P(p, .74, .86), 48); rv(b2, 805, 1010, 270, 1860, P(p, .86, .98), 48);
        };
        const on = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
        addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); requestAnimationFrame(draw); return sec;
      },
      jlent: () => {
        const sec = el("section", { class: "cs-sec cs-jlent" }), st = el("div", { class: "jx-stick" }), box = el("div", { class: "jx-box", role: "img", "aria-label": "Lenticular postcard: Start with logic on one side, End with magic on the other" }), card = el("div", { class: "jx-card" });
        const A = el("img", { class: "jx-a", src: App.img("card-logic.jpg"), alt: "", width: 720, height: 1008, decoding: "async" }), B = el("img", { class: "jx-b", src: App.img("card-magic.jpg"), alt: "", width: 720, height: 1008, decoding: "async" }), sh = el("div", { class: "jx-sheen" });
        card.append(A, B, sh); box.append(card); st.append(box); sec.append(st);
        if (calm) { sec.classList.add("calm"); return sec; }
        const K = x => Math.max(0, Math.min(1, x)), IO = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2, W = 6;
        const mk = (w, inv) => { const x = w.toFixed(2); return "repeating-linear-gradient(90deg,#000 0px " + x + "px,transparent " + x + "px " + W + "px)"; };
        let seen = false, q = 0;
        const draw = () => {
          if (!sec.isConnected) { if (seen) { removeEventListener("scroll", on); removeEventListener("resize", on); } return; } seen = true;
          const r = sec.getBoundingClientRect(), span = r.height - st.offsetHeight, p = span > 0 ? K((-r.top + 56) / span) : 0, f = IO(K((p - .12) / .76));
          const wB = W * f, mb = f <= 0 ? "linear-gradient(#0000,#0000)" : f >= 1 ? "linear-gradient(#000,#000)" : mk(wB, false), ma = f >= 1 ? "linear-gradient(#0000,#0000)" : f <= 0 ? "linear-gradient(#000,#000)" : "repeating-linear-gradient(90deg,transparent 0px " + wB.toFixed(2) + "px,#000 " + wB.toFixed(2) + "px " + W + "px)";
          B.style.webkitMaskImage = B.style.maskImage = mb; A.style.webkitMaskImage = A.style.maskImage = ma;
          const rot = -24 + 48 * K(p / .98); card.style.transform = "rotateY(" + rot.toFixed(2) + "deg)";
          sh.style.backgroundPosition = (100 - p * 100).toFixed(1) + "% 0"; sh.style.opacity = (.5 * Math.sin(Math.PI * K(p))).toFixed(3);
        };
        const on = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
        addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); requestAnimationFrame(draw); return sec;
      },
      jbook: (bk, src, still, label) => {
        const sec = el("section", { class: "cs-sec cs-jbook" }), post = el("div", { class: "jg-post" }), hd = el("div", { class: "jg-hd" }), av = el("span", { class: "jg-av" });
        av.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#000"/><g transform="translate(11.1 7) scale(.035) translate(-410 -285)"><path d="M578 285H686V686H578Z" fill="#fff"/><path d="M578 686L491 686A22 22 0 0 1 469 664L469 638.5A58.5 58.5 0 1 0 410.5 697L443 697A26 26 0 0 1 469 723L469 796L578 796Z" fill="#FF7A41"/></g></svg>';
        hd.append(av, el("span", { class: "jg-nm" }, el("b", {}, "JUST"), el("small", {}, "Den Haag")), el("span", { class: "jg-more", "aria-hidden": "true" }, "···"));
        const ft = el("div", { class: "jg-ft", "aria-hidden": "true" }); ft.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938Z"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" x2="9.218" y1="3" y2="10.083"/><polygon points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334"/></svg><svg class="jg-bm" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="20 21 12 13.44 4 21 4 3 20 3 20 21"/></svg>';
        post.append(hd, B.jclip(src, still, label), ft, el("div", { class: "jg-meta", "aria-hidden": "true" }, el("p", { class: "jg-likes" }, "Liked by just.agency and 312 others"), el("p", {}, el("b", {}, "just.agency "), "Come work with us."), el("p", { class: "jg-sub" }, "View all 18 comments"), el("p", { class: "jg-time" }, "2 days ago")));
        sec.append(asset(bk), post); return sec;
      },
      jposts: (cls, ...ks) => {
        const sec = el("section", { class: "cs-sec cs-jrow cs-jposts " + cls });
        ks.forEach(k => {
          const post = el("div", { class: "jg-post" }), hd = el("div", { class: "jg-hd" }), av = el("span", { class: "jg-av" });
          av.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#000"/><g transform="translate(11.1 7) scale(.035) translate(-410 -285)"><path d="M578 285H686V686H578Z" fill="#fff"/><path d="M578 686L491 686A22 22 0 0 1 469 664L469 638.5A58.5 58.5 0 1 0 410.5 697L443 697A26 26 0 0 1 469 723L469 796L578 796Z" fill="#FF7A41"/></g></svg>';
          hd.append(av, el("span", { class: "jg-nm" }, el("b", {}, "JUST"), el("small", {}, "Den Haag")), el("span", { class: "jg-more", "aria-hidden": "true" }, "\u00b7\u00b7\u00b7"));
          const ft = el("div", { class: "jg-ft", "aria-hidden": "true" }); ft.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.752-.477-.309-2.143-1.823-4.303-3.752C5.141 14.072 2.5 12.167 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938Z"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22Z"/></svg><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" x2="9.218" y1="3" y2="10.083"/><polygon points="11.698 20.334 22 3.001 2 3.001 9.218 10.084 11.698 20.334"/></svg><svg class="jg-bm" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="20 21 12 13.44 4 21 4 3 20 3 20 21"/></svg>';
          const a = asset(k); a.style.margin = "0";
          post.append(hd, a, ft, el("div", { class: "jg-meta", "aria-hidden": "true" }, el("p", { class: "jg-likes" }, "Liked by just.agency and 96 others")));
          sec.append(post);
        });
        return sec;
      },
      fpend: () => {
        const sec = el("section", { class: "cs-sec cs-fpend" }), num = el("span", { class: "fe-n" }, "9.8%");
        sec.append(el("p", { class: "fe-l" }, "* Looking forward to removing this case from my portfolio."), el("p", { class: "fe-s" }, "Six years later: ", num, " less.", el("br"), "Still not there."));
        if (!calm && "IntersectionObserver" in window) {
          num.textContent = "15%"; let done = false;
          const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting || done) return; done = true; io.disconnect(); const t0 = performance.now(), D = 1800; const tick = t => { const k = Math.min(1, (t - t0) / D), v = 15 - (15 - 9.8) * (1 - Math.pow(1 - k, 3)); num.textContent = (k >= 1 ? "9.8" : v.toFixed(1).replace(/\.0$/, "")) + "%"; if (k < 1) requestAnimationFrame(tick); }; setTimeout(() => requestAnimationFrame(tick), 900); }), { threshold: .6 });
          io.observe(sec);
        }
        return sec;
      },
      reposts: (cls, ...ks) => {
        const sec = B.jposts("re-po " + cls, ...ks);
        sec.querySelectorAll(".jg-av").forEach(av => { av.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#000"/><circle cx="16" cy="16" r="4.2" fill="#fff"/></svg>'; });
        sec.querySelectorAll(".jg-nm").forEach(n => { n.innerHTML = ""; n.append(el("b", {}, "arte.re")); });
        sec.querySelectorAll(".jg-likes").forEach(n => { n.textContent = "Liked by others"; });
        return sec;
      },
      rewords: () => {
        const W = ["act", "ply", "port", "gards", "consider"];
        const sec = el("section", { class: "cs-sec cs-rew", "aria-label": "Re: act, ply, port, gards, consider" });
        const st = el("div", { class: "rw-st" }), line = el("p", { class: "rw-l", "aria-hidden": "true" }), pre = el("span", { class: "rw-p" }, "Re:"), box = el("span", { class: "rw-s" });
        const ws = W.map((w, i) => el("span", { class: "rw-w" }, w));
        ws.forEach(w => box.append(w)); line.append(pre, box); st.append(line); sec.append(st);
        if (calm || !("IntersectionObserver" in window)) { sec.classList.add("rw-still"); ws.forEach(w => { w.style.transform = "none"; w.style.position = "static"; }); return sec; }
        let cur = -1;
        const set = i => { if (i === cur) return; cur = i; ws.forEach((w, k) => { w.style.transform = "translateY(" + (k < i ? -105 : k > i ? 105 : 0) + "%)"; w.style.opacity = k === i ? 1 : 0; }); };
        set(0);
        let tick = false;
        const upd = () => { tick = false; const r = sec.getBoundingClientRect(), total = r.height - innerHeight; const p = total > 0 ? Math.min(.999, Math.max(0, -r.top / total)) : 0; set(Math.floor(p * W.length)); };
        addEventListener("scroll", () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
        requestAnimationFrame(upd);
        return sec;
      },
      fpposts: (cls, ...ks) => {
        const sec = B.jposts("fp-po " + cls, ...ks);
        sec.querySelectorAll(".jg-av").forEach(av => { av.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#000"/><circle cx="16" cy="16" r="4.2" fill="#fff"/></svg>'; });
        sec.querySelectorAll(".jg-nm").forEach(n => { n.innerHTML = ""; n.append(el("b", {}, "WOMEN Inc")); });
        sec.querySelectorAll(".jg-likes").forEach(n => { n.textContent = "Liked by others"; });
        return sec;
      },
      jscarf: (k) => el("section", { class: "cs-sec cs-jscarf" }, asset(k)),
      jrow: (cls, ...ks) => {
        const sec = el("section", { class: "cs-sec cs-jrow " + cls });
        if (cls.indexOf("jr-st") >= 0) {
          /* each colourful story sits on top of a black one: only part of the black story shows, so all of them can be big */
          const piles = [];
          for (let i = 0; i < ks.length; i += 2) { const pile = el("div", { class: "jr-pile" }), fr = asset(ks[i]), bk = ks[i + 1] ? asset(ks[i + 1]) : null; fr.classList.add("jr-f"); if (bk) { bk.classList.add("jr-b"); pile.append(bk); } pile.append(fr); sec.append(pile); piles.push([fr, bk]); }
          if (!calm) {
            let seen = false, q = 0;
            const draw = () => {
              if (!sec.isConnected) { if (seen) { removeEventListener("scroll", on); removeEventListener("resize", on); } return; } seen = true;
              const r = sec.getBoundingClientRect(), p = Math.max(0, Math.min(1, 1 - (r.top + r.height / 2 - 56) / (innerHeight - 56 + r.height / 2))) - .5;
              piles.forEach(([f, b], i) => { f.style.transform = "translateY(" + (p * -30).toFixed(1) + "px)"; if (b) b.style.transform = "translateY(" + (p * (i ? 70 : 50)).toFixed(1) + "px)"; });
            };
            const on = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
            addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); requestAnimationFrame(draw);
          }
          return sec;
        }
        ks.forEach(k => { const a = asset(k); a.style.flex = (F[k][1] / F[k][2]).toFixed(3) + " 1 0"; sec.append(a); });
        return sec;
      },
      jstkpair: (k) => {
        const sec = el("section", { class: "cs-sec cs-jstkp" }), wrap = el("div", { class: "jlp-wrap", role: "img", "aria-label": "A closed laptop with three JUST stickers" }, el("img", { class: "jlp-img", src: App.img("laptop.jpg"), alt: "", width: 1600, height: 1154, loading: "lazy", decoding: "async" }));
        /* a closed laptop with only three stickers on the lid; they slap on when it scrolls into view */
        [["end-with-magic", 34, 26, 32, -9, 0], ["arrows", 15, 56, 16, 8, 160], ["lets-talk", 57, 55, 24, -4, 320]].forEach(([n, x, y, w, r, d]) => { const im = el("img", { class: "jlp-st", src: (n => App.img("sk-" + n + ".svg"))(n), alt: "", draggable: "false" }); im.style.cssText = "left:" + x + "%;top:" + y + "%;width:" + w + "%;--r:" + r + "deg;--d:" + d + "ms"; wrap.append(im); });
        const a = asset(k); a.classList.add("jlp-panel"); sec.append(a, wrap);
        if (calm) { sec.classList.add("in"); return sec; }
        const K = x => Math.max(0, Math.min(1, x)); let seen = false, q = 0;
        const draw = () => {
          if (!sec.isConnected) { if (seen) { removeEventListener("scroll", on); removeEventListener("resize", on); } return; } seen = true;
          const r = sec.getBoundingClientRect(), p = K((innerHeight - r.top) / (innerHeight + r.height));
          sec.style.setProperty("--p", (p - .5).toFixed(3)); if (p > .3) sec.classList.add("in");
        };
        const on = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
        addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); requestAnimationFrame(draw); return sec;
      },
      jdeck: () => {
        const AL = ["Our process, or how we make things work", "Today: who we are, design vision, work examples, creative process, next steps", "It all starts with understanding", "Defining the process", "Discover, define, design, develop, deliver", "Keeping design and development in sync", "Full circle projects", "Making things that last", "You won’t find big egos here"], N = AL.length;
        const sec = el("section", { class: "cs-sec cs-jdeck" }), st = el("div", { class: "jk-stick" }), box = el("div", { class: "jk-box" }), cnt = el("span", { class: "jk-cnt", "aria-hidden": "true" }, "1 / " + N);
        const sl = AL.map((a, i) => { const im = el("img", { src: App.img("deck" + (i + 1) + ".jpg"), alt: a, width: 1600, height: 900, loading: i < 2 ? "eager" : "lazy", decoding: "async" }); const f = el("div", { class: "jk-s" }, im); box.append(f); return f; });
        if (calm) { sec.classList.add("calm"); sl.forEach(f => { f.style.position = "relative"; }); st.append(box); sec.append(st); return sec; }
        const bar = el("div", { class: "jk-bar", "aria-hidden": "true" }, el("span", { class: "jk-ic" }), el("span", { class: "jk-fx" }, el("b", {}, "Presentation"), el("span", { class: "jk-menu" }, ...["File", "Edit", "View", "Insert", "Format", "Slide", "Arrange", "Tools", "Help"].map(x => el("span", {}, x)))), el("span", { class: "jk-sh" }, "Share")), tabs = el("div", { class: "jk-tabs", "aria-hidden": "true" }, ...["+", "↶", "↷", "▭", "Aa", "◻", "╱", "T"].map(x => el("span", {}, x))), rail = el("div", { class: "jk-rail", "aria-hidden": "true" }), body = el("div", { class: "jk-body" }), th = AL.map((a, i) => { const t = el("div", { class: "jk-th" }, el("span", {}, String(i + 1)), el("img", { src: App.img("deck" + (i + 1) + ".jpg"), alt: "", loading: "lazy", decoding: "async" })); rail.append(t); return t; });
        body.append(rail, box); st.append(bar, tabs, body, cnt); sec.append(st); st.classList.add("jk-app");
        const K = x => Math.max(0, Math.min(1, x)), E = x => 1 - Math.pow(1 - x, 3); let seen = false, q = 0;
        const draw = () => {
          if (!sec.isConnected) { if (seen) { removeEventListener("scroll", on); removeEventListener("resize", on); } return; } seen = true;
          const r = sec.getBoundingClientRect(), span = r.height - st.offsetHeight, p = span > 0 ? K((-r.top + 56) / span) : 0, t = p * (N - 1);
          sl.forEach((f, i) => { const e = i === 0 ? 1 : E(K(t - (i - 1))); f.style.transform = "translateY(" + ((1 - e) * 100).toFixed(2) + "%)"; f.style.zIndex = i + 1; });
          const ai = Math.min(N - 1, Math.round(t)); cnt.textContent = (ai + 1) + " / " + N; th.forEach((x, j) => x.classList.toggle("on", j === ai)); const ac = th[ai], rl = ac && ac.parentNode; if (rl) rl.scrollTop = Math.max(0, ac.offsetTop - (rl.clientHeight - ac.offsetHeight) / 2);
        };
        const on = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
        addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); requestAnimationFrame(draw); return sec;
      },
      jstamps: () => {
        const SK = [["dots", "Dots", 1.0], ["100", "100", 2.699], ["arrows", "Arrows", 1.04], ["coffee-time", "Coffee time", 2.377], ["end-with-magic", "End with magic", 1.222], ["feedback-please", "Feedback please", 2.745], ["happy-face", "Happy face", 0.639], ["hashtag", "Hashtag", 1.208], ["high-five", "High five", 0.847], ["hive-mind", "Hive mind", 1.451], ["recap", "Recap", 3.386], ["lets-do-it", "Let’s do it", 1.528], ["yesss", "Yesss", 3.556], ["lets-start", "Let’s start", 1.794], ["lets-talk", "Let’s talk", 1.574], ["newbie", "Newbie", 4.254], ["question", "Question", 0.762], ["sad-face", "Sad face", 0.665]], holder = el("div", { class: "cs-jstamps", "aria-hidden": "true" });
        if (calm) return holder;
        let n = 0, lx = -999, ly = -999, seen = false;
        const alive = [];
        const stamp = (x, y) => {
          const s = SK[n++ % SK.length], w = Math.round(Math.min(170, 100 * s[2]));
          const im = el("img", { class: "jn-stamp", src: App.img("sk-" + s[0] + ".svg"), alt: "", width: w, height: Math.round(w / s[2]), draggable: "false" });
          im.style.left = x + "px"; im.style.top = y + "px"; im.style.width = w + "px";
          document.body.append(im); alive.push(im);
          if (alive.length > 7) alive.shift().remove();
          setTimeout(() => { im.remove(); const i = alive.indexOf(im); if (i > -1) alive.splice(i, 1); }, 1500);
        };
        const inText = t => t && t.closest && t.closest(".cs-text") && holder.parentNode && holder.parentNode.contains(t);
        const gone = () => { if (!holder.isConnected) { if (seen) { removeEventListener("pointermove", mv); removeEventListener("pointerdown", dn); } return true; } seen = true; return false; };
        const mv = e => { if (gone() || e.pointerType === "touch" || !inText(e.target)) return; if (Math.hypot(e.clientX - lx, e.clientY - ly) < 110) return; lx = e.clientX; ly = e.clientY; stamp(lx, ly); };
        const dn = e => { if (gone() || !inText(e.target)) return; lx = e.clientX; ly = e.clientY; stamp(lx, ly); };
        addEventListener("pointermove", mv, { passive: true }); addEventListener("pointerdown", dn, { passive: true });
        return holder;
      },
      junite: () => {
        const sec = el("section", { class: "cs-sec cs-junite" }), box = el("div", { class: "jn-box" }), im = el("img", { src: App.img("unite-code.svg"), alt: "Code snippet: Designers and developers, working together. Let’s build a website that’s both beautiful and functional!", width: 1132, height: 1411, loading: "lazy", decoding: "async" });
        box.append(im); sec.append(box);
        const B = [61, 122, 183, 244, 305, 366, 433, 488, 543, 598, 653, 707].map(v => v / 707 * 100);
        const set = i => { im.style.clipPath = "inset(0 0 " + (100 - B[i]).toFixed(2) + "% 0)"; };
        if (calm) return sec;
        set(0); let go = false;
        const io = new IntersectionObserver(es => { if (es[0].isIntersecting && !go) { go = true; io.disconnect(); let i = 0; set(0); const t = setInterval(() => { i++; if (i >= B.length) { im.style.clipPath = "none"; clearInterval(t); return; } set(i); }, 300); } }, { threshold: 0.3 });
        requestAnimationFrame(() => io.observe(sec)); return sec;
      },
      jclip: (src, still, label) => {
        const v = el("video", { src: App.img(src), poster: App.img(still), playsinline: true, preload: "auto", width: 1080, height: 1080, "aria-label": label, loop: true });
        const sec = el("section", { class: "cs-sec cs-jclip" }, el("div", { class: "jc-box" }, v));
        /* plays by itself when in view, with sound when the browser allows it, otherwise muted until the first touch or click */
        const go = () => { v.muted = false; v.play().catch(() => { v.muted = true; v.play().catch(() => {}); }); };
        const unmute = () => { if (v.muted && !v.paused) v.muted = false; };
        v.addEventListener("click", () => { if (v.muted) v.muted = false; else if (v.paused) go(); else v.pause(); });
        addEventListener("pointerdown", unmute, { passive: true });
        const io = new IntersectionObserver(es => { if (!sec.isConnected) { io.disconnect(); removeEventListener("pointerdown", unmute); return; } if (es[0].isIntersecting) { if (v.paused) go(); } else if (!v.paused) v.pause(); }, { threshold: 0.4 });
        requestAnimationFrame(() => io.observe(sec)); return sec;
      },
      jtype: () => {
        const FS = [["Helvetica Neue", "inherit"], ["PP Mondwest", "JT Mondwest"], ["Parabole", "JT Parabole"], ["Offbit", "JT Offbit"], ["Ten Point", "JT Ten Point"], ["Bubble Pixel", "JT Bubble Pixel"], ["Purple Haze", "JT Purple Haze"]];
        const s = el("section", { class: "cs-sec cs-jtype" }), st = el("div", { class: "jt-stick", role: "img", "aria-label": "End with magic, set in six different typefaces" });
        const tx = el("p", { class: "jt-tx", "aria-hidden": "true" }, "End", el("br"), "with", el("br"), "magic."), lab = el("span", { class: "jt-lab", "aria-hidden": "true" }, FS[0][0]);
        st.append(tx, lab); s.append(st);
        const K = x => Math.max(0, Math.min(1, x)); let seen = false, q = 0, cur = -1;
        const set = i => { if (i === cur) return; cur = i; tx.style.fontFamily = FS[i][1] === "inherit" ? "" : '"' + FS[i][1] + '", sans-serif'; tx.classList.toggle("jt-up", i > 0); lab.textContent = FS[i][0]; if (!calm) tx.animate([{ transform: "scale(1.04)", filter: "blur(3px)" }, { transform: "none", filter: "none" }], { duration: 260, easing: "ease-out" }); };
        const draw = () => {
          if (!s.isConnected) { if (seen) { removeEventListener("scroll", on); removeEventListener("resize", on); } return; } seen = true;
          const r = s.getBoundingClientRect(), span = r.height - st.offsetHeight, p = calm || span <= 0 ? 1 : K((-r.top + 56) / span);
          const i = calm ? 1 : Math.min(FS.length - 1, Math.floor(p * (FS.length + .6)));
          set(i); if (i === FS.length - 1) { const w = Math.round(100 + 260 * K((p * (FS.length + .6) - (FS.length - 1)) / 1.6)); tx.style.fontVariationSettings = '"wtun" ' + w + ', "wtsp" ' + w; }
        };
        const on = () => { if (!q) q = requestAnimationFrame(() => { q = 0; draw(); }); };
        addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); requestAnimationFrame(draw); if (calm) s.classList.add("calm"); return s;
      },
      emptyplate: (label) => { const s = el("section", { class: "cs-sec cs-empty" }); s.innerHTML = '<div class="ep-bg" role="img" aria-label="' + label + '"><svg viewBox="0 0 600 600" aria-hidden="true"><circle cx="300" cy="300" r="270" fill="#f6f2ea"/><circle cx="300" cy="300" r="270" fill="none" stroke="#7a1f2b" stroke-width="6"/><circle cx="300" cy="300" r="176" fill="#fbf8f2" stroke="#d9d2c4" stroke-width="3"/></svg></div><p class="ep-t">That’s all, folks.</p>'; return s; },
      rec: (n, label, cls) => { const s = el("section", { class: "cs-sec cs-rec" + (cls ? " " + cls : "") }); s.append(recVid(n, label)); return s; },
      recs: (cls, ...items) => { const s = el("section", { class: "cs-sec cs-recs" + (cls ? " " + cls : "") }); items.forEach(([n, label]) => s.append(recVid(n, label))); return s; },
      scrub: label => { const sec = el("section", { class: "cs-sec cs-scrub" }), st = el("div", { class: "cs-scrub-st" }); const v = el("video", { src: App.img("cm-scrub.mp4"), poster: App.img("cm-scrub-still.jpg"), playsinline: true, muted: true, preload: "auto", "aria-label": label }); v.muted = true; st.append(v); sec.append(st); if (calm) { v.controls = true; sec.classList.add("calm"); return sec; } let tgt = 0, run = false; const clamp = x => Math.max(0, Math.min(1, x)); const read = () => { const r = sec.getBoundingClientRect(), span = r.height - innerHeight; tgt = clamp(span > 0 ? -r.top / span : 0); }; const loop = () => { if (!v.duration) { run = false; return; } const want = tgt * (v.duration - .05), d = want - v.currentTime; if (Math.abs(d) > .02) { v.currentTime = v.currentTime + d * .35; requestAnimationFrame(loop); } else run = false; }; const kick = () => { read(); if (!run) { run = true; requestAnimationFrame(loop); } }; addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); v.addEventListener("loadedmetadata", kick); return sec; },
      objs: (...its) => { const sec = el("section", { class: "cs-sec cs-objs" }); const H = its.reduce((m, i) => Math.max(m, i[3] + i[4]), 0); sec.style.height = "calc(" + H + "vh + 12vw)"; const els = its.map(([k, l, w, t, h, sp]) => { const f = asset(k, "cs-ob"); f.style.left = l + "%"; f.style.width = "min(" + w + "vw,var(--mx," + (w * 14) + "px))"; f.style.top = t + "vh"; f.dataset.sp = sp; sec.append(f); return f; }); if (!calm) { let q = false; const upd = () => { q = false; const r = sec.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return; const p = (innerHeight / 2 - (r.top + r.height / 2)); els.forEach(f => { f.style.transform = "translate3d(0," + (-p * f.dataset.sp).toFixed(1) + "px,0)"; }); }; const kick = () => { if (!q) { q = true; requestAnimationFrame(upd); } }; addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); kick(); } return sec; },
      urltype: txt => { const sec = el("section", { class: "cs-sec cs-url" }), bar = el("div", { class: "cs-url-bar", role: "img", "aria-label": txt }), t = el("span", { class: "cs-url-t", "aria-hidden": "true" }), c = el("span", { class: "cs-url-c", "aria-hidden": "true" }); const g = el("span", { class: "cs-url-g", "aria-hidden": "true" }), ar = el("span", { class: "cs-url-a", "aria-hidden": "true" }); g.innerHTML = '<span class="s">A</span><span class="b">A</span>'; ar.innerHTML = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12a7 7 0 1 1-2.2-5.1"/><path d="M19.5 4v4.5H15"/></svg>'; bar.append(g, t, c, ar); sec.append(bar); if (calm) { t.textContent = txt; c.remove(); return sec; } let q = false, last = -1; const upd = () => { q = false; const r = sec.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .85 - r.top) / (innerHeight * .5))), n = Math.round(p * txt.length); if (n !== last) { last = n; t.textContent = txt.slice(0, n); } }; const kick = () => { if (!q) { q = true; requestAnimationFrame(upd); } }; addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); kick(); return sec; },
      room: (...its) => { const sec = el("section", { class: "cs-sec cs-room" }), st = el("div", { class: "cs-room-st" }); const n = its.length; sec.style.height = (n + 2) * 55 + "vh"; const els = its.map(([k, l, w, t, dx, dy]) => { const f = asset(k, "cs-rm"); f.style.left = l + "%"; f.style.top = t + "vh"; f.style.setProperty("--w", w); f.style.setProperty("--dx", (dx || 0) + "vw"); f.style.setProperty("--dy", (dy === undefined ? 12 : dy) + "vh"); st.append(f); return f; }); sec.append(st); if (calm) { sec.classList.add("calm"); els.forEach(f => f.classList.add("on")); return sec; } let q = false; const upd = () => { q = false; const r = sec.getBoundingClientRect(), span = r.height - innerHeight, p = Math.max(0, Math.min(1, span > 0 ? -r.top / span : 0)), c = Math.min(n, Math.floor(p * (n + 1) + .0001)); els.forEach((f, i) => f.classList.toggle("on", i < c)); }; const kick = () => { if (!q) { q = true; requestAnimationFrame(upd); } }; addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); kick(); return sec; },
      openwin: k => { const sec = el("section", { class: "cs-sec cs-openwin" }), f = asset(k, "cs-ow"); sec.append(f); if (!calm) { let q = false; const upd = () => { q = false; const r = sec.getBoundingClientRect(), p = Math.max(0, Math.min(1, (innerHeight * .9 - r.top) / (innerHeight * .55))), e = 1 - Math.pow(1 - p, 3); f.style.clipPath = "inset(0 0 " + ((1 - e) * 95).toFixed(2) + "% 0)"; }; const kick = () => { if (!q) { q = true; requestAnimationFrame(upd); } }; addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); kick(); } return sec; },
      laptop: label => { const sec = el("section", { class: "cs-sec cs-lap", "aria-label": label }), st = el("div", { class: "cs-lap-st" }), host = el("div", { class: "cs-lap-c" }); st.append(host); sec.append(st); let L = null, started = false, cur = 0, tgt = 0, run = false; const cl = x => Math.max(0, Math.min(1, x)); const loop = () => { const d = tgt - cur; if (Math.abs(d) > .0008) { cur += d * .16; } else { cur = tgt; } if (L) { L.set(cur); L.render(); } if (Math.abs(tgt - cur) > .0008) requestAnimationFrame(loop); else run = false; }; const go = () => { if (!run) { run = true; requestAnimationFrame(loop); } }; const load = () => { if (started) return; started = true; const s = document.createElement("script"); s.src = App.img("cm-laptop3d.js"); s.onload = () => { try { L = window.__Laptop3D(host, { video: App.img("cm-rec2.mp4") }); if (calm) { tgt = cur = 1; } read(); go(); } catch (e) { sec.remove(); } }; s.onerror = () => sec.remove(); document.head.append(s); }; const read = () => { const r = sec.getBoundingClientRect(), span = r.height - innerHeight; if (!calm) tgt = cl(span > 0 ? -r.top / span : 1); if (r.top < innerHeight * 1.5 && r.bottom > -innerHeight * .5) load(); go(); }; addEventListener("scroll", read, { passive: true }); addEventListener("resize", () => { if (L) { L.resize(); L.render(); } read(); }); setTimeout(read, 50); return sec; },
      logohero: () => { const s = el("section", { class: "cs-sec cs-logohero" }); s.innerHTML = "<svg class=\"cm-logo\" viewBox=\"0 0 104 107\" role=\"img\" aria-label=\"citizenM\"><path d=\"M10.131 27.1316C4.21759 27.1316 0 22.5177 0 16.796C0 11.0743 4.23084 6.38477 10.1575 6.38477C14.8874 6.38477 18.4691 9.05432 19.6173 13.5303H14.2117C13.408 12.0042 11.8446 11.0387 10.131 11.012C7.34435 11.012 5.09644 13.6237 5.09644 16.796C5.09644 19.9683 7.34435 22.4822 10.131 22.4822C11.8667 22.4822 13.461 21.5033 14.2515 19.9461H19.6261C18.4823 24.4799 14.8963 27.1316 10.131 27.1316V27.1316Z\" fill=\"currentColor\"/><path d=\"M25.9416 26.6689H20.907V6.87866H25.9416V26.6689Z\" fill=\"currentColor\"/><path d=\"M38.9873 26.6332C33.2461 27.2472 30.1547 23.7501 30.1547 18.3309V11.3767H27.8229V6.87854H30.1856V0H35.2202V6.87854H38.7533V11.3767H35.2202V18.371C35.2202 21.1339 36.4789 22.1751 38.9962 22.0193L38.9873 26.6332V26.6332Z\" fill=\"currentColor\"/><path d=\"M46.0578 26.6689H41.0188V6.87866H46.0578V26.6689Z\" fill=\"currentColor\"/><path d=\"M64.9199 26.6689H47.7537V22.2909L58.1276 11.4569H48.1732V6.87866H64.5754V11.4124L54.3914 22.0906H64.9199V26.6689V26.6689Z\" fill=\"currentColor\"/><path d=\"M70.0208 18.7537C70.5419 21.0628 72.5911 22.6957 74.9405 22.6735C76.6187 22.6735 78.2616 21.9438 79.0963 20.3688H84.4754C83.3315 24.3998 79.8603 27.1316 74.9803 27.1316C69.3715 27.0782 64.8669 22.451 64.9199 16.8005C64.9199 16.8005 64.9199 16.8005 64.9199 16.796C64.9199 11.0743 69.4555 6.38477 74.9891 6.38477C80.5228 6.38477 85.5883 10.9186 84.864 18.7581H70.0208V18.7537ZM79.8603 14.5981C79.3039 12.3334 77.2547 10.7673 74.9405 10.834C72.6529 10.834 70.8201 12.2934 70.0826 14.5981H79.8603V14.5981Z\" fill=\"currentColor\"/><path d=\"M103.991 26.6688H98.9565V15.1007C98.9565 13.9439 98.6121 11.1765 95.2954 11.1765C93.2374 11.1231 91.5283 12.7649 91.4753 14.8382C91.4753 14.9272 91.4753 15.0117 91.4753 15.1007V26.6688H86.4407V6.87851H91.2456V8.78724C92.4866 7.2478 94.3503 6.3535 96.32 6.36685C100.935 6.36685 103.987 9.86396 103.987 15.0918V26.6688H103.991Z\" fill=\"currentColor\"/><path d=\"M0.662354 107H25.3673L0.662354 67.6997V107Z\" fill=\"#FF0038\"/><path d=\"M0.662354 29.988V55.7803L32.535 106.431L57.7389 66.6232L34.9109 29.988H0.662354Z\" fill=\"#FF0038\"/><path d=\"M80.4638 29.7834L60.2106 61.867V106.796H103.574V29.7834H80.4638Z\" fill=\"#FF0038\"/></svg>"; return s; },
      dmvid: (n, cls) => { const v = el("video", { src: App.img(n + ".mp4"), poster: App.img(n + ".jpg"), playsinline: true, loop: true, muted: true, preload: "metadata", "aria-hidden": "true" }); v.muted = true; if (cls) v.className = cls; if (calm) v.controls = true; else if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .25 }).observe(v); else v.play().catch(() => {}); return v; },
      dmsite: () => { const s = el("section", { class: "cs-sec dm-site" }), w = el("div", { class: "cs-rvw" }), bar = el("i", { class: "cs-rvb" }), sc = el("div", { class: "dm-sf" }), f = el("iframe", { src: "https://www.mijnlievedatamonster.nl/", title: "mijnlievedatamonster.nl", loading: "lazy", referrerpolicy: "no-referrer" }); bar.innerHTML = "<b></b><b></b><b></b><u>mijnlievedatamonster.nl</u>"; sc.append(f); w.append(bar, sc); s.append(w); const fit = () => { const cw = sc.clientWidth, ch = sc.clientHeight, W = cw < 700 ? cw : 1280, k = cw / W; f.style.width = W + "px"; f.style.height = ch / k + "px"; f.style.transform = "scale(" + k + ")"; }; if ("ResizeObserver" in window) new ResizeObserver(fit).observe(sc); else fit(); if (matchMedia("(pointer:coarse)").matches) { const o = el("div", { class: "dm-so" }); o.addEventListener("click", () => o.remove(), { once: true }); sc.append(o); } return s; },
      dmduo: (a, c) => { const s = el("section", { class: "cs-sec dm-duo" }); s.append(B.dmvid(a), B.dmvid(c)); return s; },
      dmfeed: () => {
        const s = el("section", { class: "cs-sec dm-feed" }), st = el("div", { class: "dm-fs" }), end = el("p", { class: "sx-end" }, "Little by little, it gets to know you.");
        const H = '<svg viewBox="0 0 100 90"><path d="M50 86C10 58 2 34 14 18 26 4 44 8 50 24 56 8 74 4 86 18 98 34 90 58 50 86Z" fill="#00248c"/></svg>';
        const hs = '<svg viewBox="0 0 24 22" class="sx-hs"><path d="M12 20S2 13.5 2 7.5A5 5 0 0 1 12 5a5 5 0 0 1 10 2.500C22 13.500 12 20 12 20Z" fill="currentColor"/></svg>';
        const photo = (e, a, b, n) => { const v = parseInt(n, 10) % 4; let q = parseInt(n, 10) * 7 + 3, bits = ""; for (let r = 0; r < 14; r++) { for (let c = 0; c < 9; c++) { q = (q * 16807) % 2147483647; bits += q % 2; } bits += "<br>"; } return '<div class="sx-ph v' + v + '"><i>' + (v === 0 ? bits : "") + '</i></div>'; };
        const post = (e, a, b, n) => '<div class="sx-post"><div class="sx-ph0"><i></i><u></u></div>' + photo(e, a, b, n) + '<div class="sx-pf">' + hs + '<b>' + n + '</b></div></div>';
        const bub = (t, c) => '<div class="sx-bub ' + c + '">' + t.replace(/\s*[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, "") + '</div>';
        const srch = t => '<div class="sx-srch"><span>' + t + '</span><i></i></div>';
        const perm = (t) => '<div class="sx-perm"><b>' + t + '</b><small>This helps the app work better.</small><div><span>Don\u2019t allow</span><span class="y">Allow</span></div></div>';
        const note = (e, t) => '<div class="sx-note"><i></i><b>' + t + '</b></div>';
        const aiC = (...ls) => '<div class="sx-ai"><div class="sx-aih"><i>AI</i><b>AI assistant</b><small>online</small></div>' + ls.map(l => bub(l[0], l[1])).join("") + '</div>';
        const ai2 = t => '<div class="sx-ai2"><i>AI</i><span>' + t + '</span></div>';
        const voice = t => '<div class="sx-voice"><i>\u25B6</i><div>' + Array.from({ length: 22 }, (_, i) => '<s style="height:' + (22 + Math.abs(Math.sin(i * 1.7)) * 70) + '%"></s>').join("") + '</div><small>' + t + '</small></div>';
        const emo = e => '<div class="sx-glyph">' + ({ "😂": "LOL", "😍": "OMG", "🔥": "1K", "🎮": "XP", "🍕": "AI", "💬": "DM" }[e] || "") + '</div>';
        const E = [
          [H, 50, 46, .02, .1, 0, 0, 0, 0, "sx-heart"],
          ['<div class="sx-like">' + hs + '<b>128</b></div>', 63, 34, .2, .08, 40, 0, -6, .5],
          [srch("Funny cat videos"), 29, 21, .21, .08, -50, -10, -3, .3],
          [aiC(["What\u2019s your full name?", "l"], ["Mia Jansen, I\u2019m 10", "r"]), 77, 58, .24, .09, 50, 20, 5, .8],
          [bub("Heyyy! 👋", "r"), 25, 58, .27, .08, -50, 10, -4, .6],
          [srch("Homework help"), 71, 15, .3, .08, 50, -30, 2, .4],
          [bub("Where are you?", "l"), 40, 78, .33, .08, -30, 40, 3, .7],
          [ai2("Tell me a secret. I won\u2019t tell anyone."), 17, 36, .36, .09, -50, 0, -6, .9],
          [note("💙", "24 new likes"), 51, 13, .38, .07, 0, -50, 0, .5],
          [perm("Allow access to your photos?"), 56, 64, .41, .09, 30, 40, -2, 1],
          [ai2("Can I see where you are right now?"), 82, 34, .44, .07, 50, -20, 3, .6],
          [aiC(["Where do you go to school?", "l"], ["Zonnebloem, group 6", "r"]), 36, 40, .46, .09, -20, -40, 4, .9],
          [srch("How to be popular?"), 20, 84, .48, .08, -50, 30, -2, .4],
          [perm("Allow location?"), 83, 80, .5, .09, 40, 40, 4, 1],
          ['<div class="sx-ai"><div class="sx-aih"><i>AI</i><b>AI assistant</b><small>online</small></div>' + bub("Can you help with my homework?", "r") + bub("Sure! Tell me more about you 🙂", "l") + '<div class="sx-typ"><s></s><s></s><s></s></div></div>', 11, 62, .52, .1, -50, 20, -3, .7],
          [bub("Don\u2019t tell anyone 🤫", "r"), 68, 89, .54, .08, 20, 50, 2, .6],
          ['<div class="sx-vid"><span>\u25B6</span><small>3:21</small></div>', 91, 52, .56, .08, 50, 0, 6, .8],
          [perm("Allow microphone access?"), 30, 11, .58, .09, -30, -50, -3, 1],
          [emo("😂"), 45, 25, .6, .05, 0, -40, 8, .9], [emo("😍"), 66, 71, .62, .05, 30, 40, -10, 1.1],
          [note("💬", "AI assistant is typing\u2026"), 55, 30, .63, .06, 30, -40, -4, 1],
          [bub("lol 😂", "l"), 8, 20, .65, .05, -40, -20, -5, .6],
          [note("💬", "New message"), 90, 14, .66, .05, 50, -30, 4, .5],
          [emo("🔥"), 14, 86, .67, .05, -30, 40, -12, 1.2], [emo("🎮"), 74, 40, .68, .05, 40, 0, 12, 1.1],
          ['<div class="sx-game"><b>LEVEL 12</b><small>+50 XP</small></div>', 47, 90, .69, .05, 0, 50, -3, .8],
          [bub("Send pic? 📸", "l"), 62, 50, .71, .05, 40, 10, 4, .8], [ai2("What\u2019s your favourite thing to share?"), 34, 92, .72, .05, -30, 50, -3, .7],
          [ai2("You can tell me anything."), 6, 78, .73, .06, -50, 20, 5, 1],
          [ai2("All your friends talk to me. Join them?"), 76, 30, .75, .05, 50, -20, -2, .5], [emo("😍"), 24, 48, .76, .05, -30, 0, -8, 1],
          ['<div class="sx-like">' + hs + '<b>1.2K</b></div>', 40, 62, .78, .05, -30, 30, 5, .9], [perm("Allow contacts?"), 70, 24, .79, .06, 40, -40, -3, 1],
          [bub("Heyyy! 👋", "l"), 56, 52, .8, .05, 0, 40, -6, 1.1], [emo("🍕"), 80, 60, .81, .05, 40, 30, 10, 1.2],
          [aiC(["Do you have a secret?", "l"], ["Maybe\u2026", "r"], ["I\u2019m a good listener \ud83d\ude42", "l"]), 24, 14, .82, .06, -30, -50, 5, 1], [note("🔔", "3 friend requests"), 8, 50, .83, .05, -50, 0, -4, .6],
          [emo("💬"), 60, 8, .84, .05, 0, -50, 7, 1], [post("🐱", "#fff0b8", "#ffb27a", "512"), 46, 70, .85, .06, 0, 50, -5, 1.1],
          [bub("Where are you?", "r"), 82, 90, .86, .05, 40, 50, 3, .7], ['<div class="sx-ai2"><i>AI</i><span>I remember what you told me yesterday.</span></div>', 50, 80, .87, .05, 0, 50, -2, 1.1], ['<div class="sx-ai2"><i>AI</i><span>Want me to keep your secrets?</span></div>', 74, 70, .74, .06, 40, 30, 3, .9], [emo("🔥"), 4, 36, .86, .05, -40, 0, 9, 1.2]
        ];
        const nodes = E.map((e, i) => { const n = el("div", { class: "sx-e " + (e[9] || "") }); n.innerHTML = e[0]; n.style.left = e[1] + "%"; n.style.top = e[2] + "%"; n.style.zIndex = i + 1; st.append(n); return n; });
        st.append(end); s.append(st);
        const ease = t => t * t * (3 - 2 * t), cl = t => Math.max(0, Math.min(1, t));
        const place = (p, still) => { const W = st.clientWidth, Ht = st.clientHeight, fade = 1;
          nodes.forEach((n, i) => { const e = E[i], k = still ? 1 : ease(cl((p - e[3]) / e[4])), par = (p - .5) * e[8] * 90, rx = e[7] * (.5 + .5 * k);
            n.style.opacity = (k * (still ? 1 : fade)).toFixed(3);
            n.style.transform = "translate(-50%,-50%) translate(" + (e[5] * (1 - k) * W / 100).toFixed(1) + "px," + ((e[6] * (1 - k)) * Ht / 100 + par * -1).toFixed(1) + "px) perspective(900px) rotateY(" + (rx * .8).toFixed(1) + "deg) rotateZ(" + rx.toFixed(1) + "deg) scale(" + (.55 + .45 * k).toFixed(3) + ")"; });
          end.style.opacity = still ? 1 : ease(cl((p - .92) / .05)).toFixed(3); end.style.transform = "translateY(" + ((1 - ease(cl((p - .92) / .05))) * 24).toFixed(1) + "px)"; };
        if (calm || matchMedia("(prefers-reduced-motion:reduce)").matches) { s.classList.add("calm"); place(0, true); nodes.forEach(n => n.style.opacity = .95); end.style.opacity = 1; return s; }
        let q = false; const upd = () => { q = false; const r = s.getBoundingClientRect(); place(cl(-r.top / Math.max(1, r.height - innerHeight)), false); };
        addEventListener("scroll", () => { if (!q) { q = true; requestAnimationFrame(upd); } }, { passive: true }); addEventListener("resize", upd); upd();
        return s;
      },
      dmshow: () => {
        const s = el("section", { class: "cs-sec dm-sl dm-sh" }), st = el("div", { class: "dm-sls" }), w = el("div", { class: "dm-slw" }), bar = el("div", { class: "dm-slb" }), f = el("div", { class: "dm-slf" }), no = el("span", { class: "dm-sln" }, "1 / 2");
        bar.append(el("i"), el("i"), el("i"), el("span", { class: "dm-slt" }, "Presentation during the show"), no);
        const v = [B.dmvid("dm-hall"), B.dmvid("dm-card")]; v.forEach(e => f.append(e));
        w.append(bar, f); st.append(w); s.append(st);
        if (calm || matchMedia("(prefers-reduced-motion:reduce)").matches) { s.classList.add("calm"); return s; }
        const cl = t => Math.max(0, Math.min(1, t)), ease = t => t * t * (3 - 2 * t);
        let q = false; const upd = () => { q = false; const r = s.getBoundingClientRect(), p = cl(-r.top / Math.max(1, r.height - innerHeight)), k = ease(cl((p - .42) / .14));
          no.textContent = (k > .5 ? 2 : 1) + " / 2"; v[0].style.opacity = 1 - k; v[1].style.opacity = k; v[1].style.transform = "scale(" + (1.025 - .025 * k).toFixed(4) + ")"; };
        addEventListener("scroll", () => { if (!q) { q = true; requestAnimationFrame(upd); } }, { passive: true }); addEventListener("resize", upd); upd();
        return s;
      },
      dmslides: () => {
        const s = el("section", { class: "cs-sec dm-sl" }), st = el("div", { class: "dm-sls" }), w = el("div", { class: "dm-slw" }), bar = el("div", { class: "dm-slb" }), f = el("div", { class: "dm-slf" }), no = el("span", { class: "dm-sln" }, "1 / 3"); bar.append(el("i"), el("i"), el("i"), el("span", { class: "dm-slt" }, "Presentation for teachers"), no);
        const im = [1, 2, 3].map(i => { const e = el("img", { src: App.img("dm-sl" + i + ".jpg"), alt: ["Teacher slides, situation 5: make a hit with your voice", "Teacher slides, how much data do you use", "Teacher slides, how big is your datamonster"][i - 1], draggable: "false", loading: "lazy" }); f.append(e); return e; });
        w.append(bar, f); st.append(w); s.append(st);
        if (calm || matchMedia("(prefers-reduced-motion:reduce)").matches) { s.classList.add("calm"); return s; }
        const cl = t => Math.max(0, Math.min(1, t)), ease = t => t * t * (3 - 2 * t), cut = [[.30, .40], [.64, .74]];
        let q = false; const upd = () => { q = false; const r = s.getBoundingClientRect(), p = cl(-r.top / Math.max(1, r.height - innerHeight));
          const k1 = ease(cl((p - cut[0][0]) / (cut[0][1] - cut[0][0]))), k2 = ease(cl((p - cut[1][0]) / (cut[1][1] - cut[1][0])));
          no.textContent = (k2 > .5 ? 3 : k1 > .5 ? 2 : 1) + " / 3"; im[0].style.opacity = 1 - k1; im[1].style.opacity = k1 * (1 - k2); im[2].style.opacity = k2;
          im[1].style.transform = "scale(" + (1.025 - .025 * k1).toFixed(4) + ")"; im[2].style.transform = "scale(" + (1.025 - .025 * k2).toFixed(4) + ")"; };
        addEventListener("scroll", () => { if (!q) { q = true; requestAnimationFrame(upd); } }, { passive: true }); addEventListener("resize", upd); upd();
        return s;
      },
      dmmid: n => { const s = el("section", { class: "cs-sec dm-mid" }); s.append(B.dmvid(n)); return s; },
      dmwide: n => { const s = el("section", { class: "cs-sec dm-wide" }); s.append(B.dmvid(n)); return s; },
      dmhead: () => { const s = el("section", { class: "cs-sec cs-bleed dm-head" }); s.append(el("img", { src: App.img("dm-head.jpg"), alt: "Mijn lieve Datamonster, key visual", fetchpriority: "high" })); return s; },
      dmbrowser: () => {
        const s = el("section", { class: "cs-sec dm-br" }); const f = el("div", { class: "dm-bf" });
        const bar = el("div", { class: "dm-bb" }); bar.innerHTML = "<div class=\"dm-tl\"><i></i><i></i><i></i></div><div class=\"dm-tg dm-tg1\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3.5\" y=\"5\" width=\"17\" height=\"14\" rx=\"2.5\"/><path d=\"M9.5 5v14\"/></svg><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 10l5 5 5-5\"/></svg></div><div class=\"dm-tg dm-tg2\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 5l-7 7 7 7\"/></svg><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 5l7 7-7 7\"/></svg></div><span class=\"dm-bu\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 8h14M5 12h14M5 16h9\"/></svg><b>mijnlievedatamonster.nl</b><em><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 6h8M7 4v2M5 6c.5 3 3 5.5 6 6.5M9.5 6c-.5 3-3 5.5-6 6.5\"/><path d=\"M12 20l4-9 4 9M13.5 17h5\"/></svg><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M19 12a7 7 0 1 1-2.1-5M19 4v4h-4\"/></svg></em></span><div class=\"dm-tg dm-tg3\"><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 15V4M8 7.5L12 4l4 3.5\"/><path d=\"M6 11H5.5A1.5 1.5 0 0 0 4 12.5v6A1.5 1.5 0 0 0 5.5 20h13a1.5 1.5 0 0 0 1.5-1.5v-6a1.5 1.5 0 0 0-1.5-1.5H18\"/></svg><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 5v14M5 12h14\"/></svg><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"7\" y=\"7\" width=\"12\" height=\"12\" rx=\"2\"/><path d=\"M5 16V7a2 2 0 0 1 2-2h9\"/></svg></div>";
        const vp = el("div", { class: "dm-bv" }); vp.append(el("div", { class: "dm-hero" }));
        vp.firstChild.innerHTML = '<div class="dm-ht">KUN JIJ JOUW<br>DATAMONSTER<br>NOG TEMMEN?</div><div class="dm-hn"><span>TRAILER</span><span>VOORSTELLING</span><span>ERVARINGEN</span><span>FAQ</span><span>CONTACT</span></div><div class="dm-hb">BOEK NU</div>';
        const ge = []; [[3.47, 2.42, 14.29, "B"], [35.4, 9.0, 9.45, "G"], [86.36, -0.83, 20.3, "B"], [-9.54, 29.59, 17.69, "G"], [81.0, 37.5, 16.4, "B"]].forEach(a => { const g = el("div", { class: "dm-ge" }); g.style.cssText = "left:" + a[0] + "cqw;top:" + a[1] + "cqw;width:" + a[2] + "cqw;height:" + a[2] + "cqw"; g.append(el("img", { src: a[3] === "B" ? App.img("dm-gif-blue.webp") : App.img("dm-gif-green.webp"), alt: "", draggable: "false" })); vp.firstChild.append(g); ge.push(g); });
        const look = (x, y) => ge.forEach(g => { const r = g.getBoundingClientRect(), dx = x - (r.left + r.width / 2), dy = y - (r.top + r.height / 2), d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / 400), tx = dx / d * m, ty = dy / d * m; g.firstChild.style.transform = "translate(" + (tx * 3).toFixed(1) + "%," + (ty * 3).toFixed(1) + "%) perspective(600px) rotateY(" + (tx * 14).toFixed(1) + "deg) rotateX(" + (-ty * 14).toFixed(1) + "deg)"; });
        if (!calm) addEventListener("pointermove", e => look(e.clientX, e.clientY), { passive: true });
        const cv = el("canvas", { class: "dm-gc" }); vp.firstChild.prepend(cv); const cx = cv.getContext("2d"); let gw = 0, gh = 0, cols = 0, rows = 0, cs = 30, bits = [], mx = -1e4, my = -1e4, vis = false, lt = 0;
        const fit = () => { const r = vp.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); gw = r.width; gh = r.height; cv.width = gw * d; cv.height = gh * d; cx.setTransform(d, 0, 0, d, 0, 0); cs = Math.max(18, gw / 38); cols = Math.ceil(gw / cs); rows = Math.ceil(gh / cs); bits = Array.from({ length: cols * rows }, () => Math.random() < .5 ? 1 : 0); draw(); };
        const draw = () => { cx.clearRect(0, 0, gw, gh); cx.font = "300 " + (cs * .52) + "px 'Helvetica Neue',Helvetica,Arial,sans-serif"; cx.textAlign = "center"; cx.textBaseline = "middle"; const R = Math.max(150, gw * .17);
          for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = (i + .5) * cs, y = (j + .5) * cs, d = Math.hypot(x - mx, y - my), f = d < R ? Math.pow(1 - d / R, 1.6) : 0; if (f > 0 && Math.random() < f * .06) bits[j * cols + i] ^= 1; const a = .035 + .6 * f; cx.fillStyle = "rgba(190,205,255," + a.toFixed(3) + ")"; cx.fillText(bits[j * cols + i], x, y); } };
        const loop = t => { if (!vis) return; if (t - lt > 50) { lt = t; draw(); } requestAnimationFrame(loop); };
        if (!calm) { vp.addEventListener("pointermove", e => { const r = vp.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true }); vp.addEventListener("pointerleave", () => { mx = my = -1e4; });
          if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => { const was = vis; vis = e.isIntersecting; if (vis && !was) requestAnimationFrame(loop); }), { threshold: 0 }).observe(vp); }
        new ResizeObserver(fit).observe(vp); fit();
        const lay = el("div", { class: "dm-be" }); let k = 7; const rnd = () => (k = (k * 16807) % 2147483647) / 2147483647;
        [[7.71, 4.35, 4.62, "b0"],[16.79, 4.85, 8.80, "g0"],[18.59, 14.18, 8.80, "g0"],[27.92, 6.97, 8.80, "b32"],[37.62, 4.85, 9.32, "b16"],[47.82, 6.84, 8.58, "g0"],[63.00, 2.99, 9.69, "b88"],[73.20, 6.53, 9.99, "b0"],[85.32, 4.73, 9.84, "g0"],[94.53, 3.11, 8.20, "b88"],[94.53, 16.48, 8.05, "b32"],[83.02, 18.66, 9.69, "g0"],[82.21, 25.00, 8.95, "g0"],[72.33, 17.23, 6.41, "b0"],[59.89, 15.86, 6.86, "b88"],[52.05, 16.67, 8.35, "g16"],[36.50, 16.29, 9.69, "b0"],[27.80, 16.17, 7.75, "b88"],[4.48, 19.15, 7.08, "b0"],[4.98, 28.98, 10.07, "b0"],[15.86, 26.80, 8.05, "g0"],[29.73, 25.50, 9.10, "b88"],[38.37, 25.68, 5.07, "g0"],[48.51, 28.73, 10.29, "g0"],[61.57, 25.56, 7.16, "b88"],[74.00, 30.10, 9.54, "b0"],[93.28, 28.30, 5.07, "b88"],[15.98, 38.62, 9.69, "g16"],[5.60, 39.86, 8.95, "b0"],[27.67, 35.95, 5.22, "b32"],[40.86, 36.26, 8.20, "b0"],[52.24, 39.18, 5.59, "g0"],[59.70, 37.13, 6.11, "b88"],[80.97, 36.82, 7.46, "g0"],[73.51, 39.93, 4.92, "b0"],[95.46, 40.73, 4.32, "b88"],[16.29, 48.82, 8.95, "b0"],[7.34, 52.55, 9.69, "b0"],[27.36, 48.20, 11.19, "b88"],[39.05, 49.25, 9.40, "b0"],[49.13, 51.12, 8.58, "g0"],[60.14, 52.55, 5.82, "b32"],[74.00, 52.24, 8.20, "b0"],[81.34, 50.06, 8.20, "g0"],[98.88, 47.89, 8.20, "b0"]].forEach(a => { const e = el("img", { src: App.img("dm-i" + a[3] + ".webp"), alt: "", draggable: "false" }); e.style.cssText = "left:" + a[0] + "cqw;top:" + a[1] + "cqw;width:" + a[2] + "cqw;transition-delay:" + Math.round(rnd() * 700) + "ms"; lay.append(e); });
        vp.append(lay); f.append(bar, vp); s.append(f);
        let t; const on = () => lay.classList.add("on"), off = () => { lay.classList.remove("on"); clearTimeout(t); t = setTimeout(on, 1100); };
        if (calm) lay.classList.add("on");
        else if (matchMedia("(hover:hover)").matches) { vp.addEventListener("pointermove", off); vp.addEventListener("pointerleave", () => { clearTimeout(t); lay.classList.remove("on"); }); vp.addEventListener("pointerenter", off); }
        else { let st = false; setInterval(() => { st = !st; lay.classList.toggle("on", st); }, 2600); }
        return s;
      },
      dmbuild: () => {
        const s = el("section", { class: "cs-sec dm-bd" }), st = el("div", { class: "dm-bs" });
        const N = 57, pad = n => (n < 10 ? "0" : "") + n;
        if (calm) { const im = el("img", { src: ((n) => App.img(n))("dm-fin.jpg"), alt: "Mijn lieve Datamonster" }); im.className = "dm-bcalm"; s.append(im); s.classList.add("calm"); return s; }
        st.innerHTML = '<div class="dm-b1"><canvas width="1040" height="690"></canvas></div><div class="dm-b2"><div class="dm-bk"><img alt="" draggable="false"><div class="dm-b3"><canvas width="1040" height="690"></canvas></div></div></div>';
        st.querySelector(".dm-bk img").src = ((n) => App.img(n))("dm-mon.jpg");
        s.append(st);
        const cvs = st.querySelectorAll("canvas"), c1 = cvs[0], c2 = cvs[1], x1 = c1.getContext("2d"), x2 = c2.getContext("2d"), b1 = st.querySelector(".dm-b1"), b2 = st.querySelector(".dm-b2"), bk = st.querySelector(".dm-bk"), b3 = st.querySelector(".dm-b3");
        const fr = [];
        let started = false; const load = () => { if (started) return; started = true; for (let i = 0; i < N; i++) { const im = new Image(); im.onload = () => { last1 = last2 = -1; upd(); }; im.src = ((n) => App.img(n))("dm-t" + pad(i) + ".webp"); fr[i] = im; } };
        let last1 = -1, last2 = -1;
        const paint = (x, i, col) => { const im = fr[i]; if (!im || !im.complete || !im.naturalWidth) return false; x.globalCompositeOperation = "source-over"; x.clearRect(0, 0, 1040, 690); x.drawImage(im, 0, 0); x.globalCompositeOperation = "source-in"; x.fillStyle = col; x.fillRect(0, 0, 1040, 690); return true; };
        const cl = t => Math.max(0, Math.min(1, t)), ease = t => t * t * (3 - 2 * t);
        let q = false;
        const upd = () => { q = false; const r = s.getBoundingClientRect(), p = cl(-r.top / Math.max(1, r.height - innerHeight));
          const a = cl(p / .3), i1 = Math.min(N - 1, Math.floor(a * (N - 1) + .5));
          if (i1 !== last1 && paint(x1, i1, "#00248c")) last1 = i1;
          const out = 1;
          b1.style.opacity = (1 - out).toFixed(3);
          b2.style.opacity = out.toFixed(3); b2.style.visibility = out > 0 ? "visible" : "hidden";
          const b = cl((p - .08) / .5), i2 = Math.min(N - 1, Math.floor(b * (N - 1) + .5));
          b3.style.opacity = b > 0 ? 1 : 0;
          if (i2 !== last2 && paint(x2, i2, "#ffffff")) last2 = i2; };
        const tick = () => { if (!q) { q = true; requestAnimationFrame(upd); } };
        if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) load(); }), { rootMargin: "1500px 0px" }).observe(s); else load();
        addEventListener("scroll", tick, { passive: true }); addEventListener("resize", tick); upd();
        return s;
      },
      dmdates: () => {
        const s = el("section", { class: "cs-sec dm-dt" }), st = el("div", { class: "dm-dst" }), stack = el("div", { class: "dm-dstack" });
        const R = [["03", "JUN", "11.00 - 12:00 UUR - TRY OUT", "Bergeijk, De Kattendans"], ["22", "SEP", "10.00 - 11:00 UUR - TRY OUT", "Breda, Chassé Theater"], ["22", "SEP", "13.00 - 14:00 UUR - TRY OUT", "Breda, Chassé Theater"], ["23", "NOV", "12.30 - 13:30 UUR - TRY OUT", "Amsterdam, Theater De Krakeling"]];
        stack.style.setProperty("--n", R.length);
        const rows = R.map((r, i) => { const d = el("div", { class: "dm-dr" }); d.style.top = i * 20 + "px"; d.style.zIndex = i + 1; d.innerHTML = '<div class="dm-dd"><b>' + r[0] + '</b><span>' + r[1] + '<br>2026</span></div><div class="dm-dw"><small>' + r[2] + '</small><span>' + r[3] + '</span></div><div class="dm-ds"><i>UITVERKOCHT</i></div>'; stack.append(d); return d; });
        st.append(el("h2", { class: "dm-dh" }, "SPEELLIJST"), stack); s.append(st);
        if (calm || matchMedia("(prefers-reduced-motion:reduce)").matches) { s.classList.add("calm"); rows.forEach(r => r.classList.add("in", "now")); return s; }
        const ease = t => t * t * (3 - 2 * t), cl = t => Math.max(0, Math.min(1, t)); let q = false;
        const upd = () => { q = false; const r = s.getBoundingClientRect(), p = cl(-r.top / Math.max(1, r.height - innerHeight));
          rows.forEach((d, i) => { const k = ease(cl((p - (.02 + i * .2)) / .16)); d.style.opacity = k.toFixed(3); d.style.transform = "translateY(" + ((1 - k) * -62).toFixed(1) + "vh) rotate(" + (((1 - k) * (i % 2 ? 7 : -7)) + (i % 2 ? 1.6 : -1.6)).toFixed(1) + "deg)"; if (k > .97) d.classList.add("in"); }); };
        addEventListener("scroll", () => { if (!q) { q = true; requestAnimationFrame(upd); } }, { passive: true }); addEventListener("resize", upd); upd();
        return s;
      },
      dmkv: () => { const s = el("section", { class: "cs-sec dm-kv" }); const c = el("div", { class: "dm-ig" }); const h = el("div", { class: "dm-ig-h" }); h.append(el("i", { class: "dm-ig-av" }), el("b", {}, "mijnlievedatamonster")); const m = el("div", { class: "dm-ig-m" }); m.append(B.dmvid("dm-kv45", "k45")); const ic = el("div", { class: "dm-ig-i" }); ic.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M16.792 3.904A4.989 4.989 0 0 1 21.5 9.122c0 3.072-2.652 4.959-5.197 7.222-2.512 2.243-3.865 3.469-4.303 3.652-.295-.218-1.24-1.002-4.303-3.652C5.152 14.081 2.5 12.194 2.5 9.122a4.989 4.989 0 0 1 4.708-5.218 4.21 4.21 0 0 1 3.675 1.941c.84 1.175.98 1.763 1.12 1.763s.278-.588 1.11-1.766a4.17 4.17 0 0 1 3.679-1.938z"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M20.656 17.008a9.993 9.993 0 1 0-3.59 3.615L22 22z"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><line x1="22" x2="9.218" y1="3" y2="10.083"/><polygon points="11.698 20.334 22 3.001 2 3.001 9.218 10.083 11.698 20.334"/></svg>'; c.append(h, m, ic);
        const mk = cls => { const p = el("div", { class: "dm-ph " + cls }); p.innerHTML = '<div class="dm-sc"><div class="dm-sb"><b>9:41</b><span><i></i><i></i><i></i><em></em></span></div></div><div class="dm-di"></div>'; return p; };
        const p1 = mk("dm-ph1"), p2 = mk("dm-ph2"), sc1 = p1.firstChild, sc2 = p2.firstChild;
        const tab = '<div class="dm-tb"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linejoin="round"><path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="5"/><path d="M12 8v8M8 12h8" stroke-linecap="round"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.500v5l4-2.500z"/></svg><i class="dm-ig-av"></i></div>';
        sc1.append(c); sc1.insertAdjacentHTML("beforeend", tab);
        sc2.classList.add("dm-scs"); sc2.append(B.dmvid("dm-story"));
        sc2.insertAdjacentHTML("beforeend", '<div class="dm-st-bar"><i></i></div><div class="dm-st-h"><i class="dm-ig-av"></i><b>mijnlievedatamonster</b></div><div class="dm-st-b"><span>Send message</span><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M16.800 3.900A5 5 0 0 1 21.500 9.100c0 3.100-2.700 5-5.200 7.200L12 20 7.700 16.300C5.200 14.100 2.500 12.200 2.500 9.100A5 5 0 0 1 7.200 3.900 4.200 4.200 0 0 1 10.900 5.800c.8 1.200 1 1.800 1.100 1.800s.3-.6 1.100-1.800a4.200 4.200 0 0 1 3.700-1.900z"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linejoin="round"><path d="M22 3L9.200 10.100M11.700 20.300L22 3H2l7.200 7.100z"/></svg></div>');
        s.append(p1, p2); return s; },
      dmeyes: () => {
        const s = el("section", { class: "cs-sec dm-eyes" }), st = el("div", { class: "dm-es" });
        const vs = [3, 4].map(i => { const v = el("video", { src: App.img("dm-eye" + i + ".mp4"), playsinline: true, loop: true, muted: true, preload: "metadata", "aria-hidden": "true", class: "dm-ev dm-ev" + i }); v.muted = true; if (calm) v.controls = true; st.append(v); return v; });
        s.append(st);
        if (!calm) {
          if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => vs.forEach(v => e.isIntersecting ? v.play().catch(() => {}) : v.pause())), { threshold: 0 }).observe(s); else vs.forEach(v => v.play().catch(() => {}));
          let q = false;
          const upd = () => { q = false; const r = s.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight))), e = t => t * t * (3 - 2 * t), a = e(Math.min(1, p / .7)), n = innerWidth < 760;
            const sc = .5 + .5 * a, out = 1 - a, X = n ? 14 : 20, Y = n ? 22 : 17;
            vs[0].style.transform = "translate(" + (-70 * out - X * a) + "vw," + (-Y * a) + "vh) scale(" + sc + ")";
            vs[1].style.transform = "translate(" + (70 * out + X * a) + "vw," + (Y * a) + "vh) scale(" + sc + ")"; };
          addEventListener("scroll", () => { if (!q) { q = true; requestAnimationFrame(upd); } }, { passive: true }); addEventListener("resize", upd); upd();
        }
        return s;
      },
      blackhero: () => { const s = el("section", { class: "cs-sec cs-blackhero" }), i = el("img", { src: App.img("cm-lips.webp"), alt: "citizenM, shhh... lips with a grill" }); s.append(i); return s; },
      scrolldesk: (label, file) => { const sec = el("section", { class: "cs-sec cs-dsk" }), st = el("div", { class: "cs-dsk-st" }), win = el("div", { class: "cs-dsk-w" }), im = el("img", { src: App.img(file || "cm-d1.webp"), alt: label }); win.append(im); st.append(win); sec.append(st); if (calm) { sec.classList.add("calm"); return sec; } let q = false; const upd = () => { q = false; const r = sec.getBoundingClientRect(), span = r.height - innerHeight, p = Math.max(0, Math.min(1, span > 0 ? -r.top / span : 0)), over = im.offsetHeight - win.clientHeight; im.style.transform = "translate3d(0," + (-Math.max(0, over) * p).toFixed(1) + "px,0)"; }; const kick = () => { if (!q) { q = true; requestAnimationFrame(upd); } }; addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); im.addEventListener("load", kick); kick(); return sec; },
      phones: (label, ...files) => { const sec = el("section", { class: "cs-sec cs-phs", "aria-label": label }), st = el("div", { class: "cs-phs-st" }), tr = el("div", { class: "cs-phs-tr" }); const ims = files.map(f => { const w = el("div", { class: "cs-ph" }), im = el("img", { src: App.img("cm-" + f + ".webp"), alt: "", loading: "lazy" }); const sc = el("div", { class: "cs-ph-s" }), cw = el("div", { class: "cs-ph-c" }); cw.append(im); sc.append(cw); const bgs = { p1: ["#fff", "#111"], p2: ["#000", "#fff"], p3: ["#000", "#fff"], p4: ["#fe0030", "#fff"] }[f]; if (bgs) { w.classList.add("cs-ph-b"); sc.style.setProperty("--pb", bgs[0]); sc.style.setProperty("--pf", bgs[1]); const t = el("div", { class: "cs-ph-t" }); t.innerHTML = "<span>9:41</span><i><svg viewBox=\"0 0 18 11\"><rect x=\"0\" y=\"7\" width=\"3\" height=\"4\" rx=\".8\"/><rect x=\"5\" y=\"5\" width=\"3\" height=\"6\" rx=\".8\"/><rect x=\"10\" y=\"2.5\" width=\"3\" height=\"8.5\" rx=\".8\"/><rect x=\"15\" y=\"0\" width=\"3\" height=\"11\" rx=\".8\"/></svg><svg viewBox=\"0 0 26 12\"><rect x=\".5\" y=\".5\" width=\"22\" height=\"11\" rx=\"3.2\" fill=\"none\" stroke=\"currentColor\" opacity=\".5\"/><rect x=\"2\" y=\"2\" width=\"19\" height=\"8\" rx=\"2\"/></svg></i>"; const u = el("div", { class: "cs-ph-u" }); u.innerHTML = "<u>citizenm.design</u><s></s>"; sc.append(t, u); } w.append(sc, el("i", { class: "cs-ph-i", "aria-hidden": "true" })); tr.append(w); return im; }); st.append(tr); sec.append(st); if (calm) { sec.classList.add("calm"); return sec; } let q = false; const upd = () => { q = false; const r = sec.getBoundingClientRect(), span = r.height - innerHeight, p = Math.max(0, Math.min(1, span > 0 ? -r.top / span : 0)), run = tr.scrollWidth - st.clientWidth; tr.style.transform = "translate3d(" + (-Math.max(0, run) * p).toFixed(1) + "px,0,0)"; ims.forEach(im => { const over = im.offsetHeight - im.parentNode.clientHeight; im.style.transform = over > 2 ? "translate3d(0," + (-over * p).toFixed(1) + "px,0)" : ""; }); }; const kick = () => { if (!q) { q = true; requestAnimationFrame(upd); } }; addEventListener("scroll", kick, { passive: true }); addEventListener("resize", kick); ims.forEach(im => im.addEventListener("load", kick)); kick(); return sec; },
      cakes: (...ks) => { const sec = el("section", { class: "cs-sec cs-cakes" }); sec.style.setProperty("--n", ks.length); const io = !calm && "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: .3 }) : null; ks.forEach(([src, still, label]) => { const v = el("video", { src: App.img(src), poster: App.img(still), playsinline: true, loop: true, muted: true, preload: "metadata", width: 540, height: 540, "aria-label": label }); v.muted = true; if (calm) v.controls = true; else if (io) io.observe(v); sec.append(v); }); return sec; },
      vwide: (id, hash, label, ratio, crop) => { const s = el("section", { class: "cs-sec cs-vimeo cs-vwide" }), box = el("div", { class: "cs-vbox" }); if (ratio) { box.style.aspectRatio = ratio; box.style.width = "min(100%, 1100px)"; box.style.background = "transparent"; } if (crop) { /* the film has black bars baked into its picture: show only the picture, the player is made wider and the box cuts the bars off */ box.style.overflow = "hidden"; } if (!ratio && window.fetch) { fetch("https://vimeo.com/api/oembed.json?url=" + encodeURIComponent("https://vimeo.com/" + id + (hash ? "/" + hash : ""))).then(r => r.json()).then(j => { if (j && j.width && j.height) { box.style.aspectRatio = j.width + " / " + j.height; box.style.width = "min(100%, 1100px)"; box.style.background = "transparent"; } }).catch(() => {}); } const fr = vmFrame(id, hash, label); if (crop) { fr.style.cssText += ";position:absolute;top:0;left:50%;height:100%;width:" + crop * 100 + "%;transform:translateX(-50%)"; } box.append(fr); s.append(box); return s; },
      sdsnore: () => {
        const s = el("section", { class: "cs-snore" });
        const ICON = '<svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round"><path d="M2 5.5h3l4-3.5v12l-4-3.5H2z"/><path class="sn-w" d="M12 5.2c1.3 1.6 1.3 4 0 5.6M14.6 3.2c2.4 2.8 2.4 7.8 0 10.6"/></svg>';
        const b = el("button", { class: "sn-b", type: "button", "aria-pressed": "false" });
        b.innerHTML = ICON + '<span>Snoring off</span>';
        s.append(b);
        let ctx = null, out = null, timer = 0, guard = 0, next = 0, on = false;
        const CYCLE = 4.6;
        const snore = t => {
          const nb = snore.nb;
          const noise = () => { const n = ctx.createBufferSource(); n.buffer = nb; n.loop = true; return n; };
          const n1 = noise(), bp = ctx.createBiquadFilter(), g1 = ctx.createGain(), rat = ctx.createOscillator(), rg = ctx.createGain();
          bp.type = "bandpass"; bp.Q.value = 1.6; bp.frequency.setValueAtTime(320, t); bp.frequency.linearRampToValueAtTime(950, t + 1.05);
          g1.gain.setValueAtTime(0, t); g1.gain.linearRampToValueAtTime(.5, t + .95); g1.gain.linearRampToValueAtTime(0, t + 1.2);
          rat.type = "square"; rat.frequency.value = 24; rg.gain.value = .3;
          n1.connect(bp); bp.connect(g1); g1.connect(out); rat.connect(rg); rg.connect(g1.gain);
          [n1, rat].forEach(x => { x.start(t); x.stop(t + 1.3); });
          const t2 = t + 1.7, o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g2 = ctx.createGain(), trem = ctx.createOscillator(), tg = ctx.createGain();
          o.type = "sawtooth"; o.frequency.setValueAtTime(46, t2); o.frequency.linearRampToValueAtTime(64, t2 + 1.5);
          lp.type = "lowpass"; lp.frequency.value = 240;
          g2.gain.setValueAtTime(0, t2); g2.gain.linearRampToValueAtTime(.8, t2 + .25); g2.gain.linearRampToValueAtTime(.55, t2 + 1.2); g2.gain.linearRampToValueAtTime(0, t2 + 1.8);
          trem.type = "sine"; trem.frequency.value = 19; tg.gain.value = .35;
          o.connect(lp); lp.connect(g2); g2.connect(out); trem.connect(tg); tg.connect(g2.gain);
          const n2 = noise(), lp2 = ctx.createBiquadFilter(), g3 = ctx.createGain();
          lp2.type = "lowpass"; lp2.frequency.value = 600; g3.gain.setValueAtTime(0, t2); g3.gain.linearRampToValueAtTime(.22, t2 + .3); g3.gain.linearRampToValueAtTime(0, t2 + 1.8);
          n2.connect(lp2); lp2.connect(g3); g3.connect(out);
          [o, trem, n2].forEach(x => { x.start(t2); x.stop(t2 + 1.9); });
        };
        const stop = () => {
          if (!on) return;
          on = false; clearInterval(timer); clearInterval(guard);
          b.setAttribute("aria-pressed", "false"); b.querySelector("span").textContent = "Snoring off"; b.classList.remove("is-on");
          if (ctx) { const c = ctx, o = out; try { o.gain.cancelScheduledValues(c.currentTime); o.gain.setTargetAtTime(0, c.currentTime, .08); } catch (e) {} setTimeout(() => { try { c.close(); } catch (e) {} }, 500); ctx = null; out = null; }
        };
        const start = () => {
          const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
          ctx = new AC(); out = ctx.createGain(); out.gain.value = .16; out.connect(ctx.destination);
          const nb = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
          snore.nb = nb; on = true; next = ctx.currentTime + .15;
          const tick = () => { if (!ctx) return; while (next < ctx.currentTime + 7) { snore(next); next += CYCLE; } };
          tick(); timer = setInterval(tick, 1000);
          guard = setInterval(() => { if (!document.body.contains(b) || !/summer-of-dreams/.test(location.hash)) stop(); }, 400);
          b.setAttribute("aria-pressed", "true"); b.querySelector("span").textContent = "Snoring on"; b.classList.add("is-on");
          if (ctx.state === "suspended") ctx.resume();
        };
        b.addEventListener("click", () => (on ? stop() : start()));
        addEventListener("hashchange", () => { if (!/summer-of-dreams/.test(location.hash)) stop(); });
        addEventListener("pagehide", stop);
        document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
        return s;
      },
      sdlogo: () => { const s = el("section", { class: "cs-sec cs-sdlogo" }); s.innerHTML = "<svg viewBox=\"0 0 987.3 487.3\" role=\"img\" aria-label=\"Summer of Dreams\" fill=\"#000\"><circle cx=\"318.4\" cy=\"16.0\" r=\"12.0\"/><circle cx=\"389.0\" cy=\"16.2\" r=\"12.0\"/><circle cx=\"242.0\" cy=\"27.3\" r=\"12.0\"/><circle cx=\"465.5\" cy=\"26.4\" r=\"12.0\"/><circle cx=\"296.3\" cy=\"33.7\" r=\"12.0\"/><circle cx=\"411.4\" cy=\"33.6\" r=\"12.0\"/><circle cx=\"268.2\" cy=\"37.9\" r=\"12.0\"/><circle cx=\"439.4\" cy=\"37.4\" r=\"12.0\"/><circle cx=\"322.2\" cy=\"45.1\" r=\"12.0\"/><circle cx=\"385.8\" cy=\"45.8\" r=\"12.0\"/><circle cx=\"535.1\" cy=\"48.8\" r=\"12.0\"/><circle cx=\"246.8\" cy=\"56.4\" r=\"12.0\"/><circle cx=\"461.2\" cy=\"55.5\" r=\"12.0\"/><circle cx=\"560.7\" cy=\"60.9\" r=\"12.0\"/><circle cx=\"286.6\" cy=\"64.0\" r=\"12.0\"/><circle cx=\"421.9\" cy=\"63.8\" r=\"12.0\"/><circle cx=\"326.2\" cy=\"73.6\" r=\"12.0\"/><circle cx=\"382.4\" cy=\"74.1\" r=\"12.0\"/><circle cx=\"586.3\" cy=\"73.1\" r=\"12.0\"/><circle cx=\"522.9\" cy=\"75.4\" r=\"12.0\"/><circle cx=\"457.3\" cy=\"83.9\" r=\"12.0\"/><circle cx=\"251.4\" cy=\"84.7\" r=\"12.0\"/><circle cx=\"330.4\" cy=\"101.9\" r=\"12.0\"/><circle cx=\"510.4\" cy=\"101.5\" r=\"12.0\"/><circle cx=\"542.1\" cy=\"100.4\" r=\"12.0\"/><circle cx=\"378.5\" cy=\"102.7\" r=\"12.0\"/><circle cx=\"648.2\" cy=\"109.0\" r=\"12.0\"/><circle cx=\"255.8\" cy=\"113.2\" r=\"12.0\"/><circle cx=\"453.5\" cy=\"112.6\" r=\"12.0\"/><circle cx=\"498.2\" cy=\"127.1\" r=\"12.0\"/><circle cx=\"668.8\" cy=\"128.5\" r=\"12.0\"/><circle cx=\"52.2\" cy=\"131.0\" r=\"12.0\"/><circle cx=\"629.6\" cy=\"130.8\" r=\"12.0\"/><circle cx=\"523.8\" cy=\"139.2\" r=\"12.0\"/><circle cx=\"25.6\" cy=\"145.5\" r=\"12.0\"/><circle cx=\"549.4\" cy=\"151.4\" r=\"12.0\"/><circle cx=\"609.0\" cy=\"151.7\" r=\"12.0\"/><circle cx=\"680.0\" cy=\"154.5\" r=\"12.0\"/><circle cx=\"81.2\" cy=\"154.2\" r=\"12.0\"/><circle cx=\"636.6\" cy=\"158.2\" r=\"12.0\"/><circle cx=\"328.0\" cy=\"158.0\" r=\"9.9\"/><circle cx=\"386.4\" cy=\"157.9\" r=\"9.9\"/><circle cx=\"409.5\" cy=\"162.2\" r=\"9.9\"/><circle cx=\"432.8\" cy=\"162.1\" r=\"9.9\"/><circle cx=\"103.3\" cy=\"171.9\" r=\"12.0\"/><circle cx=\"59.8\" cy=\"172.7\" r=\"12.0\"/><circle cx=\"589.2\" cy=\"172.3\" r=\"12.0\"/><circle cx=\"659.9\" cy=\"174.4\" r=\"12.0\"/><circle cx=\"16.0\" cy=\"173.6\" r=\"12.0\"/><circle cx=\"389.8\" cy=\"181.1\" r=\"9.9\"/><circle cx=\"633.2\" cy=\"186.3\" r=\"12.0\"/><circle cx=\"38.2\" cy=\"191.2\" r=\"12.0\"/><circle cx=\"410.3\" cy=\"192.9\" r=\"9.9\"/><circle cx=\"93.2\" cy=\"199.4\" r=\"12.0\"/><circle cx=\"389.3\" cy=\"204.4\" r=\"9.9\"/><circle cx=\"629.5\" cy=\"214.4\" r=\"12.0\"/><circle cx=\"67.3\" cy=\"214.7\" r=\"12.0\"/><circle cx=\"328.0\" cy=\"227.5\" r=\"9.9\"/><circle cx=\"389.7\" cy=\"227.8\" r=\"9.9\"/><circle cx=\"926.0\" cy=\"251.8\" r=\"12.0\"/><circle cx=\"897.9\" cy=\"262.6\" r=\"12.0\"/><circle cx=\"951.8\" cy=\"278.5\" r=\"12.0\"/><circle cx=\"399.6\" cy=\"285.1\" r=\"12.0\"/><circle cx=\"884.6\" cy=\"289.4\" r=\"12.0\"/><circle cx=\"928.1\" cy=\"294.1\" r=\"12.0\"/><circle cx=\"971.3\" cy=\"299.1\" r=\"12.0\"/><circle cx=\"420.1\" cy=\"304.6\" r=\"12.0\"/><circle cx=\"380.3\" cy=\"306.6\" r=\"12.0\"/><circle cx=\"904.3\" cy=\"309.7\" r=\"12.0\"/><circle cx=\"835.6\" cy=\"316.9\" r=\"12.0\"/><circle cx=\"957.9\" cy=\"324.9\" r=\"12.0\"/><circle cx=\"360.5\" cy=\"327.5\" r=\"12.0\"/><circle cx=\"425.8\" cy=\"333.6\" r=\"12.0\"/><circle cx=\"930.2\" cy=\"336.7\" r=\"12.0\"/><circle cx=\"851.6\" cy=\"341.6\" r=\"12.0\"/><circle cx=\"823.3\" cy=\"342.4\" r=\"12.0\"/><circle cx=\"340.0\" cy=\"347.9\" r=\"12.0\"/><circle cx=\"476.8\" cy=\"348.9\" r=\"12.0\"/><circle cx=\"799.8\" cy=\"358.3\" r=\"12.0\"/><circle cx=\"416.5\" cy=\"360.3\" r=\"12.0\"/><circle cx=\"503.5\" cy=\"358.4\" r=\"12.0\"/><circle cx=\"771.5\" cy=\"360.1\" r=\"12.0\"/><circle cx=\"867.5\" cy=\"365.5\" r=\"12.0\"/><circle cx=\"360.7\" cy=\"367.2\" r=\"12.0\"/><circle cx=\"390.1\" cy=\"370.7\" r=\"12.0\"/><circle cx=\"827.6\" cy=\"373.9\" r=\"12.0\"/><circle cx=\"703.6\" cy=\"375.5\" r=\"12.0\"/><circle cx=\"468.8\" cy=\"376.5\" r=\"12.0\"/><circle cx=\"524.5\" cy=\"377.3\" r=\"12.0\"/><circle cx=\"578.9\" cy=\"382.9\" r=\"12.0\"/><circle cx=\"607.2\" cy=\"383.8\" r=\"12.0\"/><circle cx=\"788.6\" cy=\"384.3\" r=\"12.0\"/><circle cx=\"635.5\" cy=\"384.8\" r=\"12.0\"/><circle cx=\"883.6\" cy=\"389.4\" r=\"12.0\"/><circle cx=\"486.6\" cy=\"398.6\" r=\"12.0\"/><circle cx=\"514.4\" cy=\"403.8\" r=\"12.0\"/><circle cx=\"724.0\" cy=\"400.2\" r=\"12.0\"/><circle cx=\"458.8\" cy=\"404.0\" r=\"12.0\"/><circle cx=\"696.5\" cy=\"406.9\" r=\"12.0\"/><circle cx=\"805.0\" cy=\"407.8\" r=\"12.0\"/><circle cx=\"578.2\" cy=\"412.1\" r=\"12.0\"/><circle cx=\"741.0\" cy=\"426.0\" r=\"12.0\"/><circle cx=\"495.1\" cy=\"425.6\" r=\"12.0\"/><circle cx=\"605.7\" cy=\"427.5\" r=\"12.0\"/><circle cx=\"449.2\" cy=\"431.1\" r=\"12.0\"/><circle cx=\"821.2\" cy=\"431.7\" r=\"12.0\"/><circle cx=\"693.1\" cy=\"437.6\" r=\"12.0\"/><circle cx=\"577.1\" cy=\"440.9\" r=\"12.0\"/><circle cx=\"720.5\" cy=\"445.9\" r=\"12.0\"/><circle cx=\"503.3\" cy=\"452.7\" r=\"12.0\"/><circle cx=\"759.7\" cy=\"451.4\" r=\"12.0\"/><circle cx=\"576.1\" cy=\"469.5\" r=\"12.0\"/><circle cx=\"687.9\" cy=\"468.6\" r=\"12.0\"/><circle cx=\"604.4\" cy=\"470.4\" r=\"12.0\"/><circle cx=\"632.7\" cy=\"471.3\" r=\"12.0\"/><circle cx=\"182.2\" cy=\"66.7\" r=\"12.0\"/><circle cx=\"211.9\" cy=\"114.1\" r=\"12.0\"/><circle cx=\"169.2\" cy=\"41.6\" r=\"12.0\"/><circle cx=\"193.0\" cy=\"92.9\" r=\"12.0\"/><circle cx=\"123.7\" cy=\"95.8\" r=\"12.0\"/><circle cx=\"142.0\" cy=\"149.2\" r=\"12.0\"/><circle cx=\"109.8\" cy=\"71.1\" r=\"12.0\"/><circle cx=\"135.0\" cy=\"121.8\" r=\"12.0\"/><circle cx=\"195.5\" cy=\"137.2\" r=\"12.0\"/><circle cx=\"170.3\" cy=\"150.2\" r=\"12.0\"/><circle cx=\"299.6\" cy=\"192.7\" r=\"9.9\"/><circle cx=\"308.7\" cy=\"171.2\" r=\"9.9\"/><circle cx=\"308.8\" cy=\"214.2\" r=\"9.9\"/><circle cx=\"357.4\" cy=\"192.7\" r=\"9.9\"/><circle cx=\"346.8\" cy=\"171.9\" r=\"9.9\"/><circle cx=\"346.7\" cy=\"213.5\" r=\"9.9\"/></svg>"; return s; },
      vpair: (poster, id, hash, label) => { const f = vmFrame(id, hash, label); return el("section", { class: "cs-sec cs-pair cs-mpair cs-vimeo" }, asset(poster), el("div", { class: "cs-vbox" }, f)); },
      vimeo3: (label, ...ids) => { const s = el("section", { class: "cs-sec cs-vimeo cs-vimeo2 cs-vimeo3" }); ids.forEach(id => { const box = el("div", { class: "cs-vbox" }); box.append(vmFrame(id, "", label)); s.append(box); }); return s; },
      vimeo2: (a, ha, b, hb, label) => { const s = el("section", { class: "cs-sec cs-vimeo cs-vimeo2" }); [[a, ha], [b, hb]].forEach(([id, hs]) => { const box = el("div", { class: "cs-vbox" }); box.append(vmFrame(id, hs, label)); s.append(box); }); return s; },
      vimeo: (id, hash, label) => { const s = el("section", { class: "cs-sec cs-vimeo" }); const box = el("div", { class: "cs-vbox" }); const f = vmFrame(id, hash, label); box.append(f); s.append(box); return s; },
      mpair: (poster, src, still, label, pos) => { const v = el("video", { src: App.img(src), poster: App.img(still), playsinline: true, loop: true, muted: true, preload: "metadata", "aria-label": label }); v.muted = true; v.style.objectPosition = pos || "50% 50%"; const box = el("div", { class: "cs-mbox" }, v); const sec = el("section", { class: "cs-sec cs-pair cs-mpair" }, asset(poster), box); if (calm || !("IntersectionObserver" in window)) { v.controls = true; return sec; } const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .35 }); requestAnimationFrame(() => io.observe(v)); return sec; },
      film1: (src, still, label) => { const v = el("video", { src: App.img(src), poster: App.img(still), playsinline: true, loop: true, muted: true, preload: "metadata", width: 1600, height: 900, "aria-label": label }); v.muted = true; const sec = el("section", { class: "cs-sec cs-film1" }, v); if (calm || !("IntersectionObserver" in window)) { v.controls = true; return sec; } const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }), { threshold: .35 }); requestAnimationFrame(() => io.observe(v)); return sec; },
      loop: (src, still) => { const v = el("video", { src: App.img(src), poster: App.img(still), playsinline: true, loop: true, muted: true, autoplay: !calm, preload: "auto", width: 1280, height: 720, "aria-label": "Wir bringen Artenvielfalt in die Stadt, animation" }); v.muted = true; if (calm) v.controls = true; else v.play().catch(() => {}); return el("section", { class: "cs-sec cs-loop" }, v); },
      bee: () => { const sec = el("section", { class: "cs-sec cs-bee", "aria-hidden": "true" }); if (calm) return sec; const img = el("img", { class: "gz-bee", src: "images/more-green-less-heat/gz-bee.png", alt: "", width: 200, height: 192, draggable: false }); sec.append(img); let x = -80, y = innerHeight * .3, vx = 150, vy = 20, tx = innerWidth * .6, ty = innerHeight * .4, last = performance.now(), next = 0, face = 1, spin = 0, spinning = 0, sy = scrollY, mx = 0, my = 0, mt = -1e9, seen = false, frames = 0; const size = () => innerWidth < 700 ? 38 : 54; const move = e => { mx = e.clientX; my = e.clientY; mt = performance.now(); }; addEventListener("pointermove", move, { passive: true }); img.addEventListener("pointerdown", () => { spinning = 1; vy -= 160; }); const tick = now => { if (sec.isConnected) seen = true; else if (seen || ++frames > 240) { removeEventListener("pointermove", move); return; } requestAnimationFrame(tick); if (!seen) return; const dt = Math.min((now - last) / 1000, .05); last = now; const W = innerWidth, H = innerHeight, sz = size(); const d = Math.hypot(tx - x, ty - y); if (now > next || d < 28) { if (now - mt < 3500) { tx = mx + (Math.random() - .5) * 180; ty = my + (Math.random() - .5) * 140; } else { tx = 60 + Math.random() * (W - 120); ty = 90 + Math.random() * (H - 160); } next = now + 1800 + Math.random() * 2200; } const dist = Math.max(d, 1), speed = Math.min(270, 70 + dist * 1.5); const wob = Math.sin(now / 240) * 70; const dx = (tx - x) / dist, dy = (ty - y) / dist; const k = Math.min(1, dt * 2.2); vx += (dx * speed - dy * wob - vx) * k; vy += (dy * speed + dx * wob - vy) * k; x += vx * dt; y += vy * dt; const ds = scrollY - sy; sy = scrollY; y -= Math.max(-80, Math.min(80, ds)) * .55; x = Math.max(-sz, Math.min(W, x)); y = Math.max(sz * .5, Math.min(H - sz, y)); if (Math.abs(vx) > 25) face += ((vx > 0 ? 1 : -1) - face) * Math.min(1, dt * 9); if (spinning) { spin += dt / .75; if (spin >= 1) { spin = 0; spinning = 0; } } const tilt = Math.max(-18, Math.min(18, vy / 12)) * Math.sign(face || 1) + spin * 360 * Math.sign(face || 1); const flutter = 1 + Math.sin(now / 28) * .045; img.style.width = sz + "px"; img.style.transform = "translate(" + (x - sz / 2).toFixed(1) + "px," + (y - sz / 2).toFixed(1) + "px) rotate(" + tilt.toFixed(1) + "deg) scale(" + face.toFixed(2) + "," + flutter.toFixed(3) + ")"; }; requestAnimationFrame(tick); return sec; },
      films: (...ks) => { const sec = el("section", { class: "cs-sec cs-pair gz-pv" }); const io = !calm && "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: .35 }) : null; ks.forEach(k => { const v = el("video", { src: App.img("gz-film-" + k + ".mp4"), poster: App.img("gz-film-" + k + "-poster.jpg"), playsinline: true, loop: true, muted: true, preload: "metadata", width: 540, height: 960, "aria-label": k === "klima" ? "Stadtklima, animation" : "Hitzeminderung, animation" }); v.muted = true; if (io) io.observe(v); else v.controls = true; sec.append(el("figure", { class: "cs-film" }, v)); }); return sec; },
      typo: () => { const words = ["Artenvielfalt", "mehr Grün", "Abkühlung"]; const sec = el("section", { class: "cs-sec gz-typo", "aria-label": "Wir bringen Artenvielfalt, mehr Grün, Abkühlung in die Stadt." }); const band = el("span", { class: "gz-band", "aria-hidden": "true" }, words.concat(words[0]).map(w => el("span", {}, w))); sec.append(el("div", { class: "gz-tl", "aria-hidden": "true" }, el("span", {}, "Wir bringen"), el("span", { class: "gz-mid" }, band), el("span", {}, "in die Stadt."))); if (calm) { band.style.transform = "none"; return sec; } let i = 0, timer = 0; const step = () => { if (!sec.isConnected) return; if (sec.getBoundingClientRect().bottom > 0 && sec.getBoundingClientRect().top < innerHeight) { i++; band.style.transition = "transform .9s cubic-bezier(.65,0,.35,1)"; band.style.transform = "translateY(" + (-i * 100 / 4) + "%)"; if (i === 3) setTimeout(() => { band.style.transition = "none"; band.style.transform = "translateY(0)"; i = 0; }, 950); } timer = setTimeout(step, 2400); }; timer = setTimeout(step, 1600); return sec; },
      kbwpat: () => {
        const C = { blue: "#1d4a9c", red: "#e2452f", yellow: "#f6e56c", pink: "#f4a0a6", aqua: "#6fc6d8", navy: "#2b2564" };
        const sec = el("section", { class: "cs-sec cs-pat", "aria-hidden": "true" });
        const mk = (h, P, n, dir, draw, cls) => { let g = ""; const ks = Math.ceil(1200 / P) + 4; for (let k = -2; k < ks; k++) g += draw(k * P, k * P / 1200); return `<svg class="pt-b ${cls || ""}" viewBox="0 0 1200 ${h}" preserveAspectRatio="none" style="--n:${n};--dir:${dir};height:auto;aspect-ratio:1200/${h}"><g class="pt-g" style="--P:${P};--d:${dir}">${g}</g></svg>`; };
        const stripes = () => { const cols = [C.blue, C.yellow, C.blue, C.yellow, C.blue, C.yellow, C.blue]; return `<svg class="pt-b pt-s" viewBox="0 0 1200 70" preserveAspectRatio="none" style="--n:0;aspect-ratio:1200/70;height:auto">${cols.map((c, i) => `<rect class="pt-l" style="--i:${i}" x="0" y="${i * 10}" width="1200" height="8" fill="${c}"/>`).join("")}</svg>`; };
        const circles = mk(100, 100, 1, 1, (x, i) => `<circle class="pt-c" style="--i:${Math.max(0, i).toFixed(3)}" cx="${x + 50}" cy="50" r="30" fill="${C.pink}"/>`, "pt-bg-blue");
        const tris = mk(130, 120, 2, -1, (x, i) => `<polygon class="pt-t" style="--i:${Math.max(0, i).toFixed(3)}" points="${x},110 ${x + 120},110 ${x + 60},10" fill="${C.navy}"/>`, "pt-bg-yellow");
        const blocks = mk(70, 200, 3, 1, (x) => `<rect x="${x}" y="0" width="100" height="70" fill="${C.yellow}"/><rect x="${x + 100}" y="0" width="100" height="70" fill="${C.aqua}"/>`, "");
        const ry = mk(80, 200, 4, -1, (x) => `<rect x="${x}" y="0" width="100" height="80" fill="${C.red}"/><rect x="${x + 100}" y="0" width="100" height="80" fill="${C.yellow}"/>`, "");
        const dots = mk(100, 100, 5, 1, (x, i) => `<circle class="pt-c" style="--i:${Math.max(0, i).toFixed(3)}" cx="${x + 50}" cy="50" r="30" fill="${C.pink}"/>`, "pt-bg-blue");
        sec.innerHTML = stripes() + ry + circles + tris + blocks + stripes() + dots;
        if (calm) { sec.classList.add("calm"); sec.style.setProperty("--q", "1"); return sec; }
        let busy = false, seen = false, n = 0;
        const upd = () => { busy = false; if (!sec.isConnected) { if (seen || ++n > 240) { removeEventListener("scroll", req, true); removeEventListener("resize", req); } else req(); return; } seen = true; const r = sec.getBoundingClientRect(), vh = innerHeight; const q = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height))); sec.style.setProperty("--q", q.toFixed(4)); };
        const req = () => { if (!busy) { busy = true; requestAnimationFrame(upd); } };
        addEventListener("scroll", req, { passive: true, capture: true }); addEventListener("resize", req); req();
        return sec;
      },
      kframe: k => {
        const sec = el("section", { class: "cs-sec cs-kf" });
        const box = el("div", { class: "kf" });
        const inner = el("div", { class: "kf-in" }, asset(k));
        const ns = "http://www.w3.org/2000/svg", id = "kfm" + Math.random().toString(36).slice(2, 7);
        const svg = document.createElementNS(ns, "svg"); svg.setAttribute("class", "kf-svg"); svg.setAttribute("viewBox", "0 0 1200 627"); svg.setAttribute("aria-hidden", "true");
        const X0 = 4, Y0 = 4, X1 = 1196, Y1 = 623, nW = 94, nH = 49; let dots = "";
        const dot = (x, y) => { dots += `<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="2.4" fill="#2b2564"/>`; };
        for (let i = 0; i < nW; i++) dot(X0 + (X1 - X0) * i / nW, Y0);
        for (let i = 0; i < nH; i++) dot(X1, Y0 + (Y1 - Y0) * i / nH);
        for (let i = 0; i < nW; i++) dot(X1 - (X1 - X0) * i / nW, Y1);
        for (let i = 0; i < nH; i++) dot(X0, Y1 - (Y1 - Y0) * i / nH);
        svg.innerHTML = `<defs><mask id="${id}"><rect class="kf-m" x="4" y="4" width="1192" height="619" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="square" pathLength="1"/></mask></defs><rect class="kf-a" x="4" y="4" width="1192" height="619" fill="none" stroke="#6fc6d8" stroke-width="8" pathLength="1"/><g class="kf-d" mask="url(#${id})">${dots}</g>`;
        box.append(inner, svg); sec.append(box);
        if (calm) { sec.classList.add("calm"); return sec; }
        let busy = false, seen = false, n = 0;
        const upd = () => { busy = false; if (!sec.isConnected) { if (seen || ++n > 240) { removeEventListener("scroll", req, true); removeEventListener("resize", req); } else req(); return; } seen = true; const r = sec.getBoundingClientRect(), vh = innerHeight; const q = Math.max(0, Math.min(1, (vh * .95 - r.top) / (vh * 1.1))); sec.style.setProperty("--q", q.toFixed(4)); };
        const req = () => { if (!busy) { busy = true; requestAnimationFrame(upd); } };
        addEventListener("scroll", req, { passive: true, capture: true }); addEventListener("resize", req); req();
        return sec;
      },
      plans: (...ks) => { const sec = el("section", { class: "cs-sec gz-plans" }); const rows = ks.map((k, ix) => { const row = el("div", { class: "gz-row", role: "img", "aria-label": "Technical drawing of the stand" }, asset(k)); sec.append(row); return row; }); if (calm) return sec; const load = new Promise(res => { if (window.GZPLANS) return res(); const sc = document.createElement("script"); sc.src = "js/gz-plans.js"; sc.onload = res; sc.onerror = res; document.head.append(sc); }); load.then(() => { if (!window.GZPLANS) return; rows.forEach((row, ix) => { const d = window.GZPLANS[ix + 1]; if (!d) return; const keep = row.firstChild; const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("viewBox", d.vb); svg.setAttribute("class", "gz-svg"); svg.setAttribute("aria-hidden", "true"); svg.innerHTML = d.html; row.classList.add("drawn"); row.append(svg); const ls = [...svg.querySelectorAll(".gz-k line,.gz-k path")]; ls.forEach((l, j) => l.style.setProperty("--i", (j / Math.max(1, ls.length - 1)).toFixed(3))); const ms = [...svg.querySelectorAll(".gz-m line")]; ms.forEach((l, j) => l.style.setProperty("--i", (j / Math.max(1, ms.length - 1)).toFixed(3))); keep.classList.add("gz-still"); }); }); let busy = false, seen = false, n = 0; const upd = () => { busy = false; if (!sec.isConnected) { if (seen || ++n > 240) { removeEventListener("scroll", req); removeEventListener("resize", req); } else req(); return; } seen = true; const vh = innerHeight; rows.forEach(r => { const t = r.getBoundingClientRect().top; const p = Math.max(0, Math.min(1, (vh * .9 - t) / (vh * .6))); r.style.setProperty("--p", p.toFixed(3)); }); }; const req = () => { if (!busy) { busy = true; requestAnimationFrame(upd); } }; addEventListener("scroll", req, { passive: true, capture: true }); addEventListener("resize", req); req(); return sec; },
      text: i => textBlock(i),
      svarch: kind => {
        const sec = el("section", { class: "cs-sec sv-art sv-" + kind });
        const P = WMSVG.match(/<path d="[^"]+"\/>/g).join("");
        const k = { sx: 1.128, tx: 68, ty: 72 };
        const word = '<g class="sv-wd" transform="translate(' + k.tx + ' ' + k.ty + ') scale(' + k.sx + ')" fill="#000">' + P + '</g>';
        const arches = [0, 1, 2].map(i => '<g class="sv-ar sv-a" style="--i:' + i + '"><path fill="#ff5f13" d="M' + (i * 640 - (i ? 2 : 0)) + ' 1080V708A325.3 325.3 0 0 1 ' + (i * 640 + 320) + ' 383A325.3 325.3 0 0 1 ' + (i * 640 + 640 + (i < 2 ? 2 : 0)) + ' 708V1080Z"/></g>').join("");
        const wave = '<g class="sv-ar sv-w" style="--i:0"><path fill="#9880ff" d="M-40 1080V643.6A2018 2018 0 0 1 960 400A2018 2018 0 0 1 1960 643.6V1080Z"/></g>';
        sec.innerHTML = '<div class="sv-pin"><svg viewBox="0 0 1920 1080" role="img" aria-label="stormvloed"><rect width="1920" height="1080" fill="#fff"/>' + word + wave + arches + '</svg></div>';
        if (calm) { sec.style.setProperty("--q", "1"); sec.style.setProperty("--b", "1"); return sec; }
        sec.style.setProperty("--q", "0"); sec.style.setProperty("--b", "0");
        let busy = false, seen = false, n = 0;
        const upd = () => { busy = false; if (!sec.isConnected) { if (seen || ++n > 240) { removeEventListener("scroll", req, true); removeEventListener("resize", req); } else req(); return; } seen = true; const r = sec.getBoundingClientRect(), vh = innerHeight, p = (vh * .25 - r.top) / Math.max(1, r.height - vh + vh * .25); sec.style.setProperty("--q", Math.max(0, Math.min(1, p / .4)).toFixed(4)); sec.style.setProperty("--b", Math.max(0, Math.min(1, (p - .5) / .4)).toFixed(4)); };
        const req = () => { if (!busy) { busy = true; requestAnimationFrame(upd); } };
        addEventListener("scroll", req, { passive: true, capture: true }); addEventListener("resize", req); req();
        return sec;
      },
      svdot: () => {
        const sec = el("span", { class: "sv-dotanchor", "aria-hidden": "true" });
        if (calm || !matchMedia("(pointer:fine)").matches) return sec;
        const d = el("i", { class: "sv-dot", "aria-hidden": "true" }); document.body.append(d);
        let tx = -50, ty = -50, x = -50, y = -50, big = false, raf = 0, on = false;
        const move = e => { tx = e.clientX; ty = e.clientY; if (!on) { on = true; x = tx; y = ty; d.classList.add("on"); } const t = e.target && e.target.closest ? e.target.closest("a,button") : null; if (!!t !== big) { big = !!t; d.classList.toggle("big", big); } };
        const tick = () => { x += (tx - x) * .18; y += (ty - y) * .18; d.style.transform = "translate(" + x + "px," + y + "px) translate(-50%,-50%)"; if (!sec.isConnected && document.body.contains(d)) { removeEventListener("pointermove", move); d.remove(); return; } raf = requestAnimationFrame(tick); };
        addEventListener("pointermove", move, { passive: true }); raf = requestAnimationFrame(tick);
        document.addEventListener("pointerleave", () => d.classList.remove("on")); 
        return sec;
      },
      wm: () => {
        const sec = el("section", { class: "cs-sec cs-wm" }); sec.innerHTML = '<div class="wm-pin"><div class="wm-zone">' + WMSVG + ["gt 0", "gb 1", "gl 0", "gr 1", "ft 2", "fb 3", "fl 2", "fr 3"].map(s => { const [c, k] = s.split(" "); return '<i class="wm-g wm-' + c + '" style="--k:' + k + '"></i>'; }).join("") + '</div></div>';
        if (calm) { sec.style.setProperty("--q", "1"); sec.style.setProperty("--l", "1"); return sec; }
        let busy = false, seen = false, n = 0;
        const upd = () => { busy = false; if (!sec.isConnected) { if (seen || ++n > 240) { removeEventListener("scroll", req, true); removeEventListener("resize", req); } else req(); return; } seen = true; const r = sec.getBoundingClientRect(), vh = innerHeight, p = (vh * .25 - r.top) / Math.max(1, r.height - vh + vh * .25); sec.style.setProperty("--q", Math.max(0, Math.min(1, p / .55)).toFixed(4)); sec.style.setProperty("--l", Math.max(0, Math.min(1, (p - .55) / .35)).toFixed(4)); };
        const req = () => { if (!busy) { busy = true; requestAnimationFrame(upd); } };
        addEventListener("scroll", req, { passive: true, capture: true }); addEventListener("resize", req); req();
        return sec;
      },
      live: (label, url) => el("section", { class: "cs-sec cs-live" }, el("a", { href: url, target: "_blank", rel: "noopener" }, el("span", { class: "cs-live-h" }, ...String(label).replace(/ (live website)$/, "\n$1").split("\n").flatMap((t, i) => i ? [el("br"), t] : [t])))),
      full: k => el("section", { class: "cs-sec" }, asset(k, "cs-full")),
      bleed: k => el("section", { class: "cs-sec cs-bleed" }, asset(k, "cs-full")),
      pair: (a, b, c) => el("section", { class: "cs-sec cs-pair" + (c ? " " + c : "") }, asset(a), asset(b)),
      trio: (a, b, c) => el("section", { class: "cs-sec cs-trio" }, asset(a), asset(b), asset(c)),
      flip: (back, front) => { const bk = real(back); bk.classList.add("cs-bface"); bk.setAttribute("aria-hidden", "true"); const fr = asset(front, "cs-fface"); return el("section", { class: "cs-sec cs-flip" }, el("div", { class: "cs-fbox" }, bk, fr)); },
      series: () => { const D = [["fc-cheese", "Edamberg", "25.9 cm"], ["fc-bitter-front", "Bitterh\u00fcgel", "5.1 cm", "fc-bitter-back"], ["fc-visgrat-front", "Visgrat", "24.3 cm", "fc-visgrat-back"], ["fc-hagel-front", "Hagelhubbel", "20.2 cm", "fc-hagel-back"], ["fc-stamppot", "Stamphorn", "19.5 cm"], ["fc-stroop", "Stroopalp", "18.4 cm"]]; return el("section", { class: "cs-sec cs-series" }, el("h2", {}, "The series"), el("div", { class: "cs-sgrid" }, ...D.map(([k, n, h, b]) => { const [f, w, ht] = F[k]; const front = el("img", { class: "fr", src: App.img(f), alt: n, width: w, height: ht, loading: "lazy", decoding: "async" }); const card = el("div", { class: "cs-scard" + (b ? " flips" : "") }, front); if (b) { const [bf, bw, bh] = F[b]; card.appendChild(el("img", { class: "bk", src: App.img(bf), alt: n + " (back)", width: bw, height: bh, loading: "lazy", decoding: "async" })); card.setAttribute("tabindex", "0"); card.addEventListener("click", () => card.classList.toggle("on")); } return el("figure", {}, card, el("figcaption", {}, n + " (" + h + ")")); }))); },
      peaks: (...ks) => { const RC = { "fc-cheese": ["Edamberg", "25.9 cm"], "fc-herring": ["Visgrat", "24.3 cm"], "fc-hagel": ["Hagelhubbel", "20.2 cm"], "fc-bitter": ["Bitterh\u00fcgel", "5.1 cm"], "fc-stamppot": ["Stamphorn", "19.5 cm"], "fc-stroop": ["Stroopalp", "18.4 cm"] }; return el("div", { class: "cs-pk" }, ...ks.map((k, n) => { const [f, w, h] = F[k], c = RC[k] || [k]; const fig = el("figure", { class: "cs-pkf " + (n % 2 ? "r" : "l") }, el("img", { src: App.img(f), alt: c[0], width: w, height: h, loading: "lazy", decoding: "async" })); fig.style.setProperty("--a", (n % 2 ? 1.8 : -2.2) + "deg"); return el("section", { class: "cs-sec cs-pks" }, el("h2", { class: "cs-pkb" }, el("span", {}, c[0]), c[1] ? el("small", {}, c[1]) : null), fig); })); },
      reel: (...ks) => { const RC = { "fc-cheese": ["Edamberg", "25.9 cm"], "fc-herring": ["Visgrat", "24.3 cm"], "fc-hagel": ["Hagelhubbel", "20.2 cm"], "fc-bitter": ["Bitterh\u00fcgel", "5.1 cm"], "fc-stamppot": ["Stamppot"], "fc-stroop": ["Stroopwafels"] }; const LST = [["Edamberg", "25.9 cm", "fc-cheese"], ["Bitterh\u00fcgel", "5.1 cm", "fc-bitter"], ["Visgrat", "24.3 cm", "fc-herring"], ["Hagelhubbel", "20.2 cm", "fc-hagel"]]; const lst = on => el("ul", { class: "cs-rlist", "aria-label": "Peaks" }, ...LST.map(([n, h, k]) => el("li", { "data-k": k, class: k === on ? "on" : "" }, n + " (" + h + ")"))); return el("section", { class: "cs-sec cs-reel", style: "--n:" + ks.length }, el("div", { class: "cs-rbox" }, lst(ks[0]), ...ks.map((k, n) => { const [f, w, h] = F[k], c = RC[k] || [k]; const fig = el("figure", { class: "cs-rimg", "data-k": k }, el("img", { src: App.img(f), alt: c[0], width: w, height: h, loading: "lazy", decoding: "async" }), el("figcaption", {}, el("span", {}, "Greetings from a flat country"), el("b", {}, c[1] ? c[0] + " (" + c[1] + ")" : c[0]))); fig.style.setProperty("--a", (((n * 53) % 17) - 8) * .9 + "deg"); return fig; }))); },
      hand: () => { const sec = el("section", { class: "cs-sec cs-hand" }); sec.innerHTML = '<svg class="cs-hw" viewBox="-4 -4 198 76" role="img" aria-label="Greetings from a flat country" fill="none" stroke="#000" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + "<path d=\"M0,22 L2,21 6,17 9,12 10,9 11,5 11,2 10,1 9,1 8,2 7,4 7,7 8,9 10,10 14,10 17,9 18,8 19,6 19,12 18,17 17,19 15,21 12,22 8,22 5,21 3,19 2,17 2,15\" pathLength=\"1\" style=\"--i:0\"/><path d=\"M15,17 L17,14 18,12 18,14 21,14 22,15 22,17 21,20 21,21 22,22 23,22 25,21 26,20 28,17\" pathLength=\"1\" style=\"--i:1\"/><path d=\"M27,20 L29,19 30,18 31,16 31,14 30,13 29,13 27,14 26,16 26,19 27,21 29,22 31,22 33,21 34,20 36,17\" pathLength=\"1\" style=\"--i:2\"/><path d=\"M36,20 L38,19 39,18 40,16 40,14 39,13 38,13 36,14 35,16 35,19 36,21 38,22 40,22 42,21 43,20 45,17\" pathLength=\"1\" style=\"--i:3\"/><path d=\"M44,17 L46,14 48,10\" pathLength=\"1\" style=\"--i:4\"/><path d=\"M51,1 L45,19 45,21 46,22 48,22 50,21 51,20 53,17\" pathLength=\"1\" style=\"--i:4\"/><path d=\"M45,9 L52,9\" pathLength=\"1\" style=\"--i:4\"/><path d=\"M56,8 L56,9 57,9 57,8 56,8\" pathLength=\"1\" style=\"--i:5\"/><path d=\"M53,17 L55,13 53,19 53,21 54,22 55,22 57,21 58,20 60,17\" pathLength=\"1\" style=\"--i:5\"/><path d=\"M61,17 L63,14 65,13 66,14 66,15 65,19 64,22\" pathLength=\"1\" style=\"--i:6\"/><path d=\"M65,19 L66,17 68,14 70,13 72,13 73,14 73,16 72,19 72,21 73,22 74,22 76,21 77,20 79,17\" pathLength=\"1\" style=\"--i:6\"/><path d=\"M83,16 L82,14 80,13 78,13 76,14 75,15 74,17 74,19 75,21 77,22 79,22 81,21 82,20\" pathLength=\"1\" style=\"--i:7\"/><path d=\"M84,13 L82,20 78,31 77,33 75,34 74,33 74,31 75,28 78,25 81,23 83,22 86,20 89,17\" pathLength=\"1\" style=\"--i:7\"/><path d=\"M86,17 L88,14 89,12 89,14 91,17 92,19 92,21 90,22\" pathLength=\"1\" style=\"--i:8\"/><path d=\"M86,21 L88,22 92,22 94,21 95,20 97,17\" pathLength=\"1\" style=\"--i:8\"/><path d=\"M114,17 L118,12 120,9 121,7 122,4 122,2 121,1 119,2 118,4 116,12 113,21 110,28 109,31 109,33 110,34 112,33 113,30 114,21 115,22 117,22 119,21 120,20 122,17\" pathLength=\"1\" style=\"--i:9\"/><path d=\"M122,17 L124,14 125,12 125,14 128,14 129,15 129,17 128,20 128,21 129,22 130,22 132,21 133,20 135,17\" pathLength=\"1\" style=\"--i:10\"/><path d=\"M139,13 L137,13 135,14 134,15 133,17 133,19 134,21 136,22 138,22 140,21 141,20 142,18 142,16 141,14 139,13 138,14 138,16 139,18 141,19 144,19 146,18 147,17\" pathLength=\"1\" style=\"--i:11\"/><path d=\"M144,17 L146,14 148,13 149,14 149,15 148,19 147,22\" pathLength=\"1\" style=\"--i:12\"/><path d=\"M148,19 L149,17 151,14 153,13 155,13 156,14 156,15 155,19 154,22\" pathLength=\"1\" style=\"--i:12\"/><path d=\"M155,19 L156,17 158,14 160,13 162,13 163,14 163,16 162,19 162,21 163,22 164,22 166,21 167,20 169,17\" pathLength=\"1\" style=\"--i:12\"/><path d=\"M186,16 L185,14 183,13 181,13 179,14 178,15 177,17 177,19 178,21 180,22 182,22 184,21 185,19 187,13 186,18 186,21 187,22 188,22 190,21 191,20 193,17\" pathLength=\"1\" style=\"--i:13\"/><path d=\"M0,51 L4,46 6,43 7,41 8,38 8,36 7,35 5,36 4,38 2,46 -1,55 -4,62 -5,65 -5,67 -4,68 -2,67 -1,64 0,55 1,56 3,56 5,55 6,54 8,51\" pathLength=\"1\" style=\"--i:14\"/><path d=\"M8,51 L10,48 13,43 14,41 15,38 15,36 14,35 12,36 11,38 10,42 9,49 9,55 10,56 11,56 13,55 14,54 16,51\" pathLength=\"1\" style=\"--i:15\"/><path d=\"M25,50 L24,48 22,47 20,47 18,48 17,49 16,51 16,53 17,55 19,56 21,56 23,55 24,53 26,47 25,52 25,55 26,56 27,56 29,55 30,54 32,51\" pathLength=\"1\" style=\"--i:16\"/><path d=\"M29,51 L31,48 33,44\" pathLength=\"1\" style=\"--i:17\"/><path d=\"M36,35 L30,53 30,55 31,56 33,56 35,55 36,54 38,51\" pathLength=\"1\" style=\"--i:17\"/><path d=\"M30,43 L37,43\" pathLength=\"1\" style=\"--i:17\"/><path d=\"M63,49 L63,48 62,47 60,47 58,48 57,49 56,51 56,53 57,55 59,56 62,56 65,54 67,51\" pathLength=\"1\" style=\"--i:18\"/><path d=\"M71,47 L69,47 67,48 66,49 65,51 65,53 66,55 68,56 70,56 72,55 73,54 74,52 74,50 73,48 71,47 70,48 70,50 71,52 73,53 76,53 78,52 79,51\" pathLength=\"1\" style=\"--i:19\"/><path d=\"M76,51 L78,47 76,53 76,55 77,56 79,56 81,55 83,53 85,50\" pathLength=\"1\" style=\"--i:20\"/><path d=\"M86,47 L84,53 84,55 85,56 86,56 88,55 89,54 91,51\" pathLength=\"1\" style=\"--i:20\"/><path d=\"M88,51 L90,48 92,47 93,48 93,49 92,53 91,56\" pathLength=\"1\" style=\"--i:21\"/><path d=\"M92,53 L93,51 95,48 97,47 99,47 100,48 100,50 99,53 99,55 100,56 101,56 103,55 104,54 106,51\" pathLength=\"1\" style=\"--i:21\"/><path d=\"M101,51 L103,48 105,44\" pathLength=\"1\" style=\"--i:22\"/><path d=\"M108,35 L102,53 102,55 103,56 105,56 107,55 108,54 110,51\" pathLength=\"1\" style=\"--i:22\"/><path d=\"M102,43 L109,43\" pathLength=\"1\" style=\"--i:22\"/><path d=\"M110,51 L112,48 113,46 113,48 116,48 117,49 117,51 116,54 116,55 117,56 118,56 120,55 121,54 123,51\" pathLength=\"1\" style=\"--i:23\"/><path d=\"M121,51 L123,47 121,53 121,55 122,56 124,56 126,55 128,53 130,50\" pathLength=\"1\" style=\"--i:24\"/><path d=\"M131,47 L125,65 124,67 122,68 121,67 121,65 122,62 125,59 128,57 130,56 133,54 136,51\" pathLength=\"1\" style=\"--i:24\"/>" + "</svg>"; return sec; },
      card1: k => { const [f, w, h] = F[k]; const LST = [["Edamberg", "25.9 cm", "fc-cheese"], ["Bitterh\u00fcgel", "5.1 cm", "fc-bitter"], ["Visgrat", "24.3 cm", "fc-herring"], ["Hagelhubbel", "20.2 cm", "fc-hagel"]]; const lst = on => el("ul", { class: "cs-rlist", "aria-label": "Peaks" }, ...LST.map(([n, h, k]) => el("li", { "data-k": k, class: k === on ? "on" : "" }, n + " (" + h + ")"))); return el("section", { class: "cs-sec cs-card1" }, el("figure", {}, el("img", { src: App.img(f), alt: k, width: w, height: h, loading: "lazy", decoding: "async" }))); },
      cover: f => el("section", { class: "cs-sec cs-cover" }, el("img", { src: App.img(f), alt: "Greetings from a flat country, the postcards held together with a black rubber band", width: 916, height: 1124, loading: "lazy", decoding: "async" })),
      chair: () => {
        const wrap = el("section", { class: "cs-sec cs-chair", "aria-label": "An empty office chair, turning in circles" });
        const host = el("div", { class: "ch-host", "aria-hidden": "true" }); wrap.appendChild(host);
        const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
        import(new URL("chair3d.js", document.baseURI).href).then(m => { try { m.init(host, { calm }); } catch (e) { wrap.style.display = "none"; } }).catch(() => { wrap.style.display = "none"; });
        return wrap;
      },
      mail: mode => {
        const A = mode === "stack";
        const wrap = el("section", { class: "cs-sec cs-mail " + (A ? "cs-mail-a" : "cs-mail-b"), "aria-label": A ? "Out of Office, the inbox fills up with urgent emails" : "Out of Office, the automatic reply: we are out of patience" });
        const MAILS = [["Account Manager", "URGENT: Can we make the logo bigger?"], ["Client", "URGENT: One tiny last change."], ["Creative Team", "URGENT: Feedback on feedback."], ["Production", "URGENT: Final_final_v7.pdf"], ["Project Manager", "URGENT: Quick call?"], ["Client", "URGENT: Just following up."], ["Account Manager", "URGENT: Can we have this by EOD?"], ["Production", "URGENT: Final_final_v7.pdf"], ["Client", "URGENT: One tiny last change."], ["Project Manager", "URGENT: Quick call?"], ["Creative Team", "URGENT: Feedback on feedback."], ["Planet Earth", "URGENT: Climate change."]];
        const BADGE = [1, 3, 7, 12, 24, 48, 99, 99, 99, 99, 99, 99];
        const T = [.03, .12, .20, .27, .33, .38, .42, .455, .485, .51, .53, .548], D = .03;
        const ICON = '<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="csMG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6de0"/><stop offset="1" stop-color="#62b6f6"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="url(#csMG)"/><path d="M12 22a4 4 0 0 1 4-4h32a4 4 0 0 1 4 4v20a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4z" fill="#fff"/><path d="M13.5 23.5 32 36l18.5-12.5" fill="none" stroke="#5a93e8" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/></svg>';
        const card = (who, what, n, extra) => '<div class="cs-n' + (extra || "") + '"><div class="cs-n-i">' + ICON + '<span class="cs-n-b">' + (n >= 99 ? "99+" : n) + '</span></div><div class="cs-n-t"><div class="cs-n-r"><b>' + who + '</b><i>now</i></div><div class="cs-n-s">' + what + '</div></div></div>';
        const final = '<div class="cs-n cs-n-final"><div class="cs-n-i">' + ICON + '<span class="cs-n-b">1</span></div><div class="cs-n-t"><div class="cs-n-r"><b>KesselsKramer</b><i>now</i></div><div class="cs-n-m">Out of Office</div><div class="cs-n-s">Thanks for your message. We\u2019re currently out of office because we are out of <strong>patience</strong>.</div></div></div>';
        wrap.innerHTML = '<div class="cs-mail-pin">' + (A ? '<div class="cs-n-stack" aria-hidden="true">' + MAILS.map((m, i) => card(m[0], m[1], BADGE[i])).join("") + '</div>' : '<div class="cs-n-end">' + final + '</div>') + '</div>';
        const cards = [...wrap.querySelectorAll(".cs-n-stack .cs-n")], badges = cards.map(c => c.querySelector(".cs-n-b")), fin = wrap.querySelector(".cs-n-end .cs-n"), finBadge = fin ? fin.querySelector(".cs-n-b") : null;
        const cl = v => v < 0 ? 0 : v > 1 ? 1 : v;
        const back = t => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
        const out3 = t => 1 - Math.pow(1 - t, 3);
        let raf = 0;
        const upd = () => {
          raf = 0;
          if (!wrap.isConnected) { removeEventListener("scroll", q); removeEventListener("resize", q); return; }
          if (matchMedia("(prefers-reduced-motion: reduce)").matches) { wrap.classList.add("calm"); return; }
          const r = wrap.getBoundingClientRect(), span = r.height - innerHeight + 45;
          const p0 = cl(-(r.top - 45) / Math.max(1, span));
          const p = A ? p0 / .92 * .61 : p0;
          const gone = 1 - cl((p - .585) / .025);
          cards.forEach((c, i) => {
            const e = cl((p - T[i]) / D), eb = back(e);
            let rank = 0; for (let j = i + 1; j < cards.length; j++) rank += out3(cl((p - T[j]) / D));
            const sc = (.94 + .06 * eb) * Math.pow(.93, rank) * (.88 + .12 * gone);
            const op = cl((p - T[i]) / (D * .4)) * cl(1 - rank * .15) * gone;
            c.style.opacity = op.toFixed(3);
            c.style.transform = "translateY(" + ((1 - eb) * 80 - rank * 30).toFixed(1) + "px) scale(" + sc.toFixed(4) + ")";
            c.style.zIndex = String(i + 1);
            badges[i].style.transform = "scale(" + back(cl((p - T[i] - D * .5) / (D * .6))).toFixed(3) + ")";
          });
          if (!fin) return;
          const g = cl((p0 - .1) / .3), gb = back(g);
          fin.style.opacity = cl(g * 3).toFixed(3);
          fin.style.transform = "translateY(" + ((1 - gb) * 40).toFixed(1) + "px) scale(" + (.8 + .2 * gb).toFixed(4) + ")";
          finBadge.style.transform = "scale(" + back(cl((p0 - .3) / .2)).toFixed(3) + ")";
        };
        const q = () => { if (!raf) raf = requestAnimationFrame(upd); };
        addEventListener("scroll", q, { passive: true }); addEventListener("resize", q);
        setTimeout(q, 0);
        return wrap;
      },
      two3: (k, al) => el("section", { class: "cs-sec cs-two3 " + al }, asset(k)),
      asym: (big, sm) => el("section", { class: "cs-sec cs-asym" }, asset(big), el("div", {}, sm.map(k => asset(k)))),
      detail: (k, al) => el("section", { class: "cs-sec cs-detail " + al }, asset(k)),
      seq: ks => el("section", { class: "cs-sec cs-seq" }, ks.map(k => asset(k)))
    };
    const secs = cfg.blocks.map(([t, ...a]) => B[t](...a));
    const tailSecs = (cfg.tail || []).map(k => B.full(k));
    let gate = null, introEl = null; const sents = [];
    if (intro2) {
      const ci = el("div", { class: "cs-ci", "aria-hidden": "true" });
      const paras = [0, 1, 2].map(si => { const x = tx[si]; const list = cfg0.intro.pics[si]; const parts = x[1].split(/(?<=[.!?])\s+/).filter(Boolean);
        const pEl = el("p", { class: "cs-big cs-ip" }, parts.map((t, j) => { const sp = el("span", { class: "cs-sn", tabindex: "0" }, t + (j < parts.length - 1 ? " " : "")); sp.dataset.k = list[(j + (si === 2 ? parts.length : 0)) % list.length]; if (si === 2 && j === parts.length - 1) sp.dataset.k = cfg0.intro.enter; sents.push(sp); return sp; }));
        const s2 = el("section", { class: "cs-text cs-itext", "data-label": x[0] }, el("p", { class: "cs-lab" }, x[0]), pEl); reg.push({ el: s2, kind: "text", label: x[0] }); return s2; });
      introEl = el("div", { class: "cs-intro" }, ...paras);
      const f = asset(cfg0.intro.enter, "cs-open cs-gimg"); const stage = el("div", { class: "cs-gstage" }, f); gate = el("section", { class: "cs-gate cs-sec", "aria-label": "Opening image" }, stage); gate._f = f;
      introEl._ci = ci;
    }
    if (intro2) secs.unshift(introEl, gate);
    const kept = secs.slice();
    /* whole picture: contact sheet that scales down while scrolling in */
    const sheetBox = el("div", { class: "cs-sheet-box" });
    const sheetItems = assets.map(a => { const c = a.cloneNode(true); c.classList.remove("cs-a", "cs-open", "cs-full"); c.removeAttribute("tabindex"); c.removeAttribute("role"); c.removeAttribute("aria-label"); c.classList.add("cs-t"); c.dataset.idx = String(assets.indexOf(a)); const im = c.querySelector("img"); if (im && a.dataset.still) im.src = a.dataset.still; return c; });
    const wrapSheet = el("div", { class: "cs-sheet-wrap" }, sheetBox);
    let sz2 = sz; const redoSheet = () => { sz = sz; justify(sheetBox, sheetItems); placeCred(); };
    const sheetHead = el("div", { class: "cs-sheet-h" }, el("p", { class: "cs-lab" }, "The whole picture"), scales(() => redoSheet()));
    const info = el("div", { class: "cs-info", "aria-hidden": "true" }); 
    const sheet = el("section", { class: "cs-sec cs-whole nosheet", "aria-label": "All assets" }, sheetHead, wrapSheet, info);
    reg.push({ el: sheet, kind: "overview" });
    /* credits */
    const credit = (p.slug === "just-identity" ? JUST.credits : p.credits || [["Art direction", "Stephanie Lüscher"]]).filter(c => c[1]);
    const meta = credit.filter(c => /^(Client|Made at|Agency)$/i.test(c[0]));
    const ppl = []; credit.filter(c => !/^(Client|Made at|Agency)$/i.test(c[0])).forEach(([role, names]) => String(names).split(",").map(s => s.trim()).filter(Boolean).forEach(n => ppl.push({ role, name: n })));
    const dots = ppl.map((q, i) => { const d = el("i", { class: "cs-dot", "data-i": i }); return d; });
    const dotBox = el("div", { class: "cs-dots", "aria-hidden": "true" }, dots);
    const list = el("ul", { class: "cs-people" }, ppl.map((q, i) => { const li = el("li", { "data-i": i, tabindex: "0" }, el("b", {}, q.name), el("span", {}, q.role)); const on = v => { dots[i].classList.toggle("on", v); li.classList.toggle("on", v); }; li.addEventListener("pointerenter", () => on(true)); li.addEventListener("pointerleave", () => on(false)); li.addEventListener("focus", () => on(true)); li.addEventListener("blur", () => on(false)); dots[i].addEventListener("pointerenter", () => on(true)); dots[i].addEventListener("pointerleave", () => on(false)); return li; }));
    const cred = el("section", { class: "cs-sec cs-cred", "aria-label": "Credits" }, el("p", { class: "cs-huge" }, ppl.length > 1 ? "One idea. Many minds." : "Made by."), dotBox, list);
    /* five credit layouts to compare, switched live (temporary, until one is chosen) */
    cred.classList.add("v5"); /* the running line, with a dot for every person */
    reg.push({ el: cred, kind: "credits" });
    /* previous / next */
    const pv = el("div", { class: "cs-pv", "aria-hidden": "true" }); const pvm = el("div", {}); const pvt = el("p", {}); pv.append(pvm, pvt);
    const word = (pj, dir) => { const a = el("a", { class: "cs-pn " + dir, href: "#" + pj.slug, "data-swap": true, rel: dir }, ...(dir === "prev" ? [el("span", { class: "cs-ar" }, "←"), " ", el("span", { class: "cs-wd" }, "Previous project")] : [el("span", { class: "cs-wd" }, "Next project"), " ", el("span", { class: "cs-ar" }, "→")]), el("span", { class: "cs-pnt" }, pj.title)); const img = el("div", { class: "cs-pni" }, App.media(pj.cover, { eager: false })); a.append(img); const show = e => { pvm.replaceChildren(App.media(pj.cover, { eager: true })); pvt.textContent = pj.title; pv.classList.add("on"); mv(e); }; const mv = e => { pv.style.transform = `translate(${e.clientX + 24}px,${e.clientY - 80}px)`; }; a.addEventListener("pointerenter", e => { if (e.pointerType !== "touch") show(e); }); a.addEventListener("pointermove", e => { if (e.pointerType !== "touch") mv(e); }); a.addEventListener("pointerleave", () => pv.classList.remove("on")); return a; };
    const nav = el("section", { class: "cs-sec cs-nav", "aria-label": "Previous and next project" }, word(prev, "prev"), word(next, "next"));
    /* options to compare live (temporary): one small panel in the corner */
    const opts = el("div", { class: "cs-opts" });
    const pick = (label, n, key, def, names, apply) => { let v = def; try { const s = sessionStorage.getItem(key); if (s && +s >= 1 && +s <= n) v = s; } catch (e) {} apply(v, null); const sel = el("select", { "aria-label": label }, names.map((nm, i) => el("option", { value: String(i + 1) }, (i + 1) + " " + nm))); sel.value = v; sel.addEventListener("change", () => { const old = v; v = sel.value; try { sessionStorage.setItem(key, v); } catch (e) {} apply(v, old); }); opts.append(el("label", { class: "cs-cv" }, el("span", {}, label), sel)); };
    pick("Credits", 15, "cs-cr", "5", ["Filter size", "End credits", "Dots", "Two columns", "Running line + dots", "Lead large", "A dot per name", "Roll call", "Caption line", "Table", "Ticker", "Roles on hover", "Dot list", "Black bars", "Scattered"], (v, o) => {}); cred.classList.remove("v5"); cred.classList.add("v4"); opts.lastElementChild && opts.lastElementChild.remove(); /* credits: two columns */
    nav.classList.add("a2"); /* Previous / Next: words only, no arrows */
    /* header: replaces the site header */
    const fill = el("i", { class: "cs-f" });
    const head = el("header", { class: "cs-head" }, el("div", { class: "cs-hrow" }, el("h1", { class: "cs-title", tabindex: "-1" }, p.title), ...[p.client, p.discipline, p.challenge || "[Creative challenge]"].filter(Boolean).map(t => el("p", { class: "cs-meta" }, t)), el("button", { type: "button", class: "cs-close", "data-close": true, "aria-label": "Close project and go back to the work" }, "Close ", el("span", { "aria-hidden": "true" }, "×"))), el("div", { class: "cs-line" }, fill));
    const face = el("span", { class: "e-face", "aria-hidden": "true" }, el("i", { class: "e-plus" })); face.style.setProperty("--r", 1.6);
    const blank = el("section", { class: "cs-sec ending cs-end", "aria-label": "Start a project" }, el("a", { class: "e-tile e-blank", href: "#work", "data-foot": true }, face, el("span", { class: "e-cap" }, el("strong", {}, "Untitled."), el("span", {}, "Start one together"))));
    /* the credits always come just before the last image */
    /* the credits sit inside the overview of all the images, just before its last row */
    function placeCred() { const rs = sheetBox.querySelectorAll(".ng-row"); const last = rs[rs.length - 1]; if (last) sheetBox.insertBefore(cred, last); else sheetBox.append(cred); }
    placeCred();
    const page = el("main", { class: "cs-page" }, ...kept, sheet, ...tailSecs, nav, blank);
    /* thumbnail strip */
    const strip = el("nav", { class: "cs-strip v" + variant, "aria-label": "Project map" });
    const tools = el("div", { class: "cs-st" }, cfg0.intro ? el("button", { type: "button", class: "cs-md", "aria-label": "Switch opening" }, mode === "1" ? "Opening: image" : "Opening: text") : "", el("button", { type: "button", class: "cs-sw", "aria-label": "Switch strip position" }, variant === "A" ? "Side" : "Bottom"), el("button", { type: "button", class: "cs-col", "aria-label": "Hide the map", "aria-expanded": "true" }, "−"));
    const track = el("div", { class: "cs-track" });
    const thumbs = reg.map((r, i) => { let b; if (r.kind === "img") { const im = r.el.querySelector("img"); const ratio = +r.el.style.getPropertyValue("--r") || 1; b = el("button", { type: "button", class: "cs-th", "aria-label": "Go to " + r.el.dataset.name }, im ? el("img", { src: r.el.dataset.still || im.currentSrc || im.src, alt: "" }) : ""); b.style.setProperty("--r", ratio); r.name = r.el.dataset.name; r.src = im ? (im.currentSrc || im.src) : ""; } else { const t = r.kind === "text" ? r.label : r.kind === "credits" ? "Credits" : "All"; b = el("button", { type: "button", class: "cs-th tx", "aria-label": "Go to " + t }, el("span", {}, r.kind === "credits" ? "●●" : r.kind === "overview" ? "▦" : t)); b.style.setProperty("--r", 1.7); r.name = t; } b.addEventListener("click", () => r.el.scrollIntoView({ behavior: calm ? "auto" : "smooth", block: r.kind === "text" ? "start" : "center" })); b.addEventListener("pointerenter", e => hov(r, b, true)); b.addEventListener("pointerleave", () => hov(r, b, false)); return b; });
    track.append(...thumbs); strip.append(track, tools);
    const prevw = el("div", { class: "cs-prevw", "aria-hidden": "true" }, el("img", { alt: "" }), el("p", {})); 
    function hov(r, b, on) { if (!on || r.kind !== "img") { prevw.classList.remove("on"); return; } prevw.firstChild.src = r.src; prevw.lastChild.textContent = r.name; const bb = b.getBoundingClientRect(); prevw.classList.add("on"); if (strip.classList.contains("vB")) { prevw.style.left = (bb.left - 14) + "px"; prevw.style.top = Math.min(innerHeight - 220, Math.max(70, bb.top - 60)) + "px"; prevw.style.transform = "translateX(-100%)"; } else { prevw.style.left = Math.max(10, Math.min(innerWidth - 260, bb.left - 100)) + "px"; prevw.style.top = (bb.top - 14) + "px"; prevw.style.transform = "translateY(-100%)"; } }
    const sw = tools.querySelector(".cs-sw"), colb = tools.querySelector(".cs-col"); const mdb = tools.querySelector(".cs-md"); if (mdb) mdb.addEventListener("click", () => { mode = mode === "1" ? "2" : "1"; try { sessionStorage.setItem("cs-mode", mode); } catch (e) {} cleanup(); scrollTo(0, 0); view.replaceChildren(...build(p)); });
    sw.addEventListener("click", () => { variant = variant === "A" ? "B" : "A"; try { sessionStorage.setItem("cs-var", variant); } catch (e) {} strip.className = "cs-strip v" + variant + (collapsed ? " off" : ""); sw.textContent = variant === "A" ? "Side" : "Bottom"; });
    colb.addEventListener("click", () => { collapsed = !collapsed; strip.classList.toggle("off", collapsed); colb.textContent = collapsed ? "+" : "−"; colb.setAttribute("aria-expanded", String(!collapsed)); colb.setAttribute("aria-label", collapsed ? "Show the map" : "Hide the map"); });
    /* viewer */
    const vw = el("div", { class: "cs-viewer", hidden: true, role: "dialog", "aria-label": "Viewer" }, el("img", { alt: "" }), el("p", { class: "cs-vcap" }), el("button", { type: "button", class: "cs-vx" }, "Close ×"));
    let vi = 0; const showV = i => { vi = (i + assets.length) % assets.length; const a = assets[vi], im = a.querySelector("img"); vw.firstChild.src = a.dataset.moving || (im ? (im.currentSrc || im.src) : ""); vw.firstChild.alt = a.dataset.name; vw.children[1].textContent = a.dataset.name + ", " + a.dataset.med + "   " + (vi + 1) + " / " + assets.length; vw.hidden = false; document.body.classList.add("cs-immersive"); vw.querySelector(".cs-vx").focus(); };
    const closeV = () => { vw.hidden = true; document.body.classList.remove("cs-immersive"); };
    vw.querySelector(".cs-vx").addEventListener("click", closeV); vw.addEventListener("click", e => { if (e.target === vw) closeV(); });
    assets.forEach((a, i) => { a.addEventListener("click", () => showV(i)); a.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); showV(i); } }); });
    sheetItems.forEach(c => { const i = +c.dataset.idx; c.tabIndex = 0; c.setAttribute("role", "button"); c.setAttribute("aria-label", "Open " + assets[i].dataset.name); c.addEventListener("click", () => showV(i)); c.addEventListener("keydown", e => { if (e.key === "Enter") showV(i); }); c.addEventListener("pointerenter", () => { info.textContent = assets[i].dataset.name + ", " + assets[i].dataset.med; info.classList.add("on"); }); c.addEventListener("pointerleave", () => info.classList.remove("on")); });
    const onKey = e => { if (vw.hidden) return; if (e.key === "Escape") { e.stopPropagation(); closeV(); } if (e.key === "ArrowRight") showV(vi + 1); if (e.key === "ArrowLeft") showV(vi - 1); };
    document.addEventListener("keydown", onKey, true);
    /* behaviours after insertion */
    const root = el("div", { class: "cs-root m" + mode }, head, page, strip, prevw, pv, vw, opts);
    if (intro2) root.append(introEl._ci);
    /* the overview icon: four squares, jumps to all the images of the project */
    { const ovb = el("button", { type: "button", class: "cs-ovb", "aria-label": "See all images of this project", title: "All images" }); ovb.innerHTML = '<svg viewBox="0 0 24 16" aria-hidden="true"><line x1="0" y1="1" x2="24" y2="1"/><rect x="0.8" y="5.8" width="6.4" height="9.4"/><rect x="8.8" y="5.8" width="6.4" height="9.4"/><rect x="16.8" y="5.8" width="6.4" height="9.4"/></svg>'; ovb.setAttribute("aria-expanded", "false"); ovb.setAttribute("aria-label", "Show the image stripe"); ovb.addEventListener("click", () => { const o = root.classList.toggle("map-open"); ovb.setAttribute("aria-expanded", String(o)); }); const cl = head.querySelector(".cs-close"); if (cl) cl.before(ovb); head.append(strip); }
    root.classList.add("tv3"); /* text sections set as statements */
    const stop = []; const cleanup = () => { stop.forEach(f => f()); document.removeEventListener("keydown", onKey, true); document.body.classList.remove("cs-immersive"); };
    setTimeout(() => {
      if (!document.contains(root)) return;
      const hd = document.querySelector(".head"); const hh = hd ? hd.offsetHeight : 60; { const na = document.querySelector(".head-nav a"); if (na) root.style.setProperty("--navfs", getComputedStyle(na).fontSize); } const cs = hd ? hd.querySelector("*") : null; document.documentElement.style.setProperty("--csh", hh + "px");
      justify(sheetBox, sheetItems); placeCred(); const ro = new ResizeObserver(() => { justify(sheetBox, sheetItems); placeCred(); }); ro.observe(sheetBox); stop.push(() => ro.disconnect());
      /* moving on hover */
      /* (no hover swap: animations simply play) */
      /* look closer */
      const lens = el("div", { class: "cs-lens", "aria-hidden": "true" }); document.body.append(lens); stop.push(() => lens.remove());
      page.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; const a = e.target.closest && e.target.closest(".cs-a[data-zoom='1']"); if (!a) { lens.classList.remove("on"); return; } const im = a.querySelector("img"), r = a.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; lens.style.backgroundImage = `url(${im.currentSrc || im.src})`; lens.style.backgroundSize = (r.width * 2.4) + "px " + (r.height * 2.4) + "px"; lens.style.backgroundPosition = `${-(x * r.width * 2.4 - 90)}px ${-(y * r.height * 2.4 - 90)}px`; lens.style.transform = `translate(${e.clientX + 22}px,${e.clientY + 22}px)`; lens.classList.add("on"); });
      page.addEventListener("pointerleave", () => lens.classList.remove("on"));
      /* easter egg, built per project */
      if (cfg.egg === "stickers") { const open = kept[0]; const pile = ["st-yes", "j", "hashtag", "question", "arrow-purple", "arrow-green", "st-82", "st-do", "st-smile"].filter(k => F[k]); let n = 0; open.addEventListener("click", e => { if (e.target.closest(".cs-viewer")) return; e.stopPropagation(); e.preventDefault(); if (calm) return; const k = pile[n++ % pile.length], d = F[k]; const s = el("img", { class: "cs-egg", src: App.img(d[0]), alt: "", width: d[1], height: d[2] }); const r = open.getBoundingClientRect(); s.style.left = (e.clientX - r.left) + "px"; s.style.top = (e.clientY - r.top) + "px"; s.style.setProperty("--rot", (Math.random() * 40 - 20) + "deg"); open.append(s); if (open.querySelectorAll(".cs-egg").length > 14) open.querySelector(".cs-egg").remove(); }, true); }
      /* intro: cursor images + gate */
      let upIntro = () => {};
      if (intro2) {
        const ci = introEl._ci; let last = { rx: innerWidth * .4, ry: innerHeight * .5, rw: 260 }, ptr = { x: innerWidth * .5, y: innerHeight * .5 }, ex = ptr.x, ey = ptr.y, shown = null;
        const stk = p.slug === "just-identity"; /* JUST: the text only ever shows stickers */
        const dOf = k => { if (!stk) return F[k]; let h = 0; for (const c of k) h = (h * 31 + c.charCodeAt(0)) | 0; const e = STK[Math.abs(h) % STK.length]; return ["sk-" + e[0] + ".svg", Math.round(e[1] * 100), 100, 1]; };
        const wOf = k => { const d = dOf(k), r = d[1] / d[2]; if (stk) return Math.round(Math.min(Math.max(130, 130 * r), 280, innerWidth * .5)); const base = d[3] ? 190 : r > 1.5 ? 400 : r < .8 ? 210 : 280; return Math.round(Math.min(base, innerWidth * .62)); };
        const setImg = k => { if (k === shown) { ci.classList.add("on"); return; } shown = k; const d = dOf(k); const im = el("img", { src: App.img(d[0]), alt: "", width: d[1], height: d[2] }); im.style.width = wOf(k) + "px"; im.style.aspectRatio = d[1] + "/" + d[2]; Array.from(ci.children).forEach(c => { c.classList.add("out"); setTimeout(() => c.remove(), 320); }); ci.append(im); ci.classList.add("on"); };
        const loop = () => { if (!document.contains(root)) return; ex += (ptr.x - ex) * (calm ? 1 : .16); ey += (ptr.y - ey) * (calm ? 1 : .16); const c = ci.lastElementChild; const h = c ? c.offsetHeight : 0; ci.style.transform = "translate(" + Math.round(ex + 26) + "px," + Math.round(ey - h * .5) + "px)"; if (c && ci.classList.contains("on")) { last.rx = ex + 26; last.ry = ey - h * .5; last.rw = c.offsetWidth; } requestAnimationFrame(loop); }; loop();
        const coarse = matchMedia("(pointer:coarse)").matches;
        introEl.addEventListener("pointermove", e => { if (e.pointerType === "touch") return; ptr.x = e.clientX; ptr.y = e.clientY; const s1 = e.target.closest && e.target.closest(".cs-sn"); if (s1) { setImg(s1.dataset.k); sents.forEach(x => x.classList.toggle("hot", x === s1)); } else { ci.classList.remove("on"); sents.forEach(x => x.classList.remove("hot")); } });
        introEl.addEventListener("pointerleave", () => { ci.classList.remove("on"); sents.forEach(x => x.classList.remove("hot")); });
        sents.forEach(sp => { sp.addEventListener("focus", () => { const b = sp.getBoundingClientRect(); ptr.x = b.left + 40; ptr.y = b.top + 10; setImg(sp.dataset.k); sp.classList.add("hot"); }); sp.addEventListener("blur", () => sp.classList.remove("hot")); });
        const f = gate._f, stage = f.parentNode;
        upIntro = () => {
          sents.forEach(sp => { const b = sp.getBoundingClientRect(); const t = Math.min(1, Math.max(0, (innerHeight * .96 - b.top) / (innerHeight * .34))); sp.style.setProperty("--o", calm ? 1 : (.1 + .9 * t).toFixed(2)); sp.style.setProperty("--y", calm ? "0px" : ((1 - t) * 14).toFixed(1) + "px"); });
          const gb = gate.getBoundingClientRect();
          if (coarse && gb.top > innerHeight * .5) { let bs = null, bd = 1e9; sents.forEach(sp => { const b = sp.getBoundingClientRect(); const d = Math.abs(b.top + b.height / 2 - innerHeight * .5); if (b.bottom > 0 && b.top < innerHeight && d < bd) { bd = d; bs = sp; } }); if (bs) { setImg(bs.dataset.k); ptr.x = innerWidth * .3; ptr.y = innerHeight * .8; } }
          const span = gb.height - innerHeight; const t = span > 0 ? Math.min(1, Math.max(0, (innerHeight * .6 - gb.top) / (span + innerHeight * .6))) : 1;
          const e = t * t * (3 - 2 * t); const d = F[cfg0.intro.enter], r = d[1] / d[2]; const W = stage.clientWidth, Hs = stage.clientHeight;
          const w0 = last.rw || 260, h0 = w0 / r, x0 = Math.min(W - w0 - 10, Math.max(10, last.rx)), y0 = Math.min(Hs - h0 - 10, Math.max(10, last.ry - 0));
          const w1 = W, h1 = W / r, y1 = Math.max(0, (Hs - h1) / 2);
          f.style.left = (x0 * (1 - e)) + "px"; f.style.top = (y0 + (y1 - y0) * e) + "px"; f.style.width = (w0 + (w1 - w0) * e) + "px";
          const on = t > 0.01; f.style.opacity = on ? 1 : 0; if (on) ci.classList.remove("on");
        };
        stop.push(() => ci.remove());
      }
      /* type animations for the text sections: ten to compare (temporary, until one is chosen) */
      {
        page.querySelectorAll(".cs-text .cs-big").forEach(p => { const t = p.textContent; p.setAttribute("aria-label", t); const ws = t.split(/\s+/).filter(Boolean); p.style.setProperty("--n", ws.length); p.replaceChildren(...ws.flatMap((w, i) => { const per = /[^.]\.$/.test(w), tx = per ? w.slice(0, -1) : w; const s = el("span", { class: "cs-w" + (per ? " per" : ""), "aria-hidden": "true" }, tx); s.style.setProperty("--i", i); s.dataset.t = tx; return [s, " "]; })); });
        const tsecs = [...page.querySelectorAll(".cs-text")];
        let ta = p.slug === "just-identity" ? "22" : "32"; /* each case its own gesture: JUST leaves an image trail, the others fill their key words with the image */
        root.classList.add("ta" + ta);
        const AZ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
        const scramble = s => s.querySelectorAll(".cs-w").forEach((w, i) => { const t = w.dataset.t; let n = 0; setTimeout(() => { const id = setInterval(() => { if (++n > 9) { clearInterval(id); w.textContent = t; return; } w.textContent = t.replace(/[A-Za-z]/g, () => AZ[Math.random() * 52 | 0]); }, 40); }, i * 25); });
        const play = s => { s.classList.add("in"); if (ta === "10" && !calm) scramble(s); };
        const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { play(e.target); io.unobserve(e.target); } }), { threshold: .25 });
        const arm = () => { tsecs.forEach(s => { s.classList.remove("in"); s.querySelectorAll(".cs-w").forEach(w => { w.textContent = w.dataset.t; }); }); void root.offsetWidth; tsecs.forEach(s => { if (calm) s.classList.add("in"); else io.observe(s); }); };
        arm(); stop.push(() => io.disconnect());
        /* the map: there while you scroll, gone when you stop and look */
        { let idle = 0; const hide = d => { clearTimeout(idle); idle = setTimeout(() => { if (!strip.matches(":hover")) strip.classList.remove("live"); }, d); };
          const showMap = () => { strip.classList.add("live"); hide(1200); };
          addEventListener("scroll", showMap, { passive: true }); strip.addEventListener("pointerleave", () => hide(600));
          stop.push(() => { removeEventListener("scroll", showMap); clearTimeout(idle); }); }
        /* what the ten work-led ones need: scroll position per section, the image that follows it, its width */
        const nextImg = s => { let x = s.nextElementSibling; while (x && !x.querySelector(".cs-a img")) x = x.nextElementSibling; return x && x.querySelector(".cs-a"); };
        tsecs.forEach(s => { const a = nextImg(s); const im = a && a.querySelector("img"); if (im) s.style.setProperty("--img", 'url("' + new URL(a.dataset.moving || im.getAttribute("src"), document.baseURI).href + '")'); });
        const pageL = () => page.getBoundingClientRect().left + parseFloat(getComputedStyle(page).paddingLeft);
        const shape = () => tsecs.forEach(s => { const a = nextImg(s); if (!a) return; const r = a.getBoundingClientRect(); s.style.setProperty("--iw", Math.round(r.width) + "px"); s.style.setProperty("--il", Math.max(0, Math.round(r.left - pageL())) + "px"); });
        const q = () => { tsecs.forEach(s => { const r = s.getBoundingClientRect(); s.style.setProperty("--q", Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height))).toFixed(3)); }); };
        let qr = 0; const qs = () => { if (!qr) qr = requestAnimationFrame(() => { qr = 0; q(); }); };
        const qz = () => { shape(); qs(); };
        addEventListener("scroll", qs, { passive: true }); addEventListener("resize", qz); q(); setTimeout(shape, 300); setTimeout(shape, 1200);
        stop.push(() => { removeEventListener("scroll", qs); removeEventListener("resize", qz); });
        /* words that show the work: pointing at a word shows an image of the project */
        const tf = el("div", { class: "cs-tf", "aria-hidden": "true" }, el("img", { alt: "" })); document.body.append(tf); stop.push(() => tf.remove());
        const imgs = assets.map(a => { const im = a.querySelector("img"); return a.dataset.moving || (im ? im.getAttribute("src") : ""); }).filter(Boolean);
        page.addEventListener("pointermove", e => { if (ta !== "15" || e.pointerType === "touch") return; const w = e.target.closest && e.target.closest(".cs-text .cs-w"); if (!w || !imgs.length) { tf.classList.remove("on"); return; } const src = imgs[(+w.style.getPropertyValue("--i") || 0) % imgs.length]; if (tf.firstChild.getAttribute("src") !== src) tf.firstChild.src = src; tf.style.transform = `translate(${e.clientX + 18}px,${e.clientY + 18}px)`; tf.classList.add("on"); });
        page.addEventListener("pointerleave", () => tf.classList.remove("on"));
        /* imagery in the text (21-31) */
        const rnd = () => p.slug === "just-identity" ? App.img("sk-" + STK[Math.random() * STK.length | 0][0] + ".svg") : imgs[Math.random() * imgs.length | 0];
        tsecs.forEach((s, si) => {
          const p = s.querySelector(".cs-big"); if (!p) return;
          let k = si * 2; p.querySelectorAll(".cs-w").forEach((w, i) => { if (i % 7 === 6 && imgs.length) w.after(" ", el("img", { class: "cs-reb", src: imgs[k++ % imgs.length], alt: "", "aria-hidden": "true" })); });
          const wrap = el("div", { class: "cs-bw" }); p.replaceWith(wrap); const ov = p.cloneNode(true); ov.classList.add("cs-ov"); ov.removeAttribute("aria-label"); ov.setAttribute("aria-hidden", "true"); wrap.append(p, ov);
          if (imgs.length) [0, 1, 2].forEach(j => { const f = el("img", { class: "cs-flt", src: imgs[(j * 5 + si * 3) % imgs.length], alt: "", "aria-hidden": "true" }); f.style.setProperty("--k", (j + 1) * 60 + "px"); f.style.top = (8 + j * 32) + "%"; f.style.right = (j % 2 ? 3 : 16) + "%"; s.append(f); });
        });
        /* key phrases: the important part of each text, per project ("highlight" in projects.js) */
        const HL = p.slug === "just-identity" ? ["no easy task", "Simplicity and Wonder", "Start with logic. End with magic.", "vibrant color"] : (p.highlight || []);
        const norm = s => String(s).toLowerCase().replace(/[^a-z0-9à-ÿ]+/g, "");
        HL.forEach(ph => { const want = ph.split(/\s+/).map(norm).filter(Boolean); tsecs.forEach(s => { const ws = [...s.querySelectorAll(".cs-bw > .cs-big .cs-w")]; const got = ws.map(w => norm(w.dataset.t)); for (let i = 0; i + want.length <= got.length; i++) if (want.every((x, j) => got[i + j] === x)) ws.slice(i, i + want.length).forEach(w => w.classList.add("key")); }); });
        const cur = el("div", { class: "cs-cur", "aria-hidden": "true" }); document.body.append(cur); stop.push(() => cur.remove());
        let last = null, drawing = false;
        const stamp = (s, x, y, keep) => { const r = s.getBoundingClientRect(); const im = el("img", { class: "cs-stamp" + (keep ? " keep" : ""), src: rnd(), alt: "", "aria-hidden": "true" }); im.style.left = (x - r.left) + "px"; im.style.top = (y - r.top) + "px"; im.style.setProperty("--rot", (Math.random() * 16 - 8).toFixed(1) + "deg"); s.append(im); if (!keep) setTimeout(() => im.remove(), 1100); else { const all = s.querySelectorAll(".cs-stamp.keep"); if (all.length > 160) all[0].remove(); } };
        page.addEventListener("pointermove", e => {
          root.style.setProperty("--px", (e.clientX / innerWidth * 100).toFixed(1));
          const s = e.target.closest && e.target.closest(".cs-text");
          if (ta === "23" && s && e.pointerType !== "touch") { cur.style.backgroundImage = s.style.getPropertyValue("--img"); cur.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; cur.classList.add("on"); } else cur.classList.remove("on");
          if (!s) { last = null; return; }
          const bw = s.querySelector(".cs-bw"); if (bw) { const b = bw.getBoundingClientRect(); bw.style.setProperty("--mx", Math.round(e.clientX - b.left) + "px"); bw.style.setProperty("--my", Math.round(e.clientY - b.top) + "px"); }
          if (ta === "25") { const w = e.target.closest(".cs-w"); if (w) w.classList.add("img"); }
          if ((ta === "22" || (ta === "31" && drawing)) && imgs.length && e.pointerType !== "touch" || (ta === "31" && drawing)) { if (!last || Math.hypot(e.clientX - last[0], e.clientY - last[1]) > (ta === "31" ? 32 : 70)) { stamp(s, e.clientX, e.clientY, ta === "31"); last = [e.clientX, e.clientY]; } }
        });
        page.addEventListener("pointerdown", e => { if (ta !== "31" || e.button) return; const s = e.target.closest && e.target.closest(".cs-text"); if (!s) return; drawing = true; last = null; e.preventDefault(); stamp(s, e.clientX, e.clientY, true); last = [e.clientX, e.clientY]; });
        const up = () => { drawing = false; }; addEventListener("pointerup", up); stop.push(() => removeEventListener("pointerup", up));
        page.addEventListener("dblclick", e => { if (ta !== "31") return; const s = e.target.closest && e.target.closest(".cs-text"); if (s) s.querySelectorAll(".cs-stamp").forEach(x => x.remove()); });
        const resetImg = () => { page.querySelectorAll(".cs-w.img").forEach(w => w.classList.remove("img")); page.querySelectorAll(".cs-stamp").forEach(x => x.remove()); cur.classList.remove("on"); };
        const names = ["Fade up", "Grey to black", "Rise from below", "Blur in", "Word by word", "From a dot", "Letters close in", "Slide in", "Highlight", "Scramble", "Small to big", "Opens from a dot", "Steps back for the work", "The work in the type", "Words show the work", "Unfolds", "Read with the scroll", "Full stop = the dot", "Shaped by the work", "The work takes over", "From image to ink", "Image trail", "Image dot cursor", "Spotlight", "Collect the words", "Images in the sentence", "Words become images", "Text on the image", "Floating pieces", "Hover shows the image", "Draw with images", "Key words filled with the image", "Key words on an image", "Key words in black, rest grey"];
        const sel = el("select", { "aria-label": "Type animation" }, names.map((n, i) => el("option", { value: String(i + 1) }, (i + 1) + " " + n))); sel.value = ta;
        sel.addEventListener("change", () => { root.classList.remove("ta" + ta); ta = sel.value; root.classList.add("ta" + ta); try { sessionStorage.setItem("cs-ta", ta); } catch (e) {} tf.classList.remove("on"); resetImg(); arm(); });
        /* (choice made: image trail, the dropdown is gone) */
      }
      /* scroll logic */
      const seen = new Set(); let raf = 0;
      const upd = () => { raf = 0; upIntro(); const H = document.documentElement.scrollHeight - innerHeight, f = H > 0 ? Math.min(1, Math.max(0, scrollY / H)) : 0; fill.style.width = (f * 100) + "%";
        let cur = -1, bd = 1e9; reg.forEach((r, i) => { const b = r.el.getBoundingClientRect(); const vis = b.bottom > 80 && b.top < innerHeight - 60; thumbs[i].classList.toggle("vis", vis); if (vis) seen.add(i); thumbs[i].classList.toggle("seen", seen.has(i)); const d = Math.abs(b.top + b.height / 2 - innerHeight / 2); if (d < bd) { bd = d; cur = i; } const tt = Math.min(1, Math.max(0, (innerHeight / 2 - b.top) / Math.max(1, b.height))); thumbs[i].style.setProperty("--bl", ((1 - tt) * 4).toFixed(2) + "px"); }); thumbs.forEach((t, i) => t.classList.toggle("cur", i === cur));
        const c = thumbs[cur]; if (c) { if (variant === "B") track.scrollTo({ top: c.offsetTop - track.clientHeight / 2 }); else track.scrollTo({ left: c.offsetLeft - track.clientWidth / 2 }); }
        /* zoom out: the sheet scales down as it arrives */
        const sb = sheet.getBoundingClientRect(), t = Math.min(1, Math.max(0, (innerHeight - sb.top) / (innerHeight * .85))); sheetBox.style.setProperty("--z", (1 + (1 - t) * .55).toFixed(3)); sheetBox.style.opacity = (.35 + .65 * t).toFixed(2);
        /* credits: one dot becomes many */
        const cb = cred.getBoundingClientRect(), q = Math.min(1, Math.max(0, (innerHeight * .9 - cb.top) / (innerHeight * .6))); const e = q * q * (3 - 2 * q); const bx = dotBox.getBoundingClientRect(); dots.forEach((d, i) => { const dr = d.offsetLeft, dtop = d.offsetTop; const cx = dotBox.clientWidth / 2 - d.offsetWidth / 2, cy = dotBox.clientHeight / 2 - d.offsetHeight / 2; d.style.transform = `translate(${(cx - dr) * (1 - e)}px,${(cy - dtop) * (1 - e)}px)`; }); };
      const on = () => { if (!raf) raf = requestAnimationFrame(upd); }; addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); stop.push(() => { removeEventListener("scroll", on); removeEventListener("resize", on); });
      upd(); setTimeout(upd, 400);
      new MutationObserver(() => { if (!document.contains(root)) { cleanup(); } }).observe(document.body, { childList: true, subtree: true });
    }, 60);
    return [root];
  }
  { const t0 = App.project.travel; App.project.travel = (src, r, tg) => { if (!tg) return; return t0.call(App.project, src, r, tg); }; }
  App.project.render = p => { view.className = "view work"; view.replaceChildren(...build(p)); return view.querySelector(".cs-open .media") || view.querySelector(".cs-open"); };

  { const d = window.PROJECTS.find(x => x.slug === location.hash.slice(1)); if (d) { view.replaceChildren(...build(d)); } }
})(window.App);
