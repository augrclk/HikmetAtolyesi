/* ============================================================
   HİKMET ATÖLYESİ - Sıralama Oyunu (Drag & Drop)
   ============================================================ */

window.SiralamaOyunu = class extends HikmetGameEngine {
  constructor(params) {
    super(params);
    this.siralar = [];
    this.mevcutIndex = 0;
    this.dogru = 0;
    this.suruklenenEl = null;
  }

  baslat() {
    super.baslat();
    const kaynak = this.veri?.siralama || [];
    if (!kaynak.length) {
      this.konteyner.innerHTML = '<p style="text-align:center;color:var(--text-secondary);padding:3rem;">Bu ünite için sıralama sorusu bulunmuyor.</p>';
      return;
    }
    this.siralar = HikmetGameEngine.karistir(kaynak);
    this.mevcutIndex = 0;
    this.render();
  }

  render() {
    this.konteyner.innerHTML = `
      <div class="sorting-game game-area">
        <div style="display:flex; justify-content:space-between; margin-bottom:1rem;">
          <span style="color:var(--text-secondary); font-size:.9rem;" id="soru-sayac">Görev 1 / ${this.siralar.length}</span>
          <div class="game-stat-chip">
            <span class="chip-icon">⭐</span>
            <span class="chip-value score-text" id="game-puan">0</span>
          </div>
        </div>

        <div id="siralama-kutusu"></div>

        <div style="display:flex; gap:1rem; justify-content:center; margin-top:1.5rem;">
          <button class="btn btn-ghost" onclick="window._siralama.karistir()">🔀 Karıştır</button>
          <button class="btn btn-primary" onclick="window._siralama.kontrol()">✓ Kontrol Et</button>
        </div>
      </div>
    `;

    window._siralama = this;
    this._soruRender();
    this.timerBaslat(0, false);
  }

  _soruRender() {
    const soru = this.siralar[this.mevcutIndex];
    const karisik = HikmetGameEngine.karistir(soru.elemanlar.map((e, i) => ({ metin: e, dogrusIndex: i })));

    const kutu = document.getElementById('siralama-kutusu');
    kutu.innerHTML = `
      <div class="sort-title-label">${soru.baslik}</div>
      <div class="sort-list" id="sort-list">
        ${karisik.map((item, i) => `
          <div class="sort-item" draggable="true" data-dogrus="${item.dogrusIndex}"
               ondragstart="window._siralama.dragStart(event)"
               ondragend="window._siralama.dragEnd(event)"
               ondragover="window._siralama.dragOver(event)"
               ondrop="window._siralama.drop(event)"
               ontouchstart="window._siralama.touchStart(event)"
               ontouchmove="window._siralama.touchMove(event)"
               ontouchend="window._siralama.touchEnd(event)">
            <span class="sort-handle">⋮⋮</span>
            <span class="sort-item-number">${i + 1}</span>
            <span class="sort-item-text">${item.metin}</span>
          </div>
        `).join('')}
      </div>
    `;
  }

  dragStart(e) {
    this.suruklenenEl = e.currentTarget;
    e.currentTarget.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  }

  dragEnd(e) {
    e.currentTarget.classList.remove('dragging');
    document.querySelectorAll('.sort-item').forEach(el => el.classList.remove('drag-over'));
    this.suruklenenEl = null;
    this._numaralariGuncelle();
  }

  dragOver(e) {
    e.preventDefault();
    const hedef = e.currentTarget;
    if (hedef === this.suruklenenEl) return;
    hedef.classList.add('drag-over');
  }

  drop(e) {
    e.preventDefault();
    const hedef = e.currentTarget;
    if (!this.suruklenenEl || hedef === this.suruklenenEl) return;

    const liste = document.getElementById('sort-list');
    const tumItems = [...liste.querySelectorAll('.sort-item')];
    const suruklenenIdx = tumItems.indexOf(this.suruklenenEl);
    const hedefIdx = tumItems.indexOf(hedef);

    if (suruklenenIdx < hedefIdx) {
      hedef.after(this.suruklenenEl);
    } else {
      hedef.before(this.suruklenenEl);
    }

    hedef.classList.remove('drag-over');
  }

  /* Touch desteği */
  touchStart(e) {
    this.suruklenenEl = e.currentTarget;
    this._touchY = e.touches[0].clientY;
    e.currentTarget.classList.add('dragging');
  }

  touchMove(e) {
    e.preventDefault();
    const touch = e.touches[0];
    const y = touch.clientY;

    const altindaki = document.elementFromPoint(touch.clientX, y);
    const hedefItem = altindaki?.closest('.sort-item');

    document.querySelectorAll('.sort-item').forEach(el => el.classList.remove('drag-over'));
    if (hedefItem && hedefItem !== this.suruklenenEl) {
      hedefItem.classList.add('drag-over');
      this._touchHedef = hedefItem;
    }
  }

  touchEnd(e) {
    this.suruklenenEl?.classList.remove('dragging');
    document.querySelectorAll('.sort-item').forEach(el => el.classList.remove('drag-over'));

    if (this._touchHedef && this._touchHedef !== this.suruklenenEl) {
      const liste = document.getElementById('sort-list');
      const tumItems = [...liste.querySelectorAll('.sort-item')];
      const suruklenenIdx = tumItems.indexOf(this.suruklenenEl);
      const hedefIdx = tumItems.indexOf(this._touchHedef);

      if (suruklenenIdx < hedefIdx) {
        this._touchHedef.after(this.suruklenenEl);
      } else {
        this._touchHedef.before(this.suruklenenEl);
      }
    }

    this.suruklenenEl = null;
    this._touchHedef = null;
    this._numaralariGuncelle();
  }

  _numaralariGuncelle() {
    const liste = document.getElementById('sort-list');
    const items = liste?.querySelectorAll('.sort-item');
    items?.forEach((el, i) => {
      const numEl = el.querySelector('.sort-item-number');
      if (numEl) numEl.textContent = i + 1;
    });
  }

  karistir() {
    const liste = document.getElementById('sort-list');
    if (!liste) return;
    const items = [...liste.querySelectorAll('.sort-item')];
    const karisik = HikmetGameEngine.karistir(items);
    karisik.forEach(el => liste.appendChild(el));
    this._numaralariGuncelle();

    // Renkleri sıfırla
    items.forEach(el => el.classList.remove('correct-pos', 'wrong-pos'));
  }

  kontrol() {
    const soru = this.siralar[this.mevcutIndex];
    const liste = document.getElementById('sort-list');
    const items = [...liste.querySelectorAll('.sort-item')];

    let tamDogru = true;
    items.forEach((el, i) => {
      const dogrusIndex = parseInt(el.getAttribute('data-dogrus'));
      const dogru = dogrusIndex === i;
      el.classList.remove('correct-pos', 'wrong-pos');
      el.classList.add(dogru ? 'correct-pos' : 'wrong-pos');
      if (!dogru) tamDogru = false;
    });

    if (tamDogru) {
      this.dogru++;
      const puan = window.HIKMET_CONFIG.puanlar.siralama_dogru_sira;
      this.puanEkle(puan, liste);

      setTimeout(() => {
        if (this.mevcutIndex < this.siralar.length - 1) {
          this.mevcutIndex++;
          document.getElementById('soru-sayac').textContent = `Görev ${this.mevcutIndex + 1} / ${this.siralar.length}`;
          this._soruRender();
        } else {
          this._bitir();
        }
      }, 1500);
    } else {
      HikmetNav.toast('Sıralamanı tekrar dene!', 'warning', 2000);
    }
  }

  _bitir() {
    const skor = Math.round((this.dogru / this.siralar.length) * 100);
    this.bitir({ skor, dogru: this.dogru, yanlis: this.siralar.length - this.dogru });
    this.sonucGoster({ skor });
  }
};
