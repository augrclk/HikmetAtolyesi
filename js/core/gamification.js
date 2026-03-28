/* ============================================================
   HİKMET ATÖLYESİ - Gamification Motor (Puan, Rütbe)
   ============================================================ */

window.HikmetGamification = (() => {
  const CFG = window.HIKMET_CONFIG;

  /* === RÜTBE HESAPLAMA === */
  function rutbeHesapla(puan) {
    const rutbeler = CFG.rutbeler;
    let mevcut = rutbeler[0];
    for (const r of rutbeler) {
      if (puan >= r.sinir) mevcut = r;
      else break;
    }
    return mevcut;
  }

  function sonrakiRutbe(puan) {
    const rutbeler = CFG.rutbeler;
    for (let i = 0; i < rutbeler.length; i++) {
      if (puan < rutbeler[i].sinir) return rutbeler[i];
    }
    return null; // En yüksek rütbede
  }

  function rutbeIlerlemePct(puan) {
    const mevcut = rutbeHesapla(puan);
    const sonraki = sonrakiRutbe(puan);
    if (!sonraki) return 100;
    const aralik = sonraki.sinir - mevcut.sinir;
    const ilerleme = puan - mevcut.sinir;
    return Math.min(100, Math.round((ilerleme / aralik) * 100));
  }

  /* === PUAN EKLEME === */
  function puanEkle(miktar, kaynak) {
    const eskiPuan = HikmetStorage.toplamPuanAl();
    const eskiRutbe = rutbeHesapla(eskiPuan);

    const yeniPuan = HikmetStorage.puanEkle(miktar);
    const yeniRutbe = rutbeHesapla(yeniPuan);

    // Rütbe terfi etti mi?
    const terfEtti = yeniRutbe.isim !== eskiRutbe.isim;

    // UI güncellemesi
    _puanGoster(yeniPuan);

    // Puan uçuşu animasyonu
    if (miktar > 0) {
      _puanUcus(miktar, kaynak);
    }

    // Rozet kontrolü
    HikmetAchievements.kontrol();

    return { yeniPuan, terfEtti, yeniRutbe, eskiRutbe };
  }

  /* === PUAN UI GÜNCELLEME === */
  function _puanGoster(puan) {
    const elemanlar = document.querySelectorAll('[data-puan-goster]');
    elemanlar.forEach(el => {
      const eski = parseInt(el.textContent) || 0;
      _sayacAnime(el, eski, puan, 600);
    });
  }

  function _sayacAnime(el, baslangic, bitis, sure) {
    const adim = (bitis - baslangic) / (sure / 16);
    let mevcut = baslangic;
    const interval = setInterval(() => {
      mevcut += adim;
      if ((adim > 0 && mevcut >= bitis) || (adim < 0 && mevcut <= bitis)) {
        mevcut = bitis;
        clearInterval(interval);
      }
      el.textContent = Math.round(mevcut).toLocaleString('tr-TR');
    }, 16);
  }

  /* === PUAN UÇUŞ ANİMASYONU === */
  function _puanUcus(miktar, hedef) {
    const el = document.createElement('div');
    el.className = 'score-float';
    el.textContent = `+${miktar}`;

    // Hedef elemanın konumuna göre pozisyon
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;

    if (hedef && hedef.getBoundingClientRect) {
      const rect = hedef.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.top;
    }

    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    document.body.appendChild(el);

    setTimeout(() => el.remove(), 1600);
  }

  /* === RÜTBE TERFİ KUTLAMASI === */
  function rutbeTerfiKutla(eskiRutbe, yeniRutbe) {
    // Konfeti
    _konfettiBaslat();

    // Modal göster
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop open';
    modal.innerHTML = `
      <div class="modal" style="text-align:center; padding: 2rem;">
        <div style="font-size:5rem; margin-bottom:1rem;" class="rank-up-anim">${yeniRutbe.emoji}</div>
        <h2 style="margin-bottom:.5rem;">Tebrikler!</h2>
        <p style="color:var(--text-secondary); margin-bottom:1rem;">Yeni Rütbe</p>
        <div class="rank-badge ${yeniRutbe.css}" style="display:inline-flex; font-size:1.25rem; padding:.5rem 1.5rem; margin-bottom:1.5rem;">
          ${yeniRutbe.emoji} ${yeniRutbe.isim}
        </div>
        <p style="color:var(--text-secondary); margin-bottom:2rem;">${yeniRutbe.aciklama}</p>
        <button class="btn btn-primary btn-lg" onclick="this.closest('.modal-backdrop').remove();">Devam Et</button>
      </div>
    `;
    document.body.appendChild(modal);

    setTimeout(() => modal.remove(), 6000);
  }

  /* === KONFETTİ === */
  function _konfettiBaslat() {
    const renkler = ['#0d9488', '#d4a017', '#7c3aed', '#1d4ed8', '#dc2626', '#16a34a'];
    for (let i = 0; i < 80; i++) {
      setTimeout(() => {
        const parca = document.createElement('div');
        parca.className = 'confetti-piece';
        parca.style.left = `${Math.random() * 100}vw`;
        parca.style.background = renkler[Math.floor(Math.random() * renkler.length)];
        parca.style.animationDuration = `${2 + Math.random() * 3}s`;
        parca.style.animationDelay = `${Math.random() * 1}s`;
        parca.style.width = `${6 + Math.random() * 8}px`;
        parca.style.height = `${6 + Math.random() * 8}px`;
        parca.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
        document.body.appendChild(parca);
        setTimeout(() => parca.remove(), 5000);
      }, i * 30);
    }
  }

  /* === UI İNİT === */
  function uiGuncelle() {
    const puan = HikmetStorage.toplamPuanAl();
    const rutbe = rutbeHesapla(puan);

    // Puan göstericileri
    document.querySelectorAll('[data-puan-goster]').forEach(el => {
      el.textContent = puan.toLocaleString('tr-TR');
    });

    // Rütbe göstericileri
    document.querySelectorAll('[data-rutbe-goster]').forEach(el => {
      el.textContent = `${rutbe.emoji} ${rutbe.isim}`;
    });

    // Rütbe sınıfları
    document.querySelectorAll('[data-rutbe-css]').forEach(el => {
      el.className = el.className.replace(/rank-\w+/g, '');
      el.classList.add(rutbe.css);
    });

    // İlerleme çubuğu
    const pct = rutbeIlerlemePct(puan);
    document.querySelectorAll('[data-rutbe-pct]').forEach(el => {
      el.style.width = `${pct}%`;
    });

    const sonraki = sonrakiRutbe(puan);
    document.querySelectorAll('[data-sonraki-rutbe]').forEach(el => {
      el.textContent = sonraki ? `${sonraki.emoji} ${sonraki.isim}` : '🏆 En Yüksek Rütbe';
    });
  }

  return {
    rutbeHesapla,
    sonrakiRutbe,
    rutbeIlerlemePct,
    puanEkle,
    rutbeTerfiKutla,
    uiGuncelle,
    _puanUcus,
    _konfettiBaslat,
  };
})();
