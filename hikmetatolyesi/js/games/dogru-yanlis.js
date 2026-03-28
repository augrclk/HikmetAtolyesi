/* ============================================================
   HİKMET ATÖLYESİ - Doğru / Yanlış Oyunu
   ============================================================ */

window.DogruYanlisOyunu = class extends HikmetGameEngine {
  constructor(params) {
    super(params);
    this.sorular = [];
    this.mevcutIndex = 0;
    this.dogru = 0;
    this.yanlis = 0;
    this.cevapVerildi = false;
  }

  baslat() {
    super.baslat();
    const kaynak = this.veri?.dogruYanlis || [];
    if (!kaynak.length) {
      this.konteyner.innerHTML = '<p style="text-align:center;color:var(--text-secondary);padding:3rem;">Bu ünite için D/Y sorusu bulunmuyor.</p>';
      return;
    }
    this.sorular = HikmetGameEngine.karistir(kaynak);
    this.mevcutIndex = 0;
    this.render();
  }

  render() {
    this.konteyner.innerHTML = `
      <div class="true-false-game game-area">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
          <span style="color:var(--text-secondary); font-size:.9rem;" id="soru-sayac">Soru 1 / ${this.sorular.length}</span>
          <div style="display:flex; gap:.75rem; align-items:center;">
            <span style="color:var(--color-success);">✓ <span id="dogru-sayi">0</span></span>
            <span style="color:var(--color-error);">✗ <span id="yanlis-sayi">0</span></span>
            <span class="timer-display" id="game-timer">20</span>
          </div>
        </div>

        <div class="quiz-progress-row" id="ilerleme-row">
          ${this.sorular.map((_, i) => `<div class="quiz-progress-dot" id="dot-${i}"></div>`).join('')}
        </div>

        <div class="game-question" id="soru-kutusu">
          <div class="game-question-number" id="soru-no">Soru 1 / ${this.sorular.length}</div>
          <div class="game-question-text" id="soru-metni">${this._soruMetni(0)}</div>
        </div>

        <div class="tf-buttons" id="tf-butonlar">
          ${this._butonHTML()}
        </div>

        <div id="aciklama-kutusu" style="display:none;"></div>
      </div>
    `;

    window._dyOyunu = this;
    this.timerBaslat(window.HIKMET_CONFIG.DOGRUYANLISMAX_SURE, true, () => this._zamanDoldu());
  }

  _soruMetni(i) {
    const soru = this.sorular[i];
    return soru?.ifade || '';
  }

  _butonHTML() {
    return `
      <button class="tf-btn tf-btn-true" onclick="window._dyOyunu.cevapla(true)">
        <span class="tf-btn-emoji">✅</span>
        DOĞRU
      </button>
      <button class="tf-btn tf-btn-false" onclick="window._dyOyunu.cevapla(false)">
        <span class="tf-btn-emoji">❌</span>
        YANLIŞ
      </button>
    `;
  }

  cevapla(secim) {
    if (this.cevapVerildi) return;
    this.cevapVerildi = true;
    this._timerDurdur();

    const soru = this.sorular[this.mevcutIndex];
    const dogru = soru.dogru === secim;

    const butonlar = document.querySelectorAll('.tf-btn');
    butonlar.forEach(btn => btn.disabled = true);

    const soruKutusu = document.getElementById('soru-kutusu');

    if (dogru) {
      this.dogru++;
      const puan = window.HIKMET_CONFIG.puanlar.dogruYanlis_dogru;
      this.puanEkle(puan, soruKutusu);
      HikmetAnimations.dogru(soruKutusu);
      document.querySelector('#dot-' + this.mevcutIndex)?.classList.add('correct');
    } else {
      this.yanlis++;
      HikmetAnimations.yanlis(soruKutusu);
      document.querySelector('#dot-' + this.mevcutIndex)?.classList.add('wrong');
    }

    // Doğru butonu vurgula
    const dogruBtn = document.querySelector(soru.dogru ? '.tf-btn-true' : '.tf-btn-false');
    if (dogruBtn) dogruBtn.style.opacity = '1';

    // İstatistik güncelle
    document.getElementById('dogru-sayi').textContent = this.dogru;
    document.getElementById('yanlis-sayi').textContent = this.yanlis;

    // Açıklama
    if (soru.aciklama) {
      const aciklamaKutusu = document.getElementById('aciklama-kutusu');
      aciklamaKutusu.style.display = 'block';
      aciklamaKutusu.className = `tf-explanation ${dogru ? 'correct-exp' : 'wrong-exp'}`;
      aciklamaKutusu.textContent = `${dogru ? '✓' : '✗'} ${soru.aciklama}`;
    }

    // Sonraki soru
    setTimeout(() => this._sonraki(), 1800);
  }

  _zamanDoldu() {
    if (this.cevapVerildi) return;
    this.cevapVerildi = true;
    this.yanlis++;
    document.getElementById('yanlis-sayi').textContent = this.yanlis;
    document.querySelector('#dot-' + this.mevcutIndex)?.classList.add('wrong');
    setTimeout(() => this._sonraki(), 1000);
  }

  _sonraki() {
    if (this.mevcutIndex < this.sorular.length - 1) {
      this.mevcutIndex++;
      this.cevapVerildi = false;

      // Soru güncelle
      document.getElementById('soru-metni').textContent = this._soruMetni(this.mevcutIndex);
      document.getElementById('soru-sayac').textContent = `Soru ${this.mevcutIndex + 1} / ${this.sorular.length}`;
      document.getElementById('soru-no').textContent = `Soru ${this.mevcutIndex + 1} / ${this.sorular.length}`;

      // Butonları sıfırla
      const butonKonteyner = document.getElementById('tf-butonlar');
      butonKonteyner.innerHTML = this._butonHTML();

      // Soru kutusunu sıfırla
      const soruKutusu = document.getElementById('soru-kutusu');
      soruKutusu.classList.remove('animate-correct', 'animate-wrong');
      soruKutusu.style.background = '';
      soruKutusu.style.borderColor = '';

      // Açıklamayı gizle
      const aciklama = document.getElementById('aciklama-kutusu');
      aciklama.style.display = 'none';

      // Timer yeniden başlat
      document.getElementById('game-timer').textContent = window.HIKMET_CONFIG.DOGRUYANLISMAX_SURE;
      document.getElementById('game-timer').classList.remove('warning', 'danger');
      this.timerBaslat(window.HIKMET_CONFIG.DOGRUYANLISMAX_SURE, true, () => this._zamanDoldu());
    } else {
      this._bitir();
    }
  }

  _bitir() {
    const tamBonus = this.yanlis === 0 ? window.HIKMET_CONFIG.puanlar.dogruYanlis_tam_bonus : 0;
    if (tamBonus > 0) this.puanEkle(tamBonus);

    const skor = Math.round((this.dogru / this.sorular.length) * 100);

    this.bitir({ skor, dogru: this.dogru, yanlis: this.yanlis });
    this.sonucGoster({ skor, dogru: this.dogru, yanlis: this.yanlis });
  }
};
