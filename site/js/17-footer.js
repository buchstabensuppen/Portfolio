(function () {
  const contact = window.SITE.contact, get = l => contact.find(c => c.label === l);
  const list = [["Email", get("Email"), "Say hi."], ["Phone", get("Phone"), "Call me."], ["Instagram", get("Instagram"), "Peek in."], ["LinkedIn", get("LinkedIn"), "Connect."]];
  const h = html => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; };
  const link = (c, inner) => '<a href="' + c[1].href + '"' + (c[1].href.startsWith("http") ? ' target="_blank" rel="noopener"' : "") + '>' + inner + '</a>';

  /* Footer */
  const panel = document.querySelector(".panel-one");
  const foot = h('<div class="fx"><a class="cross" href="' + list[0][1].href + '?subject=' + encodeURIComponent("Untitled project") + '" aria-label="Start an untitled project by email"></a>' +
    '<h2 aria-live="polite">Untitled.</h2><div class="copy"><h3>No brief too big. No idea too small.</h3><p>Not everything needs a name, a plan or a purpose just yet. Sometimes a good conversation is enough to get things started.</p></div>' +
    '<nav aria-label="Contact">' + list.map((c, i) => link(c, '<b>' + c[0] + ' <em>↗</em></b><small>' + (i === 3 ? "Stephanie Lüscher" : c[1].value) + '</small>')).join("") + '</nav></div>');
  panel.append(foot);
  const word = foot.querySelector("h2");
  foot.querySelectorAll("a").forEach(a => {
    const i = [...foot.querySelectorAll("nav a")].indexOf(a);
    const on = () => { word.textContent = i < 0 ? "Start one." : list[i][2]; }, off = () => { word.textContent = "Untitled."; };
    a.addEventListener("pointerenter", on); a.addEventListener("focus", on);
    a.addEventListener("pointerleave", off); a.addEventListener("blur", off);
  });

  /* Header swap */
  const nav = document.querySelector('.head-nav a[data-nav="contact"]');
  nav.firstChild.textContent = matchMedia("(max-width:699px)").matches ? "Hello" : "Say hello";
  nav.setAttribute("aria-expanded", "false");
  const swap = h('<div class="swap" role="group" aria-label="Contact">' + list.map(c => link(c, c[0])).join("") + '<button type="button" aria-label="Close">×</button></div>');
  document.body.append(swap);
  let open = false;
  const toggle = want => {
    if (window.HELLO) { open = want; nav.setAttribute("aria-expanded", want); want ? window.HELLO.open() : window.HELLO.close(); return; }
    const was = open; open = want;
    swap.classList.toggle("on", want);
    nav.setAttribute("aria-expanded", want);
    if (want && !was) setTimeout(() => open && swap.querySelector("a").focus({ preventScroll: true }), 350);
    else if (!want && was && swap.contains(document.activeElement)) nav.focus({ preventScroll: true });
  };
  swap.querySelector("button").addEventListener("click", () => toggle(false));
  /* Window, capture phase: runs before the site's own link handlers. */
  addEventListener("click", e => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href="#contact"]:not(.grid a)');
    if (a) {
      e.preventDefault(); e.stopImmediatePropagation();
      const box = a.closest("dialog"); if (box) box.close();
      return toggle(!open);
    }
    if (open && !swap.contains(e.target) && !e.target.closest(".hello")) toggle(false);
  }, true);
  addEventListener("keydown", e => { if (e.key === "Escape") toggle(false); });
  addEventListener("hashchange", () => {
    if (location.hash === "#contact") { history.back(); setTimeout(() => toggle(true), 60); }
    else toggle(false);
  });
  /* An old link straight to the contact page opens the contact line instead. */
  if (location.hash === "#contact") { location.replace("#work"); setTimeout(() => toggle(true), 600); }
})();
