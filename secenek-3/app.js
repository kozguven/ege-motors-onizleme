/* Ege Motors — Seçenek 3 "Cepte Filo" ortak betik: ikonlar, gezinme, rol, sekmeler, küçük etkileşimler */
(function () {
  'use strict';

  /* Çizgi ikon seti (24x24, 1.8 kalınlık, yuvarlak uçlar) */
  var P = {
    panel: '<path d="M4 13.5a8 8 0 0 1 16 0"/><path d="M12 13.5l3.6-3.4"/><circle cx="12" cy="13.5" r="1.3"/><path d="M5 18h14"/>',
    moto: '<circle cx="6" cy="16.5" r="2.8"/><circle cx="18" cy="16.5" r="2.8"/><path d="M8.8 16.5h5.4l2.3-5.5"/><path d="M14.5 6.5h2.2l1.3 4.6"/><path d="M5 11.5h5.5l1.8 2.8"/>',
    arti: '<path d="M12 5v14M5 12h14"/>',
    anahtar: '<circle cx="8" cy="15" r="3.6"/><path d="M10.6 12.4L19 4m-3.2 3.2l2.2 2.2m-4.6.2l1.6 1.6"/>',
    lastik: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.2"/><path d="M12 4v3.5M12 16.5V20M4 12h3.5M16.5 12H20"/>',
    kasa: '<rect x="3.5" y="7" width="17" height="12" rx="2.5"/><path d="M3.5 11h17"/><path d="M8 7V5.5h8V7"/><circle cx="16.5" cy="15" r="1.2"/>',
    anahtarlik: '<path d="M14.7 6.3a3.8 3.8 0 0 0-5 4.9L4 16.9V20h3.1l.9-.9v-1.6h1.6l1-1v-1.6h1.6l1-1a3.8 3.8 0 0 0 4.9-5z"/>',
    stok: '<path d="M4 8.5L12 4l8 4.5v7L12 20l-8-4.5z"/><path d="M4 8.5l8 4.5 8-4.5M12 13v7"/>',
    daha: '<circle cx="5.5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18.5" cy="12" r="1.4"/>',
    liste: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 9h8M8 12.5h8M8 16h5"/>',
    ara: '<circle cx="10.5" cy="10.5" r="5.8"/><path d="M15 15l4.5 4.5"/>',
    kamera: '<path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.4"/>',
    telefon: '<path d="M6.5 4h3l1.5 4-2 1.3a10 10 0 0 0 5.7 5.7l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 6.2 2 2 0 0 1 6.5 4z"/>',
    belge: '<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5v4h4M9.5 12h6M9.5 15.5h6"/>',
    uyari: '<path d="M12 4.5l8.5 15h-17z"/><path d="M12 10v4.2M12 17.2v.1"/>',
    takvim: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    kilit: '<rect x="5.5" y="10.5" width="13" height="9.5" rx="2.2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    onay: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    kisi: '<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    degistir: '<path d="M5 9h12l-3-3M19 15H7l3 3"/>',
    uzat: '<circle cx="11" cy="13" r="6.5"/><path d="M11 9.5V13l2.4 1.6M17 4.5v4M15 6.5h4"/>',
    geri: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    ileri: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    pdf: '<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5v4h4M9.5 14.5h1.4a1.3 1.3 0 0 0 0-2.6H9.5v5"/>',
    kalem: '<path d="M5 19l1-4L15.5 5.5l3 3L9 18z"/><path d="M13.5 7.5l3 3"/>',
    bakim: '<path d="M14.5 5.5a4 4 0 0 0-5 5L4.5 15.5l4 4 5-5a4 4 0 0 0 5-5l-2.4 2.4-2.6-.6-.6-2.6z"/>',
    zil: '<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14z"/><path d="M10 20.5h4"/>',
    banka: '<path d="M4 9.5L12 5l8 4.5M5.5 10v7M9.5 10v7M14.5 10v7M18.5 10v7M4 19.5h16"/>',
    virman: '<path d="M4 8h13l-3.5-3.5M20 16H7l3.5 3.5"/>',
    cikis: '<path d="M10 5H5.5v14H10M14 8l4 4-4 4M18 12H9"/>',
    kapat: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
    ekran: '<rect x="4" y="4" width="7" height="7" rx="1.8"/><rect x="13" y="4" width="7" height="7" rx="1.8"/><rect x="4" y="13" width="7" height="7" rx="1.8"/><rect x="13" y="13" width="7" height="7" rx="1.8"/>',
    doblo: '<path d="M3.5 16.5V9.5l2.5-3.5h8.5l2 4h2.5l1.5 2v4.5z"/><circle cx="7.5" cy="16.5" r="2"/><circle cx="16.5" cy="16.5" r="2"/><path d="M6.5 10h7"/>'
  };
  function ikon(ad) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + (P[ad] || '') + '</svg>';
  }
  window.egeIkon = ikon;

  var root = document.documentElement;
  var body = document.body;
  var sayfa = body.getAttribute('data-sayfa') || '';

  /* Rol: Yönetici / Muhasebe / Bakımcı */
  var rol = 'yonetici';
  try { rol = localStorage.getItem('ege3-rol') || 'yonetici'; } catch (e) {}
  root.setAttribute('data-rol', rol);

  /* Üst çubuk */
  var ust = document.createElement('header');
  ust.className = 'ustbar';
  ust.innerHTML =
    '<a class="logo" href="index.html" aria-label="Ege Motors ana panel">' +
      '<svg class="logo-isaret" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#0B6E6E"/>' +
      '<path d="M8 24c4-3 8-3 12 0s8 3 12 0" stroke="#FBF7F0" stroke-width="3" fill="none" stroke-linecap="round"/>' +
      '<path d="M8 17c4-3 8-3 12 0s8 3 12 0" stroke="#F2654A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>' +
      '<span class="logo-ad">Ege Motors</span></a>' +
    '<div class="rol" role="group" aria-label="Kim olarak bakıyorsunuz">' +
      '<button type="button" data-rol="yonetici">Yönetici</button>' +
      '<button type="button" data-rol="muhasebe">Muhasebe</button>' +
      '<button type="button" data-rol="bakimci">Bakımcı</button>' +
    '</div>';
  body.insertBefore(ust, body.firstChild);

  function rolGuncelle() {
    ust.querySelectorAll('.rol button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-rol') === rol ? 'true' : 'false');
    });
  }
  ust.querySelectorAll('.rol button').forEach(function (b) {
    b.addEventListener('click', function () {
      rol = b.getAttribute('data-rol');
      root.setAttribute('data-rol', rol);
      try { localStorage.setItem('ege3-rol', rol); } catch (e) {}
      rolGuncelle();
    });
  });
  rolGuncelle();

  /* Gezinme: telefonda alt sekme çubuğu, tablet/masaüstünde sol ray */
  var ogeler = [
    { id: 'panel', ad: 'Panel', ikon: 'panel', href: 'index.html' },
    { id: 'araclar', ad: 'Araçlar', ikon: 'moto', href: 'araclar.html' },
    { id: 'kiralamalar', ad: 'Kiralamalar', ikon: 'anahtarlik', href: 'kiralamalar.html', ray: true },
    { id: 'yeni', ad: 'Yeni kiralama', ikon: 'arti', href: 'kiralama-yeni.html', buyuk: true },
    { id: 'bakim', ad: 'Bakım', ikon: 'bakim', href: 'bakim.html' },
    { id: 'stok', ad: 'Stok', ikon: 'stok', href: 'stok.html', ray: true },
    { id: 'finans', ad: 'Finans', ikon: 'kasa', href: 'finans.html', ray: true },
    { id: 'daha', ad: 'Daha fazla', ikon: 'daha', href: '#daha', sekme: true }
  ];
  var nav = document.createElement('nav');
  nav.className = 'gezinme';
  nav.setAttribute('aria-label', 'Ana menü');
  nav.innerHTML = ogeler.map(function (o) {
    var aktif = (o.id === sayfa) || (o.id === 'kiralamalar' && sayfa === 'iade');
    var sinif = 'gz' + (o.buyuk ? ' gz-arti' : '') + (o.ray ? ' yalniz-ray' : '') + (o.sekme ? ' yalniz-sekme' : '') + (o.id === 'finans' ? ' para' : '');
    return '<a class="' + sinif + '" href="' + o.href + '"' + (aktif ? ' aria-current="page"' : '') +
      (o.sekme ? ' aria-haspopup="true" aria-expanded="false"' : '') + '>' +
      '<span class="gz-ikon">' + ikon(o.ikon) + '</span><span class="gz-ad">' + o.ad + '</span></a>';
  }).join('');
  body.appendChild(nav);

  /* "Daha fazla" sayfası (telefon) */
  var daha = document.createElement('div');
  daha.className = 'alt-sayfa';
  daha.id = 'daha';
  daha.hidden = true;
  daha.innerHTML =
    '<div class="alt-sayfa-ic" role="dialog" aria-modal="true" aria-labelledby="daha-baslik">' +
      '<div class="alt-sayfa-bas"><h2 id="daha-baslik">Diğer ekranlar</h2>' +
      '<button type="button" class="ikon-dugme" data-kapat aria-label="Kapat">' + ikon('kapat') + '</button></div>' +
      '<ul class="daha-liste">' +
        '<li><a href="kiralamalar.html">' + ikon('anahtarlik') + '<span>Aktif kiralamalar</span></a></li>' +
        '<li><a href="iade.html">' + ikon('degistir') + '<span>İade al</span></a></li>' +
        '<li><a href="stok.html">' + ikon('stok') + '<span>Stok ve yedek parça</span></a></li>' +
        '<li class="para"><a href="finans.html">' + ikon('kasa') + '<span>Finans</span></a></li>' +
        '<li><a href="mobil.html">' + ikon('ekran') + '<span>Telefon ve tablet görünümleri</span></a></li>' +
      '</ul></div>';
  body.appendChild(daha);
  var dahaLink = nav.querySelector('a[href="#daha"]');
  function dahaAc(ac) {
    daha.hidden = !ac;
    dahaLink.setAttribute('aria-expanded', ac ? 'true' : 'false');
    if (ac) daha.querySelector('a').focus(); else dahaLink.focus();
  }
  dahaLink.addEventListener('click', function (e) { e.preventDefault(); dahaAc(daha.hidden); });
  daha.addEventListener('click', function (e) { if (e.target === daha || e.target.closest('[data-kapat]')) dahaAc(false); });

  /* Ekranlar düğmesi */
  var ekranlar = [
    ['index.html', 'Ana panel'], ['araclar.html', 'Araçlar'], ['arac.html', 'Araç kartı: 34 EGM 101'],
    ['kiralama-yeni.html', 'Yeni kiralama'], ['kiralamalar.html', 'Aktif kiralamalar'], ['iade.html', 'İade al'],
    ['bakim.html', 'Bakım'], ['stok.html', 'Stok'], ['finans.html', 'Finans'], ['mobil.html', 'Telefon ve tablet']
  ];
  var ek = document.createElement('div');
  ek.className = 'ekranlar';
  ek.innerHTML =
    '<button type="button" class="ekranlar-dugme" aria-expanded="false" aria-controls="ekranlar-liste">' + ikon('ekran') + '<span>Ekranlar</span></button>' +
    '<div class="ekranlar-liste" id="ekranlar-liste" hidden><ol>' +
      ekranlar.map(function (e) {
        var bu = location.pathname.split('/').pop() || 'index.html';
        return '<li><a href="' + e[0] + '"' + (bu === e[0] ? ' aria-current="page"' : '') + '>' + e[1] + '</a></li>';
      }).join('') +
    '</ol><a class="ekranlar-don" href="../index.html">Tüm seçeneklere dön</a></div>';
  body.appendChild(ek);
  var ekD = ek.querySelector('.ekranlar-dugme'), ekL = ek.querySelector('.ekranlar-liste');
  ekD.addEventListener('click', function () {
    var ac = ekL.hidden;
    ekL.hidden = !ac;
    ekD.setAttribute('aria-expanded', ac ? 'true' : 'false');
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!daha.hidden) dahaAc(false);
    if (!ekL.hidden) { ekL.hidden = true; ekD.setAttribute('aria-expanded', 'false'); ekD.focus(); }
  });

  /* Alt bilgi */
  var alt = document.createElement('footer');
  alt.className = 'altbilgi';
  alt.textContent = 'Tasarım önizlemesi · Webizmo';
  var main = document.querySelector('main');
  (main || body).appendChild(alt);

  /* data-i="ad" taşıyan her öğeye ikon bas */
  document.querySelectorAll('[data-i]').forEach(function (el) { el.insertAdjacentHTML('afterbegin', ikon(el.getAttribute('data-i'))); });

  /* Sekmeler */
  document.querySelectorAll('[data-sekmeler]').forEach(function (grup) {
    var dugmeler = grup.querySelectorAll('[role="tab"]');
    dugmeler.forEach(function (d, i) {
      d.addEventListener('click', function () { sec(d); });
      d.addEventListener('keydown', function (e) {
        var j = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
        if (j === null) return;
        var h = dugmeler[(j + dugmeler.length) % dugmeler.length];
        sec(h); h.focus();
      });
    });
    function sec(d) {
      dugmeler.forEach(function (x) {
        var on = x === d;
        x.setAttribute('aria-selected', on ? 'true' : 'false');
        x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
    }
  });

  /* Otopark: filonun bugünkü hâli, her araç bir kare */
  document.querySelectorAll('[data-otopark]').forEach(function (el) {
    var h = '';
    el.getAttribute('data-otopark').split(',').forEach(function (parca) {
      var p = parca.split(':'), n = +p[1];
      for (var i = 0; i < n; i++) h += '<span class="op op-' + p[0] + '">' + ikon('moto') + '</span>';
    });
    el.innerHTML = h;
  });

  /* Araç filtreleri */
  var filtre = document.querySelector('[data-filtre]');
  if (filtre) {
    var kartlar = document.querySelectorAll('[data-durum]');
    var arama = document.getElementById('plaka-ara');
    var secili = 'tumu', tur = 'motor';
    function uygula() {
      var q = (arama.value || '').toLocaleLowerCase('tr').replace(/\s+/g, '');
      var gorunen = 0;
      kartlar.forEach(function (k) {
        var ok = (secili === 'tumu' || k.getAttribute('data-durum') === secili) &&
          (k.getAttribute('data-tur') === tur) &&
          (!q || k.getAttribute('data-ara').toLocaleLowerCase('tr').replace(/\s+/g, '').indexOf(q) > -1);
        k.hidden = !ok;
        if (ok) gorunen++;
      });
      var bos = document.getElementById('bos-sonuc');
      if (bos) bos.hidden = gorunen > 0;
    }
    filtre.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        secili = b.getAttribute('data-f');
        filtre.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        uygula();
      });
    });
    document.querySelectorAll('[data-tur-sec]').forEach(function (b) {
      b.addEventListener('click', function () {
        tur = b.getAttribute('data-tur-sec');
        document.querySelectorAll('[data-tur-sec]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        uygula();
      });
    });
    arama.addEventListener('input', uygula);
    uygula();
  }

  /* Kiralama adımları */
  var akis = document.querySelector('[data-akis]');
  if (akis) {
    var adimlar = akis.querySelectorAll('.adim');
    var noktalar = document.querySelectorAll('.adim-cubuk li');
    var simdi = 0;
    function goster(i) {
      simdi = Math.max(0, Math.min(adimlar.length - 1, i));
      adimlar.forEach(function (a, j) { a.hidden = j !== simdi; });
      noktalar.forEach(function (n, j) {
        n.classList.toggle('bitti', j < simdi);
        if (j === simdi) n.setAttribute('aria-current', 'step'); else n.removeAttribute('aria-current');
      });
      var bas = adimlar[simdi].querySelector('h2');
      if (bas) { bas.tabIndex = -1; bas.focus({ preventScroll: true }); }
      window.scrollTo(0, 0);
      if (adimlar[simdi].querySelector('canvas')) imzaHazirla();
    }
    akis.addEventListener('click', function (e) {
      var ileri = e.target.closest('[data-ileri]'), geri = e.target.closest('[data-geri]');
      if (ileri) goster(simdi + 1);
      if (geri) goster(simdi - 1);
    });
    noktalar.forEach(function (n, j) {
      var b = n.querySelector('button');
      if (b) b.addEventListener('click', function () { goster(j); });
    });
    var bas = /adim=(\d)/.exec(location.search);
    adimlar.forEach(function (a, j) { a.hidden = j !== 0; });
    if (bas) goster(+bas[1] - 1);
  }

  /* Teslim fotoğrafı rehberi */
  document.querySelectorAll('[data-foto]').forEach(function (b) {
    b.addEventListener('click', function () {
      var taraf = b.getAttribute('data-foto');
      var kutu = b.closest('[data-rehber]');
      kutu.querySelectorAll('[data-foto="' + taraf + '"], [data-foto-kutu="' + taraf + '"]').forEach(function (x) { x.classList.add('cekildi'); });
      b.setAttribute('aria-pressed', 'true');
      var sayac = kutu.querySelector('[data-sayac]');
      if (sayac) sayac.textContent = kutu.querySelectorAll('.rehber-pin.cekildi').length;
    });
  });

  /* İmza alanı */
  var imzaKuruldu = false;
  function imzaHazirla() {
    var c = document.getElementById('imza');
    if (!c || imzaKuruldu) return;
    imzaKuruldu = true;
    var ctx = c.getContext('2d');
    function boyutla() {
      var r = c.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      c.width = r.width * d; c.height = r.height * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
      ctx.lineWidth = 2.6; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#14213D';
    }
    boyutla();
    var ciz = false, son = null;
    function nokta(e) { var r = c.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
    c.addEventListener('pointerdown', function (e) { ciz = true; son = nokta(e); c.setPointerCapture(e.pointerId); c.parentNode.classList.add('imzali'); });
    c.addEventListener('pointermove', function (e) {
      if (!ciz) return;
      var n = nokta(e);
      ctx.beginPath(); ctx.moveTo(son.x, son.y); ctx.lineTo(n.x, n.y); ctx.stroke(); son = n;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) { c.addEventListener(t, function () { ciz = false; }); });
    var sil = document.querySelector('[data-imza-sil]');
    if (sil) sil.addEventListener('click', function () { ctx.clearRect(0, 0, c.width, c.height); c.parentNode.classList.remove('imzali'); });
  }
  imzaHazirla();

  /* "Plaka + tarih → kimdeydi" ve bakımda plaka sorgusu: örnek sonucu göster */
  document.querySelectorAll('[data-sorgu]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var s = document.getElementById(f.getAttribute('data-sorgu'));
      if (s) { s.hidden = false; s.setAttribute('tabindex', '-1'); s.focus(); }
    });
  });

  /* Bakım: "Bakımda / Kullanım dışı" düğmesi */
  document.querySelectorAll('[data-secim]').forEach(function (g) {
    g.querySelectorAll('button').forEach(function (b) {
      b.addEventListener('click', function () {
        g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
  });
})();
