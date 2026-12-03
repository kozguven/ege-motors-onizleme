/* Ege Motors ön tasarım v2: rol, menü, sekme, filtre, adım, imza, diyalog */
(function () {
  var body = document.body;

  /* Rol seçici: Yönetici / Muhasebe / Bakımcı */
  var KISI = { yonetici: ["AB", "Ali Bey"], muhasebe: ["ZH", "Zeynep Hanım"], bakimci: ["UH", "Usta Hakan"] };
  var kayitli = null;
  try { kayitli = localStorage.getItem("egm2-rol"); } catch (e) {}
  function rolAyarla(rol) {
    if (!KISI[rol]) rol = "yonetici";
    body.setAttribute("data-rol", rol);
    document.querySelectorAll(".rol-grup button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.rol === rol ? "true" : "false");
    });
    var av = document.querySelector("[data-avatar]"), ad = document.querySelector("[data-kullanici]");
    if (av) av.textContent = KISI[rol][0];
    if (ad) ad.textContent = KISI[rol][1];
    document.querySelectorAll("[data-selam]").forEach(function (s) { s.textContent = "Günaydın " + KISI[rol][1]; });
    try { localStorage.setItem("egm2-rol", rol); } catch (e) {}
  }
  document.querySelectorAll(".rol-grup button").forEach(function (b) {
    b.addEventListener("click", function () { rolAyarla(b.dataset.rol); });
  });
  rolAyarla(kayitli || "yonetici");

  /* Telefon/tablet menüsü */
  document.querySelectorAll("[data-menu-ac]").forEach(function (b) {
    b.addEventListener("click", function () { body.classList.add("menu-acik"); });
  });
  document.querySelectorAll("[data-menu-kapat]").forEach(function (b) {
    b.addEventListener("click", function () { body.classList.remove("menu-acik"); });
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") body.classList.remove("menu-acik"); });

  /* Sekmeler */
  document.querySelectorAll("[data-sekmeler]").forEach(function (grup) {
    var dugmeler = grup.querySelectorAll("[role=tab]");
    function ac(d) {
      dugmeler.forEach(function (x) {
        x.setAttribute("aria-selected", x === d ? "true" : "false");
        var p = document.getElementById(x.getAttribute("aria-controls"));
        if (p) p.hidden = x !== d;
      });
    }
    dugmeler.forEach(function (d) { d.addEventListener("click", function () { ac(d); }); });
    if (location.hash) {
      dugmeler.forEach(function (d) { if ("#" + d.getAttribute("aria-controls") === location.hash) ac(d); });
    }
  });

  /* Filtre çipleri */
  document.querySelectorAll("[data-filtre-grup]").forEach(function (grup) {
    var hedef = document.querySelectorAll(grup.dataset.filtreGrup + " [data-durum]");
    var dug = grup.querySelectorAll("[data-filtre]");
    dug.forEach(function (f) {
      f.addEventListener("click", function () {
        dug.forEach(function (x) { x.setAttribute("aria-pressed", x === f ? "true" : "false"); });
        var d = f.dataset.filtre;
        hedef.forEach(function (k) { k.hidden = !(d === "hepsi" || k.dataset.durum.split(" ").indexOf(d) > -1); });
      });
    });
  });

  /* Adımlı akış */
  var adimDugmeleri = document.querySelectorAll(".adimlar button");
  if (adimDugmeleri.length) {
    var adimlar = document.querySelectorAll(".adim");
    var git = function (n) {
      adimlar.forEach(function (a, i) { a.hidden = i !== n; });
      adimDugmeleri.forEach(function (b, i) {
        if (i === n) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
        b.classList.toggle("tamam", i < n);
      });
      var bas = document.querySelector(".adimlar");
      if (bas && bas.getBoundingClientRect().top < 0) bas.scrollIntoView({ block: "start" });
      if (adimlar[n] && adimlar[n].querySelector("#imza")) imzaHazirla();
    };
    adimDugmeleri.forEach(function (b, i) { b.addEventListener("click", function () { git(i); }); });
    document.querySelectorAll("[data-git]").forEach(function (b) {
      b.addEventListener("click", function () { git(parseInt(b.dataset.git, 10)); });
    });
  }

  /* İmza alanı (kalem / parmak) */
  var hazir = false;
  function imzaHazirla() {
    var c = document.getElementById("imza");
    if (!c || hazir || !c.offsetWidth) return;
    hazir = true;
    var ctx = c.getContext("2d");
    var r = c.getBoundingClientRect(), o = window.devicePixelRatio || 1;
    c.width = r.width * o; c.height = r.height * o;
    ctx.scale(o, o);
    ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#0C2340";
    var ciziyor = false, son = null;
    function nokta(e) { var b = c.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top }; }
    var durum = document.getElementById("imza-durum");
    c.addEventListener("pointerdown", function (e) { ciziyor = true; son = nokta(e); c.setPointerCapture(e.pointerId); });
    c.addEventListener("pointermove", function (e) {
      if (!ciziyor) return;
      var p = nokta(e);
      ctx.beginPath(); ctx.moveTo(son.x, son.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      son = p;
      if (durum) durum.textContent = "İmza alındı";
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (t) { c.addEventListener(t, function () { ciziyor = false; }); });
    var temizle = document.getElementById("imza-temizle");
    if (temizle) temizle.addEventListener("click", function () {
      ctx.clearRect(0, 0, c.width, c.height);
      if (durum) durum.textContent = "Müşteri imzası bekleniyor";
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

  /* Bakım kalemi silme */
  document.querySelectorAll(".kalem .sil").forEach(function (b) {
    b.addEventListener("click", function () { var k = b.closest(".kalem"); if (k) k.remove(); });
  });

  /* Hasar: "Ödeme geldi" ve "Dosya kapandı" tikleri satır durumunu günceller */
  document.querySelectorAll(".hasar-satir").forEach(function (s) {
    var odeme = s.querySelector("[data-odeme]"), kapandi = s.querySelector("[data-kapandi]"), not = s.querySelector("[data-hasar-not]");
    function guncelle() {
      if (!odeme || !kapandi) return;
      s.classList.toggle("kapali", kapandi.checked);
      if (not) not.textContent = odeme.checked ? "Gelir kaydı oluşturuldu" : "Ödeme bekleniyor";
    }
    [odeme, kapandi].forEach(function (x) { if (x) x.addEventListener("change", guncelle); });
  });
})();
