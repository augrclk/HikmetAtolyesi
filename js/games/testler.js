/* ============================================================
   HİKMET ATÖLYESİ - Kapsamlı Test
   ============================================================ */

window.TestlerOyunu = class extends HikmetGameEngine {
  constructor(params) {
    super(params);
    this.sorular = [];
    this.cevaplar = {};
    this.mevcutIndex = 0;
    this.gonderildi = false;
  }

  baslat() {
    super.baslat();
    const kaynak = this.veri?.testler || this.veri?.bilgiYarismasi || [];
    if (!kaynak.length) {
      this.konteyner.innerHTML = '<p style="text-align:center;color:var(--text-secondary);padding:3rem;">Bu ünite için test sorusu bulunmuyor.</p>';
      return;
    }
    this.sorular = HikmetGameEngine.karistir(kaynak).slice(0, 20);
    this.render();
  }

  render() {
    this.konteyner.innerHTML = `
      <div class="test-game game-area" style="max-width:700px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1.5rem;">
          <div>
            <h3 style="font-size:1.25rem; font-weight:700;">📝 Test</h3>
            <p style="color:var(--text-secondary); font-size:.85rem;">${this.sorular.length} soru · Tümünü yanıtla</p>
          </div>
          <div style="display:flex; gap:.75rem; align-items:center;">
            <span style="color:var(--text-secondary); font-size:.85rem;" id="cevaplanan-sayac">0 / ${this.sorular.length} yanıtlandı</span>
            <div class="timer-display" id="game-timer" style="font-size:1rem;">0:00</div>
          </div>
        </div>

        <div class="test-nav" id="test-nav">
          ${this.sorular.map((_, i) => `
            <div class="test-nav-dot" id="nav-${i}" onclick="window._test.gitSoru(${i})">${i + 1}</div>
          `).join('')}
        </div>

        <div id="test-sorular">
          ${this.sorular.map((soru, i) => this._soruHTML(soru, i)).join('')}
        </div>

        <div style="display:flex; gap:1rem; justify-content:center; margin-top:2rem;">
          <button class="btn btn-ghost" onclick="history.back()">İptal</button>
          <button class="btn btn-primary btn-lg" onclick="window._test.gonder()" id="gonder-btn">
            Testi Gönder →
          </button>
        </div>
      </div>
    `;

    window._test = this;
    this.timerBaslat(0, false);
    this._sayfaToTop();
  }

  _soruHTML(soru, index) {
    const etiketler = ['A', 'B', 'C', 'D', 'E'];
    return `
      <div class="test-question" id="test-soru-${index}">
        <div class="test-question-header">
          <span class="test-q-number">${index + 1}.</span>
          <span class="test-q-text">${soru.soru}</span>
        </div>
        <div class="test-options">
          ${soru.secenekler.map((secenek, si) => `
            <button class="option-card test-option" data-soru="${index}" data-secim="${si}"
                    onclick="window._test.cevapla(${index}, ${si})">
              <span class="option-label">${etiketler[si]}</span>
              <span>${secenek}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
  }

  cevapla(soruIndex, secimIndex) {
    if (this.gonderildi) return;

    const eskiCevap = this.cevaplar[soruIndex];
    this.cevaplar[soruIndex] = secimIndex;

    // Butonları güncelle
    const soruEl = document.getElementById(`test-soru-${soruIndex}`);
    soruEl?.querySelectorAll('.test-option').forEach(btn => {
      const btnSecim = parseInt(btn.getAttribute('data-secim'));
      btn.classList.toggle('selected', btnSecim === secimIndex);
    });

    // Nav dot güncelle
    const navDot = document.getElementById(`nav-${soruIndex}`);
    if (navDot) navDot.classList.add('answered');

    // Sayaç güncelle
    const cevaplananEl = document.getElementById('cevaplanan-sayac');
    if (cevaplananEl) {
      cevaplananEl.textContent = `${Object.keys(this.cevaplar).length} / ${this.sorular.length} yanıtlandı`;
    }
  }

  gitSoru(index) {
    const soruEl = document.getElementById(`test-soru-${index}`);
    soruEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  gonder() {
    const cevaplanan = Object.keys(this.cevaplar).length;
    if (cevaplanan < this.sorular.length) {
      const kalan = this.sorular.length - cevaplanan;
      HikmetNav.toast(`Henüz ${kalan} soru yanıtlanmadı!`, 'warning');
      return;
    }

    this.gonderildi = true;
    this._timerDurdur();
    this._sonuclariGoster();
  }

  _sonuclariGoster() {
    let dogru = 0;
    let yanlis = 0;

    this.sorular.forEach((soru, i) => {
      const secim = this.cevaplar[i];
      const dogru_mu = secim === soru.dogru;
      if (dogru_mu) dogru++; else yanlis++;

      const soruEl = document.getElementById(`test-soru-${i}`);
      if (!soruEl) return;

      soruEl.querySelectorAll('.test-option').forEach(btn => {
        const btnSecim = parseInt(btn.getAttribute('data-secim'));
        btn.disabled = true;

        if (btnSecim === soru.dogru) {
          btn.classList.add('correct');
        } else if (btnSecim === secim && !dogru_mu) {
          btn.classList.add('wrong');
        }
      });

      // Nav dot
      const navDot = document.getElementById(`nav-${i}`);
      if (navDot) {
        navDot.classList.remove('answered');
        navDot.classList.add(dogru_mu ? 'correct' : 'wrong');
      }
    });

    const skor = Math.round((dogru / this.sorular.length) * 100);

    // Puan hesapla
    let puan = window.HIKMET_CONFIG.puanlar.test_tamamlama_base;
    if (skor >= 90) puan += window.HIKMET_CONFIG.puanlar.test_bonus_90;
    else if (skor >= 75) puan += window.HIKMET_CONFIG.puanlar.test_bonus_75;
    else if (skor >= 50) puan += window.HIKMET_CONFIG.puanlar.test_bonus_50;

    this.puan = puan;
    this._puanGuncelle();

    // Skoru kaydet
    this.bitir({ skor, dogru, yanlis, puan });

    // Gönder butonu yerine sonuç göster
    const gonderBtn = document.getElementById('gonder-btn');
    if (gonderBtn) {
      gonderBtn.parentElement.innerHTML = `
        <div style="text-align:center; padding:2rem; background:var(--bg-card); border-radius:var(--border-radius-xl); border:1px solid var(--border-color); width:100%;">
          <div style="font-size:3rem; margin-bottom:1rem;">${skor >= 80 ? '🏆' : skor >= 50 ? '👍' : '📚'}</div>
          <h3 style="font-size:1.75rem; margin-bottom:.5rem;">${skor}%</h3>
          <p style="color:var(--text-secondary); margin-bottom:1rem;">${dogru} doğru · ${yanlis} yanlış · +${puan} puan</p>
          <div style="display:flex; gap:1rem; justify-content:center;">
            <button class="btn btn-ghost" onclick="history.back()">‹ Geri</button>
            <button class="btn btn-primary" onclick="location.reload()">🔄 Tekrar</button>
          </div>
        </div>
      `;
    }

    // Mükemmel
    if (skor === 100) HikmetGamification._konfettiBaslat();

    HikmetGamification.uiGuncelle();
    this._sayfaToTop();
  }

  _sayfaToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};
