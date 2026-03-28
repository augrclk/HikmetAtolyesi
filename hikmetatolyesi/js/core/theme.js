/* ============================================================
   HİKMET ATÖLYESİ - Dark/Light Tema Yönetimi
   ============================================================ */

window.HikmetTheme = (() => {
  const ANAHTAR = 'hikmet_tema';
  const HTML = document.documentElement;

  function temaAl() {
    const kaydedilen = localStorage.getItem(ANAHTAR);
    if (kaydedilen) return kaydedilen;
    // Sistem temasına bak
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  }

  function temaUygula(tema) {
    HTML.setAttribute('data-theme', tema);
    localStorage.setItem(ANAHTAR, tema);

    // Toggle buton ikonunu güncelle
    const toggleler = document.querySelectorAll('.theme-toggle');
    toggleler.forEach(btn => {
      btn.textContent = tema === 'dark' ? '☀️' : '🌙';
      btn.setAttribute('title', tema === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç');
      btn.setAttribute('aria-label', tema === 'dark' ? 'Açık temaya geç' : 'Koyu temaya geç');
    });
  }

  function temaToggle() {
    const mevcut = temaAl();
    const yeni = mevcut === 'dark' ? 'light' : 'dark';
    temaUygula(yeni);
    return yeni;
  }

  function baslat() {
    const tema = temaAl();
    temaUygula(tema);

    // Sistem teması değişimini dinle
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem(ANAHTAR)) {
          temaUygula(e.matches ? 'dark' : 'light');
        }
      });
    }

    // Toggle butonlarına event listener ekle
    document.addEventListener('click', (e) => {
      if (e.target.closest('.theme-toggle')) {
        temaToggle();
      }
    });
  }

  function dark_mi() {
    return temaAl() === 'dark';
  }

  return { baslat, temaAl, temaUygula, temaToggle, dark_mi };
})();

// Tema yüklenmeden önce flash olmasın diye head'e inline
(function() {
  const t = localStorage.getItem('hikmet_tema') ||
    (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', t);
})();
