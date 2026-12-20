/* ============================================================================
   TIỆM BÁNH MOCHI — COZY PASTEL VOCABULARY CAFÉ & BAKERY (Lv.1–Lv.40)
   - Hệ thống 40 cấp quán (Lv.1 → Lv.40) mở dần bối cảnh, 52 khách & 62 món
   - Đổi qua lại mọi bối cảnh quán đã mở khóa + hiệu ứng thời tiết ngoài cửa sổ
   - Lưu tiến độ phục vụ & thống kê khách/món (sẵn sàng cho Sổ Bộ Sưu Tập)
   - Hiển thị FULL 100% nghĩa tiếng Việt (không cắt chữ, không che mặt)
   ============================================================================ */
(function (global) {
  const PROGRESS_KEY = "cozy_cafe_progress_v1";

  function getCatalog() {
    return global.CozyCafeCatalog || {
      LEVELS: [{
        level: 1, xp: 0, icon: "🌸", name: "Tiệm Bánh Hoa Sớm", sign: "✿ Mochi Café",
        desc: "Sáng sớm trong lành.", weather: "none",
        wall: "#FDF8EF", stripe: "rgba(227,215,198,0.22)", wainscot: "rgba(235,222,203,0.35)",
        awningA: "#F3CAD2", awningB: "#FFFDF8",
        skyTop: "#E3F0FC", skyMid: "#F4F1FA", skyBot: "#FBEFE6", hill: "rgba(182,211,178,0.48)",
        lampA: "#FCE8B4", lampB: "#F6D3DB", counterTop: "#F2E4D0", counterBody: "#E1C7A8"
      }],
      GUESTS: [{ id: "bear", name: "Gấu Mochi", unlockLevel: 1, accent: "#E7DEF2", bio: "" }],
      TREATS: [{ id: "cake", name: "Bánh Dâu Kem", emoji: "🍰", fx: "sparkle", unlockLevel: 1, desc: "" }],
      getLevelForServed: () => ({ level: 1, xp: 0, icon: "🌸", name: "Tiệm Bánh Hoa Sớm", sign: "✿ Mochi Café" }),
      getUnlockedGuests: () => [{ id: "bear", name: "Gấu Mochi", unlockLevel: 1, accent: "#E7DEF2" }],
      getUnlockedTreats: () => [{ id: "cake", name: "Bánh Dâu Kem", emoji: "🍰", fx: "sparkle", unlockLevel: 1 }],
      drawGuest: () => {},
      drawTreatOnPlate: () => {},
      drawFaceFeatures: () => {},
      drawHeart: () => {},
      drawStar: () => {},
      roundRect: (ctx, x, y, w, h) => { ctx.beginPath(); ctx.rect(x, y, w, h); }
    };
  }

  class CozyCafeGame {
    constructor(opts) {
      this.api = opts.api;
      this.canvas = opts.canvas;
      this.ctx = this.canvas.getContext("2d");
      this.overlayEl = opts.overlayEl;
      this.formEl = opts.formEl;
      this.inputEl = opts.inputEl;
      this.submitBtn = opts.submitBtn;
      this.hintBtn = opts.hintBtn;
      this.hintBarEl = opts.hintBarEl;
      this.traysEl = opts.traysEl;
      this.feedbackEl = opts.feedbackEl;
      this.fbWordEl = opts.fbWordEl;
      this.fbIpaEl = opts.fbIpaEl;
      this.fbRewardEl = opts.fbRewardEl;
      this.fbMeaningEl = opts.fbMeaningEl;
      this.fbExampleEl = opts.fbExampleEl;
      this.fbExampleViEl = opts.fbExampleViEl;
      this.fbScheduleEl = opts.fbScheduleEl;
      this.nextBtn = opts.nextBtn;
      this.hudServedEl = opts.hudServedEl;
      this.hudShardsEl = opts.hudShardsEl;
      this.hudOrderEl = opts.hudOrderEl;
      this.deckBadgeEl = opts.deckBadgeEl || null;
      this.fbDeckEl = opts.fbDeckEl || null;
      this.dockEl = opts.dockEl;
      this.orderTicketEl = opts.orderTicketEl || null;
      this.ticketIcoEl = opts.ticketIcoEl || null;
      this.ticketGuestEl = opts.ticketGuestEl || null;
      this.ticketRetryEl = opts.ticketRetryEl || null;
      this.ticketMeaningEl = opts.ticketMeaningEl || null;
      this.ticketTimerEl = opts.ticketTimerEl || null;
      this.ticketTimerFillEl = opts.ticketTimerFillEl || null;

      // Level strip UI
      this.levelBadgeEl = opts.levelBadgeEl || null;
      this.levelBarFillEl = opts.levelBarFillEl || null;
      this.levelXpTextEl = opts.levelXpTextEl || null;
      this.levelUnlockTextEl = opts.levelUnlockTextEl || null;
      this.levelSelectEl = opts.levelSelectEl || null;

      this.subMode = "type";   // "type" | "tray"
      this.paceMode = "chill"; // "chill" | "rush"

      this.active = false;
      this.rafId = null;
      this.lastTime = 0;
      this.width = 860;
      this.height = 338;
      this.dpr = 1;

      // Persistent café progression (Lv.1–Lv.40)
      this.progress = this._loadProgress();
      this.featuredGuestId = null;
      this.featuredTreatId = null;
      this.levelUpBanner = null; // { title, subtitle, timer }

      // Session state
      this.queue = [];
      this.currentWord = null;
      this.isRetry = false;
      this.usedHint = false;
      this.answered = false;
      this.needRetryCurrent = false;
      this.servedCount = 0;
      this.sessionShards = 0;
      this.sessionGold = 0;

      // Shuffle bags (only unlocked guests/treats)
      this.guestBag = [];
      this.treatBag = [];

      // Scene animation state
      const cat = getCatalog();
      this.phase = "idle";
      this.guestType = cat.GUESTS[0];
      this.treatType = cat.TREATS[0];
      this.guestX = -80;
      this.guestTargetX = 126;
      this.guestMood = "normal";
      this.chefMood = "normal";
      this.chefBakePulse = 0;
      this.trayProgress = 0;
      this.showServedTreat = false;
      this.tipJarPulse = 0;
      this.patience = 1.0;
      this.patienceSec = 20;
      this.blinkTimer = 2.4;
      this.isBlinking = false;
      this.particles = [];
      this.clouds = [
        { x: 0.16, y: 0.28, s: 0.88, spd: 0.010 },
        { x: 0.72, y: 0.45, s: 0.70, spd: 0.007 }
      ];
      this.ambientSeeds = Array.from({ length: 14 }, (_, i) => ({
        x: ((i * 37) % 100) / 100,
        y: ((i * 53) % 100) / 100,
        phase: i * 1.17,
        size: 0.7 + (i % 4) * 0.25,
        spd: 0.14 + (i % 5) * 0.045
      }));
      this.autoLeaveTimer = null;

      this._bindEvents();
      this._renderLevelStrip();
      this.resize();
    }

    /* ========================================================================
       TIẾN ĐỘ CẤP QUÁN (Lv.1–Lv.40) & LƯU TRỮ LOCALSTORAGE
       ======================================================================== */
    _loadProgress() {
      const base = {
        totalServed: 0,
        selectedSceneLevel: 1,
        seenGuests: {},
        seenTreats: {},
        updatedAt: Date.now()
      };
      try {
        const raw = localStorage.getItem(PROGRESS_KEY);
        if (raw) {
          const p = JSON.parse(raw);
          base.totalServed = Math.max(0, Math.floor(Number(p.totalServed || 0)));
          const unlockedLvl = getCatalog().getLevelForServed(base.totalServed).level;
          const sel = Math.floor(Number(p.selectedSceneLevel || unlockedLvl));
          base.selectedSceneLevel = Math.max(1, Math.min(unlockedLvl, sel));
          if (p.seenGuests && typeof p.seenGuests === "object") base.seenGuests = { ...p.seenGuests };
          if (p.seenTreats && typeof p.seenTreats === "object") base.seenTreats = { ...p.seenTreats };
        }
      } catch (_) {}
      return base;
    }

    _saveProgress() {
      this.progress.updatedAt = Date.now();
      try {
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(this.progress));
      } catch (_) {}
    }

    getUnlockedLevelObj() {
      return getCatalog().getLevelForServed(this.progress.totalServed);
    }

    getSceneTheme() {
      const cat = getCatalog();
      const maxLvl = this.getUnlockedLevelObj().level;
      const targetLvl = Math.max(1, Math.min(maxLvl, this.progress.selectedSceneLevel || 1));
      return cat.LEVELS.find((l) => l.level === targetLvl) || cat.LEVELS[0];
    }

    getProgressSnapshot() {
      const cat = getCatalog();
      const lvlObj = this.getUnlockedLevelObj();
      return {
        totalServed: this.progress.totalServed,
        unlockedLevel: lvlObj.level,
        selectedSceneLevel: this.progress.selectedSceneLevel,
        seenGuests: { ...this.progress.seenGuests },
        seenTreats: { ...this.progress.seenTreats },
        unlockedGuestsCount: cat.getUnlockedGuests(lvlObj.level).length,
        unlockedTreatsCount: cat.getUnlockedTreats(lvlObj.level).length,
        totalGuestsCount: cat.GUESTS.length,
        totalTreatsCount: cat.TREATS.length
      };
    }

    selectSceneLevel(lvlNum) {
      const maxLvl = this.getUnlockedLevelObj().level;
      const clamped = Math.max(1, Math.min(maxLvl, Number(lvlNum) || 1));
      this.progress.selectedSceneLevel = clamped;
      this._saveProgress();
      this._renderLevelStrip();
      this.draw();
    }

    inviteFeatured(guestId, treatId) {
      const cat = getCatalog();
      const maxLvl = this.getUnlockedLevelObj().level;
      if (guestId) {
        const g = cat.GUESTS.find((x) => x.id === guestId && x.unlockLevel <= maxLvl);
        if (g) this.featuredGuestId = g.id;
      }
      if (treatId) {
        const tr = cat.TREATS.find((x) => x.id === treatId && x.unlockLevel <= maxLvl);
        if (tr) this.featuredTreatId = tr.id;
      }
      if (this.active && !this.answered && this.currentWord) {
        if (this.featuredGuestId) {
          const g = cat.GUESTS.find((x) => x.id === this.featuredGuestId);
          if (g) this.guestType = g;
          this.featuredGuestId = null;
        }
        if (this.featuredTreatId) {
          const tr = cat.TREATS.find((x) => x.id === this.featuredTreatId);
          if (tr) this.treatType = tr;
          this.featuredTreatId = null;
        }
        this._syncOrderTicket();
        this.draw();
      }
    }

    _recordServedProgression(guestObj, treatObj) {
      const cat = getCatalog();
      const prevLevel = this.getUnlockedLevelObj().level;

      this.progress.totalServed += 1;
      if (guestObj && guestObj.id) {
        this.progress.seenGuests[guestObj.id] = (this.progress.seenGuests[guestObj.id] || 0) + 1;
      }
      if (treatObj && treatObj.id) {
        this.progress.seenTreats[treatObj.id] = (this.progress.seenTreats[treatObj.id] || 0) + 1;
      }

      const nextLevelObj = this.getUnlockedLevelObj();
      if (nextLevelObj.level > prevLevel) {
        this.progress.selectedSceneLevel = nextLevelObj.level;
        this.guestBag = [];
        this.treatBag = [];

        const newGuests = cat.GUESTS.filter((g) => g.unlockLevel > prevLevel && g.unlockLevel <= nextLevelObj.level);
        const newTreats = cat.TREATS.filter((tr) => tr.unlockLevel > prevLevel && tr.unlockLevel <= nextLevelObj.level);
        const unlockNames = [
          ...newGuests.map((g) => `🐾 ${g.name}`),
          ...newTreats.map((tr) => `${tr.emoji} ${tr.name}`)
        ].join(" · ");

        this.levelUpBanner = {
          title: `🎉 Lên cấp ${nextLevelObj.icon} Lv.${nextLevelObj.level} · ${nextLevelObj.name}!`,
          subtitle: unlockNames ? `Mở khóa mới: ${unlockNames}` : nextLevelObj.desc,
          timer: 4.5
        };
        this.api.playSfx("gold");
        this._spawnLevelUpConfetti();
      }

      this._saveProgress();
      this._renderLevelStrip();
    }

    _renderLevelStrip() {
      const cat = getCatalog();
      const lvlObj = this.getUnlockedLevelObj();
      const nextObj = cat.LEVELS.find((l) => l.level === lvlObj.level + 1) || null;
      const unlockedGuests = cat.getUnlockedGuests(lvlObj.level).length;
      const unlockedTreats = cat.getUnlockedTreats(lvlObj.level).length;

      if (this.levelBadgeEl) {
        this.levelBadgeEl.textContent = `${lvlObj.icon} Lv.${lvlObj.level} · ${lvlObj.name}`;
      }

      if (this.levelBarFillEl && this.levelXpTextEl) {
        if (!nextObj) {
          this.levelBarFillEl.style.width = "100%";
          this.levelXpTextEl.textContent = `MAX · ${this.progress.totalServed} món`;
        } else {
          const span = Math.max(1, nextObj.xp - lvlObj.xp);
          const cur = Math.max(0, this.progress.totalServed - lvlObj.xp);
          const pct = Math.min(100, Math.round((cur / span) * 100));
          this.levelBarFillEl.style.width = `${pct}%`;
          this.levelXpTextEl.textContent = `${this.progress.totalServed}/${nextObj.xp}`;
        }
      }

      if (this.levelUnlockTextEl) {
        this.levelUnlockTextEl.textContent = `🐾 ${unlockedGuests}/${cat.GUESTS.length} · 🍰 ${unlockedTreats}/${cat.TREATS.length}`;
      }

      if (this.levelSelectEl) {
        const curSel = this.progress.selectedSceneLevel || lvlObj.level;
        this.levelSelectEl.innerHTML = "";
        cat.LEVELS.forEach((l) => {
          if (l.level <= lvlObj.level) {
            const opt = document.createElement("option");
            opt.value = String(l.level);
            opt.textContent = `${l.icon} Lv.${l.level} · ${l.name}`;
            this.levelSelectEl.appendChild(opt);
          }
        });
        if (nextObj) {
          const lockOpt = document.createElement("option");
          lockOpt.value = "";
          lockOpt.disabled = true;
          lockOpt.textContent = `🔒 Lv.${nextObj.level} · ${nextObj.name} (${nextObj.xp} món)`;
          this.levelSelectEl.appendChild(lockOpt);
        }
        this.levelSelectEl.value = String(Math.min(curSel, lvlObj.level));
      }
    }

    _pickFromBag(bagName, sourceList, currentId) {
      const validIds = new Set(sourceList.map((item) => item.id));
      if (Array.isArray(this[bagName])) {
        this[bagName] = this[bagName].filter((item) => validIds.has(item.id));
      }
      if (!this[bagName] || !this[bagName].length) {
        this[bagName] = [...sourceList];
        for (let i = this[bagName].length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [this[bagName][i], this[bagName][j]] = [this[bagName][j], this[bagName][i]];
        }
        if (this[bagName].length > 1 && this[bagName][0].id === currentId) {
          const sw = 1 + Math.floor(Math.random() * (this[bagName].length - 1));
          [this[bagName][0], this[bagName][sw]] = [this[bagName][sw], this[bagName][0]];
        }
      }
      return this[bagName].shift();
    }

    _bindEvents() {
      window.addEventListener("resize", () => {
        if (this.active) this.resize();
      });

      this.inputEl.addEventListener("focus", () => {
        if (!this.active) return;
        this._ensureInputVisible();
      });

      this.inputEl.addEventListener("input", () => {
        if (!this.active || this.answered) return;
        this._ensureInputVisible(true);
        this.chefMood = "baking";
        this.chefBakePulse = 0.55;
        this._spawnBakeSparkle();
      });

      this.formEl.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!this.active || this.answered || !this.currentWord) return;
        const val = this.api.normalize(this.inputEl.value);
        if (!val) return;
        const ok = val === this.api.normalize(this.currentWord.word);
        this._evaluate(ok);
      });

      this.hintBtn.addEventListener("click", () => this.triggerHint());
      this.nextBtn.addEventListener("click", () => this.continueNext());

      if (this.levelSelectEl) {
        this.levelSelectEl.addEventListener("change", (e) => {
          const val = Number(e.target.value);
          if (val >= 1) this.selectSceneLevel(val);
        });
      }
    }

    resize() {
      if (!this.canvas || !this.canvas.parentElement) return;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const w = Math.max(300, Math.floor(rect.width));
      const h = w < 580 ? 296 : (window.innerHeight < 780 ? 304 : 318);
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = w;
      this.height = h;
      this.canvas.width = Math.floor(w * this.dpr);
      this.canvas.height = Math.floor(h * this.dpr);
      this.canvas.style.width = w + "px";
      this.canvas.style.height = h + "px";
      this.guestTargetX = w < 580 ? Math.max(72, w * 0.22) : Math.max(106, Math.min(136, w * 0.155));
      if (this.phase !== "entering" && this.guestX > 0) {
        this.guestX = this.guestTargetX;
      }
      this.draw();
    }

    setSubMode(mode) {
      this.subMode = mode === "tray" ? "tray" : "type";
      if (this.active) this.start();
    }

    setPaceMode(pace) {
      this.paceMode = pace === "rush" ? "rush" : "chill";
      if (this.active && this.phase === "waiting") {
        this.patience = 1.0;
        this._syncOrderTicket();
      }
    }

    start() {
      this.stop();
      this.active = true;
      this._renderLevelStrip();
      this.resize();
      const pool = this.api.getPlayPool();
      this.queue = pool.map((w) => ({ wordId: w.id, isRetry: false }));
      this.servedCount = 0;
      this.sessionShards = 0;
      this.sessionGold = 0;
      this.particles = [];
      this._startLoop();

      if (!this.queue.length) {
        this._showDoneState();
      } else {
        this.overlayEl.hidden = true;
        this.dockEl.hidden = false;
        this._bringNextGuest();
      }
      this._updateHud();
    }

    stop() {
      this.active = false;
      clearTimeout(this.autoLeaveTimer);
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    _startLoop() {
      this.lastTime = performance.now();
      if (this.rafId) cancelAnimationFrame(this.rafId);
      const tick = (now) => {
        if (!this.active) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
        this.lastTime = now;
        this.update(dt);
        this.draw();
        this.rafId = requestAnimationFrame(tick);
      };
      this.rafId = requestAnimationFrame(tick);
    }

    _showDoneState() {
      this.phase = "done";
      this.currentWord = null;
      this.dockEl.hidden = true;
      this.feedbackEl.hidden = true;
      this.overlayEl.hidden = false;
      const isPractice = this.api.isPracticeMode();
      this.overlayEl.innerHTML = `
        <div class="shooter-card-box">
          <div style="font-size:1.85rem; margin-bottom:4px;">🍰✨</div>
          <h3>${this.servedCount > 0 ? "Tiệm Bánh nghỉ giải lao rồi!" : "Hôm nay đã phục vụ hết từ đến hạn!"}</h3>
          <p>${this.servedCount > 0
            ? `Bạn đã phục vụ <strong>${this.servedCount} vị khách</strong> và nhận <strong>+${this.sessionShards} ✨</strong>${this.sessionGold > 0 ? ` (+${this.sessionGold} 🪙 Vàng)` : ""}.`
            : "Tất cả từ đã được xếp lịch SRS (1 → 3 → 7 → 14 → 30 ngày). Bạn có thể thêm từ mới hoặc mở tiệm ở chế độ Luyện tự do!"
          }</p>
          <div class="shooter-ov-btns">
            ${!isPractice ? `<button type="button" class="btn btn-primary btn-sm" data-cf-act="practice">🍀 Mở tiệm Luyện tự do</button>` : `<button type="button" class="btn btn-primary btn-sm" data-cf-act="restart">↻ Đón lượt khách mới</button>`}
            <button type="button" class="btn btn-sm" data-cf-act="addword">+ Thêm từ mới</button>
            <a href="index.html#avatar" class="btn btn-soft btn-sm" style="text-decoration:none;">👗 Mua đồ Bé Mây</a>
          </div>
        </div>
      `;
      this.overlayEl.querySelectorAll("[data-cf-act]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.cfAct;
          if (act === "practice") {
            this.api.enablePractice();
            this.start();
          } else if (act === "restart") {
            this.start();
          } else if (act === "addword") {
            this.api.openAddWord();
          }
        });
      });
    }

    _bringNextGuest() {
      clearTimeout(this.autoLeaveTimer);
      this.api.stopSpeech();
      this.answered = false;
      this.usedHint = false;
      this.needRetryCurrent = false;
      this.showServedTreat = false;
      this.trayProgress = 0;

      if (!this.queue.length) {
        this._showDoneState();
        return;
      }

      const next = this.queue.shift();
      const wordObj = this.api.findWord(next.wordId);
      if (!wordObj) {
        this._bringNextGuest();
        return;
      }

      const cat = getCatalog();
      const curLvl = this.getUnlockedLevelObj().level;
      const unlockedGuests = cat.getUnlockedGuests(curLvl);
      const unlockedTreats = cat.getUnlockedTreats(curLvl);

      this.currentWord = wordObj;
      this.isRetry = next.isRetry;

      if (this.featuredGuestId) {
        const fg = unlockedGuests.find((g) => g.id === this.featuredGuestId);
        this.guestType = fg || this._pickFromBag("guestBag", unlockedGuests, this.guestType.id);
        this.featuredGuestId = null;
      } else {
        this.guestType = this._pickFromBag("guestBag", unlockedGuests, this.guestType.id);
      }

      if (this.featuredTreatId) {
        const ft = unlockedTreats.find((tr) => tr.id === this.featuredTreatId);
        this.treatType = ft || this._pickFromBag("treatBag", unlockedTreats, this.treatType.id);
        this.featuredTreatId = null;
      } else {
        this.treatType = this._pickFromBag("treatBag", unlockedTreats, this.treatType.id);
      }

      this.guestX = -72;
      this.guestMood = "normal";
      this.chefMood = "normal";
      this.phase = "entering";
      this.patience = 1.0;

      this._renderOrderDock();
      this._updateHud();
    }

    retryCurrentOrder() {
      if (!this.currentWord) {
        this._bringNextGuest();
        return;
      }
      clearTimeout(this.autoLeaveTimer);
      this.api.stopSpeech();
      this.answered = false;
      this.usedHint = false;
      this.needRetryCurrent = false;
      this.isRetry = true;
      this.showServedTreat = false;
      this.trayProgress = 0;
      this.guestMood = "normal";
      this.chefMood = "normal";
      this.phase = "waiting";
      this.patience = 1.0;

      this._renderOrderDock();
      this._updateHud();
    }

    continueNext() {
      if (!this.active) return;
      if (this.needRetryCurrent) {
        this.retryCurrentOrder();
      } else {
        this._bringNextGuest();
      }
    }

    _ensureInputVisible(instant = false) {
      if (!this.dockEl || this.dockEl.hidden) return;
      const dockRect = this.dockEl.getBoundingClientRect();
      const padBottom = 24;
      const overflowBottom = dockRect.bottom - (window.innerHeight - padBottom);
      if (overflowBottom > 1) {
        window.scrollBy({ top: overflowBottom, behavior: instant ? "auto" : "smooth" });
        return;
      }
      if (dockRect.top < 10) {
        window.scrollBy({ top: dockRect.top - 14, behavior: instant ? "auto" : "smooth" });
      }
    }

    triggerHint() {
      if (!this.active || !this.currentWord || this.answered || this.subMode !== "type") return;
      this.usedHint = true;
      const w = this.currentWord.word;
      const masked = w[0] + " " + "_ ".repeat(Math.max(1, w.length - 1)).trim() + ` (${w.length} chữ)`;
      this.hintBarEl.textContent = `💡 Công thức gợi ý: ${masked}`;
      this.hintBarEl.hidden = false;
      this.inputEl.focus({ preventScroll: true });
      requestAnimationFrame(() => this._ensureInputVisible());
    }

    speakCurrent() {
      if (!this.currentWord) return;
      if (this.answered && this.currentWord.example && !this.needRetryCurrent) {
        this.api.speakWordAndExample(this.currentWord.word, this.currentWord.example);
      } else {
        this.api.speak(this.currentWord.word);
      }
    }

    refreshCurrentWord() {
      if (!this.active || !this.currentWord) return;
      const updated = this.api.findWord(this.currentWord.id);
      if (!updated) {
        this.skipAfterDelete(this.currentWord.id);
        return;
      }
      this.currentWord = updated;
      this._renderDeckBadge();
      this._syncOrderTicket(this.answered ? (this.needRetryCurrent ? "bad" : "ok") : "");
      if (this.answered) {
        this.fbWordEl.textContent = updated.word;
        this.fbIpaEl.textContent = updated.ipa || "";
        this.fbMeaningEl.textContent = `${this.treatType.emoji} ${this.guestType.name} gọi: ${updated.meaning}`;
        this.fbExampleEl.textContent = updated.example ? `“${updated.example}”` : "";
        this.fbExampleViEl.textContent = updated.exampleVi || "";
      } else if (this.subMode === "tray") {
        this._renderOrderDock();
      }
      this.draw();
    }

    skipAfterDelete(deletedId) {
      this.queue = this.queue.filter((x) => x.wordId !== deletedId);
      if (this.active && this.currentWord && this.currentWord.id === deletedId) {
        this._bringNextGuest();
      } else if (this.active) {
        this._updateHud();
      }
    }

    handleKeydown(e) {
      if (!this.active || !this.currentWord) return false;
      if (e.key === "Shift") {
        this.speakCurrent();
        return true;
      }
      if (this.answered && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        this.continueNext();
        return true;
      }
      if (!this.answered && this.subMode === "type" && e.key === "Tab") {
        e.preventDefault();
        this.triggerHint();
        return true;
      }
      const inInput = document.activeElement && (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA");
      if (!inInput && !this.answered && this.subMode === "tray" && ["1", "2", "3"].includes(e.key)) {
        const btn = this.traysEl.querySelectorAll(".cafe-tray-btn")[Number(e.key) - 1];
        if (btn) btn.click();
        return true;
      }
      return false;
    }

    _syncOrderTicket(status) {
      if (!this.orderTicketEl) return;
      if (!this.currentWord || this.phase === "done") {
        this.orderTicketEl.hidden = true;
        return;
      }
      this.orderTicketEl.hidden = false;
      this.orderTicketEl.className = "cafe-order-ticket"
        + (this.isRetry ? " is-retry" : "")
        + (status === "ok" ? " is-ok" : status === "bad" ? " is-bad" : "");
      if (this.ticketIcoEl) this.ticketIcoEl.textContent = this.treatType.emoji || "🍰";
      if (this.ticketGuestEl) {
        this.ticketGuestEl.textContent = `${this.guestType.name} gọi ${this.treatType.name}`;
      }
      if (this.ticketRetryEl) this.ticketRetryEl.hidden = !this.isRetry;
      if (this.ticketMeaningEl) this.ticketMeaningEl.textContent = this.currentWord.meaning || "";
      if (this.ticketTimerEl) {
        const showTimer = this.paceMode === "rush" && !this.answered;
        this.ticketTimerEl.hidden = !showTimer;
        if (showTimer && this.ticketTimerFillEl) {
          this.ticketTimerFillEl.style.width = `${Math.max(0, Math.min(100, this.patience * 100))}%`;
          this.ticketTimerFillEl.style.background = this.patience > 0.5 ? "#84A97E" : this.patience > 0.25 ? "#DFB95E" : "#CF848D";
        }
      }
    }

    _renderOrderDock() {
      this._syncOrderTicket();
      this.feedbackEl.hidden = true;
      this.hintBarEl.hidden = true;
      this.inputEl.value = "";
      this.inputEl.disabled = false;
      this.submitBtn.disabled = false;
      this.hintBtn.disabled = false;

      if (this.subMode === "type") {
        this.formEl.hidden = false;
        this.traysEl.hidden = true;
        this.inputEl.placeholder = `Gõ từ tiếng Anh để làm ${this.treatType.name}...`;
        setTimeout(() => {
          this.inputEl.focus({ preventScroll: true });
          this._ensureInputVisible();
        }, 25);
      } else {
        this.formEl.hidden = true;
        this.traysEl.hidden = false;
        const distractors = this.api.getAllWords()
          .filter((w) => w.id !== this.currentWord.id)
          .sort(() => Math.random() - 0.5)
          .slice(0, 2);
        const options = [this.currentWord, ...distractors].sort(() => Math.random() - 0.5);
        this.traysEl.innerHTML = "";
        options.forEach((opt, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "cafe-tray-btn";
          btn.dataset.optId = opt.id;
          btn.innerHTML = `<span class="mcq-key">${idx + 1}</span><span class="cafe-tray-word">${this.api.escapeHtml(opt.word)}</span><span class="cafe-tray-ico">${this.treatType.emoji}</span>`;
          btn.addEventListener("click", () => {
            if (this.answered) return;
            const ok = opt.id === this.currentWord.id;
            this.traysEl.querySelectorAll(".cafe-tray-btn").forEach((b) => {
              b.disabled = true;
              if (b.dataset.optId === this.currentWord.id) b.classList.add("correct");
              else if (b === btn && !ok) b.classList.add("wrong");
            });
            this._evaluate(ok);
          });
          this.traysEl.appendChild(btn);
        });
        setTimeout(() => this._ensureInputVisible(), 25);
      }
    }

    _evaluate(isCorrect, isTimeout = false) {
      if (this.answered || !this.currentWord) return;
      this.answered = true;
      const word = this.currentWord;
      let rewardText = "";
      let scheduleText = "";

      if (isCorrect) {
        this.needRetryCurrent = false;
        const res = this.api.recordCafeSuccess(word.id, {
          isRetry: this.isRetry,
          usedHint: this.usedHint,
          hardBonus: this.subMode === "type"
        });
        rewardText = res.rewardText;
        scheduleText = res.scheduleText;
        this.servedCount += 1;
        this.sessionShards += res.shards || 0;
        this.sessionGold += res.gold || 0;
        if (res.shards > 0 || res.gold > 0) this.tipJarPulse = 1.0;

        this._recordServedProgression(this.guestType, this.treatType);

        this.phase = "serving";
        this.trayProgress = 0;
        this.showServedTreat = true;
        this.chefMood = "happy";
        this.guestMood = "happy";

        this.api.speakWordAndExample(word.word, word.example);
        this._spawnHappyHearts(this.guestTargetX, this.height - 152);
        this.nextBtn.innerHTML = 'Đón khách tiếp <span class="kbd">Enter</span> →';
      } else {
        if (!this.isRetry) {
          this.api.recordCafeMiss(word.id);
        } else {
          this.api.playSfx("bad");
          this.api.resetComboOnly();
        }

        this.phase = "oops";
        this.chefMood = "oops";
        this.guestMood = "oops";
        this._spawnOopsPuff(this.width * 0.56, this.height - 92);
        this.api.speak(word.word);

        if (this.subMode === "type" && !isTimeout) {
          this.needRetryCurrent = true;
          scheduleText = this.api.isPracticeMode()
            ? "↺ Bấm Enter để làm lại món này cho nhớ từ nhé!"
            : `↺ Bấm Enter để gõ lại từ này · Về Hộp 0 (ôn lại ${this.api.formatDateShort(word.dueDate)})`;
          this.nextBtn.innerHTML = 'Làm lại món này <span class="kbd">Enter</span> ↺';
        } else {
          this.needRetryCurrent = false;
          if (!this.api.isPracticeMode()) {
            const pos = Math.min(2, this.queue.length);
            this.queue.splice(pos, 0, { wordId: word.id, isRetry: true });
            scheduleText = isTimeout
              ? `⏱ Khách chờ lâu quá rồi · Về Hộp 0 (ôn lại ${this.api.formatDateShort(word.dueDate)})`
              : `🔁 Về Hộp 0 · Nhắc lại trong phiên & ôn sau 1 ngày (${this.api.formatDateShort(word.dueDate)})`;
          } else {
            scheduleText = "🍀 Xem kỹ từ rồi đón khách tiếp nhé!";
          }
          this.nextBtn.innerHTML = 'Đón khách tiếp <span class="kbd">Enter</span> →';
        }
        rewardText = isTimeout ? "⏱ Hết giờ · 0 ✨" : "0 ✨ · Mất chuỗi Combo";
      }

      this._syncOrderTicket(isCorrect ? "ok" : "bad");
      this.feedbackEl.hidden = false;
      this.feedbackEl.className = `feedback-box ${isCorrect ? "ok" : "bad"}`;
      this.fbWordEl.textContent = word.word;
      this.fbIpaEl.textContent = word.ipa || "";
      this.fbRewardEl.textContent = rewardText;
      this.fbMeaningEl.textContent = `${this.treatType.emoji} ${this.guestType.name} gọi: ${word.meaning}`;
      this.fbExampleEl.textContent = word.example ? `“${word.example}”` : "";
      this.fbExampleViEl.textContent = word.exampleVi || "";
      this.fbScheduleEl.textContent = scheduleText;

      this.inputEl.disabled = true;
      this.inputEl.blur();
      this.submitBtn.disabled = true;
      this.hintBtn.disabled = true;
      this._updateHud();

      requestAnimationFrame(() => {
        const rect = this.feedbackEl.getBoundingClientRect();
        const overflow = rect.bottom - (window.innerHeight - 18);
        if (overflow > 0) {
          window.scrollBy({ top: overflow, behavior: "smooth" });
        }
      });
    }

    _updateHud() {
      if (this.hudServedEl) this.hudServedEl.textContent = `🍰 Đã phục vụ: ${this.servedCount}`;
      if (this.hudShardsEl) this.hudShardsEl.textContent = `✨ +${this.sessionShards}`;
      const left = this.queue.length + (this.currentWord && !this.answered ? 1 : 0);
      if (this.hudOrderEl) this.hudOrderEl.textContent = `Khách chờ: ${left}`;
      this._renderDeckBadge();
    }

    _renderDeckBadge() {
      const showAll = this.api && typeof this.api.isAllDecks === "function" && this.api.isAllDecks();
      const deckName = (showAll && this.currentWord && typeof this.api.getDeckName === "function")
        ? this.api.getDeckName(this.currentWord.deckId)
        : "";
      if (this.deckBadgeEl) {
        if (deckName) {
          this.deckBadgeEl.textContent = `🏷️ ${deckName}`;
          this.deckBadgeEl.title = `Bộ từ: ${deckName}`;
          this.deckBadgeEl.hidden = false;
        } else {
          this.deckBadgeEl.hidden = true;
        }
      }
      if (this.fbDeckEl) {
        if (deckName) {
          this.fbDeckEl.textContent = `🏷️ Bộ: ${deckName}`;
          this.fbDeckEl.title = `Bộ từ: ${deckName}`;
          this.fbDeckEl.hidden = false;
        } else {
          this.fbDeckEl.hidden = true;
        }
      }
    }

    _spawnBakeSparkle() {
      const chefX = this._getChefX();
      const cy = this.height - 102;
      const colors = ["#F4D27A", "#F2BAC4", "#A9CCA3", "#B5CFE6"];
      for (let i = 0; i < 3; i++) {
        this.particles.push({
          x: chefX - 42 + (Math.random() - 0.5) * 32,
          y: cy + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 34,
          vy: -22 - Math.random() * 26,
          size: 4 + Math.random() * 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          shape: "star",
          life: 0.55,
          maxLife: 0.55
        });
      }
    }

    _spawnHappyHearts(x, y) {
      const colors = ["#EFA2B0", "#F4CF74", "#A2C79B", "#F6B8C4"];
      for (let i = 0; i < 10; i++) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 48,
          y: y + (Math.random() - 0.5) * 18,
          vx: (Math.random() - 0.5) * 42,
          vy: -36 - Math.random() * 44,
          size: 7 + Math.random() * 4,
          color: colors[i % colors.length],
          shape: i % 2 === 0 ? "heart" : "star",
          life: 1.05 + Math.random() * 0.35,
          maxLife: 1.4
        });
      }
    }

    _spawnLevelUpConfetti() {
      const colors = ["#F5CF6B", "#F3B6C4", "#A6CBA0", "#B4D4EE", "#D7C2EC"];
      for (let i = 0; i < 24; i++) {
        this.particles.push({
          x: this.width * (0.2 + Math.random() * 0.6),
          y: this.height * 0.48 + (Math.random() - 0.5) * 30,
          vx: (Math.random() - 0.5) * 120,
          vy: -75 - Math.random() * 75,
          size: 5 + Math.random() * 4.5,
          color: colors[i % colors.length],
          shape: i % 3 === 0 ? "heart" : "star",
          life: 1.7 + Math.random() * 0.6,
          maxLife: 2.3
        });
      }
    }

    _spawnOopsPuff(x, y) {
      for (let i = 0; i < 7; i++) {
        this.particles.push({
          x: x + (Math.random() - 0.5) * 32,
          y: y + (Math.random() - 0.5) * 10,
          vx: (Math.random() - 0.5) * 34,
          vy: -18 - Math.random() * 24,
          size: 8 + Math.random() * 6,
          color: "#E8E0D4",
          shape: "puff",
          life: 0.85,
          maxLife: 0.85
        });
      }
    }

    _getChefX() {
      return this.width < 580 ? this.width - 76 : Math.max(this.width - 122, this.width * 0.84);
    }

    update(dt) {
      this.clouds.forEach((c) => {
        c.x += c.spd * dt;
        if (c.x > 1.25) c.x = -0.25;
      });

      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0) {
        if (!this.isBlinking) {
          this.isBlinking = true;
          this.blinkTimer = 0.13;
        } else {
          this.isBlinking = false;
          this.blinkTimer = 2.6 + Math.random() * 2.4;
        }
      }

      if (this.chefBakePulse > 0) {
        this.chefBakePulse = Math.max(0, this.chefBakePulse - dt);
        if (this.chefBakePulse === 0 && this.chefMood === "baking") {
          this.chefMood = "normal";
        }
      }

      if (this.tipJarPulse > 0) {
        this.tipJarPulse = Math.max(0, this.tipJarPulse - dt * 1.6);
      }

      if (this.levelUpBanner) {
        this.levelUpBanner.timer -= dt;
        if (this.levelUpBanner.timer <= 0) this.levelUpBanner = null;
      }

      if (this.phase === "entering") {
        this.guestX += (this.guestTargetX - this.guestX) * Math.min(1, dt * 7.5);
        if (Math.abs(this.guestX - this.guestTargetX) < 1.5) {
          this.guestX = this.guestTargetX;
          this.phase = "waiting";
        }
      }

      if (this.phase === "waiting" && this.paceMode === "rush" && !this.answered && !document.querySelector(".modal-backdrop.open")) {
        this.patience = Math.max(0, this.patience - dt / this.patienceSec);
        if (this.ticketTimerEl && !this.ticketTimerEl.hidden && this.ticketTimerFillEl) {
          this.ticketTimerFillEl.style.width = `${Math.max(0, this.patience * 100)}%`;
          this.ticketTimerFillEl.style.background = this.patience > 0.5 ? "#84A97E" : this.patience > 0.25 ? "#DFB95E" : "#CF848D";
        }
        if (this.patience < 0.3) this.guestMood = "impatient";
        if (this.patience <= 0) {
          this._evaluate(false, true);
        }
      }

      if (this.phase === "serving") {
        this.trayProgress = Math.min(1, this.trayProgress + dt * 2.55);
        if (this.trayProgress >= 1) {
          this.phase = "happy";
        }
      }

      for (const p of this.particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.life -= dt;
      }
      this.particles = this.particles.filter((p) => p.life > 0);
    }

    draw() {
      const ctx = this.ctx;
      const cat = getCatalog();
      const theme = this.getSceneTheme();
      const w = this.width;
      const h = this.height;
      const t = performance.now() / 1000;
      const counterY = h - 66;
      const chefX = this._getChefX();

      ctx.save();
      ctx.scale(this.dpr, this.dpr);

      // 1. Level-themed Wallpaper Pattern + Wainscoting (6 gentle pastel textures!)
      this._drawWallpaper(ctx, w, h, counterY, theme);

      // 2. Cozy Arched Window (level sky, hills, clouds & ambient weather!)
      this._drawWindow(ctx, w * 0.56, 42, 142, h <= 306 ? 134 : 138, t, theme);

      // 3. Level-Themed Wall Shelf + Wall Clock (Lv.1 default, Lv.2-Lv.40 custom!)
      if (w >= 620) {
        const stMod = global.CozyCafeStations;
        if (!(stMod && typeof stMod.drawWallShelf === "function" && stMod.drawWallShelf(ctx, 56, 86, t, theme))) {
          this._drawWallShelf(ctx, 56, 86);
        }
        if (!(stMod && typeof stMod.drawWallClock === "function" && stMod.drawWallClock(ctx, 118, 66, t, theme))) {
          this._drawWallClock(ctx, 118, 66, t);
        }
      }

      // 3.5. Progressive Level Wall Decor (Lv.1-Lv.10+, behind awning & characters)
      if (global.CozyCafeDecor && typeof global.CozyCafeDecor.drawWallDecor === "function") {
        global.CozyCafeDecor.drawWallDecor(ctx, { w, h, counterY, chefX, t, theme });
      }

      // 4. Swaying Warm Pendant Lamps (8 distinct lamp styles across levels!)
      this._drawPendantLamp(ctx, w < 580 ? 44 : 172, 22, t, theme.lampA, theme);
      if (w >= 580) {
        this._drawPendantLamp(ctx, chefX - 44, 22, t + 1.4, theme.lampB, theme);
      }

      // 5. Cute Hanging Café Sign (frame & tint adapt to level!)
      if (w >= 520) {
        const stMod = global.CozyCafeStations;
        if (!(stMod && typeof stMod.drawCafeSign === "function" && stMod.drawCafeSign(ctx, w - 74, 48, theme))) {
          this._drawCafeSign(ctx, w - 74, 48, theme.sign);
        }
      }

      // 6. Scalloped Pastel Striped Awning
      this._drawAwning(ctx, w, theme);

      // 7. Level-Themed Drink / Espresso Station (Lv.1 default, Lv.2-Lv.40 custom!)
      if (w >= 640) {
        const drewCustomMach = global.CozyCafeStations
          && typeof global.CozyCafeStations.drawDrinkMachine === "function"
          && global.CozyCafeStations.drawDrinkMachine(ctx, w - 38, counterY, t, theme);
        if (!drewCustomMach) {
          this._drawEspressoMachine(ctx, w - 38, counterY, t);
        }
      }

      // 8. Nhân vật bán hàng: Bé Mây nguyên bản (đúng bộ đồ, kiểu tóc & phụ kiện đang mặc)
      const drewBeMay = global.CozyCafeBeMay
        && typeof global.CozyCafeBeMay.drawShopkeeper === "function"
        && global.CozyCafeBeMay.drawShopkeeper(ctx, chefX, counterY, t, this.chefMood, this.isBlinking);
      if (!drewBeMay && !global.CozyCafeBeMay) {
        this._drawChefBear(ctx, chefX, counterY - 26, t, theme);
      }

      // 9. Cute Animal Guest (32 species from catalog!)
      if (this.phase !== "done" && this.currentWord) {
        const hop = this.phase === "entering"
          ? Math.abs(Math.sin(t * 11)) * 7
          : this.guestMood === "happy"
            ? Math.abs(Math.sin(t * 6.5)) * 6
            : Math.sin(t * 2.5) * 1.8;
        cat.drawGuest(ctx, this.guestX, counterY - 26 - hop, this.guestType.id, this.guestMood, this.isBlinking);
      }

      // 10. Clean Warm Wooden Counter + Lace Coaster Mat
      this._drawCounter(ctx, w, h, counterY, theme);
      const coasterX = Math.min(w * 0.43, this.guestTargetX + 86);
      this._drawCoaster(ctx, coasterX, counterY + 7);

      // 11. Level-Themed Pastry Display Case (Lv.1 default, Lv.2-Lv.40 custom!)
      if (w >= 640) {
        const drewCustomCase = global.CozyCafeStations
          && typeof global.CozyCafeStations.drawPastryCase === "function"
          && global.CozyCafeStations.drawPastryCase(ctx, chefX - 122, counterY + 2, t, theme);
        if (!drewCustomCase) {
          this._drawPastryCase(ctx, chefX - 122, counterY + 2);
        }
      }

      // 12. Level-Themed Corner Prop + Star Tip Jar (Lv.1 default, Lv.2-Lv.40 custom!)
      {
        const stMod = global.CozyCafeStations;
        if (!(stMod && typeof stMod.drawCornerProp === "function" && stMod.drawCornerProp(ctx, 30, counterY + 2, t, theme))) {
          this._drawMiniPlant(ctx, 30, counterY + 2);
        }
        if (w >= 540) {
          if (!(stMod && typeof stMod.drawTipJar === "function" && stMod.drawTipJar(ctx, this.guestTargetX + 158, counterY + 3, t, theme, this.sessionShards, this.tipJarPulse))) {
            this._drawTipJar(ctx, this.guestTargetX + 158, counterY + 3, t);
          }
        }
      }

      // 13. Sliding / Served Detailed Treat or Mixing Bowl
      if (this.showServedTreat) {
        const startX = chefX - 46;
        const endX = coasterX;
        const ease = 1 - Math.pow(1 - this.trayProgress, 3);
        const tx = startX + (endX - startX) * ease;
        cat.drawTreatOnPlate(ctx, tx, counterY - 8, this.treatType.id, t, this.treatType.fx);
      } else if (this.chefMood === "baking") {
        this._drawMixingBowl(ctx, chefX - 46, counterY - 6, t);
      }

      // 14. Guest & Treat Nameplate on counter front
      if (this.phase !== "done" && this.currentWord && this.guestX > 20) {
        this._drawGuestTag(ctx, this.guestX, counterY + 36);
      }

      // 15. Compact Mini Thought Bubble beside guest (leaves window & wall 100% clear!)
      if (this.phase !== "done" && this.currentWord && this.guestX > 20) {
        this._drawMiniThoughtBubble(ctx, counterY, t);
      }

      // 16. Celebration Particles
      for (const p of this.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        if (p.shape === "heart") cat.drawHeart(ctx, p.x, p.y, p.size);
        else if (p.shape === "star") cat.drawStar(ctx, p.x, p.y, p.size);
        else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 17. Level-Up Celebration Ribbon Banner
      if (this.levelUpBanner) {
        this._drawLevelUpBanner(ctx, w, counterY);
      }

      ctx.restore();
    }

    _drawLevelUpBanner(ctx, w, counterY) {
      const cat = getCatalog();
      const b = this.levelUpBanner;
      const alpha = Math.min(1, b.timer < 0.7 ? b.timer / 0.7 : 1);
      const bw = Math.min(w - 28, 430);
      const bh = 46;
      const bx = (w - bw) / 2;
      const by = counterY + 12;

      ctx.save();
      ctx.globalAlpha = alpha;
      cat.roundRect(ctx, bx, by, bw, bh, 12);
      ctx.fillStyle = "#FFF8E3";
      ctx.fill();
      ctx.strokeStyle = "#D4A847";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = '800 12.5px "Quicksand", sans-serif';
      ctx.fillStyle = "#5A4015";
      ctx.fillText(b.title, w / 2, by + 17);

      ctx.font = '700 11px "Quicksand", sans-serif';
      ctx.fillStyle = "#7B5F32";
      const sub = b.subtitle.length > 58 ? b.subtitle.slice(0, 56) + "…" : b.subtitle;
      ctx.fillText(sub, w / 2, by + 35);
      ctx.restore();
    }

    /* ========================================================================
       BACKGROUND ARCHITECTURE & LEVEL-THEMED WINDOW WEATHER
       ======================================================================== */
    _drawAwning(ctx, w, theme) {
      const stripeW = 34;
      const awH = 24;
      const count = Math.ceil(w / stripeW) + 1;
      for (let i = 0; i < count; i++) {
        const x = i * stripeW;
        ctx.fillStyle = i % 2 === 0 ? theme.awningA : theme.awningB;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + stripeW, 0);
        ctx.lineTo(x + stripeW, awH - 6);
        ctx.arc(x + stripeW / 2, awH - 6, stripeW / 2, 0, Math.PI);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#9C806D";
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
      ctx.save();
      ctx.strokeStyle = "rgba(156, 128, 109, 0.25)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, awH - 7);
      ctx.lineTo(w, awH - 7);
      ctx.stroke();
      ctx.restore();
    }

    _drawWallpaper(ctx, w, h, counterY, theme) {
      const lvl = Number((theme && theme.level) || 1);
      const cat = getCatalog();

      // Base pastel wall color
      ctx.fillStyle = theme.wall;
      ctx.fillRect(0, 0, w, h);

      // 6 ultra-gentle wallpaper patterns (low opacity, zero visual clutter)
      ctx.save();
      ctx.fillStyle = theme.stripe;
      ctx.strokeStyle = theme.stripe;

      const patternIdx = (
        [3, 7, 14, 18, 26, 32, 39].includes(lvl) ? 1           // Soft polka dots
        : [4, 11, 16, 23, 31, 36].includes(lvl) ? 2            // Fine pastel gingham check
        : [5, 12, 22, 29, 35, 38].includes(lvl) ? 3            // Soft scalloped silk waves
        : [10, 17, 19, 25, 28, 30, 34, 37, 40].includes(lvl) ? 4 // Subtle twilight star dust
        : [9, 15, 21, 24, 27, 33].includes(lvl) ? 5            // Fine cream ceramic / paneling grid
        : 0                                                     // Classic cozy vertical stripes (Lv.1,2,6,8,13,20)
      );

      if (patternIdx === 0) {
        for (let x = 0; x < w; x += 38) {
          ctx.fillRect(x, 0, 15, counterY);
        }
      } else if (patternIdx === 1) {
        for (let y = 32; y < counterY - 54; y += 30) {
          const off = (Math.floor(y / 30) % 2) * 18;
          for (let x = 14 + off; x < w; x += 36) {
            ctx.beginPath(); ctx.arc(x, y, 4.2, 0, Math.PI * 2); ctx.fill();
          }
        }
      } else if (patternIdx === 2) {
        for (let x = 0; x < w; x += 40) ctx.fillRect(x, 0, 12, counterY - 54);
        ctx.globalAlpha = 0.55;
        for (let y = 26; y < counterY - 54; y += 40) ctx.fillRect(0, y, w, 10);
      } else if (patternIdx === 3) {
        ctx.lineWidth = 1.4;
        for (let y = 44; y < counterY - 50; y += 32) {
          ctx.beginPath();
          for (let x = 0; x < w + 32; x += 32) {
            ctx.arc(x, y, 16, Math.PI, 0, false);
          }
          ctx.stroke();
        }
      } else if (patternIdx === 4) {
        for (let y = 38; y < counterY - 56; y += 36) {
          const off = (Math.floor(y / 36) % 2) * 24;
          for (let x = 18 + off; x < w; x += 48) {
            cat.drawStar(ctx, x, y, 4.2);
          }
        }
      } else {
        ctx.lineWidth = 1.1;
        for (let y = 30; y < counterY - 54; y += 26) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
          const off = (Math.floor(y / 26) % 2) * 24;
          for (let x = off; x < w; x += 48) {
            ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 26); ctx.stroke();
          }
        }
      }
      ctx.restore();

      // Wainscoting lower wall band + delicate molding trim
      ctx.fillStyle = theme.wainscot;
      ctx.fillRect(0, counterY - 54, w, 54);
      ctx.strokeStyle = [20, 30, 40].includes(lvl) ? "rgba(207, 162, 73, 0.48)" : "rgba(182, 157, 132, 0.36)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(0, counterY - 54); ctx.lineTo(w, counterY - 54);
      ctx.stroke();
      // Subtle lower dado rail accent for higher levels
      if (lvl >= 7) {
        ctx.strokeStyle = "rgba(182, 157, 132, 0.18)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, counterY - 48); ctx.lineTo(w, counterY - 48);
        ctx.stroke();
      }
    }

    _drawPendantLamp(ctx, x, topY, t, shadeColor, theme) {
      const cat = getCatalog();
      const lvl = Number((theme && theme.level) || 1);
      const sway = Math.sin(t * 1.4) * 0.032;
      ctx.save();
      ctx.translate(x, topY);
      ctx.rotate(sway);

      const cordInk = [20, 21, 27, 30, 34, 37, 40].includes(lvl) ? "#CFA249" : "#B69D84";
      ctx.strokeStyle = cordInk;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 21);
      ctx.stroke();

      const halo = ctx.createRadialGradient(0, 34, 4, 0, 34, 36);
      halo.addColorStop(0, "rgba(252, 232, 168, 0.44)");
      halo.addColorStop(1, "rgba(252, 232, 168, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(0, 34, 36, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = "#7D6252";
      ctx.lineWidth = 1.45;

      // 8 distinct pendant lamp designs across levels!
      if ([2, 11, 15, 26, 32, 33].includes(lvl)) {
        // Woven rattan / bamboo cone lamp
        ctx.fillStyle = "#FFF5CC"; ctx.beginPath(); ctx.arc(0, 34, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = shadeColor;
        ctx.beginPath(); ctx.moveTo(-5, 19); ctx.lineTo(5, 19); ctx.lineTo(15, 33); ctx.lineTo(-15, 33); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "rgba(125, 98, 82, 0.35)"; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(-10, 26); ctx.lineTo(10, 26); ctx.stroke();
      } else if ([3, 6, 16, 18, 36, 39].includes(lvl)) {
        // Scalloped tulip flower-petal lamp
        ctx.fillStyle = "#FFF5CC"; ctx.beginPath(); ctx.arc(0, 35, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = shadeColor;
        ctx.beginPath();
        ctx.moveTo(-13, 32); ctx.quadraticCurveTo(-11, 18, 0, 18); ctx.quadraticCurveTo(11, 18, 13, 32);
        ctx.quadraticCurveTo(7, 36, 0, 32); ctx.quadraticCurveTo(-7, 36, -13, 32); ctx.closePath();
        ctx.fill(); ctx.stroke();
      } else if ([6, 13, 29, 35].includes(lvl)) {
        // Warm glowing paper lantern pendant
        ctx.fillStyle = shadeColor;
        ctx.beginPath(); ctx.ellipse(0, 30, 11, 12.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#8C6248";
        ctx.fillRect(-5, 17, 10, 3); ctx.fillRect(-4.5, 42, 9, 2.5);
      } else if ([5, 12, 22, 24, 38].includes(lvl)) {
        // Frosted milk-glass orb globe lamp
        ctx.fillStyle = "#D4B384"; ctx.fillRect(-4, 18, 8, 5); ctx.strokeRect(-4, 18, 8, 5);
        ctx.fillStyle = "#FFFDF6";
        ctx.beginPath(); ctx.arc(0, 31, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = shadeColor; ctx.globalAlpha = 0.45;
        ctx.beginPath(); ctx.arc(0, 31, 8.5, 0, Math.PI * 2); ctx.fill();
      } else if ([10, 17, 19, 28, 37].includes(lvl)) {
        // Celestial crystal star-drop lamp
        ctx.fillStyle = "#FFF5C8";
        ctx.beginPath(); ctx.arc(0, 30, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#F5CF6B";
        cat.drawStar(ctx, 0, 30, 6);
        ctx.fillStyle = shadeColor;
        ctx.beginPath(); ctx.arc(0, 21, 7, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      } else if ([9, 21, 23, 25, 27, 31, 34].includes(lvl)) {
        // Vintage brass library/railway bell lamp
        ctx.fillStyle = "#FFF5CC"; ctx.beginPath(); ctx.arc(0, 34, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = shadeColor;
        ctx.strokeStyle = "#9C7842"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-4, 18); ctx.lineTo(4, 18); ctx.quadraticCurveTo(9, 25, 15, 32);
        ctx.lineTo(-15, 32); ctx.quadraticCurveTo(-9, 25, -4, 18); ctx.closePath();
        ctx.fill(); ctx.stroke();
      } else if (lvl === 20 || lvl === 30 || lvl >= 40) {
        // Mini gilded royal crystal chandelier
        ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-13, 28); ctx.quadraticCurveTo(0, 35, 13, 28);
        ctx.moveTo(0, 19); ctx.lineTo(0, 33);
        ctx.stroke();
        [-13, 0, 13].forEach((cx, i) => {
          const cy = i === 1 ? 31 : 26;
          ctx.fillStyle = "#FFF8CC";
          ctx.beginPath(); ctx.arc(cx, cy - 3, 3.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#F5CF6B";
          ctx.fillRect(cx - 2.5, cy, 5, 3);
        });
      } else {
        // Classic cozy pastel dome (Lv.1, 4, 7, 8, 14)
        ctx.fillStyle = "#FFF5CC";
        ctx.beginPath(); ctx.arc(0, 32, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = shadeColor;
        ctx.beginPath(); ctx.arc(0, 31, 14, Math.PI, 0); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }

    _drawWallClock(ctx, x, y, t) {
      ctx.save();
      ctx.globalAlpha = 0.82;
      ctx.fillStyle = "#FFFDF8";
      ctx.strokeStyle = "#B89E83";
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(x, y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = "#B89E83";
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.beginPath();
        ctx.arc(x + Math.cos(a) * 11, y + Math.sin(a) * 11, 1.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = "#8C715B";
      ctx.lineWidth = 1.6;
      ctx.lineCap = "round";
      const minAng = -Math.PI / 2 + (t * 0.08);
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x + 6, y - 4);
      ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(minAng) * 9, y + Math.sin(minAng) * 9);
      ctx.stroke();
      ctx.restore();
    }

    _drawWallShelf(ctx, x, y) {
      const cat = getCatalog();
      ctx.save();
      ctx.globalAlpha = 0.85;
      cat.roundRect(ctx, x - 36, y, 72, 7, 3.5);
      ctx.fillStyle = "#E7D2B6";
      ctx.fill();
      ctx.strokeStyle = "#B3987E";
      ctx.lineWidth = 1.3;
      ctx.stroke();

      cat.roundRect(ctx, x - 26, y - 18, 16, 18, 4);
      ctx.fillStyle = "#DCEAD8"; ctx.fill(); ctx.stroke();
      cat.roundRect(ctx, x - 24, y - 22, 12, 4, 2);
      ctx.fillStyle = "#C9A882"; ctx.fill(); ctx.stroke();

      cat.roundRect(ctx, x - 4, y - 15, 14, 15, 4);
      ctx.fillStyle = "#F7DFE4"; ctx.fill(); ctx.stroke();
      cat.roundRect(ctx, x - 2, y - 19, 10, 4, 2);
      ctx.fillStyle = "#C9A882"; ctx.fill(); ctx.stroke();

      cat.roundRect(ctx, x + 16, y - 12, 12, 12, 3);
      ctx.fillStyle = "#E8C9B5"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#A4C49E";
      ctx.beginPath();
      ctx.ellipse(x + 20, y - 15, 4.5, 2.5, -0.4, 0, Math.PI * 2);
      ctx.ellipse(x + 26, y - 13, 4.5, 2.5, 0.5, 0, Math.PI * 2);
      ctx.ellipse(x + 30, y - 7, 3.8, 2.2, 0.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawWindow(ctx, cx, topY, ww, wh, t, theme) {
      const cat = getCatalog();
      const style = theme.windowStyle || "arch_bloom";
      const isNight = theme.weather === "stars" || theme.weather === "aurora" || theme.weather === "lantern" || theme.weather === "firefly";

      ctx.save();

      // 1. Trace window shape & fill sky gradient
      const box = (typeof cat.traceWindowPath === "function")
        ? cat.traceWindowPath(ctx, style, cx, topY, ww, wh)
        : (() => {
            const archR = ww * 0.46;
            ctx.beginPath();
            ctx.arc(cx, topY + archR, archR, Math.PI, 0);
            ctx.lineTo(cx + archR, topY + wh);
            ctx.lineTo(cx - archR, topY + wh);
            ctx.closePath();
            return { left: cx - archR, right: cx + archR, top: topY, bottom: topY + wh, r: archR, isRound: false };
          })();

      const winW = box.right - box.left;
      const winH = box.bottom - box.top;

      const sky = ctx.createLinearGradient(cx, box.top, cx, box.bottom);
      sky.addColorStop(0, theme.skyTop);
      sky.addColorStop(0.62, theme.skyMid);
      sky.addColorStop(1, theme.skyBot);
      ctx.fillStyle = sky;
      ctx.fill();

      // 2. Clip sky, hills, clouds, weather & soft sunbeams INSIDE the glass
      ctx.save();
      ctx.clip();

      if (theme.weather === "aurora") {
        ctx.save();
        ctx.globalAlpha = 0.44;
        const ag = ctx.createLinearGradient(box.left, box.top + 18, box.right, box.top + 78);
        ag.addColorStop(0, "#9DE5D8");
        ag.addColorStop(0.5, "#C7B2F2");
        ag.addColorStop(1, "#F2B6D6");
        ctx.strokeStyle = ag;
        ctx.lineWidth = 14;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(box.left - 8, box.top + 40 + Math.sin(t) * 6);
        ctx.bezierCurveTo(cx - 12, box.top + 16 + Math.cos(t * 0.8) * 8, cx + 16, box.top + 60 + Math.sin(t * 1.1) * 7, box.right + 8, box.top + 30);
        ctx.stroke();
        ctx.restore();
      }

      if (isNight) {
        ctx.fillStyle = "#FFF3C2";
        ctx.beginPath();
        ctx.arc(cx + winW * 0.18, box.top + winH * 0.25, 10.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = theme.skyTop;
        ctx.beginPath();
        ctx.arc(cx + winW * 0.18 + 5, box.top + winH * 0.25 - 3, 9, 0, Math.PI * 2);
        ctx.fill();
        this.ambientSeeds.slice(0, 9).forEach((s) => {
          const sx = box.left + 8 + s.x * (winW - 16);
          const sy = box.top + 12 + s.y * (winH * 0.56);
          ctx.save();
          ctx.globalAlpha = 0.45 + 0.5 * Math.sin(t * 2.6 + s.phase);
          ctx.fillStyle = "#FFF7CC";
          cat.drawStar(ctx, sx, sy, 2.4 * s.size);
          ctx.restore();
        });
      }

      // Unique outdoor landscape for each level (Lv.1-Lv.20, zero repetition!)
      if (global.CozyCafeDecor && typeof global.CozyCafeDecor.drawWindowScenery === "function") {
        global.CozyCafeDecor.drawWindowScenery(ctx, box, t, theme, false);
      } else {
        ctx.fillStyle = theme.hill;
        ctx.beginPath();
        ctx.arc(cx - winW * 0.22, box.bottom + 10, winW * 0.44, Math.PI, 0);
        ctx.arc(cx + winW * 0.28, box.bottom + 14, winW * 0.42, Math.PI, 0);
        ctx.fill();
      }

      if (!isNight) {
        for (const c of this.clouds) {
          const clX = box.left + c.x * winW;
          const clY = box.top + 24 + c.y * (winH * 0.38);
          ctx.fillStyle = "rgba(255, 253, 249, 0.88)";
          ctx.beginPath();
          ctx.arc(clX - 10 * c.s, clY, 9 * c.s, 0, Math.PI * 2);
          ctx.arc(clX, clY - 4 * c.s, 11 * c.s, 0, Math.PI * 2);
          ctx.arc(clX + 11 * c.s, clY, 8 * c.s, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      const wx = theme.weather;
      if (wx === "rain") {
        ctx.strokeStyle = "rgba(255, 253, 249, 0.62)";
        ctx.lineWidth = 1.4;
        this.ambientSeeds.forEach((s) => {
          const prog = (t * (0.9 + s.spd) + s.y) % 1;
          const rx = box.left + s.x * winW;
          const ry = box.top + prog * winH;
          ctx.beginPath();
          ctx.moveTo(rx, ry);
          ctx.lineTo(rx - 4, ry + 11);
          ctx.stroke();
        });
      } else if (wx === "snow") {
        ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
        this.ambientSeeds.forEach((s) => {
          const prog = (t * s.spd + s.y) % 1;
          const sx = box.left + s.x * winW + Math.sin(t * 1.6 + s.phase) * 7;
          const sy = box.top + prog * winH;
          ctx.beginPath();
          ctx.arc(sx, sy, 2.2 * s.size, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (wx === "sakura" || wx === "petal" || wx === "autumn" || wx === "leaf") {
        const pal = wx === "autumn"
          ? ["#E3956B", "#F2BE78", "#D97C6C"]
          : wx === "leaf"
            ? ["#9EC497", "#B8D6AE", "#D4E6C3"]
            : ["#F6BFCF", "#FAD5DF", "#FFF0F4"];
        this.ambientSeeds.slice(0, 10).forEach((s, idx) => {
          const prog = (t * (s.spd * 0.95) + s.y) % 1;
          const px = box.left + s.x * winW + Math.sin(t * 2 + s.phase) * 9;
          const py = box.top + prog * winH;
          ctx.fillStyle = pal[idx % pal.length];
          ctx.beginPath();
          ctx.ellipse(px, py, 3.6 * s.size, 2.0 * s.size, t + s.phase, 0, Math.PI * 2);
          ctx.fill();
        });
      } else if (wx === "firefly") {
        this.ambientSeeds.slice(0, 8).forEach((s) => {
          const fx = box.left + 10 + ((s.x + Math.sin(t * 0.6 + s.phase) * 0.08 + 1) % 1) * (winW - 20);
          const fy = box.top + 42 + s.y * (winH - 54) + Math.cos(t * 1.1 + s.phase) * 6;
          ctx.save();
          ctx.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin(t * 2.2 + s.phase));
          ctx.fillStyle = "#FCE794";
          ctx.beginPath(); ctx.arc(fx, fy, 3.4, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        });
      } else if (wx === "lantern") {
        [-22, 0, 22].forEach((lx, i) => {
          const ly = box.top + 26 + (i === 1 ? 7 : 0) + Math.sin(t * 1.5 + i) * 1.8;
          ctx.fillStyle = i === 1 ? "#FBD58E" : "#F3A39C";
          ctx.strokeStyle = "#7D5245"; ctx.lineWidth = 1.1;
          ctx.beginPath(); ctx.ellipse(cx + lx, ly, 6.5, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
      } else if (wx === "bubble" || wx === "confetti" || wx === "royal" || wx === "sparkle") {
        const pal = wx === "bubble"
          ? ["rgba(255,255,255,0.75)", "rgba(216,245,250,0.8)"]
          : ["#F6D473", "#F4BAC9", "#B4D9AF", "#B8D6F0"];
        this.ambientSeeds.slice(0, 9).forEach((s, idx) => {
          const prog = (t * s.spd + s.y) % 1;
          const sx = box.left + s.x * winW + Math.sin(t + s.phase) * 5;
          const sy = wx === "bubble" ? box.bottom - prog * winH : box.top + prog * winH;
          ctx.fillStyle = pal[idx % pal.length];
          if (wx === "bubble") {
            ctx.beginPath(); ctx.arc(sx, sy, 2.5 * s.size, 0, Math.PI * 2); ctx.fill();
          } else {
            cat.drawStar(ctx, sx, sy, 2.8 * s.size);
          }
        });
      } else if (wx === "pages") {
        // Gentle fluttering pastel cream book pages (Lv.23 Library)
        this.ambientSeeds.slice(0, 7).forEach((s, idx) => {
          const prog = (t * (s.spd * 0.72) + s.y) % 1;
          const px = box.left + s.x * winW + Math.sin(t * 1.8 + s.phase) * 10;
          const py = box.top + prog * winH;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate(Math.sin(t * 2.2 + s.phase) * 0.45);
          ctx.fillStyle = idx % 2 === 0 ? "#FFFDF7" : "#F7ECD4";
          ctx.strokeStyle = "#C9B396"; ctx.lineWidth = 0.8;
          ctx.fillRect(-4 * s.size, -3 * s.size, 8 * s.size, 6 * s.size);
          ctx.strokeRect(-4 * s.size, -3 * s.size, 8 * s.size, 6 * s.size);
          ctx.restore();
        });
      } else if (wx === "music") {
        // Delicate floating pastel/gold musical notes (Lv.24 Lo-Fi & Lv.30 Music Box)
        const pal = theme.level === 30 ? ["#F5CF6B", "#F3B6D4", "#FFFDF8"] : ["#FCE4A4", "#F5B8C8", "#D9C4F0"];
        this.ambientSeeds.slice(0, 8).forEach((s, idx) => {
          const prog = (t * (s.spd * 0.85) + s.y) % 1;
          const nx = box.left + s.x * winW + Math.sin(t * 1.9 + s.phase) * 7;
          const ny = box.bottom - prog * winH;
          ctx.save();
          ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.88;
          ctx.fillStyle = pal[idx % pal.length];
          ctx.strokeStyle = pal[idx % pal.length];
          ctx.lineWidth = 1.25;
          ctx.beginPath(); ctx.ellipse(nx, ny, 2.7 * s.size, 2 * s.size, -0.3, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.moveTo(nx + 2.2 * s.size, ny); ctx.lineTo(nx + 2.2 * s.size, ny - 8 * s.size); ctx.stroke();
          ctx.restore();
        });
      } else if (wx === "gears") {
        // Shimmering tiny floating brass cogs & sparkle specks (Lv.27 Clockwork Isles)
        this.ambientSeeds.slice(0, 7).forEach((s, idx) => {
          const prog = (t * (s.spd * 0.7) + s.y) % 1;
          const gx = box.left + s.x * winW + Math.sin(t + s.phase) * 6;
          const gy = box.bottom - prog * winH;
          ctx.save();
          ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.78;
          ctx.translate(gx, gy);
          ctx.rotate(t * (idx % 2 === 0 ? 1.4 : -1.4));
          ctx.strokeStyle = idx % 2 === 0 ? "#E8C372" : "#FFFDF8";
          ctx.lineWidth = 1.3;
          ctx.beginPath(); ctx.arc(0, 0, 2.8 * s.size, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        });
      } else if (wx === "steam_onsen") {
        // Soft translucent rising thermal mist puffs (Lv.29 Onsen)
        this.ambientSeeds.slice(0, 8).forEach((s) => {
          const prog = (t * (s.spd * 0.65) + s.y) % 1;
          const sx = box.left + s.x * winW + Math.sin(t * 1.2 + s.phase) * 8;
          const sy = box.bottom - prog * winH;
          ctx.save();
          ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.34;
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath(); ctx.arc(sx, sy, 6.5 * s.size + prog * 5, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        });
      }

      if (!isNight && wx !== "rain") {
        ctx.fillStyle = "rgba(255, 248, 224, 0.28)";
        ctx.beginPath();
        ctx.moveTo(cx - 24, box.top); ctx.lineTo(cx + 8, box.top);
        ctx.lineTo(cx - 32, box.bottom); ctx.lineTo(cx - 62, box.bottom);
        ctx.closePath(); ctx.fill();
      }

      ctx.restore();

      // 3. Re-trace & draw window mullions, outer frame, curtains & sill cleanly
      if (typeof cat.drawWindowFrame === "function") {
        cat.drawWindowFrame(ctx, style, cx, topY, ww, wh, theme, false);
      }

      ctx.restore();
    }

    _drawCafeSign(ctx, x, y, signText) {
      if (this.width < 520) return;
      const cat = getCatalog();
      ctx.save();
      ctx.strokeStyle = "#BFA892";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x - 24, 24); ctx.lineTo(x - 24, y);
      ctx.moveTo(x + 24, 24); ctx.lineTo(x + 24, y);
      ctx.stroke();

      cat.roundRect(ctx, x - 48, y, 96, 28, 9);
      ctx.fillStyle = "#FFFDF9"; ctx.fill();
      ctx.strokeStyle = "#B69D84"; ctx.lineWidth = 1.6; ctx.stroke();

      ctx.font = '700 11px "Quicksand", sans-serif';
      ctx.fillStyle = "#6F5544";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(signText || "✿ Mochi Café", x, y + 14.5);
      ctx.restore();
    }

    _drawEspressoMachine(ctx, x, counterY, t) {
      const cat = getCatalog();
      ctx.save();
      ctx.translate(x, counterY);
      for (let i = 0; i < 2; i++) {
        const prog = (t * 0.55 + i * 0.5) % 1;
        ctx.save();
        ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.55;
        ctx.strokeStyle = "#D1C0AD";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        const sx = -8 + i * 10 + Math.sin(prog * 6) * 3;
        const sy = -46 - prog * 22;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(sx - 3, sy - 6, sx + 2, sy - 11);
        ctx.stroke();
        ctx.restore();
      }
      cat.roundRect(ctx, -21, -46, 40, 46, 7);
      ctx.fillStyle = "#D4E4D0"; ctx.fill();
      ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();
      cat.roundRect(ctx, -23, -50, 44, 7, 3.5);
      ctx.fillStyle = "#EBD9C1"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(-1, -35, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-1, -35); ctx.lineTo(2.5, -38); ctx.stroke();
      cat.roundRect(ctx, -15, -23, 28, 19, 4);
      ctx.fillStyle = "#F6EFE4"; ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-1, -21); ctx.lineTo(12, -19); ctx.stroke();
      ctx.lineWidth = 1.5;
      cat.roundRect(ctx, -7, -12, 12, 8, 2.5);
      ctx.fillStyle = "#FFFDF9"; ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawPastryCase(ctx, x, counterY) {
      const cat = getCatalog();
      ctx.save();
      ctx.translate(x, counterY);
      cat.roundRect(ctx, -49, -6, 98, 9, 4);
      ctx.fillStyle = "#D5B48E"; ctx.fill();
      ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-45, -6); ctx.lineTo(-37, -48); ctx.lineTo(37, -48); ctx.lineTo(45, -6);
      ctx.closePath();
      ctx.fillStyle = "rgba(255, 253, 249, 0.64)"; ctx.fill();
      ctx.strokeStyle = "#A48D7A"; ctx.lineWidth = 1.6; ctx.stroke();

      ctx.beginPath(); ctx.moveTo(-40, -26); ctx.lineTo(40, -26);
      ctx.strokeStyle = "rgba(164, 141, 122, 0.5)"; ctx.lineWidth = 1.3; ctx.stroke();

      ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.05;
      ctx.fillStyle = "#FDF2D8"; ctx.fillRect(-30, -37, 13, 10); ctx.strokeRect(-30, -37, 13, 10);
      ctx.fillStyle = "#E899A7"; ctx.beginPath(); ctx.arc(-23.5, -39, 3, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#F3C3CE"; ctx.beginPath(); ctx.ellipse(-2, -31, 7, 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C3DFC0"; ctx.beginPath(); ctx.ellipse(0, -37, 6.5, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#FCE7A9";
      ctx.beginPath(); ctx.moveTo(14, -27); ctx.lineTo(17, -36); ctx.lineTo(28, -36); ctx.lineTo(31, -27); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#B87E4E"; ctx.beginPath(); ctx.ellipse(22.5, -36, 5.8, 2.2, 0, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#EAC38B"; ctx.beginPath(); ctx.ellipse(-24, -12, 10, 5.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5E9D6"; ctx.fillRect(-6, -18, 13, 11); ctx.strokeRect(-6, -18, 13, 11);
      ctx.fillStyle = "#8C6245"; ctx.fillRect(-6, -18, 13, 3.2);
      ctx.fillStyle = "#FBE0DA"; ctx.beginPath(); ctx.ellipse(22, -12, 9.5, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#98BD92"; ctx.beginPath(); ctx.arc(24, -18, 2.2, 0, Math.PI * 2); ctx.fill();

      ctx.strokeStyle = "rgba(255, 255, 255, 0.72)"; ctx.lineWidth = 3; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-29, -42); ctx.lineTo(-37, -14); ctx.stroke();
      ctx.restore();
    }

    _drawCoaster(ctx, x, y) {
      ctx.save();
      ctx.fillStyle = "#FFFDF8";
      ctx.strokeStyle = "#CBBAA3";
      ctx.lineWidth = 1.4;
      ctx.setLineDash([3, 2.5]);
      ctx.beginPath();
      ctx.ellipse(x, y, 34, 8, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    _drawTipJar(ctx, x, y) {
      const cat = getCatalog();
      const scale = 1 + this.tipJarPulse * 0.14;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      cat.roundRect(ctx, -11, -24, 22, 24, 6);
      ctx.fillStyle = "rgba(255, 253, 249, 0.85)"; ctx.fill();
      ctx.strokeStyle = "#7D6252"; ctx.lineWidth = 1.5; ctx.stroke();

      cat.roundRect(ctx, -9, -28, 18, 4.5, 2);
      ctx.fillStyle = "#DFC59D"; ctx.fill(); ctx.stroke();

      const count = Math.min(4, Math.max(1, Math.ceil((this.sessionShards + 1) / 3)));
      ctx.fillStyle = "#F4CF74";
      for (let i = 0; i < count; i++) {
        cat.drawStar(ctx, -4 + (i % 2) * 8, -7 - Math.floor(i / 2) * 7, 3.8);
      }
      if (this.tipJarPulse > 0.1) {
        cat.drawStar(ctx, 13, -24 - (1 - this.tipJarPulse) * 10, 4.5);
      }
      ctx.restore();
    }

    _drawCounter(ctx, w, h, counterY, theme) {
      const cat = getCatalog();
      const lvl = Number((theme && theme.level) || 1);
      const bodyY = counterY + 15;
      const bodyH = h - bodyY;

      // Counter top slab
      ctx.fillStyle = theme.counterTop;
      ctx.fillRect(0, counterY, w, 15);
      // Soft marble / highlight sheen for luxury & glass levels
      if ([5, 7, 19, 20, 22, 28, 30, 33, 37, 40].includes(lvl)) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.32)";
        ctx.fillRect(0, counterY + 2, w, 4);
      }

      ctx.strokeStyle = [20, 30, 40].includes(lvl) ? "#A67C32" : "#6A5040";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, counterY); ctx.lineTo(w, counterY);
      ctx.moveTo(0, bodyY); ctx.lineTo(w, bodyY);
      ctx.stroke();

      // Counter front body
      ctx.fillStyle = theme.counterBody;
      ctx.fillRect(0, bodyY, w, bodyH);

      // 7 distinct counter body finishes across levels!
      ctx.save();
      if ([3, 5, 12, 16, 18, 22, 36, 39].includes(lvl)) {
        // Crisp pastel subway tiles
        ctx.strokeStyle = "rgba(255, 253, 249, 0.42)";
        ctx.lineWidth = 1.2;
        for (let y = bodyY + 18; y < h; y += 18) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        for (let row = 0; row < 4; row++) {
          const y1 = bodyY + row * 18;
          const off = (row % 2) * 18;
          for (let x = off; x < w; x += 36) {
            ctx.beginPath(); ctx.moveTo(x, y1); ctx.lineTo(x, y1 + 18); ctx.stroke();
          }
        }
      } else if ([2, 6, 13, 15, 29, 35].includes(lvl)) {
        // Horizontal Japanese bamboo / hinoki slats
        ctx.strokeStyle = "rgba(106, 80, 64, 0.16)";
        ctx.lineWidth = 1.3;
        for (let y = bodyY + 13; y < h; y += 13) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        }
        for (let x = 90; x < w; x += 140) {
          ctx.beginPath(); ctx.moveTo(x, bodyY); ctx.lineTo(x, h); ctx.stroke();
        }
      } else if ([7, 10, 19, 23, 24, 28, 31, 34, 37].includes(lvl)) {
        // Classic framed wainscoting panels
        ctx.strokeStyle = "rgba(106, 80, 64, 0.2)";
        ctx.lineWidth = 1.4;
        for (let x = 18; x < w - 30; x += 84) {
          cat.roundRect(ctx, x, bodyY + 9, 68, Math.max(24, bodyH - 18), 6);
          ctx.stroke();
        }
      } else if ([20, 30, 40].includes(lvl)) {
        // Royal gilded arched wainscoting panels
        ctx.strokeStyle = "rgba(207, 162, 73, 0.52)";
        ctx.lineWidth = 1.6;
        for (let x = 20; x < w - 30; x += 86) {
          cat.roundRect(ctx, x, bodyY + 9, 68, Math.max(24, bodyH - 18), 10);
          ctx.stroke();
          ctx.fillStyle = "rgba(245, 207, 107, 0.55)";
          cat.drawStar(ctx, x + 34, bodyY + 26, 4);
        }
      } else if ([21, 27].includes(lvl)) {
        // Brass-riveted railway / airship paneling
        ctx.strokeStyle = "rgba(120, 86, 52, 0.26)";
        ctx.lineWidth = 1.5;
        for (let x = 16; x < w - 20; x += 92) {
          cat.roundRect(ctx, x, bodyY + 8, 76, Math.max(24, bodyH - 16), 4);
          ctx.stroke();
          ctx.fillStyle = "#E8C372";
          ctx.beginPath();
          ctx.arc(x + 6, bodyY + 14, 1.8, 0, Math.PI * 2);
          ctx.arc(x + 70, bodyY + 14, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if ([25, 26, 33].includes(lvl)) {
        // Subtle geometric terracotta/oasis diamond trim along upper band
        ctx.fillStyle = "rgba(255, 250, 240, 0.28)";
        for (let x = 16; x < w; x += 32) {
          ctx.beginPath();
          ctx.moveTo(x, bodyY + 10); ctx.lineTo(x + 9, bodyY + 19);
          ctx.lineTo(x, bodyY + 28); ctx.lineTo(x - 9, bodyY + 19);
          ctx.closePath(); ctx.fill();
        }
      } else {
        // Classic warm vertical wood planks (Lv.1, 4, 8, 9, 11, 14, 17)
        ctx.strokeStyle = "rgba(106, 80, 64, 0.15)";
        ctx.lineWidth = 1.5;
        for (let x = 28; x < w; x += 48) {
          ctx.beginPath(); ctx.moveTo(x, bodyY); ctx.lineTo(x, h); ctx.stroke();
        }
      }
      ctx.restore();

      // Subtle under-lip shadow
      ctx.fillStyle = "rgba(106, 80, 64, 0.09)";
      ctx.fillRect(0, bodyY, w, 6);
    }

    _drawGuestTag(ctx, x, y) {
      const cat = getCatalog();
      ctx.save();
      const label = `${this.guestType.name} · ${this.treatType.name}`;
      ctx.font = '700 11.5px "Quicksand", sans-serif';
      const tw = ctx.measureText(label).width;
      const pw = tw + 18;
      const px = Math.max(12, Math.min(this.width - pw - 12, x - pw / 2));

      cat.roundRect(ctx, px, y - 12, pw, 23, 11);
      ctx.fillStyle = "rgba(255, 253, 249, 0.93)"; ctx.fill();
      ctx.strokeStyle = "#A98F78"; ctx.lineWidth = 1.35; ctx.stroke();

      ctx.fillStyle = "#5A4234";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, px + pw / 2, y);
      ctx.restore();
    }

    _drawMiniPlant(ctx, x, y) {
      ctx.save();
      ctx.translate(x, y);
      ctx.fillStyle = "#9CC095";
      ctx.strokeStyle = "#523B31";
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(-6, -24, 7.5, 4.2, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(6, -25, 7.5, 4.2, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#DFB399";
      ctx.beginPath(); ctx.moveTo(-11, -18); ctx.lineTo(11, -18); ctx.lineTo(8, 0); ctx.lineTo(-8, 0); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#523B31";
      ctx.beginPath(); ctx.arc(-3.2, -10, 1.1, 0, Math.PI * 2); ctx.arc(3.2, -10, 1.1, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(0, -8.5, 2, 0.2, Math.PI - 0.2); ctx.lineWidth = 1.1; ctx.stroke();
      ctx.restore();
    }

    _drawChefBear(ctx, x, y, t, theme) {
      const cat = getCatalog();
      const levelNum = Number((theme && theme.level) || 1);
      const bounce = this.chefMood === "baking"
        ? Math.abs(Math.sin(t * 14)) * 5
        : this.chefMood === "happy"
          ? Math.abs(Math.sin(t * 7)) * 5
          : Math.sin(t * 2.4) * 1.8;

      // Dynamic apron, bow & hat accent matched smoothly to each level!
      const apronCol = levelNum === 1 ? "#A9C8A2" : (theme && theme.awningA ? theme.awningA : "#A9C8A2");
      const bowCol = (levelNum === 20 || levelNum === 30 || levelNum >= 40) ? "#F5CF6B"
        : (theme && theme.lampA ? theme.lampA : "#F0B6C2");
      const hatBandCol = levelNum >= 20 ? "#F5CF6B"
        : levelNum >= 11 ? "#FBE6A4"
        : levelNum >= 2 ? (theme && theme.awningA ? theme.awningA : "#FFFDF9")
        : "#FFFDF9";

      ctx.save();
      ctx.translate(x, y - bounce);

      ctx.fillStyle = apronCol;
      ctx.strokeStyle = "#4A3525";
      ctx.lineWidth = 2;
      cat.roundRect(ctx, -26, 6, 52, 34, 14);
      ctx.fill(); ctx.stroke();
      cat.roundRect(ctx, -11, 18, 22, 12, 5);
      ctx.fillStyle = "#FFFDF9"; ctx.fill(); ctx.stroke();

      ctx.fillStyle = bowCol;
      ctx.beginPath();
      ctx.moveTo(0, 9); ctx.lineTo(-8, 5); ctx.lineTo(-8, 13); ctx.closePath();
      ctx.moveTo(0, 9); ctx.lineTo(8, 5); ctx.lineTo(8, 13); ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(-18, -28, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(18, -28, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4D3D9";
      ctx.beginPath(); ctx.arc(-18, -28, 4.2, 0, Math.PI * 2); ctx.arc(18, -28, 4.2, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -12, 26, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Chef Hat + theme-colored band + mini crown crest at Lv.20 & Lv.30!
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath();
      ctx.arc(-9, -43, 9, 0, Math.PI * 2);
      ctx.arc(0, -47, 11, 0, Math.PI * 2);
      ctx.arc(9, -43, 9, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      cat.roundRect(ctx, -15, -40, 30, 10, 4);
      ctx.fillStyle = hatBandCol;
      ctx.fill(); ctx.stroke();
      if (levelNum === 20 || levelNum === 30 || levelNum >= 40) {
        ctx.fillStyle = "#F5CF6B";
        ctx.strokeStyle = "#8C6526"; ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(-6, -34); ctx.lineTo(-7, -40); ctx.lineTo(-2, -37);
        ctx.lineTo(0, -42); ctx.lineTo(2, -37); ctx.lineTo(7, -40); ctx.lineTo(6, -34);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;
      }

      ctx.fillStyle = "rgba(239, 174, 184, 0.72)";
      ctx.beginPath();
      ctx.ellipse(-15, -7, 4.8, 2.7, 0, 0, Math.PI * 2);
      ctx.ellipse(15, -7, 4.8, 2.7, 0, 0, Math.PI * 2);
      ctx.fill();

      cat.drawFaceFeatures(ctx, 0, -12, this.chefMood, false, false, this.isBlinking);

      if (this.chefMood === "oops") {
        ctx.fillStyle = "#B5D0E6";
        ctx.strokeStyle = "#4A3525";
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(22, -26);
        ctx.quadraticCurveTo(18, -19, 22, -16);
        ctx.quadraticCurveTo(26, -19, 22, -26);
        ctx.fill(); ctx.stroke();
      }

      ctx.fillStyle = "#FFFDF9";
      ctx.strokeStyle = "#4A3525";
      ctx.lineWidth = 1.9;
      const pawLift = this.chefMood === "baking" ? Math.sin(t * 20) * 4 : 0;
      ctx.beginPath(); ctx.arc(-22, 16 + pawLift, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(22, 16 - pawLift, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _drawMixingBowl(ctx, x, y, t) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.sin(t * 16) * 0.08);
      ctx.strokeStyle = "#8C6F5C"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(4, -10); ctx.lineTo(14, -24); ctx.stroke();
      ctx.fillStyle = "#FFF8E6";
      ctx.beginPath(); ctx.ellipse(0, -10, 12, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F6D4DC"; ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, -10, 15, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    _wrapLines(ctx, text, maxW) {
      const paragraphs = String(text || "").split(/\r?\n/);
      const lines = [];
      for (const para of paragraphs) {
        const words = para.split(/\s+/).filter(Boolean);
        if (!words.length) continue;
        let cur = "";
        for (const w of words) {
          const test = cur ? `${cur} ${w}` : w;
          if (ctx.measureText(test).width <= maxW) {
            cur = test;
          } else {
            if (cur) lines.push(cur);
            if (ctx.measureText(w).width > maxW) {
              let chunk = "";
              for (const ch of w) {
                if (ctx.measureText(chunk + ch).width > maxW && chunk) {
                  lines.push(chunk);
                  chunk = ch;
                } else {
                  chunk += ch;
                }
              }
              cur = chunk;
            } else {
              cur = w;
            }
          }
        }
        if (cur) lines.push(cur);
      }
      return lines.length ? lines : [""];
    }

    _drawMiniThoughtBubble(ctx, counterY, t) {
      const cat = getCatalog();
      const floatY = Math.sin(t * 2.8) * 2.2;
      const bw = 48;
      const bh = 32;
      // Sits neatly above-right of guest's head — NEVER overlaps center window or wall art!
      const bx = Math.min(this.width - bw - 14, this.guestX + 34);
      const by = Math.max(36, counterY - 96 + floatY);

      ctx.save();
      // Tiny thought-bubble trail dots
      ctx.fillStyle = "rgba(255, 253, 249, 0.96)";
      ctx.strokeStyle = "#523B31";
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(bx - 6, by + bh + 2, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(bx - 1, by + bh - 3, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Soft shadow + compact pill cloud
      cat.roundRect(ctx, bx, by + 2, bw, bh, 15);
      ctx.fillStyle = "rgba(82, 59, 49, 0.08)";
      ctx.fill();

      cat.roundRect(ctx, bx, by, bw, bh, 15);
      ctx.fillStyle = this.guestMood === "happy" ? "#F4FBF2"
        : this.guestMood === "oops" ? "#FDF2F3"
        : "rgba(255, 253, 249, 0.96)";
      ctx.fill();
      ctx.strokeStyle = "#523B31";
      ctx.lineWidth = 1.75;
      ctx.stroke();

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      if (this.guestMood === "happy") {
        ctx.font = '15px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
        ctx.fillText(this.treatType.emoji || "🍰", bx + 16, by + bh / 2 + 0.5);
        ctx.fillStyle = "#E88B9E";
        cat.drawHeart(ctx, bx + 35, by + bh / 2 + 1, 6.2);
      } else if (this.guestMood === "oops") {
        ctx.font = '15px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
        ctx.fillText(this.treatType.emoji || "🍰", bx + 16, by + bh / 2 + 0.5);
        ctx.font = '800 13px "Quicksand", sans-serif';
        ctx.fillStyle = "#B85C5C";
        ctx.fillText("?", bx + 35, by + bh / 2 + 0.5);
      } else {
        ctx.font = '16px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
        ctx.fillText(this.treatType.emoji || "🍰", bx + 17, by + bh / 2 + 0.5);
        // 3 gentle animated thinking dots
        for (let i = 0; i < 3; i++) {
          const hop = Math.sin(t * 5 - i * 0.9) * 1.6;
          ctx.fillStyle = "#9C8470";
          ctx.beginPath();
          ctx.arc(bx + 30 + i * 5.2, by + bh / 2 + 1 + hop, 1.55, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  global.CozyCafeGame = CozyCafeGame;
})(window);
