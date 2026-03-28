/* 6. Sınıf - Arapça */
window.HIKMET_DATA = window.HIKMET_DATA || {};
window.HIKMET_DATA["6-arapca"] = {
  kitapAdi: "Arapça", sinif: 6,
  uniteler: [
    {
      id: 1, baslik: "Günlük Hayat",
      bilgiKartlari: [
        { on: "صَبَاحٌ", arka: "Sabah (Sabâh)", rtl: true },
        { on: "مَسَاءٌ", arka: "Akşam (Mesâ')", rtl: true },
        { on: "بَيْتٌ", arka: "Ev (Beyt)", rtl: true },
        { on: "مَدْرَسَةٌ", arka: "Okul (Medrese)", rtl: true },
        { on: "كِتَابٌ", arka: "Kitap (Kitâb)", rtl: true },
        { on: "قَلَمٌ", arka: "Kalem (Kalem)", rtl: true },
      ],
      dogruYanlis: [
        { ifade: "Arapçada 'بَيْتٌ' ev demektir.", dogru: true, aciklama: "بَيْتٌ kelimesi ev anlamına gelir." },
        { ifade: "Arapçada 'كِتَابٌ' kalem demektir.", dogru: false, aciklama: "كِتَابٌ kitap demektir; kalem ise قَلَمٌ'dir." },
        { ifade: "Arapçada 'مَدْرَسَةٌ' okul demektir.", dogru: true, aciklama: "مَدْرَسَةٌ okul anlamına gelir." },
        { ifade: "Arapçada 'صَبَاحٌ' akşam demektir.", dogru: false, aciklama: "صَبَاحٌ sabah demektir; akşam مَسَاءٌ'dır." },
      ],
      bilgiYarismasi: [
        { soru: "Arapçada 'Okul' kelimesi hangisidir?", secenekler: ["بَيْتٌ", "مَدْرَسَةٌ", "كِتَابٌ", "قَلَمٌ"], dogru: 1, aciklama: "مَدْرَسَةٌ okul demektir." },
        { soru: "Arapçada 'Kitap' kelimesi hangisidir?", secenekler: ["قَلَمٌ", "بَيْتٌ", "كِتَابٌ", "مَسَاءٌ"], dogru: 2, aciklama: "كِتَابٌ kitap demektir." },
        { soru: "'Sabâh' Türkçe olarak ne anlama gelir?", secenekler: ["Gece", "Sabah", "Akşam", "Öğle"], dogru: 1, aciklama: "صَبَاحٌ sabah demektir." },
        { soru: "Arapçada kalem nasıl söylenir?", secenekler: ["كِتَابٌ", "بَيْتٌ", "قَلَمٌ", "مَدْرَسَةٌ"], dogru: 2, aciklama: "Kalem Arapçada قَلَمٌ'dir." },
      ],
      eslestirme: [
        { terim: "صَبَاحٌ", tanim: "Sabah" },
        { terim: "مَسَاءٌ", tanim: "Akşam" },
        { terim: "بَيْتٌ", tanim: "Ev" },
        { terim: "مَدْرَسَةٌ", tanim: "Okul" },
        { terim: "كِتَابٌ", tanim: "Kitap" },
        { terim: "قَلَمٌ", tanim: "Kalem" },
      ],
      siralama: [{ baslik: "Günün bölümlerini sabahtan geceye sırala", elemanlar: ["1. Sabah (صَبَاحٌ)", "2. Öğle (ظُهْرٌ)", "3. İkindi (عَصْرٌ)", "4. Akşam (مَسَاءٌ)", "5. Gece (لَيْلٌ)"] }],
      testler: [
        { soru: "Arapçada 'ev' nasıl söylenir?", secenekler: ["قَلَمٌ", "كِتَابٌ", "بَيْتٌ", "مَدْرَسَةٌ"], dogru: 2 },
        { soru: "مَسَاءٌ ne anlama gelir?", secenekler: ["Sabah", "Öğle", "Akşam", "Gece"], dogru: 2 },
        { soru: "Arapça alfabe kaç harften oluşur?", secenekler: ["26", "28", "30", "32"], dogru: 1 },
        { soru: "Arapça hangi yönde yazılır?", secenekler: ["Soldan sağa", "Sağdan sola", "Yukarıdan aşağı", "Aşağıdan yukarı"], dogru: 1 },
      ],
      bulmaca: { kelimeler: [{ kelime: "SABAH", ipucu: "Günün başlangıcı" }, { kelime: "AKŞAM", ipucu: "Günün sonu" }, { kelime: "KITAP", ipucu: "Okunan şey" }, { kelime: "KALEM", ipucu: "Yazı aracı" }, { kelime: "OKUL", ipucu: "Eğitim yeri" }] }
    },
    {
      id: 2, baslik: "Yiyecekler",
      bilgiKartlari: [
        { on: "خُبْزٌ", arka: "Ekmek (Hubz)", rtl: true },
        { on: "مَاءٌ", arka: "Su (Mâ')", rtl: true },
        { on: "لَحْمٌ", arka: "Et (Lahm)", rtl: true },
        { on: "تُفَّاحٌ", arka: "Elma (Tuffâh)", rtl: true },
        { on: "حَلِيبٌ", arka: "Süt (Halîb)", rtl: true },
        { on: "عَسَلٌ", arka: "Bal (Asel)", rtl: true },
      ],
      dogruYanlis: [
        { ifade: "Arapçada 'مَاءٌ' su demektir.", dogru: true, aciklama: "مَاءٌ su anlamına gelir." },
        { ifade: "Arapçada 'خُبْزٌ' et demektir.", dogru: false, aciklama: "خُبْزٌ ekmek demektir; et ise لَحْمٌ'dir." },
        { ifade: "Arapçada bal عَسَلٌ olarak söylenir.", dogru: true, aciklama: "عَسَلٌ bal demektir." },
        { ifade: "Arapçada 'تُفَّاحٌ' süt demektir.", dogru: false, aciklama: "تُفَّاحٌ elma demektir." },
      ],
      bilgiYarismasi: [
        { soru: "Arapçada 'Ekmek' ne demektir?", secenekler: ["مَاءٌ", "لَحْمٌ", "خُبْزٌ", "عَسَلٌ"], dogru: 2, aciklama: "خُبْزٌ ekmek demektir." },
        { soru: "عَسَلٌ Türkçe ne anlama gelir?", secenekler: ["Su", "Et", "Ekmek", "Bal"], dogru: 3, aciklama: "عَسَلٌ bal demektir." },
        { soru: "Arapçada süt nasıl söylenir?", secenekler: ["حَلِيبٌ", "مَاءٌ", "تُفَّاحٌ", "لَحْمٌ"], dogru: 0, aciklama: "حَلِيبٌ süt demektir." },
        { soru: "لَحْمٌ ne anlama gelir?", secenekler: ["Ekmek", "Su", "Et", "Elma"], dogru: 2, aciklama: "لَحْمٌ et demektir." },
      ],
      eslestirme: [
        { terim: "خُبْزٌ", tanim: "Ekmek" },
        { terim: "مَاءٌ", tanim: "Su" },
        { terim: "لَحْمٌ", tanim: "Et" },
        { terim: "تُفَّاحٌ", tanim: "Elma" },
        { terim: "حَلِيبٌ", tanim: "Süt" },
        { terim: "عَسَلٌ", tanim: "Bal" },
      ],
      siralama: [{ baslik: "Besin gruplarını sağlık açısından önem sırasına göre sırala", elemanlar: ["1. Su", "2. Tahıllar (Ekmek)", "3. Sebze ve meyve", "4. Et ve süt", "5. Tatlılar"] }],
      testler: [
        { soru: "Arapçada su nasıl söylenir?", secenekler: ["لَحْمٌ", "مَاءٌ", "خُبْزٌ", "عَسَلٌ"], dogru: 1 },
        { soru: "تُفَّاحٌ ne demektir?", secenekler: ["Et", "Su", "Bal", "Elma"], dogru: 3 },
        { soru: "İslam'da helal olan et hangisidir?", secenekler: ["Domuz eti", "Besmeleyle kesilen et", "Kan", "Leş"], dogru: 1 },
        { soru: "Arapçada 'Bismillah' yemekte ne zaman söylenir?", secenekler: ["Sonra", "Başlamadan önce", "Ortasında", "Her lokmasında"], dogru: 1 },
      ],
      bulmaca: { kelimeler: [{ kelime: "EKMEK", ipucu: "Temel besin" }, { kelime: "SU", ipucu: "Hayat kaynağı" }, { kelime: "BAL", ipucu: "Arıların ürettiği" }, { kelime: "ELMA", ipucu: "Kırmızı meyve" }, { kelime: "SÜT", ipucu: "Beyaz içecek" }] }
    }
  ]
};
