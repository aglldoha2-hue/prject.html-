/* Tabs */
document.querySelectorAll(".showcase").forEach(function (section) {
  var tabs = section.querySelectorAll(".tab");
  var panels = section.querySelectorAll(".panel");

  function playActive() {
    panels.forEach(function (p) {
      p.querySelectorAll("video").forEach(function (v) { v.pause(); });
    });
    var v = section.querySelector(".panel.active video");
    if (v) {
      v.muted = true;
      var pr = v.play();
      if (pr && pr.catch) pr.catch(function () {});
    }
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); });
      panels.forEach(function (p) { p.classList.remove("active"); });
      tab.classList.add("active");
      section.querySelector("#" + tab.dataset.target).classList.add("active");
      playActive();
    });
  });

  playActive();
});

/* Intro splash */
(function () {
  var splash = document.getElementById("splash");
  var video = document.getElementById("introVideo");
  var skip = document.getElementById("skipIntro");
  if (!splash) return;

  var seen = false;
  try { seen = sessionStorage.getItem("introSeen") === "1"; } catch (e) {}
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function closeSplash() {
    splash.classList.add("hide");
    document.body.classList.remove("locked");
    try { sessionStorage.setItem("introSeen", "1"); } catch (e) {}
    setTimeout(function () { splash.remove(); }, 900);
  }

  if (seen || reduce) { splash.remove(); return; }

  document.body.classList.add("locked");
  video.addEventListener("ended", closeSplash);
  video.addEventListener("error", closeSplash);
  skip.addEventListener("click", closeSplash);
  setTimeout(closeSplash, 8000);
})();

/* Header turns solid on scroll */
(function () {
  var top = document.getElementById("top");
  function check() { top.classList.toggle("solid", window.scrollY > 40); }
  window.addEventListener("scroll", check, { passive: true });
  check();
})();

/* Mobile menu */
(function () {
  var top = document.getElementById("top");
  var btn = document.getElementById("menuBtn");
  var nav = document.getElementById("mainNav");
  if (!btn || !nav) return;

  function setOpen(open) {
    top.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
  }

  btn.addEventListener("click", function () {
    setOpen(!top.classList.contains("open"));
  });
  nav.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () { setOpen(false); });
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) setOpen(false);
  });
})();