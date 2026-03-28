/* ============================================================
   HİKMET ATÖLYESİ - Header, Navigation, Breadcrumb
   ============================================================ */

window.HikmetNav = (() => {
  const CFG = window.HIKMET_CONFIG;

  /* === HEADER RENDER === */
  function headerRender(breadcrumbs) {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const puan = HikmetStorage.toplamPuanAl();
    const rutbe = HikmetGamification.rutbeHesapla(puan);

    header.innerHTML = `
      <div class="header-inner">
        <a href="index.html" class="site-logo">
          <div class="logo-icon">🕌</div>
          <div class="logo-text">
            <span class="logo-title">${CFG.APP_ISIM}</span>
            <span class="logo-subtitle">MEB 5-8. Sınıf</span>
          </div>
        </a>

        ${breadcrumbs ? `
        <nav class="header-breadcrumb" aria-label="Sayfa konumu">
          ${_breadcrumbHTML(breadcrumbs)}
        </nav>
        ` : '<div></div>'}

        <div class="header-actions">
          <div class="user-score-widget" title="Toplam Puanınız" onclick="HikmetNav.profiliGoster()">
            <span class="user-score-icon">${rutbe.emoji}</span>
            <span class="user-score-number score-text" data-puan-goster>${puan.toLocaleString('tr-TR')}</span>
          </div>
          <button class="theme-toggle" aria-label="Tema değiştir" title="Tema değiştir">
            ${window.HikmetTheme?.dark_mi() ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
    `;

    // Scroll efekti
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    });
  }

  function _breadcrumbHTML(items) {
    return items.map((item, i) => {
      const isLast = i === items.length - 1;
      if (isLast) {
        return `<span class="breadcrumb-item active">${item.isim}</span>`;
      }
      return `
        <a href="${item.url}" class="breadcrumb-item">${item.isim}</a>
        <span class="breadcrumb-sep">›</span>
      `;
    }).join('');
  }

  /* === FOOTER RENDER === */
  function footerRender() {
    const footer = document.querySelector('.site-footer');
    if (!footer) return;

    footer.innerHTML = `
      <div class="footer-inner">
        <span class="footer-text">© 2025 ${CFG.APP_ISIM} · Türkiye MEB Müfredatı 5-8. Sınıf</span>
        <div class="footer-links">
          <a href="index.html" class="footer-link">Ana Sayfa</a>
          <a href="#" class="footer-link" onclick="HikmetNav.sifirlamaGoster(event)">Sıfırla</a>
        </div>
      </div>
    `;
  }

  /* === PROFİL MODALI === */
  function profiliGoster() {
    const puan = HikmetStorage.toplamPuanAl();
    const rutbe = HikmetGamification.rutbeHesapla(puan);
    const sonraki = HikmetGamification.sonrakiRutbe(puan);
    const pct = HikmetGamification.rutbeIlerlemePct(puan);
    const istatistik = HikmetStorage.istatistikAl();

    _modalGoster(`
      <div class="user-panel-header" style="margin-bottom:1.5rem;">
        <div class="user-avatar">👤</div>
        <div>
          <div class="user-name">Öğrenci</div>
          <div class="rank-badge ${rutbe.css}" style="margin-top:.5rem;">${rutbe.emoji} ${rutbe.isim}</div>
        </div>
      </div>

      <div class="rank-progress" style="margin-bottom:1.5rem;">
        <div class="rank-progress-info">
          <span class="rank-progress-label">İlerleme</span>
          <span class="rank-progress-next">${sonraki ? `Sonraki: ${sonraki.emoji} ${sonraki.isim} (${sonraki.sinir} puan)` : '🏆 En yüksek rütbe!'}</span>
        </div>
        <div class="progress-bar-track">
          <div class="progress-bar-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-bottom:1.5rem;">
        <div class="game-stat-card">
          <span class="game-stat-value accent">${puan.toLocaleString('tr-TR')}</span>
          <span class="game-stat-label">Toplam Puan</span>
        </div>
        <div class="game-stat-card">
          <span class="game-stat-value success">${istatistik.toplamOyun || 0}</span>
          <span class="game-stat-label">Tamamlanan Oyun</span>
        </div>
        <div class="game-stat-card">
          <span class="game-stat-value">${istatistik.kusursuzTest || 0}</span>
          <span class="game-stat-label">Mükemmel Test</span>
        </div>
        <div class="game-stat-card">
          <span class="game-stat-value">${istatistik.toplamKartGoruntuleme || 0}</span>
          <span class="game-stat-label">Kart Görüntüleme</span>
        </div>
      </div>

      <div id="modal-rozetler" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(80px, 1fr)); gap:.75rem;"></div>
    `, 'Profilim');

    // Rozetleri render et
    HikmetAchievements.renderRozetler(document.getElementById('modal-rozetler'));
  }

  /* === SIFIRLAMA === */
  function sifirlamaGoster(e) {
    e?.preventDefault();

    _modalGoster(`
      <div style="text-align:center; padding:1rem 0;">
        <div style="font-size:3rem; margin-bottom:1rem;">⚠️</div>
        <h3 style="margin-bottom:.5rem;">Tüm İlerlemeyi Sıfırla</h3>
        <p style="color:var(--text-secondary); margin-bottom:2rem;">Bu işlem tüm puan, rozet ve ilerleme verilerini silecek. Geri alınamaz!</p>
        <div style="display:flex; gap:1rem; justify-content:center;">
          <button class="btn btn-ghost" onclick="document.querySelector('.modal-backdrop').remove()">İptal</button>
          <button class="btn btn-primary" style="background:var(--color-error); border-color:var(--color-error);" onclick="HikmetStorage.sifirla(); window.location.reload();">Evet, Sıfırla</button>
        </div>
      </div>
    `, 'Dikkat!');
  }

  /* === MODAL YARDIMCISI === */
  function _modalGoster(icerik, baslik) {
    const mevcut = document.querySelector('.modal-backdrop');
    if (mevcut) mevcut.remove();

    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.innerHTML = `
      <div class="modal" role="dialog" aria-modal="true">
        <div class="modal-header">
          <h2 class="modal-title">${baslik || ''}</h2>
          <button class="modal-close" aria-label="Kapat" onclick="this.closest('.modal-backdrop').remove()">✕</button>
        </div>
        <div class="modal-body">${icerik}</div>
      </div>
    `;

    document.body.appendChild(modal);
    requestAnimationFrame(() => modal.classList.add('open'));

    // Dışına tıkla kapat
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.remove();
    });

    // ESC ile kapat
    const escHandler = (e) => {
      if (e.key === 'Escape') { modal.remove(); document.removeEventListener('keydown', escHandler); }
    };
    document.addEventListener('keydown', escHandler);
  }

  /* === TOAST === */
  function toast(mesaj, tip = 'info', sure = 3000) {
    const ikonlar = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };

    const bildirim = document.createElement('div');
    bildirim.className = `toast toast-${tip}`;
    bildirim.innerHTML = `
      <span class="toast-icon">${ikonlar[tip] || 'ℹ️'}</span>
      <span class="toast-text">${mesaj}</span>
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
    }, sure);
  }

  return {
    headerRender,
    footerRender,
    profiliGoster,
    sifirlamaGoster,
    toast,
    _modalGoster,
  };
})();
