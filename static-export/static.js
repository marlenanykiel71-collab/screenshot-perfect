// Lightweight behaviour for the static export (no React runtime).
(function () {
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
    var hero = document.querySelector("main > section");
    var bar = document.querySelector("[data-sticky-bar]");
    if (hero && bar) {
      new IntersectionObserver(function (entries) {
        bar.hidden = entries[0].isIntersecting;
      }).observe(hero);
    }
  } else {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
  document.querySelectorAll("[data-scroll-to]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var t = document.getElementById(btn.getAttribute("data-scroll-to"));
      if (t) t.scrollIntoView({ behavior: "smooth" });
    });
  });
})();
