/* 7. Sınıf - Arapça */
window.HIKMET_DATA = window.HIKMET_DATA || {};
window.HIKMET_DATA["7-arapca"] = {
  kitapAdi: "Arapça", sinif: 7,
  uniteler: [
    {
      id: 1, baslik: "Meslekler",
      bilgiKartlari: [
        { on: "مُعَلِّمٌ", arka: "Öğretmen (Muallim)", rtl: true },
        { on: "طَبِيبٌ", arka: "Doktor (Tabîb)", rtl: true },
        { on: "مُهَنْدِسٌ", arka: "Mühendis (Mühendis)", rtl: true },
        { on: "فَلَّاحٌ", arka: "Çiftçi (Fellâh)", rtl: true },
        { on: "تَاجِرٌ", arka: "Tüccar (Tâcir)", rtl: true },
        { on: "طَالِبٌ", arka: "Öğrenci (Tâlib)", rtl: true },
      ],
      dogruYanlis: [
        { ifade: "Arapçada 'طَبِيبٌ' doktor demektir.", dogru: true, aciklama: "طَبِيبٌ doktor anlamına gelir." },
        { ifade: "Arapçada 'مُعَلِّمٌ' tüccar demektir.", dogru: false, aciklama: "مُعَلِّمٌ öğretmen demektir; tüccar تَاجِرٌ'dir." },
        { ifade: "Arapçada öğrenci طَالِبٌ olarak söylenir.", dogru: true, aciklama: "طَالِبٌ öğrenci demektir." },
        { ifade: "Arapçada 'فَلَّاحٌ' mühendis demektir.", dogru: false, aciklama: "فَلَّاحٌ çiftçi demektir." },
      ],
      bilgiYarismasi: [
        { soru: "Arapçada 'Öğretmen' nasıl söylenir?", secenekler: ["طَبِيبٌ", "مُعَلِّمٌ", "تَاجِرٌ", "فَلَّاحٌ"], dogru: 1, aciklama: "مُعَلِّمٌ öğretmen demektir." },
        { soru: "طَالِبٌ ne anlama gelir?", secenekler: ["Öğretmen", "Doktor", "Öğrenci", "Tüccar"], dogru: 2, aciklama: "طَالِبٌ öğrenci demektir." },
        { soru: "Arapçada doktor nasıl söylenir?", secenekler: ["مُهَنْدِسٌ", "فَلَّاحٌ", "طَبِيبٌ", "تَاجِرٌ"], dogru: 2, aciklama: "طَبِيبٌ doktor demektir." },
        { soru: "تَاجِرٌ ne anlama gelir?", secenekler: ["Çiftçi", "Tüccar", "Mühendis", "Öğretmen"], dogru: 1, aciklama: "تَاجِرٌ tüccar demektir." },
      ],
      eslestirme: [
        { terim: "مُعَلِّمٌ", tanim: "Öğretmen" },
        { terim: "طَبِيبٌ", tanim: "Doktor" },
        { terim: "مُهَنْدِسٌ", tanim: "Mühendis" },
        { terim: "فَلَّاحٌ", tanim: "Çiftçi" },
        { terim: "تَاجِرٌ", tanim: "Tüccar" },
        { terim: "طَالِبٌ", tanim: "Öğrenci" },
      ],
      siralama: [{ baslik: "Meslekleri eğitim süresine göre uzundan kısaya sırala", elemanlar: ["1. Doktor (طَبِيبٌ)", "2. Mühendis (مُهَنْدِسٌ)", "3. Öğretmen (مُعَلِّمٌ)", "4. Tüccar (تَاجِرٌ)", "5. Çiftçi (فَلَّاحٌ)"] }],
      testler: [
        { soru: "مُهَنْدِسٌ ne demektir?", secenekler: ["Öğretmen", "Doktor", "Tüccar", "Mühendis"], dogru: 3 },
        { soru: "Arapçada çiftçi nasıl söylenir?", secenekler: ["طَبِيبٌ", "فَلَّاحٌ", "تَاجِرٌ", "مُعَلِّمٌ"], dogru: 1 },
        { soru: "طَبِيبٌ kelimesinin kökü hangi fiilden gelir?", secenekler: ["Yazmak", "Tedavi etmek", "Öğretmek", "Satmak"], dogru: 1 },
        { soru: "Arapçada 'Ben öğrenciyim' nasıl söylenir?", secenekler: ["أَنَا طَالِبٌ", "أَنَا طَبِيبٌ", "أَنَا مُعَلِّمٌ", "أَنَا تَاجِرٌ"], dogru: 0 },
      ],
      bulmaca: { kelimeler: [{ kelime: "DOKTOR", ipucu: "Hasta tedavi eden" }, { kelime: "MÜHENDİS", ipucu: "Yapı tasarlayan" }, { kelime: "ÖĞRETMEN", ipucu: "Ders veren" }, { kelime: "TÜCCAR", ipucu: "Alım satım yapan" }, { kelime: "ÖĞRENCİ", ipucu: "Ders alan" }] }
    },
    {
      id: 2, baslik: "Alışveriş",
      bilgiKartlari: [
        { on: "سُوقٌ", arka: "Pazar, çarşı (Sûk)", rtl: true },
        { on: "ثَمَنٌ", arka: "Fiyat (Semen)", rtl: true },
        { on: "بَضَاعَةٌ", arka: "Mal, ürün (Bedâa)", rtl: true },
        { on: "بَيْعٌ", arka: "Satış (Bay')", rtl: true },
        { on: "شِرَاءٌ", arka: "Alım (Şirâ')", rtl: true },
        { on: "غَالٍ", arka: "Pahalı (Gâlî)", rtl: true },
      ],
      dogruYanlis: [
        { ifade: "Arapçada 'سُوقٌ' pazar demektir.", dogru: true, aciklama: "سُوقٌ pazar veya çarşı anlamına gelir." },
        { ifade: "Arapçada 'ثَمَنٌ' mal demektir.", dogru: false, aciklama: "ثَمَنٌ fiyat demektir; mal بَضَاعَةٌ'dir." },
        { ifade: "بَيْعٌ satış, شِرَاءٌ alım anlamına gelir.", dogru: true, aciklama: "Doğru; بَيْعٌ satmak, شِرَاءٌ almak demektir." },
        { ifade: "Arapçada pahalı 'رَخِيصٌ' olarak söylenir.", dogru: false, aciklama: "رَخِيصٌ ucuz demektir; pahalı غَالٍ'dir." },
      ],
      bilgiYarismasi: [
        { soru: "Arapçada pazar/çarşı nasıl söylenir?", secenekler: ["ثَمَنٌ", "سُوقٌ", "بَيْعٌ", "غَالٍ"], dogru: 1, aciklama: "سُوقٌ pazar demektir." },
        { soru: "ثَمَنٌ ne anlama gelir?", secenekler: ["Mal", "Satış", "Fiyat", "Pazar"], dogru: 2, aciklama: "ثَمَنٌ fiyat demektir." },
        { soru: "Arapçada ucuz nasıl söylenir?", secenekler: ["غَالٍ", "رَخِيصٌ", "كَثِيرٌ", "قَلِيلٌ"], dogru: 1, aciklama: "رَخِيصٌ ucuz demektir." },
        { soru: "شِرَاءٌ ne anlama gelir?", secenekler: ["Satış", "Fiyat", "Alım", "Mal"], dogru: 2, aciklama: "شِرَاءٌ alım/satın alma demektir." },
      ],
      eslestirme: [
        { terim: "سُوقٌ", tanim: "Pazar" },
        { terim: "ثَمَنٌ", tanim: "Fiyat" },
        { terim: "بَضَاعَةٌ", tanim: "Mal" },
        { terim: "بَيْعٌ", tanim: "Satış" },
        { terim: "شِرَاءٌ", tanim: "Alım" },
        { terim: "غَالٍ", tanim: "Pahalı" },
      ],
      siralama: [{ baslik: "Alışveriş sürecini doğru sıraya koy", elemanlar: ["1. Pazara git", "2. Ürünü incele", "3. Fiyatı sor", "4. Pazarlık yap", "5. Öde", "6. Eve dön"] }],
      testler: [
        { soru: "رَخِيصٌ ne anlama gelir?", secenekler: ["Pahalı", "Ucuz", "Kaliteli", "Büyük"], dogru: 1 },
        { soru: "Arapçada 'Satın almak istiyorum' nasıl söylenir?", secenekler: ["أُرِيدُ الشِّرَاءَ", "أُرِيدُ الْبَيْعَ", "لَا أُرِيدُ", "كَمِ الثَّمَنُ؟"], dogru: 0 },
        { soru: "İslam'da helal ticaret için hangi şart gereklidir?", secenekler: ["Düşük fiyat", "Karşılıklı rıza", "Büyük kâr", "Hızlı satış"], dogru: 1 },
        { soru: "Arapçada 'Fiyat nedir?' nasıl sorulur?", secenekler: ["مَا الثَّمَنُ؟", "أَيْنَ السُّوقُ؟", "مَنِ التَّاجِرُ؟", "مَتَى الْبَيْعُ؟"], dogru: 0 },
      ],
      bulmaca: { kelimeler: [{ kelime: "PAZAR", ipucu: "Alışveriş yeri" }, { kelime: "FİYAT", ipucu: "Ödenen bedel" }, { kelime: "SATIŞ", ipucu: "Mal verme işlemi" }, { kelime: "ALIM", ipucu: "Mal alma işlemi" }, { kelime: "TÜCCAR", ipucu: "Alışveriş yapan" }] }
    }
  ]
};
