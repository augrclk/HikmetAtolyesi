/* ============================================================
   HİKMET ATÖLYESİ - Sabitler & Konfigürasyon
   ============================================================ */

window.HIKMET_CONFIG = {

  /* === PUAN TABLOSU === */
  puanlar: {
    eslestirme_dogru: 10,          // Her doğru eşleştirme
    eslestirme_tamamlama_bonus: 20, // Tüm eşleştirmeler doğru
    eslestirme_max: 30,

    bulmaca_kelime_bul: 8,         // Bir kelime bulunca
    bulmaca_tamamlama_bonus: 25,   // Tüm kelimeler bulunca

    bilgiYarismasi_dogru: 5,       // Her doğru cevap
    bilgiYarismasi_tam_bonus: 20,  // Hiç yanlış yapmadan
    bilgiYarismasi_hizli_bonus: 10, // 5 saniye içinde cevap

    dogruYanlis_dogru: 3,          // Her doğru cevap
    dogruYanlis_tam_bonus: 15,     // Hiç yanlış yapmadan

    siralama_dogru_sira: 15,       // Sıralama başarılı
    siralama_ilk_deneme: 10,       // İlk denemede doğru

    test_tamamlama_base: 20,       // Test bitiş baz puan
    test_bonus_90: 30,             // %90+ doğruluk bonusu
    test_bonus_75: 15,             // %75+ doğruluk bonusu
    test_bonus_50: 5,              // %50+ doğruluk bonusu

    bilgiKartlari_goruntuleme: 5,  // Destenin tümünü görmek
    bilgiKartlari_kart_basi: 1,    // Her kart için

    ilk_oyun_bonus: 10,            // Ünitede ilk oyunu tamamlama
    gunluk_giris: 5,               // Her gün giriş bonusu
  },

  /* === RÜTBE SİSTEMİ === */
  rutbeler: [
    { isim: 'Talip',       sinir: 0,    css: 'rank-talip',    emoji: '🌱', aciklama: 'Yeni başlayan' },
    { isim: 'Talebe',      sinir: 101,  css: 'rank-talebe',   emoji: '📚', aciklama: 'Öğrenci' },
    { isim: 'Kârî',        sinir: 301,  css: 'rank-kari',     emoji: '📖', aciklama: 'Okuyan' },
    { isim: 'Ârif',        sinir: 601,  css: 'rank-arif',     emoji: '🔍', aciklama: 'Bilen' },
    { isim: 'Münevver',    sinir: 1001, css: 'rank-munevver', emoji: '💡', aciklama: 'Aydınlanmış' },
    { isim: 'Hikmet Ehli', sinir: 1501, css: 'rank-hikmet',   emoji: '⭐', aciklama: 'Bilgelik sahibi' },
  ],

  /* === BAŞARI ROZETLERİ === */
  rozetler: [
    {
      id: 'ilk_adim',
      isim: 'İlk Adım',
      aciklama: 'İlk oyunu tamamladın!',
      emoji: '🎯',
      kosul: (istatistik) => istatistik.toplamOyun >= 1,
    },
    {
      id: 'kusursuz_test',
      isim: 'Kusursuz',
      aciklama: 'Bir testi %100 başardın!',
      emoji: '💯',
      kosul: (istatistik) => istatistik.kusursuzTest >= 1,
    },
    {
      id: 'kart_ustasi',
      isim: 'Kart Ustası',
      aciklama: '50 bilgi kartı gördün',
      emoji: '🃏',
      kosul: (istatistik) => istatistik.toplamKartGoruntuleme >= 50,
    },
    {
      id: 'hizli_cevapci',
      isim: 'Hızlı Cevapçı',
      aciklama: '10 soruyu 5 saniye içinde yanıtladın',
      emoji: '⚡',
      kosul: (istatistik) => istatistik.hizliCevap >= 10,
    },
    {
      id: 'bulmaca_ustasi',
      isim: 'Bulmaca Ustası',
      aciklama: '5 kelime bulmacasını tamamladın',
      emoji: '🧩',
      kosul: (istatistik) => istatistik.bulmacaTamamlama >= 5,
    },
    {
      id: 'eslestirme_sihirbazi',
      isim: 'Eşleştirme Sihirbazı',
      aciklama: 'Bir eşleştirme oyununu hatasız bitirdin',
      emoji: '🔗',
      kosul: (istatistik) => istatistik.hatasizEslestirme >= 1,
    },
    {
      id: 'dkab_ustasi',
      isim: 'DKAB Ustası',
      aciklama: 'Bir sınıftaki DKAB kitabını tamamladın',
      emoji: '🕌',
      kosul: (istatistik) => istatistik.kitapTamamlama?.dkab >= 1,
    },
    {
      id: 'ph_ustasi',
      isim: 'Siyer Ustası',
      aciklama: 'Bir sınıftaki Peygamberimizin Hayatı kitabını tamamladın',
      emoji: '🌙',
      kosul: (istatistik) => istatistik.kitapTamamlama?.ph >= 1,
    },
    {
      id: 'kuran_ustasi',
      isim: 'Kur\'an Ustası',
      aciklama: 'Bir sınıftaki Kur\'an-ı Kerim kitabını tamamladın',
      emoji: '📿',
      kosul: (istatistik) => istatistik.kitapTamamlama?.kuran >= 1,
    },
    {
      id: 'arapca_ustasi',
      isim: 'Arapça Ustası',
      aciklama: 'Bir sınıftaki Arapça kitabını tamamladın',
      emoji: '✍️',
      kosul: (istatistik) => istatistik.kitapTamamlama?.arapca >= 1,
    },
    {
      id: 'talip',      isim: 'Talip',       aciklama: 'Talip rütbesine ulaştın',     emoji: '🌱', kosul: (s) => s.toplamPuan >= 0,    rutbeBadge: true },
    {
      id: 'talebe',     isim: 'Talebe',      aciklama: 'Talebe rütbesine ulaştın',    emoji: '📚', kosul: (s) => s.toplamPuan >= 101,  rutbeBadge: true },
    {
      id: 'kari',       isim: 'Kârî',        aciklama: 'Kârî rütbesine ulaştın',      emoji: '📖', kosul: (s) => s.toplamPuan >= 301,  rutbeBadge: true },
    {
      id: 'arif',       isim: 'Ârif',        aciklama: 'Ârif rütbesine ulaştın',      emoji: '🔍', kosul: (s) => s.toplamPuan >= 601,  rutbeBadge: true },
    {
      id: 'munevver',   isim: 'Münevver',    aciklama: 'Münevver rütbesine ulaştın',  emoji: '💡', kosul: (s) => s.toplamPuan >= 1001, rutbeBadge: true },
    {
      id: 'hikmet_ehli', isim: 'Hikmet Ehli', aciklama: 'Hikmet Ehli rütbesine ulaştın! 🎉', emoji: '⭐', kosul: (s) => s.toplamPuan >= 1501, rutbeBadge: true },
    {
      id: 'sinif5_tam',
      isim: '5. Sınıf Mezunu',
      aciklama: '5. sınıf içeriğini tamamladın',
      emoji: '🏅',
      kosul: (istatistik) => istatistik.sinifTamamlama?.['5'] >= 1,
    },
    {
      id: 'sinif6_tam',
      isim: '6. Sınıf Mezunu',
      aciklama: '6. sınıf içeriğini tamamladın',
      emoji: '🥈',
      kosul: (istatistik) => istatistik.sinifTamamlama?.['6'] >= 1,
    },
    {
      id: 'sinif7_tam',
      isim: '7. Sınıf Mezunu',
      aciklama: '7. sınıf içeriğini tamamladın',
      emoji: '🥇',
      kosul: (istatistik) => istatistik.sinifTamamlama?.['7'] >= 1,
    },
    {
      id: 'sinif8_tam',
      isim: '8. Sınıf Mezunu',
      aciklama: '8. sınıf içeriğini tamamladın',
      emoji: '🏆',
      kosul: (istatistik) => istatistik.sinifTamamlama?.['8'] >= 1,
    },
  ],

  /* === OYUN TİPLERİ === */
  oyunTipleri: [
    { id: 'bilgiKartlari', isim: 'Bilgi Kartları', emoji: '🃏', renk: '#0d9488' },
    { id: 'dogruYanlis',   isim: 'Doğru / Yanlış', emoji: '✅', renk: '#16a34a' },
    { id: 'bilgiYarismasi', isim: 'Bilgi Yarışması', emoji: '🎯', renk: '#1d4ed8' },
    { id: 'eslestirme',    isim: 'Eşleştirme',     emoji: '🔗', renk: '#7c3aed' },
    { id: 'siralama',      isim: 'Sıralama',        emoji: '📋', renk: '#d97706' },
    { id: 'testler',       isim: 'Test',            emoji: '📝', renk: '#dc2626' },
    { id: 'bulmaca',       isim: 'Kelime Bulmaca',  emoji: '🧩', renk: '#0369a1' },
  ],

  /* === KİTAP BİLGİLERİ === */
  kitaplar: {
    dkab:    { isim: 'Din Kültürü ve Ahlak Bilgisi', kisaIsim: 'DKAB',    emoji: '🕌', renk: '#0d9488' },
    ph:      { isim: 'Peygamberimizin Hayatı',       kisaIsim: 'Siyer',   emoji: '🌙', renk: '#7c3aed' },
    kuran:   { isim: 'Kur\'an-ı Kerim',              kisaIsim: 'Kur\'an', emoji: '📿', renk: '#1d4ed8' },
    arapca:  { isim: 'Arapça',                       kisaIsim: 'Arapça',  emoji: '✍️', renk: '#dc2626' },
  },

  /* === GENEL === */
  APP_ISIM: 'Hikmet Atölyesi',
  VERSIYON: '1.0.0',
  DEPOLAMA_ANAHTAR: 'hikmet_veri',
  BULMACA_GRID_BOYUT: 12,
  QUIZ_SURE: 30,           // saniye
  DOGRUYANLISMAX_SURE: 20,  // saniye
};
