/* ============================================================
   5. Sınıf - Kur'an-ı Kerim
   ============================================================ */
window.HIKMET_DATA = window.HIKMET_DATA || {};

window.HIKMET_DATA["5-kuran"] = {
  kitapAdi: "Kur'an-ı Kerim",
  sinif: 5,
  uniteler: [
    {
      id: 1,
      baslik: "Kur'an'ı Tanıyalım",
      bilgiKartlari: [
        { on: "Kur'an-ı Kerim", arka: "Kur'an-ı Kerim, Allah tarafından Hz. Muhammed'e Cebrail vasıtasıyla vahyedilen kutsal kitaptır. İslam'ın temel kaynağıdır." },
        { on: "Nüzul", arka: "Kur'an'ın Allah tarafından indirilmesine 'nüzul' denir. İlk ayet Hira Mağarası'nda inmiştir. Nüzul süreci yaklaşık 23 yıl sürmüştür." },
        { on: "Mushaf", arka: "Kur'an ayetlerinin bir araya getirilip kitap haline getirilmiş şekline 'Mushaf' denir. Hz. Ebu Bekir döneminde kitap haline getirildi." },
        { on: "Sure", arka: "Kur'an'daki bölümlere sure denir. Kur'an'da 114 sure bulunur. Sureler uzunluk bakımından birbirinden farklıdır." },
        { on: "Ayet", arka: "Kur'an'daki her cümle ya da anlam bütünü oluşturan bölüme ayet denir. Kur'an'da toplam 6236 ayet vardır." },
        { on: "Cüz", arka: "Kur'an 30 eşit parçaya bölünmüş olup her parçaya cüz denir. Ramazan ayında günde bir cüz okunması adet olmuştur." },
      ],
      dogruYanlis: [
        { ifade: "Kur'an-ı Kerim Hz. Muhammed'e 23 yılda indirilmiştir.", dogru: true, aciklama: "Kur'an, 610-632 yılları arasında yaklaşık 23 yıl sürede tamamlanmıştır." },
        { ifade: "Kur'an'da 200 sure bulunur.", dogru: false, aciklama: "Kur'an'da 114 sure bulunmaktadır." },
        { ifade: "İlk inen ayet Alak suresinin ilk beş ayetidir.", dogru: true, aciklama: "Hira Mağarası'nda 'Oku' emriyle başlayan Alak suresi ilk inen ayetlerdir." },
        { ifade: "Kur'an'ın kitap haline getirilmesine 'Mushaf' denir.", dogru: true, aciklama: "Yazılı hale getirilip derlenen Kur'an'a Mushaf adı verilir." },
        { ifade: "Kur'an'da toplam 10.000 ayet vardır.", dogru: false, aciklama: "Kur'an'da 6236 ayet bulunmaktadır." },
      ],
      bilgiYarismasi: [
        { soru: "Kur'an'da kaç sure bulunur?", secenekler: ["99", "100", "114", "120"], dogru: 2, aciklama: "Kur'an-ı Kerim'de toplam 114 sure yer almaktadır." },
        { soru: "Kur'an'ın indirilmesine ne ad verilir?", secenekler: ["Vahiy", "Nüzul", "Tecvit", "Kıraat"], dogru: 1, aciklama: "Kur'an'ın indirilmesine nüzul denir." },
        { soru: "İlk ayet hangi mekânda indi?", secenekler: ["Kâbe", "Medine", "Hira Mağarası", "Mescid-i Nebevi"], dogru: 2, aciklama: "İlk ayet Hira Mağarası'nda Hz. Muhammed'e inmiştir." },
        { soru: "Kur'an'ın kitap haline getirilmesine ne denir?", secenekler: ["Nüzul", "Mushaf", "Kıraat", "Tecvit"], dogru: 1, aciklama: "Kur'an ayetlerinin bir araya getirilmiş kitap haline 'Mushaf' denir." },
        { soru: "Kur'an toplam kaç cüzden oluşur?", secenekler: ["10", "20", "30", "40"], dogru: 2, aciklama: "Kur'an 30 eşit parçaya (cüze) bölünmüştür." },
      ],
      eslestirme: [
        { terim: "Sure", tanim: "Kur'an'daki her bir bölüm" },
        { terim: "Ayet", tanim: "Kur'an'daki her bir cümle ya da anlam birimi" },
        { terim: "Cüz", tanim: "Kur'an'ın 30 eşit parçasından her biri" },
        { terim: "Nüzul", tanim: "Kur'an'ın indirilmesi" },
        { terim: "Mushaf", tanim: "Kur'an'ın kitap haline getirilmiş şekli" },
        { terim: "Vahiy", tanim: "Allah'ın peygamberine bildirimi" },
      ],
      siralama: [
        {
          baslik: "Kur'an'ın yazılı hale getirilme aşamalarını sırala",
          elemanlar: ["1. Hz. Muhammed döneminde ayetler vahyedildi", "2. Sahabeler ayetleri ezberleyip yazdılar", "3. Hz. Ebu Bekir döneminde derlendi", "4. Hz. Osman döneminde çoğaltılıp yayıldı"],
        }
      ],
      testler: [
        { soru: "Kur'an'ı Hz. Muhammed'e getiren melek kimdir?", secenekler: ["Mikail", "Cebrail", "İsrafil", "Azrail"], dogru: 1 },
        { soru: "Kur'an kaç yılda indirilmiştir?", secenekler: ["10", "15", "20", "23"], dogru: 3 },
        { soru: "En uzun sure hangisidir?", secenekler: ["Fatiha", "Bakara", "Al-i İmran", "Yasin"], dogru: 1 },
        { soru: "En kısa sure hangisidir?", secenekler: ["İhlas", "Kevser", "Fatiha", "Felak"], dogru: 1 },
        { soru: "Kur'an ilk olarak hangi halife döneminde kitap haline getirildi?", secenekler: ["Hz. Ali", "Hz. Ömer", "Hz. Ebu Bekir", "Hz. Osman"], dogru: 2 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "KURAN", ipucu: "Allah'ın son kutsal kitabı" },
          { kelime: "SURE", ipucu: "Kur'an'daki bölüm" },
          { kelime: "AYET", ipucu: "Kur'an'daki cümle birimi" },
          { kelime: "NUZUL", ipucu: "Kur'an'ın indirilmesi" },
          { kelime: "MUSHAF", ipucu: "Kur'an'ın kitap hali" },
          { kelime: "CUZ", ipucu: "Kur'an'ın otuzda biri" },
        ]
      }
    },
    {
      id: 2,
      baslik: "Sure Öğreniyorum - Fatiha",
      bilgiKartlari: [
        { on: "Fatiha Suresi", arka: "Kur'an'ın ilk suresidir. 7 ayetten oluşur. 'Açan, başlayan' anlamına gelir. Her namazda okunması farzdır." },
        { on: "Fatiha'nın Anlamı", arka: "Fatiha suresi Allah'a hamd, O'nun sıfatları, yalnız O'na kulluk ve yalnız O'ndan yardım isteme ile hidayet duasını içerir." },
        { on: "Ümmü'l-Kur'an", arka: "Fatiha suresine 'Kur'an'ın anası' anlamında 'Ümmü'l-Kur'an' da denir. Kur'an'ın özünü barındırır." },
        { on: "Namazda Fatiha", arka: "Her rekâtta Fatiha suresi okunması farzdır. Hz. Muhammed 'Fatiha okunmayan namaz eksik bir namazdır.' buyurmuştur." },
        { on: "Seb'ul Mesani", arka: "Fatiha suresine 'Seb'ul Mesani' (tekrarlanan yedi) de denir. Her namazda tekrar tekrar okunduğu için bu adı almıştır." },
        { on: "Rahman ve Rahim", arka: "Fatiha'da geçen bu iki isim Allah'ın sıfatlarıdır. Rahman: dünyada tüm varlıklara merhametli; Rahim: ahirette müminlere merhametli." },
      ],
      dogruYanlis: [
        { ifade: "Fatiha suresi 7 ayetten oluşur.", dogru: true, aciklama: "Fatiha suresi 7 ayetten oluşur ve Kur'an'ın ilk suresidir." },
        { ifade: "Fatiha suresi namazda okunmak zorunda değildir.", dogru: false, aciklama: "Namazın her rekâtında Fatiha okunması farzdır." },
        { ifade: "Fatiha suresine 'Ümmü'l-Kur'an' denir.", dogru: true, aciklama: "Kur'an'ın anası anlamında bu isim verilmiştir." },
        { ifade: "Fatiha suresi Kur'an'ın son suresidir.", dogru: false, aciklama: "Fatiha, Kur'an'ın ilk suresidir." },
        { ifade: "Fatiha suresinde yalnızca Allah'a kulluk edilmesi gerektiği vurgulanır.", dogru: true, aciklama: "'Yalnız Sana kulluk eder, yalnız Senden yardım dileriz.' ayeti bunu ifade eder." },
      ],
      bilgiYarismasi: [
        { soru: "Fatiha suresi kaç ayetten oluşur?", secenekler: ["5", "6", "7", "10"], dogru: 2, aciklama: "Fatiha suresi 7 ayetten oluşmaktadır." },
        { soru: "Fatiha'nın bir diğer adı nedir?", secenekler: ["Seb'ul Mesani", "Yasin", "İhlas", "Kevser"], dogru: 0, aciklama: "Tekrarlanan yedi anlamında Seb'ul Mesani adı da verilir." },
        { soru: "Fatiha suresinde Allah'a yalnız kulluk edileceği hangi ayetle belirtilir?", secenekler: ["1. ayet", "4. ayet", "5. ayet", "7. ayet"], dogru: 2, aciklama: "5. ayette 'Yalnız Sana kulluk eder, yalnız Senden yardım dileriz.' buyurulur." },
        { soru: "Namazda Fatiha suresini okumak ne hükmündedir?", secenekler: ["Sünnet", "Müstehap", "Farz", "Mubah"], dogru: 2, aciklama: "Namazın her rekâtında Fatiha okumak farzdır." },
        { soru: "Fatiha suresinin 'Ümmü'l-Kur'an' adını almasının sebebi nedir?", secenekler: ["En uzun sure olması", "İlk inen sure olması", "Kur'an'ın özünü barındırması", "En çok ayet içermesi"], dogru: 2, aciklama: "Kur'an'ın özünü barındırdığı için 'Kur'an'ın anası' denir." },
      ],
      eslestirme: [
        { terim: "Fatiha", tanim: "Kur'an'ın ilk suresi" },
        { terim: "Ümmü'l-Kur'an", tanim: "Kur'an'ın anası" },
        { terim: "Seb'ul Mesani", tanim: "Tekrarlanan yedi" },
        { terim: "Rahman", tanim: "Dünyada tüm varlıklara merhametli" },
        { terim: "Rahim", tanim: "Ahirette müminlere merhametli" },
        { terim: "7 ayet", tanim: "Fatiha suresinin ayet sayısı" },
      ],
      siralama: [
        {
          baslik: "Fatiha suresinin konularını doğru sırayla diz",
          elemanlar: ["1. Besmele", "2. Allah'a hamd ve övgü", "3. Allah'ın sıfatları (Rahman, Rahim)", "4. Din gününün sahibi", "5. Yalnız Allah'a kulluk ve yardım isteme", "6. Hidayet duası"],
        }
      ],
      testler: [
        { soru: "Fatiha suresi Kur'an'da kaçıncı suredir?", secenekler: ["1.", "7.", "14.", "30."], dogru: 0 },
        { soru: "Fatiha suresinin 'Ümmü'l-Kur'an' adını almasının anlamı nedir?", secenekler: ["Kur'an'ın sonu", "Kur'an'ın anası", "Kur'an'ın özeti değil", "Kur'an'ın ortası"], dogru: 1 },
        { soru: "Her rekâtta Fatiha okumak hangi hükümdedir?", secenekler: ["Sünnet", "Vacip", "Farz", "Mübah"], dogru: 2 },
        { soru: "Fatiha'da geçen 'Sırat-ı Müstakim' ne demektir?", secenekler: ["Cennet yolu", "Doğru yol", "Uzun yol", "Dar yol"], dogru: 1 },
        { soru: "Fatiha kaç kelimeden oluşur?", secenekler: ["17", "25", "29", "33"], dogru: 2 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "FATIHA", ipucu: "Kur'an'ın ilk suresi" },
          { kelime: "HAMD", ipucu: "Allah'a övgü ve şükür" },
          { kelime: "RAHMAN", ipucu: "Allah'ın tüm varlıklara merhameti" },
          { kelime: "HIDAYET", ipucu: "Doğru yola yönelme" },
          { kelime: "NAMAZ", ipucu: "Fatiha'nın her rekâtında okunduğu ibadet" },
          { kelime: "AYET", ipucu: "Kur'an'daki anlam birimi" },
        ]
      }
    },
    {
      id: 3,
      baslik: "Sure Öğreniyorum - İhlas",
      bilgiKartlari: [
        { on: "İhlas Suresi", arka: "Kur'an'ın 112. suresidir. 4 ayetten oluşur. 'Samimiyet, arılık' anlamına gelir. Allah'ın birliğini en özlü şekilde anlatan suredir." },
        { on: "Tevhidi Anlatması", arka: "İhlas suresi Allah'ın bir, samed (hiçbir şeye muhtaç olmayan), doğmamış ve doğmamış olduğunu, benzeri bulunmadığını bildirir." },
        { on: "Kul Huvallahu Ahad", arka: "'De ki O Allah birdir.' Bu ilk ayet, Allah'ın tekliğini ilan eder. 'Ahad' sayısı değil, eşsiz tekliği ifade eder." },
        { on: "Allahu's-Samed", arka: "Samed; hiçbir şeye muhtaç olmayan, her şeyin kendisine muhtaç olduğu anlamına gelir. Allah her şeyden müstağnidir." },
        { on: "Üçte Bir Kur'an", arka: "Hz. Muhammed İhlas suresinin Kur'an'ın üçte birine eşit olduğunu bildirmiştir. Üç kez okunması Kur'an'ı hatmetme sevabı verir." },
        { on: "İhlas'ın Fazileti", arka: "Hz. Muhammed: 'İhlas'ı seven cenneti sever.' buyurmuştur. Yatmadan önce, her namazda okunması tavsiye edilir." },
      ],
      dogruYanlis: [
        { ifade: "İhlas suresi 4 ayetten oluşur.", dogru: true, aciklama: "İhlas suresi 4 kısa ayetten oluşur ve Kur'an'ın 112. suresidir." },
        { ifade: "İhlas suresi Kur'an'ın başına denk gelir.", dogru: false, aciklama: "İhlas suresi Kur'an'ın üçte birine eşit kabul edilir." },
        { ifade: "'Samed', hiçbir şeye muhtaç olmayan anlamına gelir.", dogru: true, aciklama: "Samed; her şeyin kendisine muhtaç olduğu, Kendisi ise hiçbir şeye muhtaç olmayan demektir." },
        { ifade: "İhlas suresinde Allah'ın çocuğu olduğu anlatılır.", dogru: false, aciklama: "Aksine 'doğurmadı ve doğurulmadı' ayetiyle Allah'ın bu tür nitelendirmelerden münezzeh olduğu bildirilir." },
        { ifade: "İhlas suresi Allah'ın birliğini en özlü şekilde anlatan suredir.", dogru: true, aciklama: "İhlas, tevhit inancının en yoğun ifadesidir." },
      ],
      bilgiYarismasi: [
        { soru: "İhlas suresi Kur'an'ın kaçıncı suresidir?", secenekler: ["99", "110", "112", "114"], dogru: 2, aciklama: "İhlas suresi Kur'an'ın 112. suresidir." },
        { soru: "İhlas suresi kaç ayetten oluşur?", secenekler: ["3", "4", "5", "7"], dogru: 1, aciklama: "İhlas suresi 4 ayetten oluşur." },
        { soru: "'Allahu's-Samed' ne anlama gelir?", secenekler: ["Allah doğmuştur", "Allah her şeye muhtaçtır", "Allah hiçbir şeye muhtaç değildir", "Allah çok büyüktür"], dogru: 2, aciklama: "Samed; hiçbir şeye muhtaç olmayan, her şeyin kendisine muhtaç olduğu demektir." },
        { soru: "Hz. Muhammed İhlas suresini Kur'an'ın neye eşit tutmuştur?", secenekler: ["Tamamına", "Yarısına", "Üçte birine", "Dörtte birine"], dogru: 2, aciklama: "Hz. Muhammed İhlas'ın Kur'an'ın üçte birine eşit olduğunu bildirmiştir." },
        { soru: "İhlas suresinin ilk ayetinde ne emredilmektedir?", secenekler: ["Namaz kılmak", "Oruç tutmak", "Allah'ın birliğini ilan etmek", "Kur'an okumak"], dogru: 2, aciklama: "'De ki O Allah birdir.' ayetiyle Allah'ın tekliği ilan edilmektedir." },
      ],
      eslestirme: [
        { terim: "İhlas", tanim: "Samimiyet ve arılık anlamına gelen sure" },
        { terim: "Ahad", tanim: "Eşsiz teklik" },
        { terim: "Samed", tanim: "Hiçbir şeye muhtaç olmayan" },
        { terim: "Tevhid", tanim: "Allah'ın birliği" },
        { terim: "112. sure", tanim: "İhlas suresinin Kur'an'daki yeri" },
        { terim: "4 ayet", tanim: "İhlas suresinin uzunluğu" },
      ],
      siralama: [
        {
          baslik: "İhlas suresinin ayetlerini sırayla diz",
          elemanlar: ["1. Kul huvallahu ahad (De ki O Allah birdir)", "2. Allahu's-samed (Allah hiçbir şeye muhtaç değildir)", "3. Lem yelid velem yuled (Doğurmadı ve doğurulmadı)", "4. Ve lem yekun lehu küfüven ahad (Hiçbir şey O'na denk değildir)"],
        }
      ],
      testler: [
        { soru: "İhlas suresinin diğer adı nedir?", secenekler: ["Tevhit suresi", "Hamd suresi", "Hikmet suresi", "Nur suresi"], dogru: 0 },
        { soru: "İhlas hangi konuyu anlatır?", secenekler: ["Cennet ve cehennem", "Allah'ın birliği ve özellikleri", "Peygamberler tarihi", "Namaz kuralları"], dogru: 1 },
        { soru: "İhlas suresi kaç kez okunursa Kur'an hatmi sevabı alınır?", secenekler: ["1", "3", "7", "10"], dogru: 1 },
        { soru: "'Lem yelid velem yuled' ne anlama gelir?", secenekler: ["Allah birdir", "Allah sonsuzdur", "Doğurmadı ve doğurulmadı", "Allah büyüktür"], dogru: 2 },
        { soru: "İhlas suresinde Allah hakkında hangi bilgi yer ALMAZ?", secenekler: ["Allah birdir", "Allah hiçbir şeye muhtaç değildir", "Allah çocuklarını sever", "Allah'ın benzeri yoktur"], dogru: 2 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "IHLAS", ipucu: "112. sure, samimiyet anlamı" },
          { kelime: "SAMED", ipucu: "Hiçbir şeye muhtaç olmayan" },
          { kelime: "TEVHIT", ipucu: "Allah'ın birliği inancı" },
          { kelime: "AHAD", ipucu: "Eşsiz teklik" },
          { kelime: "SURE", ipucu: "Kur'an'daki bölüm" },
          { kelime: "DORTAYET", ipucu: "İhlas suresinin ayet sayısı" },
        ]
      }
    },
    {
      id: 4,
      baslik: "Tecvit Temelleri",
      bilgiKartlari: [
        { on: "Tecvit", arka: "Kur'an-ı Kerim'i harf ve kelimelerin özelliklerine göre doğru ve güzel okuma kurallarının bütününe tecvit denir." },
        { on: "Mahreç", arka: "Harflerin çıkış yerlerine mahreç denir. Her Arapça harfin çıktığı özel bir yer (ağız, boğaz, dil, dudak) vardır." },
        { on: "Med", arka: "Kur'an okurken bazı harflerin uzatılarak okunmasına med denir. Med harfleri elif, vav ve ya harfleridir." },
        { on: "Tenvin", arka: "Kelimenin sonundaki çift hareke işaretidir. Tenvinli harfler okunurken 'n' sesi çıkar. (an, in, un şeklinde)" },
        { on: "Şedde", arka: "Bir harfin iki kez okunmasını gösteren işarettir. Şeddeli harf duraklayarak ve vurgulu okunur." },
        { on: "Vakıf", arka: "Kur'an okurken durma noktalarına vakıf denir. Anlama uygun yerlerde durmak gerekir. Bazı yerlerde durmak, bazı yerlerde durmamak gerekir." },
      ],
      dogruYanlis: [
        { ifade: "Tecvit, Kur'an'ı güzel okuma kurallarıdır.", dogru: true, aciklama: "Tecvit, harflerin doğru çıkarılması ve güzel okunmasına ait kurallardır." },
        { ifade: "Med harfleri: elif, vav ve ya'dır.", dogru: true, aciklama: "Bu üç harf uzatma (med) harfleridir." },
        { ifade: "Şedde, harfin kısaca okunmasını gösterir.", dogru: false, aciklama: "Şedde, harfin iki kez okunmasını, yani uzatılmasını değil vurgulanmasını gösterir." },
        { ifade: "Tenvin, kelimenin sonunda 'n' sesi çıkarır.", dogru: true, aciklama: "Tenvin işareti kelimenin sonunda an, in veya un şeklinde n sesi üretir." },
        { ifade: "Mahreç, harflerin çıkış yeridir.", dogru: true, aciklama: "Her Arapça harfin kendine özgü bir çıkış yeri (mahreç) vardır." },
      ],
      bilgiYarismasi: [
        { soru: "Kur'an'ı güzel ve doğru okuma kurallarına ne denir?", secenekler: ["Kıraat", "Tecvit", "Meal", "Tefsir"], dogru: 1, aciklama: "Kur'an okuma kurallarının tamamına tecvit denir." },
        { soru: "Harflerin çıkış yerine ne denir?", secenekler: ["Med", "Şedde", "Mahreç", "Vakıf"], dogru: 2, aciklama: "Harflerin ağız ve boğazdaki çıkış yerine mahreç denir." },
        { soru: "Med harfleri hangileridir?", secenekler: ["Ba, ta, sa", "Elif, vav, ya", "Ha, hı, he", "Kaf, kef, kı"], dogru: 1, aciklama: "Uzatma harfleri elif, vav ve ya'dır." },
        { soru: "Şedde neyi gösterir?", secenekler: ["Harfin kısaca okunmasını", "Harfin iki kez okunmasını", "Durulacak yeri", "Uzatma yapılacağını"], dogru: 1, aciklama: "Şedde, harfin şeddeli (çift) okunacağını gösterir." },
        { soru: "Kur'an okurken durma noktasına ne denir?", secenekler: ["Med", "Tenvin", "Vakıf", "Mahreç"], dogru: 2, aciklama: "Kur'an'da durulacak yerlere vakıf denir." },
      ],
      eslestirme: [
        { terim: "Tecvit", tanim: "Kur'an'ı güzel okuma kuralları" },
        { terim: "Mahreç", tanim: "Harflerin çıkış yeri" },
        { terim: "Med", tanim: "Harfi uzatarak okumak" },
        { terim: "Şedde", tanim: "Harfin iki kez okunması" },
        { terim: "Tenvin", tanim: "Kelimenin sonunda n sesi veren işaret" },
        { terim: "Vakıf", tanim: "Kur'an okurken durulan yer" },
      ],
      siralama: [
        {
          baslik: "Tecvit öğrenme aşamalarını sırayla diz",
          elemanlar: ["1. Arap harflerini tanımak", "2. Harflerin mahreçlerini öğrenmek", "3. Harekeler (üstün, esre, ötre) öğrenmek", "4. Med ve şedde kurallarını öğrenmek", "5. Kur'an'ı tecvitle okumak"],
        }
      ],
      testler: [
        { soru: "Tecvit ile Kur'an okumanın hükmü nedir?", secenekler: ["Farz değildir", "Farz-ı kifayedir", "Mekruhtur", "Haramdır"], dogru: 1 },
        { soru: "Uzatma harflerinden biri hangisi değildir?", secenekler: ["Elif", "Vav", "Ya", "Ba"], dogru: 3 },
        { soru: "Arapça harflerin kaç tanesi vardır?", secenekler: ["26", "28", "29", "30"], dogru: 1 },
        { soru: "Harekeler kaç çeşittir?", secenekler: ["2", "3", "4", "5"], dogru: 1 },
        { soru: "Tenvin kaç çeşittir?", secenekler: ["2", "3", "4", "5"], dogru: 1 },
      ],
      bulmaca: {
        kelimeler: [
          { kelime: "TECVIT", ipucu: "Kur'an'ı güzel okuma kuralları" },
          { kelime: "MAHREC", ipucu: "Harfin çıkış yeri" },
          { kelime: "MED", ipucu: "Harfi uzatarak okumak" },
          { kelime: "SEDDE", ipucu: "Harfin çift okunmasını gösteren işaret" },
          { kelime: "TENVIN", ipucu: "Kelimenin sonunda n sesi veren işaret" },
          { kelime: "VAKIF", ipucu: "Kur'an'da durulacak yer" },
        ]
      }
    }
  ]
};
