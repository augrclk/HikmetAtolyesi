/* 8. Sınıf - Din Kültürü ve Ahlak Bilgisi */
window.HIKMET_DATA = window.HIKMET_DATA || {};
window.HIKMET_DATA["8-dkab"] = {
  kitapAdi: "Din Kültürü ve Ahlak Bilgisi", sinif: 8,
  uniteler: [
    {
      id: 1, baslik: "Kader ve Kaza İnancı",
      bilgiKartlari: [
        { on: "Kader", arka: "Allah'ın olmuş ve olacak her şeyi önceden bilmesi ve takdir etmesidir." },
        { on: "Kaza", arka: "Allah'ın takdir ettiği şeylerin zamanı gelince gerçekleşmesidir." },
        { on: "İrade", arka: "İnsanın özgür iradesi (cüz'i irade) bulunur; kendi seçimlerinden sorumludur." },
        { on: "Tevekkül", arka: "Gerekli önlemleri aldıktan sonra sonucu Allah'a bırakmaktır." },
        { on: "Rızık", arka: "Canlıların yaşaması için gerekli olan her şey. Allah her canlının rızkını yaratmıştır." },
        { on: "Ecel", arka: "Her canlı için Allah'ın takdir ettiği ölüm vaktidir. Ne öne çekilir ne de ertelenir." },
      ],
      dogruYanlis: [
        { ifade: "Kader inancı, İslam'ın 6 inanç esasından biridir.", dogru: true, aciklama: "Evet, kader inanç esaslarından sonuncusudur." },
        { ifade: "Kader inancı insanı sorumluluktan kurtarır.", dogru: false, aciklama: "Kader inancı sorumluluktan kurtarmaz; insan cüz'i iradesinden sorumludur." },
        { ifade: "Kaza, Allah'ın takdirinin gerçekleşmesidir.", dogru: true, aciklama: "Kaza, kaderleşmiş olanın gerçekleşmesidir." },
        { ifade: "Tevekkül, hiçbir şey yapmadan beklemektir.", dogru: false, aciklama: "Tevekkül önlem aldıktan sonra Allah'a güvenmektir." },
        { ifade: "Ecel öne çekilip geciktirilebilir.", dogru: false, aciklama: "Ecel Allah'ın takdiriyle belirlidir; değiştirilemez." },
      ],
      bilgiYarismasi: [
        { soru: "Allah'ın olmuş ve olacak her şeyi önceden bilmesine ne denir?", secenekler: ["Kaza", "Kader", "Tevekkül", "İrade"], dogru: 1, aciklama: "Kader, Allah'ın her şeyi önceden bilip takdir etmesidir." },
        { soru: "Kader inancı insana ne kazandırır?", secenekler: ["Tembellik", "Huzur ve sabır", "Çaresizlik", "İlgisizlik"], dogru: 1, aciklama: "Kader inancı insana huzur, sabır ve teslimiyet kazandırır." },
        { soru: "Gerekli önlemleri aldıktan sonra sonucu Allah'a bırakmaya ne denir?", secenekler: ["Kader", "Tevekkül", "Sabır", "Tövbe"], dogru: 1, aciklama: "Bu davranışa tevekkül denir." },
        { soru: "Her canlı için belirlenen ölüm vaktine ne denir?", secenekler: ["Kader", "Kaza", "Ecel", "Tevekkül"], dogru: 2, aciklama: "Her canlının eceli Allah tarafından belirlenmiştir." },
        { soru: "Kader konusunda insanın sorumluluğu nedir?", secenekler: ["Hiçbir sorumluluğu yoktur", "Cüz'i iradesiyle yaptıklarından sorumludur", "Sadece büyük günahlardan sorumludur", "Allah'ın verdiği kaderden sorumludur"], dogru: 1, aciklama: "İnsan kendi seçimlerinden sorumludur." },
      ],
      eslestirme: [
        { terim: "Kader", tanim: "Allah'ın önceden bilip takdir etmesi" },
        { terim: "Kaza", tanim: "Takdirin gerçekleşmesi" },
        { terim: "Tevekkül", tanim: "Önlem alıp Allah'a güvenmek" },
        { terim: "Ecel", tanim: "Ölüm vakti" },
        { terim: "Rızık", tanim: "Canlıların geçimi" },
        { terim: "Cüz'i irade", tanim: "İnsanın özgür seçim gücü" },
      ],
      siralama: [{ baslik: "İnancın 6 esasını doğru sıraya koy", elemanlar: ["1. Allah'a iman", "2. Meleklere iman", "3. Kitaplara iman", "4. Peygamberlere iman", "5. Ahirete iman", "6. Kadere iman"] }],
      testler: [
        { soru: "İslam'ın kaç inanç esası vardır?", secenekler: ["4", "5", "6", "7"], dogru: 2 },
        { soru: "Kader ve kaza inancı hangi esasin içinde yer alır?", secenekler: ["Meleklere iman", "Kitaplara iman", "Ahirete iman", "Kadere iman"], dogru: 3 },
        { soru: "Allah'ın her şeyi önceden bilmesine ne denir?", secenekler: ["Kaza", "Kıdem", "İlm-i ilâhî", "Kader"], dogru: 3 },
        { soru: "Tevekkül kavramının doğru tanımı hangisidir?", secenekler: ["Çalışmadan beklemek", "Çalışıp sonucu Allah'a bırakmak", "Sadece dua etmek", "Her şeyi kabullenmek"], dogru: 1 },
        { soru: "Kader inancı insana hangi duyguyu vermez?", secenekler: ["Huzur", "Sabır", "Şükür", "Tembellik"], dogru: 3 },
      ],
      bulmaca: { kelimeler: [{ kelime: "KADER", ipucu: "Allah'ın takdiri" }, { kelime: "KAZA", ipucu: "Takdirin gerçekleşmesi" }, { kelime: "TEVEKKÜL", ipucu: "Allah'a güvenmek" }, { kelime: "ECEL", ipucu: "Ölüm vakti" }, { kelime: "İRADE", ipucu: "Seçim gücü" }] }
    },
    {
      id: 2, baslik: "Zekât ve Sadaka",
      bilgiKartlari: [
        { on: "Zekât", arka: "İslam'ın beş şartından biri. Nisap miktarına ulaşan malın kırkta birini Allah yolunda vermektir." },
        { on: "Nisap", arka: "Zekât yükümlülüğü için gerekli minimum mal miktarıdır. 80,18 gr altın veya değerine karşılık gelir." },
        { on: "Sadaka", arka: "Zorunlu olmayan, gönüllü olarak yapılan yardımdır. Her iyilik sadaka sayılır." },
        { on: "Sadaka-i Câriye", arka: "Faydası devam eden, sürekli sevap kazandıran hayırlardır (okul, cami, çeşme yapımı gibi)." },
        { on: "Fitre", arka: "Ramazan'ın sonunda ödenen zorunlu sadakadır. Her Müslüman'a farz-ı ayındır." },
        { on: "Zekât Kimlere Verilir", arka: "Fakirler, miskinler, borçlular, yolda kalanlar, İslam'a yeni girenler, köle azatlığı ve Allah yolundakiler." },
      ],
      dogruYanlis: [
        { ifade: "Zekât, İslam'ın beş şartından biridir.", dogru: true, aciklama: "Zekât beş şarttan dördüncüsüdür." },
        { ifade: "Zekât malın yarısı verilir.", dogru: false, aciklama: "Zekât malın kırkta biridir (%2,5)." },
        { ifade: "Sadaka-i câriye, sürekli sevap kazandıran hayırdır.", dogru: true, aciklama: "Fayda sürdüğü sürece sevap akar." },
        { ifade: "Fitre, Kurban Bayramı'nda ödenir.", dogru: false, aciklama: "Fitre Ramazan Bayramı öncesinde ödenir." },
        { ifade: "Her iyilik sadaka sayılır.", dogru: true, aciklama: "Hz. Muhammed 'Güler yüz bile sadakadır' buyurmuştur." },
      ],
      bilgiYarismasi: [
        { soru: "Zekât malın kaçta kaçıdır?", secenekler: ["Onda biri", "Yirmide biri", "Kırkta biri", "Yüzde biri"], dogru: 2, aciklama: "Zekât malın kırkta biri (%2,5)dır." },
        { soru: "Ramazan'ın sonunda ödenen zorunlu sadakaya ne denir?", secenekler: ["Zekât", "Fitre", "Kurban", "Infak"], dogru: 1, aciklama: "Bu sadakaya fitre denir." },
        { soru: "Gönüllü olarak yapılan yardıma ne denir?", secenekler: ["Zekât", "Fitre", "Sadaka", "Öşür"], dogru: 2, aciklama: "Gönüllü yardıma sadaka denir." },
        { soru: "Fayda ve sevabı sürekli devam eden hayıra ne denir?", secenekler: ["Zekât", "Sadaka-i câriye", "Fitre", "Infak"], dogru: 1, aciklama: "Sadaka-i câriye, sürekli sevap kazandıran hayırdır." },
        { soru: "Zekât zorunluluğu için gereken minimum mal miktarına ne denir?", secenekler: ["Kâr", "Nisap", "Fitre", "Öşür"], dogru: 1, aciklama: "Nisap, zekât yükümlülüğü için gerekli minimum miktardır." },
      ],
      eslestirme: [
        { terim: "Zekât oranı", tanim: "Kırkta bir (%2,5)" },
        { terim: "Fitre", tanim: "Ramazan sonu sadakası" },
        { terim: "Nisap", tanim: "Minimum zekât miktarı" },
        { terim: "Sadaka-i câriye", tanim: "Sürekli sevap" },
        { terim: "Öşür", tanim: "Ürünlerin zekâtı" },
        { terim: "Sadaka", tanim: "Gönüllü yardım" },
      ],
      siralama: [{ baslik: "Zekâtın şartlarını sırala", elemanlar: ["1. Müslüman olmak", "2. Hür ve akıllı olmak", "3. Nisap miktarı mala sahip olmak", "4. Malın üzerinden bir yıl geçmek", "5. Zekâtı hak sahiplerine vermek"] }],
      testler: [
        { soru: "Zekât hangi maldan alınmaz?", secenekler: ["Altın", "Gümüş", "Ticaret malı", "Ev eşyası"], dogru: 3 },
        { soru: "Sadaka-i câriyeye örnek hangisidir?", secenekler: ["Para vermek", "Yemek vermek", "Okul inşa etmek", "Elbise vermek"], dogru: 2 },
        { soru: "Zekât kimlerden alınır?", secenekler: ["Tüm Müslümanlardan", "Nisap miktarına ulaşmış varlıklılardan", "Sadece zenginlerden", "Tüccarlardan"], dogru: 1 },
        { soru: "Zekâtın ekonomik etkisi nedir?", secenekler: ["Servetin azalması", "Servetin dağılımı ve fakirliğin azalması", "Enflasyon", "İşsizlik"], dogru: 1 },
        { soru: "Sadaka en az ne olabilir?", secenekler: ["Para", "Güler yüz", "Altın", "Yiyecek"], dogru: 1 },
      ],
      bulmaca: { kelimeler: [{ kelime: "ZEKÂT", ipucu: "İslam'ın beş şartından biri" }, { kelime: "SADAKA", ipucu: "Gönüllü yardım" }, { kelime: "NİSAP", ipucu: "Zekât için minimum miktar" }, { kelime: "FİTRE", ipucu: "Ramazan sadakası" }, { kelime: "İNFAK", ipucu: "Allah yolunda harcamak" }] }
    },
    {
      id: 3, baslik: "Hz. Muhammed'in Özellikleri",
      bilgiKartlari: [
        { on: "Sıdk", arka: "Doğruluk ve dürüstlük. Hz. Muhammed hiç yalan söylememiştir; 'El-Emin' (güvenilir) lakabıyla anılırdı." },
        { on: "Emanet", arka: "Güvenilirlik. Hz. Muhammed'e 'El-Emin' denirdi; kendisine emanet edilen hiçbir şeye ihanet etmedi." },
        { on: "Fetanet", arka: "Üstün zekâ ve kavrayış. Hz. Muhammed tüm meseleleri en isabetli şekilde çözerdi." },
        { on: "İsmet", arka: "Günahsızlık, masumiyet. Peygamberler günah işlemez, hata yaparlarsa Allah tarafından düzeltilir." },
        { on: "Tebliğ", arka: "Allah'ın mesajını eksiksiz aktarma görevi. Hz. Muhammed vahyi tam olarak aktarmıştır." },
        { on: "Şefaat", arka: "Kıyamette günahkâr Müslümanlar için Allah'tan af dileme yetkisi. Hz. Muhammed'e verilmiştir." },
      ],
      dogruYanlis: [
        { ifade: "'El-Emin' lakabı Hz. Muhammed'e güvenilirliği sebebiyle verilmiştir.", dogru: true, aciklama: "El-Emin güvenilir anlamına gelir." },
        { ifade: "Fetanet, peygamberin günahsızlığını ifade eder.", dogru: false, aciklama: "Fetanet üstün zekâ demektir; günahsızlık ismet'tir." },
        { ifade: "Tebliğ, Allah'ın mesajını eksiksiz aktarmak demektir.", dogru: true, aciklama: "Hz. Muhammed vahyi tam olarak tebliğ etmiştir." },
        { ifade: "Şefaat yetkisi tüm Müslümanlara aittir.", dogru: false, aciklama: "Şefaat özellikle Hz. Muhammed'e verilmiş bir yetkidir." },
        { ifade: "Peygamberler büyük günah işleyebilir.", dogru: false, aciklama: "Peygamberler ismet sıfatı gereği günahsızdır." },
      ],
      bilgiYarismasi: [
        { soru: "'El-Emin' ne anlama gelir?", secenekler: ["Akıllı", "Güvenilir", "Doğru", "Cesur"], dogru: 1, aciklama: "El-Emin güvenilir demektir." },
        { soru: "Peygamberlerin günahsızlığına ne denir?", secenekler: ["Sıdk", "Emanet", "İsmet", "Fetanet"], dogru: 2, aciklama: "İsmet peygamberlerin günahsızlık sıfatıdır." },
        { soru: "Hz. Muhammed'in üstün zekâsını ifade eden peygamberlik sıfatı hangisidir?", secenekler: ["Sıdk", "Fetanet", "Tebliğ", "İsmet"], dogru: 1, aciklama: "Fetanet, peygamberin üstün zekâsını ifade eder." },
        { soru: "Allah'ın mesajını eksiksiz iletmek hangi sıfattır?", secenekler: ["Emanet", "Sıdk", "Tebliğ", "Şefaat"], dogru: 2, aciklama: "Tebliğ, Allah'ın mesajını tam aktarma görevidir." },
        { soru: "Kıyamette günahkârlar için şefaat etme yetkisi kime aittir?", secenekler: ["Tüm peygamberlere", "Hz. Muhammed'e", "Meleklere", "Salihlere"], dogru: 1, aciklama: "Büyük şefaat yetkisi özellikle Hz. Muhammed'e aittir." },
      ],
      eslestirme: [
        { terim: "Sıdk", tanim: "Doğruluk" },
        { terim: "Emanet", tanim: "Güvenilirlik" },
        { terim: "Fetanet", tanim: "Üstün zekâ" },
        { terim: "İsmet", tanim: "Günahsızlık" },
        { terim: "Tebliğ", tanim: "Mesajı eksiksiz aktarma" },
        { terim: "El-Emin", tanim: "Hz. Muhammed'in lakabı" },
      ],
      siralama: [{ baslik: "Peygamberlerin 5 temel sıfatını sırala", elemanlar: ["1. Sıdk (Doğruluk)", "2. Emanet (Güvenilirlik)", "3. Fetanet (Zekâ)", "4. İsmet (Günahsızlık)", "5. Tebliğ (Mesajı aktarma)"] }],
      testler: [
        { soru: "Hz. Muhammed peygamberlik öncesi hangi lakapla anılırdı?", secenekler: ["El-Fâruk", "El-Emin", "Zü'n-Nûreyn", "El-Kerîm"], dogru: 1 },
        { soru: "Peygamberlerin yalan söylememesi hangi sıfatla ifade edilir?", secenekler: ["İsmet", "Emanet", "Sıdk", "Fetanet"], dogru: 2 },
        { soru: "Hz. Muhammed'in şefaati kimi kapsar?", secenekler: ["Sadece sahabeleri", "Tüm Müslümanları", "Tüm insanları", "Sadece Hz. Hatice'yi"], dogru: 1 },
        { soru: "İsmet sıfatı ne anlama gelir?", secenekler: ["Güçlülük", "Güvenilirlik", "Günah işlememe", "Zekâ"], dogru: 2 },
        { soru: "Tebliğ görevini yerine getirmeyen peygamber olur mu?", secenekler: ["Evet olur", "Hayır, tebliğ farzdır", "Bazen eksik bırakabilir", "Sadece zorla"], dogru: 1 },
      ],
      bulmaca: { kelimeler: [{ kelime: "SIDK", ipucu: "Doğruluk sıfatı" }, { kelime: "EMANET", ipucu: "Güvenilirlik" }, { kelime: "İSMET", ipucu: "Günahsızlık" }, { kelime: "TEBLIĞ", ipucu: "Mesajı aktarma" }, { kelime: "ELEMİN", ipucu: "Hz. Muhammed'in lakabı" }] }
    }
  ]
};
