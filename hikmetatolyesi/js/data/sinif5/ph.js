/* ============================================================
   5. Sınıf - Peygamberimizin Hayatı
   ============================================================ */
window.HIKMET_DATA = window.HIKMET_DATA || {};

window.HIKMET_DATA["5-ph"] = {
  kitapAdi: "Peygamberimizin Hayatı",
  sinif: 5,
  uniteler: [
    {
      id: 1,
      baslik: "Çocukluk Yılları",
      bilgiKartlari: [
        { on: "Hz. Muhammed'in Doğumu", arka: "Hz. Muhammed, 571 yılında Mekke'de Fil Yılı'nda Rebiülevvel ayının 12. gecesi doğdu. Babası Abdullah, doğumundan önce vefat etmişti." },
        { on: "Süt Annesi Halime", arka: "Hz. Muhammed, Beni Sa'd kabilesinden Halime bint Ebi Züeyb'e süt annesi olarak verildi. Halime'nin evinde 4-5 yıl kaldı." },
        { on: "Annesinin Vefatı", arka: "Hz. Muhammed'in annesi Amine, oğlu 6 yaşındayken Ebva köyünde vefat etti. Bu büyük acı, onu erken olgunlaştırdı." },
        { on: "Dedesinin Bakımı", arka: "Annesi vefat ettikten sonra dedesi Abdülmuttalib, torununu himayesine aldı. Ancak dedesi de Hz. Muhammed 8 yaşındayken vefat etti." },
        { on: "Amcasının Yanında", arka: "Dedesinin vefatının ardından amcası Ebu Talib, yeğenini yanına aldı ve onu büyük bir sevgiyle korudu." },
        { on: "Fil Yılı", arka: "Hz. Muhammed'in doğduğu yıl, Ebrehe'nin Kâbe'yi yıkmak için fil ordusuyla Mekke'ye saldırdığı yıla denk gelir. Bu yüzden 'Fil Yılı' adını alır." },
      ],
      dogruYanlis: [
        { ifade: "Hz. Muhammed, 571 yılında Mekke'de doğdu.", dogru: true, aciklama: "Hz. Muhammed, Fil Yılı olarak bilinen 571 yılında Mekke'de doğdu." },
        { ifade: "Hz. Muhammed'in süt annesi Hatice'dir.", dogru: false, aciklama: "Hz. Muhammed'in süt annesi Halime bint Ebi Züeyb'dir. Hatice ise ileride eşi olacaktır." },
        { ifade: "Hz. Muhammed'in annesi Amine, oğlu 6 yaşındayken vefat etti.", dogru: true, aciklama: "Amine validemiz, Hz. Muhammed 6 yaşındayken Ebva'da vefat etti." },
        { ifade: "Hz. Muhammed'in dedesi Abdülmuttalib onu himayesine aldı.", dogru: true, aciklama: "Annesinin vefatının ardından dedesi onu yanına aldı." },
        { ifade: "Hz. Muhammed, babası Abdullah ile birlikte büyüdü.", dogru: false, aciklama: "Babası Abdullah, Hz. Muhammed doğmadan önce vefat etmişti." },
      ],
      bilgiYarismasi: [
        { soru: "Hz. Muhammed hangi şehirde doğdu?", secenekler: ["Medine", "Kudüs", "Mekke", "Taif"], dogru: 2, aciklama: "Hz. Muhammed, 571 yılında Mekke'de doğdu." },
        { soru: "Hz. Muhammed'in süt annesi kimdir?", secenekler: ["Amine", "Halime", "Hatice", "Fatıma"], dogru: 1, aciklama: "Süt annesi Halime bint Ebi Züeyb'dir." },
        { soru: "Hz. Muhammed'in annesi Amine ne zaman vefat etti?", secenekler: ["Hz. Muhammed doğmadan önce", "Hz. Muhammed 2 yaşındayken", "Hz. Muhammed 6 yaşındayken", "Hz. Muhammed 10 yaşındayken"], dogru: 2, aciklama: "Annesi Amine, Hz. Muhammed 6 yaşındayken Ebva'da vefat etti." },
        { soru: "Hz. Muhammed'in dedesi kimdir?", secenekler: ["Ebu Talib", "Abdullah", "Abdülmuttalib", "Zübeyr"], dogru: 2, aciklama: "Dedesi Abdülmuttalib, onu himayesine aldı." },
        { soru: "Hz. Muhammed'in doğduğu yıl ne olayıyla bilinir?", secenekler: ["Hicret Yılı", "Fil Yılı", "Bedir Yılı", "Uhud Yılı"], dogru: 1, aciklama: "Ebrehe'nin fil ordusuyla geldiği yıl olduğu için 'Fil Yılı' adını alır." },
      ],
      eslestirme: [
        { terim: "Fil Yılı", tanim: "Hz. Muhammed'in doğduğu yıl" },
        { terim: "Halime", tanim: "Hz. Muhammed'in süt annesi" },
        { terim: "Amine", tanim: "Hz. Muhammed'in annesi" },
        { terim: "Abdullah", tanim: "Hz. Muhammed'in babası" },
        { terim: "Abdülmuttalib", tanim: "Hz. Muhammed'in dedesi" },
        { terim: "Ebu Talib", tanim: "Hz. Muhammed'i koruyan amcası" },
      ],
      siralama: [
        {
          baslik: "Hz. Muhammed'in çocukluk dönemindeki olayları sırayla diz",
          elemanlar: ["1. Fil Yılında Mekke'de doğdu", "2. Halime'ye süt anne olarak verildi", "3. Annesi Amine vefat etti (6 yaş)", "4. Dedesi Abdülmuttalib himayesine aldı", "5. Dedesinin vefatından sonra amcası Ebu Talib yanına aldı"],
        }
      ],
      testler: [
        { soru: "Hz. Muhammed hangi yılda doğdu?", secenekler: ["555", "570", "571", "580"], dogru: 2 },
        { soru: "Hz. Muhammed'in babası kimdir?", secenekler: ["Ebu Talib", "Abdülmuttalib", "Abdullah", "Zübeyr"], dogru: 2 },
        { soru: "Halime, hangi kabileden geliyordu?", secenekler: ["Kureyş", "Beni Haşim", "Beni Sa'd", "Evs"], dogru: 2 },
        { soru: "Hz. Muhammed'in annesi nerede vefat etti?", secenekler: ["Mekke", "Medine", "Ebva", "Taif"], dogru: 2 },
        { soru: "Hz. Muhammed kaç yaşında annesini kaybetti?", secenekler: ["4", "5", "6", "8"], dogru: 2 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "HALIME", ipucu: "Hz. Muhammed'in süt annesi" },
          { kelime: "AMINE", ipucu: "Hz. Muhammed'in annesi" },
          { kelime: "MEKKE", ipucu: "Hz. Muhammed'in doğduğu şehir" },
          { kelime: "FIL", ipucu: "Hz. Muhammed'in doğduğu yılın adı" },
          { kelime: "ABDULMUTTALIB", ipucu: "Hz. Muhammed'in dedesi" },
          { kelime: "EBUTALIB", ipucu: "Hz. Muhammed'i koruyan amcası" },
        ]
      }
    },
    {
      id: 2,
      baslik: "Rehberim Peygamberim - Temizlik Adabı",
      bilgiKartlari: [
        { on: "İslam'da Temizlik", arka: "Hz. Muhammed 'Temizlik imanın yarısıdır.' buyurmuştur. İslam dini bedeni, ruhi ve çevresel temizliğe büyük önem verir." },
        { on: "Abdest", arka: "Namaz kılmadan ve Kur'an okumadan önce yüzü, elleri, başı ve ayakları yıkayıp meshetmektir. Abdest hem ibadet hem de temizliktir." },
        { on: "Misvak", arka: "Arak ağacının dalından yapılan doğal diş fırçasıdır. Hz. Muhammed misvak kullanmayı çok severdi ve tavsiye ederdi." },
        { on: "Gusül", arka: "Bütün vücudu su ile yıkamaktır. Cünüplükten temizlenmek için zorunludur. Cuma günleri de gusletmek sünnettir." },
        { on: "Kişisel Hijyen", arka: "Hz. Muhammed tırnak kesmek, bıyık kesmek, koltuk altı ve kasık temizliği gibi konularda ümmetini yönlendirmiştir." },
        { on: "Çevre Temizliği", arka: "Hz. Muhammed yollara ve su kaynaklarına pislik atmayı yasaklamıştır. 'Eziyet veren şeyi yoldan kaldırmak sadakadır.' buyurmuştur." },
      ],
      dogruYanlis: [
        { ifade: "'Temizlik imanın yarısıdır.' Hz. Muhammed'e ait bir hadistir.", dogru: true, aciklama: "Bu söz Hz. Muhammed'e ait bir hadis-i şeriftir." },
        { ifade: "Abdest almak isteğe bağlı bir uygulamadır.", dogru: false, aciklama: "Namaz için abdest farz, sünnet ibadetler için ise sünnet ya da müstehaptır." },
        { ifade: "Misvak, diş temizliği için kullanılan doğal bir araçtır.", dogru: true, aciklama: "Arak ağacının dalından yapılan misvak diş temizliği içindir." },
        { ifade: "Hz. Muhammed çevre temizliğine önem vermezdi.", dogru: false, aciklama: "Hz. Muhammed çevre temizliğine büyük önem vermiş, yollara pislik atmayı yasaklamıştır." },
        { ifade: "Gusül, bütün vücudu yıkamak demektir.", dogru: true, aciklama: "Gusül, tüm vücudu kaplayan temizlik suyudur." },
      ],
      bilgiYarismasi: [
        { soru: "'Temizlik imanın _______ dır.' Boşluğu doldurunuz.", secenekler: ["tamamı", "üçte biri", "yarısı", "dörtte biri"], dogru: 2, aciklama: "Hz. Muhammed 'Temizlik imanın yarısıdır.' buyurmuştur." },
        { soru: "Namaz kılmadan önce alınan temizliğe ne denir?", secenekler: ["Gusül", "Abdest", "Teyemmüm", "İstinca"], dogru: 1, aciklama: "Namaz öncesi alınan temizliğe abdest denir." },
        { soru: "Misvak neden yapılır?", secenekler: ["Çam ağacından", "Zeytin ağacından", "Arak ağacından", "Palmiye ağacından"], dogru: 2, aciklama: "Misvak, arak ağacının dalından yapılır." },
        { soru: "Tüm vücudu yıkamaya ne denir?", secenekler: ["Abdest", "Teyemmüm", "Gusül", "İstinca"], dogru: 2, aciklama: "Tüm vücudun su ile yıkanmasına gusül denir." },
        { soru: "Hz. Muhammed'e göre yoldan eziyet veren şeyi kaldırmak nedir?", secenekler: ["Farzdır", "Sadakadır", "Günah değildir", "Vaciptir"], dogru: 1, aciklama: "Hz. Muhammed 'Eziyet veren şeyi yoldan kaldırmak sadakadır.' buyurmuştur." },
      ],
      eslestirme: [
        { terim: "Abdest", tanim: "Namaz öncesi alınan kısmi temizlik" },
        { terim: "Gusül", tanim: "Tüm vücudu kaplayan yıkama" },
        { terim: "Misvak", tanim: "Doğal diş fırçası" },
        { terim: "Teyemmüm", tanim: "Su bulunamadığında toprağa vurarak yapılan temizlik" },
        { terim: "İstinca", tanim: "Tuvalet sonrası temizlik" },
        { terim: "Temizlik", tanim: "İmanın yarısı olarak tanımlanan değer" },
      ],
      siralama: [
        {
          baslik: "Abdest alınırken yapılacak işlemleri sırala",
          elemanlar: ["1. Niyet etmek", "2. Elleri bileklere kadar yıkamak", "3. Ağız ve burnu yıkamak", "4. Yüzü yıkamak", "5. Kolları dirseklere kadar yıkamak", "6. Başa mesh etmek", "7. Ayakları topuklara kadar yıkamak"],
        }
      ],
      testler: [
        { soru: "Hz. Muhammed'e göre temizlik neyin yarısıdır?", secenekler: ["Sağlığın", "İmanın", "İbadetin", "Dinin"], dogru: 1 },
        { soru: "Hangi durumlarda gusül gerekir?", secenekler: ["Her namaz öncesinde", "Her gün sabahları", "Cünüplük halinde", "Yemek sonrasında"], dogru: 2 },
        { soru: "Abdest alırken yüz kaç kez yıkanır?", secenekler: ["1", "2", "3", "4"], dogru: 0 },
        { soru: "Misvak kullanmak hangi kategoride bir ibadettir?", secenekler: ["Farz", "Vacip", "Sünnet", "Mekruh"], dogru: 2 },
        { soru: "Hz. Muhammed yollara pislik atmayı nasıl değerlendirmiştir?", secenekler: ["Farz saymıştır", "Yasak saymıştır", "Sünneti saymıştır", "İbadeti saymıştır"], dogru: 1 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "ABDEST", ipucu: "Namaz öncesi alınan temizlik" },
          { kelime: "MISVAK", ipucu: "Doğal diş temizleme aracı" },
          { kelime: "GUSUL", ipucu: "Tüm vücudu yıkamak" },
          { kelime: "TEMIZLIK", ipucu: "İmanın yarısı" },
          { kelime: "TEYEMMUM", ipucu: "Su olmadığında yapılan temizlik" },
          { kelime: "HIJYEN", ipucu: "Kişisel sağlık ve temizlik bilimi" },
        ]
      }
    },
    {
      id: 3,
      baslik: "Rehberim Peygamberim - Yeme İçme Adabı",
      bilgiKartlari: [
        { on: "Besmele", arka: "'Bismillahirrahmanirrahim' yani 'Rahman ve Rahim olan Allah'ın adıyla' demektir. Yemeğe başlarken okunur." },
        { on: "Sağ Elle Yemek", arka: "Hz. Muhammed sağ elle yemeyi emretmiş, sol elle yemenin şeytanın yeme şekli olduğunu bildirmiştir." },
        { on: "Helal Lokma", arka: "İslam'a göre kazancın ve yenilen yiyeceklerin helal olması gerekir. Haram yollarla kazanılan rızık günahtır." },
        { on: "İsraf Etmeme", arka: "Hz. Muhammed yiyecek israfını yasaklamıştır. 'Yiyin, için, fakat israf etmeyin.' (A'raf 31) ayeti israfı yasaklar." },
        { on: "Yemek Duası", arka: "Yemekten önce besmele, yemekten sonra ise 'Elhamdülillah' ve yemek duası okunması sünnettir." },
        { on: "Sofra Adabı", arka: "Büyükleri beklemek, yemeği birlikte yemek, tabakta yemek bırakmamak Hz. Muhammed'in tavsiye ettiği sofra adabındandır." },
      ],
      dogruYanlis: [
        { ifade: "Yemekten önce besmele çekmek sünnettir.", dogru: true, aciklama: "Hz. Muhammed yemekten önce besmele çekilmesini tavsiye etmiştir." },
        { ifade: "Sol elle yemek yemek İslam'da tavsiye edilir.", dogru: false, aciklama: "Hz. Muhammed sağ elle yemeyi emretmiş, sol elle yemenin uygun olmadığını bildirmiştir." },
        { ifade: "İsraf etmek Kur'an'da yasaklanmıştır.", dogru: true, aciklama: "A'raf Suresi 31. ayette 'israf etmeyin' buyurulmuştur." },
        { ifade: "Yemekten sonra 'Elhamdülillah' demek sünnettir.", dogru: true, aciklama: "Hz. Muhammed yemekten sonra Allah'a şükretmeyi tavsiye etmiştir." },
        { ifade: "Helal-haram ayrımı yalnızca et için geçerlidir.", dogru: false, aciklama: "Helal-haram ayrımı tüm yiyecekler ve kazanç şekilleri için geçerlidir." },
      ],
      bilgiYarismasi: [
        { soru: "Yemekten önce okunan dua nedir?", secenekler: ["Elhamdülillah", "Besmele", "Kelime-i Şehadet", "Fatiha"], dogru: 1, aciklama: "Yemekten önce 'Bismillah' yani besmele okunur." },
        { soru: "Hz. Muhammed'e göre yemek hangi elle yenmelidir?", secenekler: ["Sol elle", "Sağ elle", "İki elle birden", "Fark etmez"], dogru: 1, aciklama: "Sağ elle yemek sünnet, sol elle yemek ise uygun değildir." },
        { soru: "Yiyecek israfını yasaklayan ayet hangi surede yer alır?", secenekler: ["Fatiha", "Bakara", "A'raf", "Yasin"], dogru: 2, aciklama: "A'raf Suresi 31. ayette israf yasaklanmıştır." },
        { soru: "Helal yollarla kazanılan rızka ne denir?", secenekler: ["Haram lokma", "Helal lokma", "Mekruh lokma", "Vacip lokma"], dogru: 1, aciklama: "Helal yollarla kazanılan ve yenilen yiyeceğe helal lokma denir." },
        { soru: "Sofra adabına göre yemek yerken önce ne yapılmalıdır?", secenekler: ["Televizyon izlenmeli", "Besmele çekilmeli", "Su içilmeli", "Meyve yenilmeli"], dogru: 1, aciklama: "Yemeğe başlamadan önce besmele çekilmesi sünnettir." },
      ],
      eslestirme: [
        { terim: "Besmele", tanim: "Yemeğe başlarken okunan dua" },
        { terim: "Elhamdülillah", tanim: "Yemekten sonra söylenen şükür ifadesi" },
        { terim: "Helal lokma", tanim: "Meşru yollarla kazanılmış yiyecek" },
        { terim: "İsraf", tanim: "Yiyecekleri gereğinden fazla kullanıp harcamak" },
        { terim: "Sağ el", tanim: "Yemek yerken kullanılması gereken el" },
        { terim: "Sofra adabı", tanim: "Yemek yerken uyulması gereken kurallar" },
      ],
      siralama: [
        {
          baslik: "Sofra adabını doğru sırayla diz",
          elemanlar: ["1. Elleri yıka", "2. Besmele çek", "3. Sağ elle ye", "4. Tabakta yiyecek bırakma", "5. Elhamdülillah de", "6. Elleri tekrar yıka"],
        }
      ],
      testler: [
        { soru: "Hz. Muhammed'in yeme içme konusundaki öğütleri ne adla bilinir?", secenekler: ["Fıkıh", "Sünnet", "Şeriat", "Akaid"], dogru: 1 },
        { soru: "İsraf etmemek hangi değerle doğrudan ilgilidir?", secenekler: ["Cömertlik", "Tutumluluğun abartılması", "Allah'ın nimetine şükür", "Kibir"], dogru: 2 },
        { soru: "Sol elle yemek Hz. Muhammed tarafından nasıl nitelendirilmiştir?", secenekler: ["Sünnet", "Mekruh", "Şeytanın yeme şekli", "Farz"], dogru: 2 },
        { soru: "Yemekten sonra hangi söz söylenir?", secenekler: ["Bismillah", "Allahu Ekber", "Elhamdülillah", "Subhanallah"], dogru: 2 },
        { soru: "Hangi ayet israfı yasaklamaktadır?", secenekler: ["Fatiha 1", "A'raf 31", "Bakara 255", "İhlas 1"], dogru: 1 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "BESMELE", ipucu: "Yemeğe başlarken söylenen söz" },
          { kelime: "HELAL", ipucu: "İslam'a göre izin verilen" },
          { kelime: "ISRAF", ipucu: "Kur'an'da yasaklanan savurganlık" },
          { kelime: "SAĞEL", ipucu: "Yemekte kullanılması önerilen el" },
          { kelime: "LOKMA", ipucu: "Ağza alınan yiyecek parçası" },
          { kelime: "SOFRA", ipucu: "Yemek yenilen zemin veya masa" },
        ]
      }
    },
    {
      id: 4,
      baslik: "Rehberim Peygamberim - Giyim Adabı",
      bilgiKartlari: [
        { on: "Sadelik", arka: "Hz. Muhammed giyimde sadeliği tavsiye etmiş, gösteriş için giyinmeyi doğru bulmamıştır. Mütevazı giyim İslam ahlakındandır." },
        { on: "Temizlik", arka: "Giysilerin temiz olması imanın bir gereğidir. Hz. Muhammed temiz giyinmeyi emretmiş, pis ve yırtık giysileri uygun görmemiştir." },
        { on: "Örtünme", arka: "İslam'da hem erkek hem kadın için örtünme kuralları vardır. Örtünme, iffeti ve namusu koruyan bir uygulamadır." },
        { on: "İsraf Etmeme", arka: "Lüks ve savurgan giyim İslam'da hoş görülmez. Hz. Muhammed 'Allah'ın sana verdiği nimetin eserini sende görmek ister.' buyurmuştur." },
        { on: "Kibir ve Gurur", arka: "Hz. Muhammed elbisesini kibre kapılarak yerde sürüyenlere uğursuzluk geleceğini bildirmiştir. Mütevazılık esastır." },
        { on: "Beyaz Giysi", arka: "Hz. Muhammed beyaz renk giysiyi sevmiş ve tavsiye etmiştir. 'En hayırlı elbise beyaz elbisedir.' buyurmuştur." },
      ],
      dogruYanlis: [
        { ifade: "Hz. Muhammed giyimde sadeliği tavsiye etmiştir.", dogru: true, aciklama: "Hz. Muhammed gösterişten kaçınılmasını ve sade giyinilmesini tavsiye etmiştir." },
        { ifade: "İslam'da yalnızca kadınlar için örtünme kuralı vardır.", dogru: false, aciklama: "İslam'da hem erkekler hem de kadınlar için örtünme kuralları mevcuttur." },
        { ifade: "Pis giysiyle namaz kılmak caiz değildir.", dogru: true, aciklama: "Namaz için vücut, giysi ve namaz kılınan yerin temiz olması gerekir." },
        { ifade: "Hz. Muhammed kırmızı renkli giysiyi en çok tavsiye etmiştir.", dogru: false, aciklama: "Hz. Muhammed beyaz renk giysiyi tavsiye etmiştir." },
        { ifade: "Kibir ve gurur için giyinmek İslam'da yasaklanmıştır.", dogru: true, aciklama: "Hz. Muhammed elbisesini kibir için sürüyenlerin davranışını uygun görmemiştir." },
      ],
      bilgiYarismasi: [
        { soru: "Hz. Muhammed giyimde neyi tavsiye etmiştir?", secenekler: ["Lüksü", "Sadeliği", "Pahalı markaları", "Renkli giysileri"], dogru: 1, aciklama: "Hz. Muhammed sade ve temiz giyinmeyi tavsiye etmiştir." },
        { soru: "Hz. Muhammed hangi renk giysiyi özellikle tavsiye etmiştir?", secenekler: ["Kırmızı", "Yeşil", "Beyaz", "Siyah"], dogru: 2, aciklama: "'En hayırlı elbise beyaz elbisedir.' hadisiyle beyaz renk tavsiye edilmiştir." },
        { soru: "İslam'da örtünmenin temel amacı nedir?", secenekler: ["Soğuktan korunmak", "İffet ve namusu korumak", "Güzel görünmek", "Zenginliği göstermek"], dogru: 1, aciklama: "Örtünme iffeti ve namusu koruma amacı taşır." },
        { soru: "Kibir için elbisesini yerde sürüyen biri hakkında Hz. Muhammed ne buyurmuştur?", secenekler: ["Bu sünnettir", "Bu güzeldir", "Bu uğursuzluk getirir", "Bu farzdır"], dogru: 2, aciklama: "Hz. Muhammed bunu uğursuzluk olarak nitelendirmiştir." },
        { soru: "Giyimde israftan kaçınmak hangi erdemle ilgilidir?", secenekler: ["Cimrilik", "Şükür ve kanaat", "Kibir", "Riya"], dogru: 1, aciklama: "Giyimde israftan kaçınmak şükür ve kanaat erdemleriyle bağlantılıdır." },
      ],
      eslestirme: [
        { terim: "Sadelik", tanim: "Gösterişsiz, mütevazı giyim" },
        { terim: "Örtünme", tanim: "İffeti koruyan giyim kuralı" },
        { terim: "İsraf", tanim: "Aşırı ve savurgan harcama" },
        { terim: "Kibir", tanim: "Büyüklenme ve gurur" },
        { terim: "Beyaz elbise", tanim: "Hz. Muhammed'in tavsiye ettiği giysi rengi" },
        { terim: "Temizlik", tanim: "Giysilerin pak olması gerekliliği" },
      ],
      siralama: [
        {
          baslik: "İslam'ın giyim adabı ilkelerini önem sırasına göre sırala",
          elemanlar: ["1. Temizlik ve paklık", "2. Örtünme kurallarına uymak", "3. Sadelik ve mütevazılık", "4. İsraftan kaçınmak", "5. Kibirden uzak durmak"],
        }
      ],
      testler: [
        { soru: "Hz. Muhammed'e göre en hayırlı elbise rengi hangisidir?", secenekler: ["Siyah", "Yeşil", "Kırmızı", "Beyaz"], dogru: 3 },
        { soru: "Namaz kılmak için giysinin temiz olması ne açısından gereklidir?", secenekler: ["Farz şartı", "Sünnet", "Mekruh", "Vacip"], dogru: 0 },
        { soru: "İslam'da örtünme hangi cinsiyete uygulanır?", secenekler: ["Yalnızca kadınlara", "Yalnızca erkeklere", "Her iki cinsiyete", "Çocuklara"], dogru: 2 },
        { soru: "Kibre kapılarak elbisesini yerde sürümek nasıl bir davranıştır?", secenekler: ["Sünnet", "Mekruh", "Tavsiye edilen", "Uygunsuz ve uğursuz"], dogru: 3 },
        { soru: "Giyimde lüksten kaçınmak hangi prensiple bağdaşır?", secenekler: ["İsraftan kaçınmak", "Cömertlik", "Hızlı tüketim", "Modaya uymak"], dogru: 0 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "SADELIK", ipucu: "Gösterişsiz giyim anlayışı" },
          { kelime: "ORTU", ipucu: "Vücudu kapatma gereği" },
          { kelime: "KIBIR", ipucu: "Giyimde kaçınılması gereken duygu" },
          { kelime: "BEYAZ", ipucu: "Hz. Muhammed'in tavsiye ettiği renk" },
          { kelime: "TEMIZ", ipucu: "Giysilerde aranan özellik" },
          { kelime: "ISRAF", ipucu: "Aşırı harcama, savurganlık" },
        ]
      }
    }
  ]
};
