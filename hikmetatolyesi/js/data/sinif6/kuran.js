/* ============================================================
   6. Sınıf - Kur'an-ı Kerim
   ============================================================ */
window.HIKMET_DATA = window.HIKMET_DATA || {};

window.HIKMET_DATA["6-kuran"] = {
  kitapAdi: "Kur'an-ı Kerim",
  sinif: 6,
  uniteler: [
    {
      id: 1,
      baslik: "Fatiha Suresi - Tekrar ve Derinleştirme",
      bilgiKartlari: [
        { on: "Fatiha Suresi Özeti", arka: "7 ayetten oluşan Fatiha suresi 'açan' anlamına gelir. Kur'an'ın ilk ve özet suresidir. Her namazda okunması farzdır." },
        { on: "Bismi'llahi'r-Rahmani'r-Rahim", arka: "Besmele: 'Rahman ve Rahim olan Allah'ın adıyla.' Her sureye ve önemli işe besmeleyle başlanır. Fatiha'nın ilk ayetidir." },
        { on: "El-Hamdu li'llahi Rabbi'l-Alemin", arka: "'Hamd, âlemlerin Rabbi Allah'a mahsustur.' Allah'a sınırsız övgü ve şükürü ifade eder." },
        { on: "İyyake Na'budu ve İyyake Neste'in", arka: "'Yalnız Sana kulluk eder ve yalnız Senden yardım dileriz.' Tevhidin en saf ifadesi; Allah'a tam teslimiyet." },
        { on: "Sırat-ı Müstakim", arka: "'Doğru yol' anlamına gelir. Fatiha'da bu yola hidayet edilmesi istenir. Peygamberlerin ve salih kulların yolu kastedilir." },
        { on: "Namazda Fatiha'nın Yeri", arka: "Namazın her rekâtında Fatiha okunur. Hz. Muhammed: 'Fatiha okunmayan namaz eksik bir namazdır.' buyurmuştur." },
      ],
      dogruYanlis: [
        { ifade: "Fatiha suresinde Allah'a hamd ve şükür yer alır.", dogru: true, aciklama: "Fatiha Allah'a hamd, O'nun sıfatları ve hidayet duasını içerir." },
        { ifade: "Fatiha suresinde şeytandan şikayet edilir.", dogru: false, aciklama: "Fatiha'da hidayet duası yapılır, şeytandan şikayet yoktur." },
        { ifade: "'İyyake na'budu' yalnızca Allah'a kulluk edileceğini bildirir.", dogru: true, aciklama: "'Yalnız Sana kulluk ederiz.' ile tevhit açıklanır." },
        { ifade: "Sırat-ı Müstakim, peygamberlerin gittiği yolu ifade eder.", dogru: true, aciklama: "Doğru yol, peygamberler ve salih kulların yoludur." },
        { ifade: "Fatiha suresi namazda yalnızca bir kez okunur.", dogru: false, aciklama: "Fatiha namazın her rekâtında okunur." },
      ],
      bilgiYarismasi: [
        { soru: "'Yalnız Sana kulluk eder, yalnız Senden yardım dileriz.' hangi ayettir?", secenekler: ["Fatiha 1. ayet", "Fatiha 4. ayet", "Fatiha 5. ayet", "Fatiha 7. ayet"], dogru: 2, aciklama: "Bu ifade Fatiha'nın 5. ayetidir." },
        { soru: "Sırat-ı Müstakim ne anlama gelir?", secenekler: ["Geniş yol", "Doğru yol", "Uzun yol", "Köy yolu"], dogru: 1, aciklama: "Sırat-ı Müstakim, doğru ve hakk yol demektir." },
        { soru: "Namazda Fatiha'nın okunması hangi hükümdedir?", secenekler: ["Sünnet", "Farz", "Vacip", "Mubah"], dogru: 1, aciklama: "Namazda Fatiha okumak farzdır." },
        { soru: "'El-Hamdu li'llahi Rabbi'l-Alemin' ne anlama gelir?", secenekler: ["Allah'tan başka ilah yoktur", "Hamd âlemlerin Rabbi Allah'a mahsustur", "Yalnız Allah'a kulluk ederiz", "Allah'a hidayet et"], dogru: 1, aciklama: "Hamd ve şükür anlamını taşır." },
        { soru: "Fatiha suresinin kaçıncı ayetinde hidayet duası yapılır?", secenekler: ["1.", "3.", "6.", "7."], dogru: 2, aciklama: "6. ve 7. ayetlerde hidayet için dua edilir." },
      ],
      eslestirme: [
        { terim: "Besmele", tanim: "Fatiha'nın 1. ayeti" },
        { terim: "El-Hamd", tanim: "Allah'a övgü ve şükür" },
        { terim: "İyyake na'budu", tanim: "Yalnız Sana kulluk ederiz" },
        { terim: "Sırat-ı Müstakim", tanim: "Doğru yol" },
        { terim: "Rabbi'l-Alemin", tanim: "Âlemlerin Rabbi" },
        { terim: "7 ayet", tanim: "Fatiha'nın uzunluğu" },
      ],
      siralama: [
        {
          baslik: "Fatiha suresini doğru sırayla diz",
          elemanlar: ["1. Bismillah (Besmele)", "2. El-Hamdü lillah (Hamd)", "3. Er-Rahman ir-Rahim (Sıfatlar)", "4. Maliki yevmiddin (Hesap günü sahibi)", "5. İyyake na'budu (Kulluk)", "6-7. İhdina's-sıratal müstakim (Hidayet duası)"],
        }
      ],
      testler: [
        { soru: "Fatiha'nın son iki ayeti ne içerir?", secenekler: ["Şükür", "Hidayet duası", "Allah'ın sıfatları", "Dünya hayatı"], dogru: 1 },
        { soru: "Fatiha'ya 'Ümmü'l-Kur'an' neden denir?", secenekler: ["En uzun sure olduğu için", "Kur'an'ın özünü taşıdığı için", "En çok okunduğu için", "İlk inen sure olduğu için"], dogru: 1 },
        { soru: "Namazda Fatiha okunmadan kılınan namaz nasıldır?", secenekler: ["Makbul", "Eksik", "Daha faziletli", "Geçersiz değildir"], dogru: 1 },
        { soru: "'Maliki yevmiddin' ne anlama gelir?", secenekler: ["Alemlerin Rabbi", "Hesap gününün sahibi", "Rahman ve Rahim", "Doğru yol"], dogru: 1 },
        { soru: "Fatiha suresi toplam kaç kelimeden oluşur?", secenekler: ["17", "22", "29", "35"], dogru: 2 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "FATIHA", ipucu: "Kur'an'ın açılış suresi" },
          { kelime: "HAMD", ipucu: "Allah'a övgü" },
          { kelime: "KULLUK", ipucu: "İyyake na'budu'nun anlamı" },
          { kelime: "HIDAYET", ipucu: "Sırat-ı Müstakim'e ulaşma" },
          { kelime: "BESMELE", ipucu: "Bismillah ile başlayan dua" },
          { kelime: "SIRAT", ipucu: "Yol anlamına gelen Arapça sözcük" },
        ]
      }
    },
    {
      id: 2,
      baslik: "Sure Öğreniyorum - Nas Suresi",
      bilgiKartlari: [
        { on: "Nas Suresi", arka: "Kur'an'ın 114. ve son suresidir. 6 ayetten oluşur. 'İnsanlar' anlamına gelir. İnsanlara vesvese veren şeylerden Allah'a sığınmayı anlatır." },
        { on: "Sığınma Duası", arka: "Nas suresi insanı vesvese veren cin ve insan şeytanlarından Allah'a sığınma duasıdır. Manevî tehlikelere karşı korunma içerir." },
        { on: "Vesvese", arka: "İnsanın kalbine gelen kötü ve şüpheci düşüncelere vesvese denir. Şeytan insana vesvese verir. Allah'a sığınmak vesveseyi uzaklaştırır." },
        { on: "Nas ile Felak", arka: "Felak ve Nas sureleri birlikte 'el-Muavvizeteyn' (iki sığınma suresi) adıyla bilinir. İkisi de Allah'a sığınmayı anlatır." },
        { on: "Rabb, Melik, İlah", arka: "Nas suresinde Allah üç farklı isimle anılır: Rabb (terbiye eden), Melik (hükümdar), İlah (tapılan). Bu üç isim Allah'ın insanlar üzerindeki üç hakkını gösterir." },
        { on: "Kul Euzü", arka: "'Kul euzü bi-rabbi'n-nas' yani 'De ki, insanların Rabbine sığınırım.' Bu ifade günlük hayatta kötülükten korunma duası olarak okunur." },
      ],
      dogruYanlis: [
        { ifade: "Nas suresi Kur'an'ın son suresidir.", dogru: true, aciklama: "Nas, 114. sure olup Kur'an'ın son suresidir." },
        { ifade: "Nas suresi 10 ayetten oluşur.", dogru: false, aciklama: "Nas suresi 6 ayetten oluşmaktadır." },
        { ifade: "Nas ve Felak suresine birlikte 'el-Muavvizeteyn' denir.", dogru: true, aciklama: "İki sığınma suresi olarak bu ismi alırlar." },
        { ifade: "Vesvese yalnızca cin şeytanlardan gelir.", dogru: false, aciklama: "Nas suresi hem cin hem de insan şeytanlardan bahseder." },
        { ifade: "Nas suresinde Allah üç isimle anılır: Rabb, Melik, İlah.", dogru: true, aciklama: "Bu üç isim Allah'ın insanlar üzerindeki hükümranlığını farklı boyutlarıyla ifade eder." },
      ],
      bilgiYarismasi: [
        { soru: "Nas suresi Kur'an'ın kaçıncı suresidir?", secenekler: ["110", "112", "113", "114"], dogru: 3, aciklama: "Nas, Kur'an'ın 114. ve son suresidir." },
        { soru: "Nas suresi kaç ayetten oluşur?", secenekler: ["4", "5", "6", "7"], dogru: 2, aciklama: "Nas suresi 6 ayetten oluşmaktadır." },
        { soru: "Nas ve Felak surelerine birlikte ne denir?", secenekler: ["El-Muavvizeteyn", "El-Mufassal", "El-Kısar", "Es-Seb'ut Tiwal"], dogru: 0, aciklama: "İki sığınma suresine 'el-Muavvizeteyn' denir." },
        { soru: "Nas suresinde Allah kaç farklı isimle anılır?", secenekler: ["1", "2", "3", "4"], dogru: 2, aciklama: "Rabb, Melik ve İlah olmak üzere üç isimle anılır." },
        { soru: "Nas suresi ne hakkındadır?", secenekler: ["Allah'ın birliği", "Peygamber kıssaları", "Vesveseden Allah'a sığınma", "Kıyamet günü"], dogru: 2, aciklama: "Nas suresi vesveseye karşı sığınma duasıdır." },
      ],
      eslestirme: [
        { terim: "Nas", tanim: "İnsanlar anlamına gelen sure" },
        { terim: "Muavvizeteyn", tanim: "Nas ve Felak surelerinin ortak adı" },
        { terim: "Vesvese", tanim: "Kalbe gelen kötü düşünceler" },
        { terim: "Rabb", tanim: "Terbiye eden, yetiştiren" },
        { terim: "Melik", tanim: "Hükümdar, kral" },
        { terim: "İlah", tanim: "Tapılan, ibadet edilen" },
      ],
      siralama: [
        {
          baslik: "Nas suresinin içeriğini sırala",
          elemanlar: ["1. De ki, insanların Rabbine sığınırım", "2. İnsanların hükümdarına", "3. İnsanların İlahına", "4. Sinsi vesvesecinin şerrinden", "5. Geri çekilip tekrar dönenin şerrinden", "6. Cinlerden ve insanlardan olan şeytanın şerrinden"],
        }
      ],
      testler: [
        { soru: "Nas suresinde hangi tehlikeden Allah'a sığınılır?", secenekler: ["Açlık", "Vesvese", "Savaş", "Hastalık"], dogru: 1 },
        { soru: "Kur'an kaçıncı sure ile biter?", secenekler: ["112", "113", "114", "115"], dogru: 2 },
        { soru: "Nas suresindeki üç isimden biri değildir:", secenekler: ["Rabb", "Melik", "İlah", "Rahman"], dogru: 3 },
        { soru: "Vesvese hangi varlıklardan gelebilir?", secenekler: ["Yalnızca cin şeytanlardan", "Yalnızca insan şeytanlardan", "Hem cin hem insan şeytanlardan", "Yalnızca rüyalardan"], dogru: 2 },
        { soru: "'El-Muavvizeteyn' hangi iki sureyi kapsar?", secenekler: ["Fatiha ve İhlas", "İhlas ve Felak", "Felak ve Nas", "Nas ve İhlas"], dogru: 2 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "NAS", ipucu: "İnsanlar anlamında Kur'an'ın son suresi" },
          { kelime: "VESVESE", ipucu: "Kalbe gelen kötü düşünceler" },
          { kelime: "SIGINMA", ipucu: "Nas suresinin ana teması" },
          { kelime: "MELIK", ipucu: "Hükümdar anlamında Allah'ın ismi" },
          { kelime: "RABB", ipucu: "Terbiye eden anlamında Allah'ın ismi" },
          { kelime: "FELAK", ipucu: "Nas ile birlikte el-Muavvizeteyn'i oluşturan sure" },
        ]
      }
    },
    {
      id: 3,
      baslik: "Sure Öğreniyorum - Felak Suresi",
      bilgiKartlari: [
        { on: "Felak Suresi", arka: "Kur'an'ın 113. suresidir. 5 ayetten oluşur. 'Sabah aydınlığı' anlamına gelir. Yaratılmış şeylerin şerrinden Allah'a sığınmayı anlatır." },
        { on: "Yaratılmışların Şerri", arka: "Felak suresinde dört tür kötülükten Allah'a sığınılır: Yaratılmışların genel şerri, karanlığın şerri, büyücülerin şerri, haset edenin şerri." },
        { on: "Karanlığın Şerri", arka: "'Karanlığı çöktüğünde gecenin şerrinden sığınırım.' Gece karanlığı pek çok tehlikeyi barındırdığından bu sığınma öğretilmiştir." },
        { on: "Haset", arka: "Başkasının sahip olduğu nimeti çekememek ve onun o nimetten yoksun kalmasını istemektir. Haset büyük bir ahlak hatasıdır." },
        { on: "Büyü ve Nüfus Üfleyenler", arka: "Düğümlere üfleyenler; büyü yapanlar anlamına gelir. Büyü İslam'da haramdır ve Felak suresinde bunlardan Allah'a sığınılır." },
        { on: "Nas ile Birlikte Okunması", arka: "Hz. Muhammed Felak ve Nas surelerini sabah-akşam ve yatmadan önce üçer kez okumuştur. Kötülüklerden korunmak için tavsiye edilir." },
      ],
      dogruYanlis: [
        { ifade: "Felak suresi 5 ayetten oluşur.", dogru: true, aciklama: "Felak suresi 5 kısa ayetten oluşmaktadır." },
        { ifade: "Felak suresinde yalnızca bir tür kötülükten sığınılır.", dogru: false, aciklama: "Felak suresinde dört farklı kötülükten Allah'a sığınılmaktadır." },
        { ifade: "Haset, başkasının nimetini çekememektir.", dogru: true, aciklama: "Haset, İslam'da büyük günahlardandır." },
        { ifade: "Büyü yapmak İslam'da serbesttir.", dogru: false, aciklama: "Büyü İslam'da haramdır; Felak suresinde de büyücülerden sığınılmaktadır." },
        { ifade: "Hz. Muhammed Felak ve Nas surelerini sabah-akşam üçer kez okurdu.", dogru: true, aciklama: "Bu, koruyucu bir sünnet uygulamasıdır." },
      ],
      bilgiYarismasi: [
        { soru: "Felak suresi Kur'an'ın kaçıncı suresidir?", secenekler: ["110", "111", "113", "114"], dogru: 2, aciklama: "Felak suresi Kur'an'ın 113. suresidir." },
        { soru: "Felak suresi kaç ayetten oluşur?", secenekler: ["4", "5", "6", "7"], dogru: 1, aciklama: "Felak 5 ayetten oluşmaktadır." },
        { soru: "Felak suresinde kaç tür kötülükten Allah'a sığınılır?", secenekler: ["2", "3", "4", "5"], dogru: 2, aciklama: "Dört ayrı kötülükten Allah'a sığınılmaktadır." },
        { soru: "Haset ne demektir?", secenekler: ["Cömertlik", "Başkasının nimetini çekememek", "Gözü açıklık", "Yardımseverlik"], dogru: 1, aciklama: "Haset, başkasının nimetinden rahatsızlık duymaktır." },
        { soru: "Hz. Muhammed Felak ve Nas surelerini ne zaman okurdu?", secenekler: ["Yalnızca namaz vakitlerinde", "Sabah-akşam ve yatmadan önce üçer kez", "Yalnızca Cuma günleri", "Yalnızca hasta olduğunda"], dogru: 1, aciklama: "Bu düzenli okunuş koruyucu bir sünnettir." },
      ],
      eslestirme: [
        { terim: "Felak", tanim: "Sabah aydınlığı anlamında 113. sure" },
        { terim: "Haset", tanim: "Başkasının nimetini çekememek" },
        { terim: "Büyü", tanim: "İslam'da haram olan kötü eylem" },
        { terim: "Karanlığın şerri", tanim: "Gecenin getirdiği tehlikeler" },
        { terim: "Muavvizeteyn", tanim: "Felak ve Nas surelerinin ortak adı" },
        { terim: "Sığınma", tanim: "Allah'a yönelerek korunma talep etmek" },
      ],
      siralama: [
        {
          baslik: "Felak suresindeki sığınmaları sırala",
          elemanlar: ["1. Yaratılmışların genel şerrinden", "2. Karanlık çöktüğünde gecenin şerrinden", "3. Düğümlere üfleyenlerin şerrinden", "4. Haset ettiğinde hasetçinin şerrinden"],
        }
      ],
      testler: [
        { soru: "'Felak' kelimesinin anlamı nedir?", secenekler: ["Gece", "Sabah aydınlığı", "Gündüz", "Ay"], dogru: 1 },
        { soru: "Felak suresinde 'düğümlere üfleyenler' kimi kasteder?", secenekler: ["Namaz kılanlar", "Büyücüler", "Doktorlar", "Öğretmenler"], dogru: 1 },
        { soru: "Haset hangi kategoride bir davranıştır?", secenekler: ["Erdem", "Ahlak hatası ve günah", "İbadet", "Sünnet"], dogru: 1 },
        { soru: "Felak suresi kaçıncı suredir?", secenekler: ["111", "112", "113", "114"], dogru: 2 },
        { soru: "Hz. Muhammed sabah-akşam hangi sureleri okurdu?", secenekler: ["Fatiha ve İhlas", "İhlas ve Felak", "Felak ve Nas", "Nas ve Fatiha"], dogru: 2 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "FELAK", ipucu: "Sabah aydınlığı anlamında 113. sure" },
          { kelime: "HASET", ipucu: "Başkasının nimetini çekememek" },
          { kelime: "BUYUCU", ipucu: "Felak'ta şerrinden sığınılan kişi" },
          { kelime: "GECENIN", ipucu: "Felak'ta şerrinden sığınılan zaman" },
          { kelime: "SIGINMA", ipucu: "Felak suresinin ana mesajı" },
          { kelime: "KARANLIK", ipucu: "Gecenin getirdiği tehlike ortamı" },
        ]
      }
    },
    {
      id: 4,
      baslik: "Sure Öğreniyorum - Fil Suresi",
      bilgiKartlari: [
        { on: "Fil Suresi", arka: "Kur'an'ın 105. suresidir. 5 ayetten oluşur. Hz. Muhammed'in doğum yılında Kâbe'yi fil ordusuyla yıkmak isteyen Ebrehe'nin bozgunununu anlatır." },
        { on: "Ebrehe", arka: "Yemen'in Habeşli yöneticisiydi. Kâbe'yi yıkıp kendi yaptırdığı kiliseyi hac merkezi yapmak istedi. Ordusuyla Mekke'ye yürüdü." },
        { on: "Ebabil Kuşları", arka: "Allah, Ebrehe'nin ordusunu Ebabil kuşları göndererek helak etti. Kuşlar üzerlerinde pişmiş topraktan taşlar taşıyordu." },
        { on: "Sicil Taşları", arka: "Ebabil kuşlarının taşıdığı taşlara 'sicil taşları' ya da 'pişmiş toprak' denir. Bu taşlar Ebrehe'nin askerlerine isabet etti." },
        { on: "Kâbe'nin Korunması", arka: "Fil hadisesi, Kâbe'nin yalnızca insanlar tarafından değil, Allah'ın iradesiyle korunduğunu gösterir. Bu olay Hz. Muhammed'in doğum yılında gerçekleşti." },
        { on: "İbret ve Ders", arka: "Fil suresi, büyük güçlere karşı Allah'ın her şeye kadir olduğunu öğretir. Gururlanmak ve zalimlik sonuç vermez, hak üstün gelir." },
      ],
      dogruYanlis: [
        { ifade: "Fil suresi 5 ayetten oluşur.", dogru: true, aciklama: "Fil suresi 5 kısa ayetten oluşmaktadır." },
        { ifade: "Ebrehe Kâbe'yi korumak için Mekke'ye geldi.", dogru: false, aciklama: "Ebrehe Kâbe'yi yıkmak amacıyla geldi." },
        { ifade: "Ebabil kuşları Allah tarafından gönderilmiştir.", dogru: true, aciklama: "Allah bu kuşları Ebrehe ordusunu helak etmek için gönderdi." },
        { ifade: "Fil hadisesi Hz. Muhammed'in ölüm yılında gerçekleşti.", dogru: false, aciklama: "Bu olay Hz. Muhammed'in doğum yılı olan Fil Yılı'nda gerçekleşti." },
        { ifade: "Fil suresi Allah'ın her şeye kadir olduğunu öğretir.", dogru: true, aciklama: "Kâbe'nin mucizevi korunması Allah'ın kudretini gösterir." },
      ],
      bilgiYarismasi: [
        { soru: "Fil suresi Kur'an'ın kaçıncı suresidir?", secenekler: ["103", "104", "105", "106"], dogru: 2, aciklama: "Fil suresi Kur'an'ın 105. suresidir." },
        { soru: "Ebrehe ne yapmak istiyordu?", secenekler: ["Mekke'yi başkent yapmak", "Kâbe'yi yıkmak", "Hz. Muhammed'i öldürmek", "Mekkelilerle ticaret yapmak"], dogru: 1, aciklama: "Ebrehe Kâbe'yi yıkıp kendi kilisesini hac merkezi yapmak istiyordu." },
        { soru: "Ebrehe'nin ordusu nasıl helak edildi?", secenekler: ["Zelzele ile", "Sel ile", "Ebabil kuşlarının taşları ile", "Salgın hastalıkla"], dogru: 2, aciklama: "Ebabil kuşları sicil taşları taşıyarak orduyu helak etti." },
        { soru: "Fil hadisesi hangi yılda gerçekleşmiştir?", secenekler: ["Hz. Muhammed'in ölüm yılı", "Hz. Muhammed'in doğum yılı", "Hicret yılı", "Kur'an'ın inmeye başladığı yıl"], dogru: 1, aciklama: "Bu yüzden o yıla 'Fil Yılı' denmiştir." },
        { soru: "Fil suresi bize ne öğretir?", secenekler: ["Güçlü olmak her şeydir", "Allah her şeye kadirdir", "Savaşmak gerekir", "Kâbe'nin taştan yapıldığını"], dogru: 1, aciklama: "Allah'ın kudretiyle büyük ordu bile helak edilebilir." },
      ],
      eslestirme: [
        { terim: "Fil Suresi", tanim: "Kâbe'nin korunmasını anlatan 105. sure" },
        { terim: "Ebrehe", tanim: "Fil ordusuyla Kâbe'yi yıkmak isteyen komutan" },
        { terim: "Ebabil kuşları", tanim: "Allah'ın gönderdiği koruyucu kuşlar" },
        { terim: "Sicil taşları", tanim: "Kuşların taşıdığı pişmiş toprak taşlar" },
        { terim: "Fil Yılı", tanim: "Hz. Muhammed'in doğduğu yıl" },
        { terim: "Kâbe", tanim: "Fil hadisesinde korunan kutsal mekan" },
      ],
      siralama: [
        {
          baslik: "Fil hadisesini kronolojik sıraya göre diz",
          elemanlar: ["1. Ebrehe kendi kilisesini inşa etti", "2. Kâbe'yi yıkmaya karar verdi", "3. Fil ordusuyla Mekke'ye yürüdü", "4. Allah Ebabil kuşlarını gönderdi", "5. Ordu sicil taşlarıyla helak edildi", "6. Hz. Muhammed doğdu (aynı yıl)"],
        }
      ],
      testler: [
        { soru: "Fil suresi kaç ayetten oluşur?", secenekler: ["3", "4", "5", "6"], dogru: 2 },
        { soru: "Ebrehe hangi bölgenin yöneticisiydi?", secenekler: ["Irak", "Mısır", "Yemen", "Suriye"], dogru: 2 },
        { soru: "Ebabil kuşlarının taşıdığı nesneler neydi?", secenekler: ["Ok", "Taş mancınık", "Sicil taşları", "Su dolu kaplar"], dogru: 2 },
        { soru: "Fil hadisesi Kâbe hakkında ne mesajı verir?", secenekler: ["İnsanlar korur", "Allah korur", "Duvarlar sağlamdır", "Kureyş kabilesi korur"], dogru: 1 },
        { soru: "Fil suresi hangi sureyi izler?", secenekler: ["İhlas", "Kevser", "Kureyş", "Humeze"], dogru: 2 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "FIL", ipucu: "105. sure ve Ebrehe'nin sembolü" },
          { kelime: "EBREHE", ipucu: "Kâbe'yi yıkmak isteyen komutan" },
          { kelime: "EBABIL", ipucu: "Allah'ın gönderdiği kuşlar" },
          { kelime: "KABE", ipucu: "Korunan kutsal mekan" },
          { kelime: "FILYILI", ipucu: "Hz. Muhammed'in doğum yılı" },
          { kelime: "SICIL", ipucu: "Kuşların taşıdığı pişmiş toprak" },
        ]
      }
    }
  ]
};
