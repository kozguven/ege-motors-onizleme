/* Ege Motors önizleme: rol, sekme, filtre, adım, imza */
(function () {
  var body = document.body;

  /* Rol seçici */
  var kayitli = null;
  try { kayitli = localStorage.getItem("egm-rol"); } catch (e) {}
  function rolAyarla(rol) {
    body.setAttribute("data-rol", rol);
    document.querySelectorAll(".rol-grup button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.rol === rol ? "true" : "false");
    });
    try { localStorage.setItem("egm-rol", rol); } catch (e) {}
  }
  document.querySelectorAll(".rol-grup button").forEach(function (b) {
    b.addEventListener("click", function () { rolAyarla(b.dataset.rol); });
  });
  rolAyarla(body.dataset.rolVarsayilan || kayitli || "yonetici");

  /* Sekmeler */
  document.querySelectorAll("[data-sekmeler]").forEach(function (grup) {
    var dugmeler = grup.querySelectorAll("[role=tab]");
    dugmeler.forEach(function (d) {
      d.addEventListener("click", function () {
        dugmeler.forEach(function (x) {
          x.setAttribute("aria-selected", x === d ? "true" : "false");
          var p = document.getElementById(x.getAttribute("aria-controls"));
          if (p) p.hidden = x !== d;
        });
      });
    });
  });

  /* Araç filtreleri */
  var filtreler = document.querySelectorAll("[data-filtre]");
  filtreler.forEach(function (f) {
    f.addEventListener("click", function () {
      filtreler.forEach(function (x) { x.setAttribute("aria-pressed", x === f ? "true" : "false"); });
      var d = f.dataset.filtre;
      document.querySelectorAll("[data-durum]").forEach(function (k) {
        k.hidden = !(d === "hepsi" || k.dataset.durum === d);
      });
    });
  });

  /* Adımlı akış */
  var adimDugmeleri = document.querySelectorAll(".adimlar button");
  if (adimDugmeleri.length) {
    var adimlar = document.querySelectorAll(".adim");
    function git(n) {
      adimlar.forEach(function (a, i) { a.hidden = i !== n; });
      adimDugmeleri.forEach(function (b, i) {
        if (i === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
        b.classList.toggle("tamam", i < n);
      });
      var bas = document.querySelector(".adimlar");
      if (bas) bas.scrollIntoView({ block: "nearest" });
      if (n === 4) imzaHazirla();
    }
    adimDugmeleri.forEach(function (b, i) { b.addEventListener("click", function () { git(i); }); });
    document.querySelectorAll("[data-git]").forEach(function (b) {
      b.addEventListener("click", function () { git(parseInt(b.dataset.git, 10)); });
    });
  }

  /* İmza alanı */
  var hazir = false;
  function imzaHazirla() {
    var c = document.getElementById("imza");
    if (!c || hazir || !c.offsetWidth) return;
    hazir = true;
    var ctx = c.getContext("2d");
    function boyut() {
      var r = c.getBoundingClientRect();
      var o = window.devicePixelRatio || 1;
      c.width = r.width * o; c.height = r.height * o;
      ctx.scale(o, o);
      ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#1F2328";
    }
    boyut();
    var ciziyor = false, son = null;
    function nokta(e) { var r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    c.addEventListener("pointerdown", function (e) { ciziyor = true; son = nokta(e); c.setPointerCapture(e.pointerId); });
    c.addEventListener("pointermove", function (e) {
      if (!ciziyor) return;
      var p = nokta(e);
      ctx.beginPath(); ctx.moveTo(son.x, son.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      son = p;
      var b = document.getElementById("imza-durum"); if (b) b.textContent = "İmza alındı";
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (t) { c.addEventListener(t, function () { ciziyor = false; }); });
    var temizle = document.getElementById("imza-temizle");
    if (temizle) temizle.addEventListener("click", function () {
      ctx.clearRect(0, 0, c.width, c.height);
      var b = document.getElementById("imza-durum"); if (b) b.textContent = "Müşteri imzası bekleniyor";
    });
  }
  imzaHazirla();

  /* Diyaloglar */
  document.querySelectorAll("[data-ac]").forEach(function (b) {
    b.addEventListener("click", function () {
      var d = document.getElementById(b.dataset.ac);
      if (!d) return;
      var baslik = d.querySelector("[data-hedef]");
      if (baslik && b.dataset.baslik) baslik.textContent = b.dataset.baslik;
      if (d.showModal) d.showModal();
    });
  });
  document.querySelectorAll("dialog [data-kapat]").forEach(function (b) {
    b.addEventListener("click", function () { b.closest("dialog").close(); });
  });

  /* Kalem silme (bakım) */
  document.querySelectorAll(".kalem .sil").forEach(function (b) {
    b.addEventListener("click", function () { var k = b.closest(".kalem"); if (k) k.remove(); });
  });
})();
