/* 7. Sınıf - Din Kültürü ve Ahlak Bilgisi */
window.HIKMET_DATA = window.HIKMET_DATA || {};
window.HIKMET_DATA["7-dkab"] = {
  kitapAdi: "Din Kültürü ve Ahlak Bilgisi", sinif: 7,
  uniteler: [
    {
      id: 1, baslik: "Melek İnancı",
      bilgiKartlari: [
        { on: "Melekler", arka: "Nurdan yaratılmış, Allah'a itaat eden, günah işlemeyen varlıklardır. Cinsiyet ve yorgunluk yoktur." },
        { on: "Cebrail", arka: "Vahiy meleğidir. Allah'ın emirlerini peygamberlere ulaştırmış en büyük melektir." },
        { on: "Mikail", arka: "Tabiat olaylarını ve rızık dağıtımını yöneten melektir." },
        { on: "İsrafil", arka: "Sûr'u üfleyecek olan melektir. Kıyameti başlatacaktır." },
        { on: "Azrail", arka: "Can alan, ölüm meleğidir. Her canlının canını alır." },
        { on: "Kirâmen Kâtibîn", arka: "İnsanların iyi ve kötü amellerini yazan iki melektir." },
      ],
      dogruYanlis: [
        { ifade: "Melekler ateşten yaratılmıştır.", dogru: false, aciklama: "Melekler nurdan yaratılmıştır; cinler ateşten." },
        { ifade: "Cebrail, vahiy meleğidir.", dogru: true, aciklama: "Cebrail peygamberlere vahiy getirmiştir." },
        { ifade: "Azrail, tabiat olaylarını yöneten melektir.", dogru: false, aciklama: "Azrail can alan melektir; tabiat olaylarını Mikail yönetir." },
        { ifade: "İsrafil, sûru üfleyecek olan melektir.", dogru: true, aciklama: "İsrafil kıyamet için sûru üfleyecektir." },
        { ifade: "Kirâmen Kâtibîn insanların amellerini yazar.", dogru: true, aciklama: "Bu iki melek insanların iyi-kötü tüm amellerini kaydeder." },
      ],
      bilgiYarismasi: [
        { soru: "Melekler neden yaratılmıştır?", secenekler: ["Ateşten", "Topraktan", "Nurdan", "Sudan"], dogru: 2, aciklama: "Melekler nur (ışık) dan yaratılmıştır." },
        { soru: "Vahiy meleği kimdir?", secenekler: ["Mikail", "Azrail", "Cebrail", "İsrafil"], dogru: 2, aciklama: "Cebrail vahiy meleğidir." },
        { soru: "Sûru üfleyecek olan melek kimdir?", secenekler: ["Cebrail", "Mikail", "Azrail", "İsrafil"], dogru: 3, aciklama: "İsrafil sûru üfleyecektir." },
        { soru: "İnsanların amellerini yazan meleklere ne denir?", secenekler: ["Münker-Nekir", "Kirâmen Kâtibîn", "Hafaza", "Hamele-i Arş"], dogru: 1, aciklama: "Kirâmen Kâtibîn insanların amellerini yazar." },
        { soru: "Can alan melek kimdir?", secenekler: ["Cebrail", "Mikail", "İsrafil", "Azrail"], dogru: 3, aciklama: "Azrail can alan melektir." },
      ],
      eslestirme: [
        { terim: "Cebrail", tanim: "Vahiy meleği" },
        { terim: "Mikail", tanim: "Rızık ve tabiat meleği" },
        { terim: "İsrafil", tanim: "Sûru üfleyecek" },
        { terim: "Azrail", tanim: "Can alan melek" },
        { terim: "Kirâmen Kâtibîn", tanim: "Amel yazan melekler" },
        { terim: "Münker-Nekir", tanim: "Kabir sorgu melekleri" },
      ],
      siralama: [{ baslik: "Büyük melekleri görevleri sırasına göre sırala", elemanlar: ["1. Cebrail – Vahiy", "2. Mikail – Rızık", "3. İsrafil – Sûr", "4. Azrail – Can alma"] }],
      testler: [
        { soru: "Melekler kaç sınıfa ayrılır?", secenekler: ["2", "4", "10", "Sayıları bilinmez"], dogru: 3 },
        { soru: "Hangi melek Hz. Muhammed'e ilk vahyi getirmiştir?", secenekler: ["Mikail", "Azrail", "Cebrail", "İsrafil"], dogru: 2 },
        { soru: "Kabir sorgusunu yapan melekler kimlerdir?", secenekler: ["Kirâmen Kâtibîn", "Hafaza melekleri", "Münker-Nekir", "Hamele-i Arş"], dogru: 2 },
        { soru: "Meleklerin günah işlemesi mümkün müdür?", secenekler: ["Evet", "Hayır", "Bazen", "Sadece büyükleri"], dogru: 1 },
        { soru: "Cinler neden yaratılmıştır?", secenekler: ["Nur", "Toprak", "Su", "Ateş"], dogru: 3 },
      ],
      bulmaca: { kelimeler: [{ kelime: "MELEK", ipucu: "Nurdan yaratılan varlık" }, { kelime: "CEBRAIL", ipucu: "Vahiy meleği" }, { kelime: "MIKAIL", ipucu: "Rızık meleği" }, { kelime: "AZRAIL", ipucu: "Can alan melek" }, { kelime: "SÜR", ipucu: "İsrafil'in üfleyeceği" }, { kelime: "AMEL", ipucu: "Yapılan iş" }] }
    },
    {
      id: 2, baslik: "Ahiret İnancı",
      bilgiKartlari: [
        { on: "Ahiret", arka: "Ölümden sonraki sonsuz hayattır. İslam inanç esaslarından biridir." },
        { on: "Kıyamet", arka: "Dünyanın ve evrenin sona erişidir. İsrafil'in sûru üflemesiyle başlar." },
        { on: "Berzah", arka: "Ölüm ile kıyamet arasındaki ara âlemdir. Kabir hayatı olarak da bilinir." },
        { on: "Mahşer", arka: "Kıyamet sonrası tüm insanların hesap vermek için bir araya geleceği yerdir." },
        { on: "Cennet", arka: "Allah'ın mükâfat olarak hazırladığı, sonsuz nimetlerin bulunduğu yerdir." },
        { on: "Cehennem", arka: "Allah'ın günahkârlar için hazırladığı ceza yeridir." },
      ],
      dogruYanlis: [
        { ifade: "Ahiret inanmak İslam'ın temel esaslarından biridir.", dogru: true, aciklama: "Ahiret inancı, İslam inanç esaslarının altısından biridir." },
        { ifade: "Berzah, cennet ile cehennemi birbirinden ayıran yerdir.", dogru: false, aciklama: "Berzah, ölüm ile kıyamet arasındaki ara âlemdir." },
        { ifade: "Mahşer, hesap vermek için toplanma yeridir.", dogru: true, aciklama: "Mahşer, kıyamette herkesin hesap vereceği yerdir." },
        { ifade: "Cennet sonsuzdur.", dogru: true, aciklama: "Cennet ve cehennem sonsuzdur." },
        { ifade: "Kıyamet Mikail'in sûru üflemesiyle başlar.", dogru: false, aciklama: "Sûru İsrafil üfleyecektir." },
      ],
      bilgiYarismasi: [
        { soru: "Ölüm ile kıyamet arasındaki âleme ne denir?", secenekler: ["Mahşer", "Berzah", "Araf", "Sirat"], dogru: 1, aciklama: "Berzah, ölüm ile kıyamet arası ara âlemdir." },
        { soru: "Kıyamette tüm insanların hesap için toplandığı yere ne denir?", secenekler: ["Berzah", "Cennet", "Mahşer", "Araf"], dogru: 2, aciklama: "Mahşer, hesap için toplanma yeridir." },
        { soru: "Allah'ın mükâfat olarak hazırladığı yer neresidir?", secenekler: ["Berzah", "Cehennem", "Cennet", "Araf"], dogru: 2, aciklama: "Cennet, Allah'ın mü'minler için hazırladığı mükâfat yeridir." },
        { soru: "İslam inancında kaç temel esas vardır?", secenekler: ["3", "4", "5", "6"], dogru: 3, aciklama: "İslam'ın 6 temel inanç esası vardır." },
        { soru: "Kıyamet nasıl başlayacaktır?", secenekler: ["Büyük depremle", "İsrafil'in sûru üflemesiyle", "Cebrail'in nidâsıyla", "Allah'ın emriyle ani olarak"], dogru: 1, aciklama: "Kıyamet İsrafil'in sûru üflemesiyle başlayacaktır." },
      ],
      eslestirme: [
        { terim: "Ahiret", tanim: "Ölüm sonrası sonsuz hayat" },
        { terim: "Kıyamet", tanim: "Dünyanın sona erişi" },
        { terim: "Berzah", tanim: "Kabir hayatı" },
        { terim: "Mahşer", tanim: "Hesap toplanma yeri" },
        { terim: "Cennet", tanim: "Sonsuz mükâfat yeri" },
        { terim: "Cehennem", tanim: "Günahkârlar için ceza yeri" },
      ],
      siralama: [{ baslik: "Ahiret aşamalarını doğru sıraya koy", elemanlar: ["1. Ölüm", "2. Berzah (Kabir)", "3. Kıyamet", "4. Mahşer", "5. Hesap", "6. Cennet/Cehennem"] }],
      testler: [
        { soru: "İslam inancının 6 esasından biri hangisi değildir?", secenekler: ["Allah'a iman", "Meleklere iman", "Nafileye iman", "Ahirete iman"], dogru: 2 },
        { soru: "Cehennem kimin için hazırlanmıştır?", secenekler: ["Tüm insanlar için", "Sadece kâfirler için", "Günahkârlar için", "Melekler için"], dogru: 2 },
        { soru: "Araf ne anlama gelir?", secenekler: ["Yüksek yer", "Cennet ile cehennem arasındaki yer", "Kabir", "Mahşer"], dogru: 1 },
        { soru: "Kabir azabı kime verilir?", secenekler: ["Tüm insanlara", "Günahkârlara", "Sadece kâfirlere", "Hiç kimseye"], dogru: 1 },
        { soru: "Sirat köprüsü nedir?", secenekler: ["Cennetteki nehir", "Cehennemin üzerindeki ince köprü", "Mahşer yeri", "Kabrin kapısı"], dogru: 1 },
      ],
      bulmaca: { kelimeler: [{ kelime: "AHİRET", ipucu: "Sonsuz hayat" }, { kelime: "CENNET", ipucu: "Mükâfat yeri" }, { kelime: "MAHŞER", ipucu: "Hesap yeri" }, { kelime: "BERZAH", ipucu: "Kabir âlemi" }, { kelime: "KIYAS", ipucu: "Ölçüp biçmek" }] }
    },
    {
      id: 3, baslik: "Hac ve Kurban",
      bilgiKartlari: [
        { on: "Hac", arka: "İslam'ın beş şartından biri. Gücü yetenler için ömürde bir defa Mekke'ye gidip ibadetleri yapmaktır." },
        { on: "Kâbe", arka: "Mekke'de Hz. İbrahim ve İsmail tarafından inşa edilen, yeryüzünde ilk ibadet evidir." },
        { on: "Tavaf", arka: "Kâbe'nin etrafında yedi kez dolaşmaktır. Haccın temel ibadetlerinden biridir." },
        { on: "Sa'y", arka: "Safa ile Merve tepeleri arasında yedi kez gidip gelmektir. Hz. Hacer'in suyunu aramasını temsil eder." },
        { on: "Kurban", arka: "Zilhicce ayının 10-13. günlerinde Allah'a yakınlaşmak için hayvan kesmek ibadetidir." },
        { on: "Arefe", arka: "Zilhicce'nin 9. günü, hacıların Arafat'ta vakfe yaptığı gündür. En önemli hac günüdür." },
      ],
      dogruYanlis: [
        { ifade: "Hac, İslam'ın beş şartından biridir.", dogru: true, aciklama: "Evet, hac gücü yetenlere farzdır." },
        { ifade: "Tavaf, Safa ile Merve arasında yürümektir.", dogru: false, aciklama: "Tavaf Kâbe'yi dolaşmaktır; Safa-Merve sa'ydır." },
        { ifade: "Kâbe, Hz. İbrahim tarafından inşa edilmiştir.", dogru: true, aciklama: "Hz. İbrahim oğlu İsmail ile Kâbe'yi inşa etmiştir." },
        { ifade: "Kurban, Ramazan ayında kesilir.", dogru: false, aciklama: "Kurban, Zilhicce'nin 10-13. günlerinde kesilir." },
        { ifade: "Arefe günü hacılar Arafat'ta vakfe yapar.", dogru: true, aciklama: "Arefe, haccın en önemli günü; Arafat vakfesi yapılır." },
      ],
      bilgiYarismasi: [
        { soru: "Kâbe'nin etrafında yedi kez dolaşmaya ne denir?", secenekler: ["Sa'y", "Vakfe", "Tavaf", "Şeytan taşlama"], dogru: 2, aciklama: "Tavaf Kâbe'yi yedi kez dolaşmaktır." },
        { soru: "Safa ile Merve arasındaki yürüyüşe ne denir?", secenekler: ["Tavaf", "Sa'y", "Ihram", "Arefe"], dogru: 1, aciklama: "Sa'y, Safa-Merve arası yürüyüştür." },
        { soru: "Kurban hangi ayda kesilir?", secenekler: ["Ramazan", "Muharrem", "Zilhicce", "Şaban"], dogru: 2, aciklama: "Kurban, Zilhicce ayının 10-13. günlerinde kesilir." },
        { soru: "Haccın en önemli gününe ne ad verilir?", secenekler: ["Kurban günü", "Arefe", "Kandil", "Regaib"], dogru: 1, aciklama: "Arefe, Zilhicce'nin 9. günü ve haccın en önemli günüdür." },
        { soru: "Hac ibadeti nerede yerine getirilir?", secenekler: ["Medine", "Kudüs", "Mekke", "Taif"], dogru: 2, aciklama: "Hac Mekke'de ifa edilir." },
      ],
      eslestirme: [
        { terim: "Tavaf", tanim: "Kâbe'yi 7 kez dolaşma" },
        { terim: "Sa'y", tanim: "Safa-Merve arası yürüyüş" },
        { terim: "Arefe", tanim: "Zilhicce 9. günü" },
        { terim: "Kurban", tanim: "Allah için hayvan kesme" },
        { terim: "Ihram", tanim: "Hac kıyafeti ve niyeti" },
        { terim: "Vakfe", tanim: "Arafat'ta beklemek" },
      ],
      siralama: [{ baslik: "Hac ibadetinin aşamalarını sırala", elemanlar: ["1. İhrama girmek", "2. Tavaf etmek", "3. Sa'y yapmak", "4. Arafat'ta vakfe", "5. Şeytan taşlama", "6. Saç tıraşı / Kurban"] }],
      testler: [
        { soru: "Hac ibadeti hangi aya özgüdür?", secenekler: ["Ramazan", "Muharrem", "Zilhicce", "Recep"], dogru: 2 },
        { soru: "Hz. Hacer'in su aramasını simgeleyen ibadet hangisidir?", secenekler: ["Tavaf", "Vakfe", "Sa'y", "Şeytan taşlama"], dogru: 2 },
        { soru: "Kurban ibadeti neden yapılır?", secenekler: ["Ticaret amacıyla", "Allah'a yakınlaşmak için", "Açları doyurmak için", "Gelenek gereği"], dogru: 1 },
        { soru: "Kâbe hangi şehirdedir?", secenekler: ["Medine", "Mekke", "Kudüs", "Taif"], dogru: 1 },
        { soru: "Hac farz mıdır?", secenekler: ["Herkes için farz", "Gücü yetenler için farz", "Sünnet", "Nafile"], dogru: 1 },
      ],
      bulmaca: { kelimeler: [{ kelime: "HAC", ipucu: "Mekke'ye ibadet yolculuğu" }, { kelime: "TAVAF", ipucu: "Kâbe'yi dolaşmak" }, { kelime: "KURBAN", ipucu: "Allah için kesilen hayvan" }, { kelime: "AREFE", ipucu: "Haccın en önemli günü" }, { kelime: "KABE", ipucu: "Yeryüzündeki ilk ibadet evi" }] }
    }
  ]
};
