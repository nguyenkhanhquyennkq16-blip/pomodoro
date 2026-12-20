/* =========================================================================
   MODULE NHÂN VẬT BÉ MÂY (be-may.js)
   - Chứa toàn bộ: CSS Bé Mây, Dữ liệu Tủ Đồ (AVATAR_CATALOG), Màu tóc,
     Tông da, Câu thoại động viên, Giao diện Modal Tủ Đồ và bộ vẽ AvatarUI.
   - Khi cần nâng cấp tủ đồ / thêm quần áo, tóc, nón, phụ kiện, giày dép,
     danh mục mới hay hiệu ứng cho Bé Mây: CHỈ CẦN CHỈNH SỬA FILE NÀY!
   - Hoàn toàn tương thích và giữ nguyên 100% dữ liệu lưu cũ
     (LocalStorage key: "pomodoro_paper_note_v2").
   ========================================================================= */
(function () {
  // =========================================================================
  // PHẦN A: CSS RIÊNG CỦA BÉ MÂY & TỦ ĐỒ (TỰ ĐỘNG NẠP VÀO <head>)
  // =========================================================================
  const BE_MAY_CSS = `
    /* =========================================================================
       MODULE NHÂN VẬT NỮ THAY ĐỒ CUTE (GỌN GÀNG, PASTEL DỊU, KHÔNG RỐI)
       ========================================================================= */
    .avatar-top-badge {
      padding: 2px;
      overflow: hidden;
    }
    .avatar-top-badge svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .modal-card.avatar-modal-card {
      max-width: 880px;
      padding: 15px 18px 16px;
      display: flex;
      flex-direction: column;
      height: min(650px, 88vh);
      max-height: 88vh;
      overflow: hidden;
    }

    @media (max-width: 740px) {
      .modal-card.avatar-modal-card {
        height: auto;
        max-height: 90vh;
        overflow-y: auto;
      }
    }

    .avatar-workspace {
      display: grid;
      grid-template-columns: 276px minmax(0, 1fr);
      gap: 15px;
      flex: 1;
      min-height: 0;
      overflow: hidden;
    }

    @media (max-width: 740px) {
      .avatar-workspace {
        grid-template-columns: 1fr;
        overflow: visible;
      }
    }

    .avatar-stage-col {
      display: flex;
      flex-direction: column;
      gap: 9px;
      min-height: 0;
    }

    .avatar-stage-card {
      position: relative;
      flex: 1;
      min-height: 280px;
      border-radius: 15px;
      background-color: #FCF8F1;
      background-image: radial-gradient(rgba(198, 184, 166, 0.36) 1.15px, transparent 1.15px);
      background-size: 18px 18px;
      border: 1.5px solid #E6DDD0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 10px 10px 6px;
      overflow: hidden;
    }

    .avatar-tryon-badge {
      position: absolute;
      top: 8px;
      left: 8px;
      right: 8px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 4px 9px;
      border-radius: 999px;
      background: rgba(251, 244, 222, 0.96);
      border: 1px solid #E2CE94;
      font-size: 0.72rem;
      font-weight: 700;
      color: #6E5824;
      z-index: 4;
    }

    .avatar-tryon-badge[hidden] {
      display: none;
    }

    .avatar-tryon-reset {
      border: none;
      background: rgba(82, 59, 49, 0.08);
      border-radius: 999px;
      padding: 1px 7px;
      font-size: 0.68rem;
      font-weight: 700;
      color: var(--ink-main);
    }

    .avatar-tryon-reset:hover {
      background: rgba(82, 59, 49, 0.16);
    }

    .avatar-figure-wrap {
      width: 214px;
      height: 272px;
      max-height: 100%;
      display: grid;
      place-items: center;
      filter: drop-shadow(0 5px 10px rgba(82, 59, 49, 0.08));
    }

    .avatar-figure-wrap svg {
      width: 100%;
      height: 100%;
      overflow: visible;
    }

    .avatar-anim-body {
      transform-box: fill-box;
      transform-origin: 50% 95%;
      animation: avatarBreathe 4.6s ease-in-out infinite;
    }

    .avatar-anim-expr {
      transform-box: fill-box;
      transform-origin: center center;
      animation: stkFloat 3.6s ease-in-out infinite;
    }

    body.stickers-static .avatar-anim-body,
    body.stickers-static .avatar-anim-expr {
      animation: none !important;
    }

    @keyframes avatarBreathe {
      0%, 100% { transform: translateY(0px) scale(1, 1); }
      50%      { transform: translateY(-2.2px) scale(1.008, 0.994); }
    }

    @media (prefers-reduced-motion: reduce) {
      .avatar-anim-body, .avatar-anim-expr {
        animation: none !important;
      }
    }

    .avatar-name-row {
      display: flex;
      align-items: center;
      gap: 6px;
    }

    .avatar-name-input {
      flex: 1;
      padding: 5px 10px;
      font-size: 0.84rem;
      font-weight: 700;
      text-align: center;
      border-radius: 9px;
    }

    .avatar-tone-box {
      background: #FAF6F0;
      border: 1px solid var(--card-border);
      border-radius: 11px;
      padding: 7px 10px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .avatar-tone-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }

    .avatar-tone-label {
      font-size: 0.72rem;
      font-weight: 700;
      color: var(--ink-sub);
      white-space: nowrap;
    }

    .avatar-swatches {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      flex-wrap: wrap;
    }

    .avatar-swatch {
      width: 18px;
      height: 18px;
      border-radius: 50%;
      border: 1.6px solid rgba(82, 59, 49, 0.25);
      background: var(--sw-bg);
      padding: 0;
    }

    .avatar-swatch:hover {
      transform: scale(1.12);
    }

    .avatar-swatch.active {
      box-shadow: 0 0 0 1.8px #FFFDF9, 0 0 0 3.2px var(--outline-warm);
    }

    .avatar-stage-actions {
      display: flex;
      gap: 6px;
    }

    .avatar-stage-actions .sticker-mini-action {
      flex: 1;
      padding: 5px 7px;
      text-align: center;
      font-size: 0.74rem;
    }

    .avatar-closet-col {
      display: flex;
      flex-direction: column;
      gap: 9px;
      min-width: 0;
      min-height: 0;
      overflow: hidden;
    }

    /* Khung thanh Danh mục Tủ Đồ có thể thu gọn / mở rộng mượt mà */
    .avatar-cat-wrap {
      display: flex;
      flex-direction: column;
      gap: 5px;
      background: #F4EFE6;
      padding: 5px 6px;
      border-radius: 12px;
      border: 1px solid #EAE0D0;
      flex-shrink: 0;
    }

    .avatar-cat-bar-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding: 1px 2px;
    }

    .avatar-cat-active-nav {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-width: 0;
    }

    .avatar-cat-step-btn {
      width: 22px;
      height: 22px;
      border-radius: 7px;
      border: 1px solid #DFD4C2;
      background: #FFFDF9;
      color: var(--ink-sub);
      font-size: 0.78rem;
      font-weight: 700;
      display: grid;
      place-items: center;
      line-height: 1;
    }

    .avatar-cat-step-btn:hover {
      background: #FAF6EE;
      color: var(--ink-main);
      border-color: #CBBAA3;
    }

    .avatar-cat-current-pill {
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--ink-main);
      padding: 2px 9px;
      border-radius: 999px;
      background: #FFFDF9;
      border: 1px solid #E3D8C6;
      white-space: nowrap;
    }

    .avatar-cat-collapse-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      padding: 2px 9px;
      border-radius: 999px;
      border: 1px solid #DFD4C2;
      background: #FFFDF9;
      font-size: 0.71rem;
      font-weight: 700;
      color: var(--ink-sub);
      white-space: nowrap;
    }

    .avatar-cat-collapse-btn:hover {
      background: #FAF6EE;
      color: var(--ink-main);
      border-color: #CBBAA3;
    }

    .avatar-cat-tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      padding-top: 2px;
      flex-shrink: 0;
    }

    .avatar-cat-wrap.collapsed .avatar-cat-tabs {
      display: none;
    }

    .avatar-cat-tab {
      border: none;
      background: transparent;
      padding: 5px 9px;
      border-radius: 8px;
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--ink-sub);
      white-space: nowrap;
    }

    .avatar-cat-tab:hover {
      color: var(--ink-main);
    }

    .avatar-cat-tab.active {
      background: var(--card-bg);
      color: var(--ink-main);
      box-shadow: 0 1px 4px rgba(82, 59, 49, 0.08);
    }

    /* Thanh chọn 10 màu tóc pastel & tự nhiên ngay trong tab Tóc */
    .avatar-hair-palette-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 7px 10px;
      padding: 7px 11px;
      border-radius: 11px;
      background: #FAF6F0;
      border: 1.25px solid #E6DDD0;
      flex-shrink: 0;
    }

    .avatar-hair-palette-bar[hidden] {
      display: none;
    }

    .avatar-hair-palette-head {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 0.74rem;
      font-weight: 700;
      color: var(--ink-sub);
      white-space: nowrap;
    }

    .avatar-hair-palette-name {
      padding: 1px 8px;
      border-radius: 999px;
      background: #FFFDF9;
      border: 1px solid #E2D7C6;
      color: var(--ink-main);
      font-size: 0.71rem;
      font-weight: 700;
    }

    .avatar-hair-palette-swatches {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 6px;
    }

    .avatar-hair-chip {
      width: 22px;
      height: 22px;
      border-radius: 50%;
      border: 1.8px solid rgba(74, 53, 37, 0.28);
      background: radial-gradient(circle at 32% 28%, var(--sw-hi, #fff) 0%, var(--sw-bg) 52%, var(--sw-dark, var(--sw-bg)) 100%);
      padding: 0;
      position: relative;
      transition: transform 0.14s ease, box-shadow 0.14s ease;
    }

    .avatar-hair-chip:hover {
      transform: scale(1.14);
      border-color: var(--outline-warm);
    }

    .avatar-hair-chip.active {
      box-shadow: 0 0 0 2px #FFFDF9, 0 0 0 3.6px var(--outline-warm);
      transform: scale(1.06);
    }

    .avatar-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 9px;
      flex: 1;
      min-height: 0;
      align-content: start;
      overflow-y: auto;
      overscroll-behavior: contain;
      padding-right: 4px;
    }

    @media (max-width: 560px) {
      .avatar-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    .avatar-item-card {
      background: #FCF9F3;
      border: 1.25px solid #E7DFD2;
      border-radius: 13px;
      padding: 9px 8px 8px;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 5px;
      transition: border-color 0.15s ease, background-color 0.15s ease;
    }

    .avatar-item-card:hover {
      border-color: #D2C4AD;
    }

    .avatar-item-card.owned {
      background: #FFFDF9;
      border-color: #DFD5C5;
    }

    .avatar-item-card.equipped {
      background: #F4F9F2;
      border-color: #B8D4B2;
    }

    .avatar-item-card.trying {
      background: #FCF7E8;
      border-color: #DFC884;
    }

    .avatar-thumb-btn {
      width: 82px;
      height: 82px;
      border: 1px solid rgba(166, 146, 126, 0.2);
      border-radius: 12px;
      background: #FAF6F0;
      padding: 2px;
      display: grid;
      place-items: center;
      overflow: hidden;
    }

    .avatar-thumb-btn:hover {
      background: #F3EDE2;
    }

    .avatar-thumb-btn svg {
      width: 100%;
      height: 100%;
      pointer-events: none;
    }

    .avatar-item-name {
      font-size: 0.79rem;
      font-weight: 700;
      color: var(--ink-main);
      line-height: 1.22;
    }


    .avatar-item-card.tier-rare {
      border-color: #DFCEE0;
    }
    .avatar-item-card.tier-legend {
      border-color: #E3CE96;
      background: linear-gradient(180deg, #FFFDF7 0%, #FCF6E8 100%);
    }
    .avatar-item-card.tier-legend.equipped {
      background: linear-gradient(180deg, #F6FAF3 0%, #EEF6EA 100%);
      border-color: #B8D4B2;
    }
    .avatar-tier-pill {
      display: inline-block;
      font-size: 0.63rem;
      font-weight: 700;
      padding: 1px 6px;
      border-radius: 999px;
      line-height: 1.3;
    }
    .avatar-tier-pill.rare {
      background: #F4EFFA;
      border: 1px solid #DCD0EC;
      color: #6B568A;
    }
    .avatar-tier-pill.legend {
      background: #FBF2D8;
      border: 1px solid #E2C982;
      color: #7D5E1D;
    }
    .avatar-anim-wing {
      transform-box: fill-box;
      transform-origin: center center;
      animation: avatarWingFloat 4.2s ease-in-out infinite;
    }
    .avatar-anim-halo {
      transform-box: fill-box;
      transform-origin: center center;
      animation: stkFloat 3.8s ease-in-out infinite;
    }
    body.stickers-static .avatar-anim-wing,
    body.stickers-static .avatar-anim-halo {
      animation: none !important;
    }
    @keyframes avatarWingFloat {
      0%, 100% { transform: scale(1, 1); }
      50%      { transform: scale(1.035, 0.985); }
    }
    .avatar-count-pill {
      font-size: 0.72rem;
      font-weight: 700;
      font-family: var(--font-mono);
      padding: 2px 8px;
      border-radius: 999px;
      background: #F4EFE6;
      border: 1px solid #E4D9C7;
      color: var(--ink-sub);
    }

    .avatar-item-style {
      font-size: 0.68rem;
      color: var(--ink-muted);
      line-height: 1.15;
    }

    /* =========================================================================
       GÓC HỌC TẬP MINI CỦA BÉ MÂY (GÓC TRÊN BÊN PHẢI) & CHUYỂN ĐỘNG POMODORO
       ========================================================================= */
    .avatar-desk-widget {
      position: relative;
      flex-shrink: 0;
      width: 184px;
      padding: 5px 6px 5px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      border-radius: 16px;
      background: rgba(255, 253, 249, 0.9);
      border: 1.5px dashed rgba(166, 146, 126, 0.42);
      box-shadow: 0 4px 12px rgba(74, 53, 37, 0.055);
      user-select: none;
      transition: background-color 0.28s ease, border-color 0.28s ease, width 0.22s ease;
    }

    .avatar-desk-widget[hidden] {
      display: none;
    }

    .avatar-desk-widget[data-pomo-state="focus"] {
      background: rgba(243, 247, 241, 0.94);
      border-color: rgba(132, 169, 126, 0.56);
    }

    .avatar-desk-widget[data-pomo-state="shortBreak"] {
      background: rgba(250, 243, 244, 0.94);
      border-color: rgba(207, 150, 156, 0.56);
    }

    .avatar-desk-widget[data-pomo-state="longBreak"] {
      background: rgba(242, 245, 249, 0.94);
      border-color: rgba(141, 164, 186, 0.56);
    }

    .avatar-desk-stage {
      position: relative;
      width: 170px;
      height: 106px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 11px;
      overflow: hidden;
      background: #FBF7F0;
      border: 1px solid rgba(166, 146, 126, 0.22);
    }

    .avatar-desk-btn {
      position: relative;
      z-index: 2;
      width: 100%;
      height: 100%;
      border: none;
      background: transparent;
      padding: 0;
      display: grid;
      place-items: center;
      cursor: pointer;
      transition: transform 0.18s ease;
    }

    .avatar-desk-btn:hover {
      transform: scale(1.022);
    }

    /* Bong bóng thoại động viên thông minh (kem ấm viền nâu, thoáng, không bị cắt mép) */
    .avatar-speech-bubble {
      position: absolute;
      top: 12px;
      right: calc(100% + 10px);
      z-index: 42;
      width: max-content;
      max-width: min(214px, calc(100vw - 230px));
      padding: 8px 12px;
      border-radius: 14px;
      background: #FFFDF6;
      border: 1.8px solid #523B31;
      box-shadow: 0 7px 18px rgba(74, 53, 37, 0.14);
      font-size: 0.77rem;
      font-weight: 700;
      line-height: 1.38;
      color: #4A372B;
      text-align: left;
      pointer-events: none;
      opacity: 0;
      transform: translateX(8px) scale(0.9);
      transition: opacity 0.24s ease, transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
    }

    .avatar-speech-bubble.show {
      opacity: 1;
      transform: translateX(0) scale(1);
    }

    /* Đuôi bong bóng chỉ về phía đầu Bé Mây (mặc định bên phải) */
    .avatar-speech-bubble::before,
    .avatar-speech-bubble::after {
      content: "";
      position: absolute;
      top: 15px;
      width: 0;
      height: 0;
      border-style: solid;
    }

    .avatar-speech-bubble::before {
      left: 100%;
      border-width: 7px 0 7px 9px;
      border-color: transparent transparent transparent #523B31;
    }

    .avatar-speech-bubble::after {
      left: calc(100% - 2px);
      top: 16.5px;
      border-width: 5.5px 0 5.5px 7.5px;
      border-color: transparent transparent transparent #FFFDF6;
    }

    /* Trên màn hình rất hẹp (< 460px): bong bóng nổi lên phía trên đầu Bé Mây, không tràn mép trái */
    @media (max-width: 460px) {
      .avatar-speech-bubble {
        top: auto;
        bottom: calc(100% + 9px);
        right: 0;
        max-width: min(230px, calc(100vw - 36px));
        transform: translateY(6px) scale(0.92);
      }
      .avatar-speech-bubble.show {
        transform: translateY(0) scale(1);
      }
      .avatar-speech-bubble::before {
        top: 100%;
        left: auto;
        right: 36px;
        border-width: 8px 7px 0 7px;
        border-color: #523B31 transparent transparent transparent;
      }
      .avatar-speech-bubble::after {
        top: calc(100% - 2px);
        left: auto;
        right: 37.5px;
        border-width: 6.5px 5.5px 0 5.5px;
        border-color: #FFFDF6 transparent transparent transparent;
      }
    }

    /* Lớp hiệu ứng trái tim hồng & ngôi sao lấp lánh bung ra khi bấm vào Bé Mây */
    .avatar-burst-layer {
      position: absolute;
      inset: 0;
      pointer-events: none;
      overflow: visible;
      z-index: 20;
    }

    .bm-burst-particle {
      position: absolute;
      left: 52%;
      top: 40%;
      width: var(--bs, 15px);
      height: var(--bs, 15px);
      margin-left: calc(var(--bs, 15px) * -0.5);
      margin-top: calc(var(--bs, 15px) * -0.5);
      opacity: 0;
      will-change: transform, opacity;
      animation: bmBurstFly var(--bd, 0.92s) cubic-bezier(0.2, 0.85, 0.32, 1) var(--bdelay, 0s) forwards;
    }

    .bm-burst-particle svg {
      width: 100%;
      height: 100%;
      display: block;
      filter: drop-shadow(0 2px 3px rgba(74, 53, 37, 0.14));
    }

    @keyframes bmBurstFly {
      0% {
        opacity: 0;
        transform: translate(0, 4px) scale(0.35) rotate(0deg);
      }
      22% {
        opacity: 1;
        transform: translate(calc(var(--bx) * 0.42), calc(var(--by) * 0.42)) scale(1.12) rotate(calc(var(--brot) * 0.45));
      }
      75% {
        opacity: 0.92;
      }
      100% {
        opacity: 0;
        transform: translate(var(--bx), var(--by)) scale(0.72) rotate(var(--brot));
      }
    }

    .avatar-desk-btn svg {
      width: 100%;
      height: 100%;
      display: block;
    }

    .avatar-desk-footer {
      position: relative;
      z-index: 3;
      margin-top: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
      max-width: 100%;
    }

    .avatar-desk-name {
      padding: 1px 8px;
      border-radius: 999px;
      background: rgba(255, 253, 249, 0.96);
      border: 1px solid #E5DBCB;
      font-size: 0.7rem;
      font-weight: 700;
      color: var(--ink-main);
      max-width: 94px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      box-shadow: 0 2px 5px rgba(74, 53, 37, 0.05);
      cursor: pointer;
    }

    .avatar-desk-name:hover {
      background: #FBF4DE;
      border-color: #DFCA88;
    }

    .avatar-desk-status-tag {
      padding: 1px 7px;
      border-radius: 999px;
      border: 1px solid transparent;
      font-size: 0.65rem;
      font-weight: 700;
      background: #F3EDE2;
      color: var(--ink-sub);
      white-space: nowrap;
      cursor: default;
    }

    .avatar-desk-status-tag.is-cycle {
      cursor: pointer;
      border-color: rgba(82, 59, 49, 0.14);
    }

    .avatar-desk-status-tag.is-cycle:hover {
      filter: brightness(0.96);
      border-color: rgba(82, 59, 49, 0.3);
    }

    .avatar-desk-widget[data-pomo-state="focus"] .avatar-desk-status-tag {
      background: #E2EFE0;
      color: #486B43;
    }

    .avatar-desk-widget[data-pomo-state="shortBreak"] .avatar-desk-status-tag {
      background: #F7E1E5;
      color: #965761;
    }

    .avatar-desk-widget[data-pomo-state="longBreak"] .avatar-desk-status-tag {
      background: #E1EAF3;
      color: #4D6782;
    }

    .avatar-desk-hide {
      position: absolute;
      top: 4px;
      right: 4px;
      z-index: 5;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      border: 1px solid #DFD4C2;
      background: rgba(255, 253, 249, 0.95);
      color: var(--ink-muted);
      font-size: 0.66rem;
      font-weight: 700;
      display: grid;
      place-items: center;
      opacity: 0;
      transition: opacity 0.15s ease;
    }

    .avatar-desk-widget:hover .avatar-desk-hide,
    .avatar-desk-widget:focus-within .avatar-desk-hide {
      opacity: 1;
    }

    .avatar-desk-hide:hover {
      background: var(--danger-soft);
      color: var(--danger);
      border-color: #E2B0B0;
    }

    .avatar-desk-restore-btn {
      flex-shrink: 0;
      align-self: flex-start;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 6px 11px;
      border-radius: 999px;
      border: 1.5px dashed #D8C9B2;
      background: rgba(255, 253, 249, 0.88);
      font-size: 0.76rem;
      font-weight: 700;
      color: var(--ink-sub);
      white-space: nowrap;
    }

    .avatar-desk-restore-btn:hover {
      background: #FBF4DE;
      border-color: #DFCA88;
      color: var(--ink-main);
    }

    .avatar-desk-restore-btn[hidden] {
      display: none;
    }

    /* Tự động co giãn theo chính chiều rộng thẻ Sổ Nhật Ký (chống che chữ ở mọi mức zoom & cửa sổ) */
    @container journal-hero (max-width: 470px) {
      .journal-hero-row {
        gap: 8px;
      }
      .view-tab {
        padding: 4.5px 9px;
        font-size: 0.78rem;
      }
      .period-arrow-btn {
        padding: 2px 7px;
        min-height: 25px;
        font-size: 0.76rem;
      }
      .period-title {
        font-size: 0.82rem;
      }
      .journal-date-input {
        font-size: 0.77rem;
        height: 27px;
        padding: 2px 6px;
      }
      .journal-quick-btn {
        font-size: 0.75rem;
        height: 27px;
        padding: 2px 8px;
      }
      .avatar-desk-widget {
        width: 156px;
        padding: 4px 5px 5px;
        border-radius: 14px;
      }
      .avatar-desk-stage {
        width: 144px;
        height: 90px;
        border-radius: 10px;
      }
      .avatar-desk-footer {
        gap: 4px;
        margin-top: 4px;
      }
      .avatar-desk-name {
        font-size: 0.65rem;
        padding: 1px 6px;
        max-width: 72px;
      }
      .avatar-desk-status-tag {
        font-size: 0.61rem;
        padding: 1px 6px;
      }
    }

    @container journal-hero (max-width: 365px) {
      .journal-hero-row {
        grid-template-columns: 1fr;
        gap: 10px;
      }
      .journal-hero-right {
        justify-content: center;
      }
      .avatar-desk-widget {
        width: 184px;
        padding: 5px 6px 5px;
      }
      .avatar-desk-stage {
        width: 170px;
        height: 106px;
      }
      .avatar-desk-hide {
        opacity: 0.88;
      }
      .avatar-speech-bubble {
        top: auto;
        bottom: calc(100% + 9px);
        left: 50%;
        right: auto;
        max-width: min(224px, calc(100vw - 44px));
        transform: translate(-50%, 6px) scale(0.92);
      }
      .avatar-speech-bubble.show {
        transform: translate(-50%, 0) scale(1);
      }
      .avatar-speech-bubble::before {
        top: 100%;
        left: 50%;
        right: auto;
        margin-left: -7px;
        border-width: 8px 7px 0 7px;
        border-color: #523B31 transparent transparent transparent;
      }
      .avatar-speech-bubble::after {
        top: calc(100% - 2px);
        left: 50%;
        right: auto;
        margin-left: -5.5px;
        border-width: 6.5px 5.5px 0 5.5px;
        border-color: #FFFDF6 transparent transparent transparent;
      }
    }

    /* Fallback cho trình duyệt cũ & màn hình điện thoại */
    @media (max-width: 560px) {
      .journal-hero-row {
        grid-template-columns: 1fr;
        gap: 10px;
      }
      .journal-hero-right {
        justify-content: center;
      }
      .avatar-desk-hide {
        opacity: 0.88;
      }
    }

    /* Đổi sang cười tít mắt (^ ^) trong 2 giây khi bấm vào Bé Mây */
    .bm-eyes-happy {
      display: none;
    }
    .avatar-desk-widget.is-happy-eyes .bm-eyes-normal {
      display: none;
    }
    .avatar-desk-widget.is-happy-eyes .bm-eyes-happy {
      display: inline;
    }

    /* Hiệu ứng nảy nhẹ đầy hào hứng khi click vào nhân vật */
    .bm-click-bounce {
      transform-box: fill-box;
      transform-origin: 50% 92%;
    }
    .avatar-desk-widget.is-bouncing .bm-click-bounce {
      animation: bmClickBounce 0.54s cubic-bezier(0.32, 0.88, 0.42, 1.15) forwards;
    }
    .avatar-desk-widget[data-pomo-state="focus"].is-bouncing .bm-click-bounce {
      animation: bmClickBounceSeated 0.52s cubic-bezier(0.32, 0.88, 0.42, 1.15) forwards;
    }
    @keyframes bmClickBounce {
      0%   { transform: translateY(0) scale(1, 1); }
      22%  { transform: translateY(3px) scale(1.06, 0.92); }
      52%  { transform: translateY(-11px) scale(0.95, 1.07); }
      78%  { transform: translateY(1.5px) scale(1.03, 0.97); }
      100% { transform: translateY(0) scale(1, 1); }
    }
    @keyframes bmClickBounceSeated {
      0%   { transform: translateY(0) scale(1, 1); }
      24%  { transform: translateY(2px) scale(1.04, 0.95); }
      54%  { transform: translateY(-7px) scale(0.97, 1.04); }
      80%  { transform: translateY(1px) scale(1.02, 0.98); }
      100% { transform: translateY(0) scale(1, 1); }
    }

    /* Chớp mắt tự nhiên cho Bé Mây (cả trong tủ đồ lẫn góc học tập mini) */
    .bm-eye-blink {
      transform-box: fill-box;
      transform-origin: center center;
      animation: bmBlink 4.6s ease-in-out infinite;
    }
    .avatar-desk-widget.is-happy-eyes .bm-eye-blink {
      animation: none;
    }

    .bm-arm-left {
      transform-box: fill-box;
      transform-origin: 85% 18%;
    }
    .bm-arm-right {
      transform-box: fill-box;
      transform-origin: 15% 18%;
    }

    /* 1. Trạng thái Chờ (Idle): Đứng cạnh bàn học, nhún thở nhịp nhàng & mỉm cười vẫy tay nhẹ */
    .avatar-desk-widget[data-pomo-state="idle"] .avatar-anim-body {
      transform-box: fill-box;
      transform-origin: 50% 95%;
      animation: bmIdleBob 3.2s ease-in-out infinite;
    }
    .avatar-desk-widget[data-pomo-state="idle"] .bm-arm-right {
      animation: bmIdleWave 3.6s ease-in-out infinite;
    }
    .bm-idle-wave-fx {
      transform-box: fill-box;
      transform-origin: center center;
      animation: bmIdleWaveSpark 3.6s ease-in-out infinite;
    }

    /* 2. Trạng thái Tập trung (Focus): Ngồi ngay ngắn trên ghế, mặt bàn che từ thắt lưng xuống,
       đầu gật gù tập trung, tay cầm bút ghi chép qua lại & bong bóng suy nghĩ (💡 / ✏️) bay lên */
    .avatar-desk-widget[data-pomo-state="focus"] .avatar-anim-body {
      animation: none;
      transform: translateY(8px);
    }
    .avatar-desk-widget[data-pomo-state="focus"] .bm-head-group {
      transform-box: fill-box;
      transform-origin: 50% 88%;
      animation: bmStudyNod 3.0s ease-in-out infinite;
    }
    .avatar-desk-widget[data-pomo-state="focus"] .bm-arm-left,
    .avatar-desk-widget[data-pomo-state="focus"] .bm-arm-right {
      opacity: 0;
    }
    .bm-writing-hand {
      transform-box: fill-box;
      transform-origin: 25% 55%;
      animation: bmWritePen 1.05s ease-in-out infinite;
    }
    .bm-page-flip {
      transform-box: fill-box;
      transform-origin: 100% 60%;
      animation: bmPageTurn 5.2s ease-in-out infinite;
    }
    .bm-thought-wrap {
      transform-box: fill-box;
      transform-origin: center bottom;
      animation: bmThoughtCycle 7.6s ease-in-out infinite;
    }
    .bm-thought-bulb {
      animation: bmThoughtIconA 15.2s steps(1, end) infinite;
    }
    .bm-thought-pencil {
      animation: bmThoughtIconB 15.2s steps(1, end) infinite;
    }
    .bm-float-fx {
      transform-box: fill-box;
      transform-origin: center center;
      animation: bmFloatFx 2.8s ease-in-out infinite;
    }

    /* 3. Giờ Nghỉ (Nghỉ ngắn / Nghỉ dài) — Luân phiên 3 hành động giải trí khi click vào Bé Mây:
       (1) dance: Nhún nhảy theo nhạc | (2) boba: Uống trà sữa trân châu | (3) stretch: Vươn vai thư giãn */
    .avatar-desk-widget[data-break-activity="dance"] .avatar-anim-body {
      transform-box: fill-box;
      transform-origin: 50% 95%;
      animation: bmBreakDance 1.08s ease-in-out infinite;
    }
    .avatar-desk-widget[data-break-activity="dance"] .bm-arm-left {
      animation: bmWaveLeft 1.08s ease-in-out infinite;
    }
    .avatar-desk-widget[data-break-activity="dance"] .bm-arm-right {
      animation: bmWaveRight 1.08s ease-in-out infinite;
    }

    .avatar-desk-widget[data-break-activity="boba"] .avatar-anim-body {
      transform-box: fill-box;
      transform-origin: 50% 95%;
      animation: bmLongChill 2.7s ease-in-out infinite;
    }

    .avatar-desk-widget[data-break-activity="stretch"] .avatar-anim-body {
      transform-box: fill-box;
      transform-origin: 50% 95%;
      animation: bmStretchBody 3.2s ease-in-out infinite;
    }
    .avatar-desk-widget[data-break-activity="stretch"] .bm-head-group {
      transform-box: fill-box;
      transform-origin: 50% 88%;
      animation: bmStretchHead 3.2s ease-in-out infinite;
    }
    .avatar-desk-widget[data-break-activity="stretch"] .bm-arm-left {
      animation: bmStretchLeft 3.2s ease-in-out infinite;
    }
    .avatar-desk-widget[data-break-activity="stretch"] .bm-arm-right {
      animation: bmStretchRight 3.2s ease-in-out infinite;
    }
    .bm-stretch-arc {
      transform-box: fill-box;
      transform-origin: center center;
      animation: bmStretchArcPulse 3.2s ease-in-out infinite;
    }

    .bm-boba-cup {
      transform-box: fill-box;
      transform-origin: 50% 80%;
      animation: bmSipTea 2.7s ease-in-out infinite;
    }
    .bm-teddy-prop {
      transform-box: fill-box;
      transform-origin: 50% 95%;
      animation: bmTeddyBounce 2.2s ease-in-out infinite;
    }
    .bm-note-1 {
      transform-box: fill-box;
      transform-origin: center center;
      animation: bmNoteDrift 2.5s ease-in-out infinite;
    }
    .bm-note-2 {
      transform-box: fill-box;
      transform-origin: center center;
      animation: bmNoteDrift 2.5s ease-in-out 1.15s infinite;
    }

    @keyframes bmIdleBob {
      0%, 100% { transform: translateY(0px) scale(1, 1); }
      50%      { transform: translateY(-2.4px) scale(1.012, 0.99); }
    }
    @keyframes bmIdleWave {
      0%, 40%, 100% { transform: rotate(0deg); }
      50%           { transform: rotate(-40deg); }
      60%           { transform: rotate(-16deg); }
      70%           { transform: rotate(-40deg); }
      80%           { transform: rotate(-18deg); }
    }
    @keyframes bmStretchBody {
      0%, 100% { transform: translateY(0px) scale(1, 1); }
      38%, 62% { transform: translateY(-3.5px) scale(0.97, 1.042); }
    }
    @keyframes bmStretchHead {
      0%, 100% { transform: rotate(0deg) translateY(0px); }
      38%, 62% { transform: rotate(-4deg) translateY(-1.5px); }
    }
    @keyframes bmStretchLeft {
      0%, 100% { transform: rotate(0deg); }
      35%, 64% { transform: rotate(112deg); }
    }
    @keyframes bmStretchRight {
      0%, 100% { transform: rotate(0deg); }
      35%, 64% { transform: rotate(-112deg); }
    }
    @keyframes bmStretchArcPulse {
      0%, 20%, 82%, 100% { opacity: 0; transform: scale(0.84) translateY(3px); }
      40%, 62%           { opacity: 0.95; transform: scale(1.04) translateY(-3px); }
    }
    @keyframes bmIdleWaveSpark {
      0%, 45%, 88%, 100% { opacity: 0; transform: scale(0.75) translateY(2px); }
      58%, 74%           { opacity: 0.9; transform: scale(1) translateY(-1px); }
    }
    @keyframes bmBlink {
      0%, 92%, 100% { transform: scaleY(1); }
      95%           { transform: scaleY(0.08); }
    }
    @keyframes bmStudyNod {
      0%, 100% { transform: rotate(0deg) translateY(0px); }
      45%      { transform: rotate(3.2deg) translateY(1.8px); }
      72%      { transform: rotate(-1.1deg) translateY(0.4px); }
    }
    @keyframes bmWritePen {
      0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
      25%      { transform: translate(3px, -1px) rotate(-6deg); }
      50%      { transform: translate(5.2px, 0.8px) rotate(4deg); }
      75%      { transform: translate(2px, -0.8px) rotate(-4deg); }
    }
    @keyframes bmPageTurn {
      0%, 74%, 100% { transform: skewY(0deg) scaleX(1); opacity: 0.92; }
      83%           { transform: skewY(-10deg) scaleX(0.32); opacity: 1; }
      91%           { transform: skewY(0deg) scaleX(1); opacity: 0.92; }
    }
    @keyframes bmThoughtCycle {
      0%, 16%   { opacity: 0; transform: translateY(7px) scale(0.84); }
      28%, 74%  { opacity: 1; transform: translateY(-2px) scale(1); }
      88%, 100% { opacity: 0; transform: translateY(-9px) scale(0.92); }
    }
    @keyframes bmThoughtIconA {
      0%, 49.9% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    @keyframes bmThoughtIconB {
      0%, 49.9% { opacity: 0; }
      50%, 100% { opacity: 1; }
    }
    @keyframes bmBreakDance {
      0%, 100% { transform: translateY(0px) rotate(-2.8deg) scale(1.02, 0.97); }
      25%      { transform: translateY(-6.5px) rotate(0deg) scale(0.98, 1.03); }
      50%      { transform: translateY(0px) rotate(2.8deg) scale(1.02, 0.97); }
      75%      { transform: translateY(-6.5px) rotate(0deg) scale(0.98, 1.03); }
    }
    @keyframes bmWaveLeft {
      0%, 100% { transform: rotate(-18deg); }
      50%      { transform: rotate(24deg); }
    }
    @keyframes bmWaveRight {
      0%, 100% { transform: rotate(18deg); }
      50%      { transform: rotate(-24deg); }
    }
    @keyframes bmLongChill {
      0%, 100% { transform: translateY(0px) rotate(-1.9deg); }
      50%      { transform: translateY(-3px) rotate(1.9deg); }
    }
    @keyframes bmSipTea {
      0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
      40%      { transform: translate(-5px, -8px) rotate(-12deg); }
      60%      { transform: translate(-5px, -8px) rotate(-12deg); }
    }
    @keyframes bmTeddyBounce {
      0%, 100% { transform: translateY(0px) rotate(-2deg); }
      50%      { transform: translateY(-3.5px) rotate(3deg); }
    }
    @keyframes bmFloatFx {
      0%, 100% { opacity: 0.72; transform: translateY(1px) scale(0.94); }
      50%      { opacity: 1;    transform: translateY(-4px) scale(1.06); }
    }
    @keyframes bmNoteDrift {
      0%   { opacity: 0.2; transform: translate(0px, 5px) scale(0.84) rotate(-6deg); }
      50%  { opacity: 1;   transform: translate(2px, -6px) scale(1.06) rotate(6deg); }
      100% { opacity: 0.2; transform: translate(4px, -12px) scale(0.9) rotate(-4deg); }
    }

    body.stickers-static .bm-eye-blink,
    body.stickers-static .bm-head-group,
    body.stickers-static .bm-writing-hand,
    body.stickers-static .bm-page-flip,
    body.stickers-static .bm-thought-wrap,
    body.stickers-static .bm-float-fx,
    body.stickers-static .bm-idle-wave-fx,
    body.stickers-static .bm-arm-left,
    body.stickers-static .bm-arm-right,
    body.stickers-static .bm-boba-cup,
    body.stickers-static .bm-teddy-prop,
    body.stickers-static .bm-stretch-arc,
    body.stickers-static .bm-note-1,
    body.stickers-static .bm-note-2 {
      animation: none !important;
    }

    @media (prefers-reduced-motion: reduce) {
      .bm-eye-blink, .bm-head-group, .bm-writing-hand, .bm-page-flip,
      .bm-thought-wrap, .bm-float-fx, .bm-idle-wave-fx, .bm-stretch-arc,
      .bm-click-bounce, .bm-burst-particle,
      .bm-arm-left, .bm-arm-right, .bm-boba-cup, .bm-teddy-prop,
      .bm-note-1, .bm-note-2 {
        animation: none !important;
      }
    }
`;

  function injectBeMayStyles() {
    if (document.getElementById("beMayStyles")) return;
    const style = document.createElement("style");
    style.id = "beMayStyles";
    style.textContent = BE_MAY_CSS;
    document.head.appendChild(style);
  }
  injectBeMayStyles();

  // =========================================================================
  // PHẦN B: CẤU HÌNH NHÂN VẬT & TỦ ĐỒ BÉ MÂY (window.BE_MAY_CONFIG)
  // =========================================================================
  window.BE_MAY_CONFIG = {
    // Vật phẩm mặc định của từng danh mục (tự đồng bộ với StorageModule trong index.html)
    AVATAR_DEFAULTS: {
      outfit: "out-knit-cream",
      hair: "hair-bob",
      hat: "hat-none",
      acc: "acc-none",
      eyes: "eyes-round",
      nose: "nose-dot",
      mouth: "mouth-smile",
      expr: "expr-calm",
      makeup: "mk-natural",
      shoes: "shoe-maryjane"
    },

      // =========================================================================
      // CÂU THOẠI ĐỘNG VIÊN CỦA BÉ MÂY (BẠN CÓ THỂ TỰ THÊM / SỬA CÂU ĐÚNG GU Ở ĐÂY!)
      // - focus: Hiện khi bấm vào Bé Mây lúc đồng hồ đang đếm ngược giờ Tập trung
      // - break: Hiện khi bấm vào Bé Mây lúc đang Nghỉ ngắn / Nghỉ dài
      // - idle : Hiện khi bấm vào Bé Mây lúc đang chờ hoặc tạm dừng
      // =========================================================================
      AVATAR_QUOTES: {
        focus: [
          "Cố lên, sắp xong phiên này rồi!",
          "Tập trung cao độ nào~ ✍️",
          "Cậu làm tốt lắm, tớ đang học cùng cậu nè!",
          "Đừng xao nhãng nhé, cố lên!",
          "Từng phút tập trung đều rất đáng giá ✨",
          "Giữ nhịp thật êm, cậu đang làm cực tốt luôn!",
          "Thêm chút nữa thôi là hoàn thành mục tiêu rồi! 💡"
        ],
        break: [
          "Uống một ngụm nước đi cậu ơi~ 🥤",
          "Vươn vai cho đỡ mỏi lưng nào!",
          "Nghỉ ngơi xíu rồi chiến tiếp nha 🎵",
          "Mắt mỏi rồi, nhìn ra xa một chút nhé!",
          "Hít thở sâu một hơi thật nhẹ nhàng nào~ 🌿",
          "Đứng dậy đi lại vài bước cho tỉnh táo nhé! ✨",
          "Thưởng cho mình ít phút thư giãn thôi nào~ 💕"
        ],
        idle: [
          "Sẵn sàng học bài chưa nào? ✨",
          "Hôm nay tụi mình cùng cố gắng nhé!",
          "Bấm Bắt đầu để tớ ngồi học cùng cậu nha~ ✍️",
          "Mỗi ngày tiến bộ một chút là siêu giỏi rồi!",
          "Chào cậu! Hôm nay tụi mình học môn gì thế? 🌷",
          "Pha ly nước rồi bắt đầu nhẹ nhàng thôi nào~ ☕"
        ]
      },

      // =========================================================================
      // TỦ ĐỒ NHÂN VẬT NỮ CUTE (9 DANH MỤC, PHONG CÁCH PASTEL DỊU, ĐA DẠNG)
      // =========================================================================
      AVATAR_SKIN_TONES: {
        milk:  { name: "Trắng sữa",   fill: "#FFF1E6", shade: "#F2D7C5" },
        peach: { name: "Kem đào",     fill: "#FDE7D4", shade: "#ECC9AE" },
        honey: { name: "Mật ong nhẹ", fill: "#F3D3B8", shade: "#DFB694" }
      },

      AVATAR_HAIR_COLORS: {
        choco:    { name: "Nâu hạt dẻ",    main: "#7A5440", dark: "#5C3D2D", hi: "#A47A63" },
        ink:      { name: "Đen than",      main: "#423D43", dark: "#2F2B30", hi: "#6A636D" },
        honey:    { name: "Vàng mật ong",  main: "#C99658", dark: "#A4743B", hi: "#E9C38C" },
        rosegold: { name: "Nâu trà sữa",   main: "#B6947B", dark: "#92725A", hi: "#D8BCAA" },
        milk:     { name: "Hồng phấn",     main: "#E2ACB9", dark: "#C38A98", hi: "#F9D6DF" },
        mist:     { name: "Xanh pastel",   main: "#93B5D0", dark: "#7296B3", hi: "#C1DCF2" },
        lavender: { name: "Tím oải hương", main: "#B8A5D6", dark: "#9682B8", hi: "#DAD0F2" },
        silver:   { name: "Trắng bạch kim",main: "#E5E8EE", dark: "#C6CCD7", hi: "#FFFFFF" },
        cream:    { name: "Vàng kem bơ",   main: "#E5CC8F", dark: "#C5A868", hi: "#F9E9C2" },
        matcha:   { name: "Xanh matcha",   main: "#93B397", dark: "#739478", hi: "#BCE0BF" }
      },

      AVATAR_CATALOG: {
        // --- 1. TRANG PHỤC (10 BỘ ĐA PHONG CÁCH) ---
        outfit: [
          {
            id: "out-knit-cream",
            name: "Cardigan Hồng & Váy Tầng Kem",
            style: "Hàn Quốc dịu ngọt",
            price: 0,
            svg: `
              <!-- Ảnh mẫu 1: Áo cardigan len hồng thêu nơ tay bồng khoác ngoài áo hai dây ren + váy dài 3 tầng kem mềm mại -->
              <g class="bm-arm-left">
                <path d="M88 148 C77 152, 68 167, 67 183 C66.5 190, 72 196, 79 195 C85 194, 88 188, 90 179 C91 171, 93 162, 95 155 Z" fill="#F2BDC8" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M74 171 C78 173, 83 172, 87 169 M70 183 C75 186, 82 186, 87 183" stroke="#C98998" stroke-width="1.35" stroke-linecap="round" fill="none"/>
                <path d="M71 186 V193 M76 187 V194 M81 187 V193" stroke="#C98998" stroke-width="1.05" stroke-linecap="round" opacity="0.7"/>
                <path d="M76 164 C73 161, 71 164, 74 166 C71 168, 73 170, 76 167 C79 170, 81 168, 78 166 C81 164, 79 161, 76 164 Z" fill="#FFFDF9" stroke="#9B5D6B" stroke-width="0.9"/>
              </g>
              <g class="bm-arm-right">
                <path d="M132 148 C143 152, 152 167, 153 183 C153.5 190, 148 196, 141 195 C135 194, 132 188, 130 179 C129 171, 127 162, 125 155 Z" fill="#F2BDC8" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M146 171 C142 173, 137 172, 133 169 M150 183 C145 186, 138 186, 133 183" stroke="#C98998" stroke-width="1.35" stroke-linecap="round" fill="none"/>
                <path d="M149 186 V193 M144 187 V194 M139 187 V193" stroke="#C98998" stroke-width="1.05" stroke-linecap="round" opacity="0.7"/>
                <path d="M144 164 C141 161, 139 164, 142 166 C139 168, 141 170, 144 167 C147 170, 149 168, 146 166 C149 164, 147 161, 144 164 Z" fill="#FFFDF9" stroke="#9B5D6B" stroke-width="0.9"/>
              </g>
              <path d="M88 184 C98 182, 122 182, 132 184 C140 202, 150 222, 153 237 C143 242, 134 238, 125 241 C117 244, 113 240, 110 241 C107 240, 103 244, 95 241 C86 238, 77 242, 67 237 C70 222, 80 202, 88 184 Z" fill="#FCF7EC" stroke="#4A3525" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M80 205 C90 209, 100 206, 110 208 C120 206, 130 209, 140 205" stroke="#8C7460" stroke-width="1.45" stroke-linecap="round" fill="none"/>
              <path d="M73 222 C85 227, 98 223, 110 226 C122 223, 135 227, 147 222" stroke="#8C7460" stroke-width="1.45" stroke-linecap="round" fill="none"/>
              <path d="M98 188 C96 196, 94 202, 92 206 M122 188 C124 196, 126 202, 128 206 M91 209 C89 216, 87 220, 86 224 M110 209 V225 M129 209 C131 216, 133 220, 134 224 M84 227 C82 232, 81 236, 80 239 M104 227 C103 233, 102 237, 102 241 M117 227 C118 233, 119 237, 119 241 M136 227 C138 232, 139 236, 140 239" stroke="#D8C9B4" stroke-width="1.2" stroke-linecap="round" fill="none"/>
              <path d="M95 153 C101 151, 119 151, 125 153 L127 185 C118 187, 102 187, 93 185 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M96 154 Q100 151.5 104 154 Q107 151.5 110 154 Q113 151.5 116 154 Q120 151.5 124 154" stroke="#B69F8A" stroke-width="1.15" fill="none"/>
              <path d="M107 158 C105 156, 104 159, 108 160 C105 162, 107 164, 110 161 C113 164, 115 162, 112 160 C116 159, 115 156, 113 158 Z" fill="#DE98A6" stroke="#4A3525" stroke-width="0.95"/>
              <path d="M87 147 C92 145, 97 146, 100 148 C99 162, 100 176, 101 189 C94 191, 86 190, 81 187 C82 174, 84 160, 87 147 Z" fill="#F4C2CC" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M133 147 C128 145, 123 146, 120 148 C121 162, 120 176, 119 189 C126 191, 134 190, 139 187 C138 174, 136 160, 133 147 Z" fill="#F4C2CC" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M97 148 C96 162, 97 176, 98 189 M123 148 C124 162, 123 176, 122 189" stroke="#D998A6" stroke-width="1.35" fill="none"/>
              <circle cx="101.5" cy="160" r="1.45" fill="#FFFDF9" stroke="#8C5663" stroke-width="0.8"/>
              <circle cx="101.8" cy="171" r="1.45" fill="#FFFDF9" stroke="#8C5663" stroke-width="0.8"/>
              <circle cx="102.0" cy="182" r="1.45" fill="#FFFDF9" stroke="#8C5663" stroke-width="0.8"/>
            `
          },
          {
            id: "out-cozy-pajama",
            name: "Đồ Ngủ Gấu Bông Cardigan",
            style: "Len mềm kiểu ảnh 1",
            price: 120000,
            svg: `
              <!-- Đồ Ngủ Gấu Bông thiết kế lại theo form áo khoác len cardigan mềm rũ như ảnh 1 + quần ống rộng mềm phủ cổ giày -->
              <g class="bm-arm-left">
                <path d="M88 148 C76 153, 66 168, 66 184 C66 191, 72 196, 79 195 C85 194, 88 187, 90 178 C91 170, 93 161, 95 155 Z" fill="#F9E4E8" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M73 172 C78 174, 83 173, 87 170 M69 183 C75 186, 82 186, 87 183" stroke="#D9B0B9" stroke-width="1.35" stroke-linecap="round" fill="none"/>
                <path d="M71 186 V193 M76 187 V194 M81 187 V193" stroke="#D9B0B9" stroke-width="1.05" stroke-linecap="round" opacity="0.75"/>
                <circle cx="74.5" cy="163" r="1.4" fill="#E3BC96" stroke="#4A3525" stroke-width="0.8"/>
                <circle cx="79.5" cy="163" r="1.4" fill="#E3BC96" stroke="#4A3525" stroke-width="0.8"/>
                <ellipse cx="77" cy="166.5" rx="3.8" ry="3.2" fill="#ECC9A6" stroke="#4A3525" stroke-width="0.9"/>
              </g>
              <g class="bm-arm-right">
                <path d="M132 148 C144 153, 154 168, 154 184 C154 191, 148 196, 141 195 C135 194, 132 187, 130 178 C129 170, 127 161, 125 155 Z" fill="#F9E4E8" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M147 172 C142 174, 137 173, 133 170 M151 183 C145 186, 138 186, 133 183" stroke="#D9B0B9" stroke-width="1.35" stroke-linecap="round" fill="none"/>
                <path d="M149 186 V193 M144 187 V194 M139 187 V193" stroke="#D9B0B9" stroke-width="1.05" stroke-linecap="round" opacity="0.75"/>
                <circle cx="140.5" cy="163" r="1.4" fill="#E3BC96" stroke="#4A3525" stroke-width="0.8"/>
                <circle cx="145.5" cy="163" r="1.4" fill="#E3BC96" stroke="#4A3525" stroke-width="0.8"/>
                <ellipse cx="143" cy="166.5" rx="3.8" ry="3.2" fill="#ECC9A6" stroke="#4A3525" stroke-width="0.9"/>
              </g>
              <path d="M87 185 C83 204, 79 226, 78 244 C77.5 249, 84 251, 93 250 C100 249, 106 250, 108.5 245 C109 231, 109.2 214, 109.5 201 L110.5 201 C110.8 214, 111 231, 111.5 245 C114 250, 120 249, 127 250 C136 251, 142.5 249, 142 244 C141 226, 137 204, 133 185 Z" fill="#F5DBE1" stroke="#4A3525" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M84 220 C89 222, 95 221, 99 218 M136 220 C131 222, 125 221, 121 218 M81 243 C88 247, 98 246, 106 242 M139 243 C132 247, 122 246, 114 242" stroke="#D4A6B1" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <path d="M93 196 C92 210, 91 226, 92 243 M127 196 C128 210, 129 226, 128 243" stroke="#E2B9C3" stroke-width="1.15" stroke-linecap="round" opacity="0.7" fill="none"/>
              <path d="M94 152 C102 150, 118 150, 126 152 L128 188 C118 190, 102 190, 92 188 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M96 154 Q101 151.5 105 154 Q110 151.5 115 154 Q119 151.5 124 154" stroke="#E0B6C0" stroke-width="1.2" fill="none"/>
              <circle cx="106.5" cy="166" r="2.0" fill="#E8C29B" stroke="#4A3525" stroke-width="1.05"/>
              <circle cx="113.5" cy="166" r="2.0" fill="#E8C29B" stroke="#4A3525" stroke-width="1.05"/>
              <ellipse cx="110" cy="171" rx="5.5" ry="4.6" fill="#EFCBA7" stroke="#4A3525" stroke-width="1.2"/>
              <circle cx="108.3" cy="170.6" r="0.8" fill="#4A3525"/><circle cx="111.7" cy="170.6" r="0.8" fill="#4A3525"/>
              <path d="M109 172.6 Q110 173.6 111 172.6" stroke="#4A3525" stroke-width="0.95" stroke-linecap="round" fill="none"/>
              <path d="M87 147 C92 145, 97 146, 100 148 C99 163, 99.5 178, 101 193 C94 196, 85 195, 79 191 C80 177, 83 161, 87 147 Z" fill="#FAE7EC" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M133 147 C128 145, 123 146, 120 148 C121 163, 120.5 178, 119 193 C126 196, 135 195, 141 191 C140 177, 137 161, 133 147 Z" fill="#FAE7EC" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M97 149 C96 163, 96.5 178, 98 192 M123 149 C124 163, 123.5 178, 122 192 M81 189 C87 192, 94 192, 100 190 M139 189 C133 192, 126 192, 120 190" stroke="#DEB5C0" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <circle cx="101.5" cy="161" r="1.45" fill="#FFFDF9" stroke="#B6808E" stroke-width="0.8"/>
              <circle cx="101.8" cy="173" r="1.45" fill="#FFFDF9" stroke="#B6808E" stroke-width="0.8"/>
              <circle cx="102.0" cy="185" r="1.45" fill="#FFFDF9" stroke="#B6808E" stroke-width="0.8"/>
            `
          },
          {
            id: "out-sailor-pastel",
            name: "Len Học Đường & Váy Xếp Ly",
            style: "Preppy Hàn Quốc",
            price: 170000,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 148 C76 153, 67 169, 66 186 C66 192, 72 196, 79 194 C85 192, 88 185, 90 176 L94 156 Z" fill="#525B6E" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M73 173 C78 175, 83 174, 87 171 M70 185 C75 188, 82 188, 86 184" stroke="#3B4252" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C144 153, 153 169, 154 186 C154 192, 148 196, 141 194 C135 192, 132 185, 130 176 L126 156 Z" fill="#525B6E" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M147 173 C142 175, 137 174, 133 171 M150 185 C145 188, 138 188, 134 184" stroke="#3B4252" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              </g>
              <path d="M87 188 C98 186, 122 186, 133 188 C139 200, 144 212, 142 219 C133 223, 124 220, 117 222 C112 223, 108 223, 103 222 C96 220, 87 223, 78 219 C76 212, 81 200, 87 188 Z" fill="#A9A5A2" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M93 190 L88 220 M102 190 L99 221 M110 190 V222 M118 190 L121 221 M127 190 L132 220" stroke="#7D7875" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              <path d="M85 148 C96 142, 124 142, 135 148 C139 162, 141 180, 139 194 C128 198, 92 198, 81 194 C79 180, 81 162, 85 148 Z" fill="#5A6478" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M84 189 C97 193, 123 193, 136 189 M87 172 C92 174, 97 173, 101 170 M133 172 C128 174, 123 173, 119 170" stroke="#41495A" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <path d="M98 145 L110 162 L122 145 C117 143, 103 143, 98 145 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M110 152 L101 155 L97 147 M110 152 L119 155 L123 147" stroke="#4A3525" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            `
          },
          {
            id: "out-matcha-overall",
            name: "Yếm Gấu Nâu Cafe Tay Bồng",
            style: "Cozy Nhật - Hàn",
            price: 210000,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 149 C76 155, 66 170, 65 186 C65 192, 72 196, 80 194 C86 192, 89 184, 90 174 L94 157 Z" fill="#EBD5CC" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M86 149 C79 152, 74 158, 72 165 C77 167, 85 166, 91 162 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <path d="M70 183 C75 186, 82 186, 86 183" stroke="#C8A99D" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 149 C144 155, 154 170, 155 186 C155 192, 148 196, 140 194 C134 192, 131 184, 130 174 L126 157 Z" fill="#EBD5CC" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M134 149 C141 152, 146 158, 148 165 C143 167, 135 166, 129 162 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <path d="M150 183 C145 186, 138 186, 134 183" stroke="#C8A99D" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              </g>
              <path d="M87 148 C97 143, 123 143, 133 148 L134 176 H86 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.9" stroke-linejoin="round"/>
              <path d="M90 158 C100 156, 120 156, 130 158 C138 178, 146 202, 145 218 C135 224, 126 219, 118 222 C112 224, 108 224, 102 222 C94 219, 85 224, 75 218 C74 202, 82 178, 90 158 Z" fill="#8C7B6E" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <rect x="92" y="145" width="6.2" height="16" rx="3" fill="#7D6C5F" stroke="#4A3525" stroke-width="1.65"/>
              <rect x="121.8" y="145" width="6.2" height="16" rx="3" fill="#7D6C5F" stroke="#4A3525" stroke-width="1.65"/>
              <ellipse cx="95.1" cy="159" rx="4.5" ry="3.4" fill="#F0D8D0" stroke="#4A3525" stroke-width="1.2"/>
              <ellipse cx="124.9" cy="159" rx="4.5" ry="3.4" fill="#F0D8D0" stroke="#4A3525" stroke-width="1.2"/>
              <path d="M115 186 C115 183, 119 183, 120 185 C121 183, 125 183, 125 186 V197 C125 199, 123 200, 120 200 C117 200, 115 199, 115 197 Z" fill="#9E8C7F" stroke="#4A3525" stroke-width="1.4" stroke-linejoin="round"/>
              <path d="M96 196 C94 206, 92 214, 91 220 M110 198 V221 M128 202 C130 210, 132 215, 134 220" stroke="#6B5C51" stroke-width="1.25" stroke-linecap="round" opacity="0.65" fill="none"/>
            `
          },
          {
            id: "out-beach-sundress",
            name: "Áo Hoa Cổ Vuông & Jean Nơ",
            style: "Y2K ngọt ngào",
            price: 250000,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 148 C77 149, 71 157, 73 166 C76 171, 84 171, 90 166 C91 160, 92 154, 93 149 Z" fill="#FAF5EA" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
                <circle cx="80" cy="159" r="1.5" fill="#E39EA9"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C143 149, 149 157, 147 166 C144 171, 136 171, 130 166 C129 160, 128 154, 127 149 Z" fill="#FAF5EA" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
                <circle cx="140" cy="159" r="1.5" fill="#E39EA9"/>
              </g>
              <path d="M88 184 C96 182, 124 182, 132 184 C138 204, 143 226, 144 245 C144.5 250, 138 252, 129 251 C121 250, 114 251, 111.5 246 C111 232, 110.8 214, 110.5 201 L109.5 201 C109.2 214, 109 232, 108.5 246 C106 251, 99 250, 91 251 C82 252, 75.5 250, 76 245 C77 226, 82 204, 88 184 Z" fill="#9BB6CE" stroke="#4A3525" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M88 189 C98 191, 122 191, 132 189 M110 184 V199 M89 194 C93 195, 96 193, 98 189 M131 194 C127 195, 124 193, 122 189" stroke="#6E8BA6" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <path d="M84 221 C90 223, 96 221, 101 218 M136 221 C130 223, 124 221, 119 218 M79 243 C87 248, 98 247, 107 243 M141 243 C133 248, 122 247, 113 243" stroke="#6885A0" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              <path d="M94 202 C92 218, 91 232, 92 246 M126 202 C128 218, 129 232, 128 246" stroke="#B7CFE3" stroke-width="1.2" stroke-linecap="round" opacity="0.65" fill="none"/>
              <path d="M89 208 C86 205, 84 208, 87 210 C84 212, 86 214, 89 211 C92 214, 94 212, 91 210 C94 208, 92 205, 89 208 Z" fill="#FFFDF9" stroke="#5A7288" stroke-width="0.85"/>
              <path d="M128 216 C125 213, 123 216, 126 218 C123 220, 125 222, 128 219 C131 222, 133 220, 130 218 C133 216, 131 213, 128 216 Z" fill="#FFFDF9" stroke="#5A7288" stroke-width="0.85"/>
              <path d="M97 233 C94 230, 92 233, 95 235 C92 237, 94 239, 97 236 C100 239, 102 237, 99 235 C102 233, 100 230, 97 233 Z" fill="#FFFDF9" stroke="#5A7288" stroke-width="0.85"/>
              <path d="M91 154 C99 152, 121 152, 129 154 C131 163, 130 173, 129 179 C120 181, 100 181, 91 179 C90 173, 89 163, 91 154 Z" fill="#FCF6EA" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <circle cx="101" cy="164" r="1.8" fill="#E39EA9"/><circle cx="119" cy="162" r="1.8" fill="#E39EA9"/><circle cx="110" cy="172" r="1.7" fill="#A6C19F"/>
              <path d="M107 156 Q110 159 113 156" stroke="#C98A96" stroke-width="1.35" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "out-hoodie-street",
            name: "Áo Tank & Quần Cargo Y2K",
            style: "Streetwear Y2K",
            price: 290000,
            svg: `
              <path d="M87 183 C97 181, 123 181, 133 183 C139 204, 145 227, 146 245 C146.5 251, 139 253, 129 251.5 C121 250.5, 114 251.5, 111.5 246 C111 232, 110.8 214, 110.5 201 L109.5 201 C109.2 214, 109 232, 108.5 246 C106 251.5, 99 250.5, 91 251.5 C81 253, 73.5 251, 74 245 C75 227, 81 204, 87 183 Z" fill="#5D5B62" stroke="#4A3525" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M80 207 C84 206, 89 207, 92 209 L90 223 C86 224, 81 223, 78 221 Z" fill="#68666E" stroke="#3D383D" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M80 211 H91" stroke="#3D383D" stroke-width="1.2"/>
              <path d="M140 207 C136 206, 131 207, 128 209 L130 223 C134 224, 139 223, 142 221 Z" fill="#68666E" stroke="#3D383D" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M140 211 H129" stroke="#3D383D" stroke-width="1.2"/>
              <rect x="86" y="182" width="48" height="6.2" rx="2.5" fill="#413D42" stroke="#2D292E" stroke-width="1.5"/>
              <rect x="105.5" y="181.2" width="9" height="7.6" rx="1.8" fill="#E5E1DC" stroke="#4A3525" stroke-width="1.2"/>
              <path d="M124 188 C126 196, 125 204, 122 210 M127 188 C130 194, 130 200, 128 205" stroke="#B8B3AE" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              <path d="M85 226 C91 229, 98 227, 103 224 M135 226 C129 229, 122 227, 117 224 M77 244 C86 249, 97 248, 107 243 M143 244 C134 249, 123 248, 113 243" stroke="#3E3C42" stroke-width="1.45" stroke-linecap="round" fill="none"/>
              <path d="M93 147 C96 146, 99 147, 100 153 C104 156, 116 156, 120 153 C121 147, 124 146, 127 147 C129 158, 130 169, 129 178 C119 180, 101 180, 91 178 C90 169, 91 158, 93 147 Z" fill="#49454A" stroke="#2E292E" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M96 168 C104 170, 116 170, 124 168" stroke="#645F66" stroke-width="1.15" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "out-picnic-butter",
            name: "Cardigan Bơ & Váy Ren Trắng",
            style: "Nữ tính Hàn Quốc",
            price: 330000,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 148 C76 153, 67 169, 66 186 C66 192, 72 196, 79 195 C85 194, 88 187, 90 178 L94 156 Z" fill="#F8E7B6" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M73 172 C78 174, 83 173, 87 170 M69 184 C75 187, 82 187, 86 184" stroke="#D5B873" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C144 153, 153 169, 154 186 C154 192, 148 196, 141 195 C135 194, 132 187, 130 178 L126 156 Z" fill="#F8E7B6" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M147 172 C142 174, 137 173, 133 170 M151 184 C145 187, 138 187, 134 184" stroke="#D5B873" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              </g>
              <path d="M87 187 C98 185, 122 185, 133 187 C140 199, 146 212, 144 220 C135 224, 126 220, 118 223 C112 225, 108 225, 102 223 C94 220, 85 224, 76 220 C74 212, 80 199, 87 187 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M80 205 C92 210, 102 206, 110 209 C118 206, 128 210, 140 205" stroke="#CBBBA4" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              <path d="M96 192 L92 206 M110 192 V208 M124 192 L128 206 M88 210 L85 220 M103 210 L102 222 M117 210 L118 222 M132 210 L135 220" stroke="#DDD0BC" stroke-width="1.15" stroke-linecap="round" fill="none"/>
              <path d="M96 153 C102 151, 118 151, 124 153 L126 187 H94 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.65"/>
              <path d="M86 147 C92 145, 98 146, 102 150 L104 191 C96 193, 86 192, 81 188 C81 174, 83 160, 86 147 Z" fill="#FBECC0" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M134 147 C128 145, 122 146, 118 150 L116 191 C124 193, 134 192, 139 188 C139 174, 137 160, 134 147 Z" fill="#FBECC0" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M92 151 V189 M128 151 V189" stroke="#E2C882" stroke-width="1.15" stroke-dasharray="2.5 2.5" fill="none"/>
              <circle cx="103.5" cy="161" r="1.5" fill="#B68B56"/><circle cx="104" cy="172" r="1.5" fill="#B68B56"/><circle cx="104.2" cy="183" r="1.5" fill="#B68B56"/>
            `
          },
          {
            id: "out-library-gilet",
            name: "Sơ Mi Xanh & Jean Ống Loang",
            style: "Y2K thanh lịch",
            price: 370000,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 148 C77 151, 71 160, 73 169 C77 173, 84 173, 89 169 L93 155 Z" fill="#4D5A78" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C143 151, 149 160, 147 169 C143 173, 136 173, 131 169 L127 155 Z" fill="#4D5A78" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              </g>
              <path d="M88 184 C98 182, 122 182, 132 184 C135 198, 136 212, 138 224 C141 234, 145 243, 145 248 C142 252, 133 252, 124 251 C116 250, 112 248, 111.5 244 C111 230, 110.8 214, 110.5 201 L109.5 201 C109.2 214, 109 230, 108.5 244 C108 248, 104 250, 96 251 C87 252, 78 252, 75 248 C75 243, 79 234, 82 224 C84 212, 85 198, 88 184 Z" fill="#A6C1D8" stroke="#4A3525" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M88 189 C98 191, 122 191, 132 189 M110 184 V199 M95 184 V190 M125 184 V190" stroke="#6E8CA8" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <path d="M84 221 C90 223, 97 222, 102 219 M136 221 C130 223, 123 222, 118 219 M78 245 C87 249, 98 248, 107 244 M142 245 C133 249, 122 248, 113 244" stroke="#6885A0" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              <path d="M98 152 H122 L123 179 H97 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.5"/>
              <path d="M86 148 C94 144, 102 145, 104 152 L106 173 L96 181 C90 180, 86 178, 84 174 Z" fill="#536282" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M134 148 C126 144, 118 145, 116 152 L114 173 L124 181 C130 180, 134 178, 136 174 Z" fill="#536282" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M97 146 L104 156 L109 152 M123 146 L116 156 L111 152" stroke="#4A3525" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
              <circle cx="107.5" cy="161" r="1.2" fill="#FFFDF9"/><circle cx="107.5" cy="168" r="1.2" fill="#FFFDF9"/>
            `
          },
          {
            id: "out-princess-rose",
            name: "Váy Hai Dây Tím Mộng Mơ",
            style: "Ngọt ngào Y2K",
            price: 420000,
            svg: `
              <line x1="96" y1="145" x2="96" y2="157" stroke="#9B8CC2" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="124" y1="145" x2="124" y2="157" stroke="#9B8CC2" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M92 157 C98 153, 105 155, 110 159 C115 155, 122 153, 128 157 C129 167, 128 176, 129 184 C138 197, 146 211, 145 219 C136 224, 127 220, 119 223 C113 225, 107 225, 101 223 C93 220, 84 224, 75 219 C74 211, 82 197, 91 184 C92 176, 91 167, 92 157 Z" fill="#C9BEE8" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M91 184 C101 187, 119 187, 129 184" stroke="#9685BE" stroke-width="1.7" stroke-linecap="round" fill="none"/>
              <path d="M97 187 C93 199, 89 211, 86 220 M105 188 C103 200, 102 212, 101 222 M115 188 C117 200, 118 212, 119 222 M123 187 C127 199, 131 211, 134 220" stroke="#A696CE" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <path d="M104 185 C107 183, 109 185, 110 187 C111 185, 113 183, 116 185 C117 189, 113 191, 110 188.5 C107 191, 103 189, 104 185 Z" fill="#E9E2FA" stroke="#4A3525" stroke-width="1.2"/>
            `
          },
          {
            id: "out-y2k-offshoulder",
            name: "Áo Trễ Vai & Váy Jean Y2K",
            style: "Y2K cá tính nhẹ",
            price: 185000,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 152 C76 157, 67 172, 66 188 C66 194, 72 197, 79 195 C85 193, 88 185, 90 176 L93 158 Z" fill="#FAF6EE" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M73 175 C78 177, 83 176, 87 173 M70 186 C75 189, 81 189, 85 186" stroke="#D5C8B5" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 150 C144 155, 153 171, 154 188 C154 194, 148 197, 141 195 C135 193, 132 185, 130 176 L127 156 Z" fill="#FAF6EE" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M147 175 C142 177, 137 176, 133 173 M150 186 C145 189, 139 189, 135 186" stroke="#D5C8B5" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              </g>
              <path d="M88 186 C98 184, 122 184, 132 186 C136 196, 139 207, 138 214 C128 218, 92 218, 82 214 C81 207, 84 196, 88 186 Z" fill="#8EAAC6" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M110 191 V215 M85 211 C98 214, 122 214, 135 211" stroke="#6B88A6" stroke-width="1.3" stroke-dasharray="3 2" fill="none"/>
              <rect x="86" y="185" width="48" height="6.2" rx="2.5" fill="#F5DF98" stroke="#4A3525" stroke-width="1.5"/>
              <rect x="106" y="184.2" width="8" height="7.6" rx="1.8" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.2"/>
              <path d="M87 156 C98 158, 114 154, 132 149 C133 162, 133 174, 132 186 C120 189, 100 189, 88 186 C87 175, 86 165, 87 156 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M93 176 C103 179, 117 178, 126 175 M96 182 C105 184, 115 184, 124 182" stroke="#DCD0BE" stroke-width="1.25" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "out-y2k-polka",
            name: "Áo Chấm Bi & Váy Bèo Nơ",
            style: "Coquette Y2K",
            price: 265000,
            svg: `
              <line x1="95" y1="145" x2="95" y2="155" stroke="#C8757E" stroke-width="2.1" stroke-linecap="round"/>
              <line x1="125" y1="145" x2="125" y2="155" stroke="#C8757E" stroke-width="2.1" stroke-linecap="round"/>
              <path d="M87 186 C98 184, 122 184, 133 186 C139 197, 144 208, 142 215 C134 219, 125 215, 118 218 C112 220, 108 220, 102 218 C95 215, 86 219, 78 215 C76 208, 81 197, 87 186 Z" fill="#FAF5EA" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M94 192 L91 215 M104 192 L102 217 M116 192 L118 217 M126 192 L129 215" stroke="#D5C8B5" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <rect x="86" y="185" width="48" height="6.2" rx="2.5" fill="#8C6B54" stroke="#4A3525" stroke-width="1.5"/>
              <rect x="106" y="184.2" width="8" height="7.6" rx="1.8" fill="#E8CE8E" stroke="#4A3525" stroke-width="1.2"/>
              <path d="M91 168 H129 C130 175, 131 181, 131 186 H89 C89 181, 90 175, 91 168 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.85" stroke-linejoin="round"/>
              <path d="M94 174 C104 176, 116 176, 126 174 M94 180 C104 182, 116 182, 126 180" stroke="#DDD1C0" stroke-width="1.2" stroke-linecap="round" fill="none"/>
              <path d="M91 154 C99 152, 121 152, 129 154 C130 161, 129 166, 129 170 C119 172, 101 172, 91 170 C91 166, 90 161, 91 154 Z" fill="#CF7E88" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <circle cx="98" cy="160" r="1.4" fill="#FFFDF9"/><circle cx="107" cy="158" r="1.4" fill="#FFFDF9"/><circle cx="116" cy="160" r="1.4" fill="#FFFDF9"/><circle cx="123" cy="158" r="1.3" fill="#FFFDF9"/><circle cx="103" cy="166" r="1.3" fill="#FFFDF9"/><circle cx="113" cy="166" r="1.3" fill="#FFFDF9"/>
              <path d="M119 170 C116 168, 115 171, 118 172 L116 178 M119 170 C122 168, 123 171, 120 172 L123 178" stroke="#9B4C56" stroke-width="1.35" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "out-y2k-slit-maxi",
            name: "Áo Crop Đen & Váy Dài Xẻ Tà",
            style: "Chic Hàn Quốc",
            price: 310000,
            svg: `
              <path d="M88 184 C98 182, 122 182, 132 184 C136 202, 141 224, 144 244 C138 247, 132 246, 128 244 L123 216 L120 245 C107 248, 88 247, 77 243 C80 224, 84 202, 88 184 Z" fill="#8C8B90" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M98 193 C95 210, 92 228, 90 243 M111 193 C110 210, 109 228, 109 244 M123 194 L123 216" stroke="#6B6A70" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              <rect x="86.5" y="183" width="47" height="6" rx="2.4" fill="#413D42" stroke="#2C282C" stroke-width="1.5"/>
              <rect x="106" y="182.2" width="8" height="7.5" rx="1.6" fill="#E6E2DC" stroke="#4A3525" stroke-width="1.2"/>
              <path d="M124 189 C122 197, 120 204, 119 211 M126 189 C129 197, 131 203, 131 210" stroke="#413D42" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <path d="M96 146 C103 144, 117 144, 124 146 C127 156, 129 167, 129 177 C119 179, 101 179, 91 177 C91 167, 93 156, 96 146 Z" fill="#464247" stroke="#2D292D" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M96 167 C104 169, 116 169, 124 167" stroke="#635D65" stroke-width="1.15" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "out-y2k-cream-baggy",
            name: "Áo Khăn & Quần Kem Ống Rộng",
            style: "Y2K thanh lịch ấm",
            price: 350000,
            svg: `
              <path d="M87 183 C97 181, 123 181, 133 183 C139 204, 144 227, 145 245 C145.5 251, 138 253, 129 251.5 C121 250.5, 114 251.5, 111.5 246 C111 232, 110.8 214, 110.5 201 L109.5 201 C109.2 214, 109 232, 108.5 246 C106 251.5, 99 250.5, 91 251.5 C82 253, 74.5 251, 75 245 C76 227, 81 204, 87 183 Z" fill="#EFE4D2" stroke="#4A3525" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M87 188 C98 190, 122 190, 133 188 M110 183 V198 M95 191 C93 209, 92 228, 93 245 M125 191 C127 209, 128 228, 127 245" stroke="#CAB9A0" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <path d="M84 224 C90 227, 97 225, 102 222 M136 224 C130 227, 123 225, 118 222 M78 244 C87 249, 98 248, 107 243 M142 244 C133 249, 122 248, 113 243" stroke="#BBA78B" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              <path d="M92 156 C101 154, 119 154, 128 156 L128 175 L110 182 L92 175 Z" fill="#C9A57C" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <circle cx="99" cy="163" r="2.1" fill="#7D5C40" opacity="0.8"/><circle cx="111" cy="161" r="2.2" fill="#7D5C40" opacity="0.8"/><circle cx="121" cy="165" r="2.0" fill="#7D5C40" opacity="0.8"/><circle cx="106" cy="172" r="2.0" fill="#7D5C40" opacity="0.8"/><circle cx="117" cy="173" r="1.8" fill="#7D5C40" opacity="0.8"/>
              <path d="M101 144 C106 147, 114 147, 119 144 C121 151, 124 166, 123 181 C119 179, 117 174, 116 164 C115 156, 113 150, 110 148 Z" fill="#D5B48C" stroke="#4A3525" stroke-width="1.55" stroke-linejoin="round"/>
            `
          },
          {
            id: "out-y2k-burgundy-cargo",
            name: "Áo Đỏ Đô & Quần Cargo Than",
            style: "Y2K năng động",
            price: 390000,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 148 C78 151, 73 159, 75 167 C79 170, 85 170, 90 166 L93 155 Z" fill="#A65860" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C142 151, 147 159, 145 167 C141 170, 135 170, 130 166 L127 155 Z" fill="#A65860" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              </g>
              <path d="M87 183 C97 181, 123 181, 133 183 C140 204, 146 227, 147 245 C147.5 251, 139 253, 129 251.5 C121 250.5, 114 251.5, 111.5 246 C111 232, 110.8 214, 110.5 201 L109.5 201 C109.2 214, 109 232, 108.5 246 C106 251.5, 99 250.5, 91 251.5 C81 253, 72.5 251, 73 245 C74 227, 80 204, 87 183 Z" fill="#524E54" stroke="#4A3525" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M87 188 C98 190, 122 190, 133 188 M110 183 V198" stroke="#39353B" stroke-width="1.35" fill="none"/>
              <path d="M79 208 C83 207, 88 208, 91 210 L89 224 C85 225, 80 224, 77 222 Z" fill="#5E5A61" stroke="#39353B" stroke-width="1.45" stroke-linejoin="round"/>
              <path d="M141 208 C137 207, 132 208, 129 210 L131 224 C135 225, 140 224, 143 222 Z" fill="#5E5A61" stroke="#39353B" stroke-width="1.45" stroke-linejoin="round"/>
              <path d="M84 226 C90 229, 97 227, 103 224 M136 226 C130 229, 123 227, 117 224 M76 244 C86 249, 97 248, 107 243 M144 244 C134 249, 123 248, 113 243" stroke="#38343A" stroke-width="1.45" stroke-linecap="round" fill="none"/>
              <path d="M88 148 C98 144, 122 144, 132 148 C131 159, 130 170, 130 179 C120 181, 100 181, 90 179 C90 170, 89 159, 88 148 Z" fill="#B05F68" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M101 146 Q110 151 119 146 M95 170 C104 172, 116 172, 125 170" stroke="#85424A" stroke-width="1.2" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "out-yukata-sakura",
            name: "Yukata Hoa Anh Đào",
            style: "Nhật Bản dịu dàng",
            price: 460000,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 148 C75 155, 65 171, 66 188 C71 193, 81 194, 87 190 C91 180, 92 169, 94 159 Z" fill="#F9E5EA" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M72 178 C77 181, 83 181, 87 178" stroke="#E0B6C0" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C145 155, 155 171, 154 188 C149 193, 139 194, 133 190 C129 180, 128 169, 126 159 Z" fill="#F9E5EA" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M148 178 C143 181, 137 181, 133 178" stroke="#E0B6C0" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              </g>
              <path d="M86 148 C97 143, 123 143, 134 148 C138 178, 141 212, 140 238 C128 243, 92 243, 80 238 C79 212, 82 178, 86 148 Z" fill="#F9E5EA" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M95 146 L116 172 M125 146 L108 164 M98 190 C96 208, 95 224, 96 239" stroke="#4A3525" stroke-width="1.75" stroke-linecap="round" fill="none"/>
              <rect x="84" y="173" width="52" height="15" rx="4.5" fill="#F3D891" stroke="#4A3525" stroke-width="1.95"/>
              <line x1="85" y1="180.5" x2="135" y2="180.5" stroke="#DF9CA8" stroke-width="2.2"/>
              <circle cx="96" cy="206" r="3.8" fill="#F0B5C0"/><circle cx="96" cy="206" r="1.4" fill="#FFFDF9"/>
              <circle cx="122" cy="218" r="4.2" fill="#F0B5C0"/><circle cx="122" cy="218" r="1.5" fill="#FFFDF9"/>
              <circle cx="101" cy="229" r="3" fill="#F0B5C0"/>
            `
          },
          {
            id: "out-french-trench",
            name: "Măng Tô Cổ Điển Paris",
            style: "Thanh lịch rũ mềm",
            price: 540000,
            back: `
              <path d="M82 182 H138 C144 202, 149 222, 148 237 C135 242, 85 242, 72 237 C71 222, 76 202, 82 182 Z" fill="#C9B093" stroke="#4A3525" stroke-width="2"/>
            `,
            svg: `
              <g class="bm-arm-left">
                <path d="M86 149 C75 155, 67 171, 69 186 C72 191, 80 192, 85 188 C89 182, 91 170, 94 157 Z" fill="#E3CEB4" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M73 175 C78 177, 83 176, 87 173" stroke="#BBA284" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M134 149 C145 155, 153 171, 151 186 C148 191, 140 192, 135 188 C131 182, 129 170, 126 157 Z" fill="#E3CEB4" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M147 175 C142 177, 137 176, 133 173" stroke="#BBA284" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              </g>
              <path d="M85 148 C95 143, 125 143, 135 148 C141 178, 147 210, 147 236 C133 242, 87 242, 73 236 C73 210, 79 178, 85 148 Z" fill="#E8D6BE" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M97 146 L110 166 L123 146" fill="#FAF2E4" stroke="#4A3525" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M89 148 L103 164 L96 171 L85 156 Z" fill="#DEC7AA" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M131 148 L117 164 L124 171 L135 156 Z" fill="#DEC7AA" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <rect x="85" y="182" width="50" height="7" rx="3.5" fill="#C29F7C" stroke="#4A3525" stroke-width="1.65"/>
              <rect x="105" y="180.5" width="10" height="10" rx="2.5" fill="#E6C98B" stroke="#4A3525" stroke-width="1.45"/>
              <path d="M106 190 C102 197, 99 203, 97 209 M114 190 C118 197, 121 203, 123 209 M87 206 C85 218, 84 228, 83 236 M133 206 C135 218, 136 228, 137 236" stroke="#B69878" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <circle cx="99" cy="173" r="2.1" fill="#7D5E46"/><circle cx="121" cy="173" r="2.1" fill="#7D5E46"/>
              <circle cx="99" cy="198" r="2.1" fill="#7D5E46"/><circle cx="121" cy="198" r="2.1" fill="#7D5E46"/>
              <path d="M97 145 C103 152, 117 152, 123 145 L121 154 C115 157, 105 157, 99 154 Z" fill="#DFABB3" stroke="#4A3525" stroke-width="1.5"/>
            `
          },
          {
            id: "out-pastel-lolita",
            name: "Váy Lolita Dâu Kem",
            style: "Ngọt ngào ren tầng",
            tier: "rare",
            price: 720000,
            back: `
              <path d="M72 224 Q82 235 92 226 Q101 236 110 227 Q119 236 128 226 Q138 235 148 224 L144 192 H76 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2"/>
            `,
            svg: `
              <g class="bm-arm-left">
                <circle cx="81" cy="159" r="11" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.05"/>
                <path d="M74 166 Q81 171 88 166" stroke="#E5A2AE" stroke-width="1.9" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <circle cx="139" cy="159" r="11" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.05"/>
                <path d="M132 166 Q139 171 146 166" stroke="#E5A2AE" stroke-width="1.9" fill="none"/>
              </g>
              <path d="M88 180 H132 C140 195, 150 211, 153 223 C139 230, 81 230, 67 223 C70 211, 80 195, 88 180 Z" fill="#F7CFD8" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M72 219 Q82 226 92 220 Q101 226 110 220 Q119 226 128 220 Q138 226 148 219" stroke="#FFFDF9" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <path d="M91 183 H129 L140 209 C128 214, 92 214, 80 209 Z" fill="#FBE5EA" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M88 148 C97 143, 123 143, 132 148 L131 182 H89 Z" fill="#F7CFD8" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <rect x="99" y="150" width="22" height="31" rx="5" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.5"/>
              <path d="M102 157 L118 163 M118 157 L102 163 M102 167 L118 173 M118 167 L102 173" stroke="#E39CA7" stroke-width="1.55" stroke-linecap="round"/>
              <path d="M99 181 L110 186 L121 181 L118 193 L110 188 L102 193 Z" fill="#E39CA7" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <circle cx="88" cy="214" r="2.8" fill="#E48D9A"/><circle cx="110" cy="216" r="2.8" fill="#E48D9A"/><circle cx="132" cy="214" r="2.8" fill="#E48D9A"/>
            `
          },
          {
            id: "out-aodai-lotus",
            name: "Áo Dài Lụa Hoa Sen",
            style: "Truyền thống thanh tao",
            tier: "rare",
            price: 920000,
            back: `
              <path d="M85 185 H135 C139 206, 142 228, 142 245 C130 249, 90 249, 78 245 C78 228, 81 206, 85 185 Z" fill="#F4DCE1" stroke="#4A3525" stroke-width="2" stroke-linejoin="round"/>
            `,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 149 C76 155, 69 172, 71 185 C74 190, 81 190, 85 186 C89 180, 91 169, 93 157 Z" fill="#FBEAED" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 149 C144 155, 151 172, 149 185 C146 190, 139 190, 135 186 C131 180, 129 169, 127 157 Z" fill="#FBEAED" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
              </g>
              <path d="M86 190 C83 210, 80 232, 81 248 C89 251, 102 251, 108.5 247 V190 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.9" stroke-linejoin="round"/>
              <path d="M111.5 190 V247 C118 251, 131 251, 139 248 C140 232, 137 210, 134 190 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.9" stroke-linejoin="round"/>
              <path d="M87 148 C97 142, 123 142, 133 148 C133 162, 132 175, 133 186 C136 205, 139 224, 139 240 C127 245, 93 245, 81 240 C81 224, 84 205, 87 186 C88 175, 87 162, 87 148 Z" fill="#FBE8EC" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <rect x="100" y="139" width="20" height="8" rx="4" fill="#F6D5DC" stroke="#4A3525" stroke-width="1.7"/>
              <path d="M118 145 Q130 153 132 176" stroke="#E0A1AE" stroke-width="1.5" stroke-dasharray="2.2 2.4" fill="none"/>
              <path d="M110 200 C104 207, 105 217, 110 220 C115 217, 116 207, 110 200 Z" fill="#ECA8B6" stroke="#C57D8C" stroke-width="1.1"/>
              <path d="M110 219 C101 217, 97 210, 102 206 C106 208, 109 213, 110 219 Z" fill="#F2BCC7" stroke="#C57D8C" stroke-width="1"/>
              <path d="M110 219 C119 217, 123 210, 118 206 C114 208, 111 213, 110 219 Z" fill="#F2BCC7" stroke="#C57D8C" stroke-width="1"/>
              <path d="M110 220 V233 M110 227 C103 225, 99 228, 98 232 M110 229 C117 227, 121 230, 122 234" stroke="#8FB387" stroke-width="1.6" stroke-linecap="round"/>
              <circle cx="104" cy="147" r="1.6" fill="#FFFDF9"/><circle cx="110" cy="148.5" r="1.6" fill="#FFFDF9"/><circle cx="116" cy="147" r="1.6" fill="#FFFDF9"/>
            `
          },
          {
            id: "out-ballet-swan",
            name: "Váy Múa Ba-Lê Thiên Nga",
            style: "Tutu bồng bềnh",
            tier: "rare",
            price: 1180000,
            back: `
              <ellipse cx="110" cy="200" rx="54" ry="18" fill="#F3EFF8" stroke="#4A3525" stroke-width="2"/>
            `,
            svg: `
              <path d="M89 153 C83 146, 76 151, 80 160 C85 162, 89 159, 89 153 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.7"/>
              <path d="M131 153 C137 146, 144 151, 140 160 C135 162, 131 159, 131 153 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.7"/>
              <path d="M90 150 C98 146, 122 146, 130 150 L129 183 H91 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M98 153 L122 179 M122 153 L98 179" stroke="#E5C9D1" stroke-width="1.4" opacity="0.8"/>
              <path d="M62 198 C72 183, 148 183, 158 198 C154 214, 138 220, 110 220 C82 220, 66 214, 62 198 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M70 194 C80 205, 96 208, 110 208 C124 208, 140 205, 150 194" stroke="#E6D9EA" stroke-width="1.9" fill="none"/>
              <path d="M67 204 Q78 214 89 208 Q100 216 110 209 Q120 216 131 208 Q142 214 153 204" stroke="#DCCEE4" stroke-width="1.7" fill="none"/>
              <path d="M93 182 C102 186, 118 186, 127 182" stroke="#E8C988" stroke-width="3" stroke-linecap="round"/>
              <circle cx="110" cy="184" r="3.4" fill="#F4D78B" stroke="#4A3525" stroke-width="1.3"/>
              <path d="M97 151 Q110 156 123 151" stroke="#DFC484" stroke-width="1.6" stroke-dasharray="2 2.2" fill="none"/>
            `
          },
          {
            id: "out-witch-pastel",
            name: "Áo Choàng Phù Thủy Nhỏ",
            style: "Ma pháp ánh sao",
            tier: "rare",
            price: 1420000,
            back: `
              <path d="M77 148 L56 228 C74 236, 146 236, 164 228 L143 148 Z" fill="#8C7CA3" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M62 222 C82 229, 138 229, 158 222" stroke="#F4DC94" stroke-width="1.8" stroke-dasharray="4 3"/>
            `,
            svg: `
              <path d="M86 184 H134 L148 226 C133 232, 87 232, 72 226 Z" fill="#A999C2" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M86 148 C96 143, 124 143, 134 148 L135 185 H85 Z" fill="#C7BADB" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M78 148 C90 158, 102 161, 110 158 C118 161, 130 158, 142 148 L148 175 C136 181, 122 178, 110 172 C98 178, 84 181, 72 175 Z" fill="#9E8EB8" stroke="#4A3525" stroke-width="2" stroke-linejoin="round"/>
              <circle cx="110" cy="158" r="5" fill="#F5DE98" stroke="#4A3525" stroke-width="1.5"/>
              <path d="M111 155 C108 156, 108 160, 111 161 C109 161, 107.5 159.5, 107.5 158 C107.5 156.5, 109 155, 111 155 Z" fill="#FFFDF9"/>
              <path d="M91 206 L93 210 L97 210.5 L94 213 L94.8 217 L91 215 L87.2 217 L88 213 L85 210.5 L89 210 Z" fill="#F7E3A0"/>
              <path d="M128 202 L130 206 L134 206.5 L131 209 L131.8 213 L128 211 L124.2 213 L125 209 L122 206.5 L126 206 Z" fill="#F7E3A0"/>
              <circle cx="110" cy="214" r="2.2" fill="#F7E3A0"/>
            `
          },
          {
            id: "out-hanfu-cloud",
            name: "Cổ Trang Tiên Tử Mây Khói",
            style: "Lụa bay thướt tha",
            tier: "legend",
            price: 1750000,
            back: `
              <path d="M75 146 C47 134, 35 164, 47 196 C56 218, 51 238, 43 252" stroke="#D2E6DC" stroke-width="9" stroke-linecap="round" fill="none"/>
              <path d="M75 146 C47 134, 35 164, 47 196 C56 218, 51 238, 43 252" stroke="#89AD9C" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <path d="M145 146 C173 134, 185 164, 173 196 C164 218, 169 238, 177 252" stroke="#D2E6DC" stroke-width="9" stroke-linecap="round" fill="none"/>
              <path d="M145 146 C173 134, 185 164, 173 196 C164 218, 169 238, 177 252" stroke="#89AD9C" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <path d="M77 154 L55 205 L79 214 L92 168 Z" fill="#E3F1EA" stroke="#4A3525" stroke-width="2" stroke-linejoin="round"/>
              <path d="M143 154 L165 205 L141 214 L128 168 Z" fill="#E3F1EA" stroke="#4A3525" stroke-width="2" stroke-linejoin="round"/>
            `,
            svg: `
              <path d="M87 148 C97 143, 123 143, 133 148 L135 178 L152 242 C135 249, 85 249, 68 242 L85 178 Z" fill="#EEF7F2" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M72 228 C93 235, 127 235, 148 228 L152 242 C135 249, 85 249, 68 242 Z" fill="#B6D4C5" stroke="#4A3525" stroke-width="1.6"/>
              <path d="M95 146 L116 170 M125 146 L108 164" stroke="#82A997" stroke-width="2.4" stroke-linecap="round"/>
              <rect x="85" y="170" width="50" height="11" rx="3.5" fill="#9BC0AE" stroke="#4A3525" stroke-width="1.8"/>
              <path d="M104 181 L99 237 M116 181 L121 237" stroke="#DFB968" stroke-width="2.4" stroke-linecap="round"/>
              <circle cx="110" cy="175.5" r="4.5" fill="#E6F5EC" stroke="#4A3525" stroke-width="1.5"/>
              <circle cx="110" cy="175.5" r="1.8" fill="#DFB968"/>
              <path d="M110 180 V198" stroke="#E5A2AE" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M84 205 Q92 200 98 205 M122 212 Q130 207 136 212" stroke="#9BC0AE" stroke-width="1.6" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "out-mermaid-pearl",
            name: "Đầm Nàng Tiên Cá Ngọc Trai",
            style: "Lấp lánh sóng biển",
            tier: "legend",
            price: 2100000,
            back: `
              <path d="M74 226 C60 234, 62 248, 78 250 C92 252, 104 248, 110 244 C116 248, 128 252, 142 250 C158 248, 160 234, 146 226 Z" fill="#D4ECF2" stroke="#4A3525" stroke-width="2" stroke-linejoin="round"/>
            `,
            svg: `
              <path d="M90 156 C96 149, 105 152, 110 158 C115 152, 124 149, 130 156 L129 184 H91 Z" fill="#F5D6DF" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M91 182 H129 L139 226 C146 234, 152 240, 144 246 C132 251, 88 251, 76 246 C68 240, 74 234, 81 226 Z" fill="#BBE0EA" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M86 196 Q94 203 102 196 Q110 203 118 196 Q126 203 134 196" stroke="#FFFDF9" stroke-width="1.5" fill="none" opacity="0.85"/>
              <path d="M84 210 Q93 217 102 210 Q110 217 118 210 Q127 217 136 210" stroke="#FFFDF9" stroke-width="1.5" fill="none" opacity="0.85"/>
              <path d="M76 234 Q88 226 98 236 Q110 227 122 236 Q132 226 144 234" stroke="#E5F6FA" stroke-width="2.2" fill="none"/>
              <path d="M91 182 Q110 191 129 182" stroke="#FFFDF9" stroke-width="2.4" stroke-dasharray="1 5" stroke-linecap="round" fill="none"/>
              <circle cx="110" cy="184" r="4" fill="#FFFDF9" stroke="#8BB8C9" stroke-width="1.5"/>
              <path d="M93 152 Q110 144 127 152" stroke="#FFFDF9" stroke-width="2.2" stroke-dasharray="1 4.5" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "out-starlight-gown",
            name: "Đầm Dạ Hội Ngân Hà",
            style: "Vũ hội ánh trăng",
            tier: "legend",
            price: 2550000,
            back: `
              <path d="M75 158 C57 186, 53 226, 63 246 C83 255, 137 255, 157 246 C167 226, 163 186, 145 158 Z" fill="#C7D3EB" opacity="0.72" stroke="#6B7FA6" stroke-width="1.8"/>
            `,
            svg: `
              <ellipse cx="81" cy="161" rx="9.5" ry="11.5" transform="rotate(18 81 161)" fill="#D9DDF2" stroke="#4A3525" stroke-width="1.9"/>
              <ellipse cx="139" cy="161" rx="9.5" ry="11.5" transform="rotate(-18 139 161)" fill="#D9DDF2" stroke="#4A3525" stroke-width="1.9"/>
              <path d="M89 152 C98 146, 122 146, 131 152 L130 181 L155 236 C137 246, 83 246, 65 236 L90 181 Z" fill="#9BB0D4" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M74 216 C92 226, 128 226, 146 216 L155 236 C137 246, 83 246, 65 236 Z" fill="#B5C5E4" stroke="#4A3525" stroke-width="1.5"/>
              <path d="M90 181 C100 187, 120 187, 130 181" stroke="#F6E098" stroke-width="3.6" stroke-linecap="round"/>
              <path d="M110 175 L112.5 180 L118 180.7 L114 184.5 L115 190 L110 187.2 L105 190 L106 184.5 L102 180.7 L107.5 180 Z" fill="#FBE8A6" stroke="#4A3525" stroke-width="1.3" stroke-linejoin="round"/>
              <path class="stk-twinkle t1" d="M87 206 L88.5 209.5 L92 210 L89.5 212.5 L90 216 L87 214 L84 216 L84.5 212.5 L82 210 L85.5 209.5 Z" fill="#FBE8A6"/>
              <path class="stk-twinkle t2" d="M132 202 L133.5 205.5 L137 206 L134.5 208.5 L135 212 L132 210 L129 212 L129.5 208.5 L127 206 L130.5 205.5 Z" fill="#FBE8A6"/>
              <circle cx="101" cy="226" r="2" fill="#FFFDF9"/><circle cx="121" cy="224" r="2.2" fill="#FBE8A6"/><circle cx="110" cy="233" r="1.8" fill="#FFFDF9"/>
            `
          },
          {
            id: "out-sakura-kimono",
            name: "Furisode Hoa Anh Đào Vàng",
            style: "Lễ phục gấm thêu",
            tier: "legend",
            price: 2850000,
            back: `
              <path d="M83 152 L56 218 L84 224 L94 166 Z" fill="#F7D5DF" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M137 152 L164 218 L136 224 L126 166 Z" fill="#F7D5DF" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M75 172 C63 162, 59 182, 75 188 M145 172 C157 162, 161 182, 145 188" fill="#F5DE9A" stroke="#4A3525" stroke-width="1.9"/>
            `,
            svg: `
              <path d="M86 148 C97 143, 123 143, 134 148 L141 243 C128 248, 92 248, 79 243 Z" fill="#FAE4EA" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M81 220 C98 226, 122 226, 139 220 L141 243 C128 248, 92 248, 79 243 Z" fill="#F2C3CF" stroke="#4A3525" stroke-width="1.5"/>
              <path d="M94 146 L116 172 M126 146 L108 164" stroke="#DFB95E" stroke-width="2.6" stroke-linecap="round"/>
              <path d="M95 146 L115 170 M125 146 L109 163" stroke="#4A3525" stroke-width="1.4" stroke-linecap="round"/>
              <rect x="84" y="172" width="52" height="18" rx="3.5" fill="#F5DC94" stroke="#4A3525" stroke-width="1.95"/>
              <line x1="85" y1="181" x2="135" y2="181" stroke="#DF9CA8" stroke-width="3"/>
              <circle cx="110" cy="181" r="4" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.4"/>
              <path d="M110 185 L106 198 M110 185 L114 198" stroke="#DFB95E" stroke-width="2.1" stroke-linecap="round"/>
              <circle cx="94" cy="208" r="4.5" fill="#F0B5C0"/><circle cx="94" cy="208" r="1.6" fill="#FBE8A6"/>
              <circle cx="124" cy="214" r="4.8" fill="#FFFDF9"/><circle cx="124" cy="214" r="1.7" fill="#E39CA7"/>
              <circle cx="104" cy="232" r="4.2" fill="#FFFDF9"/><circle cx="104" cy="232" r="1.5" fill="#FBE8A6"/>
              <circle cx="127" cy="234" r="3.6" fill="#F5DE9A"/>
            `
          },
          {
            id: "out-royal-empress",
            name: "Lễ Phục Công Chúa Hoàng Gia",
            style: "Hoàng gia cổ tích",
            tier: "legend",
            price: 3200000,
            back: `
              <path d="M79 148 L49 240 C71 251, 149 251, 171 240 L141 148 Z" fill="#F5DFE4" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M56 234 C79 244, 141 244, 164 234" stroke="#E2C374" stroke-width="2.2" stroke-dasharray="4 3"/>
            `,
            svg: `
              <circle cx="80" cy="160" r="11.5" fill="#FFFDF8" stroke="#4A3525" stroke-width="2.05"/>
              <circle cx="140" cy="160" r="11.5" fill="#FFFDF8" stroke="#4A3525" stroke-width="2.05"/>
              <path d="M88 150 C98 144, 122 144, 132 150 L131 180 L159 238 C139 249, 81 249, 61 238 L89 180 Z" fill="#FCF6E8" stroke="#4A3525" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M89 180 L69 230 C83 226, 97 222, 110 208 C123 222, 137 226, 151 230 L131 180 Z" fill="#F6D0DA" stroke="#4A3525" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M65 235 Q77 243 89 236 Q100 244 110 237 Q120 244 131 236 Q143 243 155 235" stroke="#E3C476" stroke-width="2.2" fill="none"/>
              <path d="M97 152 L110 176 L123 152" fill="#FFFDF9" stroke="#DFC070" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M92 179 C102 185, 118 185, 128 179" stroke="#E2C170" stroke-width="3.6" stroke-linecap="round"/>
              <path d="M100 181 L110 186 L120 181 L118 193 L110 188 L102 193 Z" fill="#E6A1AE" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <circle cx="110" cy="184" r="3.4" fill="#FBE8A6" stroke="#4A3525" stroke-width="1.2"/>
              <circle cx="88" cy="216" r="2.2" fill="#FFFDF9"/><circle cx="132" cy="216" r="2.2" fill="#FFFDF9"/>
              <circle cx="110" cy="230" r="2.6" fill="#E6C674"/>
            `
          },
          {
            id: "out-cottage-floral",
            name: "Váy Nàng Thơ Hoa Nhí Tay Phồng",
            style: "Cottagecore mềm mại",
            price: 140000,
            back: `
              <!-- Lớp váy lót ren kem rũ mềm ẩn hiện dưới gấu váy -->
              <path d="M74 188 C68 205, 65 220, 68 231 C76 237, 85 234, 94 237 C103 239, 114 239, 123 237 C133 234, 143 237, 152 231 C155 220, 151 205, 145 188 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M71 229 Q80 234 89 230 Q99 235 110 231 Q121 235 131 230 Q140 234 149 229" stroke="#DFCFAF" stroke-width="1.35" stroke-linecap="round" fill="none"/>
            `,
            svg: `
              <!-- Tay phồng bồng bềnh cột nơ xanh lá nhẹ -->
              <g class="bm-arm-left">
                <path d="M89 148 C77 148, 67.5 155.5, 68.5 165.5 C69.5 171.5, 76 173.5, 84 171.5 C88 170, 91 165, 92.5 157 Z" fill="#FCF4DF" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M72 158 C76 155, 81 155, 85 158 M73 166 C78 168.5, 84 168, 88 165" stroke="#DEC99E" stroke-width="1.2" stroke-linecap="round" fill="none"/>
                <path d="M71 169 C76 172, 83 172, 87 169.5" stroke="#9BB693" stroke-width="2.0" stroke-linecap="round" fill="none"/>
                <path d="M75 171 C72 174.5, 70 177, 69 179 M77 171 C77 174.5, 78 177, 79 178.5" stroke="#85A27D" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M131 148 C143 148, 152.5 155.5, 151.5 165.5 C150.5 171.5, 144 173.5, 136 171.5 C132 170, 129 165, 127.5 157 Z" fill="#FCF4DF" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M148 158 C144 155, 139 155, 135 158 M147 166 C142 168.5, 136 168, 132 165" stroke="#DEC99E" stroke-width="1.2" stroke-linecap="round" fill="none"/>
                <path d="M149 169 C144 172, 137 172, 133 169.5" stroke="#9BB693" stroke-width="2.0" stroke-linecap="round" fill="none"/>
                <path d="M145 171 C148 174.5, 150 177, 151 179 M143 171 C143 174.5, 142 177, 141 178.5" stroke="#85A27D" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              </g>
              <!-- Tùng váy chữ A rũ mềm gợn sóng bay nhẹ sang phải -->
              <path d="M90 179 C100 177, 120 177, 130 179 C139 194, 151 211, 153 226 C145 232, 136 227, 128 231 C120 234, 113 229, 105 232 C97 234, 88 228, 80 231 C74 232, 69 229, 68 225 C71 210, 81 194, 90 179 Z" fill="#FCF4DF" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Bóng nếp rũ vải tự nhiên & ánh sáng kem mềm -->
              <path d="M94 182 C88 198, 83 214, 80 230 C84 229, 89 229, 93 231 C95 215, 98 198, 101 182 Z" fill="#E9D6AC" opacity="0.45"/>
              <path d="M122 182 C126 198, 131 214, 135 230 C139 229, 143 230, 147 229 C142 213, 134 196, 128 182 Z" fill="#E9D6AC" opacity="0.42"/>
              <path d="M108 183 C106 199, 105 215, 105 231 M116 183 C119 199, 123 214, 127 230 M86 194 C81 206, 76 217, 74 227" stroke="#D8C090" stroke-width="1.25" stroke-linecap="round" opacity="0.72" fill="none"/>
              <path d="M102 192 C100 204, 99 216, 98 225 M130 198 C134 208, 138 218, 141 224" stroke="#FFFDF9" stroke-width="1.6" stroke-linecap="round" opacity="0.7" fill="none"/>
              <!-- Thân trên cổ tim dúm nhẹ kiểu nàng thơ -->
              <path d="M90 151 C96 147.5, 104 150, 110 155 C116 150, 124 147.5, 130 151 C131.5 161, 130.5 171, 130 180 C120 183, 100 183, 90 180 C89.5 171, 88.5 161, 90 151 Z" fill="#FCF4DF" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M92 153 C98 150, 104 152, 110 157 C116 152, 122 150, 128 153" stroke="#FFFDF9" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <path d="M101 157 C100.5 164, 100.5 171, 101 177 M110 160 V178 M119 157 C119.5 164, 119.5 171, 119 177" stroke="#DFC99D" stroke-width="1.1" stroke-linecap="round" opacity="0.75" fill="none"/>
              <!-- Dải ruy băng eo xanh lá dịu và nơ ngực uốn mềm -->
              <path d="M90 178 C100 182.5, 120 182.5, 130 178 C130.5 181, 130.5 183, 129.5 184.5 C119 188, 101 188, 90.5 184.5 C89.5 183, 89.5 181, 90 178 Z" fill="#A3BF9B" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M109.5 157 C105 153.5, 101.5 157, 104.5 160 C106.5 161, 109 159.5, 110 158 C111 159.5, 113.5 161, 115.5 160 C118.5 157, 115 153.5, 110.5 157 Z" fill="#9BB693" stroke="#4A3525" stroke-width="1.15" stroke-linejoin="round"/>
              <path d="M109 159 C106 164, 104 169, 102.5 173 M111 159 C114 164.5, 115.5 169, 116 173.5" stroke="#7E9B76" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <!-- Hoa nhí & lá mảnh thêu rải tự nhiên theo nếp váy -->
              <path d="M84 209 C87 206, 91 206, 93 208 M88 210 C86 213, 85 215, 86 217" stroke="#8EAD84" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              <circle cx="88" cy="206" r="2.7" fill="#F1B4BE"/><circle cx="88" cy="206" r="1.05" fill="#F8E29B"/>
              <path d="M127 201 C131 199, 134 201, 136 203 M131 204 C133 207, 133 209, 131 211" stroke="#8EAD84" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <circle cx="131" cy="201" r="2.5" fill="#FFFDF9" stroke="#E5B0B9" stroke-width="0.7"/><circle cx="131" cy="201" r="1.0" fill="#F5D782"/>
              <path d="M107 216 C111 214, 114 215, 116 218" stroke="#8EAD84" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <circle cx="111" cy="215" r="2.9" fill="#F2BAC4"/><circle cx="111" cy="215" r="1.1" fill="#FFFDF9"/>
              <circle cx="96" cy="221" r="2.1" fill="#F7DF95"/><circle cx="139" cy="219" r="2.3" fill="#F1B4BE"/><circle cx="139" cy="219" r="0.85" fill="#FFFDF9"/>
              <circle cx="77" cy="220" r="1.9" fill="#FFFDF9" stroke="#DFA7B2" stroke-width="0.6"/>
            `
          },
          {
            id: "out-seifuku-mint",
            name: "Đồng Phục Thủy Thủ Bạc Hà",
            style: "Học đường Nhật Bản",
            price: 175000,
            back: `
              <!-- Mặt trong tùng váy xếp ly tạo chiều sâu 3D mềm -->
              <path d="M84 187 C79 201, 75 213, 76 221 C88 226, 132 226, 144 221 C145 213, 141 201, 136 187 Z" fill="#779E8E" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
            `,
            svg: `
              <!-- Tay áo sơ mi rũ nhẹ có măng-sét bạc hà -->
              <g class="bm-arm-left">
                <path d="M87 148 C76 154, 67.5 169, 67 185 C67.5 191, 74 194, 81 192 C86.5 190, 89 183, 90.5 174 L94 157 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M72 172 C77 174.5, 83 173.5, 87 170.5" stroke="#DFD5C5" stroke-width="1.25" stroke-linecap="round" fill="none"/>
                <path d="M67 183 C73 186.5, 80 186.5, 86 183 L84 191 C78 194, 71 193.5, 67.5 189.5 Z" fill="#9BC2B2" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <path d="M68.5 187.5 C74 190, 79.5 190, 84.5 187.5" stroke="#FFFDF8" stroke-width="1.15" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C144 154, 152.5 169, 153 185 C152.5 191, 146 194, 139 192 C133.5 190, 131 183, 129.5 174 L126 157 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M148 172 C143 174.5, 137 173.5, 133 170.5" stroke="#DFD5C5" stroke-width="1.25" stroke-linecap="round" fill="none"/>
                <path d="M153 183 C147 186.5, 140 186.5, 134 183 L136 191 C142 194, 149 193.5, 152.5 189.5 Z" fill="#9BC2B2" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <path d="M151.5 187.5 C146 190, 140.5 190, 135.5 187.5" stroke="#FFFDF8" stroke-width="1.15" stroke-linecap="round" fill="none"/>
              </g>
              <!-- Chân váy xếp ly bạc hà tung nhẹ mềm mại -->
              <path d="M87 183 C98 181, 122 181, 133 183 C140 196, 147 210, 146 219 C139 224, 132 219, 125 222.5 C118 225, 113 220.5, 106 223 C99 225, 92 220, 85 222.5 C79 224, 74 221, 74 217 C75 208, 80 195, 87 183 Z" fill="#9BC2B2" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <!-- Nếp ly đổ bóng mềm theo độ xòe -->
              <path d="M92 185 C89 198, 86 210, 84 221 L89 221 C91 210, 94 198, 96 185 Z" fill="#7CA595" opacity="0.5"/>
              <path d="M107 185 C106 198, 105 211, 105 222 L110 221.5 C110 210, 110 198, 111 185 Z" fill="#7CA595" opacity="0.45"/>
              <path d="M123 185 C125 198, 128 210, 131 221 L136 220.5 C133 209, 129 197, 126 185 Z" fill="#7CA595" opacity="0.48"/>
              <path d="M95 186 C92 199, 90 211, 88 221 M106 186 C105 199, 105 211, 105 222 M116 186 C117 199, 119 211, 121 222 M127 186 C130 199, 134 210, 137 220" stroke="#6E9484" stroke-width="1.2" stroke-linecap="round" fill="none"/>
              <path d="M99 195 C98 205, 97 214, 96 219 M121 196 C123 205, 125 213, 127 218" stroke="#C5E1D5" stroke-width="1.35" stroke-linecap="round" opacity="0.65" fill="none"/>
              <!-- Áo thủy thủ dáng hơi phồng rũ tự nhiên ngang eo -->
              <path d="M86 148 C96 143, 124 143, 134 148 C137 160, 137.5 174, 135.5 184 C126 188, 116 187.5, 110 188 C104 187.5, 94 188, 84.5 184 C82.5 174, 83 160, 86 148 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M88 180 C97 183.5, 123 183.5, 132 180" stroke="#E5DAC8" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <!-- Cổ áo thủy thủ phủ cong mềm mại qua hai vai -->
              <path d="M85 148 C79.5 153.5, 79 162, 85 166 C93 169.5, 102 170.5, 110 175 C118 170.5, 127 169.5, 135 166 C141 162, 140.5 153.5, 135 148 C127 145, 121 146, 117 151 C114 155, 112 158, 110 160 C108 158, 106 155, 103 151 C99 146, 93 145, 85 148 Z" fill="#9BC2B2" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M83 157 C83 161.5, 86 164, 91 165.5 C98 167.5, 104 169, 110 172.5 C116 169, 122 167.5, 129 165.5 C134 164, 137 161.5, 137 157" stroke="#FFFDF8" stroke-width="1.65" stroke-linecap="round" fill="none"/>
              <path d="M86 154 C86 158, 89 160.5, 94 162 C100 163.5, 105 165, 110 168.5 C115 165, 120 163.5, 126 162 C131 160.5, 134 158, 134 154" stroke="#FFFDF8" stroke-width="1.05" stroke-linecap="round" opacity="0.9" fill="none"/>
              <!-- Nơ lụa hồng đào bay nhẹ lệch gió -->
              <path d="M108 169 C103 175, 100 183, 98.5 189 C101.5 190.5, 104.5 189.5, 106.5 186 C108 181, 109.5 175, 110 170 Z" fill="#EBAEB4" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M111.5 169 C116 175, 121 182, 124 188 C121 190, 117.5 189.5, 115.5 186 C113.5 181, 112 175, 110.5 170 Z" fill="#EBAEB4" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M108 168 C101 164, 95.5 168.5, 98 173.5 C100.5 176.5, 106.5 174, 109.5 170.5 Z" fill="#F2BEC3" stroke="#4A3525" stroke-width="1.55" stroke-linejoin="round"/>
              <path d="M112 168 C119 164, 124.5 168.5, 122 173.5 C119.5 176.5, 113.5 174, 110.5 170.5 Z" fill="#F2BEC3" stroke="#4A3525" stroke-width="1.55" stroke-linejoin="round"/>
              <ellipse cx="110" cy="169.5" rx="3.4" ry="2.8" fill="#E39FA6" stroke="#4A3525" stroke-width="1.4"/>
            `
          },
          {
            id: "out-oversize-hoodie-bunny",
            name: "Hoodie Tai Thỏ Rũ Mềm & Váy Xếp",
            style: "Cozy Streetwear",
            price: 215000,
            back: `
              <!-- Hai tai thỏ bông rũ mềm phía sau vai (xòe nhẹ ra ngoài để lộ rõ cả khi để tóc ngang vai) -->
              <path d="M84 146 C69 144, 53 156, 51 174 C50 183, 56 189, 64 185 C71 181, 78 170, 86 156 Z" fill="#FBE5DC" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M74 154 C64 158, 57 169, 58 178 C60.5 180.5, 65.5 177, 71 167 Z" fill="#F4C3CC" opacity="0.88"/>
              <path d="M136 146 C151 144, 167 156, 169 174 C170 183, 164 189, 156 185 C149 181, 142 170, 134 156 Z" fill="#FBE5DC" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M146 154 C156 158, 163 169, 162 178 C159.5 180.5, 154.5 177, 149 167 Z" fill="#F4C3CC" opacity="0.88"/>
              <!-- Nếp mũ hoodie cuộn mềm sau gáy -->
              <path d="M84 146 C96 141, 124 141, 136 146 C138 152, 134 157, 126 159 H94 C86 157, 82 152, 84 146 Z" fill="#F2D4C8" stroke="#4A3525" stroke-width="1.9"/>
            `,
            svg: `
              <!-- Chân váy xếp ly nâu ca-cao ló mềm dưới gấu hoodie -->
              <path d="M84 195 C96 193, 124 193, 136 195 C140 203, 144 211, 142 217 C134 221, 125 218, 118 220 C112 222, 108 222, 102 220 C95 218, 86 221, 78 217 C76 211, 80 203, 84 195 Z" fill="#B99D8C" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M92 197 L89 218 M104 197 L103 220 M116 197 L117 220 M128 197 L131 218" stroke="#8F7362" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <path d="M81 211 C96 214, 124 214, 139 211" stroke="#E8D8CC" stroke-width="1.05" stroke-dasharray="3 2.5" opacity="0.7" fill="none"/>
              <!-- Tay áo hoodie oversize rũ phồng có nếp dúm cổ tay -->
              <g class="bm-arm-left">
                <path d="M86 148 C72 153, 62.5 168, 62.5 184 C62.5 191, 69 196.5, 78 195 C85 193.5, 89 186, 91 176 L94 157 Z" fill="#FBE5DC" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M68 172 C74 176, 82 175.5, 87 172 M66 182 C72 186, 80 186, 85 182.5" stroke="#DFBCAE" stroke-width="1.35" stroke-linecap="round" fill="none"/>
                <path d="M65 187 C71 190.5, 79 190.5, 84 187.5 L82 194 C76 196.5, 69 195.5, 65.5 191.5 Z" fill="#F2D4C8" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M70 189 V194 M75 190 V195 M80 189.5 V194" stroke="#D2ACA0" stroke-width="1.0" stroke-linecap="round"/>
              </g>
              <g class="bm-arm-right">
                <path d="M134 148 C148 153, 157.5 168, 157.5 184 C157.5 191, 151 196.5, 142 195 C135 193.5, 131 186, 129 176 L126 157 Z" fill="#FBE5DC" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M152 172 C146 176, 138 175.5, 133 172 M154 182 C148 186, 140 186, 135 182.5" stroke="#DFBCAE" stroke-width="1.35" stroke-linecap="round" fill="none"/>
                <path d="M155 187 C149 190.5, 141 190.5, 136 187.5 L138 194 C144 196.5, 151 195.5, 154.5 191.5 Z" fill="#F2D4C8" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M150 189 V194 M145 190 V195 M140 189.5 V194" stroke="#D2ACA0" stroke-width="1.0" stroke-linecap="round"/>
              </g>
              <!-- Thân áo hoodie oversize bo gấu phồng ấm áp -->
              <path d="M84 148 C95 143, 125 143, 136 148 C141 163, 143.5 181, 141 196 C131 202, 89 202, 79 196 C76.5 181, 79 163, 84 148 Z" fill="#FBE5DC" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <!-- Gấu áo bo chun mềm có nếp rũ phía trên -->
              <path d="M80 192 C94 196.5, 126 196.5, 140 192 L139 198.5 C126 203, 94 203, 81 198.5 Z" fill="#F2D4C8" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M90 195 V200 M100 196 V201 M110 196.5 V201.5 M120 196 V201 M130 195 V200" stroke="#D4AEA1" stroke-width="1.05" stroke-linecap="round" opacity="0.75"/>
              <path d="M84 188 C95 191.5, 125 191.5, 136 188" stroke="#E3C1B4" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              <!-- Túi kangaroo cong mềm có bóng nếp vải -->
              <path d="M95 175 C103 173.5, 117 173.5, 125 175 C128 180, 130 185, 129 190 C120 193, 100 193, 91 190 C90 185, 92 180, 95 175 Z" fill="#F5D9CD" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M93 181 C95 183, 96 186, 95 189 M127 181 C125 183, 124 186, 125 189" stroke="#D3AEA0" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <!-- Nếp cổ mũ rũ phía trước & dây rút bông lắc lư mềm mại -->
              <path d="M91 146 C96 154, 104 157, 110 157 C116 157, 124 154, 129 146" fill="#F3D6CA" stroke="#4A3525" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M104 155 C102 162, 100 168, 101.5 174 M116 155 C118.5 161, 121 167, 119 175" stroke="#FFFDF9" stroke-width="2.2" stroke-linecap="round" fill="none"/>
              <path d="M104 155 C102 162, 100 168, 101.5 174 M116 155 C118.5 161, 121 167, 119 175" stroke="#C5A294" stroke-width="0.9" stroke-linecap="round" fill="none"/>
              <circle cx="101.5" cy="175" r="3.1" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.35"/>
              <circle cx="119" cy="176" r="3.1" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.35"/>
              <!-- Chấm sáng nhấn mịn cho chất vải nỉ -->
              <path d="M88 159 C87 166, 86.5 172, 87 178" stroke="#FFF9F5" stroke-width="1.6" stroke-linecap="round" opacity="0.65" fill="none"/>
            `
          },
          {
            id: "out-parisian-muse",
            name: "Sơ Mi Lụa Cổ Nơ & Váy Midi Caro",
            style: "Nàng thơ Paris",
            price: 275000,
            back: `
              <!-- Mặt sau váy midi tạo chiều sâu khi gấu váy uốn lượn -->
              <path d="M80 188 C74 206, 70 222, 72 232 C85 239, 135 239, 148 232 C150 222, 146 206, 140 188 Z" fill="#B58E6B" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
            `,
            svg: `
              <!-- Tay áo sơ mi lụa bồng mềm bo cổ tay thanh lịch -->
              <g class="bm-arm-left">
                <path d="M87 148 C75 154, 65 168, 65.5 182 C66.5 187, 72 190, 77 189 L76 193 C80 194.5, 85 193, 86.5 189 C89 182, 90.5 171, 94 157 Z" fill="#FFFBF2" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M70 175 C75 178.5, 82 178.5, 86.5 175 M70 185 C75 187.5, 81 187.5, 85.5 185" stroke="#E2D3BC" stroke-width="1.25" stroke-linecap="round" fill="none"/>
                <path d="M71 163 C69 169, 69 175, 71 180" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.7" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C145 154, 155 168, 154.5 182 C153.5 187, 148 190, 143 189 L144 193 C140 194.5, 135 193, 133.5 189 C131 182, 129.5 171, 126 157 Z" fill="#FFFBF2" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M150 175 C145 178.5, 138 178.5, 133.5 175 M150 185 C145 187.5, 139 187.5, 134.5 185" stroke="#E2D3BC" stroke-width="1.25" stroke-linecap="round" fill="none"/>
                <path d="M149 163 C151 169, 151 175, 149 180" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.7" fill="none"/>
              </g>
              <!-- Chân váy midi cạp cao caro cổ điển rũ lượn sóng mềm -->
              <path d="M89 179 C99 177, 121 177, 131 179 C140 196, 149 214, 151 229 C143 235, 134 230, 126 234 C118 237, 111 232, 103 235 C95 237, 87 231, 79 234 C73 235, 69 232, 69 228 C71 214, 80 196, 89 179 Z" fill="#D9B694" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <!-- Nếp bóng vải mềm & kẻ caro vintage uốn cong theo chuyển động váy -->
              <path d="M93 183 C88 199, 83 216, 80 232 C84 231, 89 231, 93 233 C95 217, 98 200, 100 183 Z" fill="#BC9673" opacity="0.45"/>
              <path d="M123 183 C127 199, 132 216, 136 232 C140 231, 144 232, 147 230 C142 214, 134 197, 128 183 Z" fill="#BC9673" opacity="0.42"/>
              <path d="M82 197 C98 201, 122 201, 138 197 M76 213 C96 218, 124 218, 144 213 M72 225 C94 230, 126 230, 148 225" stroke="#9F7858" stroke-width="1.05" stroke-linecap="round" opacity="0.52" fill="none"/>
              <path d="M80 202 C97 206, 123 206, 140 202 M74 218 C95 223, 125 223, 146 218" stroke="#FAF0DE" stroke-width="0.95" stroke-linecap="round" opacity="0.58" fill="none"/>
              <path d="M96 183 C92 200, 88 216, 86 232 M109 183 C108 200, 107 216, 106 234 M122 183 C125 200, 129 216, 133 232" stroke="#9A7253" stroke-width="1.15" stroke-linecap="round" opacity="0.58" fill="none"/>
              <path d="M103 183 C101 200, 99 216, 98 233 M116 183 C118 200, 121 216, 124 233" stroke="#FAF0DE" stroke-width="0.9" stroke-linecap="round" opacity="0.5" fill="none"/>
              <!-- Thân áo sơ mi lụa kem mềm sơ-vin gọn gàng -->
              <path d="M88 148 C98 143.5, 122 143.5, 132 148 C133 159, 132 170, 130.5 180 C120 183, 100 183, 89.5 180 C88 170, 87 159, 88 148 Z" fill="#FFFBF2" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M95 155 C94 164, 94.5 172, 96 179 M125 155 C126 164, 125.5 172, 124 179" stroke="#E5D7C0" stroke-width="1.15" stroke-linecap="round" fill="none"/>
              <!-- Thắt lưng da mảnh & khóa vàng cổ điển -->
              <path d="M88.5 178 C100 181.5, 120 181.5, 131.5 178 L131 183.5 C120 186.5, 100 186.5, 89 183.5 Z" fill="#7E5A43" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <ellipse cx="110" cy="182" rx="4.2" ry="3.2" fill="#E8CA82" stroke="#4A3525" stroke-width="1.25"/>
              <ellipse cx="110" cy="182" rx="1.6" ry="1.2" fill="#7E5A43"/>
              <!-- Cổ nơ lụa Lavallière nâu sữa thướt tha -->
              <path d="M97 146 C103 152, 117 152, 123 146 L121 153 C115 156, 105 156, 99 153 Z" fill="#A67E68" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M108 153 C103 160, 101 168, 103 176 C105.5 177, 108 175.5, 108.5 171 C109 165, 109.5 159, 110 154 Z" fill="#B58E78" stroke="#4A3525" stroke-width="1.35" stroke-linejoin="round"/>
              <path d="M111.5 153 C115.5 160, 118 168, 116.5 177 C114 178, 111.5 176.5, 111 171.5 C110.5 165, 110.5 159, 110 154 Z" fill="#B58E78" stroke="#4A3525" stroke-width="1.35" stroke-linejoin="round"/>
              <path d="M108.5 153 C102 149.5, 96.5 153.5, 99.5 158 C102 160.5, 107 158, 109.5 155 Z" fill="#C49D87" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <path d="M111.5 153 C118 149.5, 123.5 153.5, 120.5 158 C118 160.5, 113 158, 110.5 155 Z" fill="#C49D87" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <circle cx="110" cy="154" r="2.7" fill="#A67E68" stroke="#4A3525" stroke-width="1.25"/>
            `
          },
          {
            id: "out-boho-lace-shawl",
            name: "Đầm Maxi Boho & Khăn Choàng Tua Rua",
            style: "Bohemian tự do",
            price: 330000,
            back: `
              <!-- Vạt sau đầm maxi bay nhẹ & viền khăn choàng sau vai -->
              <path d="M77 195 C68 214, 64 232, 67 244 C82 251, 138 251, 153 244 C156 232, 152 214, 143 195 Z" fill="#C4836D" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
            `,
            svg: `
              <!-- Tay áo rũ mềm phong cách du mục phủ khăn ren nhẹ -->
              <g class="bm-arm-left">
                <path d="M87 149 C76 155, 68.5 168, 69 180 C72 184, 80 184.5, 86 180 C89 174, 91 165, 93 156 Z" fill="#FDF6E7" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M86 148 C75 152, 67 161, 65 171 C70 174, 79 173, 88 167 L92 154 Z" fill="#FFFDF7" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <path d="M68 172 C66.5 176, 65.5 178.5, 65 181 M74 173 C73 177, 72.5 179.5, 72.5 182 M80 171.5 C79.5 175.5, 79.5 178, 80 180.5" stroke="#D7BE9F" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 149 C144 155, 151.5 168, 151 180 C148 184, 140 184.5, 134 180 C131 174, 129 165, 127 156 Z" fill="#FDF6E7" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M134 148 C145 152, 153 161, 155 171 C150 174, 141 173, 132 167 L128 154 Z" fill="#FFFDF7" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <path d="M152 172 C153.5 176, 154.5 178.5, 155 181 M146 173 C147 177, 147.5 179.5, 147.5 182 M140 171.5 C140.5 175.5, 140.5 178, 140 180.5" stroke="#D7BE9F" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              </g>
              <!-- Tầng 3 (chân váy maxi đất nung dịu bay bổng) -->
              <path d="M77 212 C94 216, 126 216, 143 212 C149 224, 154 235, 154 242 C146 248, 136 243, 128 246 C119 249, 111 244, 102 246.5 C93 248, 84 243, 76 246 C70 247, 66 244, 66 240 C67 233, 71 223, 77 212 Z" fill="#D89982" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M84 218 C81 228, 79 237, 78 244 M104 219 C103 229, 102 238, 102 245 M123 219 C125 229, 127 238, 129 245 M139 218 C142 227, 145 235, 147 242" stroke="#B77862" stroke-width="1.25" stroke-linecap="round" opacity="0.7" fill="none"/>
              <!-- Tầng 2 (mơ sữa pastel gợn sóng phủ nhẹ trên tầng 3) -->
              <path d="M84 191 C98 194, 122 194, 136 191 C141 200, 146 210, 146 217 C137 222, 128 218, 119 221 C111 223, 103 219, 95 221.5 C87 223, 80 219, 74 217 C74 210, 79 200, 84 191 Z" fill="#F0C6AE" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M77 215 Q86 219 95 216 Q105 220 115 216 Q125 220 135 216 Q141 218 144 215" stroke="#FFFDF7" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M93 196 C91 204, 89 212, 88 219 M113 197 C113 205, 113 213, 113 220 M130 196 C132 204, 135 211, 137 218" stroke="#D5A68C" stroke-width="1.2" stroke-linecap="round" opacity="0.7" fill="none"/>
              <!-- Tầng 1 & thân áo vani nhẹ nhàng -->
              <path d="M89 150 C98 146, 122 146, 131 150 C133 163, 134 176, 137 194 C126 198.5, 94 198.5, 83 194 C86 176, 87 163, 89 150 Z" fill="#FDF6E7" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <!-- Dây thắt eo tết dây thừng mềm buông lệch duyên dáng -->
              <path d="M86.5 181 C100 185, 120 185, 133.5 181" stroke="#C5826B" stroke-width="2.8" stroke-linecap="round" fill="none"/>
              <path d="M87 181 C100 185, 120 185, 133 181" stroke="#9BB693" stroke-width="1.35" stroke-dasharray="3 3" stroke-linecap="round" fill="none"/>
              <path d="M117 184 C119 191, 120 197, 118.5 203 M120 184 C123 190, 125 196, 124.5 201" stroke="#C5826B" stroke-width="1.55" stroke-linecap="round" fill="none"/>
              <circle cx="118.5" cy="203.5" r="2.0" fill="#9BB693" stroke="#4A3525" stroke-width="0.9"/>
              <circle cx="124.5" cy="201.5" r="2.0" fill="#E8C684" stroke="#4A3525" stroke-width="0.9"/>
              <!-- Khăn choàng ren móc kem phủ chéo bất đối xứng & tua rua bay nhẹ -->
              <path d="M86 148 C96 144, 124 144, 134 148 C137 156, 133 165, 126 171 C119 176, 114 178, 108 177 C100 175, 91 168, 86 161 C84 157, 84.5 152, 86 148 Z" fill="#FFFDF7" stroke="#4A3525" stroke-width="1.85" stroke-linejoin="round"/>
              <path d="M92 154 Q101 161 110 156 Q119 161 128 154 M96 162 Q104 168 111 164 Q118 168 125 162" stroke="#E0CBB2" stroke-width="1.15" stroke-linecap="round" fill="none"/>
              <!-- Tua rua mềm uốn cong từng sợi không bị thẳng cứng -->
              <path d="M89 164 C87.5 168, 87 171, 88 174 M95 169 C94 173, 93.5 176.5, 94.5 179.5 M101 174 C100.5 178, 100.5 181.5, 101.5 184.5 M108 177 C108 181.5, 108.5 185, 109.5 187.5 M115 176 C116 180, 116.5 183.5, 116 186.5 M122 173 C123.5 177, 124 180, 123.5 183 M128 168 C130 172, 130.5 175, 130 178" stroke="#D5BC9F" stroke-width="1.4" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "out-pastel-sporty",
            name: "Áo Khoác Bomber Pastel & Váy Tennis",
            style: "Sporty Chic năng động",
            price: 360000,
            back: `
              <!-- Mặt trong tùng váy tennis tạo cảm giác tung bay năng động -->
              <path d="M84 188 C78 200, 74 210, 76 216 C90 221, 130 221, 144 216 C146 210, 142 200, 136 188 Z" fill="#D2DDEA" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
            `,
            svg: `
              <!-- Tay áo bomber raglan màu kem có nếp phồng khuỷu tay & bo cổ sọc xanh -->
              <g class="bm-arm-left">
                <path d="M87 148 C75 153, 66 168, 65.5 184 C65.5 190.5, 72 195, 80 193.5 C86 192, 89 184, 90.5 175 L94 157 Z" fill="#FFFBF2" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M71 171 C76 174, 83 173.5, 87.5 170 M69 180 C74 183, 81 183, 86 180" stroke="#DFD4C0" stroke-width="1.25" stroke-linecap="round" fill="none"/>
                <path d="M66 185 C72 188.5, 79 188.5, 85 185.5 L83.5 192.5 C77 195, 70 194, 66.5 190 Z" fill="#B8D6EA" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M67.5 189 C73 191.5, 79 191.5, 84 189" stroke="#FFFDF9" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C145 153, 154 168, 154.5 184 C154.5 190.5, 148 195, 140 193.5 C134 192, 131 184, 129.5 175 L126 157 Z" fill="#FFFBF2" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M149 171 C144 174, 137 173.5, 132.5 170 M151 180 C146 183, 139 183, 134 180" stroke="#DFD4C0" stroke-width="1.25" stroke-linecap="round" fill="none"/>
                <path d="M154 185 C148 188.5, 141 188.5, 135 185.5 L136.5 192.5 C143 195, 150 194, 153.5 190 Z" fill="#B8D6EA" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M152.5 189 C147 191.5, 141 191.5, 136 189" stroke="#FFFDF9" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              </g>
              <!-- Váy tennis trắng xòe nhún lượn sóng mềm năng động -->
              <path d="M87 183 C98 181, 122 181, 133 183 C140 195, 148 207, 147 215 C140 219.5, 132 215.5, 125 218.5 C118 221, 112 217, 105 219.5 C98 221, 91 216.5, 84 218.5 C78 219.5, 73 216.5, 73 213.5 C74 205, 80 194, 87 183 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M93 186 C90 197, 87 207, 85 217 L90 217 C92 207, 94 197, 97 186 Z" fill="#DCE5F0" opacity="0.72"/>
              <path d="M108 186 C107 197, 106 208, 106 218 L111 217.5 C111 207, 111 197, 112 186 Z" fill="#DCE5F0" opacity="0.65"/>
              <path d="M123 186 C125 197, 128 207, 131 217 L136 216.5 C133 206, 129 196, 126 186 Z" fill="#DCE5F0" opacity="0.7"/>
              <path d="M96 186 C93 197, 90 207, 88 217 M108 186 C107 197, 107 208, 107 218 M120 186 C122 197, 124 207, 127 217 M130 186 C133 196, 137 206, 140 215" stroke="#B7C6D8" stroke-width="1.15" stroke-linecap="round" fill="none"/>
              <!-- Đường sọc xanh trời chạy uyển chuyển theo gấu váy tennis -->
              <path d="M75 211 C82 214, 88 212, 95 214.5 C103 216, 110 213.5, 117 215 C124 216, 132 213, 145 211.5" stroke="#9DC4DF" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <!-- Áo thun vàng bơ dịu mặc trong -->
              <path d="M95 148 C102 151, 118 151, 125 148 L127 185 C118 187.5, 102 187.5, 93 185 Z" fill="#FCF0BA" stroke="#4A3525" stroke-width="1.7" stroke-linejoin="round"/>
              <!-- Hình trái tim nhỏ thêu giữa ngực áo thun -->
              <path d="M110 165 C108.5 162.5, 105.5 163.5, 106 166 C106.5 168, 110 170.5, 110 170.5 C110 170.5, 113.5 168, 114 166 C114.5 163.5, 111.5 162.5, 110 165 Z" fill="#ECA6A0" stroke="#4A3525" stroke-width="0.95" stroke-linejoin="round"/>
              <!-- Hai vạt áo khoác bomber xanh trời mở nhẹ tự nhiên -->
              <path d="M85 148 C91 144.5, 97 145, 100 148 C99.5 161, 100.5 175, 103 187 C95 189.5, 86 188.5, 81 184.5 C80 172, 81.5 159, 85 148 Z" fill="#B8D6EA" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M135 148 C129 144.5, 123 145, 120 148 C120.5 161, 119.5 175, 117 187 C125 189.5, 134 188.5, 139 184.5 C140 172, 138.5 159, 135 148 Z" fill="#B8D6EA" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <!-- Bo gấu áo khoác kẻ sọc & túi chéo mềm -->
              <path d="M81 182 C87 185, 95 185.5, 102.5 184 L103 188 C95 190, 86.5 189, 81.5 185.5 Z" fill="#FFFBF2" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <path d="M139 182 C133 185, 125 185.5, 117.5 184 L117 188 C125 190, 133.5 189, 138.5 185.5 Z" fill="#FFFBF2" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <path d="M86 172 L94 176 M134 172 L126 176" stroke="#8EB3CE" stroke-width="1.6" stroke-linecap="round"/>
              <circle cx="98" cy="158" r="1.5" fill="#FFFDF9" stroke="#7A9EB8" stroke-width="0.8"/>
              <circle cx="99" cy="169" r="1.5" fill="#FFFDF9" stroke="#7A9EB8" stroke-width="0.8"/>
              <circle cx="122" cy="158" r="1.5" fill="#FFFDF9" stroke="#7A9EB8" stroke-width="0.8"/>
              <circle cx="121" cy="169" r="1.5" fill="#FFFDF9" stroke="#7A9EB8" stroke-width="0.8"/>
              <!-- Cổ bo bomber mềm ôm gáy -->
              <path d="M94 146 C97 148.5, 100 149.5, 102 150 M126 146 C123 148.5, 120 149.5, 118 150" stroke="#ECA6A0" stroke-width="1.8" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "out-dark-academia-cape",
            name: "Áo Choàng Vai & Váy Yếm Nâu Trầm",
            style: "Vintage Academia",
            tier: "rare",
            price: 580000,
            back: `
              <!-- Mặt sau áo choàng len mềm & mặt sau tùng váy xếp ly nâu -->
              <path d="M84 148 C72 153, 66 166, 68 178 C84 184, 136 184, 152 178 C154 166, 148 153, 136 148 Z" fill="#735746" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M83 190 C77 205, 73 218, 75 226 C88 232, 132 232, 145 226 C147 218, 143 205, 137 190 Z" fill="#8C6A4F" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
            `,
            svg: `
              <!-- Tay áo sơ mi kem có cổ tay bèo ren rũ mềm dưới áo choàng -->
              <g class="bm-arm-left">
                <path d="M87 152 C77 159, 69 172, 68 186 C69 191, 75 194, 82 192 C86.5 190, 89 183, 90.5 174 L93 158 Z" fill="#FDF6E9" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M67 185 C72 188, 79 188, 84 185 C85 189.5, 83 193, 79 194 C75 195, 71 193.5, 67.5 192 C66 190, 66 187.5, 67 185 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.55" stroke-linejoin="round"/>
                <path d="M71 187.5 V192.5 M76 188.5 V193.5 M80.5 188 V192.5" stroke="#DECDB5" stroke-width="1.1" stroke-linecap="round"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 152 C143 159, 151 172, 152 186 C151 191, 145 194, 138 192 C133.5 190, 131 183, 129.5 174 L127 158 Z" fill="#FDF6E9" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M153 185 C148 188, 141 188, 136 185 C135 189.5, 137 193, 141 194 C145 195, 149 193.5, 152.5 192 C154 190, 154 187.5, 153 185 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.55" stroke-linejoin="round"/>
                <path d="M149 187.5 V192.5 M144 188.5 V193.5 M139.5 188 V192.5" stroke="#DECDB5" stroke-width="1.1" stroke-linecap="round"/>
              </g>
              <!-- Váy yếm nâu hạt dẻ xếp ly rũ mềm cổ điển -->
              <path d="M88 175 C98 173, 122 173, 132 175 C139 191, 147 210, 147 224 C139 229.5, 131 225, 123 228 C115 230.5, 108 226.5, 101 228.5 C93 230, 85 225.5, 78 228 C74 228.5, 72 225.5, 73 222 C74 209, 81 191, 88 175 Z" fill="#B89172" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M93 184 C89 198, 86 212, 84 226 L90 226 C92 212, 95 198, 98 184 Z" fill="#987255" opacity="0.48"/>
              <path d="M122 184 C125 198, 128 212, 131 226 L137 225 C134 211, 130 197, 126 184 Z" fill="#987255" opacity="0.45"/>
              <path d="M98 184 C96 199, 94 213, 93 227 M110 184 V228 M122 184 C124 199, 126 213, 127 227" stroke="#856146" stroke-width="1.2" stroke-linecap="round" fill="none"/>
              <!-- Đường eo cong mềm & đôi khuy đồng cổ điển -->
              <path d="M88 181 C100 185, 120 185, 132 181" stroke="#7E5B42" stroke-width="1.65" stroke-linecap="round" fill="none"/>
              <path d="M77 219 C96 224, 124 224, 143 219" stroke="#E5C787" stroke-width="1.2" stroke-dasharray="3.5 2.5" stroke-linecap="round" opacity="0.72" fill="none"/>
              <circle cx="101" cy="187" r="2.0" fill="#E6C57C" stroke="#4A3525" stroke-width="0.95"/>
              <circle cx="119" cy="187" r="2.0" fill="#E6C57C" stroke="#4A3525" stroke-width="0.95"/>
              <!-- Sơ mi kem lộ nhẹ giữa ngực dưới áo choàng -->
              <path d="M98 151 H122 L123 177 C115 179.5, 105 179.5, 97 177 Z" fill="#FDF6E9" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <!-- Áo choàng len ngắn rũ sóng hai bên vai cực mềm mại -->
              <path d="M88 147 C75 151, 66.5 162, 66 174 C72 178.5, 81 177.5, 89 175 C97 172, 105 166, 110 156 C105 151, 96 146, 88 147 Z" fill="#8F6F5B" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M132 147 C145 151, 153.5 162, 154 174 C148 178.5, 139 177.5, 131 175 C123 172, 115 166, 110 156 C115 151, 124 146, 132 147 Z" fill="#8F6F5B" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Nếp rũ áo choàng & cổ áo tròn cổ điển -->
              <path d="M83 156 C78 163, 75 170, 74 176 M94 157 C91 164, 88 170, 86 175 M137 156 C142 163, 145 170, 146 176 M126 157 C129 164, 132 170, 134 175" stroke="#6E5140" stroke-width="1.25" stroke-linecap="round" opacity="0.65" fill="none"/>
              <path d="M96 146 C102 153, 118 153, 124 146 C121 151, 115 154, 110 155 C105 154, 99 151, 96 146 Z" fill="#7D5E4C" stroke="#4A3525" stroke-width="1.55" stroke-linejoin="round"/>
              <!-- Ruy băng nhung đỏ rượu & khóa gài ánh vàng cổ điển -->
              <path d="M108.5 157 C104.5 164, 102.5 172, 103.5 180 M111.5 157 C115.5 164, 118 172, 117 181" stroke="#B36B74" stroke-width="2.1" stroke-linecap="round" fill="none"/>
              <path d="M105.5 155.5 C107.5 153.5, 112.5 153.5, 114.5 155.5 C112.5 157.8, 107.5 157.8, 105.5 155.5 Z" fill="#E6C57C" stroke="#4A3525" stroke-width="1.2" stroke-linejoin="round"/>
              <circle cx="110" cy="155.6" r="1.45" fill="#B36B74"/>
            `
          },
          {
            id: "out-hanbok-peach",
            name: "Hanbok Đào Sữa Thướt Tha",
            style: "Truyền thống Hàn Quốc",
            tier: "rare",
            price: 840000,
            back: `
              <!-- Lớp váy Chima bồng bềnh sau lưng & viền tùng lót trắng mịn -->
              <path d="M81 174 C67 195, 59 221, 61 241 C77 251, 143 251, 159 241 C161 221, 153 195, 139 174 Z" fill="#B4CCB9" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M64 239 C82 248, 138 248, 156 239 C155 245, 140 250, 110 250 C80 250, 65 245, 64 239 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
            `,
            svg: `
              <!-- Tay áo Jeogori cong võng Baerae mềm mại đặc trưng Hàn Quốc -->
              <g class="bm-arm-left">
                <path d="M88 148 C75 153, 65 167, 65 182 C69 187.5, 79 187.5, 86 181 C91 176, 93 167, 94 157 Z" fill="#FAD9CE" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M65 178 C71 182, 78 182, 84 178 L82.5 185 C76 188, 69 187.5, 65.5 183 Z" fill="#D98996" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M72 169 C77 172, 83 171, 88 167" stroke="#E2B2A4" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M132 148 C145 153, 155 167, 155 182 C151 187.5, 141 187.5, 134 181 C129 176, 127 167, 126 157 Z" fill="#FAD9CE" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M155 178 C149 182, 142 182, 136 178 L137.5 185 C144 188, 151 187.5, 154.5 183 Z" fill="#D98996" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M148 169 C143 172, 137 171, 132 167" stroke="#E2B2A4" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              </g>
              <!-- Váy Chima bồng mây xanh ngọc sương với các nếp rũ lụa mềm -->
              <path d="M88 166 C98 163, 122 163, 132 166 C146 187, 158 214, 158 238 C147 245.5, 136 240.5, 126 244 C116 247, 107 242.5, 97 244.5 C87 246.5, 76 241.5, 66 243 C63 242, 61 239.5, 62 236 C63 213, 74 187, 88 166 Z" fill="#D9E8DE" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <!-- Các nếp đổ bóng rũ mềm từ chân ngực xuống tùng váy -->
              <path d="M90 171 C82 193, 75 217, 73 241 C77 240.5, 82 241.5, 86 243 C88 219, 93 194, 98 171 Z" fill="#B5CEBC" opacity="0.52"/>
              <path d="M111 171 C110 195, 109 219, 109 243 C113 243.5, 117 243, 121 243.5 C120 219, 119 195, 117 171 Z" fill="#B5CEBC" opacity="0.4"/>
              <path d="M128 171 C135 193, 142 216, 146 241 C150 240.5, 153 240, 156 238 C151 214, 141 190, 133 171 Z" fill="#B5CEBC" opacity="0.48"/>
              <path d="M96 174 C90 196, 86 218, 84 241 M107 174 C105 196, 103 219, 103 243 M122 174 C126 196, 131 218, 134 242 M136 176 C142 197, 147 217, 151 238" stroke="#9BBAA4" stroke-width="1.2" stroke-linecap="round" opacity="0.72" fill="none"/>
              <path d="M101 188 C98 205, 96 221, 95 234 M129 190 C133 206, 137 221, 140 233" stroke="#F6FCF8" stroke-width="1.75" stroke-linecap="round" opacity="0.72" fill="none"/>
              <!-- Hoa đào nhẹ & chấm nhũ vàng ở chân váy Chima -->
              <circle cx="81" cy="227" r="3.4" fill="#F2B4BD"/><circle cx="81" cy="227" r="1.25" fill="#FBE8A6"/>
              <circle cx="91" cy="233" r="2.2" fill="#FFFDF9" stroke="#E5A2AE" stroke-width="0.7"/>
              <circle cx="137" cy="225" r="3.6" fill="#F2B4BD"/><circle cx="137" cy="225" r="1.35" fill="#FFFDF9"/>
              <circle cx="146" cy="232" r="2.3" fill="#F7DC92"/>
              <circle cx="109" cy="234" r="2.5" fill="#F2B4BD"/><circle cx="109" cy="234" r="0.95" fill="#FFFDF9"/>
              <!-- Áo Jeogori ngắn màu đào sữa đường cắt cong thanh thoát -->
              <path d="M87 148 C97 143, 123 143, 133 148 C134 156, 134.5 163, 133 168 C124 171.5, 117 171.5, 110 170.5 C103 171.5, 96 171.5, 87 168 C85.5 163, 86 156, 87 148 Z" fill="#FAD9CE" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <!-- Cổ áo Dongjeong trắng thanh lịch -->
              <path d="M97 145 L112 162 L123 145 C119 144, 116 144, 114 146 L111 154 L104 146 C102 144, 99 144, 97 145 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              <!-- Dải nơ lụa Goreum hồng mận thả mềm uốn lượn dọc thân váy -->
              <path d="M114 163 C110 177, 108 194, 112 211 C114.5 212, 117 210, 117.5 206 C116 191, 116 176, 117.5 164 Z" fill="#D98996" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <path d="M117 163 C121 178, 126 196, 123.5 217 C126 218.5, 129 217, 129.5 213 C130 194, 124 177, 119.5 163 Z" fill="#E399A5" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <path d="M116.5 162 C123 157.5, 129.5 161, 127 166.5 C124.5 169.5, 119 167.5, 115.5 164.5 Z" fill="#E59FA9" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <ellipse cx="115.5" cy="163" rx="3.4" ry="2.7" fill="#D27F8D" stroke="#4A3525" stroke-width="1.35"/>
            `
          },
          {
            id: "out-cyber-y2k-pastel",
            name: "Áo Khoác Crop Bạc Hà & Váy Xếp Dây Đai",
            style: "Y2K Street Idol",
            tier: "rare",
            price: 960000,
            back: `
              <!-- Lớp voan trắng bồng & tà sau bất đối xứng của váy xếp Y2K -->
              <path d="M84 189 C78 202, 74 212, 76 219 C88 224, 131 224, 144 218 C146 210, 141 200, 136 189 Z" fill="#8C87B2" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M74 214 Q83 223 93 217 Q103 224 113 218 Q123 224 133 217 Q141 222 146 214 L142 200 H78 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
            `,
            svg: `
              <!-- Tay áo khoác crop bạc hà nhún mềm & ống tay len kẻ cổ tay -->
              <g class="bm-arm-left">
                <path d="M87 148 C75 153, 66 167, 65.5 182 C67 187, 75 189, 83 186 C87.5 182, 89.5 172, 93 157 Z" fill="#C4E8DC" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M70 165 C75 168, 82 167.5, 87 164 M68 174 C74 177, 81 176.5, 86 173" stroke="#92C4B4" stroke-width="1.3" stroke-linecap="round" fill="none"/>
                <path d="M66.5 183 C72 186, 79 186, 84 183.5 L82.5 193.5 C76.5 196, 70 195, 66.5 191 Z" fill="#B4B1D4" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M67.5 187.5 C73 190, 78.5 190, 83 187.5 M67.5 191 C73 193.5, 78.5 193.5, 82.5 191" stroke="#FFFDF9" stroke-width="1.1" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C145 153, 154 167, 154.5 182 C153 187, 145 189, 137 186 C132.5 182, 130.5 172, 127 157 Z" fill="#C4E8DC" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M150 165 C145 168, 138 167.5, 133 164 M152 174 C146 177, 139 176.5, 134 173" stroke="#92C4B4" stroke-width="1.3" stroke-linecap="round" fill="none"/>
                <path d="M153.5 183 C148 186, 141 186, 136 183.5 L137.5 193.5 C143.5 196, 150 195, 153.5 191 Z" fill="#B4B1D4" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M152.5 187.5 C147 190, 141.5 190, 137 187.5 M152.5 191 C147 193.5, 141.5 193.5, 137.5 191" stroke="#FFFDF9" stroke-width="1.1" stroke-linecap="round" fill="none"/>
              </g>
              <!-- Váy ngắn xếp tà chéo bất đối xứng màu tím sương -->
              <path d="M87 183 C98 181, 122 181, 133 183 C139 194, 145 205, 144 214 C135 218, 125 214, 117 217 C107 220, 96 216, 86 218 C80 218.5, 76 216, 75 212 C76 203, 81 193, 87 183 Z" fill="#B4B1D4" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <!-- Tà váy đắp chéo mềm có viền rũ -->
              <path d="M87 184 C98 186, 114 185, 125 183 C131 193, 136 203, 136 212 C125 214, 112 212, 102 208 C92 204, 83 200, 77 198 C80 193, 83 188, 87 184 Z" fill="#C4C1E2" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M96 208 L93 216 M112 211 L111 217 M128 212 L130 216" stroke="#8C87B2" stroke-width="1.2" stroke-linecap="round" fill="none"/>
              <!-- Dây đai chéo Y2K kèm khóa tim bạc & dây xích rũ nhẹ -->
              <path d="M86 184 C99 188, 118 190, 134 186 L135 191 C118 195, 99 193, 85 189 Z" fill="#6D6A87" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <path d="M100 189 C98.5 186.5, 95.5 187.5, 96 190 C96.5 192, 100 194, 100 194 C100 194, 103.5 192, 104 190 C104.5 187.5, 101.5 186.5, 100 189 Z" fill="#EEF3F8" stroke="#4A3525" stroke-width="1.15" stroke-linejoin="round"/>
              <path d="M115 192 C121 201, 129 201, 135 191" stroke="#E2E8F0" stroke-width="1.6" stroke-dasharray="2.2 2.2" stroke-linecap="round" fill="none"/>
              <path d="M98 194 C96 199, 95 204, 96.5 208" stroke="#F2B4C2" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <!-- Áo hai dây ren kem bên trong -->
              <path d="M93 156 C100 154, 120 154, 127 156 L128 183 C118 185, 102 185, 92 183 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M94 157 Q99 154.5 104 157 Q110 154.5 116 157 Q121 154.5 126 157" stroke="#E5D5DF" stroke-width="1.25" fill="none"/>
              <path d="M109.5 160 C106 157.5, 103.5 160, 106 162.5 C107.5 163.5, 109.5 162, 110 161 C110.5 162, 112.5 163.5, 114 162.5 C116.5 160, 114 157.5, 110.5 160 Z" fill="#F2B4C2" stroke="#4A3525" stroke-width="0.95"/>
              <!-- Áo khoác crop bạc hà cổ bẻ mềm năng động -->
              <path d="M85 147 C95 143, 101 144, 103 148 L104 169 C96 171, 88 170, 83 166.5 C82.5 159, 83.5 152, 85 147 Z" fill="#C4E8DC" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M135 147 C125 143, 119 144, 117 148 L116 169 C124 171, 132 170, 137 166.5 C137.5 159, 136.5 152, 135 147 Z" fill="#C4E8DC" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M88 147 C94 152, 101 154, 104 152 M132 147 C126 152, 119 154, 116 152" stroke="#85B8A8" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              <circle cx="101.5" cy="165" r="1.9" fill="#EEF4F8" stroke="#4A3525" stroke-width="0.9"/>
            `
          },
          {
            id: "out-forest-elf-gown",
            name: "Váy Tiên Rừng Lá Sương Mai",
            style: "Cổ tích thần tiên",
            tier: "legend",
            price: 1850000,
            back: `
              <!-- Dải ruy băng dây leo sương bay bổng trong gió sau lưng -->
              <path d="M77 154 C54 148, 43 173, 52 201 C58 219, 53 236, 46 247" stroke="#CDE2D0" stroke-width="6.5" stroke-linecap="round" fill="none" opacity="0.88"/>
              <path d="M77 154 C54 148, 43 173, 52 201 C58 219, 53 236, 46 247" stroke="#84AA88" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M143 154 C166 148, 177 173, 168 201 C162 219, 167 236, 174 247" stroke="#CDE2D0" stroke-width="6.5" stroke-linecap="round" fill="none" opacity="0.88"/>
              <path d="M143 154 C166 148, 177 173, 168 201 C162 219, 167 236, 174 247" stroke="#84AA88" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <!-- Tùng voan mỏng ánh sương sau lưng bay nhẹ -->
              <path d="M79 175 C64 198, 56 226, 61 245 C78 254, 142 254, 159 245 C164 226, 156 198, 141 175 Z" fill="#DDECE0" opacity="0.82" stroke="#7A9E7E" stroke-width="1.75" stroke-linejoin="round"/>
            `,
            svg: `
              <!-- Tay áo cánh bướm voan lá mỏng rũ bay cực mềm -->
              <g class="bm-arm-left">
                <path d="M89 150 C76 149, 64 157, 63.5 170 C67 174.5, 73 173, 77 176 C83 175.5, 88 169, 91 160 Z" fill="#E3F2E5" fill-opacity="0.92" stroke="#4A3525" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M84 155 C77 159, 72 164, 68 170 M86 158 C81 163, 78 168, 76 173" stroke="#96BA99" stroke-width="1.15" stroke-linecap="round" opacity="0.8" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M131 150 C144 149, 156 157, 156.5 170 C153 174.5, 147 173, 143 176 C137 175.5, 132 169, 129 160 Z" fill="#E3F2E5" fill-opacity="0.92" stroke="#4A3525" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M136 155 C143 159, 148 164, 152 170 M134 158 C139 163, 142 168, 144 173" stroke="#96BA99" stroke-width="1.15" stroke-linecap="round" opacity="0.8" fill="none"/>
              </g>
              <!-- Váy maxi voan ánh trăng nhiều nếp rũ bồng bềnh -->
              <path d="M89 179 C100 177, 120 177, 131 179 C143 198, 154 221, 156 241 C146 248, 135 243, 125 246.5 C115 249.5, 106 245, 96 247 C86 249, 76 244, 67 245 C64 244, 63 241, 64 238 C66 219, 77 197, 89 179 Z" fill="#FDF8EB" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M93 187 C86 205, 81 224, 79 243 C84 243, 88 244, 92 245 C94 226, 98 206, 101 187 Z" fill="#E9DFC5" opacity="0.52"/>
              <path d="M122 187 C127 205, 133 224, 138 243 C142 243, 146 242, 150 241 C144 222, 135 203, 128 187 Z" fill="#E9DFC5" opacity="0.48"/>
              <path d="M104 192 C102 210, 101 227, 100 244 M117 192 C120 210, 123 227, 126 244" stroke="#D9CCA9" stroke-width="1.15" stroke-linecap="round" opacity="0.72" fill="none"/>
              <!-- Lớp váy cánh lá xanh xô đan chồng bay bổng theo gió -->
              <path d="M90 180 C82 192, 74 205, 70 219 C78 218, 86 213, 93 204 C92 214, 93 223, 99 229 C105 223, 109 214, 111 204 C114 215, 119 224, 126 229 C131 222, 131 212, 129 203 C136 212, 144 217, 151 218 C146 204, 138 191, 130 180 Z" fill="#A9C9A8" stroke="#4A3525" stroke-width="1.9" stroke-linejoin="round"/>
              <!-- Gân lá ánh vàng dịu & cánh lá phụ lớp trên -->
              <path d="M97 183 C95 198, 96 212, 99 225 M122 183 C124 198, 125 212, 125 225 M87 186 C82 197, 77 207, 73 216 M133 186 C138 197, 143 207, 147 215" stroke="#EBD28C" stroke-width="1.25" stroke-linecap="round" opacity="0.85" fill="none"/>
              <path d="M95 181 C100 192, 105 201, 110 207 C115 201, 120 192, 125 181 Z" fill="#C4DFC3" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <!-- Thân áo dáng cánh hoa lá tiên ôm nhẹ mềm mại -->
              <path d="M89 152 C95 148, 103 151, 110 156.5 C117 151, 125 148, 131 152 C132 162, 131.5 172, 130 180 C120 184, 100 184, 90 180 C88.5 172, 88 162, 89 152 Z" fill="#B5D3B4" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <!-- Đường viền lá vàng dịu & trâm ngọc sương mai -->
              <path d="M91 154 C97 151, 104 154, 110 159 C116 154, 123 151, 129 154" stroke="#F0D994" stroke-width="1.65" stroke-linecap="round" fill="none"/>
              <path d="M90 179 C100 184.5, 120 184.5, 130 179" stroke="#E7C97B" stroke-width="2.8" stroke-linecap="round" fill="none"/>
              <path d="M101 180 C104 176, 108 177, 110 180.5 C112 177, 116 176, 119 180 C116 183.5, 112 183, 110 180.5 C108 183, 104 183.5, 101 180 Z" fill="#89AE89" stroke="#4A3525" stroke-width="1.1" stroke-linejoin="round"/>
              <circle cx="110" cy="180.5" r="3.2" fill="#FFFDF9" stroke="#7A9E7E" stroke-width="1.25"/>
              <circle cx="110" cy="159.5" r="2.4" fill="#FFFDF9" stroke="#D9BA6C" stroke-width="1.05"/>
              <!-- Giọt sương ngọc & lấp lánh thần tiên trên tùng váy -->
              <path class="stk-twinkle t1" d="M88 232 L89.3 235 L92.3 235.5 L90 237.5 L90.5 240.5 L88 238.8 L85.5 240.5 L86 237.5 L83.7 235.5 L86.7 235 Z" fill="#FBE8A6"/>
              <path class="stk-twinkle t2" d="M136 230 L137.3 233 L140.3 233.5 L138 235.5 L138.5 238.5 L136 236.8 L133.5 238.5 L134 235.5 L131.7 233.5 L134.7 233 Z" fill="#FBE8A6"/>
              <circle cx="110" cy="236" r="2.0" fill="#FFFDF9" stroke="#C5D8C6" stroke-width="0.7"/>
              <circle cx="101" cy="214" r="1.5" fill="#FFFDF9"/><circle cx="122" cy="216" r="1.5" fill="#FFFDF9"/>
            `
          },
          {
            id: "out-jirai-corset-noir",
            name: "Đầm Corset Ren Đen Tầng",
            style: "Jirai Kei quyến rũ",
            tier: "legend",
            price: 3650000,
            back: `
              <!-- Lớp váy lót ren đen bồng nhẹ phía sau tạo chiều sâu 3D cho 3 tầng bèo -->
              <path d="M72 212 C69 218, 69 224, 73 227 C84 231, 97 229, 110 230 C123 229, 136 231, 147 227 C151 224, 151 218, 148 212 Z" fill="#272229" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M73 226 Q81 231 89 227 Q99 232 110 228 Q121 232 131 227 Q139 231 147 226" stroke="#D8CDD2" stroke-width="1.2" stroke-linecap="round" opacity="0.78" fill="none"/>
            `,
            svg: `
              <!-- Hai dây vai mảnh đen kèm nơ satin nhỏ cột trước vai -->
              <line x1="95.5" y1="144" x2="95.5" y2="154.5" stroke="#2D272E" stroke-width="2.3" stroke-linecap="round"/>
              <line x1="124.5" y1="144" x2="124.5" y2="154.5" stroke="#2D272E" stroke-width="2.3" stroke-linecap="round"/>

              <!-- Tầng 3 (tầng bèo đáy rộng nhất, viền ren gợn sóng sắc nét) -->
              <path d="M80 205 C96 207, 124 207, 140 205 C146 212, 151 218, 150 223 C143 227, 135 223, 127 225.5 C119 228, 112 224, 104 226 C96 228, 88 223.5, 80 225.5 C74 226.5, 69 224, 70 221 C71 216, 75 211, 80 205 Z" fill="#322C34" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M71 222 Q78 226 86 223 Q94 227 102 224 Q110 227 118 224 Q126 227 134 223 Q142 226 149 222" stroke="#CFC4C9" stroke-width="1.15" stroke-dasharray="2.4 1.8" stroke-linecap="round" opacity="0.72" fill="none"/>
              <path d="M86 210 L83 223 M101 211 L100 225 M119 211 L120 225 M134 210 L137 223" stroke="#1E1A20" stroke-width="1.25" stroke-linecap="round" fill="none"/>

              <!-- Tầng 2 (tầng bèo giữa xếp ly nhuyễn chồng lên tầng 3) -->
              <path d="M85 192 C98 194, 122 194, 135 192 C140 199, 145 206, 144 211 C136 215, 128 211, 120 213.5 C113 215.5, 107 215.5, 100 213.5 C92 211, 84 215, 76 211 C75 206, 80 199, 85 192 Z" fill="#3B343D" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M77 210 Q85 213.5 93 211 Q101 214.5 110 212 Q119 214.5 127 211 Q135 213.5 143 210" stroke="#DDD2D7" stroke-width="1.05" stroke-linecap="round" opacity="0.58" fill="none"/>
              <path d="M92 196 L89 210 M105 197 L104 212 M115 197 L116 212 M128 196 L131 210" stroke="#221D24" stroke-width="1.2" stroke-linecap="round" fill="none"/>

              <!-- Tầng 1 (bèo hông cúp nhẹ sát chân corset) -->
              <path d="M91 180 C100 182, 120 182, 129 180 C134 186, 138 192, 137 197 C129 201, 121 197.5, 114 199.5 C110 200.5, 106 199.5, 102 198.5 C95 197, 88 200.5, 83 197 C82 192, 86 186, 91 180 Z" fill="#433C46" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M97 184 L95 196 M110 185 V198 M123 184 L125 196" stroke="#252028" stroke-width="1.15" stroke-linecap="round" fill="none"/>

              <!-- Thân trên corset cúp eo đồng hồ cát có viền ren ngực & xương corset -->
              <path d="M91 154 C97 151.5, 104 153.5, 110 156.5 C116 153.5, 123 151.5, 129 154 C129.5 163.5, 128 173, 127.5 181.5 C118.5 185.5, 101.5 185.5, 92.5 181.5 C92 173, 90.5 163.5, 91 154 Z" fill="#39323B" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M99 156 C98.5 165, 99.5 174, 101 182 M121 156 C121.5 165, 120.5 174, 119 182" stroke="#5A515E" stroke-width="1.2" stroke-linecap="round" opacity="0.72" fill="none"/>
              <path d="M92 155 Q96 151.5 100 154.5 Q105 152 110 156 Q115 152 120 154.5 Q124 151.5 128 155" stroke="#DDD2D7" stroke-width="1.35" stroke-linecap="round" opacity="0.78" fill="none"/>
              <path d="M105.5 161 L114.5 165.5 M114.5 161 L105.5 165.5 M105.8 168 L114.2 172.5 M114.2 168 L105.8 172.5 M106.2 175 L113.8 179 M113.8 175 L106.2 179" stroke="#CBBEC4" stroke-width="1.15" stroke-linecap="round" opacity="0.85"/>
              <path d="M109.5 181.5 C106 179, 103.5 181.5, 106 183.8 C107.5 184.5, 109.5 183.2, 110 182.2 C110.5 183.2, 112.5 184.5, 114 183.8 C116.5 181.5, 114 179, 110.5 181.5 Z" fill="#5D4754" stroke="#241E25" stroke-width="0.95"/>

              <!-- Đôi nơ satin đen nhỏ thắt trên hai dây vai và hai bên hông váy -->
              <path d="M95.5 152.5 C92.5 150, 90.5 152.5, 93 154.2 C91.5 156.5, 91 158.5, 91.5 159.5 M95.5 152.5 C98.5 150, 100.5 152.5, 98 154.2 C99 156.5, 99.5 158.5, 99 159.5" stroke="#1F1A21" stroke-width="1.45" stroke-linecap="round" fill="#5A505E"/>
              <path d="M124.5 152.5 C121.5 150, 119.5 152.5, 122 154.2 C121 156.5, 120.5 158.5, 121 159.5 M124.5 152.5 C127.5 150, 129.5 152.5, 127 154.2 C128.5 156.5, 129 158.5, 128.5 159.5" stroke="#1F1A21" stroke-width="1.45" stroke-linecap="round" fill="#5A505E"/>
              <path d="M88.5 188 C85.5 185.5, 83.5 188, 86 189.8 C84.8 192.5, 84 195, 84.5 196.5 M88.5 188 C91.5 185.5, 93.5 188, 91 189.8" stroke="#CFC4C9" stroke-width="1.15" stroke-linecap="round" fill="#4D4450"/>
              <path d="M131.5 188 C128.5 185.5, 126.5 188, 129 189.8 M131.5 188 C134.5 185.5, 136.5 188, 134 189.8 C135.2 192.5, 136 195, 135.5 196.5" stroke="#CFC4C9" stroke-width="1.15" stroke-linecap="round" fill="#4D4450"/>
            `
          },
          {
            id: "out-burgundy-bardot-plaid",
            name: "Áo Trễ Vai Đỏ Rượu & Váy Caro Xích",
            style: "Coquette Gothic sang chảnh",
            tier: "rare",
            price: 2450000,
            back: `
              <!-- Mặt trong tùng váy caro tối màu tạo chiều sâu xếp ly -->
              <path d="M84 188 C78 201, 74 212, 76 219 C89 224, 131 224, 144 219 C146 212, 142 201, 136 188 Z" fill="#422B2B" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
            `,
            svg: `
              <!-- Tay áo trễ vai ôm bắp tay rồi loe chuông mềm mại -->
              <g class="bm-arm-left">
                <path d="M88 153 C78 156, 73 165, 72 175 C68 182, 61.5 188, 59.5 193 C64 196.5, 70 194.5, 75 196.5 C80 197, 84 194.5, 85 190 C86 182, 88 171, 91 159 Z" fill="#7C3442" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M74 176 C77 177.5, 81 177, 84 175 M67 192 C71 186, 75 181, 78 176 M75 195 C77 189, 79 183, 81 178" stroke="#57202C" stroke-width="1.25" stroke-linecap="round" opacity="0.72" fill="none"/>
                <path d="M80 155 C76 161, 74 167, 73 173" stroke="#A65564" stroke-width="1.35" stroke-linecap="round" opacity="0.58" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M132 153 C142 156, 147 165, 148 175 C152 182, 158.5 188, 160.5 193 C156 196.5, 150 194.5, 145 196.5 C140 197, 136 194.5, 135 190 C134 182, 132 171, 129 159 Z" fill="#7C3442" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M146 176 C143 177.5, 139 177, 136 175 M153 192 C149 186, 145 181, 142 176 M145 195 C143 189, 141 183, 139 178" stroke="#57202C" stroke-width="1.25" stroke-linecap="round" opacity="0.72" fill="none"/>
                <path d="M140 155 C144 161, 146 167, 147 173" stroke="#A65564" stroke-width="1.35" stroke-linecap="round" opacity="0.58" fill="none"/>
              </g>

              <!-- Chân váy xếp ly caro nâu đỏ -->
              <path d="M87 183 C98 181, 122 181, 133 183 C139 195, 146 208, 145 217 C137 221.5, 129 218, 121 220.5 C114 222.5, 106 222.5, 99 220.5 C91 218, 83 221.5, 75 217 C74 208, 81 195, 87 183 Z" fill="#5D3E3D" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M92 187 L87 218 L92 218 L96 187 Z M107 187 L106 220 L111 220 L111 187 Z M123 187 L127 218 L132 218 L127 187 Z" fill="#432A2A" opacity="0.55"/>
              <path d="M81 198 C97 201, 123 201, 139 198 M77 209 C96 213, 124 213, 143 209" stroke="#964956" stroke-width="1.3" opacity="0.75" fill="none"/>
              <path d="M80 202 C97 205, 123 205, 140 202 M76 213 C96 216.5, 124 216.5, 144 213" stroke="#D5B6A8" stroke-width="0.9" opacity="0.52" fill="none"/>
              <path d="M95 187 L91 218 M104 187 L102 220 M116 187 L118 220 M125 187 L129 218 M132 187 L138 217 M88 187 L82 217" stroke="#362020" stroke-width="1.15" stroke-linecap="round" fill="none"/>

              <!-- Thắt lưng da nâu đen khóa vuông bạc & dây xích đôi rũ lệch hông phải -->
              <path d="M86 182 C99 184.5, 121 184.5, 134 182 L134.5 188 C121 190.5, 99 190.5, 85.5 188 Z" fill="#382A2C" stroke="#23191B" stroke-width="1.5" stroke-linejoin="round"/>
              <rect x="104.5" y="181" width="11" height="8" rx="1.8" fill="none" stroke="#EAE4DE" stroke-width="1.9"/>
              <rect x="104.5" y="181" width="11" height="8" rx="1.8" fill="none" stroke="#4A3525" stroke-width="0.7"/>
              <line x1="109.5" y1="181.5" x2="109.5" y2="188.5" stroke="#EAE4DE" stroke-width="1.35"/>
              <path d="M117 188 C122 199, 131 200, 137 192" stroke="#E8E3DE" stroke-width="1.75" stroke-dasharray="2.1 1.9" stroke-linecap="round" fill="none"/>
              <path d="M119 188 C124 206, 134 209, 140 198" stroke="#D8D2CC" stroke-width="1.6" stroke-dasharray="2.1 1.9" stroke-linecap="round" fill="none"/>
              <circle cx="132" cy="206" r="1.9" fill="#FFFDF9" stroke="#4A3525" stroke-width="0.8"/>

              <!-- Dây vai mảnh đỏ rượu & thân áo trễ vai bèo nhún dáng ôm -->
              <line x1="95" y1="145" x2="95" y2="153" stroke="#6E2937" stroke-width="2.1" stroke-linecap="round"/>
              <line x1="125" y1="145" x2="125" y2="153" stroke="#6E2937" stroke-width="2.1" stroke-linecap="round"/>
              <path d="M87 152.5 C95 155, 103 156, 110 157.5 C117 156, 125 155, 133 152.5 C132 163, 131 173, 131.5 182 C121 184.5, 99 184.5, 88.5 182 C89 173, 88 163, 87 152.5 Z" fill="#823746" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M87.5 153 Q93 150.5 98.5 154 Q104.5 151.5 110 155.5 Q115.5 151.5 121.5 154 Q127 150.5 132.5 153" stroke="#A65564" stroke-width="1.65" stroke-linecap="round" fill="none"/>
              <path d="M93 171 C102 174, 118 174, 127 171 M94 177 C103 179.5, 117 179.5, 126 177" stroke="#5A212E" stroke-width="1.2" stroke-linecap="round" opacity="0.65" fill="none"/>
              <path d="M109.2 158.5 C105 155.5, 101.8 158.8, 104.8 161.5 C106.5 162.5, 109 161, 110 159.8 C111 161, 113.5 162.5, 115.2 161.5 C118.2 158.8, 115 155.5, 110.8 158.5 Z" fill="#A65263" stroke="#4A3525" stroke-width="1.15" stroke-linejoin="round"/>
              <path d="M109 161 C107.2 165, 106 168.5, 105.2 171 M111 161 C112.8 165, 114 168.5, 114.8 171" stroke="#59202D" stroke-width="1.35" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "out-coquette-lace-jeans",
            name: "Áo Tay Bồng Ren Kem & Jean Thêu Nơ",
            style: "Coquette Y2K sành điệu",
            tier: "rare",
            price: 2850000,
            svg: `
              <!-- Tay áo ngắn phồng tròn kiểu tiểu thư có nếp dúm & viền ren bo tay -->
              <g class="bm-arm-left">
                <path d="M89 148 C77 146.5, 67.5 154, 68.5 164.5 C69.8 171, 78 173.5, 86.5 170 C90 168, 92 162, 93 155 Z" fill="#FFF9F0" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
                <path d="M74 155 C77 153, 82 153, 86 155.5 M73 163 C77.5 166.5, 83.5 166.5, 88 163.5" stroke="#DFCEB7" stroke-width="1.2" stroke-linecap="round" fill="none"/>
                <path d="M70 168 Q75 172.5 80 170 Q84.5 172.5 88.5 168.5" stroke="#CBB59B" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M131 148 C143 146.5, 152.5 154, 151.5 164.5 C150.2 171, 142 173.5, 133.5 170 C130 168, 128 162, 127 155 Z" fill="#FFF9F0" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
                <path d="M146 155 C143 153, 138 153, 134 155.5 M147 163 C142.5 166.5, 136.5 166.5, 132 163.5" stroke="#DFCEB7" stroke-width="1.2" stroke-linecap="round" fill="none"/>
                <path d="M150 168 Q145 172.5 140 170 Q135.5 172.5 131.5 168.5" stroke="#CBB59B" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              </g>

              <!-- Quần jean đen wash xám ống siêu rộng có nếp gập gấu dày -->
              <path d="M87 183 C97 181, 123 181, 133 183 C140 204, 146.5 226, 147.5 245 C148 251.5, 140 254, 129 252.5 C120.5 251.5, 113.5 252, 111.3 246 C110.8 232, 110.6 214, 110.4 201 L109.6 201 C109.4 214, 109.2 232, 108.7 246 C106.5 252, 99.5 251.5, 91 252.5 C80 254, 72 251.5, 72.5 245 C73.5 226, 80 204, 87 183 Z" fill="#595B64" stroke="#4A3525" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M90 198 C86 212, 84 227, 85 241 C89 242, 95 242, 100 240 C102 226, 102 211, 101 198 Z" fill="#737681" opacity="0.48"/>
              <path d="M130 198 C134 212, 136 227, 135 241 C131 242, 125 242, 120 240 C118 226, 118 211, 119 198 Z" fill="#737681" opacity="0.48"/>
              <path d="M87 188 C98 190, 122 190, 133 188 M110 183 V198 M88 194 C93 195.5, 97 193.5, 99 189 M132 194 C127 195.5, 123 193.5, 121 189" stroke="#3B3D45" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <circle cx="110" cy="185.6" r="1.4" fill="#D9D5CE" stroke="#3B3D45" stroke-width="0.7"/>
              <path d="M81 224 C88 227, 96 225, 103 221 M139 224 C132 227, 124 225, 117 221 M76 238 C85 242, 97 241, 107 236 M144 238 C135 242, 123 241, 113 236 M75 246 C84 251, 97 250, 107 245 M145 246 C136 251, 123 250, 113 245" stroke="#363840" stroke-width="1.45" stroke-linecap="round" fill="none"/>
              <path d="M122 188 C125 196, 131 198, 135 192" stroke="#E7E4DF" stroke-width="1.5" stroke-dasharray="2 1.8" stroke-linecap="round" fill="none"/>
              <path d="M128.5 202 C128.5 202, 124.5 199.3, 124.5 197.2 C124.5 195.8, 125.7 195, 126.9 195.5 C127.6 195.8, 128.1 196.4, 128.5 197 C128.9 196.4, 129.4 195.8, 130.1 195.5 C131.3 195, 132.5 195.8, 132.5 197.2 C132.5 199.3, 128.5 202, 128.5 202 Z" fill="#EFECE6" stroke="#3B3D45" stroke-width="0.95"/>
              <path d="M84 203 C81.5 200.5, 79.5 203, 82 204.6 C79.5 206.2, 81.5 208.2, 84 205.8 C86.5 208.2, 88.5 206.2, 86 204.6 C88.5 203, 86.5 200.5, 84 203 Z" fill="none" stroke="#EAE6DF" stroke-width="1.1" stroke-linejoin="round"/>
              <path d="M81 219 C78.5 216.5, 76.5 219, 79 220.6 C76.5 222.2, 78.5 224.2, 81 221.8 C83.5 224.2, 85.5 222.2, 83 220.6 C85.5 219, 83.5 216.5, 81 219 Z" fill="none" stroke="#EAE6DF" stroke-width="1.1" stroke-linejoin="round"/>
              <path d="M80 234 C77.5 231.5, 75.5 234, 78 235.6 C75.5 237.2, 77.5 239.2, 80 236.8 C82.5 239.2, 84.5 237.2, 82 235.6 C84.5 234, 82.5 231.5, 80 234 Z" fill="none" stroke="#EAE6DF" stroke-width="1.1" stroke-linejoin="round"/>
              <path d="M137 215 C134.5 212.5, 132.5 215, 135 216.6 C132.5 218.2, 134.5 220.2, 137 217.8 C139.5 220.2, 141.5 218.2, 139 216.6 C141.5 215, 139.5 212.5, 137 215 Z" fill="none" stroke="#EAE6DF" stroke-width="1.1" stroke-linejoin="round"/>
              <path d="M140 232 C137.5 229.5, 135.5 232, 138 233.6 C135.5 235.2, 137.5 237.2, 140 234.8 C142.5 237.2, 144.5 235.2, 142 233.6 C144.5 232, 142.5 229.5, 140 232 Z" fill="none" stroke="#EAE6DF" stroke-width="1.1" stroke-linejoin="round"/>

              <!-- Áo ren kem cổ vuông, gấu peplum bèo nhẹ & nơ nhung đen trước ngực -->
              <path d="M90 151 C96 151.5, 124 151.5, 130 151 C131 160, 129.5 170, 130.5 178 C132 181, 133.5 184, 132 186 C125 188.5, 118 186.5, 110 188 C102 186.5, 95 188.5, 88 186 C86.5 184, 88 181, 89.5 178 C90.5 170, 89 160, 90 151 Z" fill="#FFF9F0" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M92 152 Q96.5 149.2 101 152 Q105.5 149.2 110 152 Q114.5 149.2 119 152 Q123.5 149.2 128 152" stroke="#D3BEA3" stroke-width="1.25" fill="none"/>
              <path d="M91 177.5 C100 180, 120 180, 129 177.5 M98 161 C97.5 167, 98 172, 99 177 M122 161 C122.5 167, 122 172, 121 177" stroke="#E2D1B9" stroke-width="1.15" stroke-linecap="round" fill="none"/>
              <circle cx="96" cy="167" r="1.4" fill="#EBB6C1"/><circle cx="124" cy="166" r="1.4" fill="#EBB6C1"/><circle cx="103" cy="174" r="1.2" fill="#EBB6C1"/><circle cx="117" cy="174" r="1.2" fill="#EBB6C1"/>
              <path d="M108.5 156 C103.5 153, 100 156.5, 103 159.5 C105 160.8, 108 159.2, 109.8 157.8 Z" fill="#3B3338" stroke="#221D21" stroke-width="1.15" stroke-linejoin="round"/>
              <path d="M111.5 156 C116.5 153, 120 156.5, 117 159.5 C115 160.8, 112 159.2, 110.2 157.8 Z" fill="#3B3338" stroke="#221D21" stroke-width="1.15" stroke-linejoin="round"/>
              <path d="M109 158.5 C106.5 162.5, 105 166, 104.5 169 M111 158.5 C113.5 162.5, 115 166, 115.5 169" stroke="#2D262B" stroke-width="1.65" stroke-linecap="round" fill="none"/>
              <circle cx="110" cy="157.2" r="2.1" fill="#4D4349" stroke="#221D21" stroke-width="1.0"/>
            `
          },
          {
            id: "out-floral-maxi-ribbon",
            name: "Đầm Maxi Hoa Nhí Nơ Ngực Đại",
            style: "Nàng thơ Coquette ngọt ngào",
            tier: "legend",
            price: 3900000,
            back: `
              <!-- Lớp váy lót ren kem phủ dài sau gót giúp tà maxi bồng bềnh mềm mại -->
              <path d="M71 226 C67 235, 67 244, 71 248 C85 253, 135 253, 149 248 C153 244, 153 235, 149 226 Z" fill="#FFFBF5" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M72 246 Q81 251 90 247 Q100 252 110 248 Q120 252 130 247 Q139 251 148 246" stroke="#EABCC7" stroke-width="1.3" stroke-linecap="round" fill="none"/>
            `,
            svg: `
              <line x1="95.5" y1="144" x2="95.5" y2="154" stroke="#E5B0BD" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="124.5" y1="144" x2="124.5" y2="154" stroke="#E5B0BD" stroke-width="2.2" stroke-linecap="round"/>

              <!-- Tầng 4 -->
              <path d="M75 224 C94 227, 126 227, 145 224 C150 233, 154 240, 153 245 C145 249.5, 136 245.5, 127 248 C118 250.5, 110 246.5, 101 248.5 C92 250.5, 83 246, 75 248 C70 248.5, 66 246, 67 243 C68 238, 71 232, 75 224 Z" fill="#FFF7F2" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M68 243.5 Q77 247.5 86 244.5 Q95 248.5 104 245.5 Q113 248.5 122 245.5 Q131 248.5 140 244.5 Q147 247 152 243.5" stroke="#F0BCC9" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <path d="M84 229 L81 244 M102 230 L101 246 M119 230 L120 246 M136 229 L139 244" stroke="#EBD3C9" stroke-width="1.15" stroke-linecap="round" fill="none"/>

              <!-- Tầng 3 -->
              <path d="M80 207 C97 210, 123 210, 140 207 C144.5 215, 148.5 222, 148 227 C140 231.5, 131 227.5, 122 230 C114 232, 106 232, 98 230 C89 227.5, 80 231.5, 72 227 C71.5 222, 75.5 215, 80 207 Z" fill="#FFF9F5" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M73 226 Q82 229.5 91 227 Q101 230.5 110 228 Q119 230.5 129 227 Q138 229.5 147 226" stroke="#F0BCC9" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M89 212 L86 226 M106 213 L105 228 M124 213 L125 228 M137 212 L140 226" stroke="#EBD3C9" stroke-width="1.1" stroke-linecap="round" fill="none"/>

              <!-- Tầng 2 -->
              <path d="M85 191 C99 193.5, 121 193.5, 135 191 C139 199, 143 206, 142 211 C134 215, 126 211.5, 118 213.5 C112 215, 108 215, 102 213.5 C94 211.5, 86 215, 78 211 C77 206, 81 199, 85 191 Z" fill="#FFF7F2" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M79 209.5 Q88 213 97 210.5 Q104 213.5 110 211.5 Q116 213.5 123 210.5 Q132 213 141 209.5" stroke="#F0BCC9" stroke-width="1.45" stroke-linecap="round" fill="none"/>

              <!-- Tầng 1 -->
              <path d="M90 179 C100 181, 120 181, 130 179 C133.5 185, 137 191, 136 195.5 C128 199, 120 196, 113 197.5 C110 198.2, 107 198.2, 104 197.5 C97 196, 90 199, 84 195.5 C83 191, 86.5 185, 90 179 Z" fill="#FFF9F5" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M85 194 Q93 197 101 195 Q110 198 119 195 Q127 197 135 194" stroke="#F0BCC9" stroke-width="1.35" stroke-linecap="round" fill="none"/>

              <!-- Hoa hồng nhí & lá xanh dịu rải đều -->
              <path d="M92 187 L95 189 M125 188 L128 186 M85 202 L88 204 M111 202 L114 200 M131 203 L134 205 M79 219 L82 221 M102 219 L105 217 M124 219 L127 221 M141 219 L138 221 M76 236 L79 238 M96 237 L99 235 M114 238 L117 236 M132 237 L135 239 M145 236 L142 238" stroke="#96B591" stroke-width="1.15" stroke-linecap="round"/>
              <circle cx="94" cy="187" r="2.1" fill="#ECA3B3"/><circle cx="126" cy="187" r="2.0" fill="#F2BCC9"/>
              <circle cx="87" cy="202" r="2.2" fill="#E898AA"/><circle cx="112" cy="201" r="2.2" fill="#F2BCC9"/><circle cx="132" cy="203" r="2.1" fill="#ECA3B3"/>
              <circle cx="81" cy="219" r="2.3" fill="#ECA3B3"/><circle cx="103" cy="218" r="2.2" fill="#E898AA"/><circle cx="125" cy="219" r="2.3" fill="#F2BCC9"/><circle cx="139" cy="219" r="2.0" fill="#ECA3B3"/>
              <circle cx="78" cy="236" r="2.4" fill="#E898AA"/><circle cx="97" cy="236" r="2.3" fill="#F2BCC9"/><circle cx="115" cy="237" r="2.4" fill="#ECA3B3"/><circle cx="133" cy="237" r="2.3" fill="#E898AA"/><circle cx="143" cy="236" r="2.1" fill="#F2BCC9"/>

              <!-- Thân trên dáng ôm mềm với viền ren cổ mảnh -->
              <path d="M91 153 C99 151, 121 151, 129 153 C130 162, 129.5 172, 129.5 180 C120 183, 100 183, 90.5 180 C90.5 172, 90 162, 91 153 Z" fill="#FFF7F2" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M92 154 Q96.5 151.2 101 154 Q105.5 151.2 110 154 Q114.5 151.2 119 154 Q123.5 151.2 128 154" stroke="#EAB7C4" stroke-width="1.3" fill="none"/>

              <!-- Nơ ruy băng hồng phấn bản lớn nổi bật ngay giữa ngực -->
              <path d="M107.5 163.5 C103 169, 99.5 175.5, 98.5 181 C101.5 182.2, 104.5 181, 106 177.5 C107.5 173, 108.8 168.5, 109.5 164 Z" fill="#F0B8C7" stroke="#4A3525" stroke-width="1.35" stroke-linejoin="round"/>
              <path d="M112.5 163.5 C117 169, 120.5 175.5, 121.5 181 C118.5 182.2, 115.5 181, 114 177.5 C112.5 173, 111.2 168.5, 110.5 164 Z" fill="#F0B8C7" stroke="#4A3525" stroke-width="1.35" stroke-linejoin="round"/>
              <path d="M108.5 161.5 C99 154, 91.5 158.5, 94.5 165 C97 169.5, 104.5 167.5, 109.5 163.5 Z" fill="#F7D0DB" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M111.5 161.5 C121 154, 128.5 158.5, 125.5 165 C123 169.5, 115.5 167.5, 110.5 163.5 Z" fill="#F7D0DB" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M98.5 162.5 C101.5 162, 104.5 162.5, 107 163 M121.5 162.5 C118.5 162, 115.5 162.5, 113 163" stroke="#D994A6" stroke-width="1.15" stroke-linecap="round" fill="none"/>
              <ellipse cx="110" cy="162.5" rx="3.4" ry="2.8" fill="#E8A2B4" stroke="#4A3525" stroke-width="1.3"/>
            `
          },
          {
            id: "out-cat-sweater-plaid",
            name: "Áo Len Mèo Kem & Váy Caro Đan Dây",
            style: "Cozy Cute Hàn Quốc",
            tier: "rare",
            price: 2200000,
            back: `
              <path d="M84 190 C78 202, 74 212, 76 219 C89 224, 131 224, 144 219 C146 212, 142 202, 136 190 Z" fill="#3B2624" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
            `,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 148 C74 153, 64 167, 63.5 182 C63.5 189, 69 194.5, 76.5 194 C83 193.5, 88 186, 90 176 L94 157 Z" fill="#FAF1E4" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M68 172 C74 175.5, 81 175, 86.5 171.5 M66 182 C72 185.5, 79 185.5, 84.5 182" stroke="#D9C5AE" stroke-width="1.3" stroke-linecap="round" fill="none"/>
                <path d="M64.5 186 C70 189.5, 77 189.5, 83 186.5 L81.5 193.5 C75.5 196, 68.5 195, 65 191 Z" fill="#EFE0CE" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M69 188.5 V193.5 M74 189.5 V194.5 M79 189 V193.5" stroke="#CBB398" stroke-width="1.0" stroke-linecap="round"/>
                <path d="M72 173 C68 170.5, 65.5 173.5, 68.2 175.5 C66.5 178.5, 65.8 181, 66.2 182.5 M72 173 C75.5 170.5, 78 173.5, 75.2 175.5 C76 178, 76.2 180.5, 75.5 182" stroke="#4A3525" stroke-width="1.2" stroke-linecap="round" fill="#7D3242"/>
                <circle cx="72" cy="174.2" r="1.6" fill="#632230" stroke="#4A3525" stroke-width="0.8"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C146 153, 156 167, 156.5 182 C156.5 189, 151 194.5, 143.5 194 C137 193.5, 132 186, 130 176 L126 157 Z" fill="#FAF1E4" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M152 172 C146 175.5, 139 175, 133.5 171.5 M154 182 C148 185.5, 141 185.5, 135.5 182" stroke="#D9C5AE" stroke-width="1.3" stroke-linecap="round" fill="none"/>
                <path d="M155.5 186 C150 189.5, 143 189.5, 137 186.5 L138.5 193.5 C144.5 196, 151.5 195, 155 191 Z" fill="#EFE0CE" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M151 188.5 V193.5 M146 189.5 V194.5 M141 189 V193.5" stroke="#CBB398" stroke-width="1.0" stroke-linecap="round"/>
                <path d="M148 173 C144.5 170.5, 142 173.5, 144.8 175.5 C144 178, 143.8 180.5, 144.5 182 M148 173 C152 170.5, 154.5 173.5, 151.8 175.5 C153.5 178.5, 154.2 181, 153.8 182.5" stroke="#4A3525" stroke-width="1.2" stroke-linecap="round" fill="#7D3242"/>
                <circle cx="148" cy="174.2" r="1.6" fill="#632230" stroke="#4A3525" stroke-width="0.8"/>
              </g>

              <path d="M86 184 C98 182, 122 182, 134 184 C140 196, 146 208, 145 217 C137 221.5, 129 218, 121 220.5 C114 222.5, 106 222.5, 99 220.5 C91 218, 83 221.5, 75 217 C74 208, 80 196, 86 184 Z" fill="#593F39" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M92 188 L87 218 L92 218 L96 188 Z M107 188 L106 220 L111 220 L111 188 Z M122 188 L126 218 L131 218 L126 188 Z" fill="#3F2A26" opacity="0.54"/>
              <path d="M80 201 C96 204, 124 204, 140 201 M76 211 C95 214.5, 125 214.5, 144 211" stroke="#8F635B" stroke-width="1.25" opacity="0.78" fill="none"/>
              <path d="M79 205 C96 208, 124 208, 141 205 M76 214.5 C95 217.5, 125 217.5, 144 214.5" stroke="#DFC5B2" stroke-width="0.85" opacity="0.5" fill="none"/>
              <path d="M96 189 L92 218 M104 189 L102 220 M116 189 L118 220 M125 189 L129 218" stroke="#33201D" stroke-width="1.15" stroke-linecap="round" fill="none"/>
              <path d="M126 192 L134 196 M134 192 L126 196 M127 199 L136 203 M136 199 L127 203 M128 206 L138 210 M138 206 L128 210" stroke="#2D2528" stroke-width="1.35" stroke-linecap="round"/>
              <path d="M133 210 C129 207.5, 127 210.5, 130 212.5 C129 215.5, 128.5 218, 129.5 219.5 M133 210 C137 207.5, 139 210.5, 136 212.5 C137.5 215.5, 138.5 218, 138 219.5" stroke="#201A1D" stroke-width="1.35" stroke-linecap="round" fill="#3D3338"/>

              <path d="M84 148 C94 144.5, 102 146, 110 146.5 C118 146, 126 144.5, 136 148 C138.5 160, 138 173, 135 185 C127 187, 118 189.5, 109 194 C100 198, 90 199.5, 81 196.5 C79 183, 80.5 164, 84 148 Z" fill="#FAF1E4" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M82 192.5 C92 195.5, 102 194, 111 189.5 C120 185, 128 183, 135.5 182" stroke="#D7C3AB" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <path d="M90 185 C102 184, 115 181, 128 176 M86 179 C95 180, 105 178, 114 175" stroke="#DFCCB6" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <path d="M95 147 C103 151.5, 117 151.5, 125 147" stroke="#D5BFA6" stroke-width="1.7" stroke-linecap="round" fill="none"/>

              <path d="M101 163 L103.5 156 L108.5 160 C110 159.6, 110 159.6, 111.5 160 L116.5 156 L119 163 C121 166.5, 120 172, 116 174 C112.5 175.5, 107.5 175.5, 104 174 C100 172, 99 166.5, 101 163 Z" fill="#FFFDF9" stroke="#C6AF97" stroke-width="1.35" stroke-linejoin="round"/>
              <path d="M103.5 158.5 L105.5 161 M116.5 158.5 L114.5 161" stroke="#EAB8C2" stroke-width="1.3" stroke-linecap="round"/>
              <circle cx="106.5" cy="166.5" r="1.05" fill="#5A4236"/><circle cx="113.5" cy="166.5" r="1.05" fill="#5A4236"/>
              <ellipse cx="104.2" cy="169" rx="1.6" ry="0.9" fill="#F2B8C4" opacity="0.82"/>
              <ellipse cx="115.8" cy="169" rx="1.6" ry="0.9" fill="#F2B8C4" opacity="0.82"/>
              <path d="M108.3 169 Q109.2 170.5 110 169.2 Q110.8 170.5 111.7 169" stroke="#5A4236" stroke-width="0.95" stroke-linecap="round" fill="none"/>
              <path d="M98.5 166.5 L101.5 167 M98.5 169.5 L101.5 169 M121.5 166.5 L118.5 167 M121.5 169.5 L118.5 169" stroke="#A68E7A" stroke-width="0.9" stroke-linecap="round"/>
            `
          },
          {
            id: "out-neko-zip-hoodie",
            name: "Hoodie Tai Mèo Hồng & Váy Ren 3 Tầng",
            style: "Sweet Street kawaii",
            tier: "rare",
            price: 2650000,
            back: `
              <path d="M84 146 C73 141, 61 139, 57 146 C59 154, 65 161, 75 163 L87 156 Z" fill="#F6C8D3" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M63 145 C67 145, 73 148, 77 153 C71 156, 65 153, 63 145 Z" fill="#FBE5EB"/>
              <path d="M136 146 C147 141, 159 139, 163 146 C161 154, 155 161, 145 163 L133 156 Z" fill="#F6C8D3" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M157 145 C153 145, 147 148, 143 153 C149 156, 155 153, 157 145 Z" fill="#FBE5EB"/>
              <path d="M77 205 C73 213, 73 219, 77 223 C89 227, 131 227, 143 223 C147 219, 147 213, 143 205 Z" fill="#F5ECE0" stroke="#4A3525" stroke-width="1.9" stroke-linejoin="round"/>
            `,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 148 C74 153, 64.5 168, 64 184 C64.5 190.5, 70 195, 78 194 C84.5 193, 88.5 185, 90.5 175 L94 157 Z" fill="#F8CDD7" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M69 172 C75 175.5, 81.5 175, 87 171.5 M67 181 C73 184.5, 80 184.5, 85 181.5" stroke="#DCA4B2" stroke-width="1.3" stroke-linecap="round" fill="none"/>
                <path d="M65 186 C71 189.5, 78 189.5, 83.5 186.5 L82 193.5 C76 196, 69.5 195, 65.5 191 Z" fill="#F0B6C5" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M74 167 C71.5 165, 69.5 167.5, 72 169 C69.5 170.5, 71.5 172.5, 74 170.2 C76.5 172.5, 78.5 170.5, 76 169 C78.5 167.5, 76.5 165, 74 167 Z" fill="#FFFDF9" stroke="#B67686" stroke-width="0.85"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C146 153, 155.5 168, 156 184 C155.5 190.5, 150 195, 142 194 C135.5 193, 131.5 185, 129.5 175 L126 157 Z" fill="#F8CDD7" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M151 172 C145 175.5, 138.5 175, 133 171.5 M153 181 C147 184.5, 140 184.5, 135 181.5" stroke="#DCA4B2" stroke-width="1.3" stroke-linecap="round" fill="none"/>
                <path d="M155 186 C149 189.5, 142 189.5, 136.5 186.5 L138 193.5 C144 196, 150.5 195, 154.5 191 Z" fill="#F0B6C5" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M146 167 C143.5 165, 141.5 167.5, 144 169 C141.5 170.5, 143.5 172.5, 146 170.2 C148.5 172.5, 150.5 170.5, 148 169 C150.5 167.5, 148.5 165, 146 167 Z" fill="#FFFDF9" stroke="#B67686" stroke-width="0.85"/>
              </g>

              <path d="M81 203 C96 205.5, 124 205.5, 139 203 C145 210, 149 216, 148 220 C140 224.5, 131 220.5, 123 223 C115 225.5, 105 225.5, 97 223 C89 220.5, 80 224.5, 72 220 C71 216, 75 210, 81 203 Z" fill="#FFFBF4" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M73 219 Q82 223 91 220 Q101 224 110 221 Q119 224 129 220 Q138 223 147 219" stroke="#DFCBB3" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <path d="M85 191 C98 193.5, 122 193.5, 135 191 C140 198, 144 204, 143 208.5 C135 212.5, 127 209, 119 211.5 C112 213.5, 108 213.5, 101 211.5 C93 209, 85 212.5, 77 208.5 C76 204, 80 198, 85 191 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M78 207.5 Q87 211 96 208.5 Q104 211.5 110 209.5 Q116 211.5 124 208.5 Q133 211 142 207.5" stroke="#E3D2BC" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <path d="M89 183 C99 185, 121 185, 131 183 C135 188, 139 193, 138 197 C130 200.5, 122 197.5, 115 199 C110 200, 106 200, 101 199 C94 197.5, 88 200.5, 82 197 C81 193, 85 188, 89 183 Z" fill="#FFFBF4" stroke="#4A3525" stroke-width="1.85" stroke-linejoin="round"/>

              <path d="M96 151 C102 153, 118 153, 124 151 L126 187 C118 189, 102 189, 94 187 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M109.5 157 C106.5 154.5, 104 157, 106.5 159 C108 160, 109.5 158.8, 110 158 C110.5 158.8, 112 160, 113.5 159 C116 157, 113.5 154.5, 110.5 157 Z" fill="#9E5664" stroke="#4A3525" stroke-width="0.9"/>

              <path d="M85 147 C92 144.5, 98 145.5, 102 149 C101.5 162, 102.5 176, 104.5 189 C96 192, 86.5 191, 80.5 187.5 C79.5 174, 81.5 160, 85 147 Z" fill="#F8CDD7" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M135 147 C128 144.5, 122 145.5, 118 149 C118.5 162, 117.5 176, 115.5 189 C124 192, 133.5 191, 139.5 187.5 C140.5 174, 138.5 160, 135 147 Z" fill="#F8CDD7" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M81 184 C88 187.5, 96 187.5, 104 185.5 L104.5 190 C96 192.5, 87 191.5, 81 188 Z" fill="#F0B6C5" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <path d="M139 184 C132 187.5, 124 187.5, 116 185.5 L115.5 190 C124 192.5, 133.5 191.5, 139 188 Z" fill="#F0B6C5" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <path d="M85 173 C90 172, 96 172.5, 100 174.5 L101 184 H84.5 Z" fill="#F4C0CD" stroke="#C58899" stroke-width="1.2" stroke-linejoin="round"/>
              <path d="M135 173 C130 172, 124 172.5, 120 174.5 L119 184 H135.5 Z" fill="#F4C0CD" stroke="#C58899" stroke-width="1.2" stroke-linejoin="round"/>
              <path d="M101.8 151 L104 187 M118.2 151 L116 187" stroke="#E8E4E0" stroke-width="1.7" stroke-dasharray="2.2 1.8" stroke-linecap="round" fill="none"/>
              <path d="M98 148 C96.5 156, 95 162, 96 168 M122 148 C123.5 155, 125 160, 124 166" stroke="#FFFDF9" stroke-width="2.0" stroke-linecap="round" fill="none"/>
              <path d="M98 148 C96.5 156, 95 162, 96 168 M122 148 C123.5 155, 125 160, 124 166" stroke="#D195A4" stroke-width="0.85" stroke-linecap="round" fill="none"/>
              <circle cx="96" cy="169.5" r="3.2" fill="#FFF7F9" stroke="#4A3525" stroke-width="1.35"/>
              <circle cx="124" cy="167.5" r="3.2" fill="#FFF7F9" stroke="#4A3525" stroke-width="1.35"/>
            `
          },
          {
            id: "out-mauve-triple-bow",
            name: "Cardigan Hồng Đất Ba Nơ & Short Ren",
            style: "Coquette ngọt ngào",
            tier: "rare",
            price: 1950000,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 148 C75 153, 66 167, 65.5 182 C65.5 189, 71 194, 78.5 193.5 C84.5 192.5, 88.5 185, 90.5 175 L94 157 Z" fill="#CC8D9B" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M77 156 C73 165, 70 175, 70 185 M83 158 C80 167, 78 176, 77 186" stroke="#A66876" stroke-width="1.15" stroke-linecap="round" opacity="0.6" fill="none"/>
                <path d="M66.5 185 C72 188.5, 79 188.5, 84 185.5 L82.5 192.5 C77 195, 70 194, 67 190 Z" fill="#B87685" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 148 C145 153, 154 167, 154.5 182 C154.5 189, 149 194, 141.5 193.5 C135.5 192.5, 131.5 185, 129.5 175 L126 157 Z" fill="#CC8D9B" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M143 156 C147 165, 150 175, 150 185 M137 158 C140 167, 142 176, 143 186" stroke="#A66876" stroke-width="1.15" stroke-linecap="round" opacity="0.6" fill="none"/>
                <path d="M153.5 185 C148 188.5, 141 188.5, 136 185.5 L137.5 192.5 C143 195, 150 194, 153 190 Z" fill="#B87685" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              </g>

              <path d="M88 183 C98 181, 122 181, 132 183 C136 191, 138.5 199, 137.5 206 C132 209.5, 124 209.5, 117.5 207.5 C114 206.5, 111.5 204, 110 202.5 C108.5 204, 106 206.5, 102.5 207.5 C96 209.5, 88 209.5, 82.5 206 C81.5 199, 84 191, 88 183 Z" fill="#FFF9F2" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M82.5 205.5 Q87.5 210 92.5 207.5 Q97.5 210.5 102.5 207.5 Q106.5 207 109.5 203.5" stroke="#E5B9C3" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              <path d="M110.5 203.5 Q113.5 207 117.5 207.5 Q122.5 210.5 127.5 207.5 Q132.5 210 137.5 205.5" stroke="#E5B9C3" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              <path d="M88 187.5 C98 189.5, 122 189.5, 132 187.5 M110 189 V202" stroke="#E2D1C0" stroke-width="1.15" stroke-linecap="round" fill="none"/>
              <circle cx="91" cy="197" r="1.7" fill="#EBA9B7"/><circle cx="101" cy="202" r="1.5" fill="#F2C4CE"/><circle cx="129" cy="197" r="1.7" fill="#EBA9B7"/><circle cx="119" cy="202" r="1.5" fill="#F2C4CE"/>
              <path d="M109.2 189 C105.5 186.5, 103 189, 105.5 191.2 C107 192, 109 190.8, 110 190 C111 190.8, 113 192, 114.5 191.2 C117 189, 114.5 186.5, 110.8 189 Z" fill="#D58F9E" stroke="#4A3525" stroke-width="1.05"/>

              <path d="M96 150 C102 152, 118 152, 124 150 L126 184 H94 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.55"/>

              <path d="M86 147 C94 144.5, 101 146, 106 151 C108 153, 109.5 154, 110 154.5 C110.5 154, 112 153, 114 151 C119 146, 126 144.5, 134 147 C136.5 159, 137 173, 135 185 C127 188, 118 187.5, 110 185.5 C102 187.5, 93 188, 85 185 C83 173, 83.5 159, 86 147 Z" fill="#D394A2" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M92 150 C90.5 162, 90.5 174, 91.5 185 M99 151 C98 162, 98.5 174, 99.5 185 M121 151 C122 162, 121.5 174, 120.5 185 M128 150 C129.5 162, 129.5 174, 128.5 185" stroke="#B47281" stroke-width="1.1" stroke-linecap="round" opacity="0.65" fill="none"/>
              <path d="M110 154.5 V185.5" stroke="#9B5968" stroke-width="1.2" stroke-linecap="round"/>
              <path d="M85.5 181.5 C94 184.5, 102 184, 109.5 182.5 M134.5 181.5 C126 184.5, 118 184, 110.5 182.5" stroke="#B47281" stroke-width="1.3" stroke-linecap="round" fill="none"/>
              <circle cx="102.5" cy="160" r="1.25" fill="#FFF8EE"/><circle cx="117.5" cy="160" r="1.25" fill="#FFF8EE"/>
              <circle cx="102.5" cy="170" r="1.25" fill="#FFF8EE"/><circle cx="117.5" cy="170" r="1.25" fill="#FFF8EE"/>
              <circle cx="102.5" cy="180" r="1.25" fill="#FFF8EE"/><circle cx="117.5" cy="180" r="1.25" fill="#FFF8EE"/>
              <g fill="#7C3141" stroke="#3D1A23" stroke-width="1.0" stroke-linejoin="round">
                <path d="M109.2 158.5 C105.5 156, 103 158.8, 105.5 161 C107 161.8, 109 160.5, 110 159.5 C111 160.5, 113 161.8, 114.5 161 C117 158.8, 114.5 156, 110.8 158.5 Z"/>
                <path d="M109.2 168.5 C105.5 166, 103 168.8, 105.5 171 C107 171.8, 109 170.5, 110 169.5 C111 170.5, 113 171.8, 114.5 171 C117 168.8, 114.5 166, 110.8 168.5 Z"/>
                <path d="M109.2 178.5 C105.5 176, 103 178.8, 105.5 181 C107 181.8, 109 180.5, 110 179.5 C111 180.5, 113 181.8, 114.5 181 C117 178.8, 114.5 176, 110.8 178.5 Z"/>
              </g>
              <path d="M108.5 161 L107 164.5 M111.5 161 L113 164.5 M108.5 171 L107 174.5 M111.5 171 L113 174.5 M108.5 181 L107 184.5 M111.5 181 L113 184.5" stroke="#5D2230" stroke-width="1.15" stroke-linecap="round"/>
            `
          },
          {
            id: "out-velvet-pinafore-berry",
            name: "Yếm Nhung Mận & Sơ Mi Tay Đèn Lồng",
            style: "Tiểu thư Vintage cao cấp",
            tier: "legend",
            price: 4200000,
            back: `
              <path d="M75 192 C69 208, 66 223, 70 232 C84 238, 136 238, 150 232 C154 223, 151 208, 145 192 Z" fill="#F4EADF" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M72 230 Q81 236 91 231 Q101 236 110 232 Q119 236 129 231 Q139 236 148 230" stroke="#DFCBB0" stroke-width="1.35" stroke-linecap="round" fill="none"/>
            `,
            svg: `
              <g class="bm-arm-left">
                <path d="M88 148 C79 152, 74 160, 71 168 C63.5 174, 60.5 184, 66 190 C71.5 193.5, 79 192, 84 188 C88 182, 89 170, 93 156 Z" fill="#FFFBF2" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M75 168 C70 175, 69 182, 72 188 M81 170 C78 176, 77 182, 78 187" stroke="#E4D5BE" stroke-width="1.15" stroke-linecap="round" fill="none"/>
                <path d="M67.5 186.5 C73 189.5, 79 189.5, 83.5 186.5 L82 192.5 C77 195, 71 194.5, 67.5 191.5 Z" fill="#78324E" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M66.5 192 Q70.5 196 74.5 194.5 Q78.5 196.5 82.5 193" stroke="#FFFDF8" stroke-width="1.7" stroke-linecap="round" fill="none"/>
                <circle cx="71.5" cy="190" r="1.2" fill="#FFF8E8"/>
              </g>
              <g class="bm-arm-right">
                <path d="M132 148 C141 152, 146 160, 149 168 C156.5 174, 159.5 184, 154 190 C148.5 193.5, 141 192, 136 188 C132 182, 131 170, 127 156 Z" fill="#FFFBF2" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M145 168 C150 175, 151 182, 148 188 M139 170 C142 176, 143 182, 142 187" stroke="#E4D5BE" stroke-width="1.15" stroke-linecap="round" fill="none"/>
                <path d="M152.5 186.5 C147 189.5, 141 189.5, 136.5 186.5 L138 192.5 C143 195, 149 194.5, 152.5 191.5 Z" fill="#78324E" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
                <path d="M153.5 192 Q149.5 196 145.5 194.5 Q141.5 196.5 137.5 193" stroke="#FFFDF8" stroke-width="1.7" stroke-linecap="round" fill="none"/>
                <circle cx="148.5" cy="190" r="1.2" fill="#FFF8E8"/>
              </g>

              <path d="M88 184 H132 L147 229 C134 235, 86 235, 73 229 Z" fill="#FFFBF3" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M100 198 L96 231 M106 198 L104 232 M110 198 V232 M114 198 L116 232 M120 198 L124 231" stroke="#DECBB3" stroke-width="1.2" stroke-linecap="round" fill="none"/>
              <path d="M88 228 Q95 233 102 229 Q110 234 118 229 Q125 233 132 228" stroke="#E6CFAF" stroke-width="1.45" stroke-linecap="round" fill="none"/>

              <path d="M88 181 C98 182.5, 105 183, 110 183 C106 196, 99 214, 92 227 C84 229, 75 228, 69 224 C73 209, 80 194, 88 181 Z" fill="#7D3551" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M132 181 C122 182.5, 115 183, 110 183 C114 196, 121 214, 128 227 C136 229, 145 228, 151 224 C147 209, 140 194, 132 181 Z" fill="#7D3551" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M87 190 C83 202, 79 214, 77 224 M133 190 C137 202, 141 214, 143 224" stroke="#5A2138" stroke-width="1.5" stroke-linecap="round" opacity="0.65" fill="none"/>
              <path d="M93 189 C89 201, 86 212, 84 221 M127 189 C131 201, 134 212, 136 221" stroke="#A85E7B" stroke-width="1.45" stroke-linecap="round" opacity="0.52" fill="none"/>
              <path d="M72 222 C78 225, 84 225.5, 90 224 L106 188 M148 222 C142 225, 136 225.5, 130 224 L114 188" stroke="#EAD096" stroke-width="1.35" stroke-dasharray="3 2.2" stroke-linecap="round" opacity="0.88" fill="none"/>

              <path d="M88 148 C98 143, 122 143, 132 148 L131 174 H89 Z" fill="#FFFBF2" stroke="#4A3525" stroke-width="1.85" stroke-linejoin="round"/>
              <path d="M100 140 C104 138.5, 116 138.5, 120 140 L121 148 C116 151, 104 151, 99 148 Z" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M100 140.5 Q105 138 110 140.5 Q115 138 120 140.5 M100 147.5 Q105 150.5 110 148.5 Q115 150.5 120 147.5" stroke="#DFCBB0" stroke-width="1.2" fill="none"/>
              <path d="M108 151 L104 157 M112 151 L116 157" stroke="#78324E" stroke-width="1.8" stroke-linecap="round"/>
              <ellipse cx="110" cy="149.5" rx="3.4" ry="4.2" fill="#F5DC94" stroke="#4A3525" stroke-width="1.25"/>
              <ellipse cx="110" cy="149.5" rx="1.6" ry="2.2" fill="#FFFDF9"/>

              <path d="M90 146 C93 145, 97 145.5, 99 147 L99 162 H90.5 Z" fill="#78324E" stroke="#4A3525" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M90 147 Q86.5 151.5 89 156 Q86.5 159.5 90.5 162" stroke="#9B4D6C" stroke-width="1.75" stroke-linecap="round" fill="none"/>
              <path d="M130 146 C127 145, 123 145.5, 121 147 L121 162 H129.5 Z" fill="#78324E" stroke="#4A3525" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M130 147 Q133.5 151.5 131 156 Q133.5 159.5 129.5 162" stroke="#9B4D6C" stroke-width="1.75" stroke-linecap="round" fill="none"/>

              <path d="M90 160 C96 156.5, 104 157.5, 110 161 C116 157.5, 124 156.5, 130 160 C130.5 168, 129.5 176, 131 182.5 C121 186, 99 186, 89 182.5 C90.5 176, 89.5 168, 90 160 Z" fill="#853A57" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M89.5 178 C100 181.5, 120 181.5, 130.5 178" stroke="#EAD096" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <circle cx="104.5" cy="166" r="1.9" fill="#FFFDF8" stroke="#61233B" stroke-width="0.9"/>
              <circle cx="115.5" cy="166" r="1.9" fill="#FFFDF8" stroke="#61233B" stroke-width="0.9"/>
              <circle cx="105" cy="174" r="1.9" fill="#FFFDF8" stroke="#61233B" stroke-width="0.9"/>
              <circle cx="115" cy="174" r="1.9" fill="#FFFDF8" stroke="#61233B" stroke-width="0.9"/>
              <path d="M109 183 C104 180, 100 183.5, 103.5 186.5 C105.5 187.8, 108.5 186, 110 184.5 C111.5 186, 114.5 187.8, 116.5 186.5 C120 183.5, 116 180, 111 183 Z" fill="#A14E6E" stroke="#4A3525" stroke-width="1.2" stroke-linejoin="round"/>
              <circle cx="110" cy="184" r="2.1" fill="#F5DC94" stroke="#4A3525" stroke-width="0.95"/>
            `
          },
          {
            id: "out-stained-glass-lolita",
            name: "Đầm Gothic Kính Màu Hoàng Hôn",
            style: "Gothic Lolita nghệ thuật",
            tier: "legend",
            price: 4600000,
            back: `
              <path d="M72 162 C55 178, 49 200, 56 218 C64 221, 74 216, 80 205 Z" fill="#E8B8C8" fill-opacity="0.72" stroke="#4A3525" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M148 162 C165 178, 171 200, 164 218 C156 221, 146 216, 140 205 Z" fill="#E8B8C8" fill-opacity="0.72" stroke="#4A3525" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M68 220 C65 229, 67 236, 73 239 C87 244, 133 244, 147 239 C153 236, 155 229, 152 220 Z" fill="#FFF8EE" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M71 237 Q81 243 91 238 Q101 243 110 239 Q119 243 129 238 Q139 243 149 237" stroke="#DFC076" stroke-width="1.45" stroke-linecap="round" fill="none"/>
            `,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 151 C78 155, 72 163, 70 171 C63 181, 56 193, 57 202 C63 206, 72 204, 80 202 C85 194, 88 181, 91 161 Z" fill="#52456B" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M59 199 C65 202.5, 73 201.5, 79.5 199" stroke="#ECCD82" stroke-width="1.8" stroke-linecap="round" fill="none"/>
                <path d="M68 178 C65 186, 63 193, 62 198 M75 180 C73 187, 72 193, 72 198" stroke="#392F4D" stroke-width="1.2" stroke-linecap="round" opacity="0.68" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 151 C142 155, 148 163, 150 171 C157 181, 164 193, 163 202 C157 206, 148 204, 140 202 C135 194, 132 181, 129 161 Z" fill="#52456B" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M161 199 C155 202.5, 147 201.5, 140.5 199" stroke="#ECCD82" stroke-width="1.8" stroke-linecap="round" fill="none"/>
                <path d="M152 178 C155 186, 157 193, 158 198 M145 180 C147 187, 148 193, 148 198" stroke="#392F4D" stroke-width="1.2" stroke-linecap="round" opacity="0.68" fill="none"/>
              </g>

              <path d="M88 180 C98 178, 122 178, 132 180 C143 196, 154 214, 156 230 C142 238, 78 238, 64 230 C66 214, 77 196, 88 180 Z" fill="#4B3E63" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M71 227 C74 211, 80 198, 86 194 C90 199, 93 211, 93 229 C85 230, 77 229, 71 227 Z" fill="#B5CBE6" stroke="#E8CA7E" stroke-width="1.55" stroke-linejoin="round"/>
              <path d="M73 220 C80 218, 86 219, 93 221 L93 229 C85 230, 77 229, 71 227 Z" fill="#EBAEC0" opacity="0.88"/>
              <path d="M85 195 L82 228 M75 212 H92" stroke="#E8CA7E" stroke-width="1.0" opacity="0.9"/>

              <path d="M98 230 C98 212, 102 197, 110 191 C118 197, 122 212, 122 230 C114 232, 106 232, 98 230 Z" fill="#F5C5B8" stroke="#E8CA7E" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M98.5 218 C105 215, 115 215, 121.5 218 L122 230 C114 232, 106 232, 98 230 Z" fill="#F7DE98" opacity="0.88"/>
              <circle cx="110" cy="208" r="5.5" fill="#FBEAC0" stroke="#DFBD68" stroke-width="1.25"/>
              <path d="M110 192 V231 M100 218 H120" stroke="#E8CA7E" stroke-width="1.0" opacity="0.9"/>

              <path d="M127 229 C127 211, 130 199, 134 194 C140 198, 146 211, 149 227 C143 229, 135 230, 127 229 Z" fill="#C9BCE4" stroke="#E8CA7E" stroke-width="1.55" stroke-linejoin="round"/>
              <path d="M127 221 C134 219, 140 218, 147 220 L149 227 C143 229, 135 230, 127 229 Z" fill="#EBAEC0" opacity="0.88"/>
              <path d="M135 195 L138 228 M128 212 H145" stroke="#E8CA7E" stroke-width="1.0" opacity="0.9"/>

              <path d="M66 231 C86 238, 134 238, 154 231" stroke="#E8CA7E" stroke-width="2.1" stroke-linecap="round" fill="none"/>

              <path d="M98 143 L118 156 M122 143 L102 156" stroke="#5B4D75" stroke-width="3.6" stroke-linecap="round"/>
              <path d="M98 143 L118 156 M122 143 L102 156" stroke="#E8CA7E" stroke-width="1.15" stroke-linecap="round"/>
              <path d="M89 154 C96 151, 104 154, 110 157 C116 154, 124 151, 131 154 C131.5 164, 130.5 173, 131 181 C121 186, 99 186, 89 181 C89.5 173, 88.5 164, 89 154 Z" fill="#584A73" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M101 157 L110 177 L119 157" fill="#F2C2CE" fill-opacity="0.88" stroke="#E8CA7E" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M105.5 162 L110 166.5 L114.5 162 L110 157.5 Z" fill="#F9E3A0" stroke="#D5B15E" stroke-width="0.9"/>
              <path d="M90 180 C100 185, 120 185, 130 180" stroke="#E8CA7E" stroke-width="2.8" stroke-linecap="round" fill="none"/>
              <circle cx="110" cy="182.5" r="4.6" fill="#4B3E63" stroke="#E8CA7E" stroke-width="1.6"/>
              <circle cx="110" cy="182.5" r="2.1" fill="#F7DE98"/>
              <path class="stk-twinkle t1" d="M77 205 L78.2 207.8 L81 208.3 L78.8 210.2 L79.3 213 L77 211.5 L74.7 213 L75.2 210.2 L73 208.3 L75.8 207.8 Z" fill="#FFFDF6"/>
              <path class="stk-twinkle t2" d="M142 204 L143.2 206.8 L146 207.3 L143.8 209.2 L144.3 212 L142 210.5 L139.7 212 L140.2 209.2 L138 207.3 L140.8 206.8 Z" fill="#FFFDF6"/>
            `
          },
          {
            id: "out-cloud-sailor-cape",
            name: "Áo Choàng Phi Công Mây & Quần Bí",
            style: "Steampunk Mây năng động",
            tier: "legend",
            price: 4850000,
            back: `
              <path d="M126 148 C146 144, 165 152, 174 166 C168 175, 156 177, 146 174 C156 184, 165 196, 162 206 C152 204, 142 195, 134 182 Z" fill="#FFF8E8" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M135 154 C150 154, 162 160, 169 167 M142 174 C150 183, 156 193, 158 201" stroke="#E3C172" stroke-width="1.45" stroke-linecap="round" fill="none"/>
              <path d="M84 148 C68 152, 60 165, 62 179 C75 185, 96 185, 110 181 Z" fill="#6483A6" stroke="#4A3525" stroke-width="1.9" stroke-linejoin="round"/>
            `,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 154 C76 160, 68 172, 68 186 C70 191.5, 77 194, 83.5 191.5 C87.5 187, 89 178, 92 163 Z" fill="#FFFDF7" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M68.5 184 C74 187.5, 80.5 187.5, 85 184.5 L83.5 191 C78 193.5, 71.5 193, 68.5 189 Z" fill="#B6845C" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
                <circle cx="79" cy="188.5" r="1.35" fill="#F4D78B"/>
              </g>
              <g class="bm-arm-right">
                <path d="M132 148 C144 152, 153 166, 153.5 183 C153 189.5, 146.5 194, 139.5 192.5 C134 191, 131 183, 129.5 173 L126 156 Z" fill="#FFFDF7" stroke="#4A3525" stroke-width="2.05" stroke-linecap="round" stroke-linejoin="round"/>
                <path d="M148 168 C143 171, 137 170.5, 132 167.5" stroke="#8DAFD1" stroke-width="2.1" stroke-linecap="round" fill="none"/>
                <path d="M153 183.5 C147.5 187, 141 187, 136 184 L137.5 191 C143 193.5, 149.5 193, 153 188.5 Z" fill="#B6845C" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
                <circle cx="142" cy="188" r="1.35" fill="#F4D78B"/>
              </g>

              <path d="M87 182 C98 180, 122 180, 133 182 C143 189, 146.5 202, 138 211 C131 215, 121 215, 114.5 210.5 C112 208.5, 110.8 205, 110 202.5 C109.2 205, 108 208.5, 105.5 210.5 C99 215, 89 215, 82 211 C73.5 202, 77 189, 87 182 Z" fill="#7D9EC2" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M87 185 C81 193, 81 203, 87 211 M97 186 C94 194, 94 203, 97 211 M104 187 C104 194, 104 201, 105 207 M133 185 C139 193, 139 203, 133 211 M123 186 C126 194, 126 203, 123 211 M116 187 C116 194, 116 201, 115 207" stroke="#5A7A9E" stroke-width="1.3" stroke-linecap="round" opacity="0.65" fill="none"/>
              <path d="M82.5 209 C89 213, 98.5 213, 105 209.5 L104 214 C97.5 217, 88.5 217, 83.5 213 Z" fill="#FFF8E8" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M115 209.5 C121.5 213, 131 213, 137.5 209 L136.5 213 C131.5 217, 122.5 217, 116 214 Z" fill="#FFF8E8" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M86 212.5 C91 214.5, 97 214.5, 102 212.5 M118 212.5 C123 214.5, 129 214.5, 134 212.5" stroke="#E5C478" stroke-width="1.15" stroke-linecap="round" fill="none"/>

              <path d="M88 148 C98 143.5, 122 143.5, 132 148 C132.5 159, 132 171, 131.5 182 C121 185, 99 185, 88.5 182 C88 171, 87.5 159, 88 148 Z" fill="#FFFDF7" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M96 155 L110 163 L124 155 L127 182 H93 Z" fill="#9BB9D9" stroke="#4A3525" stroke-width="1.55" stroke-linejoin="round"/>
              <circle cx="104" cy="167" r="1.65" fill="#F5DA8D" stroke="#4A3525" stroke-width="0.8"/>
              <circle cx="116" cy="167" r="1.65" fill="#F5DA8D" stroke="#4A3525" stroke-width="0.8"/>
              <circle cx="104" cy="175" r="1.65" fill="#F5DA8D" stroke="#4A3525" stroke-width="0.8"/>
              <circle cx="116" cy="175" r="1.65" fill="#F5DA8D" stroke="#4A3525" stroke-width="0.8"/>

              <path d="M86.5 180 C99 183, 121 183, 133.5 180 L134 186 C121 189, 99 189, 86 186 Z" fill="#B07D56" stroke="#4A3525" stroke-width="1.55" stroke-linejoin="round"/>
              <rect x="105" y="179.5" width="10" height="7.5" rx="2" fill="#F5DA8D" stroke="#4A3525" stroke-width="1.25"/>
              <path d="M124 186 H134 C135.5 190, 135 195, 133 197 C130 198.5, 126 198.5, 123 196.5 C122 194, 122.5 189, 124 186 Z" fill="#C4926A" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <circle cx="128.5" cy="192.5" r="2.2" fill="#F7E19C" stroke="#4A3525" stroke-width="0.9"/>

              <path d="M88 146 C73 149, 62 160, 61 174 C68 180, 81 180, 93 176 C105 171, 114 162, 121 149 C112 146, 98 145, 88 146 Z" fill="#7D9EC2" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M64 172 C72 177, 83 176.5, 93 173 C103 169, 112 161, 118 150" stroke="#F4D78B" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <path d="M77 154 C73 161, 71 168, 71 175 M89 156 C86 163, 84 169, 84 174" stroke="#5A7A9E" stroke-width="1.25" stroke-linecap="round" opacity="0.6" fill="none"/>
              <path d="M96 144 C104 150, 116 150, 124 144 C126 148, 125 153, 121 155 C113 157, 103 156, 96 152 Z" fill="#FFF8E8" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M98 158 C95 155, 91 156, 92 159 C94 161, 97 160.5, 99.5 160 C102 160.5, 105 161, 107 159 C108 156, 104 155, 101 158 Z" fill="#F8E29E" stroke="#4A3525" stroke-width="1.05" stroke-linejoin="round"/>
              <circle cx="99.5" cy="159.2" r="2.2" fill="#FFFDF9" stroke="#4A3525" stroke-width="0.95"/>
            `
          },
          {
            id: "out-porcelain-cheongsam",
            name: "Sườn Xám Gốm Thanh Hoa Cách Tân",
            style: "Tân Cổ Phong thanh nhã",
            tier: "legend",
            price: 5200000,
            back: `
              <path d="M78 147 C50 135, 36 162, 46 196 C53 219, 49 236, 41 248" stroke="#D5E6F6" stroke-width="7.8" stroke-linecap="round" fill="none"/>
              <path d="M78 147 C50 135, 36 162, 46 196 C53 219, 49 236, 41 248" stroke="#688EC0" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <path d="M142 147 C170 135, 184 162, 174 196 C167 219, 171 236, 179 248" stroke="#D5E6F6" stroke-width="7.8" stroke-linecap="round" fill="none"/>
              <path d="M142 147 C170 135, 184 162, 174 196 C167 219, 171 236, 179 248" stroke="#688EC0" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <path d="M83 196 C75 210, 71 223, 73 231 C86 237, 134 237, 147 231 C149 223, 145 210, 137 196 Z" fill="#C9DDF2" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M84 206 L79 232 M95 210 L93 234 M125 210 L127 234 M136 206 L141 232" stroke="#7A9EC9" stroke-width="1.2" stroke-linecap="round" fill="none"/>
            `,
            svg: `
              <g class="bm-arm-left">
                <path d="M88 147 C77 148, 70 156, 72 165 C76 169, 84 169, 90 164 L92 153 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
                <path d="M73 163 C77.5 166.5, 83.5 166.5, 88.5 163" stroke="#4D73A8" stroke-width="1.9" stroke-linecap="round" fill="none"/>
                <path d="M72 174 C67 180, 64 188, 66 194 C71 196.5, 79 195.5, 83 191 C84 185, 83 179, 81 174 Z" fill="#E6F0FA" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <path d="M72 175 C75 177, 78.5 177, 81 175 M67 192 C72 194.5, 78 194, 82 190.5" stroke="#4D73A8" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M132 147 C143 148, 150 156, 148 165 C144 169, 136 169, 130 164 L128 153 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
                <path d="M147 163 C142.5 166.5, 136.5 166.5, 131.5 163" stroke="#4D73A8" stroke-width="1.9" stroke-linecap="round" fill="none"/>
                <path d="M148 174 C153 180, 156 188, 154 194 C149 196.5, 141 195.5, 137 191 C136 185, 137 179, 139 174 Z" fill="#E6F0FA" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <path d="M148 175 C145 177, 141.5 177, 139 175 M153 192 C148 194.5, 142 194, 138 190.5" stroke="#4D73A8" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              </g>

              <path d="M88 147 C98 142.5, 122 142.5, 132 147 C131.5 161, 130.5 174, 131 185 C134 192, 135 200, 133 206 C130.5 215, 128 224, 124 227 C116 230.5, 104 230.5, 96 227 C92 224, 89.5 215, 87 206 C85 200, 86 192, 89 185 C89.5 174, 88.5 161, 88 147 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M89 206 C91 215, 93 222, 97 225.5 C104 228.5, 116 228.5, 123 225.5 C127 222, 129 215, 131 206" stroke="#4D73A8" stroke-width="2.1" stroke-linecap="round" fill="none"/>
              <rect x="100.5" y="139" width="19" height="8" rx="3.8" fill="#4D73A8" stroke="#4A3525" stroke-width="1.7"/>
              <path d="M103 143 H117" stroke="#E8F2FC" stroke-width="1.1" stroke-dasharray="2.2 2" stroke-linecap="round"/>

              <path d="M111 147 C118 149, 126 155, 130 166" stroke="#4D73A8" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <path d="M114 148.5 C115.5 147, 118 148, 117 150 M120.5 152.5 C122.5 151.5, 124.5 153, 123.5 155 M126 158.5 C128 158, 129.5 160, 128 162" stroke="#355585" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <circle cx="116" cy="149" r="1.15" fill="#F2D78B"/><circle cx="122" cy="153.5" r="1.15" fill="#F2D78B"/><circle cx="127" cy="160" r="1.15" fill="#F2D78B"/>

              <path d="M97 219 C103 214, 111 215, 117 209 C121 205, 124 201, 125 196" stroke="#5A81B5" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              <path d="M102 215 C100 211, 102 208, 105 209 M114 211 C116 214, 119 215, 122 213" stroke="#789CC9" stroke-width="1.2" stroke-linecap="round" fill="none"/>
              <circle cx="110" cy="212" r="3.8" fill="#6F95C7" opacity="0.88"/><circle cx="110" cy="212" r="1.4" fill="#FFFDF9"/>
              <circle cx="121" cy="202" r="3.0" fill="#4D73A8" opacity="0.85"/><circle cx="121" cy="202" r="1.1" fill="#FFFDF9"/>
              <circle cx="99" cy="204" r="2.3" fill="#89ABD6"/><circle cx="101" cy="167" r="2.6" fill="#789CC9" opacity="0.78"/><circle cx="101" cy="167" r="0.95" fill="#FFFDF9"/>
              <path d="M95 223 Q100 220 105 223 Q110 220 115 223 Q120 220 125 223" stroke="#4D73A8" stroke-width="1.2" stroke-linecap="round" fill="none"/>

              <path d="M89 179 C100 183, 120 183, 131 179 L131 184.5 C120 188, 100 188, 89 184.5 Z" fill="#4D73A8" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
              <circle cx="99" cy="184" r="3.4" fill="#DCECF9" stroke="#355585" stroke-width="1.2"/>
              <circle cx="99" cy="184" r="1.2" fill="#E8CA7E"/>
              <path d="M99 187.5 L97 205 M99 187.5 L100.5 207" stroke="#5D84B8" stroke-width="1.65" stroke-linecap="round"/>
              <path d="M97 195 H100.5" stroke="#E8CA7E" stroke-width="1.8" stroke-linecap="round"/>
            `
          },
          {
            id: "out-eclipse-astral-queen",
            name: "Lễ Phục Nữ Hoàng Nhật Thực",
            style: "Hoàng gia Huyền Ảo",
            tier: "legend",
            price: 5800000,
            back: `
              <path d="M77 146 C73 136, 78 128, 87 131 C94 134, 101 139, 110 140 C119 139, 126 134, 133 131 C142 128, 147 136, 143 146 C137 154, 125 157, 110 157 C95 157, 83 154, 77 146 Z" fill="#353152" stroke="#E8CA7E" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M81 143 C84 136, 91 137, 98 142 M139 143 C136 136, 129 137, 122 142" stroke="#F7E099" stroke-width="1.2" stroke-linecap="round" opacity="0.78" fill="none"/>

              <path d="M84 182 C68 202, 54 226, 55 246 C72 255, 148 255, 165 246 C166 226, 152 202, 136 182 Z" fill="#2F2B48" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M86 196 C78 214, 72 232, 73 246 C88 251, 132 251, 147 246 C148 232, 142 214, 134 196 Z" fill="#4A4573" opacity="0.82"/>
              <path d="M58 242 C82 251, 138 251, 162 242" stroke="#F0D182" stroke-width="2.1" stroke-linecap="round" fill="none"/>
              <path d="M65 236 C86 244, 134 244, 155 236" stroke="#C8C4EA" stroke-width="1.2" stroke-dasharray="3.5 3" opacity="0.8" fill="none"/>
              <circle cx="88" cy="233" r="1.8" fill="#FBE8A6"/><circle cx="132" cy="231" r="1.8" fill="#FBE8A6"/><circle cx="110" cy="240" r="2.2" fill="#FFFDF9"/>
              <circle cx="98" cy="224" r="1.2" fill="#DDD9F5"/><circle cx="122" cy="223" r="1.2" fill="#DDD9F5"/>
              <path d="M107 228 C105 231, 107 235, 111 235 C108.5 234, 108 231, 109.5 229 Z" fill="#FBE8A6"/>
            `,
            svg: `
              <g class="bm-arm-left">
                <path d="M87 154 C76 156, 68 167, 65 182 C68 188, 76 191, 83 186 C87 179, 89 169, 91 159 Z" fill="#D5D2EE" fill-opacity="0.78" stroke="#4A3525" stroke-width="1.85" stroke-linejoin="round"/>
                <path d="M74 162 C78 164.5, 84 164.5, 88 162" stroke="#F2D282" stroke-width="2.3" stroke-linecap="round" fill="none"/>
                <path d="M66 181 C71 186, 77 187, 82 184" stroke="#F4D78B" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              </g>
              <g class="bm-arm-right">
                <path d="M133 154 C144 156, 152 167, 155 182 C152 188, 144 191, 137 186 C133 179, 131 169, 129 159 Z" fill="#D5D2EE" fill-opacity="0.78" stroke="#4A3525" stroke-width="1.85" stroke-linejoin="round"/>
                <path d="M146 162 C142 164.5, 136 164.5, 132 162" stroke="#F2D282" stroke-width="2.3" stroke-linecap="round" fill="none"/>
                <path d="M154 181 C149 186, 143 187, 138 184" stroke="#F4D78B" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              </g>

              <path d="M88 180 C98 182, 122 182, 132 180 C142 192, 149 208, 148 221 C138 220, 129 214, 121 206 C116 201, 113 197, 110 196 C107 197, 104 201, 99 206 C91 214, 82 220, 72 221 C71 208, 78 192, 88 180 Z" fill="#3E395E" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M73 219 C83 217.5, 92 211.5, 100 203.5 C104 199.5, 107 196.5, 110 195.5 C113 196.5, 116 199.5, 120 203.5 C128 211.5, 137 217.5, 147 219" stroke="#F2D485" stroke-width="2.0" stroke-linecap="round" fill="none"/>
              <path d="M86 191 C82 200, 79 208, 77 215 M134 191 C138 200, 141 208, 143 215" stroke="#28243E" stroke-width="1.35" stroke-linecap="round" opacity="0.65" fill="none"/>
              <path d="M90 183 C95 196, 103 200, 110 192 C117 200, 125 196, 130 183" stroke="#F7E099" stroke-width="1.4" stroke-dasharray="2.4 2" stroke-linecap="round" fill="none"/>

              <path d="M89 154 C95 149.5, 103 151.5, 110 156.5 C117 151.5, 125 149.5, 131 154 C131 164, 130 173, 131 181 C123 185, 115 186.5, 110 189 C105 186.5, 97 185, 89 181 C90 173, 89 164, 89 154 Z" fill="#373254" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M90 155 C96 151, 104 153, 110 158 C116 153, 124 151, 130 155" stroke="#F5DA8D" stroke-width="1.7" stroke-linecap="round" fill="none"/>
              <ellipse cx="110" cy="170" rx="13.5" ry="4.5" transform="rotate(-18 110 170)" fill="none" stroke="#F2D485" stroke-width="1.15" opacity="0.88"/>
              <circle cx="110" cy="170" r="5.6" fill="#FBE6A2" stroke="#4A3525" stroke-width="0.9"/>
              <circle cx="110.8" cy="170" r="4.1" fill="#2B2742"/>
              <path d="M110 182 L112 186 L116 186.6 L113 189.2 L113.8 193 L110 191 L106.2 193 L107 189.2 L104 186.6 L108 186 Z" fill="#FBE8A6" stroke="#4A3525" stroke-width="1.05" stroke-linejoin="round"/>

              <path class="stk-twinkle t1" d="M64 205 L65.5 208.5 L69 209 L66.2 211.5 L67 215 L64 213 L61 215 L61.8 211.5 L59 209 L62.5 208.5 Z" fill="#FBE8A6"/>
              <path class="stk-twinkle t2" d="M156 202 L157.5 205.5 L161 206 L158.2 208.5 L159 212 L156 210 L153 212 L153.8 208.5 L151 206 L154.5 205.5 Z" fill="#FBE8A6"/>
              <path class="stk-twinkle t3" d="M81 134 L82 136.5 L84.5 137 L82.5 138.5 L83 141 L81 139.6 L79 141 L79.5 138.5 L77.5 137 L80 136.5 Z" fill="#FFFDF6"/>
            `
          }
        ],

        // --- 2. KIỂU TÓC (7 KIỂU — TỰ ĐỔI THEO MÀU TÓC ĐÃ CHỌN) ---
        hair: [
          {
            id: "hair-bob",
            name: "Tóc Bob Ngắn Bồng Bềnh",
            style: "Tự nhiên năng động",
            price: 0,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 60, y: 74, rot: -20 }, { x: 160, y: 74, rot: 20 }], backBowY: 42 },
            back: `
              <!-- Tóc bob ngắn tỉa tầng bồng bềnh (ảnh mẫu 3): đuôi vểnh nhẹ & đổ bóng gradient 3D -->
              <path d="M48 96 C46 128, 55 151, 72 159 C76 153, 81 157, 89 160 C97 154, 103 157, 110 158 C117 157, 123 154, 131 160 C139 157, 144 153, 148 159 C165 151, 174 128, 172 96 C171 42, 145 19, 110 19 C75 19, 49 42, 48 96 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M51 124 C45 134, 48 145, 58 149 C55 142, 55 134, 57 126 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M169 124 C175 134, 172 145, 162 149 C165 142, 165 134, 163 126 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M57 112 C56 130, 62 145, 74 154 M163 112 C164 130, 158 145, 146 154 M76 138 C79 147, 84 153, 89 157 M144 138 C141 147, 136 153, 131 157" stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M53 108 C52 124, 58 139, 68 149 M167 108 C168 124, 162 139, 152 149" stroke="__H_HI__" stroke-width="2.1" stroke-linecap="round" opacity="0.5" fill="none"/>
            `,
            front: `
              <!-- Mái thưa tỉa lọn bồng bềnh + 2 lọn tóc mai mỏng uốn ôm má (không che mắt) -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98 C165 92, 162 85, 158 78 C153 71, 146 66, 139 65 C136 74, 132 82, 126 85 C124 77, 121 69, 118 65 C116 75, 113 84, 108 86 C105 78, 103 70, 100 66 C97 75, 93 83, 87 85 C84 77, 81 70, 77 67 C73 74, 68 80, 62 78 C58 85, 55 92, 51 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Hai lọn tóc mai mỏng uốn cong mềm ôm sát hai bên má -->
              <path d="M52 82 C48 103, 53 125, 67 137 C63 124, 62 108, 66 93 C63 87, 58 83, 52 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M168 82 C172 103, 167 125, 153 137 C157 124, 158 108, 154 93 C157 87, 162 83, 168 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Nét tỉa lọn mảnh tạo độ bồng tự nhiên -->
              <path d="M84 42 C79 54, 77 67, 78 79 M99 38 C98 52, 99 67, 100 81 M116 38 C118 52, 118 67, 117 80 M133 42 C138 54, 140 67, 139 78 M57 96 C56 111, 59 123, 64 131 M163 96 C164 111, 161 123, 156 131" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng bóng cong mềm & điểm sáng trên mái -->
              <path d="M72 44 C92 31, 128 31, 148 44 C146 49.5, 128 40.5, 110 40.5 C92 40.5, 74 49.5, 72 44 Z" fill="url(#bmHairGloss___UID__)"/>
              <ellipse cx="83" cy="48" rx="4.2" ry="2.2" transform="rotate(-14 83 48)" fill="__H_HI__" opacity="0.72"/>
              <ellipse cx="137" cy="48" rx="4.2" ry="2.2" transform="rotate(14 137 48)" fill="__H_HI__" opacity="0.72"/>
              <!-- Viền ngoài vòm đỉnh đầu & đường tỉa mái sắc nét -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
              <path d="M62 78 C68 80, 73 74, 77 67 C81 70, 84 77, 87 85 C93 83, 97 75, 100 66 C103 70, 105 78, 108 86 C113 84, 116 75, 118 65 C121 69, 124 77, 126 85 C132 82, 136 74, 139 65 C146 66, 153 71, 158 78" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path class="bm-hair-ahoge" d="M108 20 C103 8, 116 3, 123 12 C116 10, 112 14, 111 20 Z" fill="__H_MAIN__" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/><path class="bm-hair-ahoge" d="M104 21 C98 14, 93 13, 91 17 C96 16, 99 18, 101 21" stroke="#4A3525" stroke-width="1.5" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "hair-long-straight",
            name: "Tóc Dài Suôn Tỉa Lọn",
            style: "Nữ tính dịu dàng",
            price: 90000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 60, y: 74, rot: -18 }, { x: 160, y: 74, rot: 18 }], backBowY: 42 },
            back: `
              <!-- Tóc dài suôn mềm tỉa tầng đuôi chữ C nhẹ (ảnh mẫu 6 trên phải) -->
              <path d="M48 96 C46 142, 48 188, 56 226 C64 221, 70 227, 80 231 C90 225, 100 228, 110 230 C120 228, 130 225, 140 231 C150 227, 156 221, 164 226 C172 188, 174 142, 172 96 C171 42, 145 19, 110 19 C75 19, 49 42, 48 96 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M58 120 C56 158, 58 194, 65 223 M72 142 C71 175, 73 204, 79 227 M162 120 C164 158, 162 194, 155 223 M148 142 C149 175, 147 204, 141 227" stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.4" fill="none"/>
              <path d="M54 118 C53 156, 55 190, 61 218 M166 118 C167 156, 165 190, 159 218" stroke="__H_HI__" stroke-width="2.1" stroke-linecap="round" opacity="0.48" fill="none"/>
            `,
            front: `
              <!-- Mái thưa tỉa lọn bồng bềnh + 2 lọn tóc mai mỏng uốn ôm má (không che mắt) -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98 C165 92, 162 85, 158 78 C153 71, 146 66, 139 65 C136 74, 132 82, 126 85 C124 77, 121 69, 118 65 C116 75, 113 84, 108 86 C105 78, 103 70, 100 66 C97 75, 93 83, 87 85 C84 77, 81 70, 77 67 C73 74, 68 80, 62 78 C58 85, 55 92, 51 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Hai lọn tóc mai mỏng uốn cong mềm ôm sát hai bên má -->
              <path d="M52 82 C48 103, 53 125, 67 137 C63 124, 62 108, 66 93 C63 87, 58 83, 52 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M168 82 C172 103, 167 125, 153 137 C157 124, 158 108, 154 93 C157 87, 162 83, 168 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Nét tỉa lọn mảnh tạo độ bồng tự nhiên -->
              <path d="M84 42 C79 54, 77 67, 78 79 M99 38 C98 52, 99 67, 100 81 M116 38 C118 52, 118 67, 117 80 M133 42 C138 54, 140 67, 139 78 M57 96 C56 111, 59 123, 64 131 M163 96 C164 111, 161 123, 156 131" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng bóng cong mềm & điểm sáng trên mái -->
              <path d="M72 44 C92 31, 128 31, 148 44 C146 49.5, 128 40.5, 110 40.5 C92 40.5, 74 49.5, 72 44 Z" fill="url(#bmHairGloss___UID__)"/>
              <ellipse cx="83" cy="48" rx="4.2" ry="2.2" transform="rotate(-14 83 48)" fill="__H_HI__" opacity="0.72"/>
              <ellipse cx="137" cy="48" rx="4.2" ry="2.2" transform="rotate(14 137 48)" fill="__H_HI__" opacity="0.72"/>
              <!-- Viền ngoài vòm đỉnh đầu & đường tỉa mái sắc nét -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
              <path d="M62 78 C68 80, 73 74, 77 67 C81 70, 84 77, 87 85 C93 83, 97 75, 100 66 C103 70, 105 78, 108 86 C113 84, 116 75, 118 65 C121 69, 124 77, 126 85 C132 82, 136 74, 139 65 C146 66, 153 71, 158 78" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path class="bm-hair-ahoge" d="M109 20 C108 13, 115 10, 119 14" stroke="#4A3525" stroke-width="1.6" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "hair-double-buns",
            name: "Tóc Búi Củ Tỏi Đôi",
            style: "Đáng yêu năng động",
            price: 130000,
            anchors: { crownY: 0, clipPos: { x: 146, y: 58, rot: 22 }, twinPos: [{ x: 56, y: 60, rot: -32 }, { x: 164, y: 60, rot: 32 }], backBowY: 42 },
            back: `
              <!-- Tóc búi củ tỏi đôi bồng bềnh thuần tóc + lọn đuôi cong mềm (ảnh mẫu 7 hàng 3 giữa) -->
              <circle cx="48" cy="54" r="20" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.2"/>
              <path d="M36 52 C40 42, 54 41, 59 50 M40 61 C46 54, 54 55, 57 62" stroke="__H_DARK__" stroke-width="1.4" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M38 46 C44 41, 51 41, 55 44" stroke="__H_HI__" stroke-width="2.0" stroke-linecap="round" opacity="0.65" fill="none"/>
              <circle cx="172" cy="54" r="20" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.2"/>
              <path d="M184 52 C180 42, 166 41, 161 50 M180 61 C174 54, 166 55, 163 62" stroke="__H_DARK__" stroke-width="1.4" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M182 46 C176 41, 169 41, 165 44" stroke="__H_HI__" stroke-width="2.0" stroke-linecap="round" opacity="0.65" fill="none"/>
              <!-- Lọn đuôi thả bồng bềnh phía dưới hai búi -->
              <path d="M46 72 C36 96, 40 124, 55 144 C62 152, 72 154, 79 148 C70 142, 66 128, 67 110 C67 94, 62 78, 56 70 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M174 72 C184 96, 180 124, 165 144 C158 152, 148 154, 141 148 C150 142, 154 128, 153 110 C153 94, 158 78, 164 70 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M51 94 C50 122, 62 142, 82 146 H138 C158 142, 170 122, 169 94 C169 42, 144 19, 110 19 C76 19, 51 42, 51 94 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.2"/>
              <path d="M46 96 C44 114, 49 131, 61 143 M174 96 C176 114, 171 131, 159 143" stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.4" fill="none"/>
            `,
            front: `
              <!-- Mái thưa tỉa lọn bồng bềnh + 2 lọn tóc mai mỏng uốn ôm má (không che mắt) -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98 C165 92, 162 85, 158 78 C153 71, 146 66, 139 65 C136 74, 132 82, 126 85 C124 77, 121 69, 118 65 C116 75, 113 84, 108 86 C105 78, 103 70, 100 66 C97 75, 93 83, 87 85 C84 77, 81 70, 77 67 C73 74, 68 80, 62 78 C58 85, 55 92, 51 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Hai lọn tóc mai mỏng uốn cong mềm ôm sát hai bên má -->
              <path d="M52 82 C48 103, 53 125, 67 137 C63 124, 62 108, 66 93 C63 87, 58 83, 52 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M168 82 C172 103, 167 125, 153 137 C157 124, 158 108, 154 93 C157 87, 162 83, 168 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Nét tỉa lọn mảnh tạo độ bồng tự nhiên -->
              <path d="M84 42 C79 54, 77 67, 78 79 M99 38 C98 52, 99 67, 100 81 M116 38 C118 52, 118 67, 117 80 M133 42 C138 54, 140 67, 139 78 M57 96 C56 111, 59 123, 64 131 M163 96 C164 111, 161 123, 156 131" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng bóng cong mềm & điểm sáng trên mái -->
              <path d="M72 44 C92 31, 128 31, 148 44 C146 49.5, 128 40.5, 110 40.5 C92 40.5, 74 49.5, 72 44 Z" fill="url(#bmHairGloss___UID__)"/>
              <ellipse cx="83" cy="48" rx="4.2" ry="2.2" transform="rotate(-14 83 48)" fill="__H_HI__" opacity="0.72"/>
              <ellipse cx="137" cy="48" rx="4.2" ry="2.2" transform="rotate(14 137 48)" fill="__H_HI__" opacity="0.72"/>
              <!-- Viền ngoài vòm đỉnh đầu & đường tỉa mái sắc nét -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
              <path d="M62 78 C68 80, 73 74, 77 67 C81 70, 84 77, 87 85 C93 83, 97 75, 100 66 C103 70, 105 78, 108 86 C113 84, 116 75, 118 65 C121 69, 124 77, 126 85 C132 82, 136 74, 139 65 C146 66, 153 71, 158 78" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path class="bm-hair-ahoge" d="M108 20 C105 9, 118 5, 124 13 C117 11, 113 14, 112 20 Z" fill="__H_MAIN__" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>`
          },
          {
            id: "hair-twin-braids",
            name: "Tóc Tết Bím Đôi",
            style: "Ngọt ngào dịu dàng",
            price: 160000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 64, y: 184, rot: -10 }, { x: 156, y: 184, rot: 10 }], backBowY: 42 },
            back: `
              <!-- Nền tóc sau gáy gọn gàng -->
              <path d="M50 96 C50 126, 62 142, 82 145 H138 C158 142, 170 126, 170 96 C170 42, 145 19, 110 19 C75 19, 50 42, 50 96 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.2"/>
              <!-- Bím tết trái bồng bềnh có múi đan chéo + đuôi tóc tơi (ảnh mẫu 6 giữa phải) -->
              <g>
                <ellipse cx="63" cy="134" rx="10.5" ry="9" transform="rotate(14 63 134)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.0"/>
                <ellipse cx="61" cy="147" rx="10.0" ry="8.8" transform="rotate(-12 61 147)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.0"/>
                <ellipse cx="64" cy="160" rx="9.5" ry="8.4" transform="rotate(12 64 160)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.0"/>
                <ellipse cx="63" cy="173" rx="8.6" ry="7.8" transform="rotate(-10 63 173)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="1.95"/>
                <path d="M61 180 C55 192, 54 202, 62 208 C64 202, 66 205, 69 207 C73 200, 71 190, 67 180 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="1.9" stroke-linejoin="round"/>
                <path d="M58 134 L67 139 M67 146 L57 151 M59 159 L68 164 M67 172 L59 176" stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.5"/>
              </g>
              <!-- Bím tết phải đối xứng -->
              <g>
                <ellipse cx="157" cy="134" rx="10.5" ry="9" transform="rotate(-14 157 134)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.0"/>
                <ellipse cx="159" cy="147" rx="10.0" ry="8.8" transform="rotate(12 159 147)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.0"/>
                <ellipse cx="156" cy="160" rx="9.5" ry="8.4" transform="rotate(-12 156 160)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.0"/>
                <ellipse cx="157" cy="173" rx="8.6" ry="7.8" transform="rotate(10 157 173)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="1.95"/>
                <path d="M159 180 C165 192, 166 202, 158 208 C156 202, 154 205, 151 207 C147 200, 149 190, 153 180 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="1.9" stroke-linejoin="round"/>
                <path d="M162 134 L153 139 M153 146 L163 151 M161 159 L152 164 M153 172 L161 176" stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.5"/>
              </g>
            `,
            front: `
              <!-- Mái bay rẽ ngôi tự nhiên (ảnh mẫu 1, 5, 6) + lọn mai uốn cong ôm má -->
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98 C165 92, 161 84, 157 76 C150 67, 141 61, 131 58 C126 67, 121 75, 114 78 C115 67, 113 55, 110 47 C107 55, 105 67, 106 78 C99 75, 94 67, 89 58 C79 61, 70 67, 63 76 C59 84, 55 92, 50 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Lọn mái bay rẽ ngôi uốn mềm hai bên trán & ôm sát má không che mắt -->
              <path d="M110 46 C96 47, 80 57, 72 75 C66 89, 63 108, 69 124 C63 131, 56 125, 53 112 C49 95, 54 71, 69 54 C81 41, 98 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M110 46 C124 47, 140 57, 148 75 C154 89, 157 108, 151 124 C157 131, 164 125, 167 112 C171 95, 166 71, 151 54 C139 41, 122 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Sợi tóc mai mảnh vểnh nhẹ ở má -->
              <path d="M64 114 C62 125, 66 135, 73 140 C69 131, 68 122, 70 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M156 114 C158 125, 154 135, 147 140 C151 131, 152 122, 150 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <!-- Đường tỉa lọn mảnh & ngôi tóc mềm mại -->
              <path d="M110 26 V46 M95 36 C82 47, 73 63, 66 82 M125 36 C138 47, 147 63, 154 82 M84 44 C73 56, 65 73, 60 95 M136 44 C147 56, 155 73, 160 95" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng Highlight bồng bềnh & chấm sáng kiểu ảnh mẫu 5 -->
              <path d="M72 44 C86 35, 99 34, 107 40 C97 41, 84 46, 75 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <path d="M148 44 C134 35, 121 34, 113 40 C123 41, 136 46, 145 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <circle cx="80" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <circle cx="140" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
<path class="bm-hair-ahoge" d="M109 20 C108 13, 115 10, 119 14" stroke="#4A3525" stroke-width="1.6" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "hair-ponytail",
            name: "Đuôi Ngựa Cao Bồng Bềnh",
            style: "Năng động gọn gàng",
            price: 180000,
            anchors: { crownY: -2, clipPos: { x: 73, y: 58, rot: -20 }, twinPos: [{ x: 158, y: 46, rot: 28 }], backBowY: 36 },
            back: `
              <!-- Đuôi ngựa buộc cao uốn sóng lượn bồng bềnh (ảnh mẫu 2) -->
              <path d="M138 36 C168 20, 196 42, 198 84 C200 122, 186 158, 198 184 C185 190, 174 184, 169 175 C163 184, 151 186, 144 176 C155 154, 158 122, 152 88 C149 68, 143 52, 134 44 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M156 44 C178 54, 186 92, 182 132 C179 152, 182 168, 188 180 M162 72 C173 98, 172 136, 164 172" stroke="__H_DARK__" stroke-width="1.45" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M158 38 C178 46, 191 74, 190 112" stroke="__H_HI__" stroke-width="2.3" stroke-linecap="round" opacity="0.58" fill="none"/>
              <path d="M51 94 C51 124, 64 141, 84 144 H136 C156 141, 169 124, 169 94 C169 42, 144 19, 110 19 C76 19, 51 42, 51 94 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.2"/>
            `,
            front: `
              <!-- Mái thưa tỉa lọn bồng bềnh + 2 lọn tóc mai mỏng uốn ôm má (không che mắt) -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98 C165 92, 162 85, 158 78 C153 71, 146 66, 139 65 C136 74, 132 82, 126 85 C124 77, 121 69, 118 65 C116 75, 113 84, 108 86 C105 78, 103 70, 100 66 C97 75, 93 83, 87 85 C84 77, 81 70, 77 67 C73 74, 68 80, 62 78 C58 85, 55 92, 51 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Hai lọn tóc mai mỏng uốn cong mềm ôm sát hai bên má -->
              <path d="M52 82 C48 103, 53 125, 67 137 C63 124, 62 108, 66 93 C63 87, 58 83, 52 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M168 82 C172 103, 167 125, 153 137 C157 124, 158 108, 154 93 C157 87, 162 83, 168 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Nét tỉa lọn mảnh tạo độ bồng tự nhiên -->
              <path d="M84 42 C79 54, 77 67, 78 79 M99 38 C98 52, 99 67, 100 81 M116 38 C118 52, 118 67, 117 80 M133 42 C138 54, 140 67, 139 78 M57 96 C56 111, 59 123, 64 131 M163 96 C164 111, 161 123, 156 131" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng bóng cong mềm & điểm sáng trên mái -->
              <path d="M72 44 C92 31, 128 31, 148 44 C146 49.5, 128 40.5, 110 40.5 C92 40.5, 74 49.5, 72 44 Z" fill="url(#bmHairGloss___UID__)"/>
              <ellipse cx="83" cy="48" rx="4.2" ry="2.2" transform="rotate(-14 83 48)" fill="__H_HI__" opacity="0.72"/>
              <ellipse cx="137" cy="48" rx="4.2" ry="2.2" transform="rotate(14 137 48)" fill="__H_HI__" opacity="0.72"/>
              <!-- Viền ngoài vòm đỉnh đầu & đường tỉa mái sắc nét -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
              <path d="M62 78 C68 80, 73 74, 77 67 C81 70, 84 77, 87 85 C93 83, 97 75, 100 66 C103 70, 105 78, 108 86 C113 84, 116 75, 118 65 C121 69, 124 77, 126 85 C132 82, 136 74, 139 65 C146 66, 153 71, 158 78" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path class="bm-hair-ahoge" d="M108 20 C105 9, 118 5, 124 13 C117 11, 113 14, 112 20 Z" fill="__H_MAIN__" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>`
          },
          {
            id: "hair-wavy-princess",
            name: "Tóc Xoăn Sóng Bồng Bềnh",
            style: "Lãng mạn dịu dàng",
            price: 220000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 58, y: 78, rot: -22 }, { x: 162, y: 78, rot: 22 }], backBowY: 42 },
            back: `
              <!-- Tóc xoăn sóng lọn bồng bềnh (ảnh mẫu 1 & ảnh mẫu 5) -->
              <path d="M47 94 C38 118, 46 136, 39 156 C33 174, 44 194, 38 212 C48 224, 62 222, 70 214 C77 224, 92 226, 102 218 C108 224, 112 224, 118 218 C128 226, 143 224, 150 214 C158 222, 172 224, 182 212 C176 194, 187 174, 181 156 C174 136, 182 118, 173 94 C172 41, 146 19, 110 19 C74 19, 48 41, 47 94 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M55 112 C45 128, 56 146, 48 166 C42 182, 54 198, 50 214 M68 134 C60 154, 70 174, 64 196 C62 204, 65 210, 70 214 M165 112 C175 128, 164 146, 172 166 C178 182, 166 198, 170 214 M152 134 C160 154, 150 174, 156 196 C158 204, 155 210, 150 214" stroke="__H_DARK__" stroke-width="1.45" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M46 122 C43 136, 49 148, 45 162 M174 122 C177 136, 171 148, 175 162 M50 184 C47 196, 52 206, 58 213 M170 184 C173 196, 168 206, 162 213" stroke="__H_HI__" stroke-width="2.1" stroke-linecap="round" opacity="0.52" fill="none"/>
            `,
            front: `
              <!-- Mái bay rẽ ngôi tự nhiên (ảnh mẫu 1, 5, 6) + lọn mai uốn cong ôm má -->
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98 C165 92, 161 84, 157 76 C150 67, 141 61, 131 58 C126 67, 121 75, 114 78 C115 67, 113 55, 110 47 C107 55, 105 67, 106 78 C99 75, 94 67, 89 58 C79 61, 70 67, 63 76 C59 84, 55 92, 50 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Lọn mái bay rẽ ngôi uốn mềm hai bên trán & ôm sát má không che mắt -->
              <path d="M110 46 C96 47, 80 57, 72 75 C66 89, 63 108, 69 124 C63 131, 56 125, 53 112 C49 95, 54 71, 69 54 C81 41, 98 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M110 46 C124 47, 140 57, 148 75 C154 89, 157 108, 151 124 C157 131, 164 125, 167 112 C171 95, 166 71, 151 54 C139 41, 122 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Sợi tóc mai mảnh vểnh nhẹ ở má -->
              <path d="M64 114 C62 125, 66 135, 73 140 C69 131, 68 122, 70 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M156 114 C158 125, 154 135, 147 140 C151 131, 152 122, 150 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <!-- Đường tỉa lọn mảnh & ngôi tóc mềm mại -->
              <path d="M110 26 V46 M95 36 C82 47, 73 63, 66 82 M125 36 C138 47, 147 63, 154 82 M84 44 C73 56, 65 73, 60 95 M136 44 C147 56, 155 73, 160 95" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng Highlight bồng bềnh & chấm sáng kiểu ảnh mẫu 5 -->
              <path d="M72 44 C86 35, 99 34, 107 40 C97 41, 84 46, 75 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <path d="M148 44 C134 35, 121 34, 113 40 C123 41, 136 46, 145 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <circle cx="80" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <circle cx="140" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
<path class="bm-hair-ahoge" d="M109 20 C108 13, 115 10, 119 14" stroke="#4A3525" stroke-width="1.6" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "hair-side-tail",
            name: "Tóc Buộc Lệch Năng Động",
            style: "Trẻ trung tinh nghịch",
            price: 230000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 22 }, twinPos: [{ x: 54, y: 58, rot: -34 }], backBowY: 42 },
            back: `
              <!-- Chùm tóc buộc lệch nhỏ xinh bên trái (ảnh mẫu 7 hàng 2 trái) -->
              <path d="M54 56 C36 46, 20 56, 17 72 C24 70, 29 73, 30 82 C37 78, 43 79, 48 84 C52 74, 55 66, 57 60 Z" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M46 60 C35 56, 27 62, 23 69 M46 66 C39 67, 34 72, 32 77" stroke="__H_DARK__" stroke-width="1.3" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M44 55 C36 52, 28 54, 24 59" stroke="__H_HI__" stroke-width="1.9" stroke-linecap="round" opacity="0.6" fill="none"/>
              <path d="M50 96 C49 127, 57 148, 74 156 C82 151, 90 155, 110 156 C130 155, 138 151, 146 156 C163 148, 171 127, 170 96 C170 42, 145 19, 110 19 C75 19, 50 42, 50 96 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M58 114 C57 131, 63 144, 75 152 M162 114 C163 131, 157 144, 145 152" stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.4" fill="none"/>
            `,
            front: `
              <!-- Mái rẽ lệch 7/3 mềm mại + lọn tóc mai mỏng uốn cong ôm má -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98 C165 92, 161 85, 157 78 C151 74, 144 76, 138 82 C131 85, 122 83, 114 78 C105 74, 96 67, 89 58 C84 68, 79 77, 72 82 C66 80, 61 77, 57 83 C54 89, 53 93, 51 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Hai lọn tóc mai mỏng ôm sát má -->
              <path d="M52 82 C48 103, 53 124, 67 137 C63 124, 62 108, 66 92 C63 86, 58 83, 52 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M168 82 C172 103, 167 124, 153 137 C157 124, 158 108, 154 92 C157 86, 162 83, 168 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M89 35 C87 44, 88 52, 89 58 M97 40 C106 52, 118 66, 134 77 M114 36 C125 48, 136 62, 145 76 M79 44 C73 56, 68 68, 66 78" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M74 44 C94 31, 128 32, 148 45 C146 50, 128 41, 110 41 C92 41, 76 49, 74 44 Z" fill="url(#bmHairGloss___UID__)"/>
              <ellipse cx="132" cy="48" rx="4.5" ry="2.2" transform="rotate(14 132 48)" fill="__H_HI__" opacity="0.72"/>
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
              <path d="M62 79 C66 80, 70 82, 72 82 C79 77, 84 68, 89 58 C96 67, 105 74, 114 78 C122 83, 131 85, 138 82 C144 76, 151 74, 157 78" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path class="bm-hair-ahoge" d="M108 20 C103 8, 116 3, 123 12 C116 10, 112 14, 111 20 Z" fill="__H_MAIN__" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/><path class="bm-hair-ahoge" d="M104 21 C98 14, 93 13, 91 17 C96 16, 99 18, 101 21" stroke="#4A3525" stroke-width="1.5" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "hair-high-bun",
            name: "Tóc Búi Cao Củ Tỏi",
            style: "Gọn gàng chăm học",
            price: 240000,
            anchors: { crownY: -6, clipPos: { x: 147, y: 58, rot: 22 }, twinPos: [{ x: 86, y: 24, rot: -16 }, { x: 134, y: 24, rot: 16 }], backBowY: 22 },
            back: `
              <!-- Búi củ tỏi tròn bồng trên đỉnh đầu (ảnh mẫu 7 hàng 3 phải) -->
              <ellipse cx="110" cy="11" rx="22" ry="16" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.2"/>
              <path d="M96 10 C104 3, 116 3, 124 10 M101 16 C108 11, 114 11, 120 16" stroke="__H_DARK__" stroke-width="1.4" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M98 6 C105 2, 115 2, 121 5" stroke="__H_HI__" stroke-width="2.0" stroke-linecap="round" opacity="0.65" fill="none"/>
              <path d="M51 94 C51 124, 64 141, 84 144 H136 C156 141, 169 124, 169 94 C169 42, 144 19, 110 19 C76 19, 51 42, 51 94 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.2"/>
            `,
            front: `
              <!-- Mái thưa tỉa lọn bồng bềnh + 2 lọn tóc mai mỏng uốn ôm má (không che mắt) -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98 C165 92, 162 85, 158 78 C153 71, 146 66, 139 65 C136 74, 132 82, 126 85 C124 77, 121 69, 118 65 C116 75, 113 84, 108 86 C105 78, 103 70, 100 66 C97 75, 93 83, 87 85 C84 77, 81 70, 77 67 C73 74, 68 80, 62 78 C58 85, 55 92, 51 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Hai lọn tóc mai mỏng uốn cong mềm ôm sát hai bên má -->
              <path d="M52 82 C48 103, 53 125, 67 137 C63 124, 62 108, 66 93 C63 87, 58 83, 52 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M168 82 C172 103, 167 125, 153 137 C157 124, 158 108, 154 93 C157 87, 162 83, 168 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Nét tỉa lọn mảnh tạo độ bồng tự nhiên -->
              <path d="M84 42 C79 54, 77 67, 78 79 M99 38 C98 52, 99 67, 100 81 M116 38 C118 52, 118 67, 117 80 M133 42 C138 54, 140 67, 139 78 M57 96 C56 111, 59 123, 64 131 M163 96 C164 111, 161 123, 156 131" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng bóng cong mềm & điểm sáng trên mái -->
              <path d="M72 44 C92 31, 128 31, 148 44 C146 49.5, 128 40.5, 110 40.5 C92 40.5, 74 49.5, 72 44 Z" fill="url(#bmHairGloss___UID__)"/>
              <ellipse cx="83" cy="48" rx="4.2" ry="2.2" transform="rotate(-14 83 48)" fill="__H_HI__" opacity="0.72"/>
              <ellipse cx="137" cy="48" rx="4.2" ry="2.2" transform="rotate(14 137 48)" fill="__H_HI__" opacity="0.72"/>
              <!-- Viền ngoài vòm đỉnh đầu & đường tỉa mái sắc nét -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
              <path d="M62 78 C68 80, 73 74, 77 67 C81 70, 84 77, 87 85 C93 83, 97 75, 100 66 C103 70, 105 78, 108 86 C113 84, 116 75, 118 65 C121 69, 124 77, 126 85 C132 82, 136 74, 139 65 C146 66, 153 71, 158 78" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
`
          },
          {
            id: "hair-halfup-bow",
            name: "Nửa Buộc Xõa Mềm",
            style: "Tiểu thư dịu dàng",
            price: 250000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 60, y: 74, rot: -20 }, { x: 160, y: 74, rot: 20 }], backBowY: 38 },
            back: `
              <!-- Tóc buộc nửa xõa lọn sóng mềm thuần tóc (đã tách nơ ra tab Nón/Phụ kiện) -->
              <path d="M47 96 C43 136, 48 174, 42 204 C52 214, 65 212, 74 205 C84 214, 98 215, 110 212 C122 215, 136 214, 146 205 C155 212, 168 214, 178 204 C172 174, 177 136, 173 96 C171 42, 145 19, 110 19 C75 19, 49 42, 47 96 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.25" stroke-linejoin="round"/>
              <path d="M56 76 C64 96, 84 106, 110 106 C136 106, 156 96, 164 76" stroke="__H_DARK__" stroke-width="1.6" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M56 122 C52 152, 56 180, 51 206 M70 144 C67 168, 70 190, 74 205 M164 122 C168 152, 164 180, 169 206 M150 144 C153 168, 150 190, 146 205" stroke="__H_DARK__" stroke-width="1.4" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M52 126 C49 148, 52 170, 48 194 M168 126 C171 148, 168 170, 172 194" stroke="__H_HI__" stroke-width="2.0" stroke-linecap="round" opacity="0.5" fill="none"/>
            `,
            front: `
              <!-- Mái bay rẽ ngôi tự nhiên (ảnh mẫu 1, 5, 6) + lọn mai uốn cong ôm má -->
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98 C165 92, 161 84, 157 76 C150 67, 141 61, 131 58 C126 67, 121 75, 114 78 C115 67, 113 55, 110 47 C107 55, 105 67, 106 78 C99 75, 94 67, 89 58 C79 61, 70 67, 63 76 C59 84, 55 92, 50 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Lọn mái bay rẽ ngôi uốn mềm hai bên trán & ôm sát má không che mắt -->
              <path d="M110 46 C96 47, 80 57, 72 75 C66 89, 63 108, 69 124 C63 131, 56 125, 53 112 C49 95, 54 71, 69 54 C81 41, 98 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M110 46 C124 47, 140 57, 148 75 C154 89, 157 108, 151 124 C157 131, 164 125, 167 112 C171 95, 166 71, 151 54 C139 41, 122 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Sợi tóc mai mảnh vểnh nhẹ ở má -->
              <path d="M64 114 C62 125, 66 135, 73 140 C69 131, 68 122, 70 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M156 114 C158 125, 154 135, 147 140 C151 131, 152 122, 150 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <!-- Đường tỉa lọn mảnh & ngôi tóc mềm mại -->
              <path d="M110 26 V46 M95 36 C82 47, 73 63, 66 82 M125 36 C138 47, 147 63, 154 82 M84 44 C73 56, 65 73, 60 95 M136 44 C147 56, 155 73, 160 95" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng Highlight bồng bềnh & chấm sáng kiểu ảnh mẫu 5 -->
              <path d="M72 44 C86 35, 99 34, 107 40 C97 41, 84 46, 75 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <path d="M148 44 C134 35, 121 34, 113 40 C123 41, 136 46, 145 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <circle cx="80" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <circle cx="140" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
<path class="bm-hair-ahoge" d="M109 20 C108 13, 115 10, 119 14" stroke="#4A3525" stroke-width="1.6" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "hair-hime-cut",
            name: "Tóc Hime Tiểu Thư",
            style: "Nhật Bản thanh lịch",
            price: 340000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 60, y: 78, rot: -16 }, { x: 160, y: 78, rot: 16 }], backBowY: 42 },
            back: `
              <path d="M47 96 C46 146, 48 192, 54 228 C66 225, 86 230, 110 230 C134 230, 154 225, 166 228 C172 192, 174 146, 173 96 C172 42, 145 19, 110 19 C75 19, 48 42, 47 96 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.25" stroke-linejoin="round"/>
              <path d="M58 134 V224 M74 146 V226 M146 146 V226 M162 134 V224" stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.4" fill="none"/>
              <path d="M53 128 C53 164, 54 196, 58 222 M167 128 C167 164, 166 196, 162 222" stroke="__H_HI__" stroke-width="2.0" stroke-linecap="round" opacity="0.48" fill="none"/>
            `,
            front: `
              <path d="M50 96 C49 43, 74 19, 110 19 C146 19, 171 43, 170 96 C165 90, 160 83, 156 76 C149 72, 142 74, 136 80 C129 82, 123 76, 118 70 C115 78, 112 83, 108 83 C104 83, 101 78, 98 70 C93 76, 87 82, 80 80 C74 74, 67 72, 62 78 C58 84, 54 90, 50 96 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <path d="M50 82 C48 104, 49 124, 54 137 C59 139, 65 138, 68 135 C65 121, 64 103, 66 86 C61 83, 56 81, 50 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M170 82 C172 104, 171 124, 166 137 C161 139, 155 138, 152 135 C155 121, 156 103, 154 86 C159 83, 164 81, 170 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
              <path d="M84 42 C82 56, 81 69, 82 79 M108 38 C108 54, 108 68, 108 81 M132 42 C134 56, 135 69, 134 79 M57 96 V134 M163 96 V134" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.44" fill="none"/>
              <path d="M72 44 C92 31, 128 31, 148 44 C146 49.5, 128 40.5, 110 40.5 C92 40.5, 74 49.5, 72 44 Z" fill="url(#bmHairGloss___UID__)"/>
              <path d="M50 96 C49 43, 74 19, 110 19 C146 19, 171 43, 170 96" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
              <path d="M62 78 C67 72, 74 74, 80 80 C87 82, 93 76, 98 70 C101 78, 104 83, 108 83 C112 83, 115 78, 118 70 C123 76, 129 82, 136 80 C142 74, 149 72, 156 76" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            `
          },
          {
            id: "hair-curly-twintails",
            name: "Hai Chùm Xoăn Bồng",
            style: "Idol dễ thương",
            price: 480000,
            anchors: { crownY: 0, clipPos: { x: 146, y: 58, rot: 22 }, twinPos: [{ x: 52, y: 84, rot: -26 }, { x: 168, y: 84, rot: 26 }], backBowY: 42 },
            back: `
              <!-- Hai chùm tóc xoăn lọn bồng bềnh thuần tóc (ảnh mẫu 7 hàng 2 giữa & ảnh mẫu 6 trên trái) -->
              <path d="M54 84 C32 90, 20 116, 28 140 C19 156, 24 182, 38 194 C33 206, 46 218, 58 212 C64 204, 62 194, 56 188 C66 176, 66 154, 58 140 C66 124, 66 102, 60 88 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M44 106 C32 122, 42 142, 34 162 C29 178, 42 192, 46 206" stroke="__H_DARK__" stroke-width="1.45" stroke-linecap="round" opacity="0.46" fill="none"/>
              <path d="M36 104 C28 118, 34 134, 29 148 M32 164 C30 176, 36 188, 44 196" stroke="__H_HI__" stroke-width="2.0" stroke-linecap="round" opacity="0.54" fill="none"/>
              <path d="M166 84 C188 90, 200 116, 192 140 C201 156, 196 182, 182 194 C187 206, 174 218, 162 212 C156 204, 158 194, 164 188 C154 176, 154 154, 162 140 C154 124, 154 102, 160 88 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M176 106 C188 122, 178 142, 186 162 C191 178, 178 192, 174 206" stroke="__H_DARK__" stroke-width="1.45" stroke-linecap="round" opacity="0.46" fill="none"/>
              <path d="M184 104 C192 118, 186 134, 191 148 M188 164 C190 176, 184 188, 176 196" stroke="__H_HI__" stroke-width="2.0" stroke-linecap="round" opacity="0.54" fill="none"/>
              <path d="M51 94 C51 124, 64 141, 84 144 H136 C156 141, 169 124, 169 94 C169 42, 144 19, 110 19 C76 19, 51 42, 51 94 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.2"/>
            `,
            front: `
              <!-- Mái thưa tỉa lọn bồng bềnh + 2 lọn tóc mai mỏng uốn ôm má (không che mắt) -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98 C165 92, 162 85, 158 78 C153 71, 146 66, 139 65 C136 74, 132 82, 126 85 C124 77, 121 69, 118 65 C116 75, 113 84, 108 86 C105 78, 103 70, 100 66 C97 75, 93 83, 87 85 C84 77, 81 70, 77 67 C73 74, 68 80, 62 78 C58 85, 55 92, 51 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Hai lọn tóc mai mỏng uốn cong mềm ôm sát hai bên má -->
              <path d="M52 82 C48 103, 53 125, 67 137 C63 124, 62 108, 66 93 C63 87, 58 83, 52 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M168 82 C172 103, 167 125, 153 137 C157 124, 158 108, 154 93 C157 87, 162 83, 168 82 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Nét tỉa lọn mảnh tạo độ bồng tự nhiên -->
              <path d="M84 42 C79 54, 77 67, 78 79 M99 38 C98 52, 99 67, 100 81 M116 38 C118 52, 118 67, 117 80 M133 42 C138 54, 140 67, 139 78 M57 96 C56 111, 59 123, 64 131 M163 96 C164 111, 161 123, 156 131" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng bóng cong mềm & điểm sáng trên mái -->
              <path d="M72 44 C92 31, 128 31, 148 44 C146 49.5, 128 40.5, 110 40.5 C92 40.5, 74 49.5, 72 44 Z" fill="url(#bmHairGloss___UID__)"/>
              <ellipse cx="83" cy="48" rx="4.2" ry="2.2" transform="rotate(-14 83 48)" fill="__H_HI__" opacity="0.72"/>
              <ellipse cx="137" cy="48" rx="4.2" ry="2.2" transform="rotate(14 137 48)" fill="__H_HI__" opacity="0.72"/>
              <!-- Viền ngoài vòm đỉnh đầu & đường tỉa mái sắc nét -->
              <path d="M51 98 C49 44, 74 19, 110 19 C146 19, 171 44, 169 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
              <path d="M62 78 C68 80, 73 74, 77 67 C81 70, 84 77, 87 85 C93 83, 97 75, 100 66 C103 70, 105 78, 108 86 C113 84, 116 75, 118 65 C121 69, 124 77, 126 85 C132 82, 136 74, 139 65 C146 66, 153 71, 158 78" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
<path class="bm-hair-ahoge" d="M108 20 C103 8, 116 3, 123 12 C116 10, 112 14, 111 20 Z" fill="__H_MAIN__" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/><path class="bm-hair-ahoge" d="M104 21 C98 14, 93 13, 91 17 C96 16, 99 18, 101 21" stroke="#4A3525" stroke-width="1.5" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "hair-crown-braid",
            name: "Tóc Tết Vòng Bồng Bềnh",
            style: "Thơ mộng dịu nhẹ",
            tier: "rare",
            price: 660000,
            anchors: { crownY: -2, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 60, y: 74, rot: -18 }, { x: 160, y: 74, rot: 18 }], backBowY: 42 },
            back: `
              <path d="M47 96 C41 132, 46 168, 42 198 C52 210, 66 208, 76 200 C88 210, 102 212, 110 208 C118 212, 132 210, 144 200 C154 208, 168 210, 178 198 C174 168, 179 132, 173 96 C171 42, 145 19, 110 19 C75 19, 49 42, 47 96 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.25" stroke-linejoin="round"/>
              <path d="M56 122 C50 148, 56 174, 52 198 M164 122 C170 148, 164 174, 168 198" stroke="__H_DARK__" stroke-width="1.4" stroke-linecap="round" opacity="0.42" fill="none"/>
            `,
            front: `
              <!-- Mái bay rẽ ngôi tự nhiên (ảnh mẫu 1, 5, 6) + lọn mai uốn cong ôm má -->
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98 C165 92, 161 84, 157 76 C150 67, 141 61, 131 58 C126 67, 121 75, 114 78 C115 67, 113 55, 110 47 C107 55, 105 67, 106 78 C99 75, 94 67, 89 58 C79 61, 70 67, 63 76 C59 84, 55 92, 50 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Lọn mái bay rẽ ngôi uốn mềm hai bên trán & ôm sát má không che mắt -->
              <path d="M110 46 C96 47, 80 57, 72 75 C66 89, 63 108, 69 124 C63 131, 56 125, 53 112 C49 95, 54 71, 69 54 C81 41, 98 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M110 46 C124 47, 140 57, 148 75 C154 89, 157 108, 151 124 C157 131, 164 125, 167 112 C171 95, 166 71, 151 54 C139 41, 122 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Sợi tóc mai mảnh vểnh nhẹ ở má -->
              <path d="M64 114 C62 125, 66 135, 73 140 C69 131, 68 122, 70 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M156 114 C158 125, 154 135, 147 140 C151 131, 152 122, 150 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <!-- Đường tỉa lọn mảnh & ngôi tóc mềm mại -->
              <path d="M110 26 V46 M95 36 C82 47, 73 63, 66 82 M125 36 C138 47, 147 63, 154 82 M84 44 C73 56, 65 73, 60 95 M136 44 C147 56, 155 73, 160 95" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng Highlight bồng bềnh & chấm sáng kiểu ảnh mẫu 5 -->
              <path d="M72 44 C86 35, 99 34, 107 40 C97 41, 84 46, 75 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <path d="M148 44 C134 35, 121 34, 113 40 C123 41, 136 46, 145 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <circle cx="80" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <circle cx="140" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>

              <!-- Dải bím tóc tết mềm vắt vòng qua đỉnh đầu (thuần tóc 100%) -->
              <g>
                <ellipse cx="66" cy="48" rx="8.5" ry="5.5" transform="rotate(-38 66 48)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="1.65"/>
                <ellipse cx="79" cy="36" rx="9" ry="5.8" transform="rotate(-24 79 36)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="1.65"/>
                <ellipse cx="94" cy="28.5" rx="9.5" ry="6" transform="rotate(-11 94 28.5)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="1.65"/>
                <ellipse cx="110" cy="26" rx="9.8" ry="6" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="1.65"/>
                <ellipse cx="126" cy="28.5" rx="9.5" ry="6" transform="rotate(11 126 28.5)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="1.65"/>
                <ellipse cx="141" cy="36" rx="9" ry="5.8" transform="rotate(24 141 36)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="1.65"/>
                <ellipse cx="154" cy="48" rx="8.5" ry="5.5" transform="rotate(38 154 48)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="1.65"/>
              </g>
            `
          },
          {
            id: "hair-butterfly-updo",
            name: "Tóc Búi Mềm Cổ Trang",
            style: "Yêu kiều thanh nhã",
            tier: "rare",
            price: 880000,
            anchors: { crownY: -4, clipPos: { x: 148, y: 56, rot: 22 }, twinPos: [{ x: 56, y: 50, rot: -34 }, { x: 164, y: 50, rot: 34 }], backBowY: 36 },
            back: `
              <path d="M62 48 C34 20, 14 46, 36 74 C44 82, 54 80, 62 72 Z" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M54 52 C40 38, 30 50, 42 64" stroke="__H_DARK__" stroke-width="1.5" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M158 48 C186 20, 206 46, 184 74 C176 82, 166 80, 158 72 Z" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M166 52 C180 38, 190 50, 178 64" stroke="__H_DARK__" stroke-width="1.5" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M47 96 C43 144, 46 196, 52 238 C66 232, 86 238, 110 236 C134 238, 154 232, 168 238 C174 196, 177 144, 173 96 C171 42, 145 19, 110 19 C75 19, 49 42, 47 96 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.25" stroke-linejoin="round"/>
              <path d="M58 134 C54 172, 56 206, 62 232 M162 134 C166 172, 164 206, 158 232" stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.4" fill="none"/>
            `,
            front: `
              <!-- Mái bay rẽ ngôi tự nhiên (ảnh mẫu 1, 5, 6) + lọn mai uốn cong ôm má -->
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98 C165 92, 161 84, 157 76 C150 67, 141 61, 131 58 C126 67, 121 75, 114 78 C115 67, 113 55, 110 47 C107 55, 105 67, 106 78 C99 75, 94 67, 89 58 C79 61, 70 67, 63 76 C59 84, 55 92, 50 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Lọn mái bay rẽ ngôi uốn mềm hai bên trán & ôm sát má không che mắt -->
              <path d="M110 46 C96 47, 80 57, 72 75 C66 89, 63 108, 69 124 C63 131, 56 125, 53 112 C49 95, 54 71, 69 54 C81 41, 98 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M110 46 C124 47, 140 57, 148 75 C154 89, 157 108, 151 124 C157 131, 164 125, 167 112 C171 95, 166 71, 151 54 C139 41, 122 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Sợi tóc mai mảnh vểnh nhẹ ở má -->
              <path d="M64 114 C62 125, 66 135, 73 140 C69 131, 68 122, 70 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M156 114 C158 125, 154 135, 147 140 C151 131, 152 122, 150 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <!-- Đường tỉa lọn mảnh & ngôi tóc mềm mại -->
              <path d="M110 26 V46 M95 36 C82 47, 73 63, 66 82 M125 36 C138 47, 147 63, 154 82 M84 44 C73 56, 65 73, 60 95 M136 44 C147 56, 155 73, 160 95" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng Highlight bồng bềnh & chấm sáng kiểu ảnh mẫu 5 -->
              <path d="M72 44 C86 35, 99 34, 107 40 C97 41, 84 46, 75 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <path d="M148 44 C134 35, 121 34, 113 40 C123 41, 136 46, 145 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <circle cx="80" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <circle cx="140" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
`
          },
          {
            id: "hair-mermaid-waves",
            name: "Tóc Sóng Dài Tiên Cá",
            style: "Bồng bềnh lộng lẫy",
            tier: "legend",
            price: 1080000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 58, y: 76, rot: -20 }, { x: 162, y: 76, rot: 20 }], backBowY: 42 },
            back: `
              <path d="M46 94 C34 122, 44 148, 34 176 C26 202, 38 228, 46 246 C58 240, 68 248, 82 250 C94 242, 102 248, 110 250 C118 248, 126 242, 138 250 C152 248, 162 240, 174 246 C182 228, 194 202, 186 176 C176 148, 186 122, 174 94 C172 41, 146 19, 110 19 C74 19, 48 41, 46 94 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.25" stroke-linejoin="round"/>
              <path d="M52 118 C40 144, 52 172, 42 202 C38 218, 46 232, 52 244 M68 142 C58 168, 70 196, 62 224 C60 234, 65 242, 72 246 M168 118 C180 144, 168 172, 178 202 C182 218, 174 232, 168 244 M152 142 C162 168, 150 196, 158 224 C160 234, 155 242, 148 246" stroke="__H_DARK__" stroke-width="1.45" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M44 128 C38 146, 46 164, 40 184 M176 128 C182 146, 174 164, 180 184 M44 206 C42 220, 48 232, 56 240 M176 206 C178 220, 172 232, 164 240" stroke="__H_HI__" stroke-width="2.2" stroke-linecap="round" opacity="0.54" fill="none"/>
            `,
            front: `
              <!-- Mái bay rẽ ngôi tự nhiên (ảnh mẫu 1, 5, 6) + lọn mai uốn cong ôm má -->
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98 C165 92, 161 84, 157 76 C150 67, 141 61, 131 58 C126 67, 121 75, 114 78 C115 67, 113 55, 110 47 C107 55, 105 67, 106 78 C99 75, 94 67, 89 58 C79 61, 70 67, 63 76 C59 84, 55 92, 50 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Lọn mái bay rẽ ngôi uốn mềm hai bên trán & ôm sát má không che mắt -->
              <path d="M110 46 C96 47, 80 57, 72 75 C66 89, 63 108, 69 124 C63 131, 56 125, 53 112 C49 95, 54 71, 69 54 C81 41, 98 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M110 46 C124 47, 140 57, 148 75 C154 89, 157 108, 151 124 C157 131, 164 125, 167 112 C171 95, 166 71, 151 54 C139 41, 122 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Sợi tóc mai mảnh vểnh nhẹ ở má -->
              <path d="M64 114 C62 125, 66 135, 73 140 C69 131, 68 122, 70 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M156 114 C158 125, 154 135, 147 140 C151 131, 152 122, 150 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <!-- Đường tỉa lọn mảnh & ngôi tóc mềm mại -->
              <path d="M110 26 V46 M95 36 C82 47, 73 63, 66 82 M125 36 C138 47, 147 63, 154 82 M84 44 C73 56, 65 73, 60 95 M136 44 C147 56, 155 73, 160 95" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng Highlight bồng bềnh & chấm sáng kiểu ảnh mẫu 5 -->
              <path d="M72 44 C86 35, 99 34, 107 40 C97 41, 84 46, 75 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <path d="M148 44 C134 35, 121 34, 113 40 C123 41, 136 46, 145 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <circle cx="80" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <circle cx="140" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
<path class="bm-hair-ahoge" d="M109 20 C108 13, 115 10, 119 14" stroke="#4A3525" stroke-width="1.6" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "hair-rapunzel-braid",
            name: "Bím Tóc Lệch Cổ Tích",
            style: "Ngọt ngào cổ tích",
            tier: "legend",
            price: 1220000,
            anchors: { crownY: 0, clipPos: { x: 74, y: 58, rot: -20 }, twinPos: [{ x: 149, y: 204, rot: 14 }], backBowY: 42 },
            back: `
              <path d="M51 94 C51 124, 64 141, 84 144 H136 C156 141, 169 124, 169 94 C169 42, 144 19, 110 19 C76 19, 51 42, 51 94 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.2"/>
              <g>
                <ellipse cx="154" cy="134" rx="14" ry="11.5" transform="rotate(-14 154 134)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.1"/>
                <ellipse cx="158" cy="150" rx="13.5" ry="11" transform="rotate(12 158 150)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.1"/>
                <ellipse cx="153" cy="166" rx="12.5" ry="10.5" transform="rotate(-12 153 166)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.05"/>
                <ellipse cx="155" cy="182" rx="11.5" ry="9.8" transform="rotate(10 155 182)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="2.0"/>
                <ellipse cx="150" cy="197" rx="10" ry="8.8" transform="rotate(-10 150 197)" fill="url(#bmHairOrb___UID__)" stroke="#4A3525" stroke-width="1.95"/>
                <path d="M145 204 C138 218, 142 232, 152 238 C154 230, 157 234, 162 235 C166 226, 162 214, 156 204 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
                <path d="M146 132 L162 139 M164 148 L148 155 M146 164 L161 171 M162 180 L147 187" stroke="__H_DARK__" stroke-width="1.45" stroke-linecap="round" opacity="0.48"/>
                <path d="M158 131 C162 134, 163 139, 160 144 M159 163 C162 167, 162 172, 158 176" stroke="__H_HI__" stroke-width="1.9" stroke-linecap="round" opacity="0.56" fill="none"/>
              </g>
            `,
            front: `
              <!-- Mái bay rẽ ngôi tự nhiên (ảnh mẫu 1, 5, 6) + lọn mai uốn cong ôm má -->
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98 C165 92, 161 84, 157 76 C150 67, 141 61, 131 58 C126 67, 121 75, 114 78 C115 67, 113 55, 110 47 C107 55, 105 67, 106 78 C99 75, 94 67, 89 58 C79 61, 70 67, 63 76 C59 84, 55 92, 50 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Lọn mái bay rẽ ngôi uốn mềm hai bên trán & ôm sát má không che mắt -->
              <path d="M110 46 C96 47, 80 57, 72 75 C66 89, 63 108, 69 124 C63 131, 56 125, 53 112 C49 95, 54 71, 69 54 C81 41, 98 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M110 46 C124 47, 140 57, 148 75 C154 89, 157 108, 151 124 C157 131, 164 125, 167 112 C171 95, 166 71, 151 54 C139 41, 122 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Sợi tóc mai mảnh vểnh nhẹ ở má -->
              <path d="M64 114 C62 125, 66 135, 73 140 C69 131, 68 122, 70 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M156 114 C158 125, 154 135, 147 140 C151 131, 152 122, 150 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <!-- Đường tỉa lọn mảnh & ngôi tóc mềm mại -->
              <path d="M110 26 V46 M95 36 C82 47, 73 63, 66 82 M125 36 C138 47, 147 63, 154 82 M84 44 C73 56, 65 73, 60 95 M136 44 C147 56, 155 73, 160 95" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng Highlight bồng bềnh & chấm sáng kiểu ảnh mẫu 5 -->
              <path d="M72 44 C86 35, 99 34, 107 40 C97 41, 84 46, 75 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <path d="M148 44 C134 35, 121 34, 113 40 C123 41, 136 46, 145 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <circle cx="80" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <circle cx="140" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
<path class="bm-hair-ahoge" d="M109 20 C108 13, 115 10, 119 14" stroke="#4A3525" stroke-width="1.6" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "hair-celestial-flow",
            name: "Tóc Sóng Mây Tiên Nữ",
            style: "Bay bổng thần tiên",
            tier: "legend",
            price: 1350000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 56, y: 76, rot: -22 }, { x: 164, y: 76, rot: 22 }], backBowY: 42 },
            back: `
              <path d="M46 94 C28 118, 18 154, 24 192 C28 220, 44 242, 66 248 C78 242, 92 250, 110 250 C128 250, 142 242, 154 248 C176 242, 192 220, 196 192 C202 154, 192 118, 174 94 C172 41, 146 19, 110 19 C74 19, 48 41, 46 94 Z" fill="url(#bmHairBack___UID__)" stroke="#4A3525" stroke-width="2.25" stroke-linejoin="round"/>
              <path d="M48 116 C32 144, 32 182, 44 218 C50 232, 60 242, 72 246 M66 138 C54 168, 56 204, 68 236 M172 116 C188 144, 188 182, 176 218 C170 232, 160 242, 148 246 M154 138 C166 168, 164 204, 152 236" stroke="__H_DARK__" stroke-width="1.45" stroke-linecap="round" opacity="0.44" fill="none"/>
              <path d="M36 136 C28 162, 30 192, 42 220 M184 136 C192 162, 190 192, 178 220" stroke="__H_HI__" stroke-width="2.3" stroke-linecap="round" opacity="0.54" fill="none"/>
            `,
            front: `
              <!-- Mái bay rẽ ngôi tự nhiên (ảnh mẫu 1, 5, 6) + lọn mai uốn cong ôm má -->
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98 C165 92, 161 84, 157 76 C150 67, 141 61, 131 58 C126 67, 121 75, 114 78 C115 67, 113 55, 110 47 C107 55, 105 67, 106 78 C99 75, 94 67, 89 58 C79 61, 70 67, 63 76 C59 84, 55 92, 50 98 Z" fill="url(#bmHairFront___UID__)" stroke="none"/>
              <!-- Lọn mái bay rẽ ngôi uốn mềm hai bên trán & ôm sát má không che mắt -->
              <path d="M110 46 C96 47, 80 57, 72 75 C66 89, 63 108, 69 124 C63 131, 56 125, 53 112 C49 95, 54 71, 69 54 C81 41, 98 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M110 46 C124 47, 140 57, 148 75 C154 89, 157 108, 151 124 C157 131, 164 125, 167 112 C171 95, 166 71, 151 54 C139 41, 122 37, 110 46 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Sợi tóc mai mảnh vểnh nhẹ ở má -->
              <path d="M64 114 C62 125, 66 135, 73 140 C69 131, 68 122, 70 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M156 114 C158 125, 154 135, 147 140 C151 131, 152 122, 150 114 Z" fill="url(#bmHairFront___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <!-- Đường tỉa lọn mảnh & ngôi tóc mềm mại -->
              <path d="M110 26 V46 M95 36 C82 47, 73 63, 66 82 M125 36 C138 47, 147 63, 154 82 M84 44 C73 56, 65 73, 60 95 M136 44 C147 56, 155 73, 160 95" stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.45" fill="none"/>
              <!-- Dải sáng Highlight bồng bềnh & chấm sáng kiểu ảnh mẫu 5 -->
              <path d="M72 44 C86 35, 99 34, 107 40 C97 41, 84 46, 75 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <path d="M148 44 C134 35, 121 34, 113 40 C123 41, 136 46, 145 51 Z" fill="url(#bmHairGloss___UID__)"/>
              <circle cx="80" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <circle cx="140" cy="49" r="3.4" fill="#FFFDF9" opacity="0.52"/>
              <path d="M50 98 C48 43, 74 19, 110 19 C146 19, 172 43, 170 98" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" fill="none"/>
<path class="bm-hair-ahoge" d="M109 20 C108 13, 115 10, 119 14" stroke="#4A3525" stroke-width="1.6" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "hair-wolf-cut",
            name: "Tóc Wolf Cut Tỉa Bay",
            style: "Cá tính mềm mại",
            price: 150000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 22 }, twinPos: [{ x: 56, y: 74, rot: -20 }, { x: 164, y: 74, rot: 20 }], backBowY: 42 },
            back: ``,
            front: ``
          },
          {
            id: "hair-pixie-soft",
            name: "Tóc Pixie Tỉa Mềm Ôm Gáy",
            style: "Tomboy ngọt ngào",
            price: 160000,
            anchors: { crownY: 0, clipPos: { x: 74, y: 58, rot: -20 }, twinPos: [{ x: 60, y: 72, rot: -18 }, { x: 160, y: 72, rot: 18 }], backBowY: 42 },
            back: ``,
            front: ``
          },
          {
            id: "hair-low-twin-buns",
            name: "Tóc Búi Thấp Đôi Dịu Dàng",
            style: "Nàng thơ ngọt ngào",
            price: 190000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 46, y: 120, rot: -24 }, { x: 174, y: 120, rot: 24 }], backBowY: 42 },
            back: ``,
            front: ``
          },
          {
            id: "hair-bubble-braids",
            name: "Tóc Tết Bong Bóng Đôi",
            style: "Y2K tinh nghịch",
            price: 210000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 52, y: 112, rot: -22 }, { x: 168, y: 112, rot: 22 }], backBowY: 42 },
            back: ``,
            front: ``
          },
          {
            id: "hair-half-bun",
            name: "Tóc Búi Nửa Củ Tỏi Mềm",
            style: "Trẻ trung Hàn Quốc",
            price: 230000,
            anchors: { crownY: -5, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 86, y: 24, rot: -16 }, { x: 134, y: 24, rot: 16 }], backBowY: 26 },
            back: ``,
            front: ``
          },
          {
            id: "hair-french-chignon",
            name: "Tóc Búi Thấp Pháp Lơi",
            style: "Thanh lịch Paris",
            price: 260000,
            anchors: { crownY: 0, clipPos: { x: 146, y: 58, rot: 20 }, twinPos: [{ x: 58, y: 74, rot: -18 }, { x: 162, y: 74, rot: 18 }], backBowY: 42 },
            back: ``,
            front: ``
          },
          {
            id: "hair-low-side-ponytail",
            name: "Tóc Buộc Thấp Lệch Vai",
            style: "Tiểu thư dịu dàng",
            price: 310000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 54, y: 134, rot: -18 }], backBowY: 42 },
            back: ``,
            front: ``
          },
          {
            id: "hair-fluffy-curls",
            name: "Tóc Xoăn Xù Mì Bồng Bềnh",
            style: "Retro đáng yêu",
            price: 320000,
            anchors: { crownY: -1, clipPos: { x: 147, y: 56, rot: 22 }, twinPos: [{ x: 56, y: 76, rot: -20 }, { x: 164, y: 76, rot: 20 }], backBowY: 42 },
            back: ``,
            front: ``
          },
          {
            id: "hair-jellyfish-cut",
            name: "Tóc Sứa Tầng Mềm Jellyfish",
            style: "Harajuku nghệ thuật",
            tier: "rare",
            price: 420000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 58, y: 78, rot: -18 }, { x: 162, y: 78, rot: 18 }], backBowY: 42 },
            back: ``,
            front: ``
          },
          {
            id: "hair-ribbon-braid-twins",
            name: "Tóc Hai Chùm Tết Lọn Hoa",
            style: "Cổ tích mộng mơ",
            tier: "rare",
            price: 620000,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 20 }, twinPos: [{ x: 54, y: 88, rot: -24 }, { x: 166, y: 88, rot: 24 }], backBowY: 42 },
            back: ``,
            front: ``
          },
          {
            id: "hair-crown-dutch-braids",
            name: "Tóc Tết Đỉnh Đầu Hai Bím Hoa",
            style: "Ngọt ngào tỉ mỉ (Ảnh 2)",
            tier: "rare",
            price: 950000,
            customSvg: true,
            gradY2: 206,
            anchors: { crownY: -1, clipPos: { x: 148, y: 52, rot: 22 }, twinPos: [{ x: 60, y: 183, rot: -10 }, { x: 160, y: 183, rot: 10 }], backBowY: 38 },
            back: `
              <path d="M52 94 C52 122, 62 138, 82 142 H138 C158 138, 168 122, 168 94 C168 48, 146 27, 110 30 C74 27, 52 48, 52 94 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <ellipse cx="110" cy="140" rx="34" ry="11" fill="url(#bmHairAO___UID__)"/>

              <g>
                <path d="M53 114 C46 121, 47 131, 55 135 C46 141, 47 151, 55 155 C47 161, 48 170, 56 174 C50 179, 52 185, 58 187 L66 186 C71 180, 70 173, 65 170 C72 164, 72 155, 65 151 C73 145, 72 135, 65 131 C72 125, 70 116, 63 112 Z"
                      fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
                <path d="M54 123 C58 127, 63 129, 66 132 M65 122 C60 127, 55 131, 52 135 M53 143 C58 147, 63 149, 66 152 M65 142 C60 147, 55 151, 53 155 M54 162 C59 166, 63 168, 66 171 M65 161 C60 166, 56 169, 54 173 M56 177 C60 180, 63 182, 65 184"
                      stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.46" fill="none"/>
                <path d="M58 186 C52 192, 50 199, 53 204 C56 200, 58 197, 59 194 C59 199, 61 204, 65 205 C65 200, 65 196, 65 193 C68 197, 71 200, 74 198 C71 193, 68 189, 66 185 Z"
                      fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <rect x="55" y="182.5" width="12.5" height="4.4" rx="2.2" transform="rotate(-6 61.2 184.7)" fill="#F3C1CD" stroke="#4A3525" stroke-width="1.35"/>
              </g>

              <g>
                <path d="M167 114 C174 121, 173 131, 165 135 C174 141, 173 151, 165 155 C173 161, 172 170, 164 174 C170 179, 168 185, 162 187 L154 186 C149 180, 150 173, 155 170 C148 164, 148 155, 155 151 C147 145, 148 135, 155 131 C148 125, 150 116, 157 112 Z"
                      fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
                <path d="M166 123 C162 127, 157 129, 154 132 M155 122 C160 127, 165 131, 168 135 M167 143 C162 147, 157 149, 154 152 M155 142 C160 147, 165 151, 167 155 M166 162 C161 166, 157 168, 154 171 M155 161 C160 166, 164 169, 166 173 M164 177 C160 180, 157 182, 155 184"
                      stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.46" fill="none"/>
                <path d="M162 186 C168 192, 170 199, 167 204 C164 200, 162 197, 161 194 C161 199, 159 204, 155 205 C155 200, 155 196, 155 193 C152 197, 149 200, 146 198 C149 193, 152 189, 154 185 Z"
                      fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <rect x="152.5" y="182.5" width="12.5" height="4.4" rx="2.2" transform="rotate(6 158.8 184.7)" fill="#F3C1CD" stroke="#4A3525" stroke-width="1.35"/>
              </g>
            `,
            front: `
              <path d="M67 86 C86 88.5, 134 88.5, 153 86 L152 80 C134 82.5, 86 82.5, 68 80 Z" fill="#4A3525" opacity="0.10"/>

              <path d="M54 96 C51 64, 57 38, 76 28 C89 22, 102 24, 110 31 C118 24, 131 22, 144 28 C163 38, 169 64, 166 96
                       L154 96 C153 90, 152 86, 149 84
                       C144 85, 139 85, 136 82 C135 78, 134 74, 133 71 C132 76, 131 82, 127 85
                       C123 86, 119 85, 117 81 C116 76, 115 71, 114 68 C113 75, 112 82, 108 85.5
                       C104 86, 100 84.5, 98 80 C97 75, 96 71, 95 68 C94 75, 92 82, 87 85
                       C83 85.5, 79 84, 78 79 C77 75, 76 72, 75 70 C73 76, 70 82, 66 84
                       C65 88, 65 92, 66 96 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="none"/>
              <path d="M66 82 C61 95, 61 110, 66 121 C69 116, 68 103, 69 88 Z" fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M154 82 C159 95, 159 110, 154 121 C151 116, 152 103, 151 88 Z" fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>

              <path d="M110 31 V46 M85 52 C83 62, 82 72, 82 81 M103 48 C102 60, 102 72, 103 82 M121 48 C122 60, 123 72, 122 82 M138 52 C140 62, 141 72, 140 81"
                    stroke="__H_DARK__" stroke-width="1.15" stroke-linecap="round" opacity="0.42" fill="none"/>

              <path d="M72 60 C84 52, 98 50, 110 52 C122 50, 136 52, 148 60 L145 66 C134 59, 121 57, 110 59 C99 57, 86 59, 75 66 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.34"/>
              <circle cx="90" cy="56" r="2.1" fill="__H_SPEC__" opacity="0.46"/>
              <circle cx="130" cy="56" r="2.1" fill="__H_SPEC__" opacity="0.46"/>

              <path d="M54 96 C51 64, 57 38, 76 28 C89 22, 102 24, 110 31 C118 24, 131 22, 144 28 C163 38, 169 64, 166 96"
                    fill="none" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M66 84 C70 82, 73 76, 75 70 C76 72, 77 75, 78 79 C79 84, 83 85.5, 87 85 C92 82, 94 75, 95 68 C96 71, 97 75, 98 80 C100 84.5, 104 86, 108 85.5 C112 82, 113 75, 114 68 C115 71, 116 76, 117 81 C119 85, 123 86, 127 85 C131 82, 132 76, 133 71 C134 74, 135 78, 136 82 C139 85, 144 85, 149 84"
                    fill="none" stroke="#4A3525" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>

              <g>
                <ellipse cx="97" cy="31" rx="9" ry="5.4" transform="rotate(-14 97 31)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.55"/>
                <ellipse cx="83" cy="35" rx="9" ry="5.4" transform="rotate(-26 83 35)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.55"/>
                <ellipse cx="70" cy="45" rx="8.8" ry="5.3" transform="rotate(-44 70 45)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.55"/>
                <ellipse cx="61" cy="59" rx="8.2" ry="5.0" transform="rotate(-64 61 59)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.55"/>
                <ellipse cx="57" cy="75" rx="7.6" ry="4.8" transform="rotate(-80 57 75)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.55"/>

                <ellipse cx="123" cy="31" rx="9" ry="5.4" transform="rotate(14 123 31)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.55"/>
                <ellipse cx="137" cy="35" rx="9" ry="5.4" transform="rotate(26 137 35)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.55"/>
                <ellipse cx="150" cy="45" rx="8.8" ry="5.3" transform="rotate(44 150 45)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.55"/>
                <ellipse cx="159" cy="59" rx="8.2" ry="5.0" transform="rotate(64 159 59)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.55"/>
                <ellipse cx="163" cy="75" rx="7.6" ry="4.8" transform="rotate(80 163 75)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.55"/>
              </g>

              <g transform="translate(72, 34)">
                <circle cx="0" cy="-4.2" r="3.1" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                <circle cx="4" cy="-1.2" r="3.1" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                <circle cx="2.5" cy="3.5" r="3.1" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                <circle cx="-2.5" cy="3.5" r="3.1" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                <circle cx="-4" cy="-1.2" r="3.1" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                <circle cx="0" cy="0" r="2.6" fill="#F8DC8A" stroke="#4A3525" stroke-width="0.95"/>
              </g>
              <g transform="translate(148, 34)">
                <circle cx="0" cy="-4.2" r="3.1" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                <circle cx="4" cy="-1.2" r="3.1" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                <circle cx="2.5" cy="3.5" r="3.1" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                <circle cx="-2.5" cy="3.5" r="3.1" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                <circle cx="-4" cy="-1.2" r="3.1" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                <circle cx="0" cy="0" r="2.6" fill="#F8DC8A" stroke="#4A3525" stroke-width="0.95"/>
              </g>
            `
          },
          {
            id: "hair-messy-cloud-bun",
            name: "Tóc Búi Cao Lơi Mái Bay",
            style: "Thanh thoát tự nhiên (Ảnh 2)",
            tier: "rare",
            price: 1100000,
            customSvg: true,
            gradY2: 152,
            anchors: { crownY: -6, clipPos: { x: 147, y: 54, rot: 22 }, twinPos: [{ x: 87, y: 24, rot: -16 }, { x: 133, y: 24, rot: 16 }], backBowY: 22 },
            back: `
              <path d="M87 28 C80 14, 91 2, 108 1 C124 0, 139 10, 134 26 C127 31, 94 31, 87 28 Z"
                    fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M93 13 C88 4, 101 -2, 114 3 C106 5, 99 8, 95 14 Z"
                    fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M130 14 C138 11, 143 16, 140 22 C136 19.5, 133 19, 130 21 Z"
                    fill="__H_MAIN__" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M94 17 C101 8, 116 7, 125 14 C129 18, 125 24, 115 25 M99 23 C105 16, 115 15, 122 19 M101 8 C108 5, 116 5, 122 8"
                    stroke="__H_DARK__" stroke-width="1.3" stroke-linecap="round" opacity="0.44" fill="none"/>
              <path d="M98 11 C105 7, 115 7, 122 10" stroke="__H_HI__" stroke-width="2.0" stroke-linecap="round" opacity="0.6" fill="none"/>

              <path d="M55 95 C54 52, 74 26, 110 25 C146 26, 166 52, 165 95 C164 118, 152 135, 134 140 H86 C68 135, 56 118, 55 95 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M68 128 C61 134, 62 142, 68 147 C66 141, 67 136, 71 132 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M152 128 C159 134, 158 142, 152 147 C154 141, 153 136, 149 132 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
              <ellipse cx="110" cy="138" rx="30" ry="10" fill="url(#bmHairAO___UID__)"/>
            `,
            front: `
              <path d="M55 96 C53 56, 72 25, 110 24 C148 25, 167 56, 165 96
                       L154 96 C153 89, 150 82, 145 77
                       C138 71, 129 66, 120 62 C121 69, 124 76, 129 81
                       C121 79, 115 73, 112 65 C110 71, 108 77, 104 80
                       C104 73, 105 66, 107 60 C98 64, 88 70, 79 78
                       C73 83, 68 89, 66 96 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="none"/>

              <path d="M107 58 C95 62, 81 71, 71 85 C65 95, 62 108, 66 122 C60 120, 56 109, 57 94 C59 77, 68 62, 84 53 C94 48, 103 49, 107 58 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M113 58 C125 62, 139 71, 149 85 C155 95, 158 108, 154 122 C160 120, 164 109, 163 94 C161 77, 152 62, 136 53 C126 48, 117 49, 113 58 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M62 114 C57 123, 59 133, 66 138 C63 131, 63 124, 65 117"
                    fill="none" stroke="#4A3525" stroke-width="1.55" stroke-linecap="round"/>
              <path d="M158 114 C163 123, 161 133, 154 138 C157 131, 157 124, 155 117"
                    fill="none" stroke="#4A3525" stroke-width="1.55" stroke-linecap="round"/>

              <path d="M70 70 C76 50, 88 35, 102 27 M86 58 C92 43, 99 32, 107 26 M113 26 C121 32, 128 43, 134 58 M118 27 C132 35, 144 50, 150 70 M61 84 C64 62, 74 42, 90 30 M159 84 C156 62, 146 42, 130 30"
                    stroke="__H_DARK__" stroke-width="1.2" stroke-linecap="round" opacity="0.44" fill="none"/>

              <path d="M70 50 C84 36, 136 36, 150 50 C145 55, 132 45, 110 45 C88 45, 75 55, 70 50 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.34"/>
              <circle cx="88" cy="44" r="2.2" fill="__H_SPEC__" opacity="0.45"/>
              <circle cx="132" cy="44" r="2.2" fill="__H_SPEC__" opacity="0.45"/>

              <path d="M55 96 C53 56, 72 25, 110 24 C148 25, 167 56, 165 96"
                    fill="none" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M107 60 C105 66, 104 73, 104 80 C108 77, 110 71, 112 65 C115 73, 121 79, 129 81 C124 76, 121 69, 120 62"
                    fill="none" stroke="#4A3525" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
            `
          },
          {
            id: "hair-fluffy-flip-bob",
            name: "Tóc Bob Đám Mây Đuôi Vểnh",
            style: "Bồng bềnh tinh nghịch (Ảnh 2)",
            tier: "rare",
            price: 1250000,
            customSvg: true,
            gradY2: 162,
            anchors: { crownY: -1, clipPos: { x: 149, y: 54, rot: 20 }, twinPos: [{ x: 54, y: 72, rot: -20 }, { x: 166, y: 72, rot: 20 }], backBowY: 40 },
            back: `
              <path d="M46 98
                       C40 112, 41 124, 34 134
                       C30 140, 32 147, 42 148
                       C40 151, 45 155, 54 152
                       C61 155, 70 155, 79 152
                       C90 155, 130 155, 141 152
                       C150 155, 160 156, 168 152
                       C177 154, 184 150, 182 145
                       C190 143, 191 135, 184 128
                       C178 120, 180 108, 174 96
                       C171 52, 152 24, 110 26
                       C68 24, 49 52, 46 98 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M38 126 C29 130, 27 139, 36 144 C35 139, 37 134, 41 130 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M182 126 C191 130, 193 139, 184 144 C185 139, 183 134, 179 130 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              <ellipse cx="110" cy="144" rx="40" ry="12" fill="url(#bmHairAO___UID__)"/>

              <path d="M51 114 C46 127, 45 138, 52 148 M60 124 C59 136, 63 145, 70 150 M169 114 C174 127, 175 138, 168 148 M160 124 C161 136, 157 145, 150 150"
                    stroke="__H_DARK__" stroke-width="1.3" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M47 108 C42 120, 42 130, 47 139 M173 108 C178 120, 178 130, 173 139"
                    stroke="__H_HI__" stroke-width="2.1" stroke-linecap="round" opacity="0.50" fill="none"/>
            `,
            front: `
              <path d="M70 84 C88 86, 130 85, 150 83 L149 78 C130 80, 88 81, 71 79 Z" fill="#4A3525" opacity="0.09"/>

              <path d="M46 100
                       C43 72, 48 48, 64 34
                       C77 23, 96 20, 110 26
                       C124 20, 144 23, 158 36
                       C173 50, 177 74, 174 100
                       L154 98 C154 90, 152 84, 148 79
                       C142 82, 136 81, 132 76 C130 72, 129 68, 128 65 C127 72, 125 79, 119 82
                       C114 82.5, 110 79, 108 73 C106 78, 102 82.5, 96 82.5
                       C92 81.5, 89 77, 88 71 C86 77, 82 82, 76 82
                       C71 81, 68 77, 67 73 C65 81, 65 89, 66 96 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="none"/>

              <path d="M66 80 C61 89, 60 101, 64 111 C67 104, 67 94, 69 84 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M153 78 C159 94, 159 114, 150 128 C156 130, 164 125, 168 115 C172 103, 171 88, 164 76 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.85" stroke-linejoin="round"/>

              <path d="M108 26 C106 38, 106 52, 108 68 M92 32 C86 45, 84 58, 86 71 M126 32 C131 45, 132 58, 130 70 M72 44 C64 56, 59 72, 57 90 M148 44 C157 56, 162 72, 164 90"
                    stroke="__H_DARK__" stroke-width="1.2" stroke-linecap="round" opacity="0.40" fill="none"/>

              <path d="M64 54 C78 41, 98 39, 110 44 C122 39, 142 41, 156 54 L152 60 C139 49, 122 47, 110 51 C98 47, 81 49, 68 60 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.33"/>
              <ellipse cx="86" cy="48" rx="4.5" ry="2.1" transform="rotate(-14 86 48)" fill="url(#bmHairSpotHi___UID__)" opacity="0.48"/>
              <ellipse cx="134" cy="48" rx="4.5" ry="2.1" transform="rotate(14 134 48)" fill="url(#bmHairSpotHi___UID__)" opacity="0.48"/>

              <path d="M46 100 C43 72, 48 48, 64 34 C77 23, 96 20, 110 26 C124 20, 144 23, 158 36 C173 50, 177 74, 174 100"
                    fill="none" stroke="#4A3525" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M67 73 C68 77, 71 81, 76 82 C82 82, 86 77, 88 71 C89 77, 92 81.5, 96 82.5 C102 82.5, 106 78, 108 73 C110 79, 114 82.5, 119 82 C125 79, 127 72, 128 65 C129 68, 130 72, 132 76 C136 81, 142 82, 148 79"
                    fill="none" stroke="#4A3525" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              <path class="bm-hair-ahoge" d="M109 25 C106 16, 114 10, 121 14 C115 15, 112 19, 111 25 Z" fill="__H_MAIN__" stroke="#4A3525" stroke-width="1.6" stroke-linejoin="round"/>
              <path class="bm-hair-ahoge" d="M106 25 C102 18, 97 16, 94 19 C98 19, 102 22, 104 25 Z" fill="__H_HI__" stroke="#4A3525" stroke-width="1.35" stroke-linejoin="round"/>
            `
          },
          {
            id: "hair-puffy-ribbon-twins",
            name: "Tóc Hai Chùm Cao Phồng Ruy Băng",
            style: "Năng động đáng yêu (Ảnh 2)",
            tier: "rare",
            price: 1450000,
            customSvg: true,
            gradY2: 184,
            anchors: { crownY: 0, clipPos: { x: 145, y: 58, rot: 20 }, twinPos: [{ x: 60, y: 46, rot: -32 }, { x: 160, y: 46, rot: 32 }], backBowY: 40 },
            back: `
              <path d="M62 46
                       C42 36, 22 50, 19 80
                       C16 106, 19 136, 17 164
                       C24 174, 34 178, 41 172
                       C41 165, 42 160, 44 156
                       C46 165, 51 173, 58 175
                       C61 167, 61 158, 59 149
                       C64 155, 69 156, 72 150
                       C64 132, 62 108, 63 82
                       C64 66, 65 54, 62 46 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M48 52 C33 66, 29 98, 28 134 C27 150, 29 162, 33 171 M54 62 C44 82, 43 114, 46 148 C48 158, 51 166, 55 172 M38 56 C24 74, 22 104, 22 138"
                    stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M35 56 C26 68, 23 86, 24 106" stroke="__H_HI__" stroke-width="2.2" stroke-linecap="round" opacity="0.52" fill="none"/>

              <path d="M158 46
                       C178 36, 198 50, 201 80
                       C204 106, 201 136, 203 164
                       C196 174, 186 178, 179 172
                       C179 165, 178 160, 176 156
                       C174 165, 169 173, 162 175
                       C159 167, 159 158, 161 149
                       C156 155, 151 156, 148 150
                       C156 132, 158 108, 157 82
                       C156 66, 155 54, 158 46 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M172 52 C187 66, 191 98, 192 134 C193 150, 191 162, 187 171 M166 62 C176 82, 177 114, 174 148 C172 158, 169 166, 165 172 M182 56 C196 74, 198 104, 198 138"
                    stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M185 56 C194 68, 197 86, 196 106" stroke="__H_HI__" stroke-width="2.2" stroke-linecap="round" opacity="0.52" fill="none"/>

              <path d="M54 94 C54 122, 64 138, 84 142 H136 C156 138, 166 122, 166 94 C166 50, 146 27, 110 31 C74 27, 54 50, 54 94 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <ellipse cx="110" cy="140" rx="32" ry="10.5" fill="url(#bmHairAO___UID__)"/>
            `,
            front: `
              <path d="M54 96 C51 60, 60 32, 82 25 C94 21, 104 25, 110 33 C116 25, 126 21, 138 25 C160 32, 169 60, 166 96
                       L154 96 C153 89, 151 84, 147 81
                       C140 85, 131 86, 123 82 C117 79, 113 73, 110 66
                       C107 73, 103 79, 97 82 C89 86, 80 85, 73 81
                       C69 84, 67 89, 66 96 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="none"/>

              <path d="M67 81 C60 95, 61 112, 68 125 C71 120, 70 107, 71 92 C70 87, 69 83, 67 81 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M153 81 C160 95, 159 112, 152 125 C149 120, 150 107, 149 92 C150 87, 151 83, 153 81 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>

              <path d="M110 33 V66 M96 34 C82 38, 69 44, 61 50 M124 34 C138 38, 151 44, 159 50 M98 46 C89 56, 81 68, 76 81 M122 46 C131 56, 139 68, 144 81"
                    stroke="__H_DARK__" stroke-width="1.2" stroke-linecap="round" opacity="0.42" fill="none"/>

              <path d="M69 55 C78 44, 92 41, 104 46 C96 49, 85 54, 75 62 Z" fill="url(#bmHairAnimeHi___UID__)" opacity="0.34"/>
              <path d="M151 55 C142 44, 128 41, 116 46 C124 49, 135 54, 145 62 Z" fill="url(#bmHairAnimeHi___UID__)" opacity="0.34"/>
              <circle cx="86" cy="51" r="2.0" fill="__H_SPEC__" opacity="0.46"/>
              <circle cx="134" cy="51" r="2.0" fill="__H_SPEC__" opacity="0.46"/>

              <path d="M54 96 C51 60, 60 32, 82 25 C94 21, 104 25, 110 33 C116 25, 126 21, 138 25 C160 32, 169 60, 166 96"
                    fill="none" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M73 81 C80 85, 89 86, 97 82 C103 79, 107 73, 110 66 C113 73, 117 79, 123 82 C131 86, 140 85, 147 81"
                    fill="none" stroke="#4A3525" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>

              <g transform="translate(61, 46) rotate(-30)">
                <path d="M-2 0 C-7 -12, -13 -11, -9 -1 C-7 3, -3 3, -1 1 Z" fill="#F5C6D2" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
                <path d="M2 0 C7 -12, 13 -11, 9 -1 C7 3, 3 3, 1 1 Z" fill="#F5C6D2" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
                <circle cx="0" cy="1.5" r="2.6" fill="#E39AA9" stroke="#4A3525" stroke-width="1.25"/>
              </g>
              <g transform="translate(159, 46) rotate(30)">
                <path d="M-2 0 C-7 -12, -13 -11, -9 -1 C-7 3, -3 3, -1 1 Z" fill="#F5C6D2" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
                <path d="M2 0 C7 -12, 13 -11, 9 -1 C7 3, 3 3, 1 1 Z" fill="#F5C6D2" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
                <circle cx="0" cy="1.5" r="2.6" fill="#E39AA9" stroke="#4A3525" stroke-width="1.25"/>
              </g>
            `
          },
          {
            id: "hair-milkmaid-loop-braids",
            name: "Tóc Tết Quai Nón Mái Bằng",
            style: "Cổ điển tiểu thư (Ảnh 2)",
            tier: "legend",
            price: 1750000,
            customSvg: true,
            gradY2: 160,
            anchors: { crownY: -2, clipPos: { x: 150, y: 50, rot: 26 }, twinPos: [{ x: 56, y: 58, rot: -32 }, { x: 164, y: 58, rot: 32 }], backBowY: 36 },
            back: `
              <path d="M52 94 C52 120, 62 136, 82 141 H138 C158 136, 168 120, 168 94 C168 48, 146 25, 110 25 C74 25, 52 48, 52 94 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <ellipse cx="110" cy="138" rx="33" ry="10.5" fill="url(#bmHairAO___UID__)"/>

              <g>
                <ellipse cx="56" cy="116" rx="7.6" ry="5.6" transform="rotate(78 56 116)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.8"/>
                <ellipse cx="59" cy="128" rx="7.8" ry="5.8" transform="rotate(62 59 128)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.8"/>
                <ellipse cx="66" cy="139" rx="8.0" ry="5.8" transform="rotate(38 66 139)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.8"/>
                <ellipse cx="77" cy="146" rx="8.0" ry="5.6" transform="rotate(14 77 146)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.8"/>
                <ellipse cx="89" cy="145" rx="7.4" ry="5.2" transform="rotate(-12 89 145)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.75"/>
                <path d="M53 118 L60 122 M56 130 L64 134 M64 141 L73 144 M76 148 L84 144"
                      stroke="__H_DARK__" stroke-width="1.2" stroke-linecap="round" opacity="0.46"/>
              </g>

              <g>
                <ellipse cx="164" cy="116" rx="7.6" ry="5.6" transform="rotate(-78 164 116)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.8"/>
                <ellipse cx="161" cy="128" rx="7.8" ry="5.8" transform="rotate(-62 161 128)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.8"/>
                <ellipse cx="154" cy="139" rx="8.0" ry="5.8" transform="rotate(-38 154 139)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.8"/>
                <ellipse cx="143" cy="146" rx="8.0" ry="5.6" transform="rotate(-14 143 146)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.8"/>
                <ellipse cx="131" cy="145" rx="7.4" ry="5.2" transform="rotate(12 131 145)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.75"/>
                <path d="M167 118 L160 122 M164 130 L156 134 M156 141 L147 144 M144 148 L136 144"
                      stroke="__H_DARK__" stroke-width="1.2" stroke-linecap="round" opacity="0.46"/>
              </g>
            `,
            front: `
              <path d="M68 87 C88 89.5, 132 89.5, 152 87 L151 81 C132 83.5, 88 83.5, 69 81 Z" fill="#4A3525" opacity="0.11"/>

              <path d="M52 96 C50 52, 72 24, 110 24 C148 24, 170 52, 168 96
                       L154 96 C153 89, 151 85, 148 84
                       C142 85.8, 135 86.2, 129 85.8 C128 80, 127 75, 126 72 C125 77, 124 82, 123 86
                       C117 86.8, 111 86.8, 105 86.5 C104 81, 103 76, 102 72 C101 77, 100 82, 99 86
                       C93 86.4, 87 86.2, 82 85.5 C81 80, 80 76, 79 73 C78 78, 76 82, 72 84
                       C68 85, 66 90, 66 96 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="none"/>

              <path d="M67 80 C60 95, 60 112, 68 124 C72 119, 70 105, 71 88 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M153 80 C160 95, 160 112, 152 124 C148 119, 150 105, 149 88 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.8" stroke-linejoin="round"/>

              <path d="M88 46 C86 58, 86 72, 87 84 M112 44 C112 58, 112 72, 112 85 M135 46 C137 58, 137 72, 136 84"
                    stroke="__H_DARK__" stroke-width="1.2" stroke-linecap="round" opacity="0.40" fill="none"/>

              <path d="M72 62 C88 53, 132 53, 148 62 L145 68 C131 60, 89 60, 75 68 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.35"/>
              <ellipse cx="94" cy="59" rx="4.5" ry="2.0" fill="url(#bmHairSpotHi___UID__)" opacity="0.48"/>
              <ellipse cx="126" cy="59" rx="4.5" ry="2.0" fill="url(#bmHairSpotHi___UID__)" opacity="0.48"/>

              <path d="M52 96 C50 52, 72 24, 110 24 C148 24, 170 52, 168 96"
                    fill="none" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M72 84 C76 82, 78 78, 79 73 C80 76, 81 80, 82 85.5 C87 86.2, 93 86.4, 99 86 C100 82, 101 77, 102 72 C103 76, 104 81, 105 86.5 C111 86.8, 117 86.8, 123 86 C124 82, 125 77, 126 72 C127 75, 128 80, 129 85.8 C135 86.2, 142 85.8, 148 84"
                    fill="none" stroke="#4A3525" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>

              <g>
                <ellipse cx="62" cy="54" rx="8.2" ry="5.4" transform="rotate(-48 62 54)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.6"/>
                <ellipse cx="75" cy="39" rx="9.0" ry="5.8" transform="rotate(-29 75 39)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.6"/>
                <ellipse cx="92" cy="30" rx="9.4" ry="6.0" transform="rotate(-12 92 30)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.6"/>
                <ellipse cx="110" cy="28" rx="9.6" ry="6.0" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.6"/>
                <ellipse cx="128" cy="30" rx="9.4" ry="6.0" transform="rotate(12 128 30)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.6"/>
                <ellipse cx="145" cy="39" rx="9.0" ry="5.8" transform="rotate(29 145 39)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.6"/>
                <ellipse cx="158" cy="54" rx="8.2" ry="5.4" transform="rotate(48 158 54)" fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="1.6"/>
              </g>

              <g transform="translate(56, 58) rotate(-32)">
                <path d="M0 0 C-7 -6, -11 -2, -9 3 C-7 6, -3 5, 0 1.5 Z" fill="#F6D0DC" stroke="#4A3525" stroke-width="1.25"/>
                <path d="M0 0 C7 -6, 11 -2, 9 3 C7 6, 3 5, 0 1.5 Z" fill="#F6D0DC" stroke="#4A3525" stroke-width="1.25"/>
                <circle cx="0" cy="1" r="2.1" fill="#E399A8" stroke="#4A3525" stroke-width="1.05"/>
              </g>
              <g transform="translate(164, 58) rotate(32)">
                <path d="M0 0 C-7 -6, -11 -2, -9 3 C-7 6, -3 5, 0 1.5 Z" fill="#F6D0DC" stroke="#4A3525" stroke-width="1.25"/>
                <path d="M0 0 C7 -6, 11 -2, 9 3 C7 6, 3 5, 0 1.5 Z" fill="#F6D0DC" stroke="#4A3525" stroke-width="1.25"/>
                <circle cx="0" cy="1" r="2.1" fill="#E399A8" stroke="#4A3525" stroke-width="1.05"/>
              </g>
            `
          },
          {
            id: "hair-asymmetric-beret-wave",
            name: "Tóc Sóng Dài Hất Lệch Vai",
            style: "Lãng mạn Paris (Ảnh 2)",
            tier: "legend",
            price: 1850000,
            customSvg: true,
            gradY2: 220,
            anchors: { crownY: -1, clipPos: { x: 149, y: 56, rot: 22 }, twinPos: [{ x: 56, y: 74, rot: -20 }, { x: 162, y: 74, rot: 20 }], backBowY: 40 },
            back: `
              <path d="M51 94
                       C40 110, 32 126, 36 144
                       C39 156, 28 168, 32 184
                       C35 196, 29 208, 37 217
                       C46 218, 53 212, 57 204
                       C59 213, 66 220, 77 219
                       C82 211, 83 202, 82 193
                       C89 199, 97 199, 102 192
                       C96 181, 95 168, 99 156
                       C110 154, 128 154, 142 152
                       C152 150, 162 143, 167 132
                       C171 121, 171 108, 169 94
                       C167 50, 146 25, 110 25
                       C74 25, 53 50, 51 94 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M36 138 C24 148, 24 162, 35 168 C33 160, 34 152, 38 145 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M33 178 C22 190, 25 204, 37 208 C34 200, 35 192, 38 184 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M162 132 C170 140, 170 152, 160 158 C161 151, 160 144, 156 138 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M68 128 C84 142, 138 142, 154 128 C154 142, 144 152, 114 154 C88 155, 74 148, 68 128 Z"
                    fill="url(#bmHairAO___UID__)"/>
              <path d="M54 110 C42 132, 54 154, 44 180 C39 194, 42 206, 49 213
                       M66 122 C56 146, 68 168, 62 192 C60 202, 66 211, 74 215
                       M80 138 C76 158, 82 176, 91 191
                       M158 110 C156 125, 148 138, 134 146"
                    stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M44 142 C41 154, 44 164, 48 172 M42 184 C41 194, 44 202, 50 207"
                    stroke="__H_HI__" stroke-width="2.2" stroke-linecap="round" opacity="0.50" fill="none"/>
            `,
            front: `
              <path d="M51 98 C49 54, 71 25, 110 25 C148 25, 170 52, 169 96
                       L155 96 C155 86, 152 75, 145 66
                       C140 60, 134 55, 128 53
                       C117 58, 104 65, 91 74
                       C81 81, 73 89, 66 98 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="none"/>
              <path d="M68 94 C78 82, 98 67, 128 54 L130 58 C101 71, 82 86, 72 97 Z" fill="#4A3525" opacity="0.10"/>

              <path d="M128 52 C108 55, 86 67, 73 85 C62 101, 56 122, 60 144 C52 146, 46 136, 46 118 C46 95, 55 68, 76 50 C92 36, 115 36, 128 52 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M129 53 C141 58, 151 69, 156 84 C160 95, 160 107, 155 117 C163 114, 168 102, 167 86 C166 68, 156 51, 140 45 C134 43, 130 47, 129 53 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M154 114 C156 122, 154 130, 148 135" fill="none" stroke="#4A3525" stroke-width="1.45" stroke-linecap="round"/>

              <path d="M129 31 C129 39, 129 46, 128 53
                       M116 36 C96 47, 79 64, 67 86
                       M104 42 C84 55, 68 74, 57 98
                       M136 40 C147 50, 156 64, 161 82"
                    stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.44" fill="none"/>

              <path d="M64 68 C74 52, 96 40, 120 39 C112 45, 96 52, 82 62 C74 68, 68 74, 64 78 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.34"/>
              <path d="M135 45 C144 48, 152 55, 157 65 C150 58, 143 52, 135 49 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.30"/>
              <ellipse cx="90" cy="54" rx="5.0" ry="2.2" transform="rotate(-28 90 54)" fill="url(#bmHairSpotHi___UID__)" opacity="0.48"/>
              <circle cx="145" cy="54" r="1.9" fill="__H_SPEC__" opacity="0.42"/>

              <path d="M51 98 C49 54, 71 25, 110 25 C148 25, 170 52, 169 96"
                    fill="none" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round"/>
              <path class="bm-hair-ahoge" d="M127 26 C125 18, 132 14, 138 17 C133 18, 131 22, 130 26 Z"
                    fill="__H_MAIN__" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
            `
          },
          {
            id: "hair-curtain-low-braids",
            name: "Tóc Mái Bay Rẽ Ngôi Tết Thấp",
            style: "Nàng thơ cổ điển (Ảnh 2)",
            tier: "rare",
            price: 1550000,
            customSvg: true,
            gradY2: 214,
            anchors: { crownY: 0, clipPos: { x: 147, y: 58, rot: 22 }, twinPos: [{ x: 52, y: 190, rot: -14 }, { x: 168, y: 190, rot: 14 }], backBowY: 40 },
            back: `
              <path d="M52 94 C52 120, 62 136, 82 141 H138 C158 136, 168 120, 168 94 C168 48, 146 25, 110 29 C74 25, 52 48, 52 94 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <ellipse cx="110" cy="139" rx="34" ry="10.5" fill="url(#bmHairAO___UID__)"/>

              <g>
                <path d="M58 112 C45 120, 44 134, 54 141 C41 148, 40 162, 50 169 C39 175, 40 187, 50 192 L60 190 C68 182, 67 172, 61 166 C70 158, 70 145, 62 138 C71 129, 69 117, 62 110 Z"
                      fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M51 123 C57 128, 62 132, 65 136 M64 122 C57 129, 51 134, 48 139 M48 150 C55 156, 60 160, 63 164 M62 149 C55 156, 49 162, 46 167 M46 176 C53 181, 57 185, 60 188 M60 175 C53 181, 48 186, 47 190"
                      stroke="__H_DARK__" stroke-width="1.3" stroke-linecap="round" opacity="0.45" fill="none"/>
                <path d="M49 191 C41 198, 41 208, 49 214 C53 209, 55 204, 57 199 C59 205, 62 210, 66 208 C64 201, 62 195, 59 190 Z"
                      fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.8" stroke-linejoin="round"/>
                <rect x="46.5" y="187.5" width="14" height="4.8" rx="2.4" transform="rotate(-14 53.5 190)" fill="#C9DEC5" stroke="#4A3525" stroke-width="1.35"/>
              </g>

              <g>
                <path d="M162 112 C175 120, 176 134, 166 141 C179 148, 180 162, 170 169 C181 175, 180 187, 170 192 L160 190 C152 182, 153 172, 159 166 C150 158, 150 145, 158 138 C149 129, 151 117, 158 110 Z"
                      fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M169 123 C163 128, 158 132, 155 136 M156 122 C163 129, 169 134, 172 139 M172 150 C165 156, 160 160, 157 164 M158 149 C165 156, 171 162, 174 167 M174 176 C167 181, 163 185, 160 188 M160 175 C167 181, 172 186, 173 190"
                      stroke="__H_DARK__" stroke-width="1.3" stroke-linecap="round" opacity="0.45" fill="none"/>
                <path d="M171 191 C179 198, 179 208, 171 214 C167 209, 165 204, 163 199 C161 205, 158 210, 154 208 C156 201, 158 195, 161 190 Z"
                      fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.8" stroke-linejoin="round"/>
                <rect x="159.5" y="187.5" width="14" height="4.8" rx="2.4" transform="rotate(14 166.5 190)" fill="#C9DEC5" stroke="#4A3525" stroke-width="1.35"/>
              </g>
            `,
            front: `
              <path d="M51 96 C50 52, 72 24, 102 25 C106 25, 108 27, 110 31 C112 27, 114 25, 118 25 C148 24, 170 52, 169 96
                       L155 96 C155 83, 148 68, 134 59 C125 53, 117 50, 110 49
                       C103 50, 95 53, 86 59 C72 68, 65 83, 65 96 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="none"/>
              <path d="M67 89 C74 71, 91 55, 110 50 C129 55, 146 71, 153 89 L151 83 C142 66, 127 51, 110 46 C93 51, 78 66, 69 83 Z" fill="#4A3525" opacity="0.10"/>

              <path d="M110 48 C96 49, 80 61, 71 78 C64 92, 62 108, 66 121 C60 123, 52 117, 50 103 C48 84, 55 59, 74 43 C87 32, 102 33, 110 48 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M110 48 C124 49, 140 61, 149 78 C156 92, 158 108, 154 121 C160 123, 168 117, 170 103 C172 84, 165 59, 146 43 C133 32, 118 33, 110 48 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>

              <path d="M110 31 V48
                       M99 35 C82 47, 69 65, 61 88
                       M121 35 C138 47, 151 65, 159 88
                       M88 45 C73 59, 62 78, 57 101
                       M132 45 C147 59, 158 78, 163 101"
                    stroke="__H_DARK__" stroke-width="1.25" stroke-linecap="round" opacity="0.44" fill="none"/>

              <path d="M62 74 C67 56, 81 42, 100 39 C93 45, 83 54, 75 64 C70 70, 66 76, 63 82 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.33"/>
              <path d="M158 74 C153 56, 139 42, 120 39 C127 45, 137 54, 145 64 C150 70, 154 76, 157 82 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.33"/>
              <circle cx="80" cy="54" r="2.0" fill="__H_SPEC__" opacity="0.46"/>
              <circle cx="140" cy="54" r="2.0" fill="__H_SPEC__" opacity="0.46"/>

              <path d="M51 96 C50 52, 72 24, 102 25 C106 25, 108 27, 110 31 C112 27, 114 25, 118 25 C148 24, 170 52, 169 96"
                    fill="none" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            `
          },
          {
            id: "hair-half-twintail-wave",
            name: "Tóc Nửa Buộc Hai Chùm Sóng Dài",
            style: "Ngọt ngào tiểu thư (Ảnh 2)",
            tier: "legend",
            price: 2100000,
            customSvg: true,
            gradY2: 218,
            anchors: { crownY: 0, clipPos: { x: 146, y: 58, rot: 20 }, twinPos: [{ x: 60, y: 46, rot: -30 }, { x: 160, y: 46, rot: 30 }], backBowY: 40 },
            back: `
              <path d="M50 96
                       C44 122, 39 144, 43 168
                       C45 182, 41 196, 37 206
                       C47 208, 56 202, 62 192
                       C64 203, 71 213, 82 216
                       C88 208, 91 199, 93 190
                       C98 202, 104 211, 113 213
                       C117 206, 119 198, 121 190
                       C126 202, 134 212, 145 215
                       C151 207, 154 198, 155 189
                       C162 201, 171 209, 183 206
                       C178 196, 175 183, 177 168
                       C181 144, 176 122, 170 96
                       C168 48, 146 25, 110 29
                       C74 25, 52 48, 50 96 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M72 132 C88 148, 132 148, 148 132 L154 198 C130 208, 90 208, 66 198 Z"
                    fill="url(#bmHairAO___UID__)"/>
              <path d="M56 122 C50 148, 56 174, 50 202
                       M69 136 C66 162, 73 186, 80 210
                       M96 146 C96 170, 102 190, 110 208
                       M126 146 C128 170, 134 190, 142 210
                       M151 136 C154 162, 148 186, 164 204
                       M164 122 C170 148, 164 174, 173 198"
                    stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>

              <path d="M62 46
                       C42 40, 24 58, 22 88
                       C20 116, 28 142, 24 166
                       C32 169, 40 164, 44 154
                       C46 162, 52 167, 58 164
                       C55 144, 53 116, 56 88
                       C58 70, 63 56, 62 46 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M47 54 C33 70, 30 102, 34 136 C36 147, 36 156, 34 163 M52 68 C44 88, 44 118, 48 148"
                    stroke="__H_DARK__" stroke-width="1.3" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M37 58 C29 70, 27 86, 28 104" stroke="__H_HI__" stroke-width="2.0" stroke-linecap="round" opacity="0.52" fill="none"/>

              <path d="M158 46
                       C178 40, 196 58, 198 88
                       C200 116, 192 142, 196 166
                       C188 169, 180 164, 176 154
                       C174 162, 168 167, 162 164
                       C165 144, 167 116, 164 88
                       C162 70, 157 56, 158 46 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M173 54 C187 70, 190 102, 186 136 C184 147, 184 156, 186 163 M168 68 C176 88, 176 118, 172 148"
                    stroke="__H_DARK__" stroke-width="1.3" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M183 58 C191 70, 193 86, 192 104" stroke="__H_HI__" stroke-width="2.0" stroke-linecap="round" opacity="0.52" fill="none"/>
            `,
            front: `
              <path d="M68 87 C86 90, 134 90, 152 87 L151 81 C134 84, 86 84, 69 81 Z" fill="#4A3525" opacity="0.10"/>

              <path d="M52 96 C50 56, 62 30, 84 25 C96 22, 105 26, 110 33 C115 26, 124 22, 136 25 C158 30, 170 56, 168 96
                       L154 96 C153 88, 151 82, 146 79
                       C142 84, 136 86, 130 85 C127 80, 125 73, 124 67 C122 75, 119 83, 114 86
                       C110 87, 106 86.5, 103 84 C102 78, 101 72, 100 66 C98 74, 95 82, 89 85.5
                       C83 86.5, 78 84, 74 79 C69 82, 67 88, 66 96 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="none"/>

              <path d="M66 80 C59 95, 59 114, 67 128 C71 122, 70 107, 71 90 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M154 80 C161 95, 161 114, 153 128 C149 122, 150 107, 149 90 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.8" stroke-linejoin="round"/>

              <path d="M110 33 V62 M95 35 C81 40, 69 45, 62 50 M125 35 C139 40, 151 45, 158 50 M90 48 C87 60, 86 72, 86 83 M110 50 C110 62, 110 74, 109 84 M130 48 C133 60, 134 72, 134 83"
                    stroke="__H_DARK__" stroke-width="1.2" stroke-linecap="round" opacity="0.42" fill="none"/>

              <path d="M68 58 C80 48, 96 46, 108 51 C120 46, 136 48, 148 58 L145 64 C134 55, 120 53, 110 57 C100 53, 86 55, 75 64 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.34"/>
              <ellipse cx="87" cy="54" rx="4.4" ry="2.0" transform="rotate(-14 87 54)" fill="url(#bmHairSpotHi___UID__)" opacity="0.46"/>
              <ellipse cx="133" cy="54" rx="4.4" ry="2.0" transform="rotate(14 133 54)" fill="url(#bmHairSpotHi___UID__)" opacity="0.46"/>

              <path d="M52 96 C50 56, 62 30, 84 25 C96 22, 105 26, 110 33 C115 26, 124 22, 136 25 C158 30, 170 56, 168 96"
                    fill="none" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M74 79 C78 84, 83 86.5, 89 85.5 C95 82, 98 74, 100 66 C101 72, 102 78, 103 84 C106 86.5, 110 87, 114 86 C119 83, 122 75, 124 67 C125 73, 127 80, 130 85 C136 86, 142 84, 146 79"
                    fill="none" stroke="#4A3525" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>

              <g transform="translate(61, 46) rotate(-28)">
                <path d="M-2 2 L-8 14 L-2 12 L1 4 Z M2 2 L8 14 L2 12 L-1 4 Z" fill="#E6A6B5" stroke="#4A3525" stroke-width="1.25" stroke-linejoin="round"/>
                <path d="M0 0 C-10 -8, -16 -3, -14 4 C-11 9, -4 8, 0 2 Z" fill="#F8D5DF" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
                <path d="M0 0 C10 -8, 16 -3, 14 4 C11 9, 4 8, 0 2 Z" fill="#F8D5DF" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
                <circle cx="0" cy="1.2" r="2.8" fill="#E296A7" stroke="#4A3525" stroke-width="1.2"/>
              </g>
              <g transform="translate(159, 46) rotate(28)">
                <path d="M-2 2 L-8 14 L-2 12 L1 4 Z M2 2 L8 14 L2 12 L-1 4 Z" fill="#E6A6B5" stroke="#4A3525" stroke-width="1.25" stroke-linejoin="round"/>
                <path d="M0 0 C-10 -8, -16 -3, -14 4 C-11 9, -4 8, 0 2 Z" fill="#F8D5DF" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
                <path d="M0 0 C10 -8, 16 -3, 14 4 C11 9, 4 8, 0 2 Z" fill="#F8D5DF" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
                <circle cx="0" cy="1.2" r="2.8" fill="#E296A7" stroke="#4A3525" stroke-width="1.2"/>
              </g>
            `
          },
          {
            id: "hair-drill-ojoy-curls",
            name: "Tóc Lọn Xoăn Ống Tiểu Thư",
            style: "Hoàng gia Ojousama",
            tier: "legend",
            price: 2450000,
            customSvg: true,
            gradY2: 218,
            anchors: { crownY: 0, clipPos: { x: 147, y: 56, rot: 22 }, twinPos: [{ x: 54, y: 84, rot: -24 }, { x: 166, y: 84, rot: 24 }], backBowY: 40 },
            back: `
              <path d="M51 94 C51 122, 62 140, 84 144 H136 C158 140, 169 122, 169 94 C169 46, 146 24, 110 24 C74 24, 51 46, 51 94 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.2" stroke-linejoin="round"/>
              <ellipse cx="110" cy="141" rx="34" ry="10.5" fill="url(#bmHairAO___UID__)"/>

              <g>
                <path d="M40 120 L55 128 L37 154 L53 162 L39 186 L50 192" stroke="__H_DARK__" stroke-width="9" stroke-linecap="round" opacity="0.42" fill="none"/>
                <path d="M35 186 C30 196, 33 210, 42 217 C45 210, 48 202, 50 194 C45 190, 40 187, 35 186 Z"
                      fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
                <path d="M32 158 C23 168, 25 184, 38 193 C46 197, 54 192, 55 183 C47 181, 39 175, 37 166 Z"
                      fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
                <path d="M34 126 C21 136, 22 155, 36 166 C47 173, 59 168, 60 156 C50 154, 41 146, 40 135 Z"
                      fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
                <path d="M55 86 C33 90, 21 108, 29 126 C37 140, 56 142, 64 130 C56 126, 48 118, 49 107 C51 98, 57 92, 62 88 Z"
                      fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M35 104 C33 114, 37 123, 46 129 M31 140 C30 149, 34 157, 43 162 M33 171 C33 178, 37 184, 43 188"
                      stroke="__H_SPEC__" stroke-width="2.1" stroke-linecap="round" opacity="0.52" fill="none"/>
                <path d="M43 96 C38 106, 41 117, 50 124 M37 134 C35 144, 39 152, 48 158"
                      stroke="__H_DARK__" stroke-width="1.2" stroke-linecap="round" opacity="0.40" fill="none"/>
                <g transform="translate(55, 86) rotate(-22)">
                  <path d="M0 0 C-10 -8, -16 -3, -13 4 C-10 8, -4 7, 0 2 Z M0 0 C10 -8, 16 -3, 13 4 C10 8, 4 7, 0 2 Z" fill="#8C3E58" stroke="#4A3525" stroke-width="1.4" stroke-linejoin="round"/>
                  <circle cx="0" cy="1.5" r="2.7" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                </g>
              </g>

              <g>
                <path d="M180 120 L165 128 L183 154 L167 162 L181 186 L170 192" stroke="__H_DARK__" stroke-width="9" stroke-linecap="round" opacity="0.42" fill="none"/>
                <path d="M185 186 C190 196, 187 210, 178 217 C175 210, 172 202, 170 194 C175 190, 180 187, 185 186 Z"
                      fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
                <path d="M188 158 C197 168, 195 184, 182 193 C174 197, 166 192, 165 183 C173 181, 181 175, 183 166 Z"
                      fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
                <path d="M186 126 C199 136, 198 155, 184 166 C173 173, 161 168, 160 156 C170 154, 179 146, 180 135 Z"
                      fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
                <path d="M165 86 C187 90, 199 108, 191 126 C183 140, 164 142, 156 130 C164 126, 172 118, 171 107 C169 98, 163 92, 158 88 Z"
                      fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M185 104 C187 114, 183 123, 174 129 M189 140 C190 149, 186 157, 177 162 M187 171 C187 178, 183 184, 177 188"
                      stroke="__H_SPEC__" stroke-width="2.1" stroke-linecap="round" opacity="0.52" fill="none"/>
                <path d="M177 96 C182 106, 179 117, 170 124 M183 134 C185 144, 181 152, 172 158"
                      stroke="__H_DARK__" stroke-width="1.2" stroke-linecap="round" opacity="0.40" fill="none"/>
                <g transform="translate(165, 86) rotate(22)">
                  <path d="M0 0 C-10 -8, -16 -3, -13 4 C-10 8, -4 7, 0 2 Z M0 0 C10 -8, 16 -3, 13 4 C10 8, 4 7, 0 2 Z" fill="#8C3E58" stroke="#4A3525" stroke-width="1.4" stroke-linejoin="round"/>
                  <circle cx="0" cy="1.5" r="2.7" fill="#FFFDF8" stroke="#4A3525" stroke-width="1.15"/>
                </g>
              </g>
            `,
            front: `
              <path d="M51 96 C49 48, 72 24, 110 24 C148 24, 171 48, 169 96
                       L154 96 C153 89, 151 85, 146 85.5
                       C137 86.5, 127 86, 119 83.5 C117 78, 116 73, 115 69 C114 75, 112 81, 108 83.5
                       C100 83, 92 81, 86 78 C85 74, 84 70, 83 67 C82 72, 79 77, 74 79
                       C69 81, 66 88, 66 96 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="none"/>
              <path d="M72 82 C94 87, 126 90, 148 88 L147 83 C126 85, 94 82, 73 77 Z" fill="#4A3525" opacity="0.10"/>

              <path d="M66 79 C59 95, 59 116, 68 131 C73 137, 79 139, 84 136 C77 132, 72 123, 71 108 C70 96, 71 86, 72 80 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.85" stroke-linejoin="round"/>
              <path d="M154 80 C161 96, 161 117, 152 132 C147 138, 141 139, 136 136 C143 132, 148 123, 149 108 C150 96, 149 87, 148 82 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.85" stroke-linejoin="round"/>

              <path d="M89 31 C88 43, 86 55, 83 67 M98 36 C105 49, 111 60, 115 69 M114 34 C124 47, 132 64, 136 83 M78 44 C72 56, 68 68, 66 80"
                    stroke="__H_DARK__" stroke-width="1.2" stroke-linecap="round" opacity="0.42" fill="none"/>

              <path d="M68 55 C84 42, 108 39, 132 45 C141 48, 148 52, 153 58 L149 64 C143 58, 135 54, 126 51 C106 46, 86 49, 72 61 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.38"/>
              <ellipse cx="97" cy="49" rx="5.2" ry="2.2" transform="rotate(-10 97 49)" fill="url(#bmHairSpotHi___UID__)" opacity="0.52"/>
              <ellipse cx="129" cy="52" rx="4.4" ry="2.0" transform="rotate(14 129 52)" fill="url(#bmHairSpotHi___UID__)" opacity="0.48"/>

              <path d="M51 96 C49 48, 72 24, 110 24 C148 24, 171 48, 169 96"
                    fill="none" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M74 79 C79 77, 82 72, 83 67 C84 70, 85 74, 86 78 C92 81, 100 83, 108 83.5 C112 81, 114 75, 115 69 C116 73, 117 78, 119 83.5 C127 86, 137 86.5, 146 85.5"
                    fill="none" stroke="#4A3525" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
            `
          },
          {
            id: "hair-celestial-braid-halo",
            name: "Tóc Tiên Nữ Búi Mây Khoét Rỗng",
            style: "Thần tiên Endgame",
            tier: "legend",
            price: 2800000,
            customSvg: true,
            gradY2: 224,
            anchors: { crownY: -2, clipPos: { x: 147, y: 56, rot: 20 }, twinPos: [{ x: 64, y: 46, rot: -34 }, { x: 156, y: 46, rot: 34 }], backBowY: 36 },
            back: `
              <path fill-rule="evenodd" d="M68 44 C56 16, 26 14, 19 36 C12 56, 26 78, 48 76 C56 75, 63 68, 66 58 Z M52 46 C46 34, 34 34, 31 44 C29 53, 35 62, 44 61 C50 60, 53 53, 52 46 Z"
                    fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M57 32 C44 22, 27 28, 24 44 C22 56, 30 68, 43 70" stroke="__H_DARK__" stroke-width="1.3" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M51 25 C40 21, 30 25, 25 34" stroke="__H_SPEC__" stroke-width="2.0" stroke-linecap="round" opacity="0.54" fill="none"/>

              <path fill-rule="evenodd" d="M152 44 C164 16, 194 14, 201 36 C208 56, 194 78, 172 76 C164 75, 157 68, 154 58 Z M168 46 C174 34, 186 34, 189 44 C191 53, 185 62, 176 61 C170 60, 167 53, 168 46 Z"
                    fill="url(#bmHairOrb3D___UID__)" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M163 32 C176 22, 193 28, 196 44 C198 56, 190 68, 177 70" stroke="__H_DARK__" stroke-width="1.3" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M169 25 C180 21, 190 25, 195 34" stroke="__H_SPEC__" stroke-width="2.0" stroke-linecap="round" opacity="0.54" fill="none"/>

              <path d="M49 94
                       C37 120, 29 144, 34 170
                       C37 186, 26 202, 32 216
                       C42 222, 54 218, 61 208
                       C64 218, 73 224, 85 223
                       C90 215, 93 206, 95 196
                       C100 209, 107 219, 116 221
                       C121 213, 123 204, 124 195
                       C130 208, 138 219, 150 222
                       C156 213, 159 204, 160 194
                       C167 207, 177 219, 189 216
                       C195 202, 184 186, 186 170
                       C191 144, 183 120, 171 94
                       C169 47, 146 24, 110 27
                       C74 24, 51 47, 49 94 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M72 132 C88 148, 132 148, 148 132 L156 204 C130 214, 90 214, 64 204 Z"
                    fill="url(#bmHairAO___UID__)"/>

              <path d="M52 132 C44 152, 54 176, 74 192 C82 198, 92 202, 102 204"
                    fill="none" stroke="__H_DARK__" stroke-width="4.4" stroke-linecap="round" opacity="0.52"/>
              <path d="M52 132 C44 152, 54 176, 74 192 C82 198, 92 202, 102 204"
                    fill="none" stroke="__H_HI__" stroke-width="1.6" stroke-dasharray="3.5 3" stroke-linecap="round"/>
              <path d="M168 132 C176 152, 166 176, 146 192 C138 198, 128 202, 118 204"
                    fill="none" stroke="__H_DARK__" stroke-width="4.4" stroke-linecap="round" opacity="0.52"/>
              <path d="M168 132 C176 152, 166 176, 146 192 C138 198, 128 202, 118 204"
                    fill="none" stroke="__H_HI__" stroke-width="1.6" stroke-dasharray="3.5 3" stroke-linecap="round"/>

              <path d="M50 116 C39 142, 48 172, 40 206
                       M65 130 C58 158, 69 186, 79 216
                       M99 148 C98 174, 105 196, 113 216
                       M126 148 C128 174, 136 196, 146 217
                       M155 130 C162 158, 151 186, 168 208
                       M170 116 C181 142, 172 172, 181 206"
                    stroke="__H_DARK__" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>

              <path d="M62 46 L64 50 L68 50.6 L65 53 L65.8 57 L62 55 L58.2 57 L59 53 L56 50.6 L60 50 Z" fill="#FBE69F" stroke="#4A3525" stroke-width="1.15" stroke-linejoin="round"/>
              <path d="M158 46 L160 50 L164 50.6 L161 53 L161.8 57 L158 55 L154.2 57 L155 53 L152 50.6 L156 50 Z" fill="#FBE69F" stroke="#4A3525" stroke-width="1.15" stroke-linejoin="round"/>
              <path d="M40 75 C36 88, 35 100, 38 112 M180 75 C184 88, 185 100, 182 112"
                    stroke="#F4D78B" stroke-width="1.6" stroke-dasharray="1.5 4.2" stroke-linecap="round" fill="none"/>
              <circle cx="48" cy="176" r="2.1" fill="#FFFDF6" stroke="#C5A258" stroke-width="0.7"/>
              <circle cx="172" cy="176" r="2.1" fill="#FFFDF6" stroke="#C5A258" stroke-width="0.7"/>
            `,
            front: `
              <path d="M50 96 C48 50, 72 24, 102 25 C106 25, 109 27, 110 31 C111 27, 114 25, 118 25 C148 24, 172 50, 170 96
                       L155 96 C155 84, 148 71, 136 62 C127 56, 120 53, 114 53
                       C113 62, 112 72, 110 80 C108 72, 107 62, 106 53
                       C100 53, 93 56, 84 62 C72 71, 65 84, 65 96 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="none"/>
              <path d="M67 88 C75 72, 92 57, 106 54 L110 81 L114 54 C128 57, 145 72, 153 88 L151 82 C143 66, 127 52, 110 49 C93 52, 77 66, 69 82 Z" fill="#4A3525" opacity="0.09"/>

              <path d="M106 52 C92 54, 77 66, 68 83 C61 98, 60 116, 67 132 C70 139, 76 144, 82 145 C75 140, 70 131, 69 118 C67 104, 68 92, 72 82 C79 69, 93 58, 106 52 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M114 52 C128 54, 143 66, 152 83 C159 98, 160 116, 153 132 C150 139, 144 144, 138 145 C145 140, 150 131, 151 118 C153 104, 152 92, 148 82 C141 69, 127 58, 114 52 Z"
                    fill="url(#bmHairCustom___UID__)" stroke="#4A3525" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>

              <path d="M106 53 C107 62, 108 72, 110 80 C112 72, 113 62, 114 53"
                    fill="none" stroke="#4A3525" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M110 31 V52
                       M99 35 C83 46, 70 64, 61 88
                       M121 35 C137 46, 150 64, 159 88
                       M88 46 C74 60, 65 78, 60 100
                       M132 46 C146 60, 155 78, 160 100"
                    stroke="__H_DARK__" stroke-width="1.2" stroke-linecap="round" opacity="0.42" fill="none"/>

              <path d="M62 72 C68 53, 82 40, 101 38 C94 44, 84 52, 76 62 C70 69, 66 75, 63 80 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.36"/>
              <path d="M158 72 C152 53, 138 40, 119 38 C126 44, 136 52, 144 62 C150 69, 154 75, 157 80 Z"
                    fill="url(#bmHairAnimeHi___UID__)" opacity="0.36"/>
              <ellipse cx="83" cy="51" rx="4.4" ry="2.0" transform="rotate(-24 83 51)" fill="url(#bmHairSpotHi___UID__)" opacity="0.50"/>
              <ellipse cx="137" cy="51" rx="4.4" ry="2.0" transform="rotate(24 137 51)" fill="url(#bmHairSpotHi___UID__)" opacity="0.50"/>

              <path d="M50 96 C48 50, 72 24, 102 25 C106 25, 109 27, 110 31 C111 27, 114 25, 118 25 C148 24, 172 50, 170 96"
                    fill="none" stroke="#4A3525" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path class="bm-hair-ahoge" d="M109 29 C104 19, 96 15, 92 20 C98 20, 103 24, 107 29 Z" fill="__H_HI__" stroke="#4A3525" stroke-width="1.35" stroke-linejoin="round"/>
              <path class="bm-hair-ahoge" d="M111 29 C116 19, 124 15, 128 20 C122 20, 117 24, 113 29 Z" fill="__H_MAIN__" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
            `
          }
        ],

        // --- 3. NÓN & PHỤ KIỆN ĐẦU (7 MÓN) ---
        hat: [
          {
            id: "hat-none",
            name: "Không Đội Nón",
            style: "Tự nhiên",
            price: 0,
            svg: ``
          },
          {
            id: "hat-pink-bow",
            name: "Kẹp Nơ Ruy Băng Hồng",
            style: "Ngọt ngào",
            price: 70000,
            svg: `
              <g transform="translate(150, 44) rotate(24)">
                <path d="M-2 3 L-11 20 L-3 17 L1 5 Z" fill="#E8AAB6" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M2 3 L11 20 L3 17 L-1 5 Z" fill="#E8AAB6" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M0 0 C-11 -11, -20 -5, -18 4 C-15 11, -6 10, 0 2 Z" fill="#F6D1D8" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <path d="M0 0 C11 -11, 20 -5, 18 4 C15 11, 6 10, 0 2 Z" fill="#F6D1D8" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
                <path d="M-12 -1 C-8 -2, -5 0, -3 1 M12 -1 C8 -2, 5 0, 3 1" stroke="#FFFDF9" stroke-width="1.2" stroke-linecap="round" opacity="0.7"/>
                <circle cx="0" cy="1.5" r="3.8" fill="#E39CA7" stroke="#4A3525" stroke-width="1.5"/>
              </g>
            `
          },
          {
            id: "hat-big-bow-cream",
            name: "Nơ Bướm Lụa Kem To Bản",
            style: "Dễ thương bồng bềnh",
            price: 95000,
            svg: `
              <g transform="translate(110, 22)">
                <path d="M-4 3 C-16 -18, -42 -15, -40 2 C-38 15, -18 15, -4 6 Z" fill="#FBE8B8" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M4 3 C16 -18, 42 -15, 40 2 C38 15, 18 15, 4 6 Z" fill="#FBE8B8" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M-30 -2 C-22 -4, -14 0, -8 4 M30 -2 C22 -4, 14 0, 8 4" stroke="#D8B876" stroke-width="1.5" stroke-linecap="round" fill="none"/>
                <path d="M-28 -7 C-20 -10, -13 -8, -8 -4 M28 -7 C20 -10, 13 -8, 8 -4" stroke="#FFFDF9" stroke-width="1.6" stroke-linecap="round" opacity="0.72" fill="none"/>
                <ellipse cx="0" cy="4" rx="7.5" ry="6.2" fill="#F2D38E" stroke="#4A3525" stroke-width="2.0"/>
              </g>
            `
          },
          {
            id: "hat-beret",
            name: "Mũ Nồi Nâu Họa Sĩ",
            style: "Cổ điển có múi",
            closedCrown: true,
            price: 110000,
            svg: `
              <!-- Mũ nồi nâu múi phồng chuẩn ảnh mẫu 1: có nếp gấp múi, ánh bóng & vành ôm khít trán -->
              <path d="M47 56 C38 22, 68 -1, 108 -2 C148 -3, 178 18, 170 54 C149 41, 71 42, 47 56 Z" fill="#8C5839" stroke="#4A3525" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M107 -1 C93 9, 82 22, 76 38 M108 -1 C106 12, 105 24, 106 36 M110 -1 C124 9, 136 22, 142 38 M72 10 C62 21, 56 33, 55 47 M146 9 C156 20, 162 32, 162 46" stroke="#5A331E" stroke-width="1.75" stroke-linecap="round" opacity="0.65" fill="none"/>
              <path d="M77 10 C92 3, 118 2, 136 8 C126 11, 104 9, 86 14 Z" fill="#C48D68" opacity="0.58"/>
              <path d="M148 16 C155 22, 160 29, 161 36" stroke="#C48D68" stroke-width="2.6" stroke-linecap="round" opacity="0.48" fill="none"/>
              <path d="M51 58 C53 45, 78 35, 110 35 C142 35, 167 45, 168 57 C148 47, 72 47, 51 58 Z" fill="#77472C" stroke="#4A3525" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M59 51 C82 42, 138 42, 161 51" stroke="#B6805D" stroke-width="1.4" stroke-linecap="round" opacity="0.55" fill="none"/>
            `
          },
          {
            id: "hat-straw-beach",
            name: "Mũ Cói Rộng Vành",
            style: "Đi biển mùa hè",
            closedCrown: true,
            price: 140000,
            svg: `
              <ellipse cx="110" cy="48" rx="70" ry="15.5" fill="#F2DCAC" stroke="#4A3525" stroke-width="2.3"/>
              <path d="M57 46 C59 4, 161 4, 163 46 C143 52, 77 52, 57 46 Z" fill="#F6E5BD" stroke="#4A3525" stroke-width="2.3" stroke-linejoin="round"/>
              <path d="M75 23 C94 15, 126 15, 145 23" stroke="#FFF7E2" stroke-width="2.4" stroke-linecap="round" opacity="0.72" fill="none"/>
              <path d="M59 41 C85 47, 135 47, 161 41" stroke="#CF969C" stroke-width="4.8" stroke-linecap="round" fill="none"/>
              <path d="M148 43 L160 56 M152 42 L166 50" stroke="#CF969C" stroke-width="2.6" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "hat-beanie-pom",
            name: "Mũ Len Quả Bông",
            style: "Ấm áp mùa đông",
            closedCrown: true,
            price: 150000,
            svg: `
              <circle cx="110" cy="7" r="10.5" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.2"/>
              <path d="M52 52 C53 2, 167 2, 168 52 Z" fill="#B5CEAF" stroke="#4A3525" stroke-width="2.3" stroke-linejoin="round"/>
              <path d="M82 20 C80 31, 79 40, 79 47 M110 15 V47 M138 20 C140 31, 141 40, 141 47" stroke="#8AA984" stroke-width="1.7" stroke-linecap="round" fill="none"/>
              <rect x="49" y="44" width="122" height="14" rx="7" fill="#DCEBD8" stroke="#4A3525" stroke-width="2.3"/>
              <path d="M60 51 H160" stroke="#F4FAF2" stroke-width="1.5" stroke-dasharray="4 3.5" stroke-linecap="round" opacity="0.8"/>
            `
          },
          {
            id: "hat-ruffle-headband",
            name: "Bờm Ren Tiểu Thư Trắng",
            style: "Ren bèo cổ điển",
            price: 160000,
            svg: `
              <path d="M50 66 C45 50, 52 37, 62 32 C66 21, 79 14, 92 17 C100 9, 120 9, 128 17 C141 14, 154 21, 158 32 C168 37, 175 50, 170 66 C160 44, 142 30, 110 30 C78 30, 60 44, 50 66 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M54 62 C59 41, 78 27, 110 27 C142 27, 161 41, 166 62" stroke="#E5D8CA" stroke-width="1.6" stroke-dasharray="3.2 2.5" fill="none"/>
              <path d="M53 60 C58 39, 78 24, 110 24 C142 24, 162 39, 167 60" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" fill="none"/>
              <circle cx="54" cy="61" r="4" fill="#F4C7D0" stroke="#4A3525" stroke-width="1.4"/>
              <circle cx="166" cy="61" r="4" fill="#F4C7D0" stroke="#4A3525" stroke-width="1.4"/>
            `
          },
          {
            id: "hat-cat-ears",
            name: "Bờm Tai Mèo Pastel",
            style: "Siêu cute",
            price: 170000,
            svg: `
              <path d="M52 65 C55 4, 165 4, 168 65" stroke="#E5B2BC" stroke-width="5" stroke-linecap="round" fill="none"/>
              <path d="M52 65 C55 4, 165 4, 168 65" stroke="#4A3525" stroke-width="1.3" stroke-linecap="round" opacity="0.45" fill="none"/>
              <path d="M66 36 L58 8 L88 22 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M69 32 L64 15 L82 23 Z" fill="#F4CAD2"/>
              <path d="M154 36 L162 8 L132 22 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M151 32 L156 15 L138 23 Z" fill="#F4CAD2"/>
            `
          },
          {
            id: "hat-daisy-crown",
            name: "Vòng Hoa Cúc Nhỏ",
            style: "Thơ mộng",
            price: 190000,
            svg: `
              <path d="M58 47 C85 31, 135 31, 162 47" stroke="#8FB387" stroke-width="3.8" stroke-linecap="round" fill="none"/>
              <circle cx="69" cy="41" r="6.2" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.6"/><circle cx="69" cy="41" r="2.4" fill="#F4D78B"/>
              <circle cx="90" cy="34" r="6.6" fill="#F7D5DC" stroke="#4A3525" stroke-width="1.6"/><circle cx="90" cy="34" r="2.5" fill="#FFFDF9"/>
              <circle cx="110" cy="32" r="7" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.6"/><circle cx="110" cy="32" r="2.6" fill="#F4D78B"/>
              <circle cx="130" cy="34" r="6.6" fill="#D5E4F2" stroke="#4A3525" stroke-width="1.6"/><circle cx="130" cy="34" r="2.5" fill="#FFFDF9"/>
              <circle cx="151" cy="41" r="6.2" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.6"/><circle cx="151" cy="41" r="2.4" fill="#F4D78B"/>
            `
          },
          {
            id: "hat-mini-crown",
            name: "Vương Miện Nhỏ Nghiêng",
            style: "Công chúa bé xinh",
            price: 240000,
            svg: `
              <g transform="translate(76, 26) rotate(-22)">
                <path d="M-15 8 L-17 -9 L-6 0 L0 -12 L6 0 L17 -9 L15 8 C6 11, -6 11, -15 8 Z" fill="#F8DE8D" stroke="#4A3525" stroke-width="1.9" stroke-linejoin="round"/>
                <circle cx="-17" cy="-11" r="2.4" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.2"/>
                <circle cx="0" cy="-14.5" r="2.8" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.2"/>
                <circle cx="17" cy="-11" r="2.4" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.2"/>
                <circle cx="0" cy="2" r="2.5" fill="#E89AA8" stroke="#4A3525" stroke-width="1.0"/>
              </g>
            `
          },
          {
            id: "hat-lace-bonnet",
            name: "Mũ Ren Tiểu Thư Lolita",
            style: "Ren bèo cổ điển",
            closedCrown: true,
            price: 280000,
            back: `
              <path d="M46 72 C42 27, 73 9, 110 9 C147 9, 178 27, 174 72 C164 58, 149 50, 110 50 C71 50, 56 58, 46 72 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.2"/>
            `,
            svg: `
              <path d="M49 56 C52 2, 168 2, 171 56 C152 43, 68 43, 49 56 Z" fill="#F7D3DC" stroke="#4A3525" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M49 54 Q60 44 71 49 Q83 40 96 46 Q110 38 124 46 Q137 40 149 49 Q160 44 171 54" stroke="#FFFDF9" stroke-width="3.2" fill="none" stroke-linecap="round"/>
              <path d="M58 52 L50 82 M162 52 L170 82" stroke="#E5A2AE" stroke-width="3.2" stroke-linecap="round"/>
              <circle cx="60" cy="50" r="4.8" fill="#F2BCC7" stroke="#4A3525" stroke-width="1.45"/>
              <circle cx="160" cy="50" r="4.8" fill="#F2BCC7" stroke="#4A3525" stroke-width="1.45"/>
            `
          },
          {
            id: "hat-pearl-headband",
            name: "Bờm Ngọc Trai Ruy Băng",
            style: "Tiểu thư sang trọng",
            price: 390000,
            svg: `
              <path d="M52 65 C55 4, 165 4, 168 65" stroke="#E8D8BE" stroke-width="4.6" stroke-linecap="round" fill="none"/>
              <circle cx="58" cy="45" r="3.4" fill="#FFFDF9" stroke="#A69588" stroke-width="1.2"/>
              <circle cx="67" cy="34" r="3.6" fill="#FFFDF9" stroke="#A69588" stroke-width="1.2"/>
              <circle cx="79" cy="25.5" r="3.8" fill="#FFFDF9" stroke="#A69588" stroke-width="1.2"/>
              <circle cx="94" cy="20.5" r="3.9" fill="#FFFDF9" stroke="#A69588" stroke-width="1.2"/>
              <circle cx="110" cy="18.5" r="4.2" fill="#FFFDF9" stroke="#A69588" stroke-width="1.2"/>
              <circle cx="126" cy="20.5" r="3.9" fill="#FFFDF9" stroke="#A69588" stroke-width="1.2"/>
              <circle cx="141" cy="25.5" r="3.8" fill="#FFFDF9" stroke="#A69588" stroke-width="1.2"/>
              <circle cx="153" cy="34" r="3.6" fill="#FFFDF9" stroke="#A69588" stroke-width="1.2"/>
              <circle cx="162" cy="45" r="3.4" fill="#FFFDF9" stroke="#A69588" stroke-width="1.2"/>
              <g transform="translate(153, 34) rotate(26)">
                <path d="M0 0 C-8 -8, -14 -3, -12 3 C-10 8, -4 7, 0 1.5 Z" fill="#F5CFD6" stroke="#4A3525" stroke-width="1.5"/>
                <path d="M0 0 C8 -8, 14 -3, 12 3 C10 8, 4 7, 0 1.5 Z" fill="#F5CFD6" stroke="#4A3525" stroke-width="1.5"/>
                <circle cx="0" cy="1" r="2.8" fill="#E39CA7" stroke="#4A3525" stroke-width="1.3"/>
              </g>
            `
          },
          {
            id: "hat-witch-star",
            name: "Mũ Phù Thủy Sao Vàng",
            style: "Ma pháp ánh trăng",
            closedCrown: true,
            tier: "rare",
            price: 560000,
            svg: `
              <ellipse cx="110" cy="49" rx="70" ry="15.5" fill="#8C7CA3" stroke="#4A3525" stroke-width="2.3"/>
              <path d="M58 47 C62 18, 88 0, 122 -8 C115 4, 119 14, 138 17 C130 22, 152 33, 162 47 C141 53, 79 53, 58 47 Z" fill="#9E8EB8" stroke="#4A3525" stroke-width="2.3" stroke-linejoin="round"/>
              <path d="M60 42 C85 48, 135 48, 160 42" stroke="#F4DC94" stroke-width="4.8" stroke-linecap="round" fill="none"/>
              <rect x="103" y="38.5" width="14" height="11" rx="2.8" fill="#FBE8A6" stroke="#4A3525" stroke-width="1.6"/>
              <line x1="138" y1="17" x2="144" y2="33" stroke="#DFB95E" stroke-width="1.6"/>
              <path class="stk-twinkle t1" d="M144 30 L146 34 L150 34.5 L147 37 L147.8 41 L144 39 L140.2 41 L141 37 L138 34.5 L142 34 Z" fill="#FBE8A6" stroke="#4A3525" stroke-width="1"/>
            `
          },
          {
            id: "hat-sakura-kanzashi",
            name: "Trâm Hoa Anh Đào Tua Rua",
            style: "Cổ phong tinh xảo",
            tier: "rare",
            price: 740000,
            svg: `
              <line x1="132" y1="40" x2="171" y2="19" stroke="#DFB95E" stroke-width="2.8" stroke-linecap="round"/>
              <path d="M159 44 V78 M165 46 V84 M153 46 V72" stroke="#F0B5C0" stroke-width="1.7" stroke-linecap="round"/>
              <circle cx="159" cy="79" r="2.2" fill="#FFFDF9" stroke="#4A3525" stroke-width="0.9"/>
              <circle cx="165" cy="85" r="2.4" fill="#FBE8A6" stroke="#4A3525" stroke-width="0.9"/>
              <circle cx="153" cy="73" r="2" fill="#FFFDF9" stroke="#4A3525" stroke-width="0.9"/>
              <circle cx="153" cy="40" r="9.5" fill="#F7D1DA" stroke="#4A3525" stroke-width="1.8"/>
              <circle cx="153" cy="40" r="3.4" fill="#FBE8A6"/>
              <circle cx="165" cy="34" r="7" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.6"/>
              <circle cx="165" cy="34" r="2.4" fill="#E598A5"/>
              <circle cx="142" cy="34" r="6" fill="#F2BCC7" stroke="#4A3525" stroke-width="1.5"/>
              <circle cx="142" cy="34" r="2" fill="#FFFDF9"/>
            `
          },
          {
            id: "hat-crystal-tiara",
            name: "Vương Miện Ngọc Trai Công Chúa",
            style: "Hoàng gia lấp lánh",
            tier: "legend",
            price: 960000,
            svg: `
              <path d="M70 36 L77 15 L94 26 L110 4 L126 26 L143 15 L150 36 C130 30, 90 30, 70 36 Z" fill="#F8E2A0" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M78 32.5 C96 27, 124 27, 142 32.5" stroke="#FFFDF9" stroke-width="1.7" stroke-dasharray="2.5 2.5" fill="none"/>
              <circle cx="110" cy="1" r="4.2" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.5"/>
              <circle cx="77" cy="12" r="3.3" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.4"/>
              <circle cx="143" cy="12" r="3.3" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.4"/>
              <path d="M110 15 L114.5 21.5 L110 27 L105.5 21.5 Z" fill="#E8A2AE" stroke="#4A3525" stroke-width="1.3" stroke-linejoin="round"/>
              <circle cx="94" cy="25" r="2.5" fill="#C7DCF0" stroke="#4A3525" stroke-width="1.1"/>
              <circle cx="126" cy="25" r="2.5" fill="#C7DCF0" stroke="#4A3525" stroke-width="1.1"/>
            `
          },
          {
            id: "hat-bridal-veil",
            name: "Mạng Che Mặt Hoa Ren",
            style: "Mộng mơ lụa mỏng",
            tier: "legend",
            price: 1120000,
            back: `
              <path d="M56 44 C36 76, 32 142, 40 200 C58 212, 162 212, 180 200 C188 142, 184 76, 164 44 Z" fill="rgba(255, 253, 249, 0.78)" stroke="#D5C8B8" stroke-width="1.8" stroke-dasharray="4 2.5"/>
              <path d="M42 197 Q59 207 76 199 Q93 208 110 200 Q127 208 144 199 Q161 207 178 197" stroke="#DFD2C0" stroke-width="2" fill="none"/>
            `,
            svg: `
              <path d="M60 43 C85 28, 135 28, 160 43" stroke="#E4C886" stroke-width="3.4" stroke-linecap="round" fill="none"/>
              <circle cx="79" cy="34" r="6.4" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.5"/><circle cx="79" cy="34" r="2.5" fill="#F4CAD2"/>
              <circle cx="110" cy="28" r="8" fill="#F8DCE2" stroke="#4A3525" stroke-width="1.6"/><circle cx="110" cy="28" r="3.2" fill="#FFFDF9"/>
              <circle cx="141" cy="34" r="6.4" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.5"/><circle cx="141" cy="34" r="2.5" fill="#F4CAD2"/>
              <circle cx="95" cy="30.5" r="2.7" fill="#FFFDF9" stroke="#A69588" stroke-width="1"/>
              <circle cx="125" cy="30.5" r="2.7" fill="#FFFDF9" stroke="#A69588" stroke-width="1"/>
            `
          },
          {
            id: "hat-celestial-halo",
            name: "Vòng Hào Quang Trăng Sao",
            style: "Thần tiên ánh vàng",
            tier: "legend",
            price: 1250000,
            back: `
              <g class="avatar-anim-halo">
                <circle cx="110" cy="52" r="61" stroke="#E8CD82" stroke-width="2.4" stroke-dasharray="5 3.5" opacity="0.88" fill="none"/>
                <circle cx="110" cy="52" r="53" stroke="#F5E4AE" stroke-width="1.4" opacity="0.72" fill="none"/>
              </g>
            `,
            svg: `
              <g class="avatar-anim-halo">
                <ellipse cx="110" cy="4" rx="38" ry="9" stroke="#DFB95E" stroke-width="3.1" fill="none"/>
                <ellipse cx="110" cy="4" rx="38" ry="9" stroke="#FFF9E2" stroke-width="1.1" stroke-dasharray="5 5" fill="none"/>
                <path d="M110 -8 L112.5 -2 L119 -1.2 L114.2 3 L115.5 9 L110 6 L104.5 9 L105.8 3 L101 -1.2 L107.5 -2 Z" fill="#FBE8A6" stroke="#4A3525" stroke-width="1.4" stroke-linejoin="round"/>
                <path class="stk-twinkle t1" d="M68 10 L69.5 13.5 L73 14 L70.2 16.5 L71 20 L68 18 L65 20 L65.8 16.5 L63 14 L66.5 13.5 Z" fill="#FBE8A6"/>
                <path class="stk-twinkle t2" d="M152 10 L153.5 13.5 L157 14 L154.2 16.5 L155 20 L152 18 L149 20 L149.8 16.5 L147 14 L150.5 13.5 Z" fill="#FBE8A6"/>
              </g>
            `
          }
        ],

        // --- 3B. PHỤ KIỆN & CẦM TAY (10 MÓN TỪ ĐỜI THƯỜNG ĐẾN CÁNH THIÊN THẦN) ---
        acc: [
          {
            id: "acc-none",
            name: "Không Mang Phụ Kiện",
            style: "Tối giản",
            price: 0,
            back: ``,
            front: ``
          },
          {
            id: "acc-hairpin-x",
            name: "Kẹp Tăm Chéo Xinh",
            style: "Phụ kiện tóc tự căn mái",
            price: 65000,
            isHeadAcc: true,
            headAttach: "clip",
            back: ``,
            front: ``,
            headFront: `
              <g>
                <line x1="-8" y1="-5" x2="8" y2="5" stroke="#F4D388" stroke-width="3.2" stroke-linecap="round"/>
                <line x1="-8" y1="-5" x2="8" y2="5" stroke="#4A3525" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
                <line x1="-8" y1="5" x2="8" y2="-5" stroke="#F2B8C4" stroke-width="3.2" stroke-linecap="round"/>
                <line x1="-8" y1="5" x2="8" y2="-5" stroke="#4A3525" stroke-width="1.2" stroke-linecap="round" opacity="0.65"/>
                <circle cx="0" cy="0" r="2.2" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.0"/>
              </g>
            `
          },
          {
            id: "acc-twin-bows",
            name: "Nơ Ruy Băng Đôi Hai Bên",
            style: "Tự ôm bím / búi / tóc mái",
            price: 95000,
            isHeadAcc: true,
            headAttach: "twin",
            back: ``,
            front: ``,
            headFront: `
              <g>
                <path d="M-2 2 L-8 14 L-2 12 L1 4 Z" fill="#E6A5B2" stroke="#4A3525" stroke-width="1.35" stroke-linejoin="round"/>
                <path d="M2 2 L8 14 L2 12 L-1 4 Z" fill="#E6A5B2" stroke="#4A3525" stroke-width="1.35" stroke-linejoin="round"/>
                <path d="M0 0 C-9 -8, -15 -3, -13 3 C-11 8, -4 7, 0 2 Z" fill="#F7D3DC" stroke="#4A3525" stroke-width="1.55" stroke-linejoin="round"/>
                <path d="M0 0 C9 -8, 15 -3, 13 3 C11 8, 4 7, 0 2 Z" fill="#F7D3DC" stroke="#4A3525" stroke-width="1.55" stroke-linejoin="round"/>
                <circle cx="0" cy="1.2" r="2.9" fill="#E094A4" stroke="#4A3525" stroke-width="1.3"/>
              </g>
            `
          },
          {
            id: "acc-pearl-clips",
            name: "Kẹp Ngọc Trai & Hoa Nhỏ",
            style: "Phụ kiện tóc dịu dàng",
            price: 140000,
            isHeadAcc: true,
            headAttach: "clip",
            back: ``,
            front: ``,
            headFront: `
              <g>
                <line x1="-10" y1="3" x2="10" y2="-3" stroke="#DFC384" stroke-width="2.6" stroke-linecap="round"/>
                <circle cx="-6" cy="2" r="2.8" fill="#FFFDF9" stroke="#8C7765" stroke-width="1.0"/>
                <circle cx="0" cy="0" r="3.1" fill="#FFFDF9" stroke="#8C7765" stroke-width="1.0"/>
                <circle cx="6.5" cy="-2" r="4.8" fill="#F7D5DC" stroke="#4A3525" stroke-width="1.35"/>
                <circle cx="6.5" cy="-2" r="1.8" fill="#FBE59E"/>
              </g>
            `
          },
          {
            id: "acc-big-back-bow",
            name: "Nơ Bướm To Bản Sau Tóc",
            style: "Nơ lớn tiểu thư",
            price: 210000,
            isHeadAcc: true,
            headAttach: "backBow",
            back: ``,
            front: ``,
            headBack: `
              <g>
                <path d="M-28 8 L-58 34 L-40 32 L-18 14 Z" fill="#E8AAB6" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
                <path d="M28 8 L58 34 L40 32 L18 14 Z" fill="#E8AAB6" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
                <path d="M0 0 C-26 -28, -68 -24, -64 2 C-60 22, -26 22, 0 8 Z" fill="#F7D3DC" stroke="#4A3525" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M0 0 C26 -28, 68 -24, 64 2 C60 22, 26 22, 0 8 Z" fill="#F7D3DC" stroke="#4A3525" stroke-width="2.2" stroke-linejoin="round"/>
                <path d="M-48 -2 C-34 -5, -20 0, -10 5 M48 -2 C34 -5, 20 0, 10 5" stroke="#DF98A7" stroke-width="1.7" stroke-linecap="round" fill="none"/>
              </g>
            `
          },
          {
            id: "acc-tote-bag",
            name: "Túi Tote Hoa Tulip Nơ Hồng",
            style: "Đeo vai dịu ngọt (Ảnh 1)",
            price: 160000,
            isBagAcc: true,
            back: ``,
            front: `
              <path d="M126 146 C133 158, 138 171, 140 184 M131 146 C139 158, 144 171, 146 184" stroke="#E8DEC8" stroke-width="4.2" stroke-linecap="round" fill="none"/>
              <path d="M126 146 C133 158, 138 171, 140 184 M131 146 C139 158, 144 171, 146 184" stroke="#4A3525" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M134 182 C142 180, 154 180, 161 182 C164 195, 165 207, 162 216 C154 220, 142 220, 135 216 C132 207, 132 195, 134 182 Z" fill="#FAF2DE" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <g transform="translate(141, 184) rotate(-8)">
                <path d="M-1 2 L-4 10 M1 2 L5 10" stroke="#DE98A6" stroke-width="2.0" stroke-linecap="round"/>
                <path d="M0 0 C-6 -5, -9 -1, -7 3 C-5 5, -2 4, 0 1 Z" fill="#F2B8C4" stroke="#4A3525" stroke-width="1.15"/>
                <path d="M0 0 C6 -5, 9 -1, 7 3 C5 5, 2 4, 0 1 Z" fill="#F2B8C4" stroke="#4A3525" stroke-width="1.15"/>
                <circle cx="0" cy="1" r="1.8" fill="#DE98A6" stroke="#4A3525" stroke-width="1.0"/>
              </g>
              <path d="M149 213 V200 M149 212 L143 204 M149 212 L156 203" stroke="#7E9F78" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M146 198 C146 194, 152 194, 152 198 C152 201, 146 201, 146 198 Z" fill="#F2B3C0" stroke="#4A3525" stroke-width="1.0"/>
              <path d="M140 202 C140 198.5, 145 198.5, 145 202 C145 204.5, 140 204.5, 140 202 Z" fill="#F6C8D2" stroke="#4A3525" stroke-width="0.95"/>
              <path d="M153 201 C153 197.5, 158 197.5, 158 201 C158 203.5, 153 203.5, 153 201 Z" fill="#F6C8D2" stroke="#4A3525" stroke-width="0.95"/>
            `
          },
          {
            id: "acc-crossbody-cafe",
            name: "Túi Đeo Chéo Nâu Cafe",
            style: "Túi nhỏ xinh (Ảnh 3)",
            price: 185000,
            isBagAcc: true,
            back: ``,
            front: `
              <path d="M93 147 C106 164, 124 180, 142 193" stroke="#6E4E3B" stroke-width="2.5" stroke-linecap="round" fill="none"/>
              <path d="M135 190 C142 188, 153 189, 159 192 C162 201, 161 211, 156 216 C148 219, 139 218, 134 214 C131 206, 132 197, 135 190 Z" fill="#8C6850" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M134 195 C142 200, 151 200, 159 196" stroke="#5A3F2E" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <circle cx="147" cy="201" r="2.2" fill="#E8CE8E" stroke="#4A3525" stroke-width="1.0"/>
              <circle cx="146" cy="208" r="2.6" fill="#FFFDF9" stroke="#4A3525" stroke-width="0.95"/>
            `
          },
          {
            id: "acc-crossbody-charcoal",
            name: "Túi Kẹp Nách Y2K Đen Than",
            style: "Túi vai Y2K (Ảnh 4, 5)",
            price: 220000,
            isBagAcc: true,
            back: ``,
            front: `
              <path d="M89 147 C82 162, 76 177, 73 190 M94 147 C87 162, 81 177, 78 190" stroke="#413D42" stroke-width="2.3" stroke-linecap="round" fill="none"/>
              <path d="M60 189 C67 186, 79 186, 85 189 C87 199, 86 210, 81 215 C73 218, 63 217, 58 213 C56 205, 57 196, 60 189 Z" fill="#464247" stroke="#2B272C" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M60 194 C68 198, 77 198, 84 194" stroke="#6E6970" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <circle cx="72" cy="204.5" r="4.5" fill="#FFFDF9" stroke="#2B272C" stroke-width="1.0"/>
              <circle cx="70.5" cy="204" r="0.8" fill="#2B272C"/><circle cx="73.5" cy="204" r="0.8" fill="#2B272C"/>
            `
          },
          {
            id: "acc-bear-backpack",
            name: "Ba Lô Gấu Nâu Xinh",
            style: "Ba lô đi học (Ảnh 6)",
            price: 255000,
            isBagAcc: true,
            back: `
              <path d="M72 152 C66 156, 63 166, 64 186 C65 196, 70 202, 80 203 H140 C150 202, 155 196, 156 186 C157 166, 154 156, 148 152 Z" fill="#7D6A5E" stroke="#4A3525" stroke-width="2.1" stroke-linejoin="round"/>
              <circle cx="76" cy="153" r="6" fill="#7D6A5E" stroke="#4A3525" stroke-width="1.8"/>
              <circle cx="144" cy="153" r="6" fill="#7D6A5E" stroke="#4A3525" stroke-width="1.8"/>
            `,
            front: `
              <path d="M90 147 C88 159, 87 171, 89 182 M130 147 C132 159, 133 171, 131 182" stroke="#6E5B50" stroke-width="4.2" stroke-linecap="round" fill="none"/>
              <path d="M90 147 C88 159, 87 171, 89 182 M130 147 C132 159, 133 171, 131 182" stroke="#4A3525" stroke-width="1.4" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "acc-pastel-headphones",
            name: "Tai Nghe Chụp Tai Pastel",
            style: "Y2K chill (Ảnh 1 & 2)",
            price: 275000,
            isHeadAcc: true,
            headAttach: "headphones",
            back: ``,
            front: ``,
            headFront: `
              <path d="M51 94 C48 13, 172 13, 169 94" stroke="#E9E2D8" stroke-width="7.2" stroke-linecap="round" fill="none"/>
              <path d="M51 94 C48 13, 172 13, 169 94" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" fill="none"/>
              <path d="M60 44 C82 22, 138 22, 160 44" stroke="#F4C7D2" stroke-width="2.6" stroke-dasharray="4 4" stroke-linecap="round" fill="none"/>
              <g transform="translate(110, 14)">
                <path d="M0 0 C-6 -7, -11 -2, -8 3 C-5 5, -2 3, 0 1 Z" fill="#C9D8B8" stroke="#4A3525" stroke-width="1.25"/>
                <path d="M0 0 C6 -7, 11 -2, 8 3 C5 5, 2 3, 0 1 Z" fill="#C9D8B8" stroke="#4A3525" stroke-width="1.25"/>
                <circle cx="0" cy="1" r="2.0" fill="#A6BC94" stroke="#4A3525" stroke-width="1.1"/>
              </g>
              <ellipse cx="52" cy="96" rx="9.5" ry="14" transform="rotate(8 52 96)" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.1"/>
              <ellipse cx="55.5" cy="96" rx="4.2" ry="10.5" transform="rotate(8 55.5 96)" fill="#F2C8D2" stroke="#4A3525" stroke-width="1.4"/>
              <path d="M49 99 C49 99, 45.5 96.5, 45.5 94.5 C45.5 93.2, 46.8 92.6, 47.8 93.2 C48.4 93.5, 48.8 94, 49 94.5 C49.2 94, 49.6 93.5, 50.2 93.2 C51.2 92.6, 52.5 93.2, 52.5 94.5 C52.5 96.5, 49 99, 49 99 Z" fill="#E698A8" stroke="#4A3525" stroke-width="0.9"/>
              <ellipse cx="168" cy="96" rx="9.5" ry="14" transform="rotate(-8 168 96)" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.1"/>
              <ellipse cx="164.5" cy="96" rx="4.2" ry="10.5" transform="rotate(-8 164.5 96)" fill="#F2C8D2" stroke="#4A3525" stroke-width="1.4"/>
              <path d="M171 92 L172 95 L175 95.8 L172 96.6 L171 99.6 L170 96.6 L167 95.8 L170 95 Z" fill="#F5DE98" stroke="#4A3525" stroke-width="0.9"/>
            `
          },
          {
            id: "acc-plush-bear",
            name: "Ôm Gấu Bông Kem",
            style: "Siêu đáng yêu",
            price: 290000,
            back: ``,
            front: `
              <circle cx="62" cy="176" r="5" fill="#E8C9A4" stroke="#523B31" stroke-width="1.7"/>
              <circle cx="78" cy="176" r="5" fill="#E8C9A4" stroke="#523B31" stroke-width="1.7"/>
              <ellipse cx="70" cy="201" rx="13" ry="14" fill="#E8C9A4" stroke="#523B31" stroke-width="1.9"/>
              <circle cx="70" cy="185" r="11.5" fill="#EED3B2" stroke="#523B31" stroke-width="1.9"/>
              <circle cx="66" cy="184" r="1.5" fill="#4A372B"/><circle cx="74" cy="184" r="1.5" fill="#4A372B"/>
              <ellipse cx="70" cy="188" rx="3.4" ry="2.4" fill="#FAF0DC"/>
              <circle cx="70" cy="187" r="1.2" fill="#523B31"/>
              <path d="M64 196 L70 199 L76 196 L74 202 L70 199.5 L66 202 Z" fill="#E5A2AE" stroke="#523B31" stroke-width="1.1"/>
            `
          },
          {
            id: "acc-tulip-bouquet",
            name: "Bó Hoa Tulip Pastel",
            style: "Lãng mạn dịu dàng",
            price: 420000,
            back: ``,
            front: `
              <path d="M140 184 L166 188 L151 220 Z" fill="#EFE0C6" stroke="#523B31" stroke-width="1.9" stroke-linejoin="round"/>
              <path d="M147 185 L143 172 M153 185 L154 170 M159 186 L165 174" stroke="#7E9F78" stroke-width="2" stroke-linecap="round"/>
              <circle cx="143" cy="170" r="6" fill="#F5CFD6" stroke="#523B31" stroke-width="1.6"/>
              <circle cx="154" cy="167" r="6.5" fill="#FBE5A2" stroke="#523B31" stroke-width="1.6"/>
              <circle cx="165" cy="173" r="5.8" fill="#F7D8DF" stroke="#523B31" stroke-width="1.6"/>
              <path d="M144 201 L152 204 L160 201" stroke="#DF9CA8" stroke-width="2.6" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "acc-pearl-necklace",
            name: "Chuỗi Ngọc Trai Hoàng Gia",
            style: "Tinh tế thanh nhã",
            tier: "rare",
            price: 560000,
            back: ``,
            front: `
              <path d="M98 143 Q110 154 122 143" stroke="#FFFDF9" stroke-width="3.6" stroke-dasharray="1 5" stroke-linecap="round" fill="none"/>
              <path d="M98 143 Q110 154 122 143" stroke="#B6A596" stroke-width="1" fill="none" opacity="0.5"/>
              <path d="M110 158 C110 158, 105 154.5, 105 151.8 C105 150.2, 106.5 149.4, 108 150 C108.8 150.3, 109.5 151, 110 151.7 C110.5 151, 111.2 150.3, 112 150 C113.5 149.4, 115 150.2, 115 151.8 C115 154.5, 110 158, 110 158 Z" fill="#F5DE98" stroke="#523B31" stroke-width="1.3"/>
              <circle cx="53.5" cy="102" r="3.3" fill="#FFFDF9" stroke="#C59D44" stroke-width="1.2"/>
              <circle cx="166.5" cy="102" r="3.3" fill="#FFFDF9" stroke="#C59D44" stroke-width="1.2"/>
            `
          },
          {
            id: "acc-lace-parasol",
            name: "Ô Ren Che Nắng Cổ Điển",
            style: "Tiểu thư dạo vườn",
            tier: "rare",
            price: 850000,
            back: `
              <line x1="154" y1="62" x2="144" y2="196" stroke="#9C7A5B" stroke-width="3.4" stroke-linecap="round"/>
              <path d="M92 66 C106 32, 182 32, 206 72 C192 64, 178 72, 166 64 C154 72, 140 64, 128 70 C116 62, 104 70, 92 66 Z" fill="#FBE8ED" stroke="#523B31" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M154 42 L124 66 M154 42 L152 66 M154 42 L182 67" stroke="#E5B6C1" stroke-width="1.4"/>
              <path d="M94 65 Q106 74 118 66 Q131 75 144 66 Q158 75 171 67 Q185 75 204 71" stroke="#FFFDF9" stroke-width="2.2" fill="none"/>
            `,
            front: ``
          },
          {
            id: "acc-rabbit-lantern",
            name: "Đèn Lồng Thỏ Trăng Rằm",
            style: "Ánh sáng ấm áp",
            tier: "rare",
            price: 1080000,
            back: ``,
            front: `
              <path d="M142 184 L172 162" stroke="#9C7A5B" stroke-width="2.8" stroke-linecap="round"/>
              <line x1="170" y1="163" x2="170" y2="180" stroke="#DFB95E" stroke-width="1.6"/>
              <g class="avatar-anim-expr">
                <circle class="stk-glow" cx="170" cy="197" r="22" fill="#FCEEC2" opacity="0.62"/>
                <ellipse cx="164" cy="180" rx="3.4" ry="8" transform="rotate(-10 164 180)" fill="#FFFDF6" stroke="#523B31" stroke-width="1.6"/>
                <ellipse cx="176" cy="180" rx="3.4" ry="8" transform="rotate(10 176 180)" fill="#FFFDF6" stroke="#523B31" stroke-width="1.6"/>
                <ellipse cx="170" cy="197" rx="14" ry="12" fill="#FFF7DE" stroke="#523B31" stroke-width="1.9"/>
                <circle cx="165.5" cy="196" r="1.4" fill="#523B31"/><circle cx="174.5" cy="196" r="1.4" fill="#523B31"/>
                <ellipse cx="162" cy="199.5" rx="2.4" ry="1.3" fill="#F0B5BF" opacity="0.8"/>
                <ellipse cx="178" cy="199.5" rx="2.4" ry="1.3" fill="#F0B5BF" opacity="0.8"/>
                <path d="M170 209 V223" stroke="#E39CA7" stroke-width="2.4" stroke-linecap="round"/>
              </g>
            `
          },
          {
            id: "acc-floating-sakura",
            name: "Vũ Điệu Cánh Hoa Anh Đào",
            style: "Hiệu ứng hoa bay",
            tier: "legend",
            price: 1450000,
            back: `
              <circle cx="110" cy="136" r="82" fill="rgba(248, 224, 232, 0.28)"/>
            `,
            front: `
              <g class="avatar-anim-expr">
                <path d="M36 96 C42 88, 52 91, 48 100 C44 104, 38 102, 36 96 Z" fill="#F7CED8" stroke="#C98A99" stroke-width="1.2"/>
                <path d="M174 84 C180 76, 190 79, 186 88 C182 92, 176 90, 174 84 Z" fill="#F7CED8" stroke="#C98A99" stroke-width="1.2"/>
                <path d="M44 188 C50 180, 60 183, 56 192 C52 196, 46 194, 44 188 Z" fill="#FADCE3" stroke="#C98A99" stroke-width="1.2"/>
                <path d="M172 174 C178 166, 188 169, 184 178 C180 182, 174 180, 172 174 Z" fill="#F5C2CF" stroke="#C98A99" stroke-width="1.2"/>
                <path d="M62 46 C67 40, 75 42, 72 49 C69 52, 64 50, 62 46 Z" fill="#FADCE3" stroke="#C98A99" stroke-width="1.1"/>
                <path d="M164 226 C169 220, 177 222, 174 229 C171 232, 166 230, 164 226 Z" fill="#F7CED8" stroke="#C98A99" stroke-width="1.1"/>
                <circle cx="48" cy="138" r="2.2" fill="#FBE8A6"/><circle cx="176" cy="132" r="2.4" fill="#FBE8A6"/>
              </g>
            `
          },
          {
            id: "acc-fairy-wings",
            name: "Cánh Tiên Bướm Pha Lê",
            style: "Trong suốt lấp lánh",
            tier: "legend",
            price: 1950000,
            back: `
              <g class="avatar-anim-wing">
                <path d="M96 158 C64 114, 20 116, 22 152 C24 178, 56 184, 92 172 Z" fill="rgba(214, 228, 248, 0.86)" stroke="#7F98BA" stroke-width="2" stroke-linejoin="round"/>
                <path d="M94 173 C60 182, 34 212, 49 230 C64 242, 86 218, 96 186 Z" fill="rgba(232, 214, 245, 0.86)" stroke="#9A83B4" stroke-width="2" stroke-linejoin="round"/>
                <path d="M124 158 C156 114, 200 116, 198 152 C196 178, 164 184, 128 172 Z" fill="rgba(214, 228, 248, 0.86)" stroke="#7F98BA" stroke-width="2" stroke-linejoin="round"/>
                <path d="M126 173 C160 182, 186 212, 171 230 C156 242, 134 218, 124 186 Z" fill="rgba(232, 214, 245, 0.86)" stroke="#9A83B4" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="48" cy="150" r="8" fill="rgba(255,253,249,0.72)"/>
                <circle cx="172" cy="150" r="8" fill="rgba(255,253,249,0.72)"/>
                <circle cx="62" cy="208" r="5.5" fill="rgba(251,232,166,0.72)"/>
                <circle cx="158" cy="208" r="5.5" fill="rgba(251,232,166,0.72)"/>
              </g>
            `,
            front: `
              <path class="stk-twinkle t1" d="M36 122 L38 126 L42 126.5 L39 129 L39.8 133 L36 131 L32.2 133 L33 129 L30 126.5 L34 126 Z" fill="#FBE8A6"/>
              <path class="stk-twinkle t2" d="M184 122 L186 126 L190 126.5 L187 129 L187.8 133 L184 131 L180.2 133 L181 129 L178 126.5 L182 126 Z" fill="#FBE8A6"/>
            `
          },
          {
            id: "acc-angel-wings",
            name: "Cánh Thiên Thần & Ánh Sao",
            style: "Thánh khiết lộng lẫy",
            tier: "legend",
            price: 2400000,
            back: `
              <g class="avatar-anim-wing">
                <path d="M98 156 C68 118, 22 108, 18 136 C16 149, 32 154, 48 154 C26 160, 22 174, 34 182 C46 188, 60 182, 72 178 C46 192, 46 212, 62 216 C78 218, 92 200, 100 180 Z" fill="#FFFDF9" stroke="#CBB79C" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M94 163 C66 138, 38 132, 34 146 M92 172 C64 166, 46 174, 44 182 M94 180 C74 188, 64 200, 66 208" stroke="#EFE4D2" stroke-width="2" stroke-linecap="round" fill="none"/>
                <path d="M122 156 C152 118, 198 108, 202 136 C204 149, 188 154, 172 154 C194 160, 198 174, 186 182 C174 188, 160 182, 148 178 C174 192, 174 212, 158 216 C142 218, 128 200, 120 180 Z" fill="#FFFDF9" stroke="#CBB79C" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M126 163 C154 138, 182 132, 186 146 M128 172 C156 166, 174 174, 176 182 M126 180 C146 188, 156 200, 154 208" stroke="#EFE4D2" stroke-width="2" stroke-linecap="round" fill="none"/>
              </g>
            `,
            front: `
              <g class="avatar-anim-expr">
                <path class="stk-twinkle t1" d="M36 98 L38.5 103 L44 103.7 L40 107.2 L41 112.5 L36 109.8 L31 112.5 L32 107.2 L28 103.7 L33.5 103 Z" fill="#FBE8A6" stroke="#C59D44" stroke-width="0.9"/>
                <path class="stk-twinkle t2" d="M184 94 L186.5 99 L192 99.7 L188 103.2 L189 108.5 L184 105.8 L179 108.5 L180 103.2 L176 99.7 L181.5 99 Z" fill="#FBE8A6" stroke="#C59D44" stroke-width="0.9"/>
                <circle class="stk-twinkle t3" cx="46" cy="226" r="2.8" fill="#FBE8A6"/>
                <circle class="stk-twinkle t1" cx="174" cy="222" r="2.8" fill="#FBE8A6"/>
              </g>
            `
          }
        ],

        // --- 4. MẮT (6 KIỂU) ---
        eyes: [
          {
            id: "eyes-round",
            name: "Tròn Long Lanh",
            style: "Chuẩn Baby Cute",
            price: 0,
            svg: `
              <!-- Mắt trái long lanh: chuyển sắc đậm->sáng ấm, mi cong đuôi mắt & đốm sáng -->
              <ellipse cx="86.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M75.6 103.2 C78.2 95.6, 94.0 95.6, 97.3 103.2 C93.8 98.4, 78.4 98.4, 75.6 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="86.8" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisWarm___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M78.8 103.5 C80.5 97.8, 93.1 97.8, 94.8 103.5 C92.0 100.6, 81.6 100.6, 78.8 103.5 Z" fill="#2C1810" opacity="0.45"/>
              <ellipse cx="86.8" cy="105.1" rx="4.4" ry="4.9" fill="#2C1810"/>
              <path d="M81.2 111.7 Q86.8 115.6 92.4 111.7" stroke="#F6D5A8" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              
              <ellipse cx="82.7" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="91.1" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="89.6" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M74.4 103.1 C77.8 92.6, 93.8 92.4, 97.8 100.8" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M75.6 100.4 C72.6 98.0, 71.1 95.6, 70.6 93.5 M77.2 97.8 C74.9 95.4, 74.1 93.4, 74.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M78.6 91.5 Q86.8 88.2 94.6 91.7" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M79.2 116.8 Q86.8 118.6 93.6 116.6" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M78.5 116.4 L76.9 118.4 M82.3 117.5 L81.4 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>

              <!-- Mắt phải đối xứng long lanh -->
              <ellipse cx="133.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M122.7 103.2 C126.0 95.6, 141.8 95.6, 144.4 103.2 C141.6 98.4, 126.2 98.4, 122.7 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="133.2" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisWarm___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M125.2 103.5 C126.9 97.8, 139.5 97.8, 141.2 103.5 C138.4 100.6, 128.0 100.6, 125.2 103.5 Z" fill="#2C1810" opacity="0.45"/>
              <ellipse cx="133.2" cy="105.1" rx="4.4" ry="4.9" fill="#2C1810"/>
              <path d="M127.6 111.7 Q133.2 115.6 138.8 111.7" stroke="#F6D5A8" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              
              <ellipse cx="129.1" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="137.5" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="136.0" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M122.2 100.8 C126.2 92.4, 142.2 92.6, 145.6 103.1" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M144.4 100.4 C147.4 98.0, 148.9 95.6, 149.4 93.5 M142.8 97.8 C145.1 95.4, 145.9 93.4, 146.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M125.4 91.7 Q133.2 88.2 141.4 91.5" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M126.4 116.6 Q133.2 118.6 140.8 116.8" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M141.5 116.4 L143.1 118.4 M137.7 117.5 L138.6 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>
    `
          },
          {
            id: "eyes-smile",
            name: "Mắt Cười Cong Dịu",
            style: "Vui tươi",
            price: 60000,
            svg: `
              <path d="M74.5 107.5 C79.0 96.0, 93.8 96.0, 98.0 107.5" stroke="#3B251B" stroke-width="3.3" stroke-linecap="round" fill="none"/>
              <path d="M75.5 105.2 C73.0 103.2, 71.5 101.2, 71.0 99.4" stroke="#3B251B" stroke-width="1.6" stroke-linecap="round" fill="none"/>
              <path d="M122.0 107.5 C126.2 96.0, 141.0 96.0, 145.5 107.5" stroke="#3B251B" stroke-width="3.3" stroke-linecap="round" fill="none"/>
              <path d="M144.5 105.2 C147.0 103.2, 148.5 101.2, 149.0 99.4" stroke="#3B251B" stroke-width="1.6" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "eyes-sparkle",
            name: "Mắt Sao Lấp Lánh",
            style: "Hào hứng",
            price: 90000,
            svg: `
              <!-- Mắt trái long lanh: chuyển sắc đậm->sáng ấm, mi cong đuôi mắt & đốm sáng -->
              <ellipse cx="86.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M75.6 103.2 C78.2 95.6, 94.0 95.6, 97.3 103.2 C93.8 98.4, 78.4 98.4, 75.6 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="86.8" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisWarm___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M78.8 103.5 C80.5 97.8, 93.1 97.8, 94.8 103.5 C92.0 100.6, 81.6 100.6, 78.8 103.5 Z" fill="#2C1810" opacity="0.45"/>
              <ellipse cx="86.8" cy="105.1" rx="4.4" ry="4.9" fill="#2C1810"/>
              <path d="M81.2 111.7 Q86.8 115.6 92.4 111.7" stroke="#FCE39E" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              <path d="M86.8 100.8 L88.2 104.3 L91.7 105.6 L88.2 106.9 L86.8 110.4 L85.4 106.9 L81.9 105.6 L85.4 104.3 Z" fill="#FFF3C0"/>
              <ellipse cx="82.7" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="91.1" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="89.6" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M74.4 103.1 C77.8 92.6, 93.8 92.4, 97.8 100.8" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M75.6 100.4 C72.6 98.0, 71.1 95.6, 70.6 93.5 M77.2 97.8 C74.9 95.4, 74.1 93.4, 74.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M78.6 91.5 Q86.8 88.2 94.6 91.7" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M79.2 116.8 Q86.8 118.6 93.6 116.6" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M78.5 116.4 L76.9 118.4 M82.3 117.5 L81.4 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>

              <!-- Mắt phải đối xứng long lanh -->
              <ellipse cx="133.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M122.7 103.2 C126.0 95.6, 141.8 95.6, 144.4 103.2 C141.6 98.4, 126.2 98.4, 122.7 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="133.2" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisWarm___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M125.2 103.5 C126.9 97.8, 139.5 97.8, 141.2 103.5 C138.4 100.6, 128.0 100.6, 125.2 103.5 Z" fill="#2C1810" opacity="0.45"/>
              <ellipse cx="133.2" cy="105.1" rx="4.4" ry="4.9" fill="#2C1810"/>
              <path d="M127.6 111.7 Q133.2 115.6 138.8 111.7" stroke="#FCE39E" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              <path d="M133.2 100.8 L134.6 104.3 L138.1 105.6 L134.6 106.9 L133.2 110.4 L131.8 106.9 L128.3 105.6 L131.8 104.3 Z" fill="#FFF3C0"/>
              <ellipse cx="129.1" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="137.5" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="136.0" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M122.2 100.8 C126.2 92.4, 142.2 92.6, 145.6 103.1" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M144.4 100.4 C147.4 98.0, 148.9 95.6, 149.4 93.5 M142.8 97.8 C145.1 95.4, 145.9 93.4, 146.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M125.4 91.7 Q133.2 88.2 141.4 91.5" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M126.4 116.6 Q133.2 118.6 140.8 116.8" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M141.5 116.4 L143.1 118.4 M137.7 117.5 L138.6 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>
    `
          },
          {
            id: "eyes-wink",
            name: "Nháy Mắt Tinh Nghịch",
            style: "Lém lỉnh",
            price: 90000,
            svg: `
              <!-- Mắt trái long lanh: chuyển sắc đậm->sáng ấm, mi cong đuôi mắt & đốm sáng -->
              <ellipse cx="86.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M75.6 103.2 C78.2 95.6, 94.0 95.6, 97.3 103.2 C93.8 98.4, 78.4 98.4, 75.6 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="86.8" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisWarm___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M78.8 103.5 C80.5 97.8, 93.1 97.8, 94.8 103.5 C92.0 100.6, 81.6 100.6, 78.8 103.5 Z" fill="#2C1810" opacity="0.45"/>
              <ellipse cx="86.8" cy="105.1" rx="4.4" ry="4.9" fill="#2C1810"/>
              <path d="M81.2 111.7 Q86.8 115.6 92.4 111.7" stroke="#F6D5A8" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              
              <ellipse cx="82.7" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="91.1" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="89.6" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M74.4 103.1 C77.8 92.6, 93.8 92.4, 97.8 100.8" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M75.6 100.4 C72.6 98.0, 71.1 95.6, 70.6 93.5 M77.2 97.8 C74.9 95.4, 74.1 93.4, 74.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M78.6 91.5 Q86.8 88.2 94.6 91.7" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M79.2 116.8 Q86.8 118.6 93.6 116.6" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M78.5 116.4 L76.9 118.4 M82.3 117.5 L81.4 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>

              
              <path d="M122.2 106.5 C126.8 98.2, 140.2 98.2, 145.0 106.5" stroke="#3B251B" stroke-width="3.3" stroke-linecap="round" fill="none"/>
              <path d="M144.0 104.2 C146.6 102.2, 148.0 100.2, 148.6 98.4" stroke="#3B251B" stroke-width="1.6" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "eyes-dreamy",
            name: "Mắt Mơ Màng Dịu",
            style: "Nhẹ nhàng",
            price: 110000,
            svg: `
              <path d="M75.8 102.5 C75.8 115.8, 97.2 115.8, 97.2 102.5 Z" fill="#FFFDF9"/>
              <path d="M77.4 102.5 C77.4 114.6, 95.8 114.6, 95.8 102.5 Z" fill="url(#bmIrisWarm___UID__)" stroke="#382217" stroke-width="1.15"/>
              <circle cx="86.6" cy="105.8" r="3.4" fill="#2C1810"/>
              <path d="M81.5 111.0 Q86.6 114.2 91.7 111.0" stroke="#F6D5A8" stroke-width="1.7" stroke-linecap="round" opacity="0.78" fill="none"/>
              <circle cx="83.2" cy="104.6" r="2.4" fill="#FFFDF9"/>
              <circle cx="90.8" cy="110.0" r="1.35" fill="#FFFDF9"/>
              <path d="M74.2 102.5 Q86.6 100.2 98.2 102.5" stroke="#3B251B" stroke-width="3.1" stroke-linecap="round" fill="none"/>
              <path d="M75.4 101.6 C72.8 100.0, 71.4 98.2, 71.0 96.4" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>

              <path d="M122.8 102.5 C122.8 115.8, 144.2 115.8, 144.2 102.5 Z" fill="#FFFDF9"/>
              <path d="M124.2 102.5 C124.2 114.6, 142.6 114.6, 142.6 102.5 Z" fill="url(#bmIrisWarm___UID__)" stroke="#382217" stroke-width="1.15"/>
              <circle cx="133.4" cy="105.8" r="3.4" fill="#2C1810"/>
              <path d="M128.3 111.0 Q133.4 114.2 138.5 111.0" stroke="#F6D5A8" stroke-width="1.7" stroke-linecap="round" opacity="0.78" fill="none"/>
              <circle cx="130.0" cy="104.6" r="2.4" fill="#FFFDF9"/>
              <circle cx="137.6" cy="110.0" r="1.35" fill="#FFFDF9"/>
              <path d="M121.8 102.5 Q133.4 100.2 145.8 102.5" stroke="#3B251B" stroke-width="3.1" stroke-linecap="round" fill="none"/>
              <path d="M144.6 101.6 C147.2 100.0, 148.6 98.2, 149.0 96.4" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "eyes-glasses",
            name: "Kính Tròn Tri Thức",
            style: "Chăm học",
            price: 130000,
            svg: `
              <!-- Mắt trái long lanh: chuyển sắc đậm->sáng ấm, mi cong đuôi mắt & đốm sáng -->
              <ellipse cx="86.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M75.6 103.2 C78.2 95.6, 94.0 95.6, 97.3 103.2 C93.8 98.4, 78.4 98.4, 75.6 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="86.8" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisWarm___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M78.8 103.5 C80.5 97.8, 93.1 97.8, 94.8 103.5 C92.0 100.6, 81.6 100.6, 78.8 103.5 Z" fill="#2C1810" opacity="0.45"/>
              <ellipse cx="86.8" cy="105.1" rx="4.4" ry="4.9" fill="#2C1810"/>
              <path d="M81.2 111.7 Q86.8 115.6 92.4 111.7" stroke="#F6D5A8" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              
              <ellipse cx="82.7" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="91.1" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="89.6" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M74.4 103.1 C77.8 92.6, 93.8 92.4, 97.8 100.8" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M75.6 100.4 C72.6 98.0, 71.1 95.6, 70.6 93.5 M77.2 97.8 C74.9 95.4, 74.1 93.4, 74.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M78.6 91.5 Q86.8 88.2 94.6 91.7" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M79.2 116.8 Q86.8 118.6 93.6 116.6" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M78.5 116.4 L76.9 118.4 M82.3 117.5 L81.4 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>

              <!-- Mắt phải đối xứng long lanh -->
              <ellipse cx="133.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M122.7 103.2 C126.0 95.6, 141.8 95.6, 144.4 103.2 C141.6 98.4, 126.2 98.4, 122.7 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="133.2" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisWarm___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M125.2 103.5 C126.9 97.8, 139.5 97.8, 141.2 103.5 C138.4 100.6, 128.0 100.6, 125.2 103.5 Z" fill="#2C1810" opacity="0.45"/>
              <ellipse cx="133.2" cy="105.1" rx="4.4" ry="4.9" fill="#2C1810"/>
              <path d="M127.6 111.7 Q133.2 115.6 138.8 111.7" stroke="#F6D5A8" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              
              <ellipse cx="129.1" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="137.5" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="136.0" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M122.2 100.8 C126.2 92.4, 142.2 92.6, 145.6 103.1" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M144.4 100.4 C147.4 98.0, 148.9 95.6, 149.4 93.5 M142.8 97.8 C145.1 95.4, 145.9 93.4, 146.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M125.4 91.7 Q133.2 88.2 141.4 91.5" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M126.4 116.6 Q133.2 118.6 140.8 116.8" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M141.5 116.4 L143.1 118.4 M137.7 117.5 L138.6 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>
    
              <circle cx="86.5" cy="105.5" r="14.5" fill="rgba(255,253,249,0.16)" stroke="#6A4D3B" stroke-width="2.05"/>
              <circle cx="133.5" cy="105.5" r="14.5" fill="rgba(255,253,249,0.16)" stroke="#6A4D3B" stroke-width="2.05"/>
              <path d="M101.0 104.5 Q110 102.2 119.0 104.5" stroke="#6A4D3B" stroke-width="2.05" fill="none"/>
              <line x1="72.0" y1="103.5" x2="66.2" y2="101.2" stroke="#6A4D3B" stroke-width="1.8" stroke-linecap="round"/>
              <line x1="148.0" y1="103.5" x2="153.8" y2="101.2" stroke="#6A4D3B" stroke-width="1.8" stroke-linecap="round"/>
            `
          },
          {
            id: "eyes-emerald",
            name: "Mắt Ngọc Bích Trong Veo",
            style: "Xanh lá ngọc",
            price: 220000,
            svg: `
              <!-- Mắt trái long lanh: chuyển sắc đậm->sáng ấm, mi cong đuôi mắt & đốm sáng -->
              <ellipse cx="86.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M75.6 103.2 C78.2 95.6, 94.0 95.6, 97.3 103.2 C93.8 98.4, 78.4 98.4, 75.6 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="86.8" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisEmerald___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M78.8 103.5 C80.5 97.8, 93.1 97.8, 94.8 103.5 C92.0 100.6, 81.6 100.6, 78.8 103.5 Z" fill="#1D3422" opacity="0.45"/>
              <ellipse cx="86.8" cy="105.1" rx="4.4" ry="4.9" fill="#1D3422"/>
              <path d="M81.2 111.7 Q86.8 115.6 92.4 111.7" stroke="#CCF0C4" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              
              <ellipse cx="82.7" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="91.1" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="89.6" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M74.4 103.1 C77.8 92.6, 93.8 92.4, 97.8 100.8" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M75.6 100.4 C72.6 98.0, 71.1 95.6, 70.6 93.5 M77.2 97.8 C74.9 95.4, 74.1 93.4, 74.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M78.6 91.5 Q86.8 88.2 94.6 91.7" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M79.2 116.8 Q86.8 118.6 93.6 116.6" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M78.5 116.4 L76.9 118.4 M82.3 117.5 L81.4 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>

              <!-- Mắt phải đối xứng long lanh -->
              <ellipse cx="133.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M122.7 103.2 C126.0 95.6, 141.8 95.6, 144.4 103.2 C141.6 98.4, 126.2 98.4, 122.7 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="133.2" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisEmerald___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M125.2 103.5 C126.9 97.8, 139.5 97.8, 141.2 103.5 C138.4 100.6, 128.0 100.6, 125.2 103.5 Z" fill="#1D3422" opacity="0.45"/>
              <ellipse cx="133.2" cy="105.1" rx="4.4" ry="4.9" fill="#1D3422"/>
              <path d="M127.6 111.7 Q133.2 115.6 138.8 111.7" stroke="#CCF0C4" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              
              <ellipse cx="129.1" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="137.5" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="136.0" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M122.2 100.8 C126.2 92.4, 142.2 92.6, 145.6 103.1" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M144.4 100.4 C147.4 98.0, 148.9 95.6, 149.4 93.5 M142.8 97.8 C145.1 95.4, 145.9 93.4, 146.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M125.4 91.7 Q133.2 88.2 141.4 91.5" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M126.4 116.6 Q133.2 118.6 140.8 116.8" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M141.5 116.4 L143.1 118.4 M137.7 117.5 L138.6 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>
    `
          },
          {
            id: "eyes-sakura",
            name: "Mắt Hồng Anh Đào",
            style: "Ngọt ngào mộng mơ",
            price: 320000,
            svg: `
              <!-- Mắt trái long lanh: chuyển sắc đậm->sáng ấm, mi cong đuôi mắt & đốm sáng -->
              <ellipse cx="86.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M75.6 103.2 C78.2 95.6, 94.0 95.6, 97.3 103.2 C93.8 98.4, 78.4 98.4, 75.6 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="86.8" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisSakura___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M78.8 103.5 C80.5 97.8, 93.1 97.8, 94.8 103.5 C92.0 100.6, 81.6 100.6, 78.8 103.5 Z" fill="#4A2130" opacity="0.45"/>
              <ellipse cx="86.8" cy="105.1" rx="4.4" ry="4.9" fill="#4A2130"/>
              <path d="M81.2 111.7 Q86.8 115.6 92.4 111.7" stroke="#FFE0EA" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              
              <ellipse cx="82.7" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="91.1" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="89.6" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M74.4 103.1 C77.8 92.6, 93.8 92.4, 97.8 100.8" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M75.6 100.4 C72.6 98.0, 71.1 95.6, 70.6 93.5 M77.2 97.8 C74.9 95.4, 74.1 93.4, 74.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M78.6 91.5 Q86.8 88.2 94.6 91.7" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M79.2 116.8 Q86.8 118.6 93.6 116.6" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M78.5 116.4 L76.9 118.4 M82.3 117.5 L81.4 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>

              <!-- Mắt phải đối xứng long lanh -->
              <ellipse cx="133.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M122.7 103.2 C126.0 95.6, 141.8 95.6, 144.4 103.2 C141.6 98.4, 126.2 98.4, 122.7 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="133.2" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisSakura___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M125.2 103.5 C126.9 97.8, 139.5 97.8, 141.2 103.5 C138.4 100.6, 128.0 100.6, 125.2 103.5 Z" fill="#4A2130" opacity="0.45"/>
              <ellipse cx="133.2" cy="105.1" rx="4.4" ry="4.9" fill="#4A2130"/>
              <path d="M127.6 111.7 Q133.2 115.6 138.8 111.7" stroke="#FFE0EA" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              
              <ellipse cx="129.1" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="137.5" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="136.0" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M122.2 100.8 C126.2 92.4, 142.2 92.6, 145.6 103.1" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M144.4 100.4 C147.4 98.0, 148.9 95.6, 149.4 93.5 M142.8 97.8 C145.1 95.4, 145.9 93.4, 146.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M125.4 91.7 Q133.2 88.2 141.4 91.5" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M126.4 116.6 Q133.2 118.6 140.8 116.8" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M141.5 116.4 L143.1 118.4 M137.7 117.5 L138.6 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>
    `
          },
          {
            id: "eyes-ocean-pearl",
            name: "Mắt Đại Dương Ngọc Trai",
            style: "Xanh biển long lanh",
            tier: "rare",
            price: 440000,
            svg: `
              <!-- Mắt trái long lanh: chuyển sắc đậm->sáng ấm, mi cong đuôi mắt & đốm sáng -->
              <ellipse cx="86.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M75.6 103.2 C78.2 95.6, 94.0 95.6, 97.3 103.2 C93.8 98.4, 78.4 98.4, 75.6 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="86.8" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisOcean___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M78.8 103.5 C80.5 97.8, 93.1 97.8, 94.8 103.5 C92.0 100.6, 81.6 100.6, 78.8 103.5 Z" fill="#1D3352" opacity="0.45"/>
              <ellipse cx="86.8" cy="105.1" rx="4.4" ry="4.9" fill="#1D3352"/>
              <path d="M81.2 111.7 Q86.8 115.6 92.4 111.7" stroke="#D2F2FF" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              <circle cx="84.5" cy="112.8" r="1.2" fill="#FFFDF9"/>
              <ellipse cx="82.7" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="91.1" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="89.6" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M74.4 103.1 C77.8 92.6, 93.8 92.4, 97.8 100.8" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M75.6 100.4 C72.6 98.0, 71.1 95.6, 70.6 93.5 M77.2 97.8 C74.9 95.4, 74.1 93.4, 74.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M78.6 91.5 Q86.8 88.2 94.6 91.7" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M79.2 116.8 Q86.8 118.6 93.6 116.6" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M78.5 116.4 L76.9 118.4 M82.3 117.5 L81.4 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>

              <!-- Mắt phải đối xứng long lanh -->
              <ellipse cx="133.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M122.7 103.2 C126.0 95.6, 141.8 95.6, 144.4 103.2 C141.6 98.4, 126.2 98.4, 122.7 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="133.2" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisOcean___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M125.2 103.5 C126.9 97.8, 139.5 97.8, 141.2 103.5 C138.4 100.6, 128.0 100.6, 125.2 103.5 Z" fill="#1D3352" opacity="0.45"/>
              <ellipse cx="133.2" cy="105.1" rx="4.4" ry="4.9" fill="#1D3352"/>
              <path d="M127.6 111.7 Q133.2 115.6 138.8 111.7" stroke="#D2F2FF" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              <circle cx="130.9" cy="112.8" r="1.2" fill="#FFFDF9"/>
              <ellipse cx="129.1" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="137.5" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="136.0" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M122.2 100.8 C126.2 92.4, 142.2 92.6, 145.6 103.1" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M144.4 100.4 C147.4 98.0, 148.9 95.6, 149.4 93.5 M142.8 97.8 C145.1 95.4, 145.9 93.4, 146.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M125.4 91.7 Q133.2 88.2 141.4 91.5" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M126.4 116.6 Q133.2 118.6 140.8 116.8" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M141.5 116.4 L143.1 118.4 M137.7 117.5 L138.6 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>
    `
          },
          {
            id: "eyes-heart-pupil",
            name: "Mắt Trái Tim Mộng Mơ",
            style: "Lấp lánh tim hồng",
            tier: "rare",
            price: 550000,
            svg: `
              <!-- Mắt trái long lanh: chuyển sắc đậm->sáng ấm, mi cong đuôi mắt & đốm sáng -->
              <ellipse cx="86.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M75.6 103.2 C78.2 95.6, 94.0 95.6, 97.3 103.2 C93.8 98.4, 78.4 98.4, 75.6 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="86.8" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisHeart___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M78.8 103.5 C80.5 97.8, 93.1 97.8, 94.8 103.5 C92.0 100.6, 81.6 100.6, 78.8 103.5 Z" fill="#3D1F2B" opacity="0.45"/>
              <ellipse cx="86.8" cy="105.1" rx="4.4" ry="4.9" fill="#3D1F2B"/>
              <path d="M81.2 111.7 Q86.8 115.6 92.4 111.7" stroke="#FAD2E0" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              <path d="M86.8 110.4 C86.8 110.4, 83.0 107.6, 83.0 105.6 C83.0 104.1, 84.3 103.4, 85.4 104.1 C86.1 104.5, 86.5 105.0, 86.8 105.6 C87.1 105.0, 87.5 104.5, 88.2 104.1 C89.3 103.4, 90.6 104.1, 90.6 105.6 C90.6 107.6, 86.8 110.4, 86.8 110.4 Z" fill="#FFE8F0"/>
              <ellipse cx="82.7" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="91.1" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="89.6" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M74.4 103.1 C77.8 92.6, 93.8 92.4, 97.8 100.8" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M75.6 100.4 C72.6 98.0, 71.1 95.6, 70.6 93.5 M77.2 97.8 C74.9 95.4, 74.1 93.4, 74.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M78.6 91.5 Q86.8 88.2 94.6 91.7" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M79.2 116.8 Q86.8 118.6 93.6 116.6" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M78.5 116.4 L76.9 118.4 M82.3 117.5 L81.4 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>

              <!-- Mắt phải đối xứng long lanh -->
              <ellipse cx="133.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M122.7 103.2 C126.0 95.6, 141.8 95.6, 144.4 103.2 C141.6 98.4, 126.2 98.4, 122.7 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="133.2" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisHeart___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M125.2 103.5 C126.9 97.8, 139.5 97.8, 141.2 103.5 C138.4 100.6, 128.0 100.6, 125.2 103.5 Z" fill="#3D1F2B" opacity="0.45"/>
              <ellipse cx="133.2" cy="105.1" rx="4.4" ry="4.9" fill="#3D1F2B"/>
              <path d="M127.6 111.7 Q133.2 115.6 138.8 111.7" stroke="#FAD2E0" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              <path d="M133.2 110.4 C133.2 110.4, 129.4 107.6, 129.4 105.6 C129.4 104.1, 130.7 103.4, 131.8 104.1 C132.5 104.5, 132.9 105.0, 133.2 105.6 C133.5 105.0, 133.9 104.5, 134.6 104.1 C135.7 103.4, 137.0 104.1, 137.0 105.6 C137.0 107.6, 133.2 110.4, 133.2 110.4 Z" fill="#FFE8F0"/>
              <ellipse cx="129.1" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="137.5" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="136.0" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M122.2 100.8 C126.2 92.4, 142.2 92.6, 145.6 103.1" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M144.4 100.4 C147.4 98.0, 148.9 95.6, 149.4 93.5 M142.8 97.8 C145.1 95.4, 145.9 93.4, 146.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M125.4 91.7 Q133.2 88.2 141.4 91.5" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M126.4 116.6 Q133.2 118.6 140.8 116.8" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M141.5 116.4 L143.1 118.4 M137.7 117.5 L138.6 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>
    `
          },
          {
            id: "eyes-galaxy",
            name: "Mắt Ngân Hà Tím Sao",
            style: "Bầu trời lấp lánh",
            tier: "legend",
            price: 680000,
            svg: `
              <!-- Mắt trái long lanh: chuyển sắc đậm->sáng ấm, mi cong đuôi mắt & đốm sáng -->
              <ellipse cx="86.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M75.6 103.2 C78.2 95.6, 94.0 95.6, 97.3 103.2 C93.8 98.4, 78.4 98.4, 75.6 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="86.8" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisGalaxy___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M78.8 103.5 C80.5 97.8, 93.1 97.8, 94.8 103.5 C92.0 100.6, 81.6 100.6, 78.8 103.5 Z" fill="#261E45" opacity="0.45"/>
              <ellipse cx="86.8" cy="105.1" rx="4.4" ry="4.9" fill="#261E45"/>
              <path d="M81.2 111.7 Q86.8 115.6 92.4 111.7" stroke="#E5D8FF" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              <path d="M87.4 105.6 L88.6 108.2 L91.2 109.0 L88.6 109.8 L87.4 112.4 L86.2 109.8 L83.6 109.0 L86.2 108.2 Z" fill="#FFF3BD"/>
              <ellipse cx="82.7" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="91.1" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="89.6" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M74.4 103.1 C77.8 92.6, 93.8 92.4, 97.8 100.8" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M75.6 100.4 C72.6 98.0, 71.1 95.6, 70.6 93.5 M77.2 97.8 C74.9 95.4, 74.1 93.4, 74.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M78.6 91.5 Q86.8 88.2 94.6 91.7" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M79.2 116.8 Q86.8 118.6 93.6 116.6" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M78.5 116.4 L76.9 118.4 M82.3 117.5 L81.4 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>

              <!-- Mắt phải đối xứng long lanh -->
              <ellipse cx="133.5" cy="105.6" rx="11.1" ry="11.5" fill="#FFFDF9"/>
              <path d="M122.7 103.2 C126.0 95.6, 141.8 95.6, 144.4 103.2 C141.6 98.4, 126.2 98.4, 122.7 103.2 Z" fill="#D8C4B8" opacity="0.52"/>
              <ellipse cx="133.2" cy="106.0" rx="9.2" ry="10.3" fill="url(#bmIrisGalaxy___UID__)" stroke="#382217" stroke-width="1.25"/>
              <path d="M125.2 103.5 C126.9 97.8, 139.5 97.8, 141.2 103.5 C138.4 100.6, 128.0 100.6, 125.2 103.5 Z" fill="#261E45" opacity="0.45"/>
              <ellipse cx="133.2" cy="105.1" rx="4.4" ry="4.9" fill="#261E45"/>
              <path d="M127.6 111.7 Q133.2 115.6 138.8 111.7" stroke="#E5D8FF" stroke-width="2.0" stroke-linecap="round" opacity="0.82" fill="none"/>
              <path d="M133.8 105.6 L135.0 108.2 L137.6 109.0 L135.0 109.8 L133.8 112.4 L132.6 109.8 L130.0 109.0 L132.6 108.2 Z" fill="#FFF3BD"/>
              <ellipse cx="129.1" cy="100.7" rx="3.45" ry="3.85" fill="#FFFDF9"/>
              <circle cx="137.5" cy="110.2" r="1.75" fill="#FFFDF9"/>
              <circle cx="136.0" cy="100.2" r="0.95" fill="#FFFDF9" opacity="0.9"/>
              <path d="M122.2 100.8 C126.2 92.4, 142.2 92.6, 145.6 103.1" stroke="#3B251B" stroke-width="3.15" stroke-linecap="round" fill="none"/>
              <path d="M144.4 100.4 C147.4 98.0, 148.9 95.6, 149.4 93.5 M142.8 97.8 C145.1 95.4, 145.9 93.4, 146.0 91.6" stroke="#3B251B" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              <path d="M125.4 91.7 Q133.2 88.2 141.4 91.5" stroke="#6B4C3B" stroke-width="0.95" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M126.4 116.6 Q133.2 118.6 140.8 116.8" stroke="#5A3D2E" stroke-width="1.0" stroke-linecap="round" opacity="0.38" fill="none"/>
              <path d="M141.5 116.4 L143.1 118.4 M137.7 117.5 L138.6 119.5" stroke="#5A3D2E" stroke-width="0.85" stroke-linecap="round" opacity="0.44"/>
    `
          }
        ],

        // --- 5. MŨI (4 KIỂU TINH TẾ) ---
        nose: [
          {
            id: "nose-dot",
            name: "Mũi Chấm Nhỏ",
            style: "Tối giản",
            price: 0,
            svg: `<circle cx="110" cy="107" r="1.35" fill="#B58A74"/>`
          },
          {
            id: "nose-curve",
            name: "Mũi Nét Cong",
            style: "Chibi cute",
            price: 35000,
            svg: `<path d="M108.5 106 Q110 108.8 111.5 106" stroke="#A67A64" stroke-width="1.6" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "nose-blush",
            name: "Mũi Ửng Hồng",
            style: "Ngọt ngào",
            price: 45000,
            svg: `
              <ellipse cx="110" cy="107" rx="3.4" ry="2.1" fill="#F0AEB8" opacity="0.65"/>
              <circle cx="110" cy="107" r="1.2" fill="#B07A68"/>
            `
          },
          {
            id: "nose-slim",
            name: "Mũi Thanh Mảnh",
            style: "Thanh tú",
            price: 45000,
            svg: `<path d="M110.2 103.5 L109 107.6 L111.2 108.1" stroke="#A67A64" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
          },
          {
            id: "nose-pearl-glow",
            name: "Mũi Bắt Sáng Ngọc Trai",
            style: "Trong trẻo tự nhiên",
            price: 95000,
            svg: `
              <ellipse cx="110" cy="106.5" rx="2.4" ry="1.5" fill="#F3B8C0" opacity="0.5"/>
              <circle cx="110" cy="105.6" r="1.25" fill="#FFFDF9" opacity="0.92"/>
              <circle cx="110" cy="107.8" r="0.95" fill="#B58A74"/>
            `
          },
          {
            id: "nose-bandage",
            name: "Băng Cá Nhân Cute",
            style: "Năng động dễ thương",
            price: 140000,
            svg: `
              <rect x="101.5" y="103.5" width="17" height="6.2" rx="3.1" fill="#F8D8DE" stroke="#B6808B" stroke-width="1.2"/>
              <rect x="107" y="103.5" width="6" height="6.2" fill="#FFFDF9" opacity="0.85"/>
              <circle cx="104.3" cy="106.6" r="0.7" fill="#C98A99"/>
              <circle cx="115.7" cy="106.6" r="0.7" fill="#C98A99"/>
              <circle cx="110" cy="106.6" r="1.1" fill="#E39CA7"/>
            `
          }
        ],

        // --- 6. MIỆNG (6 KIỂU) ---
        mouth: [
          {
            id: "mouth-smile",
            name: "Môi Chúm Chím Bóng Nhẹ",
            style: "Chuẩn Baby Cute",
            price: 0,
            svg: `
              <path d="M104.2 119.6 Q107.2 117.4 110 118.6 Q112.8 117.4 115.8 119.6 Q110 124.2 104.2 119.6 Z" fill="#EDA2AA" opacity="0.88"/>
              <path d="M104.6 119.6 Q107.6 121.2 110 120.6 Q112.4 121.2 115.4 119.6" stroke="#76424B" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <path d="M107.4 122.4 Q110 123.3 112.6 122.4" stroke="#D17C88" stroke-width="0.9" stroke-linecap="round" opacity="0.55" fill="none"/>
              <ellipse cx="111.5" cy="121.4" rx="1.65" ry="0.7" fill="#FFFDF9" opacity="0.92"/>
            `
          },
          {
            id: "mouth-happy",
            name: "Cười Tươi Rạng Rỡ",
            style: "Vui vẻ",
            price: 45000,
            svg: `
              <path d="M103.5 116.2 Q110 125.6 116.5 116.2 Z" fill="#EC9EA9" stroke="#523B31" stroke-width="1.65" stroke-linejoin="round"/>
              <ellipse cx="110" cy="121.5" rx="3.2" ry="1.4" fill="#F7C2CB" opacity="0.8"/>
              <ellipse cx="111.4" cy="121.8" rx="1.3" ry="0.55" fill="#FFFDF9" opacity="0.85"/>
            `
          },
          {
            id: "mouth-cat",
            name: "Miệng Mèo :3",
            style: "Dễ thương",
            price: 55000,
            svg: `<path d="M103.6 117.4 Q106.8 121.2 110 117.4 Q113.2 121.2 116.4 117.4" stroke="#523B31" stroke-width="1.9" stroke-linecap="round" fill="none"/>`
          },
          {
            id: "mouth-oh",
            name: "Chữ O Bất Ngờ",
            style: "Ngơ ngác",
            price: 55000,
            svg: `
              <ellipse cx="110" cy="118.4" rx="3.3" ry="3.9" fill="#EC9FA9" stroke="#523B31" stroke-width="1.65"/>
              <ellipse cx="111.1" cy="120.2" rx="1.1" ry="0.6" fill="#FFFDF9" opacity="0.85"/>
            `
          },
          {
            id: "mouth-shy",
            name: "Cười E Thẹn",
            style: "Nhẹ nhàng",
            price: 60000,
            svg: `
              <ellipse cx="110" cy="118.8" rx="4.8" ry="2.2" fill="#F2B2BC" opacity="0.62"/>
              <path d="M105.5 118.0 Q110 120.8 114.5 118.0" stroke="#A65E6C" stroke-width="1.65" stroke-linecap="round" fill="none"/>
              <ellipse cx="111.2" cy="119.5" rx="1.2" ry="0.5" fill="#FFFDF9" opacity="0.85"/>
            `
          },
          {
            id: "mouth-pout",
            name: "Miệng Chu Nhẹ",
            style: "Hờn dỗi yêu",
            price: 65000,
            svg: `
              <ellipse cx="110" cy="118.8" rx="4.4" ry="2.3" fill="#F0AAB5" opacity="0.65"/>
              <path d="M106 119.0 Q110 116.0 114 119.0" stroke="#6E3F48" stroke-width="1.7" stroke-linecap="round" fill="none"/>
              <ellipse cx="111.2" cy="119.9" rx="1.2" ry="0.5" fill="#FFFDF9" opacity="0.85"/>
            `
          },
          {
            id: "mouth-glossy-rose",
            name: "Môi Son Bóng Hồng Đào",
            style: "Mọng nước dịu",
            price: 110000,
            svg: `
              <path d="M103.8 118.2 Q107 115.6 110 117.0 Q113 115.6 116.2 118.2 Q110 123.2 103.8 118.2 Z" fill="#E892A1" opacity="0.92"/>
              <path d="M104.4 118.1 Q110 121.0 115.6 118.1" stroke="#854653" stroke-width="1.45" stroke-linecap="round" fill="none"/>
              <ellipse cx="112.0" cy="119.8" rx="1.75" ry="0.75" fill="#FFFDF9" opacity="0.94"/>
              <circle cx="108.0" cy="120.2" r="0.65" fill="#FFFDF9" opacity="0.82"/>
            `
          },
          {
            id: "mouth-sparkle-grin",
            name: "Cười Tỏa Nắng",
            style: "Rạng rỡ đáng yêu",
            price: 150000,
            svg: `
              <path d="M102.5 115.4 Q110 126.6 117.5 115.4 Z" fill="#E69AA7" stroke="#523B31" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M104.6 116.5 H115.4" stroke="#FFFDF9" stroke-width="2" stroke-linecap="round"/>
              <ellipse cx="110" cy="121.4" rx="3.4" ry="1.6" fill="#F4BEC8"/>
            `
          },
          {
            id: "mouth-lollipop",
            name: "Ngậm Kẹo Mút Dâu",
            style: "Tinh nghịch ngọt ngào",
            price: 200000,
            svg: `
              <path d="M105 117.2 Q110 120.6 114.5 117.6" stroke="#523B31" stroke-width="1.8" stroke-linecap="round" fill="none"/>
              <line x1="114.5" y1="118.6" x2="128" y2="127" stroke="#FFFDF9" stroke-width="2.4" stroke-linecap="round"/>
              <circle cx="129" cy="128" r="6" fill="#F5CFD6" stroke="#523B31" stroke-width="1.5"/>
              <path d="M126 128 C126 125.5, 131.5 125.5, 131.5 128 C131.5 130, 128 130.5, 128 128.5" stroke="#E08B9B" stroke-width="1.4" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "mouth-petal-kiss",
            name: "Môi Cánh Hoa Tiểu Thư",
            style: "Trang nhã cao cấp",
            tier: "rare",
            price: 260000,
            svg: `
              <path d="M104 118.2 Q107 115.3 110 116.9 Q113 115.3 116 118.2 Q110 123.4 104 118.2 Z" fill="#DE889A" stroke="#854653" stroke-width="1.15" stroke-linejoin="round"/>
              <path d="M105.2 118.3 Q110 120.2 114.8 118.3" stroke="#7A3C49" stroke-width="1.1" stroke-linecap="round" fill="none"/>
              <ellipse cx="111.6" cy="119.9" rx="1.7" ry="0.72" fill="#FFFDF9" opacity="0.94"/>
            `
          }
        ],

        // --- 7. BIỂU CẢM KHUÔN MẶT (6 KIỂU) ---
        expr: [
          {
            id: "expr-calm",
            name: "Bình Yên",
            style: "Mặc định",
            price: 0,
            svg: ``
          },
          {
            id: "expr-cheer",
            name: "Hào Hứng ✨",
            style: "Tươi tắn",
            price: 60000,
            svg: `
              <g class="avatar-anim-expr">
                <path d="M166 67 L168.2 72.5 L173.8 73.6 L168.2 75.2 L166 80.6 L163.8 75.2 L158.2 73.6 L163.8 72.5 Z" fill="#F6DF98" stroke="#4A3525" stroke-width="1.15" stroke-linejoin="round"/>
                <path d="M51 75 V82 M47.5 78.5 H54.5" stroke="#DFB95E" stroke-width="2.1" stroke-linecap="round"/>
              </g>
            `
          },
          {
            id: "expr-love",
            name: "Yêu Đời ♡",
            style: "Ngọt ngào",
            price: 75000,
            svg: `
              <g class="avatar-anim-expr">
                <path d="M165 79 C165 79, 157 73, 157 68 C157 65, 159.5 63, 162 64 C163.4 64.5, 164.3 65.7, 165 66.8 C165.7 65.7, 166.6 64.5, 168 64 C170.5 63, 173 65, 173 68 C173 73, 165 79, 165 79 Z" fill="#EBA6B2" stroke="#4A3525" stroke-width="1.4" stroke-linejoin="round"/>
              </g>
            `
          },
          {
            id: "expr-focus",
            name: "Chăm Chỉ ✎",
            style: "Quyết tâm học",
            price: 80000,
            svg: `
              <g class="avatar-anim-expr">
                <rect x="157" y="63" width="22" height="16" rx="5" fill="#FCF5DC" stroke="#4A3525" stroke-width="1.4"/>
                <path d="M162 69 H174 M162 73 H170" stroke="#9B836B" stroke-width="1.5" stroke-linecap="round"/>
              </g>
            `
          },
          {
            id: "expr-shy",
            name: "Ngại Ngùng 〃",
            style: "E thẹn",
            price: 85000,
            svg: `
              <path d="M72 119 L74 115.5 M76 120 L78 116.5 M142 119 L144 115.5 M146 120 L148 116.5" stroke="#DC8A99" stroke-width="1.45" stroke-linecap="round"/>
            `
          },
          {
            id: "expr-sleepy",
            name: "Buồn Ngủ zZ",
            style: "Thư giãn",
            price: 95000,
            svg: `
              <g class="avatar-anim-expr">
                <text x="158" y="75" font-family="Quicksand, sans-serif" font-size="13" font-weight="700" fill="#8DA4BA">z</text>
                <text x="167" y="65" font-family="Quicksand, sans-serif" font-size="10" font-weight="700" fill="#A8BCD0">z</text>
              </g>
            `
          },
          {
            id: "expr-music",
            name: "Ngân Nga ♪",
            style: "Thư giãn nhẹ nhàng",
            price: 150000,
            svg: `
              <g class="avatar-anim-expr">
                <circle cx="161" cy="77" r="3.4" fill="#9EB4CC" stroke="#4A3525" stroke-width="1.2"/>
                <path d="M164 77 V63 L173 60 V72" stroke="#4A3525" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <circle cx="170" cy="73" r="3.2" fill="#E8A9B5" stroke="#4A3525" stroke-width="1.2"/>
              </g>
            `
          },
          {
            id: "expr-flower-aura",
            name: "Nở Hoa Hạnh Phúc ✿",
            style: "Hoa nở quanh mặt",
            tier: "rare",
            price: 240000,
            svg: `
              <g class="avatar-anim-expr">
                <circle cx="51" cy="82" r="6" fill="#F8D5DE" stroke="#4A3525" stroke-width="1.3"/><circle cx="51" cy="82" r="2.2" fill="#FBE8A6"/>
                <circle cx="169" cy="76" r="6.5" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.3"/><circle cx="169" cy="76" r="2.5" fill="#F4D78B"/>
                <circle cx="174" cy="92" r="4.2" fill="#D5E4F2" stroke="#4A3525" stroke-width="1.2"/><circle cx="174" cy="92" r="1.5" fill="#FFFDF9"/>
              </g>
            `
          },
          {
            id: "expr-butterfly",
            name: "Bướm Đậu Bên Vai",
            style: "Thơ mộng diệu kỳ",
            tier: "rare",
            price: 350000,
            svg: `
              <g class="avatar-anim-expr">
                <g transform="translate(169, 71) rotate(-14)">
                  <path d="M0 0 C-9 -10, -16 -5, -13 3 C-10 8, -3 6, 0 2 Z" fill="#CFE0F5" stroke="#4A3525" stroke-width="1.3"/>
                  <path d="M0 0 C9 -10, 16 -5, 13 3 C10 8, 3 6, 0 2 Z" fill="#E6D5F2" stroke="#4A3525" stroke-width="1.3"/>
                  <line x1="0" y1="-4" x2="0" y2="6" stroke="#4A3525" stroke-width="1.8" stroke-linecap="round"/>
                </g>
              </g>
            `
          },
          {
            id: "expr-aurora-stars",
            name: "Hào Quang Sao Băng ✧",
            style: "Tỏa sáng lộng lẫy",
            tier: "legend",
            price: 480000,
            svg: `
              <g class="avatar-anim-expr">
                <path class="stk-twinkle t1" d="M49 72 L51.2 77.5 L57 78.5 L52.2 81.8 L53.4 87.5 L49 84.5 L44.6 87.5 L45.8 81.8 L41 78.5 L46.8 77.5 Z" fill="#FBE8A6" stroke="#C59D44" stroke-width="1"/>
                <path class="stk-twinkle t2" d="M171 67 L173.5 73 L180 74 L174.8 77.5 L176 83.5 L171 80.2 L166 83.5 L167.2 77.5 L162 74 L168.5 73 Z" fill="#FBE8A6" stroke="#C59D44" stroke-width="1"/>
                <path class="stk-twinkle t3" d="M164 95 V103 M160 99 H168" stroke="#E5A2AE" stroke-width="2" stroke-linecap="round"/>
                <path class="stk-twinkle t1" d="M55 100 V106 M52 103 H58" stroke="#A6C2E0" stroke-width="2" stroke-linecap="round"/>
              </g>
            `
          }
        ],

        // --- 8. TRANG ĐIỂM (10 KIỂU DỊU MẮT — CĂN CHUẨN FORM BABY CUTE, KHÔNG ĐÈ LÔNG MÀY) ---
        makeup: [
          {
            id: "mk-natural",
            name: "Tự Nhiên",
            style: "Má hồng tán phấn mềm",
            price: 0,
            svg: `
              <ellipse cx="73.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushPink___UID__)"/><ellipse cx="146.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushPink___UID__)"/>
            `
          },
          {
            id: "mk-peach-blush",
            name: "Má Hồng Đào Phấn",
            style: "Ngọt ngào tán mềm",
            price: 55000,
            svg: `
              <ellipse cx="73.5" cy="119.5" rx="15.0" ry="9.4" fill="url(#bmBlushPeach___UID__)"/><ellipse cx="146.5" cy="119.5" rx="15.0" ry="9.4" fill="url(#bmBlushPeach___UID__)"/>
            `
          },
          {
            id: "mk-freckles",
            name: "Tàn Nhang Nắng Nhẹ",
            style: "Tây dịu dàng",
            price: 70000,
            svg: `
              <ellipse cx="73.5" cy="119.5" rx="15.0" ry="9.4" fill="url(#bmBlushPeach___UID__)"/><ellipse cx="146.5" cy="119.5" rx="15.0" ry="9.4" fill="url(#bmBlushPeach___UID__)"/>
              <circle cx="74" cy="119" r="1.0" fill="#B58268" opacity="0.72"/><circle cx="78.5" cy="117.5" r="0.9" fill="#B58268" opacity="0.7"/><circle cx="81" cy="120.5" r="0.85" fill="#B58268" opacity="0.65"/>
              <circle cx="146" cy="119" r="1.0" fill="#B58268" opacity="0.72"/><circle cx="141.5" cy="117.5" r="0.9" fill="#B58268" opacity="0.7"/><circle cx="139" cy="120.5" r="0.85" fill="#B58268" opacity="0.65"/>
            `
          },
          {
            id: "mk-heart-cheek",
            name: "Má Hồng Tim Nhỏ",
            style: "Đáng yêu",
            price: 85000,
            svg: `
              <ellipse cx="73.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushPink___UID__)"/><ellipse cx="146.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushPink___UID__)"/>
              <path d="M145 123 C145 123, 141.6 120.5, 141.6 118.7 C141.6 117.3, 143.0 116.7, 143.9 117.3 C144.5 117.6, 144.8 118.1, 145 118.5 C145.2 118.1, 145.5 117.6, 146.1 117.3 C147.0 116.7, 148.4 117.3, 148.4 118.7 C148.4 120.5, 145 123, 145 123 Z" fill="#DF7C8E" opacity="0.9"/>
            `
          },
          {
            id: "mk-rose-lip",
            name: "Phấn Mắt & Má Hồng",
            style: "Tiểu thư",
            price: 105000,
            svg: `
              <ellipse cx="86.5" cy="95.8" rx="11.5" ry="4.2" fill="url(#bmBlushRose___UID__)" opacity="0.85"/>
              <ellipse cx="133.5" cy="95.8" rx="11.5" ry="4.2" fill="url(#bmBlushRose___UID__)" opacity="0.85"/>
              <ellipse cx="73.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushRose___UID__)"/><ellipse cx="146.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushRose___UID__)"/>
            `
          },
          {
            id: "mk-star-glitter",
            name: "Nhũ Sao Lấp Lánh",
            style: "Dự tiệc pastel",
            price: 130000,
            svg: `
              <ellipse cx="86.5" cy="95.8" rx="11.5" ry="4.2" fill="url(#bmBlushPink___UID__)" opacity="0.72"/>
              <ellipse cx="133.5" cy="95.8" rx="11.5" ry="4.2" fill="url(#bmBlushPink___UID__)" opacity="0.72"/>
              <ellipse cx="73.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushPink___UID__)"/><ellipse cx="146.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushPink___UID__)"/>
              <path d="M75.5 116.5 L76.5 118.8 L78.8 119.2 L77.0 120.7 L77.5 123 L75.5 121.8 L73.5 123 L74.0 120.7 L72.2 119.2 L74.5 118.8 Z" fill="#FBE59E" stroke="#C59D44" stroke-width="0.6"/>
              <circle cx="145.5" cy="118.5" r="1.7" fill="#FFFDF9"/>
              <circle cx="142.0" cy="121.8" r="1.2" fill="#FBE59E"/>
            `
          },
          {
            id: "mk-sakura-petal",
            name: "Phấn Hoa Anh Đào",
            style: "Cánh hoa dưới mắt",
            price: 190000,
            svg: `
              <ellipse cx="86.5" cy="95.8" rx="11.5" ry="4.2" fill="url(#bmBlushPink___UID__)" opacity="0.8"/>
              <ellipse cx="133.5" cy="95.8" rx="11.5" ry="4.2" fill="url(#bmBlushPink___UID__)" opacity="0.8"/>
              <ellipse cx="73.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushPink___UID__)"/><ellipse cx="146.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushPink___UID__)"/>
              <path d="M142.5 118 C144.8 115.2, 149.2 116.4, 147.6 119.6 C146 121.2, 143 120.2, 142.5 118 Z" fill="#FBE0E7" stroke="#D18898" stroke-width="0.75"/>
            `
          },
          {
            id: "mk-pearl-tears",
            name: "Đính Ngọc Trai Dưới Mắt",
            style: "Idol tinh tế",
            tier: "rare",
            price: 290000,
            svg: `
              <ellipse cx="86.5" cy="95.8" rx="11.5" ry="4.2" fill="url(#bmBlushRose___UID__)" opacity="0.75"/>
              <ellipse cx="133.5" cy="95.8" rx="11.5" ry="4.2" fill="url(#bmBlushRose___UID__)" opacity="0.75"/>
              <ellipse cx="73.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushPink___UID__)"/><ellipse cx="146.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushPink___UID__)"/>
              <circle cx="86.5" cy="119.2" r="1.75" fill="#FFFDF9" stroke="#C5B5A0" stroke-width="0.7"/>
              <circle cx="81.2" cy="118.2" r="1.2" fill="#FFFDF9" stroke="#C5B5A0" stroke-width="0.45"/>
              <circle cx="133.5" cy="119.2" r="1.75" fill="#FFFDF9" stroke="#C5B5A0" stroke-width="0.7"/>
              <circle cx="138.8" cy="118.2" r="1.2" fill="#FFFDF9" stroke="#C5B5A0" stroke-width="0.45"/>
            `
          },
          {
            id: "mk-gold-butterfly",
            name: "Họa Tiết Bướm Vàng",
            style: "Lễ hội lung linh",
            tier: "rare",
            price: 390000,
            svg: `
              <ellipse cx="86.5" cy="95.8" rx="11.5" ry="4.2" fill="url(#bmBlushPeach___UID__)" opacity="0.75"/>
              <ellipse cx="133.5" cy="95.8" rx="11.5" ry="4.2" fill="url(#bmBlushPeach___UID__)" opacity="0.75"/>
              <ellipse cx="73.5" cy="119.5" rx="15.0" ry="9.4" fill="url(#bmBlushPeach___UID__)"/><ellipse cx="146.5" cy="119.5" rx="15.0" ry="9.4" fill="url(#bmBlushPeach___UID__)"/>
              <path d="M145.5 119 C142.2 115.6, 139.8 118.5, 142.6 120.8 C144.0 121.6, 145.5 120.4, 145.5 119 Z" fill="#F6DC8C" stroke="#B68B3C" stroke-width="0.65"/>
              <path d="M145.5 119 C148.8 115.6, 151.2 118.5, 148.4 120.8 C147.0 121.6, 145.5 120.4, 145.5 119 Z" fill="#F6DC8C" stroke="#B68B3C" stroke-width="0.65"/>
              <circle cx="75" cy="119.5" r="1.4" fill="#FBE8A6"/>
            `
          },
          {
            id: "mk-celestial-glow",
            name: "Trang Điểm Tiên Nữ Ánh Sao",
            style: "Huyền ảo cao cấp",
            tier: "legend",
            price: 520000,
            svg: `
              <ellipse cx="86.5" cy="95.8" rx="12.0" ry="4.4" fill="url(#bmBlushRose___UID__)" opacity="0.8"/>
              <ellipse cx="133.5" cy="95.8" rx="12.0" ry="4.4" fill="url(#bmBlushRose___UID__)" opacity="0.8"/>
              <ellipse cx="73.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushRose___UID__)"/><ellipse cx="146.5" cy="119.5" rx="14.5" ry="9.2" fill="url(#bmBlushRose___UID__)"/>
              <path d="M75.5 116.5 L76.5 118.8 L78.8 119.2 L77.0 120.7 L77.5 123 L75.5 121.8 L73.5 123 L74.0 120.7 L72.2 119.2 L74.5 118.8 Z" fill="#FBE8A6" stroke="#C59D44" stroke-width="0.55"/>
              <path d="M144.5 116.5 L145.5 118.8 L147.8 119.2 L146.0 120.7 L146.5 123 L144.5 121.8 L142.5 123 L143.0 120.7 L141.2 119.2 L143.5 118.8 Z" fill="#FBE8A6" stroke="#C59D44" stroke-width="0.55"/>
              <circle cx="86.5" cy="119.2" r="1.45" fill="#FFFDF9"/><circle cx="133.5" cy="119.2" r="1.45" fill="#FFFDF9"/>
            `
          }
        ],

        // --- 9. GIÀY & DÉP (7 ĐÔI ĐA DẠNG) ---
        shoes: [
          {
            id: "shoe-maryjane",
            name: "Mary Jane Đế Dày & Tất Nhăn",
            style: "Hàn Quốc dịu (Ảnh 1)",
            price: 0,
            svg: `
              <path d="M88 229 C86.5 234, 88.5 239, 87 244 C86.5 247, 88 249, 94.5 249 C101 249, 102.5 247, 102 244 C100.5 239, 102.5 234, 101 229 C97 227.5, 92 227.5, 88 229 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M89 235 C92.5 236.8, 96.5 236.8, 100 235 M89 241 C92.5 242.8, 96.5 242.8, 100 241" stroke="#D5C8B5" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <path d="M119 229 C117.5 234, 119.5 239, 118 244 C117.5 247, 119 249, 125.5 249 C132 249, 133.5 247, 133 244 C131.5 239, 133.5 234, 132 229 C128 227.5, 123 227.5, 119 229 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M120 235 C123.5 236.8, 127.5 236.8, 131 235 M120 241 C123.5 242.8, 127.5 242.8, 131 241" stroke="#D5C8B5" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <path d="M82.5 251.5 C82.5 245, 105.5 245, 106.5 251.5 C107 256.5, 101 258.5, 94.5 258.5 C88 258.5, 82 256.5, 82.5 251.5 Z" fill="#8C634B" stroke="#4A3525" stroke-width="2.0"/>
              <path d="M83.5 254.5 C88.5 257.2, 100.5 257.2, 105.5 254.5" stroke="#5B3E2E" stroke-width="2.3" stroke-linecap="round" fill="none"/>
              <path d="M86 248.2 Q94.5 250.2 103 248.2" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" fill="none"/>
              <circle cx="88.5" cy="248.6" r="1.4" fill="#E8CE8E"/>
              <path d="M113.5 251.5 C114.5 245, 137.5 245, 137.5 251.5 C138 256.5, 132 258.5, 125.5 258.5 C119 258.5, 113 256.5, 113.5 251.5 Z" fill="#8C634B" stroke="#4A3525" stroke-width="2.0"/>
              <path d="M114.5 254.5 C119.5 257.2, 131.5 257.2, 136.5 254.5" stroke="#5B3E2E" stroke-width="2.3" stroke-linecap="round" fill="none"/>
              <path d="M117 248.2 Q125.5 250.2 134 248.2" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" fill="none"/>
              <circle cx="131.5" cy="248.6" r="1.4" fill="#E8CE8E"/>
            `
          },
          {
            id: "shoe-bear-slipper",
            name: "Dép Bông Gấu Nhà",
            style: "Dép đi nhà cozy",
            price: 85000,
            svg: `
              <ellipse cx="94.5" cy="252.5" rx="12" ry="7.2" fill="#F6E5CA" stroke="#4A3525" stroke-width="2"/>
              <circle cx="87" cy="246.5" r="2.7" fill="#EBD0A8" stroke="#4A3525" stroke-width="1.3"/>
              <circle cx="102" cy="246.5" r="2.7" fill="#EBD0A8" stroke="#4A3525" stroke-width="1.3"/>
              <circle cx="92" cy="252" r="1.1" fill="#4A3525"/><circle cx="97" cy="252" r="1.1" fill="#4A3525"/>
              <ellipse cx="125.5" cy="252.5" rx="12" ry="7.2" fill="#F6E5CA" stroke="#4A3525" stroke-width="2"/>
              <circle cx="118" cy="246.5" r="2.7" fill="#EBD0A8" stroke="#4A3525" stroke-width="1.3"/>
              <circle cx="133" cy="246.5" r="2.7" fill="#EBD0A8" stroke="#4A3525" stroke-width="1.3"/>
              <circle cx="123" cy="252" r="1.1" fill="#4A3525"/><circle cx="128" cy="252" r="1.1" fill="#4A3525"/>
            `
          },
          {
            id: "shoe-pastel-slides",
            name: "Dép Quai Ngang Pastel",
            style: "Dép đi dạo",
            price: 95000,
            svg: `
              <ellipse cx="94.5" cy="254" rx="11.5" ry="5.6" fill="#F7E4EA" stroke="#4A3525" stroke-width="1.9"/>
              <path d="M84.5 251.5 C88.5 245.5, 100.5 245.5, 104.5 251.5 Z" fill="#E6ABB5" stroke="#4A3525" stroke-width="1.8" stroke-linejoin="round"/>
              <ellipse cx="125.5" cy="254" rx="11.5" ry="5.6" fill="#F7E4EA" stroke="#4A3525" stroke-width="1.9"/>
              <path d="M115.5 251.5 C119.5 245.5, 131.5 245.5, 135.5 251.5 Z" fill="#E6ABB5" stroke="#4A3525" stroke-width="1.8" stroke-linejoin="round"/>
            `
          },
          {
            id: "shoe-beach-sandal",
            name: "Dép Sandal Đi Biển",
            style: "Mùa hè mát mẻ",
            price: 115000,
            svg: `
              <ellipse cx="94.5" cy="254" rx="11" ry="5.2" fill="#D5B388" stroke="#4A3525" stroke-width="1.9"/>
              <path d="M86.5 252 L94.5 247 L102.5 252 M88.5 244 H100.5" stroke="#9B7554" stroke-width="2" stroke-linecap="round" fill="none"/>
              <ellipse cx="125.5" cy="254" rx="11" ry="5.2" fill="#D5B388" stroke="#4A3525" stroke-width="1.9"/>
              <path d="M117.5 252 L125.5 247 L133.5 252 M119.5 244 H131.5" stroke="#9B7554" stroke-width="2" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "shoe-sneaker-cream",
            name: "Giày Thể Thao Mũi Tròn Y2K",
            style: "Phối quần ống rộng",
            price: 145000,
            svg: `
              <path d="M88.5 236 C88 241, 88.5 244, 88 247 H101 C100.5 244, 101 241, 100.5 236 Z" fill="#F4F1EA" stroke="#4A3525" stroke-width="1.5"/>
              <path d="M119.5 236 C119 241, 119.5 244, 119 247 H132 C131.5 244, 132 241, 131.5 236 Z" fill="#F4F1EA" stroke="#4A3525" stroke-width="1.5"/>
              <path d="M81 252.5 C81 244.5, 106.5 244.5, 107.5 252.5 C107.8 257, 101.5 259, 94.5 259 C87.5 259, 80.8 257, 81 252.5 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.0"/>
              <path d="M82.5 255.2 C88 257.8, 100.5 257.8, 106 255.2" stroke="#D8CEBE" stroke-width="2.2" stroke-linecap="round" fill="none"/>
              <path d="M89.5 248.5 H99.5 M90.5 251.2 H98.5" stroke="#A69588" stroke-width="1.4" stroke-linecap="round"/>
              <path d="M112.5 252.5 C113.5 244.5, 139 244.5, 139 252.5 C139.2 257, 132.5 259, 125.5 259 C118.5 259, 112.2 257, 112.5 252.5 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2.0"/>
              <path d="M114 255.2 C119.5 257.8, 132 257.8, 137.5 255.2" stroke="#D8CEBE" stroke-width="2.2" stroke-linecap="round" fill="none"/>
              <path d="M120.5 248.5 H130.5 M121.5 251.2 H129.5" stroke="#A69588" stroke-width="1.4" stroke-linecap="round"/>
            `
          },
          {
            id: "shoe-loafer-socks",
            name: "Loafer & Tất Ống Len Nhăn",
            style: "Học đường Y2K (Ảnh 3)",
            price: 165000,
            svg: `
              <path d="M87 224 C86 232, 85 240, 83.5 247 C83 250, 87 251.5, 94.5 251.5 C102 251.5, 105.5 250, 105 247 C103.5 240, 103 232, 102 224 C98 222.5, 91 222.5, 87 224 Z" fill="#FAF6EE" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M86 233 C91 235.5, 98 235.5, 103 233 M85 240 C90.5 243, 98.5 243, 104 240 M85 246 C91 248.5, 98 248.5, 104 246" stroke="#D5C8B5" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <path d="M118 224 C117 232, 116.5 240, 115 247 C114.5 250, 118 251.5, 125.5 251.5 C133 251.5, 137 250, 136.5 247 C135 240, 134 232, 133 224 C129 222.5, 122 222.5, 118 224 Z" fill="#FAF6EE" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M117 233 C122 235.5, 129 235.5, 134 233 M116 240 C121.5 243, 129.5 243, 135 240 M116 246 C122 248.5, 129 248.5, 135 246" stroke="#D5C8B5" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <path d="M82 252 C82 246, 106 246, 107 252 C107.5 257, 101 259, 94.5 259 C88 259, 81.5 257, 82 252 Z" fill="#6E5242" stroke="#4A3525" stroke-width="2.0"/>
              <rect x="90" y="248.8" width="9" height="3.2" rx="1.2" fill="#DFC384"/>
              <path d="M113 252 C114 246, 138 246, 138 252 C138.5 257, 132 259, 125.5 259 C119 259, 112.5 257, 113 252 Z" fill="#6E5242" stroke="#4A3525" stroke-width="2.0"/>
              <rect x="121" y="248.8" width="9" height="3.2" rx="1.2" fill="#DFC384"/>
            `
          },
          {
            id: "shoe-plaid-warmers",
            name: "Tất Ống Caro Xanh Y2K",
            style: "Leg Warmers (Ảnh 2)",
            price: 185000,
            svg: `
              <path d="M86 222 C85 233, 82 244, 80 253 C84 257, 105 257, 108 253 C106 244, 104 233, 103 222 C98 220.5, 91 220.5, 86 222 Z" fill="#C7DDF0" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M86 231 H103 M84 240 H105 M82 249 H107 M91 222 L89 254 M98 222 L100 254" stroke="#FFFDF9" stroke-width="1.45" opacity="0.78" fill="none"/>
              <path d="M83 246 C89 249, 100 249, 106 246" stroke="#89ABC9" stroke-width="1.35" stroke-linecap="round" fill="none"/>
              <path d="M117 222 C116 233, 114 244, 112 253 C115 257, 136 257, 140 253 C138 244, 135 233, 134 222 C129 220.5, 122 220.5, 117 222 Z" fill="#C7DDF0" stroke="#4A3525" stroke-width="1.95" stroke-linejoin="round"/>
              <path d="M117 231 H134 M115 240 H136 M113 249 H138 M122 222 L120 254 M129 222 L131 254" stroke="#FFFDF9" stroke-width="1.45" opacity="0.78" fill="none"/>
              <path d="M114 246 C120 249, 131 249, 137 246" stroke="#89ABC9" stroke-width="1.35" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "shoe-vintage-boots",
            name: "Ủng Nhăn Nâu Cafe Y2K",
            style: "Slouchy Boots (Ảnh 2)",
            price: 195000,
            svg: `
              <rect x="88" y="220" width="13" height="9" rx="2.5" fill="#FAF4E8" stroke="#4A3525" stroke-width="1.5"/>
              <rect x="119" y="220" width="13" height="9" rx="2.5" fill="#FAF4E8" stroke="#4A3525" stroke-width="1.5"/>
              <path d="M85.5 227 C84 234, 85.5 240, 83 248 C81.5 254, 86 258.5, 94.5 258.5 C103 258.5, 107 255, 105.5 248 C103.5 240, 104.5 234, 103.5 227 C98 225.5, 91 225.5, 85.5 227 Z" fill="#8C6B54" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M85 235 C90 238, 99 238, 104 235 M84 243 C90 246, 99 246, 105 243 M83.5 254 C90 256.8, 99 256.8, 105.5 254" stroke="#5E4332" stroke-width="1.55" stroke-linecap="round" fill="none"/>
              <path d="M116.5 227 C115.5 234, 116.5 240, 114.5 248 C113 255, 117 258.5, 125.5 258.5 C134 258.5, 138.5 254, 137 248 C134.5 240, 136 234, 134.5 227 C129 225.5, 122 225.5, 116.5 227 Z" fill="#8C6B54" stroke="#4A3525" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M116 235 C121 238, 130 238, 135 235 M115 243 C121 246, 130 246, 136 243 M114.5 254 C121 256.8, 130 256.8, 136.5 254" stroke="#5E4332" stroke-width="1.55" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "shoe-lavender-warmers",
            name: "Mary Jane Tím & Tất Ống",
            style: "Leg Warmers (Ảnh 3)",
            price: 220000,
            svg: `
              <path d="M87 223 C86 232, 85 240, 83.5 248 C83 251, 87 252, 94.5 252 C102 252, 105.5 251, 105 248 C103.5 240, 103 232, 102 223 C98 221.5, 91 221.5, 87 223 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M91 224 V247 M98 224 V247 M85 245 C90 248, 99 248, 104 245" stroke="#DDD2C4" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <path d="M118 223 C117 232, 116.5 240, 115 248 C114.5 251, 118 252, 125.5 252 C133 252, 137 251, 136.5 248 C135 240, 134 232, 133 223 C129 221.5, 122 221.5, 118 223 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M122 224 V247 M129 224 V247 M116 245 C121 248, 130 248, 135 245" stroke="#DDD2C4" stroke-width="1.25" stroke-linecap="round" fill="none"/>
              <path d="M82 252 C82 246, 106 246, 107 252 C107.5 257, 101 259, 94.5 259 C88 259, 81.5 257, 82 252 Z" fill="#B5A6D9" stroke="#4A3525" stroke-width="2.0"/>
              <path d="M86 248.5 Q94.5 250.5 103 248.5" stroke="#4A3525" stroke-width="1.9" fill="none"/>
              <path d="M113 252 C114 246, 138 246, 138 252 C138.5 257, 132 259, 125.5 259 C119 259, 112.5 257, 113 252 Z" fill="#B5A6D9" stroke="#4A3525" stroke-width="2.0"/>
              <path d="M117 248.5 Q125.5 250.5 134 248.5" stroke="#4A3525" stroke-width="1.9" fill="none"/>
            `
          },
          {
            id: "shoe-bear-socks",
            name: "Giày Kem & Tất Cao Cổ Gấu",
            style: "Cozy ngọt (Ảnh 6)",
            price: 245000,
            svg: `
              <path d="M88 222 C87.5 232, 88 242, 88 249 H101 C101 242, 101.5 232, 101 222 C97 221, 92 221, 88 222 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.7"/>
              <path d="M119 222 C118.5 232, 119 242, 119 249 H132 C132 242, 132.5 232, 132 222 C128 221, 123 221, 119 222 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.7"/>
              <ellipse cx="94.5" cy="253" rx="11.8" ry="6.4" fill="#EBD5CC" stroke="#4A3525" stroke-width="2.0"/>
              <path d="M85.5 249 Q90 246.5 94.5 249 Q99 246.5 103.5 249" stroke="#4A3525" stroke-width="1.5" fill="none"/>
              <ellipse cx="125.5" cy="253" rx="11.8" ry="6.4" fill="#EBD5CC" stroke="#4A3525" stroke-width="2.0"/>
              <path d="M116.5 249 Q121 246.5 125.5 249 Q130 246.5 134.5 249" stroke="#4A3525" stroke-width="1.5" fill="none"/>
            `
          },
          {
            id: "shoe-ribbon-ballet",
            name: "Giày Ba-Lê Ruy Băng Hồng",
            style: "Mềm mại duyên dáng",
            price: 280000,
            svg: `
              <path d="M89.5 233 L100.5 241 M100.5 233 L89.5 241 M89.5 241 L100.5 247 M100.5 241 L89.5 247" stroke="#DF9CA8" stroke-width="1.6" stroke-linecap="round"/>
              <path d="M119.5 233 L130.5 241 M130.5 233 L119.5 241 M119.5 241 L130.5 247 M130.5 241 L119.5 247" stroke="#DF9CA8" stroke-width="1.6" stroke-linecap="round"/>
              <ellipse cx="94.5" cy="253" rx="11.2" ry="6.2" fill="#F6CFD7" stroke="#4A3525" stroke-width="2"/>
              <ellipse cx="125.5" cy="253" rx="11.2" ry="6.2" fill="#F6CFD7" stroke="#4A3525" stroke-width="2"/>
              <circle cx="94.5" cy="247.5" r="2.2" fill="#E39CA7"/><circle cx="125.5" cy="247.5" r="2.2" fill="#E39CA7"/>
            `
          },
          {
            id: "shoe-platform-sandal",
            name: "Sandal Đế Bánh Mì Đen Y2K",
            style: "Cá tính (Ảnh 4)",
            price: 340000,
            svg: `
              <path d="M82 251 C82 246, 106 246, 107 251 L106 258 C100 260, 89 260, 83 258 Z" fill="#464247" stroke="#2D292D" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M84 254.5 H105 M87 244 H102 M87 248 H102" stroke="#2D292D" stroke-width="2.2" stroke-linecap="round"/>
              <path d="M113 251 C114 246, 138 246, 138 251 L137 258 C131 260, 120 260, 114 258 Z" fill="#464247" stroke="#2D292D" stroke-width="2.0" stroke-linejoin="round"/>
              <path d="M115 254.5 H136 M118 244 H133 M118 248 H133" stroke="#2D292D" stroke-width="2.2" stroke-linecap="round"/>
            `
          },
          {
            id: "shoe-bunny-boots",
            name: "Ủng Lông Tai Thỏ Kem",
            style: "Ấm áp siêu cưng",
            price: 390000,
            svg: `
              <path d="M86 232 H103 V251.5 C103 256.5, 83.5 257.5, 82.5 252.5 V236 C82.5 233, 84.5 232, 86 232 Z" fill="#FAF0DE" stroke="#4A3525" stroke-width="2" stroke-linejoin="round"/>
              <rect x="84" y="229" width="21" height="7" rx="3.5" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.6"/>
              <ellipse cx="89" cy="225" rx="2.5" ry="5" transform="rotate(-12 89 225)" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.3"/>
              <ellipse cx="99" cy="225" rx="2.5" ry="5" transform="rotate(12 99 225)" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.3"/>
              <path d="M117 232 H134 C135.5 232, 137.5 233, 137.5 236 V252.5 C136.5 257.5, 117 256.5, 117 251.5 V232 Z" fill="#FAF0DE" stroke="#4A3525" stroke-width="2" stroke-linejoin="round"/>
              <rect x="115" y="229" width="21" height="7" rx="3.5" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.6"/>
              <ellipse cx="121" cy="225" rx="2.5" ry="5" transform="rotate(-12 121 225)" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.3"/>
              <ellipse cx="131" cy="225" rx="2.5" ry="5" transform="rotate(12 131 225)" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.3"/>
            `
          },
          {
            id: "shoe-lolita-lace",
            name: "Mary Jane Đen & Tất Ống Trắng",
            style: "Preppy đế dày (Ảnh 4)",
            tier: "rare",
            price: 520000,
            svg: `
              <path d="M87 223 C85.5 232, 84.5 240, 83 248 C82.5 251, 87 252, 94.5 252 C102 252, 106 251, 105.5 248 C104 240, 103 232, 102 223 C98 221.5, 91 221.5, 87 223 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M85.5 234 C90.5 236.5, 98.5 236.5, 103.5 234 M84.5 242 C90 245, 99 245, 104.5 242" stroke="#D5C8B5" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              <path d="M118 223 C117 232, 116 240, 114.5 248 C114 251, 118 252, 125.5 252 C133 252, 137.5 251, 137 248 C135.5 240, 134.5 232, 133 223 C129 221.5, 122 221.5, 118 223 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M116.5 234 C121.5 236.5, 129.5 236.5, 134.5 234 M115.5 242 C121 245, 130 245, 135.5 242" stroke="#D5C8B5" stroke-width="1.4" stroke-linecap="round" fill="none"/>
              <path d="M81.5 252 C81.5 245.5, 106.5 245.5, 107.5 252 C108 257.5, 101.5 259.5, 94.5 259.5 C87.5 259.5, 81 257.5, 81.5 252 Z" fill="#464247" stroke="#2D292D" stroke-width="2.05"/>
              <path d="M83 255.2 C88.5 258, 100.5 258, 106 255.2" stroke="#262227" stroke-width="2.2" stroke-linecap="round" fill="none"/>
              <path d="M86 248.2 Q94.5 250.2 103 248.2" stroke="#262227" stroke-width="2.1" fill="none"/>
              <circle cx="88.5" cy="248.5" r="1.35" fill="#E6E2DC"/>
              <path d="M112.5 252 C113.5 245.5, 138.5 245.5, 138.5 252 C139 257.5, 132.5 259.5, 125.5 259.5 C118.5 259.5, 112 257.5, 112.5 252 Z" fill="#464247" stroke="#2D292D" stroke-width="2.05"/>
              <path d="M114 255.2 C119.5 258, 131.5 258, 137 255.2" stroke="#262227" stroke-width="2.2" stroke-linecap="round" fill="none"/>
              <path d="M117 248.2 Q125.5 250.2 134 248.2" stroke="#262227" stroke-width="2.1" fill="none"/>
              <circle cx="131.5" cy="248.5" r="1.35" fill="#E6E2DC"/>
            `
          },
          {
            id: "shoe-geta-sakura",
            name: "Guốc Gỗ Geta & Tất Tabi",
            style: "Cổ điển Nhật Bản",
            tier: "rare",
            price: 640000,
            svg: `
              <rect x="88" y="230" width="13" height="19" rx="3" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.6"/>
              <rect x="119" y="230" width="13" height="19" rx="3" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.6"/>
              <rect x="83.5" y="250" width="22" height="5.5" rx="2" fill="#DFC39B" stroke="#4A3525" stroke-width="1.8"/>
              <rect x="86.5" y="255.5" width="4.5" height="3.5" fill="#B59168" stroke="#4A3525" stroke-width="1.2"/>
              <rect x="98" y="255.5" width="4.5" height="3.5" fill="#B59168" stroke="#4A3525" stroke-width="1.2"/>
              <path d="M86.5 250 L94.5 245 L102.5 250" stroke="#E08B9B" stroke-width="2.6" stroke-linecap="round" fill="none"/>
              <rect x="114.5" y="250" width="22" height="5.5" rx="2" fill="#DFC39B" stroke="#4A3525" stroke-width="1.8"/>
              <rect x="117.5" y="255.5" width="4.5" height="3.5" fill="#B59168" stroke="#4A3525" stroke-width="1.2"/>
              <rect x="129" y="255.5" width="4.5" height="3.5" fill="#B59168" stroke="#4A3525" stroke-width="1.2"/>
              <path d="M117.5 250 L125.5 245 L133.5 250" stroke="#E08B9B" stroke-width="2.6" stroke-linecap="round" fill="none"/>
            `
          },
          {
            id: "shoe-star-heels",
            name: "Giày Dạ Hội Dải Sao",
            style: "Vũ hội ánh trăng",
            tier: "legend",
            price: 790000,
            svg: `
              <path d="M89.5 241 H100.5 M119.5 241 H130.5" stroke="#E2C170" stroke-width="2.4" stroke-linecap="round"/>
              <ellipse cx="94.5" cy="253" rx="11.5" ry="6.4" fill="#9BB0D4" stroke="#4A3525" stroke-width="2"/>
              <ellipse cx="125.5" cy="253" rx="11.5" ry="6.4" fill="#9BB0D4" stroke="#4A3525" stroke-width="2"/>
              <path d="M94.5 246.5 L95.8 249.3 L98.9 249.7 L96.7 251.7 L97.3 254.7 L94.5 253.1 L91.7 254.7 L92.3 251.7 L90.1 249.7 L93.2 249.3 Z" fill="#FBE8A6" stroke="#4A3525" stroke-width="0.9"/>
              <path d="M125.5 246.5 L126.8 249.3 L129.9 249.7 L127.7 251.7 L128.3 254.7 L125.5 253.1 L122.7 254.7 L123.3 251.7 L121.1 249.7 L124.2 249.3 Z" fill="#FBE8A6" stroke="#4A3525" stroke-width="0.9"/>
            `
          },
          {
            id: "shoe-crystal-slipper",
            name: "Hài Pha Lê Công Chúa",
            style: "Trong suốt lấp lánh",
            tier: "legend",
            price: 950000,
            svg: `
              <ellipse cx="94.5" cy="253" rx="11.8" ry="6.5" fill="rgba(218, 238, 252, 0.92)" stroke="#7E9FBF" stroke-width="2"/>
              <ellipse cx="125.5" cy="253" rx="11.8" ry="6.5" fill="rgba(218, 238, 252, 0.92)" stroke="#7E9FBF" stroke-width="2"/>
              <path d="M88.5 252.5 Q94.5 249.5 100.5 252.5 M119.5 252.5 Q125.5 249.5 131.5 252.5" stroke="#FFFDF9" stroke-width="2" stroke-linecap="round"/>
              <circle cx="94.5" cy="248" r="2.8" fill="#FBE8A6" stroke="#B68B3C" stroke-width="1"/>
              <circle cx="125.5" cy="248" r="2.8" fill="#FBE8A6" stroke="#B68B3C" stroke-width="1"/>
              <path class="stk-twinkle t1" d="M82.5 246.5 V251.5 M80 249 H85" stroke="#FBE8A6" stroke-width="1.6" stroke-linecap="round"/>
              <path class="stk-twinkle t2" d="M137.5 246.5 V251.5 M135 249 H140" stroke="#FBE8A6" stroke-width="1.6" stroke-linecap="round"/>
            `
          }
        ]
      }
  };

  // =========================================================================
  // PHẦN C: GIAO DIỆN MODAL TỦ ĐỒ (#avatarModal)
  // =========================================================================
  const BE_MAY_MODAL_HTML = `
    <div class="modal-card avatar-modal-card" role="dialog" aria-modal="true" aria-labelledby="avatarModalTitle">
      <div class="sticker-header-bar">
        <div style="display:flex; align-items:center; gap:7px;">
          <span id="avatarModalTitle" style="font-size:1rem; font-weight:700;">Tủ Đồ Nhân Vật</span>
          <span class="avatar-count-pill" id="avatarOwnedCountPill">10/182</span>
        </div>
        <div class="sticker-wallet-pills">
          <span class="wallet-chip money" id="avatarMoneyPill" title="Quỹ tiết kiệm học tập khả dụng">🪙 0đ</span>
          <button type="button" class="btn btn-sm" id="btnCloseAvatarModal" aria-label="Đóng" style="padding:3px 9px;">✕</button>
        </div>
      </div>

      <div class="avatar-workspace">
        <div class="avatar-stage-col">
          <div class="avatar-stage-card">
            <div class="avatar-tryon-badge" id="avatarTryonBadge" hidden>
              <span id="avatarTryonText">Đang mặc thử</span>
              <button type="button" class="avatar-tryon-reset" id="btnAvatarResetTry">Hoàn tác</button>
            </div>
            <div class="avatar-figure-wrap" id="avatarStageFigure"></div>
          </div>

          <div class="avatar-name-row">
            <input type="text" id="avatarNameInput" class="text-input avatar-name-input" maxlength="22" placeholder="Đặt tên nhân vật..." />
          </div>

          <div class="avatar-tone-box">
            <div class="avatar-tone-row">
              <span class="avatar-tone-label">Màu tóc</span>
              <div class="avatar-swatches" id="avatarHairColorRow"></div>
            </div>
            <div class="avatar-tone-row">
              <span class="avatar-tone-label">Tông da</span>
              <div class="avatar-swatches" id="avatarSkinColorRow"></div>
            </div>
          </div>

          <div class="avatar-stage-actions">
            <button type="button" class="sticker-mini-action" id="btnAvatarToggleDesk" title="Hiện hoặc ẩn nhân vật ở góc dưới màn hình">📌 Hiện ở góc</button>
            <button type="button" class="sticker-mini-action" id="btnAvatarRandom" title="Phối ngẫu nhiên từ các món bạn đã sở hữu">🎲 Phối nhanh</button>
          </div>
        </div>

        <div class="avatar-closet-col">
          <div class="avatar-cat-wrap" id="avatarCatWrap">
            <div class="avatar-cat-bar-head">
              <div class="avatar-cat-active-nav">
                <button type="button" class="avatar-cat-step-btn" id="btnAvatarCatPrev" title="Danh mục trước">‹</button>
                <span class="avatar-cat-current-pill" id="avatarCatCurrentLabel">Trang phục</span>
                <button type="button" class="avatar-cat-step-btn" id="btnAvatarCatNext" title="Danh mục tiếp">›</button>
              </div>
              <button type="button" class="avatar-cat-collapse-btn" id="btnToggleAvatarCatBar" aria-expanded="true" title="Thu gọn hoặc mở rộng thanh danh mục">
                <span id="avatarCatToggleText">Thu gọn</span>
                <span id="avatarCatToggleIcon">▴</span>
              </button>
            </div>
            <div class="avatar-cat-tabs" id="avatarCatTabs" role="tablist">
              <button type="button" class="avatar-cat-tab active" data-avatar-cat="outfit">Trang phục</button>
              <button type="button" class="avatar-cat-tab" data-avatar-cat="hair">Tóc</button>
              <button type="button" class="avatar-cat-tab" data-avatar-cat="hat">Nón</button>
              <button type="button" class="avatar-cat-tab" data-avatar-cat="acc">Phụ kiện</button>
              <button type="button" class="avatar-cat-tab" data-avatar-cat="eyes">Mắt</button>
              <button type="button" class="avatar-cat-tab" data-avatar-cat="nose">Mũi</button>
              <button type="button" class="avatar-cat-tab" data-avatar-cat="mouth">Miệng</button>
              <button type="button" class="avatar-cat-tab" data-avatar-cat="expr">Biểu cảm</button>
              <button type="button" class="avatar-cat-tab" data-avatar-cat="makeup">Trang điểm</button>
              <button type="button" class="avatar-cat-tab" data-avatar-cat="shoes">Giày dép</button>
            </div>
          </div>

          <div class="avatar-hair-palette-bar" id="avatarHairPaletteBar" hidden>
            <div class="avatar-hair-palette-head">
              <span>🎨 Màu tóc:</span>
              <span class="avatar-hair-palette-name" id="avatarHairPaletteActiveName">Nâu hạt dẻ</span>
            </div>
            <div class="avatar-hair-palette-swatches" id="avatarHairPaletteSwatches"></div>
          </div>

          <div class="avatar-grid" id="avatarGrid"></div>
        </div>
      </div>
    </div>
`;

  function ensureBeMayModalDOM() {
    let modal = document.getElementById("avatarModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.className = "modal-backdrop";
      modal.id = "avatarModal";
      modal.setAttribute("aria-hidden", "true");
      const toast = document.getElementById("toast");
      if (toast && toast.parentNode) {
        toast.parentNode.insertBefore(modal, toast);
      } else if (document.body) {
        document.body.appendChild(modal);
      }
    }
    if (modal && !modal.querySelector(".avatar-modal-card")) {
      modal.innerHTML = BE_MAY_MODAL_HTML;
    }
    return modal;
  }
  ensureBeMayModalDOM();

  // =========================================================================
  // PHẦN D: BỘ VẼ, TỦ ĐỒ & TƯƠNG TÁC NHÂN VẬT BÉ MÂY (window.AvatarUI)
  // =========================================================================
  const AvatarUI = {
      backdrop: ensureBeMayModalDOM(),
      activeCat: "outfit",
      catBarCollapsed: false,
      previewOverride: null,
      lastDeskPomoState: null,
      lastDeskSig: "",
      breakActivity: "dance", // "dance" | "boba" | "stretch"
      lastQuoteByGroup: { focus: -1, break: -1, idle: -1 },
      _happyEyesTimer: null,
      _bounceTimer: null,
      _speechTimer: null,
      _svgUid: 0,

      BREAK_ACTIVITIES: [
        { id: "dance",   label: "Nhún nhảy", icon: "🎵" },
        { id: "boba",    label: "Trà sữa",   icon: "🧋" },
        { id: "stretch", label: "Vươn vai",  icon: "🌿" }
      ],

      CAT_META: [
        { id: "outfit", label: "Trang phục" },
        { id: "hair",   label: "Tóc" },
        { id: "hat",    label: "Nón" },
        { id: "acc",    label: "Phụ kiện" },
        { id: "eyes",   label: "Mắt" },
        { id: "nose",   label: "Mũi" },
        { id: "mouth",  label: "Miệng" },
        { id: "expr",   label: "Biểu cảm" },
        { id: "makeup", label: "Trang điểm" },
        { id: "shoes",  label: "Giày dép" }
      ],

      getCatalogItem(cat, id) {
        const list = (APP_CONFIG.AVATAR_CATALOG && APP_CONFIG.AVATAR_CATALOG[cat]) || [];
        return list.find((x) => x.id === id) || list[0] || null;
      },

      softenInk(svgStr) {
        return String(svgStr || "")
          .replace(/#523B31/gi, "#4A3525")
          .replace(/#4A372B/gi, "#4A3525");
      },

      getPomodoroState() {
        if (typeof TimerModule === "undefined") return "idle";
        if (!TimerModule.isRunning) return "idle";
        if (TimerModule.mode === "shortBreak") return "shortBreak";
        if (TimerModule.mode === "longBreak") return "longBreak";
        return "focus";
      },

      renderStudyRoomBackdrop(pomoState) {
        const wallFill = pomoState === "focus" ? "#F4F8F2"
          : pomoState === "shortBreak" ? "#FBF4F5"
          : pomoState === "longBreak" ? "#F2F6FA"
          : "#FBF7F0";
        const rugFill = pomoState === "focus" ? "#E2EFE0"
          : pomoState === "shortBreak" ? "#F7E1E6"
          : pomoState === "longBreak" ? "#E0EBF5"
          : "#F4E9D8";
        const rugStroke = pomoState === "focus" ? "#B4CEAD"
          : pomoState === "shortBreak" ? "#DFB4BE"
          : pomoState === "longBreak" ? "#B0C6DC"
          : "#D8C4AA";

        return `
          <g class="bm-study-room-bg">
            <!-- Tường kem dịu & sàn gỗ sáng ấm áp -->
            <rect x="-70" y="-16" width="360" height="230" fill="${wallFill}"/>
            <rect x="-70" y="212" width="360" height="52" fill="#F2E5D2"/>
            <line x1="-70" y1="212" x2="290" y2="212" stroke="#D9C5AC" stroke-width="2"/>
            <path d="M-40 228 H260 M-10 244 H270" stroke="#E5D5BE" stroke-width="1.2" opacity="0.7"/>

            <!-- Cửa sổ mini góc trái với mây nhỏ & rèm kem -->
            <g opacity="0.92">
              <rect x="-54" y="10" width="60" height="66" rx="10" fill="#E4F0FA" stroke="#B7A089" stroke-width="2"/>
              <path d="M-44 45 C-44 39, -37 36, -32 39 C-29 33, -19 33, -16 39 C-10 38, -6 43, -9 48 H-41 C-44 48, -45 46, -44 45 Z" fill="#FFFDF9" opacity="0.88"/>
              <line x1="-24" y1="10" x2="-24" y2="76" stroke="#C7B29B" stroke-width="1.6"/>
              <line x1="-54" y1="44" x2="6" y2="44" stroke="#C7B29B" stroke-width="1.6"/>
              <path d="M-54 10 H-38 C-40 28, -45 46, -54 56 Z" fill="#F8EFE2" stroke="#B7A089" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M6 10 H-10 C-8 28, -3 46, 6 56 Z" fill="#F8EFE2" stroke="#B7A089" stroke-width="1.5" stroke-linejoin="round"/>
              <rect x="-58" y="74" width="68" height="6" rx="3" fill="#DFC9AE" stroke="#A68E74" stroke-width="1.4"/>
            </g>

            <!-- Kệ gỗ nhỏ góc phải với sách mini & chậu cây bé xíu -->
            <g opacity="0.9">
              <rect x="210" y="56" width="66" height="6.5" rx="3" fill="#DEC7AA" stroke="#9B8268" stroke-width="1.5"/>
              <rect x="217" y="34" width="9" height="22" rx="2" fill="#B5CEAF" stroke="#7A624E" stroke-width="1.3"/>
              <rect x="227" y="37" width="8.5" height="19" rx="2" fill="#F2C8CE" stroke="#7A624E" stroke-width="1.3"/>
              <rect x="236.5" y="39" width="8.5" height="17" rx="2" fill="#F6E2A4" stroke="#7A624E" stroke-width="1.3"/>
              <path d="M254 44 H268 L266 56 H256 Z" fill="#DFAF94" stroke="#7A624E" stroke-width="1.3" stroke-linejoin="round"/>
              <circle cx="261" cy="40" r="5" fill="#9EC198" stroke="#7A624E" stroke-width="1.2"/>
              <circle cx="256" cy="42" r="3.5" fill="#B1CFA9" stroke="#7A624E" stroke-width="1.1"/>
              <circle cx="266" cy="42" r="3.5" fill="#B1CFA9" stroke="#7A624E" stroke-width="1.1"/>
            </g>

            <!-- Tấm thảm tròn pastel mềm mại trên sàn -->
            <ellipse cx="116" cy="236" rx="122" ry="18.5" fill="${rugFill}" stroke="${rugStroke}" stroke-width="2"/>
            <ellipse cx="116" cy="236" rx="108" ry="13.5" fill="none" stroke="#FFFDF9" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.78"/>
          </g>
        `;
      },

      renderPomoBackLayer(pomoState) {
        if (pomoState === "focus") {
          return `
            <!-- Ghế học êm ái đặt ngay sau Bé Mây khi đang ngồi tập trung -->
            <g class="bm-study-chair">
              <rect x="60" y="132" width="100" height="62" rx="20" fill="#EBD7BC" stroke="#4A3525" stroke-width="2.2"/>
              <rect x="70" y="141" width="80" height="44" rx="13" fill="#FAF2E4" stroke="#D1BA9A" stroke-width="1.5" stroke-dasharray="3.5 2.8"/>
              <circle cx="94" cy="162" r="2.2" fill="#CBB394"/>
              <circle cx="126" cy="162" r="2.2" fill="#CBB394"/>
            </g>
          `;
        }

        // Ở chế độ Chờ / Nghỉ ngắn / Nghỉ dài: Bàn học gỗ nhỏ + ghế êm + đèn bàn + hộp bút nằm gọn phía trái sau lưng
        return `
          <g class="bm-bg-study-nook">
            <!-- Ghế êm ái đặt gọn cạnh bàn học -->
            <rect x="-24" y="142" width="44" height="34" rx="11" fill="#EBD7BC" stroke="#4A3525" stroke-width="1.9"/>
            <rect x="-18" y="148" width="32" height="22" rx="7" fill="#FAF2E4" stroke="#D1BA9A" stroke-width="1.2" stroke-dasharray="2.5 2"/>
            <line x1="-18" y1="176" x2="-20" y2="215" stroke="#8C6B4E" stroke-width="3.2" stroke-linecap="round"/>
            <line x1="14" y1="176" x2="16" y2="215" stroke="#8C6B4E" stroke-width="3.2" stroke-linecap="round"/>

            <!-- Bàn học gỗ mini bên trái -->
            <rect x="-46" y="168" width="98" height="48" rx="4" fill="none"/>
            <line x1="-42" y1="175" x2="-42" y2="218" stroke="#9B7755" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="46" y1="175" x2="46" y2="218" stroke="#9B7755" stroke-width="4.5" stroke-linecap="round"/>
            <rect x="-46" y="170" width="96" height="19" rx="4" fill="#DFC39D" stroke="#4A3525" stroke-width="1.8"/>
            <circle cx="2" cy="180" r="2.4" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.2"/>
            <rect x="-52" y="162" width="108" height="11" rx="5.5" fill="#F3E1C4" stroke="#4A3525" stroke-width="2"/>

            <!-- Cây đèn bàn mini trên bàn -->
            <path d="M-36 162 V142 C-36 135, -28 132, -22 135" stroke="#8C6B4E" stroke-width="2.4" stroke-linecap="round" fill="none"/>
            <path d="M-43 162 C-43 158, -29 158, -29 162 Z" fill="#C7AD87" stroke="#4A3525" stroke-width="1.5"/>
            <path d="M-28 132 H-12 L-8 144 H-32 Z" fill="#9BBF95" stroke="#4A3525" stroke-width="1.7" stroke-linejoin="round"/>

            <!-- Quyển vở gấp gọn & hộp bút mini trên bàn -->
            <rect x="-10" y="156" width="28" height="6" rx="2.5" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.5"/>
            <line x1="-6" y1="159" x2="14" y2="159" stroke="#E3A7B1" stroke-width="1.5" stroke-linecap="round"/>
            <line x1="31" y1="149" x2="29" y2="141" stroke="#F4D37C" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="36" y1="149" x2="38" y2="140" stroke="#E5A2AE" stroke-width="2.4" stroke-linecap="round"/>
            <rect x="26" y="148" width="15" height="14" rx="3.5" fill="#DCE9D7" stroke="#4A3525" stroke-width="1.6"/>
          </g>
        `;
      },

      renderPomoFrontLayer(pomoState, skinFill, breakActivity = "dance") {
        if (pomoState === "focus") {
          return `
            <!-- Bàn học gỗ phía trước: che kín từ thắt lưng trở xuống để váy dài không bao giờ đè hình với ghế -->
            <g class="bm-study-scene">
              <!-- Chân bàn & thân tủ gỗ che hoàn toàn phần dưới thắt lưng -->
              <rect x="-12" y="192" width="244" height="46" rx="6" fill="#DFC39D" stroke="#4A3525" stroke-width="2.2"/>
              <line x1="-6" y1="238" x2="-6" y2="250" stroke="#9B7755" stroke-width="6.5" stroke-linecap="round"/>
              <line x1="226" y1="238" x2="226" y2="250" stroke="#9B7755" stroke-width="6.5" stroke-linecap="round"/>
              <rect x="24" y="202" width="172" height="26" rx="6" fill="#ECD6B6" stroke="#4A3525" stroke-width="1.8"/>
              <circle cx="110" cy="215" r="3.8" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.5"/>

              <!-- Mặt bàn gỗ sáng rộng rãi ngay ngang thắt lưng (y=177..196) -->
              <rect x="-24" y="177" width="268" height="19" rx="9" fill="#F4E3C7" stroke="#4A3525" stroke-width="2.3"/>
              <path d="M-12 183 H232" stroke="#FFF9EE" stroke-width="2.2" stroke-linecap="round" opacity="0.85"/>

              <!-- Cây đèn bàn bật sáng ấm áp bên trái bàn -->
              <g class="bm-desk-lamp">
                <path class="stk-glow" d="M6 144 L-12 178 H48 L28 144 Z" fill="#FCEEC2" opacity="0.62"/>
                <path d="M-2 178 V142 C-2 128, 12 122, 22 127" stroke="#8C6B4E" stroke-width="3.6" stroke-linecap="round" fill="none"/>
                <path d="M-13 178 C-13 172, 9 172, 9 178 Z" fill="#C7AD87" stroke="#4A3525" stroke-width="1.9" stroke-linejoin="round"/>
                <path d="M8 125 H28 L35 144 H1 Z" fill="#8DB187" stroke="#4A3525" stroke-width="2" stroke-linejoin="round"/>
                <circle cx="18" cy="145" r="4.2" fill="#FBE69F" stroke="#4A3525" stroke-width="1.4"/>
              </g>

              <!-- Hộp bút pastel xinh xắn bên phải bàn -->
              <g class="bm-pencil-cup">
                <line x1="201" y1="158" x2="197" y2="143" stroke="#F4D37C" stroke-width="3.4" stroke-linecap="round"/>
                <line x1="208" y1="158" x2="208" y2="140" stroke="#9BB6CE" stroke-width="3.4" stroke-linecap="round"/>
                <line x1="215" y1="158" x2="219" y2="144" stroke="#E6A1AE" stroke-width="3.4" stroke-linecap="round"/>
                <rect x="194" y="155" width="28" height="24" rx="6" fill="#DCE9D7" stroke="#4A3525" stroke-width="2"/>
                <path d="M208 171 C208 171, 203 167.8, 203 165.2 C203 163.6, 204.4 162.7, 206 163.3 C206.9 163.6, 207.5 164.3, 208 165 C208.5 164.3, 209.1 163.6, 210 163.3 C211.6 162.7, 213 163.6, 213 165.2 C213 167.8, 208 171, 208 171 Z" fill="#E6A1AE"/>
              </g>

              <!-- Quyển vở mở sẵn ở giữa bàn + hiệu ứng lật trang nhẹ -->
              <path d="M60 175 C78 171, 98 172, 110 177 C122 172, 142 171, 160 175 L164 191 C146 187, 123 188, 110 192 C97 188, 74 187, 56 191 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="2" stroke-linejoin="round"/>
              <path class="bm-page-flip" d="M67 174 C82 170, 98 172, 110 177 L110 191 C97 187, 79 186, 63 189 Z" fill="#FCF7EC" stroke="#D5C6B2" stroke-width="1.2" stroke-linejoin="round"/>
              <line x1="110" y1="177" x2="110" y2="192" stroke="#C7B69F" stroke-width="1.6"/>
              <path d="M69 179.5 H99 M67 184.5 H96 M119 179.5 H150 M121 184.5 H147" stroke="#C9B9A3" stroke-width="1.4" stroke-linecap="round"/>

              <!-- Tay trái giữ trang vở & tay phải cầm bút ghi chép qua lại nhẹ nhàng -->
              <ellipse cx="73" cy="180" rx="8.8" ry="6.2" fill="${skinFill}" stroke="#4A3525" stroke-width="2"/>
              <g class="bm-writing-hand">
                <path d="M145 158 L128 180 L132 183 L149 161 Z" fill="#F2C8CE" stroke="#4A3525" stroke-width="1.7" stroke-linejoin="round"/>
                <path d="M128 180 L124.8 185.5 L132 183 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.4" stroke-linejoin="round"/>
                <circle cx="125.2" cy="185" r="1.15" fill="#4A3525"/>
                <ellipse cx="139" cy="176.5" rx="8.8" ry="6.2" fill="${skinFill}" stroke="#4A3525" stroke-width="2"/>
              </g>

              <!-- Bong bóng suy nghĩ thỉnh thoảng bay lên (luân phiên 💡 bóng đèn ý tưởng & ✏️ bút chì) -->
              <g class="bm-thought-wrap">
                <circle cx="174" cy="64" r="3.6" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.6"/>
                <circle cx="185" cy="53" r="5" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.6"/>
                <path d="M188 33 C184 22, 196 12, 208 15 C216 9, 231 14, 232 24 C240 28, 239 42, 229 45 C222 52, 206 51, 198 45 C189 45, 185 39, 188 33 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.9" stroke-linejoin="round"/>
                <!-- Biểu tượng 💡 Bóng đèn sáng ý tưởng -->
                <g class="bm-thought-bulb">
                  <path d="M212 18 V15 M203 22 L201 20 M221 22 L223 20" stroke="#DFB95E" stroke-width="1.7" stroke-linecap="round"/>
                  <path d="M206 29 C206 24.5, 208.7 21.5, 212 21.5 C215.3 21.5, 218 24.5, 218 29 C218 31.6, 216.2 33.4, 215.2 35.5 H208.8 C207.8 33.4, 206 31.6, 206 29 Z" fill="#FCE594" stroke="#4A3525" stroke-width="1.4" stroke-linejoin="round"/>
                  <rect x="209" y="35.5" width="6" height="3.5" rx="1.4" fill="#D5C8B5" stroke="#4A3525" stroke-width="1.2"/>
                </g>
                <!-- Biểu tượng ✏️ Bút chì ghi chép -->
                <g class="bm-thought-pencil">
                  <g transform="translate(212, 30) rotate(-38)">
                    <rect x="-10" y="-3.2" width="14" height="6.4" rx="1.8" fill="#F4D37C" stroke="#4A3525" stroke-width="1.3"/>
                    <rect x="-12" y="-3.2" width="3.5" height="6.4" rx="1.2" fill="#E8A9B5" stroke="#4A3525" stroke-width="1.2"/>
                    <path d="M4 -3.2 L10 0 L4 3.2 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.2" stroke-linejoin="round"/>
                    <circle cx="9.2" cy="0" r="1" fill="#4A3525"/>
                  </g>
                </g>
              </g>
            </g>
          `;
        }

        if (pomoState === "idle") {
          return `
            <!-- Nét vẫy tay nhẹ dễ thương bên phải Bé Mây ở trạng thái chờ -->
            <g class="bm-idle-wave-fx">
              <path d="M180 144 C186 148, 187 156, 183 162" stroke="#D5B895" stroke-width="2" stroke-linecap="round" fill="none"/>
              <path d="M188 142 C194 147, 195 157, 190 164" stroke="#E5CEAE" stroke-width="1.7" stroke-linecap="round" fill="none"/>
              <path d="M196 122 L198 126.5 L202.5 127 L199 130 L200 134.5 L196 132.2 L192 134.5 L193 130 L189.5 127 L194 126.5 Z" fill="#F6DE92" stroke="#4A3525" stroke-width="1.1" stroke-linejoin="round"/>
            </g>
          `;
        }

        if (pomoState === "shortBreak" || pomoState === "longBreak") {
          if (breakActivity === "boba") {
            return `
              <!-- Hành động (2): Uống trà sữa trân châu & ôm/chơi cùng gấu bông thư giãn -->
              <g class="bm-long-break-fx">
                <g class="bm-boba-cup">
                  <line x1="194" y1="138" x2="189" y2="156" stroke="#8DA4BA" stroke-width="3.6" stroke-linecap="round"/>
                  <path d="M175 156 H204 L200 188 C199.5 191, 197 193, 194 193 H185 C182 193, 179.5 191, 179 188 Z" fill="#F3D9BA" stroke="#4A3525" stroke-width="2" stroke-linejoin="round"/>
                  <path d="M174 156 C174 151, 205 151, 205 156 Z" fill="#FFFDF9" stroke="#4A3525" stroke-width="1.8"/>
                  <circle cx="184" cy="186" r="2.3" fill="#4A3525"/>
                  <circle cx="190" cy="188" r="2.3" fill="#4A3525"/>
                  <circle cx="195.5" cy="185.5" r="2.3" fill="#4A3525"/>
                  <circle cx="188" cy="182" r="2.1" fill="#4A3525"/>
                </g>
                <g class="bm-teddy-prop">
                  <circle cx="62" cy="198" r="6" fill="#DFB892" stroke="#4A3525" stroke-width="1.8"/>
                  <circle cx="82" cy="198" r="6" fill="#DFB892" stroke="#4A3525" stroke-width="1.8"/>
                  <ellipse cx="72" cy="226" rx="14" ry="13" fill="#DFB892" stroke="#4A3525" stroke-width="1.9"/>
                  <ellipse cx="72" cy="228" rx="8" ry="7" fill="#F5E3CD"/>
                  <circle cx="72" cy="209" r="13" fill="#E6C29E" stroke="#4A3525" stroke-width="1.9"/>
                  <ellipse cx="72" cy="212.5" rx="5.5" ry="4" fill="#F7E8D5"/>
                  <circle cx="67.5" cy="207.5" r="1.5" fill="#4A3525"/>
                  <circle cx="76.5" cy="207.5" r="1.5" fill="#4A3525"/>
                  <ellipse cx="72" cy="211.2" rx="1.9" ry="1.3" fill="#4A3525"/>
                  <circle cx="61" cy="234" r="5" fill="#E6C29E" stroke="#4A3525" stroke-width="1.7"/>
                  <circle cx="83" cy="234" r="5" fill="#E6C29E" stroke="#4A3525" stroke-width="1.7"/>
                </g>
                <g class="bm-note-1">
                  <path d="M210 74 C210 74, 201 68, 201 62.5 C201 59.5, 203.5 57.5, 206.3 58.4 C208 59, 209.2 60.3, 210 61.8 C210.8 60.3, 212 59, 213.7 58.4 C216.5 57.5, 219 59.5, 219 62.5 C219 68, 210 74, 210 74 Z" fill="#F2B8C2" stroke="#4A3525" stroke-width="1.45" stroke-linejoin="round"/>
                </g>
                <g class="bm-note-2">
                  <path d="M62 72 V53 L75 56" stroke="#8DA4BA" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                  <ellipse cx="58.6" cy="73" rx="4.5" ry="3.2" transform="rotate(-18 58.6 73)" fill="#8DA4BA" stroke="#4A3525" stroke-width="1.4"/>
                </g>
              </g>
            `;
          }

          if (breakActivity === "stretch") {
            return `
              <!-- Hành động (3): Vươn vai thư giãn, hít thở nhẹ nhàng kèm tia năng lượng pastel -->
              <g class="bm-stretch-fx">
                <g class="bm-stretch-arc">
                  <path d="M56 120 C52 106, 58 92, 68 84" stroke="#9BBF95" stroke-width="2.4" stroke-linecap="round" fill="none"/>
                  <path d="M47 116 C44 104, 48 94, 56 87" stroke="#C5DFBF" stroke-width="1.9" stroke-linecap="round" fill="none"/>
                  <path d="M204 120 C208 106, 202 92, 192 84" stroke="#9BBF95" stroke-width="2.4" stroke-linecap="round" fill="none"/>
                  <path d="M213 116 C216 104, 212 94, 204 87" stroke="#C5DFBF" stroke-width="1.9" stroke-linecap="round" fill="none"/>
                </g>
                <g class="bm-note-1">
                  <path d="M202 68 C196 58, 205 49, 216 51 C215 62, 209 69, 202 68 Z" fill="#A9CAA3" stroke="#4A3525" stroke-width="1.4" stroke-linejoin="round"/>
                  <path d="M202 68 L211 56" stroke="#6E9269" stroke-width="1.3" stroke-linecap="round"/>
                </g>
                <g class="bm-note-2">
                  <path d="M64 56 L66.5 62 L72.5 62.8 L68 66.8 L69.2 73 L64 70 L58.8 73 L60 66.8 L55.5 62.8 L61.5 62 Z" fill="#F6DE92" stroke="#4A3525" stroke-width="1.3" stroke-linejoin="round"/>
                </g>
                <g class="bm-float-fx">
                  <path d="M212 102 C212 102, 204 97, 204 92.2 C204 89.6, 206.2 87.8, 208.6 88.5 C210.1 89, 211.2 90.2, 212 91.5 C212.8 90.2, 213.9 89, 215.4 88.5 C217.8 87.8, 220 89.6, 220 92.2 C220 97, 212 102, 212 102 Z" fill="#F2B8C2" stroke="#4A3525" stroke-width="1.35" stroke-linejoin="round"/>
                </g>
              </g>
            `;
          }

          // Mặc định (1): Nhún nhảy theo nhạc
          return `
            <!-- Hành động (1): Nhún nhảy theo nhạc với nốt nhạc & trái tim bay lên -->
            <g class="bm-short-break-fx">
              <g class="bm-note-1">
                <path d="M62 66 V42 L77 38 V60" stroke="#CF969C" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <ellipse cx="58.2" cy="67" rx="4.8" ry="3.4" transform="rotate(-18 58.2 67)" fill="#CF969C" stroke="#4A3525" stroke-width="1.4"/>
                <ellipse cx="73.2" cy="61" rx="4.8" ry="3.4" transform="rotate(-18 73.2 61)" fill="#CF969C" stroke="#4A3525" stroke-width="1.4"/>
              </g>
              <g class="bm-note-2">
                <path d="M214 58 V36 L226 40" stroke="#84A97E" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                <ellipse cx="210.2" cy="59" rx="4.8" ry="3.4" transform="rotate(-18 210.2 59)" fill="#84A97E" stroke="#4A3525" stroke-width="1.4"/>
              </g>
              <g class="bm-float-fx">
                <path d="M206 104 C206 104, 196 97.5, 196 91.5 C196 88.2, 198.7 86, 201.8 86.9 C203.7 87.5, 205 89, 206 90.6 C207 89, 208.3 87.5, 210.2 86.9 C213.3 86, 216 88.2, 216 91.5 C216 97.5, 206 104, 206 104 Z" fill="#F2B8C2" stroke="#4A3525" stroke-width="1.5" stroke-linejoin="round"/>
                <path d="M62 110 L64 115 L69 115.6 L65.2 119 L66.2 124 L62 121.4 L57.8 124 L58.8 119 L55 115.6 L60 115 Z" fill="#F6DE92" stroke="#4A3525" stroke-width="1.3" stroke-linejoin="round"/>
              </g>
            </g>
          `;
        }

        return "";
      },

      // =========================================================================
      // HỆ THỐNG VẼ TÓC THỐNG NHẤT CHO TOÀN BỘ 16 KIỂU TÓC (PROMPT 1 + 2 + 3)
      // 1. Hair Base liền mạch: đỉnh phồng +10.5px trên hộp sọ (y=24.5), nối mượt
      //    qua thái dương (48,94 -> 47.6,110) không thắt eo ở tai, che >= 40% trán.
      // 2. Front Hair & Face-Framing: mái bất đối xứng uốn cong Bezier (xóa sạch
      //    răng cưa cứng), 2 lọn tóc mai chữ S ôm má không che mắt + 1-2 cọng Ahoge.
      // 3. Tỉa lọn & sóng bồng bềnh (giống ảnh 5 & 7) cho cả 16 kiểu tóc:
      //    - Viền ngoài uốn lượn sóng mềm, đuôi chia 4–6 ngọn nhọn cong nhẹ xòe tự nhiên.
      //    - Nét mảnh tỉa lọn bên trong (cùng tông đậm hơn, opacity="0.40") chạy uốn
      //      lượn theo chiều dài tóc phân tách rõ từng lọn.
      // =========================================================================
      USE_UNIFIED_HAIR_BASE: true,

      getBangsVariantForHair(hairItem) {
        const id = (hairItem && hairItem.id) || "hair-bob";
        // Mỗi kiểu tóc có đường mái riêng, liền khối (không còn mảnh tóc dán đè)
        if (id === "hair-long-straight")  return "silky-layered";    // Dài suôn tỉa lọn: mái rẽ tỉa 2 tầng
        if (id === "hair-twin-braids")    return "sweet-parted";     // Tết bím đôi: mái bằng cong tròn ngọt ngào
        if (id === "hair-wavy-princess")  return "fluffy";           // Xoăn sóng bồng bềnh: mái gợn sóng
        if (id === "hair-halfup-bow")     return "curtain";          // Nửa buộc xõa mềm: mái bay rẽ ngôi
        if (id === "hair-crown-braid")    return "crown-braid-soft"; // Tết vòng: mái thưa vén gọn lộ bím tết
        if (id === "hair-mermaid-waves")  return "mermaid-wave";     // Sóng dài tiên cá: sóng lượn rộng
        if (id === "hair-rapunzel-braid") return "fairytale-sweep";  // Bím lệch cổ tích: mái rẽ lệch sweep
        if (id === "hair-celestial-flow") return "celestial-cloud";  // Sóng mây tiên nữ: lượn mây bay bổng
        if (id === "hair-butterfly-updo") return "guzheng-curtain";  // Búi mềm cổ trang: mái bay rẽ ngôi
        if (id === "hair-wolf-cut")       return "wolf-wispy";       // Wolf Cut: mái tỉa bay nhẹ nhàng bất đối xứng
        if (id === "hair-pixie-soft")     return "pixie-sweep";      // Pixie mềm: mái chéo bay nhẹ ôm trán
        if (id === "hair-low-twin-buns")  return "romantic-part";    // Búi thấp đôi: mái bay nhẹ rẽ ngôi mơ màng
        if (id === "hair-bubble-braids")  return "airy";             // Tết bong bóng: mái thưa mềm năng động
        if (id === "hair-half-bun")       return "curtain";          // Búi nửa củ tỏi: mái bay Hàn Quốc
        if (id === "hair-french-chignon") return "romantic-part";    // Búi Pháp lơi: mái rẽ lơi thanh lịch
        if (id === "hair-low-side-ponytail") return "fairytale-sweep"; // Buộc thấp lệch vai: mái sweep mềm cân đối
        if (id === "hair-fluffy-curls")   return "curly-wisps";      // Xoăn xù mì: mái xoăn tơi cong C-curl
        if (id === "hair-jellyfish-cut")  return "jelly-soft";       // Tóc Sứa: mái vòm tròn tỉa mềm
        if (id === "hair-ribbon-braid-twins") return "mermaid-wave"; // Hai chùm tết lọn: mái sóng tách lọn mềm
        if (id === "hair-side-tail") {
          return "side";     // Mái lệch cong mềm (Ảnh 7)
        }
        return "airy";       // Mái thưa cong bất đối xứng (Ảnh 3 & 7)
      },

      getHairGradBottom(hairId) {
        const longSet = {
          "hair-long-straight": 212,
          "hair-wavy-princess": 214,
          "hair-halfup-bow": 204,
          "hair-hime-cut": 218,
          "hair-crown-braid": 202,
          "hair-butterfly-updo": 214,
          "hair-mermaid-waves": 228,
          "hair-rapunzel-braid": 220,
          "hair-celestial-flow": 230,
          "hair-twin-braids": 210,
          "hair-curly-twintails": 206,
          "hair-ponytail": 198,
          "hair-wolf-cut": 202,
          "hair-pixie-soft": 152,
          "hair-low-twin-buns": 188,
          "hair-bubble-braids": 214,
          "hair-half-bun": 204,
          "hair-french-chignon": 182,
          "hair-low-side-ponytail": 220,
          "hair-fluffy-curls": 212,
          "hair-jellyfish-cut": 224,
          "hair-ribbon-braid-twins": 222
        };
        return longSet[hairId] || 174;
      },

      // Lớp chi tiết tóc trước đặc biệt cho từng kiểu (bím vương miện, búi nửa củ tỏi mềm, chùm lơi trên vai...)
      renderCrownBraidOverlay(gId, orbId, hairCol, ink, hairId, hideAhoge = false) {
        if (hairId === "hair-half-bun" && !hideAhoge) {
          return `
            <g class="bm-half-bun-top">
              <!-- Búi nửa củ tỏi phồng mềm ôm sát đỉnh đầu (không bị cắt viền khung) -->
              <path d="M90 28 C85 16, 95 7, 110 7 C125 7, 135 16, 130 28 C123 32.5, 97 32.5, 90 28 Z"
                    fill="url(#${orbId})" stroke="${ink}" stroke-width="2.05" stroke-linejoin="round"/>
              <!-- Lọn tóc con mềm rũ tự nhiên bên cạnh búi -->
              <path d="M126 16 C134 12, 140 16, 139 22 C135 19.5, 131.5 19.5, 128 21.5 Z"
                    fill="${hairCol.main}" stroke="${ink}" stroke-width="1.4" stroke-linejoin="round"/>
              <path d="M93 17 C87 14, 82 17, 83 22 C86 20, 89 20, 92 22 Z"
                    fill="${hairCol.hi}" stroke="${ink}" stroke-width="1.3" stroke-linejoin="round"/>
              <!-- Nét xoáy mềm bên trong búi -->
              <path d="M97 19 C103 12, 117 11, 123 17 C126 21, 121 26, 113 27 M101 24.5 C106 18.5, 115 17.5, 120 21"
                    stroke="${hairCol.dark}" stroke-width="1.25" stroke-linecap="round" opacity="0.42" fill="none"/>
              <path d="M99 13.5 C105 10, 115 10, 121 12.5" stroke="${hairCol.hi}" stroke-width="2.0" stroke-linecap="round" opacity="0.58" fill="none"/>
              <!-- Dải cột vải kem mềm ôm gọn chân búi -->
              <path d="M90 27.5 C98 23, 122 23, 130 27.5 C132 31, 124 33.5, 110 33.5 C96 33.5, 88 31, 90 27.5 Z"
                    fill="#F8E7C2" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"/>
            </g>
          `;
        }

        if (hairId === "hair-fluffy-curls") {
          return `
            <g class="bm-curly-front-wisps">
              <!-- Sợi xoăn tơi nhẹ ôm mềm hai bên má -->
              <path d="M62 114 C56 123, 58 134, 66 139 C62 133, 62 126, 66 120"
                    fill="none" stroke="${ink}" stroke-width="1.65" stroke-linecap="round"/>
              <path d="M158 114 C164 123, 162 134, 154 139 C158 133, 158 126, 154 120"
                    fill="none" stroke="${ink}" stroke-width="1.65" stroke-linecap="round"/>
            </g>
          `;
        }

        if (hairId === "hair-jellyfish-cut") {
          return `
            <g class="bm-jellyfish-canopy">
              <!-- Tầng bob tròn đặc trưng của Tóc Sứa ôm cong mềm quanh gò má -->
              <path d="M47.6 108 C45.2 124, 51.0 139.5, 65.0 144.2 C71.5 146.2, 77.5 144.5, 81.5 140.8 C74.5 137.5, 69.5 129.5, 67.8 118.0 C66.8 111.0, 66.8 104.0, 67.5 96.0 C60.0 98.0, 52.5 102.0, 47.6 108 Z"
                    fill="url(#${gId})" stroke="none"/>
              <path d="M47.6 108 C45.2 124, 51.0 139.5, 65.0 144.2 C71.5 146.2, 77.5 144.5, 81.5 140.8 C74.5 137.5, 69.5 129.5, 67.8 118.0"
                    fill="none" stroke="${ink}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M55.5 112 C54.5 125, 58.8 136.5, 68.5 142.2 M61.2 114 C61.0 125.5, 64.8 135.2, 73.5 141.0"
                    stroke="${hairCol.dark}" stroke-width="1.2" stroke-linecap="round" opacity="0.40" fill="none"/>

              <path d="M172.4 108 C174.8 124, 169.0 139.5, 155.0 144.2 C148.5 146.2, 142.5 144.5, 138.5 140.8 C145.5 137.5, 150.5 129.5, 152.2 118.0 C153.2 111.0, 153.2 104.0, 152.5 96.0 C160.0 98.0, 167.5 102.0, 172.4 108 Z"
                    fill="url(#${gId})" stroke="none"/>
              <path d="M172.4 108 C174.8 124, 169.0 139.5, 155.0 144.2 C148.5 146.2, 142.5 144.5, 138.5 140.8 C145.5 137.5, 150.5 129.5, 152.2 118.0"
                    fill="none" stroke="${ink}" stroke-width="2.0" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M164.5 112 C165.5 125, 161.2 136.5, 151.5 142.2 M158.8 114 C159.0 125.5, 155.2 135.2, 146.5 141.0"
                    stroke="${hairCol.dark}" stroke-width="1.2" stroke-linecap="round" opacity="0.40" fill="none"/>
            </g>
          `;
        }

        if (hairId !== "hair-crown-braid") return "";
        const plaits = [
          { x: 62.5, y: 58.5, r: -48, s: 0.84 }, { x: 71.0, y: 48.0, r: -36, s: 0.93 },
          { x: 82.0, y: 40.0, r: -23, s: 1.0 },  { x: 95.5, y: 35.2, r: -11, s: 1.05 },
          { x: 110.0, y: 33.6, r: 0, s: 1.07 },  { x: 124.5, y: 35.2, r: 11, s: 1.05 },
          { x: 138.0, y: 40.0, r: 23, s: 1.0 },  { x: 149.0, y: 48.0, r: 36, s: 0.93 },
          { x: 157.5, y: 58.5, r: 48, s: 0.84 }
        ];
        const plaitSvg = plaits.map((p, idx) => {
          const fl = idx % 2 === 0 ? 1 : -1;
          return `
            <g transform="translate(${p.x}, ${p.y}) rotate(${p.r}) scale(${p.s})">
              <path d="M-9.4 0.8 C-7.6 -4.8, -2.0 -6.4, 2.8 -5.0 C7.2 -3.8, 9.8 -0.8, 9.0 2.0 C7.8 5.4, 2.4 6.4, -2.8 5.2 C-7.2 4.2, -10.0 2.8, -9.4 0.8 Z"
                    fill="url(#${orbId})" stroke="${ink}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M${-4.8 * fl} -2.8 C${-0.5 * fl} -0.2, ${2.8 * fl} 1.6, ${5.4 * fl} 3.4" stroke="${hairCol.dark}" stroke-width="1.1" stroke-linecap="round" opacity="0.46" fill="none"/>
              <path d="M-4.8 -2.6 C-1.4 -4.4, 2.6 -4.2, 5.2 -2.2" stroke="${hairCol.hi}" stroke-width="1.4" stroke-linecap="round" opacity="0.6" fill="none"/>
            </g>`;
        }).join("");
        return `
          <g class="bm-crown-braid-band">
            <path d="M60 63 C69 43, 89 34.5, 110 34.5 C131 34.5, 151 43, 160 63" stroke="${ink}" stroke-width="11" stroke-linecap="round" opacity="0.10" fill="none" transform="translate(0 1.6)"/>
            ${plaitSvg}
          </g>
        `;
      },

      renderFrontBangs(variant, gId, glossId, hairCol, ink, hairId) {
        // Đường biên ngoài chung tuyệt đối từ đỉnh đầu -> thái dương -> y=110 (khớp từng pixel với Hair Base)
        const outerCrownPath = `M47.6 110.0
          C47.65 105.0, 47.8 99.5, 48.0 94.0
          C48.5 76.0, 50.5 59.5, 60.5 44.0
          C73.0 25.5, 95.0 22.0, 110.0 25.0
          C125.0 22.0, 147.0 25.5, 159.5 44.0
          C169.5 59.5, 171.5 76.0, 172.0 94.0
          C172.2 99.5, 172.35 105.0, 172.4 110.0`;

        // ===== MÁI LIỀN KHỐI (không còn mảnh tóc dán đè) =====
        // Toàn bộ mái là MỘT khối tóc duy nhất liền với đỉnh đầu: chỉ có 1 đường viền chân mái cong mềm,
        // kèm ánh sáng viền nhẹ phía trên đường mái và các nét tỉa lọn mảnh chảy từ ngôi tóc xuống.
        const f2 = (n) => Number(n.toFixed(2));
        const buildSeamlessBangs = (startPt, segs, opts = {}) => {
          const strokeW = opts.strokeWidth || 1.85;
          const endSeg = segs[segs.length - 1];
          const fwd = `M${f2(startPt[0])} ${f2(startPt[1])} ` +
            segs.map((c) => `C${f2(c[0])} ${f2(c[1])}, ${f2(c[2])} ${f2(c[3])}, ${f2(c[4])} ${f2(c[5])}`).join(" ");
          const rev = [];
          for (let i = segs.length - 1; i >= 0; i--) {
            const c = segs[i];
            const prev = i === 0 ? startPt : [segs[i - 1][4], segs[i - 1][5]];
            rev.push(`C${f2(c[2])} ${f2(c[3])}, ${f2(c[0])} ${f2(c[1])}, ${f2(prev[0])} ${f2(prev[1])}`);
          }
          const fillPath = `${outerCrownPath} L154.5 110.0 C155.0 102.2, 154.2 94.5, ${f2(endSeg[4])} ${f2(endSeg[5])} ${rev.join(" ")} C65.8 94.5, 65.0 102.2, 65.5 110.0 Z`;
          return `
            <path d="${fwd}" transform="translate(0 2.6)" fill="none" stroke="${ink}" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" opacity="0.085"/>
            <path d="${fillPath}" fill="url(#${gId})" stroke="none"/>
            <path d="${fwd}" transform="translate(0 -2.4)" fill="none" stroke="${hairCol.hi}" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" opacity="0.32"/>
            <path d="${outerCrownPath}" fill="none" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="${fwd}" fill="none" stroke="${ink}" stroke-width="${strokeW}" stroke-linecap="round" stroke-linejoin="round"/>
            ${opts.strands || ""}
          `;
        };
        // Dựng nửa phải đối xứng từ nửa trái (đường mái đi liền mạch qua ngôi tóc)
        const symSegs = (start, left) => {
          const out = left.map((c) => c.slice());
          for (let i = left.length - 1; i >= 0; i--) {
            const c = left[i];
            const prev = i === 0 ? start : [left[i - 1][4], left[i - 1][5]];
            out.push([220 - c[2], c[3], 220 - c[0], c[1], 220 - prev[0], prev[1]]);
          }
          return out;
        };
        const symStrands = (peakY) => `
          <path d="M110 40 V${peakY}
                   M101 35 C89 47, 79 62, 72 81
                   M119 35 C131 47, 141 62, 148 81
                   M92 41 C80 54, 72 69, 67 85
                   M128 41 C140 54, 148 69, 153 85
                   M105 48 C99 58, 94 68, 89 77
                   M115 48 C121 58, 126 68, 131 77"
                stroke="${hairCol.dark}" stroke-width="1.15" stroke-linecap="round" opacity="0.36" fill="none"/>
        `;
        // Thiết kế mái riêng cho từng kiểu tóc (nửa trái; nửa phải tự đối xứng)
        const BANG_DEFS = {
          // Nửa buộc xõa mềm / Búi mềm cổ trang: mái bay rẽ ngôi, hai cánh mái thanh dài sweep ra hai bên
          "curtain": { start: [67.4, 88.2], peak: 58.6, left: [
            [74.8, 86.4, 83.4, 82.6, 90.4, 77.0], [96.4, 72.2, 101.4, 65.6, 105.0, 61.6], [106.8, 59.8, 108.4, 58.6, 110.0, 58.6]] },
          // Tóc dài suôn tỉa lọn: mái rẽ tỉa 2 tầng, đuôi mái lượn nhẹ như được tỉa lọn
          "silky-layered": { start: [67.4, 88.2], peak: 60.0, left: [
            [73.6, 87.4, 79.6, 86.0, 85.0, 83.2], [86.2, 85.6, 89.6, 86.2, 93.0, 82.8],
            [97.0, 78.8, 100.4, 72.2, 103.8, 67.0], [106.0, 63.6, 108.0, 60.0, 110.0, 60.0]] },
          // Tóc tết bím đôi: mái cong tròn ngọt ngào ôm trán, gần như mái bằng dịu
          "sweet-parted": { start: [67.4, 87.8], peak: 68.0, left: [
            [75.0, 87.4, 84.0, 86.0, 92.0, 82.6], [99.0, 79.6, 104.0, 74.4, 106.8, 70.6], [107.8, 69.2, 108.8, 68.0, 110.0, 68.0]] },
          // Tóc tết vòng bồng bềnh: mái thưa vén gọn về hai bên để lộ dải bím tết vương miện
          "crown-braid-soft": { start: [67.4, 86.4], peak: 62.0, left: [
            [74.0, 85.0, 81.0, 81.2, 87.4, 76.4], [93.2, 72.0, 98.6, 67.2, 102.8, 64.6], [105.2, 63.2, 107.6, 62.0, 110.0, 62.0]] },
          // Tóc xoăn sóng bồng bềnh: viền mái gợn sóng với một ngọn lọn xoăn nhỏ mỗi bên
          "fluffy": { start: [67.2, 88.4], peak: 61.8, left: [
            [72.6, 87.8, 78.0, 86.6, 82.6, 83.4], [83.6, 85.8, 88.2, 86.0, 92.4, 82.4],
            [96.6, 78.8, 100.0, 72.8, 103.4, 67.8], [105.8, 64.4, 108.0, 61.8, 110.0, 61.8]] },
          // Tóc sóng dài tiên cá: sóng lượn rộng hơn, hai ngọn lọn dài mềm mỗi bên
          "mermaid-wave": { start: [67.2, 88.6], peak: 60.6, left: [
            [71.8, 88.0, 76.2, 86.8, 80.4, 84.6], [81.2, 86.8, 85.6, 87.6, 89.4, 84.6],
            [90.6, 85.8, 94.4, 85.2, 97.6, 80.6], [101.0, 76.0, 103.6, 69.4, 106.0, 65.0], [107.6, 62.2, 108.8, 60.6, 110.0, 60.6]] },
          // Tóc sóng mây tiên nữ: hai lọn mái uốn mây bay bổng
          "celestial-cloud": { start: [67.2, 88.4], peak: 61.0, left: [
            [73.2, 87.0, 79.6, 84.2, 85.4, 79.6], [87.8, 82.0, 90.6, 84.4, 94.6, 82.0],
            [98.4, 79.6, 101.4, 73.2, 104.0, 68.0], [106.0, 64.2, 108.0, 61.0, 110.0, 61.0]] },
          // Tóc Sứa Jellyfish: mái vòm tròn tỉa mềm mượt, hé nhẹ ngôi giữa tinh tế
          "jelly-soft": { start: [66.8, 88.4], peak: 74.5, left: [
            [74.2, 87.8, 83.2, 86.4, 92.0, 84.8], [97.5, 83.8, 102.6, 81.2, 106.4, 77.6],
            [107.8, 76.2, 108.9, 74.5, 110.0, 74.5]] },
          // Tóc xoăn xù mì: mái xoăn tơi cong C-curl gợn sóng mềm bồng bềnh
          "curly-wisps": { start: [67.0, 87.2], peak: 64.5, left: [
            [71.0, 88.2, 75.5, 86.2, 78.8, 82.0], [81.2, 85.8, 86.0, 87.6, 90.4, 83.2],
            [93.2, 86.4, 98.2, 85.4, 101.2, 78.6], [103.8, 72.8, 106.8, 66.8, 110.0, 64.5]] }
        };

        // 1+2. CÁC KIỂU MÁI RẼ NGÔI / SÓNG LIỀN KHỐI (curtain, silky-layered, sweet-parted, crown-braid-soft,
        //      fluffy, mermaid-wave, celestial-cloud, guzheng-curtain, jelly-soft, curly-wisps)
        if (BANG_DEFS[variant] || variant === "guzheng-curtain") {
          const def = BANG_DEFS[variant] || BANG_DEFS["curtain"];
          const segs = symSegs(def.start, def.left);
          return buildSeamlessBangs(def.start, segs, {
            strokeWidth: 1.85,
            strands: symStrands(def.peak)
          });
        }

        // 2G. MÁI RẼ LƠI NÀNG THƠ (Búi thấp đôi & Búi Pháp lơi): rẽ nhẹ 6/4 + một lọn tơ mỏng cong giữa trán
        if (variant === "romantic-part") {
          return buildSeamlessBangs(
            [67.2, 87.8],
            [
              [74.4, 86.0, 82.6, 81.6, 89.2, 74.8],
              [94.4, 69.5, 98.4, 63.4, 102.0, 59.6],
              [103.6, 58.2, 105.4, 59.0, 105.2, 62.2],
              [104.8, 68.5, 106.4, 75.2, 110.8, 79.4],
              [112.4, 73.6, 113.0, 67.2, 112.4, 62.6],
              [117.2, 68.4, 124.2, 75.8, 132.8, 81.6],
              [139.6, 86.0, 146.2, 87.8, 152.8, 87.8]
            ],
            {
              strokeWidth: 1.8,
              strands: `
                <path d="M104.0 37 C103.6 44.5, 103.6 52.0, 104.2 59.2
                         M96 36 C84 48, 75 63, 69 81
                         M114 36 C126 47, 138 61, 149 81
                         M108 50 C108 60, 109 69, 110.2 76.5
                         M120 48 C128 58, 136 69, 142 80"
                      stroke="${hairCol.dark}" stroke-width="1.15" stroke-linecap="round" opacity="0.36" fill="none"/>
              `
            }
          );
        }

        // 2H. MÁI TỈA BAY WOLF CUT: nhẹ tênh, lọn cong mềm uốn lệch tự nhiên
        if (variant === "wolf-wispy") {
          return buildSeamlessBangs(
            [67.0, 86.8],
            [
              [72.0, 84.5, 76.0, 79.8, 78.6, 73.5],
              [79.6, 78.8, 83.0, 84.8, 88.2, 85.4],
              [93.2, 83.0, 96.4, 76.8, 98.4, 69.2],
              [99.6, 76.0, 102.6, 84.2, 108.4, 86.4],
              [113.2, 83.2, 116.2, 75.8, 118.0, 68.4],
              [119.6, 75.5, 123.6, 83.8, 129.8, 85.6],
              [134.8, 82.8, 137.4, 77.2, 139.2, 72.2],
              [142.2, 78.5, 146.8, 84.8, 153.0, 86.8]
            ],
            {
              strokeWidth: 1.85,
              strands: `
                <path d="M107 31 C102 43, 99 56, 98.4 69
                         M111 31 C115 43, 117 56, 118 68
                         M98 35 C87 47, 81 60, 79 73
                         M121 35 C132 47, 138 59, 139 72
                         M90 40 C78 52, 70 67, 66 84
                         M130 40 C142 52, 150 67, 154 84
                         M106 49 C105 61, 106 73, 108 83"
                      stroke="${hairCol.dark}" stroke-width="1.2" stroke-linecap="round" opacity="0.39" fill="none"/>
              `
            }
          );
        }

        // 2I. MÁI CHÉO PIXIE MỀM: rẽ 7/3 thoáng trán, đuôi mái vuốt cong nhẹ nhàng ôm thái dương
        if (variant === "pixie-sweep") {
          return buildSeamlessBangs(
            [67.4, 86.5],
            [
              [74.2, 82.2, 81.5, 74.8, 88.4, 65.0],
              [90.8, 61.8, 93.4, 58.6, 95.8, 56.2],
              [98.8, 63.0, 103.5, 70.6, 111.0, 76.2],
              [115.6, 79.6, 120.8, 82.0, 125.6, 82.8],
              [123.6, 78.4, 122.8, 74.2, 123.6, 71.2],
              [129.8, 77.6, 139.5, 84.0, 152.6, 86.8]
            ],
            {
              strokeWidth: 1.85,
              strands: `
                <path d="M94.5 32 C94.2 40.5, 94.6 48.8, 95.8 56.2
                         M102 36 C112 49, 124 62, 141 76
                         M114 34 C126 46, 139 60, 152 78
                         M90 42 C82 53, 75 65, 69 80"
                      stroke="${hairCol.dark}" stroke-width="1.2" stroke-linecap="round" opacity="0.38" fill="none"/>
              `
            }
          );
        }

        // 2F. MÁI RẼ LỆCH CỔ TÍCH (Bím tóc lệch cổ tích): ngôi lệch trái, mái sweep mềm về phía bím
        if (variant === "fairytale-sweep") {
          return buildSeamlessBangs(
            [67.4, 88.0],
            [
              [73.6, 85.6, 80.6, 81.2, 86.6, 75.2],
              [91.2, 70.6, 95.0, 65.2, 98.0, 60.6],
              [99.4, 58.6, 101.4, 58.2, 102.6, 59.8],
              [105.4, 64.2, 110.4, 69.6, 116.4, 74.0],
              [124.0, 79.6, 132.6, 83.6, 140.8, 86.0],
              [144.8, 87.2, 148.8, 87.8, 152.6, 88.0]
            ],
            {
              strokeWidth: 1.85,
              strands: `
                <path d="M100.6 38 C100.4 45.5, 100.4 52.5, 100.8 58.8
                         M94 36 C83 48, 74 63, 68 82
                         M108 37 C121 47, 134 61, 146 80
                         M104 50 C114 60, 124 70, 136 80
                         M97 49 C88 59, 80 70, 74 81"
                      stroke="${hairCol.dark}" stroke-width="1.15" stroke-linecap="round" opacity="0.36" fill="none"/>
              `
            }
          );
        }

        // 3. MÁI LỆCH CONG MỀM (Ảnh 7 hàng 2 trái)
        if (variant === "side") {
          return `
            <path d="M66 86 C76 74, 88 64, 93 58 C105 71, 126 84, 152 91 L153 84 C132 76, 110 64, 94 52 C84 62, 74 71, 66 81 Z"
                  fill="${ink}" opacity="0.11"/>
            <path d="${outerCrownPath}
                     L154.5 110.0
                     C155.0 102.5, 154.2 94.5, 152.5 87.5
                     C140.5 86.2, 126.5 82.8, 115.0 77.2
                     C112.5 80.5, 109.2 83.0, 105.5 83.8
                     C107.2 79.2, 107.0 74.0, 105.2 69.8
                     C100.8 65.5, 96.8 61.5, 93.2 57.5
                     C88.5 64.5, 81.2 72.8, 72.5 80.2
                     C69.8 82.5, 68.0 84.5, 67.2 86.5
                     C65.8 94.5, 65.0 102.5, 65.5 110.0 Z"
                  fill="url(#${gId})" stroke="none"/>
            <path d="M67.2 86.5
                     C75.5 78.2, 86.0 68.0, 93.2 57.5
                     C97.8 63.2, 102.8 68.0, 106.8 72.2
                     C107.8 76.2, 107.2 80.5, 105.5 83.8
                     C109.6 82.8, 113.2 80.2, 115.2 77.0
                     C126.5 83.2, 140.5 86.5, 152.5 87.5"
                  fill="none" stroke="${ink}" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="${outerCrownPath}" fill="none" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M92 31 C91 40, 91.5 49, 93.2 57.2"
                  stroke="${hairCol.dark}" stroke-width="1.45" stroke-linecap="round" opacity="0.58" fill="none"/>
            <path d="M95 44 C107 58, 123 70, 145 79 M104 39 C117 52, 133 64, 151 74 M114 35 C128 47, 143 60, 158 78 M87 45 C79 56, 73 67, 67 80"
                  stroke="${hairCol.dark}" stroke-width="1.25" stroke-linecap="round" opacity="0.40" fill="none"/>

          `;
        }

        // 4. MÁI THƯA CONG MỀM BẤT ĐỐI XỨNG (Ảnh 3 & 7)
        return `
          <path d="M68 88 C75 91.5, 83 91.8, 90 88.2 C95 92.2, 105 92.8, 113 89.2 C119 92.2, 128 92.5, 136 88.8 C142 91.2, 148 90.5, 153 87.2 L153 81.5 C135 84.0, 86 84.0, 68 81.5 Z"
                fill="${ink}" opacity="0.11"/>
          <path d="${outerCrownPath}
                   L154.5 110.0
                   C155.0 102.5, 154.2 94.0, 152.5 85.0
                   C147.5 86.2, 142.8 86.5, 138.8 84.8
                   C137.2 80.5, 135.8 75.5, 134.8 71.2
                   C134.5 77.5, 133.2 83.8, 129.0 87.8
                   C124.2 89.2, 119.5 87.2, 117.2 82.8
                   C116.2 77.5, 115.6 72.5, 115.2 68.5
                   C114.6 76.2, 112.4 84.2, 107.2 88.8
                   C103.5 89.5, 100.2 87.0, 99.0 82.5
                   C98.2 77.2, 98.0 72.5, 98.2 69.0
                   C96.5 76.2, 93.2 83.2, 87.5 87.2
                   C83.5 88.0, 80.0 85.8, 78.6 81.5
                   C77.8 77.5, 77.4 74.0, 77.2 71.5
                   C75.5 77.5, 72.2 82.8, 67.5 85.2
                   C65.8 94.0, 65.0 102.5, 65.5 110.0 Z"
                fill="url(#${gId})" stroke="none"/>
          <path d="M107.5 44.0 C105.0 56.0, 102.8 70.5, 104.2 83.5 C106.2 87.5, 110.2 88.8, 113.2 86.2 C115.2 78.0, 115.0 64.0, 112.2 46.5 Z"
                fill="url(#${gId})" stroke="none" opacity="0.92"/>
          <path d="M119.5 47.0 C122.5 58.0, 125.8 71.0, 130.8 83.0 C133.5 86.2, 137.5 86.8, 139.8 84.2 C139.2 74.5, 135.2 60.5, 128.0 48.0 Z"
                fill="url(#${gId})" stroke="none" opacity="0.9"/>
          <path d="${outerCrownPath}" fill="none" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M67.5 85.2
                   C72.2 82.8, 75.5 77.5, 77.2 71.5
                   C77.4 74.0, 77.8 77.5, 78.6 81.5
                   C80.0 85.8, 83.5 88.0, 87.5 87.2
                   C93.2 83.2, 96.5 76.2, 98.2 69.0
                   C98.0 72.5, 98.2 77.2, 99.0 82.5
                   C100.2 87.0, 103.5 89.5, 107.2 88.8
                   C112.4 84.2, 114.6 76.2, 115.2 68.5
                   C115.6 72.5, 116.2 77.5, 117.2 82.8
                   C119.5 87.2, 124.2 89.2, 129.0 87.8
                   C133.2 83.8, 134.5 77.5, 134.8 71.2
                   C135.8 75.5, 137.2 80.5, 138.8 84.8
                   C142.8 86.5, 147.5 86.2, 152.5 85.0"
                fill="none" stroke="${ink}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
          <!-- Đường nét tỉa lọn mảnh cùng tông đậm hơn (độ mờ 40%) chạy từ đỉnh đầu dọc xuống từng lọn mái -->
          <path d="M107.5 30.5 C101.5 42.5, 98.2 56.0, 98.2 69.0
                   M109.8 31.0 C112.8 43.0, 114.8 56.0, 115.2 68.5
                   M101.5 33.5 C90.0 46.0, 82.8 60.0, 78.8 76.0
                   M116.8 33.5 C128.0 45.5, 135.0 59.0, 137.2 75.5
                   M92.0 37.5 C78.5 50.5, 69.0 66.5, 64.0 86.0
                   M128.0 37.5 C141.5 50.5, 151.0 66.5, 156.0 86.0
                   M108.5 48.0 C107.2 60.5, 106.2 73.5, 106.8 84.5
                   M121.0 48.5 C124.2 60.0, 126.5 72.5, 128.0 83.2"
                stroke="${hairCol.dark}" stroke-width="1.2" stroke-linecap="round" opacity="0.40" fill="none"/>

        `;
      },

      renderFaceFramingLocks(variant, gId, hairCol, ink, hairId) {
        // Riêng Tóc Pixie mềm: 2 lọn mai ngắn ôm nhẹ trước tai, thoáng gò má cực dễ thương
        if (hairId === "hair-pixie-soft") {
          return `
            <g class="bm-face-framing-locks">
              <path d="M62.0 78.0 C58.5 92.0, 60.0 108.5, 67.8 119.5 C71.0 123.5, 74.5 124.2, 76.5 121.8 C71.5 116.2, 68.8 106.5, 68.6 93.0 C68.6 87.5, 69.0 83.0, 69.4 79.5 Z"
                    fill="url(#${gId})" stroke="none"/>
              <path d="M68.6 86.0 C68.4 102.0, 70.8 115.2, 76.5 121.8 C73.2 124.5, 68.8 123.0, 65.5 117.5 C60.5 109.2, 58.8 98.5, 60.2 87.5"
                    fill="none" stroke="${ink}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>

              <path d="M158.0 78.0 C161.5 92.0, 160.0 108.5, 152.2 119.5 C149.0 123.5, 145.5 124.2, 143.5 121.8 C148.5 116.2, 151.2 106.5, 151.4 93.0 C151.4 87.5, 151.0 83.0, 150.6 79.5 Z"
                    fill="url(#${gId})" stroke="none"/>
              <path d="M151.4 86.0 C151.6 102.0, 149.2 115.2, 143.5 121.8 C146.8 124.5, 151.2 123.0, 154.5 117.5 C159.5 109.2, 161.2 98.5, 159.8 87.5"
                    fill="none" stroke="${ink}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          `;
        }

        // Riêng Tóc Wolf Cut: 2 tầng tóc mai tỉa bay — lọn trên ôm má nhẹ, lọn dưới vểnh mềm phá cách
        if (hairId === "hair-wolf-cut") {
          return `
            <g class="bm-face-framing-locks">
              <path d="M62.0 76.0 C55.5 92.0, 56.5 112.0, 64.5 126.5 C69.2 135.0, 76.5 139.8, 83.0 138.8 C77.5 134.2, 73.2 127.8, 70.4 119.0 C66.2 106.5, 66.0 93.0, 69.0 80.5 Z"
                    fill="url(#${gId})" stroke="none"/>
              <path d="M69.0 80.5 C66.0 93.0, 66.2 106.5, 70.4 119.0 C73.2 127.8, 77.5 134.2, 83.0 138.8 C76.5 139.8, 69.2 135.0, 64.5 126.5 C59.0 116.5, 57.2 104.0, 59.0 90.0"
                    fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M58.8 112.0 C53.5 124.0, 54.5 137.5, 62.5 147.0 C65.8 150.5, 70.2 151.5, 73.5 149.2 C67.5 144.8, 63.8 136.8, 63.4 126.0"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>

              <path d="M158.0 76.0 C164.5 92.0, 163.5 112.0, 155.5 126.5 C150.8 135.0, 143.5 139.8, 137.0 138.8 C142.5 134.2, 146.8 127.8, 149.6 119.0 C153.8 106.5, 154.0 93.0, 151.0 80.5 Z"
                    fill="url(#${gId})" stroke="none"/>
              <path d="M151.0 80.5 C154.0 93.0, 153.8 106.5, 149.6 119.0 C146.8 127.8, 142.5 134.2, 137.0 138.8 C143.5 139.8, 150.8 135.0, 155.5 126.5 C161.0 116.5, 162.8 104.0, 161.0 90.0"
                    fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M161.2 112.0 C166.5 124.0, 165.5 137.5, 157.5 147.0 C154.2 150.5, 149.8 151.5, 146.5 149.2 C152.5 144.8, 156.2 136.8, 156.6 126.0"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          `;
        }

        // Riêng Tóc Sứa Jellyfish: đã có tầng bob tròn ôm má ở overlay nên giữ lọn tơ siêu mảnh mềm
        if (hairId === "hair-jellyfish-cut") {
          return `
            <g class="bm-face-framing-locks">
              <path d="M68.5 84.0 C66.2 100.0, 67.5 117.0, 74.5 129.0" stroke="${ink}" stroke-width="1.45" stroke-linecap="round" opacity="0.65" fill="none"/>
              <path d="M151.5 84.0 C153.8 100.0, 152.5 117.0, 145.5 129.0" stroke="${ink}" stroke-width="1.45" stroke-linecap="round" opacity="0.65" fill="none"/>
            </g>
          `;
        }

        // Riêng Tóc Hime: 2 lọn mai cắt tầng uốn mềm ôm má đặc trưng + sợi tơ chữ S bên trong
        if (hairId === "hair-hime-cut") {
          return `
            <g class="bm-face-framing-locks">
              <path d="M55.0 74.0 C51.0 95.0, 52.5 117.0, 61.0 135.5 C65.8 140.2, 72.5 141.2, 78.2 138.2 C72.5 130.5, 69.2 119.0, 68.5 104.0 C68.0 93.0, 68.5 83.0, 69.5 76.5 Z"
                    fill="url(#${gId})" stroke="none"/>
              <path d="M69.5 76.5 C68.5 83.0, 68.0 93.0, 68.5 104.0 C69.2 119.0, 72.5 130.5, 78.2 138.2 C72.5 141.2, 65.8 140.2, 61.0 135.5 C54.5 121.5, 52.0 104.5, 54.0 87.5"
                    fill="none" stroke="${ink}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M61.5 88.0 C59.8 104.0, 61.8 121.0, 68.8 136.5 M65.5 92.0 C64.2 106.0, 66.2 121.0, 73.2 136.5"
                    stroke="${hairCol.dark}" stroke-width="1.15" stroke-linecap="round" opacity="0.40" fill="none"/>

              <path d="M165.0 74.0 C169.0 95.0, 167.5 117.0, 159.0 135.5 C154.2 140.2, 147.5 141.2, 141.8 138.2 C147.5 130.5, 150.8 119.0, 151.5 104.0 C152.0 93.0, 151.5 83.0, 150.5 76.5 Z"
                    fill="url(#${gId})" stroke="none"/>
              <path d="M150.5 76.5 C151.5 83.0, 152.0 93.0, 151.5 104.0 C150.8 119.0, 147.5 130.5, 141.8 138.2 C147.5 141.2, 154.2 140.2, 159.0 135.5 C165.5 121.5, 168.0 104.5, 166.0 87.5"
                    fill="none" stroke="${ink}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M158.5 88.0 C160.2 104.0, 158.2 121.0, 151.2 136.5 M154.5 92.0 C155.8 106.0, 153.8 121.0, 146.8 136.5"
                    stroke="${hairCol.dark}" stroke-width="1.15" stroke-linecap="round" opacity="0.40" fill="none"/>
            </g>
          `;
        }

        const isWavy = (variant === "fluffy" || variant === "curtain" || variant === "silky-layered" ||
          variant === "sweet-parted" || variant === "crown-braid-soft" || variant === "mermaid-wave" ||
          variant === "fairytale-sweep" || variant === "celestial-cloud" || variant === "guzheng-curtain" ||
          variant === "romantic-part" || variant === "curly-wisps");
        if (isWavy) {
          return `
            <g class="bm-face-framing-locks">
              <!-- Bóng đổ mềm tách lớp của 2 lọn chữ S lên má & nền tóc sau -->
              <path d="M64.0 80.0 C58.2 95.5, 59.0 113.5, 66.5 128.5 C70.5 136.5, 76.8 142.0, 83.8 142.2 C78.5 137.8, 74.5 131.5, 71.8 123.2 C68.0 111.5, 67.4 98.0, 70.4 83.2 Z" fill="${ink}" opacity="0.14"/>
              <path d="M156.0 80.0 C161.8 95.5, 161.0 113.5, 153.5 128.5 C149.5 136.5, 143.2 142.0, 136.2 142.2 C141.5 137.8, 145.5 131.5, 148.2 123.2 C152.0 111.5, 152.6 98.0, 149.6 83.2 Z" fill="${ink}" opacity="0.14"/>
              <path d="M62.0 74.0 C55.5 90.0, 56.2 110.0, 64.2 126.5 C68.5 135.2, 75.5 141.2, 83.2 141.5 C77.5 137.0, 73.2 130.5, 70.2 121.8 C66.2 110.0, 65.5 96.5, 68.8 81.5 Z"
                    fill="url(#${gId})" stroke="none"/>
              <path d="M68.8 81.5 C65.5 96.5, 66.2 110.0, 70.2 121.8 C73.2 130.5, 77.5 137.0, 83.2 141.5 C75.5 141.2, 68.5 135.2, 64.2 126.5 C58.8 115.5, 57.0 102.5, 59.2 88.5"
                    fill="none" stroke="${ink}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M65.8 90.0 C62.8 104.0, 65.2 119.5, 72.8 132.0 C75.4 136.0, 78.4 138.5, 81.2 140.0"
                    stroke="${hairCol.dark}" stroke-width="1.15" stroke-linecap="round" opacity="0.40" fill="none"/>

              <path d="M158.0 74.0 C164.5 90.5, 163.5 110.5, 155.8 126.8 C151.5 135.4, 144.8 140.8, 137.5 140.5 C143.0 136.2, 147.2 129.8, 150.0 121.2 C153.8 109.5, 154.5 96.2, 151.2 81.5 Z"
                    fill="url(#${gId})" stroke="none"/>
              <path d="M151.2 81.5 C154.5 96.2, 153.8 109.5, 150.0 121.2 C147.2 129.8, 143.0 136.2, 137.5 140.5 C144.8 140.8, 151.5 135.4, 155.8 126.8 C161.2 115.5, 163.0 102.5, 160.8 88.5"
                    fill="none" stroke="${ink}" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M154.2 90.0 C157.2 104.0, 154.8 119.5, 147.5 131.5 C145.0 135.2, 142.0 137.8, 139.2 139.2"
                    stroke="${hairCol.dark}" stroke-width="1.15" stroke-linecap="round" opacity="0.40" fill="none"/>
            </g>
          `;
        }

        return `
          <g class="bm-face-framing-locks">
            <!-- Bóng đổ mềm tách lớp của 2 lọn chữ S lên má & nền tóc sau -->
            <path d="M64.0 81.0 C59.2 96.5, 60.2 116.0, 67.2 130.5 C71.2 138.2, 77.2 142.2, 83.4 141.2 C78.8 137.2, 74.8 131.0, 71.6 122.8 C67.2 111.2, 66.8 97.2, 69.8 83.2 Z" fill="${ink}" opacity="0.14"/>
            <path d="M156.0 81.0 C160.8 96.5, 159.8 116.0, 152.8 130.5 C148.8 138.2, 142.8 142.2, 136.6 141.2 C141.2 137.2, 145.2 131.0, 148.4 122.8 C152.8 111.2, 153.2 97.2, 150.2 83.2 Z" fill="${ink}" opacity="0.14"/>
            <path d="M62.2 76.0 C57.0 92.5, 58.0 113.5, 65.5 129.0 C69.8 137.2, 76.2 141.5, 82.8 140.5 C77.8 136.5, 73.5 130.2, 70.2 121.8 C65.5 109.8, 65.0 95.5, 68.4 81.5 Z"
                  fill="url(#${gId})" stroke="none"/>
            <path d="M68.4 81.5 C65.0 95.5, 65.5 109.8, 70.2 121.8 C73.5 130.2, 77.8 136.5, 82.8 140.5 C76.2 141.5, 69.8 137.2, 65.5 129.0 C60.5 118.5, 58.6 105.5, 60.2 91.0"
                  fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M65.8 92.0 C63.6 106.0, 66.2 120.8, 73.4 132.5"
                  stroke="${hairCol.dark}" stroke-width="1.15" stroke-linecap="round" opacity="0.40" fill="none"/>

            <path d="M157.8 76.0 C163.0 92.5, 162.0 113.5, 154.5 128.5 C150.2 136.5, 144.2 140.8, 137.8 139.6 C142.8 135.8, 146.8 129.6, 150.0 121.2 C154.5 109.5, 155.0 95.5, 151.6 81.5 Z"
                  fill="url(#${gId})" stroke="none"/>
            <path d="M151.6 81.5 C155.0 95.5, 154.5 109.5, 150.0 121.2 C146.8 129.6, 142.8 135.8, 137.8 139.6 C144.2 140.8, 150.2 136.5, 154.5 128.5 C159.5 118.2, 161.4 105.2, 159.8 91.0"
                  fill="none" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M154.2 92.0 C156.4 106.0, 153.8 120.8, 146.8 132.0"
                  stroke="${hairCol.dark}" stroke-width="1.15" stroke-linecap="round" opacity="0.40" fill="none"/>
          </g>
        `;
      },

      renderAhoge(variant, hairCol, ink, hideAhoge, hairId) {
        if (hideAhoge || hairId === "hair-high-bun" || hairId === "hair-half-bun") return "";
        if (variant === "curtain" || variant === "fluffy" || variant === "silky-layered" || variant === "sweet-parted" ||
            variant === "crown-braid-soft" || variant === "mermaid-wave" || variant === "fairytale-sweep" ||
            variant === "celestial-cloud" || variant === "guzheng-curtain" || variant === "romantic-part" ||
            variant === "curly-wisps" || variant === "jelly-soft") {
          return `
            <g class="bm-hair-ahoge-group">
              <path class="bm-hair-ahoge" d="M109.5 25.4 C108.5 16.5, 114.2 10.5, 121.8 12.2 C116.8 14.5, 113.8 19.2, 112.4 25.2 Z"
                    fill="${hairCol.main}" stroke="${ink}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
              <path class="bm-hair-ahoge" d="M108.2 25.2 C105.0 19.2, 100.8 16.5, 97.2 17.8 C101.2 18.8, 104.2 21.5, 106.2 25.0 Z"
                    fill="${hairCol.hi}" stroke="${ink}" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          `;
        }
        if (variant === "side") {
          return `
            <g class="bm-hair-ahoge-group">
              <path class="bm-hair-ahoge" d="M97.0 25.2 C94.2 17.5, 99.5 11.2, 107.5 12.6 C102.5 15.0, 100.2 19.5, 99.8 25.0 Z"
                    fill="${hairCol.main}" stroke="${ink}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
            </g>
          `;
        }
        return `
          <g class="bm-hair-ahoge-group">
            <path class="bm-hair-ahoge" d="M108.8 25.2 C106.2 15.8, 113.2 9.8, 121.2 12.8 C115.8 14.5, 112.5 19.0, 111.6 25.2 Z"
                  fill="${hairCol.main}" stroke="${ink}" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/>
            <path class="bm-hair-ahoge" d="M111.6 25.0 C115.2 19.8, 119.5 18.0, 123.5 19.4 C119.4 20.4, 116.2 22.4, 113.8 25.2 Z"
                  fill="${hairCol.hi}" stroke="${ink}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
        `;
      },

      // Hàm dựng toàn bộ 16 dáng tóc sau + sóng bồng bềnh + đuôi 4–6 ngọn tỉa + nét phân lọn 40% (Ảnh 5 & 7)
      renderHairBackStyle(hairId, gId, orbId, hairCol, ink) {
        // Phần vòm đầu liền mạch chuẩn phía trên (đỉnh y=25 -> thái dương 48,94 -> 47.6,110)
        // Dùng chung cho mọi kiểu tóc để luôn khớp tuyệt đối với lớp mái phía trước
        const topLeftDown = `M110.0 25.0
          C95.0 22.0, 73.0 25.5, 60.5 44.0
          C50.5 59.5, 48.5 76.0, 48.0 94.0
          C47.8 99.5, 47.65 105.0, 47.6 110.0`;
        const topRightUp = `C172.35 105.0, 172.2 99.5, 172.0 94.0
          C171.5 76.0, 169.5 59.5, 159.5 44.0
          C147.0 25.5, 125.0 22.0, 110.0 25.0 Z`;

        // Lớp nền ngắn ôm gáy có 4 ngọn tỉa mềm (dùng làm lõi cho các kiểu búi / buộc cao / bím tết)
        const featheredNapeBase = `
          <path d="${topLeftDown}
                   C47.2 124.0, 50.5 137.0, 57.5 146.5
                   C54.5 149.8, 56.8 153.5, 62.2 151.5
                   C67.5 149.5, 73.0 148.5, 78.8 152.5
                   C83.5 155.8, 90.0 153.5, 95.5 149.5
                   C100.5 154.0, 106.0 155.5, 110.0 151.0
                   C114.0 155.5, 119.5 154.0, 124.5 149.5
                   C130.0 153.5, 136.5 155.8, 141.2 152.5
                   C147.0 148.5, 152.5 149.5, 157.8 151.5
                   C163.2 153.5, 165.5 149.8, 162.5 146.5
                   C169.5 137.0, 172.8 124.0, 172.4 110.0
                   ${topRightUp}"
                fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M56 120 C56 132, 60 141, 66 148 M164 120 C164 132, 160 141, 154 148 M76 135 C78 143, 81 148, 84 151 M144 135 C142 143, 139 148, 136 151"
                stroke="${hairCol.dark}" stroke-width="1.25" stroke-linecap="round" opacity="0.40" fill="none"/>
        `;

        switch (hairId) {
          // 1. TÓC BOB NGẮN BỒNG BỀNH (Ảnh 3 & 7): uốn sóng nhẹ ôm vai, đuôi chia 6 ngọn cong xòe tự nhiên
          case "hair-bob":
            return `
              <path d="${topLeftDown}
                       C45.5 126.0, 41.0 137.0, 45.2 149.5
                       C47.5 156.2, 53.5 161.2, 61.5 160.5
                       C58.8 155.8, 59.0 151.5, 62.5 148.8
                       C65.2 156.2, 71.8 162.5, 81.2 163.8
                       C85.5 159.2, 87.8 154.8, 89.2 150.8
                       C93.2 157.8, 99.5 162.2, 107.2 162.8
                       C110.2 158.8, 112.0 155.2, 113.5 151.5
                       C117.5 158.2, 124.2 162.5, 132.5 163.5
                       C136.5 158.8, 138.8 154.5, 140.5 150.2
                       C144.8 156.8, 151.2 161.5, 159.2 160.2
                       C156.2 155.2, 156.8 151.0, 160.5 148.2
                       C167.5 155.5, 175.8 152.0, 175.0 142.8
                       C174.2 132.5, 173.2 121.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Ngọn tóc con vểnh nhẹ bên trái tạo dáng bất đối xứng sinh động -->
              <path d="M46.0 132.0 C38.5 140.5, 39.2 151.5, 48.8 155.5 C46.2 148.8, 46.5 141.2, 49.0 135.2 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Chiều sâu dịu sau gáy -->
              <path d="M76 135 C89 148, 131 148, 144 135 L146 158 C128 162, 92 162, 74 158 Z"
                    fill="${hairCol.dark}" opacity="0.22"/>
              <!-- Đường nét tỉa lọn mảnh bên trong (độ mờ 40%) chạy uốn lượn dọc chiều dài bob -->
              <path d="M55 108 C52 124, 54 142, 62 156
                       M64 118 C64 134, 70 149, 79 160
                       M86 136 C88 147, 94 155, 102 160
                       M128 136 C125 147, 121 155, 116 159
                       M155 118 C154 134, 148 149, 139 160
                       M165 108 C168 124, 165 141, 157 156"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M50 116 C48 130, 51 142, 57 151 M170 116 C172 130, 169 142, 163 151"
                    stroke="${hairCol.hi}" stroke-width="2.0" stroke-linecap="round" opacity="0.48" fill="none"/>
            `;

          // 2. TÓC DÀI SUÔN TỈA LỌN (Ảnh 6 & 7): biên ngoài gợn sóng nhẹ mềm mại + đuôi chia 6 ngọn cong xòe tự nhiên
          case "hair-long-straight":
            return `
              <path d="${topLeftDown}
                       C45.0 132.0, 40.5 152.0, 44.5 174.0
                       C46.8 186.5, 43.2 197.5, 37.5 204.5
                       C47.5 204.2, 55.8 197.5, 61.5 186.5
                       C61.8 196.5, 66.5 205.8, 76.2 210.5
                       C82.5 203.2, 85.8 193.8, 87.5 184.0
                       C91.8 195.8, 97.5 205.5, 106.8 209.5
                       C111.5 202.0, 113.8 193.5, 115.2 185.0
                       C119.8 195.5, 126.5 205.2, 136.5 209.8
                       C142.8 202.5, 146.0 193.2, 148.0 183.5
                       C153.2 195.2, 160.8 204.0, 171.8 206.5
                       C166.5 198.2, 165.5 188.5, 169.0 176.5
                       C175.5 154.0, 175.0 132.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Ngọn tóc con vểnh mảnh ngoài mép tạo cảm giác tơi tự nhiên -->
              <path d="M44.5 162.0 C35.5 173.5, 34.0 186.0, 41.5 194.2 C40.5 185.0, 42.5 175.5, 46.8 167.2 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M174.5 158.0 C183.5 170.0, 184.5 183.0, 176.8 191.5 C177.8 182.2, 176.0 172.5, 171.8 164.0 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.65" stroke-linejoin="round"/>
              <path d="M74 134 C88 148, 132 148, 146 134 L152 198 C130 206, 90 206, 68 198 Z"
                    fill="${hairCol.dark}" opacity="0.24"/>
              <!-- Nét tỉa lọn mảnh chạy uốn lượn suốt chiều dài tóc (độ mờ 40%) -->
              <path d="M55 112 C49 138, 52 168, 46 198
                       M65 118 C61 146, 66 175, 73 204
                       M79 136 C77 160, 82 182, 87 195
                       M95 144 C94 168, 98 188, 105 205
                       M122 144 C123 168, 127 188, 135 205
                       M142 136 C144 160, 143 182, 147 194
                       M155 118 C159 146, 155 175, 164 202
                       M165 112 C171 138, 168 166, 171 190"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M51 124 C47 148, 49 170, 53 190 M169 124 C173 148, 171 170, 167 190"
                    stroke="${hairCol.hi}" stroke-width="2.1" stroke-linecap="round" opacity="0.44" fill="none"/>
            `;

          // 3. TÓC BÚI CỦ TỎI ĐÔI (Ảnh 7 hàng 3 giữa): 2 búi tròn bồng bềnh + 2 lọn sóng xõa hai bên chia 6 ngọn cong
          case "hair-double-buns":
            return `
              <!-- Hai búi củ tỏi phồng gợn sóng mềm hai bên -->
              <path d="M64 46 C58 32, 41 28, 32 39 C22 49, 25 68, 38 74 C49 79, 61 73, 66 63 Z"
                    fill="url(#${orbId})" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M156 46 C162 32, 179 28, 188 39 C198 49, 195 68, 182 74 C171 79, 159 73, 154 63 Z"
                    fill="url(#${orbId})" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
              <!-- Nét xoáy tỉa lọn trong 2 búi củ tỏi (độ mờ 40%) -->
              <path d="M37 46 C44 40, 54 44, 53 54 C52 62, 42 66, 36 60 M45 35 C52 38, 57 46, 57 56
                       M183 46 C176 40, 166 44, 167 54 C168 62, 178 66, 184 60 M175 35 C168 38, 163 46, 163 56"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M35 44 C40 37, 49 36, 54 41 M185 44 C180 37, 171 36, 166 41"
                    stroke="${hairCol.hi}" stroke-width="2.2" stroke-linecap="round" opacity="0.58" fill="none"/>
              <!-- Dải buộc nơ pastel nhỏ ôm chân búi -->
              <path d="M54 45 C59 51, 61 59, 57 67 M166 45 C161 51, 159 59, 163 67"
                    stroke="#E8B2BE" stroke-width="4.5" stroke-linecap="round"/>
              <path d="M54 45 C59 51, 61 59, 57 67 M166 45 C161 51, 159 59, 163 67"
                    stroke="${ink}" stroke-width="1.4" stroke-linecap="round" opacity="0.55"/>
              <!-- Phần tóc xõa sóng bồng hai bên vai kết 6 ngọn cong tinh nghịch (Ảnh 7 hàng 3 giữa) -->
              <path d="${topLeftDown}
                       C41.5 124.0, 35.5 138.0, 42.5 152.5
                       C46.5 160.8, 55.2 164.5, 63.5 161.5
                       C59.8 156.2, 60.5 151.0, 65.2 148.5
                       C69.2 155.8, 76.2 160.2, 85.2 158.5
                       C89.0 153.8, 92.2 149.2, 95.8 147.2
                       C101.2 152.8, 106.5 154.5, 110.5 150.0
                       C114.8 154.5, 120.2 152.8, 124.8 147.2
                       C128.8 149.5, 131.8 153.8, 135.5 158.5
                       C144.2 160.2, 151.2 155.8, 155.2 148.5
                       C159.8 151.0, 160.5 156.2, 156.8 161.5
                       C165.0 164.5, 173.8 160.8, 177.8 152.5
                       C184.5 138.0, 178.5 124.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M51 114 C46 129, 47 144, 56 156 M60 124 C59 138, 66 149, 77 156 M169 114 C174 129, 173 144, 164 156 M160 124 C161 138, 154 149, 143 156"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
            `;

          // 4. TÓC TẾT BÍM ĐÔI (Ảnh 6 & 7): nền tỉa gáy mềm + 2 bím tết bồng bềnh uốn cong kết 6 ngọn tơi
          case "hair-twin-braids":
            return `
              ${featheredNapeBase}
              <!-- Bím tết trái bồng bềnh uốn chữ S nhẹ + 3 ngọn đuôi xòe tự nhiên -->
              <g class="bm-braid-left">
                <path d="M53 114 C43 122, 42 135, 53 141 C42 147, 42 160, 53 166 C44 172, 46 184, 57 188 L68 186 C74 176, 72 166, 65 161 C74 153, 73 141, 64 136 C72 128, 70 117, 63 112 Z"
                      fill="url(#${gId})" stroke="${ink}" stroke-width="2.1" stroke-linejoin="round"/>
                <!-- Đuôi bím trái xòe 3 ngọn cong mềm -->
                <path d="M56 186 C48 193, 46 203, 52 210 C55 204, 57 200, 59 196 C60 203, 63 209, 69 211 C67 204, 67 198, 66 194 C71 200, 76 202, 79 198 C74 194, 70 190, 67 185 Z"
                      fill="url(#${gId})" stroke="${ink}" stroke-width="1.85" stroke-linejoin="round"/>
                <!-- Dây buộc nơ pastel nhỏ -->
                <rect x="54.5" y="182.5" width="14.5" height="5.2" rx="2.6" transform="rotate(-8 61.5 185)" fill="#EBB4C0" stroke="${ink}" stroke-width="1.5"/>
                <!-- Nét tết bím bên trong (độ mờ 40%) -->
                <path d="M51 124 C57 129, 63 132, 66 136 M65 123 C58 130, 52 135, 50 140 M50 148 C57 154, 63 157, 66 161 M65 147 C58 154, 52 160, 51 165 M52 172 C58 176, 63 179, 67 182 M65 170 C59 175, 55 180, 55 184 M59 190 C56 196, 54 202, 53 206 M63 190 C64 196, 66 202, 68 207"
                      stroke="${hairCol.dark}" stroke-width="1.3" stroke-linecap="round" opacity="0.40" fill="none"/>
              </g>
              <!-- Bím tết phải bồng bềnh uốn chữ S nhẹ + 3 ngọn đuôi xòe tự nhiên -->
              <g class="bm-braid-right">
                <path d="M167 114 C177 122, 178 135, 167 141 C178 147, 178 160, 167 166 C176 172, 174 184, 163 188 L152 186 C146 176, 148 166, 155 161 C146 153, 147 141, 156 136 C148 128, 150 117, 157 112 Z"
                      fill="url(#${gId})" stroke="${ink}" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M164 186 C172 193, 174 203, 168 210 C165 204, 163 200, 161 196 C160 203, 157 209, 151 211 C153 204, 153 198, 154 194 C149 200, 144 202, 141 198 C146 194, 150 190, 153 185 Z"
                      fill="url(#${gId})" stroke="${ink}" stroke-width="1.85" stroke-linejoin="round"/>
                <rect x="151.0" y="182.5" width="14.5" height="5.2" rx="2.6" transform="rotate(8 158.5 185)" fill="#EBB4C0" stroke="${ink}" stroke-width="1.5"/>
                <path d="M169 124 C163 129, 157 132, 154 136 M155 123 C162 130, 168 135, 170 140 M170 148 C163 154, 157 157, 154 161 M155 147 C162 154, 168 160, 169 165 M168 172 C162 176, 157 179, 153 182 M155 170 C161 175, 165 180, 165 184 M161 190 C164 196, 166 202, 167 206 M157 190 C156 196, 154 202, 152 207"
                      stroke="${hairCol.dark}" stroke-width="1.3" stroke-linecap="round" opacity="0.40" fill="none"/>
              </g>
            `;

          // 5. ĐUÔI NGỰA CAO BỒNG BỀNH (Ảnh 2): đuôi ngựa cao uốn sóng lớn + 5 ngọn tỉa xòe mềm
          case "hair-ponytail":
            return `
              <!-- Đuôi ngựa cao uốn sóng bồng bềnh từ đỉnh sau phải rủ xuống -->
              <path d="M138 35
                       C152 17, 180 22, 190 48
                       C198 70, 192 94, 198 118
                       C203 138, 198 160, 184 176
                       C189 182, 186 191, 176 194
                       C177 185, 175 179, 172 174
                       C169 184, 162 194, 151 196
                       C154 186, 155 177, 153 169
                       C147 178, 139 184, 131 182
                       C138 171, 144 159, 146 144
                       C149 124, 156 105, 152 84
                       C148 64, 142 50, 138 35 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Ngọn sóng bay nhẹ bên ngoài đuôi ngựa -->
              <path d="M192 104 C205 118, 206 138, 196 154 C198 140, 195 126, 188 115 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.7" stroke-linejoin="round"/>
              <!-- Nét tỉa lọn uốn sóng dọc đuôi ngựa (độ mờ 40%) -->
              <path d="M150 38 C170 40, 184 62, 182 94 C180 124, 188 150, 174 184
                       M145 48 C164 56, 174 82, 170 114 C166 142, 169 164, 156 190
                       M160 44 C178 52, 190 76, 189 106 C188 134, 193 154, 181 174
                       M155 128 C153 148, 148 164, 139 178"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M155 34 C173 36, 185 52, 188 74 M186 126 C188 142, 185 156, 178 168"
                    stroke="${hairCol.hi}" stroke-width="2.3" stroke-linecap="round" opacity="0.52" fill="none"/>
              <!-- Dây buộc đuôi ngựa pastel -->
              <ellipse cx="147" cy="40" rx="8.5" ry="5.5" transform="rotate(34 147 40)" fill="#EAB5C1" stroke="${ink}" stroke-width="1.75"/>
              ${featheredNapeBase}
            `;

          // 6. TÓC XOĂN SÓNG BỒNG BỀNH (GIỐNG HỆT ẢNH MẪU SỐ 5): 3 tầng sóng bồng hai bên + 6 ngọn xoăn cong xòe tự nhiên
          case "hair-wavy-princess":
            return `
              <path d="${topLeftDown}
                       C42.0 122.0, 32.5 130.5, 34.0 144.5
                       C35.2 155.0, 44.0 158.0, 40.5 168.0
                       C37.5 176.8, 28.5 184.5, 33.5 196.8
                       C37.2 205.5, 48.2 209.2, 57.5 204.2
                       C55.0 198.2, 56.5 192.5, 61.2 188.5
                       C63.2 199.2, 70.5 209.5, 82.8 211.8
                       C88.5 205.5, 91.2 197.5, 92.2 189.2
                       C96.8 200.5, 104.2 209.5, 113.5 211.2
                       C117.8 204.2, 119.5 196.8, 120.5 189.5
                       C125.5 200.8, 134.5 209.8, 146.2 211.0
                       C151.5 204.0, 153.8 195.8, 154.5 187.8
                       C161.2 197.5, 170.5 206.5, 182.2 203.8
                       C191.5 198.2, 189.8 186.5, 183.5 178.0
                       C177.2 169.5, 185.2 159.5, 186.5 147.5
                       C188.0 133.5, 178.2 123.5, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Các lọn xoăn vểnh mềm hai bên mép giống hệt ảnh 5 -->
              <path d="M35.5 134.0 C24.5 142.5, 24.0 156.5, 36.2 162.5 C33.0 154.8, 34.0 146.2, 38.2 139.5 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M184.5 134.0 C195.5 142.5, 196.0 156.5, 183.8 162.5 C187.0 154.8, 186.0 146.2, 181.8 139.5 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M34.0 174.0 C22.5 184.5, 24.5 198.5, 37.8 201.8 C34.5 194.2, 35.0 186.0, 39.0 179.0 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M186.0 174.0 C197.5 184.5, 195.5 198.5, 182.2 201.8 C185.5 194.2, 185.0 186.0, 181.0 179.0 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <!-- Bóng chiều sâu sau cổ -->
              <path d="M74 134 C88 149, 132 149, 146 134 L152 196 C128 205, 92 205, 68 196 Z"
                    fill="${hairCol.dark}" opacity="0.24"/>
              <!-- Đường nét mảnh tỉa lọn chạy uốn lượn sóng mềm bên trong mảng tóc (độ mờ 40%) -->
              <path d="M51 114 C40 132, 54 148, 43 168 C36 181, 40 194, 52 202
                       M62 122 C53 142, 66 160, 59 180 C55 192, 65 202, 78 207
                       M78 138 C72 158, 84 176, 82 198
                       M97 146 C94 166, 102 184, 109 205
                       M122 146 C125 166, 130 184, 141 206
                       M142 138 C148 158, 142 176, 151 196
                       M158 122 C167 142, 154 160, 162 180 C166 192, 173 199, 180 200
                       M169 114 C180 132, 166 148, 177 168 C182 178, 180 189, 172 196"
                    stroke="${hairCol.dark}" stroke-width="1.4" stroke-linecap="round" opacity="0.40" fill="none"/>
              <!-- Ánh sáng sóng bồng bềnh nhẹ trên gờ sóng -->
              <path d="M44 146 C46 154, 49 160, 52 166 M176 146 C174 154, 171 160, 168 166 M44 186 C48 193, 52 197, 56 199 M176 186 C172 193, 168 197, 164 199"
                    stroke="${hairCol.hi}" stroke-width="2.3" stroke-linecap="round" opacity="0.48" fill="none"/>
            `;

          // 7. TÓC BUỘC LỆCH NĂNG ĐỘNG (Ảnh 7 hàng 2 trái): bob tỉa mềm + chùm buộc lệch sóng bồng bên trái 5 ngọn
          case "hair-side-tail":
            return `
              <!-- Chùm buộc lệch bên trái uốn sóng năng động, đuôi chia 5 ngọn nhọn cong nhẹ -->
              <path d="M56 62
                       C38 56, 20 72, 18 96
                       C16 118, 28 134, 22 152
                       C19 162, 24 170, 33 168
                       C31 161, 32 156, 36 151
                       C36 160, 41 167, 49 167
                       C48 159, 49 152, 52 146
                       C55 154, 60 158, 66 154
                       C61 144, 58 132, 58 118
                       C58 98, 60 80, 56 62 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M45 72 C32 82, 26 102, 30 124 C32 138, 28 150, 29 162
                       M50 82 C40 96, 38 116, 43 136 C45 147, 44 156, 46 164
                       M38 74 C24 88, 22 108, 25 130"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M35 76 C28 86, 25 98, 26 110" stroke="${hairCol.hi}" stroke-width="2.1" stroke-linecap="round" opacity="0.52" fill="none"/>
              <!-- Nơ nhỏ buộc lệch xanh pastel -->
              <path d="M51 58 C42 52, 36 56, 42 64 C38 69, 44 74, 51 67 Z" fill="#9EBCD4" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>
              <circle cx="53" cy="63" r="4.2" fill="#BBD4E8" stroke="${ink}" stroke-width="1.5"/>
              <!-- Nền bob tỉa mềm ôm gáy có 4 ngọn cong tự nhiên -->
              <path d="${topLeftDown}
                       C47.5 126.0, 50.0 140.0, 58.0 150.0
                       C65.0 158.0, 74.0 160.0, 82.0 156.5
                       C87.5 161.2, 95.5 161.8, 102.5 156.2
                       C108.5 161.5, 117.0 162.0, 123.8 156.5
                       C131.5 161.5, 141.0 161.8, 148.8 156.5
                       C156.8 161.2, 166.5 158.2, 171.8 148.5
                       C175.8 136.5, 174.5 123.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M164 112 C167 128, 164 144, 155 155 M154 122 C154 136, 149 149, 141 157 M82 138 C85 148, 90 154, 96 158 M134 138 C131 148, 126 154, 121 158"
                    stroke="${hairCol.dark}" stroke-width="1.3" stroke-linecap="round" opacity="0.40" fill="none"/>
            `;

          // 8. TÓC BÚI CAO CỦ TỎI (Ảnh 7 hàng 3 phải): búi cao bồng bềnh có nét xoáy + dây cột pastel + gáy tỉa mềm
          case "hair-high-bun":
            return `
              <!-- Búi cao củ tỏi mềm bồng trên đỉnh đầu (kèm 2 sợi tóc con vểnh nhẹ) -->
              <path d="M84 26 C79 11, 92 -1, 110 -1 C128 -1, 141 11, 136 26 C128 31, 92 31, 84 26 Z"
                    fill="url(#${orbId})" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
              <path d="M132 10 C139 6, 145 9, 146 15 C142 13, 138 13, 134 15 Z"
                    fill="${hairCol.main}" stroke="${ink}" stroke-width="1.5" stroke-linejoin="round"/>
              <!-- Nét xoáy tỉa lọn trong búi cao (độ mờ 40%) -->
              <path d="M92 14 C98 5, 114 3, 124 10 C130 15, 126 23, 116 24 M97 22 C102 14, 113 12, 121 17 M88 18 C92 9, 102 4, 112 4"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M95 8 C102 3, 114 3, 122 7" stroke="${hairCol.hi}" stroke-width="2.4" stroke-linecap="round" opacity="0.58" fill="none"/>
              <!-- Dây cột vải scrunchie pastel ôm chân búi -->
              <path d="M85 25 C93 20, 127 20, 135 25 C137 29, 129 32, 110 32 C91 32, 83 29, 85 25 Z"
                    fill="#F0C6CE" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              ${featheredNapeBase}
            `;

          // 9. NỬA BUỘC XÕA MỀM (Ảnh 7 hàng 1 phải): nửa buộc gọn kết nơ pastel + sóng xõa bồng bềnh 6 ngọn cong
          case "hair-halfup-bow":
            return `
              <!-- Nơ ruy băng nửa buộc ló duyên dáng hai bên sau tai -->
              <path d="M52 106 C36 98, 28 110, 38 122 C44 126, 52 122, 56 116 Z" fill="#A9C4DC" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M168 106 C184 98, 192 110, 182 122 C176 126, 168 122, 164 116 Z" fill="#A9C4DC" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M44 122 L35 148 L45 145 L51 124 Z M176 122 L185 148 L175 145 L169 124 Z" fill="#9BB7D1" stroke="${ink}" stroke-width="1.55" stroke-linejoin="round"/>
              <!-- Thân tóc xõa nửa buộc uốn sóng mềm chia 6 ngọn cong xòe -->
              <path d="${topLeftDown}
                       C44.5 128.0, 38.0 144.0, 42.5 164.0
                       C45.5 177.5, 42.0 189.5, 37.5 196.5
                       C47.8 197.5, 56.5 191.5, 62.5 181.5
                       C63.5 191.8, 70.0 201.0, 80.5 203.2
                       C86.2 196.8, 89.2 189.0, 91.2 180.5
                       C95.8 191.8, 102.8 199.8, 111.5 201.8
                       C115.8 195.2, 118.2 188.0, 119.5 180.8
                       C124.5 191.8, 132.5 200.5, 143.2 202.8
                       C149.0 195.8, 152.0 188.0, 153.5 179.8
                       C159.5 190.5, 168.5 197.8, 179.5 196.8
                       C174.5 189.2, 173.8 178.5, 177.5 165.0
                       C182.0 145.0, 175.5 128.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M74 134 C88 148, 132 148, 146 134 L152 192 C128 200, 92 200, 68 192 Z"
                    fill="${hairCol.dark}" opacity="0.23"/>
              <!-- Đường tỉa lọn sóng bên trong (độ mờ 40%) -->
              <path d="M53 114 C46 136, 52 162, 46 190
                       M64 124 C60 148, 67 172, 76 198
                       M86 140 C85 162, 92 180, 104 198
                       M130 140 C131 162, 134 180, 140 198
                       M156 124 C160 148, 153 172, 166 193
                       M167 114 C174 136, 168 162, 173 186"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
            `;

          // 10. TÓC HIME TIỂU THƯ: suôn dài uốn sóng nhẹ ở biên ngoài, đuôi chia 6 ngọn nhọn thanh lịch
          case "hair-hime-cut":
            return `
              <path d="${topLeftDown}
                       C45.5 134.0, 42.0 160.0, 45.2 186.0
                       C47.0 198.5, 44.0 208.5, 39.2 215.5
                       C49.0 214.8, 57.5 208.2, 62.8 197.5
                       C64.2 207.2, 69.8 216.0, 79.5 219.2
                       C85.5 211.8, 88.8 202.2, 90.8 192.0
                       C95.2 204.2, 101.2 214.0, 110.2 217.8
                       C114.8 210.0, 117.2 201.5, 118.8 192.5
                       C123.5 204.0, 130.5 213.8, 140.5 218.5
                       C146.5 211.0, 149.8 201.2, 151.8 191.5
                       C157.0 203.2, 165.0 212.5, 176.2 214.8
                       C171.2 206.8, 170.5 196.5, 173.2 184.5
                       C177.2 158.5, 174.8 134.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M74 134 C88 148, 132 148, 146 134 L152 206 C128 214, 92 214, 68 206 Z"
                    fill="${hairCol.dark}" opacity="0.25"/>
              <!-- Nét tỉa lọn suôn mềm chạy dọc thân tóc (độ mờ 40%) -->
              <path d="M55 114 C50 144, 53 176, 48 208
                       M67 122 C64 152, 69 184, 76 213
                       M84 140 C83 168, 88 192, 92 204
                       M101 146 C100 172, 103 195, 109 214
                       M122 146 C123 172, 127 195, 137 214
                       M142 140 C143 168, 144 192, 148 204
                       M156 122 C159 152, 155 184, 166 210
                       M166 114 C170 144, 167 176, 171 204"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
            `;

          // 11. HAI CHÙM XOĂN BỒNG (Ảnh 7 hàng 2 giữa): 2 chùm xoăn sóng chữ S bồng bềnh + 6 ngọn xoăn tơi
          case "hair-curly-twintails":
            return `
              <!-- Chùm xoăn bồng bên trái (uốn 2 tầng sóng chữ S mềm, 3 ngọn xoăn xòe) -->
              <path d="M54 92
                       C35 94, 24 110, 29 128
                       C33 140, 21 150, 23 166
                       C24 180, 18 190, 26 202
                       C35 202, 41 195, 44 187
                       C45 196, 51 203, 60 202
                       C58 193, 58 186, 61 179
                       C66 186, 72 187, 75 181
                       C68 172, 64 162, 65 148
                       C66 132, 58 118, 56 102 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M46 102 C34 114, 42 132, 34 152 C28 168, 30 184, 34 196
                       M52 114 C44 130, 52 148, 46 168 C44 180, 48 190, 55 198
                       M38 112 C28 124, 34 140, 27 158"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M37 116 C34 124, 35 132, 37 138 M32 164 C30 172, 31 180, 34 186"
                    stroke="${hairCol.hi}" stroke-width="2.1" stroke-linecap="round" opacity="0.50" fill="none"/>
              <!-- Nơ nhỏ buộc chùm trái -->
              <path d="M51 86 L41 80 L45 94 Z M53 89 L42 99 L52 98 Z" fill="#F2B9C5" stroke="${ink}" stroke-width="1.45" stroke-linejoin="round"/>

              <!-- Chùm xoăn bồng bên phải (uốn 2 tầng sóng chữ S mềm, 3 ngọn xoăn xòe) -->
              <path d="M166 92
                       C185 94, 196 110, 191 128
                       C187 140, 199 150, 197 166
                       C196 180, 202 190, 194 202
                       C185 202, 179 195, 176 187
                       C175 196, 169 203, 160 202
                       C162 193, 162 186, 159 179
                       C154 186, 148 187, 145 181
                       C152 172, 156 162, 155 148
                       C154 132, 162 118, 164 102 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M174 102 C186 114, 178 132, 186 152 C192 168, 190 184, 186 196
                       M168 114 C176 130, 168 148, 174 168 C176 180, 172 190, 165 198
                       M182 112 C192 124, 186 140, 193 158"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M183 116 C186 124, 185 132, 183 138 M188 164 C190 172, 189 180, 186 186"
                    stroke="${hairCol.hi}" stroke-width="2.1" stroke-linecap="round" opacity="0.50" fill="none"/>
              <path d="M169 86 L179 80 L175 94 Z M167 89 L178 99 L168 98 Z" fill="#F2B9C5" stroke="${ink}" stroke-width="1.45" stroke-linejoin="round"/>

              ${featheredNapeBase}
            `;

          // 12. TÓC TẾT VÒNG BỒNG BỀNH (Ảnh 6 hàng 3 trái): tết vòng vương miện + sóng bồng nhẹ chia 6 ngọn xòe
          case "hair-crown-braid":
            return `
              <path d="${topLeftDown}
                       C43.5 126.0, 36.5 140.0, 41.0 158.0
                       C44.0 170.5, 36.5 182.5, 40.5 193.5
                       C49.5 195.8, 58.2 190.5, 63.5 181.2
                       C65.5 191.5, 72.5 199.8, 83.2 201.5
                       C88.8 195.2, 91.8 187.8, 93.5 179.8
                       C98.2 190.5, 105.2 198.5, 113.5 199.8
                       C117.5 193.2, 119.5 186.2, 120.8 179.5
                       C125.8 190.2, 133.8 198.8, 144.2 200.5
                       C149.8 193.8, 152.5 186.2, 154.0 178.8
                       C160.2 189.2, 169.5 195.8, 179.5 193.2
                       C183.5 182.2, 176.2 170.2, 179.0 158.0
                       C183.5 140.0, 176.5 126.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M74 134 C88 148, 132 148, 146 134 L152 190 C128 198, 92 198, 68 190 Z"
                    fill="${hairCol.dark}" opacity="0.23"/>
              <!-- Nét tỉa lọn sóng mảnh bên trong (độ mờ 40%) -->
              <path d="M52 114 C44 134, 52 156, 46 186
                       M63 122 C58 146, 66 168, 76 195
                       M86 138 C85 160, 92 178, 105 195
                       M130 138 C131 160, 135 178, 141 196
                       M157 122 C162 146, 154 168, 166 190
                       M168 114 C176 134, 168 156, 174 186"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
            `;

          // 13. TÓC BÚI MỀM CỔ TRANG: 2 vòng búi cánh bướm yêu kiều + suối tóc sóng mềm 6 ngọn cong
          case "hair-butterfly-updo":
            return `
              <!-- Vòng búi cánh bướm cổ trang trái & phải -->
              <path d="M68 42 C56 20, 32 22, 27 42 C23 58, 35 76, 54 74 C60 66, 64 54, 68 42 Z"
                    fill="url(#${orbId})" stroke="${ink}" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M52 44 C46 37, 37 40, 36 49 C35 57, 42 63, 49 60 C52 55, 53 49, 52 44 Z"
                    fill="#FCF8F1" stroke="${ink}" stroke-width="1.5"/>
              <path d="M152 42 C164 20, 188 22, 193 42 C197 58, 185 76, 166 74 C160 66, 156 54, 152 42 Z"
                    fill="url(#${orbId})" stroke="${ink}" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M168 44 C174 37, 183 40, 184 49 C185 57, 178 63, 171 60 C168 55, 167 49, 168 44 Z"
                    fill="#FCF8F1" stroke="${ink}" stroke-width="1.5"/>
              <!-- Nét tỉa vòng búi (độ mờ 40%) -->
              <path d="M58 34 C46 27, 33 34, 31 48 C30 58, 37 68, 48 69 M162 34 C174 27, 187 34, 189 48 C190 58, 183 68, 172 69"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <!-- Dải tóc sóng cổ trang mềm rủ xuống chia 6 ngọn bay nhẹ -->
              <path d="${topLeftDown}
                       C44.5 130.0, 39.5 152.0, 44.0 176.0
                       C47.0 190.5, 42.5 201.5, 36.5 209.5
                       C47.2 209.2, 56.2 202.0, 62.0 190.5
                       C63.8 201.2, 70.5 210.5, 81.5 213.8
                       C87.2 206.0, 90.2 197.0, 91.8 187.5
                       C96.5 199.5, 103.2 209.0, 112.2 212.5
                       C116.5 205.0, 118.8 196.8, 120.2 188.0
                       C125.0 199.5, 132.2 209.2, 142.8 213.5
                       C148.5 205.8, 151.5 196.5, 153.2 187.0
                       C159.2 198.5, 168.0 207.8, 179.8 209.8
                       C174.2 201.2, 173.2 190.5, 176.5 176.5
                       C180.5 152.0, 175.5 130.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M54 114 C48 140, 53 168, 47 200 M66 124 C62 152, 68 180, 77 207 M94 144 C94 170, 99 190, 108 208 M126 144 C127 170, 131 190, 139 208 M154 124 C158 152, 153 180, 165 204 M166 114 C172 140, 167 168, 173 198"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
            `;

          // 14. TÓC SÓNG DÀI TIÊN CÁ (Ảnh 5 kéo dài lộng lẫy): 3.5 tầng sóng sâu bồng bềnh + 6 ngọn xoăn dài
          case "hair-mermaid-waves":
            return `
              <path d="${topLeftDown}
                       C41.5 124.0, 31.0 134.0, 33.5 149.0
                       C35.5 161.0, 44.5 165.0, 38.5 178.0
                       C33.5 188.5, 25.0 198.0, 30.8 212.5
                       C35.2 222.8, 46.8 226.5, 56.5 220.2
                       C53.8 213.2, 55.2 206.8, 60.2 202.0
                       C62.2 213.8, 70.2 224.8, 82.8 227.5
                       C88.8 220.2, 91.5 211.2, 93.0 202.0
                       C97.8 214.5, 105.0 224.2, 114.5 226.5
                       C118.8 219.0, 120.8 210.8, 122.0 202.2
                       C127.2 214.8, 136.2 224.5, 148.2 226.8
                       C153.8 219.2, 156.2 210.2, 157.5 201.5
                       C164.2 212.2, 173.8 222.5, 185.8 219.5
                       C195.2 213.5, 193.5 200.5, 186.8 190.0
                       C180.2 179.5, 186.5 167.5, 187.5 153.5
                       C188.5 137.5, 178.5 125.5, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Ngọn sóng phụ bay nhẹ hai bên hông -->
              <path d="M33.5 142.0 C22.0 152.0, 22.5 166.5, 35.2 171.5 C32.0 163.5, 33.0 155.0, 36.8 148.0 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M186.5 142.0 C198.0 152.0, 197.5 166.5, 184.8 171.5 C188.0 163.5, 187.0 155.0, 183.2 148.0 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M31.0 186.0 C19.5 198.0, 22.5 213.5, 36.5 216.5 C32.8 208.5, 33.2 199.5, 37.0 192.0 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M189.0 186.0 C200.5 198.0, 197.5 213.5, 183.5 216.5 C187.2 208.5, 186.8 199.5, 183.0 192.0 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M74 134 C88 150, 132 150, 146 134 L154 210 C128 220, 92 220, 66 210 Z"
                    fill="${hairCol.dark}" opacity="0.25"/>
              <!-- Đường nét tỉa lọn sóng sâu chạy dài xuống ngọn (độ mờ 40%) -->
              <path d="M50 116 C38 138, 54 158, 42 182 C34 198, 40 212, 52 218
                       M62 124 C52 148, 66 172, 58 196 C55 208, 66 218, 79 223
                       M79 140 C73 166, 86 188, 84 212
                       M99 148 C96 174, 105 198, 111 221
                       M122 148 C126 174, 132 198, 144 222
                       M142 140 C149 166, 143 188, 153 210
                       M158 124 C168 148, 154 172, 163 196 C167 208, 175 215, 183 216
                       M170 116 C182 138, 166 158, 178 182 C184 196, 180 208, 170 215"
                    stroke="${hairCol.dark}" stroke-width="1.4" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M43 152 C46 162, 48 170, 52 178 M177 152 C174 162, 172 170, 168 178 M42 198 C46 206, 51 212, 56 215 M178 198 C174 206, 169 212, 164 215"
                    stroke="${hairCol.hi}" stroke-width="2.4" stroke-linecap="round" opacity="0.48" fill="none"/>
            `;

          // 15. BÍM TÓC LỆCH CỔ TÍCH (Ảnh 6 hàng 2 trái): bên trái sóng mềm 3 ngọn + bên phải bím tóc dày tết bồng 3 ngọn xòe
          case "hair-rapunzel-braid":
            return `
              <!-- Nền tóc sóng mềm nghiêng lệch sang vai phải (bên trái xõa 3 ngọn mềm) -->
              <path d="${topLeftDown}
                       C44.5 126.0, 41.0 140.0, 45.5 154.0
                       C48.5 163.5, 55.5 168.5, 64.2 166.5
                       C61.5 161.0, 62.5 156.0, 66.8 153.2
                       C71.5 161.2, 79.5 165.8, 89.2 164.0
                       C94.0 158.5, 97.5 153.8, 100.8 150.2
                       C107.2 156.5, 114.5 158.2, 121.8 152.5
                       C130.5 158.2, 140.5 158.0, 149.2 152.0
                       C161.5 144.5, 171.0 130.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M54 116 C50 132, 53 148, 61 162 M65 126 C64 142, 71 154, 83 161 M92 138 C95 147, 102 153, 110 155"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <!-- Bím tóc dày cổ tích vắt lệch qua vai phải, đuôi xòe 3 ngọn cong mềm -->
              <g class="bm-rapunzel-braid">
                <path d="M167 110
                         C181 120, 183 136, 170 145
                         C182 153, 181 168, 166 176
                         C176 184, 173 196, 159 201
                         L145 198
                         C137 187, 140 175, 149 169
                         C139 160, 141 146, 152 139
                         C143 130, 146 116, 155 109 Z"
                      fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linejoin="round"/>
                <!-- Đuôi bím xòe 3 ngọn cong tự nhiên -->
                <path d="M159 199 C168 207, 171 218, 164 226 C160 219, 158 214, 156 209 C155 217, 151 224, 144 226 C146 218, 147 212, 148 207 C142 213, 136 215, 133 210 C139 206, 143 202, 146 197 Z"
                      fill="url(#${gId})" stroke="${ink}" stroke-width="1.85" stroke-linejoin="round"/>
                <!-- Hoa nhỏ & dây buộc pastel trên bím -->
                <rect x="145.5" y="195.5" width="16.5" height="5.4" rx="2.7" transform="rotate(10 153.5 198)" fill="#F3C4CE" stroke="${ink}" stroke-width="1.5"/>
                <circle cx="163" cy="144" r="3.4" fill="#FCE5A8" stroke="${ink}" stroke-width="1.1"/>
                <circle cx="155" cy="171" r="3.2" fill="#F6D0D8" stroke="${ink}" stroke-width="1.1"/>
                <!-- Đường nét tỉa từng múi tết (độ mờ 40%) -->
                <path d="M168 122 C161 129, 154 134, 149 139 M152 120 C160 128, 167 136, 171 143 M169 152 C161 159, 154 164, 149 169 M151 150 C160 158, 166 166, 169 173 M165 180 C158 186, 152 190, 147 194 M149 178 C156 185, 161 191, 162 196 M157 204 C161 211, 163 217, 163 222 M152 204 C150 211, 148 217, 146 222"
                      stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              </g>
            `;

          // 16. TÓC SÓNG MÂY TIÊN NỮ: sóng mây bồng bềnh bay bổng siêu dài + 6 ngọn bay nhẹ như mây
          case "hair-celestial-flow":
            return `
              <path d="${topLeftDown}
                       C40.0 124.0, 27.5 134.5, 30.5 151.0
                       C33.0 164.0, 42.5 168.5, 34.5 182.5
                       C27.5 194.5, 19.5 205.5, 27.5 220.0
                       C34.2 228.5, 47.5 229.0, 57.2 221.2
                       C54.5 214.0, 56.2 207.2, 61.5 202.2
                       C63.8 214.5, 72.2 226.5, 85.2 229.0
                       C91.2 221.2, 94.0 212.0, 95.5 202.5
                       C100.2 215.5, 107.8 225.8, 117.5 227.8
                       C121.8 220.2, 123.8 211.5, 125.0 202.8
                       C130.2 215.8, 139.2 226.0, 151.5 228.0
                       C157.0 220.0, 159.5 211.0, 160.8 202.0
                       C167.5 213.2, 177.2 224.2, 189.8 220.5
                       C199.5 213.5, 195.8 198.5, 188.0 187.5
                       C180.5 176.8, 188.5 164.5, 190.0 150.0
                       C191.5 134.5, 180.0 124.5, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Ngọn mây bay mềm hai bên mép tạo cảm giác thần tiên không trọng lực -->
              <path d="M31.0 144.0 C18.0 153.5, 18.5 169.0, 32.5 174.5 C28.8 165.8, 30.2 156.8, 34.5 149.8 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M189.0 144.0 C202.0 153.5, 201.5 169.0, 187.5 174.5 C191.2 165.8, 189.8 156.8, 185.5 149.8 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M26.5 192.0 C14.5 204.5, 18.5 220.0, 34.2 222.5 C29.8 214.0, 30.2 204.8, 34.5 197.5 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M193.5 192.0 C205.5 204.5, 201.5 220.0, 185.8 222.5 C190.2 214.0, 189.8 204.8, 185.5 197.5 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M74 134 C88 150, 132 150, 146 134 L154 212 C128 222, 92 222, 66 212 Z"
                    fill="${hairCol.dark}" opacity="0.24"/>
              <!-- Đường nét tỉa lọn sóng mây bay bổng bên trong (độ mờ 40%) -->
              <path d="M48 116 C35 138, 52 160, 39 185 C30 202, 36 215, 51 220
                       M61 124 C50 150, 65 174, 57 198 C54 210, 66 220, 81 225
                       M80 140 C74 166, 87 190, 85 215
                       M100 148 C97 175, 106 200, 113 223
                       M123 148 C127 175, 134 200, 146 224
                       M143 140 C150 166, 144 190, 155 212
                       M159 124 C170 150, 155 174, 164 198 C168 210, 176 217, 185 218
                       M172 116 C185 138, 168 160, 181 185 C188 200, 182 212, 172 217"
                    stroke="${hairCol.dark}" stroke-width="1.4" stroke-linecap="round" opacity="0.40" fill="none"/>
              <!-- Đốm sao mây lấp lánh nhẹ trên sóng tóc -->
              <path d="M40 154 C43 164, 46 172, 50 180 M180 154 C177 164, 174 172, 170 180"
                    stroke="${hairCol.hi}" stroke-width="2.5" stroke-linecap="round" opacity="0.52" fill="none"/>
              <path d="M37 196 L39 200 L43 201 L39 202 L37 206 L35 202 L31 201 L35 200 Z M182 178 L184 181.5 L187.5 182.5 L184 183.5 L182 187 L180 183.5 L176.5 182.5 L180 181.5 Z"
                    fill="#FFFDF9" opacity="0.72"/>
            `;

          // 17. TÓC WOLF CUT TỈA BAY: tầng trên bồng tròn tỉa vểnh nhẹ quanh má, tầng dưới thon nhẹ chia 6 ngọn bay tự nhiên
          case "hair-wolf-cut":
            return `
              <path d="${topLeftDown}
                       C42.0 122.0, 34.5 132.5, 39.2 145.5
                       C42.5 153.5, 50.5 157.0, 57.2 154.2
                       C52.5 166.5, 48.0 180.5, 43.2 192.5
                       C52.5 191.5, 60.5 184.5, 65.5 174.0
                       C65.2 184.5, 70.5 194.2, 80.5 198.2
                       C86.2 191.2, 89.2 182.8, 91.2 173.8
                       C95.8 184.8, 102.5 193.5, 111.5 196.2
                       C115.8 189.2, 118.2 181.5, 119.5 173.5
                       C124.5 184.5, 131.8 193.2, 141.5 197.5
                       C147.2 190.0, 150.2 181.5, 152.0 172.5
                       C157.5 183.5, 165.5 191.2, 176.8 192.5
                       C171.5 181.0, 167.2 167.0, 162.8 154.2
                       C169.5 157.0, 177.5 153.5, 180.8 145.5
                       C185.5 132.5, 178.0 122.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Hai ngọn tỉa tầng trên vểnh bay nhẹ ngang cằm -->
              <path d="M40.5 132.0 C30.5 138.5, 29.8 149.8, 39.8 154.5 C37.2 147.8, 38.2 141.0, 42.2 135.8 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M179.5 132.0 C189.5 138.5, 190.2 149.8, 180.2 154.5 C182.8 147.8, 181.8 141.0, 177.8 135.8 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.7" stroke-linejoin="round"/>
              <!-- Nét tỉa lọn mảnh chuyển tầng wolf-cut mềm mại (độ mờ 40%) -->
              <path d="M53 114 C46 128, 48 142, 56 152
                       M62 126 C57 148, 56 170, 50 187
                       M73 142 C71 162, 74 178, 79 193
                       M97 146 C96 165, 100 180, 108 193
                       M124 146 C126 165, 130 180, 139 193
                       M148 142 C150 162, 152 178, 160 188
                       M167 114 C174 128, 172 142, 164 152"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M46 124 C42 134, 44 144, 50 150 M174 124 C178 134, 176 144, 170 150"
                    stroke="${hairCol.hi}" stroke-width="2.0" stroke-linecap="round" opacity="0.50" fill="none"/>
            `;

          // 18. TÓC PIXIE TỈA MỀM ÔM GÁY: gọn nhẹ thanh thoát, đuôi gáy tỉa lông vũ siêu mềm không bị cứng
          case "hair-pixie-soft":
            return `
              <path d="${topLeftDown}
                       C47.5 120.0, 51.0 130.5, 58.2 137.5
                       C57.0 141.5, 61.5 144.2, 67.5 141.2
                       C73.2 144.8, 81.2 145.5, 88.2 141.8
                       C94.5 145.2, 102.8 145.8, 110.0 142.8
                       C117.2 145.8, 125.5 145.2, 131.8 141.8
                       C138.8 145.5, 146.8 144.8, 152.5 141.2
                       C158.5 144.2, 163.0 141.5, 161.8 137.5
                       C169.0 130.5, 172.5 120.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Ngọn tóc tơ nhỏ vểnh mềm sau tai -->
              <path d="M51 118 C45 124, 46 132, 54 135 C52 130, 52 125, 54 120 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.55" stroke-linejoin="round"/>
              <path d="M169 118 C175 124, 174 132, 166 135 C168 130, 168 125, 166 120 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.55" stroke-linejoin="round"/>
              <path d="M58 112 C58 122, 61 131, 66 138 M162 112 C162 122, 159 131, 154 138"
                    stroke="${hairCol.dark}" stroke-width="1.25" stroke-linecap="round" opacity="0.38" fill="none"/>
            `;

          // 19. TÓC BÚI THẤP ĐÔI DỊU DÀNG: 2 búi lơi mềm sau gáy + dây nơ kem nhỏ + lọn tóc xoăn thả rũ duyên dáng
          case "hair-low-twin-buns":
            return `
              <!-- Búi thấp trái mềm phồng đa múi + lọn tóc xoăn lơi rũ xuống -->
              <path d="M58 118 C44 112, 26 118, 25 134 C24 148, 38 156, 52 152 C60 149, 66 141, 65 130 Z"
                    fill="url(#${orbId})" stroke="${ink}" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M35 128 C41 122, 52 124, 52 134 C52 142, 42 146, 35 141 M43 118 C50 120, 56 127, 56 137"
                    stroke="${hairCol.dark}" stroke-width="1.3" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M33 127 C38 120, 46 119, 51 123" stroke="${hairCol.hi}" stroke-width="2.0" stroke-linecap="round" opacity="0.56" fill="none"/>
              <path d="M40 151 C32 162, 34 176, 44 185 C42 177, 44 170, 48 164 C50 172, 54 178, 61 178 C57 171, 56 162, 54 151 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>
              <!-- Nơ mảnh kem hồng ôm nhẹ chân búi trái -->
              <path d="M55 121 C49 116, 46 122, 51 126 L46 135 M55 121 C59 117, 62 122, 58 126"
                    fill="#F4CFD7" stroke="${ink}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>

              <!-- Búi thấp phải mềm phồng đa múi + lọn tóc xoăn lơi rũ xuống -->
              <path d="M162 118 C176 112, 194 118, 195 134 C196 148, 182 156, 168 152 C160 149, 154 141, 155 130 Z"
                    fill="url(#${orbId})" stroke="${ink}" stroke-width="2.15" stroke-linejoin="round"/>
              <path d="M185 128 C179 122, 168 124, 168 134 C168 142, 178 146, 185 141 M177 118 C170 120, 164 127, 164 137"
                    stroke="${hairCol.dark}" stroke-width="1.3" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M187 127 C182 120, 174 119, 169 123" stroke="${hairCol.hi}" stroke-width="2.0" stroke-linecap="round" opacity="0.56" fill="none"/>
              <path d="M180 151 C188 162, 186 176, 176 185 C178 177, 176 170, 172 164 C170 172, 166 178, 159 178 C163 171, 164 162, 166 151 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>
              <path d="M165 121 C171 116, 174 122, 169 126 L174 135 M165 121 C161 117, 158 122, 162 126"
                    fill="#F4CFD7" stroke="${ink}" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/>

              ${featheredNapeBase}
            `;

          // 20. TÓC TẾT BONG BÓNG ĐÔI (Y2K): 2 chùm bong bóng uốn cong ra ngoài nhịp nhàng + dây chun pastel + đuôi xòe tơi
          case "hair-bubble-braids":
            return `
              ${featheredNapeBase}
              <!-- Chùm bong bóng trái: 3 bầu phồng mềm uốn cong S-curve tự nhiên + đuôi tơi 3 ngọn -->
              <g class="bm-bubble-left">
                <path d="M55 106 C38 110, 32 127, 45 139 C54 142, 65 137, 67 126 C68 116, 63 108, 55 106 Z"
                      fill="url(#${orbId})" stroke="${ink}" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M47 139 C32 146, 29 162, 42 171 C51 174, 61 169, 63 159 C64 149, 58 142, 47 139 Z"
                      fill="url(#${orbId})" stroke="${ink}" stroke-width="2.05" stroke-linejoin="round"/>
                <path d="M44 171 C33 177, 32 189, 43 196 C51 198, 58 194, 59 186 C60 179, 54 173, 44 171 Z"
                      fill="url(#${orbId})" stroke="${ink}" stroke-width="2.0" stroke-linejoin="round"/>
                <!-- Đuôi tơi xòe 3 ngọn bay nhẹ -->
                <path d="M43 195 C35 201, 34 211, 41 216 C44 210, 46 206, 48 202 C49 209, 53 214, 59 214 C57 207, 56 202, 55 196 Z"
                      fill="url(#${gId})" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>
                <!-- Nét gom sợi vào nút buộc (tạo cảm giác tóc mềm thật, không cứng như bóng nhựa) -->
                <path d="M50 112 C45 120, 46 130, 51 136 M59 113 C61 121, 59 130, 55 136 M46 144 C41 152, 42 162, 47 168 M55 145 C57 153, 55 162, 51 168 M45 176 C42 182, 43 188, 47 193"
                      stroke="${hairCol.dark}" stroke-width="1.25" stroke-linecap="round" opacity="0.40" fill="none"/>
                <path d="M42 119 C40 124, 41 129, 44 132 M39 152 C38 157, 39 161, 42 164"
                      stroke="${hairCol.hi}" stroke-width="1.9" stroke-linecap="round" opacity="0.54" fill="none"/>
                <!-- Dây chun pastel nhỏ -->
                <rect x="45.5" y="136.5" width="14.5" height="4.8" rx="2.4" transform="rotate(8 52.5 139)" fill="#F7DC96" stroke="${ink}" stroke-width="1.4"/>
                <rect x="42.5" y="168.5" width="13.5" height="4.6" rx="2.3" transform="rotate(6 49.2 171)" fill="#F3C1CD" stroke="${ink}" stroke-width="1.4"/>
                <rect x="42.0" y="193.2" width="12.2" height="4.4" rx="2.2" transform="rotate(4 48.0 195.4)" fill="#C6DFC0" stroke="${ink}" stroke-width="1.35"/>
              </g>

              <!-- Chùm bong bóng phải đối xứng mềm -->
              <g class="bm-bubble-right">
                <path d="M165 106 C182 110, 188 127, 175 139 C166 142, 155 137, 153 126 C152 116, 157 108, 165 106 Z"
                      fill="url(#${orbId})" stroke="${ink}" stroke-width="2.1" stroke-linejoin="round"/>
                <path d="M173 139 C188 146, 191 162, 178 171 C169 174, 159 169, 157 159 C156 149, 162 142, 173 139 Z"
                      fill="url(#${orbId})" stroke="${ink}" stroke-width="2.05" stroke-linejoin="round"/>
                <path d="M176 171 C187 177, 188 189, 177 196 C169 198, 162 194, 161 186 C160 179, 166 173, 176 171 Z"
                      fill="url(#${orbId})" stroke="${ink}" stroke-width="2.0" stroke-linejoin="round"/>
                <path d="M177 195 C185 201, 186 211, 179 216 C176 210, 174 206, 172 202 C171 209, 167 214, 161 214 C163 207, 164 202, 165 196 Z"
                      fill="url(#${gId})" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>
                <path d="M170 112 C175 120, 174 130, 169 136 M161 113 C159 121, 161 130, 165 136 M174 144 C179 152, 178 162, 173 168 M165 145 C163 153, 165 162, 169 168 M175 176 C178 182, 177 188, 173 193"
                      stroke="${hairCol.dark}" stroke-width="1.25" stroke-linecap="round" opacity="0.40" fill="none"/>
                <path d="M178 119 C180 124, 179 129, 176 132 M181 152 C182 157, 181 161, 178 164"
                      stroke="${hairCol.hi}" stroke-width="1.9" stroke-linecap="round" opacity="0.54" fill="none"/>
                <rect x="160.0" y="136.5" width="14.5" height="4.8" rx="2.4" transform="rotate(-8 167.5 139)" fill="#F7DC96" stroke="${ink}" stroke-width="1.4"/>
                <rect x="164.0" y="168.5" width="13.5" height="4.6" rx="2.3" transform="rotate(-6 170.8 171)" fill="#F3C1CD" stroke="${ink}" stroke-width="1.4"/>
                <rect x="165.8" y="193.2" width="12.2" height="4.4" rx="2.2" transform="rotate(-4 172.0 195.4)" fill="#C6DFC0" stroke="${ink}" stroke-width="1.35"/>
              </g>
            `;

          // 21. TÓC BÚI NỬA CỦ TỎI MỀM: phần dưới xõa sóng S mềm mại ngang lưng chia 6 ngọn cong tự nhiên
          case "hair-half-bun":
            return `
              <path d="${topLeftDown}
                       C44.2 127.0, 38.5 144.0, 42.8 164.0
                       C45.8 177.5, 42.0 189.0, 37.8 196.2
                       C48.2 197.0, 56.8 190.8, 62.5 180.5
                       C63.8 191.2, 70.5 200.2, 81.2 202.2
                       C86.8 195.8, 89.8 187.8, 91.5 179.5
                       C96.2 190.8, 103.0 198.8, 111.8 200.5
                       C116.0 193.8, 118.2 186.8, 119.5 179.5
                       C124.5 190.8, 132.5 199.5, 143.2 201.8
                       C149.0 194.8, 152.0 186.8, 153.5 178.5
                       C159.8 189.5, 168.8 196.8, 180.0 195.5
                       C175.0 187.8, 174.2 177.0, 177.8 163.5
                       C182.0 143.5, 175.8 127.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M54 114 C47 136, 53 162, 47 189
                       M65 124 C61 148, 68 172, 77 196
                       M88 140 C87 162, 94 180, 105 196
                       M130 140 C131 162, 135 180, 140 196
                       M155 124 C159 148, 153 172, 165 192
                       M166 114 C173 136, 167 162, 172 185"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M47 148 C46 160, 49 170, 54 179 M173 148 C174 160, 171 170, 166 179"
                    stroke="${hairCol.hi}" stroke-width="2.0" stroke-linecap="round" opacity="0.46" fill="none"/>
            `;

          // 22. TÓC BÚI THẤP PHÁP LƠI: búi xoắn lơi sau gáy + trâm vàng ngọc trai + 2 lọn tơ xoăn rũ mềm hai bên cổ
          case "hair-french-chignon":
            return `
              <!-- Búi thấp Pháp lơi bồng mềm sau gáy lộ duyên dáng hai bên cổ -->
              <path d="M58 128 C45 137, 45 157, 60 165 C76 172, 102 172, 122 170 C143 169, 165 164, 173 151 C179 138, 169 126, 155 124 Z"
                    fill="url(#${orbId})" stroke="${ink}" stroke-width="2.15" stroke-linejoin="round"/>
              <!-- Nét xoắn lơi của búi Pháp -->
              <path d="M62 146 C78 161, 114 164, 146 156 C158 153, 165 147, 166 140 M78 150 C95 159, 120 159, 140 150"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.42" fill="none"/>
              <!-- Chiếc trâm ngọc trai vàng mảnh xiên thanh lịch qua búi -->
              <line x1="156" y1="147" x2="184" y2="127" stroke="#DFBA60" stroke-width="2.4" stroke-linecap="round"/>
              <circle cx="177.5" cy="131.5" r="2.1" fill="#F6DF98" stroke="${ink}" stroke-width="0.95"/>
              <circle cx="184.5" cy="126.5" r="3.8" fill="#FFFDF9" stroke="${ink}" stroke-width="1.25"/>
              <!-- Hai lọn tóc xoăn lơi lãng mạn rũ mềm xuống vai -->
              <path d="M55 128 C44 140, 44 157, 54 168 C51 174, 54 180, 61 180 C56 174, 57 166, 61 159 C56 151, 56 140, 61 132 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              <path d="M165 128 C176 140, 176 157, 166 168 C169 174, 166 180, 159 180 C164 174, 163 166, 159 159 C164 151, 164 140, 159 132 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.75" stroke-linejoin="round"/>
              ${featheredNapeBase}
            `;

          // 23. TÓC BUỘC THẤP LỆCH VAI MỀM: gom mượt sang trái + đuôi sóng lớn bồng bềnh buông qua vai kèm nơ lụa hồng đất
          case "hair-low-side-ponytail":
            return `
              <!-- Nền tóc gom mềm lệch sang trái sau gáy -->
              <path d="${topLeftDown}
                       C46.0 126.0, 49.0 140.0, 59.0 149.0
                       C72.0 156.5, 92.0 157.0, 112.0 154.0
                       C130.0 154.5, 146.5 151.0, 158.0 143.0
                       C167.5 135.5, 172.5 123.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Đuôi buộc thấp lệch vai trái sóng bồng mượt mà, chia 4 ngọn cong duyên dáng -->
              <path d="M58 130
                       C38 136, 24 154, 28 174
                       C30 186, 20 198, 26 211
                       C34 218, 45 218, 52 211
                       C50 205, 51 199, 55 194
                       C56 205, 62 215, 72 217
                       C76 209, 76 200, 74 192
                       C81 197, 88 197, 92 190
                       C84 182, 80 170, 80 156
                       C80 144, 72 134, 58 130 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Nét tỉa lọn sóng S uyển chuyển chạy dọc đuôi lệch vai (độ mờ 40%) -->
              <path d="M52 139 C38 152, 46 172, 36 194 C33 202, 37 210, 44 213
                       M62 142 C50 158, 60 178, 57 200 C57 207, 62 212, 68 214
                       M70 146 C66 164, 72 178, 82 190
                       M155 120 C145 134, 128 144, 106 148"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M36 156 C33 166, 35 176, 39 184 M33 196 C34 203, 38 208, 43 211"
                    stroke="${hairCol.hi}" stroke-width="2.1" stroke-linecap="round" opacity="0.50" fill="none"/>
              <!-- Nơ lụa hồng đất mềm thắt nơi nút buộc thấp -->
              <path d="M55 132 C45 125, 38 131, 45 138 C40 144, 46 149, 54 141 Z" fill="#E6AAB6" stroke="${ink}" stroke-width="1.45" stroke-linejoin="round"/>
              <path d="M54 139 C47 151, 43 162, 41 171 M57 139 C54 152, 54 162, 56 170" stroke="#DF9CA8" stroke-width="2.4" stroke-linecap="round" fill="none"/>
              <circle cx="56.5" cy="136.5" r="4.0" fill="#F2C2CC" stroke="${ink}" stroke-width="1.45"/>
            `;

          // 24. TÓC XOĂN XÙ MÌ BỒNG BỀNH (Hippie Curls): mây lọn xoăn mềm bồng bềnh tự nhiên như kẹo bông
          case "hair-fluffy-curls":
            return `
              <path d="${topLeftDown}
                       C39.5 117.0, 29.0 124.0, 32.5 137.0
                       C24.5 144.0, 23.0 158.0, 33.5 166.0
                       C24.5 174.5, 25.0 189.5, 37.5 196.5
                       C39.5 207.0, 52.5 211.5, 62.5 204.0
                       C68.5 213.5, 83.5 215.5, 93.0 206.5
                       C100.5 215.0, 114.5 215.5, 122.0 206.5
                       C131.5 215.5, 146.5 214.0, 153.5 204.5
                       C163.5 211.5, 177.5 207.5, 181.5 196.5
                       C194.5 189.5, 195.5 174.5, 186.5 166.0
                       C197.0 158.0, 195.5 144.0, 187.5 137.0
                       C191.0 124.0, 180.5 117.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Lọn xoăn nhỏ bay tơi bên mép -->
              <path d="M30 150 C19 156, 20 169, 31 172 M190 150 C201 156, 200 169, 189 172 M34 188 C26 196, 30 207, 40 207 M186 188 C194 196, 190 207, 180 207"
                    fill="none" stroke="${ink}" stroke-width="1.7" stroke-linecap="round"/>
              <!-- Nét xoăn lò xo mảnh sống động bên trong mảng tóc (độ mờ 40%) -->
              <path d="M46 120 C36 128, 49 138, 39 148 C30 156, 44 166, 35 177 C29 185, 41 196, 51 200
                       M59 130 C50 140, 62 152, 53 164 C46 174, 59 186, 56 198 C56 204, 66 208, 76 209
                       M80 148 C74 159, 86 170, 80 183 C76 192, 86 202, 96 207
                       M108 152 C102 164, 114 176, 108 190 C105 198, 113 206, 120 207
                       M138 148 C144 159, 132 170, 138 183 C142 192, 136 202, 145 207
                       M161 130 C170 140, 158 152, 167 164 C174 174, 161 186, 164 198 C164 204, 156 208, 148 209
                       M174 120 C184 128, 171 138, 181 148 C190 156, 176 166, 185 177 C191 185, 179 196, 169 200"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <path d="M39 138 C36 144, 38 150, 42 154 M181 138 C184 144, 182 150, 178 154 M40 179 C39 185, 43 191, 48 194 M180 179 C181 185, 177 191, 172 194"
                    stroke="${hairCol.hi}" stroke-width="2.1" stroke-linecap="round" opacity="0.48" fill="none"/>
            `;

          // 25. TÓC SỨA TẦNG MỀM (JELLYFISH CUT): tầng dưới thanh mảnh như dải lụa trôi nhẹ, kết hợp tầng bob tròn phía trước
          case "hair-jellyfish-cut":
            return `
              <!-- Dải tóc tầng dưới thanh thoát uốn lượn nhẹ nhàng như xúc tu sứa mềm -->
              <path d="M58 128
                       C52 152, 48 178, 52 204
                       C53 212, 50 218, 46 223
                       C56 222, 64 214, 68 202
                       C70 212, 76 220, 86 223
                       C92 215, 95 205, 96 195
                       C100 207, 106 216, 114 219
                       C118 211, 120 203, 122 195
                       C126 207, 133 217, 143 221
                       C149 213, 152 203, 154 194
                       C159 207, 166 218, 176 221
                       C171 212, 169 202, 171 190
                       C174 168, 170 146, 162 128 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Sợi lụa mảnh bay nhẹ hai bên -->
              <path d="M51 168 C42 180, 41 195, 47 206 C47 196, 49 186, 53 177 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M169 168 C178 180, 179 195, 173 206 C173 196, 171 186, 167 177 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M62 146 C58 172, 61 196, 56 216
                       M75 152 C74 176, 78 198, 83 218
                       M104 156 C103 178, 107 198, 112 215
                       M134 156 C135 178, 138 198, 141 216
                       M158 146 C162 172, 160 196, 168 214"
                    stroke="${hairCol.dark}" stroke-width="1.3" stroke-linecap="round" opacity="0.40" fill="none"/>
              <!-- Tầng mũ bob tròn mềm phía sau ôm gọn trên vai -->
              <path d="${topLeftDown}
                       C45.0 124.0, 50.0 140.0, 65.5 145.0
                       C79.0 149.2, 141.0 149.2, 154.5 145.0
                       C170.0 140.0, 175.0 124.0, 172.4 110.0
                       ${topRightUp}"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            `;

          // 26. TÓC HAI CHÙM TẾT LỌN HOA: 2 chùm sóng dài bồng bềnh + bím tết mảnh đan xen bên trong + hạt ngọc hoa nhỏ
          case "hair-ribbon-braid-twins":
            return `
              <!-- Chùm sóng bồng trái dài mềm mại 4 ngọn -->
              <path d="M56 82
                       C34 90, 22 114, 28 138
                       C32 152, 20 168, 26 188
                       C29 200, 26 212, 35 220
                       C44 218, 49 210, 52 200
                       C54 210, 61 219, 71 219
                       C71 209, 71 200, 69 192
                       C75 198, 81 198, 84 191
                       C76 180, 72 164, 72 146
                       C72 124, 65 102, 56 82 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Bím tết mảnh chạy duyên dáng dọc bên trong chùm trái -->
              <path d="M58 106 C51 114, 52 124, 59 129 C52 136, 53 146, 60 151 C53 158, 54 168, 61 174 C56 181, 58 189, 63 194"
                    fill="none" stroke="${ink}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M46 102 C35 120, 44 142, 35 168 C31 184, 34 202, 40 214
                       M60 116 C64 134, 62 156, 66 180"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <circle cx="56" cy="128" r="2.8" fill="#FFFDF9" stroke="${ink}" stroke-width="1.05"/>
              <circle cx="57" cy="151" r="2.6" fill="#F8D7E0" stroke="${ink}" stroke-width="1.0"/>
              <circle cx="58" cy="174" r="2.5" fill="#FCE5A8" stroke="${ink}" stroke-width="1.0"/>

              <!-- Chùm sóng bồng phải dài mềm mại 4 ngọn -->
              <path d="M164 82
                       C186 90, 198 114, 192 138
                       C188 152, 200 168, 194 188
                       C191 200, 194 212, 185 220
                       C176 218, 171 210, 168 200
                       C166 210, 159 219, 149 219
                       C149 209, 149 200, 151 192
                       C145 198, 139 198, 136 191
                       C144 180, 148 164, 148 146
                       C148 124, 155 102, 164 82 Z"
                    fill="url(#${gId})" stroke="${ink}" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M162 106 C169 114, 168 124, 161 129 C168 136, 167 146, 160 151 C167 158, 166 168, 159 174 C164 181, 162 189, 157 194"
                    fill="none" stroke="${ink}" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M174 102 C185 120, 176 142, 185 168 C189 184, 186 202, 180 214
                       M160 116 C156 134, 158 156, 154 180"
                    stroke="${hairCol.dark}" stroke-width="1.35" stroke-linecap="round" opacity="0.40" fill="none"/>
              <circle cx="164" cy="128" r="2.8" fill="#FFFDF9" stroke="${ink}" stroke-width="1.05"/>
              <circle cx="163" cy="151" r="2.6" fill="#F8D7E0" stroke="${ink}" stroke-width="1.0"/>
              <circle cx="162" cy="174" r="2.5" fill="#FCE5A8" stroke="${ink}" stroke-width="1.0"/>

              <!-- Nơ ruy băng mỏng màu oải hương thắt duyên dáng hai chùm -->
              <path d="M52 82 C40 72, 32 80, 41 89 C45 91, 50 88, 53 84 Z M44 89 C39 95, 36 101, 35 107 M48 89 C46 95, 45 100, 46 104"
                    fill="#DFD4F0" stroke="${ink}" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M168 82 C180 72, 188 80, 179 89 C175 91, 170 88, 167 84 Z M176 89 C181 95, 184 101, 185 107 M172 89 C174 95, 175 100, 174 104"
                    fill="#DFD4F0" stroke="${ink}" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"/>
              <circle cx="51" cy="84" r="2.6" fill="#EDE4FA" stroke="${ink}" stroke-width="1.1"/>
              <circle cx="169" cy="84" r="2.6" fill="#EDE4FA" stroke="${ink}" stroke-width="1.1"/>
              ${featheredNapeBase}
            `;

          default:
            return featheredNapeBase;
        }
      },

      // =========================================================================
      // BỘ TÔ MÀU 3D & ÁNH SÁNG ANIME CHO TOÀN BỘ 16 KIỂU TÓC (PROMPT 4)
      // - Chuyển sắc Gradient: đậm ở chân tóc/đỉnh đầu -> sáng dần thân tóc -> hơi ửng nhạt đuôi tóc
      // - Ambient Occlusion: lớp bóng tối mềm ở phần tóc sau cổ / sau gáy (dưới cằm) tách lớp trước & sau
      // - Anime Hair Highlight: dải sáng trắng kem (độ mờ 35%) ziczac mềm + đốm sáng nhỏ trên trán,
      //   tự động đổi tông sáng hài hòa theo màu tóc người dùng chọn
      // =========================================================================
      mixHairHex(hexA, hexB, t) {
        const parse = (hex) => {
          const clean = String(hex || "#7A5440").replace("#", "").trim();
          const full = clean.length === 3
            ? clean.split("").map((c) => c + c).join("")
            : clean.padEnd(6, "0").slice(0, 6);
          const n = parseInt(full, 16);
          return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
        };
        const [r1, g1, b1] = parse(hexA);
        const [r2, g2, b2] = parse(hexB);
        const k = Math.max(0, Math.min(1, Number(t) || 0));
        const toHex = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0");
        return `#${toHex(r1 + (r2 - r1) * k)}${toHex(g1 + (g2 - g1) * k)}${toHex(b1 + (b2 - b1) * k)}`;
      },

      computeHairShading(hairCol) {
        const main = (hairCol && hairCol.main) || "#7A5440";
        const dark = (hairCol && hairCol.dark) || "#5C3D2D";
        const hi   = (hairCol && hairCol.hi)   || "#A47A63";
        const brightTip = this.mixHairHex(main, hi, 0.85);
        return {
          rootColor:     this.mixHairHex(dark, main, 0.24),       // Đậm giàu chiều sâu ở chân tóc / đỉnh đầu
          midColor:      main,                                    // Tông màu gốc dịu ở thân trên
          bodyGlow:      this.mixHairHex(main, hi, 0.48),         // Sáng dần mượt mà ở thân tóc
          tipBlush:      this.mixHairHex(brightTip, "#FFF0E6", 0.28), // Hơi ửng nhạt mềm ở đuôi tóc (ảnh 5)
          aoShadow:      this.mixHairHex(dark, "#2C1A14", 0.44),  // Bóng tối mềm Ambient Occlusion sau cổ/gáy
          highlightCream:this.mixHairHex("#FFFDF5", hi, 0.26),    // Trắng kem pha nhẹ tông sáng theo màu tóc
          highlightSpec: this.mixHairHex("#FFFFFF", hi, 0.14),    // Ánh phản xạ mảnh trắng kem trong suốt
          rimGlow:       this.mixHairHex("#FFF9F0", hi, 0.42)     // Viền sáng lụa trên vòm đỉnh đầu
        };
      },

      // Lớp bóng đổ tách lớp Ambient Occlusion mềm ở phần tóc sau cổ / sau gáy (dưới cằm)
      renderHairBackAO(hairId, aoId, shade) {
        const napeShortIds = new Set([
          "hair-double-buns", "hair-twin-braids", "hair-ponytail",
          "hair-high-bun", "hair-curly-twintails",
          "hair-pixie-soft", "hair-low-twin-buns", "hair-bubble-braids",
          "hair-french-chignon", "hair-ribbon-braid-twins"
        ]);
        const mediumIds = new Set([
          "hair-bob", "hair-side-tail", "hair-rapunzel-braid", "hair-low-side-ponytail"
        ]);

        if (napeShortIds.has(hairId)) {
          return `
            <g class="bm-hair-ao">
              <path d="M62 126 C78 139, 142 139, 158 126 C158 139, 152 148, 142 151 C124 154, 96 154, 78 151 C68 148, 62 139, 62 126 Z"
                    fill="url(#${aoId})"/>
              <ellipse cx="110" cy="143" rx="34" ry="11" fill="${shade.aoShadow}" opacity="0.30"/>
            </g>
          `;
        }

        if (mediumIds.has(hairId)) {
          return `
            <g class="bm-hair-ao">
              <path d="M58 124 C74 139, 146 139, 162 124 C162 142, 155 154, 143 159 C124 162, 96 162, 77 159 C65 154, 58 142, 58 124 Z"
                    fill="url(#${aoId})"/>
              <path d="M74 135 C88 147, 132 147, 146 135 C144 148, 134 156, 110 157 C86 156, 76 148, 74 135 Z"
                    fill="${shade.aoShadow}" opacity="0.32"/>
            </g>
          `;
        }

        // Các kiểu tóc dài / xoăn sóng / nửa buộc / cổ trang / tiên cá / tiên nữ:
        // Bóng đổ mềm lan tự nhiên dưới cằm và phía sau cổ -> tách bật hoàn toàn tóc trước khỏi tóc sau!
        return `
          <g class="bm-hair-ao">
            <path d="M56 122 C74 139, 146 139, 164 122 C166 150, 158 176, 146 188 C126 196, 94 196, 74 188 C62 176, 54 150, 56 122 Z"
                  fill="url(#${aoId})"/>
            <path d="M72 134 C86 148, 134 148, 148 134 C149 156, 140 171, 110 173 C80 171, 71 156, 72 134 Z"
                  fill="${shade.aoShadow}" opacity="0.34"/>
          </g>
        `;
      },

      // Vệt sáng bóng tóc Anime (Anime Hair Highlight):
      // Dải ánh sáng trắng kem (opacity="0.35") uốn lượn ziczac mềm + các đốm sáng nhỏ vắt ngang phần tóc mái phía trên trán,
      // tự động đổi tông sáng hài hòa theo màu tóc người dùng chọn + viền sáng 3D đỉnh đầu (bước cuối ảnh 5)
      renderAnimeHairHighlight(variant, uid, shade, hairId) {
        const hiBandId = `bmHairAnimeHi_${uid}`;
        const hiSpotId = `bmHairSpotHi_${uid}`;

        // Ánh sáng viền đỉnh đầu nhẹ nhàng tạo khối tròn 3D (như bước tô cuối ở ảnh 5)
        const crownRim = `
          <path d="M64 46 C76 29, 96 25, 108 27.5 M156 46 C144 29, 124 25, 112 27.5"
                stroke="${shade.rimGlow}" stroke-width="2.6" stroke-linecap="round" opacity="0.24" fill="none"/>
        `;

        // 0. Các kiểu mái rẽ ngôi / sóng liền khối: MỘT dải sáng cong mềm ôm theo vòm đầu (không còn dải ziczac dán ngang trán)
        if (variant === "curtain" || variant === "silky-layered" || variant === "sweet-parted" ||
            variant === "crown-braid-soft" || variant === "fluffy" || variant === "mermaid-wave" ||
            variant === "fairytale-sweep" || variant === "celestial-cloud" || variant === "guzheng-curtain" ||
            variant === "romantic-part" || variant === "jelly-soft" || variant === "curly-wisps") {
          const arcLeft  = "M62 66 C66 50, 80 40, 98 37.5 C94 42, 86 47, 79 55 C73 61, 68 70, 66 78 Z";
          const arcRight = "M158 66 C154 50, 140 40, 122 37.5 C126 42, 134 47, 141 55 C147 61, 152 70, 154 78 Z";
          if (variant === "crown-braid-soft") {
            return `<g class="bm-hair-anime-highlight">${crownRim}</g>`;
          }
          return `
            <g class="bm-hair-anime-highlight">
              ${crownRim}
              <g opacity="0.30">
                <path d="${arcLeft}" fill="url(#${hiBandId})"/>
                <path d="${arcRight}" fill="url(#${hiBandId})"/>
              </g>
              <circle cx="78" cy="52" r="1.7" fill="${shade.highlightSpec}" opacity="0.40"/>
              <circle cx="142" cy="52" r="1.7" fill="${shade.highlightSpec}" opacity="0.40"/>
            </g>
          `;
        }

        // 1. Mái bay rẽ ngôi (Ảnh 1) — không còn dùng cho 8 kiểu đã thiết kế lại
        if (variant === "__legacy-curtain") {
          return `
            <g class="bm-hair-anime-highlight">
              ${crownRim}
              <!-- Dải sáng ziczac mềm trắng kem (độ mờ 35%) uốn theo 2 cánh mái bay -->
              <g opacity="0.35">
                <path d="M63 60 C68 50, 74 47, 79 51 C84 44, 91 41, 96 46 C100 41, 104 40, 107 44 L106 49 C102 46, 98 48, 95 53 C90 48, 84 51, 79 58 C74 54, 68 58, 65 66 Z"
                      fill="url(#${hiBandId})"/>
                <path d="M157 60 C152 50, 146 47, 141 51 C136 44, 129 41, 124 46 C120 41, 116 40, 113 44 L114 49 C118 46, 122 48, 125 53 C130 48, 136 51, 141 58 C146 54, 152 58, 155 66 Z"
                      fill="url(#${hiBandId})"/>
                <path d="M66 57 C72 48, 77 48, 81 52 C86 45, 92 44, 96 48 C100 44, 103 44, 106 46 M154 57 C148 48, 143 48, 139 52 C134 45, 128 44, 124 48 C120 44, 117 44, 114 46"
                      stroke="${shade.highlightSpec}" stroke-width="1.45" stroke-linecap="round" fill="none"/>
              </g>
              <!-- Các đốm sáng nhỏ lấp lánh trên thân mái bay -->
              <ellipse cx="83" cy="54" rx="4.8" ry="2.2" transform="rotate(-24 83 54)" fill="url(#${hiSpotId})" opacity="0.46"/>
              <ellipse cx="137" cy="54" rx="4.8" ry="2.2" transform="rotate(24 137 54)" fill="url(#${hiSpotId})" opacity="0.46"/>
              <circle cx="94" cy="48" r="1.9" fill="${shade.highlightSpec}" opacity="0.42"/>
              <circle cx="126" cy="48" r="1.9" fill="${shade.highlightSpec}" opacity="0.42"/>
              <circle cx="72" cy="63" r="1.5" fill="${shade.highlightSpec}" opacity="0.35"/>
              <circle cx="148" cy="63" r="1.5" fill="${shade.highlightSpec}" opacity="0.35"/>
            </g>
          `;
        }

        // 2. (cũ) Mái bay xoăn bồng — đã thay bằng dải sáng cong mềm ở trên
        if (variant === "__legacy-fluffy") {
          return `
            <g class="bm-hair-anime-highlight">
              ${crownRim}
              <!-- Dải sáng trắng kem ziczac mềm (độ mờ 35%) ôm theo hai tầng mái xoăn bồng -->
              <g opacity="0.35">
                <path d="M64 62 C69 51, 76 47, 81 52 C86 45, 93 43, 98 48 C102 44, 106 43, 108 46 L106 53 C102 50, 98 52, 94 57 C89 52, 83 55, 78 62 C73 59, 69 62, 66 69 Z"
                      fill="url(#${hiBandId})"/>
                <path d="M156 62 C151 51, 144 47, 139 52 C134 45, 127 43, 122 48 C118 44, 114 43, 112 46 L114 53 C118 50, 122 52, 126 57 C131 52, 137 55, 142 62 C147 59, 151 62, 154 69 Z"
                      fill="url(#${hiBandId})"/>
                <path d="M67 59 C73 50, 78 50, 83 54 C88 47, 94 46, 99 50 M153 59 C147 50, 142 50, 137 54 C132 47, 126 46, 121 50"
                      stroke="${shade.highlightSpec}" stroke-width="1.5" stroke-linecap="round" fill="none"/>
              </g>
              <!-- Cụm đốm sáng tròn/oval trắng kem đặc trưng bước 5–6 ảnh mẫu số 5 -->
              <ellipse cx="83" cy="57" rx="5.8" ry="2.8" transform="rotate(-20 83 57)" fill="url(#${hiSpotId})" opacity="0.54"/>
              <ellipse cx="94" cy="52" rx="3.4" ry="2.0" transform="rotate(-12 94 52)" fill="url(#${hiSpotId})" opacity="0.46"/>
              <circle cx="72" cy="64" r="2.1" fill="${shade.highlightSpec}" opacity="0.44"/>
              <ellipse cx="137" cy="57" rx="5.8" ry="2.8" transform="rotate(20 137 57)" fill="url(#${hiSpotId})" opacity="0.54"/>
              <ellipse cx="126" cy="52" rx="3.4" ry="2.0" transform="rotate(12 126 52)" fill="url(#${hiSpotId})" opacity="0.46"/>
              <circle cx="148" cy="64" r="2.1" fill="${shade.highlightSpec}" opacity="0.44"/>
            </g>
          `;
        }

        // 3. Mái lệch cong mềm (Ảnh 7 & Pixie mềm)
        if (variant === "side" || variant === "pixie-sweep") {
          return `
            <g class="bm-hair-anime-highlight">
              ${crownRim}
              <!-- Dải sáng trắng kem (độ mờ 35%) ziczac chéo mềm chạy dọc theo nếp mái lệch -->
              <g opacity="0.35">
                <path d="M68 58 C75 49, 83 45, 89 49 C96 42, 106 42, 113 48 C121 43, 131 45, 138 52 C143 49, 148 52, 152 58 L149 64 C144 58, 139 56, 134 59 C127 52, 118 51, 111 56 C103 49, 95 50, 88 56 C82 52, 76 56, 71 64 Z"
                      fill="url(#${hiBandId})"/>
                <path d="M72 56 C78 49, 85 48, 90 51 C97 45, 106 45, 113 50 C121 46, 130 48, 137 54 C142 52, 146 54, 149 59"
                      stroke="${shade.highlightSpec}" stroke-width="1.45" stroke-linecap="round" fill="none"/>
              </g>
              <ellipse cx="106" cy="49" rx="5.2" ry="2.3" transform="rotate(6 106 49)" fill="url(#${hiSpotId})" opacity="0.48"/>
              <ellipse cx="129" cy="53" rx="4.4" ry="2.0" transform="rotate(16 129 53)" fill="url(#${hiSpotId})" opacity="0.42"/>
              <circle cx="84" cy="53" r="1.9" fill="${shade.highlightSpec}" opacity="0.40"/>
              <circle cx="143" cy="60" r="1.6" fill="${shade.highlightSpec}" opacity="0.36"/>
            </g>
          `;
        }

        // 4. Mái thưa cong bất đối xứng (Mặc định - Ảnh 2, 3, 5, 7):
        // Vòng sáng ziczac Anime mềm trắng kem (độ mờ 35%) vắt ngang phần tóc mái phía trên trán + các đốm sáng nhỏ
        return `
          <g class="bm-hair-anime-highlight">
            ${crownRim}
            <!-- Dải ánh sáng trắng kem (độ mờ 35%) uốn lượn ziczac mềm vắt ngang mái trên trán -->
            <g opacity="0.35">
              <path d="M66 61
                       C72 53, 78 51, 83 55
                       C89 48, 96 47, 101 52
                       C107 46, 115 46, 120 52
                       C126 47, 133 49, 138 55
                       C144 51, 150 54, 154 61
                       L151 67
                       C146 61, 141 59, 136 62
                       C131 56, 124 55, 119 59
                       C113 54, 106 54, 100 59
                       C94 55, 88 56, 82 62
                       C77 58, 72 61, 69 67 Z"
                    fill="url(#${hiBandId})"/>
              <!-- Nét phản xạ ziczac mảnh tinh tế chạy trên đỉnh dải sáng -->
              <path d="M69 59 C75 52, 80 53, 84 56 C90 50, 96 50, 101 54 C107 49, 114 49, 119 54 C125 50, 132 51, 137 56 C142 53, 147 55, 151 60"
                    stroke="${shade.highlightSpec}" stroke-width="1.5" stroke-linecap="round" fill="none"/>
            </g>
            <!-- Các đốm sáng nhỏ màu trắng kem dịu vắt ngang phần mái trên trán -->
            <ellipse cx="82" cy="58" rx="4.4" ry="2.1" transform="rotate(-16 82 58)" fill="url(#${hiSpotId})" opacity="0.46"/>
            <ellipse cx="109" cy="53" rx="5.2" ry="2.2" transform="rotate(-4 109 53)" fill="url(#${hiSpotId})" opacity="0.50"/>
            <ellipse cx="131" cy="56" rx="4.2" ry="2.0" transform="rotate(14 131 56)" fill="url(#${hiSpotId})" opacity="0.44"/>
            <circle cx="94" cy="54" r="1.8" fill="${shade.highlightSpec}" opacity="0.42"/>
            <circle cx="121" cy="54" r="1.6" fill="${shade.highlightSpec}" opacity="0.38"/>
            <circle cx="144" cy="61" r="1.5" fill="${shade.highlightSpec}" opacity="0.35"/>
          </g>
        `;
      },

      renderUnifiedHairBase(uid, hairCol, opts = {}) {
        const gId = `bmHairUnified_${uid}`;
        const orbId = `bmHairOrb3D_${uid}`;
        const aoId = `bmHairAO_${uid}`;
        const rootId = `bmHairRoot_${uid}`;
        const hiBandId = `bmHairAnimeHi_${uid}`;
        const hiSpotId = `bmHairSpotHi_${uid}`;
        const glossId = `bmHairGloss_${uid}`;
        const ink = "#4A3525";
        const hairItem = opts.hairItem || null;
        const hairId = (hairItem && hairItem.id) || "hair-bob";
        const variant = this.getBangsVariantForHair(hairItem);
        const gradY2 = this.getHairGradBottom(hairId);
        const shade = this.computeHairShading(hairCol);

        const defs = `
          <!-- 1. Chuyển sắc Gradient 3D Anime: đậm ở chân tóc/đỉnh đầu -> sáng dần thân tóc -> hơi ửng nhạt ở đuôi tóc -->
          <linearGradient id="${gId}" gradientUnits="userSpaceOnUse" x1="110" y1="22" x2="110" y2="${gradY2}">
            <stop offset="0%" stop-color="${shade.rootColor}"/>
            <stop offset="24%" stop-color="${shade.midColor}"/>
            <stop offset="62%" stop-color="${shade.bodyGlow}"/>
            <stop offset="86%" stop-color="${hairCol.hi}"/>
            <stop offset="100%" stop-color="${shade.tipBlush}"/>
          </linearGradient>
          <!-- Gradient 3D cho búi tóc củ tỏi / búi cao / búi cổ trang đồng bộ tông chuyển sắc -->
          <radialGradient id="${orbId}" cx="42%" cy="32%" r="68%">
            <stop offset="0%" stop-color="${shade.tipBlush}"/>
            <stop offset="36%" stop-color="${shade.bodyGlow}"/>
            <stop offset="72%" stop-color="${shade.midColor}"/>
            <stop offset="100%" stop-color="${shade.rootColor}"/>
          </radialGradient>
          <!-- 2. Bóng đổ tách lớp (Ambient Occlusion) mềm phía sau cổ / sau gáy dưới cằm -->
          <radialGradient id="${aoId}" gradientUnits="userSpaceOnUse" cx="110" cy="145" r="56" fx="110" fy="138">
            <stop offset="0%" stop-color="${shade.aoShadow}" stop-opacity="0.62"/>
            <stop offset="44%" stop-color="${shade.aoShadow}" stop-opacity="0.46"/>
            <stop offset="76%" stop-color="${shade.aoShadow}" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="${shade.aoShadow}" stop-opacity="0"/>
          </radialGradient>
          <!-- Bóng chân tóc mềm cực nhẹ tại ngôi đỉnh đầu -->
          <radialGradient id="${rootId}" gradientUnits="userSpaceOnUse" cx="110" cy="27" r="34">
            <stop offset="0%" stop-color="${shade.aoShadow}" stop-opacity="0.28"/>
            <stop offset="55%" stop-color="${shade.rootColor}" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="${shade.rootColor}" stop-opacity="0"/>
          </radialGradient>
          <!-- 3. Dải ánh sáng Anime trắng kem tự động đổi tông sáng theo màu tóc -->
          <linearGradient id="${hiBandId}" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="${shade.highlightCream}" stop-opacity="0"/>
            <stop offset="16%" stop-color="${shade.highlightCream}" stop-opacity="0.96"/>
            <stop offset="50%" stop-color="${shade.highlightSpec}" stop-opacity="1"/>
            <stop offset="84%" stop-color="${shade.highlightCream}" stop-opacity="0.96"/>
            <stop offset="100%" stop-color="${shade.highlightCream}" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="${hiSpotId}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${shade.highlightSpec}" stop-opacity="1"/>
            <stop offset="58%" stop-color="${shade.highlightCream}" stop-opacity="0.86"/>
            <stop offset="100%" stop-color="${shade.highlightCream}" stop-opacity="0"/>
          </radialGradient>
        `;

        // Lớp tóc sau liền mạch + lớp bóng đổ Ambient Occlusion tách biệt rõ tóc trước & tóc sau
        const aoSvg = this.renderHairBackAO(hairId, aoId, shade);
        const under = `
          <g class="bm-hair-base-under" data-hair-id="${hairId}">
            ${this.renderHairBackStyle(hairId, gId, orbId, hairCol, ink)}
            ${aoSvg}
          </g>
        `;

        // Lớp tóc trước: 2 lọn chữ S ôm má + Tóc mái bất đối xứng + chiều sâu chân ngôi + Anime Highlight + Ahoge
        const bangsSvg = this.renderFrontBangs(variant, gId, glossId, hairCol, ink, hairId);
        const locksSvg = this.renderFaceFramingLocks(variant, gId, hairCol, ink, hairId);
        const rootDepthSvg = `<ellipse cx="110" cy="31" rx="28" ry="12" fill="url(#${rootId})" pointer-events="none"/>`;
        const highlightSvg = this.renderAnimeHairHighlight(variant, uid, shade, hairId);
        const ahogeSvg = this.renderAhoge(variant, hairCol, ink, Boolean(opts.hideAhoge), hairId);

        const over = `
          <g class="bm-hair-base-over" data-bangs="${variant}" data-hair-id="${hairId}">
            ${locksSvg}
            ${bangsSvg}
            ${rootDepthSvg}
            ${highlightSvg}
            ${this.renderCrownBraidOverlay(gId, orbId, hairCol, ink, hairId, Boolean(opts.hideAhoge))}
            ${ahogeSvg}
          </g>
        `;

        const baseAnchors = (hairItem && hairItem.anchors) || {};
        const anchors = {
          crownY: baseAnchors.crownY !== undefined ? baseAnchors.crownY : 1,
          clipPos: baseAnchors.clipPos || (variant === "side" ? { x: 74, y: 58, rot: -20 } : { x: 147, y: 56, rot: 20 }),
          twinPos: baseAnchors.twinPos || [{ x: 56, y: 74, rot: -18 }, { x: 164, y: 74, rot: 18 }],
          backBowY: baseAnchors.backBowY !== undefined ? baseAnchors.backBowY : 40
        };

        return { defs, under, over, anchors };
      },

      // Bộ gradient 3D Anime & Ambient Occlusion riêng cho các kiểu tóc độc bản (customSvg: true)
      buildCustomHairDefs(uid, hairCol, hairItem) {
        const shade = this.computeHairShading(hairCol);
        const gradY2 = (hairItem && Number(hairItem.gradY2)) || 195;
        return `
          <linearGradient id="bmHairCustom_${uid}" gradientUnits="userSpaceOnUse" x1="110" y1="18" x2="110" y2="${gradY2}">
            <stop offset="0%" stop-color="${shade.rootColor}"/>
            <stop offset="24%" stop-color="${shade.midColor}"/>
            <stop offset="64%" stop-color="${shade.bodyGlow}"/>
            <stop offset="88%" stop-color="${hairCol.hi}"/>
            <stop offset="100%" stop-color="${shade.tipBlush}"/>
          </linearGradient>
          <radialGradient id="bmHairOrb3D_${uid}" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stop-color="${shade.tipBlush}"/>
            <stop offset="38%" stop-color="${shade.bodyGlow}"/>
            <stop offset="74%" stop-color="${shade.midColor}"/>
            <stop offset="100%" stop-color="${shade.rootColor}"/>
          </radialGradient>
          <radialGradient id="bmHairAO_${uid}" gradientUnits="userSpaceOnUse" cx="110" cy="144" r="54" fx="110" fy="138">
            <stop offset="0%" stop-color="${shade.aoShadow}" stop-opacity="0.58"/>
            <stop offset="50%" stop-color="${shade.aoShadow}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="${shade.aoShadow}" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="bmHairAnimeHi_${uid}" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stop-color="${shade.highlightCream}" stop-opacity="0"/>
            <stop offset="18%" stop-color="${shade.highlightCream}" stop-opacity="0.96"/>
            <stop offset="50%" stop-color="${shade.highlightSpec}" stop-opacity="1"/>
            <stop offset="82%" stop-color="${shade.highlightCream}" stop-opacity="0.96"/>
            <stop offset="100%" stop-color="${shade.highlightCream}" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="bmHairSpotHi_${uid}" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="${shade.highlightSpec}" stop-opacity="1"/>
            <stop offset="60%" stop-color="${shade.highlightCream}" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="${shade.highlightCream}" stop-opacity="0"/>
          </radialGradient>
        `;
      },

      buildFigureSVG(override = null, opts = {}) {
        const av = StorageModule.state.avatar || StorageModule.normalizeAvatar(null);
        const eq = { ...av.equipped };
        if (override && override.cat && override.itemId) {
          eq[override.cat] = override.itemId;
        }

        const skin = APP_CONFIG.AVATAR_SKIN_TONES[av.skin] || APP_CONFIG.AVATAR_SKIN_TONES.milk;
        const hairCol = APP_CONFIG.AVATAR_HAIR_COLORS[av.hairColor] || APP_CONFIG.AVATAR_HAIR_COLORS.choco;

        const uid = `u${++this._svgUid}`;
        const applyUid = (s) => this.softenInk(s).replace(/__UID__/g, uid);
        const hairShade = this.computeHairShading(hairCol);
        const paintHair = (s) => applyUid(s)
          .replace(/__H_MAIN__/g, hairCol.main)
          .replace(/__H_DARK__/g, hairCol.dark)
          .replace(/__H_HI__/g, hairCol.hi)
          .replace(/__H_ROOT__/g, hairShade.rootColor)
          .replace(/__H_TIP__/g, hairShade.tipBlush)
          .replace(/__H_SPEC__/g, hairShade.highlightSpec);

        const hairItem   = this.getCatalogItem("hair", eq.hair);
        const outfitItem = this.getCatalogItem("outfit", eq.outfit);
        const hatItem    = this.getCatalogItem("hat", eq.hat);
        const accItem    = this.getCatalogItem("acc", eq.acc);
        const eyesItem   = this.getCatalogItem("eyes", eq.eyes);
        const noseItem   = this.getCatalogItem("nose", eq.nose);
        const mouthItem  = this.getCatalogItem("mouth", eq.mouth);
        const exprItem   = this.getCatalogItem("expr", eq.expr);
        const makeupItem = this.getCatalogItem("makeup", eq.makeup);
        const shoesItem  = this.getCatalogItem("shoes", eq.shoes);

        const vb = opts.viewBox || "0 -16 220 280";
        const hideAhoge = Boolean(hatItem && hatItem.closedCrown);
        const isCustomHair = Boolean(hairItem && hairItem.customSvg);
        const unifiedHair = (!isCustomHair && this.USE_UNIFIED_HAIR_BASE)
          ? this.renderUnifiedHairBase(uid, hairCol, { hideAhoge, hairItem })
          : null;
        const customHairDefs = isCustomHair
          ? this.buildCustomHairDefs(uid, hairCol, hairItem)
          : "";
        const backHairSvg = unifiedHair
          ? this.softenInk(unifiedHair.under)
          : (hairItem ? paintHair(hairItem.back) : "");
        const frontHairSvg = unifiedHair
          ? this.softenInk(unifiedHair.over)
          : (hairItem
            ? paintHair(hideAhoge ? String(hairItem.front || "").replace(/<path class="bm-hair-ahoge"[^>]*\/>/g, "") : hairItem.front)
            : "");
        const animate = opts.animate !== false;
        const showShadow = opts.showShadow !== false;
        const isDeskWidget = Boolean(opts.isDeskWidget);
        const pomoState = isDeskWidget ? (opts.pomoState || this.getPomodoroState()) : "idle";
        const breakActivity = isDeskWidget ? (opts.breakActivity || this.breakActivity || "dance") : "dance";
        const animCls = animate ? "avatar-anim-body" : "";

        // Vị trí nhân vật trong góc học tập mini:
        // - Tập trung: ngồi ngay ngắn chính giữa trước bàn (x=110) & cắt sạch từ thắt lưng trở xuống (y=184) phía sau mặt bàn gỗ
        // - Chờ / Nghỉ: đứng gọn bên cạnh bàn hoặc giữa tấm thảm tròn pastel (dịch phải +22px)
        const charOffsetX = isDeskWidget
          ? (pomoState === "focus" ? 0 : (pomoState === "idle" ? 24 : 20))
          : 0;
        const seatedClipAttr = (isDeskWidget && pomoState === "focus")
          ? ` clip-path="url(#bmSeatedClip_${uid})"`
          : "";

        const noseShift  = ' transform="translate(0, 7)"';
        const mouthShift = mouthItem && mouthItem.id !== "mouth-smile" ? ' transform="translate(0, 4.2)"' : ' transform="translate(0, 1.8)"';

        // Điểm neo tự động theo khung tóc liền mạch (hoặc theo kiểu tóc cụ thể)
        const hairAnchors = (unifiedHair && unifiedHair.anchors) || (hairItem && hairItem.anchors) || {};
        const hatShiftY = (!hatItem || hatItem.id === "hat-none") ? 0 : (Number(hairAnchors.crownY) || 0);
        const hatTransformAttr = hatShiftY ? ` transform="translate(0, ${hatShiftY})"` : "";
        const headAccLayers = this.renderAnchoredHeadAcc(accItem, hairAnchors);

        // Khi đang Nhún nhảy theo nhạc & dùng mắt mặc định -> ánh mắt cười cong vui vẻ
        const isDancing = isDeskWidget && (pomoState === "shortBreak" || pomoState === "longBreak") && breakActivity === "dance";
        const activeEyesSvg = (isDancing && eyesItem && eyesItem.id === "eyes-round")
          ? `
              <path d="M74.5 107.5 C79.0 96.0, 93.8 96.0, 98.0 107.5" stroke="#3B251B" stroke-width="3.3" stroke-linecap="round" fill="none"/>
              <path d="M122.0 107.5 C126.2 96.0, 141.0 96.0, 145.5 107.5" stroke="#3B251B" stroke-width="3.3" stroke-linecap="round" fill="none"/>
            `
          : (eyesItem ? applyUid(eyesItem.svg) : "");

        // Lớp lông mày độc lập, cố định phía trên mắt (nét cong mảnh nhẹ, không bị Trang điểm/Biểu cảm đè hoặc biến dạng)
        const eyebrowsSvg = this.renderIndependentEyebrows(exprItem ? exprItem.id : "expr-calm");

        return `<svg viewBox="${vb}" fill="none" aria-label="Nhân vật Bé Mây Baby Cute Chibi">
          <defs>
            <!-- Clip cắt sạch phần từ thắt lưng trở xuống phía sau mặt bàn khi ngồi học (tránh lỗi đè hình váy dài & ghế) -->
            <clipPath id="bmSeatedClip_${uid}">
              <rect x="-70" y="-44" width="360" height="228"/>
            </clipPath>
            ${unifiedHair ? unifiedHair.defs : customHairDefs}
            <!-- Gradient 3D cho mái tóc trước (phồng sáng nhẹ đỉnh đầu, dịu sâu ở chân mái) -->
            <linearGradient id="bmHairFront_${uid}" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stop-color="${hairCol.hi}" stop-opacity="0.96"/>
              <stop offset="28%" stop-color="${hairCol.main}"/>
              <stop offset="86%" stop-color="${hairCol.main}"/>
              <stop offset="100%" stop-color="${hairCol.dark}"/>
            </linearGradient>
            <!-- Gradient 3D tỏa tròn cho lớp tóc sau (tối dịu sau gáy/cổ, sáng dần ra mép và đuôi tóc tơi) -->
            <radialGradient id="bmHairBack_${uid}" gradientUnits="userSpaceOnUse" cx="110" cy="148" r="88">
              <stop offset="0%" stop-color="${hairCol.dark}"/>
              <stop offset="46%" stop-color="${hairCol.dark}"/>
              <stop offset="82%" stop-color="${hairCol.main}"/>
              <stop offset="100%" stop-color="${hairCol.main}"/>
            </radialGradient>
            <!-- Gradient 3D cho búi tóc, bím tết và lọn tròn -->
            <radialGradient id="bmHairOrb_${uid}" cx="36%" cy="28%" r="70%">
              <stop offset="0%" stop-color="${hairCol.hi}"/>
              <stop offset="50%" stop-color="${hairCol.main}"/>
              <stop offset="100%" stop-color="${hairCol.dark}"/>
            </radialGradient>
            <!-- Dải sáng bóng Highlight cong mềm phai êm ở hai đầu -->
            <linearGradient id="bmHairGloss_${uid}" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stop-color="${hairCol.hi}" stop-opacity="0"/>
              <stop offset="22%" stop-color="${hairCol.hi}" stop-opacity="0.82"/>
              <stop offset="50%" stop-color="#FFFDF9" stop-opacity="0.62"/>
              <stop offset="78%" stop-color="${hairCol.hi}" stop-opacity="0.82"/>
              <stop offset="100%" stop-color="${hairCol.hi}" stop-opacity="0"/>
            </linearGradient>
            <!-- Gradient con ngươi chuyển màu sâu -> sáng ấm chuẩn ảnh mẫu 1 -->
            <linearGradient id="bmIrisWarm_${uid}" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stop-color="#2D1A12"/>
              <stop offset="46%" stop-color="#6B4229"/>
              <stop offset="80%" stop-color="#B97C4B"/>
              <stop offset="100%" stop-color="#E6B682"/>
            </linearGradient>
            <linearGradient id="bmIrisEmerald_${uid}" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stop-color="#1E3824"/>
              <stop offset="48%" stop-color="#4A7E52"/>
              <stop offset="82%" stop-color="#89BF88"/>
              <stop offset="100%" stop-color="#C2EBC0"/>
            </linearGradient>
            <linearGradient id="bmIrisSakura_${uid}" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stop-color="#4F2435"/>
              <stop offset="48%" stop-color="#9E526A"/>
              <stop offset="82%" stop-color="#DE8FA6"/>
              <stop offset="100%" stop-color="#FAD4E0"/>
            </linearGradient>
            <linearGradient id="bmIrisOcean_${uid}" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stop-color="#1F3659"/>
              <stop offset="48%" stop-color="#4578AD"/>
              <stop offset="82%" stop-color="#83BBE6"/>
              <stop offset="100%" stop-color="#C6EBFF"/>
            </linearGradient>
            <linearGradient id="bmIrisHeart_${uid}" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stop-color="#42212E"/>
              <stop offset="48%" stop-color="#8C4960"/>
              <stop offset="82%" stop-color="#CE7F99"/>
              <stop offset="100%" stop-color="#F6C8D8"/>
            </linearGradient>
            <linearGradient id="bmIrisGalaxy_${uid}" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stop-color="#28204A"/>
              <stop offset="48%" stop-color="#5B4D94"/>
              <stop offset="82%" stop-color="#9E8DD4"/>
              <stop offset="100%" stop-color="#DDD0FA"/>
            </linearGradient>
            <!-- Má hồng tán phấn mềm (gradient blur tự nhiên) -->
            <radialGradient id="bmBlushPink_${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#F28FA5" stop-opacity="0.66"/>
              <stop offset="52%" stop-color="#F6AAB9" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#F9C6D0" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="bmBlushPeach_${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#F29E8B" stop-opacity="0.64"/>
              <stop offset="52%" stop-color="#F6B8A6" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#F9D2C4" stop-opacity="0"/>
            </radialGradient>
            <radialGradient id="bmBlushRose_${uid}" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stop-color="#E67D96" stop-opacity="0.62"/>
              <stop offset="52%" stop-color="#F0A2B5" stop-opacity="0.3"/>
              <stop offset="100%" stop-color="#F7C4D0" stop-opacity="0"/>
            </radialGradient>
          </defs>
          ${isDeskWidget ? this.renderStudyRoomBackdrop(pomoState) : ""}
          ${isDeskWidget ? this.renderPomoBackLayer(pomoState) : ""}
          ${showShadow && (!isDeskWidget || pomoState !== "focus") ? `<ellipse cx="${110 + charOffsetX}" cy="242" rx="35" ry="6.5" fill="rgba(74, 53, 37, 0.13)"/>` : ""}
          <g${seatedClipAttr}>
            <g transform="translate(${charOffsetX}, 0)">
              <g class="bm-click-bounce">
              <g class="${animCls}">
                <!-- Lớp phía sau: phụ kiện sau, nón sau, tóc sau, trang phục sau -->
                <g transform="translate(110, 141) scale(0.82, 0.85) translate(-110, -141)">
                  ${accItem && accItem.back ? applyUid(accItem.back) : ""}
                </g>
                <g class="bm-head-group" transform="translate(110, 92) scale(1.08) translate(-110, -92)">
                  ${headAccLayers.back}
                  ${hatItem && hatItem.back ? `<g${hatTransformAttr}>${applyUid(hatItem.back)}</g>` : ""}
                  ${backHairSvg}
                </g>
                <g transform="translate(110, 141) scale(0.82, 0.85) translate(-110, -141)">
                  ${outfitItem && outfitItem.back ? applyUid(outfitItem.back) : ""}
                </g>

                <!-- Thân & chân Chibi thanh thoát cân đối (tỷ lệ thời trang Hàn / Y2K, lớp giày vẽ TRƯỚC lớp quần áo) -->
                <g class="bm-body-group" transform="translate(110, 141) scale(0.82, 0.85) translate(-110, -141)">
                  <!-- Đôi chân thon mềm uốn lượn tự nhiên có nét đầu gối nhẹ -->
                  <path d="M88 198 C87.5 215, 88.2 232, 89.2 250 C90.5 253.5, 98.5 253.5, 99.8 250 C100.8 232, 102.2 215, 102.5 198 Z" fill="${skin.fill}" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M117.5 198 C117.8 215, 119.2 232, 120.2 250 C121.5 253.5, 129.5 253.5, 130.8 250 C131.8 232, 132.5 215, 132 198 Z" fill="${skin.fill}" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                  <ellipse cx="94.5" cy="224" rx="2.6" ry="1.4" fill="${skin.shade}" opacity="0.55"/>
                  <ellipse cx="125.5" cy="224" rx="2.6" ry="1.4" fill="${skin.shade}" opacity="0.55"/>
                  <!-- Đôi tay thanh mảnh bo cong khuỷu tay nhẹ -->
                  <g class="bm-arm-left">
                    <path d="M87 151 C80 162, 74.5 177, 75.5 189 C76.5 194.5, 81.2 196.5, 85 193.5 C87.8 191, 88.5 185, 89.5 177 L93.5 158 Z" fill="${skin.fill}" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <g class="bm-arm-right">
                    <path d="M133 151 C140 162, 145.5 177, 144.5 189 C143.5 194.5, 138.8 196.5, 135 193.5 C132.2 191, 131.5 185, 130.5 177 L126.5 158 Z" fill="${skin.fill}" stroke="#4A3525" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
                  </g>
                  <!-- Cổ mảnh & thân hình đồng hồ cát Chibi mềm mại cho đồ layering -->
                  <path d="M104 131 C104 137, 103.5 144, 104 149 C107.5 151, 112.5 151, 116 149 C116.5 144, 116 137, 116 131 Z" fill="${skin.shade}" stroke="#4A3525" stroke-width="2.05" stroke-linejoin="round"/>
                  <path d="M89 148 C97 143, 123 143, 131 148 C132.8 160, 130.5 172, 131.5 183 C134 190, 135 196, 133.5 202 H86.5 C85 196, 86 190, 88.5 183 C89.5 172, 87.2 160, 89 148 Z" fill="${skin.fill}" stroke="#4A3525" stroke-width="1.85" stroke-linejoin="round"/>
                  <!-- Lớp giày dép & tất (luôn nằm DƯỚI lớp quần dài để gấu quần phủ tự nhiên qua cổ giày) -->
                  <g class="bm-shoes-layer">${shoesItem ? applyUid(shoesItem.svg) : ""}</g>
                  <!-- Lớp trang phục (áo, quần ống rộng, váy tầng, áo khoác cardigan) đè tự nhiên lên cổ giày -->
                  <g class="bm-outfit-layer">${outfitItem ? applyUid(outfitItem.svg) : ""}</g>
                </g>

                <!-- Đầu bánh bao Baby Cute bầu bĩnh (thứ tự lớp chuẩn: Da -> Trang điểm -> Mắt -> Mũi/Miệng -> Lông mày độc lập -> Tóc mái -> Hiệu ứng Biểu cảm -> Nón) -->
                <g class="bm-head-group" transform="translate(110, 92) scale(1.08) translate(-110, -92)">
                  <ellipse cx="64.5" cy="103" rx="6.5" ry="8" fill="${skin.fill}" stroke="#4A3525" stroke-width="2.1"/>
                  <ellipse cx="155.5" cy="103" rx="6.5" ry="8" fill="${skin.fill}" stroke="#4A3525" stroke-width="2.1"/>
                  <path d="M64 89 C64 49, 83 35, 110 35 C137 35, 156 49, 156 89 C159.5 117, 146 140, 110 141 C74 140, 60.5 117, 64 89 Z" fill="${skin.fill}" stroke="#4A3525" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round"/>
                  <g class="bm-makeup-layer">${makeupItem ? applyUid(makeupItem.svg) : ""}</g>
                  <g class="bm-eye-blink">
                    <g class="bm-eyes-normal">${activeEyesSvg}</g>
                    ${isDeskWidget ? `
                      <g class="bm-eyes-happy">
                        <path d="M74.5 108 C79 95.5, 94 95.5, 98.5 108" stroke="#3B251B" stroke-width="3.4" stroke-linecap="round" fill="none"/>
                        <path d="M121.5 108 C126 95.5, 141 95.5, 145.5 108" stroke="#3B251B" stroke-width="3.4" stroke-linecap="round" fill="none"/>
                        <ellipse cx="73.5" cy="119.5" rx="14.5" ry="9.0" fill="url(#bmBlushPink_${uid})"/>
                        <ellipse cx="146.5" cy="119.5" rx="14.5" ry="9.0" fill="url(#bmBlushPink_${uid})"/>
                      </g>
                    ` : ""}
                  </g>
                  <g${noseShift}>${noseItem ? applyUid(noseItem.svg) : ""}</g>
                  <g${mouthShift}>${mouthItem ? applyUid(mouthItem.svg) : ""}</g>
                  <g class="bm-eyebrows">${eyebrowsSvg}</g>
                  ${frontHairSvg}
                  <g class="bm-head-acc-front">${headAccLayers.front}</g>
                  <g class="bm-expr-aura">${exprItem ? applyUid(exprItem.svg) : ""}</g>
                  <g class="bm-hat-front"${hatTransformAttr}>${hatItem ? applyUid(hatItem.svg) : ""}</g>
                </g>

                <!-- Phụ kiện phía trước -->
                <g transform="translate(110, 141) scale(0.82, 0.85) translate(-110, -141)">
                  ${accItem && accItem.front ? applyUid(accItem.front) : ""}
                </g>
              </g>
              </g>
            </g>
          </g>
          ${isDeskWidget ? this.renderPomoFrontLayer(pomoState, skin.fill, breakActivity) : ""}
        </svg>`;
      },

      renderAnchoredHeadAcc(accItem, hairAnchors) {
        if (!accItem || !accItem.isHeadAcc) return { back: "", front: "" };
        const attach = accItem.headAttach || "clip";
        let back = "";
        let front = "";

        if (attach === "clip" && accItem.headFront) {
          const pt = hairAnchors.clipPos || { x: 147, y: 58, rot: 20 };
          front = `<g transform="translate(${pt.x}, ${pt.y}) rotate(${pt.rot || 0})">${this.softenInk(accItem.headFront)}</g>`;
        } else if (attach === "twin" && accItem.headFront) {
          const pts = Array.isArray(hairAnchors.twinPos) && hairAnchors.twinPos.length
            ? hairAnchors.twinPos
            : [{ x: 60, y: 74, rot: -20 }, { x: 160, y: 74, rot: 20 }];
          front = pts.map((pt) =>
            `<g transform="translate(${pt.x}, ${pt.y}) rotate(${pt.rot || 0})">${this.softenInk(accItem.headFront)}</g>`
          ).join("");
        } else if (attach === "backBow" && accItem.headBack) {
          const by = Number.isFinite(Number(hairAnchors.backBowY)) ? Number(hairAnchors.backBowY) : 42;
          back = `<g transform="translate(110, ${by})">${this.softenInk(accItem.headBack)}</g>`;
        } else if (attach === "headphones" && accItem.headFront) {
          const cy = Number.isFinite(Number(hairAnchors.crownY)) ? Math.round(Number(hairAnchors.crownY) * 0.5) : 0;
          front = `<g transform="translate(0, ${cy})">${this.softenInk(accItem.headFront)}</g>`;
        }
        return { back, front };
      },

      renderIndependentEyebrows(exprId) {
        // Lớp lông mày cố định trên mắt, nét cong mảnh nhẹ (stroke-width 1.45), tách biệt hoàn toàn với Trang điểm & Biểu cảm
        if (exprId === "expr-focus") {
          return `
            <path d="M79.5 87.8 Q86.5 88.2 93.8 89.8" stroke="#5A4030" stroke-width="1.45" stroke-linecap="round" fill="none"/>
            <path d="M140.5 87.8 Q133.5 88.2 126.2 89.8" stroke="#5A4030" stroke-width="1.45" stroke-linecap="round" fill="none"/>
          `;
        }
        if (exprId === "expr-shy") {
          return `
            <path d="M79.5 89.8 Q86.5 87.8 93.5 87.6" stroke="#5A4030" stroke-width="1.4" stroke-linecap="round" fill="none"/>
            <path d="M140.5 89.8 Q133.5 87.8 126.5 87.6" stroke="#5A4030" stroke-width="1.4" stroke-linecap="round" fill="none"/>
          `;
        }
        if (exprId === "expr-sleepy") {
          return `
            <path d="M79.5 89.4 Q86.5 88.2 93.5 89.2" stroke="#5A4030" stroke-width="1.35" stroke-linecap="round" fill="none"/>
            <path d="M140.5 89.4 Q133.5 88.2 126.5 89.2" stroke="#5A4030" stroke-width="1.35" stroke-linecap="round" fill="none"/>
          `;
        }
        return `
          <path d="M79.2 89.2 Q86.5 86.2 93.8 88.8" stroke="#5A4030" stroke-width="1.45" stroke-linecap="round" fill="none"/>
          <path d="M126.2 88.8 Q133.5 86.2 140.8 89.2" stroke="#5A4030" stroke-width="1.45" stroke-linecap="round" fill="none"/>
        `;
      },

      getThumbViewBox(cat, item = null) {
        if (cat === "outfit") return "36 122 148 138";
        if (cat === "hair")   return "0 -14 220 242";
        if (cat === "hat")    return "14 -18 192 192";
        if (cat === "acc")    return (item && item.isHeadAcc) ? "14 -14 192 192" : ((item && item.isBagAcc) ? "34 126 152 128" : "12 36 196 196");
        if (cat === "shoes")  return "56 188 108 68";
        if (cat === "expr")   return "24 12 172 172";
        // Mắt, Mũi, Miệng, Trang điểm: hiển thị trọn vẹn cả khuôn mặt & phần đầu chính giữa thẻ, không bị cắt cằm hay đỉnh đầu
        return "36 16 148 148";
      },

      open() {
        if (!this.backdrop) this.backdrop = ensureBeMayModalDOM();
        this.previewOverride = null;
        this.renderModal();
        this.backdrop.classList.add("open");
        this.backdrop.setAttribute("aria-hidden", "false");
      },

      close() {
        if (!this.backdrop) this.backdrop = document.getElementById("avatarModal");
        this.previewOverride = null;
        this.backdrop.classList.remove("open");
        this.backdrop.setAttribute("aria-hidden", "true");
      },

      pickQuoteForState(pomoState) {
        const group = (pomoState === "shortBreak" || pomoState === "longBreak")
          ? "break"
          : (pomoState === "focus" ? "focus" : "idle");
        const list = (APP_CONFIG.AVATAR_QUOTES && APP_CONFIG.AVATAR_QUOTES[group]) || [];
        if (!list.length) return "Cố lên nhé! ✨";
        if (list.length === 1) return list[0];
        let idx = Math.floor(Math.random() * list.length);
        if (idx === this.lastQuoteByGroup[group]) {
          idx = (idx + 1 + Math.floor(Math.random() * (list.length - 1))) % list.length;
        }
        this.lastQuoteByGroup[group] = idx;
        return list[idx];
      },

      showSpeechBubble(text, durationMs = 3500) {
        const bubble = document.getElementById("avatarSpeechBubble");
        if (!bubble) return;
        bubble.textContent = text;
        bubble.classList.remove("show");
        void bubble.offsetWidth;
        bubble.classList.add("show");

        if (this._speechTimer) clearTimeout(this._speechTimer);
        this._speechTimer = setTimeout(() => {
          bubble.classList.remove("show");
          this._speechTimer = null;
        }, durationMs);
      },

      spawnClickBurst() {
        const layer = document.getElementById("avatarBurstLayer");
        if (!layer) return;

        const heartSvg = (fill) => `<svg viewBox="0 0 24 24" fill="none"><path d="M12 20.5 C12 20.5, 3.5 14.5, 3.5 8.8 C3.5 5.6, 6 3.5, 8.8 4.2 C10.4 4.6, 11.4 5.8, 12 7 C12.6 5.8, 13.6 4.6, 15.2 4.2 C18 3.5, 20.5 5.6, 20.5 8.8 C20.5 14.5, 12 20.5, 12 20.5 Z" fill="${fill}" stroke="#523B31" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
        const starSvg = (fill) => `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5 L14.7 8.4 L21 9.2 L16.4 13.6 L17.6 20 L12 16.9 L6.4 20 L7.6 13.6 L3 9.2 L9.3 8.4 Z" fill="${fill}" stroke="#523B31" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
        const sparkleSvg = `<svg viewBox="0 0 24 24" fill="none"><path d="M12 2 Q13.2 10.8 22 12 Q13.2 13.2 12 22 Q10.8 13.2 2 12 Q10.8 10.8 12 2 Z" fill="#FCE594" stroke="#523B31" stroke-width="1.4" stroke-linejoin="round"/></svg>`;

        const specs = [
          { bx: -58, by: -36, rot: -26, size: 15, delay: 0,    html: heartSvg("#F3A6B6") },
          { bx:  56, by: -38, rot:  24, size: 15, delay: 0.03, html: starSvg("#F7DF8D") },
          { bx: -34, by: -56, rot: -18, size: 14, delay: 0.05, html: starSvg("#FCE594") },
          { bx:  30, by: -58, rot:  20, size: 16, delay: 0.02, html: heartSvg("#EB93A7") },
          { bx: -68, by: -10, rot: -32, size: 12, delay: 0.07, html: sparkleSvg },
          { bx:  66, by: -12, rot:  28, size: 13, delay: 0.06, html: heartSvg("#F6C0CC") },
          { bx:   2, by: -64, rot:  12, size: 13, delay: 0.04, html: sparkleSvg }
        ];

        specs.forEach((p) => {
          const el = document.createElement("span");
          el.className = "bm-burst-particle";
          const jitterX = Math.round((Math.random() - 0.5) * 14);
          const jitterY = Math.round((Math.random() - 0.5) * 10);
          el.style.setProperty("--bx", `${p.bx + jitterX}px`);
          el.style.setProperty("--by", `${p.by + jitterY}px`);
          el.style.setProperty("--brot", `${p.rot}deg`);
          el.style.setProperty("--bs", `${p.size}px`);
          el.style.setProperty("--bdelay", `${p.delay}s`);
          el.style.setProperty("--bd", `${(0.84 + Math.random() * 0.18).toFixed(2)}s`);
          el.innerHTML = p.html;
          layer.appendChild(el);
          const cleanup = () => { if (el.parentNode) el.parentNode.removeChild(el); };
          el.addEventListener("animationend", cleanup, { once: true });
          setTimeout(cleanup, 1250);
        });
      },

      triggerHappyReaction() {
        const deskWrap = document.getElementById("avatarDeskWidget");
        if (!deskWrap) return;

        // 1. Nảy nhẹ đầy hào hứng (bounce)
        deskWrap.classList.remove("is-bouncing");
        void deskWrap.offsetWidth;
        deskWrap.classList.add("is-bouncing");
        if (this._bounceTimer) clearTimeout(this._bounceTimer);
        this._bounceTimer = setTimeout(() => {
          deskWrap.classList.remove("is-bouncing");
          this._bounceTimer = null;
        }, 560);

        // 2. Đổi sang cười tít mắt (^ ^) trong 2 giây
        deskWrap.classList.add("is-happy-eyes");
        if (this._happyEyesTimer) clearTimeout(this._happyEyesTimer);
        this._happyEyesTimer = setTimeout(() => {
          deskWrap.classList.remove("is-happy-eyes");
          this._happyEyesTimer = null;
        }, 2000);

        // 3. Bắn trái tim hồng & ngôi sao lấp lánh xung quanh
        this.spawnClickBurst();
      },

      cycleBreakActivity() {
        const list = this.BREAK_ACTIVITIES;
        const idx = Math.max(0, list.findIndex((a) => a.id === this.breakActivity));
        const next = list[(idx + 1) % list.length];
        this.breakActivity = next.id;
        this.syncDeskWithPomodoro(true);
        return next;
      },

      interactOnDesk() {
        const pomoState = this.getPomodoroState();
        const isBreak = pomoState === "shortBreak" || pomoState === "longBreak";

        // Khi đang ở chế độ Nghỉ ngắn / Nghỉ dài -> luân phiên đổi giữa 3 hành động giải trí
        if (isBreak) {
          this.cycleBreakActivity();
        }

        this.triggerHappyReaction();
        const quote = this.pickQuoteForState(pomoState);
        this.showSpeechBubble(quote, 3500);
      },

      syncDeskWithPomodoro(force = false) {
        const av = StorageModule.state.avatar || StorageModule.normalizeAvatar(null);
        const deskWrap = document.getElementById("avatarDeskWidget");
        const restoreBtn = document.getElementById("btnRestoreAvatarDesk");
        const deskBtn = document.getElementById("btnAvatarDeskOpen");
        const deskName = document.getElementById("avatarDeskName");
        const statusTag = document.getElementById("avatarDeskStatusTag");
        if (!deskWrap || !deskBtn) return;

        const isShown = av.showOnDesk !== false;
        deskWrap.hidden = !isShown;
        if (restoreBtn) restoreBtn.hidden = isShown;
        if (deskName) deskName.textContent = av.name || "Bé Mây";
        if (!isShown) return;

        const pomoState = this.getPomodoroState();
        const isBreak = pomoState === "shortBreak" || pomoState === "longBreak";

        // Khi vừa chuyển sang chế độ Nghỉ từ chế độ khác -> chọn hành động mặc định hợp không khí
        if (pomoState !== this.lastDeskPomoState) {
          if (pomoState === "shortBreak") this.breakActivity = "dance";
          else if (pomoState === "longBreak") this.breakActivity = "boba";
        }

        deskWrap.setAttribute("data-pomo-state", pomoState);
        deskWrap.setAttribute("data-break-activity", isBreak ? this.breakActivity : "none");

        if (statusTag) {
          const isPaused =
            pomoState === "idle" &&
            typeof TimerModule !== "undefined" &&
            TimerModule.getElapsedSeconds() > 0;
          if (isBreak) {
            const act = this.BREAK_ACTIVITIES.find((a) => a.id === this.breakActivity) || this.BREAK_ACTIVITIES[0];
            statusTag.textContent = `${act.icon} ${act.label} ↻`;
            statusTag.classList.add("is-cycle");
            statusTag.title = "Bấm để đổi giữa 3 hành động giải trí (Nhún nhảy / Trà sữa / Vươn vai)";
          } else {
            const labels = {
              idle: isPaused ? "Tạm dừng" : "Đứng chờ",
              focus: "Đang học"
            };
            statusTag.textContent = labels[pomoState] || "Đứng chờ";
            statusTag.classList.remove("is-cycle");
            statusTag.title = "Bấm vào Bé Mây để trò chuyện động viên!";
          }
        }

        const sig = JSON.stringify({
          skin: av.skin,
          hairColor: av.hairColor,
          equipped: av.equipped,
          breakActivity: isBreak ? this.breakActivity : "none"
        });

        if (force || pomoState !== this.lastDeskPomoState || sig !== this.lastDeskSig || !deskBtn.innerHTML) {
          this.lastDeskPomoState = pomoState;
          this.lastDeskSig = sig;
          deskBtn.innerHTML = this.buildFigureSVG(null, {
            viewBox: "-70 -16 360 274",
            animate: true,
            showShadow: true,
            isDeskWidget: true,
            pomoState,
            breakActivity: this.breakActivity
          });
        }
      },

      refreshAll() {
        const av = StorageModule.state.avatar || StorageModule.normalizeAvatar(null);

        const topBadge = document.getElementById("avatarTopBadge");
        if (topBadge) {
          topBadge.innerHTML = this.buildFigureSVG(null, {
            viewBox: "40 14 140 142",
            animate: false,
            showShadow: false
          });
        }

        this.syncDeskWithPomodoro(true);

        if (this.backdrop && this.backdrop.classList.contains("open")) {
          this.renderModal();
        }
      },

      renderModal() {
        const av = StorageModule.state.avatar || StorageModule.normalizeAvatar(null);
        const wallet = StorageModule.getStickerWallet();

        const moneyPill = document.getElementById("avatarMoneyPill");
        if (moneyPill) {
          moneyPill.textContent = `🪙 ${PiggyBankUI.formatVND(wallet.available)}`;
          moneyPill.title = wallet.vocabEarned > 0
            ? `Quỹ khả dụng (Học: ${PiggyBankUI.formatVND(wallet.studyEarned)} + Vàng Từ Vựng: ${PiggyBankUI.formatVND(wallet.vocabEarned)} - Đã mua: ${PiggyBankUI.formatVND(wallet.spent)})`
            : "Quỹ tiết kiệm học tập khả dụng";
        }

        const countPill = document.getElementById("avatarOwnedCountPill");
        if (countPill) {
          let totalItems = 0, totalOwned = 0;
          Object.keys(APP_CONFIG.AVATAR_CATALOG || {}).forEach((k) => {
            totalItems += (APP_CONFIG.AVATAR_CATALOG[k] || []).length;
            totalOwned += ((av.owned && av.owned[k]) || []).length;
          });
          countPill.textContent = `${totalOwned}/${totalItems}`;
        }

        const stage = document.getElementById("avatarStageFigure");
        if (stage) {
          stage.innerHTML = this.buildFigureSVG(this.previewOverride, { animate: true, showShadow: true });
        }

        const tryBadge = document.getElementById("avatarTryonBadge");
        const tryText = document.getElementById("avatarTryonText");
        if (tryBadge && tryText) {
          if (this.previewOverride) {
            const it = this.getCatalogItem(this.previewOverride.cat, this.previewOverride.itemId);
            tryText.textContent = it ? `Thử: ${it.name}` : "Đang mặc thử";
            tryBadge.hidden = false;
          } else {
            tryBadge.hidden = true;
          }
        }

        const nameInput = document.getElementById("avatarNameInput");
        if (nameInput && nameInput.value !== av.name) {
          nameInput.value = av.name;
        }

        const deskToggle = document.getElementById("btnAvatarToggleDesk");
        if (deskToggle) {
          deskToggle.classList.toggle("active", Boolean(av.showOnDesk));
          deskToggle.textContent = av.showOnDesk ? "📌 Đang hiện ở góc" : "📌 Hiện ở góc";
        }

        const hairRow = document.getElementById("avatarHairColorRow");
        if (hairRow) {
          hairRow.innerHTML = Object.entries(APP_CONFIG.AVATAR_HAIR_COLORS).map(([k, v]) => `
            <button
              type="button"
              class="avatar-swatch ${k === av.hairColor ? "active" : ""}"
              data-av-hair-color="${k}"
              title="${v.name}"
              style="--sw-bg:${v.main};"
            ></button>
          `).join("");
          hairRow.querySelectorAll("[data-av-hair-color]").forEach((btn) => {
            btn.addEventListener("click", () => {
              StorageModule.updateAvatarMeta({ hairColor: btn.dataset.avHairColor });
              this.refreshAll();
            });
          });
        }

        const skinRow = document.getElementById("avatarSkinColorRow");
        if (skinRow) {
          skinRow.innerHTML = Object.entries(APP_CONFIG.AVATAR_SKIN_TONES).map(([k, v]) => `
            <button
              type="button"
              class="avatar-swatch ${k === av.skin ? "active" : ""}"
              data-av-skin="${k}"
              title="${v.name}"
              style="--sw-bg:${v.fill};"
            ></button>
          `).join("");
          skinRow.querySelectorAll("[data-av-skin]").forEach((btn) => {
            btn.addEventListener("click", () => {
              StorageModule.updateAvatarMeta({ skin: btn.dataset.avSkin });
              this.refreshAll();
            });
          });
        }

        this.backdrop.querySelectorAll("[data-avatar-cat]").forEach((btn) => {
          btn.classList.toggle("active", btn.dataset.avatarCat === this.activeCat);
        });

        const catWrap = document.getElementById("avatarCatWrap");
        const catCurrentLabel = document.getElementById("avatarCatCurrentLabel");
        const catToggleBtn = document.getElementById("btnToggleAvatarCatBar");
        const catToggleText = document.getElementById("avatarCatToggleText");
        const catToggleIcon = document.getElementById("avatarCatToggleIcon");
        const activeCatMeta = this.CAT_META.find((c) => c.id === this.activeCat) || this.CAT_META[0];
        if (catCurrentLabel && activeCatMeta) catCurrentLabel.textContent = activeCatMeta.label;
        if (catWrap) catWrap.classList.toggle("collapsed", Boolean(this.catBarCollapsed));
        if (catToggleBtn) catToggleBtn.setAttribute("aria-expanded", String(!this.catBarCollapsed));
        if (catToggleText) catToggleText.textContent = this.catBarCollapsed ? "Mở rộng" : "Thu gọn";
        if (catToggleIcon) catToggleIcon.textContent = this.catBarCollapsed ? "▾" : "▴";

        const cat = this.activeCat;
        const hairPaletteBar = document.getElementById("avatarHairPaletteBar");
        const hairPaletteSwatches = document.getElementById("avatarHairPaletteSwatches");
        const hairPaletteName = document.getElementById("avatarHairPaletteActiveName");
        if (hairPaletteBar && hairPaletteSwatches) {
          const isHairTab = cat === "hair";
          hairPaletteBar.hidden = !isHairTab;
          if (isHairTab) {
            const activeHairMeta = APP_CONFIG.AVATAR_HAIR_COLORS[av.hairColor] || APP_CONFIG.AVATAR_HAIR_COLORS.choco;
            if (hairPaletteName && activeHairMeta) hairPaletteName.textContent = activeHairMeta.name;
            hairPaletteSwatches.innerHTML = Object.entries(APP_CONFIG.AVATAR_HAIR_COLORS).map(([k, v]) => `
              <button
                type="button"
                class="avatar-hair-chip ${k === av.hairColor ? "active" : ""}"
                data-av-tab-hair-color="${k}"
                title="${v.name}"
                aria-label="Màu tóc ${v.name}"
                style="--sw-bg:${v.main}; --sw-dark:${v.dark}; --sw-hi:${v.hi};"
              ></button>
            `).join("");
            hairPaletteSwatches.querySelectorAll("[data-av-tab-hair-color]").forEach((btn) => {
              btn.addEventListener("click", () => {
                StorageModule.updateAvatarMeta({ hairColor: btn.dataset.avTabHairColor });
                this.refreshAll();
              });
            });
          }
        }

        const items = (APP_CONFIG.AVATAR_CATALOG && APP_CONFIG.AVATAR_CATALOG[cat]) || [];
        const ownedSet = new Set((av.owned && av.owned[cat]) || []);
        const equippedId = av.equipped ? av.equipped[cat] : null;
        const vb = this.getThumbViewBox(cat);

        const grid = document.getElementById("avatarGrid");
        grid.innerHTML = items.map((item) => {
          const isOwned = ownedSet.has(item.id);
          const isEquipped = isOwned && equippedId === item.id;
          const isTrying = Boolean(this.previewOverride && this.previewOverride.cat === cat && this.previewOverride.itemId === item.id);
          const canBuy = !isOwned && wallet.available >= item.price;

          const tierCls = item.tier ? ` tier-${item.tier}` : "";
          const tierPill = item.tier === "legend"
            ? `<span class="avatar-tier-pill legend">✧ Tuyệt phẩm</span>`
            : (item.tier === "rare" ? `<span class="avatar-tier-pill rare">✦ Cao cấp</span>` : "");

          const cardCls = (isEquipped ? "owned equipped" : (isTrying ? "trying" : (isOwned ? "owned" : "locked"))) + tierCls;
          const priceTxt = isOwned ? (isEquipped ? "Đang dùng" : "Đã có") : (item.price === 0 ? "Miễn phí" : PiggyBankUI.formatCompactVND(item.price));
          const reqCls = (isOwned || canBuy) ? "met" : "";

          const itemVb = this.getThumbViewBox(cat, item);
          const thumbSVG = this.buildFigureSVG({ cat, itemId: item.id }, {
            viewBox: itemVb,
            animate: false,
            showShadow: false
          });

          let actionHTML = "";
          if (isEquipped) {
            actionHTML = `<button type="button" class="sticker-action-btn equipped-btn" disabled>✓ Đang mặc</button>`;
          } else if (isOwned) {
            actionHTML = `<button type="button" class="sticker-action-btn equip-btn" data-av-equip="${escapeHTML(item.id)}">Mặc ngay</button>`;
          } else if (canBuy) {
            actionHTML = `<button type="button" class="sticker-action-btn buy-ready" data-av-buy="${escapeHTML(item.id)}">Mua · ${PiggyBankUI.formatCompactVND(item.price)}</button>`;
          } else {
            actionHTML = `<button type="button" class="sticker-action-btn locked-btn" data-av-try="${escapeHTML(item.id)}" title="Bấm để mặc thử trên nhân vật">${isTrying ? "Đang thử" : "Mặc thử"}</button>`;
          }

          return `
            <div class="avatar-item-card ${cardCls}">
              <button type="button" class="avatar-thumb-btn" data-av-preview="${escapeHTML(item.id)}" title="${isOwned ? "Bấm để mặc ngay" : "Bấm để mặc thử xem trước"}">
                ${thumbSVG}
              </button>
              <div class="avatar-item-name">${escapeHTML(item.name)}</div>
              ${tierPill}
              <div class="avatar-item-style">${escapeHTML(item.style || "")}</div>
              <div class="sticker-req ${reqCls}">${priceTxt}</div>
              ${actionHTML}
            </div>
          `;
        }).join("");

        grid.querySelectorAll("[data-av-preview]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.avPreview;
            if (ownedSet.has(id)) {
              this.previewOverride = null;
              StorageModule.equipAvatarItem(cat, id);
              this.refreshAll();
            } else {
              this.previewOverride = { cat, itemId: id };
              this.renderModal();
            }
          });
        });

        grid.querySelectorAll("[data-av-try]").forEach((btn) => {
          btn.addEventListener("click", () => {
            this.previewOverride = { cat, itemId: btn.dataset.avTry };
            this.renderModal();
            showToast("Đang mặc thử · Học thêm để mua nhé!");
          });
        });

        grid.querySelectorAll("[data-av-equip]").forEach((btn) => {
          btn.addEventListener("click", () => {
            this.previewOverride = null;
            StorageModule.equipAvatarItem(cat, btn.dataset.avEquip);
            this.refreshAll();
          });
        });

        grid.querySelectorAll("[data-av-buy]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const res = StorageModule.buyAvatarItem(cat, btn.dataset.avBuy);
            if (res.ok) {
              this.previewOverride = null;
              this.refreshAll();
              StickerShopUI.refreshAll();
              showToast(`Đã mua & mặc "${res.item.name}" cho bé!`);
            } else {
              showToast(res.reason);
            }
          });
        });
      },

      randomizeOwned() {
        const av = StorageModule.state.avatar || StorageModule.normalizeAvatar(null);
        Object.keys(av.owned).forEach((cat) => {
          const list = av.owned[cat] || [];
          if (list.length > 0) {
            av.equipped[cat] = list[Math.floor(Math.random() * list.length)];
          }
        });
        this.previewOverride = null;
        StorageModule.save();
        this.refreshAll();
        showToast("Đã phối nhanh một bộ dễ thương!");
      },

      // Dựng động các tab danh mục theo CAT_META (sau này thêm danh mục mới tự hiện tab!)
      renderCategoryTabs() {
        const tabsWrap = document.getElementById("avatarCatTabs");
        if (!tabsWrap || !Array.isArray(this.CAT_META)) return;
        const safe = (str) => String(str || "")
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
        tabsWrap.innerHTML = this.CAT_META.map((c) => `
          <button type="button" class="avatar-cat-tab ${c.id === this.activeCat ? "active" : ""}" data-avatar-cat="${safe(c.id)}">${safe(c.label)}</button>
        `).join("");
      },

      // Gắn toàn bộ sự kiện nút bấm & tương tác của Bé Mây
      bindEvents() {
        if (this._eventsBound) return;
        this._eventsBound = true;
        this.backdrop = ensureBeMayModalDOM();
        this.renderCategoryTabs();

        const btnOpen = document.getElementById("btnOpenAvatar");
        if (btnOpen) btnOpen.addEventListener("click", () => this.open());

        const btnDeskOpen = document.getElementById("btnAvatarDeskOpen");
        if (btnDeskOpen) btnDeskOpen.addEventListener("click", () => this.interactOnDesk());

        const deskNameBtn = document.getElementById("avatarDeskName");
        if (deskNameBtn) {
          deskNameBtn.addEventListener("click", () => this.open());
        }

        const deskStatusBtn = document.getElementById("avatarDeskStatusTag");
        if (deskStatusBtn) {
          deskStatusBtn.addEventListener("click", () => {
            this.interactOnDesk();
          });
        }

        const btnClose = document.getElementById("btnCloseAvatarModal");
        if (btnClose) btnClose.addEventListener("click", () => this.close());

        if (this.backdrop) {
          this.backdrop.addEventListener("click", (e) => {
            if (e.target.id === "avatarModal") this.close();
          });
        }

        const tabsWrap = document.getElementById("avatarCatTabs");
        if (tabsWrap) {
          tabsWrap.addEventListener("click", (e) => {
            const btn = e.target.closest("[data-avatar-cat]");
            if (!btn) return;
            this.activeCat = btn.dataset.avatarCat;
            this.previewOverride = null;
            this.renderModal();
          });
        }

        const btnResetTry = document.getElementById("btnAvatarResetTry");
        if (btnResetTry) {
          btnResetTry.addEventListener("click", () => {
            this.previewOverride = null;
            this.renderModal();
          });
        }

        const nameInput = document.getElementById("avatarNameInput");
        if (nameInput) {
          nameInput.addEventListener("input", (e) => {
            StorageModule.updateAvatarMeta({ name: e.target.value });
            const dn = document.getElementById("avatarDeskName");
            if (dn) dn.textContent = StorageModule.state.avatar.name;
          });
        }

        const btnToggleDesk = document.getElementById("btnAvatarToggleDesk");
        if (btnToggleDesk) {
          btnToggleDesk.addEventListener("click", () => {
            const next = !(StorageModule.state.avatar && StorageModule.state.avatar.showOnDesk);
            StorageModule.updateAvatarMeta({ showOnDesk: next });
            this.refreshAll();
            showToast(next ? "Đã đặt bé ở góc màn hình" : "Đã ẩn bé khỏi góc màn hình");
          });
        }

        const btnHideDesk = document.getElementById("btnHideAvatarDesk");
        if (btnHideDesk) {
          btnHideDesk.addEventListener("click", (e) => {
            e.stopPropagation();
            StorageModule.updateAvatarMeta({ showOnDesk: false });
            this.refreshAll();
            showToast("Đã ẩn bé · Bấm 'Hiện Bé Mây' trong góc sổ để mở lại");
          });
        }

        const btnRestoreDesk = document.getElementById("btnRestoreAvatarDesk");
        if (btnRestoreDesk) {
          btnRestoreDesk.addEventListener("click", () => {
            StorageModule.updateAvatarMeta({ showOnDesk: true });
            this.refreshAll();
            showToast("Bé Mây đã quay lại góc học tập!");
          });
        }

        const btnToggleCatBar = document.getElementById("btnToggleAvatarCatBar");
        if (btnToggleCatBar) {
          btnToggleCatBar.addEventListener("click", () => {
            this.catBarCollapsed = !this.catBarCollapsed;
            this.renderModal();
          });
        }

        const stepAvatarCat = (delta) => {
          const list = this.CAT_META;
          const idx = Math.max(0, list.findIndex((c) => c.id === this.activeCat));
          const nextIdx = (idx + delta + list.length) % list.length;
          this.activeCat = list[nextIdx].id;
          this.previewOverride = null;
          this.renderModal();
        };
        const btnCatPrev = document.getElementById("btnAvatarCatPrev");
        const btnCatNext = document.getElementById("btnAvatarCatNext");
        if (btnCatPrev) btnCatPrev.addEventListener("click", () => stepAvatarCat(-1));
        if (btnCatNext) btnCatNext.addEventListener("click", () => stepAvatarCat(1));

        const btnRandom = document.getElementById("btnAvatarRandom");
        if (btnRandom) {
          btnRandom.addEventListener("click", () => {
            this.randomizeOwned();
          });
        }
      }
  };

  window.AvatarUI = AvatarUI;
})();
