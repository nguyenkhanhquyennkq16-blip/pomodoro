/* ============================================================================
   TIỆM BÁNH MOCHI — HỆ THỐNG TỦ BÁNH & MÁY PHA CHẾ ĐỘC BẢN THEO CẤP (Lv.2–Lv.40)
   - Mỗi cấp sở hữu 1 kiểu Tủ Trưng Bày Bánh & 1 kiểu Máy/Trạm Pha Chế riêng biệt
   - Không rập khuôn, giữ đúng tỷ lệ quầy & nét vẽ pastel viền nâu ấm dịu mắt
   - Lv.1 giữ nguyên tủ kính thang & máy espresso xanh bạc hà làm mốc khởi đầu
   ============================================================================ */
(function (global) {
  function getCat() {
    return global.CozyCafeCatalog || {
      roundRect: (ctx, x, y, w, h) => { ctx.beginPath(); ctx.rect(x, y, w, h); },
      drawStar: () => {},
      drawHeart: () => {}
    };
  }

  function _drawSoftSteam(ctx, t, baseX, baseY, color) {
    for (let i = 0; i < 2; i++) {
      const prog = (t * 0.58 + i * 0.5) % 1;
      ctx.save();
      ctx.globalAlpha = Math.sin(prog * Math.PI) * 0.58;
      ctx.strokeStyle = color || "#D1C0AD";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      const sx = baseX - 5 + i * 10 + Math.sin(prog * 6) * 3;
      const sy = baseY - prog * 20;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx - 3, sy - 6, sx + 2, sy - 10);
      ctx.stroke();
      ctx.restore();
    }
  }

  function _drawFizzyBubbles(ctx, t, baseX, baseY, color) {
    ctx.save();
    ctx.fillStyle = color || "rgba(255, 253, 249, 0.85)";
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.85 + i * 0.33) % 1;
      ctx.globalAlpha = Math.sin(p * Math.PI) * 0.8;
      ctx.beginPath();
      ctx.arc(baseX - 6 + i * 6 + Math.sin(t * 3 + i) * 1.5, baseY - p * 18, 1.8 + (i % 2) * 0.6, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  /* ==========================================================================
     API CHÍNH: VẼ TỦ BÁNH (drawPastryCase) & MÁY PHA CHẾ (drawDrinkMachine)
     Trả về true nếu đã vẽ bản nâng cấp, false để fallback về bản Lv.1 mặc định
     ========================================================================== */
  function drawPastryCase(ctx, x, counterY, t, theme) {
    const lvl = Number((theme && theme.level) || 1);
    if (lvl < 2 || lvl > 40) return false;
    const cat = getCat();

    ctx.save();
    ctx.translate(x, counterY);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    switch (lvl) {
      case 2:  _case02MatchaBamboo(ctx, cat, t); break;
      case 3:  _case03BerryScallop(ctx, cat, t); break;
      case 4:  _case04HoneyHex(ctx, cat, t); break;
      case 5:  _case05CloudDome(ctx, cat, t); break;
      case 6:  _case06SakuraLacquer(ctx, cat, t); break;
      case 7:  _case07LavenderCloche(ctx, cat, t); break;
      case 8:  _case08SunsetCurved(ctx, cat, t); break;
      case 9:  _case09RainyWarmer(ctx, cat, t); break;
      case 10: _case10StarryGothic(ctx, cat, t); break;
      case 11: _case11AutumnBakeryRack(ctx, cat, t); break;
      case 12: _case12GelatoCart(ctx, cat, t); break;
      case 13: _case13LanternPavilion(ctx, cat, t); break;
      case 14: _case14SnowChaletCase(ctx, cat, t); break;
      case 15: _case15HerbTerrarium(ctx, cat, t); break;
      case 16: _case16LemonTileCase(ctx, cat, t); break;
      case 17: _case17FireflyMossLog(ctx, cat, t); break;
      case 18: _case18CarnivalWagon(ctx, cat, t); break;
      case 19: _case19AstroDomeCase(ctx, cat, t); break;
      case 20: _case20RoyalVelvetCase(ctx, cat, t); break;
      case 21: _case21TrainTrolley(ctx, cat, t); break;
      case 22: _case22PearlClamShell(ctx, cat, t); break;
      case 23: _case23LibraryCatalogCase(ctx, cat, t); break;
      case 24: _case24VinylTurntableCase(ctx, cat, t); break;
      case 25: _case25OasisMosaicNiche(ctx, cat, t); break;
      case 26: _case26KilnLinenShelf(ctx, cat, t); break;
      case 27: _case27ClockworkBrassCage(ctx, cat, t); break;
      case 28: _case28AlchemyCrystalCloches(ctx, cat, t); break;
      case 29: _case29HinokiBambooSteamer(ctx, cat, t); break;
      case 30: _case30MusicBoxStage(ctx, cat, t); break;
      case 31: _case31PostParcelCabinet(ctx, cat, t); break;
      case 32: _case32KnittedBasketDisplay(ctx, cat, t); break;
      case 33: _case33HerbariumGlassCase(ctx, cat, t); break;
      case 34: _case34CinemaPopcornCart(ctx, cat, t); break;
      case 35: _case35WashiOrigamiTier(ctx, cat, t); break;
      case 36: _case36WindmillStroopHouse(ctx, cat, t); break;
      case 37: _case37PrismFacetCabinet(ctx, cat, t); break;
      case 38: _case38AlpineFondueHearth(ctx, cat, t); break;
      case 39: _case39CitrusTerraceCart(ctx, cat, t); break;
      case 40: _case40CloudPalacePedestal(ctx, cat, t); break;
    }

    ctx.restore();
    return true;
  }

  function drawDrinkMachine(ctx, x, counterY, t, theme) {
    const lvl = Number((theme && theme.level) || 1);
    if (lvl < 2 || lvl > 40) return false;
    const cat = getCat();

    ctx.save();
    ctx.translate(x, counterY);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    switch (lvl) {
      case 2:  _mach02MatchaStation(ctx, cat, t); break;
      case 3:  _mach03BerryBlender(ctx, cat, t); break;
      case 4:  _mach04HoneyUrn(ctx, cat, t); break;
      case 5:  _mach05CloudFrother(ctx, cat, t); break;
      case 6:  _mach06SakuraKettle(ctx, cat, t); break;
      case 7:  _mach07LavenderPourOver(ctx, cat, t); break;
      case 8:  _mach08PeachDispenser(ctx, cat, t); break;
      case 9:  _mach09VintageLever(ctx, cat, t); break;
      case 10: _mach10StarryCrystalTower(ctx, cat, t); break;
      case 11: _mach11AutumnCiderBarrel(ctx, cat, t); break;
      case 12: _mach12SeaSoftServe(ctx, cat, t); break;
      case 13: _mach13ClayTeaHearth(ctx, cat, t); break;
      case 14: _mach14NordicCocoaPot(ctx, cat, t); break;
      case 15: _mach15HerbalInfuser(ctx, cat, t); break;
      case 16: _mach16LemonadeJar(ctx, cat, t); break;
      case 17: _mach17FireflyTreeTap(ctx, cat, t); break;
      case 18: _mach18CottonCandySpinner(ctx, cat, t); break;
      case 19: _mach19GalaxyLabBrewer(ctx, cat, t); break;
      case 20: _mach20RoyalTeaFountain(ctx, cat, t); break;
      case 21: _mach21BrassSamovar(ctx, cat, t); break;
      case 22: _mach22JellyfishColdBrew(ctx, cat, t); break;
      case 23: _mach23SyphonSpiritBrewer(ctx, cat, t); break;
      case 24: _mach24GramophoneBrewer(ctx, cat, t); break;
      case 25: _mach25SandIbrikPot(ctx, cat, t); break;
      case 26: _mach26CeramicPourOverTower(ctx, cat, t); break;
      case 27: _mach27SteampunkBoiler(ctx, cat, t); break;
      case 28: _mach28AlchemyQuartzCauldron(ctx, cat, t); break;
      case 29: _mach29TetsubinIroriHearth(ctx, cat, t); break;
      case 30: _mach30CrystalSwanFountain(ctx, cat, t); break;
      case 31: _mach31PostboxCoffeeTower(ctx, cat, t); break;
      case 32: _mach32KnitCozyTeapot(ctx, cat, t); break;
      case 33: _mach33BotanicalDripTower(ctx, cat, t); break;
      case 34: _mach34RetroSodaFountain(ctx, cat, t); break;
      case 35: _mach35WashiBambooWhiskBar(ctx, cat, t); break;
      case 36: _mach36DelftTulipEspresso(ctx, cat, t); break;
      case 37: _mach37RainbowPrismDispenser(ctx, cat, t); break;
      case 38: _mach38AlpineSwissCocoaBoiler(ctx, cat, t); break;
      case 39: _mach39CitrusSunInfuserJar(ctx, cat, t); break;
      case 40: _mach40CelestialCloudBrewer(ctx, cat, t); break;
    }

    ctx.restore();
    return true;
  }

  /* ==========================================================================
     PHẦN 1: 29 TỦ TRƯNG BÀY BÁNH ĐỘC BẢN (Lv.2 → Lv.30)
     (Tọa độ gốc: x=0 giữa tủ, y=0 mặt quầy, rộng khoảng -49..+49, cao ~-52..+3)
     ========================================================================== */

  // Lv.2 — Tủ gỗ tre Nhật cửa trượt, bày Mochi matcha & Dorayaki trên lá tre
  function _case02MatchaBamboo(ctx, cat, t) {
    // Bamboo slatted base
    cat.roundRect(ctx, -48, -6, 96, 9, 4);
    ctx.fillStyle = "#C9AF88"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();

    // Boxy Japanese wooden glass cabinet with slightly curved bamboo roof
    cat.roundRect(ctx, -44, -47, 88, 41, 4);
    ctx.fillStyle = "rgba(247, 252, 245, 0.72)"; ctx.fill();
    ctx.strokeStyle = "#8B7058"; ctx.lineWidth = 1.6; ctx.stroke();

    // Curved bamboo roof eaves
    ctx.fillStyle = "#B7CEAC";
    ctx.beginPath();
    ctx.moveTo(-50, -45); ctx.quadraticCurveTo(0, -54, 50, -45);
    ctx.lineTo(46, -42); ctx.quadraticCurveTo(0, -49, -46, -42); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Wooden shelf & bamboo leaf mats
    ctx.strokeStyle = "#A58A6E"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-42, -25); ctx.lineTo(42, -25); ctx.stroke();

    // Upper shelf: Matcha roll cake + tricolor mochi
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.05;
    ctx.fillStyle = "#A9CCA3"; ctx.beginPath(); ctx.arc(-24, -32, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF8"; ctx.beginPath(); ctx.arc(-24, -32, 3.2, 0, Math.PI * 2); ctx.fill();
    // 3 cute mochi
    [["#BBDAB3", -4], ["#FFFDF8", 6], ["#F5C4D0", 16]].forEach(([c, mx]) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(mx, -30, 5.5, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Matcha pudding
    ctx.fillStyle = "#B2D2A8";
    ctx.beginPath(); ctx.moveTo(27, -26); ctx.lineTo(29, -35); ctx.lineTo(37, -35); ctx.lineTo(39, -26); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Lower shelf: Bamboo leaves + Dorayaki + Matcha daifuku
    ctx.fillStyle = "#95BC8E";
    ctx.beginPath(); ctx.ellipse(-20, -9, 13, 2.5, 0, 0, Math.PI * 2); ctx.ellipse(18, -9, 14, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    // Dorayaki stack
    ctx.fillStyle = "#D49E66";
    ctx.beginPath(); ctx.ellipse(-20, -13, 9, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8C5840"; ctx.fillRect(-27, -14.5, 14, 2.2);
    ctx.fillStyle = "#DFAC74";
    ctx.beginPath(); ctx.ellipse(-20, -16, 9, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Daifuku pair
    ctx.fillStyle = "#E4F2DE";
    ctx.beginPath(); ctx.ellipse(12, -13, 7, 5, 0, 0, Math.PI * 2); ctx.ellipse(25, -13, 7, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Delicate wooden sliding-door center mullion
    ctx.strokeStyle = "rgba(139, 112, 88, 0.55)"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, -45); ctx.lineTo(0, -6); ctx.stroke();
  }

  // Lv.3 — Tủ bánh dâu kem viền mái ren sọc hồng-trắng
  function _case03BerryScallop(ctx, cat, t) {
    cat.roundRect(ctx, -49, -6, 98, 9, 4.5);
    ctx.fillStyle = "#E8B9C2"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();

    // Rounded patisserie glass body
    ctx.beginPath();
    ctx.moveTo(-45, -6); ctx.lineTo(-42, -43); ctx.quadraticCurveTo(0, -50, 42, -43); ctx.lineTo(45, -6);
    ctx.closePath();
    ctx.fillStyle = "rgba(255, 250, 251, 0.72)"; ctx.fill();
    ctx.strokeStyle = "#B58D95"; ctx.lineWidth = 1.5; ctx.stroke();

    // Shelf
    ctx.strokeStyle = "rgba(181, 141, 149, 0.55)"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-41, -24); ctx.lineTo(41, -24); ctx.stroke();

    // Treats: Berry shortcake, pink cream roll, strawberry tarts
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.05;
    // Upper
    ctx.fillStyle = "#FFF6E6"; ctx.fillRect(-31, -36, 15, 11); ctx.strokeRect(-31, -36, 15, 11);
    ctx.fillStyle = "#F4B4C4"; ctx.fillRect(-31, -31, 15, 3);
    ctx.fillStyle = "#E47E92"; ctx.beginPath(); ctx.arc(-23.5, -38, 3.2, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#F7C4D0"; ctx.beginPath(); ctx.ellipse(0, -30, 10, 6.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(0, -30, 4, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = "#F5D7A4"; ctx.beginPath(); ctx.moveTo(19, -25); ctx.lineTo(22, -33); ctx.lineTo(34, -33); ctx.lineTo(37, -25); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E47E92"; ctx.beginPath(); ctx.arc(25, -34, 3, 0, Math.PI * 2); ctx.arc(31, -34, 3, 0, Math.PI * 2); ctx.fill();

    // Lower: pink macarons + berry parfaits
    ctx.fillStyle = "#F4BAC8"; ctx.beginPath(); ctx.ellipse(-25, -11, 8, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FDE6EC"; ctx.beginPath(); ctx.ellipse(-25, -16, 7.5, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF9"; ctx.fillRect(-5, -19, 12, 12); ctx.strokeRect(-5, -19, 12, 12);
    ctx.fillStyle = "#E47E92"; ctx.beginPath(); ctx.arc(1, -21, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FAD4DE"; ctx.beginPath(); ctx.ellipse(24, -12, 10, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Scalloped mini pink-white awning trim across top of case!
    const scW = 14;
    for (let i = 0; i < 6; i++) {
      const sx = -42 + i * scW;
      ctx.fillStyle = i % 2 === 0 ? "#F2B6C4" : "#FFFDF9";
      ctx.strokeStyle = "#8C6870"; ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(sx, -45); ctx.lineTo(sx + scW, -45);
      ctx.arc(sx + scW / 2, -45, scW / 2, 0, Math.PI);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  }

  // Lv.4 — Tủ tổ ong lục giác gỗ mật ong 3 ô xếp chồng
  function _case04HoneyHex(ctx, cat, t) {
    cat.roundRect(ctx, -48, -6, 96, 9, 4);
    ctx.fillStyle = "#DFB976"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();

    const drawHexPod = (hx, hy, r, treatFn) => {
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i * Math.PI) / 3;
        const px = hx + Math.cos(a) * r;
        const py = hy + Math.sin(a) * (r * 0.86);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(255, 250, 232, 0.78)"; ctx.fill();
      ctx.strokeStyle = "#B68C48"; ctx.lineWidth = 2; ctx.stroke();
      treatFn(hx, hy);
    };

    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1;
    // Left pod: pancake stack
    drawHexPod(-25, -20, 17, (hx, hy) => {
      ctx.fillStyle = "#E8BC72"; ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(hx, hy + 5, 9, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(hx, hy + 1, 8.5, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE58C"; ctx.fillRect(hx - 3, hy - 3, 6, 3);
    });
    // Right pod: honey cake + bee biscuit
    drawHexPod(25, -20, 17, (hx, hy) => {
      ctx.fillStyle = "#F5CF74"; ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1;
      cat.roundRect(ctx, hx - 8, hy - 3, 16, 10, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#D4933E"; ctx.fillRect(hx - 8, hy - 3, 16, 3.5);
    });
    // Center elevated pod: golden honey jar cake
    drawHexPod(0, -34, 17, (hx, hy) => {
      ctx.fillStyle = "#FCE6A2"; ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(hx, hy + 2, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E5A848"; ctx.beginPath(); ctx.ellipse(hx, hy - 3, 6, 2.5, 0, 0, Math.PI * 2); ctx.fill();
    });

    // Cute tiny honey drip accent on top hex
    ctx.fillStyle = "#F2BF54";
    ctx.beginPath(); ctx.arc(7, -45, 2.5, 0, Math.PI * 2); ctx.arc(12, -41, 1.8, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.5 — Tủ vòm mây bồng bềnh sứ xanh trắng
  function _case05CloudDome(ctx, cat, t) {
    // Scalloped cloud pedestal
    ctx.fillStyle = "#E4F0FA"; ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6;
    cat.roundRect(ctx, -46, -7, 92, 10, 5); ctx.fill(); ctx.stroke();

    // Soft domed sky-glass canopy
    ctx.beginPath();
    ctx.arc(0, -7, 42, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = "rgba(246, 251, 255, 0.76)"; ctx.fill();
    ctx.strokeStyle = "#95B3CC"; ctx.lineWidth = 1.8; ctx.stroke();

    // Inner floating cloud shelf
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#A4BDD2"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(-14, -24, 7, 0, Math.PI * 2); ctx.arc(0, -25, 8.5, 0, Math.PI * 2); ctx.arc(14, -24, 7, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Cloud puffs & sky macarons
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1;
    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath(); ctx.arc(-6, -34, 5.5, 0, Math.PI * 2); ctx.arc(4, -35, 6.2, 0, Math.PI * 2); ctx.arc(12, -33, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    ctx.fillStyle = "#BFD9F0"; ctx.beginPath(); ctx.ellipse(-22, -13, 8, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE7A9"; ctx.beginPath(); ctx.ellipse(0, -13, 8.5, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5C6D4"; ctx.beginPath(); ctx.ellipse(22, -13, 8, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Glass dome specular gleam + tiny star finial on top
    ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(0, -7, 35, Math.PI * 1.15, Math.PI * 1.4); ctx.stroke();
    ctx.fillStyle = "#F5CF6B"; cat.drawStar(ctx, 0, -52, 4.5);
  }

  // Lv.6 — Kệ gỗ đỏ sơn mài 2 tầng dáng cổng vòm anh đào
  function _case06SakuraLacquer(ctx, cat, t) {
    // Lacquer base + twin vermilion pillars + curved arch top
    ctx.fillStyle = "#DF969E"; ctx.strokeStyle = "#6A4848"; ctx.lineWidth = 1.6;
    cat.roundRect(ctx, -47, -6, 94, 9, 4); ctx.fill(); ctx.stroke();
    ctx.fillRect(-40, -45, 5, 39); ctx.strokeRect(-40, -45, 5, 39);
    ctx.fillRect(35, -45, 5, 39); ctx.strokeRect(35, -45, 5, 39);

    // Glass panel behind pillars
    ctx.fillStyle = "rgba(255, 248, 250, 0.65)";
    ctx.fillRect(-35, -42, 70, 36);

    // Curved cherry-blossom top beam
    ctx.fillStyle = "#E59FA7";
    ctx.beginPath();
    ctx.moveTo(-48, -46); ctx.quadraticCurveTo(0, -40, 48, -46);
    ctx.lineTo(46, -51); ctx.quadraticCurveTo(0, -45, -46, -51); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Middle shelf
    ctx.fillStyle = "#F5D9DE"; ctx.fillRect(-35, -25, 70, 3.5); ctx.strokeRect(-35, -25, 70, 3.5);

    // Treats: Sakura Dango skewers + Taiyaki fish pastries
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1;
    // Skewers top left
    [[-24, "#F5B8C8"], [-17, "#FFFDF9"], [-10, "#BCD8B6"]].forEach(([dx, c]) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(dx, -32, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Sakura mochi top right
    ctx.fillStyle = "#F7C4D2"; ctx.beginPath(); ctx.ellipse(16, -30, 9, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8EB588"; ctx.fillRect(12, -33, 8, 7);

    // Taiyaki bottom row
    [-18, 12].forEach((tx) => {
      ctx.fillStyle = "#E6B678";
      ctx.beginPath(); ctx.ellipse(tx, -13, 10, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(tx + 8, -13); ctx.lineTo(tx + 14, -18); ctx.lineTo(tx + 14, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
  }

  // Lv.7 — Đôi chuông kính vòm Pháp (Cloche) trên đế sứ tím oải hương
  function _case07LavenderCloche(ctx, cat, t) {
    // Long cream-lilac marble tray
    cat.roundRect(ctx, -49, -5, 98, 8, 4);
    ctx.fillStyle = "#DFD2EE"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();

    const drawCloche = (cx, r, h, treatFn) => {
      // Footed stand
      ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#7D667E"; ctx.lineWidth = 1.4;
      ctx.fillRect(cx - 5, -12, 10, 7); ctx.strokeRect(cx - 5, -12, 10, 7);
      cat.roundRect(ctx, cx - r - 2, -15, (r + 2) * 2, 4, 2); ctx.fill(); ctx.stroke();
      // Treat inside
      treatFn(cx, -15);
      // Bell-jar glass dome
      ctx.beginPath();
      ctx.arc(cx, -15 - h + r, r, Math.PI, 0);
      ctx.lineTo(cx + r, -15); ctx.lineTo(cx - r, -15); ctx.closePath();
      ctx.fillStyle = "rgba(255, 252, 255, 0.56)"; ctx.fill();
      ctx.strokeStyle = "#A492B8"; ctx.lineWidth = 1.5; ctx.stroke();
      // Knob
      ctx.fillStyle = "#D4C2EA";
      ctx.beginPath(); ctx.arc(cx, -15 - h - 2.5, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    };

    drawCloche(-23, 19, 32, (cx, by) => {
      // Lavender cupcake
      ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.05;
      ctx.fillStyle = "#F5D9E4"; ctx.fillRect(cx - 7, by - 9, 14, 9); ctx.strokeRect(cx - 7, by - 9, 14, 9);
      ctx.fillStyle = "#CEB6E8"; ctx.beginPath(); ctx.arc(cx, by - 13, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE48C"; cat.drawStar(ctx, cx, by - 21, 3.2);
    });

    drawCloche(23, 19, 28, (cx, by) => {
      // Berry waffle stack
      ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.05;
      ctx.fillStyle = "#E8BC7C";
      ctx.beginPath(); ctx.ellipse(cx, by - 4, 11, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(cx, by - 9, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E68A9A"; ctx.beginPath(); ctx.arc(cx + 3, by - 12, 2.8, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.8 — Tủ kính cong hiện đại viền cam đào có ánh đèn vàng ấm
  function _case08SunsetCurved(ctx, cat, t) {
    cat.roundRect(ctx, -49, -7, 98, 10, 4);
    ctx.fillStyle = "#E6AC8C"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();

    // Sleek curved modern bakery glass
    ctx.beginPath();
    ctx.moveTo(-45, -7); ctx.lineTo(-45, -24); ctx.quadraticCurveTo(-45, -48, -18, -48);
    ctx.lineTo(18, -48); ctx.quadraticCurveTo(45, -48, 45, -24); ctx.lineTo(45, -7);
    ctx.closePath();
    const glow = ctx.createLinearGradient(0, -48, 0, -7);
    glow.addColorStop(0, "rgba(255, 236, 190, 0.78)");
    glow.addColorStop(1, "rgba(255, 250, 242, 0.62)");
    ctx.fillStyle = glow; ctx.fill();
    ctx.strokeStyle = "#A37862"; ctx.lineWidth = 1.6; ctx.stroke();

    // Warm golden LED strip at ceiling
    ctx.fillStyle = "#FCE296"; ctx.fillRect(-26, -46, 52, 3);

    // Shelf
    ctx.strokeStyle = "rgba(163, 120, 98, 0.5)"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-42, -26); ctx.lineTo(42, -26); ctx.stroke();

    // Donuts & peach tarts
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.05;
    [[-24, "#F5B8C8"], [0, "#FCE296"], [24, "#F4B49A"]].forEach(([dx, c]) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(dx, -32, 8.5, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.ellipse(dx, -32, 2.8, 1.8, 0, 0, Math.PI * 2); ctx.fill();
    });
    // Lower peach pastries
    ctx.fillStyle = "#F5C4A2";
    [-22, 2, 26].forEach((px) => {
      ctx.beginPath(); ctx.ellipse(px, -13, 9, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E89878"; ctx.beginPath(); ctx.arc(px, -17, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F5C4A2";
    });
  }

  // Lv.9 — Tủ gỗ sồi giữ ấm có đèn sợi đốt vàng giữa ngày mưa
  function _case09RainyWarmer(ctx, cat, t) {
    cat.roundRect(ctx, -49, -6, 98, 9, 3.5);
    ctx.fillStyle = "#BFA790"; ctx.fill();
    ctx.strokeStyle = "#5A4436"; ctx.lineWidth = 1.6; ctx.stroke();

    // Oak cabinet frame with cozy amber interior glow
    cat.roundRect(ctx, -45, -48, 90, 42, 5);
    const warm = ctx.createRadialGradient(0, -34, 4, 0, -28, 46);
    warm.addColorStop(0, "rgba(255, 232, 166, 0.85)");
    warm.addColorStop(1, "rgba(244, 236, 224, 0.65)");
    ctx.fillStyle = warm; ctx.fill();
    ctx.strokeStyle = "#7D6654"; ctx.lineWidth = 2; ctx.stroke();

    // Tiny Edison warming bulb hanging from top inside
    ctx.fillStyle = "#FFF5BD"; ctx.strokeStyle = "#9C7E48"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(0, -43, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Shelf
    ctx.strokeStyle = "#8C725D"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-43, -25); ctx.lineTo(43, -25); ctx.stroke();

    // Warm cinnamon rolls & cocoa brownies
    ctx.strokeStyle = "#5A4436"; ctx.lineWidth = 1.1;
    [-25, 0, 25].forEach((rx) => {
      ctx.fillStyle = "#D9A46E"; ctx.beginPath(); ctx.ellipse(rx, -31, 9, 5.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#FFFDF8"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(rx - 5, -33); ctx.lineTo(rx + 5, -31); ctx.stroke();
      ctx.strokeStyle = "#5A4436"; ctx.lineWidth = 1.1;
    });
    // Lower loaves & cocoa cakes
    ctx.fillStyle = "#9C6D52"; ctx.fillRect(-32, -18, 16, 11); ctx.strokeRect(-32, -18, 16, 11);
    ctx.fillStyle = "#E6BD85"; ctx.beginPath(); ctx.ellipse(0, -12, 11, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8C5E44"; ctx.fillRect(18, -18, 15, 11); ctx.strokeRect(18, -18, 15, 11);
  }

  // Lv.10 — Tủ kính vòm nhọn ánh trăng viền vàng đính trăng lưỡi liềm
  function _case10StarryGothic(ctx, cat, t) {
    cat.roundRect(ctx, -49, -6, 98, 9, 4);
    ctx.fillStyle = "#C9C0DE"; ctx.fill();
    ctx.strokeStyle = "#5A4A66"; ctx.lineWidth = 1.6; ctx.stroke();

    // Pointed gothic arch glass
    ctx.beginPath();
    ctx.moveTo(-44, -6); ctx.lineTo(-44, -34);
    ctx.quadraticCurveTo(-38, -50, 0, -55);
    ctx.quadraticCurveTo(38, -50, 44, -34);
    ctx.lineTo(44, -6); ctx.closePath();
    ctx.fillStyle = "rgba(244, 240, 255, 0.72)"; ctx.fill();
    ctx.strokeStyle = "#C9A354"; ctx.lineWidth = 1.9; ctx.stroke();

    // Shelf
    ctx.strokeStyle = "rgba(201, 163, 84, 0.65)"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-42, -26); ctx.lineTo(42, -26); ctx.stroke();

    // Star parfaits & burnt Basque cheesecakes
    ctx.strokeStyle = "#5A4A66"; ctx.lineWidth = 1.05;
    ctx.fillStyle = "#FCE9B8"; ctx.fillRect(-28, -36, 16, 9); ctx.strokeRect(-28, -36, 16, 9);
    ctx.fillStyle = "#9C653D"; ctx.fillRect(-28, -37, 16, 3);
    ctx.fillStyle = "#F7D9E8"; ctx.beginPath(); ctx.moveTo(4, -27); ctx.lineTo(1, -38); ctx.lineTo(15, -38); ctx.lineTo(12, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5CF6B"; cat.drawStar(ctx, 8, -42, 4);

    // Lower star cookies & moon cakes
    [-24, 0, 24].forEach((sx, i) => {
      ctx.fillStyle = i === 1 ? "#E2D5F5" : "#FCE6A2";
      ctx.beginPath(); ctx.ellipse(sx, -13, 9, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });

    // Golden crescent finial on peak
    ctx.fillStyle = "#F5CF6B";
    ctx.beginPath(); ctx.arc(0, -59, 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F5F2F8";
    ctx.beginPath(); ctx.arc(2.5, -60, 4.3, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.11 — Khay nướng gỗ mộc đồng quê lót khăn caro mùa thu
  function _case11AutumnBakeryRack(ctx, cat, t) {
    // Rustic wood crate base + checkered autumn cloth hanging slightly
    cat.roundRect(ctx, -49, -6, 98, 9, 3.5);
    ctx.fillStyle = "#C9966B"; ctx.fill();
    ctx.strokeStyle = "#6A4832"; ctx.lineWidth = 1.6; ctx.stroke();

    // Angled wooden bakery case
    ctx.beginPath();
    ctx.moveTo(-46, -6); ctx.lineTo(-40, -48); ctx.lineTo(40, -48); ctx.lineTo(46, -6); ctx.closePath();
    ctx.fillStyle = "rgba(255, 248, 236, 0.72)"; ctx.fill();
    ctx.strokeStyle = "#9C6E4B"; ctx.lineWidth = 1.8; ctx.stroke();

    // Wooden shelves
    ctx.fillStyle = "#DFB78C"; ctx.fillRect(-41, -26, 82, 3.5); ctx.strokeRect(-41, -26, 82, 3.5);

    // Mont Blanc chestnut domes & pumpkin pies
    ctx.strokeStyle = "#6A4832"; ctx.lineWidth = 1.05;
    [-22, 0, 22].forEach((mx, i) => {
      if (i === 1) {
        ctx.fillStyle = "#EAA470"; ctx.beginPath(); ctx.ellipse(mx, -31, 10, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        ctx.fillStyle = "#C9986B"; ctx.beginPath(); ctx.moveTo(mx - 8, -27); ctx.quadraticCurveTo(mx, -42, mx + 8, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#8C5430"; ctx.beginPath(); ctx.arc(mx, -38, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    });
    // Lower woven basket of croissants & maple cookies
    ctx.fillStyle = "#E5BA7E";
    [-24, 0, 24].forEach((cx) => {
      ctx.beginPath(); ctx.ellipse(cx, -12, 10, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Tiny autumn maple leaf on top corner
    ctx.fillStyle = "#E08862";
    ctx.beginPath(); ctx.arc(38, -48, 4.5, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.12 — Tủ kem kính nghiêng kiểu xe kem bờ biển sọc xanh trắng
  function _case12GelatoCart(ctx, cat, t) {
    // Striped beach gelato freezer counter base
    cat.roundRect(ctx, -49, -15, 98, 18, 5);
    ctx.fillStyle = "#FFFDF9"; ctx.fill();
    ctx.strokeStyle = "#5A6E7A"; ctx.lineWidth = 1.6; ctx.stroke();
    for (let i = 0; i < 6; i++) {
      if (i % 2 === 0) {
        ctx.fillStyle = "#A4D4DF";
        ctx.fillRect(-46 + i * 15.5, -14, 15.5, 16);
      }
    }
    cat.roundRect(ctx, -49, -15, 98, 18, 5); ctx.stroke();

    // Slanted glass sneeze-guard over 4 gelato tubs!
    ctx.beginPath();
    ctx.moveTo(-45, -15); ctx.lineTo(-39, -46); ctx.lineTo(39, -46); ctx.lineTo(45, -15); ctx.closePath();
    ctx.fillStyle = "rgba(236, 250, 255, 0.65)"; ctx.fill();
    ctx.strokeStyle = "#7EA5B5"; ctx.lineWidth = 1.5; ctx.stroke();

    // 4 fluffy pastel gelato mountains inside silver tubs
    [
      { x: -30, col: "#B2E2F0" },
      { x: -10, col: "#FFF8DC" },
      { x: 10,  col: "#F6C4D2" },
      { x: 30,  col: "#C5E3C0" }
    ].forEach((g) => {
      ctx.fillStyle = g.col; ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.05;
      ctx.beginPath(); ctx.arc(g.x, -21, 8.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(g.x - 2, -26, 4.5, Math.PI, 0); ctx.fill();
    });
    // Tiny waffle cones rack on right side
    ctx.fillStyle = "#E8C088"; ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(35, -38); ctx.lineTo(41, -38); ctx.lineTo(38, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  // Lv.13 — Tủ đình gỗ phố cổ mái cong treo 2 lồng đèn mini
  function _case13LanternPavilion(ctx, cat, t) {
    cat.roundRect(ctx, -48, -6, 96, 9, 3.5);
    ctx.fillStyle = "#B8846A"; ctx.fill();
    ctx.strokeStyle = "#5C3D32"; ctx.lineWidth = 1.6; ctx.stroke();

    // Warm glass pavilion
    ctx.fillStyle = "rgba(255, 245, 226, 0.72)";
    ctx.strokeStyle = "#8C5943"; ctx.lineWidth = 1.6;
    ctx.fillRect(-40, -42, 80, 36); ctx.strokeRect(-40, -42, 80, 36);

    // Upturned pagoda eaves roof
    ctx.fillStyle = "#D4888A"; ctx.strokeStyle = "#6A423C"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-50, -41); ctx.quadraticCurveTo(-24, -44, 0, -52);
    ctx.quadraticCurveTo(24, -44, 50, -41);
    ctx.lineTo(44, -38); ctx.lineTo(-44, -38); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Tiny glowing paper lanterns dangling from both roof corners!
    [-46, 46].forEach((lx) => {
      ctx.fillStyle = "#FBD58E"; ctx.strokeStyle = "#7D5245"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(lx, -33, 4.2, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });

    // Shelf + golden mooncakes
    ctx.strokeStyle = "#9C6E58"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-39, -23); ctx.lineTo(39, -23); ctx.stroke();
    ctx.strokeStyle = "#5C3D32"; ctx.lineWidth = 1.05;
    [[-22, -29], [0, -29], [22, -29], [-18, -12], [18, -12]].forEach(([mx, my], i) => {
      ctx.fillStyle = i % 2 === 0 ? "#E6A662" : "#F5C2C8";
      ctx.beginPath(); ctx.ellipse(mx, my, 8, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
  }

  // Lv.14 — Tủ kính mái nhà gỗ phủ tuyết trắng mùa đông
  function _case14SnowChaletCase(ctx, cat, t) {
    cat.roundRect(ctx, -49, -6, 98, 9, 4);
    ctx.fillStyle = "#D4B69C"; ctx.fill();
    ctx.strokeStyle = "#5C483C"; ctx.lineWidth = 1.6; ctx.stroke();

    // Timber-frame chalet case
    ctx.fillStyle = "rgba(246, 251, 255, 0.76)";
    ctx.strokeStyle = "#8C7260"; ctx.lineWidth = 1.6;
    ctx.fillRect(-43, -40, 86, 34); ctx.strokeRect(-43, -40, 86, 34);

    // Pitched snowy chalet roof with scalloped snowdrifts
    ctx.fillStyle = "#FFFFFF"; ctx.strokeStyle = "#9BB2C8"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-50, -38); ctx.lineTo(0, -56); ctx.lineTo(50, -38);
    ctx.quadraticCurveTo(34, -33, 20, -38); ctx.quadraticCurveTo(0, -33, -20, -38);
    ctx.quadraticCurveTo(-34, -33, -50, -38);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Shelf + gingerbread cookies & yule log
    ctx.strokeStyle = "rgba(140, 114, 96, 0.5)"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-41, -22); ctx.lineTo(41, -22); ctx.stroke();
    ctx.strokeStyle = "#5C483C"; ctx.lineWidth = 1;
    // Gingerbread men
    [-22, 0].forEach((gx) => {
      ctx.fillStyle = "#C98D59";
      ctx.beginPath(); ctx.arc(gx, -32, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillRect(gx - 3.5, -28, 7, 5); ctx.strokeRect(gx - 3.5, -28, 7, 5);
    });
    // Snow cupcake
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(22, -29, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Chocolate Yule Log on lower shelf
    ctx.fillStyle = "#8C6046"; cat.roundRect(ctx, -28, -16, 26, 9, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFFFF"; ctx.fillRect(-25, -16, 20, 3);
    ctx.fillStyle = "#F5C4CE"; ctx.beginPath(); ctx.ellipse(20, -11, 9, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Lv.15 — Tủ nhà kính khung sắt xanh lá mái chóp có dây leo
  function _case15HerbTerrarium(ctx, cat, t) {
    cat.roundRect(ctx, -49, -6, 98, 9, 4);
    ctx.fillStyle = "#D4C2A6"; ctx.fill();
    ctx.strokeStyle = "#5A6A54"; ctx.lineWidth = 1.6; ctx.stroke();

    // Botanical glasshouse peaked case
    ctx.beginPath();
    ctx.moveTo(-44, -6); ctx.lineTo(-44, -36); ctx.lineTo(-22, -52);
    ctx.lineTo(22, -52); ctx.lineTo(44, -36); ctx.lineTo(44, -6); ctx.closePath();
    ctx.fillStyle = "rgba(244, 252, 244, 0.72)"; ctx.fill();
    ctx.strokeStyle = "#7D9E78"; ctx.lineWidth = 1.8; ctx.stroke();

    // Conservatory metal mullions
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-22, -52); ctx.lineTo(-22, -6);
    ctx.moveTo(22, -52); ctx.lineTo(22, -6);
    ctx.moveTo(-43, -25); ctx.lineTo(43, -25);
    ctx.stroke();

    // Treats: Herb scones, chamomile cookies & matcha tarts
    ctx.strokeStyle = "#5A6A54"; ctx.lineWidth = 1.05;
    [-31, 0, 31].forEach((tx, i) => {
      ctx.fillStyle = i === 1 ? "#FCE9A8" : "#C7E0BC";
      ctx.beginPath(); ctx.ellipse(tx, -31, 7.5, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = i === 1 ? "#E9C794" : "#FFFDF8";
      ctx.beginPath(); ctx.ellipse(tx, -12, 8.5, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });

    // Cute creeping ivy leaf sprig along top ridge
    ctx.fillStyle = "#8CB685";
    [[-16, -52], [-4, -54], [8, -52], [20, -50]].forEach(([lx, ly]) => {
      ctx.beginPath(); ctx.ellipse(lx, ly, 4.5, 2.4, -0.3, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.16 — Tủ gốm ốp gạch xanh-vàng Địa Trung Hải trưng bày Tart chanh
  function _case16LemonTileCase(ctx, cat, t) {
    // Tiled blue-and-yellow Mediterranean base
    cat.roundRect(ctx, -49, -12, 98, 15, 4);
    ctx.fillStyle = "#FFFDF8"; ctx.fill();
    ctx.strokeStyle = "#6A5A48"; ctx.lineWidth = 1.6; ctx.stroke();
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#9CC6E4" : "#FCE286";
      ctx.fillRect(-46 + i * 11.5, -10, 10, 11);
    }
    cat.roundRect(ctx, -49, -12, 98, 15, 4); ctx.stroke();

    // Open-air sunlit glass dome
    ctx.beginPath();
    ctx.moveTo(-44, -12); ctx.lineTo(-38, -46); ctx.lineTo(38, -46); ctx.lineTo(44, -12); ctx.closePath();
    ctx.fillStyle = "rgba(255, 253, 244, 0.68)"; ctx.fill();
    ctx.strokeStyle = "#86A8C4"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-40, -28); ctx.lineTo(40, -28); ctx.stroke();

    // Zesty lemon tarts & meringue pies
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.05;
    [-22, 0, 22].forEach((lx) => {
      ctx.fillStyle = "#E6BA7C"; ctx.fillRect(lx - 8, -34, 16, 5); ctx.strokeRect(lx - 8, -34, 16, 5);
      ctx.fillStyle = "#FCE374"; ctx.beginPath(); ctx.ellipse(lx, -34, 8, 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    [-20, 4, 26].forEach((lx) => {
      ctx.fillStyle = "#FFF9DE"; ctx.beginPath(); ctx.ellipse(lx, -18, 9, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE374"; ctx.beginPath(); ctx.arc(lx, -21, 3, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.17 — Kệ gỗ rừng phủ rêu xanh có mái kính đom đóm phát sáng dịu
  function _case17FireflyMossLog(ctx, cat, t) {
    // Mossy woodland log pedestal
    cat.roundRect(ctx, -50, -8, 100, 11, 5.5);
    ctx.fillStyle = "#9C846E"; ctx.fill();
    ctx.strokeStyle = "#4F4035"; ctx.lineWidth = 1.6; ctx.stroke();
    // Soft green moss tufts draping over log
    ctx.fillStyle = "#8BB08A";
    [[-36, -8], [-12, -8], [16, -8], [36, -8]].forEach(([mx, my]) => {
      ctx.beginPath(); ctx.arc(mx, my, 5.5, 0, Math.PI); ctx.fill();
    });

    // Arched woodland glass enclosure
    ctx.beginPath();
    ctx.arc(0, -14, 42, Math.PI, 0); ctx.lineTo(42, -8); ctx.lineTo(-42, -8); ctx.closePath();
    ctx.fillStyle = "rgba(244, 250, 240, 0.68)"; ctx.fill();
    ctx.strokeStyle = "#7D987E"; ctx.lineWidth = 1.7; ctx.stroke();

    // Inner shelf + Melonpan & forest mushroom cakes
    ctx.strokeStyle = "rgba(125, 152, 126, 0.55)"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-38, -26); ctx.lineTo(38, -26); ctx.stroke();
    ctx.strokeStyle = "#4F4035"; ctx.lineWidth = 1.05;
    [-16, 16].forEach((mx) => {
      ctx.fillStyle = "#F4D692"; ctx.beginPath(); ctx.arc(mx, -27, 8, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    [-22, 0, 22].forEach((mx, i) => {
      ctx.fillStyle = i === 1 ? "#E8A6B4" : "#BBD6B0";
      ctx.beginPath(); ctx.arc(mx, -13, 7, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    });

    // 2 tiny drifting firefly dots inside the top dome!
    const g = 0.5 + 0.5 * Math.sin(t * 2.8);
    ctx.fillStyle = `rgba(252, 234, 140, ${0.9 * g})`;
    ctx.beginPath(); ctx.arc(-8 + Math.sin(t * 1.5) * 4, -44, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(10 + Math.cos(t * 1.3) * 4, -41, 2.2, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.18 — Xe đẩy kẹo hội chợ mái rạp xiếc hồng-vàng có bánh xe nhỏ
  function _case18CarnivalWagon(ctx, cat, t) {
    // Carnival striped cart body
    cat.roundRect(ctx, -45, -14, 90, 14, 4);
    ctx.fillStyle = "#FCE9B4"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#F4BDD4"; ctx.fillRect(-44, -10, 88, 5);

    // Cute mini wooden spoked wheels at bottom corners
    [-34, 34].forEach((wx) => {
      ctx.fillStyle = "#E8C38E"; ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(wx, 1, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(wx, 1, 2.2, 0, Math.PI * 2); ctx.fill();
    });

    // Glass case + treats (crepes, lollipops, candy apples)
    ctx.fillStyle = "rgba(255, 250, 253, 0.72)";
    ctx.strokeStyle = "#C996AC"; ctx.lineWidth = 1.5;
    ctx.fillRect(-40, -42, 80, 28); ctx.strokeRect(-40, -42, 80, 28);
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1;
    // Crepes & candy swirls
    ctx.fillStyle = "#F5B8CC"; ctx.beginPath(); ctx.moveTo(-28, -28); ctx.lineTo(-16, -28); ctx.lineTo(-22, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#C2E2F5"; ctx.beginPath(); ctx.arc(0, -28, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE38A"; ctx.beginPath(); ctx.arc(22, -26, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Circus striped peaked canopy on top!
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#F4B4CC" : "#FFFDF8";
      ctx.beginPath();
      ctx.moveTo(0, -56); ctx.lineTo(-45 + i * 15, -42); ctx.lineTo(-45 + (i + 1) * 15, -42);
      ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = "#8C6474"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-45, -42); ctx.lineTo(0, -56); ctx.lineTo(45, -42); ctx.closePath(); ctx.stroke();
    ctx.fillStyle = "#F6D473"; cat.drawStar(ctx, 0, -58, 4);
  }

  // Lv.19 — Tủ kính vòm thiên văn viền bạc xanh lam & bánh hành tinh
  function _case19AstroDomeCase(ctx, cat, t) {
    cat.roundRect(ctx, -49, -7, 98, 10, 5);
    ctx.fillStyle = "#A9B6DB"; ctx.fill();
    ctx.strokeStyle = "#4A5270"; ctx.lineWidth = 1.6; ctx.stroke();

    // Observatory circular dome glass with metallic longitude ribs
    ctx.beginPath();
    ctx.arc(0, -7, 43, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = "rgba(235, 240, 255, 0.72)"; ctx.fill();
    ctx.strokeStyle = "#7D8AB8"; ctx.lineWidth = 1.8; ctx.stroke();

    // Curved rib lines
    ctx.strokeStyle = "rgba(125, 138, 184, 0.35)"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(0, -7, 18, 43, 0, Math.PI, 0); ctx.stroke();

    // Floating glass shelf
    ctx.strokeStyle = "#8C98C4"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-38, -24); ctx.lineTo(38, -24); ctx.stroke();

    // Planet macarons & ringed Saturn cake!
    ctx.strokeStyle = "#4A5270"; ctx.lineWidth = 1.05;
    // Center Saturn pastry on top
    ctx.fillStyle = "#D4C2F0"; ctx.beginPath(); ctx.arc(0, -34, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#F5CF6B"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(0, -34, 13, 3.2, -0.25, 0, Math.PI * 2); ctx.stroke();

    // Lower galaxy pastries
    ctx.strokeStyle = "#4A5270"; ctx.lineWidth = 1.05;
    [[-24, "#B5E2E8"], [0, "#F6D9E8"], [24, "#C7C2EE"]].forEach(([px, c]) => {
      ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(px, -13, 8.5, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    // Tiny star orbit finial
    ctx.fillStyle = "#F7DC84"; cat.drawStar(ctx, 0, -53, 4.5);
  }

  // Lv.20 — Tủ trưng bày Hoàng Gia khung vàng kim gắn vương miện & bệ nhung hồng
  function _case20RoyalVelvetCase(ctx, cat, t) {
    // Plush velvet rose-gold base with gold trim
    cat.roundRect(ctx, -50, -9, 100, 12, 5);
    ctx.fillStyle = "#E6A8B8"; ctx.fill();
    ctx.strokeStyle = "#B88C3D"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#F7DA8C"; ctx.fillRect(-46, -5, 92, 2.5);

    // Ornate golden-framed glass vitrine
    ctx.beginPath();
    ctx.moveTo(-44, -9); ctx.lineTo(-42, -46); ctx.quadraticCurveTo(0, -54, 42, -46); ctx.lineTo(44, -9); ctx.closePath();
    ctx.fillStyle = "rgba(255, 252, 240, 0.74)"; ctx.fill();
    ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 2; ctx.stroke();

    // Center royal 2-tier crown cake on pedestal!
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.1;
    ctx.fillStyle = "#FFF7E4"; cat.roundRect(ctx, -14, -22, 28, 12, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5C2D1"; ctx.fillRect(-13, -17, 26, 3);
    ctx.fillStyle = "#FFFDF9"; cat.roundRect(ctx, -9, -31, 18, 9, 2.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5CF6B";
    ctx.beginPath(); ctx.moveTo(-5, -31); ctx.lineTo(-6, -37); ctx.lineTo(0, -39); ctx.lineTo(6, -37); ctx.lineTo(5, -31); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Flanking gilded macaron towers
    [-29, 29].forEach((tx) => {
      ctx.fillStyle = "#F5C4D2"; ctx.beginPath(); ctx.ellipse(tx, -14, 7.5, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE49A"; ctx.beginPath(); ctx.ellipse(tx, -20, 6.5, 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.ellipse(tx, -25, 5.5, 2.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });

    // Golden crown crest perched on top center of vitrine
    ctx.fillStyle = "#F5CF6B"; ctx.strokeStyle = "#9C732C"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-9, -49); ctx.lineTo(-11, -57); ctx.lineTo(-4, -53);
    ctx.lineTo(0, -60); ctx.lineTo(4, -53); ctx.lineTo(11, -57); ctx.lineTo(9, -49);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }


  /* --------------------------------------------------------------------------
     10 TỦ BÁNH ĐỘC BẢN SÁNG TẠO CHO LV.21 → LV.30 (KHÔNG RẬP KHUÔN)
     -------------------------------------------------------------------------- */

  // Lv.21 — Xe đẩy bánh 2 tầng toa tàu tốc hành viền đồng thau có bánh xe & tay đẩy
  function _case21TrainTrolley(ctx, cat, t) {
    // Brass spoked wheels
    [-33, 33].forEach((wx) => {
      ctx.fillStyle = "#E8C372"; ctx.strokeStyle = "#6A4C32"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(wx, 0.5, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8"; ctx.beginPath(); ctx.arc(wx, 0.5, 2.2, 0, Math.PI * 2); ctx.fill();
    });

    // Lower mahogany & brass serving tray
    cat.roundRect(ctx, -46, -11, 92, 8, 3.5);
    ctx.fillStyle = "#C99672"; ctx.fill();
    ctx.strokeStyle = "#5E3F2C"; ctx.lineWidth = 1.6; ctx.stroke();

    // Brass corner pillars + curved push handle on left
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-40, -11); ctx.lineTo(-40, -44);
    ctx.moveTo(40, -11); ctx.lineTo(40, -44);
    ctx.moveTo(-40, -40); ctx.quadraticCurveTo(-51, -40, -51, -30);
    ctx.stroke();

    // Glass dome hood over upper deck
    ctx.beginPath();
    ctx.moveTo(-40, -29); ctx.lineTo(-37, -48); ctx.quadraticCurveTo(0, -55, 37, -48); ctx.lineTo(40, -29);
    ctx.closePath();
    ctx.fillStyle = "rgba(255, 251, 242, 0.72)"; ctx.fill();
    ctx.strokeStyle = "#B89048"; ctx.lineWidth = 1.5; ctx.stroke();

    // Upper tray deck
    cat.roundRect(ctx, -43, -31, 86, 5, 2.5);
    ctx.fillStyle = "#DFBA8C"; ctx.fill();
    ctx.strokeStyle = "#5E3F2C"; ctx.lineWidth = 1.4; ctx.stroke();

    // Treats: Japanese Fruit Sando triangles (upper) + butter brioche rolls (lower)
    ctx.strokeStyle = "#5E3F2C"; ctx.lineWidth = 1.05;
    [-22, 0, 22].forEach((sx) => {
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.moveTo(sx - 9, -31); ctx.lineTo(sx, -44); ctx.lineTo(sx + 9, -31); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E88296"; ctx.beginPath(); ctx.arc(sx - 2, -35, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#95BC8E"; ctx.beginPath(); ctx.arc(sx + 2.5, -34, 2.2, 0, Math.PI * 2); ctx.fill();
    });
    [-22, 2, 24].forEach((bx) => {
      ctx.fillStyle = "#EBC384";
      ctx.beginPath(); ctx.ellipse(bx, -16, 9, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
  }

  // Lv.22 — Vỏ sò ngọc trai khổng lồ mở nắp màu pastel bày Thạch Sứa Đại Dương
  function _case22PearlClamShell(ctx, cat, t) {
    // Upper scalloped clam shell lid opened up behind treats!
    ctx.fillStyle = "#F5DCE6"; ctx.strokeStyle = "#6B7E8C"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, -14, 42, Math.PI * 1.06, Math.PI * 1.94);
    ctx.quadraticCurveTo(0, -6, -41, -18);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Delicate shell ridges radiating from hinge
    ctx.strokeStyle = "rgba(154, 174, 190, 0.45)"; ctx.lineWidth = 1.2;
    [-0.7, -0.35, 0, 0.35, 0.7].forEach((ang) => {
      ctx.beginPath();
      ctx.moveTo(0, -14);
      ctx.lineTo(Math.sin(ang) * 39, -14 - Math.cos(ang) * 39);
      ctx.stroke();
    });

    // Lower pearl-lined shell basin
    cat.roundRect(ctx, -47, -14, 94, 16, 8);
    ctx.fillStyle = "#FCEEF3"; ctx.fill();
    ctx.strokeStyle = "#6B7E8C"; ctx.lineWidth = 1.6; ctx.stroke();
    // Little pearl beads trimming the rim
    ctx.fillStyle = "#FFFDF9";
    [-34, -17, 0, 17, 34].forEach((px) => {
      ctx.beginPath(); ctx.arc(px, -6, 2.4, 0, Math.PI * 2); ctx.fill();
    });

    // Translucent ocean jellyfish parfaits & sea-pearl macarons nested inside shell!
    ctx.strokeStyle = "#5A6E7A"; ctx.lineWidth = 1.05;
    // Left & right aqua jelly cups
    [-24, 24].forEach((jx) => {
      ctx.fillStyle = "#B4E6EE";
      ctx.beginPath(); ctx.moveTo(jx - 7, -26); ctx.lineTo(jx + 7, -26); ctx.lineTo(jx + 5.5, -14); ctx.lineTo(jx - 5.5, -14); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F7C4D6";
      ctx.beginPath(); ctx.arc(jx, -27, 6.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
    // Center pearl-topped ocean mousse dome
    ctx.fillStyle = "#9EDCE4";
    ctx.beginPath(); ctx.arc(0, -14, 13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath(); ctx.arc(0, -29, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Gentle floating bubble above shell
    const bp = (t * 0.75) % 1;
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
    ctx.beginPath(); ctx.arc(-10 + Math.sin(t * 2) * 3, -36 - bp * 12, 2.2, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.23 — Tủ kính gỗ sồi thư viện kẹp thẻ mục lục bằng đồng, bày Bánh Sách Ngàn Lớp
  function _case23LibraryCatalogCase(ctx, cat, t) {
    // Oak library catalog base with 2 tiny brass card-label drawers!
    cat.roundRect(ctx, -49, -14, 98, 17, 3.5);
    ctx.fillStyle = "#C4A484"; ctx.fill();
    ctx.strokeStyle = "#5C4434"; ctx.lineWidth = 1.6; ctx.stroke();
    [-23, 23].forEach((dx) => {
      ctx.fillStyle = "#B59373";
      cat.roundRect(ctx, dx - 18, -11, 36, 11, 2); ctx.fill(); ctx.stroke();
      // Tiny brass catalog label frame
      ctx.fillStyle = "#F4CF70"; ctx.fillRect(dx - 6, -8, 12, 5);
      ctx.strokeStyle = "#6A4E32"; ctx.lineWidth = 0.9; ctx.strokeRect(dx - 6, -8, 12, 5);
      ctx.strokeStyle = "#5C4434"; ctx.lineWidth = 1.6;
    });

    // Arched oak glass vitrine above catalog drawers
    cat.roundRect(ctx, -45, -49, 90, 35, 5);
    ctx.fillStyle = "rgba(255, 250, 240, 0.72)"; ctx.fill();
    ctx.strokeStyle = "#7D624C"; ctx.lineWidth = 1.7; ctx.stroke();

    // Wooden shelf & tiny brass reading lamp accent
    ctx.strokeStyle = "#8C6F56"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-43, -31); ctx.lineTo(43, -31); ctx.stroke();

    // Open storybook Mille-Feuille pastries!
    ctx.strokeStyle = "#5C4434"; ctx.lineWidth = 1.05;
    [[-22, -37], [14, -37], [0, -20]].forEach(([bx, by]) => {
      ctx.fillStyle = "#E6BC82";
      ctx.beginPath();
      ctx.moveTo(bx - 12, by + 5); ctx.quadraticCurveTo(bx - 6, by + 2, bx, by + 5);
      ctx.quadraticCurveTo(bx + 6, by + 2, bx + 12, by + 5);
      ctx.lineTo(bx + 12, by - 3); ctx.quadraticCurveTo(bx + 6, by - 6, bx, by - 3);
      ctx.quadraticCurveTo(bx - 6, by - 6, bx - 12, by - 3);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8"; ctx.fillRect(bx - 10, by - 1, 20, 2.5);
      ctx.fillStyle = "#E68295"; ctx.beginPath(); ctx.arc(bx, by - 4.5, 2.2, 0, Math.PI * 2); ctx.fill();
    });
    // Stacked mini cookie books bottom left & right
    ctx.fillStyle = "#A9C4A0"; cat.roundRect(ctx, -38, -24, 15, 9, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E8B4BC"; cat.roundRect(ctx, 23, -24, 15, 9, 2); ctx.fill(); ctx.stroke();
  }

  // Lv.24 — Tủ kính mâm xoay đĩa than Lo-Fi có cần kim đồng gác nhẹ
  function _case24VinylTurntableCase(ctx, cat, t) {
    // Sleek mid-century walnut & coral turntable cabinet base
    cat.roundRect(ctx, -49, -15, 98, 18, 5);
    ctx.fillStyle = "#DF9C8E"; ctx.fill();
    ctx.strokeStyle = "#5C443D"; ctx.lineWidth = 1.6; ctx.stroke();
    // Little volume knobs & LED dot on front left
    ctx.fillStyle = "#FFFDF8";
    ctx.beginPath(); ctx.arc(-36, -6, 3.2, 0, Math.PI * 2); ctx.arc(-26, -6, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE28C"; ctx.beginPath(); ctx.arc(36, -6, 2.2, 0, Math.PI * 2); ctx.fill();

    // Clear dust-cover acrylic lid tilted/arched cleanly over platter
    cat.roundRect(ctx, -45, -48, 90, 33, 6);
    ctx.fillStyle = "rgba(255, 248, 244, 0.66)"; ctx.fill();
    ctx.strokeStyle = "#A8847B"; ctx.lineWidth = 1.5; ctx.stroke();

    // Spinning cocoa vinyl-record cake in center + mini pastel music cupcakes!
    const spin = Math.sin(t * 2.5) * 1.4;
    ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.1;
    // Center vinyl cake
    ctx.fillStyle = "#6F5144";
    ctx.beginPath(); ctx.ellipse(-4, -22, 19, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#876354";
    ctx.beginPath(); ctx.ellipse(-4, -27, 19, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5B8C8";
    ctx.beginPath(); ctx.ellipse(-4, -27, 6.5, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Tiny rotating sheen dot on vinyl
    ctx.fillStyle = "#FFFDF8";
    ctx.beginPath(); ctx.arc(-4 + Math.cos(t * 2.4) * 12, -27 + Math.sin(t * 2.4) * 4.5, 1.5, 0, Math.PI * 2); ctx.fill();

    // Brass tonearm resting gracefully from top right onto vinyl edge!
    ctx.fillStyle = "#DFC398"; ctx.strokeStyle = "#6A4E3C"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(31, -38, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#B89048"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(31, -38); ctx.lineTo(14, -29 + spin * 0.3); ctx.stroke();

    // Mini peach vinyl tart on far left
    ctx.strokeStyle = "#5C443D"; ctx.lineWidth = 1;
    ctx.fillStyle = "#FCE29C"; ctx.beginPath(); ctx.ellipse(-32, -20, 7.5, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Lv.25 — Hốc tủ đất nung vòm lỗ khóa Moorish khảm gạch mosaic ốc đảo
  function _case25OasisMosaicNiche(ctx, cat, t) {
    // Terracotta mosaic base
    cat.roundRect(ctx, -49, -11, 98, 14, 4);
    ctx.fillStyle = "#E2A685"; ctx.fill();
    ctx.strokeStyle = "#6A4838"; ctx.lineWidth = 1.6; ctx.stroke();
    // Pastel mosaic diamonds along base
    for (let i = -36; i <= 36; i += 18) {
      ctx.fillStyle = (i / 18) % 2 === 0 ? "#FCE4A2" : "#B4D6D4";
      ctx.beginPath(); ctx.moveTo(i, -9); ctx.lineTo(i + 5, -4.5); ctx.lineTo(i, 0); ctx.lineTo(i - 5, -4.5); ctx.closePath(); ctx.fill();
    }

    // Twin horseshoe Moorish arch glass frames
    const drawArchAlcove = (ax, treatFn) => {
      ctx.beginPath();
      ctx.arc(ax, -34, 19, Math.PI * 0.82, Math.PI * 0.18, false);
      ctx.lineTo(ax + 16, -11); ctx.lineTo(ax - 16, -11); ctx.closePath();
      ctx.fillStyle = "rgba(255, 249, 238, 0.76)"; ctx.fill();
      ctx.strokeStyle = "#C98D68"; ctx.lineWidth = 2; ctx.stroke();
      treatFn(ax);
    };

    drawArchAlcove(-22, (ax) => {
      // Golden pistachio Baklava diamonds
      ctx.strokeStyle = "#6A4838"; ctx.lineWidth = 1.05;
      ctx.fillStyle = "#EBC37A";
      ctx.beginPath(); ctx.moveTo(ax, -27); ctx.lineTo(ax + 12, -20); ctx.lineTo(ax + 12, -13); ctx.lineTo(ax, -11); ctx.lineTo(ax - 12, -13); ctx.lineTo(ax - 12, -20); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#94BD82";
      ctx.beginPath(); ctx.arc(ax - 3, -21, 2.2, 0, Math.PI * 2); ctx.arc(ax + 3, -21, 2.2, 0, Math.PI * 2); ctx.arc(ax, -24, 2.2, 0, Math.PI * 2); ctx.fill();
    });

    drawArchAlcove(22, (ax) => {
      // Date honey pastries & rose lokum cubes
      ctx.strokeStyle = "#6A4838"; ctx.lineWidth = 1.05;
      ctx.fillStyle = "#F5B8C6"; cat.roundRect(ctx, ax - 11, -22, 10, 10, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE6A2"; cat.roundRect(ctx, ax + 1, -24, 10, 12, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#B4D6A8"; ctx.beginPath(); ctx.arc(ax, -28, 3.2, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.26 — Kệ lò gốm men kem lốm đốm lót khăn vải lanh mộc, bày Canelé nướng gốm
  function _case26KilnLinenShelf(ctx, cat, t) {
    // Speckled stoneware slab base + draped natural linen cloth corner
    cat.roundRect(ctx, -49, -7, 98, 10, 4.5);
    ctx.fillStyle = "#DFC7B0"; ctx.fill();
    ctx.strokeStyle = "#6A4E3C"; ctx.lineWidth = 1.6; ctx.stroke();
    // Draped cream linen tab hanging slightly on left
    ctx.fillStyle = "#FFF9EE";
    ctx.beginPath(); ctx.moveTo(-36, -7); ctx.lineTo(-14, -7); ctx.lineTo(-17, 2); ctx.lineTo(-33, 2); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Sculpted plaster-arch ceramic bakery dome (open warm artisan look)
    ctx.beginPath();
    ctx.arc(0, -14, 42, Math.PI, 0); ctx.lineTo(42, -7); ctx.lineTo(-42, -7); ctx.closePath();
    ctx.fillStyle = "rgba(255, 250, 242, 0.72)"; ctx.fill();
    ctx.strokeStyle = "#C9967B"; ctx.lineWidth = 2; ctx.stroke();

    // Artisan stoneware middle shelf
    cat.roundRect(ctx, -37, -28, 74, 4, 2);
    ctx.fillStyle = "#E8D5C4"; ctx.fill(); ctx.stroke();

    // Upper shelf: Trio of caramelized fluted French Canelés!
    ctx.strokeStyle = "#5C3E2E"; ctx.lineWidth = 1.05;
    [-18, 0, 18].forEach((cx) => {
      ctx.fillStyle = "#A36B46";
      ctx.beginPath();
      ctx.moveTo(cx - 6.5, -28); ctx.lineTo(cx - 5, -41); ctx.quadraticCurveTo(cx, -44, cx + 5, -41); ctx.lineTo(cx + 6.5, -28);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF5DE"; ctx.beginPath(); ctx.ellipse(cx, -41, 4, 1.8, 0, 0, Math.PI * 2); ctx.fill();
    });

    // Lower shelf: Rustic sourdough boule & terracotta cake plate
    ctx.fillStyle = "#E2B682";
    ctx.beginPath(); ctx.arc(-16, -9, 13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#FFF8EC"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-22, -16); ctx.lineTo(-12, -14); ctx.stroke();

    ctx.strokeStyle = "#5C3E2E"; ctx.lineWidth = 1.05;
    ctx.fillStyle = "#D99C82"; cat.roundRect(ctx, 8, -11, 24, 3.5, 1.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFF7E8"; ctx.beginPath(); ctx.ellipse(20, -16, 9, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Lv.27 — Tủ lồng đồng thau vòm bầu dục có 2 bánh răng quay chậm, bày Su Kem Khinh Khí Cầu
  function _case27ClockworkBrassCage(ctx, cat, t) {
    // Slowly rotating brass clockwork gears behind the glass dome!
    const drawMiniGear = (gx, gy, r, dir) => {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(t * 0.55 * dir);
      ctx.fillStyle = "#F2D180"; ctx.strokeStyle = "#9C7532"; ctx.lineWidth = 1.2;
      for (let i = 0; i < 6; i++) {
        ctx.save(); ctx.rotate((i * Math.PI) / 3);
        ctx.fillRect(-2, -r - 2.5, 4, r * 2 + 5);
        ctx.restore();
      }
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F6F8FC"; ctx.beginPath(); ctx.arc(0, 0, r * 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    };
    drawMiniGear(-36, -42, 7.5, 1);
    drawMiniGear(37, -38, 6.2, -1.2);

    // Riveted brass & sky-blue airship base
    cat.roundRect(ctx, -49, -9, 98, 12, 4.5);
    ctx.fillStyle = "#A7C7E3"; ctx.fill();
    ctx.strokeStyle = "#8C6526"; ctx.lineWidth = 1.7; ctx.stroke();
    ctx.fillStyle = "#F4CF70";
    [-38, -18, 0, 18, 38].forEach((rx) => {
      ctx.beginPath(); ctx.arc(rx, -3, 1.7, 0, Math.PI * 2); ctx.fill();
    });

    // Oval brass-ribbed birdcage / airship glass canopy
    ctx.beginPath();
    ctx.arc(0, -9, 41, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = "rgba(246, 251, 255, 0.74)"; ctx.fill();
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = "rgba(201, 159, 79, 0.42)"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.ellipse(0, -9, 17, 41, 0, Math.PI, 0); ctx.stroke();

    // Cute Hot-Air Balloon Cream Puffs inside!
    const drawBalloonChoux = (bx, by, topCol) => {
      ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1;
      ctx.fillStyle = "#DFB384"; cat.roundRect(ctx, bx - 4, by - 5, 8, 5, 1.5); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx - 3, by - 5); ctx.lineTo(bx - 4, by - 10); ctx.moveTo(bx + 3, by - 5); ctx.lineTo(bx + 4, by - 10); ctx.stroke();
      ctx.fillStyle = "#F6D9A8"; ctx.beginPath(); ctx.arc(bx, by - 16, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = topCol; ctx.beginPath(); ctx.arc(bx, by - 16, 7.5, Math.PI * 1.1, Math.PI * 1.9); ctx.closePath(); ctx.fill(); ctx.stroke();
    };
    drawBalloonChoux(-20, -10, "#F5C2D1");
    drawBalloonChoux(0, -14 + Math.sin(t * 2.2) * 1.5, "#B7DCF5");
    drawBalloonChoux(20, -10, "#FCE38A");
  }

  // Lv.28 — Bộ 3 chuông kính pha lê tím phấn trên rương gỗ giả kim khắc sao
  function _case28AlchemyCrystalCloches(ctx, cat, t) {
    // Enchanted lilac-wood apothecary chest base
    cat.roundRect(ctx, -49, -11, 98, 14, 4.5);
    ctx.fillStyle = "#B8A2D6"; ctx.fill();
    ctx.strokeStyle = "#524268"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#FCE69E";
    cat.drawStar(ctx, -30, -4, 3.2); cat.drawStar(ctx, 0, -4, 4); cat.drawStar(ctx, 30, -4, 3.2);

    // 3 crystal bell-jar cloches (center taller!)
    const drawCrystalBell = (cx, h, r, treatFn) => {
      treatFn(cx, -11);
      ctx.beginPath();
      ctx.arc(cx, -11 - h + r, r, Math.PI, 0);
      ctx.lineTo(cx + r, -11); ctx.lineTo(cx - r, -11); ctx.closePath();
      ctx.fillStyle = "rgba(244, 236, 255, 0.56)"; ctx.fill();
      ctx.strokeStyle = "#9C84C4"; ctx.lineWidth = 1.5; ctx.stroke();
      // Crystal diamond finial on top
      ctx.fillStyle = "#E8D4FC";
      ctx.beginPath(); ctx.moveTo(cx, -11 - h - 6); ctx.lineTo(cx + 3.5, -11 - h - 2); ctx.lineTo(cx, -11 - h + 1); ctx.lineTo(cx - 3.5, -11 - h - 2); ctx.closePath();
      ctx.fill(); ctx.stroke();
    };

    drawCrystalBell(-30, 27, 13, (cx, by) => {
      ctx.strokeStyle = "#524268"; ctx.lineWidth = 1;
      ctx.fillStyle = "#F5BFD6"; ctx.beginPath(); ctx.arc(cx, by - 7, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#D4B186"; ctx.fillRect(cx - 2.5, by - 16, 5, 3);
    });
    drawCrystalBell(0, 38, 15, (cx, by) => {
      // Glowing color-shifting crystal potion cake!
      ctx.strokeStyle = "#524268"; ctx.lineWidth = 1.05;
      ctx.fillStyle = "#D8C2FA"; ctx.beginPath(); ctx.arc(cx, by - 10, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F6C2DA"; ctx.beginPath(); ctx.arc(cx, by - 10, 8.2, 0.2, Math.PI - 0.2); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FFF5B2"; cat.drawStar(ctx, cx, by - 11, 3.8 + Math.sin(t * 3) * 0.6);
    });
    drawCrystalBell(30, 27, 13, (cx, by) => {
      ctx.strokeStyle = "#524268"; ctx.lineWidth = 1;
      ctx.fillStyle = "#B6E2E8"; ctx.beginPath(); ctx.moveTo(cx - 6, by); ctx.lineTo(cx + 6, by); ctx.lineTo(cx, by - 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    });
  }

  // Lv.29 — Tủ hấp gỗ bách Hinoki ấm áp kèm xửng tre mở hé nghi ngút hơi nhẹ
  function _case29HinokiBambooSteamer(ctx, cat, t) {
    // Gentle rising onsen steamer mist!
    _drawSoftSteam(ctx, t, -22, -46, "#E2D5C4");
    _drawSoftSteam(ctx, t + 0.4, 20, -42, "#E2D5C4");

    // Warm Hinoki cypress wood base
    cat.roundRect(ctx, -49, -7, 98, 10, 4);
    ctx.fillStyle = "#D9BFA0"; ctx.fill();
    ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.6; ctx.stroke();

    // Left: Stacked woven bamboo steamer baskets (seiro) with steamed buns peeking!
    ctx.fillStyle = "#E8CE9E"; ctx.strokeStyle = "#7D5E42"; ctx.lineWidth = 1.5;
    cat.roundRect(ctx, -44, -22, 38, 15, 3); ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, -44, -36, 38, 14, 3); ctx.fill(); ctx.stroke();
    // Woven slat lines
    ctx.strokeStyle = "rgba(125, 94, 66, 0.35)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(-43, -15); ctx.lineTo(-7, -15); ctx.moveTo(-43, -29); ctx.lineTo(-7, -29); ctx.stroke();
    // Cute white steamed buns & tilted bamboo lid on top
    ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.05;
    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath(); ctx.arc(-32, -36, 6.5, Math.PI, 0); ctx.arc(-18, -36, 6.5, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(-25, -42); ctx.rotate(-0.14);
    cat.roundRect(ctx, -19, -5, 38, 5, 2.5); ctx.fillStyle = "#DFBC84"; ctx.fill(); ctx.stroke();
    ctx.restore();

    // Right: Hinoki glass wagashi showcase displaying red Camellia Wagashi on bamboo leaves!
    cat.roundRect(ctx, -1, -44, 46, 37, 4);
    ctx.fillStyle = "rgba(255, 251, 245, 0.72)"; ctx.fill();
    ctx.strokeStyle = "#8C6E54"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -25); ctx.lineTo(44, -25); ctx.stroke();

    // Red Camellia Wagashi blossoms!
    [[14, -31], [32, -31], [22, -13]].forEach(([wx, wy]) => {
      ctx.fillStyle = "#95BC8E";
      ctx.beginPath(); ctx.ellipse(wx, wy + 3, 9, 2.5, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#E88B98"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(wx, wy - 1, 5.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE38A"; ctx.beginPath(); ctx.arc(wx, wy - 1, 2.2, 0, Math.PI * 2); ctx.fill();
    });
  }

  // Lv.30 — Sân khấu Hộp Nhạc Pha Lê vàng hồng có khóa lên dây đồng & Bánh Thiên Nga
  function _case30MusicBoxStage(ctx, cat, t) {
    // Golden wind-up butterfly key gently pulsing on right side of music box!
    ctx.save();
    ctx.translate(49, -7);
    const kScale = 0.75 + 0.25 * Math.cos(t * 2.2);
    ctx.strokeStyle = "#B88832"; ctx.fillStyle = "#F6D473"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(4, 0); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(6, -3 * kScale, 4, 2.6 * kScale, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(6, 3 * kScale, 4, 2.6 * kScale, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Rose-gold gilded music box pedestal with comb teeth window!
    cat.roundRect(ctx, -48, -14, 96, 17, 6);
    ctx.fillStyle = "#F4D4E4"; ctx.fill();
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 2; ctx.stroke();
    // Little golden music-box cylinder comb window in center front
    cat.roundRect(ctx, -18, -10, 36, 9, 3);
    ctx.fillStyle = "#FFF8E4"; ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.1;
    for (let mx = -13; mx <= 13; mx += 4.3) {
      ctx.beginPath(); ctx.moveTo(mx, -9); ctx.lineTo(mx, -2); ctx.stroke();
    }

    // Crystal faceted rosette dome glass canopy
    ctx.beginPath();
    ctx.arc(0, -14, 42, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = "rgba(255, 250, 255, 0.72)"; ctx.fill();
    ctx.strokeStyle = "#D4AA56"; ctx.lineWidth = 1.9; ctx.stroke();

    // Center white-chocolate Swan Music Box Gateau rotating gently!
    const bob = Math.sin(t * 2.5) * 1.2;
    ctx.strokeStyle = "#5C4238"; ctx.lineWidth = 1.1;
    ctx.fillStyle = "#FFFDFB";
    ctx.beginPath(); ctx.ellipse(0, -20 + bob, 14, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Graceful swan neck
    ctx.strokeStyle = "#FFFDFB"; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(7, -21 + bob); ctx.bezierCurveTo(13, -32 + bob, 6, -38 + bob, 1, -33 + bob); ctx.stroke();
    ctx.strokeStyle = "#5C4238"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(7, -21 + bob); ctx.bezierCurveTo(13, -32 + bob, 6, -38 + bob, 1, -33 + bob); ctx.stroke();

    // Flanking pearl-rose & gold-leaf petit fours
    [[-26, "#F7C8DC"], [26, "#FCE49A"]].forEach(([px, col]) => {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.ellipse(px, -18, 7.5, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(px, -23, 2.5, 0, Math.PI * 2); ctx.fill();
    });

    // Golden musical star-clef finial perched on dome crown!
    ctx.fillStyle = "#F5CF6B";
    cat.drawStar(ctx, 0, -58, 5.2);
  }


  /* ==========================================================================
     PHẦN 1B: 10 TỦ TRƯNG BÀY BÁNH ĐỘC BẢN SÁNG TẠO CHO LV.31 → LV.40
     ========================================================================== */

  function _case31PostParcelCabinet(ctx, cat, t) {
    cat.roundRect(ctx, -48, -9, 96, 12, 4);
    ctx.fillStyle = "#DFC8AC"; ctx.fill(); ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.6; ctx.stroke();
    [-25, 25].forEach((dx) => {
      cat.roundRect(ctx, dx - 16, -6.5, 32, 7, 2);
      ctx.fillStyle = "#F3E6D4"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C99F4F"; ctx.beginPath(); ctx.arc(dx, -3, 1.8, 0, Math.PI * 2); ctx.fill();
    });
    cat.roundRect(ctx, -46, -46, 92, 37, 5);
    ctx.fillStyle = "rgba(252, 249, 242, 0.8)"; ctx.fill(); ctx.strokeStyle = "#7B9DB8"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.strokeStyle = "#9EC0D6"; ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-16, -45); ctx.lineTo(-16, -10);
    ctx.moveTo(16, -45); ctx.lineTo(16, -10);
    ctx.moveTo(-45, -27); ctx.lineTo(45, -27);
    ctx.stroke();
    [[-31, -34], [-31, -16]].forEach(([ex, ey]) => {
      ctx.fillStyle = "#F4D4A2"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.1;
      cat.roundRect(ctx, ex - 10, ey - 6, 20, 12, 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(ex - 9.5, ey - 5.5); ctx.lineTo(ex, ey + 0.5); ctx.lineTo(ex + 9.5, ey - 5.5); ctx.stroke();
      ctx.fillStyle = "#E67E8E"; ctx.beginPath(); ctx.arc(ex, ey + 0.5, 2.3, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#E8C69E"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.1;
    cat.roundRect(ctx, -10, -23, 20, 12, 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#E47E8C"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, -23); ctx.lineTo(0, -11); ctx.moveTo(-10, -17); ctx.lineTo(10, -17); ctx.stroke();
    ctx.fillStyle = "#FFF8EE"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.1;
    cat.roundRect(ctx, -9, -40, 18, 11, 2.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#9EC0D6"; ctx.fillRect(-6, -37, 12, 4);
    ctx.fillStyle = "#F6D4DC"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(31, -34, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E67E8E"; ctx.beginPath(); ctx.arc(31, -34, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F5D9A6"; cat.roundRect(ctx, 21, -21, 20, 9, 4); ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, -18, -54, 36, 9, 2.5);
    ctx.fillStyle = "#FFFDF7"; ctx.fill(); ctx.strokeStyle = "#E47E8C"; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = "#7D9AB8"; ctx.fillRect(-13, -51.5, 26, 4);
  }

  function _case32KnittedBasketDisplay(ctx, cat, t) {
    cat.roundRect(ctx, -48, -9, 96, 12, 5);
    ctx.fillStyle = "#D8B89A"; ctx.fill(); ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#E8B0A8"; ctx.strokeStyle = "#7D544E"; ctx.lineWidth = 1.1;
    for (let sx = -40; sx <= 40; sx += 16) {
      ctx.beginPath(); ctx.arc(sx, -8, 8, 0, Math.PI); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = "#EAD1AA"; ctx.strokeStyle = "#7D5E42"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-44, -26); ctx.lineTo(-4, -26); ctx.lineTo(-9, -9); ctx.lineTo(-39, -9); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(125, 94, 66, 0.35)"; ctx.lineWidth = 1;
    [-34, -24, -14].forEach((gx) => { ctx.beginPath(); ctx.moveTo(gx, -25); ctx.lineTo(gx - 3, -10); ctx.stroke(); });
    ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.15;
    ctx.fillStyle = "#D8BFE8"; ctx.beginPath(); ctx.arc(-30, -29, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F5C2C8"; ctx.beginPath(); ctx.arc(-16, -28, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#8C5E44"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.moveTo(-40, -45); ctx.lineTo(-22, -26); ctx.moveTo(-18, -45); ctx.lineTo(-36, -26); ctx.stroke();
    ctx.fillStyle = "#FCE49E"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(-40, -45, 2.8, 0, Math.PI * 2); ctx.arc(-18, -45, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(24, -10, 22, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = "rgba(255, 250, 245, 0.68)"; ctx.fill(); ctx.strokeStyle = "#9C7A64"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#E8ACA4"; ctx.beginPath(); ctx.arc(24, -34, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F6D9A4"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.05;
    ctx.beginPath(); ctx.arc(16, -17, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#5E4636";
    [[-1.8, -1.8], [1.8, -1.8], [-1.8, 1.8], [1.8, 1.8]].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(16 + dx, -17 + dy, 0.9, 0, Math.PI * 2); ctx.fill(); });
    ctx.fillStyle = "#B8CEB2"; ctx.strokeStyle = "#5E4636";
    ctx.beginPath(); ctx.arc(32, -17, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  function _case33HerbariumGlassCase(ctx, cat, t) {
    cat.roundRect(ctx, -48, -8, 96, 11, 3.5);
    ctx.fillStyle = "#DFD5BD"; ctx.fill(); ctx.strokeStyle = "#6E604A"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-45, -8); ctx.lineTo(-45, -34); ctx.lineTo(-22, -50);
    ctx.lineTo(22, -50); ctx.lineTo(45, -34); ctx.lineTo(45, -8); ctx.closePath();
    ctx.fillStyle = "rgba(248, 253, 244, 0.72)"; ctx.fill(); ctx.strokeStyle = "#BFA064"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.strokeStyle = "#BFA064"; ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-44, -34); ctx.lineTo(44, -34);
    ctx.moveTo(-22, -50); ctx.lineTo(-22, -8);
    ctx.moveTo(22, -50); ctx.lineTo(22, -8);
    ctx.moveTo(-38, -22); ctx.lineTo(38, -22);
    ctx.stroke();
    [[-30, "#A9C4EC"], [0, "#F5B8C8"], [30, "#FCE38A"]].forEach(([tx, flCol]) => {
      ctx.fillStyle = "#E5B97E"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(tx - 10, -14); ctx.lineTo(tx + 10, -14); ctx.lineTo(tx + 8, -9); ctx.lineTo(tx - 8, -9); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255, 248, 214, 0.9)";
      ctx.beginPath(); ctx.ellipse(tx, -14.5, 9.5, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = flCol; ctx.beginPath(); ctx.arc(tx, -15, 2.8, 0, Math.PI * 2); ctx.fill();
    });
    [[-12, "#D8C4F2"], [12, "#B8CEAC"]].forEach(([bx, col]) => {
      ctx.fillStyle = col; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(bx - 3.5, -27, 4.5, 3.2, -0.3, 0, Math.PI * 2); ctx.ellipse(bx + 3.5, -27, 4.5, 3.2, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    const flap = 0.5 + 0.5 * Math.sin(t * 5);
    ctx.fillStyle = "#E5C4F2"; ctx.strokeStyle = "#7A6A84"; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.ellipse(-4 * flap, -53, 4.5 * flap, 3, -0.3, 0, Math.PI * 2); ctx.ellipse(4 * flap, -53, 4.5 * flap, 3, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  function _case34CinemaPopcornCart(ctx, cat, t) {
    cat.roundRect(ctx, -44, -14, 88, 12, 4);
    ctx.fillStyle = "#DF98A4"; ctx.fill(); ctx.strokeStyle = "#6E4A54"; ctx.lineWidth = 1.6; ctx.stroke();
    [-30, 30].forEach((wx) => {
      ctx.fillStyle = "#FFF8E4"; ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.arc(wx, -3, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C99F4F"; ctx.beginPath(); ctx.arc(wx, -3, 1.8, 0, Math.PI * 2); ctx.fill();
    });
    cat.roundRect(ctx, -41, -43, 82, 29, 3);
    ctx.fillStyle = "rgba(255, 250, 242, 0.8)"; ctx.fill(); ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.7; ctx.stroke();
    ctx.fillStyle = "#FCE9B4"; ctx.strokeStyle = "#8C6B42"; ctx.lineWidth = 0.95;
    [[-28, -19], [-20, -23], [-12, -19], [-24, -27], [-16, -26]].forEach(([px, py]) => {
      ctx.beginPath(); ctx.arc(px, py, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    [10, 28].forEach((cx) => {
      ctx.fillStyle = "#FFFDF8"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx - 7, -27); ctx.lineTo(cx + 7, -27); ctx.lineTo(cx + 5, -15); ctx.lineTo(cx - 5, -15); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E89AA4"; ctx.fillRect(cx - 4, -26, 2.5, 10); ctx.fillRect(cx + 1.5, -26, 2.5, 10);
      ctx.fillStyle = "#FCE9B4"; ctx.beginPath(); ctx.arc(cx, -30, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#DF98A4" : "#FFF8E6"; ctx.strokeStyle = "#8C5A64"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.rect(-45 + i * 15, -51, 15, 8); ctx.fill(); ctx.stroke();
    }
    for (let i = 0; i < 5; i++) {
      const lit = (Math.floor(t * 3) + i) % 2 === 0;
      ctx.fillStyle = lit ? "#FFF4B2" : "#F2CA74";
      ctx.beginPath(); ctx.arc(-36 + i * 18, -47, 2.2, 0, Math.PI * 2); ctx.fill();
    }
  }

  function _case35WashiOrigamiTier(ctx, cat, t) {
    cat.roundRect(ctx, -47, -48, 94, 48, 4);
    ctx.fillStyle = "#FAF5EB"; ctx.fill(); ctx.strokeStyle = "#7D624C"; ctx.lineWidth = 1.7; ctx.stroke();
    ctx.fillStyle = "rgba(149, 175, 203, 0.28)";
    ctx.beginPath(); ctx.moveTo(-46, -1); ctx.lineTo(-10, -24); ctx.lineTo(22, -8); ctx.lineTo(46, -20); ctx.lineTo(46, -1); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#9C785C"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.3;
    cat.roundRect(ctx, -45, -26, 52, 4.5, 1.5); ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, -4, -15, 49, 4.5, 1.5); ctx.fill(); ctx.stroke();
    ctx.fillRect(-5, -26, 3.5, 25);
    [[-30, "#F5BEC8"], [-12, "#FFFDF8"]].forEach(([wx, col]) => {
      ctx.fillStyle = "#DFC4A0"; ctx.fillRect(wx - 8, -28, 16, 2.5);
      ctx.fillStyle = col; ctx.strokeStyle = "#6E5448"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(wx - 7, -28); ctx.lineTo(wx, -39); ctx.lineTo(wx + 7, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(wx, -33); ctx.lineTo(wx + 6, -37); ctx.stroke();
    });
    [[8, "#A4C2DE"], [23, "#FCE5A2"], [36, "#F5BEC8"]].forEach(([ox, col]) => {
      ctx.fillStyle = col; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1;
      cat.roundRect(ctx, ox - 5.5, -24, 11, 9, 1.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(ox, -24, 2.6, Math.PI, 0); ctx.fill(); ctx.stroke();
    });
    ctx.strokeStyle = "#E47C84"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(34, -40, 4.2, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#F5CF6B"; ctx.beginPath(); ctx.arc(34, -40, 1.8, 0, Math.PI * 2); ctx.fill();
  }

  function _case36WindmillStroopHouse(ctx, cat, t) {
    cat.roundRect(ctx, -48, -8, 96, 11, 4);
    ctx.fillStyle = "#9BBCE0"; ctx.fill(); ctx.strokeStyle = "#526884"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#F7EFE2"; ctx.strokeStyle = "#6E5644"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-43, -8); ctx.lineTo(-37, -42); ctx.lineTo(-19, -42); ctx.lineTo(-13, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#88ACD6"; ctx.beginPath(); ctx.arc(-28, -42, 9.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(-28, -36); ctx.rotate(t * 0.85);
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.strokeStyle = "#7D5E44"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -17); ctx.stroke();
      ctx.fillStyle = "rgba(255, 250, 238, 0.88)"; ctx.strokeStyle = "#9C846E"; ctx.lineWidth = 0.8;
      ctx.fillRect(1, -15.5, 4.8, 11); ctx.strokeRect(1, -15.5, 4.8, 11);
    }
    ctx.fillStyle = "#F5CF6B"; ctx.beginPath(); ctx.arc(0, 0, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(-6, -8); ctx.lineTo(-6, -38); ctx.lineTo(4, -38); ctx.lineTo(4, -46);
    ctx.lineTo(36, -46); ctx.lineTo(36, -38); ctx.lineTo(46, -38); ctx.lineTo(46, -8); ctx.closePath();
    ctx.fillStyle = "rgba(252, 253, 255, 0.8)"; ctx.fill(); ctx.strokeStyle = "#7B9EC6"; ctx.lineWidth = 1.7; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-5, -24); ctx.lineTo(45, -24); ctx.stroke();
    [[8, -12], [30, -12]].forEach(([wx, wy]) => {
      ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1;
      [0, -4, -8].forEach((dy) => {
        ctx.fillStyle = "#E2B272"; ctx.beginPath(); ctx.ellipse(wx, wy + dy, 8.5, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
    });
    [[10, -31, "#9BBCE0"], [22, -31, "#FCE49E"], [34, -31, "#F5B8C8"]].forEach(([tx, ty, col]) => {
      ctx.fillStyle = col; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(tx, ty, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
  }

  function _case37PrismFacetCabinet(ctx, cat, t) {
    cat.roundRect(ctx, -48, -8, 96, 11, 4);
    ctx.fillStyle = "#EFE5DA"; ctx.fill(); ctx.strokeStyle = "#B88C46"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-46, -8); ctx.lineTo(-42, -36); ctx.lineTo(-22, -49);
    ctx.lineTo(22, -49); ctx.lineTo(42, -36); ctx.lineTo(46, -8); ctx.closePath();
    ctx.fillStyle = "rgba(255, 252, 255, 0.72)"; ctx.fill(); ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.save(); ctx.globalAlpha = 0.34;
    ctx.fillStyle = "#F5BED2"; ctx.beginPath(); ctx.moveTo(-42, -36); ctx.lineTo(-22, -49); ctx.lineTo(-14, -36); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#FCE6A2"; ctx.beginPath(); ctx.moveTo(-22, -49); ctx.lineTo(22, -49); ctx.lineTo(14, -36); ctx.lineTo(-14, -36); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#BCE3EC"; ctx.beginPath(); ctx.moveTo(22, -49); ctx.lineTo(42, -36); ctx.lineTo(14, -36); ctx.closePath(); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-42, -36); ctx.lineTo(42, -36);
    ctx.moveTo(-14, -36); ctx.lineTo(-16, -8);
    ctx.moveTo(14, -36); ctx.lineTo(16, -8);
    ctx.stroke();
    [[-30, "#F6BFD6", "#FCE6A6"], [0, "#D8C2F0", "#BCE3EC"], [30, "#FCE6A6", "#F5B8C8"]].forEach(([mx, c1, c2], idx) => {
      const g = ctx.createLinearGradient(mx - 10, -24, mx + 10, -10);
      g.addColorStop(0, c1); g.addColorStop(1, c2);
      ctx.fillStyle = g; ctx.strokeStyle = "#6E5246"; ctx.lineWidth = 1.1;
      const r = idx === 1 ? 11.5 : 9;
      ctx.beginPath(); ctx.arc(mx, -11, r, Math.PI, 0); ctx.lineTo(mx + r, -9); ctx.lineTo(mx - r, -9); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(mx - 2, -13, r * 0.48, Math.PI * 1.15, Math.PI * 1.65); ctx.stroke();
    });
    ctx.fillStyle = "#FFF7C2"; ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 3);
    cat.drawStar(ctx, 0, -54, 4.2); ctx.globalAlpha = 1;
  }

  function _case38AlpineFondueHearth(ctx, cat, t) {
    _drawSoftSteam(ctx, t, -20, -34, "#F2D5DC");
    cat.roundRect(ctx, -48, -8, 96, 11, 4);
    ctx.fillStyle = "#C9A586"; ctx.fill(); ctx.strokeStyle = "#5E4436"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-45, -8); ctx.lineTo(-45, -34); ctx.lineTo(0, -51); ctx.lineTo(45, -34); ctx.lineTo(45, -8); ctx.closePath();
    ctx.fillStyle = "rgba(255, 248, 246, 0.78)"; ctx.fill(); ctx.strokeStyle = "#8C6850"; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = "#FFF9FB"; ctx.strokeStyle = "#D4B6C0"; ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-48, -32); ctx.lineTo(0, -53); ctx.lineTo(48, -32);
    ctx.quadraticCurveTo(34, -27, 22, -35); ctx.quadraticCurveTo(10, -30, 0, -44);
    ctx.quadraticCurveTo(-10, -30, -22, -35); ctx.quadraticCurveTo(-34, -27, -48, -32);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E8A6B6"; ctx.strokeStyle = "#5E4436"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(-20, -19, 12, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8C5846"; ctx.beginPath(); ctx.ellipse(-20, -19, 12, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#6E5242"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-18, -20); ctx.lineTo(-10, -32); ctx.stroke();
    ctx.fillStyle = "#E6788A"; ctx.beginPath(); ctx.arc(-12, -29, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#8C6850"; ctx.lineWidth = 1.1;
    cat.roundRect(ctx, 6, -13, 32, 4.5, 2); ctx.fill(); ctx.stroke();
    [[14, -18, "#E6788A"], [24, -19, "#FFFDFB"], [33, -18, "#E6788A"], [20, -26, "#FCE5A2"]].forEach(([bx, by, col]) => {
      ctx.fillStyle = col; ctx.strokeStyle = "#5E4436"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(bx, by, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
  }

  function _case39CitrusTerraceCart(ctx, cat, t) {
    ctx.strokeStyle = "#EFEAE2"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-48, -36); ctx.quadraticCurveTo(-44, -44, -38, -42);
    ctx.lineTo(-38, -6); ctx.moveTo(38, -42); ctx.lineTo(38, -6); ctx.stroke();
    ctx.strokeStyle = "#C4B4A2"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(-38, -42); ctx.lineTo(-38, -6); ctx.moveTo(38, -42); ctx.lineTo(38, -6); ctx.stroke();
    [-30, 30].forEach((wx) => {
      ctx.fillStyle = "#FFFDF8"; ctx.strokeStyle = "#D4A86B"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(wx, -3, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4A45E"; ctx.beginPath(); ctx.arc(wx, -3, 2, 0, Math.PI * 2); ctx.fill();
    });
    [-12, -32].forEach((ty) => {
      cat.roundRect(ctx, -42, ty, 84, 5.5, 2.5);
      ctx.fillStyle = "#F4DEC0"; ctx.fill(); ctx.strokeStyle = "#9C7858"; ctx.lineWidth = 1.3; ctx.stroke();
    });
    ctx.fillStyle = "#F8CC8E"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(-14, -32); ctx.lineTo(-11, -46); ctx.lineTo(11, -46); ctx.lineTo(14, -32); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF8"; ctx.beginPath(); ctx.ellipse(0, -46, 11.5, 3.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#F49E58"; ctx.beginPath(); ctx.arc(0, -49, 4, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -32, 22, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = "rgba(255, 253, 248, 0.36)"; ctx.fill(); ctx.strokeStyle = "#D8B994"; ctx.lineWidth = 1.3; ctx.stroke();
    [-30, 30].forEach((ox) => {
      ctx.fillStyle = "#F49E58"; ctx.strokeStyle = "#8C5428"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(ox, -36.5, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8EB884"; ctx.beginPath(); ctx.ellipse(ox + 2, -41.5, 3.2, 1.5, -0.4, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = "#F8CE78"; ctx.strokeStyle = "#6E5238"; ctx.lineWidth = 1.05;
    cat.roundRect(ctx, -32, -24, 12, 12, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF8"; ctx.fillRect(-33, -26, 14, 3);
    ctx.fillStyle = "#F4A45E"; ctx.beginPath(); ctx.arc(0, -17, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFF6DC"; ctx.beginPath(); ctx.arc(0, -17, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F6D89E"; cat.roundRect(ctx, 18, -21, 16, 9, 3); ctx.fill(); ctx.stroke();
  }

  function _case40CloudPalacePedestal(ctx, cat, t) {
    const floatY = Math.sin(t * 2.1) * 1.6;
    ctx.fillStyle = "#FFF9FD"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.6;
    [-34, -18, 0, 18, 34].forEach((cx, i) => {
      ctx.beginPath(); ctx.arc(cx, -5 - (i === 2 ? 2 : 0), i === 2 ? 12 : 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#FFF9FD"; cat.roundRect(ctx, -38, -11, 76, 11, 5); ctx.fill();
    ["#F7C4D8", "#FCE2A8", "#BCE2F7"].forEach((col, i) => {
      ctx.strokeStyle = col; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(0, -10, 44 - i * 3, Math.PI * 1.04, Math.PI * 1.96); ctx.stroke();
    });
    ctx.save(); ctx.translate(0, floatY);
    ctx.fillStyle = "#FFFBF0"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(0, -18, 22, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    [[-21, 13.5, "#FCE3EE"], [-27, 11.5, "#FFF6DE"], [-33, 9.5, "#E2F2FC"]].forEach(([sy, rx, col]) => {
      ctx.fillStyle = col; ctx.strokeStyle = "#7D6258"; ctx.lineWidth = 1.05;
      ctx.beginPath(); ctx.ellipse(0, sy, rx, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#F6D473"; cat.drawStar(ctx, 0, -40, 4.4);
    ctx.restore();
    [[-30, -22, "#F6C8DE", 1], [30, -22, "#BCE4F4", -1]].forEach(([sx, sy, col, dir]) => {
      const bob = Math.sin(t * 2.4 + dir) * 1.4;
      ctx.fillStyle = "#FFFDFB"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(sx, sy + bob, 11, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = col; ctx.strokeStyle = "#6E524A"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(sx, sy - 4 + bob, 7, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#F6D473"; ctx.globalAlpha = 0.72 + 0.28 * Math.sin(t * 3.2);
    cat.drawStar(ctx, 0, -56, 5.2); ctx.globalAlpha = 1;
  }

  /* ==========================================================================
     PHẦN 2: 39 MÁY / TRẠM PHA CHẾ ĐỘC BẢN (Lv.2 → Lv.40)
     (Tọa độ gốc: x=0 giữa máy, y=0 mặt quầy, rộng khoảng -23..+22, cao ~-52..0)
     ========================================================================== */

  // Lv.2 — Bộ pha Matcha thủ công (ấm gốm xanh + bát Chawan + chổi Chasen)
  function _mach02MatchaStation(ctx, cat, t) {
    _drawSoftSteam(ctx, t, -6, -42, "#C8D6C3");
    // Wooden tea tray
    cat.roundRect(ctx, -23, -5, 46, 5, 2.5);
    ctx.fillStyle = "#D4B690"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.5; ctx.stroke();

    // Ceramic hot-water kettle on left
    ctx.fillStyle = "#B8D6B0";
    cat.roundRect(ctx, -20, -34, 24, 29, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8C6F56";
    cat.roundRect(ctx, -16, -39, 16, 5, 2.5); ctx.fill(); ctx.stroke();
    // Kettle spout
    ctx.beginPath(); ctx.moveTo(4, -22); ctx.quadraticCurveTo(11, -24, 11, -30); ctx.stroke();

    // Matcha whisking bowl (Chawan) & bamboo whisk (Chasen) on right
    ctx.fillStyle = "#E8F0E2";
    ctx.beginPath(); ctx.arc(12, -14, 9.5, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8EBA86";
    ctx.beginPath(); ctx.ellipse(12, -14, 9.5, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Bamboo whisk handle peeking out
    ctx.strokeStyle = "#B89566"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(15, -15); ctx.lineTo(20, -28); ctx.stroke();
  }

  // Lv.3 — Máy xay sinh tố dâu hồng pastel (thấy lớp kem dâu bên trong)
  function _mach03BerryBlender(ctx, cat, t) {
    // Pink retro blender motor base
    cat.roundRect(ctx, -17, -18, 34, 18, 6);
    ctx.fillStyle = "#F4BAC8"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();
    // Control dial
    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath(); ctx.arc(0, -9, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Clear glass pitcher filled with swirled strawberry milk!
    ctx.beginPath();
    ctx.moveTo(-12, -18); ctx.lineTo(-15, -47); ctx.lineTo(15, -47); ctx.lineTo(12, -18); ctx.closePath();
    ctx.fillStyle = "rgba(255, 246, 248, 0.85)"; ctx.fill(); ctx.stroke();
    // Pink smoothie fill with gentle wave
    const wv = Math.sin(t * 4) * 1.5;
    ctx.fillStyle = "#F6B8C8";
    ctx.beginPath();
    ctx.moveTo(-13.5, -36 + wv); ctx.quadraticCurveTo(0, -39 - wv, 13.5, -36 + wv);
    ctx.lineTo(11.5, -19); ctx.lineTo(-11.5, -19); ctx.closePath(); ctx.fill();
    // Lid & handle
    cat.roundRect(ctx, -16, -51, 32, 5, 2.5);
    ctx.fillStyle = "#E899AA"; ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(15, -33, 6, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
  }

  // Lv.4 — Bình ủ cà phê & mật ong đồng thau dáng chum ấm áp
  function _mach04HoneyUrn(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -49, "#DFC28C");
    // Pedestal base
    cat.roundRect(ctx, -19, -8, 38, 8, 3);
    ctx.fillStyle = "#D4A862"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();
    // Rounded golden honey urn body
    ctx.fillStyle = "#F6D98E";
    cat.roundRect(ctx, -16, -42, 32, 34, 11); ctx.fill(); ctx.stroke();
    // Hexagonal brass gauge badge
    ctx.fillStyle = "#FFFDF6";
    ctx.beginPath(); ctx.arc(0, -29, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -29); ctx.lineTo(3, -32); ctx.stroke();
    // Dome lid & honey-dipper knob
    ctx.fillStyle = "#DFB35C";
    ctx.beginPath(); ctx.arc(0, -42, 13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -56, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Spigot tap + mini cup
    ctx.fillStyle = "#8C6538"; ctx.fillRect(-3, -18, 6, 4);
    cat.roundRect(ctx, -6, -13, 12, 7, 2);
    ctx.fillStyle = "#FFFDF8"; ctx.fill(); ctx.stroke();
  }

  // Lv.5 — Máy đánh bọt sữa & soda mây bo tròn xanh pastel
  function _mach05CloudFrother(ctx, cat, t) {
    _drawFizzyBubbles(ctx, t, 0, -48, "#DCECF8");
    cat.roundRect(ctx, -20, -44, 40, 44, 14);
    ctx.fillStyle = "#C7E0F4"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();
    // Fluffy white cloud crown on top of machine
    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath();
    ctx.arc(-9, -45, 7, 0, Math.PI * 2); ctx.arc(0, -48, 8.5, 0, Math.PI * 2); ctx.arc(9, -45, 7, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Recessed dispense window + blue cup
    cat.roundRect(ctx, -13, -24, 26, 19, 6);
    ctx.fillStyle = "#F5FAFE"; ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, -6, -14, 12, 9, 2.5);
    ctx.fillStyle = "#FCE8B4"; ctx.fill(); ctx.stroke();
    // Cute pastel button dots
    ctx.fillStyle = "#F5C2D1"; ctx.beginPath(); ctx.arc(-7, -33, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FCE496"; ctx.beginPath(); ctx.arc(0, -33, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#A9CCA3"; ctx.beginPath(); ctx.arc(7, -33, 2.5, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.6 — Ấm trà sứ anh đào trên bếp gốm tròn Nhật Bản
  function _mach06SakuraKettle(ctx, cat, t) {
    _drawSoftSteam(ctx, t, -2, -44, "#E6C7D0");
    // Ceramic induction warmer base
    cat.roundRect(ctx, -20, -9, 40, 9, 4);
    ctx.fillStyle = "#E8D5C8"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();
    // Chubby sakura teapot body
    ctx.fillStyle = "#FBE2EA";
    ctx.beginPath(); ctx.ellipse(0, -23, 17, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Curved spout & arched bamboo handle
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-16, -22); ctx.quadraticCurveTo(-24, -25, -22, -33); ctx.stroke();
    ctx.strokeStyle = "#A9825A"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, -34, 13, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    // Lid + painted sakura flower
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.5;
    ctx.fillStyle = "#F3B6C6";
    ctx.beginPath(); ctx.ellipse(0, -36, 9, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E88B9E";
    ctx.beginPath(); ctx.arc(0, -23, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#FFF5C4"; ctx.beginPath(); ctx.arc(0, -23, 1.6, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.7 — Trạm pha Pour-Over Pháp dáng đồng hồ cát tím oải hương
  function _mach07LavenderPourOver(ctx, cat, t) {
    // Wooden pour-over arch stand
    ctx.fillStyle = "#DFC7AD"; ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6;
    cat.roundRect(ctx, -20, -5, 40, 5, 2.5); ctx.fill(); ctx.stroke();
    ctx.fillRect(-16, -46, 4.5, 41); ctx.strokeRect(-16, -46, 4.5, 41);
    ctx.fillRect(-16, -46, 32, 4.5); ctx.strokeRect(-16, -46, 32, 4.5);

    // Upper ceramic lilac V60 dripper cone
    ctx.fillStyle = "#D8C6EC";
    ctx.beginPath(); ctx.moveTo(-8, -42); ctx.lineTo(14, -42); ctx.lineTo(6, -29); ctx.lineTo(0, -29); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Animated amber coffee drop falling!
    const dp = (t * 1.6) % 1;
    ctx.fillStyle = "#B68252";
    ctx.beginPath(); ctx.arc(3, -28 + dp * 12, 1.8, 0, Math.PI * 2); ctx.fill();

    // Lower glass carafe filled with warm coffee
    ctx.fillStyle = "rgba(255, 253, 249, 0.85)";
    ctx.beginPath(); ctx.moveTo(-4, -22); ctx.lineTo(10, -22); ctx.lineTo(14, -5); ctx.lineTo(-8, -5); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#9C6E4B";
    ctx.beginPath(); ctx.moveTo(-6, -13); ctx.lineTo(12, -13); ctx.lineTo(13.5, -5.5); ctx.lineTo(-7.5, -5.5); ctx.closePath(); ctx.fill();
  }

  // Lv.8 — Bình ủ trà đào cam sả thủy tinh cỡ lớn có vòi rót
  function _mach08PeachDispenser(ctx, cat, t) {
    // Warm wooden stand
    cat.roundRect(ctx, -18, -11, 36, 11, 4);
    ctx.fillStyle = "#DFBA98"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();

    // Large glass fruit-tea barrel jar
    cat.roundRect(ctx, -16, -45, 32, 34, 9);
    const tg = ctx.createLinearGradient(0, -45, 0, -11);
    tg.addColorStop(0, "#FDE8BF"); tg.addColorStop(1, "#F2A885");
    ctx.fillStyle = tg; ctx.fill(); ctx.stroke();

    // Floating peach & citrus slices inside glass
    ctx.fillStyle = "#FCE38A";
    ctx.beginPath(); ctx.arc(-5, -24, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#E88B72";
    ctx.beginPath(); ctx.arc(6, -32, 4.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#95BC8E";
    ctx.beginPath(); ctx.ellipse(0, -37, 5, 2.2, -0.3, 0, Math.PI * 2); ctx.fill();

    // Cork lid + front spigot tap
    cat.roundRect(ctx, -13, -50, 26, 5.5, 2.5);
    ctx.fillStyle = "#C99E72"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7D6252"; ctx.fillRect(-3, -16, 6, 4.5);
  }

  // Lv.9 — Máy pha Espresso cần gạt Ý cổ điển xám xanh ngày mưa
  function _mach09VintageLever(ctx, cat, t) {
    _drawSoftSteam(ctx, t, -2, -52, "#CBD5DC");
    // Classic slate-blue Italian lever machine
    cat.roundRect(ctx, -20, -44, 38, 44, 6);
    ctx.fillStyle = "#B6C7D4"; ctx.fill();
    ctx.strokeStyle = "#5A4A42"; ctx.lineWidth = 1.6; ctx.stroke();
    // Brass dome boiler cap
    ctx.fillStyle = "#E5C17A";
    ctx.beginPath(); ctx.arc(-1, -44, 14, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Side wooden-knob pull lever!
    ctx.strokeStyle = "#8C6F56"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(12, -32); ctx.lineTo(22, -46); ctx.stroke();
    ctx.fillStyle = "#7D5239"; ctx.beginPath(); ctx.arc(22, -47, 3.5, 0, Math.PI * 2); ctx.fill();
    // Drip recess & warm cocoa mug
    cat.roundRect(ctx, -14, -22, 26, 18, 4);
    ctx.fillStyle = "#F5EFE6"; ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, -6, -12, 12, 8, 2);
    ctx.fillStyle = "#E8B4BC"; ctx.fill(); ctx.stroke();
  }

  // Lv.10 — Tháp pha cà phê pha lê xanh đêm lấp lánh ánh sao
  function _mach10StarryCrystalTower(ctx, cat, t) {
    cat.roundRect(ctx, -19, -7, 38, 7, 3);
    ctx.fillStyle = "#C5BADE"; ctx.fill();
    ctx.strokeStyle = "#524663"; ctx.lineWidth = 1.6; ctx.stroke();

    // Brass frame pillars
    ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-14, -7); ctx.lineTo(-14, -48); ctx.moveTo(14, -7); ctx.lineTo(14, -48); ctx.stroke();

    // Upper & lower crystal brewing bulbs
    ctx.strokeStyle = "#524663"; ctx.lineWidth = 1.5;
    ctx.fillStyle = "#7B85B4";
    ctx.beginPath(); ctx.arc(0, -40, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFF4BC"; cat.drawStar(ctx, 0, -40, 4.5);

    ctx.fillStyle = "#B8B2DC";
    ctx.beginPath(); ctx.ellipse(0, -16, 11.5, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Glowing golden connector coil
    ctx.strokeStyle = "#F5CF6B"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, -29); ctx.lineTo(0, -24); ctx.stroke();
  }

  // Lv.11 — Thùng gỗ ủ rượu táo & cà phê đai đồng mùa thu
  function _mach11AutumnCiderBarrel(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -48, "#DEC1A4");
    // Wooden legs
    ctx.fillStyle = "#8C6040"; ctx.strokeStyle = "#5A3D28"; ctx.lineWidth = 1.5;
    ctx.fillRect(-14, -9, 5, 9); ctx.strokeRect(-14, -9, 5, 9);
    ctx.fillRect(9, -9, 5, 9); ctx.strokeRect(9, -9, 5, 9);

    // Chubby oak barrel body
    ctx.fillStyle = "#D49B6A";
    ctx.beginPath(); ctx.ellipse(0, -27, 19, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Twin golden brass barrel hoops
    ctx.fillStyle = "#E6BF6E";
    ctx.fillRect(-18, -36, 36, 4.5); ctx.strokeRect(-18, -36, 36, 4.5);
    ctx.fillRect(-18, -20, 36, 4.5); ctx.strokeRect(-18, -20, 36, 4.5);
    // Brass spigot & tiny cinnamon cup
    ctx.fillStyle = "#8C5832"; ctx.fillRect(-3, -15, 6, 4);
    ctx.fillStyle = "#FFF8EC"; cat.roundRect(ctx, -5, -10, 10, 7, 2); ctx.fill(); ctx.stroke();
  }

  // Lv.12 — Máy đánh kem tươi & soda biển xanh ngọc lam
  function _mach12SeaSoftServe(ctx, cat, t) {
    _drawFizzyBubbles(ctx, t, 0, -50, "#D8F4FA");
    cat.roundRect(ctx, -19, -46, 38, 46, 8);
    ctx.fillStyle = "#A4D6E0"; ctx.fill();
    ctx.strokeStyle = "#5A6E7A"; ctx.lineWidth = 1.6; ctx.stroke();
    // White wave stripe header
    cat.roundRect(ctx, -20, -48, 40, 9, 4);
    ctx.fillStyle = "#FFFDF9"; ctx.fill(); ctx.stroke();
    // Cute soft-serve swirl dispenser levers
    ctx.fillStyle = "#F5C4D2"; ctx.fillRect(-9, -35, 4, 9); ctx.strokeRect(-9, -35, 4, 9);
    ctx.fillStyle = "#B7E2EF"; ctx.fillRect(5, -35, 4, 9); ctx.strokeRect(5, -35, 4, 9);
    // Recess with mini sea-salt cone
    cat.roundRect(ctx, -13, -22, 26, 18, 4);
    ctx.fillStyle = "#F2FAFC"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E8BE84";
    ctx.beginPath(); ctx.moveTo(-4, -12); ctx.lineTo(4, -12); ctx.lineTo(0, -5); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#A6DDF0"; ctx.beginPath(); ctx.arc(0, -14, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Lv.13 — Bếp ấm trà tử sa cổ điển trên khay gỗ đỏ
  function _mach13ClayTeaHearth(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -44, "#E6C7B5");
    // Red-brown carved hearth base with glowing ember window
    cat.roundRect(ctx, -20, -18, 40, 18, 5);
    ctx.fillStyle = "#B37466"; ctx.fill();
    ctx.strokeStyle = "#5C3D32"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#FCD482";
    cat.roundRect(ctx, -8, -12, 16, 7, 3.5); ctx.fill(); ctx.stroke();

    // Terracotta Yixing clay teapot sitting atop hearth
    ctx.fillStyle = "#C97E63";
    ctx.beginPath(); ctx.ellipse(0, -29, 15, 11.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-14, -29); ctx.lineTo(-22, -36); ctx.stroke();
    ctx.beginPath(); ctx.arc(15, -29, 5.5, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.fillStyle = "#A9644C";
    ctx.beginPath(); ctx.arc(0, -41, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Lv.14 — Bình đun Ca Cao nóng kiểu Bắc Âu trắng tuyết nắp chóp đỏ
  function _mach14NordicCocoaPot(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -52, "#E4EEF7");
    cat.roundRect(ctx, -18, -42, 36, 42, 10);
    ctx.fillStyle = "#FFFFFF"; ctx.fill();
    ctx.strokeStyle = "#6B7C8E"; ctx.lineWidth = 1.6; ctx.stroke();
    // Cozy Nordic red-knit top cap & pom-pom
    ctx.fillStyle = "#E5959F";
    ctx.beginPath(); ctx.arc(0, -41, 16, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(0, -58, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Painted pastel blue snowflake emblem
    ctx.strokeStyle = "#95B8D8"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(-6, -29); ctx.lineTo(6, -29); ctx.moveTo(0, -35); ctx.lineTo(0, -23); ctx.stroke();
    // Cocoa cup recess
    ctx.strokeStyle = "#6B7C8E"; ctx.lineWidth = 1.4;
    cat.roundRect(ctx, -11, -18, 22, 14, 4); ctx.fillStyle = "#F4F8FC"; ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, -5, -11, 10, 7, 2); ctx.fillStyle = "#9C6E52"; ctx.fill(); ctx.stroke();
  }

  // Lv.15 — Bộ bình hãm trà hoa cúc thủy tinh trên đế gỗ xanh lá
  function _mach15HerbalInfuser(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -49, "#CBE0C4");
    cat.roundRect(ctx, -20, -10, 40, 10, 4);
    ctx.fillStyle = "#A9CCA3"; ctx.fill();
    ctx.strokeStyle = "#5A6A54"; ctx.lineWidth = 1.6; ctx.stroke();

    // Clear glass herbal tea infuser pot showing floating chamomile flowers!
    cat.roundRect(ctx, -15, -42, 30, 32, 10);
    ctx.fillStyle = "rgba(252, 245, 206, 0.85)"; ctx.fill(); ctx.stroke();
    // Floating golden chamomile petals
    [[-5, -24], [4, -30], [0, -18]].forEach(([fx, fy], i) => {
      ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(fx, fy + Math.sin(t * 2 + i) * 1.5, 3.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F4C858"; ctx.beginPath(); ctx.arc(fx, fy + Math.sin(t * 2 + i) * 1.5, 1.8, 0, Math.PI * 2); ctx.fill();
    });
    // Wooden lid & green sprout knob
    cat.roundRect(ctx, -13, -47, 26, 5, 2.5);
    ctx.fillStyle = "#DFC4A0"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#88B480";
    ctx.beginPath(); ctx.ellipse(-3, -50, 4, 2, -0.4, 0, Math.PI * 2); ctx.ellipse(3, -50, 4, 2, 0.4, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.16 — Bình rót nước chanh tươi thủy tinh trên đế gốm xanh
  function _mach16LemonadeJar(ctx, cat, t) {
    _drawFizzyBubbles(ctx, t, 0, -48, "#FFF4B2");
    cat.roundRect(ctx, -19, -11, 38, 11, 4);
    ctx.fillStyle = "#9CC6E4"; ctx.fill();
    ctx.strokeStyle = "#6A5A48"; ctx.lineWidth = 1.6; ctx.stroke();

    // Bright sunny lemonade glass jar
    cat.roundRect(ctx, -16, -45, 32, 34, 8);
    ctx.fillStyle = "#FEF2A6"; ctx.fill(); ctx.stroke();
    // Bright lemon wheel slices pressed against glass
    ctx.fillStyle = "#FCE05E"; ctx.strokeStyle = "#C9A238"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.arc(-5, -24, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(6, -33, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Blue gingham lid
    ctx.strokeStyle = "#6A5A48"; ctx.lineWidth = 1.5;
    cat.roundRect(ctx, -15, -50, 30, 6, 3);
    ctx.fillStyle = "#B6D6EE"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7D6252"; ctx.fillRect(-3, -15, 6, 4);
  }

  // Lv.17 — Đài pha trà gốc cây rêu xanh gắn lọ tinh chất đom đóm
  function _mach17FireflyTreeTap(ctx, cat, t) {
    // Organic hollow tree-trunk brewer
    ctx.fillStyle = "#A48B73"; ctx.strokeStyle = "#4F4035"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-19, 0); ctx.quadraticCurveTo(-15, -24, -14, -44);
    ctx.lineTo(14, -44); ctx.quadraticCurveTo(15, -24, 19, 0); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Mossy cap + glowing firefly glass orb on top
    ctx.fillStyle = "#8BB08A";
    ctx.beginPath(); ctx.ellipse(0, -44, 16, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const g = 0.6 + 0.4 * Math.sin(t * 2.6);
    ctx.fillStyle = `rgba(252, 236, 148, ${0.85 * g})`;
    ctx.beginPath(); ctx.arc(0, -52, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Hollow cup alcove
    cat.roundRect(ctx, -10, -20, 20, 16, 6);
    ctx.fillStyle = "#EFE7D6"; ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, -5, -11, 10, 7, 2);
    ctx.fillStyle = "#C7E0BC"; ctx.fill(); ctx.stroke();
  }

  // Lv.18 — Máy quay kẹo bông & si-rô cầu vồng hội chợ
  function _mach18CottonCandySpinner(ctx, cat, t) {
    // Pink striped carnival base
    cat.roundRect(ctx, -18, -22, 36, 22, 6);
    ctx.fillStyle = "#F5BBD2"; ctx.fill();
    ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.fillStyle = "#FCE494"; ctx.fillRect(-17, -14, 34, 4.5);

    // Wide silver spinning basin bowl
    ctx.fillStyle = "#FFFDF9";
    ctx.beginPath(); ctx.moveTo(-22, -32); ctx.lineTo(22, -32); ctx.lineTo(15, -22); ctx.lineTo(-15, -22); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Fluffy rotating cotton-candy cloud puff!
    const bob = Math.sin(t * 5) * 1.2;
    ctx.fillStyle = "#FCE0EC";
    ctx.beginPath();
    ctx.arc(-7, -38 + bob, 7.5, 0, Math.PI * 2);
    ctx.arc(6, -37 - bob, 7.5, 0, Math.PI * 2);
    ctx.arc(0, -44, 8.5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Cute blue swirl highlight
    ctx.fillStyle = "#C5E2F8";
    ctx.beginPath(); ctx.arc(3, -43, 4.2, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.19 — Máy pha Soda Ngân Hà ống nghiệm 3 bình chuyển sắc
  function _mach19GalaxyLabBrewer(ctx, cat, t) {
    _drawFizzyBubbles(ctx, t, 0, -49, "#D6ECFA");
    // Sleek silver-indigo lab deck
    cat.roundRect(ctx, -21, -12, 42, 12, 4);
    ctx.fillStyle = "#9BA9D4"; ctx.fill();
    ctx.strokeStyle = "#4A5270"; ctx.lineWidth = 1.6; ctx.stroke();

    // 3 glowing pastel alchemy/galaxy cylinders!
    [
      { x: -12, h: 30, col: "#B4E4E8" },
      { x: 0,   h: 36, col: "#C9B6EB" },
      { x: 12,  h: 28, col: "#F6C2DA" }
    ].forEach((cyl, i) => {
      cat.roundRect(ctx, cyl.x - 4.5, -12 - cyl.h, 9, cyl.h, 4.5);
      ctx.fillStyle = "rgba(255,255,255,0.82)"; ctx.fill(); ctx.stroke();
      const fillH = cyl.h * (0.58 + 0.1 * Math.sin(t * 2.5 + i));
      cat.roundRect(ctx, cyl.x - 3.6, -12 - fillH, 7.2, fillH, 3);
      ctx.fillStyle = cyl.col; ctx.fill();
    });
    // Tiny star cap on tallest tube
    ctx.fillStyle = "#F7DF84"; cat.drawStar(ctx, 0, -51, 4);
  }

  // Lv.20 — Tháp trà Hoàng Gia bằng vàng kem 2 tầng tinh xảo
  function _mach20RoyalTeaFountain(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -54, "#F5DF9A");
    // Gilded royal stepped pedestal
    cat.roundRect(ctx, -20, -9, 40, 9, 4);
    ctx.fillStyle = "#F4D382"; ctx.fill();
    ctx.strokeStyle = "#8C6526"; ctx.lineWidth = 1.6; ctx.stroke();

    // Ornate cream-and-gold tea samovar urn
    ctx.fillStyle = "#FFF8E6";
    ctx.beginPath(); ctx.ellipse(0, -25, 16, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Gold filigree belt & pink jewel
    ctx.fillStyle = "#F4CF74"; ctx.fillRect(-15.5, -27, 31, 4.5); ctx.strokeRect(-15.5, -27, 31, 4.5);
    ctx.fillStyle = "#E892A8"; ctx.beginPath(); ctx.arc(0, -25, 2.8, 0, Math.PI * 2); ctx.fill();
    // Twin swan-neck gold handles
    ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(-16, -26, 5.5, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(16, -26, 5.5, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();

    // Royal crown finial on urn lid
    ctx.fillStyle = "#F5CF6B"; ctx.strokeStyle = "#8C6526"; ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-7, -41); ctx.lineTo(-9, -49); ctx.lineTo(-3, -45);
    ctx.lineTo(0, -52); ctx.lineTo(3, -45); ctx.lineTo(9, -49); ctx.lineTo(7, -41);
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }



  /* --------------------------------------------------------------------------
     10 MÁY / TRẠM PHA CHẾ ĐỘC BẢN SÁNG TẠO CHO LV.21 → LV.30 (KHÔNG RẬP KHUÔN)
     -------------------------------------------------------------------------- */

  // Lv.21 — Bình đun trà Samovar đồng thau toa tàu tốc hành có ấm sứ nhỏ trên đỉnh
  function _mach21BrassSamovar(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -54, "#E6D2B2");
    // Stepped brass base
    cat.roundRect(ctx, -17, -7, 34, 7, 3);
    ctx.fillStyle = "#C99652"; ctx.fill();
    ctx.strokeStyle = "#5E3F2C"; ctx.lineWidth = 1.5; ctx.stroke();

    // Classic urn-shaped polished brass Samovar body
    ctx.fillStyle = "#F2CC74";
    ctx.beginPath();
    ctx.moveTo(-11, -7); ctx.quadraticCurveTo(-18, -22, -13, -37);
    ctx.lineTo(13, -37); ctx.quadraticCurveTo(18, -22, 11, -7); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Side brass loop handles
    ctx.strokeStyle = "#9C7032"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.arc(-15, -24, 5, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(15, -24, 5, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();

    // Spigot tap + mini teapot perched on Samovar crown!
    ctx.fillStyle = "#7D5234"; ctx.fillRect(-2.5, -17, 5, 4);
    ctx.strokeStyle = "#5E3F2C"; ctx.lineWidth = 1.4;
    ctx.fillStyle = "#FFFDF8";
    ctx.beginPath(); ctx.ellipse(0, -45, 9.5, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#C48A78";
    ctx.beginPath(); ctx.arc(0, -53, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Lv.22 — Bình ủ lạnh vòm kính hình chú Sứa Đại Dương phát sáng dịu & sủi bọt
  function _mach22JellyfishColdBrew(ctx, cat, t) {
    _drawFizzyBubbles(ctx, t, 0, -49, "#D6F6FA");
    // Pearlescent sea-glass pedestal
    cat.roundRect(ctx, -18, -10, 36, 10, 4.5);
    ctx.fillStyle = "#95CBD6"; ctx.fill();
    ctx.strokeStyle = "#4A6674"; ctx.lineWidth = 1.6; ctx.stroke();

    // Tall crystal water column
    cat.roundRect(ctx, -15, -45, 30, 35, 12);
    const wg = ctx.createLinearGradient(0, -45, 0, -10);
    wg.addColorStop(0, "#D4F4F8"); wg.addColorStop(1, "#8ACCD8");
    ctx.fillStyle = wg; ctx.fill(); ctx.stroke();

    // Cute gently bobbing pink translucent jellyfish infuser inside!
    const bob = Math.sin(t * 2.4) * 2.5;
    ctx.fillStyle = "#F7C4D8"; ctx.strokeStyle = "#7D5A6C"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, -32 + bob, 8.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#F4B4CC"; ctx.lineWidth = 1.4;
    [-4.5, 0, 4.5].forEach((tx) => {
      ctx.beginPath(); ctx.moveTo(tx, -32 + bob); ctx.quadraticCurveTo(tx + 2, -25 + bob, tx - 1, -20 + bob); ctx.stroke();
    });
    // Sea-pearl finial cap
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#4A6674"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(0, -48, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Lv.23 — Bộ pha cà phê Syphon thủy tinh 2 bầu có ngọn lửa đèn cồn lung linh
  function _mach23SyphonSpiritBrewer(ctx, cat, t) {
    // Dark oak lab stand + vertical brass support rod
    cat.roundRect(ctx, -19, -5, 38, 5, 2.5);
    ctx.fillStyle = "#A98A6E"; ctx.fill();
    ctx.strokeStyle = "#5C4434"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(13, -5); ctx.lineTo(13, -46); ctx.moveTo(13, -30); ctx.lineTo(2, -30); ctx.stroke();

    // Tiny spirit-burner flame flickering softly at bottom!
    const fl = 0.8 + 0.25 * Math.sin(t * 9);
    ctx.fillStyle = "#FCE284";
    ctx.beginPath(); ctx.ellipse(-2, -10, 3.5 * fl, 5 * fl, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F2A06E";
    ctx.beginPath(); ctx.ellipse(-2, -9, 2 * fl, 3 * fl, 0, 0, Math.PI * 2); ctx.fill();

    // Lower round boiling bulb + upper brewing chamber
    ctx.strokeStyle = "#5C4434"; ctx.lineWidth = 1.45;
    ctx.fillStyle = "rgba(255, 251, 244, 0.84)";
    ctx.beginPath(); ctx.arc(-2, -22, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#A36F48";
    ctx.beginPath(); ctx.arc(-2, -22, 8.6, 0.25, Math.PI - 0.25); ctx.closePath(); ctx.fill();

    // Upper cylindrical syphon funnel
    cat.roundRect(ctx, -11, -50, 18, 17, 5);
    ctx.fillStyle = "rgba(255, 251, 244, 0.84)"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#C48A5A"; ctx.fillRect(-9.5, -41, 15, 7);
  }

  // Lv.24 — Máy pha cà phê tạo hình Máy Hát Loa Kèn Đồng (Gramophone) nhả hơi ấm
  function _mach24GramophoneBrewer(ctx, cat, t) {
    _drawSoftSteam(ctx, t, -9, -50, "#E4C6BA");
    // Coral-wood retro gramophone cabinet box
    cat.roundRect(ctx, -19, -24, 38, 24, 5);
    ctx.fillStyle = "#DF9C8E"; ctx.fill();
    ctx.strokeStyle = "#5C443D"; ctx.lineWidth = 1.6; ctx.stroke();
    // Recessed espresso cup slot
    cat.roundRect(ctx, -11, -18, 22, 14, 3.5);
    ctx.fillStyle = "#FAF2EB"; ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, -5, -11, 10, 7, 2);
    ctx.fillStyle = "#FFFDF8"; ctx.fill(); ctx.stroke();

    // Sweeping golden brass gramophone horn curving gracefully upward!
    ctx.strokeStyle = "#7D5834"; ctx.lineWidth = 1.6;
    ctx.fillStyle = "#F4CF74";
    ctx.beginPath();
    ctx.moveTo(8, -24); ctx.quadraticCurveTo(12, -38, 2, -46);
    ctx.lineTo(-14, -52); ctx.quadraticCurveTo(-20, -40, -10, -32);
    ctx.quadraticCurveTo(2, -32, 3, -24); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Horn mouth oval
    ctx.fillStyle = "#DFAC4C";
    ctx.beginPath(); ctx.ellipse(-12, -42, 4.5, 9.5, 0.32, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  // Lv.25 — Chảo cát nóng đồng thau pha cà phê Thổ Nhĩ Kỳ (Ibrik) bốc khói thơm lừng
  function _mach25SandIbrikPot(ctx, cat, t) {
    _drawSoftSteam(ctx, t, -2, -46, "#E6CEB4");
    // Hammered copper hot-sand brazier box
    cat.roundRect(ctx, -21, -20, 42, 20, 5);
    ctx.fillStyle = "#D99472"; ctx.fill();
    ctx.strokeStyle = "#5E3F32"; ctx.lineWidth = 1.6; ctx.stroke();
    // Decorative brass band
    ctx.fillStyle = "#F4CF74"; ctx.fillRect(-20, -12, 40, 3.5);

    // Warm golden sand mound inside brazier
    ctx.fillStyle = "#F5DFB0";
    ctx.beginPath(); ctx.ellipse(0, -20, 19, 5.5, 0, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Copper Turkish Ibrik / Cezve pot nestled in warm sand with long wooden handle!
    ctx.fillStyle = "#E8B06E";
    ctx.beginPath();
    ctx.moveTo(-11, -21); ctx.lineTo(-8, -38); ctx.lineTo(6, -38); ctx.lineTo(9, -21); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Frothy coffee foam crest
    ctx.fillStyle = "#9C6542";
    ctx.beginPath(); ctx.ellipse(-1, -38, 6.8, 2.4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Slanted wooden handle
    ctx.strokeStyle = "#6E4A35"; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(6, -34); ctx.lineTo(20, -45); ctx.stroke();
  }

  // Lv.26 — Tháp phễu rót gốm đất nung thủ công kèm ấm cổ ngỗng (Gooseneck Kettle)
  function _mach26CeramicPourOverTower(ctx, cat, t) {
    // Terracotta ceramic pour-over base & twin clay pillars
    cat.roundRect(ctx, -20, -6, 40, 6, 3);
    ctx.fillStyle = "#DF9C82"; ctx.fill();
    ctx.strokeStyle = "#5E3E32"; ctx.lineWidth = 1.5; ctx.stroke();

    // Left: Speckled cream gooseneck kettle with graceful S-spout
    ctx.fillStyle = "#FFF7EC";
    ctx.beginPath(); ctx.moveTo(-18, -6); ctx.lineTo(-15, -26); ctx.lineTo(-3, -26); ctx.lineTo(0, -6); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#5E3E32"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, -12); ctx.bezierCurveTo(6, -13, 3, -24, 9, -29); ctx.stroke();
    ctx.fillStyle = "#C9886A"; ctx.beginPath(); ctx.arc(-9, -28, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Right: Clay mug & handmade ceramic dripper cone
    ctx.fillStyle = "#E8C3B2";
    cat.roundRect(ctx, 4, -20, 14, 14, 3.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#D9947A";
    ctx.beginPath(); ctx.moveTo(2, -32); ctx.lineTo(20, -32); ctx.lineTo(15, -20); ctx.lineTo(7, -20); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Animated coffee drip
    const dp = (t * 1.4) % 1;
    ctx.fillStyle = "#9C6542";
    ctx.beginPath(); ctx.arc(11, -36 + dp * 6, 1.5, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.27 — Nồi hơi ống đồng cơ khí (Steampunk pastel) có đồng hồ áp suất & ống khói nhả mây
  function _mach27SteampunkBoiler(ctx, cat, t) {
    // Puffy little white steam clouds rising from brass chimney!
    for (let i = 0; i < 2; i++) {
      const p = (t * 0.65 + i * 0.5) % 1;
      ctx.save();
      ctx.globalAlpha = Math.sin(p * Math.PI) * 0.78;
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(11 + Math.sin(p * 4) * 3, -52 - p * 14, 3.5 + p * 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Brass chimney pipe on right
    ctx.fillStyle = "#E8C372"; ctx.strokeStyle = "#6A4E2C"; ctx.lineWidth = 1.5;
    cat.roundRect(ctx, 8, -50, 7, 26, 2); ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, 6, -52, 11, 4, 2); ctx.fill(); ctx.stroke();

    // Sky-blue & brass cylindrical boiler tank
    cat.roundRect(ctx, -20, -40, 34, 40, 9);
    ctx.fillStyle = "#B4D4EC"; ctx.fill(); ctx.stroke();
    // Brass straps
    ctx.fillStyle = "#F2CC74"; ctx.fillRect(-19.5, -26, 33, 4); ctx.strokeRect(-19.5, -26, 33, 4);
    // Pressure dial gauge with oscillating needle!
    ctx.fillStyle = "#FFFDF8";
    ctx.beginPath(); ctx.arc(-3, -32, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const ang = -0.8 + Math.sin(t * 3) * 0.45;
    ctx.beginPath(); ctx.moveTo(-3, -32); ctx.lineTo(-3 + Math.cos(ang) * 4.5, -32 + Math.sin(ang) * 4.5); ctx.stroke();
    // Brass dispense alcove
    cat.roundRect(ctx, -13, -18, 20, 14, 3.5);
    ctx.fillStyle = "#FFF9EC"; ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, -8, -11, 10, 7, 2);
    ctx.fillStyle = "#F5C2D1"; ctx.fill(); ctx.stroke();
  }

  // Lv.28 — Vạc đồng mini ủ trà thảo mộc phát sáng tím-hồng trên bệ đá thạch anh
  function _mach28AlchemyQuartzCauldron(ctx, cat, t) {
    _drawFizzyBubbles(ctx, t, 0, -42, "#E8D2FA");
    // Glowing lavender quartz crystal base
    ctx.fillStyle = "#D4C0F2"; ctx.strokeStyle = "#524268"; ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-18, 0); ctx.lineTo(-14, -13); ctx.lineTo(-5, -8); ctx.lineTo(0, -16);
    ctx.lineTo(6, -8); ctx.lineTo(14, -13); ctx.lineTo(18, 0); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Cute rounded plum-brass alchemy cauldron floating gently atop quartz!
    const bob = Math.sin(t * 2.2) * 1.4;
    ctx.fillStyle = "#8C78AD";
    ctx.beginPath(); ctx.arc(0, -26 + bob, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Glowing color-shifting tea surface inside rim
    ctx.fillStyle = "#F6C2DE";
    ctx.beginPath(); ctx.ellipse(0, -37 + bob, 13, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Golden star emblem on cauldron belly
    ctx.fillStyle = "#FCE78A";
    cat.drawStar(ctx, 0, -23 + bob, 4.8);
    // Tiny floating sparkle star above cauldron
    ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 3.5);
    cat.drawStar(ctx, 8, -48 + bob, 3.4);
    ctx.globalAlpha = 1;
  }

  // Lv.29 — Ấm gang đen Tetsubin treo trên khung gỗ bên trên bếp than hồng (Irori)
  function _mach29TetsubinIroriHearth(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -45, "#DFD5C8");
    // Hinoki wooden frame + crossbeam hook
    ctx.strokeStyle = "#7D5E44"; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-18, -12); ctx.lineTo(-18, -50); ctx.lineTo(18, -50); ctx.lineTo(18, -12);
    ctx.moveTo(0, -50); ctx.lineTo(0, -39);
    ctx.stroke();

    // Stone hearth box with warm softly glowing charcoal embers!
    cat.roundRect(ctx, -20, -14, 40, 14, 4);
    ctx.fillStyle = "#C9B59E"; ctx.fill();
    ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.5; ctx.stroke();
    const ember = 0.65 + 0.35 * Math.sin(t * 3.8);
    ctx.fillStyle = `rgba(244, 152, 118, ${ember})`;
    ctx.beginPath(); ctx.ellipse(0, -14, 11, 3.5, 0, Math.PI, 0); ctx.fill();

    // Traditional charcoal-slate Tetsubin cast-iron kettle hanging over embers!
    ctx.fillStyle = "#6E666B"; ctx.strokeStyle = "#453E42"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(0, -27, 13, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Spout & arched iron handle
    ctx.beginPath(); ctx.moveTo(-12, -27); ctx.lineTo(-19, -32); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -33, 9, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = "#C99F4F"; ctx.beginPath(); ctx.arc(0, -37, 2.4, 0, Math.PI * 2); ctx.fill();
  }

  // Lv.30 — Đài phun trà Thiên Nga Pha Lê 2 tầng vàng hồng lấp lánh ánh sao!
  function _mach30CrystalSwanFountain(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -55, "#F7DFB4");
    // Tiered rose-gold gilded base
    cat.roundRect(ctx, -19, -8, 38, 8, 4);
    ctx.fillStyle = "#F4D4E4"; ctx.fill();
    ctx.strokeStyle = "#B88832"; ctx.lineWidth = 1.6; ctx.stroke();

    // Lower crystal bowl filled with golden rose tea
    ctx.fillStyle = "rgba(255, 246, 250, 0.85)";
    ctx.beginPath(); ctx.arc(0, -20, 16, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FCE6A8";
    ctx.beginPath(); ctx.ellipse(0, -20, 15.5, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Central crystal stem + upper tier basin
    ctx.fillStyle = "#F5CF6B"; ctx.fillRect(-3.5, -36, 7, 16); ctx.strokeRect(-3.5, -36, 7, 16);
    ctx.fillStyle = "rgba(255, 250, 255, 0.88)";
    ctx.beginPath(); ctx.ellipse(0, -36, 11, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Sculpted white-crystal swan topper pouring shimmering golden tea!
    ctx.fillStyle = "#FFFDFB"; ctx.strokeStyle = "#8C6836"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.ellipse(-2, -42, 7.5, 4.8, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(3, -43); ctx.bezierCurveTo(9, -52, 4, -56, 0, -52); ctx.stroke();

    // Twinkling golden stars flanking fountain
    ctx.fillStyle = "#F6D473";
    ctx.globalAlpha = 0.65 + 0.35 * Math.sin(t * 3.5);
    cat.drawStar(ctx, -15, -42, 3.4);
    cat.drawStar(ctx, 15, -34, 3.8);
    ctx.globalAlpha = 1;
  }


  /* ==========================================================================
     PHẦN 2B: 10 MÁY / TRẠM PHA CHẾ ĐỘC BẢN SÁNG TẠO CHO LV.31 → LV.40
     ========================================================================== */

  function _mach31PostboxCoffeeTower(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -52, "#DFD0BC");
    cat.roundRect(ctx, -18, -6, 36, 6, 3); ctx.fillStyle = "#7D9AB8"; ctx.fill(); ctx.strokeStyle = "#4E6278"; ctx.lineWidth = 1.5; ctx.stroke();
    cat.roundRect(ctx, -15, -40, 30, 34, 4); ctx.fillStyle = "#9EC0D6"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#88AECB"; ctx.beginPath(); ctx.arc(0, -40, 15.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, -10, -35, 20, 4.5, 2); ctx.fillStyle = "#FCE6A2"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E47E8C"; ctx.beginPath(); ctx.arc(0, -46, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    cat.roundRect(ctx, -10, -24, 20, 17, 3); ctx.fillStyle = "#FFFBF2"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#D8B392"; cat.roundRect(ctx, -5.5, -16, 11, 9, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFF8EE"; ctx.fillRect(-5, -17, 10, 2.5);
  }

  function _mach32KnitCozyTeapot(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -48, "#E8CEBE");
    cat.roundRect(ctx, -16, -12, 32, 12, 5); ctx.fillStyle = "#F5E7D6"; ctx.fill(); ctx.strokeStyle = "#6E5242"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = `rgba(252, 214, 118, ${0.65 + 0.35 * Math.sin(t * 4)})`;
    ctx.beginPath(); ctx.arc(0, -6, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#6E5242"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-13, -24); ctx.quadraticCurveTo(-21, -28, -19, -36); ctx.stroke();
    ctx.beginPath(); ctx.arc(14, -26, 6.5, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.fillStyle = "#E2A69E"; ctx.strokeStyle = "#6E4A44"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(0, -25, 15, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#FFF7EE"; ctx.lineWidth = 1.3;
    [-7, 0, 7].forEach((kx) => { ctx.beginPath(); ctx.moveTo(kx - 3, -27); ctx.lineTo(kx, -23); ctx.lineTo(kx + 3, -27); ctx.stroke(); });
    ctx.fillStyle = "#FCE49E"; ctx.strokeStyle = "#6E5242"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, -40, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  function _mach33BotanicalDripTower(ctx, cat, t) {
    ctx.strokeStyle = "#BFA064"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-15, -3); ctx.lineTo(-15, -49); ctx.lineTo(15, -49); ctx.lineTo(15, -3); ctx.moveTo(-16, -24); ctx.lineTo(16, -24); ctx.stroke();
    cat.roundRect(ctx, -18, -5, 36, 5, 2.5); ctx.fillStyle = "#DFD5BD"; ctx.fill(); ctx.strokeStyle = "#6E604A"; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.fillStyle = "rgba(228, 244, 238, 0.85)"; ctx.strokeStyle = "#7D9478"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(0, -39, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#A9C4EC"; ctx.beginPath(); ctx.arc(-3, -38, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F4B4C6"; ctx.beginPath(); ctx.arc(3, -40, 2.2, 0, Math.PI * 2); ctx.fill();
    const dropP = (t * 0.9) % 1;
    ctx.fillStyle = "#BCE4EE"; ctx.beginPath(); ctx.arc(0, -29 + dropP * 11, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(246, 238, 206, 0.85)"; ctx.strokeStyle = "#7D9478"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(-8, -18); ctx.lineTo(8, -18); ctx.lineTo(11, -5); ctx.lineTo(-11, -5); ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  function _mach34RetroSodaFountain(ctx, cat, t) {
    _drawFizzyBubbles(ctx, t, 0, -22, "#FFF4C2");
    cat.roundRect(ctx, -17, -44, 34, 44, 7); ctx.fillStyle = "#F4C2CC"; ctx.fill(); ctx.strokeStyle = "#7A545E"; ctx.lineWidth = 1.6; ctx.stroke();
    cat.roundRect(ctx, -13, -52, 26, 10, 4); ctx.fillStyle = "#FCE5A2"; ctx.fill(); ctx.strokeStyle = "#B88C46"; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = "#6E4A54"; ctx.font = '800 6.5px "Quicksand", sans-serif'; ctx.textAlign = "center";
    ctx.fillText("SODA", 0, -45);
    [[-7, "#E88B98"], [7, "#A9D8C8"]].forEach(([lx, col]) => {
      ctx.strokeStyle = "#8C7D86"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(lx, -34); ctx.lineTo(lx, -27); ctx.stroke();
      ctx.fillStyle = col; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(lx, -35, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    cat.roundRect(ctx, -11, -24, 22, 19, 3); ctx.fillStyle = "#FFFDF8"; ctx.fill(); ctx.strokeStyle = "#7A545E"; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = "#F8D88E"; cat.roundRect(ctx, -5, -16, 10, 11, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(0, -17, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }

  function _mach35WashiBambooWhiskBar(ctx, cat, t) {
    _drawSoftSteam(ctx, t, -5, -36, "#DFD2C0");
    cat.roundRect(ctx, -20, -6, 40, 6, 2.5); ctx.fillStyle = "#B89574"; ctx.fill(); ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = "#E6D6C4"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(-6, -18, 12, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#C99F78"; ctx.beginPath(); ctx.ellipse(-6, -18, 12, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.save(); ctx.translate(-5, -20); ctx.rotate(Math.sin(t * 2.4) * 0.14 - 0.12);
    ctx.fillStyle = "#E8CE96"; ctx.strokeStyle = "#7D5E42"; ctx.lineWidth = 1.1;
    cat.roundRect(ctx, -3, -17, 6, 12, 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-4, -5); ctx.lineTo(4, -5); ctx.lineTo(6, 2); ctx.lineTo(-6, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#A3826B"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.ellipse(11, -13, 8, 6.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#DFC4A8"; ctx.beginPath(); ctx.arc(11, -20, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(18, -14); ctx.lineTo(22, -16); ctx.stroke();
  }

  function _mach36DelftTulipEspresso(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -50, "#D8E6F4");
    ctx.save(); ctx.translate(18, -28); ctx.rotate(t * 1.2);
    ctx.strokeStyle = "#8C6848"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(0, 0, 6.5, 0, Math.PI * 2); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.moveTo(0, -6); ctx.lineTo(0, 6); ctx.stroke();
    ctx.restore();
    cat.roundRect(ctx, -17, -44, 34, 44, 6); ctx.fillStyle = "#FFFDF9"; ctx.fill(); ctx.strokeStyle = "#6E92BC"; ctx.lineWidth = 1.7; ctx.stroke();
    cat.roundRect(ctx, -17, -44, 34, 11, 5); ctx.fillStyle = "#9BBCE0"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7EA4CE"; ctx.beginPath(); ctx.arc(0, -28, 4.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#8EB884"; ctx.fillRect(-0.8, -24, 1.6, 4);
    cat.roundRect(ctx, -11, -19, 22, 16, 3); ctx.fillStyle = "#EEF5FC"; ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#5E4636"; ctx.lineWidth = 1.2;
    cat.roundRect(ctx, -5.5, -13, 11, 9, 2.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#9BBCE0"; ctx.beginPath(); ctx.arc(0, -8.5, 2.2, 0, Math.PI * 2); ctx.fill();
  }

  function _mach37RainbowPrismDispenser(ctx, cat, t) {
    _drawFizzyBubbles(ctx, t, 0, -20, "#FAD2C4");
    cat.roundRect(ctx, -18, -6, 36, 6, 3); ctx.fillStyle = "#E8D5BC"; ctx.fill(); ctx.strokeStyle = "#B88C46"; ctx.lineWidth = 1.5; ctx.stroke();
    [[-11, -0.18, "#F5BED2"], [0, 0, "#FCE6A2"], [11, 0.18, "#BCE3EC"]].forEach(([ox, rot, col]) => {
      ctx.save(); ctx.translate(ox, -26); ctx.rotate(rot);
      cat.roundRect(ctx, -4.5, -20, 9, 24, 4); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = "#B88C46"; ctx.lineWidth = 1.3; ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.65)"; ctx.fillRect(-2, -16, 2, 14);
      ctx.restore();
    });
    ctx.fillStyle = "#F5CF6B"; ctx.strokeStyle = "#8C6526"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-7, -23); ctx.lineTo(7, -23); ctx.lineTo(3, -18); ctx.lineTo(-3, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FAD2C4"; ctx.strokeStyle = "#6E5246"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-6, -15); ctx.lineTo(6, -15); ctx.lineTo(4.5, -6); ctx.lineTo(-4.5, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
  }

  function _mach38AlpineSwissCocoaBoiler(ctx, cat, t) {
    _drawSoftSteam(ctx, t, 0, -49, "#F5E2E6");
    ctx.strokeStyle = "#7D5842"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-14, -2); ctx.lineTo(-9, -15); ctx.moveTo(14, -2); ctx.lineTo(9, -15); ctx.stroke();
    cat.roundRect(ctx, -16, -44, 32, 30, 8); ctx.fillStyle = "#D4A886"; ctx.fill(); ctx.strokeStyle = "#5E4436"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = "#E8C372"; ctx.fillRect(-16, -37, 32, 3.5); ctx.fillRect(-16, -22, 32, 3.5);
    ctx.strokeRect(-16, -37, 32, 3.5); ctx.strokeRect(-16, -22, 32, 3.5);
    ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(0, -29.5, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#E48896"; ctx.fillRect(-3, -30.5, 6, 2); ctx.fillRect(-1, -32.5, 2, 6);
    ctx.fillStyle = "#FFF9FB"; ctx.strokeStyle = "#B898A2"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, -44, 12, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8E6350"; ctx.strokeStyle = "#5E4436"; ctx.lineWidth = 1.2;
    cat.roundRect(ctx, -5, -10, 10, 9, 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDFB"; ctx.beginPath(); ctx.arc(0, -11, 4.5, Math.PI, 0); ctx.fill(); ctx.stroke();
  }

  function _mach39CitrusSunInfuserJar(ctx, cat, t) {
    _drawFizzyBubbles(ctx, t, 0, -42, "#FFF5C8");
    ctx.strokeStyle = "#EFEAE2"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-15, -2); ctx.quadraticCurveTo(-10, -14, 0, -14); ctx.quadraticCurveTo(10, -14, 15, -2); ctx.stroke();
    ctx.strokeStyle = "#C4B4A2"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(-15, -2); ctx.lineTo(15, -2); ctx.stroke();
    cat.roundRect(ctx, -15, -45, 30, 31, 9); ctx.fillStyle = "#FCE29E"; ctx.fill(); ctx.strokeStyle = "#B87A3C"; ctx.lineWidth = 1.5; ctx.stroke();
    const bob = Math.sin(t * 2) * 1.2;
    ctx.fillStyle = "#F49E58"; ctx.strokeStyle = "#B86F32"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(-5, -31 + bob, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(6, -24 - bob, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#7BA674"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(4, -36); ctx.lineTo(9, -43); ctx.stroke();
    cat.roundRect(ctx, -11, -50, 22, 6, 3); ctx.fillStyle = "#FFFDF8"; ctx.fill(); ctx.strokeStyle = "#8C6848"; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.fillStyle = "#E8C372"; cat.roundRect(ctx, -2, -16, 4, 6, 1.5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FBE29E"; ctx.strokeStyle = "#6E5238"; ctx.lineWidth = 1.1;
    cat.roundRect(ctx, -4.5, -10, 9, 8, 2); ctx.fill(); ctx.stroke();
  }

  function _mach40CelestialCloudBrewer(ctx, cat, t) {
    _drawFizzyBubbles(ctx, t, 0, -48, "#FCE2F0");
    cat.roundRect(ctx, -18, -8, 36, 8, 4); ctx.fillStyle = "#FFF9FD"; ctx.fill(); ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.save(); ctx.translate(0, -30); ctx.rotate(-0.32 + Math.sin(t * 1.4) * 0.08);
    ctx.strokeStyle = "#E8BE6E"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(0, 0, 21, 7, 0, 0, Math.PI * 2); ctx.stroke();
    const ang = t * 1.8;
    ctx.fillStyle = "#FFF7BD"; ctx.beginPath(); ctx.arc(Math.cos(ang) * 21, Math.sin(ang) * 7, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    const g = ctx.createLinearGradient(-12, -42, 12, -18);
    g.addColorStop(0, "#F7C4D8"); g.addColorStop(0.5, "#FFF2CE"); g.addColorStop(1, "#BCE2F7");
    ctx.fillStyle = g; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, -30, 13.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#FFFDFB"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.2;
    [-6, 0, 6].forEach((cx, i) => {
      ctx.beginPath(); ctx.arc(cx, -44 - (i === 1 ? 2.5 : 0), i === 1 ? 5.5 : 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.fillStyle = "#F6D473"; cat.drawStar(ctx, 0, -53, 4.4);
  }

  /* ==========================================================================
     PHẦN 3: 5 GÓC QUÁN BIẾN HÓA THEO TỪNG CẤP (Lv.1–Lv.40)
     - Góc trái mặt quầy (drawCornerProp) · Kệ tường trái (drawWallShelf)
     - Đồng hồ treo tường (drawWallClock) · Hũ Tip sao (drawTipJar)
     - Khung biển hiệu quán (drawCafeSign)
     Tất cả giữ gọn đúng kích thước nhỏ nhắn, êm mắt, không bao giờ gây rối!
     ========================================================================== */

  function drawCornerProp(ctx, x, y, t, theme) {
    const cat = getCat();
    const lvl = Number((theme && theme.level) || 1);
    if (lvl <= 1) return false; // Lv.1 giữ chậu mầm cười mặc định

    ctx.save();
    ctx.translate(x, y);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    ctx.strokeStyle = "#523B31";
    ctx.lineWidth = 1.5;

    if (lvl === 2 || lvl === 15 || lvl === 29) {
      // Miniature bonsai / camellia in shallow ceramic tray
      cat.roundRect(ctx, -11, -9, 22, 9, 3);
      ctx.fillStyle = lvl === 29 ? "#D8B9A6" : "#DCEAD8"; ctx.fill(); ctx.stroke();
      // Graceful curved trunk
      ctx.strokeStyle = "#8C654B"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(0, -9); ctx.quadraticCurveTo(-5, -18, 2, -25); ctx.stroke();
      ctx.strokeStyle = "#523B31"; ctx.lineWidth = 1.3;
      // Foliage pads
      ctx.fillStyle = "#95BC8E";
      ctx.beginPath(); ctx.ellipse(-6, -19, 7, 4, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(4, -26, 8, 4.5, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (lvl === 29) {
        // Red winter camellia blossoms
        ctx.fillStyle = "#E88B98";
        ctx.beginPath(); ctx.arc(4, -26, 2.8, 0, Math.PI * 2); ctx.arc(-6, -19, 2.3, 0, Math.PI * 2); ctx.fill();
      }
    } else if (lvl === 3 || lvl === 6 || lvl === 18) {
      // Round pastel ceramic vase with tulip / sakura / lollipop bouquet
      ctx.fillStyle = lvl === 18 ? "#FCE6A4" : "#FFFDF9";
      ctx.beginPath(); ctx.arc(0, -9, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      cat.roundRect(ctx, -5.5, -19, 11, 4, 2); ctx.fill(); ctx.stroke();
      // Stems
      ctx.strokeStyle = "#88AC7D"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(-6, -28); ctx.moveTo(0, -18); ctx.lineTo(0, -31); ctx.moveTo(0, -18); ctx.lineTo(6, -27); ctx.stroke();
      // Blooms
      const bCols = lvl === 18 ? ["#F5BBD2", "#BBDDF5", "#FCE494"] : ["#F4A8BC", "#F7C5D2", "#FCE29C"];
      [[-6, -29, bCols[0]], [0, -32, bCols[1]], [6, -28, bCols[2]]].forEach(([bx, by, c]) => {
        ctx.fillStyle = c; ctx.strokeStyle = "#523B31"; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.arc(bx, by, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
    } else if (lvl === 4 || lvl === 11 || lvl === 26) {
      if (lvl === 11) {
        // Cute autumn mini pumpkin & acorn on counter corner
        ctx.fillStyle = "#EAA06C";
        ctx.beginPath(); ctx.ellipse(-2, -10, 11, 9.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#BA7648"; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.ellipse(-2, -10, 5.5, 9.2, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#88A879"; ctx.strokeStyle = "#523B31";
        ctx.fillRect(-3.5, -23, 3, 4.5); ctx.strokeRect(-3.5, -23, 3, 4.5);
      } else if (lvl === 26) {
        // Handmade speckled terracotta pottery pitcher + dried wheat
        ctx.strokeStyle = "#D4B178"; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(0, -18); ctx.lineTo(-5, -31); ctx.moveTo(0, -18); ctx.lineTo(4, -30); ctx.stroke();
        ctx.fillStyle = "#DF9C82"; ctx.strokeStyle = "#523B31"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(0, -10, 9.5, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        cat.roundRect(ctx, -5, -22, 10, 5, 2); ctx.fill(); ctx.stroke();
      } else {
        // Golden honey pot with wooden dipper stick
        ctx.strokeStyle = "#A97D50"; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(4, -18); ctx.lineTo(10, -29); ctx.stroke();
        ctx.fillStyle = "#F5CF70"; ctx.strokeStyle = "#523B31"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.ellipse(0, -9.5, 10.5, 9.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        cat.roundRect(ctx, -7, -21, 14, 4, 2); ctx.fillStyle = "#DFB054"; ctx.fill(); ctx.stroke();
      }
    } else if (lvl === 5 || lvl === 12 || lvl === 22) {
      // Mini glass fishbowl / coral-and-starfish jar
      ctx.fillStyle = lvl === 22 ? "rgba(180, 232, 240, 0.85)" : "rgba(224, 244, 252, 0.85)";
      ctx.beginPath(); ctx.arc(0, -11, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Sand bottom + pink coral / starfish inside
      ctx.fillStyle = "#F5E5C4";
      ctx.beginPath(); ctx.arc(0, -11, 10.5, 0.25, Math.PI - 0.25); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#F2A8B2";
      cat.drawStar(ctx, 2, -9, 4.6);
      ctx.fillStyle = "#95C9C8";
      ctx.beginPath(); ctx.ellipse(-5, -13, 2.5, 5, -0.3, 0, Math.PI * 2); ctx.fill();
      if (lvl === 22) {
        const bp = (t * 0.9) % 1;
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath(); ctx.arc(3, -15 - bp * 10, 1.5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (lvl === 7 || lvl === 16) {
      // Lavender terracotta pot (Lv.7) OR mini sunny lemon tree (Lv.16)
      ctx.fillStyle = lvl === 16 ? "#B6D6EE" : "#DFB399";
      ctx.beginPath(); ctx.moveTo(-10, -14); ctx.lineTo(10, -14); ctx.lineTo(7.5, 0); ctx.lineTo(-7.5, 0); ctx.closePath();
      ctx.fill(); ctx.stroke();
      if (lvl === 16) {
        ctx.fillStyle = "#98C08E";
        ctx.beginPath(); ctx.arc(0, -22, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FCE374";
        ctx.beginPath(); ctx.arc(-4, -23, 2.8, 0, Math.PI * 2); ctx.arc(4, -20, 2.6, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.strokeStyle = "#88AA7E"; ctx.lineWidth = 1.4;
        [-5, 0, 5].forEach((dx) => {
          ctx.beginPath(); ctx.moveTo(dx * 0.4, -14); ctx.lineTo(dx, -29); ctx.stroke();
          ctx.fillStyle = "#C3A8E3";
          ctx.beginPath(); ctx.ellipse(dx, -28, 2.5, 5, dx * 0.03, 0, Math.PI * 2); ctx.fill();
        });
      }
    } else if (lvl === 8 || lvl === 13 || lvl === 25) {
      if (lvl === 25) {
        // Cute flowering desert cactus in painted pot
        ctx.fillStyle = "#E2A685";
        ctx.beginPath(); ctx.moveTo(-10, -12); ctx.lineTo(10, -12); ctx.lineTo(7.5, 0); ctx.lineTo(-7.5, 0); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#95BC8E";
        cat.roundRect(ctx, -6, -29, 12, 18, 6); ctx.fill(); ctx.stroke();
        cat.roundRect(ctx, 5, -24, 6, 8, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#F5A8BA";
        ctx.beginPath(); ctx.arc(0, -30, 3.2, 0, Math.PI * 2); ctx.fill();
      } else {
        // Warm tabletop candle / mini paper lantern glowing gently
        const g = 0.6 + 0.4 * Math.sin(t * 3.5);
        const halo = ctx.createRadialGradient(0, -18, 2, 0, -18, 18);
        halo.addColorStop(0, `rgba(255, 224, 140, ${0.55 * g})`);
        halo.addColorStop(1, "rgba(255, 224, 140, 0)");
        ctx.fillStyle = halo; ctx.beginPath(); ctx.arc(0, -18, 18, 0, Math.PI * 2); ctx.fill();
        cat.roundRect(ctx, -9, -24, 18, 24, 5);
        ctx.fillStyle = lvl === 13 ? "#FBD58E" : "#FFF5DE"; ctx.fill(); ctx.stroke();
        ctx.fillStyle = lvl === 13 ? "#B86E5C" : "#C9A27E";
        cat.roundRect(ctx, -11, -26, 22, 4, 2); ctx.fill(); ctx.stroke();
        cat.roundRect(ctx, -11, -4, 22, 4, 2); ctx.fill(); ctx.stroke();
      }
    } else if (lvl === 9 || lvl === 23) {
      // Cozy stacked mini books with a steaming mug on top!
      ctx.fillStyle = "#AFC2D1"; cat.roundRect(ctx, -12, -7, 24, 7, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E8C5B0"; cat.roundRect(ctx, -10, -14, 22, 7, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C5DBC0"; cat.roundRect(ctx, -11, -20, 20, 6, 2); ctx.fill(); ctx.stroke();
      // Tiny cup perched on book stack
      ctx.fillStyle = "#FFFDF9"; cat.roundRect(ctx, -4.5, -28, 9, 8, 2); ctx.fill(); ctx.stroke();
    } else if (lvl === 10 || lvl === 14 || lvl === 17 || lvl === 19 || lvl === 28) {
      // Glowing snowglobe / starlight orb / firefly crystal dome
      cat.roundRect(ctx, -10, -6, 20, 6, 2.5);
      ctx.fillStyle = lvl === 14 ? "#D4B69C" : "#9E92BA"; ctx.fill(); ctx.stroke();
      const domeCol = lvl === 14 ? "#E6F2FC"
        : lvl === 17 ? "#EBF6E6"
        : lvl === 28 ? "#EAE0FA"
        : "#68749E";
      ctx.fillStyle = domeCol;
      ctx.beginPath(); ctx.arc(0, -16, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (lvl === 14) {
        // Tiny snow pine tree inside snowglobe
        ctx.fillStyle = "#8EB298";
        ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(-5.5, -10); ctx.lineTo(5.5, -10); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath(); ctx.arc(-4, -18, 1.3, 0, Math.PI * 2); ctx.arc(4, -20, 1.2, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = "#FCE794";
        const pulse = 0.65 + 0.35 * Math.sin(t * 3);
        ctx.globalAlpha = pulse;
        cat.drawStar(ctx, 0, -16, 5.2);
        ctx.globalAlpha = 1;
      }
    } else if (lvl === 21 || lvl === 24 || lvl === 27) {
      if (lvl === 24) {
        // Mini lo-fi turntable / speaker box on counter corner
        cat.roundRect(ctx, -11, -18, 22, 18, 4);
        ctx.fillStyle = "#DF9C8E"; ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#5A4A46"; ctx.beginPath(); ctx.arc(0, -9, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FCE4A4"; ctx.beginPath(); ctx.arc(0, -9, 2.2, 0, Math.PI * 2); ctx.fill();
      } else if (lvl === 27) {
        // Mini brass tabletop globe on arc stand
        ctx.fillStyle = "#DFBA74"; cat.roundRect(ctx, -8, -4, 16, 4, 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#B88C42"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(0, -15, 11, -0.8, Math.PI * 0.75); ctx.stroke();
        ctx.fillStyle = "#BCE0F4"; ctx.strokeStyle = "#523B31"; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.arc(0, -15, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#A9CCA3"; ctx.beginPath(); ctx.arc(-2, -16, 3.5, 0, Math.PI * 2); ctx.fill();
      } else {
        // Classic brass railway service bell!
        cat.roundRect(ctx, -12, -5, 24, 5, 2.5);
        ctx.fillStyle = "#8C6245"; ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#F4CF70";
        ctx.beginPath(); ctx.arc(0, -5, 10, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#C99A40"; cat.roundRect(ctx, -3, -18, 6, 3.5, 1.5); ctx.fill(); ctx.stroke();
      }
    } else if (lvl === 31) {
      cat.roundRect(ctx, -12, -11, 24, 11, 2.5); ctx.fillStyle = "#FFFDF7"; ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-11, -10); ctx.lineTo(0, -4); ctx.lineTo(11, -10); ctx.stroke();
      ctx.fillStyle = "#E47E8C"; ctx.beginPath(); ctx.arc(0, -4, 3, 0, Math.PI * 2); ctx.fill();
      cat.roundRect(ctx, -10, -17, 20, 6, 2); ctx.fillStyle = "#D8E8F4"; ctx.fill(); ctx.stroke();
    } else if (lvl === 32) {
      ctx.fillStyle = "#EAD1AA";
      ctx.beginPath(); ctx.moveTo(-12, -11); ctx.lineTo(12, -11); ctx.lineTo(9, 0); ctx.lineTo(-9, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      [[-5, -13, "#E8ACA4"], [5, -13, "#B8CEB2"], [0, -17, "#FCE4A4"]].forEach(([bx, by, col]) => {
        ctx.fillStyle = col; ctx.beginPath(); ctx.arc(bx, by, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
    } else if (lvl === 33) {
      cat.roundRect(ctx, -13, -9, 26, 9, 2.5); ctx.fillStyle = "#FFFDF5"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#A9C4EC"; ctx.beginPath(); ctx.arc(-4, -5, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#C9A55A"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(5, -15, 5.2, 0, Math.PI * 2); ctx.moveTo(9, -11); ctx.lineTo(13, -7); ctx.stroke();
    } else if (lvl === 34) {
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.moveTo(-9, -16); ctx.lineTo(9, -16); ctx.lineTo(7, 0); ctx.lineTo(-7, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E89AA4"; ctx.fillRect(-5, -15, 2.8, 14); ctx.fillRect(1.5, -15, 2.8, 14);
      ctx.fillStyle = "#FCE9B4";
      [[-4, -18], [0, -21], [4, -18]].forEach(([px, py]) => { ctx.beginPath(); ctx.arc(px, py, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
    } else if (lvl === 35) {
      cat.roundRect(ctx, -11, -5, 22, 5, 2); ctx.fillStyle = "#9C785C"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5BEC8";
      ctx.beginPath(); ctx.moveTo(-10, -6); ctx.lineTo(0, -20); ctx.lineTo(10, -6); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (lvl === 36) {
      ctx.fillStyle = "#F7EFE2";
      ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(-5, -18); ctx.lineTo(5, -18); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.save(); ctx.translate(0, -16); ctx.rotate(t * 1.1);
      ctx.strokeStyle = "#7EA4CE"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.moveTo(0, -9); ctx.lineTo(0, 9); ctx.stroke();
      ctx.restore();
    } else if (lvl === 37) {
      cat.roundRect(ctx, -8, -5, 16, 5, 2); ctx.fillStyle = "#DFBA74"; ctx.fill(); ctx.stroke();
      const g = ctx.createLinearGradient(-8, -22, 8, -6);
      g.addColorStop(0, "#F5BED2"); g.addColorStop(0.5, "#FCE6A2"); g.addColorStop(1, "#BCE3EC");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -14, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (lvl === 38) {
      cat.roundRect(ctx, -8, -19, 16, 19, 4); ctx.fillStyle = "#E8A6B6"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF4B8"; ctx.globalAlpha = 0.72 + 0.25 * Math.sin(t * 3);
      cat.roundRect(ctx, -5, -15, 10, 11, 2.5); ctx.fill(); ctx.globalAlpha = 1;
    } else if (lvl === 39) {
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.moveTo(-9, -11); ctx.lineTo(9, -11); ctx.lineTo(7, 0); ctx.lineTo(-7, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8EB884"; ctx.beginPath(); ctx.arc(0, -17, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F49E58";
      [[-4, -18], [4, -16], [0, -22]].forEach(([ox, oy]) => { ctx.beginPath(); ctx.arc(ox, oy, 2.5, 0, Math.PI * 2); ctx.fill(); });
    } else if (lvl >= 40) {
      cat.roundRect(ctx, -11, -13, 22, 13, 5);
      ctx.fillStyle = "#FFF9FD"; ctx.fill(); ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "#F6D473"; cat.drawStar(ctx, 0, -21 + Math.sin(t * 3) * 1.6, 5.5);
    } else {
      // Lv.20 & Lv.30 — Gilded rose chalice (Lv.20) OR crystal wind-up music box (Lv.30)
      cat.roundRect(ctx, -11, -13, 22, 13, 4);
      ctx.fillStyle = lvl === 30 ? "#F7E2EE" : "#FFF8E4"; ctx.fill();
      ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.6; ctx.stroke();
      if (lvl === 30) {
        // Golden wind-up key & spinning mini swan/note on top
        ctx.fillStyle = "#F5CF6B";
        ctx.beginPath(); ctx.arc(13, -7, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        cat.drawStar(ctx, 0, -21 + Math.sin(t * 3) * 1.5, 5.5);
      } else {
        ctx.fillStyle = "#F2A8BC";
        ctx.beginPath(); ctx.arc(-4, -18, 4.2, 0, Math.PI * 2); ctx.arc(4, -18, 4.2, 0, Math.PI * 2); ctx.arc(0, -22, 4.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    ctx.restore();
    return true;
  }

  function drawWallShelf(ctx, x, y, t, theme) {
    const cat = getCat();
    const lvl = Number((theme && theme.level) || 1);
    if (lvl <= 1) return false; // Lv.1 giữ kệ 3 hũ mặc định

    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    // Shelf board tinted to theme
    const boardCol = (lvl === 20 || lvl === 30 || lvl >= 40) ? "#F4DFA8"
      : [10, 19, 28].includes(lvl) ? "#D5CCE4"
      : [5, 12, 14, 22].includes(lvl) ? "#E4EEF4"
      : [2, 15, 17].includes(lvl) ? "#DAE6D2"
      : "#E7D2B6";
    const strokeCol = (lvl === 20 || lvl === 30 || lvl >= 40) ? "#C29642" : "#9E846E";

    cat.roundRect(ctx, x - 36, y, 72, 7, 3.5);
    ctx.fillStyle = boardCol; ctx.fill();
    ctx.strokeStyle = strokeCol; ctx.lineWidth = 1.3; ctx.stroke();

    if ([2, 6, 13, 29].includes(lvl)) {
      // Japanese tea caddy + chawan cup + small teapot
      cat.roundRect(ctx, x - 28, y - 18, 14, 18, 3.5);
      ctx.fillStyle = lvl === 6 ? "#F5C4D2" : "#B8D6B0"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C9A882"; ctx.fillRect(x - 27, y - 14, 12, 4);
      // Teapot in center
      ctx.fillStyle = lvl === 13 ? "#D98C78" : "#FFFDF8";
      ctx.beginPath(); ctx.ellipse(x + 2, y - 8, 9.5, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(x + 2, y - 17, 2.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Tiny teacup on right
      cat.roundRect(ctx, x + 18, y - 11, 11, 11, 3);
      ctx.fillStyle = "#DCEAD8"; ctx.fill(); ctx.stroke();
    } else if ([4, 11, 16].includes(lvl)) {
      // Jam, honey & preserved citrus jars with paper labels
      const cols = lvl === 16 ? ["#FCE374", "#FFFDF8", "#B6D6EE"] : ["#F6CF70", "#EAA472", "#FCE7A9"];
      [-22, 0, 22].forEach((dx, i) => {
        cat.roundRect(ctx, x + dx - 7.5, y - 16 - (i === 1 ? 3 : 0), 15, 16 + (i === 1 ? 3 : 0), 4.5);
        ctx.fillStyle = cols[i]; ctx.fill(); ctx.stroke();
        cat.roundRect(ctx, x + dx - 6, y - 20 - (i === 1 ? 3 : 0), 12, 4, 2);
        ctx.fillStyle = "#FFFDF8"; ctx.fill(); ctx.stroke();
        ctx.fillStyle = "rgba(255, 253, 248, 0.85)";
        ctx.fillRect(x + dx - 4.5, y - 10, 9, 5);
      });
    } else if ([5, 12, 22].includes(lvl)) {
      // Coastal shelf: message bottle, scallop shell & mini sailboat
      cat.roundRect(ctx, x - 26, y - 16, 12, 16, 4);
      ctx.fillStyle = "#D2EEF5"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#D4B082"; ctx.fillRect(x - 23, y - 20, 6, 4);
      // Shell
      ctx.fillStyle = "#FBE0CC";
      ctx.beginPath(); ctx.arc(x, y - 1, 9, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Mini sailboat figurine
      ctx.fillStyle = "#9FCFD9";
      ctx.beginPath(); ctx.moveTo(x + 15, y - 5); ctx.lineTo(x + 31, y - 5); ctx.lineTo(x + 28, y); ctx.lineTo(x + 18, y); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.moveTo(x + 23, y - 19); ctx.lineTo(x + 30, y - 6); ctx.lineTo(x + 23, y - 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if ([8, 9, 23].includes(lvl)) {
      // Row of cozy pastel books + mini hourglass
      const bCols = ["#E5B6BE", "#B8D1E2", "#C9DFC4", "#F6DCA0"];
      bCols.forEach((c, i) => {
        const bx = x - 28 + i * 9.5;
        const bh = 16 + (i % 2) * 4;
        cat.roundRect(ctx, bx, y - bh, 8.5, bh, 2);
        ctx.fillStyle = c; ctx.fill(); ctx.stroke();
      });
      // Mini hourglass on right
      const hx = x + 22;
      ctx.fillStyle = "#F7E5B4";
      ctx.beginPath(); ctx.moveTo(hx - 6, y - 17); ctx.lineTo(hx + 6, y - 17); ctx.lineTo(hx, y - 9); ctx.lineTo(hx + 6, y - 1); ctx.lineTo(hx - 6, y - 1); ctx.lineTo(hx, y - 9); ctx.closePath();
      ctx.fill(); ctx.stroke();
    } else if ([10, 19, 28].includes(lvl)) {
      // Celestial alchemy flasks & crystal cluster
      ctx.fillStyle = "#C9B6EB";
      ctx.beginPath(); ctx.arc(x - 20, y - 8, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillRect(x - 22.5, y - 20, 5, 5); ctx.strokeRect(x - 22.5, y - 20, 5, 5);
      // Conical starry flask
      ctx.fillStyle = "#B6E2E8";
      ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.lineTo(x + 7, y); ctx.lineTo(x + 2.5, y - 16); ctx.lineTo(x - 2.5, y - 16); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Glowing crystal spikes
      ctx.fillStyle = "#F6D473";
      ctx.beginPath(); ctx.moveTo(x + 16, y); ctx.lineTo(x + 21, y - 18); ctx.lineTo(x + 26, y); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (lvl === 14) {
      // Winter cocoa mugs & mini frosted pine
      ctx.fillStyle = "#E899A4"; cat.roundRect(ctx, x - 27, y - 13, 12, 13, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#B8CCE3"; cat.roundRect(ctx, x - 10, y - 13, 12, 13, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8EB298";
      ctx.beginPath(); ctx.moveTo(x + 20, y - 22); ctx.lineTo(x + 11, y); ctx.lineTo(x + 29, y); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (lvl === 18 || lvl === 24) {
      if (lvl === 24) {
        // Vinyl record sleeves leaning on shelf + mini retro speaker
        [["#F4B8C4", -26], ["#FCE29A", -15], ["#B6D6E8", -4]].forEach(([c, dx]) => {
          ctx.fillStyle = c; cat.roundRect(ctx, x + dx, y - 18, 12, 18, 2); ctx.fill(); ctx.stroke();
        });
        ctx.fillStyle = "#D49B8A"; cat.roundRect(ctx, x + 15, y - 15, 14, 15, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#5A4A46"; ctx.beginPath(); ctx.arc(x + 22, y - 7.5, 4, 0, Math.PI * 2); ctx.fill();
      } else {
        // Carnival candy jars packed with pastel bonbons
        [["#F5BBD2", -22], ["#FCE494", 0], ["#BDD8F2", 22]].forEach(([c, dx]) => {
          ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(x + dx, y - 9, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + dx - 2.5, y - 7, 3, 0, Math.PI * 2); ctx.arc(x + dx + 2.5, y - 8, 3, 0, Math.PI * 2); ctx.fill();
        });
      }
    } else if (lvl === 20 || lvl === 30) {
      // Royal gilded teacups & crown/music-note display
      ctx.fillStyle = "#FFF8E4";
      cat.roundRect(ctx, x - 27, y - 11, 13, 11, 3); ctx.fill(); ctx.stroke();
      cat.roundRect(ctx, x + 14, y - 11, 13, 11, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5CF6B";
      ctx.beginPath();
      ctx.moveTo(x - 7, y); ctx.lineTo(x - 9, y - 12); ctx.lineTo(x - 3, y - 7);
      ctx.lineTo(x, y - 16); ctx.lineTo(x + 3, y - 7); ctx.lineTo(x + 9, y - 12); ctx.lineTo(x + 7, y);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (lvl === 21 || lvl === 27) {
      // Vintage mini leather suitcase + brass telescope/compass
      ctx.fillStyle = "#C99672"; cat.roundRect(ctx, x - 28, y - 15, 22, 15, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4CF70"; ctx.fillRect(x - 24, y - 15, 3, 15); ctx.fillRect(x - 13, y - 15, 3, 15);
      // Brass compass dome
      ctx.fillStyle = "#E8C372"; ctx.beginPath(); ctx.arc(x + 16, y - 9, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8"; ctx.beginPath(); ctx.arc(x + 16, y - 9, 5.8, 0, Math.PI * 2); ctx.fill();
    } else if (lvl === 25 || lvl === 26) {
      // Handcrafted ceramic vases & mini cactus
      ctx.fillStyle = "#DF9C82"; ctx.beginPath(); ctx.ellipse(x - 20, y - 9, 7, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5E2C8"; cat.roundRect(ctx, x - 6, y - 18, 12, 18, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#95BC8E"; cat.roundRect(ctx, x + 16, y - 15, 10, 15, 5); ctx.fill(); ctx.stroke();
    } else if (lvl === 31 || lvl === 32) {
      if (lvl === 31) {
        ctx.fillStyle = "#E8C69E"; cat.roundRect(ctx, x - 28, y - 14, 18, 14, 2.5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FFFDF7"; cat.roundRect(ctx, x - 5, y - 11, 16, 11, 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#E47E8C"; cat.roundRect(ctx, x + 16, y - 15, 11, 15, 3); ctx.fill(); ctx.stroke();
      } else {
        [["#E8ACA4", -20], ["#FCE4A4", 0], ["#B8CEB2", 20]].forEach(([c, dx]) => {
          ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x + dx, y - 8, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
      }
    } else if (lvl === 33 || lvl === 34 || lvl === 35) {
      const cols = lvl === 33 ? ["#D8E8D0", "#FCE6A2", "#D8C4F2"]
        : lvl === 34 ? ["#6E627C", "#E89AA8", "#FCE4A4"]
        : ["#95AFCB", "#F5BEC8", "#FFFDF7"];
      cat.roundRect(ctx, x - 26, y - 15, 14, 15, 3.5); ctx.fillStyle = cols[0]; ctx.fill(); ctx.stroke();
      ctx.fillStyle = cols[1]; ctx.beginPath(); ctx.arc(x, y - 9, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      cat.roundRect(ctx, x + 14, y - 14, 14, 14, 3.5); ctx.fillStyle = cols[2]; ctx.fill(); ctx.stroke();
    } else if (lvl === 36 || lvl === 37) {
      const cols = lvl === 36 ? ["#9BBCE0", "#FFFDF9", "#FCE59E"] : ["#F5BED2", "#FCE6A2", "#BCE3EC"];
      [[-20, 14], [0, 18], [20, 13]].forEach(([dx, h], i) => {
        ctx.fillStyle = cols[i]; cat.roundRect(ctx, x + dx - 6, y - h, 12, h, 3); ctx.fill(); ctx.stroke();
      });
    } else if (lvl === 38 || lvl === 39) {
      ctx.fillStyle = lvl === 38 ? "#E8A6B6" : "#F8CE78"; cat.roundRect(ctx, x - 26, y - 14, 14, 14, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = lvl === 38 ? "#FFFDFB" : "#F49E58"; ctx.beginPath(); ctx.arc(x, y - 9, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = lvl === 38 ? "#B8D2E8" : "#8EB884"; cat.roundRect(ctx, x + 14, y - 13, 13, 13, 4); ctx.fill(); ctx.stroke();
    } else if (lvl >= 40) {
      ctx.fillStyle = "#FFF9FD"; ctx.beginPath(); ctx.arc(x - 20, y - 8, 8, 0, Math.PI * 2); ctx.arc(x + 20, y - 8, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F6D473"; cat.drawStar(ctx, x, y - 11, 7.2);
    } else {
      // Lv.3, 7, 15, 17: Botanical herb jars + tiny flowers
      const c1 = lvl === 7 ? "#D8C6EC" : "#F7DFE4";
      const c2 = lvl === 17 ? "#FCE89A" : "#DCEAD8";
      cat.roundRect(ctx, x - 26, y - 17, 14, 17, 4); ctx.fillStyle = c1; ctx.fill(); ctx.stroke();
      cat.roundRect(ctx, x - 6, y - 14, 14, 14, 4); ctx.fillStyle = c2; ctx.fill(); ctx.stroke();
      cat.roundRect(ctx, x + 14, y - 11, 13, 11, 3); ctx.fillStyle = "#E8C9B5"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = lvl === 7 ? "#C3A8E3" : "#95BC8E";
      ctx.beginPath(); ctx.arc(x + 20.5, y - 14, 5, 0, Math.PI * 2); ctx.fill();
    }

    ctx.restore();
    return true;
  }

  function drawWallClock(ctx, x, y, t, theme) {
    const cat = getCat();
    const lvl = Number((theme && theme.level) || 1);
    if (lvl <= 1) return false; // Lv.1 giữ đồng hồ tròn kem mặc định

    ctx.save();
    ctx.globalAlpha = 0.88;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    const minAng = -Math.PI / 2 + (t * 0.08);
    const drawHands = (ink, len) => {
      ctx.strokeStyle = ink || "#8C715B";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x + len * 0.62, y - len * 0.42);
      ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(minAng) * len, y + Math.sin(minAng) * len);
      ctx.stroke();
    };

    if ([2, 6, 15, 29].includes(lvl)) {
      // Minimal rounded-square Japanese wooden clock
      cat.roundRect(ctx, x - 15, y - 15, 30, 30, 7);
      ctx.fillStyle = "#FFFDF8"; ctx.fill();
      ctx.strokeStyle = "#A98A6E"; ctx.lineWidth = 2.2; ctx.stroke();
      drawHands("#7D6252", 8.5);
    } else if ([3, 18].includes(lvl)) {
      // Cute pastel cat-ear clock!
      ctx.fillStyle = lvl === 18 ? "#F5BBD2" : "#F4C2CE";
      ctx.strokeStyle = "#9C747E"; ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x - 13, y - 9); ctx.lineTo(x - 14, y - 21); ctx.lineTo(x - 4, y - 14); ctx.closePath();
      ctx.moveTo(x + 13, y - 9); ctx.lineTo(x + 14, y - 21); ctx.lineTo(x + 4, y - 14); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(x, y, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      drawHands("#8C626C", 8.5);
    } else if (lvl === 4 || lvl === 11) {
      // Honey hexagonal wooden clock
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 3;
        const px = x + Math.cos(a) * 16.5;
        const py = y + Math.sin(a) * 16.5;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = "#FFFBF0"; ctx.fill();
      ctx.strokeStyle = lvl === 11 ? "#C9885C" : "#CFA249"; ctx.lineWidth = 2.2; ctx.stroke();
      drawHands("#8C6538", 8.5);
    } else if ([5, 12, 22].includes(lvl)) {
      // Nautical ship-wheel clock with 4 little spokes!
      ctx.strokeStyle = "#8EB2C6"; ctx.lineWidth = 2.2;
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2 + Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a) * 14, y + Math.sin(a) * 14);
        ctx.lineTo(x + Math.cos(a) * 20, y + Math.sin(a) * 20);
        ctx.stroke();
      }
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(x, y, 14.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      drawHands("#5C7A8E", 8);
    } else if ([7, 8, 13, 25].includes(lvl)) {
      // Vintage mini pendulum wall clock (with swaying brass bob!)
      const pAng = Math.sin(t * 2.4) * 0.25;
      ctx.save();
      ctx.translate(x, y + 12); ctx.rotate(pAng);
      ctx.strokeStyle = "#C9A254"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 14); ctx.stroke();
      ctx.fillStyle = "#F5CF6B"; ctx.beginPath(); ctx.arc(0, 15, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      cat.roundRect(ctx, x - 14, y - 16, 28, 30, 8);
      ctx.fillStyle = "#DFC3A2"; ctx.fill();
      ctx.strokeStyle = "#8C6F56"; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(x, y - 2, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      drawHands("#6F5544", 6.5);
    } else if ([10, 17, 19, 28].includes(lvl)) {
      // Celestial night-blue crescent moon clock
      ctx.fillStyle = "#5B6894"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE79E";
      ctx.beginPath(); ctx.arc(x - 4, y - 3, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#5B6894";
      ctx.beginPath(); ctx.arc(x - 2, y - 4, 3.6, 0, Math.PI * 2); ctx.fill();
      drawHands("#FFF5CC", 8.5);
    } else if (lvl === 14) {
      // Cute snowy wooden cuckoo house clock
      ctx.fillStyle = "#D4B392"; ctx.strokeStyle = "#7D6252"; ctx.lineWidth = 1.8;
      ctx.fillRect(x - 13, y - 10, 26, 24); ctx.strokeRect(x - 13, y - 10, 26, 24);
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.moveTo(x - 17, y - 8); ctx.lineTo(x, y - 22); ctx.lineTo(x + 17, y - 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9"; ctx.beginPath(); ctx.arc(x, y + 2, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      drawHands("#6A5040", 5.5);
    } else if (lvl === 20 || lvl === 30) {
      // Royal gilded pocket-watch wall clock with crown ring
      ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(x, y - 19, 4, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#FFFBF0";
      ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5CF6B"; cat.drawStar(ctx, x, y - 10, 2.5);
      drawHands("#9C732C", 8.5);
    } else if (lvl === 24) {
      // Mini vinyl-record wall clock!
      ctx.fillStyle = "#5C4E4A"; ctx.strokeStyle = "#8C726A"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4B8C4"; ctx.beginPath(); ctx.arc(x, y, 6.2, 0, Math.PI * 2); ctx.fill();
      drawHands("#FFFDF9", 9);
    } else if (lvl === 21 || lvl === 27) {
      // Brass railway / clockwork gear clock
      ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 2.6;
      ctx.fillStyle = "#FFF9EC";
      ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(180, 140, 68, 0.45)"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2); ctx.stroke();
      drawHands("#6F5028", 8.5);
    } else if (lvl === 31 || lvl === 36) {
      ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = lvl === 31 ? "#9EC0D6" : "#7EA4CE"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = lvl === 31 ? "#E47E8C" : "#FCE49E"; ctx.beginPath(); ctx.arc(x, y - 11, 2.2, 0, Math.PI * 2); ctx.fill();
      drawHands("#526884", 8.5);
    } else if (lvl === 32 || lvl === 33 || lvl === 35) {
      ctx.fillStyle = "#FFFBF2";
      ctx.strokeStyle = lvl === 32 ? "#E2A69E" : lvl === 33 ? "#B8CEAC" : "#95AFCB"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 15.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      drawHands("#6E5448", 8.2);
    } else if (lvl === 34) {
      ctx.fillStyle = "#6E627C"; ctx.strokeStyle = "#E8C374"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(x, y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF8E4"; ctx.beginPath(); ctx.arc(x, y, 9.5, 0, Math.PI * 2); ctx.fill();
      drawHands("#6E5448", 7);
    } else if (lvl === 37) {
      ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 2.2;
      ["#F5BED2", "#FCE6A2", "#BCE3EC", "#D8C2F0"].forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, 15.5, i * Math.PI * 0.5, (i + 1) * Math.PI * 0.5); ctx.closePath(); ctx.fill(); ctx.stroke();
      });
      drawHands("#5C4332", 8.2);
    } else if (lvl === 38 || lvl === 39) {
      ctx.fillStyle = lvl === 38 ? "#FFF9FB" : "#FCE29E";
      ctx.strokeStyle = lvl === 38 ? "#E4B2BE" : "#F49E58"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(x, y, 15.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      drawHands("#6E5242", 8.2);
    } else if (lvl >= 40) {
      ctx.fillStyle = "#FFFDFB"; ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(x - 19, y, 6, 9, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(x + 19, y, 6, 9, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFBF2"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(x, y, 15.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F6D473"; cat.drawStar(ctx, x, y - 10, 2.6);
      drawHands("#9C732C", 8.5);
    } else {
      // Lv.9, 16, 23, 26: Tinted ceramic pastel clock matching theme awning
      ctx.fillStyle = "#FFFDF9";
      ctx.strokeStyle = (theme && theme.awningA) ? theme.awningA : "#B89E83";
      ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(x, y, 15.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      drawHands("#7D6252", 8.5);
    }

    ctx.restore();
    return true;
  }

  function drawTipJar(ctx, x, y, t, theme, sessionShards, tipJarPulse) {
    const cat = getCat();
    const lvl = Number((theme && theme.level) || 1);
    if (lvl <= 1) return false; // Lv.1 giữ lọ sao thủy tinh mặc định

    const scale = 1 + (tipJarPulse || 0) * 0.14;
    const count = Math.min(4, Math.max(1, Math.ceil(((sessionShards || 0) + 1) / 3)));

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    if ([2, 6, 13, 29].includes(lvl)) {
      // Lucky Maneki-Neko ceramic cat bank holding a golden coin!
      ctx.fillStyle = "#FFFDF9"; ctx.strokeStyle = "#6A5040"; ctx.lineWidth = 1.45;
      // Ears
      ctx.beginPath();
      ctx.moveTo(-8, -19); ctx.lineTo(-10, -27); ctx.lineTo(-3, -23); ctx.closePath();
      ctx.moveTo(8, -19); ctx.lineTo(10, -27); ctx.lineTo(3, -23); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Plump body
      cat.roundRect(ctx, -11, -23, 22, 23, 9); ctx.fill(); ctx.stroke();
      // Red collar & golden coin
      ctx.fillStyle = "#E5959F"; ctx.fillRect(-9, -13, 18, 3);
      ctx.fillStyle = "#F5CF6B";
      ctx.beginPath(); ctx.ellipse(0, -6.5, 5, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Happy eyes
      ctx.strokeStyle = "#523B31"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(-4, -17, 2, Math.PI, 0); ctx.stroke();
      ctx.beginPath(); ctx.arc(4, -17, 2, Math.PI, 0); ctx.stroke();
    } else if (lvl === 4 || lvl === 11) {
      // Golden honey-pot tip urn
      ctx.fillStyle = "#F6D98E"; ctx.strokeStyle = "#7D6252"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(0, -11, 12, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      cat.roundRect(ctx, -8, -24, 16, 4.5, 2); ctx.fillStyle = "#DFB35C"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8"; cat.drawStar(ctx, 0, -11, 5.2);
    } else if ([5, 12, 22].includes(lvl)) {
      // Open pastel clam-shell treasure box brimming with golden stars!
      ctx.fillStyle = "#F5DCE2"; ctx.strokeStyle = "#7D6252"; ctx.lineWidth = 1.45;
      ctx.beginPath(); ctx.arc(0, -10, 12, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4CF74";
      for (let i = 0; i < count; i++) cat.drawStar(ctx, -5 + i * 3.5, -10, 3.6);
      ctx.fillStyle = "#FCEAEF";
      cat.roundRect(ctx, -12, -9, 24, 9, 4); ctx.fill(); ctx.stroke();
    } else if (lvl === 18) {
      // Mini gumball dispenser dome filled with pastel stars!
      ctx.fillStyle = "#F4B4CC"; ctx.strokeStyle = "#7D6252"; ctx.lineWidth = 1.45;
      ctx.beginPath(); ctx.moveTo(-9, -10); ctx.lineTo(9, -10); ctx.lineTo(11, 0); ctx.lineTo(-11, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255, 253, 249, 0.88)";
      ctx.beginPath(); ctx.arc(0, -19, 10.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5CF6B";
      for (let i = 0; i < count; i++) cat.drawStar(ctx, -4 + (i % 2) * 8, -16 - Math.floor(i / 2) * 6, 3.6);
    } else if ([10, 17, 19, 28].includes(lvl)) {
      // Glowing starlight potion jar with cork stopper
      ctx.fillStyle = "rgba(232, 224, 252, 0.85)"; ctx.strokeStyle = "#625478"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, -11, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      cat.roundRect(ctx, -5.5, -26, 11, 5, 2); ctx.fillStyle = "#D4B186"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE78A";
      for (let i = 0; i < count; i++) cat.drawStar(ctx, -4 + (i % 2) * 8, -8 - Math.floor(i / 2) * 6, 3.8);
    } else if (lvl === 20 || lvl === 30) {
      // Royal gilded velvet treasure chest!
      cat.roundRect(ctx, -12, -19, 24, 19, 5);
      ctx.fillStyle = lvl === 30 ? "#F4D4E4" : "#E8A6B6"; ctx.fill();
      ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = "#F5CF6B"; ctx.fillRect(-12, -12, 24, 3);
      cat.drawStar(ctx, 0, -10.5, 4.5);
    } else if (lvl === 21 || lvl === 27) {
      // Brass-strapped railway / airship coin box
      cat.roundRect(ctx, -12, -20, 24, 20, 4);
      ctx.fillStyle = "#D4A378"; ctx.fill();
      ctx.strokeStyle = "#6A4C35"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#F4CF70"; ctx.fillRect(-12, -13, 24, 3);
      ctx.beginPath(); ctx.arc(0, -11.5, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (lvl === 25 || lvl === 26) {
      // Hand-painted terracotta tip jar
      ctx.fillStyle = "#DF9C82"; ctx.strokeStyle = "#6A4A3C"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(0, -11, 11, 11.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#FFFDF8"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-9, -11); ctx.lineTo(9, -11); ctx.stroke();
      ctx.fillStyle = "#FCE69E"; cat.drawStar(ctx, 0, -11, 4.2);
    } else if (lvl === 31) {
      cat.roundRect(ctx, -11, -21, 22, 21, 5); ctx.fillStyle = "#9EC0D6"; ctx.fill(); ctx.strokeStyle = "#4E6278"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#FFFDF8"; ctx.fillRect(-7, -15, 14, 3);
      ctx.fillStyle = "#E47E8C"; ctx.beginPath(); ctx.arc(0, -7, 3.2, 0, Math.PI * 2); ctx.fill();
    } else if (lvl === 32 || lvl === 34) {
      cat.roundRect(ctx, -12, -19, 24, 19, 5);
      ctx.fillStyle = lvl === 32 ? "#E8ACA4" : "#DF98A4"; ctx.fill();
      ctx.strokeStyle = "#6E4A50"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#FCE69E"; cat.drawStar(ctx, 0, -9.5, 4.5);
    } else if (lvl === 33 || lvl === 37) {
      cat.roundRect(ctx, -11, -23, 22, 23, 6); ctx.fillStyle = "rgba(255, 252, 255, 0.85)"; ctx.fill();
      ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = "#FCE69E";
      for (let i = 0; i < count; i++) cat.drawStar(ctx, -4 + (i % 2) * 8, -7 - Math.floor(i / 2) * 6, 3.6);
    } else if (lvl === 35 || lvl === 36) {
      cat.roundRect(ctx, -11, -20, 22, 20, 4);
      ctx.fillStyle = lvl === 35 ? "#FAF5EB" : "#FFFDF9"; ctx.fill();
      ctx.strokeStyle = lvl === 35 ? "#95AFCB" : "#7EA4CE"; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.fillStyle = "#F5CF6B"; cat.drawStar(ctx, 0, -10, 4.4);
    } else if (lvl === 38 || lvl === 39) {
      ctx.fillStyle = lvl === 38 ? "#FFF5F8" : "#FCE29E"; ctx.strokeStyle = lvl === 38 ? "#B88C98" : "#B87236"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.arc(0, -12, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = lvl === 38 ? "#E8A6B6" : "#F49E58"; cat.drawStar(ctx, 0, -12, 4.2);
    } else if (lvl >= 40) {
      cat.roundRect(ctx, -13, -20, 26, 20, 6);
      ctx.fillStyle = "#FFF6FC"; ctx.fill();
      ctx.strokeStyle = "#CFA249"; ctx.lineWidth = 1.8; ctx.stroke();
      ctx.fillStyle = "#F6D473"; ctx.fillRect(-13, -12, 26, 3);
      cat.drawStar(ctx, 0, -10.5, 5);
    } else {
      // Lv.3, 7, 8, 9, 14, 15, 16, 23, 24: Theme-tinted ceramic star jar
      cat.roundRect(ctx, -11, -24, 22, 24, 6);
      ctx.fillStyle = "rgba(255, 253, 249, 0.88)"; ctx.fill();
      ctx.strokeStyle = "#7D6252"; ctx.lineWidth = 1.5; ctx.stroke();
      cat.roundRect(ctx, -9.5, -28, 19, 4.8, 2.2);
      ctx.fillStyle = (theme && theme.awningA) ? theme.awningA : "#DFC59D"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4CF74";
      for (let i = 0; i < count; i++) {
        cat.drawStar(ctx, -4 + (i % 2) * 8, -7 - Math.floor(i / 2) * 7, 3.8);
      }
    }

    if ((tipJarPulse || 0) > 0.1) {
      ctx.fillStyle = "#F4CF74";
      cat.drawStar(ctx, 13, -24 - (1 - tipJarPulse) * 10, 4.5);
    }

    ctx.restore();
    return true;
  }

  function drawCafeSign(ctx, x, y, theme) {
    const cat = getCat();
    const lvl = Number((theme && theme.level) || 1);
    const signText = (theme && theme.sign) || "✿ Mochi Café";
    const isGold = [10, 20, 21, 27, 30, 34, 37, 40].includes(lvl);

    ctx.save();
    ctx.strokeStyle = isGold ? "#CFA249" : "#BFA892";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x - 24, 24); ctx.lineTo(x - 24, y);
    ctx.moveTo(x + 24, 24); ctx.lineTo(x + 24, y);
    ctx.stroke();

    cat.roundRect(ctx, x - 49, y, 98, 28, isGold ? 11 : 9);
    ctx.fillStyle = isGold ? "#FFFBF0" : "#FFFDF9"; ctx.fill();
    ctx.strokeStyle = isGold ? "#CFA249" : ((theme && theme.awningA) ? theme.awningA : "#B69D84");
    ctx.lineWidth = isGold ? 2 : 1.8; ctx.stroke();

    // Subtle inner hairline for Lv.11+
    if (lvl >= 11) {
      ctx.strokeStyle = isGold ? "rgba(207, 162, 73, 0.42)" : "rgba(182, 157, 132, 0.35)";
      ctx.lineWidth = 0.9;
      cat.roundRect(ctx, x - 45.5, y + 3, 91, 22, 7);
      ctx.stroke();
    }

    ctx.font = '700 11px "Quicksand", sans-serif';
    ctx.fillStyle = isGold ? "#6B4E1B" : "#6F5544";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(signText, x, y + 14.5);
    ctx.restore();
    return true;
  }

  global.CozyCafeStations = {
    drawPastryCase,
    drawDrinkMachine,
    drawCornerProp,
    drawWallShelf,
    drawWallClock,
    drawTipJar,
    drawCafeSign
  };
})(window);
