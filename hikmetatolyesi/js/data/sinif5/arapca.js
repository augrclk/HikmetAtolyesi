/* ============================================================
   5. Sınıf - Arapça
   ============================================================ */
window.HIKMET_DATA = window.HIKMET_DATA || {};

window.HIKMET_DATA["5-arapca"] = {
  kitapAdi: "Arapça",
  sinif: 5,
  uniteler: [
    {
      id: 1,
      baslik: "Selamlaşma",
      bilgiKartlari: [
        { on: "Merhaba", arka: "Arapça'da 'merhaba' (مرحبا) kelimesi selamlaşmada kullanılır. 'Hoş geldin, rahat et' anlamına gelir.", rtl: true },
        { on: "Selam / Es-Selamu Aleykum", arka: "Müslümanların selamlaşma ifadesi 'Es-Selamu Aleykum' (السلام عليكم) yani 'Allah'ın selamı üzerinize olsun' demektir." },
        { on: "Ve Aleykum Selam", arka: "Selama verilen cevap 'Ve aleykum selam' (وعليكم السلام) yani 'Sizin üzerinize de olsun' demektir." },
        { on: "Keyfe Haluk?", arka: "'Keyfe haluk?' (كيف حالك) 'Nasılsın?' anlamına gelir. Erkeklere 'keyfe haluk', kadınlara 'keyfe haluuki' denir." },
        { on: "Bi Khayr", arka: "'Bi khayr' (بخير) 'İyiyim' anlamına gelir. 'Bi khayr, şükren' diyerek 'İyiyim, teşekkürler' denilebilir." },
        { on: "Şükren / Afvan", arka: "'Şükren' (شكراً) 'teşekkür ederim', 'afvan' (عفواً) ise 'rica ederim, bir şey değil' anlamına gelir." },
      ],
      dogruYanlis: [
        { ifade: "'Es-Selamu Aleykum' Arapça'da selamlaşma ifadesidir.", dogru: true, aciklama: "Müslümanların birbirine verdiği selam budur." },
        { ifade: "'Keyfe haluk?' 'Hoşça kal' anlamına gelir.", dogru: false, aciklama: "'Keyfe haluk?' 'Nasılsın?' anlamına gelir." },
        { ifade: "'Şükren' Arapça'da teşekkür anlamına gelir.", dogru: true, aciklama: "'Şükren' Arapça teşekkür ifadesidir." },
        { ifade: "'Bi khayr' 'Üzgünüm' anlamına gelir.", dogru: false, aciklama: "'Bi khayr' 'İyiyim' anlamına gelir." },
        { ifade: "Selama verilen cevap 'Ve aleykum selam'dır.", dogru: true, aciklama: "Selam veren birine 'Ve aleykum selam' diyerek cevap verilir." },
      ],
      bilgiYarismasi: [
        { soru: "'Es-Selamu Aleykum' ne anlama gelir?", secenekler: ["Hoşça kal", "Allah'ın selamı üzerinize olsun", "Nasılsın", "Teşekkürler"], dogru: 1, aciklama: "Müslümanların selamı, Allah'ın selamını dilemektir." },
        { soru: "Arapça'da 'Nasılsın?' nasıl denir?", secenekler: ["Şükren", "Merhaba", "Keyfe haluk", "Bi khayr"], dogru: 2, aciklama: "'Keyfe haluk?' 'Nasılsın?' demektir." },
        { soru: "Arapça'da 'İyiyim' nasıl denir?", secenekler: ["Afvan", "Bi khayr", "Şükren", "Merhaba"], dogru: 1, aciklama: "'Bi khayr' iyiyim anlamına gelir." },
        { soru: "Arapça'da 'Teşekkür ederim' nasıl denir?", secenekler: ["Afvan", "Bi khayr", "Merhaba", "Şükren"], dogru: 3, aciklama: "'Şükren' teşekkür ifadesidir." },
        { soru: "'Afvan' ne anlama gelir?", secenekler: ["Teşekkürler", "Nasılsın", "Rica ederim", "İyiyim"], dogru: 2, aciklama: "'Afvan' rica ederim, bir şey değil anlamına gelir." },
      ],
      eslestirme: [
        { terim: "Es-Selamu Aleykum", tanim: "Allah'ın selamı üzerinize olsun" },
        { terim: "Ve aleykum selam", tanim: "Selama verilen cevap" },
        { terim: "Keyfe haluk", tanim: "Nasılsın?" },
        { terim: "Bi khayr", tanim: "İyiyim" },
        { terim: "Şükren", tanim: "Teşekkür ederim" },
        { terim: "Afvan", tanim: "Rica ederim" },
      ],
      siralama: [
        {
          baslik: "Tipik bir Arapça selamlaşma diyaloğunu sırala",
          elemanlar: ["1. Es-Selamu Aleykum (Selam verme)", "2. Ve aleykum selam (Selama cevap)", "3. Keyfe haluk? (Nasılsın?)", "4. Bi khayr, şükren (İyiyim, teşekkürler)", "5. Afvan (Rica ederim)"],
        }
      ],
      testler: [
        { soru: "Müslümanların selamlaşma ifadesi hangisidir?", secenekler: ["Merhaba", "Es-Selamu Aleykum", "Şükren", "Afvan"], dogru: 1 },
        { soru: "'Bi khayr' Türkçe ne demektir?", secenekler: ["Teşekkürler", "Nasılsın", "İyiyim", "Hoşça kal"], dogru: 2 },
        { soru: "Arapça'da kadınlara 'Nasılsın?' nasıl denir?", secenekler: ["Keyfe haluk", "Keyfe haluuki", "Bi khayr", "Şükren"], dogru: 1 },
        { soru: "Selamın cevabı nedir?", secenekler: ["Şükren", "Merhaba", "Afvan", "Ve aleykum selam"], dogru: 3 },
        { soru: "'Merhaba' kelimesinin Arapça'daki anlamı nedir?", secenekler: ["Hoşça kal", "Teşekkürler", "Hoş geldin, rahat et", "Görüşürüz"], dogru: 2 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "SELAM", ipucu: "Müslümanların selamlaşma ifadesi" },
          { kelime: "SUKREN", ipucu: "Arapça teşekkür" },
          { kelime: "MERHABA", ipucu: "Arapça hoş geldin" },
          { kelime: "AFVAN", ipucu: "Arapça rica ederim" },
          { kelime: "BIKAYR", ipucu: "Arapça iyiyim" },
          { kelime: "KEYFE", ipucu: "Arapça nasılsın kelimesinin başı" },
        ]
      }
    },
    {
      id: 2,
      baslik: "Renkler ve Sayılar",
      bilgiKartlari: [
        { on: "Ahmar - Kırmızı", arka: "Arapça'da kırmızı renk 'ahmar' (أحمر) olarak söylenir. Kan, ateş ve elma gibi nesneler kırmızı (ahmar) renktedir.", rtl: true },
        { on: "Azrak - Mavi", arka: "Arapça'da mavi renk 'azrak' (أزرق) olarak söylenir. Gökyüzü ve deniz 'azrak' renklidir.", rtl: true },
        { on: "Akhdar - Yeşil", arka: "Arapça'da yeşil renk 'akhdar' (أخضر) olarak söylenir. İslam'da çok sevilen ve cennetle özdeştirilen bir renktir.", rtl: true },
        { on: "Asfar - Sarı", arka: "Arapça'da sarı renk 'asfar' (أصفر) olarak söylenir. Güneş ve altın 'asfar' renkli olarak nitelendirilebilir.", rtl: true },
        { on: "Abyad - Beyaz", arka: "Arapça'da beyaz renk 'abyad' (أبيض) olarak söylenir. Hz. Muhammed beyazı en güzel renk olarak tavsiye etmiştir.", rtl: true },
        { on: "Sayılar 1-5", arka: "Arapça'da 1=vahid, 2=isneyn, 3=selase, 4=erbaa, 5=hamse. Bu sayıları öğrenmek Kur'an ve İslami metinleri anlamada yardımcı olur." },
      ],
      dogruYanlis: [
        { ifade: "Arapça'da kırmızı renk 'ahmar' olarak söylenir.", dogru: true, aciklama: "'Ahmar' Arapça'da kırmızı demektir." },
        { ifade: "Arapça'da mavi renk 'akhdar'dır.", dogru: false, aciklama: "'Akhdar' yeşil demektir. Mavi 'azrak'tır." },
        { ifade: "Arapça'da 5 sayısı 'hamse' olarak söylenir.", dogru: true, aciklama: "'Hamse' Arapça'da 5 demektir." },
        { ifade: "'Abyad' Arapça'da siyah demektir.", dogru: false, aciklama: "'Abyad' beyaz demektir. Siyah 'esvad'dır." },
        { ifade: "Arapça'da 1 'vahid' olarak söylenir.", dogru: true, aciklama: "'Vahid' Arapça'da 1 anlamına gelir." },
      ],
      bilgiYarismasi: [
        { soru: "Arapça'da kırmızı renk nasıl söylenir?", secenekler: ["Azrak", "Ahmar", "Akhdar", "Asfar"], dogru: 1, aciklama: "'Ahmar' Arapça'da kırmızı demektir." },
        { soru: "Arapça'da mavi renk nasıl söylenir?", secenekler: ["Akhdar", "Asfar", "Azrak", "Abyad"], dogru: 2, aciklama: "'Azrak' mavi demektir." },
        { soru: "Arapça'da 3 sayısı nasıl söylenir?", secenekler: ["Vahid", "İsneyn", "Selase", "Erbaa"], dogru: 2, aciklama: "'Selase' Arapça'da 3 demektir." },
        { soru: "Arapça'da beyaz renk hangisidir?", secenekler: ["Ahmar", "Azrak", "Esvad", "Abyad"], dogru: 3, aciklama: "'Abyad' beyaz renktir." },
        { soru: "Arapça'da 10 sayısı nasıl söylenir?", secenekler: ["Hamse", "Sitte", "Ashere", "Tis'a"], dogru: 2, aciklama: "'Ashere' Arapça'da 10 demektir." },
      ],
      eslestirme: [
        { terim: "Ahmar", tanim: "Kırmızı" },
        { terim: "Azrak", tanim: "Mavi" },
        { terim: "Akhdar", tanim: "Yeşil" },
        { terim: "Asfar", tanim: "Sarı" },
        { terim: "Abyad", tanim: "Beyaz" },
        { terim: "Esvad", tanim: "Siyah" },
      ],
      siralama: [
        {
          baslik: "Arapça sayıları 1'den 5'e doğru sırala",
          elemanlar: ["1. Vahid (1)", "2. İsneyn (2)", "3. Selase (3)", "4. Erbaa (4)", "5. Hamse (5)"],
        }
      ],
      testler: [
        { soru: "Arapça'da yeşil renk nasıl söylenir?", secenekler: ["Ahmar", "Azrak", "Akhdar", "Asfar"], dogru: 2 },
        { soru: "Arapça'da 2 sayısı nasıl söylenir?", secenekler: ["Vahid", "İsneyn", "Selase", "Erbaa"], dogru: 1 },
        { soru: "Arapça'da sarı renk nasıl söylenir?", secenekler: ["Abyad", "Azrak", "Ahmar", "Asfar"], dogru: 3 },
        { soru: "Arapça'da siyah renk nasıl söylenir?", secenekler: ["Esvad", "Abyad", "Akhdar", "Azrak"], dogru: 0 },
        { soru: "Arapça'da 4 sayısı nasıl söylenir?", secenekler: ["Selase", "Erbaa", "Hamse", "Sitte"], dogru: 1 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "AHMAR", ipucu: "Arapça kırmızı" },
          { kelime: "AZRAK", ipucu: "Arapça mavi" },
          { kelime: "AKHDAR", ipucu: "Arapça yeşil" },
          { kelime: "ABYAD", ipucu: "Arapça beyaz" },
          { kelime: "VAHID", ipucu: "Arapça bir (1)" },
          { kelime: "HAMSE", ipucu: "Arapça beş (5)" },
        ]
      }
    },
    {
      id: 3,
      baslik: "Aile",
      bilgiKartlari: [
        { on: "Ab - Baba", arka: "Arapça'da baba 'ab' (أب) ya da 'wālid' olarak söylenir. Ailede babanın yeri Kur'an'da sıkça vurgulanır.", rtl: true },
        { on: "Umm - Anne", arka: "Arapça'da anne 'umm' (أم) ya da 'wālida' olarak söylenir. Hz. Muhammed 'cennet annelerin ayakları altındadır.' buyurmuştur.", rtl: true },
        { on: "Akh - Erkek Kardeş", arka: "Arapça'da erkek kardeş 'akh' (أخ) olarak söylenir. Kardeşlik İslam'ın temel değerlerindendir.", rtl: true },
        { on: "Ukht - Kız Kardeş", arka: "Arapça'da kız kardeş 'ukht' (أخت) olarak söylenir.", rtl: true },
        { on: "Jadd - Dede", arka: "Arapça'da dede 'jadd' (جد), nine ise 'jadda' (جدة) olarak söylenir. Büyüklere saygı İslam'da çok önemlidir.", rtl: true },
        { on: "Aile - El-Usra", arka: "Arapça'da aile 'el-usra' (الأسرة) ya da 'el-aile' olarak söylenir. Aile toplumun temel yapı taşıdır.", rtl: true },
      ],
      dogruYanlis: [
        { ifade: "Arapça'da baba 'ab' olarak söylenir.", dogru: true, aciklama: "'Ab' veya 'wālid' Arapça'da baba demektir." },
        { ifade: "Arapça'da anne 'akh' olarak söylenir.", dogru: false, aciklama: "'Akh' erkek kardeş demektir. Anne 'umm'dür." },
        { ifade: "Arapça'da kız kardeş 'ukht' olarak söylenir.", dogru: true, aciklama: "'Ukht' Arapça'da kız kardeş demektir." },
        { ifade: "Arapça'da dede 'jadda' olarak söylenir.", dogru: false, aciklama: "'Jadda' nine demektir. Dede 'jadd'dır." },
        { ifade: "Hz. Muhammed 'cennet annelerin ayakları altındadır.' buyurmuştur.", dogru: true, aciklama: "Bu hadis, anneye gösterilecek saygıyı vurgular." },
      ],
      bilgiYarismasi: [
        { soru: "Arapça'da baba nasıl söylenir?", secenekler: ["Umm", "Ukht", "Ab", "Akh"], dogru: 2, aciklama: "'Ab' Arapça'da baba demektir." },
        { soru: "Arapça'da anne nasıl söylenir?", secenekler: ["Ab", "Umm", "Akh", "Jadd"], dogru: 1, aciklama: "'Umm' Arapça'da anne demektir." },
        { soru: "Arapça'da erkek kardeş nasıl söylenir?", secenekler: ["Ukht", "Jadda", "Ab", "Akh"], dogru: 3, aciklama: "'Akh' erkek kardeş demektir." },
        { soru: "Arapça'da dede nasıl söylenir?", secenekler: ["Jadda", "Jadd", "Ab", "Umm"], dogru: 1, aciklama: "'Jadd' dede demektir." },
        { soru: "Arapça'da aile nasıl söylenir?", secenekler: ["El-Usra", "El-Kitab", "El-Bayt", "El-Madrase"], dogru: 0, aciklama: "'El-Usra' veya 'el-aile' aile demektir." },
      ],
      eslestirme: [
        { terim: "Ab", tanim: "Baba" },
        { terim: "Umm", tanim: "Anne" },
        { terim: "Akh", tanim: "Erkek kardeş" },
        { terim: "Ukht", tanim: "Kız kardeş" },
        { terim: "Jadd", tanim: "Dede" },
        { terim: "Jadda", tanim: "Nine" },
      ],
      siralama: [
        {
          baslik: "Aile bireylerini yakınlık sırasına göre diz",
          elemanlar: ["1. Anne (Umm)", "2. Baba (Ab)", "3. Erkek kardeş (Akh)", "4. Kız kardeş (Ukht)", "5. Dede (Jadd)", "6. Nine (Jadda)"],
        }
      ],
      testler: [
        { soru: "Arapça'da kız kardeş nasıl söylenir?", secenekler: ["Akh", "Ukht", "Umm", "Jadda"], dogru: 1 },
        { soru: "Arapça'da nine nasıl söylenir?", secenekler: ["Jadd", "Jadda", "Umm", "Ab"], dogru: 1 },
        { soru: "'El-Usra' Arapça'da ne demektir?", secenekler: ["Okul", "Aile", "Ev", "Sınıf"], dogru: 1 },
        { soru: "Hz. Muhammed annenin değerini hangi sözle ifade etmiştir?", secenekler: ["Anne en büyük abiddir", "Cennet annelerin ayakları altındadır", "Anneler öğretmendir", "Anneler peygamberdir"], dogru: 1 },
        { soru: "Arapça'da babanın bir diğer adı nedir?", secenekler: ["Wālida", "Wālid", "Jadd", "Akh"], dogru: 1 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "UMME", ipucu: "Arapça anne" },
          { kelime: "AKH", ipucu: "Arapça erkek kardeş" },
          { kelime: "UKHT", ipucu: "Arapça kız kardeş" },
          { kelime: "JADD", ipucu: "Arapça dede" },
          { kelime: "AILE", ipucu: "Arapça aile (türkçe yazımıyla)" },
          { kelime: "WALIID", ipucu: "Arapça baba (resmi)" },
        ]
      }
    },
    {
      id: 4,
      baslik: "Okul",
      bilgiKartlari: [
        { on: "Madrase - Okul", arka: "Arapça'da okul 'madrase' (مدرسة) olarak söylenir. Türkçe'deki 'medrese' kelimesi de bu kökten gelir.", rtl: true },
        { on: "Kitab - Kitap", arka: "Arapça'da kitap 'kitab' (كتاب) olarak söylenir. Kur'an'a da 'el-Kitab' (kitap) denir.", rtl: true },
        { on: "Kalam - Kalem", arka: "Arapça'da kalem 'kalam' (قلم) olarak söylenir. Türkçe'deki 'kalem' kelimesi Arapça'dan gelmiştir.", rtl: true },
        { on: "Muallim - Öğretmen", arka: "Arapça'da öğretmen 'muallim' (معلم) olarak söylenir. Türkçe'deki 'muallim' kelimesi de bu kökten gelmektedir.", rtl: true },
        { on: "Talebe - Öğrenci", arka: "Arapça'da öğrenci 'talebe' (طالب) olarak söylenir. Türkçe'deki 'talebe' kelimesi de Arapça kökenlidir.", rtl: true },
        { on: "Dars - Ders", arka: "Arapça'da ders 'dars' (درس) olarak söylenir. Türkçe'deki 'ders' kelimesi Arapça'dan alınmıştır.", rtl: true },
      ],
      dogruYanlis: [
        { ifade: "Arapça'da okul 'madrase' olarak söylenir.", dogru: true, aciklama: "'Madrase' okul demektir. Türkçe 'medrese' de buradan gelir." },
        { ifade: "Arapça'da kalem 'kitab' olarak söylenir.", dogru: false, aciklama: "'Kitab' kitap demektir. Kalem 'kalam'dır." },
        { ifade: "Arapça'da öğretmen 'muallim' olarak söylenir.", dogru: true, aciklama: "'Muallim' Arapça öğretmen demektir." },
        { ifade: "'Talebe' Arapça'da öğrenci anlamına gelir.", dogru: true, aciklama: "Türkçe'de de 'talebe' öğrenci anlamında kullanılır." },
        { ifade: "Türkçe'deki 'ders' kelimesi Latince'den alınmıştır.", dogru: false, aciklama: "'Ders' kelimesi Arapça 'dars'tan alınmıştır." },
      ],
      bilgiYarismasi: [
        { soru: "Arapça'da okul nasıl söylenir?", secenekler: ["Kitab", "Kalam", "Madrase", "Dars"], dogru: 2, aciklama: "'Madrase' okul demektir." },
        { soru: "Arapça'da öğretmen nasıl söylenir?", secenekler: ["Talebe", "Muallim", "Kitab", "Kalam"], dogru: 1, aciklama: "'Muallim' öğretmen demektir." },
        { soru: "Arapça'da kitap nasıl söylenir?", secenekler: ["Kalam", "Dars", "Kitab", "Madrase"], dogru: 2, aciklama: "'Kitab' kitap demektir." },
        { soru: "Arapça'da öğrenci nasıl söylenir?", secenekler: ["Muallim", "Talebe", "Dars", "Kitab"], dogru: 1, aciklama: "'Talebe' öğrenci demektir." },
        { soru: "Arapça'da ders nasıl söylenir?", secenekler: ["Kalam", "Kitab", "Madrase", "Dars"], dogru: 3, aciklama: "'Dars' ders demektir." },
      ],
      eslestirme: [
        { terim: "Madrase", tanim: "Okul" },
        { terim: "Kitab", tanim: "Kitap" },
        { terim: "Kalam", tanim: "Kalem" },
        { terim: "Muallim", tanim: "Öğretmen" },
        { terim: "Talebe", tanim: "Öğrenci" },
        { terim: "Dars", tanim: "Ders" },
      ],
      siralama: [
        {
          baslik: "Okulla ilgili Arapça kelimeleri Türkçe karşılıklarıyla eşleştirerek sırala",
          elemanlar: ["1. Madrase = Okul", "2. Dars = Ders", "3. Muallim = Öğretmen", "4. Talebe = Öğrenci", "5. Kitab = Kitap", "6. Kalam = Kalem"],
        }
      ],
      testler: [
        { soru: "Arapça'da kalem nasıl söylenir?", secenekler: ["Kitab", "Dars", "Kalam", "Madrase"], dogru: 2 },
        { soru: "'El-Kitab' Kur'an'da ne anlama gelir?", secenekler: ["Kalem", "Kitap (Kur'an)", "Sınıf", "Öğretmen"], dogru: 1 },
        { soru: "Türkçe 'medrese' kelimesi hangi Arapça kelimeden gelir?", secenekler: ["Dars", "Muallim", "Madrase", "Talebe"], dogru: 2 },
        { soru: "Arapça'da sınıf nasıl söylenir?", secenekler: ["Fasıl", "Kitab", "Kalam", "Dars"], dogru: 0 },
        { soru: "'Muallim' kelimesinin kökü ne anlama gelir?", secenekler: ["Bilmek", "Öğretmek", "Okumak", "Yazmak"], dogru: 1 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "MADRASE", ipucu: "Arapça okul" },
          { kelime: "KITAB", ipucu: "Arapça kitap" },
          { kelime: "KALAM", ipucu: "Arapça kalem" },
          { kelime: "MUALLIM", ipucu: "Arapça öğretmen" },
          { kelime: "TALEBE", ipucu: "Arapça öğrenci" },
          { kelime: "DARS", ipucu: "Arapça ders" },
        ]
      }
    }
  ]
};
