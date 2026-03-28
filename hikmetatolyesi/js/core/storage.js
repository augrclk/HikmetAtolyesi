/* ============================================================
   HİKMET ATÖLYESİ - LocalStorage Yönetimi
   ============================================================ */

window.HikmetStorage = (() => {
  const KEY = window.HIKMET_CONFIG?.DEPOLAMA_ANAHTAR || 'hikmet_veri';

  const varsayilan = () => ({
    olusturulmaTarihi: Date.now(),
    guncellenmeTarihi: Date.now(),

    /* Kullanıcı */
    kullanici: {
      toplamPuan: 0,
      gunlukGirisSayisi: 0,
      sonGirisTarihi: null,
    },

    /* İstatistikler */
    istatistik: {
      toplamOyun: 0,
      kusursuzTest: 0,
      toplamKartGoruntuleme: 0,
      hizliCevap: 0,
      bulmacaTamamlama: 0,
      hatasizEslestirme: 0,
      kitapTamamlama: { dkab: 0, ph: 0, kuran: 0, arapca: 0 },
      sinifTamamlama: { '5': 0, '6': 0, '7': 0, '8': 0 },
    },

    /* Rozetler */
    rozetler: [],

    /* İlerleme: sinif -> kitap -> unite -> oyunTipi: { tamamlandi, puan, deneme } */
    ilerleme: {},
  });

  function oku() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return varsayilan();
      const data = JSON.parse(raw);
      // Eksik alanları doldur
      const def = varsayilan();
      return {
        ...def,
        ...data,
        kullanici: { ...def.kullanici, ...data.kullanici },
        istatistik: {
          ...def.istatistik,
          ...data.istatistik,
          kitapTamamlama: { ...def.istatistik.kitapTamamlama, ...(data.istatistik?.kitapTamamlama || {}) },
          sinifTamamlama: { ...def.istatistik.sinifTamamlama, ...(data.istatistik?.sinifTamamlama || {}) },
        },
        ilerleme: data.ilerleme || {},
        rozetler: data.rozetler || [],
      };
    } catch (e) {
      console.warn('Storage okuma hatası:', e);
      return varsayilan();
    }
  }

  function yaz(data) {
    try {
      data.guncellenmeTarihi = Date.now();
      localStorage.setItem(KEY, JSON.stringify(data));
      return true;
    } catch (e) {
      console.error('Storage yazma hatası:', e);
      return false;
    }
  }

  function sifirla() {
    localStorage.removeItem(KEY);
  }

  /* === İLERLEME YARDIMCILARI === */
  function ilerlemeAnahtari(sinif, kitap, unite, oyun) {
    return `${sinif}-${kitap}-${unite}-${oyun}`;
  }

  function oyunIlerlemesiAl(sinif, kitap, unite, oyun) {
    const data = oku();
    return data.ilerleme[ilerlemeAnahtari(sinif, kitap, unite, oyun)] || {
      tamamlandi: false,
      puan: 0,
      deneme: 0,
      sonSkor: 0,
    };
  }

  function oyunIlerlemesiKaydet(sinif, kitap, unite, oyun, sonuclar) {
    const data = oku();
    const anahtar = ilerlemeAnahtari(sinif, kitap, unite, oyun);
    const mevcut = data.ilerleme[anahtar] || { tamamlandi: false, puan: 0, deneme: 0 };

    data.ilerleme[anahtar] = {
      tamamlandi: true,
      puan: Math.max(mevcut.puan, sonuclar.puan || 0),
      deneme: mevcut.deneme + 1,
      sonSkor: sonuclar.skor || 0,
      tarih: Date.now(),
    };

    yaz(data);
    return data.ilerleme[anahtar];
  }

  /* Tüm oyunları tamamlandı mı (ünite bazında) */
  function uniteOyunTamamlandiMi(sinif, kitap, unite, oyunListesi) {
    const data = oku();
    return oyunListesi.every(oyun => {
      const anahtar = ilerlemeAnahtari(sinif, kitap, unite, oyun);
      return data.ilerleme[anahtar]?.tamamlandi;
    });
  }

  /* Ünite ilerleme yüzdesi (0-100) */
  function unitePct(sinif, kitap, unite, oyunListesi) {
    const data = oku();
    const tamamlanan = oyunListesi.filter(oyun => {
      const anahtar = ilerlemeAnahtari(sinif, kitap, unite, oyun);
      return data.ilerleme[anahtar]?.tamamlandi;
    }).length;
    return Math.round((tamamlanan / oyunListesi.length) * 100);
  }

  /* Kitap ilerleme yüzdesi */
  function kitapPct(sinif, kitap, uniteSayisi) {
    const data = oku();
    const oyunlar = ['bilgiKartlari', 'dogruYanlis', 'bilgiYarismasi', 'eslestirme', 'siralama', 'testler', 'bulmaca'];
    let tamamlanan = 0;
    let toplam = 0;

    for (let u = 1; u <= uniteSayisi; u++) {
      oyunlar.forEach(oyun => {
        const anahtar = ilerlemeAnahtari(sinif, kitap, u, oyun);
        toplam++;
        if (data.ilerleme[anahtar]?.tamamlandi) tamamlanan++;
      });
    }

    return toplam > 0 ? Math.round((tamamlanan / toplam) * 100) : 0;
  }

  /* === KULLANICI PUANI === */
  function puanEkle(miktar) {
    const data = oku();
    data.kullanici.toplamPuan = (data.kullanici.toplamPuan || 0) + miktar;
    yaz(data);
    return data.kullanici.toplamPuan;
  }

  function toplamPuanAl() {
    return oku().kullanici.toplamPuan || 0;
  }

  /* === İSTATİSTİK === */
  function istatistikGuncelle(guncellemeler) {
    const data = oku();
    Object.entries(guncellemeler).forEach(([alan, deger]) => {
      if (typeof deger === 'object' && !Array.isArray(deger)) {
        data.istatistik[alan] = { ...data.istatistik[alan], ...deger };
      } else if (typeof deger === 'number') {
        data.istatistik[alan] = (data.istatistik[alan] || 0) + deger;
      } else {
        data.istatistik[alan] = deger;
      }
    });
    yaz(data);
    return data.istatistik;
  }

  function istatistikAl() {
    return oku().istatistik;
  }

  /* === ROZETLER === */
  function rozetEkle(rozetId) {
    const data = oku();
    if (!data.rozetler.includes(rozetId)) {
      data.rozetler.push(rozetId);
      yaz(data);
      return true; // yeni rozet
    }
    return false; // zaten vardı
  }

  function rozetVarMi(rozetId) {
    return oku().rozetler.includes(rozetId);
  }

  function tumRozetleriAl() {
    return oku().rozetler;
  }

  /* === GÜNLÜK GİRİŞ === */
  function gunlukGirisKontrol() {
    const data = oku();
    const bugun = new Date().toDateString();
    const sonGiris = data.kullanici.sonGirisTarihi;

    if (sonGiris !== bugun) {
      data.kullanici.sonGirisTarihi = bugun;
      data.kullanici.gunlukGirisSayisi = (data.kullanici.gunlukGirisSayisi || 0) + 1;
      yaz(data);
      return true; // yeni gün
    }
    return false;
  }

  return {
    oku,
    yaz,
    sifirla,
    oyunIlerlemesiAl,
    oyunIlerlemesiKaydet,
    uniteOyunTamamlandiMi,
    unitePct,
    kitapPct,
    puanEkle,
    toplamPuanAl,
    istatistikGuncelle,
    istatistikAl,
    rozetEkle,
    rozetVarMi,
    tumRozetleriAl,
    gunlukGirisKontrol,
  };
})();
