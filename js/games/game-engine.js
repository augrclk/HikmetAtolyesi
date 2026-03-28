/* ============================================================
   HİKMET ATÖLYESİ - Temel Oyun Motoru
   ============================================================ */

window.HikmetGameEngine = class {
  constructor({ sinif, kitap, unite, oyun, veri, konteyner }) {
    this.sinif = sinif;
    this.kitap = kitap;
    this.unite = unite;
    this.oyun = oyun;
    this.veri = veri;
    this.konteyner = konteyner;

    this.puan = 0;
    this.baslangicZamani = null;
    this.sure = 0;
    this.timerInterval = null;
    this.oyunAktif = false;
    this.sonuclar = {};

    this._kitapRenk = window.HIKMET_CONFIG.kitaplar[kitap]?.renk || '#0d9488';
    this._oyunIsim = window.HIKMET_CONFIG.oyunTipleri.find(o => o.id === oyun)?.isim || oyun;
  }

  /* === BAŞLAT === */
  baslat() {
    this.baslangicZamani = Date.now();
    this.oyunAktif = true;
    this._oyunBaslangicBildir();
  }

  /* === BİTİR === */
  bitir(ekstraSonuclar = {}) {
    this.oyunAktif = false;
    this.sure = Math.round((Date.now() - this.baslangicZamani) / 1000);
    this._timerDurdur();

    this.sonuclar = {
      puan: this.puan,
      sure: this.sure,
      ...ekstraSonuclar,
    };

    // Kaydet
    const kaydedilen = HikmetProgress.oyunKaydet(
      this.sinif, this.kitap, this.unite, this.oyun, this.sonuclar
    );

    // UI güncelle
    HikmetGamification.uiGuncelle();

    // Olay fırlat
    document.dispatchEvent(new CustomEvent('oyunBitti', {
      detail: { ...this.sonuclar, oyun: this.oyun, ilkKez: kaydedilen.ilkKez }
    }));

    return this.sonuclar;
  }

  /* === PUAN EKLE === */
  puanEkle(miktar, hedefEl) {
    this.puan += miktar;
    this._puanGuncelle();

    if (miktar > 0 && hedefEl) {
      const rect = hedefEl.getBoundingClientRect();
      HikmetAnimations.puanUcus(miktar, rect.left + rect.width / 2, rect.top);
    }

    return this.puan;
  }

  /* === TIMER === */
  timerBaslat(saniye, geriSayim = false, onBitis) {
    this.timerKalan = geriSayim ? saniye : 0;
    const timerEl = this.konteyner?.querySelector('.timer-display');

    this.timerInterval = setInterval(() => {
      if (geriSayim) {
        this.timerKalan--;
        if (timerEl) {
          timerEl.textContent = this.timerKalan;
          HikmetAnimations.timerUyari(timerEl, this.timerKalan);
        }
        if (this.timerKalan <= 0) {
          this._timerDurdur();
          onBitis?.();
        }
      } else {
        this.timerKalan++;
        if (timerEl) timerEl.textContent = this.timerKalan;
      }
    }, 1000);
  }

  _timerDurdur() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  /* === HEADER OLUŞTUR === */
  headerOlustur(ekstraHTML = '') {
    return `
      <div class="game-header-stats">
        <div class="game-stat-chip">
          <span class="chip-icon">⭐</span>
          <span class="chip-value score-text" id="game-puan">0</span>
        </div>
        <div class="timer-display" id="game-timer">0:00</div>
        ${ekstraHTML}
      </div>
      <button class="btn btn-ghost btn-sm" onclick="history.back()">‹ Geri</button>
    `;
  }

  _puanGuncelle() {
    const el = this.konteyner?.querySelector('#game-puan') ||
               document.querySelector('#game-puan');
    if (el) HikmetAnimations.sayacAnime(el, this.puan, 400);
  }

  _oyunBaslangicBildir() {
    document.dispatchEvent(new CustomEvent('oyunBasladi', {
      detail: { sinif: this.sinif, kitap: this.kitap, unite: this.unite, oyun: this.oyun }
    }));
  }

  /* === SONUÇ EKRANI === */
  sonucGoster(ekstraSonuclar = {}) {
    const tum = { ...this.sonuclar, ...ekstraSonuclar };
    const skor = tum.skor || 0;

    if (!this.konteyner) return;

    const sonucEl = HikmetComponents.sonucKarti({
      skor,
      dogru: tum.dogru,
      yanlis: tum.yanlis,
      puan: tum.puan,
      sure: tum.sure,
      oyunIsim: this._oyunIsim,
    });

    // Aksiyon butonları
    const aksiyonlar = document.createElement('div');
    aksiyonlar.className = 'game-end-actions';
    aksiyonlar.innerHTML = `
      <button class="btn btn-ghost" onclick="history.back()">‹ Ünite'ye Dön</button>
      <button class="btn btn-primary" onclick="location.reload()">🔄 Tekrar Oyna</button>
      <a href="sinif.html?sinif=${this.sinif}" class="btn btn-accent">📚 Sınıfa Git</a>
    `;

    sonucEl.appendChild(aksiyonlar);
    this.konteyner.innerHTML = '';
    this.konteyner.appendChild(sonucEl);

    // Mükemmel ise konfetti
    if (skor === 100) {
      HikmetGamification._konfettiBaslat();
    }
  }

  /* === SHUFFLE === */
  static karistir(dizi) {
    const arr = [...dizi];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /* === TIMER FORMATI === */
  static sureFormatla(saniye) {
    const dk = Math.floor(saniye / 60);
    const sn = saniye % 60;
    return `${dk}:${sn.toString().padStart(2, '0')}`;
  }
};
