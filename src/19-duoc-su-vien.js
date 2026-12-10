// =====================================================================
//  VƯỜN DƯỢC SƯ — KHU ĐẤT MỚI NGOÀI CÁNH TÂY TƯỜNG TRƯỚC (2026-11-30)
//  Chủ chùa, sau vườn Địa Tạng và vườn Quan Âm: "làm tương tự với điện dược sư" — mở một khu đất rộng cho Đức Phật Dược Sư, trang trí cho có ý nghĩa,
//  cổng làm giống cổng Tàng Kinh Các.
//  - CHỖ: phía TÂY NAM, ngoài cánh tây của tường trước, bên trái lối vào chùa (sau dãy hàng hương hoa), đối xứng với vườn Quan Âm qua lối vào:
//    lòng vườn x −52,0…−14,2, z 31,3…74,0 (37,8 × 42,7 m). Tường bắc của vườn là tường trước (z 31), nối dài thêm một đoạn tới x −52,3.
//    Miếu nhỏ đầu lối vào (−8,4; 63,2) vẫn ở ngoài tường đông của vườn. Đường làng phía tây vòng ra ngoài tường (13-scenery.js ROADS[0]).
//  - CỔNG: trên tường trước, tâm (−22; 31), mặt chính quay về BẮC (vào sân trước); cùng mô hình với cổng Tàng Kinh Các (19-cong-tkc.js, O.yaw = π).
//    Biển "VƯỜN DƯỢC SƯ"; câu đối: "Lưu Ly Soi Sáng Thân Tâm Bệnh" / "Diệu Dược Chữa Lành Khổ Não Đời" (thất ngôn, đối thanh ở chữ 2 / 4 / 6 / 7).
//  - ĐIỆN DƯỢC SƯ (17-dien-phu.js, dien() với face 'E') rời chỗ cũ bên đông ao Long Trì, ra đứng ở nửa tây của vườn (DS_SITE.hall), hai tầng mái,
//    mặt chính quay về ĐÔNG: theo kinh, cõi Tịnh Lưu Ly của Phật Dược Sư ở phương Đông. Hai toà Quan Âm Các và điện Dược Sư cùng quay mặt vào lối vào chùa.
//  - TRANG TRÍ (dựng bằng mã; thông, cây tán tròn và đèn đá đăng ký vào G.cayDat / G.denDat để mô hình thay vào):
//      trục cổng (x −22, bắc → nam)  lối lát giữa hai LUỐNG THUỐC NAM (tía tô, ngải cứu, sả · gừng, bạc hà, cúc hoa, có biển tên) → hai cột PHƯỚN NĂM SẮC
//                                    → SÂN TRÒN với ĐÀI ĐÈN DƯỢC SƯ bảy tầng, mỗi tầng bảy ngọn (49 ngọn đèn như trong kinh Dược Sư), đỉnh là viên ngọc lưu ly xanh;
//                                    quanh sân MƯỜI HAI TRỤ ĐÈN LƯU LY (mười hai lời nguyện) → BIA "Tiêu tai Diên thọ" → VƯỜN CÂY THUỐC phía sau bia
//                                    với GIẾNG LƯU LY có mái, bia câu "Nam dược trị Nam nhân" của Thiền sư Tuệ Tĩnh và ghế đá;
//      trục điện (z 53, đông → tây)  từ sân tròn theo lối lát tới bậc điện; hai bên là TRỤ NHẬT QUANG (bắc, bên trái Phật) và TRỤ NGUYỆT QUANG (nam);
//      quanh sân                     bốn cây tùng (tùng: sống lâu).
//    Ba điểm dừng (G.poi) mở bảng chữ ngắn; lời lẽ chỉ nêu ý nghĩa thường được nhắc tới, và nói rõ vườn thuốc là cảnh trong trò chơi, không phải lời khuyên chữa bệnh.
//  - Số liệu bố cục: DS_SITE (đầu file; 05-world.js, 13-scenery.js, 17-dien-phu.js cùng đọc). Chạy sau vườn Quan Âm, trước 12 và 13 (99-boot.js).
//  - Trạng thái: W.duocSuVien = { site, inside(x, z), surfaceAt(x, z) → 'stone' | 'grass' | null, lat }; cổng: W.congDuocSu.
// =====================================================================
// 2026-11-30 (cùng ngày, chủ chùa gửi mô hình bảo tháp chín tầng: "thay điện dược sư hiện tại bằng điện này"): toà điện dựng bằng mã nhường chỗ cho THÁP DƯỢC SƯ
// (17-duoc-su-thap.js, DS_SITE.thap). Chân tháp rộng 25,5 m nên vườn nới về tây 8 m (tường tây x −52,3 → −60,3); đường làng và con diều phía tây lùi theo (13-scenery.js).
// 2026-11-30 (tối), chủ chùa: "Đổi điện địa tạng và điện dược sư cho nhau" → hai toà đổi chỗ: vườn này nay có LẦU BÁT GIÁC (17-dia-tang-dien.js) làm điện Dược Sư,
// bảo tháp sang vườn Địa Tạng. `toa` nói toà nào đứng ở đây ('lau' | 'thap'), 17-dien-phu.js đọc; chỗ đặt ở `lau` / `thap`. Tường tây giữ ở x −60,3.
// 2026-12-02, chủ chùa: "Điện Dược Sư di chuyển sang phía bên trái Đại Hùng Bảo Điện, còn Quan Âm Các chuyển sang bên phải Đại Hùng Bảo Điện. Thu ngắn lối đi 2 bên đi".
// → Cả vườn (tường, trang trí, điện Dược Sư) sang BÊN TRÁI CHÍNH ĐIỆN: ngoài tường TÂY của sân chùa, ngang chính điện. Mọi con số bên dưới vẫn là "HỆ VẼ" (chỗ cũ
// ngoài cánh tây tường trước, DS_SITE.ve); vẽ xong, 19-doi-cho-vuon.js xoay cả vườn −90° quanh tâm cổng (−22; 31) và dời tới (−36,3; −79). Ra thế giới:
// cổng trên tường tây sân chùa, mặt chính quay về ĐÔNG (vào sân bên của chính điện); trục cổng → sân đài đèn → bia → vườn thuốc chạy từ đông sang tây;
// lầu bát giác (điện Dược Sư) đứng phía BẮC sân đài đèn, mặt chính quay về NAM như chính điện. Lòng vườn thế giới x −79,3…−36,6, z −117,0…−71,2.
// Sông phía tây lùi ra (05-world.js W.riverCP), địa hình phẳng tới x −84 (flatX). Hai dãy hành lang đỏ rút ngắn, dừng ở z −65 (08-world2.js).
// Hướng nói trong các lời chú thích bên dưới (bắc, nam, đông, tây) là hướng trong hệ vẽ; ra thế giới: bắc → đông, tây → bắc, nam → tây, đông → nam.
// Ngoài file này chỉ đọc phần thế giới của DS_SITE (05-world, 13-scenery, 17-dien-phu, 17-dia-tang-dien, 17-duoc-su-thap, 26-ban-do).
const DS_SITE = {
  // ---- thế giới ----
  // 2026-12-09 (lần hai, chủ chùa: "Vườn thuốc lưu ly gộp với điện dược sư gộp thành 1, đặt tòa tháp dược sư lên núi lưu ly"): lầu bát giác (điện Dược Sư) lên ĐỈNH NÚI LƯU LY
  // (19-duoc-su-mo-rong.js, DS2_SITE.nui: tâm (−181,6; −90), sân đỉnh cao 11 m; sửa thì sửa cả hai), mặt chính quay về ĐÔNG nhìn xuống bậc đá; oy = độ cao nền toà.
  // Chỗ cũ (−58,3; −101,6) trong vườn này nay là sân TƯỢNG DƯỢC SƯ LỘ THIÊN (DS2_SITE.phat); bố cục vườn (sân lát tròn, hai hồ, trụ đèn, đỉnh đồng) vẫn theo ve.lau.
  toa: 'lau', lau: { ox: -181.6, oz: -90.0, yaw: Math.PI / 2, k: 1.25, oy: 11 }, // trước 2026-12-09 (lần hai): { ox: −58,3, oz: −101,6, yaw: 0 } — tâm lầu bát giác; yaw 0: mặt chính quay về nam, bậc chính nhìn ra đài đèn; k: hệ số phóng cả toà (2026-12-09: 1,25 → đĩa nền bán kính 12,04, cao 18,75 m)
  thap: { ox: -58.3, oz: -101.6 },                        // trục bảo tháp chín tầng nếu đổi lại (17-duoc-su-thap.js; tháp không xoay: lối chính vẫn quay về đông)
  hall: { x0: -64.05, x1: -52.55, z0: -103.5, z1: -94.0, face: 'S' }, // toà điện dựng bằng mã (chỉ dùng khi không có mô hình): rộng 11,5 m (x), sâu 9,5 m (z), mặt chính ở mép z1, quay về nam
  court: { x0: -79.3, x1: -36.6, z0: -117.0, z1: -71.2 }, // lòng vườn
  gate: { z0: -82.02, z1: -75.98 },                       // khoảng trống trên tường tây sân chùa (x −36,3) = bề ngang nền đá cổng ba gian, tâm z −79 (05-world.js chừa)
  keep: { x0: -81.9, x1: -36.0, z0: -119.6, z1: -68.6 },  // vùng cảnh vật ngoài tường phải chừa (2,3 m quanh ba bức tường vườn)
  flatX: 59,                                              // địa hình phẳng tới x = −(flatX + 25) = −84 (05-world.js G.terrainY lấy số lớn hơn giữa vườn này và vườn Địa Tạng)
  daiDen: { x: -58.3, z: -79.0 },                         // tâm sân đài đèn bảy tầng
  nhan: [-58, -66.5],                                     // chỗ in tên vườn trên bảng lớn (26-ban-do.js), ngay ngoài tường nam của vườn
  // 2026-12-09: hai HỒ LƯU LY hai bên lầu (mép ngoài bờ kè, hình viên thuốc: hai đầu tròn) và ĐỈNH ĐỒNG giữa hai trụ Nhật Quang / Nguyệt Quang (tâm bệ đá).
  // Cùng chỗ với ve.ho / ve.dinh bên dưới (hệ vẽ), ghi sẵn ở đây cho 26-ban-do.js đọc; sửa thì sửa cả hai.
  // (cùng ngày, khi lầu phóng 1,25 lần: hai hồ hẹp lại 4,4 m và lùi ra sát tường, đỉnh đồng tiến thêm 2,3 m về phía đài đèn)
  ho: [{ x0: -43.4, x1: -39.0, z0: -113.5, z1: -94.5 }, { x0: -77.6, x1: -73.2, z0: -113.5, z1: -94.5 }],
  dinh: { x: -58.3, z: -88.3 },
  doi: { px: -22, pz: 31, gx: -36.3, gz: -79, q: -1 },    // hệ vẽ → thế giới: tâm cổng (−22; 31) tới (−36,3; −79), xoay −90°
  // ---- hệ vẽ (chỗ cũ, 2026-11-30): chỉ file này dùng ----
  ve: {
    lau: { ox: -44.6, oz: 53.0 },                         // tâm lầu bát giác (mặt chính quay về đông, bậc chính nhìn ra đài đèn)
    thap: { ox: -44.6, oz: 53.0 },                        // trục bảo tháp chín tầng nếu đổi lại: chân bậc đông ở x −31,85, chân bậc tây ở x −57,35
    hall: { x0: -46.5, x1: -37.0, z0: 47.25, z1: 58.75 }, // toà điện dựng bằng mã: sâu 9,5 m (x), rộng 11,5 m (z); mặt chính ở mép x1, quay về đông
    court: { x0: -60.0, x1: -14.2, z0: 31.3, z1: 74.0 },  // lòng vườn (45,8 × 42,7 m)
    wallXW: -60.3, wallXE: -13.9, wallZS: 74.3,           // tim ba bức tường mới (tây, đông, nam); tường bắc = tường trước z 31 (ở thế giới: tường tây sân chùa)
    gate: { x0: -25.02, x1: -18.98 },                     // khoảng trống trên tường trước = bề ngang nền đá của cổng ba gian (tâm x −22)
    // hồ lưu ly (2026-12-09): dài theo x từ x0 tới x1 (kể cả hai đầu tròn), tim hồ ở z = zc, nửa bề ngang r (mép ngoài bờ kè). Ra thế giới: hồ đông / hồ tây của lầu
    ho: [{ x0: -56.5, x1: -37.5, zc: 35.9, r: 2.2 }, { x0: -56.5, x1: -37.5, zc: 70.1, r: 2.2 }], // trước khi lầu phóng: zc 36,6 / 69,4, r 2,9
    dinh: { x: -31.3, z: 53.0 },                          // trước khi lầu phóng: x −33,6 (chân bậc chính lầu phóng 1,25 ở x −34,3)                          // đỉnh đồng: trên trục điện, giữa hai trụ Nhật Quang / Nguyệt Quang (z 53 ∓ 3,5), trước chân bậc chính của lầu (x −36,35)
  },
};
function buildDuocSuVien(G) {
  const { THREE, util: U, scene } = G;
  const GB = G.build, W = G.world, col = G.collide;
  if (!GB || !W || !G.mats || !G.nav) return;
  const { C, BOX, box, boxMM, cyl, addRoof, addSign, glow } = GB;
  const PI = Math.PI, TAU = PI * 2, T = Object.assign({ toa: DS_SITE.toa }, DS_SITE.ve), CT = T.court, HL = T.hall; // T: hệ vẽ (xem đầu file); toa lấy ở phần thế giới
  const GX = (T.gate.x0 + T.gate.x1) / 2, GZ = 31;          // tâm cổng
  const HX = GX, HZ = (HL.z0 + HL.z1) / 2, RL = 7.3;         // sân tròn: tâm (trên trục cổng và trục điện), bán kính
  const BZ = 62.9;                                           // z của bia
  // toà theo mô hình đang đứng trong vườn: 'thap' (bảo tháp chín tầng) hoặc 'lau' (lầu bát giác); TH = chỗ đặt, TR0 = bán kính sân lát quanh chân toà
  const KIEU = T.toa === 'thap' && typeof buildDuocSuThap === 'function' && T.thap ? 'thap' : T.toa === 'lau' && typeof buildDiaTangDien === 'function' && T.lau ? 'lau' : null;
  // KL: hệ số phóng của lầu (DS_SITE.lau.k, 2026-12-09); sân lát quanh lầu phóng theo (12,6 → 14,6: vừa chạm mép trong hai hồ)
  const TH = KIEU ? T[KIEU] : null, LA_THAP = KIEU === 'thap', KL = KIEU === 'lau' && +DS_SITE.lau.k > 0 ? +DS_SITE.lau.k : 1, TR0 = LA_THAP ? 14.4 : 12.6 + (KL - 1) * 8;
  const LAM = 0x8fc4ff, LAMG = [0.5, 0.72, 1.0];             // màu lưu ly: hộp đèn và quầng sáng
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[vườn Dược Sư]', name, e); if (G.errors) G.errors.push('Vườn Dược Sư/' + name + ': ' + (e && e.message)); } };
  const inside = (x, z) => x > CT.x0 && x < CT.x1 && z > CT.z0 && z < CT.z1;
  const LAT = { rect: [], ring: [] };
  const V = (W.duocSuVien = { site: DS_SITE, inside, surfaceAt: null, lat: LAT }); // inside / surfaceAt đổi sang toạ độ thế giới ở khối "dời chỗ" cuối hàm; lat ở hệ vẽ
  let latMat = null; // vật liệu của lưới lối lát: gắn ánh đèn đêm (khối "đèn vườn" bên dưới)
  const BIA = { ppu: 260, bg1: '#5a4a3a', bg2: '#3e3226', fg: '#f3e3c3' };
  const MOC = typeof vuonMoc === 'function' && typeof vuonDoi === 'function' ? vuonMoc(G) : null; // 2026-12-02: mốc trước khi vẽ (19-doi-cho-vuon.js)
  // 2026-12-09 (lần hai): GOP = vườn này đã gộp với Vườn thuốc Lưu Ly (không còn tường x −79,6); LEN_NUI = điện Dược Sư (lầu) đã lên đỉnh núi Lưu Ly, chỗ cũ là sân tượng lộ thiên
  const GOP = !!(MOC && typeof DS2_SITE !== 'undefined' && DS2_SITE.gop), LEN_NUI = KIEU === 'lau' && !!(DS_SITE.lau && +DS_SITE.lau.oy > 0);

  // ---------- Ranh giới đi lại (thế giới, 2026-12-02): trong dải z của vườn được đi quá x −37 tới tường tây của vườn (x −79,6) ----------
  safe('ranh giới', () => {
    const KC = MOC ? DS_SITE.court : CT, baseResolve = col.resolve, X0 = MOC ? KC.x0 - 1.0 : T.wallXW - 0.7, prev = col.x0At, inZ = MOC ? (z) => z > KC.z0 - 0.6 && z < KC.z1 + 0.6 : (z) => z > GZ && z < T.wallZS + 0.3;
    col.x0At = (z) => { const v = prev ? prev(z) : col.bounds.x0; return inZ(z) ? Math.min(v, X0) : v; }; // 22-di-chua-chung.js kẹp vị trí người chơi khác
    col.resolve = function (p, r) {
      if (p.x < -35.5 && inZ(p.z)) {
        const b = this.bounds, keep = b.x0; b.x0 = Math.min(keep, X0);
        try { return baseResolve.call(this, p, r); } finally { b.x0 = keep; }
      }
      return baseResolve.call(this, p, r);
    };
  });

  // ---------- Dẫn đường, bản đồ ----------
  safe('dẫn đường', () => {
    const N = (x, z, id) => G.nav.add(x, z, 'dsv' + id);
    N(GX, 28.9, 'CongNgoai'); N(GX, 33.3, 'CongTrong'); N(GX, 40.0, 'Loi');
    N(HX, HZ - 7.7, 'SanBac'); N(HX - 7.7, HZ, 'SanTay'); N(HX, HZ + 7.6, 'SanNam');                          // ba cửa của sân tròn (giữa hai trụ đèn)
    N(HX, HZ - 4.2, 'DaiBac'); N(HX + 4.2, HZ, 'DaiDong'); N(HX, HZ + 4.2, 'DaiNam'); N(HX - 4.2, HZ, 'DaiTay'); // vòng trong, giữa đài đèn và hàng trụ
    if (!TH) N(HL.x1 + 4.4, HZ, 'TruocDien');
    N(GX, 61.0, 'Bia'); N(GX + 3.5, 61.2, 'ThuocDau'); N(GX + 4.6, 65.3, 'Thuoc1'); N(GX + 2.0, 68.4, 'Thuoc2'); N(GX - 0.2, 68.0, 'Gieng');
    // 2026-12-09: TayBac (−43; 36,5) và TayNam (−44; 69,6) rơi vào hai hồ lưu ly → dời ra khoảng cỏ giữa đầu hồ và tường tây (hệ vẽ), cách bờ kè 1,9 m
    N(-30.5, 37.5, 'BacGiua'); N(-58.4, 36.6, 'TayBac'); N(-33.0, 68.6, 'NamGiua'); N(-58.4, 69.4, 'TayNam');
    if (TH && !LA_THAP && T.dinh) { N(T.dinh.x, T.dinh.z - 1.8, 'DinhBac'); N(T.dinh.x, T.dinh.z + 1.8, 'DinhNam'); } // hai bên đỉnh đồng (bệ bán kính 0,95): lối từ sân đài đèn lên bậc lầu vòng qua đỉnh
    if (TH) { // quanh chân tháp: bảy nút trên sân lát (bán kính 14,7; phía đông là nút SanTay của sân đài đèn), nối với chân bốn bậc của tháp
      // (lầu phóng 1,25: tám nút của chính lầu đã đứng ở bán kính 11,6…13,1 quanh đĩa nền, ngay mép trong sân lát — vòng nút này trùng chỗ nên bỏ)
      if (KL === 1) for (let k = 1; k < 8; k++) { const a = (k / 8) * TAU, r = TR0 + (k === 4 ? 0.1 : 0.3); N(TH.ox + Math.cos(a) * r, TH.oz + Math.sin(a) * r, 'Thap' + k); }
    } else { N(HL.x0 - 3.0, HZ, 'SauDien'); N(-42.0, HL.z0 - 2.2, 'HoiBac'); N(-42.0, HL.z1 + 2.2, 'HoiNam'); N(HL.x1 + 1.6, HL.z0 - 2.2, 'GocDB'); N(HL.x1 + 1.6, HL.z1 + 2.2, 'GocDN'); }
    W.places.push({ label: 'Vườn Dược Sư', desc: LEN_NUI ? 'Khu vườn bên trái chính điện, qua cổng ba gian trên tường tây của sân chùa: đài đèn bảy tầng, tượng Dược Sư lộ thiên giữa hai hồ Lưu Ly; phía tây là vườn thuốc và núi Lưu Ly có Điện Dược Sư trên đỉnh'
      : 'Khu vườn bên trái chính điện quanh ' + (LA_THAP ? 'Tháp' : 'điện') + ' Dược Sư, qua cổng ba gian trên tường tây của sân chùa', icon: 'gate', x: GX, z: 34.4 },
      { label: 'Đài đèn Dược Sư', desc: 'Cây đèn bảy tầng, bốn mươi chín ngọn, giữa mười hai trụ đèn lưu ly', icon: 'lantern', x: HX, z: HZ - 4.4 },
      { label: 'Bia Tiêu tai Diên thọ', desc: 'Câu niệm danh hiệu Đức Phật Dược Sư', icon: 'lotus', x: GX, z: 61.0 },
      { label: 'Vườn thuốc nam', desc: 'Giếng Lưu Ly và câu “Nam dược trị Nam nhân” của Thiền sư Tuệ Tĩnh', icon: 'lotus', x: GX - 0.2, z: 68.0 });
    if (TH && !LA_THAP) for (const [h, ben] of (T.ho || []).map((h, i) => [h, i ? 'tây' : 'đông'])) // hai hồ lưu ly hai bên lầu (2026-12-09); "đông / tây" là hướng ở thế giới
      W.places.push({ label: 'Hồ Lưu Ly phía ' + ben, desc: 'Hồ nước xanh trồng sen, bờ kè đá có đèn lưu ly, phía ' + ben + (LEN_NUI ? ' tượng Dược Sư lộ thiên' : ' Điện Dược Sư'), icon: 'lotus', x: (h.x0 + h.x1) / 2, z: h.zc });
  });

  // ---------- Tường, cổng ----------
  const S = U.batch(), F = U.batch(), LB = U.batch(), own = [];
  const DEN = U.batch(); // đèn đá dựng bằng mã → lưới 'dsv:den-da' (G.denCu); chỗ đứng ghi vào G.denDat
  const TR = U.batch();  // cây dựng bằng mã → lưới 'dsv:cay' (G.cayCu); chỗ đứng ghi vào G.cayDat
  const ICO = new THREE.IcosahedronGeometry(1, 0), ICO1 = new THREE.IcosahedronGeometry(1, 1), OCT = new THREE.OctahedronGeometry(1, 0); own.push(ICO, ICO1, OCT);
  const TG = typeof tuongGach === 'function' ? tuongGach(G) : null;
  function wall(x0, z0, x1, z1, bo) { // như tường bao của 05-world.js; bo = 'cuoi' | 'hai': không dựng cột ở đầu mút lớn / ở cả hai đầu (đã có cột của tường khác, hoặc cột góc ngay cạnh)
    const lx = Math.abs(x1 - x0), lz = Math.abs(z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, alongX = lx > lz, L = Math.max(lx, lz);
    const sz = (a, b) => (alongX ? [a, b] : [b, a]);
    const s1 = sz(L, 0.45), s2 = sz(L + 0.1, 0.62), s3 = sz(L + 0.2, 0.8), s4 = sz(L + 0.2, 0.22);
    box(S, cx, 0.2, cz, s2[0], 0.4, s2[1], C.stoneD); if (TG) TG.than(x0, z0, x1, z1); else box(S, cx, 1.05, cz, s1[0], 1.3, s1[1], C.ochre);
    box(S, cx, 1.78, cz, s3[0], 0.18, s3[1], C.roof); box(S, cx, 1.93, cz, s4[0], 0.14, s4[1], C.ridge);
    const lo = alongX ? Math.min(x0, x1) : Math.min(z0, z1);
    for (let t = bo === 'hai' ? 6 : 0; t <= L + 0.01 - (bo ? 3 : 0); t += 6) { const q = Math.min(lo + t, lo + L), px = alongX ? q : cx, pz = alongX ? cz : q; box(S, px, 1.0, pz, 0.62, 2.0, 0.62, C.ochreD); box(S, px, 2.08, pz, 0.78, 0.16, 0.78, C.ridge); }
    col.box(Math.min(x0, x1) - (alongX ? 0 : 0.3), Math.min(z0, z1) - (alongX ? 0.3 : 0), Math.max(x0, x1) + (alongX ? 0 : 0.3), Math.max(z0, z1) + (alongX ? 0.3 : 0), 'wall');
  }
  safe('tường vườn', () => {
    wall(T.wallXE, GZ + 0.3, T.wallXE, T.wallZS, 'cuoi');         // tường đông: từ mặt ngoài tường trước xuống nam (sau dãy hàng hương hoa); cột cuối nhường cột góc
    // 2026-12-09: tường này (ở thế giới: tường TÂY của vườn, x −79,6) chừa khoảng cổng sang Vườn thuốc Lưu Ly (19-duoc-su-mo-rong.js, DS2_SITE.gate: thế giới z −93,02…−86,98 = hệ vẽ x z + 57)
    if (GOP) { /* 2026-12-09 (lần hai): gộp với Vườn thuốc Lưu Ly — không dựng bức tường này; cột góc tây nam bên dưới vẫn dựng, cột góc tây bắc do 19-duoc-su-mo-rong.js dựng */ }
    else if (MOC && typeof DS2_SITE !== 'undefined' && DS2_SITE.gate) { const a = DS2_SITE.gate.z0 + 57, b = DS2_SITE.gate.z1 + 57; wall(T.wallXW, T.wallZS, a, T.wallZS, 'cuoi'); wall(b, T.wallZS, T.wallXE, T.wallZS, 'hai'); }
    else wall(T.wallXW, T.wallZS, T.wallXE, T.wallZS);                 // tường nam (cột đầu = cột góc tây nam)
    wall(T.wallXW, GZ, T.wallXW, T.wallZS, 'cuoi');               // tường tây (cột đầu = cột góc tây bắc)
    if (!MOC) wall(T.wallXW, GZ, -36.6, GZ, 'hai');               // đoạn nối tường bắc, tới góc tây nam của sân chùa (2026-12-02: sau khi dời, đoạn này nằm đúng trên tường tây sân chùa — 05-world.js đã có, không dựng)
    box(S, T.wallXE, 1.0, T.wallZS, 0.62, 2.0, 0.62, C.ochreD); box(S, T.wallXE, 2.08, T.wallZS, 0.78, 0.16, 0.78, C.ridge); // cột góc đông nam
  });
  // cổng: cùng mô hình, cùng màu gỗ cổ với cổng Tàng Kinh Các; vế trên ở tấm trái (đứng trong sân chùa nhìn ra), kết vần trắc.
  // 2026-12-02: dựng SAU khi dời vườn (mô hình cổng tải về sau, không qua bước dời được), thẳng toạ độ thế giới: tâm (−36,3; −79) trên tường tây sân chùa, mặt chính quay về ĐÔNG
  const dungCong = () => safe('cổng', () => {
    const D = DS_SITE.doi;
    if (typeof buildCongTKC === 'function') buildCongTKC(G, MOC ? DS_SITE : T, { phu: true, key: 'congDuocSu', ma: 'cong-duoc-su', ten: 'cổng vườn Dược Sư', gx: MOC ? D.gx : GX, gz: MOC ? D.gz : GZ, yaw: MOC ? PI / 2 : PI, bien: 'VƯỜN DƯỢC SƯ', tre: 5.0, lech: 113.3,
      cauDoi: [['Lưu', 'Ly', 'Soi', 'Sáng', 'Thân', 'Tâm', 'Bệnh'], ['Diệu', 'Dược', 'Chữa', 'Lành', 'Khổ', 'Não', 'Đời']] });
  });

  // ---------- Lối lát: một lưới, uv theo toạ độ thế giới ----------
  safe('lối lát', () => {
    const pos = [], nor = [], uv = [], Y = 0.03; // cao hơn các mảng cỏ đậm nhạt của 13-scenery.js
    const vtx = (x, z) => { pos.push(x, Y, z); nor.push(0, 1, 0); uv.push((x + 24) / 2.4, (31 - z) / 2.4); };
    const tri = (ax, az, bx, bz, cx, cz) => {
      if ((bz - az) * (cx - ax) - (bx - ax) * (cz - az) < 0) { const tx = bx, tz = bz; bx = cx; bz = cz; cx = tx; cz = tz; }
      vtx(ax, az); vtx(bx, bz); vtx(cx, cz);
    };
    const rect = (x0, z0, x1, z1) => { tri(x0, z0, x0, z1, x1, z1); tri(x0, z0, x1, z1, x1, z0); LAT.rect.push([Math.min(x0, x1), Math.max(x0, x1), Math.min(z0, z1), Math.max(z0, z1)]); };
    const disc = (cx, cz, r1, n) => {
      for (let i = 0; i < n; i++) { const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU; tri(cx, cz, cx + Math.cos(a0) * r1, cz + Math.sin(a0) * r1, cx + Math.cos(a1) * r1, cz + Math.sin(a1) * r1); }
      LAT.ring.push([cx, cz, 0, r1]);
    };
    rect(GX - 2.0, GZ + 0.95, GX + 2.0, HZ - RL + 0.2);   // lối chính: cổng → sân tròn
    disc(HX, HZ, RL, 64);                                 // sân tròn quanh đài đèn
    if (TH) { disc(TH.ox, TH.oz, TR0, 72); rect(TH.ox + TR0 - 0.4, HZ - 2.6, HX - RL + 0.3, HZ + 2.6); } // sân lát tròn quanh chân tháp (chân bốn bậc ở bán kính 12,75) và lối nối sang sân đài đèn
    else rect(HL.x1 + 1.0, HZ - 2.6, HX - RL + 0.3, HZ + 2.6); // lối từ sân tròn tới bậc điện (chân bậc ở x −35,8)
    rect(GX - 2.6, HZ + RL - 0.2, GX + 2.6, BZ - 0.75);   // sân trước bia
    const tex = U.canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#7f7566'; g.fillRect(0, 0, w, h);
      const rnd = U.rng(41);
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
    m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); m.name = 'dsv:lat'; scene.add(m);
    if (G.beMat) G.beMat.san(m.material);
    latMat = m.material;
  });
  V.surfaceAt = (x, z) => { // tiếng bước chân (10-audio.js)
    if (!inside(x, z)) return null;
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
  const thong = (x, z, cao, kieu) => { // tùng: kieu 'du' (cao, 8,2 m × s) hoặc 'tung' (thấp, 4,9 m × s); bản dựng bằng mã = thân + ba tầng tán nón
    const k = soCay++;
    const tr = new THREE.CylinderGeometry(0.1, 0.18, cao * 0.45, 6); own.push(tr);
    TR.add(tr, 0x5b4634, { p: [x, cao * 0.225, z] });
    for (let i = 0; i < 3; i++) { const g = new THREE.ConeGeometry(cao * (0.26 - i * 0.055), cao * 0.34, 7); own.push(g); TR.add(g, [0x2f5a2c, 0x38662f, 0x2a5228][(k + i) % 3], { p: [x, cao * (0.42 + i * 0.2), z], r: [0, i * 0.5, 0] }); }
    (G.cayDat || (G.cayDat = [])).push({ k: kieu, x, y: -0.03, z, s: cao / (kieu === 'du' ? 8.2 : 4.9), seed: 860 + k });
    col.circle(x, z, 0.3, 'tree');
  };
  const cayTron = (x, z, s) => {
    const k = soCay++;
    const trunk = new THREE.CylinderGeometry(0.16 * s, 0.24 * s, 2.6 * s, 6); own.push(trunk);
    TR.add(trunk, 0x6b4a2e, { p: [x, 1.3 * s, z] });
    const g = [0x4f7f36, 0x5b8c3d, 0x467231];
    TR.add(ICO1, g[k % 3], { p: [x, 3.5 * s, z], s: [1.9 * s, 1.5 * s, 1.9 * s] });
    TR.add(ICO1, g[(k + 1) % 3], { p: [x + 0.9 * s, 3.0 * s, z + 0.4 * s], s: [1.3 * s, 1.0 * s, 1.3 * s] });
    TR.add(ICO1, g[(k + 2) % 3], { p: [x - 0.8 * s, 3.1 * s, z - 0.5 * s], s: [1.2 * s, 1.0 * s, 1.2 * s] });
    (G.cayDat || (G.cayDat = [])).push({ k: 'tkc', x, y: -0.05, z, s, seed: 860 + k });
    col.circle(x, z, 0.3, 'tree');
  };
  const ghe = (x, z) => { // ghế đá dọc trục z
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
  // 2026-12-10: cây trong luống và bụi quanh giếng là mô hình (19-hoa-mo-hinh.js): khóm dựng bằng mã vào lưới riêng từng loài (HB, ẩn khi mô hình
  // tải xong), chỗ trồng ghi vào G.hoaMHDat ở hệ vẽ (vuonDoi dời theo). KT: kiểu khóm mã → [loại mô hình, cao m, bề ngang / chiều cao của tệp]
  const HB = {}, hb = (k) => HB[k] || (HB[k] = U.batch()), HDAT = G.hoaMHDat || (G.hoaMHDat = []);
  const KT = { 'tia-to': ['hoatim', 0.24, 1.39], 'ngai-cuu': ['bocong', 0.32, 2.62], sa: ['machmon', 0.5, 0.87], gung: ['cumach', 0.45, 1.2], 'bac-ha': ['laoquan', 0.55, 0.51], cuc: ['cuctrang', 0.6, 0.73] };
  // một ô cây thuốc: rải từng khóm theo kiểu cây
  const thuoc = (x0, z0, x1, z1, kieu, seed) => {
    const r = U.rng(seed), rr = (a, b) => a + (b - a) * r(), [K, KS, KR] = KT[kieu] || KT.cuc, B = hb(K);
    const nx = Math.max(1, Math.round((x1 - x0) / 0.56)), nz = Math.max(1, Math.round((z1 - z0) / 0.6));
    for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
      const x = x0 + ((i + 0.5) / nx) * (x1 - x0) + rr(-0.07, 0.07), z = z0 + ((j + 0.5) / nz) * (z1 - z0) + rr(-0.07, 0.07), a = rr(0, TAU), y = 0.2;
      if (kieu === 'tia-to') { B.add(ICO, r() < 0.6 ? 0x6a3d6e : 0x4f6a3a, { p: [x, y + 0.17, z], s: [0.2, 0.17, 0.2], r: [0, a, 0], j: 0.12 }); B.add(ICO, 0x7d4a82, { p: [x + rr(-0.06, 0.06), y + 0.33, z + rr(-0.06, 0.06)], s: [0.13, 0.1, 0.13], j: 0.1 }); }
      else if (kieu === 'ngai-cuu') { box(B, x, y + 0.24, z, 0.02, 0.48, 0.02, 0x7b8c6c); for (let k = 0; k < 3; k++) B.add(OCT, k % 2 ? 0x93a383 : 0xa3b294, { p: [x + rr(-0.08, 0.08), y + 0.16 + k * 0.15, z + rr(-0.08, 0.08)], s: [0.13, 0.05, 0.08], r: [0, rr(0, TAU), 0], j: 0.08 }); }
      else if (kieu === 'sa') { for (let k = 0; k < 5; k++) { const b = a + k * 1.26; B.add(BOX, k % 2 ? 0x8fae4e : 0x7c9c42, { p: [x + Math.cos(b) * 0.1, y + 0.34, z + Math.sin(b) * 0.1], s: [0.03, 0.72, 0.012], r: [Math.sin(b) * 0.3, -b, Math.cos(b) * -0.3], j: 0.08 }); } }
      else if (kieu === 'gung') { box(B, x, y + 0.26, z, 0.022, 0.52, 0.022, 0x5f9a48); for (let k = 0; k < 4; k++) { const sg = k % 2 ? 1 : -1; B.add(OCT, 0x4c8a3a, { p: [x + Math.cos(a) * 0.1 * sg, y + 0.14 + k * 0.11, z + Math.sin(a) * 0.1 * sg], s: [0.12, 0.025, 0.045], r: [0, -a, sg * 0.35], order: 'YXZ', j: 0.08 }); } }
      else if (kieu === 'bac-ha') B.add(ICO, r() < 0.5 ? 0x5fae52 : 0x4f9a46, { p: [x, y + 0.1, z], s: [0.21, 0.12, 0.21], r: [0, a, 0], j: 0.12 });
      else { B.add(ICO, 0x4c7a35, { p: [x, y + 0.15, z], s: [0.17, 0.15, 0.17], r: [0, a, 0], j: 0.1 }); for (let k = 0; k < 3; k++) B.add(OCT, k ? 0xf2c230 : 0xf7d95a, { p: [x + rr(-0.1, 0.1), y + 0.33 + rr(0, 0.05), z + rr(-0.1, 0.1)], s: [0.06, 0.03, 0.06], j: 0.05 }); } // cúc hoa
    }
    const b = Math.max(0.36, KS * KR * 1.05), mx = Math.max(1, Math.round((x1 - x0) / b)), mz = Math.max(1, Math.round((z1 - z0) / b)); let n = 0; // khóm mô hình: lưới đều
    for (let i = 0; i < mx; i++) for (let j = 0; j < mz; j++) HDAT.push({ k: K, x: x0 + ((i + 0.5) / mx) * (x1 - x0) + rr(-0.04, 0.04), y: 0.2, z: z0 + ((j + 0.5) / mz) * (z1 - z0) + rr(-0.04, 0.04), s: KS * (0.88 + 0.24 * r()), yaw: r() * TAU, thua: n++ % 2 === 1 });
  };
  // luống thuốc nam: bờ đá, đất, ba ô cây, mỗi ô một biển tên ở mép sát lối đi (phia = +1: lối đi ở phía đông luống)
  const luongThuoc = (x0, z0, x1, z1, cay, phia, seed) => {
    boxMM(S, x0, 0, z0, x1, 0.26, z0 + 0.18, C.stoneD); boxMM(S, x0, 0, z1 - 0.18, x1, 0.26, z1, C.stoneD); boxMM(S, x0, 0, z0, x0 + 0.18, 0.26, z1, C.stoneD); boxMM(S, x1 - 0.18, 0, z0, x1, 0.26, z1, C.stoneD);
    boxMM(F, x0 + 0.16, 0, z0 + 0.16, x1 - 0.16, 0.2, z1 - 0.16, 0x5a4332, { j: 0.05 });
    const d = (z1 - z0 - 0.36) / cay.length;
    cay.forEach(([kieu, ten], i) => {
      const za = z0 + 0.18 + i * d, zb = za + d, px = phia > 0 ? x1 - 0.09 : x0 + 0.09;
      if (i) boxMM(S, x0 + 0.18, 0.18, za - 0.05, x1 - 0.18, 0.25, za + 0.05, C.stone);                        // gờ đá ngăn ô
      thuoc(x0 + 0.34, za + 0.2, x1 - 0.34, zb - 0.2, kieu, seed + i);
      box(S, px, 0.4, (za + zb) / 2, 0.1, 0.28, 0.9, C.stoneD);                                              // biển tên trên bờ đá
      addSign([ten], 0.84, 0.22, px + phia * 0.055, 0.4, (za + zb) / 2, phia * PI / 2, Object.assign({}, BIA, { ppu: 320 }));
    });
    col.box(x0, z0, x1, z1, 'bed');
  };
  // bụi / cây thuốc nhỏ: thân, mấy tầng lá, có thể điểm hoa
  const bui = (x, z, s, la, hoa, seed) => { // 2026-12-10: bụi là mô hình — hoa trắng: nhài; hoa hồng phấn: hoa hồng; còn lại: dâm bụt
    const r = U.rng(seed), rr = (a, b) => a + (b - a) * r(), K = hoa === 0xf4efe6 ? 'nhai' : hoa === 0xe58aa0 ? 'hoahong' : 'dambut', B = hb(K);
    cyl(B, x, 0.45 * s, z, 0.05 * s, 0.08 * s, 0.9 * s, 0x5b4634, 5);
    for (let k = 0; k < 4; k++) { const a = rr(0, TAU), d = k ? rr(0.2, 0.5) * s : 0; B.add(ICO, la[k % la.length], { p: [x + Math.cos(a) * d, (0.95 + (k ? rr(-0.15, 0.25) : 0.35)) * s, z + Math.sin(a) * d], s: [rr(0.45, 0.62) * s, rr(0.34, 0.46) * s, rr(0.45, 0.62) * s], r: [0, rr(0, TAU), 0], j: 0.12 }); }
    if (hoa) for (let k = 0; k < 7; k++) { const a = rr(0, TAU), d = rr(0.1, 0.6) * s; B.add(OCT, hoa, { p: [x + Math.cos(a) * d, (1.15 + rr(0, 0.5)) * s, z + Math.sin(a) * d], s: 0.06 * s, j: 0.06 }); }
    if (K === 'hoahong') for (let q = 0; q < 3; q++) { const a = (q / 3) * TAU + rr(0, 1), d = q ? 0.35 * s : 0; HDAT.push({ k: K, x: x + Math.cos(a) * d, y: 0, z: z + Math.sin(a) * d, s: 1.05 * s * rr(0.85, 1.1), yaw: rr(0, TAU), thua: q === 2 }); }
    else HDAT.push({ k: K, x, y: 0, z, s: (K === 'nhai' ? 1.5 : 1.6) * s, yaw: rr(0, TAU), thua: false });
    col.circle(x, z, 0.4 * s, 'bush');
  };

  // ---------- Trục cổng: đôi đèn đá, bia tên vườn, hai luống thuốc nam, hai cột phướn năm sắc ----------
  safe('trục cổng', () => {
    for (const s of [-1, 1]) denDa(GX + s * 2.75, 33.75);
    bia(GX + 5.5, 33.5, 'bac', 1.7, 1.4, ['VƯỜN DƯỢC SƯ', 'Lưu ly · Thuốc lành', 'An vui'], 1.5, 1.2);   // bên trái lối vào, mặt chữ quay ra cổng
    luongThuoc(GX - 5.0, 35.4, GX - 2.5, 44.4, [['tia-to', 'Tử hoa địa đinh'], ['ngai-cuu', 'Bồ công anh'], ['sa', 'Mạch môn']], 1, 711);   // 2026-12-10: biển đổi theo cây mô hình
    luongThuoc(GX + 2.5, 35.4, GX + 5.0, 44.4, [['gung', 'Cù mạch'], ['bac-ha', 'Lão quán thảo'], ['cuc', 'Bạch cúc']], -1, 721);
    const SAC = [0x2f5fb5, 0xf2c230, 0xc8302a, 0xf4efe6, 0xe8862a];                                          // xanh, vàng, đỏ, trắng, cam
    for (const s of [-1, 1]) { // phướn năm sắc: cột gỗ, đỉnh vàng, dải phướn năm khúc buông dọc
      const x = GX + s * 3.1, z = 46.2;
      cyl(S, x, 3.2, z, 0.045, 0.07, 6.4, 0x5a2418, 6); cyl(S, x, 0.15, z, 0.2, 0.26, 0.3, C.stoneD, 8); S.add(OCT, C.gold, { p: [x, 6.5, z], s: [0.1, 0.16, 0.1] });
      box(S, x + s * 0.3, 6.12, z, 0.62, 0.05, 0.05, 0x5a2418);
      SAC.forEach((c, i) => box(S, x + s * 0.32, 5.62 - i * 0.92, z, 0.5, 0.9, 0.02, c, { j: 0.03 }));
      col.circle(x, z, 0.24, 'pole');
    }
  });

  // ---------- Sân tròn: đài đèn Dược Sư bảy tầng 49 ngọn, mười hai trụ đèn lưu ly ----------
  safe('đài đèn', () => {
    const x = HX, z = HZ;
    cyl(S, x, 0.1, z, 2.0, 2.1, 0.2, C.stoneD, 16); cyl(S, x, 0.3, z, 1.6, 1.7, 0.2, C.stone, 16); cyl(S, x, 0.5, z, 1.2, 1.3, 0.2, C.stoneL, 16);
    cyl(S, x, 0.6 + 2.8, z, 0.08, 0.13, 5.6, 0x5a2418, 8);                                                    // trụ gỗ giữa
    for (let k = 0; k < 7; k++) {
      const y = 1.3 + k * 0.62, r = 1.5 - k * 0.165, pha = k * 0.22;
      const vanh = new THREE.TorusGeometry(r, 0.026, 5, 28); own.push(vanh);
      S.add(vanh, C.bronze, { p: [x, y, z], r: [PI / 2, 0, 0], j: 0.04 });                                   // vành bánh xe
      cyl(S, x, y, z, 0.15, 0.15, 0.07, C.gold, 8);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * TAU + pha, lx = x + Math.cos(a) * r, lz = z + Math.sin(a) * r;
        S.add(BOX, C.bronze, { p: [x + Math.cos(a) * r / 2, y, z + Math.sin(a) * r / 2], s: [r, 0.024, 0.024], r: [0, -a, 0], j: 0.04 }); // nan
        cyl(S, lx, y + 0.05, lz, 0.075, 0.05, 0.08, C.goldD, 6);                                            // chén đèn
        LB.add(OCT, 0xffc46a, { p: [lx, y + 0.17, lz], s: [0.035, 0.075, 0.035] });
        glow(lx, y + 0.19, lz, 0.5, [1, 0.74, 0.36], true);
      }
    }
    cyl(S, x, 6.25, z, 0.2, 0.1, 0.12, C.gold, 8);
    const ngoc = new THREE.SphereGeometry(0.22, 14, 10); own.push(ngoc);
    LB.add(ngoc, LAM, { p: [x, 6.52, z], j: 0.015 });                                                         // viên ngọc lưu ly trên đỉnh
    glow(x, 6.52, z, 2.8, LAMG, true); glow(x, 6.52, z, 1.0, [0.62, 0.8, 1.0], false);
    col.circle(x, z, 2.15, 'lamp');
    const NOC = new THREE.ConeGeometry(0.28, 0.2, 4); own.push(NOC);
    // 2026-12-09: MƯỜI HAI DƯỢC XOA ĐẠI TƯỚNG — dưới chân mỗi trụ đèn, phía trong sân, một bia đá nhỏ khắc tên một vị và con giáp vị ấy hộ trì, mặt chữ quay vào tâm sân.
    // Tên theo kinh Dược Sư (bản Hán Việt quen dùng). Con giáp theo cách ghép phổ biến trong truyền thống Hán: Cung Tỳ La – Hợi … Tỳ Yết La – Tý
    // (có truyền thống ghép theo chiều ngược lại: Cung Tỳ La – Tý).
    const XOA = [['CUNG TỲ LA', 'Hợi'], ['PHẠT CHIẾT LA', 'Tuất'], ['MÊ XÍ LA', 'Dậu'], ['AN ĐỂ LA', 'Thân'], ['ÁT NỄ LA', 'Mùi'], ['SAN ĐỂ LA', 'Ngọ'],
      ['NHÂN ĐẠT LA', 'Tỵ'], ['BA DI LA', 'Thìn'], ['MA HỔ LA', 'Mão'], ['CHÂN ĐẠT LA', 'Dần'], ['CHIÊU ĐỖ LA', 'Sửu'], ['TỲ YẾT LA', 'Tý']];
    for (let k = 0; k < 12; k++) { // mười hai trụ đèn lưu ly quanh sân, lệch 15° để chừa bốn trục
      const a = ((k + 0.5) / 12) * TAU, px = x + Math.cos(a) * 6.0, pz = z + Math.sin(a) * 6.0;
      box(S, px, 0.1, pz, 0.4, 0.2, 0.4, C.stoneD); box(S, px, 0.75, pz, 0.2, 1.1, 0.2, C.stone); box(S, px, 1.34, pz, 0.34, 0.08, 0.34, C.stoneD);
      LB.add(BOX, LAM, { p: [px, 1.5, pz], s: [0.22, 0.24, 0.22] });
      for (const [ox, oz] of [[-0.12, -0.12], [0.12, -0.12], [-0.12, 0.12], [0.12, 0.12]]) box(S, px + ox, 1.5, pz + oz, 0.035, 0.26, 0.035, C.stoneD);
      S.add(NOC, C.stoneD, { p: [px, 1.72, pz], r: [0, PI / 4, 0] });
      glow(px, 1.5, pz, 0.85, LAMG, true);
      col.circle(px, pz, 0.22, 'pillar');
      { // bia Dược Xoa: bán kính 5,42 (mặt trong đế trụ ở 5,8); vòng nút trong sân ở bán kính 4,2 trên bốn trục, bia lệch trục 15° nên cách nút hơn 1,4 m
        const bx = x + Math.cos(a) * 5.42, bz = z + Math.sin(a) * 5.42, ry = Math.atan2(-Math.cos(a), -Math.sin(a)), nx = Math.sin(ry), nz = Math.cos(ry);
        S.add(BOX, C.stoneD, { p: [bx, 0.07, bz], s: [0.66, 0.14, 0.3], r: [0, ry, 0] });
        S.add(BOX, C.stone, { p: [bx, 0.42, bz], s: [0.58, 0.56, 0.12], r: [0, ry, 0] });
        S.add(BOX, C.stoneD, { p: [bx, 0.74, bz], s: [0.66, 0.08, 0.18], r: [0, ry, 0] });
        addSign([XOA[k][0], 'Đại tướng · ' + XOA[k][1]], 0.52, 0.4, bx + nx * 0.062, 0.42, bz + nz * 0.062, ry, Object.assign({}, BIA, { ppu: 420 }));
        col.circle(bx, bz, 0.3, 'stele');
      }
    }
    thong(HX - 6.3, HZ - 6.6, 5.2, 'tung'); thong(HX + 6.2, HZ - 6.5, 4.8, 'tung'); thong(HX - 6.4, HZ + 6.6, 5.0, 'tung'); thong(HX + 6.1, HZ + 6.5, 5.3, 'tung');
  });

  // ---------- Trước điện: trụ Nhật Quang (bắc, bên trái Phật) và trụ Nguyệt Quang (nam), đôi đèn đá ----------
  safe('nhật quang, nguyệt quang', () => {
    const px = TH ? TH.ox + (LA_THAP ? 13.6 : 11.0 * KL) : HL.x1 + 3.6; // hai bên chân bậc đông của tháp, hoặc ngoài vành nền của lầu bát giác (bán kính 9,63), hoặc trước bậc toà điện dựng bằng mã
    const DIA = new THREE.CylinderGeometry(0.36, 0.36, 0.06, 22), VANH = new THREE.TorusGeometry(0.43, 0.022, 4, 22); own.push(DIA, VANH);
    [[-1, ['Nhật', 'Quang'], 0xffd66a, [1, 0.82, 0.42], C.gold], [1, ['Nguyệt', 'Quang'], 0xe2ecf8, [0.75, 0.86, 1.0], 0xb9c4d2]].forEach(([s, ten, mau, sang, vien]) => {
      const z = HZ + s * 3.5;
      box(S, px, 0.12, z, 0.5, 0.24, 0.5, C.stoneD); box(S, px, 1.1, z, 0.3, 1.72, 0.3, C.stone); box(S, px, 2.0, z, 0.46, 0.1, 0.46, C.stoneD); box(S, px, 2.12, z, 0.1, 0.14, 0.1, C.stoneD);
      LB.add(DIA, mau, { p: [px, 2.6, z], r: [0, 0, PI / 2], j: 0.02 });                                      // mặt trời / mặt trăng: đĩa sáng quay mặt về đông và tây
      S.add(VANH, vien, { p: [px, 2.6, z], r: [0, PI / 2, 0] });
      addSign(ten, 0.24, 0.74, px + 0.155, 1.1, z, PI / 2, Object.assign({ vertical: true }, BIA, { ppu: 380 }));
      glow(px, 2.6, z, 1.5, sang, true);
      col.circle(px, z, 0.3, 'pillar');
    });
    if (!TH) for (const s of [-1, 1]) denDa(HX - RL - 0.9, HZ + s * 3.3); // (có tháp thì hai trụ đã đứng đúng chỗ ấy)
  });

  // ---------- Phía nam: bia Tiêu tai Diên thọ, vườn cây thuốc, giếng Lưu Ly, bia câu của Thiền sư Tuệ Tĩnh ----------
  safe('bia, vườn thuốc, giếng', () => {
    bia(GX, BZ, 'bac', 2.9, 2.0, ['TIÊU TAI DIÊN THỌ', 'Nam mô Tiêu tai Diên thọ', 'Dược Sư Lưu Ly Quang', 'Vương Phật'], 2.6, 1.8);
    for (const s of [-1, 1]) denDa(GX + s * 2.55, BZ - 0.35);
    // lối đá nhỏ uốn vào vườn thuốc
    const LOI = [[3.6, 62.5], [4.25, 63.55], [4.65, 64.7], [4.7, 65.9], [4.35, 67.0], [3.6, 67.8], [2.7, 68.3]].map(([dx, z]) => [GX + dx, z]);
    LOI.forEach(([x, z], i) => { const n = LOI[Math.min(LOI.length - 1, i + 1)], p = LOI[Math.max(0, i - 1)]; box(S, x, 0.035, z, 0.95, 0.07, 0.62, i % 2 ? C.stoneL : 0xb9ae9b, { r: [0, Math.atan2(n[0] - p[0], n[1] - p[1]), 0], j: 0.05 }); });
    const cx = GX - 0.2, cz = 68.6;
    cyl(F, cx, 0.02, cz, 2.7, 2.7, 0.02, 0xb7b1a3, 18);                                                       // khoảng trống rải sỏi
    { // giếng Lưu Ly: thành giếng tám cạnh, mặt nước xanh sáng, bốn cột gỗ đỡ mái ngói nhỏ
      const gx = cx, gz = cz + 1.5;
      cyl(S, gx, 0.36, gz, 0.92, 0.98, 0.72, C.stone, 8); cyl(S, gx, 0.74, gz, 1.0, 1.0, 0.08, C.stoneD, 8); cyl(F, gx, 0.62, gz, 0.74, 0.74, 0.02, 0x16324a, 8);
      const nuoc = new THREE.CylinderGeometry(0.72, 0.72, 0.02, 16); own.push(nuoc);
      LB.add(nuoc, 0x5fa8ee, { p: [gx, 0.64, gz], j: 0.02 });
      for (const [ox, oz] of [[-1.05, -1.05], [1.05, -1.05], [-1.05, 1.05], [1.05, 1.05]]) { box(S, gx + ox, 1.3, gz + oz, 0.13, 2.6, 0.13, 0x6b2a20); box(S, gx + ox, 0.1, gz + oz, 0.26, 0.2, 0.26, C.stoneD); }
      for (const s of [-1, 1]) { box(S, gx, 2.52, gz + s * 1.05, 2.4, 0.14, 0.14, 0x5a2418); box(S, gx + s * 1.05, 2.52, gz, 0.14, 0.14, 2.4, 0x5a2418); }
      const MB = U.batch();
      addRoof(S, gx, 2.6, gz, 3.3, 3.3, 0.95, { curl: 0.4, sag: 0.06, seg: 5, color: 0x4b5059, edge: 0x3a3e46, metal: MB });
      for (const g of MB.list) S.addGeo(g);
      glow(gx, 0.8, gz, 1.5, LAMG, true); glow(gx, 0.7, gz, 0.6, [0.6, 0.8, 1.0], false);
      col.circle(gx, gz, 1.05, 'well'); for (const [ox, oz] of [[-1.05, -1.05], [1.05, -1.05], [-1.05, 1.05], [1.05, 1.05]]) col.circle(gx + ox, gz + oz, 0.12, 'col');
    }
    bia(cx - 3.3, cz + 0.2, 'dong', 1.9, 1.0, ['NAM DƯỢC TRỊ NAM NHÂN', 'Thiền sư Tuệ Tĩnh'], 1.7, 0.9);
    ghe(cx + 2.9, cz + 1.9);
    box(S, GX + 5.7, 0.3, 62.0, 1.9, 0.6, 0.3, C.stoneD); addSign(['VƯỜN THUỐC NAM'], 1.7, 0.42, GX + 5.7, 0.33, 61.845, PI, Object.assign({}, BIA, { ppu: 300 })); col.box(GX + 4.75, 61.8, GX + 6.65, 62.2, 'stele'); // phiến đá tên vườn thuốc, mặt chữ quay về bắc
    const XANH = [[0x3f6b30, 0x4c7a35, 0x5d8c3d], [0x55803a, 0x6a9a48, 0x4a7436], [0x3a6a44, 0x4a7c50, 0x5a8c5c]];
    [[6.4, 64.2, 1.1, 0xf4efe6], [6.5, 67.6, 1.3, 0], [6.3, 71.2, 1.0, 0xf2c230], [2.3, 65.3, 0.9, 0], [3.2, 72.4, 1.2, 0xe58aa0], [-1.6, 73.0, 1.0, 0], [-4.6, 72.3, 1.3, 0xf4efe6],
      [-6.6, 66.3, 1.2, 0], [-7.6, 70.2, 1.0, 0xf2c230], [-7.9, 63.4, 1.1, 0], [-4.4, 64.9, 0.9, 0xe58aa0]].forEach(([dx, z, s, hoa], i) => bui(GX + dx, z, s, XANH[i % 3], hoa, 950 + i));
    W.fireflyAreas.push({ x: cx, z: cz, r: 6 });
  });

  // ---------- Thảm cỏ bắc và nam của điện: cây tán tròn, tùng cao sau điện ----------
  safe('cây', () => {
    // 2026-12-09: hai cây (−47,6; 36,2) và (−48,2; 70,2) đứng đúng chỗ hai hồ lưu ly → dời ra sau đầu hồ, sát tường tây (hệ vẽ; ở thế giới: sát tường bắc của vườn)
    cayTron(-34.6, 35.6, 1.0); cayTron(TH && !LA_THAP ? -58.0 : -47.6, TH && !LA_THAP ? 39.5 : 36.2, 1.04); cayTron(-36.4, 70.6, 1.02); cayTron(TH && !LA_THAP ? -58.0 : -48.2, TH && !LA_THAP ? 66.5 : 70.2, 1.0);
    if (TH) { thong(-57.4, 34.4, 7.6, 'du'); thong(-57.6, 71.4, 8.0, 'du'); thong(-33.2, 38.8, 4.8, 'tung'); thong(-31.6, 65.6, 5.0, 'tung'); } // bốn góc quanh sân tháp
    else { thong(-50.2, 45.6, 7.6, 'du'); thong(-50.3, 60.4, 8.0, 'du'); }
  });

  // ---------- Hai HỒ LƯU LY hai bên lầu, ĐỈNH ĐỒNG trước bậc lầu (2026-12-09) ----------
  // Chủ chùa: "thiết kế không gian và quang cảnh điện dược sư cho tôi, dùng GLB cho tôi nhé" → phương án đã duyệt (giữ lầu bát giác, mái ngói lưu ly, tam tôn
  // Dược Sư – Nhật Quang – Nguyệt Quang, đỉnh đồng giữa sân, hai hồ lưu ly, bia Mười hai Dược Xoa). Phần dựng bằng mã ở đây (hệ vẽ, chỉ khi lầu bát giác đứng trong vườn);
  // phần mô hình tải về ở 19-duoc-su-tam-ton.js.
  //  - HỒ: bờ kè đá hình viên thuốc (hai đầu tròn) cao 0,36 m, rộng 0,35 m, gờ đá sáng trên mặt kè; mặt nước ở 0,17 m dùng chung chất liệu W.water như hồ Cam Lộ
  //    (không khoét đất); một lớp "ánh lưu ly" cộng màu xanh lên mặt nước, rất nhạt ban ngày, rõ dần khi lên đèn; bốn đèn lưu ly trên bờ kè mỗi hồ.
  //    Sen dựng bằng mã (lưới 'dsv:sen'): 19-duoc-su-tam-ton.js thay bằng sen mô hình (cùng tệp với hồ vườn sau). Chỗ lá ghi ở V.sen (thế giới, sau khi dời).
  //  - ĐỈNH ĐỒNG: bệ đá bát giác (mặt bệ 0,32 m), đỉnh dựng bằng mã (lưới 'dsv:dinh', mô hình thay vào), ba nén hương lớn, khói hương và đốm lửa đầu hương.
  const SEN = U.batch(), DINH = U.batch(), DEN_HO = []; // DEN_HO: đèn bờ hồ cho nguồn ánh đèn 'dsv' (khối "đèn vườn")
  safe('hồ lưu ly, đỉnh đồng', () => {
    if (!TH || LA_THAP || !T.ho) return;
    const YK = 0.36, YN = 0.17, KE = 0.35;
    const vien = (P, h, inset) => { // viên thuốc theo hệ vẽ, điểm (x, −z): sau rotateX(−π/2) ra đúng (x, y, z)
      const r = h.r - inset, xa = h.x0 + h.r, xb = h.x1 - h.r, yc = -h.zc; // cạnh trên (yc + r) → nửa tròn phải (qua góc 0, chiều kim đồng hồ) → cạnh dưới → nửa tròn trái (qua góc π)
      P.moveTo(xa, yc + r); P.lineTo(xb, yc + r); P.absarc(xb, yc, r, PI / 2, -PI / 2, true);
      P.lineTo(xa, yc - r); P.absarc(xa, yc, r, -PI / 2, PI / 2, true);
      return P;
    };
    const ke = (h, o0, o1, y0, y1) => { // vành đá giữa hai đường viền (lùi vào o0 và o1 so với mép ngoài), từ y0 tới y1
      const s = vien(new THREE.Shape(), h, o0); s.holes.push(vien(new THREE.Path(), h, o1));
      const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 16 }); g.rotateX(-PI / 2); g.translate(0, y0, 0); own.push(g);
      return g;
    };
    const lop = new THREE.MeshBasicMaterial({ color: 0x2f7bff, transparent: true, opacity: 0.05, blending: THREE.AdditiveBlending, depthWrite: false });
    const PAD = new THREE.CylinderGeometry(1, 1, 0.02, 9); own.push(PAD);
    const ho = [], padsHo = [];
    T.ho.forEach((h, i) => {
      S.add(ke(h, 0, KE, 0, YK - 0.05), C.stone, { j: 0.04 });
      S.add(ke(h, -0.05, KE + 0.05, YK - 0.05, YK), C.stoneL, { j: 0.03 });
      const mat = new THREE.ShapeGeometry(vien(new THREE.Shape(), h, KE - 0.01), 16); mat.rotateX(-PI / 2);
      const nuoc = new THREE.Mesh(mat, W.water ? W.water.material : new THREE.MeshPhongMaterial({ color: 0x1f5566, shininess: 90 }));
      nuoc.position.y = YN; nuoc.receiveShadow = true; nuoc.matrixAutoUpdate = false; nuoc.updateMatrix(); nuoc.name = 'dsv:nuoc'; scene.add(nuoc);
      const anh = new THREE.Mesh(mat, lop); anh.position.y = YN + 0.006; anh.renderOrder = 2; anh.matrixAutoUpdate = false; anh.updateMatrix(); anh.name = 'dsv:nuoc-luu-ly'; scene.add(anh);
      const xa = h.x0 + h.r, xb = h.x1 - h.r;
      col.box(xa, h.zc - h.r, xb, h.zc + h.r, 'pond'); col.circle(xa, h.zc, h.r, 'pond'); col.circle(xb, h.zc, h.r, 'pond');
      // bốn đèn lưu ly trên bờ kè: hai đầu hồ và giữa hai cạnh dài
      for (const [px, pz] of [[h.x0 + KE / 2, h.zc], [h.x1 - KE / 2, h.zc], [(xa + xb) / 2, h.zc - h.r + KE / 2], [(xa + xb) / 2, h.zc + h.r - KE / 2]]) {
        box(S, px, YK + 0.14, pz, 0.16, 0.28, 0.16, C.stoneD); LB.add(BOX, LAM, { p: [px, YK + 0.38, pz], s: [0.15, 0.18, 0.15] });
        box(S, px, YK + 0.5, pz, 0.24, 0.05, 0.24, C.stoneD); box(S, px, YK + 0.55, pz, 0.1, 0.05, 0.1, C.stone);
        glow(px, YK + 0.38, pz, 0.75, LAMG, true);
        DEN_HO.push([px, YK + 0.38, pz]);
      }
      glow((xa + xb) / 2, YN + 0.3, h.zc, 2.4, [0.2, 0.38, 0.8], true); // quầng xanh nhạt trên mặt hồ về đêm
      // sen dựng bằng mã: lá nổi (đĩa chín cạnh), vài bông hoa và nụ trên cuống. Lá cách bờ trong ít nhất 0,5 m, cách nhau ít nhất 0,75 m; chừa khoảng nước giữa hồ
      const r = U.rng(9410 + i * 37), rr = (a, b) => a + (b - a) * r(), lim = h.r - KE - 0.5, pads = [];
      for (let t = 0; t < 400 && pads.length < 18; t++) {
        const x = rr(h.x0 + KE, h.x1 - KE), z = rr(h.zc - lim, h.zc + lim), cx = U.clamp(x, xa, xb);
        if (Math.hypot(x - cx, z - h.zc) > lim) continue;
        if (Math.abs(x - (xa + xb) / 2) < 2.2 && Math.abs(z - h.zc) < 1.0) continue;
        if (pads.some((p) => Math.hypot(p.x - x, p.z - z) < 0.75)) continue;
        pads.push({ x, z, r: rr(0.22, 0.36) });
      }
      const XL = [0x3f7a34, 0x4c8a3a, 0x376d30];
      pads.forEach((p, k) => {
        SEN.add(PAD, XL[k % 3], { p: [p.x, YN + 0.012, p.z], s: [p.r, 1, p.r], r: [0, rr(0, TAU), 0], j: 0.08 });
        if (k < 4) { // bông sen trắng / hồng trên cuống
          const fx = p.x + rr(-0.12, 0.12), fz = p.z + rr(-0.12, 0.12), fh = rr(0.4, 0.62);
          box(SEN, fx, YN + fh / 2, fz, 0.025, fh, 0.025, 0x5b7a3a);
          for (let q = 0; q < 6; q++) { const b = (q / 6) * TAU; SEN.add(OCT, k % 2 ? 0xf4e6ec : 0xf0a8bc, { p: [fx + Math.cos(b) * 0.07, YN + fh + 0.06, fz + Math.sin(b) * 0.07], s: [0.05, 0.11, 0.05], r: [Math.sin(b) * 0.5, 0, -Math.cos(b) * 0.5] }); }
          SEN.add(ICO, 0xf2c230, { p: [fx, YN + fh + 0.05, fz], s: 0.04 });
        }
      });
      ho.push({ x0: h.x0, x1: h.x1, zc: h.zc, r: h.r, y: YN });
      padsHo.push(pads);
    });
    { // lá xen kẽ hai hồ: sen mô hình lấy `hoa` lá đầu danh sách để cắm hoa, chia đều hai hồ
      const ds = []; for (let k = 0; k < Math.max(...padsHo.map((a) => a.length)); k++) for (const a of padsHo) if (a[k]) ds.push(a[k]);
      V.sen = { y: YN, luoi: 'dsv:sen', hoa: 8, pads: ds };
    }
    V.ho = ho;
    // lớp ánh lưu ly: rất nhạt ban ngày, rõ dần khi lên đèn (19-den-dem.js: G.denDem.dem 0…1)
    if (G.onUpdate) G.onUpdate(() => { const d = G.denDem ? G.denDem.dem.value : 0; lop.opacity = 0.04 + 0.16 * d; }, 60);

    // đỉnh đồng trên bệ đá bát giác
    const d = T.dinh, Y0 = 0.32;
    cyl(S, d.x, 0.11, d.z, 0.95, 1.0, 0.22, C.stoneD, 8); cyl(S, d.x, 0.27, d.z, 0.82, 0.86, 0.1, C.stone, 8);
    for (let k = 0; k < 4; k++) { const a = PI / 4 + k * PI / 2; cyl(DINH, d.x + Math.cos(a) * 0.4, Y0 + 0.14, d.z + Math.sin(a) * 0.4, 0.1, 0.13, 0.28, C.bronze, 8); } // bốn chân
    cyl(DINH, d.x, Y0 + 0.64, d.z, 0.6, 0.48, 0.72, C.bronze, 16);                       // thân
    cyl(DINH, d.x, Y0 + 1.04, d.z, 0.63, 0.63, 0.08, C.goldD, 16);                       // vành miệng
    cyl(DINH, d.x, Y0 + 1.07, d.z, 0.55, 0.55, 0.02, 0x8a8478, 16);                      // mặt tro
    for (const s of [-1, 1]) { box(DINH, d.x + s * 0.72, Y0 + 1.06, d.z, 0.06, 0.26, 0.36, C.bronze); box(DINH, d.x + s * 0.66, Y0 + 0.95, d.z, 0.16, 0.06, 0.36, C.bronze); } // hai quai
    for (const s of [-0.12, 0, 0.12]) { box(DINH, d.x, Y0 + 1.62, d.z + s, 0.03, 1.1, 0.03, 0xa8281e); DINH.add(BOX, 0xff8a3a, { p: [d.x, Y0 + 2.18, d.z + s], s: [0.035, 0.03, 0.035] }); } // ba nén hương lớn, đầu hương đỏ lửa (cùng lưới với đỉnh: ẩn theo khi mô hình thay vào)
    W.smokeSpots = W.smokeSpots || []; W.smokeSpots.push([d.x, Y0 + 2.2, d.z]);
    glow(d.x, Y0 + 2.18, d.z, 0.32, [1, 0.35, 0.1], false);
    col.circle(d.x, d.z, 0.98, 'censer');
    V.dinh = { x: d.x, z: d.z, y: Y0, luoi: 'dsv:dinh' };
  });

  // ---------- Đèn vườn (2026-12-01) — chủ chùa: "làm tiếp đèn" (sau khi Vườn Quan Âm có đèn) ----------
  // Bộ đồ dùng chung 19-den-dem.js, cùng kiểu với Vườn Quan Âm: bốn CỘT ĐÈN gỗ trên sân lát quanh toà (lầu bát giác: bán kính 11,6, ngoài đĩa nền 9,63;
  // bảo tháp: 13,6) ở bốn hướng chéo, cần vươn về phía toà; sáu ĐÈN THẤP ven lối chính từ cổng tới sân đài đèn (giữa lối và hai luống thuốc).
  // Ánh đèn tính trên lưới lối lát (vũng sáng quanh mỗi đèn): cột đèn, đèn thấp, đèn đá, mười hai trụ đèn lưu ly (ánh xanh), đài đèn bảy tầng (dọc thân),
  // hai trụ Nhật Quang (vàng) và Nguyệt Quang (xanh bạc). Đèn của chính toà ở 17-dia-tang-dien.js / 17-duoc-su-thap.js.
  // Cột đèn đứng ở hướng chéo, nơi có nút dẫn đường vòng quanh toà (bán kính 12,9 / 14,7): cách dây nối giữa các nút hơn 1 m.
  safe('đèn vườn', () => {
    const DD = typeof denDem === 'function' ? denDem(G) : null;
    if (!DD) return;
    const diem = [], LUU_LY = [0.5, 0.72, 1.0];
    if (TH) for (let k = 0; k < 4; k++) {
      const a = (45 + k * 90) * PI / 180, r = LA_THAP ? 13.6 : KL !== 1 ? TR0 - 0.35 : 11.6, x = TH.ox + Math.cos(a) * r, z = TH.oz + Math.sin(a) * r;
      const p = DD.cot(S, LB, x, z, TH.ox - x, TH.oz - z); diem.push([p[0], p[1], p[2], p[0], p[1], p[2]]);
    }
    for (const z of [36, 39, 42]) for (const x of [GX - 2.25, GX + 2.25]) { const p = DD.tru(S, LB, x, z); diem.push([p[0], p[1], p[2], p[0], p[1], p[2]]); }
    for (const d of G.denDat || []) if (inside(d.x, d.z)) diem.push([d.x, 1.52, d.z, d.x, 1.52, d.z]);                           // đèn đá
    for (let k = 0; k < 12; k++) { const a = ((k + 0.5) / 12) * TAU, x = HX + Math.cos(a) * 6.0, z = HZ + Math.sin(a) * 6.0; diem.push([x, 1.5, z, x, 1.5, z].concat(LUU_LY)); } // trụ đèn lưu ly
    diem.push([HX, 1.4, HZ, HX, 5.0, HZ]);                                                                                         // đài đèn bảy tầng 49 ngọn
    for (const [x, y, z] of DEN_HO) diem.push([x, y, z, x, y, z].concat(LUU_LY));                                                  // đèn lưu ly trên bờ hai hồ (2026-12-09): soi mép sân lát quanh lầu
    { const px = TH ? TH.ox + (LA_THAP ? 13.6 : 11.0 * KL) : HL.x1 + 3.6; diem.push([px, 2.6, HZ - 3.5, px, 2.6, HZ - 3.5, 1, 0.82, 0.42], [px, 2.6, HZ + 3.5, px, 2.6, HZ + 3.5, 0.75, 0.86, 1.0]); } // Nhật Quang, Nguyệt Quang
    if (latMat) DD.gan(latMat, DD.nguon('dsv', diem, { sang: 0.8, tat: 0.8, tran: 1.0, nen: 0, cat: 6 }));
  });

  // ---------- Ba điểm dừng ----------
  safe('điểm dừng', () => {
    if (!G.poi || !G.ui || !G.ui.panel) return;
    const bang = (title, doan) => {
      const body = U.el('div');
      for (const t of doan) body.append(U.el('p', 'small', t));
      G.ui.panel({ title, body, actions: [{ label: 'Đóng', primary: true, onClick: (close) => close() }] });
    };
    G.poi.add({ id: 'dsv-dai-den', label: 'Đài đèn Dược Sư', icon: 'lantern', x: HX, z: HZ - 4.4, r: 2.0, desc: 'Bốn mươi chín ngọn đèn và mười hai trụ đèn lưu ly',
      onAction: () => bang('Đài đèn Dược Sư', [
        'Trong kinh Dược Sư có nói việc thắp bốn mươi chín ngọn đèn khi cầu an cho người bệnh. Nhiều chùa dựng cây đèn bảy tầng, mỗi tầng bảy ngọn; cây đèn giữa sân làm theo ý ấy.',
        'Mười hai trụ đèn xanh quanh sân nhắc mười hai lời nguyện của Đức Phật Dược Sư, trong đó có nguyện cho người bệnh có thuốc thang, người thiếu thốn được no ấm.',
        'Dưới chân mỗi trụ là một bia nhỏ ghi tên một vị trong Mười hai Dược Xoa Đại tướng. Trong kinh, mười hai vị nguyện hộ trì người nhớ niệm danh hiệu Đức Phật Dược Sư; về sau người ta ghép mỗi vị với một con giáp, nên nhiều người tìm đến vị ứng với tuổi mình.',
        'Lưu ly là thứ ngọc xanh trong suốt. Thân Ngài được ví như ngọc lưu ly, trong ngoài sáng sạch; viên ngọc xanh trên đỉnh đài đèn gợi ánh sáng ấy.',
      ]) });
    G.poi.add({ id: 'dsv-bia', label: 'Đọc bia Tiêu tai Diên thọ', icon: 'lotus', x: GX, z: 61.0, r: 2.0, desc: 'Câu niệm danh hiệu Đức Phật Dược Sư',
      onAction: () => bang('Bia Tiêu tai Diên thọ', [
        '“Nam mô Tiêu tai Diên thọ Dược Sư Phật” là câu niệm quen thuộc trong các khoá lễ cầu an. Tiêu tai là mong tai ương qua đi; diên thọ là mong sống lâu, sống khoẻ.',
        (LEN_NUI ? 'Tượng Phật Dược Sư lộ thiên ngồi giữa vườn, quay mặt về đài đèn; Điện Dược Sư ở trên đỉnh núi Lưu Ly phía tây, quay mặt về hướng đông. Theo kinh, cõi Tịnh Lưu Ly của Ngài ở phương Đông.'
          : MOC ? (LA_THAP ? 'Tháp Dược Sư đứng bên trái chính điện, tượng Phật ngồi trong khám ở gian cửa đông' : 'Điện Dược Sư đứng bên trái chính điện, quay mặt về hướng nam như chính điện') + '. Theo kinh, cõi Tịnh Lưu Ly của Ngài ở phương Đông.'
          : (LA_THAP ? 'Tháp Dược Sư mở lối chính về hướng đông, tượng Phật ngồi trong khám ở gian cửa đông' : 'Điện Dược Sư quay mặt về hướng đông') + ': theo kinh, cõi Tịnh Lưu Ly của Ngài ở phương Đông.') + ' Hai trụ ' + (LA_THAP ? 'dưới chân bậc' : LEN_NUI ? 'trước tượng' : 'trước điện') + ' mang tên Nhật Quang và Nguyệt Quang, hai vị Bồ Tát thường đứng hai bên Ngài.',
        'Lời cầu an là để lòng mình yên và nhớ chăm sóc sức khoẻ cho mình, cho người thân.',
      ]) });
    G.poi.add({ id: 'dsv-thuoc-nam', label: 'Vườn thuốc nam', icon: 'lotus', x: GX - 0.2, z: 68.0, r: 2.0, desc: 'Giếng Lưu Ly và lời của Thiền sư Tuệ Tĩnh',
      onAction: () => bang('Vườn thuốc nam', [
        'Nhiều ngôi chùa Việt có vườn thuốc nam để giúp bà con quanh vùng. Thiền sư Tuệ Tĩnh, người được tôn là ông tổ thuốc Nam, để lại câu “Nam dược trị Nam nhân”: thuốc Nam chữa người Nam.',
        'Tía tô, ngải cứu, sả, gừng, bạc hà, cúc hoa ở hai luống ngoài kia là những cây thuốc quen trong vườn nhà.',
        'Đây là vườn cảnh trong trò chơi, không phải lời khuyên chữa bệnh. Khi ốm đau, bạn hãy đi khám và nghe theo thầy thuốc.',
      ]) });
  });

  // ---------- Gom lưới ----------
  safe('gom mesh', () => {
    if (S.list.length) { const m = S.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'dsv:than'; scene.add(m); }
    for (const k of Object.keys(HB)) if (HB[k].list.length) { const m = HB[k].mesh(G.mats.vc, { cast: k === 'dambut' || k === 'nhai', receive: true }); m.name = 'dsv:hoa-cu:' + k; scene.add(m); (G.hoaMHDuPhong || (G.hoaMHDuPhong = [])).push({ k, m }); } // cây thuốc, bụi dựng bằng mã (bản dự phòng của 19-hoa-mo-hinh.js)
    if (TG) { const m = TG.mesh('dsv'); if (m) scene.add(m); }
    if (TR.list.length) { const m = TR.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'dsv:cay'; scene.add(m); (G.cayCu || (G.cayCu = [])).push(m); }
    if (DEN.list.length) { const m = DEN.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'dsv:den-da'; scene.add(m); (G.denCu || (G.denCu = [])).push(m); }
    if (F.list.length) { const m = F.mesh(G.mats.vc, { cast: false, receive: true }); m.name = 'dsv:phang'; scene.add(m); }
    if (LB.list.length) { const m = LB.mesh(G.mats.lantern, { cast: false, receive: false }); m.name = 'dsv:den'; scene.add(m); }
    if (SEN.list.length) { const m = SEN.mesh(G.mats.vc, { cast: false, receive: true }); m.name = 'dsv:sen'; scene.add(m); }    // sen dựng bằng mã (19-duoc-su-tam-ton.js ẩn khi sen mô hình hiện)
    if (DINH.list.length) { const m = DINH.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'dsv:dinh'; scene.add(m); } // đỉnh đồng dựng bằng mã (mô hình thay vào)
    for (const g of own) g.dispose();
  });

  // ---------- Dời cả vườn sang bên trái chính điện (2026-12-02, 19-doi-cho-vuon.js), rồi mới dựng cổng ----------
  safe('dời chỗ', () => {
    if (!MOC) return;
    const K = DS_SITE.court, D = vuonDoi(G, MOC, Object.assign({ bbox: { x0: K.x0 - 0.5, x1: K.x1 + 0.5, z0: K.z0 - 0.5, z1: K.z1 + 0.5 } }, DS_SITE.doi));
    const sf = V.surfaceAt;
    V.inside = (x, z) => { const l = D.L(x, z); return inside(l[0], l[1]); };   // 05-world.js (hộp bóng), 10-audio.js gọi bằng toạ độ thế giới
    V.surfaceAt = (x, z) => { const l = D.L(x, z); return sf(l[0], l[1]); };
    V.doi = D;
    // 2026-12-09: chỗ đỉnh đồng, lá sen, hồ lưu ly ra toạ độ thế giới (19-duoc-su-tam-ton.js đọc)
    if (V.dinh) { const p = D.P(V.dinh.x, V.dinh.z); V.dinh.x = p[0]; V.dinh.z = p[1]; }
    if (V.sen) for (const q of V.sen.pads) { const p = D.P(q.x, q.z); q.x = p[0]; q.z = p[1]; }
    if (V.ho) V.ho = V.ho.map((h) => { const b = D.hop(h.x0, h.zc - h.r, h.x1, h.zc + h.r); return { x0: b[0], x1: b[1], z0: b[2], z1: b[3], y: h.y }; });
  });
  dungCong();
}
