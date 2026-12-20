/* ============================================================================
   BẮN SAO GÕ TỪ (COZY PASTEL TYPING SHOOTER)
   Tách file riêng để giữ vocab-game.html nhẹ, mượt và dễ mở rộng thêm game.
   ============================================================================ */
(function (global) {
  const PASTEL_PILLS = [
    { bg: "#FFF6DB", border: "#D7BC76", tag: "#7A5F24" }, // Vàng bơ
    { bg: "#FDECEF", border: "#DBA5B0", tag: "#874E5A" }, // Hồng dâu sữa
    { bg: "#ECF6E9", border: "#9CC095", tag: "#436B3F" }, // Xanh lá xô thơm
    { bg: "#EBF3FB", border: "#9CB8D4", tag: "#446586" }, // Xanh mây
    { bg: "#F3EEFA", border: "#B7A6D4", tag: "#5B4A7E" }  // Tím oải hương
  ];

  const SPEED_PRESETS = {
    slow:   { label: "🐢 Chậm",  fall: 24, spawnMs: 2800, maxOnScreen: 4 },
    normal: { label: "🐰 Vừa",   fall: 37, spawnMs: 2250, maxOnScreen: 5 },
    fast:   { label: "🚀 Nhanh", fall: 54, spawnMs: 1750, maxOnScreen: 6 }
  };

  class StarShooterGame {
    constructor(opts) {
      this.api = opts.api; // Bridge to VocabApp (SRS, gold, SFX, speak, deck)
      this.canvas = opts.canvas;
      this.ctx = this.canvas.getContext("2d");
      this.inputEl = opts.inputEl;
      this.statusEl = opts.statusEl;
      this.typoEl = opts.typoEl;
      this.overlayEl = opts.overlayEl;
      this.hudScoreEl = opts.hudScoreEl;
      this.hudWaveEl = opts.hudWaveEl;
      this.hudHeartsEl = opts.hudHeartsEl;
      this.hudShardsEl = opts.hudShardsEl;
      this.pauseBtn = opts.pauseBtn;
      this.voiceBtn = opts.voiceBtn;

      this.subMode = "en"; // "en" (nhìn từ Anh gõ bắn) | "vi" (nhìn nghĩa Việt gõ từ Anh)
      this.speedKey = "normal";
      this.voiceOn = true;

      this.running = false;
      this.paused = false;
      this.rafId = null;
      this.lastTime = 0;

      // World state
      this.width = 820;
      this.height = 370;
      this.dpr = 1;
      this.stars = [];
      this.clouds = [];
      this.falling = [];
      this.bullets = [];
      this.particles = [];
      this.floatTexts = [];
      this.lockedId = null;
      this.shipAngle = -Math.PI / 2;
      this.shipRecoil = 0;
      this.mascotMood = "idle";
      this.mascotMoodTimer = 0;
      this.typoTimer = null;

      // Round state
      this.waveQueue = [];
      this.waveIndex = 1;
      this.totalWaves = 1;
      this.spawnTimer = 0;
      this.score = 0;
      this.hearts = 3;
      this.roundCleared = 0;
      this.roundMissed = [];
      this.roundShards = 0;
      this.roundGold = 0;
      this.roundShots = 0;
      this.roundHits = 0;
      this.seenThisRound = new Set();

      this._initBackdrop();
      this._bindEvents();
      this.resize();
      this.showStartOverlay();
    }

    _initBackdrop() {
      this.stars = [];
      for (let i = 0; i < 28; i++) {
        this.stars.push({
          x: Math.random(),
          y: Math.random() * 0.78,
          r: 1.5 + Math.random() * 2.4,
          phase: Math.random() * Math.PI * 2,
          color: ["#F1CB6E", "#E6A8B4", "#A4C2E0", "#A6C69F"][i % 4]
        });
      }
      this.clouds = [
        { x: 0.14, y: 0.22, s: 1.0, spd: 0.005 },
        { x: 0.56, y: 0.15, s: 0.85, spd: 0.0038 },
        { x: 0.82, y: 0.36, s: 0.92, spd: 0.0044 }
      ];
    }

    _bindEvents() {
      window.addEventListener("resize", () => this.resize());

      // Text input live handler
      this.inputEl.addEventListener("input", () => {
        if (!this.running || this.paused) {
          this.inputEl.value = "";
          return;
        }
        this._syncFromInput();
      });

      this.inputEl.addEventListener("keydown", (e) => {
        if (!this.running || this.paused) return;
        if (e.key === "Escape") {
          e.preventDefault();
          this.unlockTarget();
        } else if (e.key === "Shift") {
          const locked = this._getLocked();
          if (locked && this.subMode === "en") this.api.speak(locked.word.word);
        }
      });

      // Global key redirect when shooter tab is active so user can type immediately
      document.addEventListener("keydown", (e) => {
        if (!this.running || this.paused) return;
        if (document.querySelector(".modal-backdrop.open")) return;
        const active = document.activeElement;
        if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.tagName === "SELECT")) {
          return;
        }
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.key === "Escape") {
          this.unlockTarget();
          return;
        }
        if (e.key === "Shift") {
          const locked = this._getLocked();
          if (locked && this.subMode === "en") this.api.speak(locked.word.word);
          return;
        }
        if (e.key === "Backspace") {
          e.preventDefault();
          this.inputEl.focus();
          this.inputEl.value = this.inputEl.value.slice(0, -1);
          this._syncFromInput();
          return;
        }
        if (e.key.length === 1 && /[a-zA-Z0-9\-' ]/.test(e.key)) {
          e.preventDefault();
          this.inputEl.focus();
          this.inputEl.value += e.key;
          this._syncFromInput();
        }
      });
    }

    resize() {
      if (!this.canvas || !this.canvas.parentElement) return;
      const rect = this.canvas.parentElement.getBoundingClientRect();
      const w = Math.max(300, Math.floor(rect.width));
      const h = window.innerWidth < 600 ? 320 : 365;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = w;
      this.height = h;
      this.canvas.width = Math.floor(w * this.dpr);
      this.canvas.height = Math.floor(h * this.dpr);
      this.canvas.style.width = w + "px";
      this.canvas.style.height = h + "px";
      if (!this.running) this.draw(0);
    }

    setSubMode(mode) {
      this.subMode = mode === "vi" ? "vi" : "en";
      if (this.running) {
        this.startNewSession();
      } else {
        this.showStartOverlay();
      }
    }

    setSpeed(key) {
      if (SPEED_PRESETS[key]) this.speedKey = key;
    }

    toggleVoice() {
      this.voiceOn = !this.voiceOn;
      if (this.voiceBtn) {
        this.voiceBtn.textContent = this.voiceOn ? "🔊 Đọc từ" : "🔇 Tắt đọc";
      }
    }

    togglePause() {
      if (!this.running) return;
      this.paused = !this.paused;
      if (this.pauseBtn) this.pauseBtn.textContent = this.paused ? "▶ Tiếp" : "⏸ Tạm dừng";
      if (this.paused) {
        this.overlayEl.hidden = false;
        this.overlayEl.innerHTML = `
          <div class="shooter-card-box">
            <div style="font-size:1.5rem; margin-bottom:4px;">☁️</div>
            <h3>Đang tạm dừng</h3>
            <p>Nghỉ tay xíu rồi bắn tiếp nhé!</p>
            <div class="shooter-ov-btns">
              <button type="button" class="btn btn-primary btn-sm" data-sh-act="resume">▶ Tiếp tục</button>
              <button type="button" class="btn btn-sm" data-sh-act="restart">↺ Chơi lại</button>
            </div>
          </div>
        `;
        this._bindOverlayButtons();
      } else {
        this.overlayEl.hidden = true;
        this.lastTime = performance.now();
        this.inputEl.focus();
      }
    }

    stop() {
      this.running = false;
      this.paused = false;
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
      this.inputEl.value = "";
      this.inputEl.disabled = true;
      this._updateTypingStatus();
    }

    showStartOverlay() {
      this.stop();
      const pool = this.api.getPlayPool();
      const isPractice = this.api.isPracticeMode();
      const deckLabel = this.api.getDeckLabel();
      this.resize();
      this.draw(0);

      this.overlayEl.hidden = false;
      if (!pool.length) {
        this.overlayEl.innerHTML = `
          <div class="shooter-card-box">
            <div style="font-size:1.8rem; margin-bottom:4px;">🌙</div>
            <h3>Hôm nay đã ôn hết từ đến hạn!</h3>
            <p>Tất cả từ đã được xếp lịch lặp lại 1 → 3 → 7 → 14 → 30 ngày. Bạn có thể thêm từ mới hoặc bật Luyện tự do để bắn thêm.</p>
            <div class="shooter-ov-btns">
              <button type="button" class="btn btn-primary btn-sm" data-sh-act="practice">🍀 Bật Luyện tự do</button>
              <button type="button" class="btn btn-sm" data-sh-act="addword">+ Thêm từ mới</button>
            </div>
          </div>
        `;
      } else {
        const modeDesc = this.subMode === "vi"
          ? "Nghĩa tiếng Việt rơi xuống → Gõ đúng từ tiếng Anh để bắn nổ! (Thưởng <strong>+1 ✨</strong> độ khó)"
          : "Từ tiếng Anh rơi xuống → Gõ chính xác từng chữ cái để bắn nổ và xem nghĩa tiếng Việt!";
        this.overlayEl.innerHTML = `
          <div class="shooter-card-box">
            <div style="font-size:1.75rem; margin-bottom:4px;">🚀✨</div>
            <h3>Bắn Sao Gõ Từ · ${this.api.escapeHtml(deckLabel)}</h3>
            <p>${modeDesc}</p>
            <div class="shooter-ov-meta">
              <span>${isPractice ? "🍀 Luyện tự do (có vàng ✨)" : `🌟 Ôn SRS · ${pool.length} từ đến hạn`}</span>
              <span>❤️ 3 tim</span>
              <span>⌨️ Có ô gõ trực tiếp bên dưới</span>
            </div>
            <div class="shooter-ov-btns">
              <button type="button" class="btn btn-primary" data-sh-act="start">▶ Bắt đầu bắn sao!</button>
            </div>
          </div>
        `;
      }
      this._bindOverlayButtons();
    }

    _bindOverlayButtons() {
      this.overlayEl.querySelectorAll("[data-sh-act]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const act = btn.dataset.shAct;
          if (act === "start" || act === "restart") this.startNewSession();
          else if (act === "resume") this.togglePause();
          else if (act === "nextwave") this.startNextWave();
          else if (act === "practice") {
            this.api.enablePractice();
            this.startNewSession();
          } else if (act === "addword") {
            this.api.openAddWord();
          }
        });
      });
    }

    startNewSession() {
      const pool = this.api.getPlayPool();
      if (!pool.length) {
        this.showStartOverlay();
        return;
      }
      this.waveIndex = 1;
      this.totalWaves = Math.max(1, Math.ceil(pool.length / 10));
      this.score = 0;
      this.hearts = 3;
      this.roundCleared = 0;
      this.roundMissed = [];
      this.roundShards = 0;
      this.roundGold = 0;
      this.roundShots = 0;
      this.roundHits = 0;
      this.seenThisRound = new Set();
      this._beginWave(pool.slice(0, 10));
    }

    startNextWave() {
      const pool = this.api.getPlayPool();
      if (!pool.length) {
        this.showStartOverlay();
        return;
      }
      this.waveIndex += 1;
      this.hearts = 3;
      this.roundMissed = [];
      this._beginWave(pool.slice(0, 10));
    }

    _beginWave(words) {
      this.waveQueue = words.map((w) => ({ ...w }));
      this.falling = [];
      this.bullets = [];
      this.particles = [];
      this.floatTexts = [];
      this.lockedId = null;
      this.spawnTimer = 250; // Spawn first word quickly!
      this.running = true;
      this.paused = false;
      this.overlayEl.hidden = true;
      if (this.pauseBtn) this.pauseBtn.textContent = "⏸ Tạm dừng";
      this.inputEl.disabled = false;
      this.inputEl.value = "";
      this._updateHud();
      this._updateTypingStatus();
      setTimeout(() => this.inputEl.focus(), 30);

      this.lastTime = performance.now();
      if (this.rafId) cancelAnimationFrame(this.rafId);
      const loop = (now) => {
        if (!this.running) return;
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
        this.lastTime = now;
        if (!this.paused) {
          this.update(dt);
        }
        this.draw(dt);
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    _getLocked() {
      if (!this.lockedId) return null;
      return this.falling.find((f) => f.uid === this.lockedId) || null;
    }

    unlockTarget() {
      this.lockedId = null;
      this.inputEl.value = "";
      this._updateTypingStatus();
    }

    _showTypoFlash(ch) {
      this.inputEl.classList.remove("typo-shake");
      void this.inputEl.offsetWidth;
      this.inputEl.classList.add("typo-shake");
      if (this.typoEl) {
        this.typoEl.textContent = ch ? `✖ '${ch}'` : "✖ Chưa khớp";
        this.typoEl.hidden = false;
        clearTimeout(this.typoTimer);
        this.typoTimer = setTimeout(() => { this.typoEl.hidden = true; }, 650);
      }
      this.api.playSfx("bad");
    }

    _syncFromInput() {
      const raw = this.inputEl.value;
      if (!raw) {
        this.lockedId = null;
        this._updateTypingStatus();
        return;
      }

      const typedLower = raw.toLowerCase();
      let locked = this._getLocked();

      // If no word is locked yet, lock the lowest falling word starting with typed text
      if (!locked) {
        const candidates = this.falling
          .filter((f) => f.target.startsWith(typedLower))
          .sort((a, b) => b.y - a.y);
        if (candidates.length > 0) {
          locked = candidates[0];
          this.lockedId = locked.uid;
          locked.typed = typedLower.length;
          this.roundShots += 1;
          this.roundHits += 1;
          this._fireBulletAt(locked);
          this._checkWordComplete(locked);
        } else {
          this.roundShots += 1;
          const badChar = raw.slice(-1);
          this.inputEl.value = "";
          this._showTypoFlash(badChar);
        }
        this._updateTypingStatus();
        return;
      }

      // Already locked on a word
      if (locked.target.startsWith(typedLower)) {
        const prev = locked.typed;
        locked.typed = typedLower.length;
        if (locked.typed > prev) {
          this.roundShots += 1;
          this.roundHits += 1;
          this._fireBulletAt(locked);
        }
        this._checkWordComplete(locked);
      } else {
        // Typo! Keep valid prefix in the text box so user always sees exact progress without struggling with backspace
        this.roundShots += 1;
        const badChar = raw.slice(-1);
        locked.shake = 0.24;
        this.inputEl.value = locked.target.slice(0, locked.typed);
        this._showTypoFlash(badChar);
      }
      this._updateTypingStatus();
    }

    _fireBulletAt(targetItem) {
      const sx = this.width / 2;
      const sy = this.height - 28;
      const ang = Math.atan2(targetItem.y - sy, targetItem.x - sx);
      this.shipAngle = ang;
      this.shipRecoil = 6;
      this.bullets.push({
        x: sx + Math.cos(ang) * 18,
        y: sy + Math.sin(ang) * 18,
        tx: targetItem.x,
        ty: targetItem.y,
        color: targetItem.palette.border,
        life: 1
      });
      this.api.playSfx("tick");
    }

    _checkWordComplete(item) {
      if (item.typed < item.target.length) return;

      // Remove word from falling list
      this.falling = this.falling.filter((f) => f.uid !== item.uid);
      this.lockedId = null;
      this.inputEl.value = "";

      // Evaluate SRS + Gold via main VocabApp
      const isRetry = this.seenThisRound.has(item.word.id);
      this.seenThisRound.add(item.word.id);
      const res = this.api.recordShooterHit(item.word.id, this.subMode, isRetry);

      this.score += 50 + item.target.length * 5;
      this.roundCleared += 1;
      this.roundShards += res.shards || 0;
      this.roundGold += res.gold || 0;

      // Celebrate!
      this.mascotMood = res.gold > 0 ? "gold" : "happy";
      this.mascotMoodTimer = 1.1;
      if (this.voiceOn) this.api.speak(item.word.word);

      // Burst particles
      const colors = ["#F4D27A", "#EFAAB6", "#A4C99E", "#9DC0DE", "#CFC1E8"];
      for (let i = 0; i < 14; i++) {
        const a = (Math.PI * 2 * i) / 14 + Math.random() * 0.3;
        const sp = 55 + Math.random() * 95;
        this.particles.push({
          x: item.x,
          y: item.y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp,
          size: 4 + Math.random() * 4,
          color: colors[i % colors.length],
          life: 0.7 + Math.random() * 0.25,
          maxLife: 0.95,
          shape: i % 2 === 0 ? "star" : "dot"
        });
      }

      // Floating Vietnamese meaning (or EN word in vi mode) + shard reward
      const mainFloat = this.subMode === "en"
        ? item.word.meaning
        : `${item.word.word} ${item.word.ipa || ""}`.trim();
      const subFloat = res.gold > 0
        ? `+${res.shards}✨ → +${res.gold} 🪙 Vàng!`
        : res.shards > 0 ? `+${res.shards} ✨` : "";

      this.floatTexts.push({
        x: Math.max(95, Math.min(this.width - 95, item.x)),
        y: Math.max(46, item.y),
        text: mainFloat,
        sub: subFloat,
        life: 1.65,
        maxLife: 1.65
      });

      this._updateHud();
      this._checkWaveFinished();
    }

    _spawnWord() {
      if (!this.waveQueue.length) return;
      const w = this.waveQueue.shift();
      const target = String(w.word || "").trim().toLowerCase();
      const displayText = this.subMode === "en" ? w.word : w.meaning;

      // Measure width cleanly
      this.ctx.font = '700 15px "Quicksand", "Nunito", sans-serif';
      const txtW = this.ctx.measureText(displayText).width;
      const boxW = Math.min(this.width - 40, Math.max(96, txtW + 30));
      const boxH = this.subMode === "vi" ? 46 : 34;

      // Choose an X that avoids colliding with existing top pills
      const margin = boxW / 2 + 16;
      let bestX = margin + Math.random() * Math.max(20, this.width - margin * 2);
      for (let attempt = 0; attempt < 8; attempt++) {
        const cand = margin + Math.random() * Math.max(20, this.width - margin * 2);
        const crowded = this.falling.some((f) => f.y < 110 && Math.abs(f.x - cand) < (f.w + boxW) * 0.55);
        if (!crowded) { bestX = cand; break; }
      }

      const palette = PASTEL_PILLS[Math.floor(Math.random() * PASTEL_PILLS.length)];
      this.falling.push({
        uid: "f_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6),
        word: w,
        target,
        displayText,
        typed: 0,
        x: bestX,
        y: -22,
        w: boxW,
        h: boxH,
        speed: SPEED_PRESETS[this.speedKey].fall * (0.9 + Math.random() * 0.22),
        palette,
        shake: 0,
        swayPhase: Math.random() * Math.PI * 2
      });
    }

    _handleMiss(item) {
      if (this.lockedId === item.uid) {
        this.lockedId = null;
        this.inputEl.value = "";
      }
      this.hearts = Math.max(0, this.hearts - 1);
      this.roundMissed.push(item.word);
      this.mascotMood = "oops";
      this.mascotMoodTimer = 1.2;
      this.api.recordShooterMiss(item.word.id);

      this.floatTexts.push({
        x: Math.max(95, Math.min(this.width - 95, item.x)),
        y: this.height - 54,
        text: `${item.word.word} = ${item.word.meaning}`,
        sub: "💔 Lỡ mất · Về Hộp 0",
        isMiss: true,
        life: 1.9,
        maxLife: 1.9
      });

      this._updateHud();
      this._updateTypingStatus();

      if (this.hearts <= 0) {
        this._finishRound(false);
      } else {
        this._checkWaveFinished();
      }
    }

    _checkWaveFinished() {
      if (this.hearts > 0 && this.waveQueue.length === 0 && this.falling.length === 0) {
        this._finishRound(true);
      }
    }

    _finishRound(won) {
      this.stop();
      const acc = this.roundShots > 0 ? Math.round((this.roundHits / this.roundShots) * 100) : 100;
      const remainingDue = this.api.getPlayPool().length;

      const missedHtml = this.roundMissed.length
        ? `<div class="shooter-missed-list"><strong>Từ vừa bỏ lỡ:</strong> ${this.roundMissed.map((w) => `<span>${this.api.escapeHtml(w.word)} (${this.api.escapeHtml(w.meaning)})</span>`).join(" · ")}</div>`
        : "";

      this.overlayEl.hidden = false;
      this.overlayEl.innerHTML = `
        <div class="shooter-card-box">
          <div style="font-size:1.8rem; margin-bottom:4px;">${won ? "🌟🎉" : "🌸💪"}</div>
          <h3>${won ? `Hoàn thành Đợt ${this.waveIndex}!` : "Hết tim rồi, nghỉ chút nhé!"}</h3>
          <div class="shooter-ov-meta">
            <span>🏆 ${this.score} điểm</span>
            <span>✅ ${this.roundCleared} từ</span>
            <span>🎯 ${acc}% chính xác</span>
            <span>✨ +${this.roundShards} mảnh${this.roundGold > 0 ? ` (+${this.roundGold} 🪙)` : ""}</span>
          </div>
          ${missedHtml}
          <div class="shooter-ov-btns">
            ${remainingDue > 0
              ? `<button type="button" class="btn btn-primary btn-sm" data-sh-act="nextwave">▶ Bắn đợt tiếp (${remainingDue} từ)</button>`
              : `<button type="button" class="btn btn-primary btn-sm" data-sh-act="practice">🍀 Luyện tự do tiếp</button>`
            }
            <button type="button" class="btn btn-sm" data-sh-act="restart">↺ Chơi lại</button>
            <a href="index.html#avatar" class="btn btn-soft btn-sm" style="text-decoration:none;">👗 Mua đồ Bé Mây</a>
          </div>
        </div>
      `;
      this._bindOverlayButtons();
      this.api.refreshUI();
    }

    _updateHud() {
      if (this.hudScoreEl) this.hudScoreEl.textContent = `🏆 ${this.score}`;
      const left = this.waveQueue.length + this.falling.length;
      if (this.hudWaveEl) {
        this.hudWaveEl.textContent = `Đợt ${this.waveIndex} · Còn ${left} từ`;
      }
      if (this.hudShardsEl) {
        this.hudShardsEl.textContent = `✨ +${this.roundShards}`;
      }
      if (this.hudHeartsEl) {
        this.hudHeartsEl.textContent = "❤️".repeat(this.hearts) + "🤍".repeat(Math.max(0, 3 - this.hearts));
      }
    }

    _updateTypingStatus() {
      if (!this.statusEl) return;
      if (!this.running) {
        this.statusEl.innerHTML = `<span class="st-muted">Bấm Bắt đầu để gõ từ tại đây</span>`;
        return;
      }
      const locked = this._getLocked();
      if (!locked) {
        this.statusEl.innerHTML = `<span class="st-muted">🎯 Gõ chữ cái đầu của từ đang rơi để khóa mục tiêu</span>`;
        return;
      }
      const donePart = this.api.escapeHtml(locked.word.word.slice(0, locked.typed));
      if (this.subMode === "en") {
        const restPart = this.api.escapeHtml(locked.word.word.slice(locked.typed));
        this.statusEl.innerHTML = `🎯 <span class="st-done">${donePart}</span><span class="st-rest">${restPart}</span> <span class="st-muted">(${locked.typed}/${locked.target.length})</span>`;
      } else {
        const blanks = "_".repeat(Math.max(0, locked.target.length - locked.typed));
        this.statusEl.innerHTML = `🎯 <span class="st-muted">${this.api.escapeHtml(locked.word.meaning)}:</span> <span class="st-done">${donePart}</span><span class="st-rest">${blanks}</span> <span class="st-muted">(${locked.typed}/${locked.target.length})</span>`;
      }
    }

    update(dt) {
      const preset = SPEED_PRESETS[this.speedKey];

      // Clouds
      this.clouds.forEach((c) => {
        c.x += c.spd * dt;
        if (c.x > 1.15) c.x = -0.15;
      });

      // Spawn timer
      if (this.waveQueue.length > 0 && this.falling.length < preset.maxOnScreen) {
        this.spawnTimer -= dt * 1000;
        if (this.spawnTimer <= 0 || this.falling.length === 0) {
          this._spawnWord();
          this.spawnTimer = preset.spawnMs;
          this._updateHud();
        }
      }

      // Falling words
      let danger = false;
      const toMiss = [];
      for (const f of this.falling) {
        f.y += f.speed * dt;
        f.swayPhase += dt * 1.4;
        if (f.shake > 0) f.shake = Math.max(0, f.shake - dt);
        if (f.y > this.height * 0.72) danger = true;
        if (f.y > this.height - 34) toMiss.push(f);
      }

      if (toMiss.length) {
        for (const m of toMiss) {
          this.falling = this.falling.filter((x) => x.uid !== m.uid);
          this._handleMiss(m);
        }
      }

      // Ship tracking locked word
      const locked = this._getLocked();
      if (locked) {
        const targetAng = Math.atan2(locked.y - (this.height - 28), locked.x - this.width / 2);
        this.shipAngle += (targetAng - this.shipAngle) * Math.min(1, dt * 14);
      } else {
        this.shipAngle += (-Math.PI / 2 - this.shipAngle) * Math.min(1, dt * 5);
      }
      if (this.shipRecoil > 0) this.shipRecoil = Math.max(0, this.shipRecoil - dt * 28);

      // Mascot mood
      if (this.mascotMoodTimer > 0) {
        this.mascotMoodTimer -= dt;
        if (this.mascotMoodTimer <= 0) this.mascotMood = "idle";
      } else if (danger) {
        this.mascotMood = "worried";
      } else {
        this.mascotMood = "idle";
      }

      // Bullets
      for (const b of this.bullets) {
        b.x += (b.tx - b.x) * Math.min(1, dt * 22);
        b.y += (b.ty - b.y) * Math.min(1, dt * 22);
        b.life -= dt * 4.5;
      }
      this.bullets = this.bullets.filter((b) => b.life > 0);

      // Particles
      for (const p of this.particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 90 * dt;
        p.life -= dt;
      }
      this.particles = this.particles.filter((p) => p.life > 0);

      // Floating texts
      for (const ft of this.floatTexts) {
        ft.y -= 24 * dt;
        ft.life -= dt;
      }
      this.floatTexts = this.floatTexts.filter((ft) => ft.life > 0);
    }

    draw() {
      const ctx = this.ctx;
      const w = this.width;
      const h = this.height;
      const t = performance.now() / 1000;

      ctx.save();
      ctx.scale(this.dpr, this.dpr);

      // 1. Dreamy Cozy Pastel Sky Gradient
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, "#EBF2FB");
      grad.addColorStop(0.55, "#F6EFFA");
      grad.addColorStop(1, "#FBF4EB");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // 2. Twinkling pastel stars
      for (const s of this.stars) {
        const alpha = 0.45 + 0.45 * Math.sin(t * 2.2 + s.phase);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        this._drawMiniStar(ctx, s.x * w, s.y * h, s.r);
      }
      ctx.globalAlpha = 1;

      // 3. Cute Pastel Saturn Planet (top-right, nodding to the video!)
      this._drawPastelPlanet(ctx, w - 68, 54);

      // 4. Soft fluffy pastel clouds
      for (const c of this.clouds) {
        this._drawCloud(ctx, c.x * w, c.y * h, c.s);
      }

      // 5. Soft ground horizon wave
      ctx.beginPath();
      ctx.moveTo(0, h - 22);
      ctx.quadraticCurveTo(w * 0.25, h - 34, w * 0.5, h - 22);
      ctx.quadraticCurveTo(w * 0.75, h - 12, w, h - 24);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fillStyle = "#F3EADB";
      ctx.fill();
      ctx.strokeStyle = "rgba(130, 110, 96, 0.22)";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // 6. Subtle aim guide line to locked word
      const locked = this._getLocked();
      if (locked) {
        ctx.save();
        ctx.setLineDash([4, 6]);
        ctx.strokeStyle = "rgba(217, 164, 56, 0.45)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(w / 2, h - 28);
        ctx.lineTo(locked.x, locked.y);
        ctx.stroke();
        ctx.restore();
      }

      // 7. Bullets (pastel glowing star bolts)
      for (const b of this.bullets) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, b.life);
        ctx.fillStyle = "#F4CF74";
        ctx.strokeStyle = "#523B31";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // 8. Falling Word Pills
      for (const f of this.falling) {
        this._drawWordPill(ctx, f, f.uid === this.lockedId);
      }

      // 9. Burst Particles
      for (const p of this.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        if (p.shape === "star") {
          this._drawMiniStar(ctx, p.x, p.y, p.size);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 10. Floating Vietnamese Meaning & Shard Popups
      for (const ft of this.floatTexts) {
        ctx.save();
        const a = Math.min(1, ft.life / 0.45);
        ctx.globalAlpha = Math.max(0, a);
        ctx.font = '700 13.5px "Quicksand", "Nunito", sans-serif';
        const tw = ctx.measureText(ft.text).width;
        const pw = tw + 22;
        const ph = ft.sub ? 38 : 26;
        const px = ft.x - pw / 2;
        const py = ft.y - ph / 2;

        this._roundRect(ctx, px, py, pw, ph, 12);
        ctx.fillStyle = ft.isMiss ? "rgba(252, 239, 241, 0.96)" : "rgba(255, 253, 248, 0.95)";
        ctx.fill();
        ctx.strokeStyle = ft.isMiss ? "#D4939B" : "#C5D9BF";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillStyle = ft.isMiss ? "#8E4A52" : "#4A372B";
        ctx.fillText(ft.text, ft.x, ft.sub ? py + 13 : py + ph / 2);

        if (ft.sub) {
          ctx.font = '700 11px "Quicksand", sans-serif';
          ctx.fillStyle = ft.isMiss ? "#B05D66" : "#8B691E";
          ctx.fillText(ft.sub, ft.x, py + 28);
        }
        ctx.restore();
      }

      // 11. Cute Star-Launcher Ship (bottom center)
      this._drawStarShip(ctx, w / 2, h - 24);

      // 12. Cute Cheering Gấu Mochi (bottom left)
      this._drawMascotBear(ctx, 42, h - 34, t);

      ctx.restore();
    }

    _drawWordPill(ctx, f, isLocked) {
      const shakeX = f.shake > 0 ? Math.sin(f.shake * 70) * 5 : 0;
      const swayX = Math.sin(f.swayPhase) * 2.5;
      const cx = f.x + shakeX + swayX;
      const cy = f.y;
      const x = cx - f.w / 2;
      const y = cy - f.h / 2;

      ctx.save();
      // Soft drop shadow
      this._roundRect(ctx, x, y + 3, f.w, f.h, 14);
      ctx.fillStyle = "rgba(82, 59, 49, 0.08)";
      ctx.fill();

      // Main pill
      this._roundRect(ctx, x, y, f.w, f.h, 14);
      ctx.fillStyle = isLocked ? "#FFFDF8" : f.palette.bg;
      ctx.fill();
      ctx.strokeStyle = isLocked ? "#D9A438" : f.palette.border;
      ctx.lineWidth = isLocked ? 2.4 : 1.9;
      ctx.stroke();

      // Cute target corner brackets when locked (like video!)
      if (isLocked) {
        const pad = 5;
        const cl = 9;
        ctx.strokeStyle = "#D9A438";
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        // Top-left
        ctx.beginPath(); ctx.moveTo(x - pad, y - pad + cl); ctx.lineTo(x - pad, y - pad); ctx.lineTo(x - pad + cl, y - pad); ctx.stroke();
        // Top-right
        ctx.beginPath(); ctx.moveTo(x + f.w + pad - cl, y - pad); ctx.lineTo(x + f.w + pad, y - pad); ctx.lineTo(x + f.w + pad, y - pad + cl); ctx.stroke();
        // Bottom-left
        ctx.beginPath(); ctx.moveTo(x - pad, y + f.h + pad - cl); ctx.lineTo(x - pad, y + f.h + pad); ctx.lineTo(x - pad + cl, y + f.h + pad); ctx.stroke();
        // Bottom-right
        ctx.beginPath(); ctx.moveTo(x + f.w + pad - cl, y + f.h + pad); ctx.lineTo(x + f.w + pad, y + f.h + pad); ctx.lineTo(x + f.w + pad, y + f.h + pad - cl); ctx.stroke();
      }

      // Draw text
      ctx.textBaseline = "middle";
      if (this.subMode === "en") {
        ctx.font = '700 15.5px "Quicksand", "Nunito", sans-serif';
        const full = f.word.word;
        const done = full.slice(0, f.typed);
        const rest = full.slice(f.typed);
        const fullW = ctx.measureText(full).width;
        const doneW = ctx.measureText(done).width;
        const startX = cx - fullW / 2;

        if (f.typed > 0) {
          this._roundRect(ctx, startX - 3, cy - 10, doneW + 4, 20, 6);
          ctx.fillStyle = "#DFF1DB";
          ctx.fill();
        }
        ctx.textAlign = "left";
        if (done) {
          ctx.fillStyle = "#2E783C";
          ctx.fillText(done, startX, cy + 0.5);
        }
        if (rest) {
          ctx.fillStyle = "#4A372B";
          ctx.fillText(rest, startX + doneW, cy + 0.5);
          // Underline next character if locked
          if (isLocked) {
            const nextW = ctx.measureText(rest[0]).width;
            ctx.fillStyle = "#D9A438";
            ctx.fillRect(startX + doneW, cy + 9, nextW, 2.2);
          }
        }
      } else {
        // VI meaning on top, masked EN progress below
        ctx.font = '700 13.5px "Quicksand", "Nunito", sans-serif';
        ctx.textAlign = "center";
        ctx.fillStyle = "#4A372B";
        ctx.fillText(f.displayText, cx, cy - 8);

        const done = f.word.word.slice(0, f.typed);
        const blanks = "•".repeat(Math.max(0, f.target.length - f.typed));
        ctx.font = '700 12.5px "JetBrains Mono", Consolas, monospace';
        const comboW = ctx.measureText(done + blanks).width;
        const sx = cx - comboW / 2;
        ctx.textAlign = "left";
        ctx.fillStyle = "#2E783C";
        ctx.fillText(done, sx, cy + 11);
        ctx.fillStyle = "#A69588";
        ctx.fillText(blanks, sx + ctx.measureText(done).width, cy + 11);
      }

      ctx.restore();
    }

    _drawStarShip(ctx, x, y) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(this.shipAngle + Math.PI / 2);
      ctx.translate(0, this.shipRecoil);

      // Cute wings
      ctx.fillStyle = "#EBB9C2";
      ctx.strokeStyle = "#523B31";
      ctx.lineWidth = 1.9;
      ctx.beginPath();
      ctx.moveTo(-16, 8); ctx.quadraticCurveTo(-20, 0, -9, -6); ctx.lineTo(-9, 10); ctx.closePath();
      ctx.fill(); ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(16, 8); ctx.quadraticCurveTo(20, 0, 9, -6); ctx.lineTo(9, 10); ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Cream rocket body
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath();
      ctx.moveTo(0, -21);
      ctx.quadraticCurveTo(13, -7, 10, 12);
      ctx.lineTo(-10, 12);
      ctx.quadraticCurveTo(-13, -7, 0, -21);
      ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Pastel window
      ctx.fillStyle = "#B8D3EB";
      ctx.beginPath();
      ctx.arc(0, -3, 5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Little golden star tip
      ctx.fillStyle = "#F4CF74";
      ctx.beginPath();
      ctx.arc(0, -14, 2.4, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    _drawPastelPlanet(ctx, x, y) {
      ctx.save();
      ctx.translate(x, y);
      // Back ring
      ctx.strokeStyle = "#E8CF92";
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.ellipse(0, 2, 34, 9.5, -0.24, Math.PI, Math.PI * 2);
      ctx.stroke();

      // Planet sphere
      ctx.fillStyle = "#F6CFB8";
      ctx.strokeStyle = "#7D6252";
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(0, 0, 19, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      // Cute face on planet
      ctx.fillStyle = "#523B31";
      ctx.beginPath(); ctx.arc(-6, -2, 1.7, 0, Math.PI * 2); ctx.arc(6, -2, 1.7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#523B31";
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(0, 1, 3.2, 0.2, Math.PI - 0.2); ctx.stroke();

      // Front ring
      ctx.strokeStyle = "#F4DFAA";
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.ellipse(0, 2, 34, 9.5, -0.24, 0, Math.PI);
      ctx.stroke();
      ctx.restore();
    }

    _drawCloud(ctx, x, y, s) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(s, s);
      ctx.fillStyle = "rgba(255, 253, 249, 0.72)";
      ctx.beginPath();
      ctx.arc(-18, 4, 14, 0, Math.PI * 2);
      ctx.arc(0, -2, 18, 0, Math.PI * 2);
      ctx.arc(20, 4, 13, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    _drawMascotBear(ctx, x, y, t) {
      const bob = Math.sin(t * 3.2) * 2.2;
      ctx.save();
      ctx.translate(x, y + bob);
      // Ears
      ctx.fillStyle = "#FFFDF9";
      ctx.strokeStyle = "#523B31";
      ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.arc(-13, -15, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(13, -15, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Face
      ctx.beginPath(); ctx.ellipse(0, 0, 20, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Blush
      ctx.fillStyle = "rgba(239, 174, 184, 0.72)";
      ctx.beginPath(); ctx.ellipse(-11, 3, 4, 2.2, 0, 0, Math.PI * 2); ctx.ellipse(11, 3, 4, 2.2, 0, 0, Math.PI * 2); ctx.fill();
      // Eyes based on mood
      ctx.fillStyle = "#4A372B";
      ctx.strokeStyle = "#4A372B";
      ctx.lineWidth = 1.8;
      ctx.lineCap = "round";
      if (this.mascotMood === "happy" || this.mascotMood === "gold") {
        ctx.beginPath(); ctx.arc(-7, -1, 3, Math.PI, 0); ctx.stroke();
        ctx.beginPath(); ctx.arc(7, -1, 3, Math.PI, 0); ctx.stroke();
      } else if (this.mascotMood === "oops") {
        ctx.beginPath(); ctx.moveTo(-9, -3); ctx.lineTo(-5, 1); ctx.moveTo(-5, -3); ctx.lineTo(-9, 1); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(5, -3); ctx.lineTo(9, 1); ctx.moveTo(9, -3); ctx.lineTo(5, 1); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(-7, -2, 2.1, 0, Math.PI * 2); ctx.arc(7, -2, 2.1, 0, Math.PI * 2); ctx.fill();
      }
      // Mouth
      ctx.beginPath();
      if (this.mascotMood === "worried" || this.mascotMood === "oops") {
        ctx.arc(0, 6, 3, Math.PI + 0.3, -0.3);
      } else {
        ctx.arc(0, 3, 3.2, 0.2, Math.PI - 0.2);
      }
      ctx.stroke();
      ctx.restore();
    }

    _drawMiniStar(ctx, x, y, r) {
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.quadraticCurveTo(x, y, x, y + r);
      ctx.quadraticCurveTo(x, y, x - r, y);
      ctx.quadraticCurveTo(x, y, x, y - r);
      ctx.closePath();
      ctx.fill();
    }

    _roundRect(ctx, x, y, w, h, r) {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    }
  }

  global.StarShooterGame = StarShooterGame;
})(window);
