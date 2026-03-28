/* ============================================================
   HİKMET ATÖLYESİ - Bilgi Yarışması (Quiz)
   ============================================================ */

window.BilgiYarismasi = class extends HikmetGameEngine {
  constructor(params) {
    super(params);
    this.sorular = [];
    this.mevcutIndex = 0;
    this.dogru = 0;
    this.yanlis = 0;
    this.cevapVerildi = false;
    this.soruBaslangicZamani = null;
  }

  baslat() {
    super.baslat();
    const kaynak = this.veri?.bilgiYarismasi || [];
    if (!kaynak.length) {
      this.konteyner.innerHTML = '<p style="text-align:center;color:var(--text-secondary);padding:3rem;">Bu ünite için soru bulunmuyor.</p>';
      return;
    }
    this.sorular = HikmetGameEngine.karistir(kaynak);
    this.mevcutIndex = 0;
    this.render();
  }

  render() {
    this.konteyner.innerHTML = `
      <div class="quiz-game game-area">
        <div class="quiz-progress-row" id="ilerleme-row">
          ${this.sorular.map((_, i) => `<div class="quiz-progress-dot" id="dot-${i}"></div>`).join('')}
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
          <span style="color:var(--text-secondary); font-size:.9rem;" id="soru-sayac">1 / ${this.sorular.length}</span>
          <div style="display:flex; gap:.75rem; align-items:center;">
            <span style="color:var(--color-success);">✓ <span id="dogru-sayi">0</span></span>
            <span style="color:var(--color-error);">✗ <span id="yanlis-sayi">0</span></span>
            <div class="timer-display" id="game-timer">${window.HIKMET_CONFIG.QUIZ_SURE}</div>
          </div>
        </div>

        <div class="game-question" id="soru-kutusu">
          <div class="game-question-text" id="soru-metni"></div>
        </div>

        <div class="quiz-options" id="secenekler-konteyner"></div>
        <div class="quiz-explanation" id="aciklama-kutusu"></div>
      </div>
    `;

    window._quizOyunu = this;
    this._soruRender();
  }

  _soruRender() {
    const soru = this.sorular[this.mevcutIndex];
    this.cevapVerildi = false;
    this.soruBaslangicZamani = Date.now();

    document.getElementById('soru-sayac').textContent = `${this.mevcutIndex + 1} / ${this.sorular.length}`;
    document.getElementById('soru-metni').innerHTML = soru.soru;
    document.getElementById('aciklama-kutusu').className = 'quiz-explanation';
    document.getElementById('aciklama-kutusu').style.display = 'none';

    // Dot
    const dotEl = document.getElementById(`dot-${this.mevcutIndex}`);
    if (dotEl) dotEl.classList.add('current');

    // Seçenekler
    const seceneklerEl = document.getElementById('secenekler-konteyner');
    const etiketler = ['A', 'B', 'C', 'D', 'E'];
    const karisik = HikmetGameEngine.karistir(
      soru.secenekler.map((s, i) => ({ metin: s, orijinalIndex: i }))
    );

    seceneklerEl.innerHTML = karisik.map((s, i) => `
      <button class="option-card quiz-option" onclick="window._quizOyunu.cevapla(${s.orijinalIndex})">
        <span class="option-label">${etiketler[i]}</span>
        <span>${s.metin}</span>
      </button>
    `).join('');

    // Timer
    this._timerDurdur();
    document.getElementById('game-timer').textContent = window.HIKMET_CONFIG.QUIZ_SURE;
    document.getElementById('game-timer').classList.remove('warning', 'danger');
    this.timerBaslat(window.HIKMET_CONFIG.QUIZ_SURE, true, () => this._zamanDoldu());
  }

  cevapla(secimIndex) {
    if (this.cevapVerildi) return;
    this.cevapVerildi = true;
    this._timerDurdur();

    const soru = this.sorular[this.mevcutIndex];
    const dogru = secimIndex === soru.dogru;
    const gecenSure = (Date.now() - this.soruBaslangicZamani) / 1000;

    // Butonları işaretle
    const butonlar = document.querySelectorAll('.quiz-option');
    butonlar.forEach(btn => {
      btn.disabled = true;
      const i = parseInt(btn.getAttribute('onclick').match(/\d+/)[0]);
      if (i === soru.dogru) btn.classList.add('correct');
      else if (i === secimIndex && !dogru) btn.classList.add('wrong');
    });

    // Dot güncelle
    const dotEl = document.getElementById(`dot-${this.mevcutIndex}`);
    if (dotEl) {
      dotEl.classList.remove('current');
      dotEl.classList.add(dogru ? 'correct' : 'wrong');
    }

    if (dogru) {
      this.dogru++;
      let puan = window.HIKMET_CONFIG.puanlar.bilgiYarismasi_dogru;
      // Hızlı cevap bonusu
      if (gecenSure <= 5) {
        puan += window.HIKMET_CONFIG.puanlar.bilgiYarismasi_hizli_bonus;
        HikmetStorage.istatistikGuncelle({ hizliCevap: 1 });
      }
      this.puanEkle(puan, butonlar[0]);
    } else {
      this.yanlis++;
    }

    document.getElementById('dogru-sayi').textContent = this.dogru;
    document.getElementById('yanlis-sayi').textContent = this.yanlis;

    // Açıklama
    if (soru.aciklama) {
      const aciklamaEl = document.getElementById('aciklama-kutusu');
      aciklamaEl.style.display = 'block';
      aciklamaEl.className = `quiz-explanation visible ${dogru ? 'correct' : 'wrong'}`;
      aciklamaEl.innerHTML = `${dogru ? '✅' : '❌'} ${soru.aciklama}`;
    }

    setTimeout(() => this._sonraki(), 2000);
  }

  _zamanDoldu() {
    if (this.cevapVerildi) return;
    this.cevapVerildi = true;

    this.yanlis++;
    document.getElementById('yanlis-sayi').textContent = this.yanlis;

    // Doğru cevabı göster
    const soru = this.sorular[this.mevcutIndex];
    const butonlar = document.querySelectorAll('.quiz-option');
    butonlar.forEach(btn => {
      btn.disabled = true;
      const i = parseInt(btn.getAttribute('onclick').match(/\d+/)[0]);
      if (i === soru.dogru) btn.classList.add('correct');
    });

    const dotEl = document.getElementById(`dot-${this.mevcutIndex}`);
    if (dotEl) { dotEl.classList.remove('current'); dotEl.classList.add('wrong'); }

    setTimeout(() => this._sonraki(), 1500);
  }

  _sonraki() {
    if (this.mevcutIndex < this.sorular.length - 1) {
      this.mevcutIndex++;
      this._soruRender();
    } else {
      this._bitir();
    }
  }

  _bitir() {
    const tamBonus = this.yanlis === 0 && this.dogru > 0
      ? window.HIKMET_CONFIG.puanlar.bilgiYarismasi_tam_bonus : 0;
    if (tamBonus > 0) this.puanEkle(tamBonus);

    const skor = Math.round((this.dogru / this.sorular.length) * 100);
    this.bitir({ skor, dogru: this.dogru, yanlis: this.yanlis });
    this.sonucGoster({ skor, dogru: this.dogru, yanlis: this.yanlis });
  }
};
