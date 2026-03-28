/* 8. Sınıf - Kur'an-ı Kerim */
window.HIKMET_DATA = window.HIKMET_DATA || {};
window.HIKMET_DATA["8-kuran"] = {
  kitapAdi: "Kur'an-ı Kerim", sinif: 8,
  uniteler: [
    {
      id: 1, baslik: "Kur'an'ın Kaynakları ve Korunması",
      bilgiKartlari: [
        { on: "Vahiy", arka: "Allah'ın peygamberlere ilettiği ilahi mesaj. Kur'an, Hz. Muhammed'e 23 yılda vahyedildi." },
        { on: "Hafız", arka: "Kur'an'ı ezbere bilen kişiye hafız denir. İslam tarihinde Kur'an hafızlığı çok değer taşır." },
        { on: "Mushaf", arka: "Kur'an'ın yazılı hâline mushaf denir. Hz. Ebubekir döneminde bir araya getirildi." },
        { on: "Hz. Osman Mushafı", arka: "Hz. Osman döneminde standart mushaf hazırlandı ve kopyaları şehirlere gönderildi." },
        { on: "Tevâtür", arka: "Kur'an'ın kuşaktan kuşağa binlerce kişi tarafından aktarılarak korunmasıdır." },
        { on: "İlk Yazıcılar", arka: "Hz. Muhammed döneminde Kur'an'ı yazan vahiy kâtipleri (Zeyd b. Sabit gibi) bulunuyordu." },
      ],
      dogruYanlis: [
        { ifade: "Kur'an'ı ezberleyen kişiye hafız denir.", dogru: true, aciklama: "Kur'an'ı ezberleyenlere hafız denir." },
        { ifade: "Kur'an Hz. Ali döneminde kitap hâline getirildi.", dogru: false, aciklama: "Mushaf Hz. Ebubekir döneminde bir araya getirildi; standart kopya Hz. Osman döneminde hazırlandı." },
        { ifade: "Tevâtür, Kur'an'ın kuşaktan kuşağa aktarılma yöntemidir.", dogru: true, aciklama: "Kur'an tevâtür yoluyla binlerce kişi tarafından aktarılmıştır." },
        { ifade: "Kur'an yalnızca hafızların ezberinde korunmuştur.", dogru: false, aciklama: "Kur'an hem yazı hem de hafıza yoluyla korunmuştur." },
        { ifade: "Hz. Osman kendi mushafını standart hâle getirdi.", dogru: true, aciklama: "Hz. Osman dönemiyle standart mushaf oluşturulup şehirlere gönderildi." },
      ],
      bilgiYarismasi: [
        { soru: "Kur'an'ı ezberleyen kişiye ne ad verilir?", secenekler: ["Müfessir", "Fakih", "Hafız", "Muhaddis"], dogru: 2, aciklama: "Kur'an hafızına hafız denir." },
        { soru: "Kur'an'ın yazılı nüshasına ne denir?", secenekler: ["Hadis", "Mushaf", "Sahife", "Levha"], dogru: 1, aciklama: "Kur'an'ın yazılı nüshasına mushaf denir." },
        { soru: "Standart Kur'an mushafı hangi halife döneminde hazırlandı?", secenekler: ["Hz. Ebubekir", "Hz. Ömer", "Hz. Osman", "Hz. Ali"], dogru: 2, aciklama: "Standart mushaf Hz. Osman döneminde hazırlandı." },
        { soru: "Kur'an'ın binlerce kişiden kişiye aktarılması hangi kavramla ifade edilir?", secenekler: ["İcazet", "Tevâtür", "Rivayet", "Senet"], dogru: 1, aciklama: "Kur'an tevâtür yoluyla aktarılmıştır." },
        { soru: "Hz. Muhammed'in vahiy kâtibi kimdir?", secenekler: ["Hz. Ömer", "Hz. Ali", "Zeyd b. Sabit", "Hz. Ebubekir"], dogru: 2, aciklama: "Başlıca vahiy kâtibi Zeyd b. Sabit'tir." },
      ],
      eslestirme: [
        { terim: "Hafız", tanim: "Kur'an'ı ezberleyen" },
        { terim: "Mushaf", tanim: "Kur'an'ın yazılı nüshası" },
        { terim: "Tevâtür", tanim: "Toplu aktarım" },
        { terim: "Hz. Ebubekir", tanim: "İlk mushaf derleme" },
        { terim: "Hz. Osman", tanim: "Standart mushaf" },
        { terim: "Zeyd b. Sabit", tanim: "Vahiy kâtibi" },
      ],
      siralama: [{ baslik: "Kur'an'ın korunma aşamalarını sırala", elemanlar: ["1. Vahyin gelişi", "2. Vahiy kâtipleri tarafından yazılması", "3. Hafızlar tarafından ezberlenmesi", "4. Hz. Ebubekir döneminde derlenmesi", "5. Hz. Osman döneminde standartlaştırılması"] }],
      testler: [
        { soru: "Kur'an hangi dilde indirilmiştir?", secenekler: ["Türkçe", "Farsça", "Arapça", "İbranice"], dogru: 2 },
        { soru: "Kur'an'ın iki ana koruma yöntemi nedir?", secenekler: ["Yazı ve ezberleme", "Baskı ve tercüme", "Öğretme ve tartışma", "Okuma ve anlama"], dogru: 0 },
        { soru: "Kur'an'ın orijinalliğinin kanıtı nedir?", secenekler: ["Sadece yazıyla", "Sadece hafızlarla", "Hem yazı hem hafıza hem tevâtürle", "Bilim adamlarının onayıyla"], dogru: 2 },
        { soru: "Kur'an'ın çevirisine ne denir?", secenekler: ["Tefsir", "Meal", "Hadis", "Fıkıh"], dogru: 1 },
        { soru: "Kur'an'ın yorumlanmasına ne denir?", secenekler: ["Meal", "Hadis", "Tefsir", "Tecvit"], dogru: 2 },
      ],
      bulmaca: { kelimeler: [{ kelime: "HAFİZ", ipucu: "Kur'an'ı ezberleyen" }, { kelime: "MUSHAF", ipucu: "Kur'an'ın yazılı hali" }, { kelime: "VAHİY", ipucu: "Allah'ın mesajı" }, { kelime: "TEFSİR", ipucu: "Kur'an yorumu" }, { kelime: "MEAL", ipucu: "Kur'an çevirisi" }] }
    },
    {
      id: 2, baslik: "Güzel Okuma ve Tilâvet",
      bilgiKartlari: [
        { on: "Tilâvet", arka: "Kur'an'ı güzel ve doğru okumaktır. Tilâvet eden kişi her harf için sevap kazanır." },
        { on: "Mukabele", arka: "Ramazan'da Kur'an'ı baştan sona birlikte okumaktır. Genellikle cemaatle yapılır." },
        { on: "Hatim", arka: "Kur'an'ı başından sonuna kadar bir kez okumayı tamamlamaktır." },
        { on: "Tertil", arka: "Kur'an'ı yavaş ve anlaşılır biçimde, tecvid kurallarına uyarak okumaktır." },
        { on: "Makam", arka: "Kur'an okunurken kullanılan çeşitli melodilere makam denir (Hicaz, Rast, Saba gibi)." },
        { on: "Tilavet Secdesi", arka: "Kur'an'ın 14 yerinde secde ayeti bulunur. Bu ayetler okunduğunda secde edilmesi gerekir." },
      ],
      dogruYanlis: [
        { ifade: "Tilâvet, Kur'an'ı güzel ve doğru okumaktır.", dogru: true, aciklama: "Tilâvet Kur'an okumayı ifade eder." },
        { ifade: "Hatim, Kur'an'ın yalnızca belirli surelerini okumaktır.", dogru: false, aciklama: "Hatim Kur'an'ı başından sonuna okumaktır." },
        { ifade: "Tertil, Kur'an'ı hızlı okumak demektir.", dogru: false, aciklama: "Tertil yavaş ve anlaşılır okumaktır." },
        { ifade: "Kur'an'da 14 secde ayeti bulunur.", dogru: true, aciklama: "Kur'an'da 14 tilavet secdesi ayeti vardır." },
        { ifade: "Mukabele Ramazan'da yapılan toplu Kur'an okumadır.", dogru: true, aciklama: "Mukabele, Ramazan'da cemaatle yapılan Kur'an okumadır." },
      ],
      bilgiYarismasi: [
        { soru: "Kur'an'ı başından sonuna okumayı tamamlamaya ne denir?", secenekler: ["Mukabele", "Tilâvet", "Hatim", "Tertil"], dogru: 2, aciklama: "Hatim, Kur'an'ı tamamlamaktır." },
        { soru: "Kur'an'ı yavaş ve anlaşılır okumaya ne denir?", secenekler: ["Hatim", "Tertil", "Mukabele", "Makam"], dogru: 1, aciklama: "Tertil yavaş ve anlaşılır okumadır." },
        { soru: "Ramazan'da Kur'an'ı birlikte okumaya ne denir?", secenekler: ["Hatim", "Tertil", "Mukabele", "Tilavet"], dogru: 2, aciklama: "Mukabele, cemaatle yapılan Kur'an okumadır." },
        { soru: "Kur'an'da kaç secde ayeti vardır?", secenekler: ["7", "10", "14", "20"], dogru: 2, aciklama: "Kur'an'da 14 tilavet secdesi ayeti bulunur." },
        { soru: "Kur'an okunurken kullanılan melodilere ne denir?", secenekler: ["Nağme", "Makam", "Ton", "Ritim"], dogru: 1, aciklama: "Kur'an okunurken çeşitli makamlar kullanılır." },
      ],
      eslestirme: [
        { terim: "Tilâvet", tanim: "Kur'an okuma" },
        { terim: "Hatim", tanim: "Kur'an'ı tamamlama" },
        { terim: "Tertil", tanim: "Yavaş ve anlaşılır okuma" },
        { terim: "Mukabele", tanim: "Cemaatle Kur'an okuma" },
        { terim: "Makam", tanim: "Kur'an melodisi" },
        { terim: "Secde ayeti", tanim: "Kur'an'da 14 yerde" },
      ],
      siralama: [{ baslik: "Kur'an öğrenme aşamalarını sırala", elemanlar: ["1. Harfleri öğrenmek", "2. Tecvid kurallarını öğrenmek", "3. Kur'an okumayı öğrenmek (tertil)", "4. Güzel okumayı geliştirmek (makam)", "5. Ezberlemeye başlamak", "6. Hatim yapmak"] }],
      testler: [
        { soru: "Kur'an tilâvetinde ödül nedir?", secenekler: ["Para", "Her harf için sevap", "Makam kazanmak", "Ünlü olmak"], dogru: 1 },
        { soru: "Secde ayeti okunduğunda ne yapılır?", secenekler: ["Namaz kılınır", "Secde edilir", "Oruç tutulur", "Dua edilir"], dogru: 1 },
        { soru: "Kur'an'ı ezberleyen kişi hangi lakapla anılır?", secenekler: ["Alim", "Hafız", "Fakih", "Muhaddis"], dogru: 1 },
        { soru: "Ramazan'da hatim indirmenin önemi nedir?", secenekler: ["Sadece geleneksel", "Kur'an ile özel bağ kurma ve manevi kazanım", "Zorunluluk", "Gösteriş"], dogru: 1 },
        { soru: "Türkiye'de Kur'an kursları hangi kurum tarafından denetlenir?", secenekler: ["MEB", "Diyanet İşleri Başkanlığı", "İlahiyat Fakülteleri", "Belediyeler"], dogru: 1 },
      ],
      bulmaca: { kelimeler: [{ kelime: "TİLAVET", ipucu: "Kur'an okuma" }, { kelime: "HATİM", ipucu: "Kur'an'ı tamamlama" }, { kelime: "TERTİL", ipucu: "Yavaş okuma" }, { kelime: "MAKAM", ipucu: "Kur'an melodisi" }, { kelime: "MUKABELE", ipucu: "Cemaatle okuma" }] }
    }
  ]
};
