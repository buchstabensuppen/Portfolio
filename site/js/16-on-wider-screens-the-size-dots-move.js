/* On wider screens the size dots move up into the filter line; on phones they stay in the bar at the bottom. */
(function () {
  const s = document.querySelector(".scales"), t = document.querySelector(".tools"), f = document.querySelector(".filters");
  if (!s || !t || !f) return;
  const m = matchMedia("(min-width:700px)");
  const place = () => { if (m.matches) { if (s.parentNode !== f) f.append(s); } else if (s.parentNode !== t) t.append(s); };
  place();
  m.addEventListener("change", place);
})();
