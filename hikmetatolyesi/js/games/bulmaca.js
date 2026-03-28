/* ============================================================
   HİKMET ATÖLYESİ - Kelime Bulmaca
   ============================================================ */

window.BulmacaOyunu = class extends HikmetGameEngine {
  constructor(params) {
    super(params);
    this.kelimeler = [];
    this.grid = [];
    this.gridBoyut = 12;
    this.bulunanKelimeler = new Set();
    this.seciliHucreler = [];
    this.basliyor = false;
    this.yerlesimler = [];
  }

  baslat() {
    super.baslat();
    const kaynak = this.veri?.bulmaca?.kelimeler || [];
    if (!kaynak.length) {
      this.konteyner.innerHTML = '<p style="text-align:center;color:var(--text-secondary);padding:3rem;">Bu ünite için bulmaca bulunmuyor.</p>';
      return;
    }
    this.kelimeler = kaynak.slice(0, 10).map(k => ({
      ...k,
      kelime: k.kelime.toUpperCase().replace(/İ/g, 'I').replace(/Ğ/g, 'G').replace(/Ş/g, 'S').replace(/Ç/g, 'C').replace(/Ö/g, 'O').replace(/Ü/g, 'U'),
    }));
    this._gridOlustur();
    this.render();
  }

  _gridOlustur() {
    const boyut = this.gridBoyut;
    this.grid = Array.from({ length: boyut }, () => Array(boyut).fill(''));
    this.yerlesimler = [];

    const yonler = [
      [0, 1], [1, 0], [0, -1], [-1, 0],
      [1, 1], [1, -1], [-1, 1], [-1, -1]
    ];

    for (const item of this.kelimeler) {
      const kelime = item.kelime;
      let yerlestirildi = false;

      for (let deneme = 0; deneme < 100 && !yerlestirildi; deneme++) {
        const yon = yonler[Math.floor(Math.random() * yonler.length)];
        const satirBaslangic = Math.floor(Math.random() * boyut);
        const sutunBaslangic = Math.floor(Math.random() * boyut);

        const satirBitis = satirBaslangic + yon[0] * (kelime.length - 1);
        const sutunBitis = sutunBaslangic + yon[1] * (kelime.length - 1);

        if (satirBitis < 0 || satirBitis >= boyut || sutunBitis < 0 || sutunBitis >= boyut) continue;

        // Çakışma kontrolü
        let tamam = true;
        for (let i = 0; i < kelime.length; i++) {
          const s = satirBaslangic + yon[0] * i;
          const k = sutunBaslangic + yon[1] * i;
          if (this.grid[s][k] !== '' && this.grid[s][k] !== kelime[i]) {
            tamam = false;
            break;
          }
        }

        if (tamam) {
          const hcreler = [];
          for (let i = 0; i < kelime.length; i++) {
            const s = satirBaslangic + yon[0] * i;
            const k = sutunBaslangic + yon[1] * i;
            this.grid[s][k] = kelime[i];
            hcreler.push(`${s}-${k}`);
          }
          this.yerlesimler.push({ kelime: item.kelime, hcreler, ipucu: item.ipucu });
          yerlestirildi = true;
        }
      }
    }

    // Boş hücreleri rastgele harfle doldur
    const harfler = 'ABCDEFGHIJKLMNOPRSTUVYZ';
    for (let s = 0; s < boyut; s++) {
      for (let k = 0; k < boyut; k++) {
        if (this.grid[s][k] === '') {
          this.grid[s][k] = harfler[Math.floor(Math.random() * harfler.length)];
        }
      }
    }
  }

  render() {
    const bulunan = this.bulunanKelimeler.size;

    this.konteyner.innerHTML = `
      <div class="puzzle-game">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:1rem;">
          <span style="color:var(--text-secondary);">🔍 <span id="bulunan-sayac">${bulunan}</span> / ${this.kelimeler.length} kelime bulundu</span>
          <div style="display:flex; gap:.75rem; align-items:center;">
            <div class="game-stat-chip"><span class="chip-icon">⭐</span><span class="chip-value score-text" id="game-puan">0</span></div>
            <div class="timer-display" id="game-timer">0:00</div>
          </div>
        </div>

        <div class="puzzle-layout" style="display:flex; gap:2rem; flex-wrap:wrap; justify-content:center;">
          <div>
            <div class="word-grid" id="word-grid"
                 onmousedown="window._bulmaca.secBasla(event)"
                 onmousemove="window._bulmaca.secDevam(event)"
                 onmouseup="window._bulmaca.secBitir(event)"
                 ontouchstart="window._bulmaca.touchBasla(event)"
                 ontouchmove="window._bulmaca.touchDevam(event)"
                 ontouchend="window._bulmaca.touchBitir(event)">
              ${this.grid.map((satir, s) => `
                <div class="word-grid-row">
                  ${satir.map((harf, k) => `
                    <div class="letter-cell" data-satir="${s}" data-sutun="${k}">${harf}</div>
                  `).join('')}
                </div>
              `).join('')}
            </div>
          </div>

          <div class="puzzle-sidebar">
            <div class="puzzle-sidebar-title">Kelimeler</div>
            <div class="word-list" id="kelime-listesi">
              ${this.yerlesimler.map(y => `
                <div class="word-chip ${this.bulunanKelimeler.has(y.kelime) ? 'found' : ''}"
                     id="chip-${y.kelime}" title="${y.ipucu}">
                  ${y.kelime}
                </div>
              `).join('')}
            </div>
            <div style="margin-top:1rem; font-size:.75rem; color:var(--text-tertiary);">
              İpucu için kelimeye tıkla
            </div>
          </div>
        </div>
      </div>
    `;

    window._bulmaca = this;
    this.timerBaslat(0, false);

    // İpucu tıklaması
    document.querySelectorAll('.word-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        const kelime = this.yerlesimler.find(y => chip.id === `chip-${y.kelime}`);
        if (kelime) HikmetNav.toast(`${kelime.kelime}: ${kelime.ipucu}`, 'info');
      });
    });
  }

  secBasla(e) {
    const hucre = e.target.closest('.letter-cell');
    if (!hucre) return;
    this.basliyor = true;
    this.seciliHucreler = [hucre];
    hucre.classList.add('selecting');
    e.preventDefault();
  }

  secDevam(e) {
    if (!this.basliyor) return;
    const hucre = e.target.closest('.letter-cell');
    if (!hucre) return;

    // Önceki selecting temizle
    document.querySelectorAll('.letter-cell.selecting').forEach(el => {
      if (!this.bulunanKelimeler.has(el.dataset.kelime)) {
        el.classList.remove('selecting');
      }
    });

    const baslangic = this.seciliHucreler[0];
    if (!baslangic) return;

    const bs = parseInt(baslangic.dataset.satir);
    const bk = parseInt(baslangic.dataset.sutun);
    const hs = parseInt(hucre.dataset.satir);
    const hk = parseInt(hucre.dataset.sutun);

    const hcreler = this._dogruSel(bs, bk, hs, hk);
    this.seciliHucreler = hcreler;
    hcreler.forEach(h => h.classList.add('selecting'));
  }

  secBitir(e) {
    if (!this.basliyor) return;
    this.basliyor = false;

    const seciliMetin = this.seciliHucreler
      .map(h => h.textContent.trim())
      .join('');

    this._kelimeKontrol(seciliMetin, this.seciliHucreler.map(h => `${h.dataset.satir}-${h.dataset.sutun}`));

    document.querySelectorAll('.letter-cell.selecting').forEach(el => el.classList.remove('selecting'));
    this.seciliHucreler = [];
  }

  touchBasla(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const hucre = document.elementFromPoint(touch.clientX, touch.clientY)?.closest('.letter-cell');
    if (!hucre) return;
    this.basliyor = true;
    this.seciliHucreler = [hucre];
    hucre.classList.add('selecting');
  }

  touchDevam(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const hucre = document.elementFromPoint(touch.clientX, touch.clientY)?.closest('.letter-cell');
    if (!hucre) return;
    this.secDevam({ target: hucre });
  }

  touchBitir(e) {
    e.preventDefault();
    this.secBitir(e);
  }

  _dogruSel(bs, bk, hs, hk) {
    const ds = hs - bs;
    const dk = hk - bk;
    const boyut = this.gridBoyut;
    const hcreler = [];

    // Yatay, dikey ya da çapraz
    const abs_ds = Math.abs(ds);
    const abs_dk = Math.abs(dk);

    let yon_s = 0, yon_k = 0;
    if (abs_ds === 0 && abs_dk === 0) {
      const baslangicEl = document.querySelector(`[data-satir="${bs}"][data-sutun="${bk}"]`);
      return baslangicEl ? [baslangicEl] : [];
    } else if (abs_ds === 0) {
      yon_k = dk > 0 ? 1 : -1;
    } else if (abs_dk === 0) {
      yon_s = ds > 0 ? 1 : -1;
    } else if (abs_ds === abs_dk) {
      yon_s = ds > 0 ? 1 : -1;
      yon_k = dk > 0 ? 1 : -1;
    } else {
      // En uzun eksen
      if (abs_ds > abs_dk) { yon_s = ds > 0 ? 1 : -1; }
      else { yon_k = dk > 0 ? 1 : -1; }
    }

    const uzunluk = Math.max(abs_ds, abs_dk);
    for (let i = 0; i <= uzunluk; i++) {
      const s = bs + yon_s * i;
      const k = bk + yon_k * i;
      if (s >= 0 && s < boyut && k >= 0 && k < boyut) {
        const hcre = document.querySelector(`[data-satir="${s}"][data-sutun="${k}"]`);
        if (hcre) hcreler.push(hcre);
      }
    }

    return hcreler;
  }

  _kelimeKontrol(metin, hcreler) {
    for (const yer of this.yerlesimler) {
      if (this.bulunanKelimeler.has(yer.kelime)) continue;

      if (metin === yer.kelime || metin === [...yer.kelime].reverse().join('')) {
        if (JSON.stringify([...hcreler].sort()) === JSON.stringify([...yer.hcreler].sort())) {
          // Bulundu!
          this.bulunanKelimeler.add(yer.kelime);

          hcreler.forEach(h => {
            const hucreEl = document.querySelector(`[data-satir="${h.split('-')[0]}"][data-sutun="${h.split('-')[1]}"]`);
            hucreEl?.classList.add('found');
          });

          // Chip güncelle
          const chip = document.getElementById(`chip-${yer.kelime}`);
          chip?.classList.add('found');

          // Puan
          this.puanEkle(window.HIKMET_CONFIG.puanlar.bulmaca_kelime_bul);
          document.getElementById('bulunan-sayac').textContent = this.bulunanKelimeler.size;

          HikmetNav.toast(`✓ "${yer.kelime}" bulundu!`, 'success', 2000);

          if (this.bulunanKelimeler.size === this.yerlesimler.length) {
            setTimeout(() => this._bitir(), 800);
          }
          return;
        }
      }
    }
  }

  _bitir() {
    const pct = this.bulunanKelimeler.size / this.yerlesimler.length;
    if (pct === 1) {
      this.puanEkle(window.HIKMET_CONFIG.puanlar.bulmaca_tamamlama_bonus);
    }

    const skor = Math.round(pct * 100);
    this.bitir({
      skor,
      dogru: this.bulunanKelimeler.size,
      yanlis: this.yerlesimler.length - this.bulunanKelimeler.size,
      tamamlandi: pct === 1,
    });
    this.sonucGoster({ skor });
  }
};
