// "Cite this post" popover. Markup is in layouts/partials/post/cite.html
(function () {
  var toggle = document.querySelector(".cite-toggle");
  var panel = document.getElementById("cite-panel");
  if (!toggle || !panel) return;

  var copy = panel.querySelector(".cite-copy");
  var bib = panel.querySelector(".cite-bib");

  function setOpen(open) {
    panel.hidden = !open;
    toggle.setAttribute("aria-expanded", open);
  }

  toggle.addEventListener("click", function () {
    setOpen(panel.hidden);
  });

  document.addEventListener("click", function (e) {
    if (!panel.hidden && !panel.contains(e.target) && e.target !== toggle) setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !panel.hidden) {
      setOpen(false);
      toggle.focus();
    }
  });

  copy.addEventListener("click", function () {
    var done = function () {
      copy.textContent = "Copied";
      setTimeout(function () { copy.textContent = "Copy to clipboard"; }, 1500);
    };
    if (navigator.clipboard) {
      navigator.clipboard.writeText(bib.textContent).then(done);
    } else {
      var r = document.createRange();
      r.selectNodeContents(bib);
      var s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
      document.execCommand("copy");
      done();
    }
  });
})();
