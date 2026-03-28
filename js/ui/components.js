/* ============================================================
   HİKMET ATÖLYESİ - DOM Bileşen Üreticileri
   ============================================================ */

window.HikmetComponents = (() => {
  const CFG = window.HIKMET_CONFIG;

  /* === KİTAP KARTI === */
  function kitapKarti(sinif, kitapId) {
    const kitap = CFG.kitaplar[kitapId];
    const data = window.HIKMET_DATA?.[`${sinif}-${kitapId}`];
    const uniteSayisi = data?.uniteler?.length || 0;
    const pct = HikmetProgress.kitapPct(sinif, kitapId, uniteSayisi);

    const el = document.createElement('a');
    el.className = 'book-card card-hover';
    el.href = `kitap.html?sinif=${sinif}&kitap=${kitapId}`;
    el.setAttribute('data-book', kitapId);

    el.innerHTML = `
      <div class="book-card-icon">${kitap.emoji}</div>
      <div class="book-card-title">${kitap.isim}</div>
      <div class="book-card-subtitle">${sinif}. Sınıf · ${uniteSayisi} Ünite</div>
      <div class="progress-bar-wrapper">
        <div class="progress-bar-header">
          <span class="progress-bar-label">İlerleme</span>
          <span class="progress-bar-value">%${pct}</span>
        </div>
        <div class="progress-bar-track">
          <div class="progress-bar-fill" style="width:${pct}%; background:linear-gradient(90deg,${kitap.renk},${kitap.renk}99)"></div>
        </div>
      </div>
    `;

    return el;
  }

  /* === ÜNİTE ÖĞESİ === */
  function uniteOgesi(sinif, kitapId, unite, index) {
    const pct = HikmetProgress.unitePct(sinif, kitapId, unite.id);
    const kitap = CFG.kitaplar[kitapId];

    const el = document.createElement('a');
    el.className = 'unit-item';
    el.href = `kitap.html?sinif=${sinif}&kitap=${kitapId}&unite=${unite.id}`;

    el.innerHTML = `
      <div class="unit-number" style="background:${kitap.renk}20; color:${kitap.renk}">${index + 1}</div>
      <div class="unit-info">
        <div class="unit-title">${unite.baslik}</div>
        <div class="unit-meta">${pct}% tamamlandı</div>
      </div>
      <div class="unit-progress-mini">
        <div class="progress-bar-track" style="width:80px; height:6px;">
          <div class="progress-bar-fill" style="width:${pct}%; background:${kitap.renk}"></div>
        </div>
        <span style="font-family:var(--font-mono); font-size:.75rem; color:${kitap.renk}; min-width:30px; text-align:right;">%${pct}</span>
      </div>
    `;

    return el;
  }

  /* === OYUN TİPİ BUTONU === */
  function oyunTipiButonu(oyun, sinif, kitapId, uniteId) {
    const tamamlandi = HikmetProgress.oyunTamamlandiMi(sinif, kitapId, uniteId, oyun.id);

    const el = document.createElement('a');
    el.className = `game-type-btn ${tamamlandi ? 'completed' : ''}`;
    el.href = `oyun.html?sinif=${sinif}&kitap=${kitapId}&unite=${uniteId}&oyun=${oyun.id}`;
    el.style.setProperty('--game-color', oyun.renk);

    el.innerHTML = `
      <span class="game-type-icon">${oyun.emoji}</span>
      <span class="game-type-name">${oyun.isim}</span>
    `;

    return el;
  }

  /* === SINIF SEÇİM KARTI === */
  function sinifKarti(sinifNo) {
    const el = document.createElement('a');
    el.className = 'class-select-card reveal';
    el.href = `sinif.html?sinif=${sinifNo}`;

    el.innerHTML = `
      <span class="class-number">${sinifNo}</span>
      <div class="class-label">${sinifNo}. Sınıf</div>
      <div class="class-books">DKAB · Siyer · Kur'an · Arapça</div>
    `;

    return el;
  }

  /* === İLERLEME ÇUBUĞU === */
  function ilerlemeCubugu(etiket, pct, renk) {
    const el = document.createElement('div');
    el.className = 'progress-bar-wrapper';

    el.innerHTML = `
      <div class="progress-bar-header">
        <span class="progress-bar-label">${etiket}</span>
        <span class="progress-bar-value">%${pct}</span>
      </div>
      <div class="progress-bar-track">
        <div class="progress-bar-fill" style="width:${pct}%; ${renk ? `background:linear-gradient(90deg,${renk},${renk}99)` : ''}"></div>
      </div>
    `;

    return el;
  }

  /* === SONUÇ KARTI === */
  function sonucKarti(veriler) {
    const { skor, dogru, yanlis, puan, sure, oyunIsim } = veriler;

    const el = document.createElement('div');
    el.className = 'game-end-screen';

    const renkSkor = skor >= 80 ? '#16a34a' : skor >= 50 ? '#d97706' : '#dc2626';
    const emoji = skor >= 80 ? '🏆' : skor >= 50 ? '👍' : '📚';
    const mesaj = skor >= 80 ? 'Harika iş!' : skor >= 50 ? 'İyi deneme!' : 'Tekrar dene!';

    el.innerHTML = `
      <div class="result-score-circle" style="border-color:${renkSkor}; background:${renkSkor}15;">
        <span class="result-score-number" style="color:${renkSkor};">${skor}%</span>
        <span class="result-score-label">Başarı</span>
      </div>
      <div style="font-size:3rem;">${emoji}</div>
      <h2 class="game-end-title">${mesaj}</h2>
      <p class="game-end-subtitle">${oyunIsim} tamamlandı!</p>

      <div class="game-stats-grid">
        ${dogru !== undefined ? `<div class="game-stat-card"><span class="game-stat-value success">${dogru}</span><span class="game-stat-label">Doğru</span></div>` : ''}
        ${yanlis !== undefined ? `<div class="game-stat-card"><span class="game-stat-value error">${yanlis}</span><span class="game-stat-label">Yanlış</span></div>` : ''}
        ${puan !== undefined ? `<div class="game-stat-card"><span class="game-stat-value accent">+${puan}</span><span class="game-stat-label">Puan</span></div>` : ''}
        ${sure !== undefined ? `<div class="game-stat-card"><span class="game-stat-value">${sure}s</span><span class="game-stat-label">Süre</span></div>` : ''}
      </div>
    `;

    return el;
  }

  /* === YÜKLEYİCİ === */
  function yukleyici(mesaj = 'Yükleniyor...') {
    const el = document.createElement('div');
    el.style.cssText = 'display:flex; flex-direction:column; align-items:center; gap:1rem; padding:3rem;';
    el.innerHTML = `
      <div class="spinner"></div>
      <p style="color:var(--text-secondary);">${mesaj}</p>
    `;
    return el;
  }

  /* === BOŞ DURUM === */
  function bosEkran(baslik, aciklama, emoji = '📭') {
    const el = document.createElement('div');
    el.style.cssText = 'text-align:center; padding:4rem 2rem;';
    el.innerHTML = `
      <div style="font-size:4rem; margin-bottom:1rem;">${emoji}</div>
      <h3 style="margin-bottom:.5rem;">${baslik}</h3>
      <p style="color:var(--text-secondary);">${aciklama}</p>
    `;
    return el;
  }

  return {
    kitapKarti,
    uniteOgesi,
    oyunTipiButonu,
    sinifKarti,
    ilerlemeCubugu,
    sonucKarti,
    yukleyici,
    bosEkran,
  };
})();
