/* ============================================================================
   TIỆM BÁNH MOCHI — SỔ BỘ SƯU TẬP (ALBUM KHÁCH QUEN, THỰC ĐƠN & CẤP QUÁN)
   - Đọc dữ liệu từ CozyCafeCatalog (52 Khách · 62 Món · 40 Cấp Quán)
   - Vẽ trực tiếp sticker Canvas nét tay (và bóng mờ ??? cho mục chưa mở)
   - Cho phép mời khách/món đã mở ghé quán ngay & đổi cảnh quán trực tiếp
   ============================================================================ */
(function (global) {
  const PROGRESS_KEY = "cozy_cafe_progress_v1";

  const ALBUM_CSS = `
    .cafe-album-backdrop {
      z-index: 120;
      padding: 14px;
    }
    .cafe-album-card {
      max-width: 780px;
      width: 100%;
      max-height: 88vh;
      display: flex;
      flex-direction: column;
      padding: 0;
      overflow: hidden;
      background: #FAF6F0;
      border: 1.5px solid #DDD1BE;
      border-radius: 18px;
      box-shadow: 0 18px 44px rgba(74, 55, 43, 0.22);
      position: relative;
    }
    .cafe-album-card::after {
      content: "";
      position: absolute;
      inset: 6px;
      border-radius: 13px;
      border: 1px dashed rgba(166, 146, 126, 0.28);
      pointer-events: none;
    }
    .album-head {
      padding: 14px 18px 10px;
      background: #FFFDF9;
      border-bottom: 1.25px dashed #E5DAC7;
      position: relative;
      z-index: 2;
    }
    .album-head-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      margin-bottom: 8px;
    }
    .album-title {
      font-size: 1.02rem;
      font-weight: 800;
      color: #4A372B;
      display: flex;
      align-items: center;
      gap: 7px;
    }
    .album-summary-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px 12px;
    }
    .album-stats {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      font-size: 0.76rem;
      font-weight: 700;
    }
    .album-stat-pill {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 3px 9px;
      border-radius: 999px;
      background: #FAF6F0;
      border: 1px solid #E5DAC7;
      color: #5C4638;
    }
    .album-stat-pill.gold {
      background: #FBF4DE;
      border-color: #E3CE91;
      color: #6B531B;
    }
    .album-prog-wrap {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 0.75rem;
      font-weight: 800;
      color: #6D584A;
    }
    .album-prog-track {
      width: 118px;
      height: 8px;
      border-radius: 999px;
      background: #EAE0CF;
      overflow: hidden;
    }
    .album-prog-fill {
      height: 100%;
      border-radius: 999px;
      background: linear-gradient(90deg, #84A97E, #DFB95E);
      transition: width 0.35s ease;
    }
    .album-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 9px 18px;
      background: #F6F0E6;
      border-bottom: 1px solid #E8DEC9;
      position: relative;
      z-index: 2;
    }
    .album-tabs {
      display: inline-flex;
      flex-wrap: wrap;
      gap: 4px;
      background: #ECE4D7;
      padding: 3px;
      border-radius: 10px;
    }
    .album-tab-btn {
      border: none;
      background: transparent;
      padding: 5px 11px;
      border-radius: 7px;
      font-size: 0.79rem;
      font-weight: 800;
      color: #7D695B;
    }
    .album-tab-btn.active {
      background: #FFFDF9;
      color: #4A372B;
      box-shadow: 0 1px 4px rgba(82, 59, 49, 0.09);
    }
    .album-filters {
      display: inline-flex;
      gap: 4px;
    }
    .album-filter-btn {
      padding: 3px 9px;
      border-radius: 999px;
      border: 1px solid #DED2BE;
      background: #FFFDF9;
      font-size: 0.73rem;
      font-weight: 700;
      color: #7C685A;
    }
    .album-filter-btn.active {
      background: #EFF6ED;
      border-color: #84A97E;
      color: #3D5F38;
    }

    .album-body {
      padding: 14px 18px 18px;
      overflow-y: auto;
      flex: 1;
      position: relative;
      z-index: 2;
    }

    /* Spotlight Detail Panel */
    .album-spotlight {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 14px;
      background: #FFFDF9;
      border: 1.5px solid #DFD2BE;
      border-radius: 14px;
      padding: 12px 15px;
      margin-bottom: 13px;
      box-shadow: 0 5px 16px rgba(82, 59, 49, 0.06);
      position: relative;
    }
    .album-spot-canvas-wrap {
      width: 112px;
      height: 112px;
      border-radius: 14px;
      border: 1.5px dashed #DECFAF;
      display: grid;
      place-items: center;
      flex-shrink: 0;
    }
    .album-spot-info {
      flex: 1;
      min-width: 200px;
    }
    .album-spot-top {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
      margin-bottom: 4px;
    }
    .album-spot-name {
      font-size: 1.02rem;
      font-weight: 800;
      color: #4A372B;
    }
    .album-spot-bio {
      font-size: 0.83rem;
      color: #786457;
      margin-bottom: 8px;
      line-height: 1.45;
    }
    .album-spot-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }
    .album-spot-close {
      position: absolute;
      top: 9px;
      right: 10px;
    }

    /* Sticker Grid (4 columns desktop, 3 tablet, 2 mobile) */
    .album-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 10px;
    }
    @media (max-width: 720px) {
      .album-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    }
    @media (max-width: 480px) {
      .album-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    .album-card {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      padding: 10px 8px 9px;
      border-radius: 14px;
      border: 1.5px solid #E5DAC8;
      background: #FFFDF9;
      cursor: pointer;
      transition: transform 0.12s ease, border-color 0.15s ease, box-shadow 0.15s ease;
    }
    .album-card:hover {
      transform: translateY(-2px);
      border-color: #CBBBA2;
      box-shadow: 0 6px 14px rgba(82, 59, 49, 0.07);
    }
    .album-card.selected {
      border-color: #84A97E;
      box-shadow: 0 0 0 2.5px rgba(132, 169, 126, 0.25);
    }
    .album-card.locked {
      background: #F4EFE6;
      border-style: dashed;
      border-color: #D8CCB8;
      cursor: default;
    }
    .album-card.locked:hover {
      transform: none;
      box-shadow: none;
      border-color: #D8CCB8;
    }

    .album-card-badges {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      margin-bottom: 4px;
    }
    .album-lv-tag {
      font-size: 0.67rem;
      font-weight: 800;
      font-family: "JetBrains Mono", Consolas, monospace;
      padding: 1px 6px;
      border-radius: 999px;
      background: #FBF4DE;
      border: 1px solid #E5D199;
      color: #6E5520;
    }
    .album-card.locked .album-lv-tag {
      background: #EBE3D5;
      border-color: #D6CBB8;
      color: #8B796B;
    }
    .album-count-tag {
      font-size: 0.67rem;
      font-weight: 800;
      padding: 1px 6px;
      border-radius: 999px;
      background: #EFF6ED;
      border: 1px solid #C5DFBF;
      color: #3E6339;
    }
    .album-count-tag.fresh {
      background: #FAF2F3;
      border-color: #E8C7CC;
      color: #9A5560;
    }

    .album-thumb-box {
      width: 86px;
      height: 86px;
      border-radius: 13px;
      display: grid;
      place-items: center;
      margin: 2px 0 6px;
      position: relative;
      overflow: hidden;
    }
    .album-lock-badge {
      position: absolute;
      bottom: 4px;
      right: 4px;
      width: 22px;
      height: 22px;
      border-radius: 999px;
      background: rgba(255, 253, 249, 0.92);
      border: 1px solid #D8CCB8;
      display: grid;
      place-items: center;
      font-size: 0.72rem;
    }

    .album-item-name {
      font-size: 0.81rem;
      font-weight: 800;
      color: #4A372B;
      line-height: 1.25;
      margin-bottom: 2px;
    }
    .album-card.locked .album-item-name {
      color: #938174;
      letter-spacing: 0.06em;
    }
    .album-item-sub {
      font-size: 0.7rem;
      font-weight: 700;
      color: #8E7B6D;
    }

    /* Levels Grid (2 columns) */
    .album-levels-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px;
    }
    @media (max-width: 640px) {
      .album-levels-grid { grid-template-columns: 1fr; }
    }
    .album-level-card {
      display: flex;
      gap: 11px;
      padding: 10px 11px;
      border-radius: 14px;
      border: 1.5px solid #E5DAC8;
      background: #FFFDF9;
      align-items: stretch;
    }
    .album-level-card.active-scene {
      border-color: #84A97E;
      background: #F9FCF8;
      box-shadow: 0 0 0 2px rgba(132, 169, 126, 0.2);
    }
    .album-level-card.locked {
      background: #F4EFE6;
      border-style: dashed;
      border-color: #D8CCB8;
    }
    .album-lvl-preview {
      width: 118px;
      height: 82px;
      border-radius: 10px;
      border: 1.4px solid #DDD1BE;
      overflow: hidden;
      flex-shrink: 0;
      position: relative;
      background: #FAF6F0;
    }
    .album-lvl-preview canvas {
      display: block;
      width: 118px;
      height: 82px;
    }
    .album-lvl-veil {
      position: absolute;
      inset: 0;
      background: rgba(244, 239, 230, 0.62);
      display: grid;
      place-items: center;
      font-size: 1.15rem;
    }
    .album-lvl-info {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 4px;
    }
    .album-lvl-title {
      font-size: 0.84rem;
      font-weight: 800;
      color: #4A372B;
    }
    .album-lvl-desc {
      font-size: 0.73rem;
      color: #7D6A5D;
      line-height: 1.35;
    }
    .album-lvl-unlocks {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
    }
    .album-chip {
      font-size: 0.68rem;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 999px;
      background: #FAF4E8;
      border: 1px solid #E6D8BE;
      color: #6D5744;
    }
    .album-lvl-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      margin-top: 2px;
    }
    .album-empty {
      text-align: center;
      padding: 32px 14px;
      color: #938174;
      font-size: 0.85rem;
      font-weight: 700;
    }
  `;

  function injectStyles() {
    if (document.getElementById("cozyCafeAlbumStyles")) return;
    const style = document.createElement("style");
    style.id = "cozyCafeAlbumStyles";
    style.textContent = ALBUM_CSS;
    document.head.appendChild(style);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function readFallbackSnapshot(cat) {
    let totalServed = 0;
    let selectedSceneLevel = 1;
    let seenGuests = {};
    let seenTreats = {};
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (raw) {
        const p = JSON.parse(raw);
        totalServed = Math.max(0, Math.floor(Number(p.totalServed || 0)));
        const unlocked = cat.getLevelForServed(totalServed).level;
        selectedSceneLevel = Math.max(1, Math.min(unlocked, Math.floor(Number(p.selectedSceneLevel || unlocked))));
        if (p.seenGuests && typeof p.seenGuests === "object") seenGuests = p.seenGuests;
        if (p.seenTreats && typeof p.seenTreats === "object") seenTreats = p.seenTreats;
      }
    } catch (_) {}
    const unlockedLevel = cat.getLevelForServed(totalServed).level;
    return {
      totalServed,
      unlockedLevel,
      selectedSceneLevel,
      seenGuests,
      seenTreats,
      unlockedGuestsCount: cat.getUnlockedGuests(unlockedLevel).length,
      unlockedTreatsCount: cat.getUnlockedTreats(unlockedLevel).length,
      totalGuestsCount: cat.GUESTS.length,
      totalTreatsCount: cat.TREATS.length
    };
  }

  class CozyCafeAlbum {
    constructor(opts = {}) {
      this.getCafe = typeof opts.getCafe === "function" ? opts.getCafe : () => null;
      this.onToast = typeof opts.onToast === "function" ? opts.onToast : () => {};

      this.activeTab = "guests"; // guests | treats | levels
      this.filter = "all";       // all | unlocked | locked
      this.selectedDetail = null; // { kind: "guest"|"treat", id }

      injectStyles();
      this._buildModal();
      this._bindGlobalEvents();
    }

    _getCatalog() {
      return global.CozyCafeCatalog || null;
    }

    _getSnapshot() {
      const cat = this._getCatalog();
      const cafe = this.getCafe();
      if (cafe && typeof cafe.getProgressSnapshot === "function") {
        return cafe.getProgressSnapshot();
      }
      return cat ? readFallbackSnapshot(cat) : null;
    }

    _buildModal() {
      let backdrop = document.getElementById("cafeAlbumModal");
      if (!backdrop) {
        backdrop = document.createElement("div");
        backdrop.id = "cafeAlbumModal";
        backdrop.className = "modal-backdrop cafe-album-backdrop";
        backdrop.setAttribute("aria-hidden", "true");
        backdrop.innerHTML = `
          <div class="modal-card cafe-album-card" role="dialog" aria-modal="true" aria-label="Sổ Bộ Sưu Tập Tiệm Bánh Mochi">
            <div class="album-head">
              <div class="album-head-top">
                <div class="album-title">📖 Sổ Bộ Sưu Tập · Tiệm Bánh Mochi</div>
                <button type="button" class="btn btn-sm" id="btnCloseCafeAlbum">✕ Đóng</button>
              </div>
              <div class="album-summary-row">
                <div class="album-stats" id="albumSummaryStats"></div>
                <div class="album-prog-wrap">
                  <span id="albumProgPct">0%</span>
                  <div class="album-prog-track"><div class="album-prog-fill" id="albumProgFill" style="width:0%"></div></div>
                </div>
              </div>
            </div>
            <div class="album-controls">
              <div class="album-tabs" id="albumTabs">
                <button type="button" class="album-tab-btn active" data-atab="guests">🐾 Khách Quen</button>
                <button type="button" class="album-tab-btn" data-atab="treats">🍰 Thực Đơn</button>
                <button type="button" class="album-tab-btn" data-atab="levels">🏡 Cấp Quán (1–40)</button>
              </div>
              <div class="album-filters" id="albumFilters">
                <button type="button" class="album-filter-btn active" data-afilter="all">Tất cả</button>
                <button type="button" class="album-filter-btn" data-afilter="unlocked">Đã mở</button>
                <button type="button" class="album-filter-btn" data-afilter="locked">Chưa mở</button>
              </div>
            </div>
            <div class="album-body" id="albumBody"></div>
          </div>
        `;
        document.body.appendChild(backdrop);
      }

      this.backdrop = backdrop;
      this.statsEl = backdrop.querySelector("#albumSummaryStats");
      this.progPctEl = backdrop.querySelector("#albumProgPct");
      this.progFillEl = backdrop.querySelector("#albumProgFill");
      this.bodyEl = backdrop.querySelector("#albumBody");

      backdrop.querySelector("#btnCloseCafeAlbum").addEventListener("click", () => this.close());
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) this.close();
      });

      backdrop.querySelectorAll("[data-atab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.activeTab = btn.dataset.atab;
          this.selectedDetail = null;
          backdrop.querySelectorAll("[data-atab]").forEach((b) => b.classList.toggle("active", b === btn));
          this.render();
          this.bodyEl.scrollTop = 0;
        });
      });

      backdrop.querySelectorAll("[data-afilter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          this.filter = btn.dataset.afilter;
          backdrop.querySelectorAll("[data-afilter]").forEach((b) => b.classList.toggle("active", b === btn));
          this.render();
        });
      });
    }

    _bindGlobalEvents() {
      document.addEventListener("keydown", (e) => {
        if (!this.isOpen()) return;
        if (e.key === "Escape") {
          e.preventDefault();
          if (this.selectedDetail) {
            this.selectedDetail = null;
            this.render();
          } else {
            this.close();
          }
        }
      });
    }

    isOpen() {
      return this.backdrop && this.backdrop.classList.contains("open");
    }

    open(initialTab) {
      if (initialTab && ["guests", "treats", "levels"].includes(initialTab)) {
        this.activeTab = initialTab;
        this.backdrop.querySelectorAll("[data-atab]").forEach((b) => b.classList.toggle("active", b.dataset.atab === initialTab));
      }
      this.selectedDetail = null;
      this.backdrop.classList.add("open");
      this.backdrop.setAttribute("aria-hidden", "false");
      this.render();
      this.bodyEl.scrollTop = 0;
    }

    close() {
      if (!this.backdrop) return;
      this.backdrop.classList.remove("open");
      this.backdrop.setAttribute("aria-hidden", "true");
    }

    render() {
      const cat = this._getCatalog();
      const snap = this._getSnapshot();
      if (!cat || !snap) {
        this.bodyEl.innerHTML = `<div class="album-empty">Chưa tải được dữ liệu Tiệm Bánh (vocab-cafe-catalog.js).</div>`;
        return;
      }

      // Update header summary & tab labels
      const curLvlObj = cat.LEVELS.find((l) => l.level === snap.unlockedLevel) || cat.LEVELS[0];
      const totalUnlocked = snap.unlockedGuestsCount + snap.unlockedTreatsCount + snap.unlockedLevel;
      const totalAll = snap.totalGuestsCount + snap.totalTreatsCount + cat.LEVELS.length;
      const pct = Math.min(100, Math.round((totalUnlocked / Math.max(1, totalAll)) * 100));

      this.statsEl.innerHTML = `
        <span class="album-stat-pill gold">${curLvlObj.icon} Lv.${snap.unlockedLevel}/${cat.LEVELS.length}</span>
        <span class="album-stat-pill">🐾 ${snap.unlockedGuestsCount}/${snap.totalGuestsCount} khách</span>
        <span class="album-stat-pill">🍰 ${snap.unlockedTreatsCount}/${snap.totalTreatsCount} món</span>
        <span class="album-stat-pill">✨ ${snap.totalServed} lượt phục vụ</span>
      `;
      this.progPctEl.textContent = `Bộ sưu tập ${pct}%`;
      this.progFillEl.style.width = `${pct}%`;

      this.backdrop.querySelector('[data-atab="guests"]').textContent = `🐾 Khách Quen (${snap.unlockedGuestsCount}/${snap.totalGuestsCount})`;
      this.backdrop.querySelector('[data-atab="treats"]').textContent = `🍰 Thực Đơn (${snap.unlockedTreatsCount}/${snap.totalTreatsCount})`;
      this.backdrop.querySelector('[data-atab="levels"]').textContent = `🏡 Cấp Quán (${snap.unlockedLevel}/${cat.LEVELS.length})`;

      this.bodyEl.innerHTML = "";

      if (this.activeTab === "guests") {
        this._renderGuestsTab(cat, snap);
      } else if (this.activeTab === "treats") {
        this._renderTreatsTab(cat, snap);
      } else {
        this._renderLevelsTab(cat, snap);
      }
    }

    _levelXp(cat, lvlNum) {
      const found = cat.LEVELS.find((l) => l.level === lvlNum);
      return found ? found.xp : 0;
    }

    /* ========================================================================
       TAB 1: KHÁCH QUEN (32 NHÂN VẬT)
       ======================================================================== */
    _renderGuestsTab(cat, snap) {
      // Spotlight detail panel if selected
      if (this.selectedDetail && this.selectedDetail.kind === "guest") {
        const g = cat.GUESTS.find((x) => x.id === this.selectedDetail.id);
        if (g && g.unlockLevel <= snap.unlockedLevel) {
          this.bodyEl.appendChild(this._buildGuestSpotlight(cat, snap, g));
        }
      }

      const list = cat.GUESTS.filter((g) => {
        const unlocked = g.unlockLevel <= snap.unlockedLevel;
        if (this.filter === "unlocked") return unlocked;
        if (this.filter === "locked") return !unlocked;
        return true;
      });

      if (!list.length) {
        this.bodyEl.innerHTML = `<div class="album-empty">Không có khách nào trong mục lọc này!</div>`;
        return;
      }

      const grid = document.createElement("div");
      grid.className = "album-grid";

      list.forEach((g) => {
        const unlocked = g.unlockLevel <= snap.unlockedLevel;
        const times = snap.seenGuests[g.id] || 0;
        const isSel = this.selectedDetail && this.selectedDetail.kind === "guest" && this.selectedDetail.id === g.id;
        const reqXp = this._levelXp(cat, g.unlockLevel);

        const card = document.createElement("div");
        card.className = `album-card${unlocked ? "" : " locked"}${isSel ? " selected" : ""}`;
        card.innerHTML = `
          <div class="album-card-badges">
            <span class="album-lv-tag">Lv.${g.unlockLevel}</span>
            ${unlocked
              ? `<span class="album-count-tag${times === 0 ? " fresh" : ""}">${times > 0 ? `×${times}` : "Mới"}</span>`
              : `<span class="album-lv-tag">🔒</span>`}
          </div>
          <div class="album-thumb-box" style="background:${unlocked ? g.accent + "55" : "#EAE2D5"};">
            <canvas width="86" height="86"></canvas>
            ${!unlocked ? `<span class="album-lock-badge">🔒</span>` : ""}
          </div>
          <div class="album-item-name">${unlocked ? escapeHtml(g.name) : "???"}</div>
          <div class="album-item-sub">${unlocked ? (times > 0 ? `Đã ghé ${times} lần` : "Chạm để mời ghé") : `Mở ở Lv.${g.unlockLevel} (${reqXp} món)`}</div>
        `;

        const cv = card.querySelector("canvas");
        this._drawItemCanvas(cv, 86, 86, !unlocked, (ctx) => {
          ctx.save();
          ctx.translate(43, 52);
          ctx.scale(0.86, 0.86);
          cat.drawGuest(ctx, 0, 0, g.id, unlocked && times > 0 ? "happy" : "normal", false);
          ctx.restore();
        });

        if (unlocked) {
          card.addEventListener("click", () => {
            this.selectedDetail = { kind: "guest", id: g.id };
            this.render();
            this.bodyEl.scrollTo({ top: 0, behavior: "smooth" });
          });
        }

        grid.appendChild(card);
      });

      this.bodyEl.appendChild(grid);
    }

    _buildGuestSpotlight(cat, snap, g) {
      const times = snap.seenGuests[g.id] || 0;
      const box = document.createElement("div");
      box.className = "album-spotlight";
      box.innerHTML = `
        <button type="button" class="btn btn-sm album-spot-close" title="Ẩn chi tiết">✕</button>
        <div class="album-spot-canvas-wrap" style="background:${g.accent}66;">
          <canvas width="106" height="106"></canvas>
        </div>
        <div class="album-spot-info">
          <div class="album-spot-top">
            <span class="album-spot-name">🐾 ${escapeHtml(g.name)}</span>
            <span class="album-lv-tag">Mở từ Lv.${g.unlockLevel}</span>
            <span class="album-count-tag${times === 0 ? " fresh" : ""}">${times > 0 ? `Đã ghé ${times} lần` : "Chưa ghé lần nào"}</span>
          </div>
          <div class="album-spot-bio">${escapeHtml(g.bio || "Vị khách dễ thương của Tiệm Bánh Mochi.")}</div>
          <div class="album-spot-meta">
            <button type="button" class="btn btn-primary btn-sm" data-invite-guest>✨ Mời ghé quán ngay</button>
          </div>
        </div>
      `;

      const cv = box.querySelector("canvas");
      this._drawItemCanvas(cv, 106, 106, false, (ctx) => {
        ctx.save();
        ctx.translate(53, 64);
        ctx.scale(1.06, 1.06);
        cat.drawGuest(ctx, 0, 0, g.id, "happy", false);
        ctx.restore();
      });

      box.querySelector(".album-spot-close").addEventListener("click", () => {
        this.selectedDetail = null;
        this.render();
      });

      box.querySelector("[data-invite-guest]").addEventListener("click", () => {
        const cafe = this.getCafe();
        if (cafe && typeof cafe.inviteFeatured === "function") {
          cafe.inviteFeatured(g.id, null);
        }
        this.close();
        this.onToast(`🐾 Đã mời ${g.name} ghé Tiệm Bánh!`);
      });

      return box;
    }

    /* ========================================================================
       TAB 2: THỰC ĐƠN (62 MÓN BÁNH & ĐỒ UỐNG)
       ======================================================================== */
    _renderTreatsTab(cat, snap) {
      if (this.selectedDetail && this.selectedDetail.kind === "treat") {
        const tr = cat.TREATS.find((x) => x.id === this.selectedDetail.id);
        if (tr && tr.unlockLevel <= snap.unlockedLevel) {
          this.bodyEl.appendChild(this._buildTreatSpotlight(cat, snap, tr));
        }
      }

      const list = cat.TREATS.filter((tr) => {
        const unlocked = tr.unlockLevel <= snap.unlockedLevel;
        if (this.filter === "unlocked") return unlocked;
        if (this.filter === "locked") return !unlocked;
        return true;
      });

      if (!list.length) {
        this.bodyEl.innerHTML = `<div class="album-empty">Không có món nào trong mục lọc này!</div>`;
        return;
      }

      const grid = document.createElement("div");
      grid.className = "album-grid";

      list.forEach((tr) => {
        const unlocked = tr.unlockLevel <= snap.unlockedLevel;
        const times = snap.seenTreats[tr.id] || 0;
        const isSel = this.selectedDetail && this.selectedDetail.kind === "treat" && this.selectedDetail.id === tr.id;
        const reqXp = this._levelXp(cat, tr.unlockLevel);

        const card = document.createElement("div");
        card.className = `album-card${unlocked ? "" : " locked"}${isSel ? " selected" : ""}`;
        card.innerHTML = `
          <div class="album-card-badges">
            <span class="album-lv-tag">Lv.${tr.unlockLevel}</span>
            ${unlocked
              ? `<span class="album-count-tag${times === 0 ? " fresh" : ""}">${times > 0 ? `×${times}` : "Mới"}</span>`
              : `<span class="album-lv-tag">🔒</span>`}
          </div>
          <div class="album-thumb-box" style="background:${unlocked ? "#FAF3E6" : "#EAE2D5"};">
            <canvas width="86" height="86"></canvas>
            ${!unlocked ? `<span class="album-lock-badge">🔒</span>` : ""}
          </div>
          <div class="album-item-name">${unlocked ? escapeHtml(tr.name) : "???"}</div>
          <div class="album-item-sub">${unlocked ? (times > 0 ? `Đã pha ${times} phần` : "Chạm để xem công thức") : `Mở ở Lv.${tr.unlockLevel} (${reqXp} món)`}</div>
        `;

        const cv = card.querySelector("canvas");
        this._drawItemCanvas(cv, 86, 86, !unlocked, (ctx) => {
          ctx.save();
          ctx.translate(43, 52);
          ctx.scale(1.18, 1.18);
          cat.drawTreatOnPlate(ctx, 0, 0, tr.id, 0.45, tr.fx);
          ctx.restore();
        });

        if (unlocked) {
          card.addEventListener("click", () => {
            this.selectedDetail = { kind: "treat", id: tr.id };
            this.render();
            this.bodyEl.scrollTo({ top: 0, behavior: "smooth" });
          });
        }

        grid.appendChild(card);
      });

      this.bodyEl.appendChild(grid);
    }

    _buildTreatSpotlight(cat, snap, tr) {
      const times = snap.seenTreats[tr.id] || 0;
      const fxLabel = tr.fx === "steam" ? "♨️ Nóng hổi" : tr.fx === "fizz" ? "🫧 Mát sủi bọt" : "✨ Ngọt lấp lánh";
      const box = document.createElement("div");
      box.className = "album-spotlight";
      box.innerHTML = `
        <button type="button" class="btn btn-sm album-spot-close" title="Ẩn chi tiết">✕</button>
        <div class="album-spot-canvas-wrap" style="background:#FAF3E6;">
          <canvas width="106" height="106"></canvas>
        </div>
        <div class="album-spot-info">
          <div class="album-spot-top">
            <span class="album-spot-name">${tr.emoji} ${escapeHtml(tr.name)}</span>
            <span class="album-lv-tag">Mở từ Lv.${tr.unlockLevel}</span>
            <span class="album-stat-pill" style="font-size:0.7rem; padding:1px 7px;">${fxLabel}</span>
            <span class="album-count-tag${times === 0 ? " fresh" : ""}">${times > 0 ? `Đã pha ${times} phần` : "Chưa pha lần nào"}</span>
          </div>
          <div class="album-spot-bio">${escapeHtml(tr.desc || "Món ngon đặc biệt của Tiệm Bánh Mochi.")}</div>
          <div class="album-spot-meta">
            <button type="button" class="btn btn-primary btn-sm" data-invite-treat>🍰 Pha món này tiếp theo</button>
          </div>
        </div>
      `;

      const cv = box.querySelector("canvas");
      this._drawItemCanvas(cv, 106, 106, false, (ctx) => {
        ctx.save();
        ctx.translate(53, 64);
        ctx.scale(1.42, 1.42);
        cat.drawTreatOnPlate(ctx, 0, 0, tr.id, 0.45, tr.fx);
        ctx.restore();
      });

      box.querySelector(".album-spot-close").addEventListener("click", () => {
        this.selectedDetail = null;
        this.render();
      });

      box.querySelector("[data-invite-treat]").addEventListener("click", () => {
        const cafe = this.getCafe();
        if (cafe && typeof cafe.inviteFeatured === "function") {
          cafe.inviteFeatured(null, tr.id);
        }
        this.close();
        this.onToast(`${tr.emoji} Đã chọn ${tr.name} cho lượt phục vụ tiếp theo!`);
      });

      return box;
    }

    /* ========================================================================
       TAB 3: CẤP QUÁN (Lv.1–Lv.40) + ĐỔI CẢNH QUÁN TRỰC TIẾP
       ======================================================================== */
    _renderLevelsTab(cat, snap) {
      const list = cat.LEVELS.filter((lvl) => {
        const unlocked = lvl.level <= snap.unlockedLevel;
        if (this.filter === "unlocked") return unlocked;
        if (this.filter === "locked") return !unlocked;
        return true;
      });

      if (!list.length) {
        this.bodyEl.innerHTML = `<div class="album-empty">Không có cấp quán nào trong mục lọc này!</div>`;
        return;
      }

      const grid = document.createElement("div");
      grid.className = "album-levels-grid";

      list.forEach((lvl) => {
        const unlocked = lvl.level <= snap.unlockedLevel;
        const isCurrentScene = unlocked && snap.selectedSceneLevel === lvl.level;
        const lvlGuests = cat.GUESTS.filter((g) => g.unlockLevel === lvl.level);
        const lvlTreats = cat.TREATS.filter((tr) => tr.unlockLevel === lvl.level);

        const unlockChips = unlocked
          ? [
              ...lvlGuests.map((g) => `<span class="album-chip">🐾 ${escapeHtml(g.name)}</span>`),
              ...lvlTreats.map((tr) => `<span class="album-chip">${tr.emoji} ${escapeHtml(tr.name)}</span>`)
            ].join("")
          : `<span class="album-chip">🐾 ${lvlGuests.length} khách bí ẩn</span><span class="album-chip">🍰 ${lvlTreats.length} món bí ẩn</span>`;

        const card = document.createElement("div");
        card.className = `album-level-card${unlocked ? "" : " locked"}${isCurrentScene ? " active-scene" : ""}`;
        card.innerHTML = `
          <div class="album-lvl-preview">
            <canvas width="118" height="82"></canvas>
            ${!unlocked ? `<div class="album-lvl-veil">🔒</div>` : ""}
          </div>
          <div class="album-lvl-info">
            <div>
              <div class="album-lvl-title">${lvl.icon} Lv.${lvl.level} · ${escapeHtml(lvl.name)}</div>
              <div class="album-lvl-desc">${escapeHtml(lvl.desc)}</div>
            </div>
            <div class="album-lvl-unlocks">${unlockChips}</div>
            <div class="album-lvl-foot">
              <span style="font-size:0.7rem; font-weight:700; color:#8A7769; font-family:var(--font-mono);">Mốc: ${lvl.xp} món</span>
              ${isCurrentScene
                ? `<span class="album-count-tag">✓ Đang dùng</span>`
                : unlocked
                  ? `<button type="button" class="btn btn-sm" data-use-scene="${lvl.level}">🎨 Đổi cảnh</button>`
                  : `<span style="font-size:0.7rem; font-weight:700; color:#9C8879;">Còn ${Math.max(1, lvl.xp - snap.totalServed)} món</span>`
              }
            </div>
          </div>
        `;

        const cv = card.querySelector("canvas");
        this._drawLevelPreview(cv, cat, lvl);

        const useBtn = card.querySelector("[data-use-scene]");
        if (useBtn) {
          useBtn.addEventListener("click", () => {
            const cafe = this.getCafe();
            if (cafe && typeof cafe.selectSceneLevel === "function") {
              cafe.selectSceneLevel(lvl.level);
            }
            this.render();
            this.onToast(`${lvl.icon} Đã đổi không gian sang ${lvl.name}!`);
          });
        }

        grid.appendChild(card);
      });

      this.bodyEl.appendChild(grid);
    }

    /* ========================================================================
       CANVAS HELPERS (HIGH-DPI STICKER, SILHOUETTE, MINI SCENE PREVIEW)
       ======================================================================== */
    _drawItemCanvas(canvas, w, h, asSilhouette, drawFn) {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      const ctx = canvas.getContext("2d");

      if (!asSilhouette) {
        ctx.save();
        ctx.scale(dpr, dpr);
        drawFn(ctx);
        ctx.restore();
        return;
      }

      // Draw to offscreen buffer and tint into a soft silhouette for locked mystery items
      const off = document.createElement("canvas");
      off.width = canvas.width;
      off.height = canvas.height;
      const octx = off.getContext("2d");
      octx.save();
      octx.scale(dpr, dpr);
      drawFn(octx);
      octx.restore();
      octx.globalCompositeOperation = "source-in";
      octx.fillStyle = "#BFB09F";
      octx.fillRect(0, 0, off.width, off.height);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(off, 0, 0);
    }

    _drawLevelPreview(canvas, cat, theme) {
      const w = 118, h = 82;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      const ctx = canvas.getContext("2d");
      ctx.save();
      ctx.scale(dpr, dpr);

      // Wall + stripes
      ctx.fillStyle = theme.wall;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = theme.stripe;
      for (let x = 0; x < w; x += 14) ctx.fillRect(x, 0, 6, h - 18);

      // Level-specific window style
      const cx = w * 0.58, topY = 15, ww = 44, wh = 43;
      const wstyle = theme.windowStyle || "arch_bloom";
      const box = (typeof cat.traceWindowPath === "function")
        ? cat.traceWindowPath(ctx, wstyle, cx, topY, ww, wh)
        : (() => {
            const archR = 19;
            ctx.beginPath();
            ctx.arc(cx, topY + archR, archR, Math.PI, 0);
            ctx.lineTo(cx + archR, topY + wh);
            ctx.lineTo(cx - archR, topY + wh);
            ctx.closePath();
            return { left: cx - archR, right: cx + archR, top: topY, bottom: topY + wh, r: archR, isRound: false };
          })();
      const sky = ctx.createLinearGradient(cx, box.top, cx, box.bottom);
      sky.addColorStop(0, theme.skyTop);
      sky.addColorStop(0.6, theme.skyMid);
      sky.addColorStop(1, theme.skyBot);
      ctx.fillStyle = sky;
      ctx.fill();

      ctx.save();
      ctx.clip();
      if (global.CozyCafeDecor && typeof global.CozyCafeDecor.drawWindowScenery === "function") {
        global.CozyCafeDecor.drawWindowScenery(ctx, box, 0.5, theme, true);
      } else {
        ctx.fillStyle = theme.hill;
        ctx.beginPath();
        ctx.arc(cx - 10, box.bottom + 5, 22, Math.PI, 0);
        ctx.arc(cx + 12, box.bottom + 6, 20, Math.PI, 0);
        ctx.fill();
      }

      const isNight = theme.weather === "stars" || theme.weather === "aurora" || theme.weather === "lantern" || theme.weather === "firefly" || theme.level === 24;
      if (isNight) {
        ctx.fillStyle = "#FFF3C2";
        ctx.beginPath(); ctx.arc(cx + 8, box.top + 13, 4.2, 0, Math.PI * 2); ctx.fill();
        cat.drawStar(ctx, cx - 7, box.top + 12, 2.2);
        cat.drawStar(ctx, cx + 1, box.top + 20, 1.8);
      } else {
        ctx.fillStyle = "rgba(255,253,249,0.88)";
        ctx.beginPath(); ctx.arc(cx - 5, box.top + 15, 4.5, 0, Math.PI * 2); ctx.arc(cx + 1, box.top + 14, 5.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();

      if (typeof cat.drawWindowFrame === "function") {
        cat.drawWindowFrame(ctx, wstyle, cx, topY, ww, wh, theme, true);
      }

      // Pendant lamp
      ctx.strokeStyle = "#B69D84"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(24, 11); ctx.lineTo(24, 23); ctx.stroke();
      ctx.fillStyle = theme.lampA;
      ctx.strokeStyle = "#7D6252";
      ctx.beginPath(); ctx.arc(24, 27, 6.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Progressive mini wall decor preview
      if (global.CozyCafeDecor && typeof global.CozyCafeDecor.drawMiniPreviewDecor === "function") {
        global.CozyCafeDecor.drawMiniPreviewDecor(ctx, w, h, theme);
      }

      // Awning
      const sw = 15;
      for (let i = 0; i < Math.ceil(w / sw); i++) {
        const x = i * sw;
        ctx.fillStyle = i % 2 === 0 ? theme.awningA : theme.awningB;
        ctx.beginPath();
        ctx.moveTo(x, 0); ctx.lineTo(x + sw, 0); ctx.lineTo(x + sw, 9);
        ctx.arc(x + sw / 2, 9, sw / 2, 0, Math.PI);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = "#9C806D"; ctx.lineWidth = 0.8; ctx.stroke();
      }

      // Wooden counter
      ctx.fillStyle = theme.counterTop;
      ctx.fillRect(0, h - 18, w, 6);
      ctx.fillStyle = theme.counterBody;
      ctx.fillRect(0, h - 12, w, 12);
      ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(0, h - 18); ctx.lineTo(w, h - 18); ctx.stroke();

      ctx.restore();
    }
  }

  global.CozyCafeAlbum = CozyCafeAlbum;
})(window);
