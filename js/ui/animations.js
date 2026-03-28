/* ============================================================
   HİKMET ATÖLYESİ - Animasyon Yöneticisi
   ============================================================ */

window.HikmetAnimations = (() => {

  /* === DOĞRU CEVAP === */
  function dogru(el) {
    if (!el) return;
    el.classList.remove('animate-wrong');
    el.classList.add('animate-correct');
    setTimeout(() => el.classList.remove('animate-correct'), 700);
  }

  /* === YANLIŞ CEVAP === */
  function yanlis(el) {
    if (!el) return;
    el.classList.remove('animate-correct');
    el.classList.add('animate-wrong');
    setTimeout(() => el.classList.remove('animate-wrong'), 600);
  }

  /* === PUAN UÇUŞU === */
  function puanUcus(miktar, x, y) {
    const el = document.createElement('div');
    el.className = 'score-float';
    el.textContent = `+${miktar}`;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1600);
  }

  /* === SAYAÇ ANİMASYONU === */
  function sayacAnime(el, bitis, sure = 800) {
    if (!el) return;
    const baslangic = parseInt(el.textContent) || 0;
    const adimSayisi = 60;
    const adimSuresi = sure / adimSayisi;
    let adim = 0;

    const ease = (t) => t < 0.5 ? 2*t*t : -1+(4-2*t)*t;

    const timer = setInterval(() => {
      adim++;
      const t = adim / adimSayisi;
      const deger = Math.round(baslangic + (bitis - baslangic) * ease(t));
      el.textContent = deger;
      if (adim >= adimSayisi) {
        clearInterval(timer);
        el.textContent = bitis;
      }
    }, adimSuresi);
  }

  /* === SAYFA GİRİŞİ === */
  function sayfaGiris(el) {
    if (!el) el = document.querySelector('.page-main') || document.body;
    el.classList.add('page-enter');
  }

  /* === KART FLIP === */
  function kartFlip(kart) {
    kart.classList.toggle('flipped');
  }

  /* === DÜĞME RIPPLE === */
  function ripple(btn, e) {
    const circle = document.createElement('span');
    const diameter = Math.max(btn.clientWidth, btn.clientHeight);
    const radius = diameter / 2;
    const rect = btn.getBoundingClientRect();

    circle.style.cssText = `
      width: ${diameter}px;
      height: ${diameter}px;
      left: ${e.clientX - rect.left - radius}px;
      top: ${e.clientY - rect.top - radius}px;
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.3);
      transform: scale(0);
      animation: ripple 600ms ease-out forwards;
      pointer-events: none;
    `;

    btn.style.position = 'relative';
    btn.style.overflow = 'hidden';
    btn.appendChild(circle);
    setTimeout(() => circle.remove(), 700);
  }

  /* === TİMER UYARISI === */
  function timerUyari(timerEl, saniye, uyariEsigi = 10, tehlikeEsigi = 5) {
    if (!timerEl) return;
    timerEl.classList.toggle('warning', saniye <= uyariEsigi && saniye > tehlikeEsigi);
    timerEl.classList.toggle('danger', saniye <= tehlikeEsigi);
  }

  /* === PROGRESS ANİMASYON === */
  function progressAnime(trackEl, pct, renk) {
    const fill = trackEl?.querySelector('.progress-bar-fill');
    if (!fill) return;
    requestAnimationFrame(() => {
      fill.style.width = `${pct}%`;
      if (renk) fill.style.background = `linear-gradient(90deg, ${renk}, ${renk}99)`;
    });
  }

  /* === SKELETON LOADER === */
  function skeletonGoster(konteyner, sayi = 3, yukseklik = 80) {
    konteyner.innerHTML = Array(sayi).fill(0).map(() =>
      `<div class="skeleton" style="height:${yukseklik}px; border-radius:var(--border-radius); margin-bottom:var(--space-3);"></div>`
    ).join('');
  }

  /* === STAGGER ANİMASYON === */
  function stagger(els, sinif, gecikmeMs = 100) {
    els.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add(sinif);
      }, i * gecikmeMs);
    });
  }

  return {
    dogru,
    yanlis,
    puanUcus,
    sayacAnime,
    sayfaGiris,
    kartFlip,
    ripple,
    timerUyari,
    progressAnime,
    skeletonGoster,
    stagger,
  };
})();
