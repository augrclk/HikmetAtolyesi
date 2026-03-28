/* ============================================================
   HİKMET ATÖLYESİ - Bilgi Kartları Oyunu (3D Flip)
   ============================================================ */

window.BilgiKartlariOyunu = class extends HikmetGameEngine {
  constructor(params) {
    super(params);
    this.kartlar = [];
    this.mevcutIndex = 0;
    this.gorulmuKartlar = new Set();
  }

  baslat() {
    super.baslat();
    const kaynak = this.veri?.bilgiKartlari || [];
    if (!kaynak.length) {
      this.konteyner.innerHTML = '<p style="text-align:center;color:var(--text-secondary);padding:3rem;">Bu ünite için bilgi kartı bulunmuyor.</p>';
      return;
    }
    this.kartlar = HikmetGameEngine.karistir(kaynak);
    this.mevcutIndex = 0;
    this.render();
  }

  render() {
    this.konteyner.innerHTML = `
      <div class="flashcard-game">
        <div class="flashcard-deck-info">
          <div class="deck-info-item">
            <span class="deck-info-number" id="kart-sayac">1 / ${this.kartlar.length}</span>
            <span class="deck-info-label">Kart</span>
          </div>
          <div class="deck-info-item">
            <span class="deck-info-number" id="gorulmuSayi">0</span>
            <span class="deck-info-label">Görüldü</span>
          </div>
          <div class="deck-info-item">
            <span class="deck-info-number score-text" id="game-puan">${this.puan}</span>
            <span class="deck-info-label">Puan</span>
          </div>
        </div>

        <div class="flashcard-container" id="kart-konteyner" onclick="window._bilgiKartOyunu.kartCevir()">
          ${this._kartHTML(0)}
        </div>

        <p style="text-align:center; color:var(--text-tertiary); font-size:.85rem; margin-top:.5rem;">Kartı çevirmek için tıkla</p>

        <div class="flashcard-dot-nav" id="dot-nav" style="justify-content:center;"></div>

        <div class="flashcard-nav">
          <button class="btn btn-ghost" id="onceki-btn" onclick="window._bilgiKartOyunu.onceki()">‹ Önceki</button>
          <button class="btn btn-primary" id="sonraki-btn" onclick="window._bilgiKartOyunu.sonraki()">Sonraki ›</button>
        </div>
      </div>
    `;

    window._bilgiKartOyunu = this;
    this._dotNavGuncelle();
    this._butonGuncelle();
    this.timerBaslat(0, false);
  }

  _kartHTML(index) {
    const kart = this.kartlar[index];
    const isArapca = kart.rtl || this.kitap === 'arapca';

    return `
      <div class="flashcard" id="flashcard">
        <div class="flashcard-face flashcard-face-front">
          <div class="card-term ${isArapca ? 'arabic-text' : ''}">${kart.on}</div>
          <span class="flashcard-hint">ön yüz</span>
        </div>
        <div class="flashcard-face flashcard-face-back">
          <div class="card-definition ${isArapca ? 'arabic-text' : ''}">${kart.arka}</div>
          <span class="flashcard-hint">arka yüz • geri çevirmek için tıkla</span>
        </div>
      </div>
    `;
  }

  kartCevir() {
    const kart = document.getElementById('flashcard');
    if (!kart) return;
    kart.classList.toggle('flipped');

    // Kartı görüldü olarak işaretle
    if (!this.gorulmuKartlar.has(this.mevcutIndex)) {
      this.gorulmuKartlar.add(this.mevcutIndex);
      const gorulmuEl = document.getElementById('gorulmuSayi');
      if (gorulmuEl) gorulmuEl.textContent = this.gorulmuKartlar.size;
      this._dotNavGuncelle();

      // Her kart için küçük puan
      this.puanEkle(window.HIKMET_CONFIG.puanlar.bilgiKartlari_kart_basi);
    }
  }

  sonraki() {
    if (this.mevcutIndex < this.kartlar.length - 1) {
      this.mevcutIndex++;
      this._kartGuncelle();
    } else {
      this._deste_tamamlandi();
    }
  }

  onceki() {
    if (this.mevcutIndex > 0) {
      this.mevcutIndex--;
      this._kartGuncelle();
    }
  }

  _kartGuncelle() {
    const konteyner = document.getElementById('kart-konteyner');
    if (!konteyner) return;

    konteyner.innerHTML = this._kartHTML(this.mevcutIndex);
    document.getElementById('kart-sayac').textContent = `${this.mevcutIndex + 1} / ${this.kartlar.length}`;
    this._dotNavGuncelle();
    this._butonGuncelle();
  }

  _dotNavGuncelle() {
    const nav = document.getElementById('dot-nav');
    if (!nav) return;

    nav.innerHTML = this.kartlar.map((_, i) => {
      let cls = 'card-dot';
      if (i === this.mevcutIndex) cls += ' active';
      else if (this.gorulmuKartlar.has(i)) cls += ' seen';
      return `<div class="${cls}" onclick="window._bilgiKartOyunu.mevcutIndex=${i}; window._bilgiKartOyunu._kartGuncelle();"></div>`;
    }).join('');
  }

  _butonGuncelle() {
    const oncekiBtn = document.getElementById('onceki-btn');
    const sonrakiBtn = document.getElementById('sonraki-btn');
    if (oncekiBtn) oncekiBtn.disabled = this.mevcutIndex === 0;
    if (sonrakiBtn) {
      const sonMu = this.mevcutIndex === this.kartlar.length - 1;
      sonrakiBtn.textContent = sonMu ? '✓ Tamamla' : 'Sonraki ›';
    }
  }

  _deste_tamamlandi() {
    const tumGoruldu = this.gorulmuKartlar.size === this.kartlar.length;
    const puan = tumGoruldu ? window.HIKMET_CONFIG.puanlar.bilgiKartlari_goruntuleme : 0;

    if (puan > 0) this.puanEkle(puan);

    HikmetStorage.istatistikGuncelle({ toplamKartGoruntuleme: this.gorulmuKartlar.size });

    this.bitir({
      skor: tumGoruldu ? 100 : Math.round((this.gorulmuKartlar.size / this.kartlar.length) * 100),
      kartSayisi: this.gorulmuKartlar.size,
      tamamlandi: tumGoruldu,
    });

    this.sonucGoster({
      skor: tumGoruldu ? 100 : Math.round((this.gorulmuKartlar.size / this.kartlar.length) * 100),
    });
  }
};
