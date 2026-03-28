/* ============================================================
   HİKMET ATÖLYESİ - Eşleştirme Oyunu
   ============================================================ */

window.EslestirmeOyunu = class extends HikmetGameEngine {
  constructor(params) {
    super(params);
    this.ciftler = [];
    this.seciliSol = null;
    this.seciliSag = null;
    this.eslesmis = new Set();
    this.hataSayisi = 0;
    this.hatasiz = true;
  }

  baslat() {
    super.baslat();
    const kaynak = this.veri?.eslestirme || [];
    if (!kaynak.length) {
      this.konteyner.innerHTML = '<p style="text-align:center;color:var(--text-secondary);padding:3rem;">Bu ünite için eşleştirme bulunmuyor.</p>';
      return;
    }
    // Max 8 çift al
    this.ciftler = HikmetGameEngine.karistir(kaynak).slice(0, 8);
    this.render();
  }

  render() {
    const solListesi = HikmetGameEngine.karistir(this.ciftler.map((c, i) => ({ id: i, metin: c.terim })));
    const sagListesi = HikmetGameEngine.karistir(this.ciftler.map((c, i) => ({ id: i, metin: c.tanim })));

    this.konteyner.innerHTML = `
      <div class="match-game game-area">
        <div class="match-score-row">
          <span style="color:var(--text-secondary);">
            ✓ <span id="eslesme-sayi">0</span> / ${this.ciftler.length} eşleşme
          </span>
          <div class="game-stat-chip">
            <span class="chip-icon">⭐</span>
            <span class="chip-value score-text" id="game-puan">0</span>
          </div>
        </div>

        <div class="match-columns">
          <div>
            <div class="match-column-title">Terimler</div>
            <div id="sol-liste">
              ${solListesi.map(item => `
                <div class="match-item" data-id="${item.id}" data-taraf="sol"
                     onclick="window._eslestirme.sec(this)">
                  <div class="match-item-check">✓</div>
                  ${item.metin}
                </div>
              `).join('')}
            </div>
          </div>
          <div>
            <div class="match-column-title">Tanımlar</div>
            <div id="sag-liste">
              ${sagListesi.map(item => `
                <div class="match-item" data-id="${item.id}" data-taraf="sag"
                     onclick="window._eslestirme.sec(this)">
                  <div class="match-item-check">✓</div>
                  ${item.metin}
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    window._eslestirme = this;
    this.timerBaslat(0, false);
  }

  sec(el) {
    const id = parseInt(el.getAttribute('data-id'));
    const taraf = el.getAttribute('data-taraf');

    if (el.classList.contains('matched')) return;

    if (taraf === 'sol') {
      // Sol seçim
      if (this.seciliSol) this.seciliSol.classList.remove('selected');
      this.seciliSol = el;
      el.classList.add('selected');
    } else {
      // Sağ seçim
      if (this.seciliSag) this.seciliSag.classList.remove('selected');
      this.seciliSag = el;
      el.classList.add('selected');
    }

    // İkisi de seçiliyse kontrol et
    if (this.seciliSol && this.seciliSag) {
      this._kontrol();
    }
  }

  _kontrol() {
    const solId = parseInt(this.seciliSol.getAttribute('data-id'));
    const sagId = parseInt(this.seciliSag.getAttribute('data-id'));
    const eslesme = solId === sagId;

    if (eslesme) {
      // Doğru eşleşme
      this.eslesmis.add(solId);
      this.seciliSol.classList.remove('selected');
      this.seciliSag.classList.remove('selected');
      this.seciliSol.classList.add('matched');
      this.seciliSag.classList.add('matched');
      this.seciliSol.style.setProperty('--match-color', this._renk(solId));
      this.seciliSag.style.setProperty('--match-color', this._renk(solId));
      this.seciliSol.style.borderColor = this._renk(solId);
      this.seciliSag.style.borderColor = this._renk(solId);

      const puan = window.HIKMET_CONFIG.puanlar.eslestirme_dogru;
      this.puanEkle(puan, this.seciliSol);

      document.getElementById('eslesme-sayi').textContent = this.eslesmis.size;

      this.seciliSol = null;
      this.seciliSag = null;

      // Hepsi eşleşti mi?
      if (this.eslesmis.size === this.ciftler.length) {
        setTimeout(() => this._bitir(), 600);
      }
    } else {
      // Yanlış eşleşme
      this.hataSayisi++;
      this.hatasiz = false;
      this.seciliSol.classList.add('wrong-match');
      this.seciliSag.classList.add('wrong-match');

      setTimeout(() => {
        this.seciliSol?.classList.remove('wrong-match', 'selected');
        this.seciliSag?.classList.remove('wrong-match', 'selected');
        this.seciliSol = null;
        this.seciliSag = null;
      }, 700);
    }
  }

  _renk(id) {
    const renkler = ['#0d9488', '#7c3aed', '#1d4ed8', '#dc2626', '#d97706', '#16a34a', '#0369a1', '#6b21a8'];
    return renkler[id % renkler.length];
  }

  _bitir() {
    const bonus = this.hatasiz ? window.HIKMET_CONFIG.puanlar.eslestirme_tamamlama_bonus : 0;
    if (bonus > 0) this.puanEkle(bonus);

    const skor = Math.round((this.eslesmis.size / this.ciftler.length) * 100);

    this.bitir({
      skor,
      dogru: this.eslesmis.size,
      yanlis: this.hataSayisi,
      hatasiz: this.hatasiz,
    });

    this.sonucGoster({ skor });
  }
};
