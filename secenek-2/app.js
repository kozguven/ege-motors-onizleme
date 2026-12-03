/* Ege Motors — Seçenek 2 küçük etkileşimler (prototip) */
(function () {
  var body = document.body;
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };

  /* rol görünümü */
  var ROL = { yonetici: ["Ali Bey", "Yönetici"], muhasebe: ["Zeynep Hanım", "Muhasebe"], bakimci: ["Usta Hakan", "Teknik bakımcı"] };
  var rolSec = $("#rol");
  function rolUygula(r) {
    if (!ROL[r]) r = "yonetici";
    body.setAttribute("data-rol", r);
    if (rolSec) rolSec.value = r;
    var ad = $("#kim-ad"), rl = $("#kim-rol");
    if (ad) ad.textContent = ROL[r][0];
    if (rl) rl.textContent = ROL[r][1];
    $$("[data-rol-sec]").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-rol-sec") === r ? "true" : "false"); });
  }
  var kayitli = null;
  try { kayitli = localStorage.getItem("egm-rol"); } catch (e) {}
  var urlRol = (location.search.match(/rol=(\w+)/) || [])[1];
  rolUygula(urlRol || kayitli || "yonetici");
  if (rolSec) rolSec.addEventListener("change", function () {
    rolUygula(rolSec.value);
    try { localStorage.setItem("egm-rol", rolSec.value); } catch (e) {}
  });

  /* telefonda menü */
  var menuBtn = $(".menu-ac");
  function menu(ac) {
    body.classList.toggle("menu-acik", ac);
    if (menuBtn) menuBtn.setAttribute("aria-expanded", ac ? "true" : "false");
  }
  if (menuBtn) menuBtn.addEventListener("click", function () { menu(!body.classList.contains("menu-acik")); });
  var menuBtn2 = $(".menu-ac2");
  if (menuBtn2) menuBtn2.addEventListener("click", function () { menu(!body.classList.contains("menu-acik")); });
  $$("[data-menu-kapat]").forEach(function (p) { p.addEventListener("click", function () { menu(false); }); });

  /* Ekranlar düğmesi */
  var ek = $(".ekranlar > button"), liste = $("#ekranlar-liste");
  if (ek && liste) {
    ek.addEventListener("click", function () {
      var ac = liste.hidden;
      liste.hidden = !ac;
      ek.setAttribute("aria-expanded", ac ? "true" : "false");
    });
    document.addEventListener("click", function (e) {
      if (!liste.hidden && !e.target.closest(".ekranlar")) { liste.hidden = true; ek.setAttribute("aria-expanded", "false"); }
    });
  }

  /* klavye kısayolları: / ara, N yeni kiralama, B bakım, Esc kapat */
  document.addEventListener("keydown", function (e) {
    var t = e.target, yaziyor = /INPUT|TEXTAREA|SELECT/.test(t.tagName) || t.isContentEditable;
    if (e.key === "Escape") { menu(false); if (liste) liste.hidden = true; if (yaziyor) t.blur(); return; }
    if (yaziyor || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === "/") { var a = $("#plaka-ara"); if (a) { e.preventDefault(); a.focus(); } }
    else if (e.key === "n" || e.key === "N") location.href = "kiralama-yeni.html";
    else if (e.key === "b" || e.key === "B") location.href = "bakim.html";
  });

  /* sekmeler */
  $$("[role=tablist]").forEach(function (tl) {
    var sekmeler = $$("[role=tab]", tl);
    function sec(s) {
      sekmeler.forEach(function (x) {
        var on = x === s;
        x.setAttribute("aria-selected", on ? "true" : "false");
        x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute("aria-controls"));
        if (p) p.hidden = !on;
      });
    }
    sekmeler.forEach(function (s, i) {
      s.addEventListener("click", function () { sec(s); });
      s.addEventListener("keydown", function (e) {
        var j = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
        if (j === null) return;
        var n = sekmeler[(j + sekmeler.length) % sekmeler.length];
        n.focus(); sec(n);
      });
    });
  });

  /* tekli seçim grupları (filtre, ödeme şekli vb.) */
  $$("[data-grup]").forEach(function (g) {
    var bs = $$("button[aria-pressed]", g);
    bs.forEach(function (b) {
      b.addEventListener("click", function () {
        bs.forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        var f = b.getAttribute("data-filtre");
        if (f !== null) {
          $$("[data-durum]", document.getElementById(g.getAttribute("data-grup"))).forEach(function (tr) {
            tr.hidden = !(f === "" || tr.getAttribute("data-durum") === f);
          });
        }
      });
    });
  });

  /* satır seçimi → sağ detay paneli */
  $$("tr[data-detay]").forEach(function (tr) {
    tr.classList.add("sec");
    tr.tabIndex = 0;
    function goster() {
      $$("tr.secili", tr.parentNode).forEach(function (x) { x.classList.remove("secili"); x.removeAttribute("aria-selected"); });
      tr.classList.add("secili");
      tr.setAttribute("aria-selected", "true");
      var v;
      try { v = JSON.parse(tr.getAttribute("data-detay")); } catch (e) { return; }
      Object.keys(v).forEach(function (k) {
        $$('[data-alan="' + k + '"]').forEach(function (el) {
          if (el.tagName === "IMG") { el.src = v[k]; }
          else if (el.tagName === "A" && k === "link") { el.href = v[k]; }
          else { el.innerHTML = v[k]; }
        });
      });
    }
    tr.addEventListener("click", function (e) { if (!e.target.closest("a,button")) goster(); });
    tr.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); goster(); } });
  });

  /* adımlı kiralama */
  var adimlar = $$(".adimlar button");
  if (adimlar.length) {
    var simdi = 0;
    function git(i) {
      simdi = Math.max(0, Math.min(adimlar.length - 1, i));
      adimlar.forEach(function (b, j) {
        b.classList.toggle("tamam", j < simdi);
        if (j === simdi) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
      });
      $$(".adim").forEach(function (a, j) { a.hidden = j !== simdi; });
      var geri = $("[data-geri]"), ileri = $("[data-ileri]");
      if (geri) geri.disabled = simdi === 0;
      if (ileri) ileri.textContent = ileri.getAttribute("data-ad" + simdi) || "Devam et";
      if (ileri) ileri.hidden = simdi === adimlar.length - 1;
      if (window.imzaBoyut && simdi === 4) window.imzaBoyut();
    }
    adimlar.forEach(function (b, i) { b.addEventListener("click", function () { git(i); }); });
    var g = $("[data-geri]"), il = $("[data-ileri]");
    if (g) g.addEventListener("click", function () { git(simdi - 1); });
    if (il) il.addEventListener("click", function () { git(simdi + 1); window.scrollTo(0, 0); });
    var bas = parseInt((location.hash.match(/adim(\d)/) || [])[1], 10);
    git(isNaN(bas) ? 0 : bas - 1);
  }

  /* imza alanı */
  var cv = $("#imza");
  if (cv) {
    var ctx = cv.getContext("2d"), cizer = false, son = null, bos = true;
    window.imzaBoyut = function () {
      var r = cv.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      if (!r.width) return;
      var eski = bos ? null : cv.toDataURL();
      cv.width = r.width * d; cv.height = r.height * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.lineWidth = 2.2; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.strokeStyle = "#142032";
      if (eski) { var im = new Image(); im.onload = function () { ctx.drawImage(im, 0, 0, r.width, r.height); }; im.src = eski; }
    };
    window.imzaBoyut();
    window.addEventListener("resize", window.imzaBoyut);
    function nokta(e) { var r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    cv.addEventListener("pointerdown", function (e) { cizer = true; son = nokta(e); cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", function (e) {
      if (!cizer) return;
      var p = nokta(e);
      ctx.beginPath(); ctx.moveTo(son.x, son.y); ctx.lineTo(p.x, p.y); ctx.stroke();
      son = p; bos = false;
      var d = $("#imza-durum"); if (d) d.textContent = "İmza alındı";
    });
    ["pointerup", "pointercancel"].forEach(function (t) { cv.addEventListener(t, function () { cizer = false; }); });
    var sil = $("#imza-sil");
    if (sil) sil.addEventListener("click", function () {
      ctx.clearRect(0, 0, cv.width, cv.height); bos = true;
      var d = $("#imza-durum"); if (d) d.textContent = "Müşteri kalemle bu alana imzalar";
    });
  }
})();
