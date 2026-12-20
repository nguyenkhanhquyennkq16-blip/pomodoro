/* ============================================================================
   TIỆM BÁNH MOCHI — BỘ DỮ LIỆU & ĐỒ HỌA CHUYÊN BIỆT (Lv.1–Lv.40)
   - 20 cấp quán với bảng màu không gian & hiệu ứng thời tiết riêng biệt
   - 32 nhân vật khách thú cưng vẽ tay (12 gốc + 20 mở khóa mới)
   - 32 món bánh & đồ uống vẽ tay chi tiết (12 gốc + 20 mở khóa mới)
   - Dùng chung cho cả Canvas Tiệm Bánh và Sổ Bộ Sưu Tập (Album)
   ============================================================================ */
(function (global) {
  const CAFE_LEVELS = [
    {
      level: 1, xp: 0, icon: "🌸", name: "Tiệm Bánh Hoa Sớm", sign: "✿ Mochi Café",
      desc: "Sáng sớm trong lành với hương bánh nướng thơm lừng.",
      weather: "none", windowStyle: "arch_bloom",
      wall: "#FDF8EF", stripe: "rgba(227,215,198,0.22)", wainscot: "rgba(235,222,203,0.35)",
      awningA: "#F3CAD2", awningB: "#FFFDF8",
      skyTop: "#E3F0FC", skyMid: "#F4F1FA", skyBot: "#FBEFE6", hill: "rgba(182,211,178,0.48)",
      lampA: "#FCE8B4", lampB: "#F6D3DB", counterTop: "#F2E4D0", counterBody: "#E1C7A8"
    },
    {
      level: 2, xp: 12, icon: "🌿", name: "Góc Trà Lá Xanh", sign: "✿ Matcha Nook",
      desc: "Nắng mai dịu mát cùng sắc xanh bạc hà và mùi trà mới.",
      weather: "leaf", windowStyle: "shoji",
      wall: "#F7FAF3", stripe: "rgba(195,219,190,0.22)", wainscot: "rgba(218,233,212,0.38)",
      awningA: "#C5DFC0", awningB: "#FFFDF8",
      skyTop: "#DCF0EC", skyMid: "#EEF7F0", skyBot: "#FAF5E8", hill: "rgba(155,198,150,0.52)",
      lampA: "#E7F2D4", lampB: "#FCE8B4", counterTop: "#EFE5D2", counterBody: "#DAC3A5"
    },
    {
      level: 3, xp: 26, icon: "🍓", name: "Vườn Dâu Nắng Mai", sign: "✿ Berry Bakery",
      desc: "Tiệm kem hồng dâu rực rỡ, ngọt ngào từng góc nhỏ.",
      weather: "petal", windowStyle: "bay_curtain",
      wall: "#FEF6F7", stripe: "rgba(242,204,212,0.24)", wainscot: "rgba(244,218,223,0.36)",
      awningA: "#F2B6C4", awningB: "#FFFDF8",
      skyTop: "#E8EFFC", skyMid: "#FCEBF0", skyBot: "#FFF2E2", hill: "rgba(188,214,179,0.48)",
      lampA: "#FAD2DC", lampB: "#FDE7B8", counterTop: "#F6E7DC", counterBody: "#E5C8BA"
    },
    {
      level: 4, xp: 44, icon: "🍯", name: "Tiệm Mật Ong Ấm", sign: "✿ Honey Bake",
      desc: "Ánh bơ vàng ấm áp như mẻ bánh kếch vừa tưới mật ong.",
      weather: "sparkle", windowStyle: "hex_honey",
      wall: "#FEFBF0", stripe: "rgba(240,219,165,0.24)", wainscot: "rgba(242,226,184,0.36)",
      awningA: "#F2D58E", awningB: "#FFFDF8",
      skyTop: "#E6F1FA", skyMid: "#FDF6DF", skyBot: "#FCE8C8", hill: "rgba(189,209,158,0.48)",
      lampA: "#FBE39E", lampB: "#F6D3B8", counterTop: "#F3E2C5", counterBody: "#DFC092"
    },
    {
      level: 5, xp: 66, icon: "☁️", name: "Quán Mây Xanh Biếc", sign: "✿ Cloud Café",
      desc: "Bầu trời xanh pastel cao vút với những cụm mây bồng bềnh.",
      weather: "cloud", windowStyle: "round_porthole",
      wall: "#F5F9FC", stripe: "rgba(194,215,235,0.23)", wainscot: "rgba(214,229,242,0.36)",
      awningA: "#BFD6EA", awningB: "#FFFDF9",
      skyTop: "#CBE3F9", skyMid: "#E6F2FC", skyBot: "#FAF6F0", hill: "rgba(176,208,196,0.46)",
      lampA: "#DCEAF7", lampB: "#FCE9BE", counterTop: "#EFE8DC", counterBody: "#D7C9B8"
    },
    {
      level: 6, xp: 92, icon: "🌺", name: "Hẻm Anh Đào Bay", sign: "✿ Sakura Tea",
      desc: "Cánh hoa anh đào rơi nhẹ ngoài ô cửa vòm mỗi độ xuân.",
      weather: "sakura", windowStyle: "shoji_round",
      wall: "#FDF6F8", stripe: "rgba(241,203,215,0.23)", wainscot: "rgba(238,216,223,0.36)",
      awningA: "#F5C2D1", awningB: "#FFF9FB",
      skyTop: "#E8ECF9", skyMid: "#FBE6EE", skyBot: "#FFF4EA", hill: "rgba(229,185,198,0.44)",
      lampA: "#F9D6E0", lampB: "#FBE8BE", counterTop: "#F2E2D8", counterBody: "#DEC1B4"
    },
    {
      level: 7, xp: 122, icon: "🪻", name: "Tiệm Oải Hương Tím", sign: "✿ Lilac Oven",
      desc: "Sắc tím oải hương dịu êm và hương bánh quy thoang thoảng.",
      weather: "sparkle", windowStyle: "french_double",
      wall: "#F9F6FC", stripe: "rgba(216,204,235,0.24)", wainscot: "rgba(226,216,240,0.38)",
      awningA: "#D4C4E6", awningB: "#FFFDFB",
      skyTop: "#DCE3F7", skyMid: "#EFE7F8", skyBot: "#FBF0EE", hill: "rgba(186,184,218,0.46)",
      lampA: "#E4D7F4", lampB: "#FCE6BD", counterTop: "#EFE6DF", counterBody: "#D7C4B8"
    },
    {
      level: 8, xp: 156, icon: "🌅", name: "Hoàng Hôn Cam Đào", sign: "✿ Sunset Bar",
      desc: "Nắng chiều cam đào trải dài qua khung cửa, đèn vàng lung linh.",
      weather: "petal", windowStyle: "bay_curtain",
      wall: "#FDF5ED", stripe: "rgba(240,203,174,0.24)", wainscot: "rgba(238,211,189,0.38)",
      awningA: "#F1BC9B", awningB: "#FFFBF5",
      skyTop: "#DFC8E8", skyMid: "#F8CBB6", skyBot: "#FCE5B6", hill: "rgba(214,170,152,0.45)",
      lampA: "#FAD3A8", lampB: "#F6C2C7", counterTop: "#F1DDCB", counterBody: "#D9B89C"
    },
    {
      level: 9, xp: 194, icon: "🌧️", name: "Ngày Mưa Cà Phê", sign: "✿ Rainy Mug",
      desc: "Mưa rơi tí tách ngoài hiên, bên trong ấm sực mùi ca cao.",
      weather: "rain", windowStyle: "cabin_pane",
      wall: "#F4F6F7", stripe: "rgba(193,206,214,0.23)", wainscot: "rgba(210,219,224,0.38)",
      awningA: "#AFC2D1", awningB: "#FAF8F4",
      skyTop: "#B7C9D9", skyMid: "#D3DFE8", skyBot: "#E8ECEF", hill: "rgba(154,179,172,0.48)",
      lampA: "#FBE2A4", lampB: "#F5D2B5", counterTop: "#E8DDD0", counterBody: "#CBB8A4"
    },
    {
      level: 10, xp: 236, icon: "🌙", name: "Tiệm Bánh Trăng Sao", sign: "✿ Starry Café",
      desc: "Đêm trăng dịu êm, những vì sao lấp lánh sau khung cửa vòm.",
      weather: "stars", windowStyle: "gothic_star",
      wall: "#F5F2F8", stripe: "rgba(202,194,224,0.24)", wainscot: "rgba(215,209,232,0.36)",
      awningA: "#B8B6DB", awningB: "#FAF7F2",
      skyTop: "#49567A", skyMid: "#6D799E", skyBot: "#A59DBB", hill: "rgba(92,104,136,0.58)",
      lampA: "#FCE59E", lampB: "#E2D5F5", counterTop: "#EBDFD4", counterBody: "#CDBBA9"
    },
    {
      level: 11, xp: 282, icon: "🍁", name: "Lò Bánh Lá Phong", sign: "✿ Maple Oven",
      desc: "Mùa thu vàng rực lá phong rơi nhẹ và bánh hạt dẻ thơm bùi.",
      weather: "autumn", windowStyle: "hex_honey",
      wall: "#FCF5EC", stripe: "rgba(229,195,163,0.24)", wainscot: "rgba(232,205,178,0.38)",
      awningA: "#E3A782", awningB: "#FDF8F0",
      skyTop: "#DDE7F2", skyMid: "#F7DFC4", skyBot: "#F9CCA8", hill: "rgba(209,154,116,0.5)",
      lampA: "#F8D59B", lampB: "#F0B99E", counterTop: "#ECD6BE", counterBody: "#CFAF8C"
    },
    {
      level: 12, xp: 332, icon: "🌊", name: "Tiệm Bánh Gió Biển", sign: "✿ Sea Breeze",
      desc: "Quán ven biển ngập nắng gió, mát lành hương kem muối biển.",
      weather: "bubble", windowStyle: "round_porthole",
      wall: "#F4FAFB", stripe: "rgba(181,220,228,0.24)", wainscot: "rgba(208,233,238,0.38)",
      awningA: "#9FCFD9", awningB: "#FFFDF9",
      skyTop: "#BFE4F5", skyMid: "#DFF4FA", skyBot: "#FAF1DC", hill: "rgba(135,196,214,0.48)",
      lampA: "#FCEAB8", lampB: "#C7E8EE", counterTop: "#F2E9D8", counterBody: "#DCC9AD"
    },
    {
      level: 13, xp: 386, icon: "🏮", name: "Phố Đêm Lồng Đèn", sign: "✿ Lantern Tea",
      desc: "Phố cổ lung linh ánh đèn lồng giấy và hương trà sen ấm áp.",
      weather: "lantern", windowStyle: "shoji_round",
      wall: "#FCF5EE", stripe: "rgba(235,196,178,0.23)", wainscot: "rgba(234,206,188,0.38)",
      awningA: "#E59FA3", awningB: "#FDF6E9",
      skyTop: "#5C5170", skyMid: "#8D6D82", skyBot: "#D9A497", hill: "rgba(122,94,112,0.55)",
      lampA: "#FBD292", lampB: "#F3AEA8", counterTop: "#ECDAC6", counterBody: "#CEB195"
    },
    {
      level: 14, xp: 444, icon: "❄️", name: "Tiệm Bánh Tuyết Rơi", sign: "✿ Snow Cocoa",
      desc: "Bông tuyết bay nhẹ ngoài cửa kính, trong nhà thơm bánh gừng.",
      weather: "snow", windowStyle: "cabin_pane",
      wall: "#F5F8FC", stripe: "rgba(202,217,236,0.24)", wainscot: "rgba(220,231,245,0.4)",
      awningA: "#B8CCE3", awningB: "#FFFFFF",
      skyTop: "#C2D8EF", skyMid: "#E1EDF8", skyBot: "#F7FAFD", hill: "rgba(232,240,249,0.82)",
      lampA: "#FDE7AE", lampB: "#F5CDD5", counterTop: "#EFE5DA", counterBody: "#D6C2B0"
    },
    {
      level: 15, xp: 506, icon: "🏡", name: "Nhà Kính Thảo Mộc", sign: "✿ Herb Glass",
      desc: "Vườn kính xanh mướt tràn nắng và ấm trà hoa cúc thanh tao.",
      weather: "leaf", windowStyle: "greenhouse",
      wall: "#F5FAF4", stripe: "rgba(182,214,178,0.23)", wainscot: "rgba(208,229,204,0.4)",
      awningA: "#A9CCA3", awningB: "#FAFDF8",
      skyTop: "#D3EFE9", skyMid: "#EAF7EE", skyBot: "#FBF6E6", hill: "rgba(138,189,138,0.54)",
      lampA: "#F7E7B2", lampB: "#CBE4C5", counterTop: "#ECE2CF", counterBody: "#D1BE9F"
    },
    {
      level: 16, xp: 572, icon: "🍋", name: "Sân Hiên Chanh Vàng", sign: "✿ Lemon Patio",
      desc: "Phong cách Địa Trung Hải tươi sáng với bánh tart chanh mát rượi.",
      weather: "sparkle", windowStyle: "french_double",
      wall: "#FEFCF2", stripe: "rgba(244,226,158,0.24)", wainscot: "rgba(222,235,244,0.36)",
      awningA: "#F3DA7B", awningB: "#FFFDF9",
      skyTop: "#BCE0F7", skyMid: "#E2F2FB", skyBot: "#FEF7DA", hill: "rgba(173,209,156,0.5)",
      lampA: "#FBE592", lampB: "#C4DFF2", counterTop: "#F3E9D4", counterBody: "#DDC7A3"
    },
    {
      level: 17, xp: 642, icon: "✨", name: "Rừng Đom Đóm Đêm", sign: "✿ Firefly Café",
      desc: "Đêm rừng thanh bình với ánh đom đóm vàng dịu ngoài hiên.",
      weather: "firefly", windowStyle: "arch_bloom",
      wall: "#F3F6F2", stripe: "rgba(190,208,192,0.23)", wainscot: "rgba(208,222,208,0.38)",
      awningA: "#9CBBA2", awningB: "#FAF8F2",
      skyTop: "#3F555E", skyMid: "#5D7A7E", skyBot: "#9AB3A4", hill: "rgba(74,104,92,0.62)",
      lampA: "#FBE394", lampB: "#CBE0C4", counterTop: "#E8DFCE", counterBody: "#CBBBA2"
    },
    {
      level: 18, xp: 716, icon: "🎠", name: "Tiệm Kẹo Hội Chợ", sign: "✿ Candy Fair",
      desc: "Không khí lễ hội kẹo bông ngọt ngào, sắc màu pastel rộn ràng.",
      weather: "confetti", windowStyle: "bay_curtain",
      wall: "#FEF7FA", stripe: "rgba(242,208,224,0.25)", wainscot: "rgba(232,220,242,0.36)",
      awningA: "#F4BDD4", awningB: "#FBF3D4",
      skyTop: "#D9E8FC", skyMid: "#F7E5F5", skyBot: "#FEF2D8", hill: "rgba(204,189,228,0.48)",
      lampA: "#F9CEE0", lampB: "#FCE6A4", counterTop: "#F5E7DD", counterBody: "#E1C7BC"
    },
    {
      level: 19, xp: 794, icon: "🌌", name: "Đài Thiên Văn Mochi", sign: "✿ Aurora Café",
      desc: "Dải cực quang pastel xanh tím uốn lượn ngay sau khung cửa.",
      weather: "aurora", windowStyle: "round_porthole",
      wall: "#F4F4FB", stripe: "rgba(196,204,234,0.24)", wainscot: "rgba(212,218,240,0.38)",
      awningA: "#A7B5DF", awningB: "#FAF8FD",
      skyTop: "#3B4A73", skyMid: "#5B819B", skyBot: "#9DC6C1", hill: "rgba(76,92,132,0.6)",
      lampA: "#D4EFF0", lampB: "#E6D4F7", counterTop: "#ECE5DF", counterBody: "#CEC1BE"
    },
    {
      level: 20, xp: 876, icon: "👑", name: "Hoàng Cung Bánh Ngọt", sign: "✿ Royal Mochi",
      desc: "Đỉnh cao nghệ thuật bánh ngọt — tiệm hoàng gia vàng kem lộng lẫy!",
      weather: "royal", windowStyle: "gothic_star",
      wall: "#FEFBF3", stripe: "rgba(236,214,162,0.26)", wainscot: "rgba(242,223,186,0.4)",
      awningA: "#EBC878", awningB: "#FFF9F2",
      skyTop: "#DDD7F6", skyMid: "#FBE5EA", skyBot: "#FEF3D0", hill: "rgba(222,194,168,0.46)",
      lampA: "#FCE39A", lampB: "#F5C6D2", counterTop: "#F6E7CA", counterBody: "#DEC08E"
    },
    {
      level: 21, xp: 960, icon: "🚂", name: "Toa Tàu Tốc Hành Bơ Sữa", sign: "✿ Milk Express",
      desc: "Toa ăn cổ điển viền đồng thau lướt êm qua thung lũng xanh rì.",
      weather: "cloud", windowStyle: "train_car",
      wall: "#FBF5EA", stripe: "rgba(218,195,162,0.25)", wainscot: "rgba(196,158,122,0.34)",
      awningA: "#C48A78", awningB: "#FFFBF2",
      skyTop: "#D3E7F7", skyMid: "#EAF3FA", skyBot: "#FAF2E2", hill: "rgba(155,193,148,0.52)",
      lampA: "#FBE09B", lampB: "#EBC6A4", counterTop: "#EEDCC5", counterBody: "#C9A582"
    },
    {
      level: 22, xp: 1050, icon: "🪸", name: "Thủy Cung San Hô Pha Lê", sign: "✿ Coral Glass",
      desc: "Phòng trà vòm kính dưới đáy đại dương ngắm sứa hồng và san hô.",
      weather: "bubble", windowStyle: "sub_dome",
      wall: "#F0F9FA", stripe: "rgba(168,218,226,0.24)", wainscot: "rgba(192,232,235,0.38)",
      awningA: "#8EC9D4", awningB: "#F8FEFF",
      skyTop: "#6BB6CE", skyMid: "#94D2DE", skyBot: "#C5EAEB", hill: "rgba(116,184,198,0.5)",
      lampA: "#C8F0EE", lampB: "#F7CED9", counterTop: "#E8F1EF", counterBody: "#B8D2D4"
    },
    {
      level: 23, xp: 1145, icon: "📚", name: "Thư Viện Gác Mái Mèo Cổ", sign: "✿ Cozy Library",
      desc: "Gác mái gỗ sồi ngập nắng chiều, hương giấy cũ quyện mùi cà phê.",
      weather: "pages", windowStyle: "attic_dormer",
      wall: "#FAF4EA", stripe: "rgba(212,196,174,0.24)", wainscot: "rgba(204,183,158,0.40)",
      awningA: "#9EB39A", awningB: "#FCF7EE",
      skyTop: "#DAE3F0", skyMid: "#F5E5D6", skyBot: "#FCE8CE", hill: "rgba(176,158,144,0.48)",
      lampA: "#FBE09E", lampB: "#DFC8A6", counterTop: "#E7D5BC", counterBody: "#C2A689"
    },
    {
      level: 24, xp: 1245, icon: "🎵", name: "Tiệm Đĩa Than Lo-Fi", sign: "✿ Vinyl Café",
      desc: "Giai điệu đĩa than xoay chậm giữa ánh hoàng hôn phố thị êm đềm.",
      weather: "music", windowStyle: "midcentury_wide",
      wall: "#FBF3EE", stripe: "rgba(232,194,178,0.24)", wainscot: "rgba(219,189,182,0.38)",
      awningA: "#DF9C8E", awningB: "#FDF8F3",
      skyTop: "#6E6591", skyMid: "#B68FA8", skyBot: "#F4C2AE", hill: "rgba(112,96,136,0.52)",
      lampA: "#FAD6A5", lampB: "#E6BBD0", counterTop: "#EEDAD0", counterBody: "#CCA99D"
    },
    {
      level: 25, xp: 1350, icon: "🏜️", name: "Ốc Đảo Xương Rồng Đêm", sign: "✿ Oasis Mirage",
      desc: "Lều vòm đất nung giữa ốc đảo trăng lên, thoang thoảng hương trà chà là.",
      weather: "stars", windowStyle: "moorish_arch",
      wall: "#FDF5EC", stripe: "rgba(235,198,166,0.24)", wainscot: "rgba(229,188,158,0.38)",
      awningA: "#E2A685", awningB: "#FFF9F0",
      skyTop: "#5C5B87", skyMid: "#A27F9D", skyBot: "#EFC1A3", hill: "rgba(222,175,134,0.55)",
      lampA: "#FCE2A4", lampB: "#F4BFA6", counterTop: "#F0DAC2", counterBody: "#D4AF8E"
    },
    {
      level: 26, xp: 1460, icon: "🏺", name: "Xưởng Gốm Đất Nung", sign: "✿ Clay Studio",
      desc: "Ánh nắng Địa Trung Hải rọi xuống kệ gốm men lốm đốm và bánh nướng bơ.",
      weather: "sparkle", windowStyle: "plaster_arch",
      wall: "#FBF6F0", stripe: "rgba(226,204,186,0.23)", wainscot: "rgba(224,199,180,0.36)",
      awningA: "#D9A28A", awningB: "#FFFDF9",
      skyTop: "#C6E2F5", skyMid: "#E6F2F8", skyBot: "#FAF1DC", hill: "rgba(176,196,154,0.5)",
      lampA: "#F9E2B0", lampB: "#E8C3B2", counterTop: "#EFE3D4", counterBody: "#D1B59E"
    },
    {
      level: 27, xp: 1575, icon: "🎈", name: "Đảo Bay Khí Cầu Cơ Khí", sign: "✿ Sky Clockwork",
      desc: "Xưởng bánh đồng thau bồng bềnh trên đảo bay giữa những thác mây.",
      weather: "gears", windowStyle: "airship_oval",
      wall: "#F6F8FC", stripe: "rgba(196,214,234,0.24)", wainscot: "rgba(224,209,186,0.36)",
      awningA: "#A7C7E3", awningB: "#FFFBF0",
      skyTop: "#B8DCF8", skyMid: "#DCF0FC", skyBot: "#FBF5E4", hill: "rgba(164,204,174,0.5)",
      lampA: "#FCE3A0", lampB: "#C7E0F5", counterTop: "#EFE4D1", counterBody: "#D4BE9B"
    },
    {
      level: 28, xp: 1695, icon: "🔮", name: "Tiệm Trà Thảo Mộc Giả Kim", sign: "✿ Potion Tea",
      desc: "Phòng trà pha lê tím phấn ủ những ấm trà hoa đổi màu lấp lánh.",
      weather: "firefly", windowStyle: "apothecary_diamond",
      wall: "#F7F3FB", stripe: "rgba(212,194,236,0.25)", wainscot: "rgba(215,200,236,0.38)",
      awningA: "#C5B0E4", awningB: "#FDFBFF",
      skyTop: "#4E4B78", skyMid: "#7A6FA0", skyBot: "#BDA9D6", hill: "rgba(116,102,150,0.55)",
      lampA: "#E7D4FA", lampB: "#FCE6A6", counterTop: "#ECE2F0", counterBody: "#C9B9D6"
    },
    {
      level: 29, xp: 1820, icon: "♨️", name: "Suối Khoáng Nóng Hoa Trà", sign: "✿ Onsen Steam",
      desc: "Hơi khoáng ấm áp bảng lảng bên gỗ bách hinoki và hoa trà đỏ mùa đông.",
      weather: "steam_onsen", windowStyle: "engawa_panoramic",
      wall: "#FAF7F1", stripe: "rgba(222,208,188,0.24)", wainscot: "rgba(214,196,170,0.40)",
      awningA: "#D9949A", awningB: "#FDFBF5",
      skyTop: "#C6D8E8", skyMid: "#E4EDF4", skyBot: "#F6EFE6", hill: "rgba(162,186,178,0.5)",
      lampA: "#FBE5B4", lampB: "#F3C8CC", counterTop: "#EEDEC6", counterBody: "#CEB593"
    },
    {
      level: 30, xp: 1950, icon: "🎼", name: "Bảo Tàng Hộp Nhạc Pha Lê", sign: "✿ Music Box",
      desc: "Tuyệt tác hộp nhạc pha lê vàng hồng — nơi mỗi chiếc bánh ngân vang giai điệu!",
      weather: "music", windowStyle: "musicbox_rosette",
      wall: "#FDF8FC", stripe: "rgba(235,212,232,0.26)", wainscot: "rgba(242,226,204,0.42)",
      awningA: "#E8C388", awningB: "#FFF7FB",
      skyTop: "#C6C9F2", skyMid: "#F2D8EC", skyBot: "#FEF2D2", hill: "rgba(208,192,226,0.48)",
      lampA: "#FCE5A2", lampB: "#F5CDE2", counterTop: "#F6E9D8", counterBody: "#DFC3A6"
    },
    {
      level: 31, xp: 2100, icon: "📮", name: "Bưu Cục Thư Tay Chim Bồ Câu", sign: "✿ Mailbird Post",
      desc: "Quán thư cổ thơm mùi giấy kem, nơi những lá thư pastel được niêm phong dấu sáp.",
      weather: "petal", windowStyle: "stamp_scallop",
      wall: "#FBF7F0", stripe: "rgba(182,206,222,0.24)", wainscot: "rgba(218,229,238,0.40)",
      awningA: "#9EC0D6", awningB: "#FFFDF8",
      skyTop: "#CBE3F5", skyMid: "#E6F1FA", skyBot: "#FBF0E4", hill: "rgba(165,196,178,0.48)",
      lampA: "#FCE6B0", lampB: "#F3C3CC", counterTop: "#F1E5D6", counterBody: "#D4BFA8"
    },
    {
      level: 32, xp: 2265, icon: "🧶", name: "Xưởng Len Mùa Đông Hygge", sign: "✿ Yarn & Stitch",
      desc: "Góc đan len ấm áp ngập cuộn len pastel, thơm mùi quế hồi và bánh cuộn khoai môn.",
      weather: "sparkle", windowStyle: "knit_clover",
      wall: "#FDF6F2", stripe: "rgba(229,188,176,0.24)", wainscot: "rgba(226,204,194,0.40)",
      awningA: "#E2A69E", awningB: "#FFFBF6",
      skyTop: "#D8E5F2", skyMid: "#F3E8E6", skyBot: "#FCEBD9", hill: "rgba(176,198,172,0.50)",
      lampA: "#FBE0A4", lampB: "#EBBFC2", counterTop: "#F0DFCF", counterBody: "#D4B8A3"
    },
    {
      level: 33, xp: 2445, icon: "🦋", name: "Xưởng Hoa Ép & Bướm Giấy", sign: "✿ Pressed Petal",
      desc: "Ánh nắng xuyên qua những khung kính ép hoa dại và cánh bướm lụa nhẹ tênh.",
      weather: "petal", windowStyle: "botanical_triptych",
      wall: "#FAF9F1", stripe: "rgba(202,216,188,0.24)", wainscot: "rgba(222,230,208,0.40)",
      awningA: "#B8CEAC", awningB: "#FFFDF7",
      skyTop: "#D7ECF5", skyMid: "#EEF6EA", skyBot: "#FCF4DF", hill: "rgba(164,199,154,0.50)",
      lampA: "#F7E7AF", lampB: "#D7CCF0", counterTop: "#EFE7D4", counterBody: "#D5C6A8"
    },
    {
      level: 34, xp: 2640, icon: "🎞️", name: "Rạp Chiếu Phim Mini Cổ Điển", sign: "✿ Pastel Cinema",
      desc: "Rạp bóng nhỏ rèm nhung hồng phấn, thơm nức mùi bắp rang caramel và soda kem bơ.",
      weather: "sparkle", windowStyle: "marquee_arch",
      wall: "#FDF5F5", stripe: "rgba(232,182,190,0.25)", wainscot: "rgba(224,180,188,0.38)",
      awningA: "#DF98A4", awningB: "#FFF7E2",
      skyTop: "#5C5C84", skyMid: "#9B86A8", skyBot: "#F0C4B4", hill: "rgba(116,100,136,0.52)",
      lampA: "#FCE29C", lampB: "#F4B8C4", counterTop: "#F2E2D4", counterBody: "#D4B3A8"
    },
    {
      level: 35, xp: 2850, icon: "🦢", name: "Trà Thất Giấy Gấp Origami", sign: "✿ Washi Crane",
      desc: "Không gian giấy gió washi thanh tịnh, treo đầy những chú hạc giấy đung đưa trong nắng.",
      weather: "pages", windowStyle: "crescent_shoji",
      wall: "#FAF7F2", stripe: "rgba(182,198,218,0.23)", wainscot: "rgba(214,220,230,0.40)",
      awningA: "#95AFCB", awningB: "#FFFDF9",
      skyTop: "#D5E4F4", skyMid: "#EEF2F8", skyBot: "#FBF1E6", hill: "rgba(156,178,198,0.48)",
      lampA: "#FCE7BA", lampB: "#F2C0BE", counterTop: "#EFE4D4", counterBody: "#CFBEA6"
    },
    {
      level: 36, xp: 3075, icon: "🌷", name: "Xưởng Cối Xay Gió & Đồ Chơi Gỗ", sign: "✿ Windmill Toy",
      desc: "Cối xay gió xoay êm bên cánh đồng tulip xanh – vàng và mùi bánh quế caramel mới ép.",
      weather: "cloud", windowStyle: "windmill_gable",
      wall: "#F6F9FD", stripe: "rgba(176,204,234,0.25)", wainscot: "rgba(208,224,242,0.40)",
      awningA: "#9BBCE0", awningB: "#FFFDF7",
      skyTop: "#BFE0FA", skyMid: "#E2F1FC", skyBot: "#FCF5E0", hill: "rgba(154,202,156,0.52)",
      lampA: "#FCE59E", lampB: "#C2DAF2", counterTop: "#EFE5D4", counterBody: "#D6BE9E"
    },
    {
      level: 37, xp: 3315, icon: "🪟", name: "Xưởng Kính Màu Hoàng Hôn", sign: "✿ Prism Glass",
      desc: "Nắng chiều xuyên qua các ô kính màu pastel, nhuộm cả tiệm trong ánh lăng kính diệu kỳ.",
      weather: "sparkle", windowStyle: "stained_lancet",
      wall: "#FCF9F6", stripe: "rgba(226,206,232,0.24)", wainscot: "rgba(232,216,226,0.38)",
      awningA: "#D8B4DE", awningB: "#FFF8EC",
      skyTop: "#C6D5F4", skyMid: "#F3D6E4", skyBot: "#FDE7C2", hill: "rgba(188,176,208,0.48)",
      lampA: "#FBE2A2", lampB: "#BCE3E0", counterTop: "#F2E9DF", counterBody: "#D7C6BC"
    },
    {
      level: 38, xp: 3570, icon: "🏔️", name: "Trạm Cáp Treo Đỉnh Tuyết Hồng", sign: "✿ Alpine Chalet",
      desc: "Nhà gỗ ấm sực trên đỉnh núi tuyết nhuộm ánh bình minh hồng, nóng hổi mùi fondue dâu.",
      weather: "snow", windowStyle: "chalet_diamond",
      wall: "#FAF6F5", stripe: "rgba(216,198,208,0.24)", wainscot: "rgba(222,202,188,0.40)",
      awningA: "#E4B2BE", awningB: "#FFFFFF",
      skyTop: "#BFD6F0", skyMid: "#F0DCE6", skyBot: "#FCEAE2", hill: "rgba(238,228,236,0.85)",
      lampA: "#FDE6AA", lampB: "#F6C8D2", counterTop: "#EFE0CE", counterBody: "#CFAF92"
    },
    {
      level: 39, xp: 3840, icon: "🍊", name: "Vườn Cam Sân Thượng Hoàng Hôn", sign: "✿ Citrus Terrace",
      desc: "Sân thượng khung sắt trắng phủ đầy cam chín mọng, đón gió hoàng hôn vàng mật dịu dàng.",
      weather: "petal", windowStyle: "terrace_double_arch",
      wall: "#FEF8F0", stripe: "rgba(244,204,162,0.25)", wainscot: "rgba(244,222,196,0.40)",
      awningA: "#F2B47E", awningB: "#FFFDF8",
      skyTop: "#D2D0EE", skyMid: "#F8CEB2", skyBot: "#FDE8B0", hill: "rgba(176,198,148,0.50)",
      lampA: "#FDE096", lampB: "#F7BE9E", counterTop: "#F5E5CF", counterBody: "#DCB992"
    },
    {
      level: 40, xp: 4125, icon: "☁️", name: "Cung Điện Mây & Cầu Vồng Bình Minh", sign: "✿ Cloud Palace",
      desc: "Tầng mây ngọc trai tối thượng — nơi cầu vồng pastel và hương bánh soufflé chạm tới bầu trời!",
      weather: "royal", windowStyle: "palace_halo_arch",
      wall: "#FDF9FE", stripe: "rgba(230,214,244,0.26)", wainscot: "rgba(244,228,236,0.42)",
      awningA: "#EBC692", awningB: "#FFF8FC",
      skyTop: "#C5DCFA", skyMid: "#F4D9EE", skyBot: "#FFF4D2", hill: "rgba(244,234,248,0.72)",
      lampA: "#FCE6A2", lampB: "#F5CCE4", counterTop: "#F8ECE2", counterBody: "#E3C8B8"
    }
  ];

  const CAFE_GUESTS = [
    // Lv.1 (4)
    { id: "bear",      name: "Gấu Mochi",            unlockLevel: 1,  accent: "#E7DEF2", bio: "Khách quen đời đầu, mê hương bánh mới ra lò mỗi sáng." },
    { id: "bunny",     name: "Thỏ Dâu",              unlockLevel: 1,  accent: "#F7D9E0", bio: "Luôn đeo nơ hồng nhỏ xíu, thích nhâm nhi trà hoa quả." },
    { id: "cat",       name: "Mèo Kem",              unlockLevel: 1,  accent: "#C9DCEB", bio: "Hay lim dim bên cửa sổ nắng, chuông cổ kêu leng keng." },
    { id: "duck",      name: "Vịt Lá Xanh",          unlockLevel: 1,  accent: "#DCEAD8", bio: "Đội chiếc lá xanh mát, lúc nào cũng lạch bạch vui vẻ." },
    // Lv.2 (2)
    { id: "capy",      name: "Capy Yuzu",            unlockLevel: 2,  accent: "#E8DEC8", bio: "Điềm tĩnh nhất xóm, luôn giữ quả quýt thăng bằng trên đầu." },
    { id: "corgi",     name: "Corgi Bánh Mì",        unlockLevel: 2,  accent: "#F5E2C8", bio: "Đeo khăn quàng hồng, mê nhất là bánh mì bơ nóng giòn." },
    // Lv.3 (2)
    { id: "penguin",   name: "Cánh Cụt Len",         unlockLevel: 3,  accent: "#D9E7F2", bio: "Đội mũ len bông tròn, dù trời nắng vẫn chuộng đồ uống mát." },
    { id: "panda",     name: "Gấu Trúc Măng",        unlockLevel: 3,  accent: "#DCEBD6", bio: "Mặc áo cardigan xanh matcha, tính tình hiền lành chậm rãi." },
    // Lv.4 (2)
    { id: "fox",       name: "Cáo Mật Ong",          unlockLevel: 4,  accent: "#F6DFC7", bio: "Quàng khăn len xanh da trời, tinh nghịch mà rất lịch sự." },
    { id: "frog",      name: "Ếch Kính Tròn",        unlockLevel: 4,  accent: "#E4EEDB", bio: "Đeo kính gọng nâu, hay mang sổ tay tới ngồi học từ mới." },
    // Lv.5 (2)
    { id: "hamster",   name: "Hamster Hạt Dẻ",       unlockLevel: 5,  accent: "#F8E5D6", bio: "Hai má phúng phính lúc nào cũng sẵn sàng giấu thêm bánh quy." },
    { id: "lamb",      name: "Cừu Bông Mây",         unlockLevel: 5,  accent: "#E4F1EC", bio: "Mái tóc bông mềm như kẹo bông gòn, giọng nói nhỏ nhẹ." },
    // Lv.6 (2)
    { id: "shiba",     name: "Shiba Khăn Đỏ",        unlockLevel: 6,  accent: "#F6DFD2", bio: "Chú cún trung thành hay vẫy đuôi trước quầy đợi bánh nướng." },
    { id: "redpanda",  name: "Gấu Mèo Đỏ",           unlockLevel: 6,  accent: "#F4D9C8", bio: "Đeo khăn kẻ ấm áp, rất hay khen tay nghề đầu bếp Gấu Mochi." },
    // Lv.7 (2)
    { id: "koala",     name: "Koala Ngái Ngủ",       unlockLevel: 7,  accent: "#E0E6EC", bio: "Cài chiếc lá bạch đàn nhỏ, cần một ly cà phê mỗi chiều." },
    { id: "hedgehog",  name: "Nhím Quả Sồi",         unlockLevel: 7,  accent: "#ECE2D3", bio: "Tóc gai mềm mại đính chiếc lá nhỏ, cực kỳ lễ phép." },
    // Lv.8 (2)
    { id: "otter",     name: "Rái Cá Sò Biển",       unlockLevel: 8,  accent: "#DCE9EE", bio: "Đeo chiếc vỏ sò may mắn trên áo, mê đồ uống sủi bọt." },
    { id: "deer",      name: "Nai Sao Rừng",         unlockLevel: 8,  accent: "#F3E4D4", bio: "Sừng nhỏ xinh đính bông hoa trắng, bước đi nhẹ tênh." },
    // Lv.9 (2)
    { id: "owl",       name: "Cú Đọc Sách",          unlockLevel: 9,  accent: "#E8E2D8", bio: "Đeo kính tròn màu mật ong, ghé quán mỗi khi trời chuyển mưa." },
    { id: "raccoon",   name: "Gấu Mèo Rửa Bánh",     unlockLevel: 9,  accent: "#E2E5EB", bio: "Đeo mặt nạ xám đáng yêu, hay tò mò ngắm tủ bánh kính." },
    // Lv.10 (2)
    { id: "alpaca",    name: "Alpaca Khăn Hồng",     unlockLevel: 10, accent: "#F7E2E7", bio: "Bộ lông xù màu kem sữa, quàng khăn dệt kim siêu điệu." },
    { id: "seal",      name: "Hải Cẩu Bánh Bao",     unlockLevel: 10, accent: "#DDEAF2", bio: "Tròn ủng trắng mịn như viên mochi, thích nhất là ngủ trưa." },
    // Lv.11–Lv.20 (1 mỗi cấp)
    { id: "squirrel",  name: "Sóc Đuôi Bông",        unlockLevel: 11, accent: "#F2DFC8", bio: "Đội mũ nồi nâu cổ điển, hay mang hạt dẻ đổi bánh ngọt." },
    { id: "whale",     name: "Cá Voi Thủy Thủ",      unlockLevel: 12, accent: "#D5E8F5", bio: "Đội mũ thủy thủ xanh biển, mang theo làn gió mát lành." },
    { id: "calico",    name: "Mèo Tam Thể May Mắn",  unlockLevel: 13, accent: "#F8E5D4", bio: "Đeo chuông vàng lồng đèn, mang lại may mắn cho cả tiệm." },
    { id: "polarbear", name: "Gấu Bắc Cực Khăn Đỏ",  unlockLevel: 14, accent: "#E1ECF6", bio: "Quàng khăn len đỏ ấm áp, chuộng đồ uống nóng nghi ngút khói." },
    { id: "chick",     name: "Gà Con Nở Hoa",        unlockLevel: 15, accent: "#FAF0C8", bio: "Đội bông hoa cúc trắng nhỏ trên đầu, bé xíu mà ăn khỏe." },
    { id: "piggy",     name: "Heo Hồng Mũ Rơm",      unlockLevel: 16, accent: "#FADCE2", bio: "Đội mũ rơm viền nơ vàng, luôn rạng rỡ như nắng hè." },
    { id: "sloth",     name: "Lười Cà Phê Sữa",      unlockLevel: 17, accent: "#E7DFD2", bio: "Bình thản nhất vũ trụ, nhâm nhi một tách trà suốt buổi tối." },
    { id: "unicorn",   name: "Kỳ Lân Kẹo Bông",      unlockLevel: 18, accent: "#F3E0F7", bio: "Sừng vàng pastel lấp lánh, bờm cầu vồng thơm mùi kẹo ngọt." },
    { id: "axolotl",   name: "Kỳ Nhông Sao Băng",    unlockLevel: 19, accent: "#FADDE6", bio: "Mang hồng phớt bồng bềnh, lúc nào cũng mỉm cười thật tươi." },
    { id: "royalcat",  name: "Mèo Hoàng Gia",        unlockLevel: 20, accent: "#F9ECC8", bio: "Đội vương miện vàng & áo choàng nhung — khách VIP tối thượng!" },
    // Lv.21–Lv.30 (10 khách hoàn toàn mới, 1 mỗi cấp)
    { id: "mole_conductor",     name: "Chuột Chũi Trưởng Tàu",  unlockLevel: 21, accent: "#E7D5C4", bio: "Đội mũ trưởng tàu viền vàng & bấm vé bằng nụ cười siêu ấm áp." },
    { id: "octopus_pearl",      name: "Bạch Tuộc Ngọc Trai",    unlockLevel: 22, accent: "#EEDDF4", bio: "Đeo nơ ngọc trai nhỏ xíu, khéo léo nâng tách trà bằng xúc tu mềm." },
    { id: "blackcat_librarian", name: "Mèo Đen Thủ Thư",        unlockLevel: 23, accent: "#DCD8E4", bio: "Đeo kính nửa gọng vàng, hay ghé đọc tiểu thuyết bên ly syphon." },
    { id: "poodle_lofi",        name: "Poodle Tai Nghe Lo-Fi",  unlockLevel: 24, accent: "#F7E2D4", bio: "Đeo tai nghe pastel cỡ lớn, gật gù theo tiếng đĩa than quay chậm." },
    { id: "fennec_fox",         name: "Cáo Sa Mạc Fennec",      unlockLevel: 25, accent: "#F8E7D2", bio: "Đôi tai siêu to mềm mịn, quàng khăn sa mạc đính ghim xương rồng." },
    { id: "llama_potter",       name: "Lạc Đà Thợ Gốm",         unlockLevel: 26, accent: "#F2E5D8", bio: "Mặc tạp dề đất nung, tự tay nặn những chiếc đĩa gốm tặng quán." },
    { id: "owl_aviator",        name: "Cú Mèo Phi Công",        unlockLevel: 27, accent: "#DDE8F4", bio: "Đeo kính phi công đồng thau, chu du khắp các đảo bay tìm bánh ngon." },
    { id: "witch_cat",          name: "Mèo Phù Thủy Trà Hoa",   unlockLevel: 28, accent: "#E8DDF5", bio: "Đội mũ chóp sao tím phấn, mê sưu tầm các loại trà đổi màu lấp lánh." },
    { id: "onsen_monkey",       name: "Khỉ Tuyết Suối Nóng",    unlockLevel: 29, accent: "#F5DFE0", bio: "Đội khăn tắm gấp gọn trên đầu, hai má ửng hồng sau khi ngâm khoáng." },
    { id: "crystal_swan",       name: "Thiên Nga Pha Lê",       unlockLevel: 30, accent: "#F8ECF6", bio: "Đội vương miện khóa Sol vàng — vị khách huyền thoại của cấp tối thượng!" },
    // Lv.31–Lv.40 (10 khách thú cưng vẽ tay hoàn toàn mới, 1 mỗi cấp)
    { id: "pigeon_post",        name: "Bồ Câu Đưa Thư",         unlockLevel: 31, accent: "#D8E8F4", bio: "Đội mũ bưu tá xanh phấn & đeo túi thư da, luôn mang tin vui tới quán." },
    { id: "badger_knitter",     name: "Lửng Đan Len",           unlockLevel: 32, accent: "#F2E2D9", bio: "Đội mũ nồi len kẻ sọc và đeo kính tròn, vừa nhâm nhi trà vừa đan khăn." },
    { id: "moth_botanist",      name: "Ngài Lụa Bạch Trà",      unlockLevel: 33, accent: "#EAEFD9", bio: "Đôi râu lông vũ mềm mịn như mây, mê sưu tầm cánh hoa ép và trà thảo mộc." },
    { id: "ferret_director",    name: "Chồn Sương Đạo Diễn",    unlockLevel: 34, accent: "#F6DCE2", bio: "Đội mũ đạo diễn đỏ nhung & nơ bướm cổ điển, cực mê kem bắp rang caramel." },
    { id: "crane_origami",      name: "Sếu Vương Miện Đỏ",      unlockLevel: 35, accent: "#DCE7F2", bio: "Khoác áo haori xanh chàm thanh lịch, gấp tặng quán những chú hạc giấy xinh." },
    { id: "beaver_toymaker",    name: "Hải Ly Thợ Mộc Đồ Chơi", unlockLevel: 36, accent: "#DCEAF7", bio: "Cài bút chì gỗ sau tai & mặc yếm denim, chuyên chạm khắc cối xay gió mini." },
    { id: "chameleon_glass",    name: "Tắc Kè Kính Màu",        unlockLevel: 37, accent: "#ECE0F6", bio: "Mào pastel đổi sắc dịu dàng, đeo kính nghệ nhân thích ngắm nắng lăng kính." },
    { id: "stbernard_rescue",   name: "Cún Saint Bernard Tuyết",unlockLevel: 38, accent: "#F6E2E6", bio: "Đeo thùng gỗ nhỏ đựng ca cao ấm trước cổ, sưởi ấm cả trạm cáp treo tuyết." },
    { id: "flamingo_terrace",   name: "Hồng Hạc Mũ Cói",        unlockLevel: 39, accent: "#FCE2D2", bio: "Đội mũ cói rộng vành thắt ruy-băng cam, luôn ghé ngắm hoàng hôn sân thượng." },
    { id: "pegasus_cloud",      name: "Thiên Mã Mây Ngọc Trai", unlockLevel: 40, accent: "#F8E8F8", bio: "Đôi cánh ngọc trai & vòng nguyệt quế vàng hồng — vị khách tối thượng Lv.40!" }
  ];

  const CAFE_TREATS = [
    // Lv.1 (4)
    { id: "cake",         name: "Bánh Dâu Kem",         emoji: "🍰", fx: "sparkle", unlockLevel: 1,  desc: "Cốt bánh bông lan vani kẹp kem tươi và dâu chín mọng." },
    { id: "eggcoffee",    name: "Cà Phê Kem Trứng",     emoji: "☕", fx: "steam",   unlockLevel: 1,  desc: "Lớp kem trứng béo mịn phủ bột ca cao trên nền cà phê phin." },
    { id: "matcha",       name: "Ly Matcha Sữa",        emoji: "🍵", fx: "sparkle", unlockLevel: 1,  desc: "Trà xanh Uji thanh mát hòa cùng sữa tươi đá lạnh." },
    { id: "pudding",      name: "Bánh Flan",            emoji: "🍮", fx: "sparkle", unlockLevel: 1,  desc: "Bánh flan trứng sữa mềm tan phủ sốt caramen óng ả." },
    // Lv.2 (2)
    { id: "mochi",        name: "Mochi Đào Phấn",       emoji: "🍡", fx: "sparkle", unlockLevel: 2,  desc: "Vỏ mochi dẻo mịn ôm trọn nhân kem đào ngọt thanh." },
    { id: "croissant",    name: "Bánh Sừng Bò",         emoji: "🥐", fx: "steam",   unlockLevel: 2,  desc: "Ngàn lớp vỏ giòn rụm thơm lừng mùi bơ Pháp mới nướng." },
    // Lv.3 (2)
    { id: "boba",         name: "Trà Sữa Trân Châu",    emoji: "🧋", fx: "sparkle", unlockLevel: 3,  desc: "Hồng trà sữa béo dịu cùng trân châu đường đen dẻo mềm." },
    { id: "pancake",      name: "Bánh Kếch Mật Ong",    emoji: "🥞", fx: "steam",   unlockLevel: 3,  desc: "Ba tầng bánh kếch xốp mềm cùng bơ tan và mật ong rừng." },
    // Lv.4 (2)
    { id: "tiramisu",     name: "Bánh Tiramisu",        emoji: "🍫", fx: "sparkle", unlockLevel: 4,  desc: "Kem mascarpone quyện vị espresso và bột ca cao đắng nhẹ." },
    { id: "macaron",      name: "Tháp Macaron",         emoji: "🍬", fx: "sparkle", unlockLevel: 4,  desc: "Bộ ba macaron pastel dâu, bạc hà và chanh dây giòn xốp." },
    // Lv.5 (2)
    { id: "latte",        name: "Latte Trái Tim",       emoji: "🤎", fx: "steam",   unlockLevel: 5,  desc: "Bọt sữa vẽ trái tim tỉ mỉ trên nền espresso thơm lừng." },
    { id: "berrysoda",    name: "Soda Dâu Bạc Hà",      emoji: "🍹", fx: "fizz",    unlockLevel: 5,  desc: "Soda sủi bọt mát lạnh với lát chanh vàng và lá bạc hà." },
    // Lv.6 (2)
    { id: "sakuradango",  name: "Dango Hoa Anh Đào",    emoji: "🍡", fx: "sparkle", unlockLevel: 6,  desc: "Xiên ba viên bánh gạo sắc hồng – trắng – xanh dịu dàng." },
    { id: "taiyaki",      name: "Bánh Cá Taiyaki",      emoji: "🐟", fx: "steam",   unlockLevel: 6,  desc: "Bánh cá nướng vàng giòn nhân đậu đỏ ấm nóng." },
    // Lv.7 (2)
    { id: "cupcake",      name: "Cupcake Oải Hương",    emoji: "🧁", fx: "sparkle", unlockLevel: 7,  desc: "Xoáy kem tím oải hương mịn mượt điểm hạt cốm vàng." },
    { id: "waffle",       name: "Bánh Quế Bơ Dâu",      emoji: "🧇", fx: "steam",   unlockLevel: 7,  desc: "Bánh quế tổ ong giòn rụm kèm kem tươi và dâu lát." },
    // Lv.8 (2)
    { id: "donut",        name: "Donut Phủ Cốm",        emoji: "🍩", fx: "sparkle", unlockLevel: 8,  desc: "Vòng donut mềm xốp phủ sô-cô-la dâu rắc cốm cầu vồng." },
    { id: "peachtea",     name: "Trà Đào Cam Sả",       emoji: "🍑", fx: "fizz",    unlockLevel: 8,  desc: "Trà trái cây thanh mát thơm hương sả và đào giòn." },
    // Lv.9 (2)
    { id: "hotcocoa",     name: "Ca Cao Marshmallow",   emoji: "☕", fx: "steam",   unlockLevel: 9,  desc: "Sô-cô-la nóng sánh mịn thả đầy kẹo bông marshmallow trắng." },
    { id: "cinnamon",     name: "Bánh Cuộn Quế",        emoji: "🥨", fx: "steam",   unlockLevel: 9,  desc: "Vòng bánh quế ấm nồng rưới sốt đường kem vani béo ngậy." },
    // Lv.10 (2)
    { id: "starparfait",  name: "Kem Parfait Ngôi Sao", emoji: "🍨", fx: "sparkle", unlockLevel: 10, desc: "Ly kem tầng trái cây lấp lánh đính bánh quy ngôi sao." },
    { id: "cheesecake",   name: "Bánh Phô Mai Cháy",    emoji: "🧀", fx: "sparkle", unlockLevel: 10, desc: "Basque cheesecake mặt nâu thơm lừng, lõi mềm mịn tan." },
    // Lv.11–Lv.20 (1 mỗi cấp)
    { id: "chestnutmont", name: "Bánh Hạt Dẻ Mont Blanc", emoji: "🌰", fx: "sparkle", unlockLevel: 11, desc: "Sợi kem hạt dẻ cuộn cao tinh tế điểm hạt dẻ ngào đường." },
    { id: "seasaltice",   name: "Kem Muối Biển Xanh",   emoji: "🍦", fx: "sparkle", unlockLevel: 12, desc: "Kem xanh đại dương vị ngọt mặn dịu nhẹ trong ốc quế giòn." },
    { id: "mooncake",     name: "Bánh Trung Thu Sen",   emoji: "🥮", fx: "steam",   unlockLevel: 13, desc: "Bánh nướng hoa văn cổ điển nhân hạt sen thơm dịu." },
    { id: "gingerbread",  name: "Bánh Gừng Tuyết",      emoji: "🍪", fx: "steam",   unlockLevel: 14, desc: "Chú bánh gừng đáng yêu vẽ áo đường trắng ấm áp mùa đông." },
    { id: "herbalpot",    name: "Ấm Trà Hoa Cúc",       emoji: "🫖", fx: "steam",   unlockLevel: 15, desc: "Ấm sứ pastel pha trà hoa cúc mật ong thanh lọc tinh thần." },
    { id: "lemontart",    name: "Bánh Tart Chanh Vàng", emoji: "🍋", fx: "sparkle", unlockLevel: 16, desc: "Đế tart bơ giòn ôm trọn kem chanh vàng chua dịu tươi mát." },
    { id: "melonpan",     name: "Bánh Dưa Lưới",        emoji: "🍈", fx: "sparkle", unlockLevel: 17, desc: "Bánh mì Nhật vỏ quy giòn kẻ caro thơm hương dưa lưới." },
    { id: "crepe",        name: "Bánh Crepe Dâu Kem",   emoji: "🌯", fx: "sparkle", unlockLevel: 18, desc: "Vỏ crepe cuộn giấy gói chứa đầy kem tươi và dâu tây." },
    { id: "galaxysoda",   name: "Soda Ngân Hà",         emoji: "🌌", fx: "fizz",    unlockLevel: 19, desc: "Soda chuyển sắc tím xanh cực quang lấp lánh ánh sao." },
    { id: "royalcake",    name: "Bánh Vương Miện",      emoji: "🎂", fx: "sparkle", unlockLevel: 20, desc: "Bánh kem 2 tầng hoàng gia điểm hoa hồng và vương miện vàng!" },
    // Lv.21–Lv.30 (10 món bánh & trà nghệ thuật mới)
    { id: "train_sando",       name: "Bento Sando Trái Cây",  emoji: "🥪", fx: "sparkle", unlockLevel: 21, desc: "Bánh mì sữa Nhật cắt tam giác lộ lát dâu và kiwi xanh mướt." },
    { id: "jellyfish_parfait", name: "Thạch Sứa Đại Dương",   emoji: "🎐", fx: "fizz",    unlockLevel: 22, desc: "Ly thạch lam ngọc trong veo điểm chú sứa đường bồng bềnh." },
    { id: "book_millefeuille", name: "Bánh Sách Ngàn Lớp",    emoji: "📖", fx: "sparkle", unlockLevel: 23, desc: "Mille-feuille tạo hình cuốn sách mở kèm kem vani và dâu rừng." },
    { id: "vinyl_cake",        name: "Bánh Đĩa Than Ca Cao",  emoji: "💿", fx: "sparkle", unlockLevel: 24, desc: "Bánh mousse sô-cô-la bóng mượt khắc rãnh đĩa than nhãn hồng." },
    { id: "pistachio_baklava", name: "Baklava Mật Chà Là",    emoji: "🍯", fx: "sparkle", unlockLevel: 25, desc: "Ngàn lớp vỏ nướng giòn rưới mật chà là và hạt dẻ cười xanh." },
    { id: "canele_trio",       name: "Bánh Canelé Nướng Gốm", emoji: "🧁", fx: "steam",   unlockLevel: 26, desc: "Bộ bánh Canelé Pháp vỏ caramel giòn rụm, ruột mềm hương vani." },
    { id: "choux_balloon",     name: "Su Kem Khinh Khí Cầu",  emoji: "🎈", fx: "sparkle", unlockLevel: 27, desc: "Bánh su kem phồng tròn bọc lưới caramel gắn giỏ quy giòn." },
    { id: "crystal_tea",       name: "Trà Pha Lê Đổi Màu",    emoji: "🔮", fx: "fizz",    unlockLevel: 28, desc: "Bình trà hoa đậu biếc chuyển sắc tím hồng thả đầy sao đường." },
    { id: "camellia_wagashi",  name: "Wagashi Hoa Trà Đỏ",    emoji: "🌺", fx: "steam",   unlockLevel: 29, desc: "Bánh đậu trắng nặn tay hình đóa hoa trà đỏ trên lá tre tươi." },
    { id: "musicbox_gateau",   name: "Bánh Hộp Nhạc Thiên Nga", emoji: "🎼", fx: "sparkle", unlockLevel: 30, desc: "Tuyệt phẩm thiên nga sô-cô-la trắng cùng khóa Sol đường kéo!" },
    // Lv.31–Lv.40 (20 món bánh & đồ uống nghệ thuật mới — 2 món mỗi cấp)
    { id: "envelope_cookie",     name: "Bánh Quy Phong Bì Dâu",    emoji: "✉️", fx: "sparkle", unlockLevel: 31, desc: "Bánh quy bơ thơm giòn gấp hình lá thư niêm phong dấu sáp dâu đỏ." },
    { id: "almond_milk_coffee",  name: "Cà Phê Sữa Hạnh Nhân",     emoji: "🥛", fx: "steam",   unlockLevel: 31, desc: "Espresso dịu hòa sữa hạnh nhân béo bùi, rắc hạnh nhân lát rang vàng." },
    { id: "yarn_cake",           name: "Bánh Cuộn Len Khoai Môn",  emoji: "🧶", fx: "sparkle", unlockLevel: 32, desc: "Bánh kem khoai môn bắt sợi len mềm mịn cài đôi que sô-cô-la nhỏ." },
    { id: "spiced_chai",         name: "Trà Chai Quế Hồi Kem",     emoji: "🫖", fx: "steam",   unlockLevel: 32, desc: "Cốc sứ bọc áo len đan đựng trà chai quế hồi ấm nồng phủ bọt sữa." },
    { id: "pressed_flower_tart", name: "Tart Thạch Hoa Ép",        emoji: "🌼", fx: "sparkle", unlockLevel: 33, desc: "Đế tart bơ phủ lớp thạch mật ong trong veo ép cánh hoa cúc và lưu ly." },
    { id: "elderflower_fizz",    name: "Soda Hoa Cơm Cháy Bướm",   emoji: "🫧", fx: "fizz",    unlockLevel: 33, desc: "Ly soda trong veo hương hoa cơm cháy điểm lát cam và bướm đường." },
    { id: "popcorn_sundae",      name: "Kem Bắp Rang Caramel",     emoji: "🍿", fx: "sparkle", unlockLevel: 34, desc: "Cốc kẻ sọc rạp phim đầy kem vani, sốt caramel mặn và bắp rang giòn." },
    { id: "butter_soda_float",   name: "Soda Kem Bơ Cổ Điển",      emoji: "🥤", fx: "fizz",    unlockLevel: 34, desc: "Soda vàng óng sủi bọt thả viên kem vani bồng bềnh cùng ống hút sọc." },
    { id: "origami_wagashi",     name: "Wagashi Hạc Giấy Mơ",      emoji: "🦢", fx: "sparkle", unlockLevel: 35, desc: "Bánh đậu trắng nặn tay hình hạc giấy xếp cánh tinh tế trên khay gỗ." },
    { id: "hojicha_oat",         name: "Trà Hojicha Sữa Yến Mạch", emoji: "🍵", fx: "steam",   unlockLevel: 35, desc: "Chén gốm mộc trà gạo rang Nhật thơm dịu hòa sữa yến mạch mịn màng." },
    { id: "stroopwafel_stack",   name: "Tháp Bánh Stroopwafel",    emoji: "🧇", fx: "steam",   unlockLevel: 36, desc: "Chồng bánh quế Hà Lan mỏng giòn kẹp sốt caramel quế ấm dẻo." },
    { id: "tulip_latte",         name: "Latte Hoa Tulip Xanh Sữa", emoji: "🌷", fx: "steam",   unlockLevel: 36, desc: "Tách sứ xanh trắng vẽ bọt sữa hình bông tulip mềm mại tinh xảo." },
    { id: "mirror_glaze_mousse", name: "Mousse Gương Loang Màu",   emoji: "💎", fx: "sparkle", unlockLevel: 37, desc: "Bánh mousse mặt gương bóng loáng chuyển sắc pastel như mảnh kính màu." },
    { id: "peach_prism_soda",    name: "Soda Đào Thạch Pha Lê",    emoji: "🍹", fx: "fizz",    unlockLevel: 37, desc: "Ly soda đào hồng thả đầy viên thạch lăng kính vuông lấp lánh." },
    { id: "fondue_berry",        name: "Nồi Fondue Sô-cô-la Dâu",  emoji: "🫕", fx: "steam",   unlockLevel: 38, desc: "Nồi gốm mini đun chảy sô-cô-la hồng kèm xiên dâu chín và marshmallow." },
    { id: "alpine_cocoa_mint",   name: "Ca Cao Bạc Hà Đỉnh Tuyết", emoji: "☕", fx: "steam",   unlockLevel: 38, desc: "Ca cao nóng phủ chóp kem tuyết trắng muốt rắc vụn bạc hà xanh mát." },
    { id: "orange_chiffon",      name: "Bông Lan Cam Mật Tuyết",   emoji: "🍊", fx: "sparkle", unlockLevel: 39, desc: "Bánh chiffon cam xốp nhẹ rắc đường tuyết và lát cam mật trong suốt." },
    { id: "citrus_honey_tea",    name: "Trà Cam Quýt Mật Ong Đá",  emoji: "🍹", fx: "fizz",    unlockLevel: 39, desc: "Bình trà thủy tinh ngập lát cam vàng, nhánh hương thảo và mật ong." },
    { id: "cloud_souffle_crown", name: "Soufflé Mây Cầu Vồng",     emoji: "☁️", fx: "sparkle", unlockLevel: 40, desc: "Ba tầng bánh soufflé bồng bềnh phủ kem mây ngọc trai và sao vàng!" },
    { id: "aurora_milk_tea",     name: "Trà Sữa Ngân Hà Kem Mây",  emoji: "🧋", fx: "fizz",    unlockLevel: 40, desc: "Ly trà sữa chuyển sắc cầu vồng đội chóp kẹo bông mây và trân châu ngọc." }
  ];

  function roundRect(ctx, x, y, w, h, r) {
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

  function drawHeart(ctx, x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.35);
    ctx.bezierCurveTo(x - s * 0.8, y - s * 0.35, x - s * 0.4, y - s, x, y - s * 0.3);
    ctx.bezierCurveTo(x + s * 0.4, y - s, x + s * 0.8, y - s * 0.35, x, y + s * 0.35);
    ctx.closePath();
    ctx.fill();
  }

  function drawStar(ctx, x, y, r) {
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.quadraticCurveTo(x, y, x, y + r);
    ctx.quadraticCurveTo(x, y, x - r, y);
    ctx.quadraticCurveTo(x, y, x, y - r);
    ctx.closePath();
    ctx.fill();
  }

  function drawFaceFeatures(ctx, cx, cy, mood, isBeak, lightEyes, isBlinking) {
    ctx.save();
    const eyeInk = lightEyes ? "#FFFDF9" : "#4A3525";
    ctx.strokeStyle = eyeInk;
    ctx.fillStyle = eyeInk;
    ctx.lineWidth = 2.1;
    ctx.lineCap = "round";

    if (mood === "happy") {
      ctx.beginPath(); ctx.arc(cx - 9, cy - 1, 3.8, Math.PI, 0); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 9, cy - 1, 3.8, Math.PI, 0); ctx.stroke();
    } else if (mood === "oops") {
      ctx.beginPath();
      ctx.moveTo(cx - 11, cy - 3); ctx.lineTo(cx - 7, cy + 1);
      ctx.moveTo(cx - 7, cy - 3); ctx.lineTo(cx - 11, cy + 1);
      ctx.moveTo(cx + 7, cy - 3); ctx.lineTo(cx + 11, cy + 1);
      ctx.moveTo(cx + 11, cy - 3); ctx.lineTo(cx + 7, cy + 1);
      ctx.stroke();
    } else if (isBlinking) {
      ctx.beginPath();
      ctx.moveTo(cx - 12, cy - 1); ctx.lineTo(cx - 6, cy - 1);
      ctx.moveTo(cx + 6, cy - 1); ctx.lineTo(cx + 12, cy - 1);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(cx - 9, cy - 2, 2.7, 0, Math.PI * 2);
      ctx.arc(cx + 9, cy - 2, 2.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = lightEyes ? "#4A3525" : "#FFFDF9";
      ctx.beginPath();
      ctx.arc(cx - 8.1, cy - 3, 1.0, 0, Math.PI * 2);
      ctx.arc(cx + 9.9, cy - 3, 1.0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "#4A3525";
    ctx.fillStyle = "#4A3525";
    if (isBeak) {
      ctx.fillStyle = "#EBA76A";
      ctx.strokeStyle = "#4A3525";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 4, 6.0, 3.3, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else if (mood === "oops" || mood === "impatient") {
      ctx.beginPath();
      ctx.arc(cx, cy + 8, 3.4, Math.PI + 0.35, -0.35);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(cx, cy + 3.5, 3.8, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
    ctx.restore();
  }

  /* ==========================================================================
     VẼ ĐỦ 32 NHÂN VẬT KHÁCH THÚ CƯNG (COZY PASTEL VIỀN NÂU SÔ-CÔ-LA)
     ========================================================================== */
  function drawGuest(ctx, x, y, type, mood, isBlinking) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = "#4A3525";
    ctx.lineWidth = 2;

    let customFace = false;
    let isBeak = (type === "duck" || type === "penguin" || type === "owl" || type === "chick" || type === "owl_aviator" || type === "crystal_swan" || type === "pigeon_post" || type === "crane_origami" || type === "flamingo_terrace");

    if (type === "bunny") {
      ctx.fillStyle = "#FFFDF9";
      ctx.save(); ctx.rotate(-0.14);
      ctx.beginPath(); ctx.ellipse(-10, -40, 7.5, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4CBD3"; ctx.beginPath(); ctx.ellipse(-10, -40, 3.6, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.save(); ctx.rotate(0.14);
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(10, -40, 7.5, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4CBD3"; ctx.beginPath(); ctx.ellipse(10, -40, 3.6, 11, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#F7D9E0"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(-7, 11, 5.5, 0, Math.PI); ctx.arc(7, 11, 5.5, 0, Math.PI); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#EEAEBA";
      ctx.beginPath(); ctx.ellipse(-13, -29, 5, 3, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "cat") {
      ctx.fillStyle = "#F7E2C6";
      ctx.beginPath(); ctx.moveTo(-21, -20); ctx.lineTo(-23, -38); ctx.lineTo(-7, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(21, -20); ctx.lineTo(23, -38); ctx.lineTo(7, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#C9DCEB"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4CF74";
      ctx.beginPath(); ctx.arc(0, 13, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F7E2C6";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#C99F6D"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-4, -30); ctx.lineTo(-4, -24); ctx.moveTo(0, -31); ctx.lineTo(0, -23); ctx.moveTo(4, -30); ctx.lineTo(4, -24); ctx.stroke();
      ctx.strokeStyle = "#8C7565"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-29, -8); ctx.lineTo(-21, -7); ctx.moveTo(-28, -3); ctx.lineTo(-21, -4); ctx.moveTo(29, -8); ctx.lineTo(21, -7); ctx.moveTo(28, -3); ctx.lineTo(21, -4); ctx.stroke();
      ctx.strokeStyle = "#4A3525";

    } else if (type === "duck") {
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#DCEAD8"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FBE8A6";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#98BD92";
      ctx.beginPath(); ctx.ellipse(4, -34, 11, 5, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "capy") {
      ctx.fillStyle = "#C7A280";
      ctx.beginPath(); ctx.arc(-19, -24, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(19, -24, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#E8DEC8"; ctx.fill(); ctx.stroke();
      roundRect(ctx, -26, -30, 52, 40, 19);
      ctx.fillStyle = "#D1AE8E"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F2BC6B";
      ctx.beginPath(); ctx.arc(0, -36, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8EB286";
      ctx.beginPath(); ctx.ellipse(6, -42, 4.5, 2.3, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "corgi") {
      ctx.fillStyle = "#E7BE8A";
      ctx.beginPath(); ctx.moveTo(-22, -16); ctx.lineTo(-26, -40); ctx.lineTo(-7, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22, -16); ctx.lineTo(26, -40); ctx.lineTo(7, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4D3CA";
      ctx.beginPath(); ctx.moveTo(-20, -21); ctx.lineTo(-22, -33); ctx.lineTo(-11, -26); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(20, -21); ctx.lineTo(22, -33); ctx.lineTo(11, -26); ctx.closePath(); ctx.fill();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#FAF2E4"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E6A8B2";
      ctx.beginPath(); ctx.moveTo(-14, 9); ctx.lineTo(14, 9); ctx.lineTo(0, 21); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#EBC493";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -3, 18, 12, 0, 0, Math.PI * 2); ctx.fill();

    } else if (type === "penguin") {
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#9DB3C7"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, 22, 13, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#9DB3C7";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -6, 18, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#EBB9C2";
      ctx.beginPath(); ctx.arc(0, -22, 20, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, -26, 44, 7, 3.5);
      ctx.fillStyle = "#F9E7EB"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(0, -45, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "panda") {
      ctx.fillStyle = "#5B504B";
      ctx.beginPath(); ctx.arc(-19, -26, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(19, -26, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#C3DCC0"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C9A178";
      ctx.beginPath(); ctx.arc(0, 17, 2.7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#6B5F59";
      ctx.beginPath();
      ctx.ellipse(-10, -11, 6.2, 5.0, -0.25, 0, Math.PI * 2);
      ctx.ellipse(10, -11, 6.2, 5.0, 0.25, 0, Math.PI * 2);
      ctx.fill();
      customFace = true;
      ctx.fillStyle = "rgba(239, 174, 184, 0.72)";
      ctx.beginPath();
      ctx.ellipse(-15, -4, 4.4, 2.3, 0, 0, Math.PI * 2);
      ctx.ellipse(15, -4, 4.4, 2.3, 0, 0, Math.PI * 2);
      ctx.fill();
      drawFaceFeatures(ctx, 0, -10, mood, false, true, isBlinking);

    } else if (type === "fox") {
      ctx.fillStyle = "#E5A572";
      ctx.beginPath(); ctx.moveTo(-22, -16); ctx.lineTo(-27, -41); ctx.lineTo(-6, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22, -16); ctx.lineTo(27, -41); ctx.lineTo(6, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.moveTo(-20, -21); ctx.lineTo(-23, -34); ctx.lineTo(-11, -26); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(20, -21); ctx.lineTo(23, -34); ctx.lineTo(11, -26); ctx.closePath(); ctx.fill();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#F5ECD9"; ctx.fill(); ctx.stroke();
      roundRect(ctx, -20, 6, 40, 10, 5);
      ctx.fillStyle = "#BDD4E7"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E8AD7B";
      ctx.beginPath(); ctx.ellipse(0, -10, 27, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath();
      ctx.moveTo(-24, -4);
      ctx.quadraticCurveTo(-12, -13, 0, -2);
      ctx.quadraticCurveTo(12, -13, 24, -4);
      ctx.quadraticCurveTo(16, 11, 0, 11);
      ctx.quadraticCurveTo(-16, 11, -24, -4);
      ctx.fill();

    } else if (type === "frog") {
      ctx.fillStyle = "#B3D1AA";
      ctx.beginPath(); ctx.arc(-14, -27, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(14, -27, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#FCE7A9"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#B3D1AA";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      customFace = true;
      ctx.fillStyle = "#FFFDF9";
      ctx.strokeStyle = "#6F5544";
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(-14, -26, 6.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(14, -26, 6.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-7.2, -26); ctx.lineTo(7.2, -26); ctx.stroke();
      ctx.fillStyle = "#4A3525";
      if (mood === "happy") {
        ctx.strokeStyle = "#4A3525";
        ctx.beginPath(); ctx.arc(-14, -25, 3.2, Math.PI, 0); ctx.stroke();
        ctx.beginPath(); ctx.arc(14, -25, 3.2, Math.PI, 0); ctx.stroke();
      } else if (mood === "oops") {
        ctx.strokeStyle = "#4A3525";
        ctx.beginPath();
        ctx.moveTo(-16, -28); ctx.lineTo(-12, -24); ctx.moveTo(-12, -28); ctx.lineTo(-16, -24);
        ctx.moveTo(12, -28); ctx.lineTo(16, -24); ctx.moveTo(16, -28); ctx.lineTo(12, -24);
        ctx.stroke();
      } else if (isBlinking) {
        ctx.strokeStyle = "#4A3525";
        ctx.beginPath(); ctx.moveTo(-17, -26); ctx.lineTo(-11, -26); ctx.moveTo(11, -26); ctx.lineTo(17, -26); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(-14, -26, 2.5, 0, Math.PI * 2); ctx.arc(14, -26, 2.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "rgba(239, 174, 184, 0.72)";
      ctx.beginPath();
      ctx.ellipse(-15, -9, 4.6, 2.5, 0, 0, Math.PI * 2);
      ctx.ellipse(15, -9, 4.6, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2; ctx.lineCap = "round";
      ctx.beginPath();
      if (mood === "oops" || mood === "impatient") ctx.arc(0, -4, 4, Math.PI + 0.3, -0.3);
      else ctx.arc(0, -10, 6.5, 0.15, Math.PI - 0.15);
      ctx.stroke();

    } else if (type === "hamster") {
      ctx.fillStyle = "#E8C39E";
      ctx.beginPath(); ctx.arc(-19, -25, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(19, -25, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5CFD6";
      ctx.beginPath(); ctx.arc(-19, -25, 3.2, 0, Math.PI * 2); ctx.arc(19, -25, 3.2, 0, Math.PI * 2); ctx.fill();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#F7DFCA"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#EFCBA6";
      ctx.beginPath(); ctx.ellipse(0, -10, 28, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -4, 21, 14, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F2B6C1";
      ctx.beginPath();
      ctx.ellipse(-5, -31, 5, 3, -0.25, 0, Math.PI * 2);
      ctx.ellipse(5, -31, 5, 3, 0.25, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

    } else if (type === "lamb") {
      ctx.fillStyle = "#F6D5DC";
      ctx.beginPath(); ctx.ellipse(-25, -13, 6.5, 10, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(25, -13, 6.5, 10, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#D5EBE3"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF5EA";
      ctx.beginPath(); ctx.ellipse(0, -9, 23, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath();
      ctx.arc(-14, -25, 8.5, 0, Math.PI * 2);
      ctx.arc(0, -29, 10, 0, Math.PI * 2);
      ctx.arc(14, -25, 8.5, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

    } else if (type === "shiba") {
      ctx.fillStyle = "#E7B478";
      ctx.beginPath(); ctx.moveTo(-21, -18); ctx.lineTo(-24, -39); ctx.lineTo(-6, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(21, -18); ctx.lineTo(24, -39); ctx.lineTo(6, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#E8B77D"; ctx.fill(); ctx.stroke();
      // Red bandana scarf
      ctx.fillStyle = "#DF8A8E";
      ctx.beginPath(); ctx.moveTo(-19, 8); ctx.lineTo(19, 8); ctx.lineTo(0, 23); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#EBB981";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.ellipse(0, -2, 20, 13, 0, 0, Math.PI * 2); ctx.fill();
      // Cute cream eyebrow dots
      ctx.beginPath(); ctx.arc(-9, -19, 3.2, 0, Math.PI * 2); ctx.arc(9, -19, 3.2, 0, Math.PI * 2); ctx.fill();

    } else if (type === "redpanda") {
      ctx.fillStyle = "#D47F55";
      ctx.beginPath(); ctx.arc(-19, -27, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(19, -27, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.arc(-19, -27, 4.8, 0, Math.PI * 2); ctx.arc(19, -27, 4.8, 0, Math.PI * 2); ctx.fill();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#C7D8C2"; ctx.fill(); ctx.stroke();
      roundRect(ctx, -19, 7, 38, 9, 4.5);
      ctx.fillStyle = "#F4C998"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#DC8A5E";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Cream muzzle & eyebrow ovals
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath();
      ctx.ellipse(0, -2, 14, 9.5, 0, 0, Math.PI * 2);
      ctx.ellipse(-9, -19, 4.5, 2.4, -0.2, 0, Math.PI * 2);
      ctx.ellipse(9, -19, 4.5, 2.4, 0.2, 0, Math.PI * 2);
      ctx.fill();

    } else if (type === "koala") {
      ctx.fillStyle = "#C1C9D1";
      ctx.beginPath(); ctx.arc(-25, -15, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(25, -15, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.arc(-25, -15, 6, 0, Math.PI * 2); ctx.arc(25, -15, 6, 0, Math.PI * 2); ctx.fill();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#DDEAE2"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C7CFD7";
      ctx.beginPath(); ctx.ellipse(0, -10, 24, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Eucalyptus leaf on ear
      ctx.fillStyle = "#95BB96";
      ctx.beginPath(); ctx.ellipse(19, -28, 7, 3.5, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Iconic cute dark oval koala nose
      ctx.fillStyle = "#5B4E4A";
      ctx.beginPath(); ctx.ellipse(0, -9, 4.6, 6.2, 0, 0, Math.PI * 2); ctx.fill();

    } else if (type === "hedgehog") {
      // Soft spiky shell behind head
      ctx.fillStyle = "#B99474";
      ctx.beginPath();
      for (let i = 0; i <= 8; i++) {
        const a = Math.PI + (i / 8) * Math.PI;
        const rOut = i % 2 === 0 ? 31 : 25;
        const px = Math.cos(a) * rOut;
        const py = -11 + Math.sin(a) * (rOut - 3);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#F5E2C4"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F6E7D5";
      ctx.beginPath(); ctx.ellipse(0, -8, 23, 19, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Tiny green leaf in quills
      ctx.fillStyle = "#96BC8F";
      ctx.beginPath(); ctx.ellipse(-10, -35, 6.5, 3, -0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "otter") {
      ctx.fillStyle = "#B89373";
      ctx.beginPath(); ctx.arc(-20, -23, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(20, -23, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#C7E0EA"; ctx.fill(); ctx.stroke();
      // Cute pastel clam shell charm on shirt
      ctx.fillStyle = "#FCE4B0";
      ctx.beginPath(); ctx.arc(0, 21, 6.5, Math.PI, 0); ctx.lineTo(3, 25); ctx.lineTo(-3, 25); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C49E7D";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5E7D7";
      ctx.beginPath(); ctx.ellipse(0, -4, 17, 13, 0, 0, Math.PI * 2); ctx.fill();

    } else if (type === "deer") {
      // Cute small antlers
      ctx.strokeStyle = "#8C6345"; ctx.lineWidth = 3; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(-11, -28); ctx.lineTo(-16, -44); ctx.moveTo(-14, -36); ctx.lineTo(-8, -41);
      ctx.moveTo(11, -28); ctx.lineTo(16, -44); ctx.moveTo(14, -36); ctx.lineTo(8, -41);
      ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;
      ctx.fillStyle = "#DDAE82";
      ctx.beginPath(); ctx.ellipse(-22, -23, 9, 4.5, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(22, -23, 9, 4.5, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#D8E8D4"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E4B88E";
      ctx.beginPath(); ctx.ellipse(0, -10, 24, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF7EC";
      ctx.beginPath(); ctx.ellipse(0, -2, 14, 9, 0, 0, Math.PI * 2); ctx.fill();
      // Little white flower on antler
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(14, -36, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4CF74";
      ctx.beginPath(); ctx.arc(14, -36, 1.8, 0, Math.PI * 2); ctx.fill();

    } else if (type === "owl") {
      roundRect(ctx, -23, 6, 46, 32, 16);
      ctx.fillStyle = "#C7B099"; ctx.fill(); ctx.stroke();
      // Scalloped belly feathers
      ctx.fillStyle = "#F6ECE0";
      ctx.beginPath(); ctx.ellipse(0, 22, 14, 13, 0, 0, Math.PI * 2); ctx.fill();
      // Owl ear tufts & round head
      ctx.fillStyle = "#C7B099";
      ctx.beginPath(); ctx.moveTo(-21, -18); ctx.lineTo(-24, -35); ctx.lineTo(-9, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(21, -18); ctx.lineTo(24, -35); ctx.lineTo(9, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Cream facial disc + honey round spectacles
      ctx.fillStyle = "#FAF2E7";
      ctx.beginPath(); ctx.arc(-9.5, -11, 10.5, 0, Math.PI * 2); ctx.arc(9.5, -11, 10.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#C49553"; ctx.lineWidth = 1.9;
      ctx.beginPath(); ctx.arc(-9.5, -11, 8.2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(9.5, -11, 8.2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-1.3, -11); ctx.lineTo(1.3, -11); ctx.stroke();

    } else if (type === "raccoon") {
      ctx.fillStyle = "#A9AEB5";
      ctx.beginPath(); ctx.moveTo(-21, -18); ctx.lineTo(-23, -37); ctx.lineTo(-7, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(21, -18); ctx.lineTo(23, -37); ctx.lineTo(7, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#F4E1C6"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#B9BEC6";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Cute bandit mask
      ctx.fillStyle = "#6F747C";
      ctx.beginPath();
      ctx.ellipse(-10, -12, 8.5, 5.8, -0.18, 0, Math.PI * 2);
      ctx.ellipse(10, -12, 8.5, 5.8, 0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -2, 12, 8.5, 0, 0, Math.PI * 2); ctx.fill();
      customFace = true;
      drawFaceFeatures(ctx, 0, -10, mood, false, true, isBlinking);

    } else if (type === "alpaca") {
      // Tall cute alpaca ears
      ctx.fillStyle = "#FFF7EC";
      ctx.beginPath(); ctx.ellipse(-14, -36, 5.5, 13, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(14, -36, 5.5, 13, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#FFF7EC"; ctx.fill(); ctx.stroke();
      // Cozy pink knit scarf
      roundRect(ctx, -21, 6, 42, 11, 5.5);
      ctx.fillStyle = "#F1B7C6"; ctx.fill(); ctx.stroke();
      roundRect(ctx, 8, 12, 8, 15, 3);
      ctx.fill(); ctx.stroke();
      // Fluffy head + curly wool bangs
      ctx.fillStyle = "#FFF7EC";
      ctx.beginPath(); ctx.ellipse(0, -10, 24, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.arc(-11, -27, 7, 0, Math.PI * 2);
      ctx.arc(0, -30, 8.5, 0, Math.PI * 2);
      ctx.arc(11, -27, 7, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

    } else if (type === "seal") {
      roundRect(ctx, -24, 6, 48, 32, 18);
      ctx.fillStyle = "#EBF3F8"; ctx.fill(); ctx.stroke();
      // Sailor ribbon tie
      ctx.fillStyle = "#95B7D6";
      ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(-9, 17); ctx.lineTo(-6, 21); ctx.lineTo(0, 15); ctx.lineTo(6, 21); ctx.lineTo(9, 17); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Smooth round mochi-like seal head
      ctx.fillStyle = "#F6FAFD";
      ctx.beginPath(); ctx.ellipse(0, -9, 27, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Cute whiskers
      ctx.strokeStyle = "#8C9AA8"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-27, -4); ctx.lineTo(-19, -5); ctx.moveTo(27, -4); ctx.lineTo(19, -5); ctx.stroke();

    } else if (type === "squirrel") {
      // Fluffy curled tail peeking behind shoulder
      ctx.fillStyle = "#D79D6D";
      ctx.beginPath(); ctx.arc(24, 4, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#D79D6D";
      ctx.beginPath(); ctx.ellipse(-16, -29, 6, 10, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(16, -29, 6, 10, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#E9C89B"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#DEAA7B";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF7EC";
      ctx.beginPath(); ctx.ellipse(0, -3, 18, 12, 0, 0, Math.PI * 2); ctx.fill();
      // Cute autumn beret hat
      ctx.fillStyle = "#A96E4B";
      ctx.beginPath(); ctx.ellipse(-4, -30, 16, 7.5, -0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-6, -37); ctx.lineTo(-8, -41); ctx.stroke();

    } else if (type === "whale") {
      roundRect(ctx, -23, 8, 46, 30, 15);
      ctx.fillStyle = "#9CC2DE"; ctx.fill(); ctx.stroke();
      // Striped sailor shirt front
      ctx.fillStyle = "#FFFDF9";
      roundRect(ctx, -13, 12, 26, 22, 7); ctx.fill();
      ctx.strokeStyle = "#8BB2D1"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-11, 18); ctx.lineTo(11, 18); ctx.moveTo(-11, 24); ctx.lineTo(11, 24); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;
      // Round pastel whale head
      ctx.fillStyle = "#A7CBE6";
      ctx.beginPath(); ctx.ellipse(0, -9, 27, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, 2, 21, 9.5, 0, 0, Math.PI * 2); ctx.fill();
      // Little sailor cap on top
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(0, -29, 12, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      roundRect(ctx, -14, -32, 28, 5, 2.5);
      ctx.fillStyle = "#86B0D4"; ctx.fill(); ctx.stroke();

    } else if (type === "calico") {
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.moveTo(-21, -20); ctx.lineTo(-23, -38); ctx.lineTo(-7, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E8A670";
      ctx.beginPath(); ctx.moveTo(21, -20); ctx.lineTo(23, -38); ctx.lineTo(7, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#F0B6B8"; ctx.fill(); ctx.stroke();
      // Gold lucky bell
      ctx.fillStyle = "#F5CF6B";
      ctx.beginPath(); ctx.arc(0, 14, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Calico patches (ginger + dark chocolate)
      ctx.fillStyle = "#E8A670";
      ctx.beginPath(); ctx.arc(13, -21, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#695850";
      ctx.beginPath(); ctx.arc(-14, -22, 8, 0, Math.PI * 2); ctx.fill();

    } else if (type === "polarbear") {
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.arc(-18, -26, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(18, -26, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -23, 8, 46, 30, 14);
      ctx.fillStyle = "#DCE9F4"; ctx.fill(); ctx.stroke();
      // Cozy red winter scarf
      roundRect(ctx, -21, 6, 42, 11, 5);
      ctx.fillStyle = "#E08D95"; ctx.fill(); ctx.stroke();
      roundRect(ctx, -14, 14, 9, 15, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "chick") {
      roundRect(ctx, -21, 8, 42, 29, 15);
      ctx.fillStyle = "#D4E8CE"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE99F";
      ctx.beginPath(); ctx.ellipse(0, -9, 24, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Blooming white daisy on top
      ctx.fillStyle = "#FFFDF9";
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(Math.cos(a) * 5.2, -35 + Math.sin(a) * 4.5, 3.8, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = "#F4C962";
      ctx.beginPath(); ctx.arc(0, -35, 3.2, 0, Math.PI * 2); ctx.fill();

    } else if (type === "piggy") {
      ctx.fillStyle = "#F8C8D2";
      ctx.beginPath(); ctx.ellipse(-18, -26, 7.5, 6, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(18, -26, 7.5, 6, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#FCEBB6"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FBD6DE";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Cute straw sunhat
      ctx.fillStyle = "#F2D79B";
      ctx.beginPath(); ctx.ellipse(0, -29, 23, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -30, 13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Piggy snout
      ctx.fillStyle = "#F2A8B8";
      ctx.beginPath(); ctx.ellipse(0, -5, 7.2, 4.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#6A4742";
      ctx.beginPath(); ctx.arc(-2.5, -5, 1.3, 0, Math.PI * 2); ctx.arc(2.5, -5, 1.3, 0, Math.PI * 2); ctx.fill();

    } else if (type === "sloth") {
      roundRect(ctx, -23, 8, 46, 30, 15);
      ctx.fillStyle = "#C7DEC4"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C7B29B";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FAF2E6";
      ctx.beginPath(); ctx.ellipse(0, -7, 21, 16, 0, 0, Math.PI * 2); ctx.fill();
      // Soft sloth eye bands
      ctx.fillStyle = "#9C846E";
      ctx.beginPath();
      ctx.ellipse(-11, -11, 7.2, 4.4, -0.22, 0, Math.PI * 2);
      ctx.ellipse(11, -11, 7.2, 4.4, 0.22, 0, Math.PI * 2);
      ctx.fill();
      customFace = true;
      ctx.fillStyle = "rgba(239, 174, 184, 0.65)";
      ctx.beginPath(); ctx.ellipse(-15, -4, 4, 2.2, 0, 0, Math.PI * 2); ctx.ellipse(15, -4, 4, 2.2, 0, 0, Math.PI * 2); ctx.fill();
      drawFaceFeatures(ctx, 0, -10, mood, false, true, isBlinking);

    } else if (type === "unicorn") {
      // Pastel ears + golden spiral horn
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.moveTo(-20, -19); ctx.lineTo(-22, -37); ctx.lineTo(-8, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(20, -19); ctx.lineTo(22, -37); ctx.lineTo(8, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F7D67C";
      ctx.beginPath(); ctx.moveTo(-5, -29); ctx.lineTo(0, -49); ctx.lineTo(5, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#E8DAF5"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Pastel cotton-candy mane bangs
      ctx.fillStyle = "#F5C2D4";
      ctx.beginPath(); ctx.arc(-9, -27, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C3DFF4";
      ctx.beginPath(); ctx.arc(7, -27, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "axolotl") {
      // Fluffy pink external gills (3 frills each side)
      ctx.fillStyle = "#F09FB4";
      [-22, -12, -2].forEach((gy, i) => {
        ctx.beginPath(); ctx.ellipse(-28, gy, 8.5, 4.2, -0.35 + i * 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(28, gy, 8.5, 4.2, 0.35 - i * 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#D6EEF5"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE0E8";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Little yellow star hairpin
      ctx.fillStyle = "#F7D678";
      drawStar(ctx, 13, -24, 5.5);

    } else if (type === "royalcat") {
      // Royal velvet cape & cream fur trim
      roundRect(ctx, -25, 7, 50, 31, 14);
      ctx.fillStyle = "#D99AA8"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      roundRect(ctx, -17, 7, 34, 9, 4.5); ctx.fill(); ctx.stroke();
      // Cat ears
      ctx.fillStyle = "#FFF8EE";
      ctx.beginPath(); ctx.moveTo(-21, -20); ctx.lineTo(-23, -38); ctx.lineTo(-7, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(21, -20); ctx.lineTo(23, -38); ctx.lineTo(7, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF8EE";
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Golden Royal Crown with ruby gem!
      ctx.fillStyle = "#F5CF6B";
      ctx.beginPath();
      ctx.moveTo(-12, -29); ctx.lineTo(-14, -43); ctx.lineTo(-5, -36);
      ctx.lineTo(0, -46); ctx.lineTo(5, -36); ctx.lineTo(14, -43); ctx.lineTo(12, -29);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E68A9E";
      ctx.beginPath(); ctx.arc(0, -34, 2.7, 0, Math.PI * 2); ctx.fill();


    } else if (type === "mole_conductor") {
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#B88476"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5CF6B";
      ctx.beginPath(); ctx.arc(-5, 19, 2.2, 0, Math.PI * 2); ctx.arc(5, 19, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#C9B09A";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FAF0E4";
      ctx.beginPath(); ctx.ellipse(0, -4, 11, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#7D95B0";
      ctx.beginPath(); ctx.arc(0, -25, 17, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5CF6B"; ctx.fillRect(-16, -27, 32, 3.5);
      ctx.fillStyle = "#5C6E85";
      ctx.beginPath(); ctx.ellipse(0, -24, 20, 4.2, 0, 0, Math.PI); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5CF6B";
      ctx.beginPath(); ctx.arc(0, -33, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "octopus_pearl") {
      ctx.fillStyle = "#F2C6DC";
      [-18, -8, 8, 18].forEach((tx, idx) => {
        ctx.beginPath();
        ctx.ellipse(tx, 26 + (idx % 2) * 3, 7.5, 10, tx * 0.02, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      });
      roundRect(ctx, -21, 8, 42, 24, 12);
      ctx.fillStyle = "#BCE3E8"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4CBE0";
      ctx.beginPath(); ctx.ellipse(0, -11, 26, 23, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(13, -30, 4.2, 0, Math.PI * 2); ctx.arc(19, -26, 3.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#9ED4DE";
      ctx.beginPath(); ctx.arc(7, -29, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "blackcat_librarian") {
      ctx.fillStyle = "#6E636B";
      ctx.beginPath(); ctx.moveTo(-21, -18); ctx.lineTo(-23, -38); ctx.lineTo(-7, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(21, -18); ctx.lineTo(23, -38); ctx.lineTo(7, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E8BCC6";
      ctx.beginPath(); ctx.moveTo(-19, -21); ctx.lineTo(-20, -33); ctx.lineTo(-10, -26); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(19, -21); ctx.lineTo(20, -33); ctx.lineTo(10, -26); ctx.closePath(); ctx.fill();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#A9C4A0"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.moveTo(-10, 9); ctx.lineTo(0, 18); ctx.lineTo(10, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7D7079";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#F2CC74"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(-9, -11, 6.2, 0, Math.PI * 2); ctx.arc(9, -11, 6.2, 0, Math.PI * 2);
      ctx.moveTo(-2.8, -11); ctx.lineTo(2.8, -11); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;

    } else if (type === "poodle_lofi") {
      ctx.fillStyle = "#F5D7BC";
      [[-24, -6, 10], [24, -6, 10], [-23, 3, 8.5], [23, 3, 8.5]].forEach(([ex, ey, r]) => {
        ctx.beginPath(); ctx.arc(ex, ey, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#E8B4A8"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F8E1CB";
      ctx.beginPath(); ctx.ellipse(0, -10, 24, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      [-10, 0, 10].forEach((cx, i) => {
        ctx.beginPath(); ctx.arc(cx, -29 - (i === 1 ? 2 : 0), 8.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.strokeStyle = "#7D9E9E"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(0, -14, 27, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.7;
      ctx.fillStyle = "#A9D4D0";
      roundRect(ctx, -31, -18, 8, 16, 4); ctx.fill(); ctx.stroke();
      roundRect(ctx, 23, -18, 8, 16, 4); ctx.fill(); ctx.stroke();

    } else if (type === "fennec_fox") {
      ctx.fillStyle = "#FBE8CE";
      ctx.beginPath(); ctx.moveTo(-18, -16); ctx.lineTo(-34, -44); ctx.lineTo(-5, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(18, -16); ctx.lineTo(34, -44); ctx.lineTo(5, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4C5BA";
      ctx.beginPath(); ctx.moveTo(-17, -19); ctx.lineTo(-29, -39); ctx.lineTo(-9, -25); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(17, -19); ctx.lineTo(29, -39); ctx.lineTo(9, -25); ctx.closePath(); ctx.fill();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#E8B08E"; ctx.fill(); ctx.stroke();
      roundRect(ctx, -18, 6, 36, 9, 4.5);
      ctx.fillStyle = "#FFF5E2"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FBE8CE";
      ctx.beginPath(); ctx.ellipse(0, -10, 24, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#95BC8E";
      roundRect(ctx, 9, 8, 4, 8, 2); ctx.fill();

    } else if (type === "llama_potter") {
      ctx.fillStyle = "#FFF8EE";
      ctx.beginPath(); ctx.ellipse(-12, -37, 5.5, 13, -0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(12, -37, 5.5, 13, 0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F2CBC4";
      ctx.beginPath(); ctx.ellipse(-12, -37, 2.5, 7.5, -0.18, 0, Math.PI * 2); ctx.ellipse(12, -37, 2.5, 7.5, 0.18, 0, Math.PI * 2); ctx.fill();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#D99C82"; ctx.fill(); ctx.stroke();
      roundRect(ctx, -9, 18, 18, 10, 4);
      ctx.fillStyle = "#F6E8D8"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF8EE";
      ctx.beginPath(); ctx.ellipse(0, -10, 24, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      [-7, 0, 7].forEach((bx) => {
        ctx.beginPath(); ctx.arc(bx, -28, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });

    } else if (type === "owl_aviator") {
      roundRect(ctx, -23, 8, 46, 30, 15);
      ctx.fillStyle = "#A4C2DE"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F7E3AC";
      roundRect(ctx, -18, 7, 36, 8, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F7EFE2";
      ctx.beginPath(); ctx.moveTo(-21, -24); ctx.lineTo(-24, -36); ctx.lineTo(-10, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(21, -24); ctx.lineTo(24, -36); ctx.lineTo(10, -29); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -10, 26, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C9A16B";
      roundRect(ctx, -21, -30, 42, 6, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#D8EFFA"; ctx.strokeStyle = "#B88C46"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-9, -27, 7, 0, Math.PI * 2); ctx.arc(9, -27, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;

    } else if (type === "witch_cat") {
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#BFA8DC"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F6D988";
      drawStar(ctx, 0, 19, 5.2);
      ctx.fillStyle = "#F8F2FC";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-20, -21, 7, 5, -0.5, 0, Math.PI * 2); ctx.ellipse(20, -21, 7, 5, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#9D88C4";
      ctx.beginPath(); ctx.ellipse(0, -27, 23, 5.5, -0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-13, -27); ctx.quadraticCurveTo(-2, -52, 12, -46); ctx.lineTo(13, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F8DF8E";
      drawStar(ctx, 0, -35, 4.2);

    } else if (type === "onsen_monkey") {
      ctx.fillStyle = "#E8D5C5";
      ctx.beginPath(); ctx.arc(-24, -12, 7.5, 0, Math.PI * 2); ctx.arc(24, -12, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4C2C8";
      ctx.beginPath(); ctx.arc(-24, -12, 3.8, 0, Math.PI * 2); ctx.arc(24, -12, 3.8, 0, Math.PI * 2); ctx.fill();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#C6D8E4"; ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#8C6F5C"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-9, 9); ctx.lineTo(4, 24); ctx.moveTo(9, 9); ctx.lineTo(-2, 20); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;
      ctx.fillStyle = "#F5ECE2";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FAD7D8";
      ctx.beginPath(); ctx.ellipse(0, -8, 19, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFFDF9";
      roundRect(ctx, -14, -36, 28, 9, 4); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#C7D8E6"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(-11, -31.5); ctx.lineTo(11, -31.5); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;

    } else if (type === "crystal_swan") {
      roundRect(ctx, -23, 8, 46, 30, 15);
      ctx.fillStyle = "#F7E2EE"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(-20, 20, 8, 13, -0.25, 0, Math.PI * 2); ctx.ellipse(20, 20, 8, 13, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDFB";
      ctx.beginPath(); ctx.ellipse(0, -10, 24, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      [-8, 0, 8].forEach((px) => {
        ctx.beginPath(); ctx.arc(px, 10, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = "#F6D473"; ctx.strokeStyle = "#9C732C"; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-11, -29); ctx.lineTo(-8, -39); ctx.lineTo(-3, -33);
      ctx.lineTo(0, -43); ctx.lineTo(3, -33); ctx.lineTo(8, -39); ctx.lineTo(11, -29);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E899BC";
      ctx.beginPath(); ctx.arc(0, -34, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;

    } else if (type === "pigeon_post") {
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#9EC0D6"; ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#8C684C"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(-15, 9); ctx.lineTo(14, 30); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.6;
      ctx.fillStyle = "#FFFDF6";
      roundRect(ctx, 4, 19, 13, 9, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E88B98";
      ctx.beginPath(); ctx.arc(10.5, 23.5, 2.1, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 2;
      ctx.fillStyle = "#DCE5EE";
      ctx.beginPath(); ctx.ellipse(0, -10, 24, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#B8D8CE";
      ctx.beginPath(); ctx.ellipse(0, 8, 17, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7EA5C4";
      ctx.beginPath(); ctx.arc(0, -26, 16, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#EFA4AE"; ctx.fillRect(-15, -28, 30, 3.4);
      ctx.fillStyle = "#5F809C";
      ctx.beginPath(); ctx.ellipse(0, -25, 18.5, 3.8, 0, 0, Math.PI); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF9EC";
      roundRect(ctx, -4.5, -36, 9, 6.5, 1.5); ctx.fill(); ctx.stroke();

    } else if (type === "badger_knitter") {
      ctx.fillStyle = "#7D6B62";
      ctx.beginPath(); ctx.arc(-18, -25, 7.5, 0, Math.PI * 2); ctx.arc(18, -25, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF7EE";
      ctx.beginPath(); ctx.arc(-18, -25, 3.6, 0, Math.PI * 2); ctx.arc(18, -25, 3.6, 0, Math.PI * 2); ctx.fill();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#E2A69E"; ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#FBECE6"; ctx.lineWidth = 1.4;
      [-10, 0, 10].forEach((kx) => {
        ctx.beginPath(); ctx.moveTo(kx - 4, 18); ctx.lineTo(kx, 22); ctx.lineTo(kx + 4, 18); ctx.stroke();
      });
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;
      ctx.fillStyle = "#FFF9F2";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#917D73";
      ctx.beginPath(); ctx.ellipse(-11, -13, 6.5, 13, -0.12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(11, -13, 6.5, 13, 0.12, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#D8AE68"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(-9.5, -11, 5.8, 0, Math.PI * 2); ctx.arc(9.5, -11, 5.8, 0, Math.PI * 2);
      ctx.moveTo(-3.7, -11); ctx.lineTo(3.7, -11); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;
      ctx.fillStyle = "#B8CEB2";
      ctx.beginPath(); ctx.ellipse(0, -30, 18, 7.5, -0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#A37858"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(6, -38); ctx.lineTo(20, -25); ctx.stroke();
      ctx.fillStyle = "#F4B8C4"; ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(6, -38, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 2;

    } else if (type === "moth_botanist") {
      ctx.fillStyle = "#F6EBD4";
      ctx.beginPath(); ctx.ellipse(-22, 12, 13, 18, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(22, 12, 13, 18, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#D6C4EE";
      ctx.beginPath(); ctx.arc(-24, 10, 4.2, 0, Math.PI * 2); ctx.arc(24, 10, 4.2, 0, Math.PI * 2); ctx.fill();
      roundRect(ctx, -21, 8, 42, 30, 14);
      ctx.fillStyle = "#B8CEAC"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF7";
      [-10, 0, 10].forEach((fx) => {
        ctx.beginPath(); ctx.arc(fx, 10, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = "#FFFBF0";
      ctx.beginPath(); ctx.ellipse(0, -10, 24, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5D98E";
      ctx.beginPath(); ctx.ellipse(-13, -34, 5.2, 11, -0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(13, -34, 5.2, 11, 0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E8A6BC";
      ctx.beginPath(); ctx.arc(16, -24, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "ferret_director") {
      ctx.fillStyle = "#D9C0A8";
      ctx.beginPath(); ctx.arc(-19, -24, 7.5, 0, Math.PI * 2); ctx.arc(19, -24, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#6E657A"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.moveTo(-9, 9); ctx.lineTo(0, 19); ctx.lineTo(9, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E58B9A";
      ctx.beginPath(); ctx.moveTo(0, 15); ctx.lineTo(-8, 11); ctx.lineTo(-8, 19); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 15); ctx.lineTo(8, 11); ctx.lineTo(8, 19); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF6EA";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#BFA088";
      roundRect(ctx, -21, -17, 42, 11, 5.5); ctx.fill();
      ctx.fillStyle = "#DC8F9D";
      ctx.beginPath(); ctx.ellipse(-2, -30, 20, 7.5, -0.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F8DF90";
      ctx.beginPath(); ctx.arc(-2, -37.5, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "crane_origami") {
      roundRect(ctx, -23, 8, 46, 30, 15);
      ctx.fillStyle = "#8FAAC8"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.moveTo(-10, 9); ctx.lineTo(0, 25); ctx.lineTo(10, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#E5989B"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-5, 19); ctx.lineTo(5, 19); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;
      ctx.fillStyle = "#FFFDFB";
      ctx.beginPath(); ctx.ellipse(0, -10, 24, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E47C84";
      ctx.beginPath(); ctx.ellipse(0, -28, 9.5, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FBE5A4";
      ctx.beginPath(); ctx.moveTo(-22, -26); ctx.lineTo(-14, -35); ctx.lineTo(-10, -25); ctx.closePath(); ctx.fill(); ctx.stroke();

    } else if (type === "beaver_toymaker") {
      ctx.fillStyle = "#C99F7C";
      ctx.beginPath(); ctx.arc(-19, -24, 7.2, 0, Math.PI * 2); ctx.arc(19, -24, 7.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#F2CA6B"; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(15, -35); ctx.lineTo(27, -23); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#FBF2E4"; ctx.fill(); ctx.stroke();
      roundRect(ctx, -16, 13, 32, 25, 8);
      ctx.fillStyle = "#95B7DC"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F6D473";
      ctx.beginPath(); ctx.arc(-10, 16, 2.2, 0, Math.PI * 2); ctx.arc(10, 16, 2.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#D8B08E";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 21.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF7EC";
      ctx.beginPath(); ctx.ellipse(0, -2, 10, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      roundRect(ctx, -3.5, 0, 3.4, 5, 1); ctx.fill(); ctx.stroke();
      roundRect(ctx, 0.1, 0, 3.4, 5, 1); ctx.fill(); ctx.stroke();

    } else if (type === "chameleon_glass") {
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#D8C2EA"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      roundRect(ctx, -12, 16, 24, 15, 5); ctx.fill(); ctx.stroke();
      [["#F5B8C8", -6], ["#FCE296", 0], ["#A9DCE0", 6]].forEach(([col, gx]) => {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(gx, 23, 2.8, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = "#B8E2D4";
      ctx.beginPath(); ctx.moveTo(-11, -26); ctx.quadraticCurveTo(0, -45, 12, -26); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5C4D8";
      ctx.beginPath(); ctx.arc(-4, -33, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#C4E6C8";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 21, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255, 245, 215, 0.72)"; ctx.strokeStyle = "#C49C5C"; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.arc(-9, -24, 6.2, 0, Math.PI * 2); ctx.arc(9, -24, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;

    } else if (type === "stbernard_rescue") {
      ctx.fillStyle = "#B88464";
      ctx.beginPath(); ctx.ellipse(-24, -4, 8, 15, 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(24, -4, 8, 15, -0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -23, 8, 46, 30, 15);
      ctx.fillStyle = "#E8B6C2"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C9986E";
      roundRect(ctx, -9, 13, 18, 12, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.arc(0, 19, 4.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#E47E88";
      ctx.fillRect(-3, 18, 6, 2); ctx.fillRect(-1, 16, 2, 6);
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C99472";
      ctx.beginPath(); ctx.arc(-13, -21, 9.5, 0, Math.PI * 2); ctx.arc(13, -21, 9.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.stroke();

    } else if (type === "flamingo_terrace") {
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#F7C4BC"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F9D6CE";
      ctx.beginPath(); ctx.ellipse(-19, 21, 7, 12, -0.2, 0, Math.PI * 2); ctx.ellipse(19, 21, 7, 12, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F9C8C0";
      ctx.beginPath(); ctx.ellipse(0, -10, 23.5, 21.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5DFAC";
      ctx.beginPath(); ctx.ellipse(0, -27, 25, 6.2, -0.04, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -28, 13, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F2A66E";
      ctx.fillRect(-13, -31, 26, 3.8);
      ctx.beginPath(); ctx.arc(13, -29, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (type === "pegasus_cloud") {
      ctx.fillStyle = "#FFFDFC";
      ctx.beginPath(); ctx.moveTo(-18, 10); ctx.quadraticCurveTo(-36, -6, -30, 18); ctx.quadraticCurveTo(-24, 28, -16, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(18, 10); ctx.quadraticCurveTo(36, -6, 30, 18); ctx.quadraticCurveTo(24, 28, 16, 22); ctx.closePath(); ctx.fill(); ctx.stroke();
      roundRect(ctx, -23, 8, 46, 30, 15);
      ctx.fillStyle = "#F6E2F4"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F6D473";
      drawStar(ctx, 0, 20, 5.2);
      ctx.fillStyle = "#FFFDFB";
      ctx.beginPath(); ctx.moveTo(-18, -22); ctx.lineTo(-22, -37); ctx.lineTo(-9, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(18, -22); ctx.lineTo(22, -37); ctx.lineTo(9, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -10, 24.5, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      [["#F7C4D8", -9, -29], ["#FCE5A6", 0, -32], ["#BCE2F5", 9, -29]].forEach(([col, bx, by]) => {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.arc(bx, by, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.strokeStyle = "#E5B567"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.ellipse(0, -40, 14, 3.6, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#FCE59E";
      drawStar(ctx, 0, -43.5, 3.8);
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;

    } else {
      // Default: Bear (Gấu Mochi)
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(-18, -26, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(18, -26, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4D3D9";
      ctx.beginPath(); ctx.arc(-18, -26, 4.2, 0, Math.PI * 2); ctx.arc(18, -26, 4.2, 0, Math.PI * 2); ctx.fill();
      roundRect(ctx, -22, 8, 44, 30, 14);
      ctx.fillStyle = "#E7DEF2"; ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -10, 25, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    if (!customFace) {
      ctx.fillStyle = "rgba(239, 174, 184, 0.72)";
      ctx.beginPath();
      ctx.ellipse(-14, -5, 4.6, 2.5, 0, 0, Math.PI * 2);
      ctx.ellipse(14, -5, 4.6, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      drawFaceFeatures(ctx, 0, -10, mood, isBeak, false, isBlinking);
    }

    ctx.restore();
  }

  /* ==========================================================================
     VẼ ĐỦ 32 MÓN BÁNH & ĐỒ UỐNG CHI TIẾT TRÊN ĐĨA SỨ / KHAY GỖ
     ========================================================================== */
  function drawTreatOnPlate(ctx, x, y, treatId, t, fx) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = "#4A3525";
    ctx.lineWidth = 1.7;
    ctx.lineJoin = "round";

    const woodTrayIds = new Set(["mochi", "tiramisu", "sakuradango", "taiyaki", "mooncake", "gingerbread", "cinnamon", "train_sando", "pistachio_baklava", "canele_trio", "camellia_wagashi", "envelope_cookie", "origami_wagashi", "stroopwafel_stack", "fondue_berry", "orange_chiffon"]);
    ctx.fillStyle = woodTrayIds.has(treatId) ? "#E8CEAC" : "#FFFDF9";
    ctx.beginPath();
    ctx.ellipse(0, 10, 27, 7, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(130, 110, 96, 0.25)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 10, 20, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = "#4A3525";
    ctx.lineWidth = 1.65;

    if (treatId === "cake") {
      ctx.fillStyle = "#FDF2D6";
      ctx.beginPath(); ctx.moveTo(-17, 7); ctx.lineTo(-17, -11); ctx.lineTo(16, -15); ctx.lineTo(16, 7); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F3B6C2"; ctx.fillRect(-16, -4, 31, 4.2);
      ctx.fillStyle = "#FFFDF9"; ctx.fillRect(-16, 0.2, 31, 3.2);
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath();
      ctx.moveTo(-17, -11); ctx.lineTo(16, -15);
      ctx.quadraticCurveTo(11, -8, 6, -11);
      ctx.quadraticCurveTo(0, -7, -6, -10);
      ctx.quadraticCurveTo(-12, -6, -17, -11);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E68A9A";
      ctx.beginPath(); ctx.moveTo(0, -25); ctx.quadraticCurveTo(8, -22, 6, -14); ctx.quadraticCurveTo(0, -12, -6, -14); ctx.quadraticCurveTo(-8, -22, 0, -25); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#93BA8C";
      ctx.beginPath(); ctx.ellipse(-3, -14, 4, 1.8, -0.3, 0, Math.PI * 2); ctx.ellipse(3, -14, 4, 1.8, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(-2, -19, 1, 0, Math.PI * 2); ctx.arc(2, -17, 0.9, 0, Math.PI * 2); ctx.fill();

    } else if (treatId === "eggcoffee") {
      ctx.fillStyle = "#8C5E3E";
      ctx.beginPath(); ctx.moveTo(-12, -16); ctx.lineTo(12, -16); ctx.lineTo(9, 8); ctx.lineTo(-9, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FBE4A1";
      ctx.beginPath(); ctx.moveTo(-12, -16); ctx.lineTo(12, -16); ctx.lineTo(11, -5); ctx.quadraticCurveTo(0, -2, -11, -5); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FDF0C5";
      ctx.beginPath(); ctx.ellipse(0, -16, 12.2, 4.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7D5236";
      ctx.beginPath(); ctx.arc(-3, -16, 1, 0, Math.PI * 2); ctx.arc(2, -15, 0.9, 0, Math.PI * 2); ctx.arc(0, -17.5, 0.8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#A98F78"; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(5, -16); ctx.lineTo(12, -26); ctx.stroke();

    } else if (treatId === "matcha") {
      ctx.fillStyle = "#FFFDF7";
      ctx.beginPath(); ctx.moveTo(-12, -20); ctx.lineTo(12, -20); ctx.lineTo(9, 8); ctx.lineTo(-9, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#9BC193";
      ctx.beginPath(); ctx.moveTo(-10.5, -6); ctx.lineTo(10.5, -6); ctx.lineTo(9, 8); ctx.lineTo(-9, 8); ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255, 253, 249, 0.72)";
      ctx.strokeStyle = "rgba(130, 158, 124, 0.65)"; ctx.lineWidth = 1;
      ctx.fillRect(-6, -13, 6, 6); ctx.strokeRect(-6, -13, 6, 6);
      ctx.fillRect(1, -11, 5.5, 5.5); ctx.strokeRect(1, -11, 5.5, 5.5);
      ctx.strokeStyle = "#84A97E"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(4, -20); ctx.lineTo(9, -31); ctx.stroke();

    } else if (treatId === "pudding") {
      ctx.fillStyle = "#FCE7A9";
      ctx.beginPath(); ctx.moveTo(-16, 8); ctx.lineTo(-11, -12); ctx.lineTo(11, -12); ctx.lineTo(16, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#B47846";
      ctx.beginPath();
      ctx.moveTo(-11, -12); ctx.lineTo(11, -12); ctx.lineTo(12.5, -5);
      ctx.quadraticCurveTo(6, -1, 2, -6); ctx.quadraticCurveTo(-3, -2, -7, -6);
      ctx.quadraticCurveTo(-11, -3, -12.5, -5); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E58B9A";
      ctx.beginPath(); ctx.arc(0, -16, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#93BA8C";
      ctx.beginPath(); ctx.ellipse(5, -14, 3.8, 1.8, -0.35, 0, Math.PI * 2); ctx.fill();

    } else if (treatId === "mochi") {
      ctx.fillStyle = "#FFF7E8";
      ctx.beginPath(); ctx.ellipse(9, 0, 11.5, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FADAD5";
      ctx.beginPath(); ctx.ellipse(-7, 1, 13.5, 10.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(235, 152, 166, 0.45)";
      ctx.beginPath(); ctx.ellipse(-7, -3, 8, 4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#95BB8E";
      ctx.beginPath(); ctx.ellipse(-3, -10, 5.5, 2.6, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "croissant") {
      ctx.fillStyle = "#E9C086";
      ctx.beginPath();
      ctx.moveTo(-20, 6); ctx.quadraticCurveTo(-18, -11, 0, -12); ctx.quadraticCurveTo(18, -11, 20, 6);
      ctx.quadraticCurveTo(12, 10, 7, 5); ctx.quadraticCurveTo(0, 8, -7, 5); ctx.quadraticCurveTo(-12, 10, -20, 6);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#BA8B52"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(-9, -10); ctx.quadraticCurveTo(-11, -1, -8, 5);
      ctx.moveTo(9, -10); ctx.quadraticCurveTo(11, -1, 8, 5);
      ctx.moveTo(0, -12); ctx.lineTo(0, 6);
      ctx.stroke();

    } else if (treatId === "boba") {
      ctx.fillStyle = "#E8C9A2";
      ctx.beginPath(); ctx.moveTo(-12, -21); ctx.lineTo(12, -21); ctx.lineTo(9, 8); ctx.lineTo(-9, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8"; ctx.fillRect(-11.5, -20.5, 23, 5.5);
      ctx.fillStyle = "#4A3525";
      [[-5, 4.5], [0, 5.2], [5, 4.5], [-2.5, 0.5], [2.8, 0.5]].forEach(([px, py]) => {
        ctx.beginPath(); ctx.arc(px, py, 2.3, 0, Math.PI * 2); ctx.fill();
      });
      ctx.strokeStyle = "#E8A8B4"; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(3, -21); ctx.lineTo(7, -32); ctx.stroke();

    } else if (treatId === "pancake") {
      [4, -2, -8].forEach((py, idx) => {
        ctx.fillStyle = idx === 2 ? "#F2CA85" : "#E8BC76";
        ctx.beginPath(); ctx.ellipse(0, py, 17 - idx * 0.8, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = "#D49342";
      ctx.beginPath(); ctx.ellipse(0, -10, 10, 3.2, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FFF1B5";
      roundRect(ctx, -4.5, -16, 9, 6, 1.8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7D8EB2";
      ctx.beginPath(); ctx.arc(-9, -11, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "tiramisu") {
      ctx.fillStyle = "#FFF8EC";
      roundRect(ctx, -16, -13, 32, 20, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#B88B63";
      ctx.fillRect(-15, -5, 30, 3.8); ctx.fillRect(-15, 2.2, 30, 3.8);
      ctx.fillStyle = "#7A5236";
      roundRect(ctx, -16, -14.5, 32, 4.8, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(0, -16, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "macaron") {
      [
        { x: -7, y: 2, fill: "#F4C2CD", cream: "#FFFDF9" },
        { x: 8, y: 3, fill: "#C4DEC0", cream: "#FFFDF9" },
        { x: 0, y: -9, fill: "#FCE6A6", cream: "#F4C2CD" }
      ].forEach((m) => {
        ctx.fillStyle = m.fill;
        ctx.beginPath(); ctx.ellipse(m.x, m.y + 2.6, 10, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = m.cream; ctx.fillRect(m.x - 9.5, m.y - 1.2, 19, 3.2);
        ctx.fillStyle = m.fill;
        ctx.beginPath(); ctx.ellipse(m.x, m.y - 2.6, 10, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });

    } else if (treatId === "latte") {
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(14, -4, 6.2, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.7;
      ctx.fillStyle = "#F5E9D9";
      ctx.beginPath(); ctx.moveTo(-14, -14); ctx.lineTo(14, -14); ctx.lineTo(12, 3);
      ctx.quadraticCurveTo(10, 9, 0, 9); ctx.quadraticCurveTo(-10, 9, -12, 3); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#B88961";
      ctx.beginPath(); ctx.ellipse(0, -14, 14, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9"; drawHeart(ctx, 0, -13.5, 4.6);

    } else if (treatId === "berrysoda") {
      const g = ctx.createLinearGradient(0, -21, 0, 8);
      g.addColorStop(0, "#FCEBF0"); g.addColorStop(0.5, "#F7C5D1"); g.addColorStop(1, "#EA9EB0");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-11.5, -21); ctx.lineTo(11.5, -21); ctx.lineTo(8.5, 8); ctx.lineTo(-8.5, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE79D";
      ctx.beginPath(); ctx.arc(-10, -20, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#95BC8E";
      ctx.beginPath(); ctx.ellipse(-2, -22, 5, 2.4, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#9DBBD6"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(4, -21); ctx.lineTo(9, -31); ctx.stroke();

    } else if (treatId === "sakuradango") {
      // Skewer + 3 tricolor dango balls
      ctx.strokeStyle = "#A9825A"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-19, 5); ctx.lineTo(20, -18); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.6;
      [
        { x: -10, y: 0, c: "#C2DEB8" },
        { x: 0, y: -6, c: "#FFFDF9" },
        { x: 10, y: -12, c: "#F6C2D0" }
      ].forEach((b) => {
        ctx.fillStyle = b.c;
        ctx.beginPath(); ctx.arc(b.x, b.y, 7.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });

    } else if (treatId === "taiyaki") {
      // Cute golden fish-shaped waffle pastry
      ctx.fillStyle = "#E6B574";
      ctx.beginPath();
      ctx.moveTo(-19, -2);
      ctx.quadraticCurveTo(-7, -15, 9, -7);
      ctx.lineTo(19, -13); ctx.lineTo(15, -2); ctx.lineTo(19, 8); ctx.lineTo(9, 3);
      ctx.quadraticCurveTo(-7, 11, -19, -2);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#5A3D2B";
      ctx.beginPath(); ctx.arc(-10, -4, 1.7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#B68246"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(-2, -2, 4, -0.7, 0.7); ctx.stroke();
      ctx.beginPath(); ctx.arc(3, -2, 4, -0.7, 0.7); ctx.stroke();

    } else if (treatId === "cupcake") {
      // Paper liner + lavender whipped swirl + golden star sprinkle
      ctx.fillStyle = "#F4D5DF";
      ctx.beginPath(); ctx.moveTo(-12, -5); ctx.lineTo(12, -5); ctx.lineTo(9, 8); ctx.lineTo(-9, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#D8C4EC";
      ctx.beginPath(); ctx.ellipse(0, -8, 14, 6.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -14, 10, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -19, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F6D473"; drawStar(ctx, 0, -24, 4.5);

    } else if (treatId === "waffle") {
      ctx.fillStyle = "#E9BE7C";
      ctx.beginPath(); ctx.ellipse(0, -1, 18, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#BC8B4A"; ctx.lineWidth = 1.3;
      for (let gx = -10; gx <= 10; gx += 6.5) {
        ctx.beginPath(); ctx.moveTo(gx, -10); ctx.lineTo(gx, 8); ctx.stroke();
      }
      for (let gy = -6; gy <= 6; gy += 6) {
        ctx.beginPath(); ctx.moveTo(-14, gy); ctx.lineTo(14, gy); ctx.stroke();
      }
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.5;
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(0, -6, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E78C9C";
      ctx.beginPath(); ctx.arc(4, -10, 3.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "donut") {
      ctx.fillStyle = "#ECC38A";
      ctx.beginPath(); ctx.ellipse(0, 0, 17, 10.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5B8C8";
      ctx.beginPath(); ctx.ellipse(0, -2, 16, 8.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -1, 5.2, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Rainbow pastel sprinkles
      [["#FCE48C", -9, -4], ["#B6DEB0", 9, -4], ["#B6D4EE", -5, 3], ["#FFFDF9", 6, 3], ["#FCE48C", 1, -7]].forEach(([c, sx, sy]) => {
        ctx.fillStyle = c; ctx.fillRect(sx, sy, 3.5, 1.8);
      });

    } else if (treatId === "peachtea") {
      const g = ctx.createLinearGradient(0, -21, 0, 8);
      g.addColorStop(0, "#FDE6BD"); g.addColorStop(0.55, "#F7BC8E"); g.addColorStop(1, "#E89974");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-12, -21); ctx.lineTo(12, -21); ctx.lineTo(9, 8); ctx.lineTo(-9, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Peach slice & mint
      ctx.fillStyle = "#F6B094";
      ctx.beginPath(); ctx.arc(-9, -19, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#95BC8E";
      ctx.beginPath(); ctx.ellipse(0, -22, 5, 2.3, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#D49B6A"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(4, -21); ctx.lineTo(9, -31); ctx.stroke();

    } else if (treatId === "hotcocoa") {
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(14, -4, 6, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.7;
      ctx.fillStyle = "#E8B7C2";
      roundRect(ctx, -14, -14, 28, 22, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7D5239";
      ctx.beginPath(); ctx.ellipse(0, -14, 14, 4.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Mini white marshmallows floating on top
      ctx.fillStyle = "#FFFDF9";
      [[-5, -15], [1, -16], [6, -14.5]].forEach(([mx, my]) => {
        roundRect(ctx, mx - 3, my - 2.6, 6, 5.2, 2); ctx.fill(); ctx.stroke();
      });

    } else if (treatId === "cinnamon") {
      ctx.fillStyle = "#D9A46E";
      ctx.beginPath(); ctx.ellipse(0, 0, 17, 10.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Cinnamon swirl
      ctx.strokeStyle = "#8C5832"; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(0, -1, 10, 0, Math.PI * 1.6);
      ctx.arc(0, -1, 5.5, Math.PI * 1.6, Math.PI * 3.1);
      ctx.stroke();
      // Vanilla glaze drizzle
      ctx.strokeStyle = "#FFFDF7"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(-10, -4); ctx.quadraticCurveTo(0, -10, 10, -3); ctx.stroke();

    } else if (treatId === "starparfait") {
      // Tall footed parfait glass
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.moveTo(-8, 8); ctx.lineTo(8, 8); ctx.lineTo(2, 2); ctx.lineTo(-2, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FBE3EC";
      ctx.beginPath(); ctx.moveTo(-13, -17); ctx.lineTo(13, -17); ctx.lineTo(7, 2); ctx.lineTo(-7, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5B8C8"; ctx.fillRect(-9.5, -8, 19, 4);
      // Whipped cream scoop + star cookie
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(0, -19, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F7D573"; drawStar(ctx, 7, -25, 6);

    } else if (treatId === "cheesecake") {
      // Burnt Basque cheesecake wedge
      ctx.fillStyle = "#FCE9B8";
      ctx.beginPath(); ctx.moveTo(-17, 7); ctx.lineTo(-17, -11); ctx.lineTo(16, -14); ctx.lineTo(16, 7); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#9C653D";
      ctx.beginPath(); ctx.moveTo(-17, -11); ctx.lineTo(16, -14); ctx.lineTo(16, -8); ctx.lineTo(-17, -6); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(6, -15, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "chestnutmont") {
      // Mont Blanc chestnut dome with layered piped chestnut strings
      ctx.fillStyle = "#C9986B";
      ctx.beginPath(); ctx.moveTo(-16, 7); ctx.quadraticCurveTo(0, -25, 16, 7); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#8C603D"; ctx.lineWidth = 1.3;
      for (let i = -3; i <= 3; i++) {
        ctx.beginPath(); ctx.moveTo(i * 4.2, 6); ctx.quadraticCurveTo(i * 2.5, -8, 0, -14); ctx.stroke();
      }
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.6;
      ctx.fillStyle = "#824F2E";
      ctx.beginPath(); ctx.arc(0, -15, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "seasaltice") {
      // Waffle cone standing in mini dish + sea-salt pastel blue swirl
      ctx.fillStyle = "#E8BE84";
      ctx.beginPath(); ctx.moveTo(-9, -8); ctx.lineTo(9, -8); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#B7E2EF";
      ctx.beginPath(); ctx.ellipse(0, -11, 12.5, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -17, 9, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -22, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(-4, -12, 1.3, 0, Math.PI * 2); ctx.arc(4, -17, 1.2, 0, Math.PI * 2); ctx.fill();

    } else if (treatId === "mooncake") {
      // Scalloped golden mooncake with lotus emblem
      ctx.fillStyle = "#DF9D58";
      ctx.beginPath(); ctx.ellipse(0, 0, 16, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#EAB372";
      ctx.beginPath(); ctx.ellipse(0, -3, 14, 7.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#9C612B"; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.arc(0, -3, 4.2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-7, -3); ctx.lineTo(7, -3); ctx.moveTo(0, -8); ctx.lineTo(0, 2); ctx.stroke();

    } else if (treatId === "gingerbread") {
      // Adorable gingerbread cookie man resting on tray
      ctx.fillStyle = "#C68853";
      ctx.beginPath(); ctx.arc(0, -13, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      roundRect(ctx, -12, -5, 24, 5, 2.5); ctx.fill(); ctx.stroke();
      roundRect(ctx, -7, -5, 14, 13, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(-2.8, -14, 1.2, 0, Math.PI * 2); ctx.arc(2.8, -14, 1.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#E58B9A";
      ctx.beginPath(); ctx.arc(0, 0, 1.8, 0, Math.PI * 2); ctx.arc(0, 4.5, 1.8, 0, Math.PI * 2); ctx.fill();

    } else if (treatId === "herbalpot") {
      // Cozy pastel ceramic teapot with chamomile blossom
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(14, -4, 6, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-13, -3); ctx.quadraticCurveTo(-22, -6, -21, -13); ctx.stroke();
      ctx.lineWidth = 1.7;
      ctx.fillStyle = "#DCEAD8";
      ctx.beginPath(); ctx.ellipse(0, -3, 15, 11.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.ellipse(0, -14, 9, 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -18, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F7D678";
      ctx.beginPath(); ctx.arc(0, -3, 3.5, 0, Math.PI * 2); ctx.fill();

    } else if (treatId === "lemontart") {
      ctx.fillStyle = "#E5BA7C";
      ctx.beginPath(); ctx.moveTo(-17, -4); ctx.lineTo(17, -4); ctx.lineTo(13, 8); ctx.lineTo(-13, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FCE58A";
      ctx.beginPath(); ctx.ellipse(0, -4, 16.5, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(-5, -8, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#95BC8E";
      ctx.beginPath(); ctx.ellipse(5, -7, 4.5, 2, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "melonpan") {
      ctx.fillStyle = "#F4D594";
      ctx.beginPath(); ctx.arc(0, 4, 16, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#C99E55"; ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(-11, -4); ctx.lineTo(5, 4); ctx.moveTo(-5, -10); ctx.lineTo(11, 3);
      ctx.moveTo(11, -4); ctx.lineTo(-5, 4); ctx.moveTo(5, -10); ctx.lineTo(-11, 3);
      ctx.stroke();

    } else if (treatId === "crepe") {
      // Cone crepe wrapped in pastel pink paper
      ctx.fillStyle = "#F7DCE2";
      ctx.beginPath(); ctx.moveTo(-12, -11); ctx.lineTo(12, -11); ctx.lineTo(0, 9); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F3D399";
      ctx.beginPath(); ctx.arc(0, -11, 12, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(-4, -15, 5.5, 0, Math.PI * 2); ctx.arc(4, -15, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E68A9A";
      ctx.beginPath(); ctx.arc(0, -19, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "galaxysoda") {
      const g = ctx.createLinearGradient(0, -22, 0, 8);
      g.addColorStop(0, "#7582B8"); g.addColorStop(0.5, "#B69AD4"); g.addColorStop(1, "#A6D9DC");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-11.5, -21); ctx.lineTo(11.5, -21); ctx.lineTo(8.5, 8); ctx.lineTo(-8.5, 8); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF6B8";
      drawStar(ctx, -4, -10, 3.8); drawStar(ctx, 4, -3, 3);
      ctx.strokeStyle = "#F5D786"; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(4, -21); ctx.lineTo(9, -31); ctx.stroke();

    } else if (treatId === "royalcake") {
      // 2-tier Royal Crown Celebration Cake!
      ctx.fillStyle = "#FFF5E4";
      roundRect(ctx, -18, -5, 36, 13, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F6C8D4";
      ctx.fillRect(-17, 0, 34, 3.5);
      ctx.fillStyle = "#FFFDF8";
      roundRect(ctx, -12, -16, 24, 11, 3); ctx.fill(); ctx.stroke();
      // Tiny golden crown on top
      ctx.fillStyle = "#F5CF6B";
      ctx.beginPath();
      ctx.moveTo(-7, -16); ctx.lineTo(-8, -24); ctx.lineTo(-3, -20);
      ctx.lineTo(0, -26); ctx.lineTo(3, -20); ctx.lineTo(8, -24); ctx.lineTo(7, -16);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E68A9E";
      ctx.beginPath(); ctx.arc(0, -19, 1.8, 0, Math.PI * 2); ctx.fill();
    } else if (treatId === "train_sando") {
      ctx.fillStyle = "#FFF9EC";
      ctx.beginPath(); ctx.moveTo(-17, 7); ctx.lineTo(0, -17); ctx.lineTo(17, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDFB";
      ctx.beginPath(); ctx.moveTo(-12, 6); ctx.lineTo(0, -11); ctx.lineTo(12, 6); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#E88296";
      ctx.beginPath(); ctx.arc(-4, -1, 4.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#98C48B";
      ctx.beginPath(); ctx.arc(5, 2, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "jellyfish_parfait") {
      ctx.fillStyle = "#B8E6EE";
      ctx.beginPath(); ctx.moveTo(-11, -12); ctx.lineTo(11, -12); ctx.lineTo(8, 8); ctx.lineTo(-8, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8ACCD8"; ctx.fillRect(-8, 0, 16, 7);
      ctx.fillStyle = "#F7C4D6";
      ctx.beginPath(); ctx.arc(0, -14, 9.5, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#E8A2BA"; ctx.lineWidth = 1.4;
      [-4, 0, 4].forEach((tx) => {
        ctx.beginPath(); ctx.moveTo(tx, -14); ctx.quadraticCurveTo(tx + 2, -8, tx - 1, -4); ctx.stroke();
      });

    } else if (treatId === "book_millefeuille") {
      ctx.fillStyle = "#E6BD85";
      ctx.beginPath(); ctx.moveTo(-18, 5); ctx.quadraticCurveTo(-9, 1, 0, 5); ctx.quadraticCurveTo(9, 1, 18, 5);
      ctx.lineTo(18, -9); ctx.quadraticCurveTo(9, -13, 0, -9); ctx.quadraticCurveTo(-9, -13, -18, -9);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF9EC";
      ctx.beginPath(); ctx.moveTo(-16, -2); ctx.quadraticCurveTo(-8, -6, 0, -2); ctx.quadraticCurveTo(8, -6, 16, -2);
      ctx.lineTo(16, -7); ctx.quadraticCurveTo(8, -11, 0, -7); ctx.quadraticCurveTo(-8, -11, -16, -7);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#E68295";
      ctx.beginPath(); ctx.arc(0, -10, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "vinyl_cake") {
      ctx.fillStyle = "#6F5144";
      ctx.beginPath(); ctx.ellipse(0, 1, 18, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#876354";
      ctx.beginPath(); ctx.ellipse(0, -5, 18, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(255, 244, 232, 0.35)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.ellipse(0, -5, 13, 6.2, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.4;
      ctx.fillStyle = "#F5B8C8";
      ctx.beginPath(); ctx.ellipse(0, -5, 6.5, 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#4A3525";
      ctx.beginPath(); ctx.arc(0, -5, 1.4, 0, Math.PI * 2); ctx.fill();

    } else if (treatId === "pistachio_baklava") {
      ctx.fillStyle = "#EBC37A";
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(17, -4); ctx.lineTo(17, 5); ctx.lineTo(0, 10); ctx.lineTo(-17, 5); ctx.lineTo(-17, -4); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F7DA9C";
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(16, -4); ctx.lineTo(0, 3); ctx.lineTo(-16, -4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#94BD82";
      [[-4, -6], [0, -8], [4, -6], [0, -4]].forEach(([px, py]) => {
        ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill();
      });

    } else if (treatId === "canele_trio") {
      [[-9, 2, 0.88], [9, 2, 0.88], [0, -1, 1.0]].forEach(([cx, cy, sc]) => {
        ctx.fillStyle = "#A36B46";
        ctx.beginPath();
        ctx.moveTo(cx - 8 * sc, cy + 6 * sc);
        ctx.lineTo(cx - 6.5 * sc, cy - 11 * sc);
        ctx.quadraticCurveTo(cx, cy - 15 * sc, cx + 6.5 * sc, cy - 11 * sc);
        ctx.lineTo(cx + 8 * sc, cy + 6 * sc);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#FFF5DE";
        ctx.beginPath(); ctx.ellipse(cx, cy - 11 * sc, 5.2 * sc, 2.4 * sc, 0, 0, Math.PI * 2); ctx.fill();
      });

    } else if (treatId === "choux_balloon") {
      ctx.fillStyle = "#DFB384";
      roundRect(ctx, -6, 1, 12, 7, 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#8C6F56"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.moveTo(-4, 1); ctx.lineTo(-6, -5); ctx.moveTo(4, 1); ctx.lineTo(6, -5); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.6;
      ctx.fillStyle = "#F6D9A8";
      ctx.beginPath(); ctx.arc(0, -13, 11.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5C2D1";
      ctx.beginPath(); ctx.arc(0, -13, 11.5, Math.PI * 1.1, Math.PI * 1.9); ctx.closePath(); ctx.fill(); ctx.stroke();

    } else if (treatId === "crystal_tea") {
      ctx.fillStyle = "#E6D2FA";
      ctx.beginPath(); ctx.arc(0, -3, 12.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F5BFD6";
      ctx.beginPath(); ctx.arc(0, -3, 11.2, 0.15, Math.PI - 0.15); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#FFFDF9";
      roundRect(ctx, -4.5, -20, 9, 8, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#D4B186";
      roundRect(ctx, -3.8, -24, 7.6, 4.5, 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF6B8";
      drawStar(ctx, -3, -1, 3.2); drawStar(ctx, 4, -5, 2.4);

    } else if (treatId === "camellia_wagashi") {
      ctx.fillStyle = "#95BC8E";
      ctx.beginPath(); ctx.ellipse(0, 6, 20, 5.5, -0.06, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E88B98";
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
        ctx.beginPath(); ctx.arc(Math.cos(a) * 6.5, -4 + Math.sin(a) * 5.2, 6.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = "#FCE38A";
      ctx.beginPath(); ctx.arc(0, -4, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "musicbox_gateau") {
      ctx.fillStyle = "#FFF6E8";
      ctx.beginPath(); ctx.ellipse(0, 2, 16, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDFB";
      ctx.beginPath(); ctx.ellipse(-4, -3, 10, 6.5, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#FFFDFB"; ctx.lineWidth = 4.2;
      ctx.beginPath(); ctx.moveTo(8, 0); ctx.bezierCurveTo(14, -12, 6, -20, 1, -15); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(8, 0); ctx.bezierCurveTo(14, -12, 6, -20, 1, -15); ctx.stroke();
      ctx.fillStyle = "#F5CF6B";
      drawStar(ctx, -11, -14, 4);

    } else if (treatId === "envelope_cookie") {
      ctx.fillStyle = "#F4D4A2";
      roundRect(ctx, -17, -11, 34, 21, 3); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-16, -10); ctx.lineTo(0, 1); ctx.lineTo(16, -10); ctx.stroke();
      ctx.fillStyle = "#E67E8E";
      ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF7F8";
      ctx.beginPath(); ctx.arc(-1.2, -1.2, 1.3, 0, Math.PI * 2); ctx.fill();

    } else if (treatId === "almond_milk_coffee") {
      ctx.fillStyle = "#D8B392";
      ctx.beginPath(); ctx.moveTo(-11, -13); ctx.lineTo(11, -13); ctx.lineTo(8.5, 8); ctx.lineTo(-8.5, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF8EE";
      ctx.beginPath(); ctx.ellipse(0, -13, 11.5, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C99A6B";
      [[-4, -14, -0.3], [3, -13, 0.3], [0, -16, 0]].forEach(([ax, ay, rot]) => {
        ctx.beginPath(); ctx.ellipse(ax, ay, 3.2, 1.6, rot, 0, Math.PI * 2); ctx.fill();
      });

    } else if (treatId === "yarn_cake") {
      ctx.fillStyle = "#D5BBE8";
      ctx.beginPath(); ctx.arc(0, -4, 13.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#B08FCC"; ctx.lineWidth = 1.4;
      [-7, -2, 3, 8].forEach((off) => {
        ctx.beginPath(); ctx.arc(off, -4, 10, -0.8, 0.8); ctx.stroke();
      });
      ctx.strokeStyle = "#8C5E44"; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-14, -18); ctx.lineTo(9, 1); ctx.moveTo(14, -18); ctx.lineTo(-9, 1); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.4;
      ctx.fillStyle = "#F5C2D1";
      ctx.beginPath(); ctx.arc(-14, -18, 2.8, 0, Math.PI * 2); ctx.arc(14, -18, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "spiced_chai") {
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(12, -2, 5.2, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
      ctx.lineWidth = 1.6;
      ctx.fillStyle = "#E8B4A8";
      roundRect(ctx, -12, -12, 24, 20, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF8EF";
      ctx.beginPath(); ctx.ellipse(0, -12, 11.5, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#9C6746";
      roundRect(ctx, 2, -21, 3.2, 10, 1.2); ctx.fill(); ctx.stroke();

    } else if (treatId === "pressed_flower_tart") {
      ctx.fillStyle = "#E5B97E";
      ctx.beginPath(); ctx.moveTo(-16, -3); ctx.lineTo(16, -3); ctx.lineTo(12, 8); ctx.lineTo(-12, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255, 246, 204, 0.9)";
      ctx.beginPath(); ctx.ellipse(0, -4, 15, 6.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#A9C4EC";
      for (let i = 0; i < 5; i++) {
        const a = (i * Math.PI * 2) / 5;
        ctx.beginPath(); ctx.arc(-4 + Math.cos(a) * 3, -5 + Math.sin(a) * 2.2, 2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#F5D97E"; ctx.beginPath(); ctx.arc(-4, -5, 1.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F4B4C6"; ctx.beginPath(); ctx.arc(6, -3, 2.8, 0, Math.PI * 2); ctx.fill();

    } else if (treatId === "elderflower_fizz") {
      ctx.fillStyle = "#E4F4EE";
      ctx.beginPath(); ctx.moveTo(-10, -14); ctx.lineTo(10, -14); ctx.lineTo(7.5, 8); ctx.lineTo(-7.5, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F8D286";
      ctx.beginPath(); ctx.arc(2, -5, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E5C4F2";
      ctx.beginPath(); ctx.ellipse(9, -16, 4.5, 3, -0.4, 0, Math.PI * 2); ctx.ellipse(13, -13, 3.5, 2.5, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "popcorn_sundae") {
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.moveTo(-11, -6); ctx.lineTo(11, -6); ctx.lineTo(8, 8); ctx.lineTo(-8, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E89AA4";
      ctx.fillRect(-7, -5, 3.2, 12); ctx.fillRect(0, -5, 3.2, 12); ctx.fillRect(5.5, -5, 2.5, 11);
      ctx.fillStyle = "#FCE9B4";
      [[-7, -10], [0, -14], [7, -10], [-3, -17], [4, -16]].forEach(([px, py]) => {
        ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });

    } else if (treatId === "butter_soda_float") {
      ctx.strokeStyle = "#E89AA4"; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(4, -12); ctx.lineTo(10, -24); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.6;
      ctx.fillStyle = "#F8D88E";
      ctx.beginPath(); ctx.moveTo(-10, -12); ctx.lineTo(10, -12); ctx.lineTo(7.5, 8); ctx.lineTo(-7.5, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF6";
      ctx.beginPath(); ctx.arc(0, -14, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#E47E88";
      ctx.beginPath(); ctx.arc(0, -22, 2.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "origami_wagashi") {
      ctx.fillStyle = "#FBE9EE";
      ctx.beginPath(); ctx.moveTo(-16, 4); ctx.lineTo(0, -14); ctx.lineTo(16, 4); ctx.lineTo(0, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F4B6C4";
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.lineTo(13, -6); ctx.lineTo(2, 4); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(-15, -13); ctx.lineTo(-10, 2); ctx.closePath(); ctx.fill(); ctx.stroke();

    } else if (treatId === "hojicha_oat") {
      ctx.fillStyle = "#DFCBB8";
      ctx.beginPath(); ctx.arc(0, -4, 13.5, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#C99F78";
      ctx.beginPath(); ctx.ellipse(0, -4, 13.5, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFF6E8";
      ctx.beginPath(); ctx.ellipse(0, -4, 8.5, 2.6, 0, 0, Math.PI * 2); ctx.fill();

    } else if (treatId === "stroopwafel_stack") {
      [4, -2, -8].forEach((sy) => {
        ctx.fillStyle = "#E2B272";
        ctx.beginPath(); ctx.ellipse(0, sy, 15, 5.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#B87842";
        ctx.beginPath(); ctx.ellipse(0, sy + 2.2, 13, 2.5, 0, 0, Math.PI); ctx.fill();
      });
      ctx.fillStyle = "#FFFBF2";
      ctx.beginPath(); ctx.arc(0, -13, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "tulip_latte") {
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(12, -2, 5, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
      ctx.lineWidth = 1.6;
      ctx.fillStyle = "#FFFDF9";
      roundRect(ctx, -12, -11, 24, 19, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#95B8DE";
      ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#C99B74";
      ctx.beginPath(); ctx.ellipse(0, -11, 11.5, 3.8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF9";
      ctx.beginPath(); ctx.arc(0, -11, 3, 0, Math.PI * 2); ctx.fill();

    } else if (treatId === "mirror_glaze_mousse") {
      const g = ctx.createLinearGradient(-14, -14, 14, 6);
      g.addColorStop(0, "#F6BFD6"); g.addColorStop(0.5, "#FCE6A6"); g.addColorStop(1, "#B8E2EC");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(0, 3, 15, Math.PI, 0); ctx.lineTo(15, 7); ctx.lineTo(-15, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-4, -3, 7, Math.PI * 1.1, Math.PI * 1.65); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.6;

    } else if (treatId === "peach_prism_soda") {
      const g = ctx.createLinearGradient(0, -16, 0, 8);
      g.addColorStop(0, "#FAD2C4"); g.addColorStop(1, "#F5A8B8");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-10, -15); ctx.lineTo(10, -15); ctx.lineTo(7.5, 8); ctx.lineTo(-7.5, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      [["#BCE6EE", -3, -6], ["#FBF0B6", 3, -1], ["#E2C6F5", -2, 2]].forEach(([col, qx, qy]) => {
        ctx.fillStyle = col;
        roundRect(ctx, qx - 3, qy - 3, 6, 6, 1.2); ctx.fill(); ctx.stroke();
      });

    } else if (treatId === "fondue_berry") {
      ctx.fillStyle = "#E8A6B4";
      ctx.beginPath(); ctx.arc(0, -1, 13, 0, Math.PI); ctx.lineTo(-13, -1); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8C5846";
      ctx.beginPath(); ctx.ellipse(0, -1, 13, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#7D6250"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(2, -2); ctx.lineTo(12, -18); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.5;
      ctx.fillStyle = "#E6788A";
      ctx.beginPath(); ctx.arc(9, -14, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "alpine_cocoa_mint") {
      ctx.fillStyle = "#8E6350";
      ctx.beginPath(); ctx.moveTo(-11, -11); ctx.lineTo(11, -11); ctx.lineTo(8.5, 8); ctx.lineTo(-8.5, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDFB";
      ctx.beginPath(); ctx.moveTo(-11, -11); ctx.quadraticCurveTo(0, -28, 11, -11); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#9ED4B8";
      ctx.beginPath(); ctx.ellipse(4, -18, 4.2, 2.2, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    } else if (treatId === "orange_chiffon") {
      ctx.fillStyle = "#F8CC8E";
      ctx.beginPath(); ctx.moveTo(-16, 7); ctx.lineTo(-13, -10); ctx.lineTo(13, -10); ctx.lineTo(16, 7); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDF8";
      ctx.beginPath(); ctx.ellipse(0, -10, 13.5, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F49E58";
      ctx.beginPath(); ctx.arc(0, -14, 5.2, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();

    } else if (treatId === "citrus_honey_tea") {
      ctx.fillStyle = "#FBE29E";
      roundRect(ctx, -11, -15, 22, 23, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#F29C54";
      ctx.beginPath(); ctx.arc(-2, -3, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#82AD78"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(4, -6); ctx.lineTo(9, -20); ctx.stroke();
      ctx.strokeStyle = "#4A3525"; ctx.lineWidth = 1.6;

    } else if (treatId === "cloud_souffle_crown") {
      [[4, 15, "#FCE3EE"], [-3, 13.5, "#FFF6DE"], [-10, 11.5, "#E2F2FC"]].forEach(([sy, rx, col]) => {
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.ellipse(0, sy, rx, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = "#F6D473";
      drawStar(ctx, 0, -18, 4.8);

    } else if (treatId === "aurora_milk_tea") {
      const g = ctx.createLinearGradient(0, -14, 0, 8);
      g.addColorStop(0, "#F6C8DE"); g.addColorStop(0.55, "#DDE8FA"); g.addColorStop(1, "#FBF2DC");
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.moveTo(-10, -12); ctx.lineTo(10, -12); ctx.lineTo(7.5, 8); ctx.lineTo(-7.5, 8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#FFFDFB";
      [-5, 0, 5].forEach((cx, i) => {
        ctx.beginPath(); ctx.arc(cx, -15 - (i === 1 ? 3 : 0), 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.fillStyle = "#F5E4F4";
      [-4, 0, 4].forEach((px) => {
        ctx.beginPath(); ctx.arc(px, 5, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
    }

    // Animated micro-FX
    const fxMode = fx || "sparkle";
    if (fxMode === "steam") {
      for (let i = 0; i < 2; i++) {
        const p = (t * 0.68 + i * 0.5) % 1;
        ctx.save();
        ctx.globalAlpha = Math.sin(p * Math.PI) * 0.62;
        ctx.strokeStyle = "#CBBAA3";
        ctx.lineWidth = 1.8;
        ctx.lineCap = "round";
        const sx = -5 + i * 10 + Math.sin(p * 6) * 2.5;
        const sy = -24 - p * 16;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo(sx - 3, sy - 5, sx + 2, sy - 9);
        ctx.stroke();
        ctx.restore();
      }
    } else if (fxMode === "fizz") {
      ctx.save();
      ctx.fillStyle = "rgba(255, 253, 249, 0.88)";
      for (let i = 0; i < 4; i++) {
        const p = (t * 0.9 + i * 0.27) % 1;
        ctx.beginPath();
        ctx.arc(-6 + i * 4, 4 - p * 24, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    } else {
      ctx.save();
      ctx.globalAlpha = 0.55 + 0.4 * Math.sin(t * 4);
      ctx.fillStyle = "#F4CF74";
      drawStar(ctx, 19, -18, 4);
      ctx.globalAlpha = 0.45 + 0.4 * Math.cos(t * 3.5);
      ctx.fillStyle = "#F2B6C1";
      drawStar(ctx, -18, -14, 3);
      ctx.restore();
    }
    ctx.restore();
  }


  /* ==========================================================================
     9 KIỂU DÁNG CỬA SỔ SÁNG TẠO (KHÔNG RẬP KHUÔN · DÙNG CHUNG GAME & ALBUM)
     ========================================================================== */
  function traceWindowPath(ctx, style, cx, topY, ww, wh) {
    const hw = ww * 0.46;
    const midY = topY + wh * 0.5;
    ctx.beginPath();

    // --- 10 KIỂU KHUNG CỬA SỔ ĐỘC BẢN LV.31–LV.40 ---
    if (style === "stamp_scallop" || style === "marquee_arch") {
      const bw = ww * 1.02;
      const bh = wh * 0.92;
      const lx = cx - bw / 2;
      const ty = topY + wh * 0.05;
      if (style === "stamp_scallop") {
        roundRect(ctx, lx, ty, bw, bh, 8);
      } else {
        const r = bw / 2;
        ctx.arc(cx, ty + r * 0.72, r, Math.PI, 0);
        ctx.lineTo(lx + bw, ty + bh);
        ctx.lineTo(lx, ty + bh);
        ctx.closePath();
      }
      return { left: lx, right: lx + bw, top: ty, bottom: ty + bh, r: bw / 2, isRound: false };
    }

    if (style === "knit_clover" || style === "crescent_shoji") {
      const r = Math.min(ww * 0.48, wh * 0.48);
      ctx.arc(cx, midY, r, 0, Math.PI * 2);
      ctx.closePath();
      return { left: cx - r, right: cx + r, top: midY - r, bottom: midY + r, r, isRound: true };
    }

    if (style === "botanical_triptych" || style === "terrace_double_arch") {
      const bw = ww * 1.12;
      const lx = cx - bw / 2, rx = cx + bw / 2;
      const botY = topY + wh;
      const archR = bw * 0.25;
      if (style === "terrace_double_arch") {
        ctx.arc(cx - archR, topY + archR, archR, Math.PI, 0);
        ctx.arc(cx + archR, topY + archR, archR, Math.PI, 0);
        ctx.lineTo(rx, botY);
        ctx.lineTo(lx, botY);
        ctx.closePath();
      } else {
        const sideY = topY + wh * 0.22;
        ctx.moveTo(lx, botY);
        ctx.lineTo(lx, sideY);
        ctx.quadraticCurveTo(lx + bw * 0.14, topY + wh * 0.08, lx + bw * 0.28, sideY);
        ctx.quadraticCurveTo(cx, topY - wh * 0.04, rx - bw * 0.28, sideY);
        ctx.quadraticCurveTo(rx - bw * 0.14, topY + wh * 0.08, rx, sideY);
        ctx.lineTo(rx, botY);
        ctx.closePath();
      }
      return { left: lx, right: rx, top: topY, bottom: botY, r: bw / 2, isRound: false };
    }

    if (style === "windmill_gable" || style === "chalet_diamond") {
      const bw = ww * 1.04;
      const lx = cx - bw / 2, rx = cx + bw / 2;
      const botY = topY + wh;
      if (style === "windmill_gable") {
        const s1 = topY + wh * 0.18, s2 = topY + wh * 0.34;
        ctx.moveTo(cx - bw * 0.2, topY);
        ctx.lineTo(cx + bw * 0.2, topY);
        ctx.lineTo(cx + bw * 0.2, s1);
        ctx.lineTo(cx + bw * 0.38, s1);
        ctx.lineTo(cx + bw * 0.38, s2);
        ctx.lineTo(rx, s2);
        ctx.lineTo(rx, botY);
        ctx.lineTo(lx, botY);
        ctx.lineTo(lx, s2);
        ctx.lineTo(cx - bw * 0.38, s2);
        ctx.lineTo(cx - bw * 0.38, s1);
        ctx.lineTo(cx - bw * 0.2, s1);
        ctx.closePath();
      } else {
        ctx.moveTo(cx, topY);
        ctx.lineTo(rx, topY + wh * 0.42);
        ctx.lineTo(rx - bw * 0.1, botY);
        ctx.lineTo(lx + bw * 0.1, botY);
        ctx.lineTo(lx, topY + wh * 0.42);
        ctx.closePath();
      }
      return { left: lx, right: rx, top: topY, bottom: botY, r: bw / 2, isRound: false };
    }

    if (style === "stained_lancet" || style === "palace_halo_arch") {
      const bw = ww * 1.04;
      const lx = cx - bw / 2, rx = cx + bw / 2;
      const botY = topY + wh;
      if (style === "stained_lancet") {
        ctx.moveTo(cx, topY);
        ctx.quadraticCurveTo(rx, topY + wh * 0.2, rx, topY + wh * 0.48);
        ctx.lineTo(rx, botY);
        ctx.lineTo(lx, botY);
        ctx.lineTo(lx, topY + wh * 0.48);
        ctx.quadraticCurveTo(lx, topY + wh * 0.2, cx, topY);
        ctx.closePath();
      } else {
        const lobeR = bw * 0.24;
        ctx.moveTo(lx, botY);
        ctx.lineTo(lx, topY + wh * 0.34);
        ctx.arc(lx + lobeR, topY + wh * 0.34, lobeR, Math.PI, Math.PI * 1.72);
        ctx.arc(cx, topY + lobeR * 0.92, lobeR * 1.08, Math.PI * 1.15, Math.PI * 1.85);
        ctx.arc(rx - lobeR, topY + wh * 0.34, lobeR, Math.PI * 1.28, 0);
        ctx.lineTo(rx, botY);
        ctx.closePath();
      }
      return { left: lx, right: rx, top: topY, bottom: botY, r: bw / 2, isRound: false };
    }

    
    if (style === "train_car" || style === "midcentury_wide" || style === "engawa_panoramic") {
      const bw = ww * 1.14;
      const bh = style === "engawa_panoramic" ? wh * 0.88 : wh * 0.82;
      const lx = cx - bw / 2;
      const ty = topY + (wh - bh) * 0.55;
      const rad = style === "train_car" ? 18 : style === "midcentury_wide" ? 10 : 4;
      roundRect(ctx, lx, ty, bw, bh, rad);
      return { left: lx, right: lx + bw, top: ty, bottom: ty + bh, r: bw / 2, isRound: false };
    }

    if (style === "sub_dome" || style === "musicbox_rosette") {
      const r = Math.min(ww * 0.49, wh * 0.48);
      ctx.arc(cx, midY, r, 0, Math.PI * 2);
      ctx.closePath();
      return { left: cx - r, right: cx + r, top: midY - r, bottom: midY + r, r, isRound: true };
    }

    if (style === "airship_oval") {
      const rx = ww * 0.54;
      const ry = wh * 0.43;
      ctx.ellipse(cx, midY, rx, ry, 0, 0, Math.PI * 2);
      ctx.closePath();
      return { left: cx - rx, right: cx + rx, top: midY - ry, bottom: midY + ry, r: rx, isRound: true };
    }

    if (style === "attic_dormer") {
      const lx = cx - hw * 1.02;
      const rx = cx + hw * 1.02;
      const shoulderY = topY + wh * 0.34;
      const botY = topY + wh;
      ctx.moveTo(cx, topY);
      ctx.lineTo(rx, shoulderY);
      ctx.lineTo(rx, botY);
      ctx.lineTo(lx, botY);
      ctx.lineTo(lx, shoulderY);
      ctx.closePath();
      return { left: lx, right: rx, top: topY, bottom: botY, r: hw, isRound: false };
    }

    if (style === "moorish_arch") {
      const archR = ww * 0.45;
      const botY = topY + wh;
      ctx.arc(cx, topY + archR, archR, Math.PI * 0.78, Math.PI * 0.22, false);
      ctx.lineTo(cx + archR * 0.76, botY);
      ctx.lineTo(cx - archR * 0.76, botY);
      ctx.closePath();
      return { left: cx - archR, right: cx + archR, top: topY, bottom: botY, r: archR, isRound: false };
    }

    if (style === "plaster_arch") {
      const bw = ww * 0.96;
      const r = bw / 2;
      ctx.arc(cx, topY + r * 0.86, r, Math.PI, 0);
      ctx.lineTo(cx + r, topY + wh);
      ctx.lineTo(cx - r, topY + wh);
      ctx.closePath();
      return { left: cx - r, right: cx + r, top: topY, bottom: topY + wh, r, isRound: false };
    }

    if (style === "apothecary_diamond") {
      const bw = ww * 0.96;
      const lx = cx - bw / 2, rx = cx + bw / 2;
      const shoulder = topY + wh * 0.24;
      const botY = topY + wh;
      ctx.moveTo(cx, topY);
      ctx.lineTo(rx, shoulder);
      ctx.lineTo(rx, botY);
      ctx.lineTo(lx, botY);
      ctx.lineTo(lx, shoulder);
      ctx.closePath();
      return { left: lx, right: rx, top: topY, bottom: botY, r: bw / 2, isRound: false };
    }

    if (style === "round_porthole" || style === "shoji_round") {
      const r = Math.min(ww * 0.46, wh * 0.46);
      ctx.arc(cx, midY, r, 0, Math.PI * 2);
      ctx.closePath();
      return { left: cx - r, right: cx + r, top: midY - r, bottom: midY + r, r, isRound: true };
    }

    if (style === "hex_honey") {
      const rx = ww * 0.48;
      const ry = wh * 0.47;
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 3;
        const px = cx + Math.cos(a) * rx;
        const py = midY + Math.sin(a) * ry;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      return { left: cx - rx, right: cx + rx, top: midY - ry, bottom: midY + ry, r: rx, isRound: false };
    }

    if (style === "bay_curtain" || style === "shoji" || style === "cabin_pane") {
      const bw = style === "bay_curtain" ? ww * 1.06 : ww * 0.94;
      const bh = wh * 0.94;
      const lx = cx - bw / 2;
      const ty = topY + wh * 0.04;
      const rad = style === "shoji" ? 3 : 6;
      roundRect(ctx, lx, ty, bw, bh, rad);
      return { left: lx, right: lx + bw, top: ty, bottom: ty + bh, r: bw / 2, isRound: false };
    }

    if (style === "gothic_star") {
      const lx = cx - hw;
      const rx = cx + hw;
      const shoulderY = topY + wh * 0.44;
      const botY = topY + wh;
      ctx.moveTo(cx, topY);
      ctx.quadraticCurveTo(rx, topY + wh * 0.14, rx, shoulderY);
      ctx.lineTo(rx, botY);
      ctx.lineTo(lx, botY);
      ctx.lineTo(lx, shoulderY);
      ctx.quadraticCurveTo(lx, topY + wh * 0.14, cx, topY);
      ctx.closePath();
      return { left: lx, right: rx, top: topY, bottom: botY, r: hw, isRound: false };
    }

    if (style === "greenhouse") {
      const ghW = ww * 1.04;
      const archR = ghW / 2;
      ctx.arc(cx, topY + archR * 0.82, archR, Math.PI, 0);
      ctx.lineTo(cx + archR, topY + wh);
      ctx.lineTo(cx - archR, topY + wh);
      ctx.closePath();
      return { left: cx - archR, right: cx + archR, top: topY, bottom: topY + wh, r: archR, isRound: false };
    }

    // "arch_bloom" & "french_double" (classic graceful arch)
    const archR = hw;
    ctx.arc(cx, topY + archR, archR, Math.PI, 0);
    ctx.lineTo(cx + archR, topY + wh);
    ctx.lineTo(cx - archR, topY + wh);
    ctx.closePath();
    return { left: cx - archR, right: cx + archR, top: topY, bottom: topY + wh, r: archR, isRound: false };
  }

  function drawWindowFrame(ctx, style, cx, topY, ww, wh, theme, isMini) {
    const sc = isMini ? 0.56 : 1;
    const midY = topY + wh * 0.5;
    const frameInk = (theme && [20, 21, 27, 30, 34, 37, 40].includes(theme.level)) ? "#C99F4F"
      : (style === "round_porthole" && theme && theme.level === 19) ? "#96A0C4"
      : (style === "greenhouse") ? "#8EAA89"
      : (style === "shoji" || style === "shoji_round") ? "#B39273"
      : "#BFA58C";
    const sillFill = (theme && [20, 30, 40].includes(theme.level)) ? "#F3DFB4" : "#EBD6BA";
    const curtainCol = (theme && theme.awningA) ? theme.awningA : "#F3CAD2";

    ctx.save();

    // 1. Interior mullions clipped cleanly inside window glass
    ctx.save();
    const box = traceWindowPath(ctx, style, cx, topY, ww, wh);
    ctx.clip();

    ctx.strokeStyle = frameInk;
    ctx.lineWidth = Math.max(1.1, 1.9 * sc);
    ctx.lineCap = "round";

    if (style === "shoji") {
      const cols = 3, rows = 4;
      const bw = box.right - box.left;
      const bh = box.bottom - box.top;
      ctx.beginPath();
      for (let i = 1; i < cols; i++) {
        const gx = box.left + (bw * i) / cols;
        ctx.moveTo(gx, box.top); ctx.lineTo(gx, box.bottom);
      }
      for (let j = 1; j < rows; j++) {
        const gy = box.top + (bh * j) / rows;
        ctx.moveTo(box.left, gy); ctx.lineTo(box.right, gy);
      }
      ctx.stroke();
    } else if (style === "shoji_round") {
      const r = box.r;
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.34, midY - r); ctx.lineTo(cx - r * 0.34, midY + r);
      ctx.moveTo(cx + r * 0.34, midY - r); ctx.lineTo(cx + r * 0.34, midY + r);
      ctx.moveTo(cx - r, midY + r * 0.28); ctx.lineTo(cx + r, midY + r * 0.28);
      ctx.stroke();
      if (!isMini) {
        ctx.strokeStyle = "rgba(130, 110, 92, 0.38)";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(cx + r * 0.9, midY - r * 0.55);
        ctx.quadraticCurveTo(cx + r * 0.32, midY - r * 0.3, cx + r * 0.05, midY - r * 0.02);
        ctx.stroke();
      }
    } else if (style === "round_porthole") {
      const r = box.r;
      ctx.beginPath();
      ctx.moveTo(cx - r, midY); ctx.lineTo(cx + r, midY);
      ctx.moveTo(cx, midY - r); ctx.lineTo(cx, midY + r);
      ctx.stroke();
      ctx.lineWidth = Math.max(0.9, 1.3 * sc);
      ctx.beginPath();
      ctx.arc(cx, midY, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();
    } else if (style === "hex_honey") {
      const rx = (box.right - box.left) * 0.5;
      const ry = (box.bottom - box.top) * 0.5;
      ctx.beginPath();
      for (let i = 0; i < 6; i += 2) {
        const a = -Math.PI / 2 + (i * Math.PI) / 3;
        ctx.moveTo(cx, midY);
        ctx.lineTo(cx + Math.cos(a) * rx, midY + Math.sin(a) * ry);
      }
      ctx.stroke();
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 3;
        const px = cx + Math.cos(a) * (rx * 0.32);
        const py = midY + Math.sin(a) * (ry * 0.32);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    } else if (style === "french_double") {
      const archY = topY + box.r;
      ctx.beginPath();
      ctx.moveTo(box.left, archY); ctx.lineTo(box.right, archY);
      ctx.moveTo(cx, archY); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, archY + (box.bottom - archY) * 0.5);
      ctx.lineTo(box.right, archY + (box.bottom - archY) * 0.5);
      for (const ang of [-Math.PI * 0.75, -Math.PI * 0.5, -Math.PI * 0.25]) {
        ctx.moveTo(cx, archY);
        ctx.lineTo(cx + Math.cos(ang) * box.r, archY + Math.sin(ang) * box.r);
      }
      ctx.stroke();
    } else if (style === "cabin_pane") {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(cx, box.top); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.35); ctx.lineTo(box.right, box.top + bh * 0.35);
      ctx.moveTo(box.left, box.top + bh * 0.68); ctx.lineTo(box.right, box.top + bh * 0.68);
      ctx.stroke();
      if (!isMini && theme && theme.weather === "snow") {
        ctx.fillStyle = "rgba(255,255,255,0.82)";
        ctx.beginPath();
        ctx.arc(box.left + 12, box.bottom, 12, Math.PI, 0);
        ctx.arc(box.right - 14, box.bottom, 10, Math.PI, 0);
        ctx.fill();
      }
    } else if (style === "greenhouse") {
      const bw = box.right - box.left;
      const bh = box.bottom - box.top;
      ctx.lineWidth = Math.max(1, 1.45 * sc);
      ctx.beginPath();
      ctx.moveTo(cx - bw * 0.24, box.top); ctx.lineTo(cx - bw * 0.24, box.bottom);
      ctx.moveTo(cx + bw * 0.24, box.top); ctx.lineTo(cx + bw * 0.24, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.42); ctx.lineTo(box.right, box.top + bh * 0.42);
      ctx.moveTo(box.left, box.top + bh * 0.72); ctx.lineTo(box.right, box.top + bh * 0.72);
      ctx.stroke();
    } else if (style === "gothic_star") {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(cx, box.top + bh * 0.26); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.56); ctx.lineTo(box.right, box.top + bh * 0.56);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, box.top + bh * 0.24, Math.max(4, 11 * sc), 0, Math.PI * 2);
      ctx.stroke();
      if (!isMini) {
        ctx.fillStyle = "#F5CF6B";
        drawStar(ctx, cx, box.top + bh * 0.24, 6);
      }
    } else if (style === "bay_curtain") {
      const bh = box.bottom - box.top;
      const bw = box.right - box.left;
      ctx.beginPath();
      ctx.moveTo(cx, box.top); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.54); ctx.lineTo(box.right, box.top + bh * 0.54);
      ctx.stroke();

      ctx.fillStyle = curtainCol;
      ctx.globalAlpha = 0.76;
      ctx.beginPath();
      ctx.moveTo(box.left, box.top);
      ctx.lineTo(box.left + bw * 0.25, box.top);
      ctx.quadraticCurveTo(box.left + bw * 0.16, box.top + bh * 0.42, box.left + bw * 0.08, box.top + bh * 0.54);
      ctx.quadraticCurveTo(box.left + bw * 0.19, box.top + bh * 0.76, box.left + bw * 0.22, box.bottom);
      ctx.lineTo(box.left, box.bottom);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(box.right, box.top);
      ctx.lineTo(box.right - bw * 0.25, box.top);
      ctx.quadraticCurveTo(box.right - bw * 0.16, box.top + bh * 0.42, box.right - bw * 0.08, box.top + bh * 0.54);
      ctx.quadraticCurveTo(box.right - bw * 0.19, box.top + bh * 0.76, box.right - bw * 0.22, box.bottom);
      ctx.lineTo(box.right, box.bottom);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;

      if (!isMini) {
        ctx.fillStyle = "#FFFDF8";
        ctx.strokeStyle = "#8C705C";
        ctx.lineWidth = 1.2;
        roundRect(ctx, box.left + 1, box.top + bh * 0.51, 13, 5, 2.5); ctx.fill(); ctx.stroke();
        roundRect(ctx, box.right - 14, box.top + bh * 0.51, 13, 5, 2.5); ctx.fill(); ctx.stroke();
      }
    } else if (style === "train_car") {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(box.left, box.top + bh * 0.32); ctx.lineTo(box.right, box.top + bh * 0.32);
      ctx.stroke();
      ctx.fillStyle = curtainCol;
      ctx.globalAlpha = 0.72;
      ctx.fillRect(box.left, box.top, box.right - box.left, bh * 0.16);
      ctx.globalAlpha = 1;
    } else if (style === "sub_dome") {
      const r = box.r;
      ctx.lineWidth = Math.max(1.2, 2.2 * sc);
      ctx.beginPath();
      ctx.arc(cx, midY, r * 0.84, 0, Math.PI * 2);
      ctx.stroke();
    } else if (style === "attic_dormer") {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(cx, box.top + 3); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.36); ctx.lineTo(box.right, box.top + bh * 0.36);
      ctx.moveTo(box.left, box.top + bh * 0.68); ctx.lineTo(box.right, box.top + bh * 0.68);
      ctx.stroke();
    } else if (style === "midcentury_wide") {
      const bw = box.right - box.left;
      ctx.beginPath();
      ctx.moveTo(box.left + bw * 0.28, box.top); ctx.lineTo(box.left + bw * 0.28, box.bottom);
      ctx.moveTo(box.right - bw * 0.28, box.top); ctx.lineTo(box.right - bw * 0.28, box.bottom);
      ctx.stroke();
    } else if (style === "moorish_arch") {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(cx, box.top + bh * 0.18); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.58); ctx.lineTo(box.right, box.top + bh * 0.58);
      ctx.stroke();
    } else if (style === "plaster_arch") {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(cx, box.top + bh * 0.34); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.64); ctx.lineTo(box.right, box.top + bh * 0.64);
      ctx.stroke();
    } else if (style === "airship_oval") {
      const rx = (box.right - box.left) * 0.5;
      const ry = (box.bottom - box.top) * 0.5;
      ctx.beginPath();
      ctx.moveTo(cx - rx, midY); ctx.lineTo(cx + rx, midY);
      ctx.moveTo(cx, midY - ry); ctx.lineTo(cx, midY + ry);
      ctx.stroke();
    } else if (style === "apothecary_diamond") {
      const bh = box.bottom - box.top;
      ctx.lineWidth = Math.max(0.9, 1.35 * sc);
      ctx.beginPath();
      ctx.moveTo(box.left, box.top + bh * 0.28); ctx.lineTo(box.right, box.top + bh * 0.28);
      ctx.moveTo(cx, box.top); ctx.lineTo(box.left, box.top + bh * 0.52);
      ctx.moveTo(cx, box.top); ctx.lineTo(box.right, box.top + bh * 0.52);
      ctx.moveTo(cx, box.top + bh * 0.28); ctx.lineTo(cx, box.bottom);
      ctx.stroke();
    } else if (style === "engawa_panoramic") {
      const bw = box.right - box.left;
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(box.left + bw * 0.34, box.top); ctx.lineTo(box.left + bw * 0.34, box.bottom);
      ctx.moveTo(box.right - bw * 0.34, box.top); ctx.lineTo(box.right - bw * 0.34, box.bottom);
      ctx.moveTo(box.left, box.bottom - bh * 0.22); ctx.lineTo(box.right, box.bottom - bh * 0.22);
      ctx.stroke();
    } else if (style === "musicbox_rosette") {
      const r = box.r;
      ctx.lineWidth = Math.max(0.9, 1.45 * sc);
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.moveTo(cx + Math.cos(a) * r * 0.34, midY + Math.sin(a) * r * 0.34);
        ctx.lineTo(cx + Math.cos(a) * r, midY + Math.sin(a) * r);
      }
      ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, midY, r * 0.34, 0, Math.PI * 2); ctx.stroke();
    } else if (style === "stamp_scallop") {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(cx, box.top); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.62); ctx.lineTo(box.right, box.top + bh * 0.62);
      ctx.stroke();
    } else if (style === "knit_clover") {
      const r = box.r;
      ctx.lineWidth = Math.max(1, 1.5 * sc);
      ctx.beginPath();
      ctx.arc(cx, midY, r * 0.82, 0, Math.PI * 2);
      ctx.moveTo(cx - r, midY); ctx.lineTo(cx + r, midY);
      ctx.moveTo(cx, midY - r); ctx.lineTo(cx, midY + r);
      ctx.stroke();
    } else if (style === "botanical_triptych") {
      const bw = box.right - box.left, bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(box.left + bw * 0.28, box.top + bh * 0.14); ctx.lineTo(box.left + bw * 0.28, box.bottom);
      ctx.moveTo(box.right - bw * 0.28, box.top + bh * 0.14); ctx.lineTo(box.right - bw * 0.28, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.62); ctx.lineTo(box.right, box.top + bh * 0.62);
      ctx.stroke();
    } else if (style === "marquee_arch") {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(cx, box.top + bh * 0.26); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.56); ctx.lineTo(box.right, box.top + bh * 0.56);
      ctx.stroke();
    } else if (style === "crescent_shoji") {
      const r = box.r;
      ctx.beginPath();
      ctx.arc(cx + r * 0.34, midY - r * 0.08, r * 0.78, Math.PI * 0.62, Math.PI * 1.44);
      ctx.moveTo(box.left, midY + r * 0.26); ctx.lineTo(box.right, midY + r * 0.26);
      ctx.stroke();
    } else if (style === "windmill_gable") {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(cx, box.top); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.36); ctx.lineTo(box.right, box.top + bh * 0.36);
      ctx.moveTo(box.left, box.top + bh * 0.68); ctx.lineTo(box.right, box.top + bh * 0.68);
      ctx.stroke();
    } else if (style === "stained_lancet") {
      const bh = box.bottom - box.top;
      ctx.globalAlpha = 0.28;
      ctx.fillStyle = "#F5B8C8"; ctx.beginPath(); ctx.moveTo(cx, box.top); ctx.lineTo(box.left, box.top + bh * 0.34); ctx.lineTo(cx, box.top + bh * 0.34); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#BCE3EC"; ctx.beginPath(); ctx.moveTo(cx, box.top); ctx.lineTo(box.right, box.top + bh * 0.34); ctx.lineTo(cx, box.top + bh * 0.34); ctx.closePath(); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(cx, box.top); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.34); ctx.lineTo(box.right, box.top + bh * 0.34);
      ctx.stroke();
    } else if (style === "chalet_diamond") {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(cx, box.top); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.42); ctx.lineTo(box.right, box.top + bh * 0.42);
      ctx.stroke();
    } else if (style === "terrace_double_arch") {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(cx, box.top + bh * 0.16); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.bottom - bh * 0.22); ctx.lineTo(box.right, box.bottom - bh * 0.22);
      ctx.stroke();
    } else if (style === "palace_halo_arch") {
      const bh = box.bottom - box.top;
      ctx.lineWidth = Math.max(1, 1.5 * sc);
      ctx.beginPath();
      ctx.moveTo(cx, box.top + bh * 0.18); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.56); ctx.lineTo(box.right, box.top + bh * 0.56);
      ctx.stroke();
    } else {
      const bh = box.bottom - box.top;
      ctx.beginPath();
      ctx.moveTo(cx, box.top + 2); ctx.lineTo(cx, box.bottom);
      ctx.moveTo(box.left, box.top + bh * 0.56); ctx.lineTo(box.right, box.top + bh * 0.56);
      ctx.stroke();
    }
    ctx.restore();

    // 2. RE-TRACE outer window path cleanly so stroke NEVER picks up inner paths!
    traceWindowPath(ctx, style, cx, topY, ww, wh);
    ctx.strokeStyle = frameInk;
    ctx.lineWidth = Math.max(1.8, 3.6 * sc);
    ctx.lineJoin = "round";
    ctx.stroke();

    if (!isMini) {
      traceWindowPath(ctx, style, cx, topY, ww, wh);
      ctx.strokeStyle = "rgba(110, 86, 68, 0.35)";
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    // 3. Style-specific exterior accents
    if ((style === "round_porthole" || style === "sub_dome") && !isMini) {
      const r = box.r;
      ctx.fillStyle = "#FFF6E5";
      ctx.strokeStyle = frameInk;
      ctx.lineWidth = 1.1;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        ctx.beginPath();
        ctx.arc(cx + Math.cos(a) * (r + 0.5), midY + Math.sin(a) * (r + 0.5), 2.1, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      }
    } else if (style === "bay_curtain" && !isMini) {
      ctx.strokeStyle = "#8C705C";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(box.left - 10, box.top - 3);
      ctx.lineTo(box.right + 10, box.top - 3);
      ctx.stroke();
      ctx.fillStyle = "#D4B38E";
      ctx.beginPath();
      ctx.arc(box.left - 11, box.top - 3, 3.6, 0, Math.PI * 2);
      ctx.arc(box.right + 11, box.top - 3, 3.6, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    } else if (style === "stamp_scallop" && !isMini) {
      ctx.fillStyle = theme && theme.wall ? theme.wall : "#FBF7F0";
      for (let i = 0; i < 6; i++) {
        const sy = box.top + 8 + ((box.bottom - box.top - 16) * i) / 5;
        ctx.beginPath(); ctx.arc(box.left - 1, sy, 2.4, 0, Math.PI * 2); ctx.arc(box.right + 1, sy, 2.4, 0, Math.PI * 2); ctx.fill();
      }
    } else if (style === "marquee_arch" && !isMini) {
      ctx.fillStyle = "#FFF4BD"; ctx.strokeStyle = "#C99F4F"; ctx.lineWidth = 1;
      for (let i = 0; i <= 6; i++) {
        const a = Math.PI + (Math.PI * i) / 6;
        const bx = cx + Math.cos(a) * ((box.right - box.left) * 0.5 + 1);
        const by = box.top + (box.right - box.left) * 0.36 + Math.sin(a) * ((box.right - box.left) * 0.36);
        ctx.beginPath(); ctx.arc(bx, by, 2.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    } else if (style === "palace_halo_arch" && !isMini) {
      ctx.fillStyle = "#F6D473";
      drawStar(ctx, cx, box.top - 5, 5.2);
      drawStar(ctx, cx - 16, box.top + 3, 2.8);
      drawStar(ctx, cx + 16, box.top + 3, 2.8);
    }

    // 4. Wooden window sill for non-round/non-hex windows + tiny blooming pot
    if (!box.isRound && style !== "hex_honey") {
      const sillPad = isMini ? 4 : 9;
      const sillH = isMini ? 4.5 : 8;
      roundRect(ctx, box.left - sillPad, box.bottom - 2, (box.right - box.left) + sillPad * 2, sillH, isMini ? 2 : 4);
      ctx.fillStyle = sillFill;
      ctx.fill();
      ctx.strokeStyle = "#9C806D";
      ctx.lineWidth = isMini ? 0.9 : 1.4;
      ctx.stroke();

      if (!isMini) {
        const px = box.right - 12;
        const py = box.bottom - 2;
        ctx.fillStyle = "#DFB399";
        ctx.strokeStyle = "#6F5544";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(px - 6, py - 9); ctx.lineTo(px + 6, py - 9);
        ctx.lineTo(px + 4.5, py); ctx.lineTo(px - 4.5, py);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#95BC8E";
        ctx.beginPath();
        ctx.ellipse(px - 3, py - 12, 4.5, 2.3, -0.45, 0, Math.PI * 2);
        ctx.ellipse(px + 3, py - 12, 4.5, 2.3, 0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = curtainCol;
        ctx.beginPath(); ctx.arc(px, py - 14.5, 2.8, 0, Math.PI * 2); ctx.fill();
      }
    }

    ctx.restore();
  }

  function getLevelForServed(totalServed) {
    let cur = CAFE_LEVELS[0];
    for (const lvl of CAFE_LEVELS) {
      if (totalServed >= lvl.xp) cur = lvl;
      else break;
    }
    return cur;
  }

  function getUnlockedGuests(levelNum) {
    return CAFE_GUESTS.filter((g) => g.unlockLevel <= levelNum);
  }

  function getUnlockedTreats(levelNum) {
    return CAFE_TREATS.filter((tr) => tr.unlockLevel <= levelNum);
  }

  global.CozyCafeCatalog = {
    LEVELS: CAFE_LEVELS,
    GUESTS: CAFE_GUESTS,
    TREATS: CAFE_TREATS,
    getLevelForServed,
    getUnlockedGuests,
    getUnlockedTreats,
    drawGuest,
    drawTreatOnPlate,
    drawFaceFeatures,
    drawHeart,
    drawStar,
    roundRect,
    traceWindowPath,
    drawWindowFrame
  };
})(window);
