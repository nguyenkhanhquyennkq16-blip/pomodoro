/* ============================================================================
   TIỆM BÁNH MOCHI — HỆ THỐNG ĐỒ TRANG TRÍ TƯỜNG TINH TẾ THEO CẤP (Lv.1–Lv.40)
   - Nhiệm vụ 2 (Lv.1 → Lv.10): Phát triển dần từ tối giản đến ấm cúng trăng sao
   - Nhiệm vụ 3 (Lv.11 → Lv.20): Bộ trang trí chủ đề riêng biệt cho từng cấp:
     + Lv.11 (Lá Phong): Cành phong thu, vòng lá phong, kệ bí ngô & hạt dẻ
     + Lv.12 (Gió Biển): Lưới sao biển, cờ vỏ sò, phao pastel, kệ vỏ ốc
     + Lv.13 (Lồng Đèn): Cành trúc sen, chuỗi lồng đèn giấy, quạt giấy, đèn gỗ
     + Lv.14 (Tuyết Rơi): Cành thông tuyết, vòng nguyệt quế tuyết, tất len pastel
     + Lv.15 (Nhà Kính): Dây thường xuân, chậu treo thủy tinh, giỏ cây mây, bình tưới
     + Lv.16 (Chanh Vàng): Cành chanh tươi, cờ gốm Ý, tranh lát chanh, đĩa gốm treo
     + Lv.17 (Đom Đóm): Dương xỉ đêm, đèn đom đóm, lọ đom đóm phát sáng, lọ thảo mộc
     + Lv.18 (Hội Chợ): Ruy-băng xoắn, cờ cầu vồng kẹo, khung đu quay kẹo bông, bảng vé
     + Lv.19 (Thiên Văn): Bụi tinh vân, dây chòm sao, bản đồ sao tròn, mô hình sao Thổ
     + Lv.20 (Hoàng Cung): Rèm nhung tua vàng, dải ngọc vương miện, khiên hoàng gia, đèn nến
   - Nét vẽ pastel viền nâu ấm dịu, nằm gọn vùng tường thoáng (không che nhân vật/chữ)
   ============================================================================ */
(function (global) {
  function getCat() {
    return global.CozyCafeCatalog || {
      roundRect: (ctx, x, y, w, h) => { ctx.beginPath(); ctx.rect(x, y, w, h); },
      drawStar: () => {},
      drawHeart: () => {}
    };
  }

  /* ==========================================================================
     VẼ ĐỒ TRANG TRÍ TƯỜNG TRÊN CANVAS CHÍNH CỦA TIỆM BÁNH (Lv.1–Lv.40)
     ========================================================================== */
  function drawWallDecor(ctx, opts) {
    const { w, counterY, chefX, t, theme } = opts;
    if (!theme) return;
    const cat = getCat();
    const lvl = Math.max(1, Number(theme.level || 1));

    const winCx = w * 0.56;
    const winW = 142;
    const winLeft = winCx - winW * 0.52;
    const winRight = winCx + winW * 0.52;
    const lampAX = w < 580 ? 44 : 172;
    const lampBX = chefX - 44;

    ctx.save();

    // ------------------------------------------------------------------------
    // 1. TRANG TRÍ 2 GÓC TRẦN (Lv.2–Lv.20)
    // ------------------------------------------------------------------------
    if (lvl >= 2) {
      if (lvl === 12) {
        _drawCornerSeaNet(ctx, cat, 0, 22, 1, theme);
        _drawCornerSeaNet(ctx, cat, w, 22, -1, theme);
      } else if (lvl === 18) {
        _drawCornerCarnivalRibbons(ctx, 0, 22, 1, t, theme);
        _drawCornerCarnivalRibbons(ctx, w, 22, -1, t + 0.9, theme);
      } else if (lvl === 19) {
        _drawCornerStarDust(ctx, cat, 0, 22, 1, t);
        _drawCornerStarDust(ctx, cat, w, 22, -1, t + 1.1);
      } else if (lvl === 20 || lvl === 30) {
        _drawCornerRoyalDrape(ctx, cat, 0, 22, 1, theme);
        _drawCornerRoyalDrape(ctx, cat, w, 22, -1, theme);
      } else if (lvl === 21 || lvl === 27) {
        _drawCornerBrassBracket(ctx, cat, 0, 22, 1, t, lvl === 27);
        _drawCornerBrassBracket(ctx, cat, w, 22, -1, t + 0.7, lvl === 27);
      } else if (lvl === 22) {
        _drawCornerPearlCoral(ctx, 0, 22, 1, t);
        _drawCornerPearlCoral(ctx, w, 22, -1, t + 0.8);
      } else if (lvl === 24) {
        _drawCornerVinylAccent(ctx, 0, 22, 1, t);
        _drawCornerVinylAccent(ctx, w, 22, -1, t + 0.6);
      } else if (lvl === 25) {
        _drawCornerDesertMacrame(ctx, 0, 22, 1);
        _drawCornerDesertMacrame(ctx, w, 22, -1);
      } else if (lvl === 28) {
        _drawCornerAmethystCluster(ctx, cat, 0, 22, 1, t);
        _drawCornerAmethystCluster(ctx, cat, w, 22, -1, t + 0.9);
      } else if (lvl === 31) {
        _drawCornerPostRibbon(ctx, 0, 22, 1);
        _drawCornerPostRibbon(ctx, w, 22, -1);
      } else if (lvl === 32) {
        _drawCornerYarnPom(ctx, 0, 22, 1, t);
        _drawCornerYarnPom(ctx, w, 22, -1, t + 0.7);
      } else if (lvl === 33) {
        _drawCornerPressedFern(ctx, 0, 22, 1, t);
        _drawCornerPressedFern(ctx, w, 22, -1, t + 0.8);
      } else if (lvl === 34) {
        _drawCornerCinemaCurtain(ctx, 0, 22, 1);
        _drawCornerCinemaCurtain(ctx, w, 22, -1);
      } else if (lvl === 35) {
        _drawCornerWashiWave(ctx, 0, 22, 1);
        _drawCornerWashiWave(ctx, w, 22, -1);
      } else if (lvl === 36) {
        _drawCornerTulipCarving(ctx, 0, 22, 1);
        _drawCornerTulipCarving(ctx, w, 22, -1);
      } else if (lvl === 37) {
        _drawCornerPrismMosaic(ctx, 0, 22, 1, t);
        _drawCornerPrismMosaic(ctx, w, 22, -1, t + 0.8);
      } else if (lvl === 38) {
        _drawCornerAlpinePine(ctx, 0, 22, 1, t);
        _drawCornerAlpinePine(ctx, w, 22, -1, t + 0.7);
      } else if (lvl === 39) {
        _drawCornerCitrusBough(ctx, 0, 22, 1, t);
        _drawCornerCitrusBough(ctx, w, 22, -1, t + 0.9);
      } else if (lvl >= 40) {
        _drawCornerCloudHalo(ctx, cat, 0, 22, 1, t);
        _drawCornerCloudHalo(ctx, cat, w, 22, -1, t + 1.0);
      } else {
        const vineStyle = {
          isSakura: (lvl === 6 || lvl === 3),
          isLavender: (lvl === 7),
          isAutumn: (lvl === 11),
          isBambooLotus: (lvl === 13),
          isSnowPine: (lvl === 14),
          isGreenhouse: (lvl === 15),
          isLemon: (lvl === 16),
          isFireflyFern: (lvl === 17),
          isCamellia: (lvl === 29),
          isOliveClay: (lvl === 26),
          isLibraryIvy: (lvl === 23)
        };
        _drawCornerVine(ctx, 0, 22, 1, t, theme, vineStyle);
        _drawCornerVine(ctx, w, 22, -1, t + 0.8, theme, vineStyle);
      }
    }

    // ------------------------------------------------------------------------
    // 2. DÂY TREO TRÊN TRẦN (2 NHỊP GIỮA ĐÈN & CỬA SỔ — Lv.3–Lv.20)
    // ------------------------------------------------------------------------
    if (lvl >= 3 && w >= 540) {
      const spans = [];
      if (winLeft - 10 - (lampAX + 16) > 70) spans.push({ x1: lampAX + 16, x2: winLeft - 10, sag: 18, phase: 0 });
      if (lampBX - 16 - (winRight + 10) > 60) spans.push({ x1: winRight + 10, x2: lampBX - 16, sag: 15, phase: 0.7 });

      spans.forEach((sp) => {
        if (lvl === 13) {
          _drawLanternGarland(ctx, sp.x1, sp.x2, 24, sp.sag, t + sp.phase);
        } else if (lvl === 14) {
          _drawPineSnowGarland(ctx, sp.x1, sp.x2, 24, sp.sag, t + sp.phase);
        } else if (lvl === 15) {
          _drawGreenhouseGarland(ctx, sp.x1, sp.x2, 24, sp.sag, t + sp.phase);
        } else if (lvl === 19) {
          _drawConstellationGarland(ctx, cat, sp.x1, sp.x2, 25, sp.sag + 3, t + sp.phase);
        } else if (lvl === 20) {
          _drawRoyalPearlGarland(ctx, cat, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 22) {
          _drawPearlBubbleGarland(ctx, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 24 || lvl === 30) {
          _drawMusicNoteGarland(ctx, cat, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase, lvl === 30);
        } else if (lvl === 25) {
          _drawLanternGarland(ctx, sp.x1, sp.x2, 24, sp.sag, t + sp.phase);
        } else if (lvl === 27) {
          _drawGearGarland(ctx, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 28) {
          _drawPotionCrystalGarland(ctx, cat, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 29) {
          _drawCamelliaCordGarland(ctx, sp.x1, sp.x2, 24, sp.sag + 1, t + sp.phase);
        } else if (lvl === 31) {
          _drawMailGarland(ctx, cat, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 32) {
          _drawPomPomGarland(ctx, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 33) {
          _drawPressedFlowerGarland(ctx, cat, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 34) {
          _drawFilmstripGarland(ctx, cat, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 35) {
          _drawOrigamiCraneGarland(ctx, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 36) {
          _drawWindmillGarland(ctx, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 37) {
          _drawPrismDiamondGarland(ctx, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 38) {
          _drawGondolaCableGarland(ctx, cat, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl === 39) {
          _drawCitrusSliceGarland(ctx, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else if (lvl >= 40) {
          _drawRainbowCloudGarland(ctx, cat, sp.x1, sp.x2, 24, sp.sag + 2, t + sp.phase);
        } else {
          const withStars = lvl >= 5;
          const customPalette = lvl === 11 ? ["#E3956B", "#F2BE78", "#D98A78", "#EED6A8"]
            : lvl === 12 ? ["#A8D5E2", "#FFFDF8", "#BCE3E0", "#FCE7A9"]
            : lvl === 16 ? ["#F5DB7B", "#9EC8E6", "#FFFDF8", "#BCE0B4"]
            : lvl === 18 ? ["#F5BBD2", "#FCE494", "#BCE0B8", "#BDD8F2", "#DCC6EE"]
            : lvl === 21 ? ["#E8C372", "#C98F7D", "#FFF8EC", "#DFBA8C"]
            : lvl === 23 ? ["#C5DBC0", "#E8C5B0", "#AFC2D1", "#F5DFAA"]
            : lvl === 26 ? ["#DF9C82", "#FFF6EA", "#B8CFA2", "#E8C3A4"]
            : null;
          _drawBuntingGarland(ctx, cat, sp.x1, sp.x2, 24, sp.sag, theme, withStars, t + sp.phase, customPalette);
        }
      });
    }

    // ------------------------------------------------------------------------
    // 3. DÂY ĐÈN ĐOM ĐÓM ẤM (FAIRY LIGHTS) (Lv.8–Lv.20, trừ Lv.13 & Lv.19 đã có ánh sáng riêng)
    // ------------------------------------------------------------------------
    if (lvl >= 8 && lvl !== 13 && lvl !== 19 && w >= 540) {
      const leftStart = lampAX + 14;
      const leftEnd = winLeft - 8;
      const rightStart = winRight + 8;
      const rightEnd = lampBX - 14;
      if (leftEnd - leftStart > 70) {
        _drawFairyLights(ctx, leftStart, leftEnd, 27, 25, t, theme);
      }
      if (rightEnd - rightStart > 60) {
        _drawFairyLights(ctx, rightStart, rightEnd, 27, 22, t + 1.2, theme);
      }
    }

    // ------------------------------------------------------------------------
    // 4. POCKET B — TƯỜNG GIỮA-PHẢI (giữa Cửa Sổ & Đầu Bếp)
    //    - Lv.2–Lv.4: Khung tranh pastel mini
    //    - Lv.5–Lv.20: Bảng Chứng Nhận Cấp Quán (nâng cấp khung & vương miện ở Lv.20)
    // ------------------------------------------------------------------------
    if (w >= 660) {
      const pocketBCx = Math.round((winRight + (chefX - 28)) / 2);
      const pocketBCy = Math.min(126, counterY - 128);
      if (pocketBCx - winRight >= 36 && (chefX - 28) - pocketBCx >= 34) {
        if (lvl >= 2 && lvl <= 4) {
          _drawFramedMiniArt(ctx, cat, pocketBCx, pocketBCy, lvl, theme);
        } else if (lvl >= 5) {
          _drawLevelPlaque(ctx, cat, pocketBCx, pocketBCy, lvl, theme, t);
        }
      }
    }

    // ------------------------------------------------------------------------
    // 5. POCKET A — TƯỜNG TRÁI DƯỚI KỆ (x = 54, y = 148)
    //    Mỗi cấp Lv.11–Lv.20 có 1 món trang trí chủ đề độc bản!
    // ------------------------------------------------------------------------
    if (w >= 660) {
      const ax = 54;
      const ay = 146;
      if (lvl >= 4 && lvl <= 6) _drawMiniTrophyLedge(ctx, cat, ax, ay + 2, theme);
      else if (lvl === 7 || lvl === 8) _drawDriedFlowerBundle(ctx, cat, ax, ay - 2, lvl, theme);
      else if (lvl === 9 || lvl === 10) _drawMiniWallCalendar(ctx, cat, ax, ay - 2, lvl, theme);
      else if (lvl === 11) _drawAutumnWreath(ctx, ax, ay - 2);
      else if (lvl === 12) _drawSeaLifebuoy(ctx, ax, ay - 2);
      else if (lvl === 13) _drawPaperFanWall(ctx, ax, ay - 2);
      else if (lvl === 14) _drawSnowWreath(ctx, ax, ay - 2);
      else if (lvl === 15) _drawHangingPlanter(ctx, cat, ax, ay - 6, t);
      else if (lvl === 16) _drawLemonArtFrame(ctx, cat, ax, ay - 2);
      else if (lvl === 17) _drawFireflyJarWall(ctx, cat, ax, ay - 2, t);
      else if (lvl === 18) _drawCarnivalMedallion(ctx, cat, ax, ay - 2, t);
      else if (lvl === 19) _drawStarChartFrame(ctx, cat, ax, ay - 2, t);
      else if (lvl === 20) _drawRoyalCrest(ctx, cat, ax, ay - 2);
      else if (lvl === 21) _drawTrainDepartureBoard(ctx, cat, ax, ay - 2);
      else if (lvl === 22) _drawCoralPearlShadowbox(ctx, cat, ax, ay - 2);
      else if (lvl === 23) _drawMiniBookcaseArch(ctx, cat, ax, ay - 2);
      else if (lvl === 24) _drawWallVinylDisplay(ctx, cat, ax, ay - 2, t);
      else if (lvl === 25) _drawDesertMacrameWall(ctx, ax, ay - 2);
      else if (lvl === 26) _drawStudioClayPlateWall(ctx, ax, ay - 2);
      else if (lvl === 27) _drawCompassBlueprintWall(ctx, cat, ax, ay - 2, t);
      else if (lvl === 28) _drawAlchemyHerbChartWall(ctx, cat, ax, ay - 2, t);
      else if (lvl === 29) _drawOnsenNorenWall(ctx, cat, ax, ay - 2);
      else if (lvl === 30) _drawMusicBoxCrestWall(ctx, cat, ax, ay - 2, t);
      else if (lvl === 31) _drawPostPigeonholeWall(ctx, cat, ax, ay - 2);
      else if (lvl === 32) _drawYarnCubbyWall(ctx, cat, ax, ay - 2);
      else if (lvl === 33) _drawHerbariumFrameWall(ctx, cat, ax, ay - 2);
      else if (lvl === 34) _drawCinemaPosterWall(ctx, cat, ax, ay - 2, t);
      else if (lvl === 35) _drawKakejikuScrollWall(ctx, cat, ax, ay - 2);
      else if (lvl === 36) _drawDelftTileWall(ctx, cat, ax, ay - 2);
      else if (lvl === 37) _drawStainedSunburstWall(ctx, ax, ay - 2, t);
      else if (lvl === 38) _drawCrossedSkisWall(ctx, cat, ax, ay - 2);
      else if (lvl === 39) _drawTerraceTileMosaicWall(ctx, cat, ax, ay - 2);
      else if (lvl >= 40) _drawCloudPalaceCrestWall(ctx, cat, ax, ay - 2, t);
    }

    // ------------------------------------------------------------------------
    // 6. POCKET C — TƯỜNG PHẢI DƯỚI BIỂN QUÁN (trên máy pha cà phê)
    //    Mỗi cấp Lv.11–Lv.20 có món decor riêng đồng bộ chủ đề!
    // ------------------------------------------------------------------------
    if (w >= 720) {
      const cx = w - 46;
      const cy = 136;
      if (cx - (chefX + 28) >= 24) {
        if (lvl >= 4 && lvl <= 8) _drawMiniMenuBoard(ctx, cat, cx, cy, theme);
        else if (lvl === 9 || lvl === 10) _drawHangingMugRack(ctx, cat, cx, cy, theme);
        else if (lvl === 11) _drawAutumnShelfRight(ctx, cat, cx, cy);
        else if (lvl === 12) _drawShellShelfRight(ctx, cat, cx, cy);
        else if (lvl === 13) _drawWallWoodLantern(ctx, cat, cx, cy, t);
        else if (lvl === 14) _drawWinterStocking(ctx, cat, cx, cy);
        else if (lvl === 15) _drawGreenhouseToolShelf(ctx, cat, cx, cy);
        else if (lvl === 16) _drawCeramicPlatesWall(ctx, cx, cy);
        else if (lvl === 17) _drawFireflyHerbRack(ctx, cat, cx, cy, t);
        else if (lvl === 18) _drawCarnivalTicketBoard(ctx, cat, cx, cy);
        else if (lvl === 19) _drawSaturnMobile(ctx, cat, cx, cy, t);
        else if (lvl === 20) _drawRoyalCandleSconce(ctx, cx, cy, t);
        else if (lvl === 21) _drawRailwayBellRack(ctx, cat, cx, cy);
        else if (lvl === 22) _drawHangingJellyOrb(ctx, cx, cy, t);
        else if (lvl === 23) _drawLibrarySconceShelf(ctx, cat, cx, cy, t);
        else if (lvl === 24) _drawRetroCassetteShelf(ctx, cat, cx, cy);
        else if (lvl === 25) _drawMoroccanStarSconce(ctx, cat, cx, cy, t);
        else if (lvl === 26) _drawClayVaseLedgeRight(ctx, cat, cx, cy);
        else if (lvl === 27) _drawClockworkWallGears(ctx, cx, cy, t);
        else if (lvl === 28) _drawPotionShelfRight(ctx, cat, cx, cy, t);
        else if (lvl === 29) _drawCamelliaScrollWall(ctx, cat, cx, cy);
        else if (lvl === 30) _drawMusicBoxChimeSconce(ctx, cat, cx, cy, t);
        else if (lvl === 31) _drawWaxSealStampBoard(ctx, cat, cx, cy);
        else if (lvl === 32) _drawEmbroideryHoopWall(ctx, cx, cy);
        else if (lvl === 33) _drawButterflyShadowbox(ctx, cat, cx, cy);
        else if (lvl === 34) _drawFilmReelWall(ctx, cx, cy, t);
        else if (lvl === 35) _drawOrigamiShelfWall(ctx, cat, cx, cy);
        else if (lvl === 36) _drawWoodToyShelfWall(ctx, cat, cx, cy);
        else if (lvl === 37) _drawGlassBottleLedgeWall(ctx, cat, cx, cy, t);
        else if (lvl === 38) _drawAlpineMittenRackWall(ctx, cat, cx, cy);
        else if (lvl === 39) _drawWroughtIronPlanterWall(ctx, cx, cy);
        else if (lvl >= 40) _drawCelestialBellChimeWall(ctx, cat, cx, cy, t);
      }
    }

    // ------------------------------------------------------------------------
    // 7. VẬT TREO TINH TẾ CẠNH CỬA SỔ (Lv.6–Lv.20)
    // ------------------------------------------------------------------------
    if (w >= 620) {
      const charmX = winRight + 13;
      const charmY = 54;
      if (lvl >= 6 && lvl <= 9) _drawWindChime(ctx, cat, charmX, charmY, t, theme);
      else if (lvl === 10 || lvl === 19) _drawCelestialCharm(ctx, cat, charmX, charmY, t, theme);
      else if (lvl === 11) _drawAcornCharm(ctx, charmX, charmY, t);
      else if (lvl === 12) _drawShellCharm(ctx, cat, charmX, charmY, t);
      else if (lvl === 13) _drawTasselCharm(ctx, charmX, charmY, t, "#E69092", "#F5CF6B");
      else if (lvl === 14) _drawSnowflakeCharm(ctx, charmX, charmY, t);
      else if (lvl === 15 || lvl === 16) _drawBotanicalCharm(ctx, charmX, charmY, t, lvl === 16);
      else if (lvl === 17) _drawFireflyDropCharm(ctx, charmX, charmY, t);
      else if (lvl === 18) _drawCandyStarCharm(ctx, cat, charmX, charmY, t);
      else if (lvl === 20) _drawTasselCharm(ctx, charmX, charmY, t, "#F2CA6B", "#E899AB");
      else if (lvl === 21) _drawTrainTicketCharm(ctx, cat, charmX, charmY, t);
      else if (lvl === 22) _drawPearlDropCharm(ctx, charmX, charmY, t);
      else if (lvl === 23) _drawTasselCharm(ctx, charmX, charmY, t, "#9EB39A", "#F2CC74");
      else if (lvl === 24) _drawMusicNoteCharm(ctx, charmX, charmY, t, "#DF9C8E");
      else if (lvl === 25) _drawCelestialCharm(ctx, cat, charmX, charmY, t, theme);
      else if (lvl === 26) _drawClayBellCharm(ctx, charmX, charmY, t);
      else if (lvl === 27) _drawBrassGearCharm(ctx, charmX, charmY, t);
      else if (lvl === 28) _drawCrystalPendulumCharm(ctx, charmX, charmY, t);
      else if (lvl === 29) _drawCamelliaEmaCharm(ctx, cat, charmX, charmY, t);
      else if (lvl === 30) _drawMusicNoteCharm(ctx, charmX, charmY, t, "#F2CA6B");
      else if (lvl === 31) _drawAirmailCharm(ctx, cat, charmX, charmY, t);
      else if (lvl === 32) _drawYarnBallCharm(ctx, charmX, charmY, t);
      else if (lvl === 33) _drawButterflyCharm(ctx, charmX, charmY, t);
      else if (lvl === 34) _drawClapperboardCharm(ctx, cat, charmX, charmY, t);
      else if (lvl === 35) _drawOrigamiCraneCharm(ctx, charmX, charmY, t);
      else if (lvl === 36) _drawPinwheelCharm(ctx, charmX, charmY, t);
      else if (lvl === 37) _drawSuncatcherCharm(ctx, cat, charmX, charmY, t);
      else if (lvl === 38) _drawGondolaCharm(ctx, cat, charmX, charmY, t);
      else if (lvl === 39) _drawOrangeSliceCharm(ctx, charmX, charmY, t);
      else if (lvl >= 40) _drawPegasusWingCharm(ctx, cat, charmX, charmY, t);
    }

    ctx.restore();
  }

  /* ==========================================================================
     PHẦN A: 2 GÓC TRẦN (VINE + 4 KIỂU GÓC ĐẶC BIỆT CHO LV.12, 18, 19, 20)
     ========================================================================== */
  function _drawCornerVine(ctx, edgeX, topY, dir, t, theme, opts) {
    const sway = Math.sin(t * 1.15) * 1.6;
    const leafA = opts.isAutumn ? "#E09A6E"
      : opts.isSnowPine ? "#94B3A4"
      : opts.isBambooLotus ? "#98BC91"
      : opts.isFireflyFern ? "#7CA382"
      : "#9EC197";
    const leafB = opts.isAutumn ? "#F0C27E"
      : opts.isSnowPine ? "#EAF3FA"
      : opts.isGreenhouse ? "#B5D9AA"
      : opts.isFireflyFern ? "#9EC09C"
      : "#B9D6B0";
    const bloom = opts.isLavender ? "#CDB8E6"
      : opts.isSakura ? "#F6C2D1"
      : opts.isLemon ? "#F7DC6F"
      : opts.isSnowPine ? "#E896A0"
      : opts.isBambooLotus ? "#F5B8C6"
      : opts.isFireflyFern ? "#FCE894"
      : opts.isCamellia ? "#E68292"
      : opts.isOliveClay ? "#E5A488"
      : opts.isLibraryIvy ? "#F2D598"
      : (theme.awningA || "#F4C8D4");

    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.strokeStyle = opts.isAutumn ? "#B8855E" : "#85A17E";
    ctx.lineWidth = 1.6;
    ctx.lineCap = "round";

    ctx.beginPath();
    ctx.moveTo(edgeX, topY + 2);
    ctx.quadraticCurveTo(edgeX + dir * 22, topY + 14, edgeX + dir * 48, topY + 7 + sway * 0.4);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(edgeX + dir * 4, topY + 4);
    ctx.quadraticCurveTo(edgeX + dir * 13, topY + 40, edgeX + dir * 7 + sway * 0.6, topY + 78);
    ctx.stroke();

    const leaves = [
      { x: edgeX + dir * 14, y: topY + 9,  a: dir * 0.45, c: leafA },
      { x: edgeX + dir * 28, y: topY + 12, a: -dir * 0.35, c: leafB },
      { x: edgeX + dir * 40, y: topY + 8,  a: dir * 0.3,  c: leafA },
      { x: edgeX + dir * 11, y: topY + 28, a: dir * 0.65, c: leafB },
      { x: edgeX + dir * 12, y: topY + 48, a: -dir * 0.45, c: leafA },
      { x: edgeX + dir * 9,  y: topY + 67, a: dir * 0.55, c: leafB }
    ];

    ctx.strokeStyle = opts.isAutumn ? "#966948" : "#6F8869";
    ctx.lineWidth = 0.9;
    leaves.forEach((lf) => {
      ctx.fillStyle = lf.c;
      ctx.beginPath();
      ctx.ellipse(lf.x, lf.y, 6, 3.1, lf.a, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    });

    if (opts.isSakura || opts.isLavender || opts.isLemon || opts.isSnowPine || opts.isBambooLotus || opts.isFireflyFern || theme.level >= 3) {
      const buds = [
        [edgeX + dir * 20, topY + 14],
        [edgeX + dir * 35, topY + 11],
        [edgeX + dir * 12, topY + 38]
      ];
      buds.forEach(([bx, by], idx) => {
        ctx.fillStyle = bloom;
        if (opts.isLemon) {
          ctx.beginPath(); ctx.ellipse(bx, by, 4.4, 3.2, dir * 0.3, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#A38A3A"; ctx.lineWidth = 0.85; ctx.stroke();
        } else if (opts.isFireflyFern) {
          ctx.save();
          ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2.6 + idx);
          ctx.beginPath(); ctx.arc(bx, by, 4.2, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(bx, by, opts.isSakura ? 4.2 : 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#FFF7DC";
          ctx.beginPath(); ctx.arc(bx, by, 1.3, 0, Math.PI * 2); ctx.fill();
        }
      });
    }
    ctx.restore();
  }

  function _drawCornerSeaNet(ctx, cat, edgeX, topY, dir, theme) {
    ctx.save();
    ctx.globalAlpha = 0.82;
    ctx.strokeStyle = "#B8A58F";
    ctx.lineWidth = 1.1;
    for (let i = 1; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(edgeX, topY + i * 18);
      ctx.quadraticCurveTo(edgeX + dir * (i * 12), topY + i * 14, edgeX + dir * (i * 17), topY + 2);
      ctx.stroke();
    }
    ctx.fillStyle = "#F4B4A2";
    ctx.strokeStyle = "#8C6355";
    ctx.lineWidth = 1;
    cat.drawStar(ctx, edgeX + dir * 16, topY + 18, 6.5);
    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath(); ctx.arc(edgeX + dir * 32, topY + 10, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawCornerCarnivalRibbons(ctx, edgeX, topY, dir, t, theme) {
    const sway = Math.sin(t * 1.8) * 2.5;
    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#F3B6CC";
    ctx.beginPath();
    ctx.moveTo(edgeX + dir * 10, topY + 2);
    ctx.bezierCurveTo(edgeX + dir * 24, topY + 20, edgeX + dir * 4, topY + 38, edgeX + dir * 16 + sway, topY + 58);
    ctx.stroke();

    ctx.strokeStyle = "#FCE08B";
    ctx.beginPath();
    ctx.moveTo(edgeX + dir * 24, topY + 2);
    ctx.bezierCurveTo(edgeX + dir * 34, topY + 18, edgeX + dir * 16, topY + 30, edgeX + dir * 28 - sway * 0.6, topY + 44);
    ctx.stroke();

    ctx.fillStyle = "#C5DFF6";
    ctx.strokeStyle = "#7D665A";
    ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(edgeX + dir * 13, topY + 16, 7.5, 9, dir * 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawCornerStarDust(ctx, cat, edgeX, topY, dir, t) {
    ctx.save();
    ctx.strokeStyle = "rgba(180, 168, 214, 0.55)";
    ctx.lineWidth = 1;
    const pts = [
      [edgeX + dir * 12, topY + 42],
      [edgeX + dir * 24, topY + 26],
      [edgeX + dir * 38, topY + 36]
    ];
    ctx.beginPath();
    pts.forEach(([px, py]) => {
      ctx.moveTo(px, topY + 2); ctx.lineTo(px, py);
    });
    ctx.stroke();
    pts.forEach(([px, py], i) => {
      ctx.fillStyle = i === 1 ? "#F7DF8A" : "#D6E8F8";
      ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 2.4 + i);
      cat.drawStar(ctx, px, py, i === 1 ? 5.2 : 3.8);
    });
    ctx.restore();
  }

  function _drawCornerRoyalDrape(ctx, cat, edgeX, topY, dir, theme) {
    ctx.save();
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = "#F1C6CE";
    ctx.strokeStyle = "#B88C46";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(edgeX, topY);
    ctx.lineTo(edgeX + dir * 56, topY);
    ctx.quadraticCurveTo(edgeX + dir * 34, topY + 30, edgeX + dir * 14, topY + 46);
    ctx.quadraticCurveTo(edgeX + dir * 16, topY + 66, edgeX, topY + 76);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    ctx.strokeStyle = "#DFB357";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(edgeX, topY + 42);
    ctx.quadraticCurveTo(edgeX + dir * 10, topY + 46, edgeX + dir * 15, topY + 44);
    ctx.stroke();
    ctx.fillStyle = "#F5CF6B";
    ctx.beginPath(); ctx.arc(edgeX + dir * 15, topY + 48, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  /* ==========================================================================
     PHẦN B: DÂY TREO TRÊN TRẦN (BUNTING, LANTERNS, SNOW PINE, GREENHOUSE, CONSTELLATION, ROYAL)
     ========================================================================== */
  function _drawBuntingGarland(ctx, cat, x1, x2, yTop, sag, theme, withStars, t, customPalette) {
    const span = x2 - x1;
    const count = Math.max(4, Math.min(7, Math.floor(span / 28)));
    const midX = (x1 + x2) / 2;
    const ctrlY = yTop + sag * 2;
    const colors = customPalette || [theme.awningA || "#F3CAD2", theme.lampA || "#FCE8B4", "#D5E7D0", "#D7E6F4"];

    ctx.save();
    ctx.globalAlpha = 0.86;
    ctx.strokeStyle = "#B59C86";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(x1, yTop);
    ctx.quadraticCurveTo(midX, ctrlY, x2, yTop);
    ctx.stroke();

    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop;
      const sway = Math.sin(t * 1.6 + i) * 0.05;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(sway);

      if (withStars && i % 2 === 0) {
        ctx.fillStyle = "#F5D276";
        ctx.strokeStyle = "#9C7B48";
        ctx.lineWidth = 0.9;
        cat.drawStar(ctx, 0, 7, 5.8);
      } else {
        ctx.fillStyle = colors[i % colors.length];
        ctx.strokeStyle = "#9C826E";
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(-6.2, 0); ctx.lineTo(6.2, 0); ctx.lineTo(0, 12.5); ctx.closePath();
        ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function _drawLanternGarland(ctx, x1, x2, yTop, sag, t) {
    const span = x2 - x1;
    const count = Math.max(3, Math.min(5, Math.floor(span / 38)));
    const midX = (x1 + x2) / 2;
    const ctrlY = yTop + sag * 2;
    ctx.save();
    ctx.strokeStyle = "#A3836E";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop);
    ctx.stroke();

    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const lx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const ly = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 9;
      const glow = 0.65 + 0.35 * Math.sin(t * 2 + i);
      const halo = ctx.createRadialGradient(lx, ly, 2, lx, ly, 16);
      halo.addColorStop(0, `rgba(255, 218, 138, ${0.42 * glow})`);
      halo.addColorStop(1, "rgba(255, 218, 138, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(lx, ly, 16, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = i % 2 === 0 ? "#FBD58E" : "#F2A59E";
      ctx.strokeStyle = "#7D5245";
      ctx.lineWidth = 1.15;
      ctx.beginPath(); ctx.ellipse(lx, ly, 7.2, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8C6046";
      ctx.fillRect(lx - 3.5, ly - 10, 7, 2.2);
      ctx.fillRect(lx - 3, ly + 8, 6, 2);
      ctx.strokeStyle = "#D49B54"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(lx, ly + 10); ctx.lineTo(lx, ly + 15); ctx.stroke();
    }
    ctx.restore();
  }

  function _drawPineSnowGarland(ctx, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2;
    const ctrlY = yTop + sag * 2;
    const steps = Math.max(6, Math.floor((x2 - x1) / 18));
    ctx.save();
    ctx.strokeStyle = "#7E9E8B";
    ctx.lineWidth = 3.2;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop);
    ctx.stroke();

    for (let i = 1; i < steps; i++) {
      const u = i / steps;
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop;
      ctx.fillStyle = i % 3 === 0 ? "#FFFFFF" : i % 3 === 1 ? "#E898A2" : "#FCE69E";
      ctx.beginPath(); ctx.arc(px, py + 2.5, i % 3 === 0 ? 3.2 : 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function _drawGreenhouseGarland(ctx, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2;
    const ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.floor((x2 - x1) / 24));
    ctx.save();
    ctx.strokeStyle = "#85AA80";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop);
    ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop;
      ctx.fillStyle = i % 2 === 0 ? "#9CC294" : "#B9D9AE";
      ctx.strokeStyle = "#698563"; ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.ellipse(px - 3, py + 4, 4.5, 2.3, -0.5, 0, Math.PI * 2);
      ctx.ellipse(px + 3, py + 5, 4.5, 2.3, 0.5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      if (i === Math.ceil(count / 2)) {
        ctx.fillStyle = "rgba(255,253,249,0.75)";
        ctx.beginPath(); ctx.arc(px, py + 15, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#95BC8E";
        ctx.beginPath(); ctx.arc(px, py + 16, 2.6, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  function _drawConstellationGarland(ctx, cat, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2;
    const ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 30)));
    ctx.save();
    ctx.strokeStyle = "rgba(218, 198, 134, 0.65)";
    ctx.lineWidth = 1.1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop);
    ctx.stroke();
    ctx.setLineDash([]);

    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + (i % 2 === 0 ? 5 : 0);
      const twinkle = 0.55 + 0.45 * Math.sin(t * 2.8 + i);
      ctx.globalAlpha = twinkle;
      ctx.fillStyle = i % 2 === 0 ? "#F8E08E" : "#C5ECF0";
      cat.drawStar(ctx, px, py, i % 2 === 0 ? 5.2 : 3.8);
    }
    ctx.restore();
  }

  function _drawRoyalPearlGarland(ctx, cat, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2;
    const ctrlY = yTop + sag * 2;
    const pearls = Math.max(6, Math.floor((x2 - x1) / 18));
    ctx.save();
    ctx.strokeStyle = "#CFA249";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop);
    ctx.stroke();

    for (let i = 1; i < pearls; i++) {
      const u = i / pearls;
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop;
      if (i === Math.floor(pearls / 2)) {
        ctx.fillStyle = "#F5CF6B";
        ctx.strokeStyle = "#9C732C";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(px - 6, py + 10); ctx.lineTo(px - 7, py + 2); ctx.lineTo(px - 2.5, py + 6);
        ctx.lineTo(px, py + 1); ctx.lineTo(px + 2.5, py + 6); ctx.lineTo(px + 7, py + 2); ctx.lineTo(px + 6, py + 10);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      } else {
        ctx.fillStyle = i % 2 === 0 ? "#FFFBF0" : "#F7D986";
        ctx.strokeStyle = "#B89046"; ctx.lineWidth = 0.8;
        ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();
  }

  function _drawFairyLights(ctx, x1, x2, yTop, sag, t, theme) {
    const span = x2 - x1;
    const bulbs = Math.max(4, Math.min(7, Math.floor(span / 32)));
    const midX = (x1 + x2) / 2;
    const ctrlY = yTop + sag * 2;
    const isNight = theme.weather === "stars" || theme.weather === "aurora" || theme.weather === "lantern" || theme.weather === "firefly";

    ctx.save();
    ctx.strokeStyle = "rgba(166, 144, 122, 0.55)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop);
    ctx.stroke();

    for (let i = 1; i <= bulbs; i++) {
      const u = i / (bulbs + 1);
      const bx = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const by = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 3.5;
      const glow = 0.55 + 0.45 * Math.sin(t * 2.5 + i * 1.1);

      const rad = isNight ? 13 : 9.5;
      const g = ctx.createRadialGradient(bx, by, 1, bx, by, rad);
      g.addColorStop(0, `rgba(255, 236, 158, ${(isNight ? 0.65 : 0.42) * glow})`);
      g.addColorStop(1, "rgba(255, 236, 158, 0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(bx, by, rad, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#FFF5C4";
      ctx.strokeStyle = "#C7A459";
      ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.arc(bx, by, 2.7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  /* ==========================================================================
     PHẦN C: POCKET B — TRANH MINI (Lv.2–4) & BẢNG CHỨNG NHẬN CẤP (Lv.5–20)
     ========================================================================== */
  function _drawFramedMiniArt(ctx, cat, cx, cy, lvl, theme) {
    const fw = 58, fh = 46;
    ctx.save();
    ctx.globalAlpha = 0.92;

    ctx.strokeStyle = "#B39982"; ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy - fh / 2); ctx.lineTo(cx, cy - fh / 2 - 9); ctx.lineTo(cx + 14, cy - fh / 2);
    ctx.stroke();
    ctx.fillStyle = "#9E826B";
    ctx.beginPath(); ctx.arc(cx, cy - fh / 2 - 9, 2, 0, Math.PI * 2); ctx.fill();

    cat.roundRect(ctx, cx - fw / 2, cy - fh / 2, fw, fh, 6);
    ctx.fillStyle = "#E4C9A7"; ctx.fill();
    ctx.strokeStyle = "#8C705C"; ctx.lineWidth = 1.5; ctx.stroke();

    cat.roundRect(ctx, cx - fw / 2 + 5, cy - fh / 2 + 5, fw - 10, fh - 10, 3);
    ctx.fillStyle = "#FFFDF8"; ctx.fill();
    ctx.strokeStyle = "#C9B39B"; ctx.lineWidth = 1; ctx.stroke();

    if (lvl === 2) {
      ctx.fillStyle = "#A9CCA3"; ctx.strokeStyle = "#6F5544"; ctx.lineWidth = 1.1;
      cat.roundRect(ctx, cx - 8, cy - 4, 16, 12, 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 9, cy + 2, 3.5, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      ctx.fillStyle = "#88B082";
      ctx.beginPath(); ctx.ellipse(cx - 3, cy - 9, 5, 2.5, -0.4, 0, Math.PI * 2); ctx.fill();
    } else if (lvl === 3) {
      ctx.fillStyle = "#FDF0D2"; ctx.strokeStyle = "#6F5544"; ctx.lineWidth = 1.1;
      ctx.fillRect(cx - 11, cy - 2, 22, 11); ctx.strokeRect(cx - 11, cy - 2, 22, 11);
      ctx.fillStyle = "#F4B8C6"; ctx.fillRect(cx - 10, cy + 2, 20, 3);
      ctx.fillStyle = "#E68A9A";
      ctx.beginPath(); ctx.arc(cx, cy - 5, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#95BC8E";
      ctx.beginPath(); ctx.ellipse(cx + 3, cy - 8, 3.2, 1.5, -0.3, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = "#F4CF74"; ctx.strokeStyle = "#6F5544"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.ellipse(cx, cy + 3, 10, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E5B45C";
      cat.roundRect(ctx, cx - 7, cy - 8, 14, 4, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF4D2";
      ctx.beginPath(); ctx.arc(cx - 3, cy + 2, 2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function _drawLevelPlaque(ctx, cat, cx, cy, lvl, theme, t) {
    const pw = 80, ph = 52;
    const x = cx - pw / 2;
    const y = cy - ph / 2;
    const isGoldTier = lvl >= 10;
    const isRoyal = lvl >= 20;

    ctx.save();
    ctx.globalAlpha = 0.95;

    ctx.strokeStyle = isGoldTier ? "#CFA249" : "#B39982";
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(cx - 18, y); ctx.lineTo(cx, y - 9); ctx.lineTo(cx + 18, y);
    ctx.stroke();

    cat.roundRect(ctx, x, y + 2, pw, ph, 9);
    ctx.fillStyle = "rgba(82, 59, 49, 0.08)";
    ctx.fill();

    cat.roundRect(ctx, x, y, pw, ph, 9);
    ctx.fillStyle = isRoyal ? "#FFFBEF" : "#FFFDF7";
    ctx.fill();
    ctx.strokeStyle = isGoldTier ? "#CFA249" : "#AE9176";
    ctx.lineWidth = isGoldTier ? 2 : 1.6;
    ctx.stroke();

    ctx.save();
    ctx.strokeStyle = isGoldTier ? "rgba(207, 162, 73, 0.48)" : "rgba(174, 145, 118, 0.35)";
    ctx.lineWidth = 0.9;
    ctx.setLineDash([2.5, 2.5]);
    cat.roundRect(ctx, x + 3.5, y + 3.5, pw - 7, ph - 7, 6);
    ctx.stroke();
    ctx.restore();

    if (isRoyal) {
      ctx.fillStyle = "#F5CF6B";
      ctx.strokeStyle = "#9C732C";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx - 11, y + 1); ctx.lineTo(cx - 13, y - 9); ctx.lineTo(cx - 5, y - 4);
      ctx.lineTo(cx, y - 12); ctx.lineTo(cx + 5, y - 4); ctx.lineTo(cx + 13, y - 9); ctx.lineTo(cx + 11, y + 1);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E68A9E";
      ctx.beginPath(); ctx.arc(cx, y - 3, 2, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.fillStyle = theme.awningA || "#F3CAD2";
      ctx.strokeStyle = "#8C705C";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(x + 4, y + 3, 5.5, 3.2, -0.45, 0, Math.PI * 2);
      ctx.ellipse(x + 12, y + 6, 5.5, 3.2, 0.35, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.arc(x + 8, y + 4.5, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '800 11px "Quicksand", sans-serif';
    ctx.fillStyle = isRoyal ? "#7A571A" : "#5C4332";
    ctx.fillText(`Cấp ${lvl}`, cx + (isRoyal ? 0 : 2), y + 15);

    const filledStars = lvl >= 10 ? 5 : Math.max(1, Math.min(5, Math.ceil(lvl / 2)));
    for (let i = 0; i < 5; i++) {
      const sx = cx - 22 + i * 11;
      const sy = y + 29;
      ctx.fillStyle = i < filledStars ? "#F2C75C" : "#EAE0CE";
      cat.drawStar(ctx, sx, sy, i < filledStars ? 4.4 : 3.6);
    }

    const rankLabel = lvl >= 40 ? "Cung Mây ☁️"
      : lvl >= 38 ? "Đỉnh Cao ✨"
      : lvl >= 35 ? "Tuyệt Tác"
      : lvl >= 31 ? "Kỳ Nghệ 🎨"
      : lvl >= 30 ? "Hộp Nhạc 🎼"
      : lvl >= 28 ? "Thần Thoại"
      : lvl >= 25 ? "Kỳ Quan"
      : lvl >= 21 ? "Lữ Khách ✨"
      : lvl >= 20 ? "Hoàng Gia 👑"
      : lvl >= 19 ? "Thiên Văn"
      : lvl >= 15 ? "Nghệ Nhân"
      : lvl >= 11 ? "Huyền Thoại"
      : lvl >= 10 ? "Trăng Sao"
      : lvl >= 8 ? "Ưa Chuộng"
      : "Tiệm Trưởng";
    ctx.font = '700 8.5px "Quicksand", sans-serif';
    ctx.fillStyle = "#8C7462";
    ctx.fillText(rankLabel, cx, y + 42);

    if (isGoldTier) {
      const pulse = 0.65 + 0.35 * Math.sin(t * 3.2);
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.fillStyle = "#F5CF6B";
      cat.drawStar(ctx, x + pw - 3, y + 2, 5.5);
      ctx.restore();
    }
    ctx.restore();
  }

  /* ==========================================================================
     PHẦN D: POCKET A — TƯỜNG TRÁI DƯỚI KỆ (Lv.4–10 + 10 MÓN ĐỘC BẢN LV.11–20)
     ========================================================================== */
  function _drawMiniTrophyLedge(ctx, cat, cx, cy, theme) {
    ctx.save();
    ctx.globalAlpha = 0.9;
    cat.roundRect(ctx, cx - 27, cy + 12, 54, 6, 3);
    ctx.fillStyle = "#E6CEB0"; ctx.fill();
    ctx.strokeStyle = "#9C806A"; ctx.lineWidth = 1.2; ctx.stroke();

    const tx = cx + 11, ty = cy + 12;
    ctx.fillStyle = "#F4CF74"; ctx.strokeStyle = "#8A6938"; ctx.lineWidth = 1.15;
    ctx.beginPath(); ctx.arc(tx - 6.5, ty - 11, 3.5, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(tx + 6.5, ty - 11, 3.5, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(tx - 6.5, ty - 16); ctx.lineTo(tx + 6.5, ty - 16);
    ctx.quadraticCurveTo(tx + 6, ty - 6, tx, ty - 5);
    ctx.quadraticCurveTo(tx - 6, ty - 6, tx - 6.5, ty - 16);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(tx - 1.5, ty - 5, 3, 3.5);
    cat.roundRect(ctx, tx - 5, ty - 2, 10, 2.5, 1); ctx.fill(); ctx.stroke();

    ctx.fillStyle = theme.awningA || "#F3CAD2"; ctx.strokeStyle = "#7D6252";
    cat.roundRect(ctx, cx - 22, cy + 5, 22, 7, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#D4E4D0";
    cat.roundRect(ctx, cx - 19, cy - 1, 18, 6, 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawDriedFlowerBundle(ctx, cat, cx, cy, lvl, theme) {
    ctx.save();
    ctx.globalAlpha = 0.9;
    const isLavender = lvl === 7;
    const bloomA = isLavender ? "#C2A8E3" : "#F0B69C";
    const bloomB = isLavender ? "#D9C7F0" : "#F7D39C";
    ctx.fillStyle = "#9C806A";
    ctx.beginPath(); ctx.arc(cx, cy - 22, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#8EA886"; ctx.lineWidth = 1.5;
    [-10, -4, 0, 5, 11].forEach((dx) => {
      ctx.beginPath(); ctx.moveTo(cx, cy - 18); ctx.quadraticCurveTo(cx + dx * 0.4, cy, cx + dx, cy + 20); ctx.stroke();
    });
    [
      [-10, 14, bloomA], [-9, 7, bloomB], [-4, 19, bloomA], [-3, 11, bloomB],
      [0, 22, bloomA], [1, 14, bloomB], [5, 18, bloomA], [6, 10, bloomB],
      [11, 13, bloomA], [9, 6, bloomB]
    ].forEach(([dx, dy, c]) => {
      ctx.fillStyle = c;
      ctx.beginPath(); ctx.ellipse(cx + dx, cy + dy, 3.2, 4.4, dx * 0.04, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = theme.awningA || "#E8C7D4"; ctx.strokeStyle = "#8C705C"; ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(cx - 5, cy - 10, 6, 3.2, -0.3, 0, Math.PI * 2);
    ctx.ellipse(cx + 5, cy - 10, 6, 3.2, 0.3, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, cx - 3.5, cy - 12.5, 7, 5, 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawMiniWallCalendar(ctx, cat, cx, cy, lvl, theme) {
    const cw = 38, ch = 44;
    const x = cx - cw / 2, y = cy - ch / 2;
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = "#9C806A";
    ctx.beginPath(); ctx.arc(cx, y - 4, 2.2, 0, Math.PI * 2); ctx.fill();
    cat.roundRect(ctx, x, y, cw, ch, 5);
    ctx.fillStyle = "#FFFDF9"; ctx.fill();
    ctx.strokeStyle = "#9E8470"; ctx.lineWidth = 1.4; ctx.stroke();
    cat.roundRect(ctx, x, y, cw, 13, 4);
    ctx.fillStyle = theme.awningA || "#C2D3E0"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath(); ctx.arc(cx - 9, y + 5, 1.5, 0, Math.PI * 2); ctx.arc(cx + 9, y + 5, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = '800 15px "Quicksand", sans-serif'; ctx.fillStyle = "#5A4234";
    ctx.fillText(String(lvl), cx, y + 27);
    ctx.fillStyle = "#B8A18D"; ctx.fillRect(cx - 9, y + 37, 18, 1.8);
    ctx.restore();
  }

  function _drawAutumnWreath(ctx, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.strokeStyle = "#A97D56"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.stroke();
    const cols = ["#E3956B", "#F2BE78", "#D97C6C", "#E6B26B"];
    for (let i = 0; i < 10; i++) {
      const a = (i * Math.PI * 2) / 10;
      ctx.fillStyle = cols[i % cols.length];
      ctx.strokeStyle = "#8C5E40"; ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.ellipse(cx + Math.cos(a) * 18, cy + Math.sin(a) * 18, 6, 3.2, a + 0.6, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = "#D98A78"; ctx.strokeStyle = "#7D5245"; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(cx - 5, cy + 19, 5.5, 3, -0.3, 0, Math.PI * 2);
    ctx.ellipse(cx + 5, cy + 19, 5.5, 3, 0.3, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawSeaLifebuoy(ctx, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.strokeStyle = "#7C9AB0"; ctx.lineWidth = 1.4;
    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#8FC7D8"; ctx.lineWidth = 7.5;
    for (let i = 0; i < 4; i++) {
      const a = i * (Math.PI / 2) - 0.22;
      ctx.beginPath(); ctx.arc(cx, cy, 14.5, a, a + 0.44); ctx.stroke();
    }
    ctx.fillStyle = "#F4FAFB"; ctx.strokeStyle = "#7C9AB0"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(cx, cy, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#CDB69B"; ctx.lineWidth = 1.3; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function _drawPaperFanWall(ctx, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = "#FDF4E6"; ctx.strokeStyle = "#9C785E"; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 14);
    ctx.arc(cx, cy + 14, 24, Math.PI * 1.12, Math.PI * 1.88);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(156, 120, 94, 0.45)"; ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
      const a = Math.PI * 1.12 + (i / 6) * (Math.PI * 0.76);
      ctx.beginPath(); ctx.moveTo(cx, cy + 14); ctx.lineTo(cx + Math.cos(a) * 23, cy + 14 + Math.sin(a) * 23); ctx.stroke();
    }
    ctx.fillStyle = "#F2B3BA";
    ctx.beginPath(); ctx.arc(cx, cy, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F6D473";
    ctx.beginPath(); ctx.arc(cx + 8, cy - 3, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawSnowWreath(ctx, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.93;
    ctx.strokeStyle = "#88AA96"; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.arc(cx, cy, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#678574"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy, 20.5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx, cy, 13.5, 0, Math.PI * 2); ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.fillStyle = i % 2 === 0 ? "#FFFFFF" : "#E58F99";
      ctx.beginPath(); ctx.arc(cx + Math.cos(a) * 17, cy + Math.sin(a) * 17, 2.7, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#E5959F"; ctx.strokeStyle = "#7D5258"; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(cx - 5.5, cy - 19, 5.8, 3.2, -0.25, 0, Math.PI * 2);
    ctx.ellipse(cx + 5.5, cy - 19, 5.8, 3.2, 0.25, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawHangingPlanter(ctx, cat, cx, cy, t) {
    const sway = Math.sin(t * 1.4) * 0.04;
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.translate(cx, cy - 16);
    ctx.rotate(sway);
    ctx.strokeStyle = "#B69C82"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(-12, 22);
    ctx.moveTo(0, 0); ctx.lineTo(12, 22);
    ctx.stroke();
    ctx.fillStyle = "#95BC8E"; ctx.strokeStyle = "#627E5D"; ctx.lineWidth = 0.95;
    [[-10, 21, -0.5], [0, 19, 0], [10, 21, 0.5], [-15, 29, -0.8], [14, 30, 0.8]].forEach(([lx, ly, ang]) => {
      ctx.beginPath(); ctx.ellipse(lx, ly, 5.5, 2.8, ang, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#E4C59E"; ctx.strokeStyle = "#8C6F56"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(0, 22, 13, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawLemonArtFrame(ctx, cat, cx, cy) {
    const fw = 44, fh = 48;
    ctx.save();
    ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - fw / 2, cy - fh / 2, fw, fh, 6);
    ctx.fillStyle = "#C3DDF0"; ctx.fill();
    ctx.strokeStyle = "#7D95A8"; ctx.lineWidth = 1.5; ctx.stroke();
    cat.roundRect(ctx, cx - fw / 2 + 4, cy - fh / 2 + 4, fw - 8, fh - 8, 3);
    ctx.fillStyle = "#FFFDF6"; ctx.fill();
    ctx.fillStyle = "#FCE37A"; ctx.strokeStyle = "#C49E3D"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx, cy + 2, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFF8CC";
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath(); ctx.moveTo(cx, cy + 2); ctx.arc(cx, cy + 2, 9, a + 0.1, a + 0.42); ctx.closePath(); ctx.fill();
    }
    ctx.fillStyle = "#95BC8E";
    ctx.beginPath(); ctx.ellipse(cx + 6, cy - 11, 5.5, 2.6, -0.35, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawFireflyJarWall(ctx, cat, cx, cy, t) {
    ctx.save();
    ctx.globalAlpha = 0.94;
    ctx.strokeStyle = "#8F7A68"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(cx, cy - 22); ctx.lineTo(cx, cy - 12); ctx.stroke();
    const glow = 0.65 + 0.35 * Math.sin(t * 2.4);
    const halo = ctx.createRadialGradient(cx, cy + 4, 3, cx, cy + 4, 24);
    halo.addColorStop(0, `rgba(252, 234, 146, ${0.55 * glow})`);
    halo.addColorStop(1, "rgba(252, 234, 146, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(cx, cy + 4, 24, 0, Math.PI * 2); ctx.fill();
    cat.roundRect(ctx, cx - 12, cy - 10, 24, 28, 7);
    ctx.fillStyle = "rgba(255, 253, 244, 0.78)"; ctx.fill();
    ctx.strokeStyle = "#7D6B5D"; ctx.lineWidth = 1.4; ctx.stroke();
    cat.roundRect(ctx, cx - 9, cy - 14, 18, 4.5, 2);
    ctx.fillStyle = "#C9A882"; ctx.fill(); ctx.stroke();
    [[-4, 2, 0], [4, 9, 1.4], [1, -2, 2.7]].forEach(([dx, dy, ph]) => {
      ctx.fillStyle = "#FCE586";
      ctx.beginPath();
      ctx.arc(cx + dx + Math.sin(t * 2 + ph) * 2, cy + dy + Math.cos(t * 1.8 + ph) * 2, 2.4, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function _drawCarnivalMedallion(ctx, cat, cx, cy, t) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#E6A5B8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#C5A8BE"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(cx, cy, 13, 0, Math.PI * 2); ctx.stroke();
    const cols = ["#F5BBD2", "#FCE494", "#BCE0B8", "#BDD8F2"];
    for (let i = 0; i < 6; i++) {
      const a = t * 0.45 + (i * Math.PI) / 3;
      const gx = cx + Math.cos(a) * 13;
      const gy = cy + Math.sin(a) * 13;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(gx, gy); ctx.stroke();
      ctx.fillStyle = cols[i % cols.length];
      ctx.beginPath(); ctx.arc(gx, gy, 2.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function _drawStarChartFrame(ctx, cat, cx, cy, t) {
    ctx.save();
    ctx.globalAlpha = 0.94;
    ctx.fillStyle = "#4F5E85"; ctx.strokeStyle = "#C9A962"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(245, 224, 152, 0.45)"; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.stroke();
    const pts = [[-9, -5], [-2, -9], [5, -3], [9, 5], [1, 8]];
    ctx.beginPath();
    pts.forEach(([px, py], i) => {
      if (i === 0) ctx.moveTo(cx + px, cy + py);
      else ctx.lineTo(cx + px, cy + py);
    });
    ctx.stroke();
    pts.forEach(([px, py], i) => {
      ctx.fillStyle = i % 2 === 0 ? "#FFF3B8" : "#BCECF0";
      cat.drawStar(ctx, cx + px, cy + py, 2.4 + 0.5 * Math.sin(t * 2 + i));
    });
    ctx.restore();
  }

  function _drawRoyalCrest(ctx, cat, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = "#FBE9EE"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy - 15); ctx.lineTo(cx + 16, cy - 15);
    ctx.lineTo(cx + 16, cy + 2);
    ctx.quadraticCurveTo(cx + 14, cy + 16, cx, cy + 22);
    ctx.quadraticCurveTo(cx - 14, cy + 16, cx - 16, cy + 2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5CF6B"; ctx.strokeStyle = "#9C732C"; ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(cx - 8, cy + 4); ctx.lineTo(cx - 10, cy - 5); ctx.lineTo(cx - 3.5, cy - 1);
    ctx.lineTo(cx, cy - 8); ctx.lineTo(cx + 3.5, cy - 1); ctx.lineTo(cx + 10, cy - 5); ctx.lineTo(cx + 8, cy + 4);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E68A9E";
    ctx.beginPath(); ctx.arc(cx, cy + 10, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  /* ==========================================================================
     PHẦN E: POCKET C — TƯỜNG PHẢI TRÊN MÁY CÀ PHÊ (Lv.4–10 + 10 MÓN LV.11–20)
     ========================================================================== */
  function _drawMiniMenuBoard(ctx, cat, cx, cy, theme) {
    const mw = 46, mh = 54;
    const x = cx - mw / 2, y = cy - mh / 2;
    ctx.save();
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = "#B39982"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(cx - 12, y); ctx.lineTo(cx, y - 8); ctx.lineTo(cx + 12, y); ctx.stroke();
    cat.roundRect(ctx, x, y, mw, mh, 6);
    ctx.fillStyle = "#DFC3A0"; ctx.fill();
    ctx.strokeStyle = "#8C705C"; ctx.lineWidth = 1.4; ctx.stroke();
    cat.roundRect(ctx, x + 4.5, y + 4.5, mw - 9, mh - 9, 3);
    ctx.fillStyle = "#6F786E"; ctx.fill();
    ctx.fillStyle = "#FAF5E8"; ctx.font = '700 8px "Quicksand", sans-serif'; ctx.textAlign = "center";
    ctx.fillText("MENU", cx, y + 15);
    ctx.fillStyle = "rgba(250, 245, 232, 0.72)";
    ctx.fillRect(x + 10, y + 21, 26, 2); ctx.fillRect(x + 10, y + 28, 20, 2); ctx.fillRect(x + 10, y + 35, 24, 2);
    ctx.fillStyle = theme.lampA || "#FCE8B4";
    cat.drawStar(ctx, cx + 11, y + 43, 3.2);
    ctx.restore();
  }

  function _drawHangingMugRack(ctx, cat, cx, cy, theme) {
    const rw = 50;
    ctx.save();
    ctx.globalAlpha = 0.92;
    cat.roundRect(ctx, cx - rw / 2, cy - 12, rw, 7, 3);
    ctx.fillStyle = "#DEC29F"; ctx.fill();
    ctx.strokeStyle = "#8C705C"; ctx.lineWidth = 1.3; ctx.stroke();
    [
      { dx: -15, fill: theme.awningA || "#F4C4D0" },
      { dx: 0,   fill: "#FFFDF8" },
      { dx: 15,  fill: "#CFE3CB" }
    ].forEach((m) => {
      const mx = cx + m.dx, my = cy - 4;
      ctx.strokeStyle = "#8C705C"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(mx, my - 4); ctx.lineTo(mx, my + 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(mx + 4.5, my + 7, 3, -Math.PI / 2, Math.PI / 2); ctx.stroke();
      ctx.fillStyle = m.fill;
      cat.roundRect(ctx, mx - 4.8, my + 2, 9.6, 10.5, 2.5); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = theme.awningA || "#F3CAD2";
    cat.drawHeart(ctx, cx, cy - 20, 4.5);
    ctx.restore();
  }

  function _drawAutumnShelfRight(ctx, cat, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    cat.roundRect(ctx, cx - 24, cy + 10, 48, 6, 3);
    ctx.fillStyle = "#DEC09C"; ctx.fill();
    ctx.strokeStyle = "#8C6B50"; ctx.lineWidth = 1.25; ctx.stroke();
    ctx.fillStyle = "#EAA472";
    ctx.beginPath(); ctx.ellipse(cx - 8, cy + 2, 10, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8DA87D"; ctx.fillRect(cx - 9.5, cy - 9, 3, 4);
    ctx.fillStyle = "#B87E52";
    ctx.beginPath(); ctx.arc(cx + 12, cy + 4, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawShellShelfRight(ctx, cat, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    cat.roundRect(ctx, cx - 24, cy + 10, 48, 6, 3);
    ctx.fillStyle = "#E7DAC6"; ctx.fill();
    ctx.strokeStyle = "#8E7E6C"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "#FBE2CA";
    ctx.beginPath(); ctx.arc(cx - 9, cy + 9, 9, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, cx + 6, cy - 8, 12, 18, 4);
    ctx.fillStyle = "#E6F4F8"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#EFE0BF"; ctx.fillRect(cx + 7, cy + 3, 10, 6);
    ctx.fillStyle = "#C7A27A"; ctx.fillRect(cx + 9, cy - 11, 6, 3.5);
    ctx.restore();
  }

  function _drawWallWoodLantern(ctx, cat, cx, cy, t) {
    ctx.save();
    ctx.globalAlpha = 0.94;
    const glow = 0.65 + 0.35 * Math.sin(t * 2.2);
    const halo = ctx.createRadialGradient(cx, cy, 3, cx, cy, 24);
    halo.addColorStop(0, `rgba(255, 214, 134, ${0.52 * glow})`);
    halo.addColorStop(1, "rgba(255, 214, 134, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(cx, cy, 24, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = "#7D5245"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(cx, cy - 22); ctx.lineTo(cx, cy - 14); ctx.stroke();
    cat.roundRect(ctx, cx - 12, cy - 14, 24, 28, 5);
    ctx.fillStyle = "#FDE5A8"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8C5943";
    cat.roundRect(ctx, cx - 14, cy - 16, 28, 4, 2); ctx.fill();
    cat.roundRect(ctx, cx - 14, cy + 12, 28, 4, 2); ctx.fill();
    ctx.restore();
  }

  function _drawWinterStocking(ctx, cat, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = "#E69AA4"; ctx.strokeStyle = "#7D5258"; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - 6, cy - 14); ctx.lineTo(cx + 8, cy - 14);
    ctx.lineTo(cx + 8, cy + 8);
    ctx.quadraticCurveTo(cx + 8, cy + 18, cx - 6, cy + 18);
    ctx.arc(cx - 10, cy + 12, 6, Math.PI * 0.5, Math.PI * 1.5);
    ctx.lineTo(cx - 6, cy + 6);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, cx - 9, cy - 18, 20, 7, 3.5);
    ctx.fillStyle = "#FFFFFF"; ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawGreenhouseToolShelf(ctx, cat, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    cat.roundRect(ctx, cx - 24, cy + 10, 48, 6, 3);
    ctx.fillStyle = "#DFC8A8"; ctx.fill();
    ctx.strokeStyle = "#8A7158"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "#A9CCA3"; ctx.strokeStyle = "#5D7559"; ctx.lineWidth = 1.25;
    cat.roundRect(ctx, cx - 9, cy - 6, 17, 16, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx - 9, cy + 4); ctx.lineTo(cx - 19, cy - 5); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + 9, cy + 2, 5, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.restore();
  }

  function _drawCeramicPlatesWall(ctx, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#7EA5C4"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx - 6, cy - 7, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#B6D6EE";
    ctx.beginPath(); ctx.arc(cx - 6, cy - 7, 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#D4B34E"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx + 9, cy + 11, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE38A";
    ctx.beginPath(); ctx.arc(cx + 9, cy + 11, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawFireflyHerbRack(ctx, cat, cx, cy, t) {
    ctx.save();
    ctx.globalAlpha = 0.92;
    cat.roundRect(ctx, cx - 24, cy + 10, 48, 6, 3);
    ctx.fillStyle = "#CEB99D"; ctx.fill();
    ctx.strokeStyle = "#7D6B5B"; ctx.lineWidth = 1.2; ctx.stroke();
    [-12, 0, 12].forEach((dx, i) => {
      cat.roundRect(ctx, cx + dx - 4.5, cy - 6, 9, 16, 3);
      ctx.fillStyle = i === 1 ? "#FCE9A4" : "#CBE0C4"; ctx.fill(); ctx.stroke();
    });
    ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 2.5);
    ctx.fillStyle = "#FCE794";
    ctx.beginPath(); ctx.arc(cx, cy - 12, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCarnivalTicketBoard(ctx, cat, cx, cy) {
    ctx.save();
    ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - 22, cy - 14, 44, 28, 6);
    ctx.fillStyle = "#FCE9B4"; ctx.fill();
    ctx.strokeStyle = "#C99A4E"; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = "#7D5824";
    ctx.font = '800 8px "Quicksand", sans-serif'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("★ FAIR ★", cx, cy - 2);
    ctx.fillStyle = "#E68DA6";
    ctx.fillRect(cx - 12, cy + 6, 24, 2.2);
    ctx.restore();
  }

  function _drawSaturnMobile(ctx, cat, cx, cy, t) {
    const sway = Math.sin(t * 1.3) * 0.06;
    ctx.save();
    ctx.globalAlpha = 0.93;
    ctx.translate(cx, cy - 20);
    ctx.rotate(sway);
    ctx.strokeStyle = "#C9A962"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 14); ctx.stroke();
    ctx.fillStyle = "#D4C2EC"; ctx.strokeStyle = "#7E70A1"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(0, 22, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#F5CF6B"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(0, 22, 19, 5.2, -0.32, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  function _drawRoyalCandleSconce(ctx, cx, cy, t) {
    ctx.save();
    ctx.globalAlpha = 0.94;
    const flick = Math.sin(t * 7) * 0.6;
    const halo = ctx.createRadialGradient(cx, cy - 8, 2, cx, cy - 8, 22);
    halo.addColorStop(0, "rgba(255, 232, 150, 0.55)");
    halo.addColorStop(1, "rgba(255, 232, 150, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(cx, cy - 8, 22, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy + 16); ctx.lineTo(cx, cy + 2);
    ctx.moveTo(cx - 12, cy + 2); ctx.quadraticCurveTo(cx, cy + 10, cx + 12, cy + 2);
    ctx.stroke();
    [-12, 12].forEach((dx) => {
      ctx.fillStyle = "#FFFDF8"; ctx.strokeStyle = "#B89558"; ctx.lineWidth = 1;
      ctx.fillRect(cx + dx - 2.5, cy - 9, 5, 11); ctx.strokeRect(cx + dx - 2.5, cy - 9, 5, 11);
      ctx.fillStyle = "#FCD568";
      ctx.beginPath(); ctx.ellipse(cx + dx + flick * 0.4, cy - 13, 2.3, 4, 0, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  /* ==========================================================================
     PHẦN F: VẬT TREO TINH TẾ CẠNH CỬA SỔ (Lv.6–Lv.20)
     ========================================================================== */
  function _drawWindChime(ctx, cat, x, y, t, theme) {
    const sway = Math.sin(t * 1.9) * 0.11;
    ctx.save();
    ctx.globalAlpha = 0.9;
    ctx.translate(x, y); ctx.rotate(sway);
    ctx.strokeStyle = "#A98F78"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 0); ctx.stroke();
    ctx.fillStyle = "rgba(255, 253, 249, 0.86)"; ctx.strokeStyle = "#8C705C"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(0, 9, 9.5, Math.PI * 0.85, Math.PI * 0.15, false); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = theme.awningA || "#F5C2D1";
    ctx.beginPath(); ctx.arc(-2, 7, 2.5, 0, Math.PI * 2); ctx.arc(3, 9, 2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#B59C86"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(0, 22); ctx.stroke();
    cat.roundRect(ctx, -4, 22, 8, 17, 2);
    ctx.fillStyle = theme.awningA || "#F5C2D1"; ctx.fill();
    ctx.strokeStyle = "#8C705C"; ctx.lineWidth = 1.05; ctx.stroke();
    ctx.restore();
  }

  function _drawCelestialCharm(ctx, cat, x, y, t, theme) {
    const sway = Math.sin(t * 1.5) * 0.08;
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.translate(x, y); ctx.rotate(sway);
    ctx.strokeStyle = "#C7A459"; ctx.lineWidth = 1.15;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 34); ctx.stroke();
    ctx.fillStyle = "#F7D97E"; ctx.strokeStyle = "#A37E38"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(0, 9, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = theme.wall || "#F5F2F8";
    ctx.beginPath(); ctx.arc(3.8, 7.2, 6.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F6D473";
    cat.drawStar(ctx, 0, 24, 4.5); cat.drawStar(ctx, 0, 35, 3.2);
    ctx.restore();
  }

  function _drawAcornCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.9;
    ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.7) * 0.08);
    ctx.strokeStyle = "#A9825E"; ctx.lineWidth = 1.15;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 10); ctx.stroke();
    ctx.fillStyle = "#D69C67"; ctx.strokeStyle = "#7D5435"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(0, 14, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#9C6B42";
    ctx.beginPath(); ctx.arc(0, 12, 6.6, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawShellCharm(ctx, cat, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.9;
    ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.7) * 0.09);
    ctx.strokeStyle = "#B8A58F"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 30); ctx.stroke();
    ctx.fillStyle = "#F5B8A8"; cat.drawStar(ctx, 0, 10, 6);
    ctx.fillStyle = "#FFF6E6"; ctx.strokeStyle = "#9C846E"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 26, 6, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawTasselCharm(ctx, x, y, t, mainCol, beadCol) {
    ctx.save(); ctx.globalAlpha = 0.92;
    ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.6) * 0.08);
    ctx.strokeStyle = "#C9A154"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 10); ctx.stroke();
    ctx.fillStyle = beadCol; ctx.strokeStyle = "#8C6834"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 10, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = mainCol;
    ctx.beginPath(); ctx.moveTo(-4.5, 14); ctx.lineTo(4.5, 14); ctx.lineTo(6.5, 32); ctx.lineTo(-6.5, 32); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawSnowflakeCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.92;
    ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.4) * 0.08);
    ctx.strokeStyle = "#A9C0D8"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 12); ctx.stroke();
    ctx.strokeStyle = "#8FB2D4"; ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * -8, 18 + Math.sin(a) * -8);
      ctx.lineTo(Math.cos(a) * 8, 18 + Math.sin(a) * 8);
      ctx.stroke();
    }
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.arc(0, 18, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawBotanicalCharm(ctx, x, y, t, isLemon) {
    ctx.save(); ctx.globalAlpha = 0.9;
    ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.6) * 0.08);
    ctx.strokeStyle = "#88A882"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 24); ctx.stroke();
    if (isLemon) {
      ctx.fillStyle = "#FCE37A"; ctx.strokeStyle = "#B8963A"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.arc(0, 18, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = "#9EC497"; ctx.strokeStyle = "#627E5D"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(-4, 14, 5, 2.6, -0.5, 0, Math.PI * 2); ctx.ellipse(4, 21, 5, 2.6, 0.5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  function _drawFireflyDropCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.92;
    ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.5) * 0.08);
    ctx.strokeStyle = "#9C8F7E"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 14); ctx.stroke();
    const glow = 0.55 + 0.45 * Math.sin(t * 3);
    ctx.fillStyle = `rgba(252, 232, 138, ${0.45 * glow})`;
    ctx.beginPath(); ctx.arc(0, 18, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFF5BE"; ctx.strokeStyle = "#B89A4B"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(0, 18, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawCandyStarCharm(ctx, cat, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.92;
    ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.8) * 0.1);
    ctx.strokeStyle = "#D4A3B8"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 28); ctx.stroke();
    ctx.fillStyle = "#F5BBD2"; cat.drawStar(ctx, 0, 12, 6);
    ctx.fillStyle = "#FCE494"; cat.drawStar(ctx, 0, 26, 4.8);
    ctx.restore();
  }


  /* ==========================================================================
     PHẦN F2: ĐỒ TRANG TRÍ TƯỜNG ĐỘC BẢN CHO LV.21 → LV.30 (NHIỆM VỤ 5)
     ========================================================================== */

  // --- Góc trần Lv.21-30 ---
  function _drawCornerBrassBracket(ctx, cat, edgeX, topY, dir, t, withGear) {
    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(edgeX, topY + 34);
    ctx.quadraticCurveTo(edgeX + dir * 24, topY + 28, edgeX + dir * 38, topY + 3);
    ctx.stroke();
    ctx.fillStyle = "#F5CF6B"; ctx.strokeStyle = "#8C6526"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(edgeX + dir * 20, topY + 18, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    if (withGear) {
      ctx.translate(edgeX + dir * 16, topY + 38);
      ctx.rotate(t * 0.6 * dir);
      ctx.fillStyle = "#F2D180";
      for (let i = 0; i < 6; i++) {
        ctx.save(); ctx.rotate((i * Math.PI) / 3);
        ctx.fillRect(-1.8, -8, 3.6, 16);
        ctx.restore();
      }
      ctx.beginPath(); ctx.arc(0, 0, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  function _drawCornerPearlCoral(ctx, edgeX, topY, dir, t) {
    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.strokeStyle = "#95C9D4"; ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(edgeX + dir * 4, topY + 2);
    ctx.quadraticCurveTo(edgeX + dir * 14, topY + 24, edgeX + dir * 34, topY + 6);
    ctx.stroke();
    [10, 20, 30].forEach((d, i) => {
      ctx.fillStyle = i === 1 ? "#F7C4D6" : "#FFFDF9";
      ctx.strokeStyle = "#7D9EAA"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(edgeX + dir * d, topY + 14 + (i === 1 ? 4 : -2), 3.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Small hanging bubble pearl
    ctx.fillStyle = "rgba(210, 245, 252, 0.85)";
    ctx.beginPath(); ctx.arc(edgeX + dir * 10, topY + 36 + Math.sin(t * 2) * 2, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawCornerVinylAccent(ctx, edgeX, topY, dir, t) {
    ctx.save();
    ctx.globalAlpha = 0.86;
    ctx.strokeStyle = "#B88478"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(edgeX + dir * 14, topY + 2); ctx.lineTo(edgeX + dir * 14, topY + 26); ctx.stroke();
    ctx.fillStyle = "#5C4E4A"; ctx.strokeStyle = "#8C726A"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(edgeX + dir * 14, topY + 32, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F4B8C4"; ctx.beginPath(); ctx.arc(edgeX + dir * 14, topY + 32, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCornerDesertMacrame(ctx, edgeX, topY, dir) {
    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.fillStyle = "#F5E2CC"; ctx.strokeStyle = "#B88464"; ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(edgeX, topY + 2); ctx.lineTo(edgeX + dir * 42, topY + 2); ctx.lineTo(edgeX + dir * 16, topY + 30); ctx.lineTo(edgeX, topY + 22);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Little terracotta tassels
    ctx.fillStyle = "#E2A685";
    [8, 18, 28].forEach((d, i) => {
      ctx.beginPath(); ctx.arc(edgeX + dir * d, topY + 28 - i * 4, 2.8, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function _drawCornerAmethystCluster(ctx, cat, edgeX, topY, dir, t) {
    ctx.save();
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = "#D4C0F2"; ctx.strokeStyle = "#6E5A94"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(edgeX, topY + 2); ctx.lineTo(edgeX + dir * 24, topY + 2);
    ctx.lineTo(edgeX + dir * 14, topY + 28); ctx.lineTo(edgeX + dir * 5, topY + 18); ctx.lineTo(edgeX, topY + 34);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE794";
    ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 2.5);
    cat.drawStar(ctx, edgeX + dir * 24, topY + 22, 4.2);
    ctx.restore();
  }

  // --- Dây treo trần Lv.21-30 ---
  function _drawPearlBubbleGarland(ctx, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(5, Math.floor((x2 - x1) / 22));
    ctx.save();
    ctx.strokeStyle = "rgba(142, 198, 210, 0.7)"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop;
      ctx.fillStyle = i % 2 === 0 ? "#FFFDF9" : "#F7C8DC";
      ctx.strokeStyle = "#7EA5B5"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(px, py + 2, i % 2 === 0 ? 3.2 : 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  function _drawMusicNoteGarland(ctx, cat, x1, x2, yTop, sag, t, isGold) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 30)));
    ctx.save();
    ctx.strokeStyle = isGold ? "#CFA249" : "#C48A7E"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 6;
      const sway = Math.sin(t * 2 + i) * 1.4;
      ctx.fillStyle = isGold ? (i % 2 === 0 ? "#F5CF6B" : "#F5C2DC") : (i % 2 === 0 ? "#DF9C8E" : "#FCE29C");
      ctx.beginPath(); ctx.ellipse(px, py + sway, 3.4, 2.4, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(px + 2.6, py + sway); ctx.lineTo(px + 2.6, py - 8 + sway); ctx.stroke();
    }
    ctx.restore();
  }

  function _drawGearGarland(ctx, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 32)));
    ctx.save();
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 5;
      ctx.save(); ctx.translate(px, py); ctx.rotate(t * (i % 2 === 0 ? 0.8 : -0.8));
      ctx.fillStyle = i % 2 === 0 ? "#F4CF70" : "#B7DCF5"; ctx.strokeStyle = "#8C6526"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function _drawPotionCrystalGarland(ctx, cat, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 30)));
    ctx.save();
    ctx.strokeStyle = "#A48EC4"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 6;
      ctx.fillStyle = i % 2 === 0 ? "#E6D2FA" : "#F6C2DA";
      ctx.strokeStyle = "#6E5A94"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(px, py - 5); ctx.lineTo(px + 3.5, py); ctx.lineTo(px, py + 6); ctx.lineTo(px - 3.5, py); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  function _drawCamelliaCordGarland(ctx, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 32)));
    ctx.save();
    ctx.strokeStyle = "#C9A482"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 4;
      ctx.fillStyle = i % 2 === 0 ? "#E68292" : "#FFFDF9";
      ctx.strokeStyle = "#8C5A62"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(px, py, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (i % 2 === 0) {
        ctx.fillStyle = "#FCE38A"; ctx.beginPath(); ctx.arc(px, py, 1.5, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  // --- Pocket A (Tường trái dưới kệ) Lv.21-30 ---
  function _drawTrainDepartureBoard(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - 24, cy - 16, 48, 34, 5);
    ctx.fillStyle = "#5C4B42"; ctx.fill();
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = "#FCE7A9"; ctx.font = '800 7.5px "Quicksand", sans-serif'; ctx.textAlign = "center";
    ctx.fillText("EXPRESS", cx, cy - 5);
    ctx.fillStyle = "#FFFDF8"; ctx.font = '700 8px "JetBrains Mono", monospace';
    ctx.fillText("08:30 ★", cx, cy + 7);
    ctx.restore();
  }

  function _drawCoralPearlShadowbox(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - 21, cy - 18, 42, 36, 7);
    ctx.fillStyle = "#E8F6F8"; ctx.fill();
    ctx.strokeStyle = "#8EC9D4"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = "#F5B8C8";
    ctx.beginPath(); ctx.arc(cx - 5, cy + 6, 8, Math.PI, 0); ctx.arc(cx + 6, cy + 8, 6.5, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#7D9EAA"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy - 5, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawMiniBookcaseArch(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - 21, cy - 20, 42, 40, 6);
    ctx.fillStyle = "#DFC8AC"; ctx.fill();
    ctx.strokeStyle = "#8C6F56"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#FFF8EE"; ctx.fillRect(cx - 17, cy - 15, 34, 30);
    const cols = ["#E5B4BE", "#A9C4A0", "#AFC2D1", "#F5D98E", "#D4B8E4"];
    cols.forEach((c, i) => {
      ctx.fillStyle = c; ctx.fillRect(cx - 15 + i * 6.2, cy - 13, 5.2, 13);
      ctx.fillStyle = cols[(i + 2) % cols.length]; ctx.fillRect(cx - 15 + i * 6.2, cy + 2, 5.2, 12);
    });
    ctx.fillStyle = "#9C7E62"; ctx.fillRect(cx - 17, cy, 34, 2.5);
    ctx.restore();
  }

  function _drawWallVinylDisplay(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.93;
    // Spinning vinyl peeking out from square pastel sleeve!
    ctx.fillStyle = "#5C4E4A"; ctx.strokeStyle = "#8C726A"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(cx + 10, cy, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5B8C8"; ctx.beginPath(); ctx.arc(cx + 10, cy, 5.2, 0, Math.PI * 2); ctx.fill();
    cat.roundRect(ctx, cx - 21, cy - 16, 28, 32, 3.5);
    ctx.fillStyle = "#F8DFD4"; ctx.fill();
    ctx.strokeStyle = "#9E746B"; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = "#DF9C8E"; ctx.beginPath(); ctx.arc(cx - 7, cy - 2, 6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawDesertMacrameWall(ctx, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.92;
    ctx.strokeStyle = "#8C654A"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(cx - 20, cy - 18); ctx.lineTo(cx + 20, cy - 18); ctx.stroke();
    ctx.fillStyle = "#FAF0E2"; ctx.strokeStyle = "#C99672"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(cx - 16, cy - 16); ctx.lineTo(cx + 16, cy - 16); ctx.lineTo(cx, cy + 18); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E2A685";
    ctx.beginPath(); ctx.moveTo(cx, cy - 11); ctx.lineTo(cx + 7, cy - 3); ctx.lineTo(cx, cy + 5); ctx.lineTo(cx - 7, cy - 3); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function _drawStudioClayPlateWall(ctx, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    ctx.fillStyle = "#FFF7EC"; ctx.strokeStyle = "#D99478"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E8B49A"; ctx.beginPath(); ctx.arc(cx, cy, 9.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCompassBlueprintWall(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.93;
    ctx.fillStyle = "#DFEEF8"; ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(Math.sin(t * 1.1) * 0.25);
    ctx.fillStyle = "#DF9C8E";
    ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(4, 0); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#7D9AB8";
    ctx.beginPath(); ctx.moveTo(0, 13); ctx.lineTo(4, 0); ctx.lineTo(-4, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.restore();
  }

  function _drawAlchemyHerbChartWall(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - 19, cy - 21, 38, 42, 5);
    ctx.fillStyle = "#F4ECFA"; ctx.fill();
    ctx.strokeStyle = "#9C84C4"; ctx.lineWidth = 1.6; ctx.stroke();
    // Little potion bottle icon inside chart
    ctx.fillStyle = "#F5BFD6"; ctx.strokeStyle = "#5E4A7A"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(cx, cy + 4, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFF5B2"; cat.drawStar(ctx, cx, cy + 4, 4);
    ctx.fillStyle = "#D4B186"; ctx.fillRect(cx - 3, cy - 10, 6, 5);
    ctx.restore();
  }

  function _drawOnsenNorenWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    ctx.strokeStyle = "#8C6A4E"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 22, cy - 17); ctx.lineTo(cx + 22, cy - 17); ctx.stroke();
    // 2 split Japanese Noren fabric panels with warm Onsen steam emblem!
    [-10, 10].forEach((dx) => {
      cat.roundRect(ctx, cx + dx - 8.5, cy - 15, 17, 32, 2);
      ctx.fillStyle = "#D9949A"; ctx.fill();
      ctx.strokeStyle = "#7D4E52"; ctx.lineWidth = 1.2; ctx.stroke();
    });
    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#D9949A"; ctx.font = '800 10px "Quicksand", sans-serif'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("湯", cx, cy + 0.5);
    ctx.restore();
  }

  function _drawMusicBoxCrestWall(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.95;
    ctx.fillStyle = "#FDF0F7"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5CF6B";
    cat.drawStar(ctx, cx, cy - 10, 4);
    ctx.fillStyle = "#8C6526"; ctx.font = '800 18px "Quicksand", sans-serif'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("𝄞", cx, cy + 4);
    ctx.restore();
  }

  // --- Pocket C (Tường phải trên máy pha) Lv.21-30 ---
  function _drawRailwayBellRack(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.92;
    cat.roundRect(ctx, cx - 22, cy + 8, 44, 6, 3);
    ctx.fillStyle = "#C99672"; ctx.fill(); ctx.strokeStyle = "#6A4832"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "#F4CF70";
    ctx.beginPath(); ctx.arc(cx - 7, cy + 7, 8, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF8"; cat.roundRect(ctx, cx + 6, cy - 6, 11, 14, 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawHangingJellyOrb(ctx, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.93;
    ctx.strokeStyle = "#8EC9D4"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(cx, cy - 22); ctx.lineTo(cx, cy - 13); ctx.stroke();
    ctx.fillStyle = "rgba(214, 245, 250, 0.85)"; ctx.strokeStyle = "#6B9AAA"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const bob = Math.sin(t * 2.2) * 2;
    ctx.fillStyle = "#F7C4D8"; ctx.beginPath(); ctx.arc(cx, cy - 1 + bob, 6.5, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function _drawLibrarySconceShelf(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.92;
    cat.roundRect(ctx, cx - 22, cy + 10, 44, 6, 3);
    ctx.fillStyle = "#C4A484"; ctx.fill(); ctx.strokeStyle = "#6A4E38"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "#F7E5B4";
    ctx.beginPath(); ctx.moveTo(cx - 8, cy - 10); ctx.lineTo(cx + 8, cy - 10); ctx.lineTo(cx, cy); ctx.lineTo(cx + 8, cy + 10); ctx.lineTo(cx - 8, cy + 10); ctx.lineTo(cx, cy); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawRetroCassetteShelf(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.92;
    cat.roundRect(ctx, cx - 22, cy - 12, 44, 26, 5);
    ctx.fillStyle = "#F5C4BA"; ctx.fill(); ctx.strokeStyle = "#6E4A42"; ctx.lineWidth = 1.5; ctx.stroke();
    cat.roundRect(ctx, cx - 16, cy - 6, 32, 12, 3);
    ctx.fillStyle = "#FFFDF8"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#5C4E4A";
    ctx.beginPath(); ctx.arc(cx - 7, cy, 3.2, 0, Math.PI * 2); ctx.arc(cx + 7, cy, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawMoroccanStarSconce(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.94;
    const g = 0.6 + 0.4 * Math.sin(t * 2.5);
    const halo = ctx.createRadialGradient(cx, cy, 2, cx, cy, 22);
    halo.addColorStop(0, `rgba(255, 224, 146, ${0.55 * g})`);
    halo.addColorStop(1, "rgba(255, 224, 146, 0)");
    ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(cx, cy, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FBE39E"; ctx.strokeStyle = "#B87E48"; ctx.lineWidth = 1.5;
    cat.drawStar(ctx, cx, cy, 13);
    ctx.restore();
  }

  function _drawClayVaseLedgeRight(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.92;
    cat.roundRect(ctx, cx - 22, cy + 10, 44, 6, 3);
    ctx.fillStyle = "#DFC7B0"; ctx.fill(); ctx.strokeStyle = "#8C654E"; ctx.lineWidth = 1.2; ctx.stroke();
    ctx.fillStyle = "#DF9C82"; ctx.beginPath(); ctx.ellipse(cx - 8, cy, 7, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFF7EC"; cat.roundRect(ctx, cx + 4, cy - 8, 12, 18, 5); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawClockworkWallGears(ctx, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.92;
    const gear = (gx, gy, r, dir, col) => {
      ctx.save(); ctx.translate(gx, gy); ctx.rotate(t * 0.7 * dir);
      ctx.fillStyle = col; ctx.strokeStyle = "#8C6526"; ctx.lineWidth = 1.2;
      for (let i = 0; i < 6; i++) {
        ctx.save(); ctx.rotate((i * Math.PI) / 3); ctx.fillRect(-2, -r - 3, 4, r * 2 + 6); ctx.restore();
      }
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F6F8FC"; ctx.beginPath(); ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    };
    gear(cx - 6, cy - 4, 9.5, 1, "#F4CF70");
    gear(cx + 10, cy + 9, 7, -1.3, "#B7DCF5");
    ctx.restore();
  }

  function _drawPotionShelfRight(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - 22, cy + 10, 44, 6, 3);
    ctx.fillStyle = "#C5B0E4"; ctx.fill(); ctx.strokeStyle = "#6E5A94"; ctx.lineWidth = 1.2; ctx.stroke();
    [[-11, "#E6D2FA"], [0, "#F6C2DA"], [11, "#B6E6EA"]].forEach(([dx, col]) => {
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(cx + dx, cy + 2, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#D4B186"; ctx.fillRect(cx + dx - 2, cy - 6, 4, 3);
    });
    ctx.restore();
  }

  function _drawCamelliaScrollWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    ctx.fillStyle = "#8C6A4E";
    cat.roundRect(ctx, cx - 18, cy - 22, 36, 4, 2); ctx.fill();
    cat.roundRect(ctx, cx - 18, cy + 18, 36, 4, 2); ctx.fill();
    ctx.fillStyle = "#FFFDF6"; ctx.strokeStyle = "#B8A28A"; ctx.lineWidth = 1.2;
    ctx.fillRect(cx - 15, cy - 18, 30, 36); ctx.strokeRect(cx - 15, cy - 18, 30, 36);
    ctx.fillStyle = "#E68292"; ctx.beginPath(); ctx.arc(cx, cy - 2, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FCE38A"; ctx.beginPath(); ctx.arc(cx, cy - 2, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawMusicBoxChimeSconce(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.94;
    ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(cx - 14, cy - 14); ctx.lineTo(cx + 14, cy - 14); ctx.stroke();
    [-9, 0, 9].forEach((dx, i) => {
      const h = 18 + (i === 1 ? 8 : 0);
      ctx.fillStyle = i === 1 ? "#F5CF6B" : "#F5C4DC";
      cat.roundRect(ctx, cx + dx - 2.5, cy - 12, 5, h, 2.5); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#FFF6B8";
    cat.drawStar(ctx, cx, cy - 19, 4 + Math.sin(t * 3) * 0.6);
    ctx.restore();
  }

  // --- Vật treo cạnh cửa sổ Lv.21-30 ---
  function _drawTrainTicketCharm(ctx, cat, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.92; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.6) * 0.08);
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 8); ctx.stroke();
    cat.roundRect(ctx, -6, 8, 12, 18, 2.5); ctx.fillStyle = "#FCE8B4"; ctx.fill(); ctx.strokeStyle = "#9C7332"; ctx.stroke();
    ctx.restore();
  }

  function _drawPearlDropCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.92; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.5) * 0.08);
    ctx.strokeStyle = "#8EC9D4"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 24); ctx.stroke();
    [8, 16, 24].forEach((py, i) => {
      ctx.fillStyle = i === 1 ? "#F7C4D8" : "#FFFDF9"; ctx.strokeStyle = "#6B9AAA"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(0, py, i === 2 ? 4.2 : 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  }

  function _drawMusicNoteCharm(ctx, x, y, t, col) {
    ctx.save(); ctx.globalAlpha = 0.93; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.8) * 0.09);
    ctx.strokeStyle = col; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 12); ctx.stroke();
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(-2, 20, 4.5, 3.2, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(2, 20); ctx.lineTo(2, 8); ctx.lineTo(8, 10); ctx.stroke();
    ctx.restore();
  }

  function _drawClayBellCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.92; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.7) * 0.09);
    ctx.strokeStyle = "#A98268"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 10); ctx.stroke();
    ctx.fillStyle = "#DF9C82"; ctx.strokeStyle = "#7D4E3C"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(0, 17, 6.5, Math.PI, 0); ctx.lineTo(7.5, 22); ctx.lineTo(-7.5, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawBrassGearCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.92; ctx.translate(x, y);
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 14); ctx.stroke();
    ctx.translate(0, 18); ctx.rotate(t * 0.9);
    ctx.fillStyle = "#F4CF70"; ctx.strokeStyle = "#8C6526"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, 0, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F6F8FC"; ctx.beginPath(); ctx.arc(0, 0, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCrystalPendulumCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.93; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.5) * 0.08);
    ctx.strokeStyle = "#9C84C4"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 12); ctx.stroke();
    ctx.fillStyle = "#E6D2FA"; ctx.strokeStyle = "#6E5A94"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(0, 10); ctx.lineTo(5.5, 18); ctx.lineTo(0, 28); ctx.lineTo(-5.5, 18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawCamelliaEmaCharm(ctx, cat, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.92; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.6) * 0.08);
    ctx.strokeStyle = "#D9949A"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 10); ctx.stroke();
    ctx.fillStyle = "#F5E4C8"; ctx.strokeStyle = "#8C6A4E"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(8, 13); ctx.lineTo(8, 25); ctx.lineTo(-8, 25); ctx.lineTo(-8, 13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E68292"; ctx.beginPath(); ctx.arc(0, 18, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }


  /* ==========================================================================
     PHẦN F3: ĐỒ TRANG TRÍ TƯỜNG ĐỘC BẢN CHO LV.31 → LV.40
     ========================================================================== */

  // --- Góc trần Lv.31–40 ---
  function _drawCornerPostRibbon(ctx, edgeX, topY, dir) {
    ctx.save(); ctx.globalAlpha = 0.9;
    ctx.fillStyle = "#FFFDF8"; ctx.strokeStyle = "#8BA8C2"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(edgeX, topY + 2); ctx.lineTo(edgeX + dir * 42, topY + 2);
    ctx.lineTo(edgeX + dir * 28, topY + 14); ctx.lineTo(edgeX, topY + 26);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#E8929E"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(edgeX + dir * 6, topY + 16); ctx.lineTo(edgeX + dir * 24, topY + 4); ctx.stroke();
    ctx.strokeStyle = "#9EC0D6";
    ctx.beginPath(); ctx.moveTo(edgeX + dir * 14, topY + 18); ctx.lineTo(edgeX + dir * 34, topY + 4); ctx.stroke();
    ctx.fillStyle = "#E47E8C"; ctx.strokeStyle = "#8C4A54"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(edgeX + dir * 13, topY + 13, 4.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawCornerYarnPom(ctx, edgeX, topY, dir, t) {
    ctx.save(); ctx.globalAlpha = 0.9;
    const sw = Math.sin(t * 1.4) * 1.5;
    ctx.strokeStyle = "#C99688"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(edgeX, topY + 4); ctx.quadraticCurveTo(edgeX + dir * 18, topY + 20, edgeX + dir * 36, topY + 4); ctx.stroke();
    [[10, 26, "#E8ACA4"], [21, 20, "#F7E2A4"], [31, 14, "#B8CEB2"]].forEach(([dx, dy, col], i) => {
      ctx.strokeStyle = "#B3927E"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(edgeX + dir * dx, topY + dy - 10); ctx.lineTo(edgeX + dir * dx + sw * 0.5, topY + dy); ctx.stroke();
      ctx.fillStyle = col; ctx.strokeStyle = "#8A6B5C"; ctx.lineWidth = 0.95;
      ctx.beginPath(); ctx.arc(edgeX + dir * dx + sw * 0.5, topY + dy + 3, 4.6 - i * 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  }

  function _drawCornerPressedFern(ctx, edgeX, topY, dir, t) {
    ctx.save(); ctx.globalAlpha = 0.88;
    const sw = Math.sin(t * 1.2) * 1.4;
    ctx.strokeStyle = "#8DAA82"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(edgeX, topY + 4); ctx.quadraticCurveTo(edgeX + dir * 18, topY + 14, edgeX + dir * 36 + sw, topY + 30); ctx.stroke();
    for (let i = 1; i <= 5; i++) {
      const u = i / 6;
      const lx = edgeX + dir * (36 * u) + sw * u;
      const ly = topY + 4 + 26 * u;
      ctx.fillStyle = i % 2 === 0 ? "#B8CEAC" : "#9BB892";
      ctx.beginPath();
      ctx.ellipse(lx + dir * 2, ly - 4, 4.5, 1.9, dir * -0.5, 0, Math.PI * 2);
      ctx.ellipse(lx - dir * 2, ly + 4, 4.5, 1.9, dir * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#A9C4EC"; ctx.beginPath(); ctx.arc(edgeX + dir * 16, topY + 14, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FCE596"; ctx.beginPath(); ctx.arc(edgeX + dir * 16, topY + 14, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCornerCinemaCurtain(ctx, edgeX, topY, dir) {
    ctx.save(); ctx.globalAlpha = 0.92;
    ctx.fillStyle = "#DF98A4"; ctx.strokeStyle = "#9C5F6B"; ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(edgeX, topY + 2); ctx.lineTo(edgeX + dir * 40, topY + 2);
    ctx.quadraticCurveTo(edgeX + dir * 24, topY + 26, edgeX, topY + 42);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#C47A88"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(edgeX + dir * 14, topY + 3); ctx.quadraticCurveTo(edgeX + dir * 10, topY + 20, edgeX, topY + 30); ctx.stroke();
    ctx.strokeStyle = "#F5CF6B"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(edgeX, topY + 24); ctx.quadraticCurveTo(edgeX + dir * 12, topY + 26, edgeX + dir * 19, topY + 19); ctx.stroke();
    ctx.fillStyle = "#F5CF6B"; ctx.beginPath(); ctx.arc(edgeX + dir * 19, topY + 19, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCornerWashiWave(ctx, edgeX, topY, dir) {
    ctx.save(); ctx.globalAlpha = 0.9;
    ctx.fillStyle = "#E8EFF6"; ctx.strokeStyle = "#8FAAC8"; ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(edgeX, topY + 2); ctx.lineTo(edgeX + dir * 36, topY + 2);
    ctx.arc(edgeX, topY + 2, 36, dir === 1 ? 0 : Math.PI, Math.PI * 0.5, dir !== 1);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(143, 170, 200, 0.72)"; ctx.lineWidth = 1.1;
    [14, 24].forEach((r) => {
      ctx.beginPath();
      ctx.arc(edgeX, topY + 2, r, dir === 1 ? 0 : Math.PI * 0.5, dir === 1 ? Math.PI * 0.5 : Math.PI);
      ctx.stroke();
    });
    ctx.fillStyle = "#E89298"; ctx.beginPath(); ctx.arc(edgeX + dir * 11, topY + 12, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCornerTulipCarving(ctx, edgeX, topY, dir) {
    ctx.save(); ctx.globalAlpha = 0.92;
    ctx.fillStyle = "#F5ECE0"; ctx.strokeStyle = "#7EA4CC"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(edgeX, topY + 2); ctx.lineTo(edgeX + dir * 38, topY + 2);
    ctx.quadraticCurveTo(edgeX + dir * 24, topY + 14, edgeX + dir * 18, topY + 26);
    ctx.quadraticCurveTo(edgeX + dir * 8, topY + 28, edgeX, topY + 34);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8BB2DC"; ctx.beginPath(); ctx.arc(edgeX + dir * 14, topY + 14, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F7DC88"; ctx.beginPath(); ctx.arc(edgeX + dir * 24, topY + 9, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCornerPrismMosaic(ctx, edgeX, topY, dir, t) {
    ctx.save(); ctx.globalAlpha = 0.9;
    const panes = [
      [[0, 2], [38, 2], [18, 16], "#F5BED2"],
      [[0, 2], [18, 16], [0, 32], "#BCE3EC"],
      [[18, 16], [38, 2], [28, 22], "#FCE6A2"]
    ];
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.3;
    panes.forEach(([p1, p2, p3, col]) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(edgeX + dir * p1[0], topY + p1[1]);
      ctx.lineTo(edgeX + dir * p2[0], topY + p2[1]);
      ctx.lineTo(edgeX + dir * p3[0], topY + p3[1]);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    ctx.globalAlpha = 0.45 + 0.4 * Math.sin(t * 2.4);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.arc(edgeX + dir * 16, topY + 11, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCornerAlpinePine(ctx, edgeX, topY, dir, t) {
    ctx.save(); ctx.globalAlpha = 0.92;
    const sw = Math.sin(t * 1.2) * 1.2;
    ctx.strokeStyle = "#6F8E7A"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(edgeX, topY + 4); ctx.quadraticCurveTo(edgeX + dir * 20, topY + 14, edgeX + dir * 36 + sw, topY + 26); ctx.stroke();
    for (let i = 1; i <= 4; i++) {
      const lx = edgeX + dir * (i * 8.5) + sw * (i * 0.25);
      const ly = topY + 4 + i * 5.2;
      ctx.fillStyle = "#85A894"; ctx.beginPath(); ctx.ellipse(lx, ly, 5.5, 2.8, dir * 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFF9FB"; ctx.beginPath(); ctx.arc(lx, ly - 1.5, 2.4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#E892A4";
    ctx.beginPath(); ctx.arc(edgeX + dir * 14, topY + 14, 2.8, 0, Math.PI * 2); ctx.arc(edgeX + dir * 24, topY + 19, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCornerCitrusBough(ctx, edgeX, topY, dir, t) {
    ctx.save(); ctx.globalAlpha = 0.92;
    const sw = Math.sin(t * 1.3) * 1.3;
    ctx.strokeStyle = "#EFEAE2"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(edgeX, topY + 32); ctx.quadraticCurveTo(edgeX + dir * 22, topY + 24, edgeX + dir * 36, topY + 3); ctx.stroke();
    ctx.strokeStyle = "#7CA674"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(edgeX + dir * 4, topY + 5); ctx.quadraticCurveTo(edgeX + dir * 20, topY + 12, edgeX + dir * 34 + sw, topY + 22); ctx.stroke();
    ctx.fillStyle = "#8EB884";
    [[14, 10], [26, 15]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.ellipse(edgeX + dir * dx, topY + dy, 5, 2.4, dir * -0.4, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#F4A45E"; ctx.strokeStyle = "#B86F32"; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.arc(edgeX + dir * 18, topY + 18, 4.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(edgeX + dir * 30 + sw * 0.6, topY + 22, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF8"; ctx.beginPath(); ctx.arc(edgeX + dir * 10, topY + 16, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCornerCloudHalo(ctx, cat, edgeX, topY, dir, t) {
    ctx.save(); ctx.globalAlpha = 0.94;
    ctx.fillStyle = "#FFF9FD"; ctx.strokeStyle = "#DFBA7E"; ctx.lineWidth = 1.3;
    [[8, 12, 11], [21, 10, 9.5], [32, 7, 7.5], [10, 24, 8.5]].forEach(([dx, dy, r]) => {
      ctx.beginPath(); ctx.arc(edgeX + dir * dx, topY + dy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#FFF9FD";
    [[8, 12, 9.8], [21, 10, 8.3], [32, 7, 6.4], [10, 24, 7.3]].forEach(([dx, dy, r]) => {
      ctx.beginPath(); ctx.arc(edgeX + dir * dx, topY + dy, r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 2.8);
    ctx.fillStyle = "#F6D473";
    cat.drawStar(ctx, edgeX + dir * 24, topY + 24, 4.2);
    ctx.restore();
  }

  // --- Dây treo trần Lv.31–40 ---
  function _drawMailGarland(ctx, cat, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 30)));
    ctx.save(); ctx.strokeStyle = "#9EC0D6"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 5;
      ctx.save(); ctx.translate(px, py); ctx.rotate(Math.sin(t * 1.5 + i) * 0.1);
      cat.roundRect(ctx, -6, -4, 12, 8.5, 1.5);
      ctx.fillStyle = i % 2 === 0 ? "#FFFDF7" : "#F6EBF0"; ctx.fill();
      ctx.strokeStyle = "#8C705C"; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-5.5, -3.5); ctx.lineTo(0, 1); ctx.lineTo(5.5, -3.5); ctx.stroke();
      ctx.fillStyle = "#E67E8E"; ctx.beginPath(); ctx.arc(0, 0.5, 1.6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function _drawPomPomGarland(ctx, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(5, Math.min(8, Math.floor((x2 - x1) / 22)));
    const cols = ["#E8ACA4", "#F7E2A4", "#B8CEB2", "#D8C2EA", "#FFF8EE"];
    ctx.save(); ctx.strokeStyle = "#C49C8C"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 3.5 + Math.sin(t * 1.7 + i) * 0.7;
      ctx.fillStyle = cols[i % cols.length]; ctx.strokeStyle = "#8C6F5C"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(px, py, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  function _drawPressedFlowerGarland(ctx, cat, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 30)));
    const flCols = ["#A9C4EC", "#F4B4C6", "#F7DC88", "#C8B8E8"];
    ctx.save(); ctx.strokeStyle = "#A2B896"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 6;
      ctx.save(); ctx.translate(px, py); ctx.rotate(Math.sin(t * 1.4 + i) * 0.09);
      cat.roundRect(ctx, -4.5, -5.5, 9, 11.5, 1.8);
      ctx.fillStyle = "rgba(255, 253, 246, 0.92)"; ctx.fill();
      ctx.strokeStyle = "#95AB8B"; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.fillStyle = flCols[i % flCols.length]; ctx.beginPath(); ctx.arc(0, 0.5, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#C9A57C"; ctx.fillRect(-1.5, -7, 3, 2.5);
      ctx.restore();
    }
    ctx.restore();
  }

  function _drawFilmstripGarland(ctx, cat, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 28)));
    ctx.save(); ctx.strokeStyle = "#7D6B78"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 5;
      ctx.save(); ctx.translate(px, py);
      cat.roundRect(ctx, -6, -4.5, 12, 9, 1.5);
      ctx.fillStyle = "#6B5B66"; ctx.fill();
      ctx.fillStyle = (i + Math.floor(t * 1.5)) % 2 === 0 ? "#FCE4A4" : "#F6C2CC";
      ctx.fillRect(-4, -2.5, 8, 5);
      ctx.restore();
    }
    ctx.restore();
  }

  function _drawOrigamiCraneGarland(ctx, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 30)));
    const cols = ["#FFFDF7", "#F5BEC8", "#A4C2DE"];
    ctx.save(); ctx.strokeStyle = "#D68A90"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 7;
      ctx.save(); ctx.translate(px, py + Math.sin(t * 1.8 + i) * 1.1);
      ctx.fillStyle = cols[i % cols.length]; ctx.strokeStyle = "#7D6C64"; ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(0, -5); ctx.lineTo(7, 0); ctx.lineTo(0, 3.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function _drawWindmillGarland(ctx, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 30)));
    const cols = ["#9BBCE0", "#FCE59E", "#F5B8C8", "#B8D8B2"];
    ctx.save(); ctx.strokeStyle = "#95B4D4"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 6;
      ctx.save(); ctx.translate(px, py); ctx.rotate(t * 1.1 + i);
      for (let k = 0; k < 4; k++) {
        ctx.rotate(Math.PI / 2);
        ctx.fillStyle = k % 2 === 0 ? cols[i % cols.length] : "#FFFDF8";
        ctx.strokeStyle = "#7A6A5E"; ctx.lineWidth = 0.7;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(5.5, -2.2); ctx.lineTo(4.2, 2.2); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function _drawPrismDiamondGarland(ctx, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 28)));
    const cols = ["#F5BED2", "#FCE6A2", "#BCE3EC", "#D8C2F0"];
    ctx.save(); ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.15;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 7;
      ctx.save(); ctx.globalAlpha = 0.78 + 0.2 * Math.sin(t * 2.4 + i);
      ctx.fillStyle = cols[i % cols.length]; ctx.strokeStyle = "#B88C46"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(px, py - 5.5); ctx.lineTo(px + 4, py); ctx.lineTo(px, py + 6.5); ctx.lineTo(px - 4, py); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  function _drawGondolaCableGarland(ctx, cat, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(5, Math.floor((x2 - x1) / 34)));
    ctx.save(); ctx.strokeStyle = "#8C7D86"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 7;
      ctx.save(); ctx.translate(px, py); ctx.rotate(Math.sin(t * 1.4 + i) * 0.08);
      ctx.strokeStyle = "#7D6B76"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, -6); ctx.lineTo(0, -2); ctx.stroke();
      cat.roundRect(ctx, -5.5, -2, 11, 8, 3);
      ctx.fillStyle = i % 2 === 0 ? "#E8A6B6" : "#FFFDF9"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#D4ECFA"; ctx.fillRect(-3.5, 0, 7, 3.2);
      ctx.restore();
    }
    ctx.restore();
  }

  function _drawCitrusSliceGarland(ctx, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 28)));
    ctx.save(); ctx.strokeStyle = "#C99F72"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 5 + Math.sin(t * 1.5 + i) * 0.6;
      ctx.fillStyle = i % 2 === 0 ? "#F4A45E" : "#F8CE78";
      ctx.strokeStyle = "#B87236"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.arc(px, py, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF7E2"; ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function _drawRainbowCloudGarland(ctx, cat, x1, x2, yTop, sag, t) {
    const midX = (x1 + x2) / 2, ctrlY = yTop + sag * 2;
    const count = Math.max(4, Math.min(6, Math.floor((x2 - x1) / 30)));
    ctx.save(); ctx.strokeStyle = "#E5B974"; ctx.lineWidth = 1.15;
    ctx.beginPath(); ctx.moveTo(x1, yTop); ctx.quadraticCurveTo(midX, ctrlY, x2, yTop); ctx.stroke();
    for (let i = 1; i <= count; i++) {
      const u = i / (count + 1);
      const px = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * midX + u * u * x2;
      const py = (1 - u) * (1 - u) * yTop + 2 * (1 - u) * u * ctrlY + u * u * yTop + 5;
      if (i % 2 === 1) {
        ctx.fillStyle = "#FFFDFB"; ctx.strokeStyle = "#D4B8D8"; ctx.lineWidth = 0.85;
        ctx.beginPath(); ctx.arc(px - 3, py, 3, 0, Math.PI * 2); ctx.arc(px + 3, py, 3, 0, Math.PI * 2); ctx.arc(px, py - 2, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        ctx.fillStyle = "#F6D473"; cat.drawStar(ctx, px, py + 1, 3.8 + Math.sin(t * 2.5 + i) * 0.4);
      }
    }
    ctx.restore();
  }

  // --- Pocket A (Tường trái dưới kệ) Lv.31–40 ---
  function _drawPostPigeonholeWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - 22, cy - 18, 44, 36, 5);
    ctx.fillStyle = "#E8D3B9"; ctx.fill(); ctx.strokeStyle = "#8C6F56"; ctx.lineWidth = 1.6; ctx.stroke();
    const envCols = ["#FFFDF8", "#F6D4DC", "#D5E6F4", "#FCE8B4", "#FFFDF8", "#D6E8D0"];
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        const bx = cx - 18 + c * 13, by = cy - 13 + r * 15;
        ctx.fillStyle = "#B89A7E"; ctx.fillRect(bx, by, 10, 11);
        ctx.fillStyle = envCols[r * 3 + c]; ctx.fillRect(bx + 1.5, by + 3, 7, 7);
      }
    }
    ctx.restore();
  }

  function _drawYarnCubbyWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - 21, cy - 18, 42, 36, 6);
    ctx.fillStyle = "#F5E7D6"; ctx.fill(); ctx.strokeStyle = "#9C7A64"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.strokeStyle = "#BFA088"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(cx - 20, cy); ctx.lineTo(cx + 20, cy); ctx.moveTo(cx, cy - 17); ctx.lineTo(cx, cy + 17); ctx.stroke();
    [[-10, -8, "#E8ACA4"], [10, -8, "#B8CEB2"], [-10, 9, "#FCE4A4"], [10, 9, "#D8C2EA"]].forEach(([dx, dy, col]) => {
      ctx.fillStyle = col; ctx.strokeStyle = "#7D6252"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  }

  function _drawHerbariumFrameWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - 19, cy - 20, 38, 40, 5);
    ctx.fillStyle = "#FFFDF6"; ctx.fill(); ctx.strokeStyle = "#C9A86B"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.strokeStyle = "#8EAA7E"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(cx, cy + 13); ctx.quadraticCurveTo(cx - 3, cy, cx + 2, cy - 12); ctx.stroke();
    ctx.fillStyle = "#A9C4EC"; ctx.beginPath(); ctx.arc(cx + 2, cy - 11, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F6B8C8"; ctx.beginPath(); ctx.arc(cx - 6, cy - 2, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#EFE2C8"; ctx.fillRect(cx - 12, cy + 10, 24, 5.5);
    ctx.restore();
  }

  function _drawCinemaPosterWall(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.94;
    cat.roundRect(ctx, cx - 20, cy - 21, 40, 42, 5);
    ctx.fillStyle = "#6E627C"; ctx.fill(); ctx.strokeStyle = "#E8C374"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = "#F5BCC8"; ctx.fillRect(cx - 15, cy - 15, 30, 18);
    ctx.fillStyle = "#FCE79E"; cat.drawStar(ctx, cx, cy - 6, 5.2 + Math.sin(t * 2.5) * 0.5);
    ctx.fillStyle = "#FFFDF8"; ctx.font = '800 6.5px "Quicksand", sans-serif'; ctx.textAlign = "center";
    ctx.fillText("CINEMA", cx, cy + 13);
    ctx.restore();
  }

  function _drawKakejikuScrollWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    ctx.fillStyle = "#8C6F56";
    cat.roundRect(ctx, cx - 19, cy - 21, 38, 4, 2); ctx.fill();
    cat.roundRect(ctx, cx - 19, cy + 17, 38, 4, 2); ctx.fill();
    ctx.fillStyle = "#FAF5EB"; ctx.strokeStyle = "#C4B49C"; ctx.lineWidth = 1.2;
    ctx.fillRect(cx - 15, cy - 17, 30, 34); ctx.strokeRect(cx - 15, cy - 17, 30, 34);
    ctx.fillStyle = "#E88B92"; ctx.beginPath(); ctx.arc(cx + 4, cy - 7, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#95AFCB";
    ctx.beginPath(); ctx.moveTo(cx - 15, cy + 16); ctx.lineTo(cx - 3, cy + 1); ctx.lineTo(cx + 15, cy + 16); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function _drawDelftTileWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.94;
    cat.roundRect(ctx, cx - 20, cy - 20, 40, 40, 4);
    ctx.fillStyle = "#FFFDF9"; ctx.fill(); ctx.strokeStyle = "#88ACD6"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.strokeStyle = "#B8D0EC"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cx, cy - 19); ctx.lineTo(cx, cy + 19); ctx.moveTo(cx - 19, cy); ctx.lineTo(cx + 19, cy); ctx.stroke();
    ctx.fillStyle = "#7BA4D2";
    [[-10, -10], [10, 10]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 4.2, 0, Math.PI * 2); ctx.fill(); });
    ctx.strokeStyle = "#7BA4D2"; ctx.lineWidth = 1.4;
    [[10, -10], [-10, 10]].forEach(([dx, dy]) => {
      ctx.beginPath(); ctx.moveTo(cx + dx - 4, cy + dy - 4); ctx.lineTo(cx + dx + 4, cy + dy + 4);
      ctx.moveTo(cx + dx + 4, cy + dy - 4); ctx.lineTo(cx + dx - 4, cy + dy + 4); ctx.stroke();
    });
    ctx.restore();
  }

  function _drawStainedSunburstWall(ctx, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.94;
    ctx.fillStyle = "#FFF8EB"; ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy, 19, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const segCols = ["#F5BED2", "#FCE6A2", "#BCE3EC", "#D8C2F0", "#C4E2BC", "#FAD2B8"];
    for (let i = 0; i < 6; i++) {
      const a1 = (i * Math.PI) / 3, a2 = a1 + Math.PI / 3;
      ctx.fillStyle = segCols[i];
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 17, a1, a2); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.1; ctx.stroke();
    }
    ctx.fillStyle = "#FFFDF6"; ctx.beginPath(); ctx.arc(cx, cy, 6 + Math.sin(t * 2) * 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawCrossedSkisWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    [-0.48, 0.48].forEach((rot, i) => {
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(rot);
      cat.roundRect(ctx, -4, -22, 8, 44, 4);
      ctx.fillStyle = i === 0 ? "#E8B2BE" : "#FFF6EA"; ctx.fill();
      ctx.strokeStyle = "#8C6A5C"; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.fillStyle = "#B8D2E8"; ctx.fillRect(-3.5, -4, 7, 8);
      ctx.restore();
    });
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(cx, cy, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#95B4D4";
    ctx.beginPath(); ctx.moveTo(cx - 5, cy + 3); ctx.lineTo(cx, cy - 4); ctx.lineTo(cx + 5, cy + 3); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  function _drawTerraceTileMosaicWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.94;
    cat.roundRect(ctx, cx - 20, cy - 20, 40, 40, 7);
    ctx.fillStyle = "#FFFBF2"; ctx.fill(); ctx.strokeStyle = "#E8A874"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = "#D8ECF8";
    ctx.beginPath(); ctx.arc(cx, cy - 4, 12, Math.PI, 0); ctx.lineTo(cx + 12, cy + 14); ctx.lineTo(cx - 12, cy + 14); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#8EB884"; ctx.beginPath(); ctx.arc(cx, cy - 1, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F49E58";
    [[-3, -3], [3, -1], [0, 3]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 2.3, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = "#C98D64"; ctx.fillRect(cx - 2, cy + 7, 4, 7);
    ctx.restore();
  }

  function _drawCloudPalaceCrestWall(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.95;
    ctx.fillStyle = "#FFFDFB"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(cx - 17, cy - 2, 7.5, 11, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx + 17, cy - 2, 7.5, 11, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const g = ctx.createLinearGradient(cx, cy - 16, cx, cy + 16);
    g.addColorStop(0, "#FCE2EE"); g.addColorStop(0.5, "#FFF7DE"); g.addColorStop(1, "#DCF0FC");
    ctx.fillStyle = g; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(cx, cy, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F6D473"; cat.drawStar(ctx, cx, cy, 6.2 + Math.sin(t * 2.6) * 0.5);
    ctx.restore();
  }

  // --- Pocket C (Tường phải trên máy pha) Lv.31–40 ---
  function _drawWaxSealStampBoard(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - 16, cy - 18, 32, 36, 5);
    ctx.fillStyle = "#FFF9EE"; ctx.fill(); ctx.strokeStyle = "#9EC0D6"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#C4DCF0"; ctx.fillRect(cx - 11, cy - 13, 10, 12);
    ctx.fillStyle = "#F7C8D4"; ctx.fillRect(cx + 1, cy - 13, 10, 12);
    ctx.fillStyle = "#E47E8C"; ctx.beginPath(); ctx.arc(cx - 5, cy + 8, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F2CA6B"; ctx.beginPath(); ctx.arc(cx + 6, cy + 8, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawEmbroideryHoopWall(ctx, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    [[cx - 4, cy - 6, 12, "#FFF8EE", "#E8929E"], [cx + 5, cy + 9, 10, "#F3F8F0", "#9BB892"]].forEach(([hx, hy, r, bg, st]) => {
      ctx.fillStyle = bg; ctx.strokeStyle = "#C29C78"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(hx, hy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = st; ctx.beginPath(); ctx.arc(hx, hy, 3.6, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  function _drawButterflyShadowbox(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    cat.roundRect(ctx, cx - 16, cy - 18, 32, 36, 6);
    ctx.fillStyle = "#F9FBF4"; ctx.fill(); ctx.strokeStyle = "#B8CEAC"; ctx.lineWidth = 1.6; ctx.stroke();
    [[-5, -7, "#A9C4EC"], [5, 0, "#F5B8C8"], [-3, 9, "#FCE394"]].forEach(([dx, dy, col]) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(cx + dx - 3, cy + dy, 3.5, 2.3, -0.3, 0, Math.PI * 2);
      ctx.ellipse(cx + dx + 3, cy + dy, 3.5, 2.3, 0.3, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function _drawFilmReelWall(ctx, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.93;
    [[cx - 5, cy - 7, 11, 0.6], [cx + 6, cy + 8, 9.5, -0.8]].forEach(([rx, ry, r, spd]) => {
      ctx.save(); ctx.translate(rx, ry); ctx.rotate(t * spd);
      ctx.fillStyle = "#E8D5B0"; ctx.strokeStyle = "#8C6F56"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#6E627C";
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        ctx.beginPath(); ctx.arc(Math.cos(a) * (r * 0.52), Math.sin(a) * (r * 0.52), 2.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    });
    ctx.restore();
  }

  function _drawOrigamiShelfWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    ctx.fillStyle = "#D4BA9A"; ctx.strokeStyle = "#8C6F56"; ctx.lineWidth = 1.2;
    cat.roundRect(ctx, cx - 16, cy - 4, 32, 4, 2); ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, cx - 16, cy + 12, 32, 4, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5BEC8";
    ctx.beginPath(); ctx.moveTo(cx - 10, cy - 5); ctx.lineTo(cx - 2, cy - 15); ctx.lineTo(cx + 6, cy - 5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#A4C2DE"; cat.roundRect(ctx, cx - 10, cy + 3, 10, 9, 1.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE5A2"; cat.roundRect(ctx, cx + 2, cy + 5, 9, 7, 1.5); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawWoodToyShelfWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    ctx.fillStyle = "#DFC4A2"; ctx.strokeStyle = "#8C6F56"; ctx.lineWidth = 1.2;
    cat.roundRect(ctx, cx - 17, cy + 8, 34, 4.5, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#9BBCE0"; cat.roundRect(ctx, cx - 13, cy - 1, 9, 9, 1.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE49E"; cat.roundRect(ctx, cx - 11, cy - 9, 7, 8, 1.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5B8C8";
    ctx.beginPath(); ctx.arc(cx + 6, cy + 2, 6, 0, Math.PI); ctx.stroke();
    cat.roundRect(ctx, cx + 1, cy - 6, 10, 7, 2.5); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawGlassBottleLedgeWall(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.94;
    ctx.fillStyle = "#E8D5BC"; ctx.strokeStyle = "#B88C46"; ctx.lineWidth = 1.3;
    cat.roundRect(ctx, cx - 17, cy + 9, 34, 4.5, 2); ctx.fill(); ctx.stroke();
    [[-10, 14, "#F5BED2"], [0, 18, "#FCE6A2"], [10, 13, "#BCE3EC"]].forEach(([dx, h, col], i) => {
      ctx.fillStyle = col; ctx.strokeStyle = "#8C6D46"; ctx.lineWidth = 1.1;
      cat.roundRect(ctx, cx + dx - 3.8, cy + 9 - h, 7.6, h, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = `rgba(255,255,255,${0.55 + 0.3 * Math.sin(t * 2 + i)})`;
      ctx.fillRect(cx + dx - 1.5, cy + 12 - h, 2, h - 6);
    });
    ctx.restore();
  }

  function _drawAlpineMittenRackWall(ctx, cat, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.93;
    ctx.fillStyle = "#D4B59A"; ctx.strokeStyle = "#8C6A52"; ctx.lineWidth = 1.3;
    cat.roundRect(ctx, cx - 16, cy - 12, 32, 5, 2.5); ctx.fill(); ctx.stroke();
    [[-8, "#E8A6B6"], [8, "#B8D2E8"]].forEach(([dx, col]) => {
      ctx.strokeStyle = "#9C7A64"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx + dx, cy - 7); ctx.lineTo(cx + dx, cy - 1); ctx.stroke();
      ctx.fillStyle = col; ctx.strokeStyle = "#7D5D5C"; ctx.lineWidth = 1.1;
      cat.roundRect(ctx, cx + dx - 5, cy - 1, 10, 14, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9"; ctx.fillRect(cx + dx - 5, cy - 1, 10, 3.5);
    });
    ctx.restore();
  }

  function _drawWroughtIronPlanterWall(ctx, cx, cy) {
    ctx.save(); ctx.globalAlpha = 0.94;
    ctx.strokeStyle = "#EFEAE2"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(cx, cy - 8, 12, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = "#E2A685"; ctx.strokeStyle = "#8C5E44"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(cx - 10, cy); ctx.lineTo(cx + 10, cy); ctx.lineTo(cx + 7, cy + 13); ctx.lineTo(cx - 7, cy + 13); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8EB884"; ctx.beginPath(); ctx.arc(cx, cy - 4, 9.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F49E58";
    ctx.beginPath(); ctx.arc(cx - 4, cy - 5, 2.4, 0, Math.PI * 2); ctx.arc(cx + 4, cy - 3, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawCelestialBellChimeWall(ctx, cat, cx, cy, t) {
    ctx.save(); ctx.globalAlpha = 0.95;
    ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx, cy - 11, 11, Math.PI, 0); ctx.stroke();
    [-8, 0, 8].forEach((dx, i) => {
      const sway = Math.sin(t * 2 + i) * 1.2;
      ctx.strokeStyle = "#DFBA7E"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx + dx, cy - 11); ctx.lineTo(cx + dx + sway, cy + 5 + (i === 1 ? 6 : 0)); ctx.stroke();
      ctx.fillStyle = i === 1 ? "#FCE49C" : "#F8D8EC"; ctx.strokeStyle = "#B88C46"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx + dx + sway, cy + 7 + (i === 1 ? 6 : 0), i === 1 ? 4.5 : 3.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#F6D473"; cat.drawStar(ctx, cx, cy - 23, 4.2);
    ctx.restore();
  }

  // --- Vật treo cạnh cửa sổ Lv.31–40 ---
  function _drawAirmailCharm(ctx, cat, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.93; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.6) * 0.08);
    ctx.strokeStyle = "#9EC0D6"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 10); ctx.stroke();
    cat.roundRect(ctx, -8, 10, 16, 11, 2); ctx.fillStyle = "#FFFDF7"; ctx.fill(); ctx.strokeStyle = "#7D6252"; ctx.stroke();
    ctx.fillStyle = "#E47E8C"; ctx.beginPath(); ctx.arc(0, 15.5, 2.3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawYarnBallCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.93; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.5) * 0.09);
    ctx.strokeStyle = "#C49C8C"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 12); ctx.stroke();
    ctx.fillStyle = "#E8ACA4"; ctx.strokeStyle = "#7D5850"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(0, 18, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#8C654A"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-8, 10); ctx.lineTo(7, 24); ctx.stroke();
    ctx.restore();
  }

  function _drawButterflyCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.93; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.9) * 0.11);
    ctx.strokeStyle = "#A2B896"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 14); ctx.stroke();
    ctx.fillStyle = "#D8C4F2"; ctx.strokeStyle = "#7A6A94"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(-5, 17, 5, 3.6, -0.35, 0, Math.PI * 2); ctx.ellipse(5, 17, 5, 3.6, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  function _drawClapperboardCharm(ctx, cat, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.93; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.5) * 0.08);
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 10); ctx.stroke();
    cat.roundRect(ctx, -7, 10, 14, 13, 2); ctx.fillStyle = "#6E627C"; ctx.fill(); ctx.strokeStyle = "#4A3525"; ctx.stroke();
    ctx.fillStyle = "#FFFDF8"; ctx.fillRect(-7, 10, 14, 3.5);
    ctx.restore();
  }

  function _drawOrigamiCraneCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.93; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.7) * 0.1);
    ctx.strokeStyle = "#E48C94"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 24); ctx.stroke();
    [13, 23].forEach((cy, i) => {
      ctx.fillStyle = i === 0 ? "#FFFDF7" : "#F5BEC8"; ctx.strokeStyle = "#7D6252"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(-7, cy); ctx.lineTo(0, cy - 4.5); ctx.lineTo(7, cy); ctx.lineTo(0, cy + 3.5); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    ctx.restore();
  }

  function _drawPinwheelCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.93; ctx.translate(x, y);
    ctx.strokeStyle = "#9BBCE0"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 16); ctx.stroke();
    ctx.translate(0, 18); ctx.rotate(t * 1.4);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = i % 2 === 0 ? "#9BBCE0" : "#FCE59E"; ctx.strokeStyle = "#6E5A4C"; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(7, -2.8); ctx.lineTo(5.2, 2.8); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  function _drawSuncatcherCharm(ctx, cat, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.94; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.5) * 0.08);
    ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 10); ctx.stroke();
    ctx.fillStyle = "#BCE3EC"; ctx.strokeStyle = "#B88C46"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(6, 17); ctx.lineTo(0, 26); ctx.lineTo(-6, 17); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFF7C2"; cat.drawStar(ctx, 0, 17, 3.2);
    ctx.restore();
  }

  function _drawGondolaCharm(ctx, cat, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.93; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.4) * 0.09);
    ctx.strokeStyle = "#8C7D86"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 11); ctx.stroke();
    cat.roundRect(ctx, -6.5, 11, 13, 11, 3.5); ctx.fillStyle = "#E8A6B6"; ctx.fill(); ctx.strokeStyle = "#6E545E"; ctx.stroke();
    ctx.fillStyle = "#D8EFFA"; ctx.fillRect(-4, 13.5, 8, 4.5);
    ctx.restore();
  }

  function _drawOrangeSliceCharm(ctx, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.94; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.6) * 0.09);
    ctx.strokeStyle = "#C99F72"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 12); ctx.stroke();
    ctx.fillStyle = "#F4A45E"; ctx.strokeStyle = "#B86F32"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(0, 18, 6.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFF5D8"; ctx.beginPath(); ctx.arc(0, 18, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function _drawPegasusWingCharm(ctx, cat, x, y, t) {
    ctx.save(); ctx.globalAlpha = 0.95; ctx.translate(x, y); ctx.rotate(Math.sin(t * 1.6) * 0.1);
    ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(0, -10); ctx.lineTo(0, 12); ctx.stroke();
    ctx.fillStyle = "#FFFDFB"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(0, 18, 5.2, 8.8, 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F6D473"; cat.drawStar(ctx, 0, 28, 3.6);
    ctx.restore();
  }

  /* ==========================================================================
     MINI PREVIEW DECOR TRONG SỔ BỘ SƯU TẬP (ALBUM — TAB CẤP QUÁN Lv.1–Lv.40)
     ========================================================================== */
  function drawMiniPreviewDecor(ctx, w, h, theme) {
    const cat = getCat();
    const lvl = Math.max(1, Number((theme && theme.level) || 1));

    ctx.save();
    if (lvl >= 2) {
      const col = lvl === 11 ? "#E3956B"
        : lvl === 12 ? "#9FCFD9"
        : lvl === 14 ? "#FFFFFF"
        : lvl === 16 ? "#F5DB7B"
        : lvl === 19 ? "#D6E8F8"
        : lvl === 20 ? "#F1C6CE"
        : (lvl === 6 || lvl === 3 || lvl === 18) ? "#F3B6C6"
        : "#9EC197";
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(5, 13, 3.3, 0, Math.PI * 2);
      ctx.arc(10, 11, 2.7, 0, Math.PI * 2);
      ctx.arc(w - 5, 13, 3.3, 0, Math.PI * 2);
      ctx.arc(w - 10, 11, 2.7, 0, Math.PI * 2);
      ctx.fill();
    }

    if (lvl >= 3) {
      ctx.strokeStyle = lvl >= 19 ? "#CFA249" : "#B59C86";
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(14, 11); ctx.quadraticCurveTo(32, 18, 44, 11);
      ctx.moveTo(92, 11); ctx.quadraticCurveTo(103, 17, 112, 11);
      ctx.stroke();

      if (lvl === 13) {
        [21, 31, 40, 102].forEach((lx, i) => {
          ctx.fillStyle = i % 2 === 0 ? "#F2A59E" : "#FBD58E";
          ctx.beginPath(); ctx.ellipse(lx, 17, 2.6, 3.4, 0, 0, Math.PI * 2); ctx.fill();
        });
      } else if (lvl === 19 || lvl === 20) {
        [20, 30, 39, 102].forEach((sx) => {
          ctx.fillStyle = "#F6D473";
          cat.drawStar(ctx, sx, 16, 2.5);
        });
      } else {
        [22, 30, 38].forEach((bx, idx) => {
          ctx.fillStyle = idx % 2 === 0 ? (theme.awningA || "#F3CAD2") : "#F5D276";
          ctx.beginPath();
          ctx.moveTo(bx - 2.5, 13.5); ctx.lineTo(bx + 2.5, 13.5); ctx.lineTo(bx, 18);
          ctx.closePath(); ctx.fill();
        });
      }
    }

    if (lvl >= 2) {
      const px = w - 22, py = 28;
      cat.roundRect(ctx, px, py, 16, 13, 2.5);
      ctx.fillStyle = lvl >= 20 ? "#FFF8DE" : "#FFFDF8";
      ctx.fill();
      ctx.strokeStyle = lvl >= 10 ? "#CFA249" : "#AE9176";
      ctx.lineWidth = 1;
      ctx.stroke();
      if (lvl >= 5) {
        ctx.fillStyle = "#F4CF74";
        cat.drawStar(ctx, px + 8, py + 6.5, 3);
      }
    }

    if (lvl >= 11) {
      const lx = 12, ly = 44;
      const badgeCol = lvl === 11 ? "#E3956B"
        : lvl === 12 ? "#8FC7D8"
        : lvl === 13 ? "#F2B3BA"
        : lvl === 14 ? "#88AA96"
        : lvl === 15 ? "#95BC8E"
        : lvl === 16 ? "#FCE37A"
        : lvl === 17 ? "#FCE586"
        : lvl === 18 ? "#F5BBD2"
        : lvl === 19 ? "#5A6C99"
        : lvl === 21 ? "#C48A78"
        : lvl === 22 ? "#8EC9D4"
        : lvl === 23 ? "#9EB39A"
        : lvl === 24 ? "#DF9C8E"
        : lvl === 25 ? "#E2A685"
        : lvl === 26 ? "#D9A28A"
        : lvl === 27 ? "#A7C7E3"
        : lvl === 28 ? "#C5B0E4"
        : lvl === 29 ? "#D9949A"
        : lvl === 30 ? "#F5CF6B"
        : lvl === 31 ? "#9EC0D6"
        : lvl === 32 ? "#E2A69E"
        : lvl === 33 ? "#B8CEAC"
        : lvl === 34 ? "#DF98A4"
        : lvl === 35 ? "#95AFCB"
        : lvl === 36 ? "#9BBCE0"
        : lvl === 37 ? "#D8B4DE"
        : lvl === 38 ? "#E4B2BE"
        : lvl === 39 ? "#F2B47E"
        : "#F6D473";
      ctx.fillStyle = badgeCol;
      ctx.strokeStyle = "#8C705C";
      ctx.lineWidth = 0.85;
      ctx.beginPath(); ctx.arc(lx, ly, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    if (lvl >= 8 && lvl !== 13) {
      ctx.fillStyle = "#FCE694";
      [18, 28, 38, 98, 107].forEach((fx) => {
        ctx.beginPath(); ctx.arc(fx, 15, 1.4, 0, Math.PI * 2); ctx.fill();
      });
    }
    ctx.restore();
  }


  /* ==========================================================================
     PHẦN G: 20 KHUNG CẢNH NGOÀI CỬA SỔ ĐỘC BẢN (Lv.1–Lv.20 · KHÔNG LẶP Ý TƯỞNG)
     - Vẽ theo hệ tọa độ chuẩn hóa 140×140 rồi tự co giãn vừa mọi dáng cửa sổ
       (cả Canvas chính lẫn khung xem trước mini trong Sổ Bộ Sưu Tập)
     - Bảng màu pastel dịu nhẹ, độ tương phản vừa phải để làm nền êm mắt
     ========================================================================== */
  function drawWindowScenery(ctx, box, t, theme, isMini) {
    if (!box || !theme) return;
    const cat = getCat();
    const lvl = Math.max(1, Number(theme.level || 1));
    const winW = Math.max(10, box.right - box.left);
    const winH = Math.max(10, box.bottom - box.top);

    ctx.save();
    ctx.translate(box.left, box.top);
    ctx.scale(winW / 140, winH / 140);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    switch (lvl) {
      case 1:  _scenery01MorningTown(ctx, cat, t); break;
      case 2:  _scenery02TeaBamboo(ctx, cat, t); break;
      case 3:  _scenery03StrawberryWindmill(ctx, cat, t); break;
      case 4:  _scenery04SunflowerApiary(ctx, cat, t); break;
      case 5:  _scenery05CloudBalloons(ctx, cat, t); break;
      case 6:  _scenery06SakuraBridge(ctx, cat, t); break;
      case 7:  _scenery07LavenderProvence(ctx, cat, t); break;
      case 8:  _scenery08SunsetLake(ctx, cat, t); break;
      case 9:  _scenery09RainyStreet(ctx, cat, t); break;
      case 10: _scenery10StarryVillage(ctx, cat, t); break;
      case 11: _scenery11MapleParkBench(ctx, cat, t); break;
      case 12: _scenery12LighthouseCoast(ctx, cat, t); break;
      case 13: _scenery13AncientLanternRiver(ctx, cat, t); break;
      case 14: _scenery14SnowChalet(ctx, cat, t); break;
      case 15: _scenery15BotanicalFountain(ctx, cat, t); break;
      case 16: _scenery16MediterraneanBay(ctx, cat, t); break;
      case 17: _scenery17FireflyWoodland(ctx, cat, t); break;
      case 18: _scenery18CarnivalFerris(ctx, cat, t); break;
      case 19: _scenery19ObservatoryAurora(ctx, cat, t); break;
      case 20: _scenery20RoyalCastle(ctx, cat, t); break;
      case 21: _scenery21MilkExpressValley(ctx, cat, t); break;
      case 22: _scenery22CoralAquariumDeep(ctx, cat, t); break;
      case 23: _scenery23AtticRoofsCat(ctx, cat, t); break;
      case 24: _scenery24LofiCitySunset(ctx, cat, t); break;
      case 25: _scenery25OasisNightDunes(ctx, cat, t); break;
      case 26: _scenery26ClayCourtyardSun(ctx, cat, t); break;
      case 27: _scenery27FloatingAirshipIsles(ctx, cat, t); break;
      case 28: _scenery28AlchemyCrystalGarden(ctx, cat, t); break;
      case 29: _scenery29OnsenCamelliaBath(ctx, cat, t); break;
      case 30: _scenery30MusicBoxSwanLake(ctx, cat, t); break;
      case 31: _scenery31MailbirdPost(ctx, cat, t); break;
      case 32: _scenery32YarnCottage(ctx, cat, t); break;
      case 33: _scenery33PressedMeadow(ctx, cat, t); break;
      case 34: _scenery34CinemaTwilight(ctx, cat, t); break;
      case 35: _scenery35WashiKoiGarden(ctx, cat, t); break;
      case 36: _scenery36WindmillTulips(ctx, cat, t); break;
      case 37: _scenery37PrismGlassAtelier(ctx, cat, t); break;
      case 38: _scenery38AlpineCableCar(ctx, cat, t); break;
      case 39: _scenery39CitrusRooftopSunset(ctx, cat, t); break;
      default: _scenery40CloudPalaceRainbow(ctx, cat, t); break;
    }

    ctx.restore();
  }

  // Lv.1 — Thị trấn sáng sớm: mái ngói pastel, ống khói lò bánh bốc khói & bụi hoa hồng
  function _scenery01MorningTown(ctx, cat, t) {
    // Distant pastel roof silhouettes
    ctx.fillStyle = "#EADAC8";
    ctx.fillRect(0, 96, 140, 46);
    ctx.fillStyle = "#E8B9AF";
    ctx.beginPath(); ctx.moveTo(-4, 98); ctx.lineTo(28, 74); ctx.lineTo(60, 98); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#F7EFE2";
    ctx.fillRect(6, 98, 46, 42);
    // Warm tiny lit attic window
    ctx.fillStyle = "#FCE7A9";
    cat.roundRect(ctx, 24, 106, 10, 12, 5); ctx.fill();

    // Right bakery house with smoking brick chimney
    ctx.fillStyle = "#D69E8E";
    ctx.fillRect(102, 58, 12, 22);
    // Gentle curling chimney smoke
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.45 + i * 0.33) % 1;
      ctx.fillStyle = `rgba(255, 253, 249, ${(1 - p) * 0.72})`;
      ctx.beginPath();
      ctx.arc(108 + Math.sin(p * 5) * 4, 54 - p * 26, 4 + p * 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "#DFA69C";
    ctx.beginPath(); ctx.moveTo(56, 94); ctx.lineTo(96, 68); ctx.lineTo(142, 94); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#FFF7EB";
    ctx.fillRect(64, 94, 72, 46);
    ctx.fillStyle = "#BBD2DE";
    cat.roundRect(ctx, 84, 104, 14, 16, 3); ctx.fill();
    cat.roundRect(ctx, 106, 104, 14, 16, 3); ctx.fill();

    // Blooming morning garden hedge along bottom
    ctx.fillStyle = "#A9C8A2";
    [12, 34, 58, 86, 114, 134].forEach((bx, i) => {
      ctx.beginPath(); ctx.arc(bx, 136 - (i % 2) * 3, 16, Math.PI, 0); ctx.fill();
    });
    ctx.fillStyle = "#F4BDC9";
    [[24, 127], [46, 131], [94, 128], [122, 132]].forEach(([fx, fy]) => {
      ctx.beginPath(); ctx.arc(fx, fy, 3.2, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.2 — Vườn trà bậc thang, rừng tre xanh đung đưa & đèn đá Nhật (Toro)
  function _scenery02TeaBamboo(ctx, cat, t) {
    // Soft terraced tea plantation slopes (layered stepped bands)
    const terraces = [
      { y: 92, col: "#C9E0C3" },
      { y: 106, col: "#B4D4AD" },
      { y: 122, col: "#9EC497" }
    ];
    terraces.forEach((tr, idx) => {
      ctx.fillStyle = tr.col;
      ctx.beginPath();
      ctx.moveTo(0, tr.y);
      ctx.quadraticCurveTo(48 + idx * 10, tr.y - 12, 140, tr.y + 4);
      ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(114, 148, 108, 0.32)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(0, tr.y); ctx.quadraticCurveTo(48 + idx * 10, tr.y - 12, 140, tr.y + 4); ctx.stroke();
    });

    // Slender bamboo stalks swaying gently on the left
    const sway = Math.sin(t * 1.3) * 2.2;
    [
      { x: 18, w: 5.5, col: "#8DB586" },
      { x: 32, w: 4.5, col: "#A5C89E" },
      { x: 44, w: 3.5, col: "#BCD8B6" }
    ].forEach((b, bi) => {
      ctx.strokeStyle = b.col; ctx.lineWidth = b.w;
      ctx.beginPath();
      ctx.moveTo(b.x, 140);
      ctx.quadraticCurveTo(b.x + sway * 0.5, 76, b.x + sway + (bi - 1) * 3, 6);
      ctx.stroke();
      // Bamboo nodes & delicate leaves
      ctx.strokeStyle = "#E6F0DF"; ctx.lineWidth = 1.1;
      for (let ny = 28; ny < 130; ny += 26) {
        const nx = b.x + sway * (1 - ny / 140);
        ctx.beginPath(); ctx.moveTo(nx - b.w * 0.6, ny); ctx.lineTo(nx + b.w * 0.6, ny); ctx.stroke();
      }
      ctx.fillStyle = "#8EB886";
      ctx.beginPath();
      ctx.ellipse(b.x + 8 + sway * 0.7, 36 + bi * 14, 9, 2.6, -0.35, 0, Math.PI * 2);
      ctx.ellipse(b.x - 6 + sway * 0.5, 60 + bi * 12, 8, 2.4, 0.4, 0, Math.PI * 2);
      ctx.fill();
    });

    // Japanese stone garden lantern (Toro) on the right
    const lx = 108, ly = 128;
    ctx.fillStyle = "#D6CFC3"; ctx.strokeStyle = "#9A9184"; ctx.lineWidth = 1.2;
    ctx.fillRect(lx - 7, ly - 4, 14, 6);
    ctx.fillRect(lx - 3.5, ly - 22, 7, 18);
    // Warm glowing paper firebox
    ctx.fillStyle = "#FFF1BD";
    ctx.fillRect(lx - 7, ly - 32, 14, 10); ctx.strokeRect(lx - 7, ly - 32, 14, 10);
    // Curved stone pagoda cap
    ctx.fillStyle = "#CFC7B9";
    ctx.beginPath();
    ctx.moveTo(lx - 13, ly - 32); ctx.quadraticCurveTo(lx, ly - 44, lx + 13, ly - 32);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(lx, ly - 40, 2.5, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.3 — Vườn dâu tây: hàng rào gỗ trắng, luống dâu chín mọng & cối xay gió quay nhẹ
  function _scenery03StrawberryWindmill(ctx, cat, t) {
    // Distant meadow & pastel windmill
    ctx.fillStyle = "#DCEBD4";
    ctx.fillRect(0, 86, 140, 56);

    // Mini pastel windmill on right horizon
    const wx = 102, wy = 66;
    ctx.fillStyle = "#FFF7EE"; ctx.strokeStyle = "#B69D8A"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(wx - 11, 96); ctx.lineTo(wx - 6, wy); ctx.lineTo(wx + 6, wy); ctx.lineTo(wx + 11, 96); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F1B5C3";
    ctx.beginPath(); ctx.arc(wx, wy, 7.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Rotating sails
    ctx.save();
    ctx.translate(wx, wy + 2);
    ctx.rotate(t * 0.55);
    ctx.strokeStyle = "#B3937D"; ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -21); ctx.stroke();
      ctx.fillStyle = "rgba(255, 253, 248, 0.86)";
      ctx.fillRect(1, -20, 5.5, 14); ctx.strokeRect(1, -20, 5.5, 14);
    }
    ctx.restore();

    // Cute white wooden picket fence across mid-ground
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#CBBAA9"; ctx.lineWidth = 1;
    ctx.fillRect(0, 102, 140, 4); ctx.fillRect(0, 114, 140, 4);
    for (let px = 6; px < 140; px += 16) {
      ctx.beginPath();
      ctx.moveTo(px, 124); ctx.lineTo(px, 95); ctx.lineTo(px + 4.5, 90); ctx.lineTo(px + 9, 95); ctx.lineTo(px + 9, 124);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }

    // Lush foreground strawberry patch dotted with red berries & tiny white flowers
    ctx.fillStyle = "#9CC294";
    [16, 44, 74, 104, 130].forEach((bx, i) => {
      ctx.beginPath(); ctx.arc(bx, 138 - (i % 2) * 3, 20, Math.PI, 0); ctx.fill();
    });
    ctx.fillStyle = "#E68295";
    [[18, 128], [40, 133], [68, 127], [96, 132], [120, 128]].forEach(([sx, sy]) => {
      ctx.beginPath(); ctx.arc(sx, sy, 3.6, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#FFFDF8";
    [[30, 126], [82, 129], [109, 125]].forEach(([fx, fy]) => {
      ctx.beginPath(); ctx.arc(fx, fy, 2.5, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.4 — Đồng hoa hướng dương, tổ ong gỗ sọc pastel & 2 chú ong nhỏ bay lượn
  function _scenery04SunflowerApiary(ctx, cat, t) {
    // Golden meadow
    ctx.fillStyle = "#E4E8BA";
    ctx.fillRect(0, 96, 140, 46);
    ctx.fillStyle = "#D4DE9E";
    ctx.beginPath(); ctx.moveTo(0, 110); ctx.quadraticCurveTo(70, 98, 140, 112); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();

    // Striped pastel wooden beehive box on right
    const hx = 104, hy = 112;
    ctx.fillStyle = "#C9A57C";
    ctx.fillRect(hx - 10, hy + 8, 3, 12); ctx.fillRect(hx + 7, hy + 8, 3, 12);
    ctx.strokeStyle = "#9C7B52"; ctx.lineWidth = 1.2;
    [hy, hy - 7, hy - 14].forEach((ry, i) => {
      ctx.fillStyle = i % 2 === 0 ? "#F8E09C" : "#FCECC0";
      cat.roundRect(ctx, hx - 14, ry, 28, 8, 3); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#E4A868";
    ctx.beginPath(); ctx.moveTo(hx - 17, hy - 14); ctx.lineTo(hx, hy - 24); ctx.lineTo(hx + 17, hy - 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#6E5238";
    ctx.beginPath(); ctx.arc(hx, hy + 2, 3, 0, Math.PI * 2); ctx.fill();

    // Cheerful tall sunflowers on left & middle
    [[24, 96, 12], [50, 108, 10], [72, 118, 9]].forEach(([fx, fy, r]) => {
      ctx.strokeStyle = "#88AA79"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(fx, 140); ctx.lineTo(fx, fy); ctx.stroke();
      ctx.fillStyle = "#F8D46A";
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath(); ctx.ellipse(fx + Math.cos(a) * r * 0.72, fy + Math.sin(a) * r * 0.72, r * 0.42, r * 0.25, a, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#966948";
      ctx.beginPath(); ctx.arc(fx, fy, r * 0.45, 0, Math.PI * 2); ctx.fill();
    });

    // Two tiny bobbing bumblebees
    [[64, 62, 0], [92, 74, 1.9]].forEach(([bx, by, ph]) => {
      const x = bx + Math.sin(t * 1.8 + ph) * 8;
      const y = by + Math.cos(t * 2.6 + ph) * 4;
      ctx.fillStyle = "rgba(255,253,249,0.85)";
      ctx.beginPath(); ctx.ellipse(x - 1, y - 3.5, 3, 2, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F6CF5E"; ctx.strokeStyle = "#5C4332"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.ellipse(x, y, 4.2, 2.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
  }

  // Lv.5 — Biển mây bồng bềnh & 2 khinh khí cầu pastel bay lơ lửng
  function _scenery05CloudBalloons(ctx, cat, t) {
    // Distant small pastel hot-air balloon (right)
    const drawBalloon = (bx, by, r, c1, c2) => {
      ctx.strokeStyle = "#A38A76"; ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(bx - r * 0.35, by + r * 0.85); ctx.lineTo(bx - r * 0.25, by + r * 1.45);
      ctx.moveTo(bx + r * 0.35, by + r * 0.85); ctx.lineTo(bx + r * 0.25, by + r * 1.45);
      ctx.stroke();
      ctx.fillStyle = "#DFC19D"; ctx.strokeStyle = "#8C705C";
      cat.roundRect(ctx, bx - r * 0.32, by + r * 1.42, r * 0.64, r * 0.42, 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = c1;
      ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = c2;
      ctx.beginPath(); ctx.ellipse(bx, by, r * 0.46, r, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    };

    drawBalloon(100, 56 + Math.sin(t * 1.1) * 4, 13, "#F5C6D4", "#FFFDF8");
    drawBalloon(44, 72 + Math.cos(t * 0.9) * 5, 18, "#FCE5A4", "#C2DDF2");

    // Layered fluffy sea of clouds at the bottom
    ctx.fillStyle = "rgba(225, 240, 252, 0.78)";
    [[14, 122, 22], [52, 118, 26], [94, 121, 24], [128, 119, 20]].forEach(([cx, cy, r]) => {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#FFFDF9";
    [[8, 136, 22], [38, 131, 24], [74, 134, 26], [112, 130, 24], [138, 136, 20]].forEach(([cx, cy, r]) => {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.6 — Cầu gỗ đỏ bắc qua suối & cổng Torii dưới tán hoa anh đào rủ
  function _scenery06SakuraBridge(ctx, cat, t) {
    // Soft distant river bank & Torii gate silhouette
    ctx.fillStyle = "#EFE2E8";
    ctx.fillRect(0, 88, 140, 20);
    // Miniature pastel vermilion Torii gate
    ctx.fillStyle = "#E5989B";
    ctx.fillRect(88, 66, 3.5, 24); ctx.fillRect(108, 66, 3.5, 24);
    ctx.fillRect(82, 65, 35, 3.8); ctx.fillRect(85, 72, 29, 2.8);

    // Shimmering pastel stream below
    const rg = ctx.createLinearGradient(0, 102, 0, 140);
    rg.addColorStop(0, "#D4E6F4"); rg.addColorStop(1, "#F5DCE6");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 102, 140, 40);

    // Arched red wooden garden bridge across stream
    ctx.strokeStyle = "#DE8F96"; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(4, 126); ctx.quadraticCurveTo(64, 96, 128, 128); ctx.stroke();
    ctx.strokeStyle = "#E8A5AC"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(8, 117); ctx.quadraticCurveTo(64, 88, 124, 119); ctx.stroke();
    for (let bx = 22; bx <= 110; bx += 22) {
      const u = (bx - 4) / 124;
      const by = (1 - u) * (1 - u) * 126 + 2 * (1 - u) * u * 96 + u * u * 128;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by - 9); ctx.stroke();
    }

    // Lush weeping sakura boughs framing top-left corner
    ctx.fillStyle = "#F6C7D6";
    [[14, 18, 22], [38, 14, 19], [60, 10, 15], [8, 42, 16]].forEach(([sx, sy, r]) => {
      ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#FADCE6";
    [[24, 24, 12], [46, 20, 10]].forEach(([sx, sy, r]) => {
      ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.7 — Cánh đồng oải hương Provence thẳng tắp & ngôi nhà đá nhỏ mái tím
  function _scenery07LavenderProvence(ctx, cat, t) {
    // Distant gentle plateau
    ctx.fillStyle = "#DFD5EC";
    ctx.fillRect(0, 82, 140, 60);

    // Tiny Provence stone cottage + twin cypress trees on upper ridge
    const cx = 86, cy = 84;
    ctx.fillStyle = "#95B08F";
    ctx.beginPath(); ctx.ellipse(cx - 24, cy - 10, 5, 16, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx - 14, cy - 7, 4.2, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FAF2E6"; ctx.strokeStyle = "#A99890"; ctx.lineWidth = 1.1;
    ctx.fillRect(cx - 6, cy - 12, 26, 16); ctx.strokeRect(cx - 6, cy - 12, 26, 16);
    ctx.fillStyle = "#BFA7DA";
    ctx.beginPath(); ctx.moveTo(cx - 10, cy - 12); ctx.lineTo(cx + 7, cy - 22); ctx.lineTo(cx + 24, cy - 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE7A9"; ctx.fillRect(cx + 4, cy - 7, 5, 6);

    // Perspective rows of purple lavender converging toward the cottage!
    const vpX = 76, vpY = 86;
    const rowEnds = [-30, 8, 44, 80, 116, 152, 185];
    rowEnds.forEach((ex, i) => {
      ctx.fillStyle = i % 2 === 0 ? "#BFA6DE" : "#D3C1EB";
      ctx.beginPath();
      ctx.moveTo(vpX, vpY);
      ctx.lineTo(ex - 12, 142);
      ctx.lineTo(ex + 12, 142);
      ctx.closePath();
      ctx.fill();
    });
    // Tiny blooming purple dots along foreground rows
    ctx.fillStyle = "#A488C9";
    for (let x = 10; x < 135; x += 14) {
      ctx.beginPath(); ctx.arc(x, 128 + (x % 3) * 3, 2.6, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Lv.8 — Hoàng hôn mặt hồ: mặt trời lặn, gợn sáng phản chiếu, thuyền nhỏ & chim bay
  function _scenery08SunsetLake(ctx, cat, t) {
    // Low glowing peach-gold sun sitting right at horizon
    const sunX = 70, sunY = 82;
    const halo = ctx.createRadialGradient(sunX, sunY, 6, sunX, sunY, 44);
    halo.addColorStop(0, "rgba(255, 240, 186, 0.85)");
    halo.addColorStop(1, "rgba(255, 214, 168, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(sunX, sunY, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFF1BD";
    ctx.beginPath(); ctx.arc(sunX, sunY, 18, 0, Math.PI * 2); ctx.fill();

    // Calm sunset lake below horizon
    const lg = ctx.createLinearGradient(0, 84, 0, 140);
    lg.addColorStop(0, "#F6C8B0"); lg.addColorStop(0.55, "#E9B3B8"); lg.addColorStop(1, "#C9A5BA");
    ctx.fillStyle = lg;
    ctx.fillRect(0, 84, 140, 58);

    // Shimmering horizontal sunset reflection bars
    for (let i = 0; i < 6; i++) {
      const rw = 34 - i * 4 + Math.sin(t * 2 + i) * 3;
      ctx.fillStyle = `rgba(255, 243, 196, ${0.7 - i * 0.08})`;
      cat.roundRect(ctx, sunX - rw / 2, 88 + i * 7.5, rw, 3.2, 1.5); ctx.fill();
    }

    // Soft moored wooden rowboat silhouette on left water
    const bob = Math.sin(t * 1.6) * 1.4;
    ctx.fillStyle = "#9C6E69";
    ctx.beginPath();
    ctx.moveTo(14, 118 + bob); ctx.lineTo(48, 118 + bob);
    ctx.lineTo(42, 126 + bob); ctx.lineTo(20, 126 + bob); ctx.closePath(); ctx.fill();
    // Wooden pier post
    ctx.fillRect(10, 110, 4, 24);

    // Three gentle V-shaped birds gliding across sunset sky
    ctx.strokeStyle = "#8C646B"; ctx.lineWidth = 1.4;
    [[34, 42], [48, 34], [96, 46]].forEach(([bx, by], i) => {
      const flap = Math.sin(t * 4 + i) * 2;
      ctx.beginPath();
      ctx.moveTo(bx - 6, by + flap); ctx.quadraticCurveTo(bx - 2, by - 3, bx, by);
      ctx.quadraticCurveTo(bx + 2, by - 3, bx + 6, by + flap);
      ctx.stroke();
    });
  }

  // Lv.9 — Góc phố châu Âu dưới mưa: đèn đường ấm, mái hiên đối diện & gợn nước mưa
  function _scenery09RainyStreet(ctx, cat, t) {
    // Soft misty building facade across the rainy lane
    ctx.fillStyle = "#DCE3E8";
    ctx.fillRect(0, 52, 140, 62);
    ctx.fillStyle = "#C5D1DA";
    ctx.fillRect(0, 52, 140, 8);
    // Warm cozy shop window across the street
    ctx.fillStyle = "#FBE8B6";
    cat.roundRect(ctx, 18, 76, 44, 28, 4); ctx.fill();
    // Little striped awning on opposite shop
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#AFC2D1" : "#FFFDF8";
      ctx.fillRect(16 + i * 12, 70, 12, 7);
    }

    // Wet cobblestone pavement
    ctx.fillStyle = "#B8C4CC";
    ctx.fillRect(0, 112, 140, 30);

    // Glowing European streetlamp on the right
    const lx = 104;
    const halo = ctx.createRadialGradient(lx, 54, 4, lx, 54, 32);
    halo.addColorStop(0, "rgba(255, 236, 166, 0.72)");
    halo.addColorStop(1, "rgba(255, 236, 166, 0)");
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(lx, 54, 32, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = "#6F7C85"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(lx, 126); ctx.lineTo(lx, 58); ctx.stroke();
    ctx.fillStyle = "#FFF4C4"; ctx.strokeStyle = "#6F7C85"; ctx.lineWidth = 1.4;
    cat.roundRect(ctx, lx - 6, 46, 12, 13, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#6F7C85";
    ctx.beginPath(); ctx.moveTo(lx - 9, 46); ctx.lineTo(lx, 39); ctx.lineTo(lx + 9, 46); ctx.closePath(); ctx.fill();

    // Animated expanding raindrop ripples in street puddle
    ctx.strokeStyle = "rgba(255, 253, 249, 0.72)"; ctx.lineWidth = 1.1;
    [[36, 128, 0], [82, 132, 0.5]].forEach(([px, py, ph]) => {
      const p = (t * 0.75 + ph) % 1;
      ctx.globalAlpha = 1 - p;
      ctx.beginPath(); ctx.ellipse(px, py, 4 + p * 14, 1.5 + p * 4, 0, 0, Math.PI * 2); ctx.stroke();
    });
    ctx.globalAlpha = 1;
  }

  // Lv.10 — Thị trấn đêm trăng sao: mái nhà sáng đèn ấm áp & hồ phản chiếu sao
  function _scenery10StarryVillage(ctx, cat, t) {
    // Cozy sleeping hilltop town silhouettes
    ctx.fillStyle = "#616C91";
    ctx.beginPath(); ctx.moveTo(0, 108); ctx.quadraticCurveTo(50, 92, 140, 106); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();

    // Three storybook night houses with warm glowing windows
    const houses = [
      { x: 16, y: 86, w: 28, h: 26, rH: 14 },
      { x: 52, y: 78, w: 34, h: 32, rH: 18 },
      { x: 96, y: 88, w: 28, h: 24, rH: 14 }
    ];
    houses.forEach((hs) => {
      ctx.fillStyle = "#525C80";
      ctx.fillRect(hs.x, hs.y, hs.w, hs.h);
      ctx.beginPath(); ctx.moveTo(hs.x - 4, hs.y); ctx.lineTo(hs.x + hs.w / 2, hs.y - hs.rH); ctx.lineTo(hs.x + hs.w + 4, hs.y); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FCE69E";
      ctx.fillRect(hs.x + 6, hs.y + 7, 6, 7);
      ctx.fillRect(hs.x + hs.w - 12, hs.y + 7, 6, 7);
    });

    // Quiet dark-lavender night lake at bottom reflecting window lights
    ctx.fillStyle = "#4A5478";
    ctx.fillRect(0, 114, 140, 28);
    ctx.fillStyle = "rgba(252, 230, 158, 0.35)";
    [[26, 122, 12], [68, 126, 16], [108, 123, 12]].forEach(([rx, ry, rw], i) => {
      ctx.fillRect(rx - rw / 2 + Math.sin(t * 2 + i) * 1.5, ry, rw, 2.5);
    });
  }

  // Lv.11 — Công viên lá phong mùa thu: lối đi rải lá, ghế gỗ & tán cây đỏ cam
  function _scenery11MapleParkBench(ctx, cat, t) {
    // Golden autumn park lawn
    ctx.fillStyle = "#EAD1A7";
    ctx.fillRect(0, 94, 140, 48);
    // Winding cream gravel park path
    ctx.fillStyle = "#F8EDD6";
    ctx.beginPath();
    ctx.moveTo(56, 94); ctx.quadraticCurveTo(68, 116, 32, 142);
    ctx.lineTo(84, 142); ctx.quadraticCurveTo(86, 116, 74, 94);
    ctx.closePath(); ctx.fill();

    // Autumn maple tree trunks + rich amber/crimson canopies
    ctx.fillStyle = "#9C7456";
    ctx.fillRect(14, 56, 10, 48); ctx.fillRect(114, 62, 9, 44);
    [
      [18, 48, 24, "#E28E66"], [38, 56, 18, "#F0B873"],
      [118, 52, 23, "#D97D68"], [98, 58, 16, "#EDB36D"]
    ].forEach(([tx, ty, r, c]) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(tx, ty, r, 0, Math.PI * 2); ctx.fill();
    });

    // Cute wooden park bench on the right lawn
    const bx = 92, by = 116;
    ctx.fillStyle = "#B37E56"; ctx.strokeStyle = "#7D5438"; ctx.lineWidth = 1.1;
    ctx.fillRect(bx - 16, by - 10, 32, 4); ctx.strokeRect(bx - 16, by - 10, 32, 4);
    ctx.fillRect(bx - 16, by - 4, 32, 4); ctx.strokeRect(bx - 16, by - 4, 32, 4);
    ctx.fillRect(bx - 13, by, 3, 9); ctx.fillRect(bx + 10, by, 3, 9);

    // Fallen autumn leaves scattered on path
    [["#E38F66", 54, 128], ["#F2BE78", 68, 134], ["#D97C6C", 46, 136]].forEach(([c, lx, ly]) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(lx, ly, 3.6, 2, 0.4, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.12 — Bờ biển nắng gió: ngọn hải đăng sọc đỏ-trắng trên mỏm đá & thuyền buồm
  function _scenery12LighthouseCoast(ctx, cat, t) {
    // Turquoise sea
    const sg = ctx.createLinearGradient(0, 86, 0, 140);
    sg.addColorStop(0, "#9ED8E5"); sg.addColorStop(1, "#C7ECEF");
    ctx.fillStyle = sg;
    ctx.fillRect(0, 86, 140, 56);

    // Animated soft white wave crests
    ctx.strokeStyle = "rgba(255, 253, 249, 0.75)"; ctx.lineWidth = 1.5;
    [[18, 102], [72, 114], [32, 126], [96, 128]].forEach(([wx, wy], i) => {
      const shift = Math.sin(t * 1.8 + i) * 4;
      ctx.beginPath(); ctx.moveTo(wx + shift, wy); ctx.quadraticCurveTo(wx + 8 + shift, wy - 3, wx + 16 + shift, wy); ctx.stroke();
    });

    // Rocky headland + striped coastal lighthouse on left
    ctx.fillStyle = "#D6C5AF";
    ctx.beginPath(); ctx.moveTo(0, 112); ctx.quadraticCurveTo(34, 86, 60, 112); ctx.lineTo(0, 112); ctx.closePath(); ctx.fill();
    const lx = 34;
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#8C7868"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(lx - 8, 96); ctx.lineTo(lx - 5, 48); ctx.lineTo(lx + 5, 48); ctx.lineTo(lx + 8, 96); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E6959C";
    ctx.fillRect(lx - 6.3, 62, 12.6, 8); ctx.fillRect(lx - 7.3, 78, 14.6, 8);
    // Lantern dome
    ctx.fillStyle = "#FCE79E"; ctx.fillRect(lx - 5.5, 40, 11, 8); ctx.strokeRect(lx - 5.5, 40, 11, 8);
    ctx.fillStyle = "#E6959C";
    ctx.beginPath(); ctx.moveTo(lx - 8, 40); ctx.lineTo(lx, 32); ctx.lineTo(lx + 8, 40); ctx.closePath(); ctx.fill();

    // Cute cream sailboat gently bobbing on right
    const sx = 98 + Math.sin(t * 0.8) * 5;
    const sy = 104 + Math.cos(t * 1.8) * 1.8;
    ctx.fillStyle = "#D9A87E";
    ctx.beginPath(); ctx.moveTo(sx - 13, sy); ctx.lineTo(sx + 13, sy); ctx.lineTo(sx + 9, sy + 6); ctx.lineTo(sx - 9, sy + 6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#A39386"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(sx, sy - 22); ctx.lineTo(sx + 12, sy - 2); ctx.lineTo(sx, sy - 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE4A4";
    ctx.beginPath(); ctx.moveTo(sx - 2, sy - 18); ctx.lineTo(sx - 10, sy - 2); ctx.lineTo(sx - 2, sy - 2); ctx.closePath(); ctx.fill();
  }

  // Lv.13 — Phố cổ mái ngói âm dương & sông hoa đăng phát sáng trôi nhẹ
  function _scenery13AncientLanternRiver(ctx, cat, t) {
    // Layered ancient curved tile rooftops silhouette
    ctx.fillStyle = "#7D6274";
    ctx.beginPath();
    ctx.moveTo(0, 92); ctx.lineTo(28, 72); ctx.lineTo(58, 92);
    ctx.lineTo(94, 70); ctx.lineTo(140, 92); ctx.lineTo(140, 106); ctx.lineTo(0, 106);
    ctx.closePath(); ctx.fill();
    // Warm lit ancient wooden shop windows
    ctx.fillStyle = "#FBD692";
    cat.roundRect(ctx, 22, 86, 12, 10, 2); ctx.fill();
    cat.roundRect(ctx, 88, 84, 14, 11, 2); ctx.fill();

    // Calm twilight river reflecting glowing lotus lanterns
    const rg = ctx.createLinearGradient(0, 104, 0, 140);
    rg.addColorStop(0, "#6D5B7A"); rg.addColorStop(1, "#9E788C");
    ctx.fillStyle = rg;
    ctx.fillRect(0, 104, 140, 38);

    // Floating glowing lotus flower lanterns drifting slowly
    [[24, 118, 0], [66, 126, 1.4], [108, 119, 2.8]].forEach(([bx, by, ph], i) => {
      const x = ((bx + t * 4) % 148) - 4;
      const y = by + Math.sin(t * 1.8 + ph) * 1.5;
      const halo = ctx.createRadialGradient(x, y, 1, x, y, 11);
      halo.addColorStop(0, "rgba(255, 226, 142, 0.7)");
      halo.addColorStop(1, "rgba(255, 226, 142, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath(); ctx.arc(x, y, 11, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = i % 2 === 0 ? "#F6B5BE" : "#FCE29A";
      ctx.beginPath(); ctx.ellipse(x, y, 5.5, 2.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFF7CE";
      ctx.beginPath(); ctx.arc(x, y - 1.5, 2, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.14 — Rừng thông phủ tuyết, ngôi nhà gỗ sáng đèn & người tuyết nhỏ
  function _scenery14SnowChalet(ctx, cat, t) {
    // Soft snowdrifts
    ctx.fillStyle = "#EDF4FB";
    ctx.beginPath(); ctx.moveTo(0, 104); ctx.quadraticCurveTo(50, 94, 140, 106); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();

    // Snow-dusted pine trees
    [[18, 106, 1], [122, 108, 0.9]].forEach(([px, py, sc]) => {
      ctx.fillStyle = "#95B5A6";
      ctx.beginPath(); ctx.moveTo(px, py - 44 * sc); ctx.lineTo(px - 16 * sc, py); ctx.lineTo(px + 16 * sc, py); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.moveTo(px, py - 44 * sc); ctx.lineTo(px - 8 * sc, py - 24 * sc); ctx.lineTo(px + 8 * sc, py - 24 * sc); ctx.closePath(); ctx.fill();
    });

    // Cozy timber chalet with glowing amber window & snow roof
    const cx = 66;
    ctx.fillStyle = "#D4B392"; ctx.strokeStyle = "#8C6F56"; ctx.lineWidth = 1.1;
    ctx.fillRect(cx - 18, 86, 36, 26); ctx.strokeRect(cx - 18, 86, 36, 26);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.moveTo(cx - 24, 88); ctx.lineTo(cx, 66); ctx.lineTo(cx + 24, 88); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE49A";
    cat.roundRect(ctx, cx - 7, 94, 14, 12, 2); ctx.fill(); ctx.stroke();

    // Cute mini snowman with pastel pink scarf on right snowbank
    const sx = 104, sy = 128;
    ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#A3B4C4"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(sx, sy, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(sx, sy - 11, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E89CA8"; ctx.fillRect(sx - 6, sy - 6.5, 12, 3);
    ctx.fillStyle = "#E89B64"; ctx.beginPath(); ctx.arc(sx + 2, sy - 11, 1.5, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.15 — Vườn nhà kính: giàn vòm gỗ hoa leo, đài phun nước đá & hoa tulip
  function _scenery15BotanicalFountain(ctx, cat, t) {
    // Lush botanical garden lawn
    ctx.fillStyle = "#CBE4C3";
    ctx.fillRect(0, 96, 140, 46);

    // Pastel wooden garden pergola arch in background
    ctx.strokeStyle = "#C9AF91"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(22, 108); ctx.lineTo(22, 54);
    ctx.arc(70, 54, 48, Math.PI, 0);
    ctx.lineTo(118, 108);
    ctx.stroke();
    // Climbing greenery & rosebuds on pergola
    ctx.fillStyle = "#95BC8E";
    [[24, 54], [38, 28], [70, 12], [102, 28], [116, 54]].forEach(([gx, gy]) => {
      ctx.beginPath(); ctx.arc(gx, gy, 7, 0, Math.PI * 2); ctx.fill();
    });

    // Cute tiered stone fountain in center with animated sparkling droplets
    const fx = 70, fy = 124;
    ctx.fillStyle = "#EFEAE0"; ctx.strokeStyle = "#A69B8C"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(fx, fy, 24, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#C5E4F0";
    ctx.beginPath(); ctx.ellipse(fx, fy - 1, 18, 4.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#EFEAE0";
    ctx.fillRect(fx - 3.5, fy - 24, 7, 22);
    ctx.beginPath(); ctx.ellipse(fx, fy - 22, 12, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Water arcs
    ctx.strokeStyle = "rgba(166, 214, 235, 0.9)"; ctx.lineWidth = 1.5;
    const drop = Math.sin(t * 5) * 1.5;
    ctx.beginPath();
    ctx.moveTo(fx, fy - 24); ctx.quadraticCurveTo(fx - 10, fy - 35 + drop, fx - 14, fy - 2);
    ctx.moveTo(fx, fy - 24); ctx.quadraticCurveTo(fx + 10, fy - 35 - drop, fx + 14, fy - 2);
    ctx.stroke();

    // Blooming pastel tulips in corners
    [["#F5B6C6", 18, 128], ["#FCE28C", 32, 132], ["#F5B6C6", 112, 130], ["#D5C0EB", 124, 126]].forEach(([c, tx, ty]) => {
      ctx.strokeStyle = "#7EA677"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(tx, 140); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(tx, ty, 3.8, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.16 — Làng ven biển Địa Trung Hải: nhà trắng mái vòm xanh & vịnh biển biếc
  function _scenery16MediterraneanBay(ctx, cat, t) {
    // Bright Mediterranean azure bay
    const bg = ctx.createLinearGradient(0, 96, 0, 140);
    bg.addColorStop(0, "#7EC0E6"); bg.addColorStop(1, "#B7E2F5");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 96, 140, 46);

    // Stepped whitewashed Santorini cliff houses with blue domes!
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#C9C0B6"; ctx.lineWidth = 1.1;
    ctx.fillRect(6, 78, 36, 36); ctx.strokeRect(6, 78, 36, 36);
    ctx.fillRect(38, 66, 42, 46); ctx.strokeRect(38, 66, 42, 46);
    ctx.fillRect(76, 82, 34, 30); ctx.strokeRect(76, 82, 34, 30);

    // Iconic cobalt-pastel blue church domes
    ctx.fillStyle = "#7BAED8"; ctx.strokeStyle = "#5B89B0"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(59, 66, 15, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(93, 82, 11, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Cute tiny blue arched windows on white houses
    ctx.fillStyle = "#88B9DE";
    [[18, 92], [54, 82], [66, 82], [88, 94]].forEach(([wx, wy]) => {
      cat.roundRect(ctx, wx, wy, 7, 10, 3.5); ctx.fill();
    });

    // Sunny lemon branch peeking in from top-left
    ctx.strokeStyle = "#88AC7D"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, 26); ctx.quadraticCurveTo(22, 32, 36, 22); ctx.stroke();
    ctx.fillStyle = "#9AC28E";
    ctx.beginPath(); ctx.ellipse(16, 22, 6, 3, -0.3, 0, Math.PI * 2); ctx.ellipse(30, 20, 6, 3, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FCE374"; ctx.strokeStyle = "#C9A53E"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(22, 34, 5.5, 4, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Lv.17 — Rừng đom đóm ban đêm: cây cổ thụ, suối đá & cụm nấm phát sáng
  function _scenery17FireflyWoodland(ctx, cat, t) {
    // Deep sage-teal misty woodland layers
    ctx.fillStyle = "#4F6B68";
    ctx.fillRect(0, 74, 140, 68);
    // Tall dark-sage tree trunks
    ctx.fillStyle = "#3E5654";
    [14, 34, 106, 126].forEach((tx, i) => {
      ctx.fillRect(tx, 18 + (i % 2) * 14, 9 + (i % 2) * 3, 100);
    });
    // Mossy forest stream winding down middle
    ctx.fillStyle = "#7BA1A0";
    ctx.beginPath();
    ctx.moveTo(64, 92); ctx.quadraticCurveTo(50, 114, 42, 142);
    ctx.lineTo(96, 142); ctx.quadraticCurveTo(86, 114, 76, 92);
    ctx.closePath(); ctx.fill();
    // Mossy stepping stones
    ctx.fillStyle = "#9CB8A6";
    [[66, 114, 8], [72, 126, 9], [60, 134, 8]].forEach(([sx, sy, r]) => {
      ctx.beginPath(); ctx.ellipse(sx, sy, r, r * 0.42, 0, 0, Math.PI * 2); ctx.fill();
    });

    // Cute softly glowing forest mushrooms on both banks
    [[24, 126, 9], [36, 131, 6.5], [110, 127, 8.5]].forEach(([mx, my, r], i) => {
      const glow = 0.55 + 0.45 * Math.sin(t * 2.2 + i);
      const halo = ctx.createRadialGradient(mx, my - 4, 2, mx, my - 4, r * 2.1);
      halo.addColorStop(0, `rgba(252, 236, 152, ${0.42 * glow})`);
      halo.addColorStop(1, "rgba(252, 236, 152, 0)");
      ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(mx, my - 4, r * 2.1, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#EFE6D4"; ctx.fillRect(mx - r * 0.28, my - 2, r * 0.56, r * 0.9);
      ctx.fillStyle = i === 1 ? "#F5E19A" : "#EAB3BF";
      ctx.beginPath(); ctx.arc(mx, my - 2, r, Math.PI, 0); ctx.closePath(); ctx.fill();
    });
  }

  // Lv.18 — Công viên hội chợ pastel: vòng đu quay lớn xoay nhẹ, lều xiếc & bóng bay
  function _scenery18CarnivalFerris(ctx, cat, t) {
    // Rotating pastel Ferris wheel in background center-right
    const fx = 86, fy = 72, fr = 34;
    ctx.strokeStyle = "#C9A5BA"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx - 18, 126); ctx.moveTo(fx, fy); ctx.lineTo(fx + 18, 126); ctx.stroke();
    ctx.strokeStyle = "#E2B5CC"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(fx, fy, fr, 0, Math.PI * 2); ctx.stroke();
    const gCols = ["#F5BBD2", "#FCE494", "#BCE0B8", "#BDD8F2"];
    for (let i = 0; i < 8; i++) {
      const a = t * 0.35 + (i * Math.PI) / 4;
      const gx = fx + Math.cos(a) * fr;
      const gy = fy + Math.sin(a) * fr;
      ctx.strokeStyle = "rgba(201, 165, 186, 0.6)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(gx, gy); ctx.stroke();
      ctx.fillStyle = gCols[i % gCols.length]; ctx.strokeStyle = "#8C6F7C"; ctx.lineWidth = 0.9;
      cat.roundRect(ctx, gx - 4.5, gy - 3.5, 9, 7, 3); ctx.fill(); ctx.stroke();
    }

    // Striped pastel circus tent on left foreground
    ctx.fillStyle = "#FFF8F0"; ctx.fillRect(10, 108, 48, 32);
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#F5BBD2" : "#FFFDF8";
      ctx.beginPath();
      ctx.moveTo(34, 84);
      ctx.lineTo(8 + i * 13, 110); ctx.lineTo(8 + (i + 1) * 13, 110);
      ctx.closePath(); ctx.fill();
    }
    // Tiny flag on tent peak
    ctx.fillStyle = "#FCE494";
    ctx.beginPath(); ctx.moveTo(34, 84); ctx.lineTo(34, 74); ctx.lineTo(44, 78); ctx.lineTo(34, 81); ctx.fill();

    // Floating pastel balloon on top-left
    const by = 44 + Math.sin(t * 1.4) * 4;
    ctx.strokeStyle = "#C5A8BE"; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(26, by + 9); ctx.lineTo(26, by + 22); ctx.stroke();
    ctx.fillStyle = "#BDD8F2";
    ctx.beginPath(); ctx.ellipse(26, by, 7, 8.5, 0, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.19 — Đỉnh núi tuyết tím, mái vòm đài thiên văn & sao băng lướt qua
  function _scenery19ObservatoryAurora(ctx, cat, t) {
    // Periodic diagonal shooting star across starry sky
    const sp = (t * 0.28) % 1;
    if (sp < 0.35) {
      const k = sp / 0.35;
      const sx = 24 + k * 78, sy = 20 + k * 34;
      ctx.strokeStyle = `rgba(255, 248, 206, ${Math.sin(k * Math.PI) * 0.9})`;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 18, sy - 8); ctx.stroke();
      ctx.fillStyle = "#FFF9D2";
      cat.drawStar(ctx, sx, sy, 3.2);
    }

    // Layered snowy indigo alpine peaks
    ctx.fillStyle = "#5B6994";
    ctx.beginPath();
    ctx.moveTo(0, 124); ctx.lineTo(34, 76); ctx.lineTo(72, 112); ctx.lineTo(106, 70); ctx.lineTo(140, 116);
    ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();
    // Snow caps
    ctx.fillStyle = "rgba(232, 242, 252, 0.85)";
    ctx.beginPath(); ctx.moveTo(34, 76); ctx.lineTo(22, 92); ctx.lineTo(36, 88); ctx.lineTo(46, 94); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(106, 70); ctx.lineTo(92, 88); ctx.lineTo(108, 84); ctx.lineTo(118, 90); ctx.closePath(); ctx.fill();

    // Foreground ridge + cream astronomical observatory dome!
    ctx.fillStyle = "#48547A";
    ctx.beginPath(); ctx.moveTo(0, 122); ctx.quadraticCurveTo(70, 108, 140, 124); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();

    const ox = 72, oy = 114;
    ctx.fillStyle = "#F5F2FA"; ctx.strokeStyle = "#8C92B8"; ctx.lineWidth = 1.2;
    ctx.fillRect(ox - 16, oy, 32, 16); ctx.strokeRect(ox - 16, oy, 32, 16);
    ctx.beginPath(); ctx.arc(ox, oy, 16, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Telescope slit & peeking lens barrel
    ctx.strokeStyle = "#6F78A3"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(ox + 2, oy - 6); ctx.lineTo(ox + 15, oy - 19); ctx.stroke();
    ctx.fillStyle = "#FCE69E";
    cat.roundRect(ctx, ox - 4, oy + 5, 8, 7, 2); ctx.fill();
  }

  // Lv.20 — Hoàng Cung Bánh Ngọt: lâu đài cổ tích chóp tháp vàng hồng & vườn hoàng gia
  function _scenery20RoyalCastle(ctx, cat, t) {
    // Dreamy soft palace cloud base
    ctx.fillStyle = "rgba(255, 251, 244, 0.72)";
    [[20, 114, 22], [70, 108, 28], [120, 114, 22]].forEach(([cx, cy, r]) => {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
    });

    // Fairy-tale pastel cream-and-rose royal castle spires
    const drawTower = (tx, baseW, topY, spireH, spireCol) => {
      ctx.fillStyle = "#FFFBF2"; ctx.strokeStyle = "#C7A67B"; ctx.lineWidth = 1.1;
      ctx.fillRect(tx - baseW / 2, topY, baseW, 122 - topY);
      ctx.strokeRect(tx - baseW / 2, topY, baseW, 122 - topY);
      ctx.fillStyle = spireCol;
      ctx.beginPath();
      ctx.moveTo(tx - baseW / 2 - 3, topY);
      ctx.lineTo(tx, topY - spireH);
      ctx.lineTo(tx + baseW / 2 + 3, topY);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // Fluttering golden pennant flag
      const fl = Math.sin(t * 3 + tx) * 1.5;
      ctx.fillStyle = "#F5CF6B";
      ctx.beginPath();
      ctx.moveTo(tx, topY - spireH);
      ctx.lineTo(tx, topY - spireH - 9);
      ctx.lineTo(tx + 9, topY - spireH - 6 + fl);
      ctx.lineTo(tx, topY - spireH - 3);
      ctx.fill();
    };

    drawTower(34, 18, 76, 22, "#F2BAC9");
    drawTower(106, 18, 76, 22, "#F2BAC9");
    drawTower(70, 28, 60, 28, "#EBC474");

    // Palace grand arched gate
    ctx.fillStyle = "#F6E7CA"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(70, 106, 8, Math.PI, 0); ctx.lineTo(78, 122); ctx.lineTo(62, 122); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Manicured royal garden hedges in foreground
    ctx.fillStyle = "#B3D1AA";
    ctx.fillRect(0, 120, 140, 22);
    ctx.fillStyle = "#FFF7E2";
    ctx.beginPath(); ctx.moveTo(60, 120); ctx.lineTo(80, 120); ctx.lineTo(94, 142); ctx.lineTo(46, 142); ctx.closePath(); ctx.fill();
    // Tiny golden rosebushes flanking walkway
    ctx.fillStyle = "#F4B8C8";
    [[34, 129], [106, 129], [20, 134], [120, 134]].forEach(([rx, ry]) => {
      ctx.beginPath(); ctx.arc(rx, ry, 3.2, 0, Math.PI * 2); ctx.fill();
    });
  }


  /* --------------------------------------------------------------------------
     10 KHUNG CẢNH NGOÀI CỬA SỔ ĐỘC BẢN CÓ CHUYỂN ĐỘNG CHO LV.21 → LV.30
     -------------------------------------------------------------------------- */

  // Lv.21 — Thung lũng xanh rì trượt ngang êm ái nhìn từ Toa Tàu Tốc Hành Bơ Sữa
  function _scenery21MilkExpressValley(ctx, cat, t) {
    // Distant misty pastel mountains (slow parallax)
    const farOff = (t * 6) % 140;
    ctx.fillStyle = "rgba(164, 198, 178, 0.55)";
    for (let k = -1; k <= 1; k++) {
      const ox = k * 140 - farOff;
      ctx.beginPath();
      ctx.moveTo(ox, 108);
      ctx.quadraticCurveTo(ox + 36, 62, ox + 72, 92);
      ctx.quadraticCurveTo(ox + 108, 56, ox + 140, 108);
      ctx.lineTo(ox + 140, 142); ctx.lineTo(ox, 142); ctx.closePath();
      ctx.fill();
    }

    // Distant stone viaduct bridge arches gliding slowly
    const brOff = (t * 12) % 140;
    ctx.fillStyle = "#E8D8C2"; ctx.strokeStyle = "#A89078"; ctx.lineWidth = 1;
    for (let k = -1; k <= 1; k++) {
      const bx = k * 140 - brOff;
      ctx.fillRect(bx, 96, 140, 8);
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(bx + i * 35 + 2, 102, 7, 16);
      }
    }

    // Rolling meadow hills (faster foreground parallax)
    const nearOff = (t * 24) % 140;
    ctx.fillStyle = "#B3D4A2";
    for (let k = -1; k <= 1; k++) {
      const nx = k * 140 - nearOff;
      ctx.beginPath();
      ctx.moveTo(nx, 114);
      ctx.quadraticCurveTo(nx + 45, 98, nx + 90, 114);
      ctx.quadraticCurveTo(nx + 118, 104, nx + 140, 114);
      ctx.lineTo(nx + 140, 142); ctx.lineTo(nx, 142); ctx.closePath();
      ctx.fill();
      // Little passing cypress trees & tiny wooden telegraph poles
      ctx.fillStyle = "#8EB884";
      ctx.beginPath(); ctx.ellipse(nx + 36, 104, 6, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(nx + 108, 107, 5, 9, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#B3D4A2";
    }

    // Passing railway telegraph poles & sweeping wire
    const poleOff = (t * 48) % 140;
    ctx.strokeStyle = "rgba(130, 104, 84, 0.55)"; ctx.lineWidth = 1.4;
    for (let k = -1; k <= 1; k++) {
      const px = k * 140 - poleOff + 70;
      ctx.beginPath();
      ctx.moveTo(px, 76); ctx.lineTo(px, 142);
      ctx.moveTo(px - 6, 82); ctx.lineTo(px + 6, 82);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(130, 104, 84, 0.35)"; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 82); ctx.quadraticCurveTo(70, 92, 140, 82);
    ctx.stroke();

    // Pair of gentle pastel birds gliding overhead
    ctx.strokeStyle = "#7D685A"; ctx.lineWidth = 1.2;
    const bx1 = (t * 14 + 30) % 156 - 8;
    const flap = Math.sin(t * 7) * 2.2;
    ctx.beginPath();
    ctx.moveTo(bx1 - 5, 42 + flap); ctx.quadraticCurveTo(bx1 - 2, 38, bx1, 42);
    ctx.quadraticCurveTo(bx1 + 2, 38, bx1 + 5, 42 + flap);
    ctx.stroke();
  }

  // Lv.22 — Đáy Thủy Cung San Hô Pha Lê: tia nắng xuyên nước, đàn cá nhỏ & sứa hồng
  function _scenery22CoralAquariumDeep(ctx, cat, t) {
    // Shimmering underwater god-rays from above
    ctx.save();
    for (let i = 0; i < 3; i++) {
      const rx = 24 + i * 42 + Math.sin(t * 0.8 + i) * 5;
      const g = ctx.createLinearGradient(rx, 0, rx - 14, 115);
      g.addColorStop(0, "rgba(255, 255, 255, 0.30)");
      g.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(rx - 8, 0); ctx.lineTo(rx + 10, 0);
      ctx.lineTo(rx - 6, 120); ctx.lineTo(rx - 28, 120);
      ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    // Sandy ocean floor dunes
    ctx.fillStyle = "#DCEEE8";
    ctx.beginPath();
    ctx.moveTo(0, 118); ctx.quadraticCurveTo(45, 108, 92, 118);
    ctx.quadraticCurveTo(120, 113, 140, 118); ctx.lineTo(140, 142); ctx.lineTo(0, 142);
    ctx.closePath(); ctx.fill();

    // Gently swaying pastel seaweeds
    ctx.strokeStyle = "#76B8AE"; ctx.lineWidth = 3.2;
    [18, 29, 114, 125].forEach((sx, idx) => {
      const sw = Math.sin(t * 2 + idx) * 5;
      ctx.beginPath();
      ctx.moveTo(sx, 134);
      ctx.quadraticCurveTo(sx + sw, 110, sx - sw * 0.5, 86 + (idx % 2) * 10);
      ctx.stroke();
    });

    // Pastel coral reef fans (rose pink & soft peach)
    ctx.fillStyle = "#F5B8C6";
    ctx.beginPath();
    ctx.arc(36, 124, 12, Math.PI, 0); ctx.arc(46, 126, 9, Math.PI, 0); ctx.fill();
    ctx.fillStyle = "#F5C9A8";
    ctx.beginPath();
    ctx.arc(100, 125, 11, Math.PI, 0); ctx.arc(90, 128, 8, Math.PI, 0); ctx.fill();

    // Two softly glowing pink translucent jellyfish pulsing upward/downward!
    const drawJelly = (jx, jy, sc, ph) => {
      const bob = Math.sin(t * 2.1 + ph) * 5;
      ctx.save();
      ctx.translate(jx, jy + bob);
      ctx.scale(sc, sc);
      ctx.fillStyle = "rgba(250, 206, 224, 0.88)";
      ctx.strokeStyle = "#C98AA2"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(0, 0, 10, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(244, 184, 208, 0.85)"; ctx.lineWidth = 1.3;
      [-5, 0, 5].forEach((tx, idx) => {
        ctx.beginPath();
        ctx.moveTo(tx, 0);
        ctx.quadraticCurveTo(tx + Math.sin(t * 3 + idx + ph) * 3, 7, tx - 1, 13);
        ctx.stroke();
      });
      ctx.restore();
    };
    drawJelly(46, 56, 0.95, 0);
    drawJelly(98, 44, 0.72, 1.8);

    // School of tiny golden fish swimming peacefully across!
    for (let i = 0; i < 3; i++) {
      const fx = ((t * 16 + i * 44) % 164) - 12;
      const fy = 78 + (i % 2) * 14 + Math.sin(t * 3 + i) * 2.5;
      ctx.fillStyle = i === 1 ? "#FCE292" : "#F6B8C8";
      ctx.beginPath(); ctx.ellipse(fx, fy, 5.2, 2.8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(fx - 4.5, fy); ctx.lineTo(fx - 8.5, fy - 3); ctx.lineTo(fx - 8.5, fy + 3); ctx.closePath(); ctx.fill();
    }
  }

  // Lv.23 — Gác mái thư viện nhìn ra mái ngói thị trấn cổ & chú mèo đen vẫy đuôi
  function _scenery23AtticRoofsCat(ctx, cat, t) {
    // Distant warm-sunset clocktower silhouette
    ctx.fillStyle = "rgba(186, 166, 154, 0.62)";
    ctx.fillRect(92, 46, 20, 60);
    ctx.beginPath(); ctx.moveTo(90, 46); ctx.lineTo(102, 26); ctx.lineTo(114, 46); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#FFF7DC";
    ctx.beginPath(); ctx.arc(102, 56, 4.5, 0, Math.PI * 2); ctx.fill();

    // Layered cozy terracotta old-town pitched rooftops
    ctx.fillStyle = "#D8B09A";
    ctx.beginPath(); ctx.moveTo(-4, 118); ctx.lineTo(36, 78); ctx.lineTo(82, 118); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#C99B84";
    ctx.beginPath(); ctx.moveTo(58, 126); ctx.lineTo(106, 84); ctx.lineTo(146, 126); ctx.closePath(); ctx.fill();
    // Little brick chimney puffing cozy hearth smoke
    ctx.fillStyle = "#B88470"; ctx.fillRect(22, 68, 10, 22);
    for (let i = 0; i < 2; i++) {
      const p = (t * 0.45 + i * 0.5) % 1;
      ctx.save();
      ctx.globalAlpha = Math.sin(p * Math.PI) * 0.55;
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(27 + p * 8, 64 - p * 18, 3.5 + p * 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Foreground slate rooftop ridge
    ctx.fillStyle = "#A48B7D";
    ctx.beginPath();
    ctx.moveTo(0, 124); ctx.lineTo(72, 102); ctx.lineTo(140, 128);
    ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();

    // Adorable silhouette of a cozy black cat perched on the rooftop ridge swaying its tail!
    const cx = 72, cy = 102;
    ctx.fillStyle = "#5B4E56";
    // Swaying curved tail
    ctx.strokeStyle = "#5B4E56"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(cx + 6, cy - 2);
    ctx.quadraticCurveTo(cx + 15, cy - 6 + Math.sin(t * 2.4) * 4, cx + 16, cy - 14 + Math.sin(t * 2.4) * 3);
    ctx.stroke();
    // Sitting body & perky ears
    ctx.beginPath(); ctx.ellipse(cx, cy - 7, 7, 8, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx - 1, cy - 16, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx - 5, cy - 19); ctx.lineTo(cx - 6, cy - 25); ctx.lineTo(cx - 1, cy - 21);
    ctx.moveTo(cx + 3, cy - 19); ctx.lineTo(cx + 4, cy - 25); ctx.lineTo(cx - 1, cy - 21);
    ctx.fill();
    // Little golden cat eyes blinking gently
    if (Math.sin(t * 1.3) > -0.92) {
      ctx.fillStyle = "#FCE69E";
      ctx.beginPath(); ctx.arc(cx - 3, cy - 16, 1, 0, Math.PI * 2); ctx.arc(cx + 1, cy - 16, 1, 0, Math.PI * 2); ctx.fill();
    }
  }

  // Lv.24 — Hoàng hôn Lo-Fi phố thị tím hồng với tàu điện trên cao lướt qua
  function _scenery24LofiCitySunset(ctx, cat, t) {
    // Big dreamy peach-coral setting sun behind skyline
    const sunGrad = ctx.createRadialGradient(70, 74, 4, 70, 74, 26);
    sunGrad.addColorStop(0, "#FFF2C8");
    sunGrad.addColorStop(0.55, "#F9BFA8");
    sunGrad.addColorStop(1, "rgba(249, 191, 168, 0)");
    ctx.fillStyle = sunGrad;
    ctx.beginPath(); ctx.arc(70, 74, 26, 0, Math.PI * 2); ctx.fill();

    // Pastel twilight city buildings skyline
    const bldgs = [
      { x: 4,  w: 24, h: 66, col: "#7D7098" },
      { x: 26, w: 22, h: 52, col: "#8C7AA0" },
      { x: 48, w: 26, h: 44, col: "#756991" },
      { x: 76, w: 24, h: 58, col: "#8A779C" },
      { x: 100, w: 22, h: 72, col: "#73668E" },
      { x: 120, w: 22, h: 56, col: "#837299" }
    ];
    bldgs.forEach((b, idx) => {
      const by = 140 - b.h;
      ctx.fillStyle = b.col;
      ctx.fillRect(b.x, by, b.w, b.h);
      // Warm cozy lit apartment windows
      for (let wy = by + 7; wy < 104; wy += 10) {
        for (let wx = b.x + 4; wx < b.x + b.w - 6; wx += 8) {
          const lit = ((wx + wy + idx) % 3) !== 0;
          if (lit) {
            ctx.fillStyle = "#FCE5A2";
            ctx.fillRect(wx, wy, 4.5, 5.5);
          }
        }
      }
    });

    // Elevated commuter rail bridge + softly glowing mini lo-fi train gliding across!
    ctx.fillStyle = "#5B5074";
    ctx.fillRect(0, 114, 140, 6);
    for (let px = 14; px < 140; px += 34) ctx.fillRect(px, 120, 6, 22);

    const tx = ((t * 24) % 210) - 55;
    ctx.fillStyle = "#F5DDD0"; ctx.strokeStyle = "#5B5074"; ctx.lineWidth = 1;
    cat.roundRect(ctx, tx, 104, 48, 10, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#DF9C8E"; ctx.fillRect(tx + 1, 110, 46, 2.5);
    ctx.fillStyle = "#FFF4BC";
    for (let wx = 5; wx < 42; wx += 9) ctx.fillRect(tx + wx, 106, 5.5, 3.5);

    // Signature lo-fi overhead utility wires across sky
    ctx.strokeStyle = "rgba(82, 68, 104, 0.38)"; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 38); ctx.quadraticCurveTo(70, 52, 140, 34);
    ctx.moveTo(0, 48); ctx.quadraticCurveTo(70, 60, 140, 46);
    ctx.stroke();
  }

  // Lv.25 — Đêm Ốc Đảo Xương Rồng: cồn cát, hồ trăng phản chiếu, cây chà là & lạc đà xa
  function _scenery25OasisNightDunes(ctx, cat, t) {
    // Distant rolling desert dunes under twilight sky
    ctx.fillStyle = "#D6A888";
    ctx.beginPath();
    ctx.moveTo(0, 98); ctx.quadraticCurveTo(42, 76, 86, 94);
    ctx.quadraticCurveTo(116, 84, 140, 96); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath();
    ctx.fill();

    // Tiny camel caravan silhouette walking slowly across distant dune crest!
    const camX = ((t * 5) % 160) - 14;
    ctx.fillStyle = "#8C6254";
    [0, 11].forEach((off) => {
      const x = camX - off;
      ctx.beginPath(); ctx.ellipse(x, 86, 3.8, 2.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(x - 2.5, 87, 1.2, 3.5); ctx.fillRect(x + 1.5, 87, 1.2, 3.5);
      ctx.beginPath(); ctx.arc(x + 3.8, 83.5, 1.5, 0, Math.PI * 2); ctx.fill();
    });

    // Foreground warm apricot sand dunes framing oasis pond
    ctx.fillStyle = "#E8BC96";
    ctx.beginPath();
    ctx.moveTo(0, 112); ctx.quadraticCurveTo(50, 98, 102, 114);
    ctx.quadraticCurveTo(124, 108, 140, 114); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath();
    ctx.fill();

    // Shimmering desert oasis lagoon reflecting moonlight
    ctx.fillStyle = "#8CB6C4";
    ctx.beginPath(); ctx.ellipse(72, 126, 46, 12, 0, 0, Math.PI * 2); ctx.fill();
    // Rippling moonlight reflection bars
    ctx.fillStyle = "rgba(255, 245, 200, 0.72)";
    [0, 1, 2].forEach((i) => {
      const rw = 16 - i * 4 + Math.sin(t * 2.5 + i) * 2;
      ctx.fillRect(82 - rw / 2, 120 + i * 4, rw, 1.8);
    });

    // Graceful swaying date palm tree on left bank
    const sw = Math.sin(t * 1.4) * 3;
    ctx.strokeStyle = "#8C654A"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(26, 124); ctx.quadraticCurveTo(22, 92, 32 + sw * 0.4, 66); ctx.stroke();
    ctx.strokeStyle = "#7D9E7C"; ctx.lineWidth = 2.2;
    [[-16, -4], [-14, 7], [16, -2], [14, 9], [2, -13]].forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.moveTo(32 + sw * 0.4, 66);
      ctx.quadraticCurveTo(32 + dx * 0.6 + sw, 64 + dy * 0.4, 32 + dx + sw, 68 + dy);
      ctx.stroke();
    });

    // Blooming saguaro cactus on right dune
    ctx.fillStyle = "#86AA84";
    cat.roundRect(ctx, 114, 88, 7, 28, 3.5); ctx.fill();
    cat.roundRect(ctx, 108, 96, 7, 5, 2.5); ctx.fill();
    cat.roundRect(ctx, 108, 91, 4.5, 9, 2.2); ctx.fill();
    ctx.fillStyle = "#F5B4C4";
    ctx.beginPath(); ctx.arc(117.5, 87, 2.5, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.26 — Sân nắng Địa Trung Hải Xưởng Gốm: tường đá vôi, hoa giấy, cây bách & bướm vàng
  function _scenery26ClayCourtyardSun(ctx, cat, t) {
    // Soft olive-green hillside + cypress trees
    ctx.fillStyle = "#B8CFA2";
    ctx.beginPath();
    ctx.arc(38, 122, 46, Math.PI, 0); ctx.arc(108, 126, 44, Math.PI, 0); ctx.fill();

    // Tall slender Mediterranean cypress trees
    ctx.fillStyle = "#86A87E";
    [[26, 72, 6, 20], [42, 78, 5, 16], [116, 76, 6, 18]].forEach(([cx, cy, rx, ry]) => {
      ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    });

    // Sunlit whitewashed stone courtyard wall & terracotta roof trim
    ctx.fillStyle = "#FAF3E8"; ctx.fillRect(0, 104, 140, 38);
    ctx.fillStyle = "#DF9C82"; ctx.fillRect(0, 100, 140, 6);

    // Freshly thrown terracotta pottery drying in the courtyard sun!
    ctx.strokeStyle = "#8C5842"; ctx.lineWidth = 1;
    // Left amphora
    ctx.fillStyle = "#D99478";
    ctx.beginPath(); ctx.ellipse(36, 120, 7, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillRect(33, 109, 6, 4);
    // Center cream ceramic bowl
    ctx.fillStyle = "#F5E4D0";
    ctx.beginPath(); ctx.arc(68, 120, 9, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Right clay vase
    ctx.fillStyle = "#E2A68C";
    cat.roundRect(ctx, 94, 112, 10, 15, 4); ctx.fill(); ctx.stroke();

    // Cascading bougainvillea pink blossom vine hanging from top left arch
    ctx.fillStyle = "#95BC8E";
    [[14, 18], [24, 24], [34, 16]].forEach(([lx, ly]) => {
      ctx.beginPath(); ctx.ellipse(lx, ly, 5, 2.5, 0.4, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#EE9BB4";
    [[16, 22], [26, 28], [20, 32], [32, 20]].forEach(([fx, fy]) => {
      ctx.beginPath(); ctx.arc(fx, fy, 3.6, 0, Math.PI * 2); ctx.fill();
    });

    // Golden butterfly fluttering gently across courtyard!
    const bfx = 58 + Math.sin(t * 1.4) * 28;
    const bfy = 66 + Math.cos(t * 2.3) * 10;
    const wing = Math.abs(Math.sin(t * 9)) * 4 + 1.5;
    ctx.fillStyle = "#FCE284";
    ctx.beginPath();
    ctx.ellipse(bfx - 2.5, bfy, wing, 3, -0.3, 0, Math.PI * 2);
    ctx.ellipse(bfx + 2.5, bfy, wing, 3, 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lv.27 — Đảo Bay Khí Cầu Cơ Khí: đảo lơ lửng thác nước đổ vào mây & tàu bay cánh quạt
  function _scenery27FloatingAirshipIsles(ctx, cat, t) {
    // Sea of soft clouds at bottom
    ctx.fillStyle = "rgba(255, 253, 249, 0.85)";
    [16, 46, 78, 110, 134].forEach((cx, i) => {
      ctx.beginPath(); ctx.arc(cx, 134 + (i % 2) * 3, 18, 0, Math.PI * 2); ctx.fill();
    });

    // Floating green sky-island bobbing gently in right-center!
    const bob = Math.sin(t * 1.3) * 2.8;
    ctx.save();
    ctx.translate(92, 82 + bob);
    // Rocky inverted-cone underside
    ctx.fillStyle = "#C9AF96";
    ctx.beginPath(); ctx.moveTo(-28, 0); ctx.lineTo(28, 0); ctx.lineTo(8, 28); ctx.lineTo(-10, 24); ctx.closePath(); ctx.fill();
    // Lush pastel meadow top
    ctx.fillStyle = "#A9CCA3";
    ctx.beginPath(); ctx.ellipse(0, 0, 30, 8, 0, 0, Math.PI * 2); ctx.fill();
    // Shimmering waterfall pouring off island edge into clouds!
    ctx.fillStyle = "rgba(216, 244, 252, 0.88)";
    ctx.fillRect(-10, 4, 7, 50);
    // Tiny windmill on floating island
    ctx.fillStyle = "#FFFDF8"; ctx.fillRect(6, -15, 8, 14);
    ctx.fillStyle = "#DF9C8E";
    ctx.beginPath(); ctx.moveTo(4, -15); ctx.lineTo(10, -21); ctx.lineTo(16, -15); ctx.closePath(); ctx.fill();
    ctx.save();
    ctx.translate(10, -14); ctx.rotate(t * 1.6);
    ctx.strokeStyle = "#8C6540"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.moveTo(0, -8); ctx.lineTo(0, 8); ctx.stroke();
    ctx.restore();
    ctx.restore();

    // Pastel steampunk dirigible airship cruising across sky with spinning propeller!
    const ax = ((t * 12) % 178) - 22;
    const ay = 46 + Math.sin(t * 1.9) * 3;
    ctx.save();
    ctx.translate(ax, ay);
    // Tail fin
    ctx.fillStyle = "#DF9C8E";
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-22, -7); ctx.lineTo(-20, 6); ctx.closePath(); ctx.fill();
    // Striped balloon hull
    ctx.fillStyle = "#FFF8E8"; ctx.strokeStyle = "#A88456"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(0, 0, 17, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#A7C7E3"; ctx.fillRect(-14, -2.5, 28, 5);
    // Brass gondola underneath
    ctx.fillStyle = "#C99F4F";
    cat.roundRect(ctx, -6, 12, 12, 5, 2); ctx.fill();
    ctx.strokeStyle = "#9C7840"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-4, 9); ctx.lineTo(-4, 12); ctx.moveTo(4, 9); ctx.lineTo(4, 12); ctx.stroke();
    ctx.restore();
  }

  // Lv.28 — Khu vườn Giả Kim Đêm: cây cổ thụ tím phấn, nấm phát sáng & tinh linh bay vòng
  function _scenery28AlchemyCrystalGarden(ctx, cat, t) {
    // Rolling twilight lavender hill
    ctx.fillStyle = "#6F6494";
    ctx.beginPath();
    ctx.arc(38, 134, 52, Math.PI, 0); ctx.arc(108, 132, 48, Math.PI, 0); ctx.fill();

    // Ancient gnarled moonlit tree on left
    ctx.strokeStyle = "#564974"; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(26, 126); ctx.quadraticCurveTo(32, 92, 22, 66); ctx.stroke();
    ctx.fillStyle = "#8C7BB8";
    ctx.beginPath(); ctx.arc(24, 56, 22, 0, Math.PI * 2); ctx.arc(42, 62, 15, 0, Math.PI * 2); ctx.fill();

    // Glowing crystal stone monolith on right
    ctx.fillStyle = "#B69EE0"; ctx.strokeStyle = "#EAE0FA"; ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(96, 118); ctx.lineTo(106, 74); ctx.lineTo(116, 118); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#D8C4F6";
    ctx.beginPath();
    ctx.moveTo(110, 120); ctx.lineTo(120, 88); ctx.lineTo(128, 120); ctx.closePath();
    ctx.fill();

    // Luminous pastel mushrooms along garden floor
    const glow = 0.65 + 0.35 * Math.sin(t * 2.5);
    [[56, 122, "#F6C2DA"], [72, 126, "#B6E6E8"], [86, 120, "#FCE794"]].forEach(([mx, my, col]) => {
      ctx.fillStyle = "#EDE6F8"; ctx.fillRect(mx - 2, my, 4, 8);
      ctx.fillStyle = col;
      ctx.globalAlpha = glow;
      ctx.beginPath(); ctx.arc(mx, my, 7.5, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
    });

    // Orbiting magical fairy-light wisps!
    for (let i = 0; i < 4; i++) {
      const a = t * 1.1 + (i * Math.PI) / 2;
      const fx = 72 + Math.cos(a) * 32;
      const fy = 78 + Math.sin(a * 1.3) * 18;
      ctx.fillStyle = i % 2 === 0 ? "#FFF5B8" : "#F5C4E0";
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 3 + i);
      cat.drawStar(ctx, fx, fy, 3.6);
    }
    ctx.globalAlpha = 1;
  }

  // Lv.29 — Suối Khoáng Nóng Hoa Trà ngoài trời: núi tuyết, hồ ngọc bốc hơi & cành hoa trà đỏ
  function _scenery29OnsenCamelliaBath(ctx, cat, t) {
    // Distant snow-capped winter ridge
    ctx.fillStyle = "#A4B8C4";
    ctx.beginPath();
    ctx.moveTo(0, 96); ctx.lineTo(44, 52); ctx.lineTo(86, 86); ctx.lineTo(118, 56); ctx.lineTo(140, 84);
    ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();
    // Snow caps
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.moveTo(44, 52); ctx.lineTo(31, 66); ctx.lineTo(44, 62); ctx.lineTo(56, 66); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(118, 56); ctx.lineTo(107, 68); ctx.lineTo(118, 65); ctx.lineTo(128, 68); ctx.closePath(); ctx.fill();

    // Warm milky-teal outdoor Rotenburo hot spring pool
    ctx.fillStyle = "#B6D8DC";
    ctx.fillRect(0, 98, 140, 44);
    // Gentle ripple lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.55)"; ctx.lineWidth = 1.2;
    [108, 118, 128].forEach((ry, i) => {
      const rx = 28 + i * 24 + Math.sin(t * 1.4 + i) * 5;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + 22, ry); ctx.stroke();
    });

    // Smooth grey-brown onsen boulders bordering the pool
    ctx.fillStyle = "#B5A89D"; ctx.strokeStyle = "#7D7066"; ctx.lineWidth = 1.1;
    [[18, 102, 16, 10], [42, 100, 13, 8], [116, 101, 18, 11]].forEach(([bx, by, rx, ry]) => {
      ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });

    // Bamboo water spout pouring warm mineral spring water
    ctx.strokeStyle = "#8EAA7E"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(140, 84); ctx.lineTo(114, 92); ctx.stroke();
    ctx.strokeStyle = "rgba(240, 252, 255, 0.82)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(114, 93); ctx.quadraticCurveTo(108, 102, 108, 112); ctx.stroke();

    // Soft rising thermal mist plumes drifting up from water!
    for (let i = 0; i < 4; i++) {
      const p = (t * 0.35 + i * 0.25) % 1;
      ctx.save();
      ctx.globalAlpha = Math.sin(p * Math.PI) * 0.45;
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(28 + i * 26 + Math.sin(t + i) * 6, 112 - p * 36, 9 + p * 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Overhanging red winter Camellia (Tsubaki) branch from top-left!
    ctx.strokeStyle = "#7D5E4C"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-2, 34); ctx.quadraticCurveTo(28, 38, 52, 26); ctx.stroke();
    ctx.fillStyle = "#7FA47B";
    [[20, 32], [38, 36], [48, 24]].forEach(([lx, ly]) => {
      ctx.beginPath(); ctx.ellipse(lx, ly, 5.5, 2.8, -0.4, 0, Math.PI * 2); ctx.fill();
    });
    // Crimson camellia flowers with golden stamens
    [[28, 36], [46, 30]].forEach(([fx, fy]) => {
      ctx.fillStyle = "#E68292"; ctx.beginPath(); ctx.arc(fx, fy, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FCE38A"; ctx.beginPath(); ctx.arc(fx, fy, 2, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.30 — Hồ Gương Thiên Nga Pha Lê & Đình Nhạc Vàng Hồng lơ lửng trên mây!
  function _scenery30MusicBoxSwanLake(ctx, cat, t) {
    // Ethereal pastel clouds framing distant golden music pavilion
    ctx.fillStyle = "rgba(255, 250, 255, 0.72)";
    [22, 118].forEach((cx) => {
      ctx.beginPath(); ctx.arc(cx, 94, 18, 0, Math.PI * 2); ctx.fill();
    });

    // Distant rose-gold gazebo music pavilion centered above lake!
    ctx.fillStyle = "#F5D9E6"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(70, 74, 20, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillRect(54, 74, 3, 24); ctx.fillRect(83, 74, 3, 24);
    ctx.fillRect(68.5, 74, 3, 24);
    ctx.fillStyle = "#F5CF6B"; cat.drawStar(ctx, 70, 49, 4.5);

    // Mirror-like crystal swan lake with lavender-gold sky reflection
    const lg = ctx.createLinearGradient(0, 98, 0, 142);
    lg.addColorStop(0, "#E8D8F6"); lg.addColorStop(1, "#FCEAC8");
    ctx.fillStyle = lg;
    ctx.fillRect(0, 98, 140, 44);

    // Graceful pair of white crystal swans gliding gently across mirror lake!
    const swX = 52 + Math.sin(t * 0.65) * 18;
    const drawMiniSwan = (sx, sy, dir) => {
      ctx.save();
      ctx.translate(sx, sy);
      ctx.scale(dir, 1);
      ctx.fillStyle = "#FFFDFB"; ctx.strokeStyle = "#A48B96"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(0, 0, 8.5, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#FFFDFB"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(6, -1); ctx.bezierCurveTo(10, -8, 6, -12, 3, -9); ctx.stroke();
      ctx.restore();
    };
    drawMiniSwan(swX, 118, 1);
    drawMiniSwan(140 - swX, 126, -1);

    // Flowing golden musical staff ribbon waving softly across the sky!
    ctx.strokeStyle = "rgba(235, 194, 108, 0.58)"; ctx.lineWidth = 1.1;
    for (let l = 0; l < 2; l++) {
      ctx.beginPath();
      ctx.moveTo(0, 32 + l * 5);
      ctx.bezierCurveTo(46, 20 + l * 5 + Math.sin(t) * 4, 94, 42 + l * 5 - Math.sin(t) * 4, 140, 28 + l * 5);
      ctx.stroke();
    }
    // Twinkling musical notes drifting along staff
    [0, 1, 2].forEach((i) => {
      const nx = ((t * 14 + i * 48) % 148) - 4;
      const ny = 32 + Math.sin(nx * 0.05 + t) * 6;
      ctx.fillStyle = i % 2 === 0 ? "#F5CF6B" : "#F3B0CE";
      ctx.beginPath(); ctx.ellipse(nx, ny, 2.8, 2, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = ctx.fillStyle; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(nx + 2.2, ny); ctx.lineTo(nx + 2.2, ny - 8); ctx.stroke();
    });
  }


  /* ==========================================================================
     PHẦN H: 10 KHUNG CẢNH NGOÀI CỬA SỔ ĐỘC BẢN CÓ CHUYỂN ĐỘNG LV.31 → LV.40
     ========================================================================== */

  function _scenery31MailbirdPost(ctx, cat, t) {
    ctx.fillStyle = "#CBE0CF";
    ctx.beginPath(); ctx.moveTo(0, 114); ctx.quadraticCurveTo(44, 92, 92, 108); ctx.quadraticCurveTo(120, 100, 140, 110); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#F7EFE2"; ctx.strokeStyle = "#B59C86"; ctx.lineWidth = 1;
    ctx.fillRect(16, 56, 26, 76); ctx.strokeRect(16, 56, 26, 76);
    ctx.fillStyle = "#9EC0D6";
    ctx.beginPath(); ctx.moveTo(12, 56); ctx.lineTo(29, 36); ctx.lineTo(46, 56); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF8"; ctx.beginPath(); ctx.arc(29, 68, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#6E5747"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(29, 68); ctx.lineTo(29, 64); ctx.moveTo(29, 68); ctx.lineTo(32.5, 68); ctx.stroke();
    ctx.fillStyle = "#E8B0A8";
    ctx.beginPath(); ctx.moveTo(76, 92); ctx.lineTo(106, 70); ctx.lineTo(138, 92); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#FFF8EE"; ctx.fillRect(82, 92, 50, 48);
    ctx.fillStyle = "#FCE7A9";
    cat.roundRect(ctx, 94, 100, 10, 12, 3); ctx.fill();
    cat.roundRect(ctx, 112, 100, 10, 12, 3); ctx.fill();
    ctx.fillStyle = "#E88B98"; ctx.strokeStyle = "#8C4E58"; ctx.lineWidth = 1;
    cat.roundRect(ctx, 56, 112, 12, 22, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF8"; ctx.fillRect(58.5, 118, 7, 2.2);
    [0, 1].forEach((i) => {
      const px = ((t * (16 + i * 4) + i * 74) % 164) - 12;
      const py = 32 + i * 18 + Math.sin(t * 3 + i * 2) * 3.5;
      const wing = Math.sin(t * 7 + i * 2) * 4;
      ctx.save(); ctx.translate(px, py);
      ctx.fillStyle = "#FFFDFB"; ctx.strokeStyle = "#8BA0B4"; ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.ellipse(0, 0, 6.5, 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-2, -1); ctx.quadraticCurveTo(0, -8 + wing, 4, -2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE8B4"; ctx.fillRect(6, 0, 5.5, 3.8);
      ctx.restore();
    });
  }

  function _scenery32YarnCottage(ctx, cat, t) {
    ctx.fillStyle = "#D4E0CD";
    ctx.beginPath(); ctx.moveTo(0, 104); ctx.quadraticCurveTo(70, 86, 140, 106); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#C99688"; ctx.fillRect(94, 58, 10, 20);
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.42 + i * 0.33) % 1;
      ctx.fillStyle = `rgba(255, 250, 245, ${(1 - p) * 0.78})`;
      ctx.beginPath(); ctx.arc(99 + Math.sin(p * 5) * 4, 54 - p * 26, 4 + p * 4.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#DF9F96"; ctx.strokeStyle = "#8E5E58"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(46, 94); ctx.lineTo(84, 62); ctx.lineTo(122, 94); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFF7EC"; ctx.fillRect(54, 94, 60, 42);
    ctx.fillStyle = "#FCE49C"; ctx.beginPath(); ctx.arc(84, 108, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#9C7E6A"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(4, 96); ctx.quadraticCurveTo(30, 106, 54, 98); ctx.stroke();
    [[16, 101, "#E8ACA4"], [29, 103, "#FCE4A4"], [42, 101, "#B8CEB2"]].forEach(([sx, sy, col], i) => {
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(Math.sin(t * 2 + i) * 0.14);
      ctx.fillStyle = col; ctx.strokeStyle = "#7D6252"; ctx.lineWidth = 0.85;
      cat.roundRect(ctx, -3.2, 0, 6.4, 13, 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
  }

  function _scenery33PressedMeadow(ctx, cat, t) {
    ctx.fillStyle = "#CBE0BC";
    ctx.beginPath(); ctx.moveTo(0, 96); ctx.quadraticCurveTo(50, 78, 140, 98); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#B4D1A5";
    ctx.beginPath(); ctx.moveTo(0, 114); ctx.quadraticCurveTo(85, 98, 140, 116); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();
    const flowers = [[18, 118, "#FFFDF7"], [38, 112, "#A9C4EC"], [58, 122, "#F5B8C8"], [82, 110, "#FCE596"], [104, 120, "#D8C4F2"], [124, 114, "#FFFDF7"]];
    flowers.forEach(([fx, fy, col], i) => {
      const sway = Math.sin(t * 1.8 + i) * 3;
      ctx.strokeStyle = "#7DA374"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(fx, 142); ctx.quadraticCurveTo(fx + sway * 0.5, fy + 14, fx + sway, fy); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(fx + sway, fy, 4.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F5D274"; ctx.beginPath(); ctx.arc(fx + sway, fy, 1.6, 0, Math.PI * 2); ctx.fill();
    });
    [["#E5C4F2", 0], ["#F7C4D8", 1.8], ["#BCE4EE", 3.5]].forEach(([col, ph], i) => {
      const bx = 26 + ((t * 12 + i * 44) % 100);
      const by = 44 + i * 16 + Math.sin(t * 2.6 + ph) * 9;
      const flap = 0.45 + 0.55 * Math.abs(Math.sin(t * 7 + ph));
      ctx.save(); ctx.translate(bx, by);
      ctx.fillStyle = col; ctx.strokeStyle = "#7A6A84"; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.ellipse(-4 * flap, 0, 4.5 * flap, 3, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(4 * flap, 0, 4.5 * flap, 3, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    });
  }

  function _scenery34CinemaTwilight(ctx, cat, t) {
    [0, 1].forEach((i) => {
      const ang = (i === 0 ? -0.35 : 0.35) + Math.sin(t * 0.9 + i * 2) * 0.22;
      ctx.save(); ctx.translate(i === 0 ? 34 : 106, 108); ctx.rotate(ang);
      const g = ctx.createLinearGradient(0, 0, 0, -96);
      g.addColorStop(0, "rgba(255, 238, 178, 0.32)"); g.addColorStop(1, "rgba(255, 238, 178, 0)");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(-18, -96); ctx.lineTo(18, -96); ctx.lineTo(4, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle = "#7A6C94"; ctx.fillRect(0, 88, 34, 54); ctx.fillRect(108, 84, 32, 58);
    ctx.fillStyle = "#9C84A8"; ctx.fillRect(36, 70, 68, 72);
    ctx.fillStyle = "#E89AA8"; ctx.strokeStyle = "#F5CF6B"; ctx.lineWidth = 1.4;
    cat.roundRect(ctx, 42, 78, 56, 18, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF8"; ctx.font = '800 8px "Quicksand", sans-serif'; ctx.textAlign = "center";
    ctx.fillText("★ CINEMA ★", 70, 90);
    ctx.fillStyle = "#FCE5A4"; cat.roundRect(ctx, 56, 106, 28, 34, 10); ctx.fill();
    [22, 118].forEach((lx) => {
      ctx.strokeStyle = "#5D4F6E"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(lx, 142); ctx.lineTo(lx, 106); ctx.stroke();
      ctx.fillStyle = "#FFF2B2"; ctx.beginPath(); ctx.arc(lx, 104, 4.2, 0, Math.PI * 2); ctx.fill();
    });
  }

  function _scenery35WashiKoiGarden(ctx, cat, t) {
    ctx.fillStyle = "#C5D7E8";
    ctx.beginPath(); ctx.moveTo(0, 86); ctx.quadraticCurveTo(38, 58, 78, 82); ctx.quadraticCurveTo(114, 62, 140, 84); ctx.lineTo(140, 100); ctx.lineTo(0, 100); ctx.closePath(); ctx.fill();
    const pg = ctx.createLinearGradient(0, 94, 0, 142);
    pg.addColorStop(0, "#B8D6E2"); pg.addColorStop(1, "#D8ECF0");
    ctx.fillStyle = pg; ctx.fillRect(0, 94, 140, 48);
    ctx.strokeStyle = "#E08D92"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(14, 102); ctx.quadraticCurveTo(70, 74, 126, 102); ctx.stroke();
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(14, 94); ctx.quadraticCurveTo(70, 66, 126, 94); ctx.stroke();
    [34, 52, 70, 88, 106].forEach((bx) => {
      const by = 80 + Math.abs(bx - 70) * 0.25;
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + 9); ctx.stroke();
    });
    ctx.fillStyle = "#9CC29B";
    [[26, 122, 8], [114, 118, 7]].forEach(([lx, ly, r]) => {
      ctx.beginPath(); ctx.ellipse(lx, ly, r, r * 0.45, 0, 0.3, Math.PI * 2); ctx.fill();
    });
    [[0, 116, "#F4A688"], [1, 128, "#FFFDF9"]].forEach(([i, ky, col]) => {
      const kx = 24 + ((t * (11 + i * 3) + i * 52) % 92);
      ctx.save(); ctx.translate(kx, ky + Math.sin(t * 2.2 + i) * 2.5);
      ctx.fillStyle = col; ctx.strokeStyle = "#8C6F62"; ctx.lineWidth = 0.8;
      ctx.beginPath(); ctx.ellipse(0, 0, 6.2, 2.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(-10, -2.8); ctx.lineTo(-10, 2.8); ctx.closePath(); ctx.fill();
      ctx.restore();
    });
    const cx = ((t * 14) % 156) - 8, cy = 34 + Math.sin(t * 2) * 3;
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#8C7D76"; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(cx - 7, cy); ctx.lineTo(cx, cy - 5); ctx.lineTo(cx + 7, cy); ctx.lineTo(cx, cy + 3); ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  function _scenery36WindmillTulips(ctx, cat, t) {
    ctx.fillStyle = "#BFE0B6"; ctx.fillRect(0, 96, 140, 46);
    ctx.fillStyle = "#B6DCF2";
    ctx.beginPath(); ctx.moveTo(0, 108); ctx.quadraticCurveTo(70, 100, 140, 114); ctx.lineTo(140, 124); ctx.quadraticCurveTo(70, 112, 0, 118); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#F7EFE2"; ctx.strokeStyle = "#9C846E"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(76, 102); ctx.lineTo(83, 56); ctx.lineTo(103, 56); ctx.lineTo(110, 102); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8EB2DA"; ctx.beginPath(); ctx.arc(93, 56, 10.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE6A2"; cat.roundRect(ctx, 89, 76, 8, 11, 4); ctx.fill();
    ctx.save(); ctx.translate(93, 58); ctx.rotate(t * 0.72);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.strokeStyle = "#7D6250"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -28); ctx.stroke();
      ctx.fillStyle = "rgba(255, 251, 240, 0.85)"; ctx.strokeStyle = "#A38A74"; ctx.lineWidth = 0.8;
      ctx.fillRect(1, -26, 7.5, 19); ctx.strokeRect(1, -26, 7.5, 19);
    }
    ctx.fillStyle = "#E8B874"; ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ["#9BBCE0", "#FCE38A", "#F5B4C6"].forEach((col, r) => {
      for (let x = 8 + r * 4; x < 136; x += 15) {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, 124 + r * 6, 3.2, 0, Math.PI * 2); ctx.fill();
      }
    });
  }

  function _scenery37PrismGlassAtelier(ctx, cat, t) {
    ["rgba(246,190,210,0.28)", "rgba(252,230,162,0.28)", "rgba(188,227,236,0.28)"].forEach((col, i) => {
      ctx.save(); ctx.fillStyle = col;
      const shift = Math.sin(t * 0.7 + i) * 4;
      ctx.beginPath();
      ctx.moveTo(20 + i * 28 + shift, 0); ctx.lineTo(44 + i * 28 + shift, 0);
      ctx.lineTo(14 + i * 28, 142); ctx.lineTo(-10 + i * 28, 142);
      ctx.closePath(); ctx.fill(); ctx.restore();
    });
    ctx.fillStyle = "#D4C4E6"; ctx.strokeStyle = "#B89A58"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(70, 96, 30, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F4EBF8"; ctx.fillRect(40, 96, 60, 46);
    ctx.fillStyle = "#FCE6A2"; ctx.beginPath(); ctx.arc(70, 84, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5B8C8"; ctx.beginPath(); ctx.arc(70, 84, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#B6C8BE";
    [16, 46, 94, 124].forEach((hx) => { ctx.beginPath(); ctx.arc(hx, 138, 18, Math.PI, 0); ctx.fill(); });
    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.globalAlpha = 0.5 + 0.45 * Math.sin(t * 2.6 + i * 1.5);
      ctx.fillStyle = i % 2 === 0 ? "#FFF8C8" : "#F7C4D8";
      cat.drawStar(ctx, 24 + i * 30, 42 + (i % 2) * 18, 3.6);
      ctx.restore();
    }
  }

  function _scenery38AlpineCableCar(ctx, cat, t) {
    ctx.fillStyle = "#E8D6E2";
    ctx.beginPath(); ctx.moveTo(0, 108); ctx.lineTo(36, 54); ctx.lineTo(74, 96); ctx.lineTo(108, 46); ctx.lineTo(140, 92); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.moveTo(36, 54); ctx.lineTo(24, 72); ctx.lineTo(36, 68); ctx.lineTo(48, 72); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(108, 46); ctx.lineTo(94, 68); ctx.lineTo(108, 63); ctx.lineTo(122, 68); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#7D6E7C"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, 44); ctx.lineTo(140, 78); ctx.stroke();
    const u = (t * 0.14) % 1;
    const gx = 12 + u * 116, gy = 44 + (gx / 140) * 34;
    ctx.save(); ctx.translate(gx, gy); ctx.rotate(Math.sin(t * 2) * 0.06);
    ctx.strokeStyle = "#6E5E6C"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 7); ctx.stroke();
    cat.roundRect(ctx, -8, 7, 16, 11, 3.5);
    ctx.fillStyle = "#E8A6B6"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE9B4"; ctx.fillRect(-5, 9.5, 10, 4.5);
    ctx.restore();
    ctx.fillStyle = "#F5EDF2";
    ctx.beginPath(); ctx.moveTo(0, 116); ctx.quadraticCurveTo(70, 106, 140, 118); ctx.lineTo(140, 142); ctx.lineTo(0, 142); ctx.closePath(); ctx.fill();
    [18, 44, 96, 122].forEach((px, i) => {
      const py = 126 - (i % 2) * 4;
      ctx.fillStyle = "#88A89A";
      ctx.beginPath(); ctx.moveTo(px, py - 20); ctx.lineTo(px + 9, py); ctx.lineTo(px - 9, py); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.moveTo(px, py - 20); ctx.lineTo(px + 4.5, py - 11); ctx.lineTo(px - 4.5, py - 11); ctx.closePath(); ctx.fill();
    });
  }

  function _scenery39CitrusRooftopSunset(ctx, cat, t) {
    ctx.fillStyle = "#FFF4C2"; ctx.beginPath(); ctx.arc(70, 76, 16, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F6CFA4"; ctx.fillRect(0, 86, 140, 26);
    ctx.strokeStyle = "rgba(255, 250, 224, 0.72)"; ctx.lineWidth = 1.4;
    [92, 99, 106].forEach((ry, i) => {
      const rw = 24 - i * 5 + Math.sin(t * 2 + i) * 3;
      ctx.beginPath(); ctx.moveTo(70 - rw, ry); ctx.lineTo(70 + rw, ry); ctx.stroke();
    });
    ctx.fillStyle = "#FFFBF4"; ctx.strokeStyle = "#D4BEA4"; ctx.lineWidth = 1.1;
    ctx.fillRect(0, 112, 140, 30); ctx.fillRect(0, 108, 140, 4.5); ctx.strokeRect(0, 108, 140, 4.5);
    for (let bx = 14; bx < 134; bx += 16) { ctx.fillStyle = "#EFE2D0"; ctx.fillRect(bx, 113, 4.5, 18); }
    [20, 120].forEach((tx, idx) => {
      const sway = Math.sin(t * 1.6 + idx) * 1.8;
      ctx.fillStyle = "#DFA07C"; ctx.strokeStyle = "#8C5E44"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(tx - 9, 118); ctx.lineTo(tx + 9, 118); ctx.lineTo(tx + 6.5, 134); ctx.lineTo(tx - 6.5, 134); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8AB680"; ctx.beginPath(); ctx.arc(tx + sway, 102, 14, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F49E58";
      [[-5, -4], [5, -1], [0, 5]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(tx + sway + dx, 102 + dy, 2.7, 0, Math.PI * 2); ctx.fill(); });
    });
  }

  function _scenery40CloudPalaceRainbow(ctx, cat, t) {
    ["#F7C4D8", "#FCE2A8", "#CBE6BE", "#BCE2F7", "#DCC8F5"].forEach((col, i) => {
      ctx.strokeStyle = col; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.arc(70, 118, 66 - i * 4.5, Math.PI * 1.06, Math.PI * 1.94); ctx.stroke();
    });
    const bob = Math.sin(t * 1.1) * 2.2;
    ctx.save(); ctx.translate(0, bob);
    ctx.fillStyle = "#FFF9FD"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.1;
    ctx.fillRect(54, 72, 32, 30); ctx.strokeRect(54, 72, 32, 30);
    ctx.fillStyle = "#F7D8EC"; ctx.beginPath(); ctx.arc(70, 72, 16, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDFB";
    ctx.fillRect(42, 78, 10, 24); ctx.strokeRect(42, 78, 10, 24);
    ctx.fillRect(88, 78, 10, 24); ctx.strokeRect(88, 78, 10, 24);
    ctx.fillStyle = "#F5CF6B";
    ctx.beginPath(); ctx.moveTo(41, 78); ctx.lineTo(47, 64); ctx.lineTo(53, 78); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(87, 78); ctx.lineTo(93, 64); ctx.lineTo(99, 78); ctx.closePath(); ctx.fill(); ctx.stroke();
    cat.drawStar(ctx, 70, 49, 5.2);
    ctx.restore();
    ctx.fillStyle = "#FFFBFD";
    [12, 36, 62, 88, 114, 134].forEach((cx, i) => {
      ctx.beginPath(); ctx.arc(cx + Math.sin(t * 0.9 + i) * 3, 122 + (i % 2) * 5, 22, 0, Math.PI * 2); ctx.fill();
    });
    [[24, 28, 3.6], [116, 30, 3.8], [46, 20, 2.6], [96, 22, 2.8]].forEach(([sx, sy, r], i) => {
      ctx.save(); ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 2.5 + i * 1.4);
      ctx.fillStyle = i % 2 === 0 ? "#F6D473" : "#FFFFFF";
      cat.drawStar(ctx, sx, sy, r);
      ctx.restore();
    });
  }

  global.CozyCafeDecor = {
    drawWallDecor,
    drawMiniPreviewDecor,
    drawWindowScenery
  };
})(window);
