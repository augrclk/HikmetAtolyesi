/* ============================================================
   5. Sınıf - Din Kültürü ve Ahlak Bilgisi
   ============================================================ */
window.HIKMET_DATA = window.HIKMET_DATA || {};

window.HIKMET_DATA["5-dkab"] = {
  kitapAdi: "Din Kültürü ve Ahlak Bilgisi",
  sinif: 5,
  uniteler: [
    {
      id: 1,
      baslik: "Allah İnancı",
      bilgiKartlari: [
        { on: "Tevhid", arka: "Allah'ın bir ve tek olduğuna inanmak, O'na hiçbir şeyi ortak koşmamak demektir." },
        { on: "Allah'ın Varlığı", arka: "Allah'ın varlığının kanıtları: kâinatın düzeni, canlıların mükemmel yaratılışı, aklın kabul etmesi." },
        { on: "Esmâü'l-Hüsnâ", arka: "Allah'ın 99 güzel ismine verilen addır. Her isim O'nun bir sıfatını anlatır." },
        { on: "Allah'ın Sıfatları", arka: "Vücud (var olma), Kıdem (öncesizlik), Beka (sonrasızlık), Vahdaniyet (birlik), Muhalefet, Kıyam gibi sıfatları vardır." },
        { on: "Şirk", arka: "Allah'a ortak koşmaya şirk denir. Şirk, İslam'da en büyük günahtır." },
        { on: "Rahman", arka: "Allah'ın güzel isimlerinden biri. 'Bütün varlıklara rahmet eden' anlamına gelir." },
      ],
      dogruYanlis: [
        { ifade: "Allah birdir ve eşi yoktur.", dogru: true, aciklama: "Tevhid inancı gereği Allah bir ve tektir." },
        { ifade: "Allah'ın sıfatları yaratılmışlara benzer.", dogru: false, aciklama: "Allah'ın sıfatları eşsizdir; hiçbir şeye benzemez (Muhalefetün lil-havadis)." },
        { ifade: "Şirk, en büyük günah olarak kabul edilir.", dogru: true, aciklama: "İslam'a göre şirk bağışlanmayan en büyük günahtır." },
        { ifade: "Allah'ın 99 güzel ismine Esmâü'l-Hüsnâ denir.", dogru: true, aciklama: "Doğru; Allah'ın güzel isimlerine Esmâü'l-Hüsnâ denir." },
        { ifade: "Allah yaratılmıştır.", dogru: false, aciklama: "Allah ezeli ve ebedidir; yaratılmamıştır." },
        { ifade: "Rahman, Allah'ın isimlerinden biridir.", dogru: true, aciklama: "Evet, Rahman Allah'ın güzel isimlerinden biridir." },
      ],
      bilgiYarismasi: [
        { soru: "Allah'ın bir ve tek olduğuna inanmak ne demektir?", secenekler: ["Şirk", "Tevhid", "İhlas", "Tövbe"], dogru: 1, aciklama: "Allah'ın birliğine inanmak tevhid ilkesidir." },
        { soru: "Allah'ın 99 güzel ismine ne ad verilir?", secenekler: ["Kelime-i Tevhid", "Esmâü'l-Hüsnâ", "Fatiha Suresi", "Kelime-i Şehadet"], dogru: 1, aciklama: "Allah'ın güzel isimlerine Esmâü'l-Hüsnâ denir." },
        { soru: "Şirk ne demektir?", secenekler: ["Allah'a dua etmek", "Allah'a ortak koşmak", "Namaz kılmak", "Oruç tutmak"], dogru: 1, aciklama: "Şirk, Allah'a ortak koşmak demektir." },
        { soru: "Allah'ın 'öncesinin olmaması' sıfatı hangisidir?", secenekler: ["Beka", "Kıdem", "Vücud", "Vahdaniyet"], dogru: 1, aciklama: "Kıdem; Allah'ın başlangıcı olmadığını ifade eder." },
        { soru: "Allah'ın 'tüm varlıklara merhamet etmesi' anlamına gelen ismi hangisidir?", secenekler: ["Kadir", "Rahman", "Hakim", "Samed"], dogru: 1, aciklama: "Rahman, dünyada tüm varlıklara rahmet eden anlamındadır." },
      ],
      eslestirme: [
        { terim: "Tevhid", tanim: "Allah'ın birliği" },
        { terim: "Şirk", tanim: "Allah'a ortak koşmak" },
        { terim: "Esmâü'l-Hüsnâ", tanim: "Allah'ın güzel isimleri" },
        { terim: "Kıdem", tanim: "Başlangıcı olmamak" },
        { terim: "Beka", tanim: "Sonsuzluk, sonu olmamak" },
        { terim: "Rahman", tanim: "Tüm varlıklara merhamet eden" },
      ],
      siralama: [
        {
          baslik: "Allah'ın varlığının kanıtlarını önem sırasına göre sırala",
          elemanlar: ["1. Kâinatın mükemmel düzeni", "2. Canlıların eşsiz yaratılışı", "3. Aklın Allah'ı kabul etmesi", "4. Kutsal kitapların bildirmesi"],
        }
      ],
      testler: [
        { soru: "İslam'da en büyük günah hangisidir?", secenekler: ["Yalan söylemek", "Şirk koşmak", "Hırsızlık yapmak", "Gıybet etmek"], dogru: 1 },
        { soru: "Allah'ın sınırsız güce sahip olması hangi sıfatıdır?", secenekler: ["İrade", "Kudret", "İlim", "Hayat"], dogru: 1 },
        { soru: "Tevhid inancı hangi dinin temel ilkesidir?", secenekler: ["Hristiyanlık", "Yahudilik", "İslam", "Budizm"], dogru: 2 },
        { soru: "'Rahim' isminin anlamı nedir?", secenekler: ["Her şeyi bilen", "Müminlere çok merhametli", "Her şeye gücü yeten", "Yaratan"], dogru: 1 },
        { soru: "Allah'ın yaratılmışlara benzememesi hangi sıfattır?", secenekler: ["Vahdaniyet", "Muhalefetün lil-havadis", "Kıyam binefsihi", "Kıdem"], dogru: 1 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "TEVHID", ipucu: "Allah'ın birliğine inanmak" },
          { kelime: "SIRK", ipucu: "Allah'a ortak koşmak" },
          { kelime: "RAHMAN", ipucu: "Allah'ın güzel isimlerinden biri" },
          { kelime: "SIFAT", ipucu: "Allah'ın özelliklerini anlatan kavram" },
          { kelime: "KUDRET", ipucu: "Allah'ın sınırsız gücü" },
          { kelime: "IMAN", ipucu: "Kalple inanmak" },
        ]
      }
    },
    {
      id: 2,
      baslik: "Namaz",
      bilgiKartlari: [
        { on: "Namaz", arka: "İslam'ın beş şartından biridir. Günde 5 vakit kılınır: Sabah, Öğle, İkindi, Akşam, Yatsı." },
        { on: "Farz", arka: "Dinen yapılması zorunlu olan ibadetlere farz denir. Namaz farz bir ibadettir." },
        { on: "Abdest", arka: "Namaz kılmadan önce belirli uzuvların yıkanması ve mesh edilmesiyle alınan temizliktir." },
        { on: "Kıble", arka: "Müslümanların namaz kılarken yöneldikleri Kâbe'nin bulunduğu yöndür." },
        { on: "Cami", arka: "Müslümanların toplu hâlde ibadet ettiği yerdir. Türkçede namaz kılınan yer anlamına gelir." },
        { on: "Ezan", arka: "Namaz vakitlerinde insanları namaza çağırmak için okunan ilahidir." },
      ],
      dogruYanlis: [
        { ifade: "Günde 5 vakit namaz kılmak farzdır.", dogru: true, aciklama: "Müslümanlar için günde 5 vakit namaz farzdır." },
        { ifade: "Namaz kılmadan önce abdest almak gerekli değildir.", dogru: false, aciklama: "Namaz için abdest şarttır." },
        { ifade: "Müslümanlar namaz kılarken Kâbe'ye yönelir.", dogru: true, aciklama: "Kıble, Kâbe'nin bulunduğu yöndür." },
        { ifade: "Cuma namazı farz-ı ayındır.", dogru: true, aciklama: "Cuma namazı erkekler için farz-ı ayındır." },
        { ifade: "Ezan, vaktin çıktığını bildirmek için okunur.", dogru: false, aciklama: "Ezan, namaz vaktinin girdiğini haber verir." },
      ],
      bilgiYarismasi: [
        { soru: "İslam'ın beş şartından biri olan namaz günde kaç vakit kılınır?", secenekler: ["3", "4", "5", "7"], dogru: 2, aciklama: "Namaz günde 5 vakit kılınır." },
        { soru: "Müslümanların namazda yöneldiği yer neresidir?", secenekler: ["Medine", "Kudüs", "Mekke-Kâbe", "İstanbul"], dogru: 2, aciklama: "Kıble, Mekke'deki Kâbe'dir." },
        { soru: "Namaza başlamadan önce hangi ibadeti yerine getirmek gerekir?", secenekler: ["Oruç tutmak", "Abdest almak", "Zekât vermek", "Hac yapmak"], dogru: 1, aciklama: "Namaz için abdest şarttır." },
        { soru: "İnsanları namaza çağıran sesli duyuru ne adla bilinir?", secenekler: ["İkamet", "Ezan", "Tesbih", "Tekbir"], dogru: 1, aciklama: "Namaz vakitlerini bildiren sesli duyuruya ezan denir." },
        { soru: "Öğle namazı toplamda kaç rekâttır?", secenekler: ["2", "3", "4", "6"], dogru: 3, aciklama: "Öğle namazı 4 rekât farzdan oluşur (sünnetleriyle birlikte 10)." },
      ],
      eslestirme: [
        { terim: "Sabah namazı", tanim: "2 rekât farz" },
        { terim: "Öğle namazı", tanim: "4 rekât farz" },
        { terim: "İkindi namazı", tanim: "4 rekât farz" },
        { terim: "Akşam namazı", tanim: "3 rekât farz" },
        { terim: "Yatsı namazı", tanim: "4 rekât farz" },
        { terim: "Cuma namazı", tanim: "2 rekât farz" },
      ],
      siralama: [
        {
          baslik: "Namaz vakitlerini sabahtan başlayarak sırala",
          elemanlar: ["1. Sabah", "2. Öğle", "3. İkindi", "4. Akşam", "5. Yatsı"],
        }
      ],
      testler: [
        { soru: "Namaz kılmadan önce alınan temizliğe ne denir?", secenekler: ["Gusül", "Abdest", "İstinca", "Teyemmüm"], dogru: 1 },
        { soru: "Müslümanlar hangi güne cuma namazı kılar?", secenekler: ["Cumartesi", "Pazar", "Cuma", "Perşembe"], dogru: 2 },
        { soru: "Namazda Allah'ın büyüklüğünü ifade eden cümle hangisidir?", secenekler: ["SubhanAllah", "Elhamdülillah", "Allahu Ekber", "Bismillah"], dogru: 2 },
        { soru: "Abdest alırken en az kaç kez yıkamak gerekir?", secenekler: ["1", "2", "3", "4"], dogru: 0 },
        { soru: "Namaz kılınırken Kur'an-ı Kerim hangi dilde okunur?", secenekler: ["Türkçe", "Arapça", "Farsça", "Urduca"], dogru: 1 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "NAMAZ", ipucu: "İslam'ın beş şartından biri" },
          { kelime: "ABDEST", ipucu: "Namaz öncesi temizlik" },
          { kelime: "EZAN", ipucu: "Namaz vakitlerini duyuran ses" },
          { kelime: "KIBLE", ipucu: "Namazda yönelinen yön" },
          { kelime: "CAMİ", ipucu: "Toplu ibadet yeri" },
          { kelime: "REKAT", ipucu: "Namazın bölümü" },
        ]
      }
    },
    {
      id: 3,
      baslik: "Ahlaki Davranışlar",
      bilgiKartlari: [
        { on: "Ahlak", arka: "İnsanın davranışlarını düzenleyen, iyi-kötüyü belirleyen ilke ve değerler bütünüdür." },
        { on: "Dürüstlük", arka: "Söz ve davranışlarda doğru olmak, yalan söylememek demektir. İslam'ın temel değerlerinden biridir." },
        { on: "Adalet", arka: "Her şeyi hak ettiği yere koymak, herkese hakkını vermektir. İslam'da adalet çok önemlidir." },
        { on: "Merhamet", arka: "Başkalarının acısını hissetmek ve onlara yardım etme isteği duymaktır." },
        { on: "Emanet", arka: "Kendine teslim edilen şeylere ihanet etmemek, güvenilir olmaktır." },
        { on: "Sabır", arka: "Güçlüklere karşı dayanmak, acele etmeden beklemektir. Kur'an'da sabır çok öğütlenir." },
      ],
      dogruYanlis: [
        { ifade: "Yalan söylemek İslam'da tavsiye edilir.", dogru: false, aciklama: "İslam'da yalan söylemek haramdır; dürüstlük esastır." },
        { ifade: "Sabır, İslam ahlakının temel değerlerinden biridir.", dogru: true, aciklama: "Kur'an'da sabredenler övülmüştür." },
        { ifade: "Adalet, herkese hakkını vermektir.", dogru: true, aciklama: "Adalet, İslam'ın en temel değerlerinden biridir." },
        { ifade: "Merhamet sadece insanlara karşı gösterilir.", dogru: false, aciklama: "Merhamet tüm canlılara karşı gösterilmelidir." },
        { ifade: "Emanete ihanet büyük bir ahlaki kusurdur.", dogru: true, aciklama: "İslam'da emanete ihanet büyük günahtır." },
      ],
      bilgiYarismasi: [
        { soru: "İslam ahlakının temelini oluşturan en önemli değer hangisidir?", secenekler: ["Güzellik", "Dürüstlük", "Zenginlik", "Güç"], dogru: 1, aciklama: "İslam'da dürüstlük ve doğruluk temel ahlaki değerlerdir." },
        { soru: "Başkalarının acısını hissetme ve yardım etme isteği ne olarak adlandırılır?", secenekler: ["Adalet", "Merhamet", "Sabır", "Cesaret"], dogru: 1, aciklama: "Başkalarına acıma ve yardım etme isteği merhammettir." },
        { soru: "Güçlüklere karşı dayanma ve acele etmeden bekleme erdemi nedir?", secenekler: ["Cesaret", "Sabır", "Tevazu", "Cömertlik"], dogru: 1, aciklama: "Güçlüklere dayanmak sabır erdemini gerektirir." },
        { soru: "Kendine teslim edilen şeylere ihanet etmemeye ne denir?", secenekler: ["Vefa", "Emanet", "Sadakat", "Teslimiyet"], dogru: 1, aciklama: "Emanete ihanet etmemek Müslümanın temel özelliğidir." },
        { soru: "İslam'da yasaklanmış olan davranış hangisidir?", secenekler: ["Yardım etmek", "Dürüst olmak", "Yalan söylemek", "Sabredmek"], dogru: 2, aciklama: "Yalan söylemek İslam'da haramdır." },
      ],
      eslestirme: [
        { terim: "Dürüstlük", tanim: "Doğru söylemek, yalan söylememek" },
        { terim: "Adalet", tanim: "Herkese hakkını vermek" },
        { terim: "Merhamet", tanim: "Acıma ve yardım etme isteği" },
        { terim: "Emanet", tanim: "Güvenilir ve sadık olmak" },
        { terim: "Sabır", tanim: "Güçlüklere dayanmak" },
        { terim: "Cömertlik", tanim: "Başkalarına vermekten zevk almak" },
      ],
      siralama: [
        {
          baslik: "İslam'ın beş şartını doğru sıraya koy",
          elemanlar: ["1. Kelime-i Şehadet", "2. Namaz", "3. Oruç", "4. Zekât", "5. Hac"],
        }
      ],
      testler: [
        { soru: "İnsanın iyi-kötü davranışlarını düzenleyen değerlere ne denir?", secenekler: ["İbadet", "Ahlak", "Ticaret", "Siyaset"], dogru: 1 },
        { soru: "Hz. Muhammed (s.a.v.) hangi ahlaki özelliğiyle ön plana çıkar?", secenekler: ["Zenginlik", "Savaşçılık", "Doğruluk ve güvenilirlik", "Edebiyat"], dogru: 2 },
        { soru: "Başkasından habersizce onun hakkında kötü söz söylemek ne adla anılır?", secenekler: ["Yalan", "Gıybet", "Kibir", "Haset"], dogru: 1 },
        { soru: "İslam'da başkasına zarar verme yasaklanmış mıdır?", secenekler: ["Evet", "Hayır", "Sadece düşmanlara zarar verilir", "Koşullara bağlıdır"], dogru: 0 },
        { soru: "Kur'an'da en çok tekrarlanan erdem hangisidir?", secenekler: ["Cesaret", "Sabır", "Zekâ", "Servet"], dogru: 1 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "AHLAK", ipucu: "İyi ve kötü davranışları belirleyen ilkeler" },
          { kelime: "ADALET", ipucu: "Herkese hakkını vermek" },
          { kelime: "SABIR", ipucu: "Güçlüklere dayanmak" },
          { kelime: "EMANET", ipucu: "Güvenilir olmak" },
          { kelime: "MERHAMET", ipucu: "Acıma ve yardım isteği" },
          { kelime: "DÜRÜSTLÜK", ipucu: "Yalan söylememek" },
        ]
      }
    },
    {
      id: 4,
      baslik: "Peygamber Kıssaları",
      bilgiKartlari: [
        { on: "Hz. Adem", arka: "İslam'a göre ilk insan ve ilk peygamberdir. Cennetten dünyaya indirilmiştir." },
        { on: "Hz. Nuh", arka: "Tufan sırasında büyük bir gemi (Nuh'un Gemisi) inşa etmiş, Allah'ın emriyle canlıları kurtarmıştır." },
        { on: "Hz. İbrahim", arka: "Tevhid inancının sembolü kabul edilir. Ateşe atılmış ama yanmamıştır. Kâbe'yi oğlu İsmail ile inşa etmiştir." },
        { on: "Hz. Musa", arka: "Firavun'un zulmünden İsrailoğulları'nı kurtarmış, Tevrat kendisine indirilmiştir." },
        { on: "Hz. İsa", arka: "Annesiz doğmuş, mucizeleri olan peygamberdir. İncil kendisine indirilmiştir." },
        { on: "Hz. Yusuf", arka: "Kıskançlıktan dolayı kuyuya atılmış, sonra Mısır'da vezir olmuştur. Sabır ve güzellik sembolüdür." },
      ],
      dogruYanlis: [
        { ifade: "Hz. Adem, İslam'a göre ilk insandır.", dogru: true, aciklama: "Kur'an'a göre Hz. Adem ilk insan ve ilk peygamberdir." },
        { ifade: "Hz. Nuh, bir tufan sırasında büyük bir gemi inşa etmiştir.", dogru: true, aciklama: "Nuh aleyhisselam, Allah'ın emriyle gemi inşa etti." },
        { ifade: "Hz. İbrahim ateşe atıldığında yanmıştır.", dogru: false, aciklama: "Allah, ateşi İbrahim'e serin ve zararsız kıldı." },
        { ifade: "Hz. Musa'ya Kur'an indirilmiştir.", dogru: false, aciklama: "Hz. Musa'ya Tevrat indirilmiştir." },
        { ifade: "Hz. Yusuf kuyuya atılmış ama sonunda Mısır'da yönetici olmuştur.", dogru: true, aciklama: "Hz. Yusuf'un sabır ve tevekkülü onun kurtuluşunu sağladı." },
      ],
      bilgiYarismasi: [
        { soru: "İslam'a göre ilk insan ve ilk peygamber kimdir?", secenekler: ["Hz. Nuh", "Hz. İbrahim", "Hz. Adem", "Hz. Musa"], dogru: 2, aciklama: "İslam'a göre Allah'ın ilk yarattığı ve gönderdiği peygamber Hz. Adem'dir." },
        { soru: "Kâbe'yi kim inşa etmiştir?", secenekler: ["Hz. Nuh ve oğlu", "Hz. İbrahim ve oğlu İsmail", "Hz. Musa ve kardeşi", "Hz. Süleyman"], dogru: 1, aciklama: "Hz. İbrahim oğlu İsmail ile Kâbe'yi inşa etmiştir." },
        { soru: "Hz. Nuh hangi felaketten insanları kurtardı?", secenekler: ["Deprem", "Yangın", "Tufan", "Kuraklık"], dogru: 2, aciklama: "Hz. Nuh, büyük tufandan gemi yaparak canlıları kurtardı." },
        { soru: "Hz. Yusuf'un sabırla aştığı sınavlardan biri nedir?", secenekler: ["Tufana yakalanmak", "Kuyuya atılmak", "Ateşe verilmek", "Firavun'la mücadele"], dogru: 1, aciklama: "Hz. Yusuf kardeşleri tarafından kuyuya atılmıştır." },
        { soru: "Hz. Musa'ya hangi kutsal kitap indirilmiştir?", secenekler: ["Kur'an", "İncil", "Zebur", "Tevrat"], dogru: 3, aciklama: "Hz. Musa'ya Tevrat indirilmiştir." },
      ],
      eslestirme: [
        { terim: "Hz. Adem", tanim: "İlk insan ve ilk peygamber" },
        { terim: "Hz. Nuh", tanim: "Tufandan gemiyle kurtaran" },
        { terim: "Hz. İbrahim", tanim: "Kâbe'yi inşa eden" },
        { terim: "Hz. Musa", tanim: "Tevrat'ın sahibi" },
        { terim: "Hz. İsa", tanim: "İncil'in sahibi" },
        { terim: "Hz. Yusuf", tanim: "Sabır ve güzelliğin sembolü" },
      ],
      siralama: [
        {
          baslik: "Peygamberleri Kur'an'da geçiş sırasına göre dizin",
          elemanlar: ["1. Hz. Adem", "2. Hz. Nuh", "3. Hz. İbrahim", "4. Hz. Musa", "5. Hz. İsa"],
        }
      ],
      testler: [
        { soru: "Hz. İbrahim'e ateş ne yaptı?", secenekler: ["Yaktı", "Serinlik verdi ve zarar vermedi", "Söndü", "Büyüdü"], dogru: 1 },
        { soru: "Firavun'a karşı mücadele eden peygamber kimdir?", secenekler: ["Hz. İbrahim", "Hz. Nuh", "Hz. Musa", "Hz. Yusuf"], dogru: 2 },
        { soru: "Hz. Yusuf hangi ülkede vezir olmuştur?", secenekler: ["Suriye", "Filistin", "Mısır", "Irak"], dogru: 2 },
        { soru: "Hz. İsa'ya indirilen kutsal kitap hangisidir?", secenekler: ["Tevrat", "Kur'an", "Zebur", "İncil"], dogru: 3 },
        { soru: "Nuh Tufanı sırasında gemiye ne alınmıştır?", secenekler: ["Sadece insanlar", "Her canlıdan bir çift", "Sadece evcil hayvanlar", "Yiyecek ve içecek"], dogru: 1 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "TEVRAT", ipucu: "Hz. Musa'ya indirilen kitap" },
          { kelime: "INCIL", ipucu: "Hz. İsa'ya indirilen kitap" },
          { kelime: "KABE", ipucu: "Hz. İbrahim'in inşa ettiği yapı" },
          { kelime: "TUFAN", ipucu: "Nuh'un gemisiyle atlattığı felaket" },
          { kelime: "MISIR", ipucu: "Hz. Yusuf'un vezir olduğu ülke" },
          { kelime: "ADEM", ipucu: "İlk insan" },
        ]
      }
    },
    {
      id: 5,
      baslik: "Mimaride Dini Motifler",
      bilgiKartlari: [
        { on: "Cami Mimarisi", arka: "Minare, kubbe, mihrap ve minber temel cami unsurlarıdır. Osmanlı mimarisinde bu unsurlar en yüksek estetik seviyeye ulaşmıştır." },
        { on: "Minare", arka: "Caminin ezan okunan yüksek kulesidir. İslam mimarisinin simgesi olarak kabul edilir." },
        { on: "Kubbe", arka: "Cami tavanını örten yarım küre şeklindeki yapı unsurudur. Gökyüzünü simgeler." },
        { on: "Mihrap", arka: "Caminin kıble yönünde bulunan, imamın namaz kıldırdığı girintili bölümdür." },
        { on: "Minber", arka: "Camide imamın Cuma hutbesi okuduğu yüksek platformdur." },
        { on: "Arabeski", arka: "İslam sanatında bitkisel ve geometrik motiflerin iç içe geçtiği süsleme sanatıdır." },
      ],
      dogruYanlis: [
        { ifade: "Minare, camide ezan okunan yerdir.", dogru: true, aciklama: "Minare, müezzinin ezan okuduğu yüksek kuledir." },
        { ifade: "Mihrap, camide imamın hutbe okuduğu yerdir.", dogru: false, aciklama: "Mihrap imamın namaz kıldırdığı niş; hutbe minberden okunur." },
        { ifade: "Kubbe, yarım küre şeklinde bir yapı unsurudur.", dogru: true, aciklama: "Kubbe, İslam mimarisinin en belirgin unsurudur." },
        { ifade: "Arabesk, İslam sanatında bitkisel ve geometrik motiflerdir.", dogru: true, aciklama: "Arabesk, İslam sanatının özgün bir süsleme biçimidir." },
        { ifade: "Osmanlı mimarisi İslam mimarisinden etkilenmemiştir.", dogru: false, aciklama: "Osmanlı mimarisi İslam geleneğinin zirvesini temsil eder." },
      ],
      bilgiYarismasi: [
        { soru: "Camide ezan okunan yüksek kuleye ne denir?", secenekler: ["Kubbe", "Mihrap", "Minare", "Minber"], dogru: 2, aciklama: "Caminin minaresinden ezan okunur." },
        { soru: "Camide imamın Cuma hutbesi okuduğu platform nedir?", secenekler: ["Mihrap", "Minber", "Minare", "Revak"], dogru: 1, aciklama: "Hutbe, minberden okunur." },
        { soru: "İslam sanatında bitkisel ve geometrik motiflere ne ad verilir?", secenekler: ["Fresk", "Arabesk", "Mozaik", "Hiyeroglif"], dogru: 1, aciklama: "Bu süsleme geleneğine arabesk adı verilir." },
        { soru: "Camide kıble yönünü gösteren niş hangisidir?", secenekler: ["Minber", "Kubbe", "Mihrap", "Revak"], dogru: 2, aciklama: "Mihrap, kıble yönünde bulunan girintili bölümdür." },
        { soru: "Osmanlı cami mimarisinin en büyük eseri hangisidir?", secenekler: ["Efes Tapınağı", "Ayasofya Camii", "Süleymaniye Camii", "Sultanahmet Camii"], dogru: 3, aciklama: "Sultanahmet Camii (Mavi Cami) Osmanlı'nın simgesidir." },
      ],
      eslestirme: [
        { terim: "Minare", tanim: "Ezan okunan kule" },
        { terim: "Kubbe", tanim: "Yarım küre çatı" },
        { terim: "Mihrap", tanim: "Kıble yönündeki niş" },
        { terim: "Minber", tanim: "Hutbe platformu" },
        { terim: "Arabesk", tanim: "Geometrik süsleme sanatı" },
        { terim: "Revak", tanim: "Caminin örtülü avlu koridoru" },
      ],
      siralama: [
        {
          baslik: "Osmanlı cami mimarisinin unsurlarını önem sırasına göre sırala",
          elemanlar: ["1. Kubbe", "2. Minare", "3. Mihrap", "4. Minber", "5. Revak"],
        }
      ],
      testler: [
        { soru: "Sultanahmet Camii kaç minaresi vardır?", secenekler: ["2", "4", "6", "8"], dogru: 2 },
        { soru: "İslam'da canlı resimleri yasaklayan anlayış hangi sanatı doğurmuştur?", secenekler: ["Perspektif resim", "Arabesk ve hat sanatı", "Heykelcilik", "Mozaik"], dogru: 1 },
        { soru: "Hat sanatı ne üzerine yapılır?", secenekler: ["Taş oyma", "Kâğıt, ahşap, taş vb. yüzeyler", "Yalnızca kâğıt", "Metal"], dogru: 1 },
        { soru: "Osmanlı mimarisinde kubbe tasarımını zirveye taşıyan mimar kimdir?", secenekler: ["Süleyman", "Sinan", "İbrahim", "Mehmet"], dogru: 1 },
        { soru: "Caminin avlusundaki yıkama yeri ne adla bilinir?", secenekler: ["Mihrap", "Şadırvan", "Revak", "Minber"], dogru: 1 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "MINARE", ipucu: "Ezan okunan kule" },
          { kelime: "KUBBE", ipucu: "Yarım küre çatı" },
          { kelime: "MIHRAP", ipucu: "Kıble nişi" },
          { kelime: "MINBER", ipucu: "Hutbe kürsüsü" },
          { kelime: "SINAN", ipucu: "Ünlü Osmanlı mimarı" },
          { kelime: "SANAT", ipucu: "Güzellik yaratma etkinliği" },
        ]
      }
    }
  ]
};
