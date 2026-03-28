/* ============================================================
   HİKMET ATÖLYESİ - Ana Uygulama & Yönlendirme
   ============================================================ */

window.HikmetApp = (function () {

  /* ---------- URL Yardımcıları ---------- */
  function params() {
    return new URLSearchParams(window.location.search);
  }
  function p(key) {
    return params().get(key);
  }

  /* ---------- Ortak: header puan widget güncelle ---------- */
  function headerGuncelle() {
    if (!window.HikmetStorage) return;
    var puan = HikmetStorage.toplamPuanAl();
    var rutbe = window.HikmetGamification ? HikmetGamification.rutbeHesapla(puan) : { ad: 'Talip', emoji: '🌱' };
    var puanEl = document.getElementById('header-puan');
    var rutbeEl = document.getElementById('header-rutbe');
    if (puanEl) puanEl.textContent = puan;
    if (rutbeEl) rutbeEl.textContent = (rutbe.emoji || '') + ' ' + rutbe.isim;
  }

  /* ---------- Breadcrumb render ---------- */
  function breadcrumb(items) {
    var area = document.getElementById('breadcrumb-area');
    if (!area) return;
    area.innerHTML = '<nav class="breadcrumb">' +
      items.map(function (item, i) {
        if (i === items.length - 1) {
          return '<span class="breadcrumb-current">' + item.label + '</span>';
        }
        return '<a href="' + item.href + '" class="breadcrumb-link">' + item.label + '</a>' +
               '<span class="breadcrumb-sep">›</span>';
      }).join('') +
      '</nav>';
  }

  /* ---------- Veri dosyası yükle ---------- */
  function veriYukle(sinif, kitap, callback) {
    var key = sinif + '-' + kitap;
    if (window.HIKMET_DATA && window.HIKMET_DATA[key]) {
      callback(window.HIKMET_DATA[key]);
      return;
    }
    var script = document.createElement('script');
    script.src = 'js/data/sinif' + sinif + '/' + kitap + '.js';
    script.onload = function () {
      callback(window.HIKMET_DATA ? window.HIKMET_DATA[key] : null);
    };
    script.onerror = function () {
      console.warn('Veri dosyası yüklenemedi:', script.src);
      callback(null);
    };
    document.head.appendChild(script);
  }

  /* ---------- Kitap metadata ---------- */
  var KITAPLAR = {
    dkab:   { ad: 'Din Kültürü ve Ahlak Bilgisi', kisa: 'DKAB',   emoji: '🕌', renk: 'dkab'   },
    ph:     { ad: 'Peygamberimizin Hayatı',        kisa: 'Siyer',  emoji: '🌙', renk: 'ph'     },
    kuran:  { ad: "Kur'an-ı Kerim",                kisa: "Kur'an", emoji: '📖', renk: 'kuran'  },
    arapca: { ad: 'Arapça',                        kisa: 'Arapça', emoji: '🔤', renk: 'arapca' }
  };

  var OYUN_META = {
    'bilgi-kartlari': { ad: 'Bilgi Kartları',   emoji: '🃏', aciklama: '3D dönen kartlarla kavramları öğren' },
    'dogru-yanlis':   { ad: 'Doğru / Yanlış',   emoji: '⚡', aciklama: 'Doğru ya da yanlış kararını ver' },
    'bilgi-yarismasi':{ ad: 'Bilgi Yarışması',  emoji: '🧠', aciklama: 'Çoktan seçmeli sorularla yarış' },
    eslestirme:       { ad: 'Eşleştirme',        emoji: '🔗', aciklama: 'Terim ve tanımları eşleştir' },
    siralama:         { ad: 'Sıralama',           emoji: '↕️', aciklama: 'Sürükle-bırak ile doğru sıralamayı bul' },
    testler:          { ad: 'Kapsamlı Test',      emoji: '📝', aciklama: '20 soruluk ünite testi' },
    bulmaca:          { ad: 'Kelime Bulmaca',     emoji: '🔍', aciklama: 'Kelime arama bulmacası' }
  };

  /* ---------- Oyun sınıfı haritası ---------- */
  var OYUN_SINIFLARI = {
    'bilgi-kartlari': function () { return window.BilgiKartlariOyunu; },
    'dogru-yanlis':   function () { return window.DogruYanlisOyunu;   },
    'bilgi-yarismasi':function () { return window.BilgiYarismasi;     },
    eslestirme:       function () { return window.EslestirmeOyunu;    },
    siralama:         function () { return window.SiralamaOyunu;      },
    testler:          function () { return window.TestlerOyunu;       },
    bulmaca:          function () { return window.BulmacaOyunu;       }
  };

  /* ============================================================
     initSinif — sinif.html
  ============================================================ */
  function initSinif() {
    var sinif = p('sinif') || '5';
    document.title = sinif + '. Sınıf — Hikmet Atölyesi';

    headerGuncelle();

    breadcrumb([
      { label: 'Ana Sayfa', href: 'index.html' },
      { label: sinif + '. Sınıf' }
    ]);

    // Page title
    var titleEl = document.getElementById('page-title');
    var subtitleEl = document.getElementById('page-subtitle');
    if (titleEl) titleEl.textContent = sinif + '. Sınıf';
    if (subtitleEl) subtitleEl.textContent = '4 ders kitabı · Tüm üniteler';

    // Profile panel
    _profilPanelGuncelle();

    // Render book cards
    var grid = document.getElementById('books-grid');
    if (!grid) return;
    grid.innerHTML = '';

    var kitaplar = ['dkab', 'ph', 'kuran', 'arapca'];
    kitaplar.forEach(function (kitap) {
      var meta = KITAPLAR[kitap];
      var ilerleme = _kitapIlerlemesi(sinif, kitap);
      var pct = ilerleme.pct;
      var card = document.createElement('a');
      card.href = 'kitap.html?sinif=' + sinif + '&kitap=' + kitap;
      card.className = 'book-card reveal';
      card.setAttribute('data-book', kitap);
      card.innerHTML =
        '<div class="book-card-emoji">' + meta.emoji + '</div>' +
        '<div class="book-card-body">' +
          '<div class="book-card-title">' + meta.ad + '</div>' +
          '<div class="book-card-meta">' + sinif + '. Sınıf · ' + meta.kisa + '</div>' +
          '<div class="progress-bar" style="margin-top:.75rem">' +
            '<div class="progress-fill" style="width:' + pct + '%"></div>' +
          '</div>' +
          '<div style="font-size:.75rem;color:var(--text-tertiary);margin-top:.35rem">' + Math.round(pct) + '% tamamlandı</div>' +
        '</div>' +
        '<div class="book-card-arrow">→</div>';
      grid.appendChild(card);
    });

    // Re-observe new reveal elements
    _revealObserve();

    // Stats
    var statsEl = document.getElementById('dashboard-stats');
    if (statsEl && window.HikmetStorage) {
      var stats = HikmetStorage.istatistikAl();
      var puan = HikmetStorage.toplamPuanAl();
      statsEl.innerHTML =
        '<div class="dash-stat"><span class="dash-stat-val">' + (stats.toplamOyun || 0) + '</span><span class="dash-stat-label">Oyun</span></div>' +
        '<div class="dash-stat"><span class="dash-stat-val">' + (stats.hizliCevap || 0) + '</span><span class="dash-stat-label">Hızlı Cevap</span></div>' +
        '<div class="dash-stat"><span class="dash-stat-val">' + puan + '</span><span class="dash-stat-label">Puan</span></div>';
    }
  }

  /* ============================================================
     initKitap — kitap.html
  ============================================================ */
  function initKitap() {
    var sinif = p('sinif') || '5';
    var kitap = p('kitap') || 'dkab';
    var uniteIndex = p('unite') ? parseInt(p('unite')) - 1 : null;
    var meta = KITAPLAR[kitap] || KITAPLAR.dkab;

    document.title = meta.ad + ' — Hikmet Atölyesi';
    headerGuncelle();

    breadcrumb([
      { label: 'Ana Sayfa', href: 'index.html' },
      { label: sinif + '. Sınıf', href: 'sinif.html?sinif=' + sinif },
      { label: meta.kisa }
    ]);

    // Book header
    var iconEl = document.getElementById('book-icon');
    var titleEl = document.getElementById('page-title');
    var metaEl = document.getElementById('book-meta');
    if (iconEl) iconEl.textContent = meta.emoji;
    if (titleEl) titleEl.textContent = meta.ad;
    if (metaEl) metaEl.textContent = sinif + '. Sınıf';

    // Load data
    veriYukle(sinif, kitap, function (veri) {
      if (!veri || !veri.uniteler) {
        var list = document.getElementById('units-list');
        if (list) list.innerHTML = '<p style="color:var(--text-secondary);padding:2rem;text-align:center">Veri bulunamadı.</p>';
        return;
      }

      // Progress bar for book
      var progArea = document.getElementById('book-progress-area');
      if (progArea) {
        var ilerleme = _kitapIlerlemesi(sinif, kitap);
        progArea.innerHTML =
          '<div class="progress-bar" style="width:200px">' +
            '<div class="progress-fill" style="width:' + ilerleme.pct + '%"></div>' +
          '</div>' +
          '<span style="font-size:.8rem;color:var(--text-tertiary);margin-left:.5rem">' + Math.round(ilerleme.pct) + '%</span>';
      }

      _renderUniteler(sinif, kitap, veri.uniteler);

      // If unite param given, auto-show that unit
      if (uniteIndex !== null && uniteIndex >= 0 && uniteIndex < veri.uniteler.length) {
        setTimeout(function () {
          _uniteDetayGoster(sinif, kitap, veri.uniteler[uniteIndex], uniteIndex);
          var uniteEl = document.getElementById('unite-item-' + uniteIndex);
          if (uniteEl) uniteEl.classList.add('active');
        }, 100);
      }
    });
  }

  function _renderUniteler(sinif, kitap, uniteler) {
    var list = document.getElementById('units-list');
    if (!list) return;
    list.innerHTML = '';
    var label = document.getElementById('units-label');
    if (label) label.textContent = uniteler.length + ' Ünite';

    uniteler.forEach(function (unite, i) {
      var ilerleme = _uniteIlerlemesi(sinif, kitap, i + 1);
      var item = document.createElement('div');
      item.className = 'unite-item reveal';
      item.id = 'unite-item-' + i;

      var oyunSayisi = _oyunSayisiHesapla(unite);
      var tamamlanan = ilerleme.tamamlanan;

      item.innerHTML =
        '<div class="unite-item-inner" onclick="window.HikmetApp._uniteToggle(' + i + ')">' +
          '<div class="unite-number">' + (i + 1) + '</div>' +
          '<div class="unite-info">' +
            '<div class="unite-title">' + unite.ad + '</div>' +
            '<div class="unite-meta">' + oyunSayisi + ' oyun türü · ' + tamamlanan + '/' + oyunSayisi + ' tamamlandı</div>' +
          '</div>' +
          '<div class="unite-progress-chips" id="unite-chips-' + i + '">' +
            _oyunChipleri(sinif, kitap, i + 1, unite) +
          '</div>' +
          '<div class="unite-chevron" id="unite-chevron-' + i + '">›</div>' +
        '</div>';

      list.appendChild(item);

      // Store data for toggle
      item._unite = unite;
      item._index = i;
      item._sinif = sinif;
      item._kitap = kitap;
    });

    _revealObserve();
  }

  // Exposed for onclick
  var _aktifUniteIndex = null;
  function _uniteToggle(index) {
    var items = document.querySelectorAll('.unite-item');
    var detayArea = document.getElementById('unit-detail-area');
    var chevron = document.getElementById('unite-chevron-' + index);
    var item = document.getElementById('unite-item-' + index);

    // If same unite clicked, collapse
    if (_aktifUniteIndex === index) {
      if (detayArea) detayArea.style.display = 'none';
      items.forEach(function (el) { el.classList.remove('active'); });
      var allChevrons = document.querySelectorAll('.unite-chevron');
      allChevrons.forEach(function (c) { c.style.transform = ''; });
      _aktifUniteIndex = null;
      return;
    }

    // Mark active
    items.forEach(function (el) { el.classList.remove('active'); });
    var allChevrons = document.querySelectorAll('.unite-chevron');
    allChevrons.forEach(function (c) { c.style.transform = ''; });
    if (item) item.classList.add('active');
    if (chevron) chevron.style.transform = 'rotate(90deg)';
    _aktifUniteIndex = index;

    // Get data from stored items
    var itemEl = document.getElementById('unite-item-' + index);
    if (!itemEl || !itemEl._unite) return;
    _uniteDetayGoster(itemEl._sinif, itemEl._kitap, itemEl._unite, index);

    // Scroll to detail
    setTimeout(function () {
      if (detayArea) detayArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  }

  function _uniteDetayGoster(sinif, kitap, unite, index) {
    var detayArea = document.getElementById('unit-detail-area');
    var labelEl = document.getElementById('unit-detail-label');
    var subEl = document.getElementById('unit-detail-sub');
    var grid = document.getElementById('game-types-grid');
    if (!detayArea || !grid) return;

    detayArea.style.display = 'block';
    if (labelEl) labelEl.textContent = unite.ad;
    if (subEl) subEl.textContent = 'Bir oyun türü seç';

    var oyunlar = [
      'bilgi-kartlari', 'dogru-yanlis', 'bilgi-yarismasi',
      'eslestirme', 'siralama', 'testler', 'bulmaca'
    ];

    grid.innerHTML = '';
    oyunlar.forEach(function (oyunKey) {
      var meta = OYUN_META[oyunKey];
      var veriKey = _oyunVeriKey(oyunKey);
      var veri = window.HIKMET_DATA && window.HIKMET_DATA[sinif + '-' + kitap];
      var uniteVeriObj = veri && veri.uniteler && veri.uniteler[index] && veri.uniteler[index][veriKey];
      var mevcut = oyunKey === 'bulmaca'
        ? !!(uniteVeriObj && uniteVeriObj.kelimeler && uniteVeriObj.kelimeler.length > 0)
        : !!(uniteVeriObj && Array.isArray(uniteVeriObj) && uniteVeriObj.length > 0);
      var tamamlandi = _oyunTamamlandi(sinif, kitap, index + 1, oyunKey);

      var btn = document.createElement('a');
      btn.className = 'game-type-btn reveal' + (mevcut ? '' : ' disabled') + (tamamlandi ? ' completed' : '');
      if (mevcut) {
        btn.href = 'oyun.html?sinif=' + sinif + '&kitap=' + kitap + '&unite=' + (index + 1) + '&oyun=' + oyunKey;
      }
      btn.innerHTML =
        '<div class="game-type-emoji">' + meta.emoji + '</div>' +
        '<div class="game-type-name">' + meta.ad + '</div>' +
        '<div class="game-type-desc">' + meta.aciklama + '</div>' +
        (tamamlandi ? '<div class="game-type-done">✓</div>' : '') +
        (!mevcut ? '<div class="game-type-empty">Yakında</div>' : '');
      grid.appendChild(btn);
    });

    _revealObserve();
  }

  /* ============================================================
     initOyun — oyun.html
  ============================================================ */
  function initOyun() {
    var sinif = p('sinif') || '5';
    var kitap = p('kitap') || 'dkab';
    var unite = parseInt(p('unite') || '1');
    var oyun = p('oyun') || 'bilgi-kartlari';

    var kitapMeta = KITAPLAR[kitap] || KITAPLAR.dkab;
    var oyunMeta = OYUN_META[oyun] || OYUN_META['bilgi-kartlari'];

    document.title = oyunMeta.ad + ' — ' + kitapMeta.kisa + ' ' + sinif + '. Sınıf — Hikmet Atölyesi';
    headerGuncelle();

    breadcrumb([
      { label: 'Ana Sayfa', href: 'index.html' },
      { label: sinif + '. Sınıf', href: 'sinif.html?sinif=' + sinif },
      { label: kitapMeta.kisa, href: 'kitap.html?sinif=' + sinif + '&kitap=' + kitap },
      { label: oyunMeta.ad }
    ]);

    var titleEl = document.getElementById('game-title');
    var metaEl = document.getElementById('game-meta');
    if (titleEl) titleEl.textContent = oyunMeta.emoji + ' ' + oyunMeta.ad;
    if (metaEl) metaEl.textContent = kitapMeta.ad + ' · ' + sinif + '. Sınıf · Ünite ' + unite;

    // Load data then start game
    veriYukle(sinif, kitap, function (veri) {
      var container = document.getElementById('game-container');
      if (!container) return;

      if (!veri || !veri.uniteler || !veri.uniteler[unite - 1]) {
        container.innerHTML = '<p style="text-align:center;color:var(--text-secondary);padding:3rem;">Veri bulunamadı.</p>';
        return;
      }

      var uniteVeri = veri.uniteler[unite - 1];
      var OyunSinifi = OYUN_SINIFLARI[oyun] ? OYUN_SINIFLARI[oyun]() : null;

      if (!OyunSinifi) {
        container.innerHTML = '<p style="text-align:center;color:var(--text-secondary);padding:3rem;">Oyun türü bulunamadı.</p>';
        return;
      }

      container.innerHTML = '';

      var oyunInstance = new OyunSinifi({
        sinif: sinif,
        kitap: kitap,
        unite: unite,
        oyun: oyun,
        veri: uniteVeri,
        konteyner: container
      });

      oyunInstance.baslat();

      // Update header after score changes
      container.addEventListener('hikmet:puanGuncellendi', headerGuncelle);
    });
  }

  /* ============================================================
     Yardımcı Fonksiyonlar
  ============================================================ */
  function _oyunVeriKey(oyun) {
    var map = {
      'bilgi-kartlari': 'bilgiKartlari',
      'dogru-yanlis': 'dogruYanlis',
      'bilgi-yarismasi': 'bilgiYarismasi',
      'eslestirme': 'eslestirme',
      'siralama': 'siralama',
      'testler': 'testler',
      'bulmaca': 'bulmaca'
    };
    return map[oyun] || oyun;
  }

  function _oyunSayisiHesapla(unite) {
    var diziler = ['bilgiKartlari', 'dogruYanlis', 'bilgiYarismasi', 'eslestirme', 'siralama', 'testler'];
    var sayi = 0;
    diziler.forEach(function (key) {
      var v = unite[key];
      if (v && Array.isArray(v) && v.length > 0) sayi++;
    });
    if (unite.bulmaca && unite.bulmaca.kelimeler && unite.bulmaca.kelimeler.length > 0) sayi++;
    return sayi || 7;
  }

  function _oyunChipleri(sinif, kitap, unite, uniteVeri) {
    var oyunlar = [
      { key: 'bilgi-kartlari', emoji: '🃏' },
      { key: 'dogru-yanlis', emoji: '⚡' },
      { key: 'bilgi-yarismasi', emoji: '🧠' },
      { key: 'eslestirme', emoji: '🔗' },
      { key: 'siralama', emoji: '↕️' },
      { key: 'testler', emoji: '📝' },
      { key: 'bulmaca', emoji: '🔍' }
    ];
    return oyunlar.map(function (o) {
      var done = _oyunTamamlandi(sinif, kitap, unite, o.key);
      return '<span class="unite-oyun-chip' + (done ? ' done' : '') + '" title="' + (OYUN_META[o.key] || {}).ad + '">' + o.emoji + '</span>';
    }).join('');
  }

  function _oyunTamamlandi(sinif, kitap, unite, oyun) {
    if (!window.HikmetStorage) return false;
    var data = HikmetStorage.oku();
    var ilerleme = data.ilerleme || {};
    var key = sinif + '-' + kitap + '-' + unite + '-' + oyun;
    return !!(ilerleme[key] && ilerleme[key].tamamlandi);
  }

  function _kitapIlerlemesi(sinif, kitap) {
    if (!window.HikmetStorage) return { pct: 0 };
    var data = HikmetStorage.oku();
    var ilerleme = data.ilerleme || {};
    var toplam = 0, tamamlanan = 0;
    var oyunlar = ['bilgi-kartlari', 'dogru-yanlis', 'bilgi-yarismasi', 'eslestirme', 'siralama', 'testler', 'bulmaca'];

    // Count from stored data
    Object.keys(ilerleme).forEach(function (key) {
      var parts = key.split('-');
      // key format: sinif-kitap-unite-oyun (kitap may have hyphen like 'bilgi-kartlari but that's oyun not kitap)
      if (parts[0] === sinif && parts[1] === kitap) {
        toplam++;
        if (ilerleme[key].tamamlandi) tamamlanan++;
      }
    });

    // Estimate total
    var tahminiToplam = Math.max(toplam, 35); // ~5 units x 7 games
    return { pct: tahminiToplam > 0 ? (tamamlanan / tahminiToplam) * 100 : 0, tamamlanan: tamamlanan };
  }

  function _uniteIlerlemesi(sinif, kitap, unite) {
    if (!window.HikmetStorage) return { tamamlanan: 0 };
    var data = HikmetStorage.oku();
    var ilerleme = data.ilerleme || {};
    var tamamlanan = 0;
    var oyunlar = ['bilgi-kartlari', 'dogru-yanlis', 'bilgi-yarismasi', 'eslestirme', 'siralama', 'testler', 'bulmaca'];
    oyunlar.forEach(function (oyun) {
      var key = sinif + '-' + kitap + '-' + unite + '-' + oyun;
      if (ilerleme[key] && ilerleme[key].tamamlandi) tamamlanan++;
    });
    return { tamamlanan: tamamlanan };
  }

  function _profilPanelGuncelle() {
    if (!window.HikmetStorage || !window.HikmetGamification) return;
    var puan = HikmetStorage.toplamPuanAl();
    var rutbe = HikmetGamification.rutbeHesapla(puan);
    var sonraki = HikmetGamification.sonrakiRutbe(puan);

    var badgeEl = document.getElementById('rank-badge-display');
    var nameEl = document.getElementById('profile-rank-name');
    var puanEl = document.getElementById('profile-points');
    var nextEl = document.getElementById('profile-next-rank');
    var fillEl = document.getElementById('profile-progress-fill');

    if (badgeEl) badgeEl.textContent = rutbe.emoji || '🌱';
    if (nameEl) nameEl.textContent = rutbe.isim;
    if (puanEl) puanEl.textContent = puan + ' Puan';
    if (nextEl) nextEl.textContent = sonraki ? (sonraki.sinir - puan) + ' puan kaldı → ' + sonraki.isim : 'Maksimum rütbe!';
    if (fillEl) {
      var pct = sonraki
        ? Math.min(100, ((puan - rutbe.sinir) / (sonraki.sinir - rutbe.sinir)) * 100)
        : 100;
      fillEl.style.width = pct + '%';
    }
  }

  function _revealObserve() {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.05 });
    document.querySelectorAll('.reveal:not(.visible)').forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Public API ---------- */
  return {
    initSinif: initSinif,
    initKitap: initKitap,
    initOyun: initOyun,
    _uniteToggle: _uniteToggle
  };

})();
