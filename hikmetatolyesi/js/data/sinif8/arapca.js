/* 8. Sınıf - Arapça */
window.HIKMET_DATA = window.HIKMET_DATA || {};
window.HIKMET_DATA["8-arapca"] = {
  kitapAdi: "Arapça", sinif: 8,
  uniteler: [
    {
      id: 1, baslik: "Günlük Yaşam Cümleleri",
      bilgiKartlari: [
        { on: "كَيْفَ حَالُكَ؟", arka: "Nasılsın? (Keyfe hâlük?)", rtl: true },
        { on: "أَنَا بِخَيْرٍ", arka: "İyiyim (Ene bihayr)", rtl: true },
        { on: "شُكْرًا", arka: "Teşekkürler (Şükran)", rtl: true },
        { on: "مِنْ فَضْلِكَ", arka: "Lütfen (Min fadlik)", rtl: true },
        { on: "مَعَ السَّلَامَةِ", arka: "Güle güle, Allaha ısmarladık (Mea's-selâme)", rtl: true },
        { on: "أَهْلًا وَسَهْلًا", arka: "Hoş geldiniz (Ehlen ve sehlen)", rtl: true },
      ],
      dogruYanlis: [
        { ifade: "'شُكْرًا' teşekkür demektir.", dogru: true, aciklama: "Şükran teşekkür anlamına gelir." },
        { ifade: "'أَنَا بِخَيْرٍ' nasılsın demektir.", dogru: false, aciklama: "'أَنَا بِخَيْرٍ' iyiyim demektir; nasılsın كَيْفَ حَالُكَ؟'dır." },
        { ifade: "'أَهْلًا وَسَهْلًا' hoş geldiniz demektir.", dogru: true, aciklama: "Ehlen ve sehlen hoş geldiniz demektir." },
        { ifade: "'مَعَ السَّلَامَةِ' merhaba demektir.", dogru: false, aciklama: "Mea's-selâme güle güle/allaha ısmarladık demektir." },
      ],
      bilgiYarismasi: [
        { soru: "'Teşekkür ederim' Arapçada nasıl söylenir?", secenekler: ["أَهْلًا", "شُكْرًا", "مِنْ فَضْلِكَ", "مَعَ السَّلَامَةِ"], dogru: 1, aciklama: "Şükran teşekkür demektir." },
        { soru: "كَيْفَ حَالُكَ؟ ne anlama gelir?", secenekler: ["İyiyim", "Nasılsın?", "Hoş geldiniz", "Güle güle"], dogru: 1, aciklama: "Keyfe hâlük nasılsın demektir." },
        { soru: "Güle güle / Allaha ısmarladık Arapçada nasıl denir?", secenekler: ["أَهْلًا", "شُكْرًا", "مَعَ السَّلَامَةِ", "أَنَا بِخَيْرٍ"], dogru: 2, aciklama: "Mea's-selâme güle güle demektir." },
        { soru: "'Lütfen' Arapçada nasıl söylenir?", secenekler: ["شُكْرًا", "مِنْ فَضْلِكَ", "أَهْلًا", "مَعَ السَّلَامَةِ"], dogru: 1, aciklama: "Min fadlik lütfen demektir." },
      ],
      eslestirme: [
        { terim: "كَيْفَ حَالُكَ؟", tanim: "Nasılsın?" },
        { terim: "أَنَا بِخَيْرٍ", tanim: "İyiyim" },
        { terim: "شُكْرًا", tanim: "Teşekkürler" },
        { terim: "مِنْ فَضْلِكَ", tanim: "Lütfen" },
        { terim: "مَعَ السَّلَامَةِ", tanim: "Güle güle" },
        { terim: "أَهْلًا وَسَهْلًا", tanim: "Hoş geldiniz" },
      ],
      siralama: [{ baslik: "Bir karşılaşmanın aşamalarını sırala", elemanlar: ["1. Selam ver (السَّلَامُ عَلَيْكُمْ)", "2. Nasılsın sor (كَيْفَ حَالُكَ؟)", "3. Cevap ver (أَنَا بِخَيْرٍ)", "4. Sohbet et", "5. Teşekkür et (شُكْرًا)", "6. Vedalaş (مَعَ السَّلَامَةِ)"] }],
      testler: [
        { soru: "Arapçada 'Merhaba' nasıl söylenir?", secenekler: ["شُكْرًا", "مَرْحَبًا", "مِنْ فَضْلِكَ", "أَهْلًا"], dogru: 1 },
        { soru: "'Özür dilerim' Arapçada nasıl ifade edilir?", secenekler: ["شُكْرًا", "آسِفٌ / عَفْوًا", "مَعَ السَّلَامَةِ", "أَهْلًا"], dogru: 1 },
        { soru: "عَفْوًا ne anlama gelir?", secenekler: ["Teşekkür", "Rica ederim / Afedersiniz", "Lütfen", "Güle güle"], dogru: 1 },
        { soru: "Arapçada evet ve hayır nasıl söylenir?", secenekler: ["نَعَمْ ve لَا", "أَيْ ve لَا", "نَعَمْ ve كَلَّا", "Hepsi doğru"], dogru: 0 },
      ],
      bulmaca: { kelimeler: [{ kelime: "SELAM", ipucu: "İslam'ın karşılama sözü" }, { kelime: "MERHABA", ipucu: "Selamlama" }, { kelime: "ŞÜKRAN", ipucu: "Teşekkür" }, { kelime: "EVET", ipucu: "Olumlu yanıt" }, { kelime: "HAYIR", ipucu: "Olumsuz yanıt" }] }
    },
    {
      id: 2, baslik: "Tarihi Mekanlar",
      bilgiKartlari: [
        { on: "مَكَّةُ الْمُكَرَّمَةُ", arka: "Mekke-i Mükerreme – Hz. Muhammed'in doğduğu, Kâbe'nin bulunduğu kutsal şehir", rtl: true },
        { on: "الْمَدِينَةُ الْمُنَوَّرَةُ", arka: "Medine-i Münevvere – Hz. Muhammed'in hicret ettiği şehir, Mescid-i Nebevî'nin bulunduğu yer", rtl: true },
        { on: "بَيْتُ الْمَقْدِسِ", arka: "Beytü'l-Makdis / Kudüs – Mescid-i Aksa'nın bulunduğu kutsal şehir", rtl: true },
        { on: "الْكَعْبَةُ", arka: "Kâbe – Mekke'deki kutsal yapı, dünyanın ilk ibadet evidir", rtl: true },
        { on: "الْمَسْجِدُ الْأَقْصَى", arka: "Mescid-i Aksa – Kudüs'teki üçüncü kutsal mescid", rtl: true },
        { on: "مَسْجِدُ النَّبِيِّ", arka: "Mescid-i Nebevî – Hz. Muhammed'in inşa ettiği Medine'deki cami", rtl: true },
      ],
      dogruYanlis: [
        { ifade: "الْكَعْبَةُ Mekke'de bulunur.", dogru: true, aciklama: "Kâbe Mekke'dedir." },
        { ifade: "Mescid-i Aksa Medine'dedir.", dogru: false, aciklama: "Mescid-i Aksa Kudüs'tedir." },
        { ifade: "Mescid-i Nebevî Hz. Muhammed tarafından inşa edildi.", dogru: true, aciklama: "Hz. Muhammed Medine'ye hicret edince Mescid-i Nebevî'yi inşa etti." },
        { ifade: "İslam'ın üç kutsal şehri Mekke, Medine ve İstanbul'dur.", dogru: false, aciklama: "Üç kutsal şehir Mekke, Medine ve Kudüs'tür." },
      ],
      bilgiYarismasi: [
        { soru: "الْكَعْبَةُ hangi şehirdedir?", secenekler: ["Medine", "Kudüs", "Mekke", "Taif"], dogru: 2, aciklama: "Kâbe Mekke'dedir." },
        { soru: "Hz. Muhammed'in hicret ettiği şehir hangisidir?", secenekler: ["Mekke", "Taif", "Medine", "Kudüs"], dogru: 2, aciklama: "Hz. Muhammed Medine'ye hicret etti." },
        { soru: "Mescid-i Aksa hangi şehirdedir?", secenekler: ["Mekke", "Medine", "Kudüs", "Şam"], dogru: 2, aciklama: "Mescid-i Aksa Kudüs'tedir." },
        { soru: "İslam'ın en kutsal üç şehri hangileridir?", secenekler: ["Mekke-Medine-Bağdat", "Mekke-Medine-Kudüs", "Mekke-Medine-Kahire", "Mekke-İstanbul-Kudüs"], dogru: 1, aciklama: "İslam'ın üç kutsal şehri Mekke, Medine ve Kudüs'tür." },
      ],
      eslestirme: [
        { terim: "مَكَّةُ", tanim: "Kâbe'nin şehri" },
        { terim: "الْمَدِينَةُ", tanim: "Mescid-i Nebevî'nin şehri" },
        { terim: "بَيْتُ الْمَقْدِسِ", tanim: "Mescid-i Aksa'nın şehri" },
        { terim: "الْكَعْبَةُ", tanim: "İlk ibadet evi" },
        { terim: "الْمَسْجِدُ الْأَقْصَى", tanim: "Üçüncü kutsal mescid" },
        { terim: "مَسْجِدُ النَّبِيِّ", tanim: "Hz. Muhammed'in camii" },
      ],
      siralama: [{ baslik: "Kutsal mekânları önemine göre sırala", elemanlar: ["1. Mescid-i Haram (Mekke)", "2. Mescid-i Nebevî (Medine)", "3. Mescid-i Aksa (Kudüs)"] }],
      testler: [
        { soru: "Arapçada Kudüs'ün tam adı nedir?", secenekler: ["مَكَّةُ الْمُكَرَّمَةُ", "بَيْتُ الْمَقْدِسِ", "الْمَدِينَةُ الْمُنَوَّرَةُ", "الْأَقْصَى"], dogru: 1 },
        { soru: "مَكَّةُ الْمُكَرَّمَةُ ne anlama gelir?", secenekler: ["Medine-i Münevvere", "Mekke-i Mükerreme", "Kudüs", "Şam"], dogru: 1 },
        { soru: "Kâbe kaç yılda bir ziyaret edilmesi tavsiye edilir?", secenekler: ["Her yıl", "Yılda 5 kez", "Gücü yetince ömürde bir", "Her 3 yılda bir"], dogru: 2 },
        { soru: "Arapçada 'şehir' nasıl söylenir?", secenekler: ["مَدِينَةٌ", "بَيْتٌ", "مَسْجِدٌ", "سُوقٌ"], dogru: 0 },
      ],
      bulmaca: { kelimeler: [{ kelime: "MEKKE", ipucu: "Kâbe'nin şehri" }, { kelime: "MEDİNE", ipucu: "Peygamberin şehri" }, { kelime: "KUDÜS", ipucu: "Mescid-i Aksa'nın şehri" }, { kelime: "KABE", ipucu: "İlk ibadet evi" }, { kelime: "CAMİ", ipucu: "İbadet yeri" }] }
    }
  ]
};
