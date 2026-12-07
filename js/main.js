(function () {
  var header = document.querySelector(".site-header");
  var navToggle = document.querySelector(".nav-check");
  var form = document.querySelector("#uzklausa");
  var status = document.querySelector("#form-status");
  var error = document.querySelector("#form-error");
  var mail = "benaslietuvosbotai@gmail.com";

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-stuck", window.scrollY > 8);
  }

  onScroll();
  document.addEventListener("scroll", onScroll, { passive: true });

  if (navToggle) {
    navToggle.addEventListener("change", function () {
      document.body.classList.toggle("nav-open", navToggle.checked);
    });
    document.querySelectorAll("#site-nav a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.checked = false;
        document.body.classList.remove("nav-open");
      });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navToggle.checked) {
        navToggle.checked = false;
        document.body.classList.remove("nav-open");
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 860 && navToggle.checked) {
        navToggle.checked = false;
        document.body.classList.remove("nav-open");
      }
    });
  }

  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var name = String(data.get("vardas") || "").trim();
    var email = String(data.get("elpastas") || "").trim();
    var phone = String(data.get("telefonas") || "").trim();
    var interest = String(data.get("domina") || "").trim();
    var message = String(data.get("zinute") || "").trim();

    if (!name || !email || !message || email.indexOf("@") === -1) {
      error.hidden = false;
      error.textContent = "Įrašykite vardą, teisingą el. paštą ir žinutę.";
      status.hidden = true;
      return;
    }

    error.hidden = true;
    var body = [
      "Vardas: " + name,
      "El. paštas: " + email,
      "Telefonas: " + (phone || "nenurodytas"),
      "Domina: " + (interest || "nenurodyta"),
      "",
      message
    ].join("\n");
    var url = "mailto:" + mail
      + "?subject=" + encodeURIComponent("Užklausa iš svetainės — " + (interest || "pasiūlymas"))
      + "&body=" + encodeURIComponent(body);

    status.hidden = false;
    status.textContent = "Atidarome el. laišką. Jei pašto programa neatsidarė, parašykite tiesiai į " + mail + ".";
    window.location.href = url;
  });
})();
