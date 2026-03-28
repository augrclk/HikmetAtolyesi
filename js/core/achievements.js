/* ============================================================
   HİKMET ATÖLYESİ - Başarı Rozet Sistemi
   ============================================================ */

window.HikmetAchievements = (() => {
  const CFG = window.HIKMET_CONFIG;

  /* === TÜM ROZETLERİ KONTROL ET === */
  function kontrol() {
    const istatistik = HikmetStorage.istatistikAl();
    const puan = HikmetStorage.toplamPuanAl();
    const istatistikle = { ...istatistik, toplamPuan: puan };

    CFG.rozetler.forEach(rozet => {
      if (HikmetStorage.rozetVarMi(rozet.id)) return; // Zaten var

      try {
        if (rozet.kosul(istatistikle)) {
          _rozetAc(rozet);
        }
      } catch (e) {
        // Kosul kontrolünde hata olursa sessizce devam et
      }
    });
  }

  /* === ROZET AÇ === */
  function _rozetAc(rozet) {
    const yeni = HikmetStorage.rozetEkle(rozet.id);
    if (!yeni) return;

    // Bildirim göster
    _rozetBildirim(rozet);

    // Olay fırlat
    document.dispatchEvent(new CustomEvent('rozetAcildi', { detail: rozet }));
  }

  /* === ROZET BİLDİRİM === */
  function _rozetBildirim(rozet) {
    const bildirim = document.createElement('div');
    bildirim.className = 'toast toast-warning badge-unlock-anim';
    bildirim.style.cssText = 'min-width:300px;';
    bildirim.innerHTML = `
      <div class="toast-icon" style="font-size:2rem;">${rozet.emoji}</div>
      <div class="toast-text">
        <div style="font-weight:700; font-size:.9rem;">🏆 Yeni Rozet!</div>
        <div style="font-size:.8rem; color:var(--text-secondary);">${rozet.isim}: ${rozet.aciklama}</div>
      </div>
    `;

    let konteyner = document.querySelector('.toast-container');
    if (!konteyner) {
      konteyner = document.createElement('div');
      konteyner.className = 'toast-container';
      document.body.appendChild(konteyner);
    }

    konteyner.appendChild(bildirim);

    setTimeout(() => {
      bildirim.classList.add('removing');
      setTimeout(() => bildirim.remove(), 400);
    }, 4000);
  }

  /* === ROZETLERİ RENDER ET === */
  function renderRozetler(konteynerEl) {
    if (!konteynerEl) return;

    const kazanilan = HikmetStorage.tumRozetleriAl();
    konteynerEl.innerHTML = '';

    CFG.rozetler.forEach(rozet => {
      const kazanildi = kazanilan.includes(rozet.id);
      const el = document.createElement('div');
      el.className = `achievement-badge ${kazanildi ? 'unlocked' : 'locked'}`;
      if (kazanildi) el.classList.add('badge-glow');

      el.innerHTML = `
        <div class="achievement-icon">${kazanildi ? rozet.emoji : '🔒'}</div>
        <div class="achievement-name">${rozet.isim}</div>
        ${kazanildi ? `<div style="font-size:.65rem; color:var(--text-tertiary); text-align:center;">${rozet.aciklama}</div>` : ''}
      `;

      el.title = kazanildi ? rozet.aciklama : 'Kilitli';
      konteynerEl.appendChild(el);
    });
  }

  /* === TEK ROZET DURUMU === */
  function rozetDurumu(rozetId) {
    return {
      kazanildi: HikmetStorage.rozetVarMi(rozetId),
      rozet: CFG.rozetler.find(r => r.id === rozetId),
    };
  }

  /* === MANUEL ROZET VER === */
  function rozetVer(rozetId) {
    const rozet = CFG.rozetler.find(r => r.id === rozetId);
    if (rozet) _rozetAc(rozet);
  }

  return {
    kontrol,
    renderRozetler,
    rozetDurumu,
    rozetVer,
  };
})();
