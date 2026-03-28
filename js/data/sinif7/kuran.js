/* 7. Sınıf - Kur'an-ı Kerim */
window.HIKMET_DATA = window.HIKMET_DATA || {};
window.HIKMET_DATA["7-kuran"] = {
  kitapAdi: "Kur'an-ı Kerim", sinif: 7,
  uniteler: [
    {
      id: 1, baslik: "Kur'an'ı Tanıyalım",
      bilgiKartlari: [
        { on: "Kur'an-ı Kerim", arka: "Allah tarafından Hz. Muhammed'e Cebrail aracılığıyla indirilen son ilahi kitaptır. 23 yılda tamamlandı." },
        { on: "Sure", arka: "Kur'an'ın bölümlerine sure denir. Kur'an'da 114 sure bulunmaktadır." },
        { on: "Ayet", arka: "Sureleri oluşturan cümle ya da cümle gruplarına ayet denir. Kur'an'da 6236 ayet vardır." },
        { on: "Cüz", arka: "Kur'an 30 cüze bölünmüştür. Her cüz eşit parçalara ayrılmıştır." },
        { on: "Fatiha Suresi", arka: "Kur'an'ın ilk suresidir. 7 ayetten oluşur. Her namazda okunması farzdır." },
        { on: "Nas Suresi", arka: "Kur'an'ın son suresidir. İnsanların şeytandan korunmak için dua ettiği suredir." },
      ],
      dogruYanlis: [
        { ifade: "Kur'an 114 sureden oluşmaktadır.", dogru: true, aciklama: "Kur'an-ı Kerim 114 sureden oluşur." },
        { ifade: "Fatiha, Kur'an'ın son suresidir.", dogru: false, aciklama: "Fatiha ilk, Nas ise son suredir." },
        { ifade: "Kur'an 30 cüze bölünmüştür.", dogru: true, aciklama: "Kur'an kolayca okunabilmesi için 30 cüze bölünmüştür." },
        { ifade: "Kur'an 10 yılda tamamlanmıştır.", dogru: false, aciklama: "Kur'an 23 yılda tamamlanmıştır." },
        { ifade: "Kur'an'ın her namazda okunan suresi Fatiha'dır.", dogru: true, aciklama: "Namazın her rekâtında Fatiha okunması farzdır." },
      ],
      bilgiYarismasi: [
        { soru: "Kur'an'da kaç sure bulunmaktadır?", secenekler: ["99", "110", "114", "120"], dogru: 2, aciklama: "Kur'an-ı Kerim 114 sureden oluşur." },
        { soru: "Kur'an kaç cüze bölünmüştür?", secenekler: ["20", "25", "30", "40"], dogru: 2, aciklama: "Kur'an 30 cüze bölünmüştür." },
        { soru: "Kur'an kaç yılda tamamlandı?", secenekler: ["10", "15", "20", "23"], dogru: 3, aciklama: "Kur'an-ı Kerim 23 yılda tamamlandı." },
        { soru: "Her namazda okunması farz olan sure hangisidir?", secenekler: ["Nas", "İhlas", "Fatiha", "Felak"], dogru: 2, aciklama: "Namazda Fatiha okumak farzdır." },
        { soru: "Kur'an'da kaç ayet bulunmaktadır?", secenekler: ["4000", "5000", "6236", "7000"], dogru: 2, aciklama: "Kur'an'da 6236 ayet bulunmaktadır." },
      ],
      eslestirme: [
        { terim: "Sure sayısı", tanim: "114" },
        { terim: "Ayet sayısı", tanim: "6236" },
        { terim: "Cüz sayısı", tanim: "30" },
        { terim: "İlk sure", tanim: "Fatiha" },
        { terim: "Son sure", tanim: "Nas" },
        { terim: "İndirilme süresi", tanim: "23 yıl" },
      ],
      siralama: [{ baslik: "Kur'an'ın yapısal birimlerini büyükten küçüğe sırala", elemanlar: ["1. Kur'an (tamamı)", "2. Cüz (30 parça)", "3. Hizb (120 parça)", "4. Sure (114)", "5. Ayet (6236)"] }],
      testler: [
        { soru: "Kur'an hangi dilde indirilmiştir?", secenekler: ["Türkçe", "Farsça", "Arapça", "İbranice"], dogru: 2 },
        { soru: "Kur'an'ı peygambere ulaştıran melek kimdir?", secenekler: ["Mikail", "Azrail", "Cebrail", "İsrafil"], dogru: 2 },
        { soru: "İlk defa Kur'an'ı kitap olarak bir araya toplayan halife kimdir?", secenekler: ["Hz. Ömer", "Hz. Ebubekir", "Hz. Osman", "Hz. Ali"], dogru: 1 },
        { soru: "Kur'an'ın en uzun suresi hangisidir?", secenekler: ["Fatiha", "Bakara", "Ali İmran", "Nisa"], dogru: 1 },
        { soru: "Kur'an'ın en kısa suresi hangisidir?", secenekler: ["Fatiha", "İhlas", "Kevser", "Nas"], dogru: 2 },
      ],
      bulmaca: { kelimeler: [{ kelime: "SURE", ipucu: "Kur'an'ın bölümü" }, { kelime: "AYET", ipucu: "Surenin cümlesi" }, { kelime: "FATİHA", ipucu: "İlk sure" }, { kelime: "CÜZ", ipucu: "30'da bir parça" }, { kelime: "KURAN", ipucu: "Son ilahi kitap" }] }
    },
    {
      id: 2, baslik: "Tecvit – Med, İhfa, İzhar, İklab",
      bilgiKartlari: [
        { on: "Tecvit", arka: "Kur'an'ı güzel ve doğru okumak için uygulanan kurallara tecvit denir." },
        { on: "Med", arka: "Sesi uzatmak demektir. Elif, vav veya ye harfleri geldiğinde ses uzatılır." },
        { on: "İhfa", arka: "Sesi gizlemek demektir. Nunun sükun veya tenvinden sonra belirli harfler gelince uygulanır." },
        { on: "İzhar", arka: "Sesi açık okumak demektir. Nun sükun veya tenvinden sonra boğaz harfleri gelince uygulanır." },
        { on: "İklab", arka: "Dönüştürmek demektir. Nun sükun veya tenvin'den sonra be harfi gelince nun, mim gibi okunur." },
        { on: "İdğam", arka: "Birleştirmek demektir. İki aynı veya benzer harf yan yana gelince birleştirilerek okunur." },
      ],
      dogruYanlis: [
        { ifade: "Tecvit, Kur'an'ı doğru okumak için uygulanan kurallardır.", dogru: true, aciklama: "Tecvit; Kur'an tilavetinin doğru ve güzel yapılmasını sağlar." },
        { ifade: "Med, sesi kısa okumak demektir.", dogru: false, aciklama: "Med sesi uzatmak demektir." },
        { ifade: "İzhar, sesi açıkça okumak demektir.", dogru: true, aciklama: "İzhar Arapçada açık okuma anlamına gelir." },
        { ifade: "İhfa, boğaz harflerinde uygulanır.", dogru: false, aciklama: "İhfa belirli harflerde uygulanır; boğaz harflerinde izhar yapılır." },
        { ifade: "İklab, nunu mime dönüştürerek okumaktır.", dogru: true, aciklama: "İklab 'be' harfinden önce nunu 'mim' gibi okumaktır." },
      ],
      bilgiYarismasi: [
        { soru: "Kur'an'ı güzel ve doğru okuma kurallarına ne denir?", secenekler: ["Kıraat", "Tecvit", "Tilâvet", "Hafıza"], dogru: 1, aciklama: "Bu kurallara tecvit denir." },
        { soru: "Sesi uzatma kuralına ne ad verilir?", secenekler: ["İhfa", "İzhar", "Med", "İklab"], dogru: 2, aciklama: "Ses uzatmaya med denir." },
        { soru: "Nun sükun veya tenvin'den sonra boğaz harfi gelince uygulanan kural hangisidir?", secenekler: ["İhfa", "İzhar", "İklab", "İdğam"], dogru: 1, aciklama: "Boğaz harflerinde izhar uygulanır." },
        { soru: "İklab kuralında nun hangi harfe dönüşür?", secenekler: ["Elif", "Mim", "Vav", "He"], dogru: 1, aciklama: "İklabda nun, mim gibi okunur." },
        { soru: "İki aynı veya benzer harfi birleştirerek okumaya ne denir?", secenekler: ["Med", "İhfa", "İdğam", "İzhar"], dogru: 2, aciklama: "Bu kurala idğam denir." },
      ],
      eslestirme: [
        { terim: "Med", tanim: "Sesi uzatmak" },
        { terim: "İhfa", tanim: "Sesi gizlemek" },
        { terim: "İzhar", tanim: "Sesi açık okumak" },
        { terim: "İklab", tanim: "Nunu mime dönüştürmek" },
        { terim: "İdğam", tanim: "Harfleri birleştirmek" },
        { terim: "Tecvit", tanim: "Kur'an okuma kuralları" },
      ],
      siralama: [{ baslik: "Nun sükun kurallarını zorunluluk derecesine göre sırala", elemanlar: ["1. İzhar (Açık oku – boğaz harfleri)", "2. İdğam (Birleştir)", "3. İklab (Dönüştür – be harfi)", "4. İhfa (Gizle – diğer harfler)"] }],
      testler: [
        { soru: "Tecvit bilmek zorunlu mudur?", secenekler: ["Hayır", "Evet, farz-ı ayındır", "Sadece imamlar için", "Tavsiye edilir"], dogru: 1 },
        { soru: "Med harfleri hangileridir?", secenekler: ["Elif, Vav, Ye", "Be, Te, Se", "Kef, Lam, Mim", "Dal, Zel, Re"], dogru: 0 },
        { soru: "Nun sükun veya tenvinden önce be gelince hangi kural uygulanır?", secenekler: ["İzhar", "İhfa", "İklab", "İdğam"], dogru: 2 },
        { soru: "İhfa kaç harfte uygulanır?", secenekler: ["6", "10", "15", "22"], dogru: 2 },
        { soru: "Kur'an okumaya başlamadan önce ne söylenir?", secenekler: ["Besmele", "Euzu besmele", "Hamdele", "Salavat"], dogru: 1 },
      ],
      bulmaca: { kelimeler: [{ kelime: "TECVİT", ipucu: "Kur'an okuma kuralları" }, { kelime: "MED", ipucu: "Ses uzatma" }, { kelime: "İZHAR", ipucu: "Açık okuma" }, { kelime: "İKLAB", ipucu: "Nunu mime çevirme" }, { kelime: "İHFA", ipucu: "Ses gizleme" }] }
    }
  ]
};
