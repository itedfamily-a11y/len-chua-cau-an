// =====================================================================
//  VƯỜN QUAN ÂM — KHU ĐẤT MỚI NGOÀI CÁNH ĐÔNG TƯỜNG TRƯỚC (2026-11-30)
//  Chủ chùa, ngay sau khi mở vườn Địa Tạng: "làm tương tự với Quan Âm Các" — tức mở một khu đất rộng cho Bồ Tát Quan Thế Âm, trang trí cho có ý nghĩa,
//  cổng làm giống cổng Tàng Kinh Các.
//  - CHỖ: hai bên sân trước đã có sân Tàng Kinh Các (đông) và vườn Địa Tạng (tây), nên vườn này mở ở phía ĐÔNG NAM, ngoài cánh đông của tường trước,
//    bên phải lối vào chùa (sau dãy hàng hương hoa): lòng vườn x 14,2…52,0, z 31,3…74,0 (37,8 × 42,7 m). Tường bắc của vườn chính là tường trước (z 31),
//    nối dài thêm một đoạn tới x 52,3. Cây đa đầu lối vào (10,8; 63,5) vẫn ở ngoài tường tây của vườn.
//  - CỔNG: trên tường trước, tâm (22; 31), giữa cánh tường đông, mặt chính quay về BẮC (vào sân trước); cùng mô hình với cổng Tàng Kinh Các
//    (19-cong-tkc.js, buildCongTKC với O.yaw = π). Biển "VƯỜN QUAN ÂM"; câu đối lấy ý nghìn mắt nghìn tay: "Nghìn Mắt Dõi Trông Đời Khổ Nạn" /
//    "Nghìn Tay Nâng Đỡ Kẻ Lầm Than" (thất ngôn, đối thanh ở chữ 2 / 4 / 6 / 7).
//  - QUAN ÂM CÁC (17-quan-am-cac.js) rời góc đông nam sân trước, ra đứng ở nửa đông của vườn, tâm (40,3; 53), mặt chính vẫn quay về TÂY, nhìn ra hồ.
//  - TRANG TRÍ (dựng bằng mã; cây tán tròn và đèn đá đăng ký vào G.cayDat / G.denDat để mô hình thay vào):
//      trục cổng (x 22, bắc → nam)  lối lát giữa hai LUỐNG HUỆ TRẮNG → HỒ CAM LỒ (hồ sen tròn, bờ đá kè) → sáu phiến đá bước qua nước khắc sáu chữ
//                                   "Án Ma Ni Bát Mê Hồng" → ĐẢO ĐÁ giữa hồ (gợi núi Phổ Đà) có TỊNH BÌNH cắm cành dương liễu → sáu phiến đá nữa
//                                   → BIA ĐẠI BI (câu niệm "Nam mô Đại từ Đại bi Cứu khổ Cứu nạn Quan Thế Âm Bồ Tát") → RỪNG TRÚC TÍA phía sau bia;
//      trục điện (z 53, tây → đông)  từ đảo qua cầu đá phẳng sang bờ đông, lên bậc chính của Quan Âm Các;
//      quanh hồ                      vòng lối lát, bốn cây LIỄU rủ;
//      trong rừng trúc               lối đá nhỏ dẫn tới khoảng trống có phiến đá "LẮNG NGHE" và ghế đá (Quan Thế Âm: người lắng nghe tiếng kêu của thế gian).
//    Ba điểm dừng (G.poi) mở bảng chữ ngắn; lời lẽ chỉ nêu ý nghĩa thường được nhắc tới.
//  - NƯỚC: mặt hồ dùng chung chất liệu W.water (đổi màu theo giờ) như ao Long Trì; mặt nước cao 0,17 m trong bờ kè cao 0,32 m (không khoét được mặt đất).
//    Đi trên phiến đá, cầu và đảo: G.heightAt trả 0,30 / 0,36; bờ kè, mép nước và mép đảo là vật cản tròn, chừa ba lối bắc, nam, đông.
//  - Số liệu bố cục: QA_SITE (đầu file; 05-world.js, 13-scenery.js, 17-quan-am-cac.js cùng đọc). Chạy sau vườn Địa Tạng, trước 12 và 13 (99-boot.js).
//  - Trạng thái: W.quanAmVien = { site, inside(x, z), surfaceAt(x, z) → 'stone' | 'grass' | null, lat, ho: { x, z, r } }; cổng: W.congQuanAm.
// =====================================================================
// 2026-12-02, chủ chùa: "Điện Dược Sư di chuyển sang phía bên trái Đại Hùng Bảo Điện, còn Quan Âm Các chuyển sang bên phải Đại Hùng Bảo Điện. Thu ngắn lối đi 2 bên đi".
// → Cả vườn (tường, trang trí, Quan Âm Các) sang BÊN PHẢI CHÍNH ĐIỆN: ngoài tường ĐÔNG của sân chùa, ngang chính điện. Mọi con số bên dưới vẫn là "HỆ VẼ" (chỗ cũ
// ngoài cánh đông tường trước, QA_SITE.ve); vẽ xong, 19-doi-cho-vuon.js xoay cả vườn +90° quanh tâm cổng (22; 31) và dời tới (36,3; −79). Ra thế giới:
// cổng trên tường đông sân chùa, mặt chính quay về TÂY (vào sân bên của chính điện); trục cổng → hồ Cam Lồ → bia Đại Bi → rừng trúc chạy từ tây sang đông;
// Quan Âm Các đứng phía BẮC hồ, mặt chính quay về NAM như chính điện, nhìn ra hồ. Lòng vườn thế giới x 36,6…79,3, z −109,0…−71,2.
// Hai dãy hành lang đỏ trong sân chùa rút ngắn, dừng ở z −65 (08-world2.js), để đoạn tường hông ngang chính điện trống chỗ mở cổng.
// Hướng nói trong các lời chú thích bên dưới (bắc, nam, đông, tây) là hướng trong hệ vẽ; ra thế giới: bắc → tây, đông → bắc, nam → đông, tây → nam.
// Ngoài file này chỉ đọc phần thế giới của QA_SITE (05-world, 13-scenery, 17-quan-am-cac, 26-ban-do).
const QA_SITE = {
  // ---- thế giới ----
  ox: 58.3, oz: -97.3, yaw: 0,                           // Quan Âm Các: tâm toà điện và hướng (yaw 0: mặt chính quay về nam, ra hồ)
  court: { x0: 36.6, x1: 79.3, z0: -109.0, z1: -71.2 },  // lòng vườn
  gate: { z0: -82.02, z1: -75.98 },                      // khoảng trống trên tường đông sân chùa (x 36,3) = bề ngang nền đá cổng ba gian, tâm z −79 (05-world.js chừa)
  keep: { x0: 36.0, x1: 81.9, z0: -111.6, z1: -68.6 },   // vùng cảnh vật ngoài tường phải chừa (2,3 m quanh ba bức tường vườn)
  ho: { x: 58.3, z: -79.0 },                             // tâm hồ Cam Lồ
  nhan: [58, -66.5],                                     // chỗ in tên vườn trên bảng lớn (26-ban-do.js), ngay ngoài tường nam của vườn
  doi: { px: 22, pz: 31, gx: 36.3, gz: -79, q: 1 },      // hệ vẽ → thế giới: tâm cổng (22; 31) tới (36,3; −79), xoay +90°
  // ---- hệ vẽ (chỗ cũ, 2026-11-30): chỉ file này dùng ----
  ve: {
    ox: 40.3, oz: 53.0, yaw: -Math.PI / 2,               // Quan Âm Các: tâm toà điện và hướng (mặt chính quay về tây, ra hồ)
    court: { x0: 14.2, x1: 52.0, z0: 31.3, z1: 74.0 },   // lòng vườn
    wallXW: 13.9, wallXE: 52.3, wallZS: 74.3,            // tim ba bức tường mới (tây, đông, nam); tường bắc = tường trước z 31 (ở thế giới: tường đông sân chùa)
    gate: { x0: 18.98, x1: 25.02 },                      // khoảng trống trên tường trước = bề ngang nền đá của cổng ba gian (tâm x 22)
  },
};
function buildQuanAmVien(G) {
  const { THREE, util: U, scene } = G;
  const GB = G.build, W = G.world, col = G.collide;
  if (!GB || !W || !G.mats || !G.nav) return;
  const { C, BOX, box, boxMM, cyl, lathe, branch, addSign, glow } = GB;
  const PI = Math.PI, TAU = PI * 2, T = QA_SITE.ve, CT = T.court; // T: hệ vẽ (xem đầu file)
  const GX = (T.gate.x0 + T.gate.x1) / 2, GZ = 31;          // tâm cổng
  const HX = GX, HZ = T.oz, RW = 5.4, RK = 5.75, RL = 7.3;   // hồ: tâm, bán kính mặt nước, mép ngoài bờ kè, mép ngoài vòng lối lát
  const RD = 2.2, YD = 0.36, YS = 0.30;                      // đảo: bán kính, độ cao mặt; mặt phiến đá và cầu
  const BZ = 62.9;                                           // z của bia Đại Bi
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[vườn Quan Âm]', name, e); if (G.errors) G.errors.push('Vườn Quan Âm/' + name + ': ' + (e && e.message)); } };
  const inside = (x, z) => x > CT.x0 && x < CT.x1 && z > CT.z0 && z < CT.z1;
  const LAT = { rect: [], ring: [] };
  let latMat = null; // vật liệu của lưới lối lát: gắn ánh đèn đêm của các cột đèn (khối "đèn vườn" bên dưới)
  const V = (W.quanAmVien = { site: QA_SITE, inside, surfaceAt: null, lat: LAT, ho: { x: HX, z: HZ, r: RW } }); // inside / surfaceAt / ho đổi sang toạ độ thế giới ở khối "dời chỗ" cuối hàm; lat ở hệ vẽ
  const BIA = { ppu: 260, bg1: '#5a4a3a', bg2: '#3e3226', fg: '#f3e3c3' };
  const MOC = typeof vuonMoc === 'function' && typeof vuonDoi === 'function' ? vuonMoc(G) : null; // 2026-12-02: mốc trước khi vẽ (19-doi-cho-vuon.js)

  // ---------- Ranh giới đi lại (thế giới, 2026-12-02): trong dải z của vườn được đi quá x 37 tới tường đông của vườn (x 79,6) ----------
  safe('ranh giới', () => {
    const KC = MOC ? QA_SITE.court : CT, baseResolve = col.resolve, X1 = KC.x1 + 1.0, prev = col.x1At, inZ = MOC ? (z) => z > KC.z0 - 0.6 && z < KC.z1 + 0.6 : (z) => z > GZ && z < T.wallZS + 0.3;
    col.x1At = (z) => { const v = prev ? prev(z) : col.bounds.x1; return inZ(z) ? Math.max(v, X1) : v; }; // 22-di-chua-chung.js kẹp vị trí người chơi khác
    col.resolve = function (p, r) {
      if (p.x > 35.5 && inZ(p.z)) {
        const b = this.bounds, keep = b.x1; b.x1 = Math.max(keep, X1);
        try { return baseResolve.call(this, p, r); } finally { b.x1 = keep; }
      }
      return baseResolve.call(this, p, r);
    };
  });

  // ---------- Độ cao: phiến đá, cầu, đảo; dốc 0,6 m ở ba đầu lối cho chân khỏi giật ----------
  const trenLoi = (dx, dz) => (Math.abs(dx) <= 0.78 && Math.abs(dz) <= RK + 0.6) || (Math.abs(dz) <= 0.78 && dx >= 0 && dx <= RK + 0.6);
  safe('độ cao', () => {
    const base = G.heightAt;
    G.heightAt = (x, z) => {
      const dx = x - HX, dz = z - HZ;
      if (Math.abs(dx) > RK + 0.7 || Math.abs(dz) > RK + 0.7) return base(x, z);
      const d = Math.hypot(dx, dz);
      if (d <= RD) return YD;
      if (trenLoi(dx, dz)) return Math.max(base(x, z), YS * U.clamp((RK + 0.6 - d) / 0.6, 0, 1));
      return base(x, z);
    };
  });

  // ---------- Dẫn đường, bản đồ ----------
  safe('dẫn đường', () => {
    const N = (x, z, id) => G.nav.add(x, z, 'qav' + id);
    N(GX, 28.9, 'CongNgoai'); N(GX, 33.3, 'CongTrong'); N(GX, 40.0, 'Loi');
    for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; N(HX + Math.cos(a) * 6.75, HZ + Math.sin(a) * 6.75, 'Ho' + k); } // vòng lối quanh hồ, mỗi 30°: dây cung giữa hai nút kề nhau không chạm vật cản mép hồ (Ho0 = bờ đông, Ho3 = nam, Ho9 = bắc)
    N(HX, HZ - 1.5, 'DaoBac'); N(HX + 1.5, HZ, 'DaoDong'); N(HX, HZ + 1.5, 'DaoNam');
    N(GX, 61.0, 'Bia'); N(25.5, 61.2, 'TrucDau'); N(26.6, 65.3, 'Truc1'); N(24.0, 68.6, 'Truc2'); N(21.9, 69.0, 'LangNghe');
    N(30.5, 37.5, 'BacGiua'); N(43.0, 36.5, 'DongBac'); N(33.0, 68.6, 'NamGiua'); N(44.0, 69.6, 'DongNam');
    W.places.push({ label: 'Vườn Quan Âm', desc: 'Khu vườn bên phải chính điện quanh Quan Âm Các, qua cổng ba gian trên tường đông của sân chùa', icon: 'gate', x: GX, z: 34.4 },
      { label: 'Hồ Cam Lồ', desc: 'Hồ sen tròn; sáu phiến đá khắc sáu chữ dẫn ra đảo có tịnh bình', icon: 'lotus', x: HX, z: HZ - 6.5 },
      { label: 'Bia Đại Bi', desc: 'Câu niệm danh hiệu Bồ Tát Quan Thế Âm, trước rừng trúc', icon: 'lotus', x: GX, z: 61.0 },
      { label: 'Rừng trúc tía', desc: 'Lối đá nhỏ trong rừng trúc dẫn tới phiến đá "Lắng nghe"', icon: 'lotus', x: 21.9, z: 69.0 });
  });

  // ---------- Tường, cổng ----------
  const S = U.batch(), F = U.batch(), LB = U.batch(), own = [];
  const DEN = U.batch(); // đèn đá dựng bằng mã → lưới 'qav:den-da' (G.denCu); chỗ đứng ghi vào G.denDat
  const TR = U.batch();  // cây tán tròn dựng bằng mã → lưới 'qav:cay' (G.cayCu); chỗ đứng ghi vào G.cayDat. Liễu và trúc không có mô hình nên nằm ở lưới 'qav:than'
  const ICO = new THREE.IcosahedronGeometry(1, 0), ICO1 = new THREE.IcosahedronGeometry(1, 1), OCT = new THREE.OctahedronGeometry(1, 0); own.push(ICO, ICO1, OCT);
  const TG = typeof tuongGach === 'function' ? tuongGach(G) : null;
  function wall(x0, z0, x1, z1, bo) { // như tường bao của 05-world.js; bo = 'dau': không dựng cột ở đầu mút nhỏ (đã có cột của tường khác); 'cuoi': không dựng cột cuối (cột góc ngay cạnh)
    const lx = Math.abs(x1 - x0), lz = Math.abs(z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, alongX = lx > lz, L = Math.max(lx, lz);
    const sz = (a, b) => (alongX ? [a, b] : [b, a]);
    const s1 = sz(L, 0.45), s2 = sz(L + 0.1, 0.62), s3 = sz(L + 0.2, 0.8), s4 = sz(L + 0.2, 0.22);
    box(S, cx, 0.2, cz, s2[0], 0.4, s2[1], C.stoneD); if (TG) TG.than(x0, z0, x1, z1); else box(S, cx, 1.05, cz, s1[0], 1.3, s1[1], C.ochre);
    box(S, cx, 1.78, cz, s3[0], 0.18, s3[1], C.roof); box(S, cx, 1.93, cz, s4[0], 0.14, s4[1], C.ridge);
    const lo = alongX ? Math.min(x0, x1) : Math.min(z0, z1);
    for (let t = bo === 'dau' ? 6 : 0; t <= L + 0.01 - (bo === 'cuoi' ? 3 : 0); t += 6) { const q = Math.min(lo + t, lo + L), px = alongX ? q : cx, pz = alongX ? cz : q; box(S, px, 1.0, pz, 0.62, 2.0, 0.62, C.ochreD); box(S, px, 2.08, pz, 0.78, 0.16, 0.78, C.ridge); }
    col.box(Math.min(x0, x1) - (alongX ? 0 : 0.3), Math.min(z0, z1) - (alongX ? 0.3 : 0), Math.max(x0, x1) + (alongX ? 0 : 0.3), Math.max(z0, z1) + (alongX ? 0.3 : 0), 'wall');
  }
  safe('tường vườn', () => {
    wall(T.wallXW, GZ + 0.3, T.wallXW, T.wallZS, 'cuoi');         // tường tây: từ mặt ngoài tường trước xuống nam; cột cuối nhường cột góc tây nam (cột đầu của tường nam)
    wall(T.wallXW, T.wallZS, T.wallXE, T.wallZS);                 // tường nam
    wall(T.wallXE, GZ, T.wallXE, T.wallZS, 'cuoi');               // tường đông; cột cuối nhường cột góc đông nam
    if (!MOC) wall(36.6, GZ, T.wallXE, GZ, 'dau');                // đoạn nối tường bắc, từ góc đông nam của sân chùa (2026-12-02: sau khi dời, đoạn này nằm đúng trên tường đông sân chùa — 05-world.js đã có, không dựng)
    box(S, T.wallXE, 1.0, T.wallZS, 0.62, 2.0, 0.62, C.ochreD); box(S, T.wallXE, 2.08, T.wallZS, 0.78, 0.16, 0.78, C.ridge); // cột góc đông nam
  });
  // cổng: cùng mô hình, cùng màu gỗ cổ với cổng Tàng Kinh Các; vế trên ở tấm trái (đứng trong sân chùa nhìn ra), kết vần trắc.
  // 2026-12-02: dựng SAU khi dời vườn (mô hình cổng tải về sau, không qua bước dời được), thẳng toạ độ thế giới: tâm (36,3; −79) trên tường đông sân chùa, mặt chính quay về TÂY
  const dungCong = () => safe('cổng', () => {
    const D = QA_SITE.doi;
    if (typeof buildCongTKC === 'function') buildCongTKC(G, MOC ? QA_SITE : T, { phu: true, key: 'congQuanAm', ma: 'cong-quan-am', ten: 'cổng vườn Quan Âm', gx: MOC ? D.gx : GX, gz: MOC ? D.gz : GZ, yaw: MOC ? -PI / 2 : PI, bien: 'VƯỜN QUAN ÂM', tre: 4.4, lech: 71.9,
      cauDoi: [['Nghìn', 'Mắt', 'Dõi', 'Trông', 'Đời', 'Khổ', 'Nạn'], ['Nghìn', 'Tay', 'Nâng', 'Đỡ', 'Kẻ', 'Lầm', 'Than']] });
  });

  // ---------- Lối lát: một lưới, uv theo toạ độ thế giới ----------
  safe('lối lát', () => {
    const pos = [], nor = [], uv = [], Y = 0.03; // cao hơn các mảng cỏ đậm nhạt của 13-scenery.js (tới 0,023)
    const vtx = (x, z) => { pos.push(x, Y, z); nor.push(0, 1, 0); uv.push((x + 24) / 2.4, (31 - z) / 2.4); };
    const tri = (ax, az, bx, bz, cx, cz) => {
      if ((bz - az) * (cx - ax) - (bx - ax) * (cz - az) < 0) { const tx = bx, tz = bz; bx = cx; bz = cz; cx = tx; cz = tz; }
      vtx(ax, az); vtx(bx, bz); vtx(cx, cz);
    };
    const rect = (x0, z0, x1, z1) => { tri(x0, z0, x0, z1, x1, z1); tri(x0, z0, x1, z1, x1, z0); LAT.rect.push([Math.min(x0, x1), Math.max(x0, x1), Math.min(z0, z1), Math.max(z0, z1)]); };
    const ring = (cx, cz, r0, r1, n) => {
      for (let i = 0; i < n; i++) {
        const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
        tri(cx + c0 * r0, cz + s0 * r0, cx + c0 * r1, cz + s0 * r1, cx + c1 * r1, cz + s1 * r1); tri(cx + c0 * r0, cz + s0 * r0, cx + c1 * r1, cz + s1 * r1, cx + c1 * r0, cz + s1 * r0);
      }
      LAT.ring.push([cx, cz, r0, r1]);
    };
    rect(GX - 2.0, GZ + 0.95, GX + 2.0, HZ - RL + 0.2);   // lối chính: cổng → hồ
    ring(HX, HZ, RK - 0.05, RL, 64);                      // vòng lối quanh hồ
    rect(HX + RL - 0.3, HZ - 2.4, T.ox - 9.4, HZ + 2.4);  // sân nhỏ trước bậc chính của Quan Âm Các (chân bậc ở x 30,84)
    rect(GX - 2.6, HZ + RL - 0.2, GX + 2.6, BZ - 0.75);   // sân trước bia Đại Bi
    const tex = U.canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#7f7566'; g.fillRect(0, 0, w, h);
      const rnd = U.rng(37);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const v = 0.9 + rnd() * 0.16, s = w / 2;
        g.fillStyle = `rgb(${(190 * v) | 0},${(182 * v) | 0},${(168 * v) | 0})`; g.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
        for (let k = 0; k < 90; k++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '70,55,40' : '255,245,225'},${rnd() * 0.09})`; g.fillRect(i * s + rnd() * s, j * s + rnd() * s, 3, 3); }
      }
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = Math.min(8, G.renderer.capabilities.getMaxAnisotropy());
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex }));
    m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); m.name = 'qav:lat'; scene.add(m);
    if (G.beMat) G.beMat.san(m.material);
    latMat = m.material;
  });
  V.surfaceAt = (x, z) => { // tiếng bước chân (10-audio.js)
    if (!inside(x, z)) return null;
    if (Math.hypot(x - HX, z - HZ) < RK) return 'stone';   // phiến đá, cầu, đảo
    for (const r of LAT.rect) if (x > r[0] && x < r[1] && z > r[2] && z < r[3]) return 'stone';
    for (const r of LAT.ring) { const d = Math.hypot(x - r[0], z - r[1]); if (d >= r[2] && d <= r[3]) return 'stone'; }
    return 'grass';
  };

  // ---------- Đồ dựng dùng chung ----------
  const denDa = (x, z) => {
    box(DEN, x, 0.12, z, 0.56, 0.24, 0.56, C.stoneD); box(DEN, x, 0.72, z, 0.26, 0.96, 0.26, C.stone); box(DEN, x, 1.27, z, 0.5, 0.14, 0.5, C.stoneD);
    box(DEN, x, 1.52, z, 0.36, 0.36, 0.36, 0xe9d7a4); box(DEN, x, 1.76, z, 0.6, 0.12, 0.6, C.stoneD); box(DEN, x, 1.88, z, 0.3, 0.12, 0.3, C.stone);
    col.circle(x, z, 0.36, 'stonelamp');
    (G.denDat || (G.denDat = [])).push({ x, y: 0, z, h: 2.0 });
    glow(x, 1.52, z, 1.2, [1, 0.78, 0.42], true);
  };
  let soCay = 0;
  const cayTron = (x, z, s) => {
    const k = soCay++;
    const trunk = new THREE.CylinderGeometry(0.16 * s, 0.24 * s, 2.6 * s, 6); own.push(trunk);
    TR.add(trunk, 0x6b4a2e, { p: [x, 1.3 * s, z] });
    const g = [0x4f7f36, 0x5b8c3d, 0x467231];
    TR.add(ICO1, g[k % 3], { p: [x, 3.5 * s, z], s: [1.9 * s, 1.5 * s, 1.9 * s] });
    TR.add(ICO1, g[(k + 1) % 3], { p: [x + 0.9 * s, 3.0 * s, z + 0.4 * s], s: [1.3 * s, 1.0 * s, 1.3 * s] });
    TR.add(ICO1, g[(k + 2) % 3], { p: [x - 0.8 * s, 3.1 * s, z - 0.5 * s], s: [1.2 * s, 1.0 * s, 1.2 * s] });
    (G.cayDat || (G.cayDat = [])).push({ k: 'tkc', x, y: -0.05, z, s, seed: 760 + k });
    col.circle(x, z, 0.3, 'tree');
  };
  const lieu = (x, z, s, seed) => { // liễu rủ: thân hơi nghiêng, tán dẹt, những dải lá buông
    const r = U.rng(seed), rr = (a, b) => a + (b - a) * r(), nx = rr(-0.3, 0.3), nz = rr(-0.3, 0.3);
    branch(S, [x, 0, z], [x + nx, 2.5 * s, z + nz], 0.2 * s, 0.13 * s, 0x5a4a38, 6);
    for (let k = 0; k < 3; k++) { const a = rr(0, TAU); branch(S, [x + nx, 2.4 * s, z + nz], [x + nx + Math.cos(a) * 1.1 * s, 3.5 * s, z + nz + Math.sin(a) * 1.1 * s], 0.1 * s, 0.05 * s, 0x5a4a38, 5); }
    S.add(ICO1, 0x86a852, { p: [x + nx, 3.7 * s, z + nz], s: [1.9 * s, 0.85 * s, 1.9 * s], j: 0.1 });
    for (let k = 0; k < 18; k++) {
      const a = (k / 18) * TAU + rr(-0.12, 0.12), d = rr(1.0, 1.85) * s, len = rr(1.7, 2.9) * s;
      S.add(BOX, k % 3 ? 0x8fb05a : 0x7a9c4a, { p: [x + nx + Math.cos(a) * d, 3.75 * s - len / 2, z + nz + Math.sin(a) * d], s: [0.2, len, 0.035], r: [rr(-0.05, 0.05), -a + PI / 2, 0], order: 'YXZ', j: 0.1 });
    }
    col.circle(x, z, 0.3, 'tree');
  };
  const truc = (x, z, seed) => { // khóm trúc tía: tám thân mảnh màu tía, lá xanh ở nửa trên
    const r = U.rng(seed), rr = (a, b) => a + (b - a) * r();
    for (let k = 0; k < 8; k++) {
      const a = rr(0, TAU), d = rr(0.05, 0.5), h = rr(4.6, 7.0), cx = x + Math.cos(a) * d, cz = z + Math.sin(a) * d, lx = Math.cos(a) * rr(0.1, 0.5), lz = Math.sin(a) * rr(0.1, 0.5);
      branch(S, [cx, 0, cz], [cx + lx, h, cz + lz], 0.045, 0.03, k % 3 ? 0x4e3554 : 0x5f4366, 5);
      for (let q = 0; q < 2; q++) { const f = rr(0.62, 0.98); S.add(ICO, [0x4f7a3a, 0x5d8c3d, 0x466b34][(k + q) % 3], { p: [cx + lx * f + rr(-0.2, 0.2), h * f, cz + lz * f + rr(-0.2, 0.2)], s: [rr(0.42, 0.62), rr(0.16, 0.24), rr(0.42, 0.62)], r: [rr(-0.3, 0.3), rr(0, TAU), rr(-0.3, 0.3)], j: 0.12 }); }
    }
    col.circle(x, z, 0.6, 'bamboo');
  };
  const ghe = (x, z) => { // ghế đá, người ngồi nhìn về đông
    box(S, x, 0.46, z, 0.52, 0.1, 1.7, C.stoneL); for (const s of [-0.62, 0.62]) box(S, x, 0.21, z + s, 0.4, 0.42, 0.2, C.stoneD);
    col.box(x - 0.3, z - 0.9, x + 0.3, z + 0.9, 'bench');
  };
  // bia đá: bệ + thân + mũ; huong = hướng mặt chữ ('dong' | 'tay' | 'nam' | 'bac')
  const bia = (x, z, huong, rong, cao, lines, sw, sh) => {
    const dx = huong === 'dong' ? 1 : huong === 'tay' ? -1 : 0, dz = huong === 'nam' ? 1 : huong === 'bac' ? -1 : 0, ry = dx ? dx * PI / 2 : dz < 0 ? PI : 0;
    const sx = (a, b) => (dx ? [b, a] : [a, b]);
    const b0 = sx(rong + 0.4, 0.8), b1 = sx(rong, 0.34), b2 = sx(rong + 0.36, 0.56);
    box(S, x, 0.22, z, b0[0], 0.44, b0[1], C.stoneD); box(S, x, 0.44 + cao / 2, z, b1[0], cao, b1[1], C.stone);
    box(S, x, 0.44 + cao + 0.09, z, b2[0], 0.18, b2[1], C.stoneD); box(S, x, 0.44 + cao + 0.24, z, b2[0] - 0.24, 0.12, b2[1] - 0.16, C.ridge);
    addSign(lines, sw, sh, x + dx * 0.178, 0.44 + cao / 2, z + dz * 0.178, ry, BIA);
    col.box(x - b0[0] / 2, z - b0[1] / 2, x + b0[0] / 2, z + b0[1] / 2, 'stele');
  };
  // luống hoa: bờ đá thấp, đất, từng khóm lá với ngồng hoa trắng (huệ)
  const luongHue = (x0, z0, x1, z1, seed) => {
    const r = U.rng(seed), rr = (a, b) => a + (b - a) * r();
    boxMM(S, x0, 0, z0, x1, 0.26, z0 + 0.18, C.stoneD); boxMM(S, x0, 0, z1 - 0.18, x1, 0.26, z1, C.stoneD); boxMM(S, x0, 0, z0, x0 + 0.18, 0.26, z1, C.stoneD); boxMM(S, x1 - 0.18, 0, z0, x1, 0.26, z1, C.stoneD);
    boxMM(F, x0 + 0.16, 0, z0 + 0.16, x1 - 0.16, 0.2, z1 - 0.16, 0x5a4332, { j: 0.05 });
    const nx = Math.max(1, Math.round((x1 - x0 - 0.6) / 0.62)), nz = Math.max(1, Math.round((z1 - z0 - 0.6) / 0.72));
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const x = x0 + 0.3 + ((i + 0.5) / nx) * (x1 - x0 - 0.6) + rr(-0.08, 0.08), z = z0 + 0.3 + ((j + 0.5) / nz) * (z1 - z0 - 0.6) + rr(-0.08, 0.08), h = rr(0.55, 0.8);
      S.add(ICO, r() < 0.5 ? 0x3f6b30 : 0x4c7a35, { p: [x, 0.3, z], s: [0.2, 0.14, 0.2], r: [0, rr(0, TAU), 0], j: 0.1 });
      box(S, x, 0.2 + h / 2, z, 0.022, h, 0.022, 0x4f8a3c);
      for (let k = 0; k < 3; k++) S.add(OCT, k ? 0xfbf8f1 : 0xf3efe4, { p: [x + rr(-0.03, 0.03), 0.2 + h - k * 0.12, z + rr(-0.03, 0.03)], s: [0.06, 0.085, 0.06], j: 0.04 });
    }
    col.box(x0, z0, x1, z1, 'bed');
  };

  // ---------- Trục cổng: đôi đèn đá, bia tên vườn, hai luống huệ trắng ----------
  safe('trục cổng', () => {
    for (const s of [-1, 1]) denDa(GX + s * 2.75, 33.75);
    bia(27.5, 33.5, 'bac', 1.7, 1.4, ['VƯỜN QUAN ÂM', 'Từ bi · Lắng nghe', 'Cứu khổ'], 1.5, 1.2);   // bên trái lối vào, mặt chữ quay ra cổng
    luongHue(GX - 5.0, 35.4, GX - 2.5, 44.4, 611); luongHue(GX + 2.5, 35.4, GX + 5.0, 44.4, 613);
  });

  // ---------- Hồ Cam Lồ: bờ kè, mặt nước, sen, phiến đá sáu chữ, đảo đá với tịnh bình, cầu đá sang bờ đông ----------
  safe('hồ cam lồ', () => {
    const rnd = U.rng(2711), rr = (a, b) => a + (b - a) * rnd();
    const moLoi = (dx, dz) => (Math.abs(dx) < 1.1 && Math.abs(dz) > 1) || (Math.abs(dz) < 1.1 && dx > 1);   // ba chỗ hở của bờ kè: bắc, nam, đông
    // mặt nước
    const water = new THREE.Mesh(new THREE.CircleGeometry(RW + 0.05, 56), W.water ? W.water.material : new THREE.MeshPhongMaterial({ color: 0x1f5566, shininess: 90 }));
    water.rotation.x = -PI / 2; water.position.set(HX, 0.17, HZ); water.receiveShadow = true; water.matrixAutoUpdate = false; water.updateMatrix(); water.name = 'qav:nuoc'; scene.add(water);
    // bờ kè: từng tảng đá ghép quanh mép nước
    const pal = [C.stone, 0x9d9382, C.stoneL, 0x948a79], NK = 44;
    for (let i = 0; i < NK; i++) {
      const a = ((i + 0.5) / NK) * TAU, dx = Math.cos(a) * (RW + 0.18), dz = Math.sin(a) * (RW + 0.18);
      if (moLoi(dx, dz)) continue;
      S.add(BOX, pal[(rnd() * 4) | 0], { p: [HX + dx, 0.16, HZ + dz], s: [0.36, 0.3 + rnd() * 0.06, (TAU * (RW + 0.18)) / NK - 0.03], r: [0, -a, 0], j: 0.06 });
    }
    // vật cản: mép hồ (bán kính 5,5), chừa ba lối; hai mép mỗi lối trên nước; mép đảo, chừa ba lối; tảng đá giữa đảo
    for (let i = 0; i < 56; i++) { const a = (i / 56) * TAU, dx = Math.cos(a) * 5.5, dz = Math.sin(a) * 5.5; if (!((Math.abs(dx) < 1.2 && Math.abs(dz) > 1) || (Math.abs(dz) < 1.2 && dx > 1))) col.circle(HX + dx, HZ + dz, 0.36, 'pond'); }
    for (const s of [-1, 1]) { col.box(HX + s * 0.98 - 0.06, HZ - RW - 0.2, HX + s * 0.98 + 0.06, HZ - RD + 0.1, 'pond'); col.box(HX + s * 0.98 - 0.06, HZ + RD - 0.1, HX + s * 0.98 + 0.06, HZ + RW + 0.2, 'pond'); col.box(HX + RD - 0.1, HZ + s * 0.98 - 0.06, HX + RW + 0.2, HZ + s * 0.98 + 0.06, 'pond'); }
    for (let i = 0; i < 30; i++) { const a = (i / 30) * TAU, dx = Math.cos(a) * (RD + 0.12), dz = Math.sin(a) * (RD + 0.12); if (!((Math.abs(dx) < 1.0 && Math.abs(dz) > 1) || (Math.abs(dz) < 1.0 && dx > 1))) col.circle(HX + dx, HZ + dz, 0.26, 'pond'); }
    col.circle(HX, HZ, 0.5, 'rock');
    // đảo đá
    cyl(S, HX, YD / 2 - 0.02, HZ, RD, RD + 0.14, YD + 0.04, C.stone, 14); cyl(F, HX, YD + 0.005, HZ, RD - 0.12, RD - 0.12, 0.01, 0xb7b1a3, 14);
    for (let i = 0; i < 9; i++) { const a = PI * 0.62 + (i / 9) * PI * 0.76 + rr(-0.08, 0.08); S.add(ICO, [0x6c6a66, 0x7a776f, 0x5c5b58][i % 3], { p: [HX + Math.cos(a) * (RD - 0.05), 0.3, HZ + Math.sin(a) * (RD - 0.05)], s: [rr(0.3, 0.5), rr(0.28, 0.5), rr(0.3, 0.46)], r: [0, rr(0, TAU), 0], j: 0.14 }); } // đá lô nhô mép tây của đảo
    S.add(ICO, 0x6c6a66, { p: [HX, YD + 0.3, HZ], s: [0.62, 0.42, 0.56], r: [0, 0.6, 0], j: 0.12 }); S.add(ICO, 0x7a776f, { p: [HX - 0.25, YD + 0.62, HZ + 0.1], s: [0.4, 0.3, 0.36], r: [0, 1.9, 0], j: 0.12 }); S.add(ICO, 0x86827a, { p: [HX + 0.1, YD + 0.8, HZ - 0.05], s: [0.34, 0.2, 0.32], j: 0.1 });
    // tịnh bình sứ trắng trên tảng đá, cắm cành dương liễu
    const BY = YD + 0.96;
    const binh = lathe([[0.1, 0], [0.19, 0.04], [0.29, 0.22], [0.32, 0.42], [0.25, 0.6], [0.12, 0.72], [0.095, 0.86], [0.15, 0.95], [0, 0.95]], 12); own.push(binh);
    S.add(binh, 0xf4f1ea, { p: [HX, BY, HZ], j: 0.02 });
    cyl(S, HX, BY + 0.44, HZ, 0.325, 0.325, 0.03, 0x4a78a8, 12, { j: 0.02 });                                  // vành men lam quanh thân bình
    for (let k = 0; k < 5; k++) { // cành liễu: vươn lên rồi rủ xuống
      const a = (k / 5) * TAU + 0.4, c = Math.cos(a), s = Math.sin(a), p0 = [HX, BY + 0.93, HZ], p1 = [HX + c * 0.22, BY + 1.32, HZ + s * 0.22], p2 = [HX + c * 0.52, BY + 1.28, HZ + s * 0.52], p3 = [HX + c * 0.7, BY + 0.86, HZ + s * 0.7];
      branch(S, p0, p1, 0.014, 0.011, 0x5d8c3d, 4); branch(S, p1, p2, 0.011, 0.009, 0x6f9a45, 4); branch(S, p2, p3, 0.009, 0.006, 0x7fae50, 4);
      for (const [p, q] of [[p1, p2], [p2, p3]]) for (const f of [0.3, 0.75]) S.add(OCT, 0x86b256, { p: [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f - 0.05, p[2] + (q[2] - p[2]) * f], s: [0.035, 0.09, 0.035], j: 0.08 });
    }
    glow(HX, BY + 0.5, HZ, 2.4, [0.82, 0.93, 1.0], true); glow(HX, BY + 0.5, HZ, 0.9, [0.95, 0.98, 1.0], false);
    // phiến đá bước qua nước: sáu phiến phía bắc khắc sáu chữ (đọc theo chiều đi từ cổng vào), sáu phiến phía nam để trơn; bậc đệm ở hai đầu
    const CHU = ['Án', 'Ma', 'Ni', 'Bát', 'Mê', 'Hồng'];
    for (let i = 0; i < 6; i++) {
      const zb = HZ - RK + 0.25 + i * 0.6, zn = HZ + RD + 0.3 + i * 0.6;
      box(S, HX + rr(-0.03, 0.03), YS - 0.11, zb, 1.34, 0.22, 0.5, i % 2 ? C.stoneL : 0xb9ae9b); box(S, HX + rr(-0.03, 0.03), YS - 0.11, zn, 1.34, 0.22, 0.5, i % 2 ? 0xb9ae9b : C.stoneL);
      const m = addSign([CHU[i]], 0.92, 0.36, HX, YS + 0.007, zb, 0, { ppu: 300, bg1: '#6a6256', bg2: '#5a5348', fg: '#f6ead0' });
      m.rotation.set(-PI / 2, 0, PI); m.updateMatrix();                                                       // nằm ngửa trên mặt đá, đầu chữ hướng về nam: người đi từ cổng vào đọc xuôi
    }
    for (const z of [HZ - RK - 0.3, HZ + RK + 0.3]) box(S, HX, 0.07, z, 1.5, 0.14, 0.5, C.stoneD);
    // cầu đá phẳng từ đảo sang bờ đông
    boxMM(S, HX + RD - 0.05, YS - 0.2, HZ - 0.72, HX + RK + 0.02, YS, HZ + 0.72, C.stoneL); for (const s of [-1, 1]) boxMM(S, HX + RD, YS, HZ + s * 0.72 - 0.07, HX + RK, YS + 0.09, HZ + s * 0.72 + 0.07, C.stoneD);
    box(S, HX + RK + 0.3, 0.07, HZ, 0.5, 0.14, 1.5, C.stoneD);
    // sen: lá và hoa trên mặt nước (tránh ba lối và đảo)
    const PAD = new THREE.CylinderGeometry(1, 1, 0.02, 9); own.push(PAD);
    const CANH = new THREE.ConeGeometry(0.05, 0.2, 4); own.push(CANH);
    const pads = [];
    for (let i = 0; i < 46; i++) {
      let x = 0, z = 0, ok = false;
      for (let t = 0; t < 40 && !ok; t++) { const a = rr(0, TAU), d = Math.sqrt(rr(0.2, 1)) * (RW - 0.55); x = Math.cos(a) * d; z = Math.sin(a) * d; ok = d > RD + 0.6 && !(Math.abs(x) < 1.25) && !(Math.abs(z) < 1.25 && x > 0) && pads.every((q) => Math.hypot(q[0] - x, q[1] - z) > 0.9); }
      if (!ok) continue;
      const r = rr(0.26, 0.5); pads.push([x, z, r]);
      F.add(PAD, i % 2 ? 0x4f8a3c : 0x3f7a33, { p: [HX + x, 0.19, HZ + z], s: [r, 1, r], r: [0, rr(0, TAU), 0] });
    }
    pads.slice(0, 13).forEach(([x, z], i) => {
      const mau = i % 3 ? 0xfdf7f3 : 0xf6b6c8, y = i % 2 ? 0.2 : 0.42;                                         // sen trắng là chính, điểm vài bông hồng; bông cao bông thấp
      if (i % 2 === 0) box(S, HX + x, 0.3, HZ + z, 0.02, 0.24, 0.02, 0x4f8a3c);
      for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU; S.add(CANH, mau, { p: [HX + x + Math.cos(a) * 0.07, y + 0.08, HZ + z + Math.sin(a) * 0.07], r: [0, -a, -0.55], order: 'YXZ', s: [0.55, 1, 1.2], j: 0.04 }); }
      S.add(OCT, 0xf5d03a, { p: [HX + x, y + 0.07, HZ + z], s: 0.04 });
      if (i < 5) glow(HX + x, y + 0.14, HZ + z, 0.55, [1, 0.92, 0.94], true);
    });
    W.fireflyAreas.push({ x: HX, z: HZ, r: 8 });
  });

  // ---------- Quanh hồ: bốn cây liễu, đôi đèn đá trước bậc điện ----------
  safe('liễu', () => {
    lieu(HX - 6.1, HZ - 6.5, 1.0, 801); lieu(HX + 6.2, HZ - 6.4, 1.06, 802); lieu(HX - 6.2, HZ + 6.5, 1.04, 803); lieu(HX + 6.4, HZ + 6.6, 0.98, 804);
    for (const s of [-1, 1]) denDa(T.ox - 10.0, HZ + s * 3.0);
  });

  // ---------- Phía nam: bia Đại Bi, rừng trúc tía, phiến đá "Lắng nghe" ----------
  safe('bia đại bi, rừng trúc', () => {
    bia(GX, BZ, 'bac', 2.9, 2.0, ['ĐẠI TỪ ĐẠI BI', 'Nam mô Đại từ Đại bi', 'Cứu khổ Cứu nạn', 'Quan Thế Âm Bồ Tát'], 2.6, 1.8);
    for (const s of [-1, 1]) denDa(GX + s * 2.55, BZ - 0.35);
    // lối đá nhỏ uốn vào rừng trúc
    const LOI = [[25.6, 62.5], [26.25, 63.55], [26.65, 64.7], [26.7, 65.9], [26.35, 67.0], [25.6, 67.9], [24.6, 68.55], [23.5, 68.95]];
    LOI.forEach(([x, z], i) => { const n = LOI[Math.min(LOI.length - 1, i + 1)], p = LOI[Math.max(0, i - 1)]; box(S, x, 0.035, z, 0.95, 0.07, 0.62, i % 2 ? C.stoneL : 0xb9ae9b, { r: [0, Math.atan2(n[0] - p[0], n[1] - p[1]), 0], j: 0.05 }); });
    cyl(F, 21.8, 0.02, 69.2, 2.1, 2.1, 0.02, 0xb7b1a3, 16);                                                    // khoảng trống rải sỏi
    bia(21.8, 71.3, 'bac', 1.9, 1.0, ['LẮNG NGHE', 'tiếng trúc, tiếng gió', 'tiếng lòng mình'], 1.7, 0.9);
    ghe(19.5, 69.2);
    box(S, 16.3, 0.3, 62.0, 1.9, 0.6, 0.3, C.stoneD); addSign(['TỬ TRÚC LÂM'], 1.7, 0.42, 16.3, 0.33, 61.845, PI, Object.assign({}, BIA, { ppu: 300 })); col.box(15.35, 61.8, 17.25, 62.2, 'stele'); // phiến đá tên rừng trúc, mặt chữ quay về bắc
    [[16.2, 64.8], [18.8, 64.3], [24.4, 65.5], [15.9, 68.3], [18.2, 66.7], [17.6, 71.8], [20.3, 73.0], [23.9, 72.5], [26.6, 71.3], [28.9, 69.1], [29.3, 65.5], [28.7, 72.7], [15.8, 72.6], [29.6, 62.6]].forEach(([x, z], i) => truc(x, z, 900 + i));
    W.fireflyAreas.push({ x: 21.8, z: 69, r: 6 });
  });

  // ---------- Thảm cỏ bắc và nam của điện: cây tán tròn ----------
  safe('cây', () => {
    cayTron(34.6, 35.6, 1.0); cayTron(47.6, 36.2, 1.04); cayTron(36.4, 70.6, 1.02); cayTron(48.2, 70.2, 1.0);
  });

  // ---------- Đèn vườn (2026-12-01) — chủ chùa: "làm tương tự với vường quan âm, tàng kinh các, bố trí đèn chiếu sáng" ----------
  // Bộ đồ dùng chung 19-den-dem.js. Sáu CỘT ĐÈN gỗ quanh nửa tây của hồ (bán kính 7,65, ngay ngoài vòng lối lát; cần vươn ra phía hồ, đèn lồng vàng treo trên vòng lối),
  // chừa ba lối bắc, nam, đông và sân trước bậc điện (đã có đôi đèn đá); sáu ĐÈN THẤP ven lối chính từ cổng vào hồ (giữa lối và hai luống huệ).
  // Ánh đèn của các cột đèn, đèn thấp và tám đèn đá trong vườn được tính trên lưới lối lát (vũng sáng ấm quanh mỗi đèn); cỏ, đá kè, cầu dùng vật liệu chung
  // của cả chùa nên chỉ có quầng sáng. Đèn của chính Quan Âm Các ở 17-quan-am-cac.js ("ĐÈN ĐÊM").
  safe('đèn vườn', () => {
    const DD = typeof denDem === 'function' ? denDem(G) : null;
    if (!DD) return;
    const diem = [];
    for (const goc of [-112.5, -67.5, 67.5, 112.5, 157.5, 202.5]) {
      const a = goc * PI / 180, x = HX + Math.cos(a) * 7.65, z = HZ + Math.sin(a) * 7.65;
      diem.push(DD.cot(S, LB, x, z, HX - x, HZ - z));
    }
    for (const z of [36, 39, 42]) for (const x of [GX - 2.25, GX + 2.25]) diem.push(DD.tru(S, LB, x, z));
    for (const d of G.denDat || []) if (inside(d.x, d.z)) diem.push([d.x, 1.52, d.z]); // đèn đá của vườn (đầu đèn cao 1,52)
    if (latMat) DD.gan(latMat, DD.nguon('qav', diem.map(([x, y, z]) => [x, y, z, x, y, z]), { sang: 0.8, tat: 0.8, tran: 1.0, nen: 0, cat: 6 }));
  });

  // ---------- Ba điểm dừng ----------
  safe('điểm dừng', () => {
    if (!G.poi || !G.ui || !G.ui.panel) return;
    const bang = (title, doan) => {
      const body = U.el('div');
      for (const t of doan) body.append(U.el('p', 'small', t));
      G.ui.panel({ title, body, actions: [{ label: 'Đóng', primary: true, onClick: (close) => close() }] });
    };
    G.poi.add({ id: 'qav-cam-lo', label: 'Hồ Cam Lồ', icon: 'lotus', x: HX, z: HZ - 6.4, r: 2.0, desc: 'Sáu phiến đá, đảo đá và tịnh bình',
      onAction: () => bang('Hồ Cam Lồ', [
        'Tượng Bồ Tát Quan Thế Âm thường cầm tịnh bình và cành dương liễu. Nước cam lồ trong bình tượng trưng cho lòng từ bi làm dịu mát khổ đau; cành liễu mềm mà bền, rảy nước ấy đi khắp nơi.',
        'Sáu phiến đá khắc sáu chữ “Án Ma Ni Bát Mê Hồng”, câu chú nhiều người thường niệm khi hướng về Ngài. Bước qua từng phiến là đi chậm lại, thở đều và nghĩ một điều lành.',
        'Đảo đá giữa hồ gợi núi Phổ Đà giữa biển, nơi nhiều người con Phật kính ngưỡng là đạo tràng của Bồ Tát.',
      ]) });
    G.poi.add({ id: 'qav-dai-bi', label: 'Đọc bia Đại Bi', icon: 'lotus', x: GX, z: 61.0, r: 2.0, desc: 'Câu niệm danh hiệu Bồ Tát Quan Thế Âm',
      onAction: () => bang('Bia Đại Bi', [
        '“Nam mô Đại từ Đại bi Cứu khổ Cứu nạn Quan Thế Âm Bồ Tát” là câu niệm quen thuộc của người Việt mỗi khi gặp lúc khó khăn hay mong người thân được bình an.',
        'Đại từ là đem niềm vui đến cho người; đại bi là làm vơi nỗi khổ của người. Tượng nghìn mắt nghìn tay trong Quan Âm Các nói cùng một ý: mắt để thấy ai đang cần, tay để giúp.',
      ]) });
    G.poi.add({ id: 'qav-lang-nghe', label: 'Rừng trúc – Lắng nghe', icon: 'lotus', x: 21.9, z: 69.0, r: 2.0, desc: 'Ngồi nghe tiếng trúc',
      onAction: () => bang('Rừng trúc tía', [
        'Danh hiệu Quan Thế Âm có nghĩa là người lắng nghe tiếng kêu của thế gian. Trong tranh tượng, Ngài thường ngồi giữa rừng trúc tía (Tử Trúc Lâm).',
        'Ngồi lại đây một lát, nghe tiếng trúc và tiếng gió. Lắng nghe người khác cho trọn vẹn cũng là một cách giúp người.',
      ]) });
  });

  // ---------- Gom lưới ----------
  safe('gom mesh', () => {
    if (S.list.length) { const m = S.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'qav:than'; scene.add(m); }
    if (TG) { const m = TG.mesh('qav'); if (m) scene.add(m); }
    if (TR.list.length) { const m = TR.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'qav:cay'; scene.add(m); (G.cayCu || (G.cayCu = [])).push(m); }
    if (DEN.list.length) { const m = DEN.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'qav:den-da'; scene.add(m); (G.denCu || (G.denCu = [])).push(m); }
    if (F.list.length) { const m = F.mesh(G.mats.vc, { cast: false, receive: true }); m.name = 'qav:phang'; scene.add(m); }
    if (LB.list.length) { const m = LB.mesh(G.mats.lantern, { cast: false, receive: false }); m.name = 'qav:den'; scene.add(m); }
    for (const g of own) g.dispose();
  });

  // ---------- Dời cả vườn sang bên phải chính điện (2026-12-02, 19-doi-cho-vuon.js), rồi mới dựng cổng ----------
  safe('dời chỗ', () => {
    if (!MOC) return;
    const K = QA_SITE.court, D = vuonDoi(G, MOC, Object.assign({ bbox: { x0: K.x0 - 0.5, x1: K.x1 + 0.5, z0: K.z0 - 0.5, z1: K.z1 + 0.5 } }, QA_SITE.doi));
    const sf = V.surfaceAt;
    V.inside = (x, z) => { const l = D.L(x, z); return inside(l[0], l[1]); };   // 05-world.js (hộp bóng), 10-audio.js gọi bằng toạ độ thế giới
    V.surfaceAt = (x, z) => { const l = D.L(x, z); return sf(l[0], l[1]); };
    V.ho = { x: QA_SITE.ho.x, z: QA_SITE.ho.z, r: RW }; V.doi = D;
  });
  dungCong();
}
