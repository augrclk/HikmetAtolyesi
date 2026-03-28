/* ============================================================
   HİKMET ATÖLYESİ - İlerleme Takip Sistemi
   ============================================================ */

window.HikmetProgress = (() => {
  const OYUN_TIPLERI = ['bilgiKartlari', 'dogruYanlis', 'bilgiYarismasi', 'eslestirme', 'siralama', 'testler', 'bulmaca'];

  /* === ÜNİTE İLERLEME === */
  function unitePct(sinif, kitap, uniteId) {
    return HikmetStorage.unitePct(sinif, kitap, uniteId, OYUN_TIPLERI);
  }

  /* === KİTAP İLERLEME === */
  function kitapPct(sinif, kitap, uniteSayisi) {
    return HikmetStorage.kitapPct(sinif, kitap, uniteSayisi);
  }

  /* === SINIF İLERLEME === */
  function sinifPct(sinif) {
    const data = window.HIKMET_DATA || {};
    const kitaplar = ['dkab', 'ph', 'kuran', 'arapca'];
    const toplamlar = [];

    kitaplar.forEach(kitap => {
      const key = `${sinif}-${kitap}`;
      const kitapData = data[key];
      if (kitapData?.uniteler) {
        toplamlar.push(kitapPct(sinif, kitap, kitapData.uniteler.length));
      }
    });

    if (toplamlar.length === 0) return 0;
    return Math.round(toplamlar.reduce((a, b) => a + b, 0) / toplamlar.length);
  }

  /* === OYUN TAMAMLANDI MI === */
  function oyunTamamlandiMi(sinif, kitap, unite, oyun) {
    const ilerleme = HikmetStorage.oyunIlerlemesiAl(sinif, kitap, unite, oyun);
    return ilerleme.tamamlandi || false;
  }

  /* === OYUN KAYDET === */
  function oyunKaydet(sinif, kitap, unite, oyun, sonuclar) {
    const mevcut = HikmetStorage.oyunIlerlemesiAl(sinif, kitap, unite, oyun);
    const ilkKez = !mevcut.tamamlandi;

    const kaydedilen = HikmetStorage.oyunIlerlemesiKaydet(sinif, kitap, unite, oyun, sonuclar);

    // İstatistik güncelle
    const istatGuncel = { toplamOyun: 1 };

    if (oyun === 'bilgiKartlari') {
      istatGuncel.toplamKartGoruntuleme = sonuclar.kartSayisi || 0;
    }
    if (oyun === 'testler' && sonuclar.skor === 100) {
      istatGuncel.kusursuzTest = 1;
    }
    if (oyun === 'bulmaca' && sonuclar.tamamlandi) {
      istatGuncel.bulmacaTamamlama = 1;
    }
    if (oyun === 'eslestirme' && sonuclar.hatasiz) {
      istatGuncel.hatasizEslestirme = 1;
    }

    HikmetStorage.istatistikGuncelle(istatGuncel);

    // Puan ekle (bonus dahil)
    let toplamPuan = sonuclar.puan || 0;

    // Ünitede ilk oyun bonusu
    if (ilkKez) {
      toplamPuan += window.HIKMET_CONFIG.puanlar.ilk_oyun_bonus;
    }

    if (toplamPuan > 0) {
      const sonuc = HikmetGamification.puanEkle(toplamPuan);
      if (sonuc.terfEtti) {
        HikmetGamification.rutbeTerfiKutla(sonuc.eskiRutbe, sonuc.yeniRutbe);
      }
    }

    // Rozet kontrolü
    HikmetAchievements.kontrol();

    // Kitap/sınıf tamamlanma kontrolü
    _kitapSinifTamamlamaKontrol(sinif, kitap);

    return { kaydedilen, ilkKez, toplamPuan };
  }

  /* === KİTAP & SINIF TAMAMLAMA === */
  function _kitapSinifTamamlamaKontrol(sinif, kitap) {
    const data = window.HIKMET_DATA || {};
    const key = `${sinif}-${kitap}`;
    const kitapData = data[key];
    if (!kitapData) return;

    const pct = kitapPct(sinif, kitap, kitapData.uniteler.length);
    if (pct >= 100) {
      HikmetStorage.istatistikGuncelle({
        kitapTamamlama: { [kitap]: 1 },
      });
    }

    // Sınıf tamamlama
    const sinifP = sinifPct(sinif);
    if (sinifP >= 100) {
      HikmetStorage.istatistikGuncelle({
        sinifTamamlama: { [sinif]: 1 },
      });
    }
  }

  /* === İLERLEME ÇUBUKLARINI RENDER ET === */
  function renderIlerlemeCubugu(el, pct, renk) {
    if (!el) return;
    const fill = el.querySelector('.progress-bar-fill');
    const valueEl = el.querySelector('.progress-bar-value');

    if (fill) {
      fill.style.width = `${pct}%`;
      if (renk) fill.style.background = `linear-gradient(90deg, ${renk}, ${renk}cc)`;
    }
    if (valueEl) valueEl.textContent = `%${pct}`;
  }

  /* === ÜNİTE OYUN İLERLEME DOTS === */
  function renderOyunDotlari(konteyner, sinif, kitap, uniteId) {
    if (!konteyner) return;
    konteyner.innerHTML = '';

    const CFG = window.HIKMET_CONFIG;
    CFG.oyunTipleri.forEach(oyun => {
      const tamamlandi = oyunTamamlandiMi(sinif, kitap, uniteId, oyun.id);
      const dot = document.createElement('div');
      dot.className = `unit-progress-game-dot ${tamamlandi ? 'done' : ''}`;
      dot.innerHTML = oyun.emoji;
      dot.title = `${oyun.isim}${tamamlandi ? ' ✓' : ''}`;
      konteyner.appendChild(dot);
    });
  }

  return {
    unitePct,
    kitapPct,
    sinifPct,
    oyunTamamlandiMi,
    oyunKaydet,
    renderIlerlemeCubugu,
    renderOyunDotlari,
    OYUN_TIPLERI,
  };
})();
