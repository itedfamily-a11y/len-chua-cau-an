// =====================================================================
//  MIỀN RỘNG QUANH CHÙA (2026-12-11): RỪNG THIỀN LÂM, HỒ TĨNH TÂM, NÚI LINH THỨU (phía đông) · CÕI U MINH (phía tây)
//  Chủ chùa: "mở rộng điện địa tạng, tàng kinh các ra cho tôi", rồi "Xây dựng thành 1 map thật rộng, có cả 1 rừng thiên nhiên, 1 hồ rộng, 1 núi,
//  1 nơi giống địa ngục có dung nham".
//
//  BỐ CỤC (toạ độ thế giới, mét; +z là phía cổng chùa):
//    - Cổng Thiền Lâm: cổng ba gian mới trên tường đông sân Tàng Kinh Các (x 82,3; z −3,4; buildCongTKC của 19-cong-tkc.js, biển quay vào sân).
//      Đường bờ ruộng thẳng z −3,4 từ cổng ra x 156 qua ruộng lúa (13-scenery.js không đặt ruộng trong dải 9 m quanh đường).
//    - Rừng Thiền Lâm: dải A x 155…345, z −25…45 rồi miền B x 345…645, z −285…285, đất riêng (lưới 2,5 m; máy nhẹ 5 m).
//      Cây sồi / thông mô hình (G.cayDat → 13-cay-mo-hinh.js), dương xỉ, đá phủ rêu, hoa mô hình (G.hoaMHDat), đèn đá (G.denDat).
//    - Hồ Tĩnh Tâm: tâm (450; 30), bán trục 66 × 48 m, mặt nước y −0,6, lối dạo quanh hồ, liễu, sen, ghế đá, bia.
//    - Núi Linh Thứu: đỉnh (548; −100) cao 80,6 m, đường mòn gấp khúc lên từ bờ đông bắc hồ, tượng Bồ Tát đứng trên đỉnh nhìn xuống hồ.
//      Vành núi cao quanh mép đông (x 645) và hai mép bắc nam (z ±285) của miền B che chỗ hết đất.
//    - Cổng U Minh: cổng ba gian mới trên tường tây vườn Địa Tạng (x −71,3; z −3,4), biển quay vào vườn.
//      Đường đất men giữa sông và tường Vườn thuốc Lưu Ly, qua cầu đá vồng ở (−222; −29), tới hẻm núi lửa ở x −285.
//    - Cõi U Minh: miền H x −545…−285, z −285…285; lòng chảo đá đen tâm (−415; −15) bán kính 70 m trong vành núi lửa cao khoảng 50 m,
//      hồ dung nham tâm (−437; −32) bán kính 24 m, hai dòng dung nham đổ từ vành núi xuống hồ, cầu Nại Hà bắc ra đảo đá giữa hồ,
//      tượng Địa Tạng (dia-tang.glb, dùng chung với chính điện) cao 7,2 m trên đảo nhìn về phía hẻm, hoa bỉ ngạn dọc lối, tàn lửa, khói,
//      sương ngả đỏ khi đứng trong chảo. Cảnh tượng trưng (bia ở cửa hẻm ghi rõ), không tả hình phạt.
//
//  NỐI VỚI PHẦN CÒN LẠI (mỗi chỗ có ghi chú 2026-12-11):
//    05-world.js   G.terrainY = mienRongY(hàm gốc): mặt cỏ chung phẳng dần quanh hai đường đi, chìm xuống −30 trong lòng các miền (đất riêng phủ lên);
//                  núi xa có tâm trong miền thì bỏ, vẫn rút đủ số ngẫu nhiên (mienRongBoNon).
//    13-scenery.js canPlace: không đặt cảnh vật trong MIEN_RONG.cam(x, z, r).
//    19-tang-kinh-cac.js / 19-dia-tang-vien.js: tường đông / tây chừa khoảng trống z −6,42…−0,38 cho cổng mới; hai cây sân TKC lùi xa cổng.
//    22-di-chua-chung.js: kẹp z người chơi khác theo col.z0At / col.z1At.    26-ban-do.js: tên nơi đang đứng (MIEN_RONG.ten).
//    99-boot.js    bước 'miền rộng' ngay sau vườn thuốc Lưu Ly (trước cảnh vật, cây mô hình, đèn đá, hoa mô hình).
//  ĐI LẠI: G.heightAt / G.cam.dia đọc lưới đất riêng (nội suy đúng tam giác của lưới vẽ); col.resolve nới ranh giới rồi giữ người trong vùng được đi
//  (hành lang đông, hành lang tây, R1, R2, lòng chảo, hẻm), đẩy ra khỏi hồ, dung nham (trừ cầu Nại Hà và đảo), sông lửa, gốc cây / đá / đèn
//  (lưới ô 8 m riêng, không vào col.list); G.nav.los cấm đường thẳng đi ra ngoài vùng được đi.
//  MÔ HÌNH dùng lại (đã ghi công ở bảng Cài đặt): cây sồi / thông, đá cảnh, dương xỉ, liễu, sen, ghế đá, đèn đá, hoa, Bồ Tát đứng (Cleveland, CC0),
//  Địa Tạng (chiwei), cổng (ptdtch). Không có tệp mới.
//  Trạng thái: G.world.mienRong = { state, nhe, cay, hoa, den, nut, da, tep: { ten: { state, error } }, show(on) }.
//  Năm nơi mới trong danh sách "Đi tới" (W.places): Rừng Thiền Lâm, Hồ Tĩnh Tâm, Đỉnh Linh Thứu, Cõi U Minh, Đài Địa Tạng.
//
//  VÙNG ĐẤT MỞ BAO QUANH (đợt 2, cùng ngày). Chủ chùa: "mở rộng thêm nữa, thật rộng để sau tôi thiết kế thêm".
//    Dải đất cũ BAND (x −545…645, z ±285: chùa, miền đông, Cõi U Minh) nằm giữa vùng đất mở OUT (đợt 2: x −1545…1645, z −1285…1285, rộng thêm 1 km mỗi phía,
//    khoảng 7,5 km²; đợt 3 nới ra 3 km mỗi phía, xem dưới). Vành núi giáp dải đất cũ (cách mép 0…150 m), dãy núi cao che mép thế giới (200 m cuối); ở giữa là đồng cỏ, đồi, đám rừng (MIEN_RONG.hN).
//    Ba đèo (DEO: Bắc, Nam, Đông) xẻ qua vành núi từ lối dạo quanh hồ Tĩnh Tâm ra đường vòng VONG_NGOAI (lùi 190 m ra ngoài dải, dài khoảng 4,7 km);
//    bốn nhánh đường (NHANH) tới bốn bãi phẳng bán kính 45 m (BAI_GOC: Bãi cỏ phía Bắc / Nam / Đông / Tây) để dựng thêm sau.
//    Đi được: cách dải đất cũ ≥ 140 m và cách mép thế giới ≥ 165 m, hoặc trong lòng đèo (± 7 m quanh tim đường).
//    ĐỂ DỰNG THÊM: tệp xếp sau tệp này (tên lớn hơn "19-mien-rong") đẩy { x, z, r, y? } vào MIEN_RONG.BAI ở cấp cao nhất của tệp (trước bước dựng):
//    đất trong bán kính r san phẳng ở độ cao y (bỏ trống: độ cao tự nhiên ở tâm), mép thoải dần 24 m; cây, đá của tệp này tránh các bãi ấy.
//    Đất dựng dần theo ô (khoảng 100 m) quanh máy quay: mức gần trùng lưới G.heightAt (ô 5 m; máy nhẹ 10 m), mức xa khoảng 20 m một ô, ô quá xa thì bỏ.
//    Nối thêm: 05-world.js vùng bóng theo người chơi khi đứng trong miền (MIEN_RONG.cua); 13-cay-mo-hinh.js không vẽ cây xa hơn 820 m (máy nhẹ 560 m);
//    núi xa của 05-world.js có tâm ngoài dải đất cũ thì bỏ (vành núi của vùng đất mở thay chỗ). Bốn nơi mới trong "Đi tới": bốn bãi phẳng.
//
//  ĐỢT 3 (cùng ngày). Chủ chùa: "Rộng thêm nữa". OUT nới ra x −3545…3645, z −3285…3285 (3 km mỗi phía; đất mở khoảng 46 km², thế giới khoảng 7,2 × 6,6 km).
//    Ngoài 700 m tính từ dải đất cũ đất gợn sóng lớn (khoảng ± 40 m, trong hTho). Tám khối núi NUI_MO: bốn khối sau bốn bãi cỏ cũ, bốn khối ở bốn góc xa
//    (đỉnh 180…280 m, đi lên được). Ba hồ HO_MO (Tây Bắc, Đông Nam, Đông Bắc): mặt nước mucHo thấp hơn chỗ thấp nhất quanh bờ 1 m, lòng hồ đào trong hN,
//    không lội xuống được (chan); liễu, sen; lối nhỏ ra hồ LOI_HO, cuối lối có bia, ghế đá, đèn.
//    Đường vòng lớn VONG_LON (lùi 1500 m, khoảng 12,9 km) nối đường vòng cũ bằng bốn đường chéo CHEO ở bốn góc; tám nhánh mới NHANH[4…11] tới tám bãi:
//    bốn bãi xa (Bãi xa phía Bắc / Nam / Đông / Tây, bán kính 70 m, cách dải cũ 2,35 km) và bốn bãi góc ngay ngoài bốn góc đường vòng lớn (bán kính 60 m).
//    Đường mới (loai 'noi'): điểm dày khoảng 22 m (muot), độ cao tim đường trung bình trượt rồi ghim hai đầu vào đường nó nối (caoDuong).
//    Dải đường (VET) dựng dần khi người chơi tới gần. Cây vùng đất mở tối đa 20 000 (máy nhẹ 5 000).
// =====================================================================
const MIEN_RONG = (() => {
  const sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const hsh = (i, j) => { let h = Math.imul(i | 0, 374761393) ^ Math.imul(j | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const vn = (x, z) => {
    const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
    const a = hsh(xi, zi), b = hsh(xi + 1, zi), c = hsh(xi, zi + 1), d = hsh(xi + 1, zi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const fbm = (x, z) => 0.5 * vn(x, z) + 0.3 * vn(x * 2.03 + 17.1, z * 2.03 - 9.4) + 0.2 * vn(x * 4.11 - 31.7, z * 4.11 + 23.9);
  // đường gấp khúc: điểm, chiều dài cộng dồn; gan() → khoảng cách, vị trí dọc đường, điểm gần nhất
  const tuyen = (p) => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return { p, L, dai: L[L.length - 1] }; };
  const o1 = {}, o2 = {}, o3 = {}, o4 = {}, o5 = {}, o6 = {};
  function gan(T, x, z, o) {
    let best = Infinity; const P = T.p;
    for (let i = 0; i + 1 < P.length; i++) {
      const ax = P[i][0], az = P[i][1], dx = P[i + 1][0] - ax, dz = P[i + 1][1] - az, l2 = dx * dx + dz * dz;
      let t = l2 > 0 ? ((x - ax) * dx + (z - az) * dz) / l2 : 0; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const qx = ax + dx * t, qz = az + dz * t, d2 = (x - qx) * (x - qx) + (z - qz) * (z - qz);
      if (d2 < best) { best = d2; o.qx = qx; o.qz = qz; o.s = T.L[i] + t * Math.sqrt(l2); }
    }
    o.d = Math.sqrt(best); return o;
  }
  const diemTai = (T, s) => { // điểm ở chiều dài s dọc đường (và hướng)
    const P = T.p; let i = 0; while (i < P.length - 2 && T.L[i + 1] < s) i++;
    const l = T.L[i + 1] - T.L[i] || 1, t = Math.min(1, Math.max(0, (s - T.L[i]) / l)), dx = P[i + 1][0] - P[i][0], dz = P[i + 1][1] - P[i][1];
    return [P[i][0] + dx * t, P[i][1] + dz * t, dx / l, dz / l];
  };

  // ---------- các miền đất riêng ----------
  const A = { x0: 155, x1: 345, z0: -25, z1: 45 }, B = { x0: 345, x1: 645, z0: -285, z1: 285 }, H = { x0: -545, x1: -285, z0: -285, z1: 285 };
  const R1 = { x0: 158, x1: 380, z0: -21, z1: 41 }, R2 = { x0: 370, x1: 598, z0: -212, z1: 212 }; // phần đi bộ được của miền đông
  const trong = (R, x, z, m = 0) => x >= R.x0 - m && x <= R.x1 + m && z >= R.z0 - m && z <= R.z1 + m;
  const CANH_DONG = [[155, -25, 155, 45], [155, -25, 345, -25], [155, 45, 345, 45], [345, -285, 345, -25], [345, 45, 345, 285]]; // cạnh giáp mặt cỏ chung
  const dDoan = (s, x, z) => { const dx = s[2] - s[0], dz = s[3] - s[1], l2 = dx * dx + dz * dz; let t = ((x - s[0]) * dx + (z - s[1]) * dz) / l2; t = t < 0 ? 0 : t > 1 ? 1 : t; return Math.hypot(x - s[0] - dx * t, z - s[1] - dz * t); };
  const dCanhDong = (x, z) => { let d = Infinity; for (const s of CANH_DONG) d = Math.min(d, dDoan(s, x, z)); return d; };
  const trongDong = (x, z) => trong(A, x, z) || trong(B, x, z);

  // ---------- hai đường nối với chùa ----------
  const HW = 2.7; // nửa bề rộng dải đi được của hai hành lang
  const loiDong = tuyen([[79.8, -3.4], [90, -3.4], [156.5, -3.4]]);
  const loiTay = tuyen([[-69.4, -3.4], [-77, -3.6], [-87, -9.5], [-100, -18.5], [-115, -26], [-135, -30], [-175, -32], [-205, -34.2], [-216, -35], [-228, -23], [-240, -21.5], [-262, -22], [-287, -22]]);
  const CAU = { x0: -214.6, z0: -36.4, x1: -229.4, z1: -21.6, rong: 2.6, cao: 1.25 }; // cầu đá qua sông (đoạn (−216; −35) → (−228; −23) của loiTay)
  const NAIHA = { x0: -404.4, z0: -31.0, x1: -433.4, z1: -32.8, rong: 2.6, cao: 1.6 }; // cầu Nại Hà: bờ đông hồ dung nham → đảo (đầu cầu trên đất liền, ngoài vùng chắn dung nham L 1,14)

  // ---------- miền đông: hồ, núi ----------
  const MN = -0.6, HO = { x: 450, z: 30, rx: 66, rz: 48 }; // tâm lùi về đông, cách mép giáp mặt cỏ chung (x 345) ≥ 20 m: dải hoà độ cao 30 m không chạm hồ
  const lHo = (x, z) => { const a = (x - HO.x) / HO.rx, b = (z - HO.z) / HO.rz, th = Math.atan2(b, a); return Math.hypot(a, b) / (1 + 0.1 * Math.sin(3 * th + 0.7) + 0.06 * Math.sin(5 * th + 2.1) + 0.035 * Math.sin(8 * th + 0.4)); };
  const NUI = { x: 548, z: -100, cao: 92, r: 105, dinh: 80.6 };
  const uNui = (x, z) => { const mx = x - NUI.x, mz = z - NUI.z, th = Math.atan2(mz, mx); return Math.hypot(mx, mz) / (NUI.r * (1 + 0.16 * Math.sin(4 * th + 0.5) + 0.08 * Math.sin(7 * th + 1.3))); };
  function thoDong(x, z, deo = true) { // deo: xẻ đèo (false khi tính đáy đèo)
    const n1 = fbm(x * 0.017 + 3.7, z * 0.017 + 8.2), n2 = vn(x * 0.075 - 4.1, z * 0.075 + 2.6);
    let y = 0.5 + 3.2 * (n1 - 0.5) + 0.6 * (n2 - 0.5);
    if (x > 345) y += 12 * sst(346, 360, x) * (1 - sst(366, 386, x)) * (1 - sst(-44, -28, z) * (1 - sst(48, 64, z))) * (0.7 + 0.6 * n1); // đồi thấp dọc mép tây ngoài dải A
    const u = uNui(x, z);
    if (u < 1) {
      const m = NUI.cao * Math.pow(1 - u, 1.7), top = sst(74, 79, m);
      y += m + sst(8, 40, m) * (8 * (fbm(x * 0.05 + 1.3, z * 0.05 - 2.2) - 0.5) + 3 * (vn(x * 0.16 + 4.4, z * 0.16 - 1.9) - 0.5)) * (1 - top);
      y = y * (1 - top) + NUI.dinh * top;                                    // đỉnh bằng, bán kính khoảng 8 m
    }
    const e = Math.max(sst(585, 628, x) * (1 - 0.45 * sst(628, 645, x)), sst(-238, -268, z) * (1 - 0.45 * sst(-268, -285, z)), sst(238, 268, z) * (1 - 0.45 * sst(268, 285, z)));
    if (e > 0) { const sg = 1 - Math.abs(2 * vn(x * 0.032 + 9.1, z * 0.032 - 4.4) - 1); y += e * (88 * (0.7 + 0.6 * n1) + 34 * (sg - 0.5) + 9 * (vn(x * 0.13 - 2.7, z * 0.13 + 5.3) - 0.5)); } // vành núi che mép đất: sống núi gồ ghề (nhiễu gấp), khe nhỏ
    if (deo) y = catDeo(x, z, y);                                             // đợt 2: ba đèo xẻ qua vành núi ra vùng đất mở
    y = Math.max(y, MN + 0.3);                                               // đất ngoài hồ luôn cao hơn mặt nước: không có vũng nước lạ
    const L = lHo(x, z);
    if (L < 1.6) y = Math.min(y, L < 1 ? MN - 0.35 - 2.8 * sst(0.95, 0.3, L) : MN - 0.35 + (L - 1) * 7.5 + (L > 1.2 ? (L - 1.2) * (L - 1.2) * 400 : 0));
    return y;
  }

  // ---------- miền tây: lòng chảo, hồ và sông dung nham ----------
  const CHAO = { x: -415, z: -15, r: 70 }, DUNG = -1.6, HDN = { x: -437, z: -32, r: 24 }, DAO = { x: -441, z: -33, r: 8, y: 1.2 };
  const uChao = (x, z) => { const dx = x - CHAO.x, dz = z - CHAO.z, th = Math.atan2(dz, dx); return Math.hypot(dx, dz) / (1 + 0.07 * Math.sin(5 * th + 0.3) + 0.04 * Math.sin(9 * th + 1.7)); };
  const lHdn = (x, z) => { const dx = x - HDN.x, dz = z - HDN.z, th = Math.atan2(dz, dx); return Math.hypot(dx, dz) / (HDN.r * (1 + 0.09 * Math.sin(4 * th + 1.1) + 0.05 * Math.sin(7 * th + 0.3))); };
  const uDao = (x, z) => Math.hypot(x - DAO.x, z - DAO.z) / DAO.r;
  const HEM = tuyen([[-287, -22], [-300, -23.4], [-318, -21.6], [-336, -18.8], [-352, -16.4], [-366, -15.2]]);
  const LOI_CHAO = tuyen([[-366, -15.2], [-384, -20.5], [-399, -27.3], [-404.4, -31.0]]);
  const SONG = [tuyen([[-452, -114], [-455, -94], [-451, -76], [-443, -52]]), tuyen([[-472, 54], [-466, 32], [-458, 12], [-447, -14]])];
  let DAY = null; // đáy lòng sông lửa theo chiều dài (mỗi 2 m), giảm dần về hồ
  function daySong() {
    DAY = SONG.map((T) => {
      const n = Math.ceil(T.dai / 2) + 1, a = new Float32Array(n);
      for (let i = 0; i < n; i++) { const q = diemTai(T, Math.min(T.dai, i * 2)); a[i] = thoTay(q[0], q[1], false) - 0.3; }
      for (let i = 1; i < n; i++) a[i] = Math.min(a[i], a[i - 1] - 0.05);
      for (let i = 0; i < n; i++) { const s = Math.min(T.dai, i * 2), k = sst(T.dai - 12, T.dai, s); a[i] = Math.max(DUNG + 0.15, a[i] * (1 - k) + (DUNG + 0.15) * k); }
      return a;
    });
  }
  const dayTai = (k, s) => { const a = DAY[k], f = Math.min(a.length - 1.001, Math.max(0, s / 2)), i = Math.floor(f); return a[i] + (a[i + 1] - a[i]) * (f - i); };
  function thoTay(x, z, song = true) {
    const n1 = fbm(x * 0.021 + 7.3, z * 0.021 - 3.1), n2 = vn(x * 0.09 + 2.2, z * 0.09 - 6.6), u = uChao(x, z);
    let y = 0.35 + 1.1 * (n1 - 0.5) + 0.35 * (n2 - 0.5) + 2.2 * sst(40, 72, u);          // đáy chảo đá
    y += 50 * sst(70, 102, u) * (1 - 0.42 * sst(102, 140, u)) * (0.8 + 0.4 * n1);       // vành núi lửa
    y += 24 * sst(110, 170, u) * (n2 - 0.3);                                            // đồi đá ngoài vành
    const e = Math.max(sst(-500, -528, x) * (1 - 0.45 * sst(-528, -545, x)), sst(-240, -268, z) * (1 - 0.45 * sst(-268, -285, z)), sst(240, 268, z) * (1 - 0.45 * sst(268, 285, z)));
    if (e > 0) y += 70 * e * (0.75 + 0.5 * n1);
    const g = gan(HEM, x, z, o5);
    if (g.d < 26) { const gm = 1 - sst(6, 24, g.d); y = y * (1 - gm) + (0.25 + 0.4 * (n2 - 0.5)) * gm; } // hẻm núi xuyên vành
    if (song) {
      if (!DAY) daySong();
      for (let k = 0; k < SONG.length; k++) { const c = gan(SONG[k], x, z, o6); if (c.d < 9) { const bed = dayTai(k, c.s) - 0.7; y = Math.min(y, bed + (y - bed) * sst(3.2, 8.5, c.d)); } }
    }
    const L = lHdn(x, z);
    if (L < 1.6) y = Math.min(y, L < 1 ? DUNG - 0.7 - 0.8 * sst(1, 0.55, L) : DUNG - 0.7 + (L - 1) * 9 + (L > 1.25 ? (L - 1.25) * (L - 1.25) * 300 : 0));
    const ui = uDao(x, z);
    if (ui < 1.4) y = Math.max(y, ui < 1 ? DAO.y : DAO.y - ((ui - 1) / 0.4) * (DAO.y - DUNG + 0.8));
    return y;
  }
  function sangTay(x, z) { // 0…1: gần dung nham thì đất hắt ánh đỏ
    const L = lHdn(x, z); let s = L < 1.6 ? 1 - sst(1.05, 1.55, L) : 0;
    if (!DAY) daySong();
    for (let k = 0; k < SONG.length; k++) { const c = gan(SONG[k], x, z, o6); if (c.d < 14) s = Math.max(s, 1 - sst(2.5, 12, c.d)); }
    const ui = uDao(x, z); if (ui < 1.5) s *= 0.12 + 0.88 * sst(0.75, 1.4, ui); // mặt đảo: đá tối, chỉ mép đảo hắt ánh dung nham
    return s;
  }

  // ---------- mặt cỏ chung (05-world.js, lưới 10 m x −285…565, z ±285): phẳng dần quanh hai đường, nội suy đúng tam giác ----------
  let goc = null; const NEN = new Float32Array(86 * 58).fill(NaN);
  const phang = (x, z, y) => {
    let d = Infinity;
    if (x > 70 && x < 170) d = Math.abs(z + 3.4) + Math.max(0, 79.8 - x, x - 156.5);
    if (x < -60 && x > -300) d = Math.min(d, gan(loiTay, x, z, o4).d);
    return d >= 16 ? y : y * sst(6, 16, d);
  };
  const nenDinh = (i, j) => { const k = j * 86 + i; let v = NEN[k]; if (v !== v) { const x = -285 + i * 10, z = -285 + j * 10; v = NEN[k] = goc ? phang(x, z, goc(x, z)) : 0; } return v; };
  function nenNoi(x, z) {
    const fx = Math.min(85, Math.max(0, (x + 285) / 10)), fz = Math.min(57, Math.max(0, (z + 285) / 10));
    const i = Math.min(84, Math.floor(fx)), j = Math.min(56, Math.floor(fz)), u = fx - i, v = fz - j, h00 = nenDinh(i, j), h10 = nenDinh(i + 1, j), h01 = nenDinh(i, j + 1);
    if (u + v <= 1) return h00 + (h10 - h00) * u + (h01 - h00) * v;
    const h11 = nenDinh(i + 1, j + 1); return h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v);
  }
  // độ cao cuối của hai miền: hoà về mặt cỏ chung trong 30 m quanh cạnh giáp
  const hDong = (x, z) => { const n = nenNoi(x, z), w = sst(0, 30, dCanhDong(x, z)); return n + (thoDong(x, z) - n) * w; };
  const hTay = (x, z) => { const n = nenNoi(x, z), w = sst(0, 30, -285 - x); return n + (thoTay(x, z) - n) * w; };

  // mặt cầu: null nếu ngoài cầu
  function cauY(C, x, z, y0, y1) {
    const dx = C.x1 - C.x0, dz = C.z1 - C.z0, L = Math.hypot(dx, dz), t = ((x - C.x0) * dx + (z - C.z0) * dz) / (L * L);
    if (t < 0 || t > 1) return null;
    const e = Math.abs((x - C.x0) * dz - (z - C.z0) * dx) / L; if (e > C.rong / 2 + 0.05) return null;
    return y0 + (y1 - y0) * t + C.cao * Math.sin(Math.PI * t);
  }

  // vùng thuộc miền rộng (để móc ranh giới, độ cao, cấm cảnh vật)
  const vungLoiTay = (x, z, m) => x < -71.8 && x > -292 && z > -48 && z < 8 && gan(loiTay, x, z, o3).d < m;

  // ---------- VÙNG ĐẤT MỞ BAO QUANH (đợt 2) ----------
  const BAND = { x0: -545, x1: 645, z0: -285, z1: 285 }, OUT = { x0: -3545, x1: 3645, z0: -3285, z1: 3285 }; // đợt 3: 3 km mỗi phía (đợt 2: 1 km)
  const VAO = 140, MEP = 165, DEO_W = 7; // đi được: cách dải đất cũ ≥ VAO, cách mép thế giới ≥ MEP; lòng đèo ± DEO_W quanh tim đường
  const ngoai = (x, z) => x < BAND.x0 || x > BAND.x1 || z < BAND.z0 || z > BAND.z1;
  const dBand = (x, z) => Math.hypot(Math.max(0, BAND.x0 - x, x - BAND.x1), Math.max(0, BAND.z0 - z, z - BAND.z1));
  const dOut = (x, z) => Math.min(x - OUT.x0, OUT.x1 - x, z - OUT.z0, OUT.z1 - z);
  const rungMat = (x, z) => sst(0.54, 0.66, fbm(x * 0.0042 + 2.2, z * 0.0042 - 6.6)); // 0…1: đám rừng (cây, màu đất)
  // lối dạo quanh hồ Tĩnh Tâm (dời từ buildMienRong vào đây: ba đèo bắt đầu từ lối này)
  const VONG_HO = (() => { const p = []; for (let i = 0; i <= 36; i++) { const th = (i / 36) * Math.PI * 2 - 2.45, r = 1.24, ex = Math.cos(th), ez = Math.sin(th), w = 1 + 0.1 * Math.sin(3 * Math.atan2(ez, ex) + 0.7) + 0.06 * Math.sin(5 * Math.atan2(ez, ex) + 2.1) + 0.035 * Math.sin(8 * Math.atan2(ez, ex) + 0.4); p.push([HO.x + HO.rx * r * w * ex, HO.z + HO.rz * r * w * ez]); } return tuyen(p); })();
  // đường vòng: chữ nhật lùi R ra ngoài dải, bốn góc tròn tâm ở bốn góc dải; mỗi 30 m một điểm, uốn theo song(s, L) (tuần hoàn theo chiều dài nên khép kín)
  function vongQuanh(R, song) {
    const a = BAND.x1 - BAND.x0, b = BAND.z1 - BAND.z0, q = (Math.PI * R) / 2, L = 2 * (a + b) + 4 * q, p = [];
    const cung = (cx, cz, g0) => (t) => { const g = g0 + t / R; return [cx + R * Math.cos(g), cz + R * Math.sin(g), Math.cos(g), Math.sin(g)]; };
    const doan = [ // [dài, f(t) → [x, z, pháp tuyến ra ngoài x, z]]: cạnh bắc (tây → đông), góc đông bắc, cạnh đông, góc đông nam, cạnh nam, góc tây nam, cạnh tây, góc tây bắc
      [a, (t) => [BAND.x0 + t, BAND.z0 - R, 0, -1]], [q, cung(BAND.x1, BAND.z0, -Math.PI / 2)], [b, (t) => [BAND.x1 + R, BAND.z0 + t, 1, 0]], [q, cung(BAND.x1, BAND.z1, 0)],
      [a, (t) => [BAND.x1 - t, BAND.z1 + R, 0, 1]], [q, cung(BAND.x0, BAND.z1, Math.PI / 2)], [b, (t) => [BAND.x0 - R, BAND.z1 - t, -1, 0]], [q, cung(BAND.x0, BAND.z0, Math.PI)],
    ];
    const diem = (s) => { for (const [l, f] of doan) { if (s <= l) return f(s); s -= l; } return doan[0][1](0); };
    const n = Math.round(L / 30);
    for (let i = 0; i < n; i++) { const s = (i / n) * L, d = diem(s), u = song(s, L); p.push([d[0] + d[2] * u, d[1] + d[3] * u]); }
    p.push(p[0].slice());
    return tuyen(p);
  }
  const VONG_NGOAI = vongQuanh(190, (s, L) => 9 * Math.sin((2 * Math.PI * 5 * s) / L + 1) + 5 * Math.sin((2 * Math.PI * 13 * s) / L + 2));
  const VONG_LON = vongQuanh(1500, (s, L) => 30 * Math.sin((2 * Math.PI * 7 * s) / L + 0.4) + 14 * Math.sin((2 * Math.PI * 17 * s) / L + 2.3)); // đợt 3: đường vòng lớn lùi 1500 m
  VONG_LON.muotK = 5; // độ cao tim đường trung bình ± 5 điểm (± 150 m): đất gợn sóng lớn ngoài này
  const bam = (x, z) => { const g = gan(VONG_NGOAI, x, z, {}); return [g.qx, g.qz]; }; // điểm trên đường vòng gần (x, z) nhất
  const bamL = (x, z) => { const g = gan(VONG_LON, x, z, {}); return [g.qx, g.qz]; }; // … trên đường vòng lớn
  const DEO = [
    tuyen([VONG_HO.p[3], [414, -80], [409, -150], [408, -212], [410, -285], [414, -360], [418, -420], bam(420, -475)]),
    tuyen([VONG_HO.p[23], [455, 150], [462, 212], [468, 285], [472, 360], [476, 420], bam(478, 475)]),
    tuyen([VONG_HO.p[15], [560, 52], [598, 58], [645, 60], [720, 60], [790, 58], bam(835, 56)]),
  ];
  DEO[0].ten = 'Đèo Bắc'; DEO[1].ten = 'Đèo Nam'; DEO[2].ten = 'Đèo Đông';
  const NHANH = [ // nhánh đường từ đường vòng ra bốn bãi phẳng
    tuyen([bam(50, -475), [62, -560], [40, -650], [58, -740], [50, -820]]),
    tuyen([bam(50, 475), [38, 560], [60, 650], [42, 740], [50, 820]]),
    tuyen([bam(835, -150), [920, -138], [1010, -160], [1100, -142], [1180, -150]]),
    tuyen([bam(-735, 0), [-820, 12], [-910, -10], [-1000, 8], [-1080, 0]]),
  ];
  // ---------- đợt 3: bốn đường chéo nối hai đường vòng; nhánh tới bốn bãi xa và bốn bãi góc ----------
  const muot = (c, buoc) => { // đường cong Catmull-Rom qua các điểm điều khiển, khoảng buoc m một điểm
    const p = [c[0].slice()];
    for (let i = 0; i + 1 < c.length; i++) {
      const a = c[Math.max(0, i - 1)], b = c[i], d = c[i + 1], e = c[Math.min(c.length - 1, i + 2)], n = Math.max(1, Math.ceil(Math.hypot(d[0] - b[0], d[1] - b[1]) / buoc));
      for (let k = 1; k <= n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t, f = (j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * t2 + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * t3);
        p.push([f(0), f(1)]);
      }
    }
    return tuyen(p);
  };
  const giua = (a, b, t, e) => { const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1; return [a[0] + dx * t - (dz / l) * e, a[1] + dz * t + (dx / l) * e]; }; // điểm ở t trên đoạn ab, lệch ngang e
  const GOC = [[1, -1, 'Đông Bắc'], [1, 1, 'Đông Nam'], [-1, 1, 'Tây Nam'], [-1, -1, 'Tây Bắc']], C7 = Math.SQRT1_2;
  const CHEO = GOC.map(([sx, sz, ten], i) => { // từ góc đường vòng ra góc đường vòng lớn theo đường chéo 45°, uốn nhẹ
    const cx = sx > 0 ? BAND.x1 : BAND.x0, cz = sz > 0 ? BAND.z1 : BAND.z0, a = bam(cx + 190 * C7 * sx, cz + 190 * C7 * sz), b = bamL(cx + 1500 * C7 * sx, cz + 1500 * C7 * sz), k = i % 2 ? -1 : 1;
    const T = muot([a, giua(a, b, 0.32, 38 * k), giua(a, b, 0.64, -32 * k), b], 22); T.loai = 'noi'; T.dau = VONG_NGOAI; T.cuoi = VONG_LON; T.ten = ten; return T;
  });
  for (const [x0, z0, x1, z1, k] of [[50, -1785, 50, -2635, 1], [50, 1785, 50, 2635, -1], [2145, -150, 2995, -150, 1], [-2045, 0, -2895, 0, -1]]) { // NHANH[4…7]: tới bốn bãi xa
    const a = bamL(x0, z0), e = [x1, z1], T = muot([a, giua(a, e, 0.35, 26 * k), giua(a, e, 0.7, -22 * k), e], 22); T.loai = 'noi'; T.dau = VONG_LON; NHANH.push(T);
  }
  for (let i = 0; i < 4; i++) { // NHANH[8…11]: từ góc đường vòng lớn ra bãi góc (nối dài đường chéo)
    const P = CHEO[i].p, b = P[P.length - 1], e = [b[0] + 150 * C7 * GOC[i][0], b[1] + 150 * C7 * GOC[i][1]], T = muot([b, e], 22); T.loai = 'noi'; T.dau = VONG_LON; T.ngan = true; NHANH.push(T); // ngắn: phẳng bằng đường vòng lớn
  }
  const BAI = [ // bãi phẳng { x, z, r, y? }: bốn bãi cuối bốn nhánh đường; tệp dựng thêm đẩy bãi mới vào đây (xem đầu tệp)
    { x: 50, z: -820, r: 45, nhanh: 0, ten: 'Bãi cỏ phía Bắc', tho: 'Gió đồng thổi mát, lòng nhẹ như mây', mo: 'Qua Đèo Bắc bên hồ Tĩnh Tâm, theo đường vòng ra bãi đất phẳng giữa đồng cỏ phía Bắc' },
    { x: 50, z: 820, r: 45, nhanh: 1, ten: 'Bãi cỏ phía Nam', tho: 'Cỏ non xanh mướt, bước chậm thong dong', mo: 'Qua Đèo Nam bên hồ Tĩnh Tâm, theo đường vòng ra bãi đất phẳng giữa đồng cỏ phía Nam' },
    { x: 1180, z: -150, r: 45, nhanh: 2, ten: 'Bãi cỏ phía Đông', tho: 'Đồi xa nắng sớm, ngắm trời bao la', mo: 'Qua Đèo Đông bên hồ Tĩnh Tâm, theo đường vòng ra bãi đất phẳng giữa đồi cỏ phía Đông' },
    { x: -1080, z: 0, r: 45, nhanh: 3, ten: 'Bãi cỏ phía Tây', tho: 'Chiều tà đồi vắng, lặng nghe tiếng gió', mo: 'Theo đường vòng quanh vùng đất mở ra bãi đất phẳng giữa đồi cỏ phía Tây' },
  ];
  const BAI_XA = [ // đợt 3: bốn bãi xa cuối NHANH[4…7]
    ['Bắc', 'Đường xa thong thả, lòng an mỗi bước'], ['Nam', 'Trời rộng đất dài, thở chậm mà đi'],
    ['Đông', 'Đón nắng ban mai nơi đồi xa phía Đông'], ['Tây', 'Hoàng hôn xuống chậm, gió đưa mây về'],
  ];
  const THO_GOC = ['Mây trắng ngang đồi, gió sớm thênh thang', 'Nắng chiều trải vàng, đồng xa lặng lẽ', 'Cỏ mềm dưới bước, chim gọi bên đồi', 'Sương sớm đọng cỏ, núi xa mờ xanh'];
  for (let i = 0; i < 8; i++) { // đợt 3: tám bãi mới (cuối NHANH[4…11])
    const T = NHANH[4 + i], e = T.p[T.p.length - 1];
    if (i < 4) T.baiR = 70; // cuối đường hạ dần về mặt bãi (caoDuong)
    if (i < 4) BAI.push({ x: e[0], z: e[1], r: 70, nhanh: 4 + i, ten: 'Bãi xa phía ' + BAI_XA[i][0], tho: BAI_XA[i][1], mo: 'Theo đường vòng lớn rẽ nhánh phía ' + BAI_XA[i][0] + ', tới bãi đất phẳng gần dãy núi cuối trời' });
    else BAI.push({ x: e[0], z: e[1], r: 60, nhanh: 4 + i, ten: 'Bãi ' + GOC[i - 4][2], tho: THO_GOC[i - 4], mo: 'Theo đường chéo ở góc ' + GOC[i - 4][2].toLowerCase() + ' của đường vòng ra đường vòng lớn, bãi đất phẳng ngay bên ngoài' });
  }
  const BAI_GOC = BAI.slice();
  // ---------- đợt 3: tám khối núi (cộng vào hTho), ba hồ (đào trong hN) ----------
  const NUI_MO = [ // { x, z, r: bán kính chân, h: cao đỉnh, p: pha mép chân, ten }; chân núi cách đường, bãi, hồ ít nhất khoảng 60 m
    { x: 120, z: -1310, r: 300, h: 200, p: 0.4, ten: 'Núi phía Bắc' }, { x: -60, z: 1300, r: 300, h: 185, p: 1.9, ten: 'Núi phía Nam' },
    { x: 1660, z: -180, r: 280, h: 190, p: 3.1, ten: 'Núi phía Đông' }, { x: -1560, z: 30, r: 280, h: 180, p: 5.2, ten: 'Núi phía Tây' },
    { x: 1500, z: -2450, r: 420, h: 280, p: 2.6, ten: 'Núi Đông Bắc' }, { x: 2650, z: 1350, r: 380, h: 250, p: 0.9, ten: 'Núi Đông Nam' },
    { x: -1400, z: 2400, r: 420, h: 270, p: 4.4, ten: 'Núi Tây Nam' }, { x: -2600, z: -1500, r: 380, h: 240, p: 3.7, ten: 'Núi Tây Bắc' },
  ];
  const wNui = (N, th) => 1 + 0.12 * Math.sin(3 * th + N.p) + 0.07 * Math.sin(5 * th + 2 * N.p) + 0.04 * Math.sin(9 * th - N.p);
  const uNuiMo = (N, x, z) => Math.hypot(x - N.x, z - N.z) / (N.r * wNui(N, Math.atan2(z - N.z, x - N.x))); // < 1: trong chân núi
  function nuiMo(x, z) { // sườn lõm (chân thoải, đỉnh dốc), sống núi và khe
    let y = 0;
    for (let i = 0; i < NUI_MO.length; i++) {
      const N = NUI_MO[i], dx = x - N.x, dz = z - N.z, R = N.r * 1.24; if (dx > R || dx < -R || dz > R || dz < -R) continue;
      const u = uNuiMo(N, x, z); if (u >= 1) continue;
      const k = 1 - u, sg = 1 - Math.abs(2 * vn(x * 0.014 + N.p * 3, z * 0.014 - N.p * 2) - 1), kh = 1 - Math.abs(2 * vn(x * 0.045 - 2.6, z * 0.045 + 1.9) - 1);
      y += N.h * Math.pow(k, 1.55) * (0.78 + 0.34 * sg) + 16 * k * k * (kh - 0.5);
    }
    return y;
  }
  const HO_MO = [ // { x, z, rx, rz, p: pha mép bờ, ten, tho, mo }; mặt nước y = mucHo(L)
    { x: -700, z: -1200, rx: 240, rz: 170, p: 0.7, ten: 'Hồ phía Tây Bắc', tho: 'Mặt hồ lặng trong, soi bóng mây trời', mo: 'Từ góc tây bắc đường vòng theo lối nhỏ ra bờ hồ giữa đồng cỏ phía Bắc' },
    { x: 700, z: 1250, rx: 230, rz: 165, p: 2.1, ten: 'Hồ phía Đông Nam', tho: 'Gió lướt mặt nước, lòng cũng lắng yên', mo: 'Từ góc đông nam đường vòng theo lối nhỏ ra bờ hồ giữa đồng cỏ phía Nam' },
    { x: 2400, z: -1300, rx: 260, rz: 180, p: 4.0, ten: 'Hồ phía Đông Bắc', tho: 'Nước xanh chân núi, nghe sóng vỗ bờ', mo: 'Từ đường vòng lớn phía đông bắc theo lối nhỏ ra bờ hồ' },
  ];
  const wHo = (L, a) => 1 + 0.09 * Math.sin(3 * a + L.p) + 0.05 * Math.sin(5 * a + 2.1 * L.p);
  const lHoMo = (L, x, z) => { const ex = (x - L.x) / L.rx, ez = (z - L.z) / L.rz; return Math.hypot(ex, ez) / wHo(L, Math.atan2(ez, ex)); }; // < 1: dưới nước
  function mucHo(L) { // mặt nước thấp hơn chỗ thấp nhất của ba vòng quanh bờ (l = 1,3 / 1,7 / 2,1) 1 m: hồ nằm trong chỗ trũng, không thành bờ đê
    if (L.y === undefined) {
      let m = Infinity;
      for (const r of [1.3, 1.7, 2.1]) for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2, w = r * wHo(L, a); m = Math.min(m, hTho(L.x + L.rx * w * Math.cos(a), L.z + L.rz * w * Math.sin(a), 1)); }
      L.y = m - 1;
    }
    return L.y;
  }
  function hoMo(x, z, y) { // lòng hồ sâu tới 6 m, bờ thoải ra tới l = 1,6; đất quanh bờ không thấp hơn mặt nước
    for (let i = 0; i < HO_MO.length; i++) {
      const L = HO_MO[i]; if (Math.abs(x - L.x) > L.rx * 1.85 || Math.abs(z - L.z) > L.rz * 1.85) continue;
      const l = lHoMo(L, x, z); if (l >= 1.6) continue;
      const lv = mucHo(L), yo = Math.max(lv + 0.3, lv + 0.35 + (y - lv - 0.35) * sst(1.0, 1.6, l)), yi = lv - 0.55 - 5.5 * sst(0.95, 0.35, l);
      y = l <= 0.92 ? yi : l >= 1.06 ? yo : yi + (yo - yi) * sst(0.92, 1.06, l);
    }
    return y;
  }
  const LOI_HO = HO_MO.map((L, i) => { // lối nhỏ từ đường vòng (hồ Đông Bắc: đường vòng lớn) ra bờ hồ, dừng ở l = 1,1 (cách mép nước khoảng 20 m)
    const R = i === 2 ? VONG_LON : VONG_NGOAI, g = gan(R, L.x, L.z, {}), a = [g.qx, g.qz], k = 1.1 / lHoMo(L, a[0], a[1]), e = [L.x + (a[0] - L.x) * k, L.z + (a[1] - L.z) * k];
    const T = muot([a, giua(a, e, 0.5, 18), e], 18); T.loai = 'noi'; T.dau = R; T.ho = L; L.loi = T; return T;
  });
  // chỉ mục đoạn đường theo ô 60 m: mỗi đoạn ghi vào mọi ô mà hộp bao (nới 70 m) của nó chạm tới → điểm cách đoạn < 70 m thì thấy đoạn ấy trong ô của mình
  const OD = 60, ODN = 70, DOAN = new Map(), kD = (i, j) => i * 4099 + j;
  function ghiDoan(T, loai, nhom) {
    T.loai = T.loai || loai; // đợt 3: đường mới đặt sẵn loai 'noi'
    for (let i = 0; i + 1 < T.p.length; i++) {
      const a = T.p[i], b = T.p[i + 1], s = { ax: a[0], az: a[1], bx: b[0], bz: b[1], T, i, nhom };
      for (let ii = Math.floor((Math.min(a[0], b[0]) - ODN) / OD); ii <= Math.floor((Math.max(a[0], b[0]) + ODN) / OD); ii++)
        for (let jj = Math.floor((Math.min(a[1], b[1]) - ODN) / OD); jj <= Math.floor((Math.max(a[1], b[1]) + ODN) / OD); jj++) { const k = kD(ii, jj); let r = DOAN.get(k); if (!r) DOAN.set(k, (r = [])); r.push(s); }
    }
  }
  ghiDoan(VONG_NGOAI, 'vong', 0); ghiDoan(VONG_LON, 'vong', 0); for (const T of NHANH) ghiDoan(T, 'nhanh', 0); for (const T of CHEO) ghiDoan(T, 'noi', 0); for (const T of LOI_HO) ghiDoan(T, 'noi', 0); for (const T of DEO) ghiDoan(T, 'deo', 1);
  const oY = {};
  function yDuongTai(T, x, z) { // độ cao tim đường tại điểm gần (x, z) nhất
    const g = gan(T, x, z, oY), Y = caoDuong(T); let i = 0; while (i < T.p.length - 2 && T.L[i + 1] < g.s) i++;
    const l = T.L[i + 1] - T.L[i] || 1, t = Math.min(1, Math.max(0, (g.s - T.L[i]) / l)); return Y[i] + (Y[i + 1] - Y[i]) * t;
  }
  function caoDuong(T) { // độ cao tim đường ở từng điểm (tính một lần)
    if (T.Y) return T.Y;
    const P = T.p, n = P.length, Y = new Float32Array(n);
    if (T.loai === 'deo') { // đáy đèo: dốc đều theo chiều dài, từ mặt đất ven hồ (chưa xẻ) tới mặt đường vòng
      const y0 = thoDong(P[0][0], P[0][1], false), e = P[n - 1], y1 = yDuongTai(VONG_NGOAI, e[0], e[1]);
      for (let i = 0; i < n; i++) Y[i] = y0 + ((y1 - y0) * T.L[i]) / T.dai;
    } else if (T.loai === 'noi') { // đợt 3: đường nối dài (điểm dày khoảng 22 m): trung bình trượt ± 3 điểm, rồi ghim hai đầu vào đường nó nối (hoặc gần mặt hồ)
      const raw = P.map((p) => hTho(p[0], p[1], 0.25)), Sm = new Float32Array(n);
      for (let i = 0; i < n; i++) { let s = 0, c = 0; for (let k = -4; k <= 4; k++) { const j = i + k; if (j >= 0 && j < n) { s += raw[j]; c++; } } Sm[i] = s / c; }
      const y0 = T.dau ? yDuongTai(T.dau, P[0][0], P[0][1]) : Sm[0], y1 = T.cuoi ? yDuongTai(T.cuoi, P[n - 1][0], P[n - 1][1]) : T.ho ? mucHo(T.ho) + 0.6 : Sm[n - 1];
      for (let i = 0; i < n; i++) { const t = T.L[i] / T.dai; Y[i] = Sm[i] + (y0 - Sm[0]) * (1 - t) + (y1 - Sm[n - 1]) * t; }
      if (T.ngan) Y.fill(y0); // nhánh ngắn ra bãi góc: bãi phẳng bằng đường vòng lớn
      else if (T.baiR) for (let i = 0; i < n; i++) Y[i] = y1 + (Y[i] - y1) * sst(T.baiR, T.baiR + 90, T.dai - T.L[i]); // trong bãi phẳng, 90 m trước bãi hạ dần
    } else {
      const raw = P.map((p) => hTho(p[0], p[1], 0.25));
      if (T.loai === 'vong') { const m = n - 1, K = T.muotK || 2; for (let i = 0; i < m; i++) { let s = 0; for (let k = -K; k <= K; k++) s += raw[(i + k + m) % m]; Y[i] = s / (2 * K + 1); } Y[m] = Y[0]; } // trung bình ± 60 m (đường vòng lớn ± 150 m)
      else { Y[0] = yDuongTai(VONG_NGOAI, P[0][0], P[0][1]); for (let i = 1; i < n - 1; i++) Y[i] = (raw[i - 1] + raw[i] + raw[i + 1]) / 3; Y[n - 1] = raw[n - 1]; }
    }
    return (T.Y = Y);
  }
  function caoBai(b) { // độ cao mặt bãi
    if (Number.isFinite(b.y)) return b.y;
    if (b._y === undefined) { const T = b.nhanh !== undefined ? NHANH[b.nhanh] : null; b._y = T ? caoDuong(T)[T.p.length - 1] : hTho(b.x, b.z, 1); }
    return b._y;
  }
  const qD = { dR: 1e9, yR: 0, TR: null, dP: 1e9, yP: 0, TP: null };
  function hoiDuong(x, z) { // khoảng cách tới đường vòng / nhánh (dR, yR: độ cao mặt đường ở điểm gần nhất) và tới tim đèo (dP, yP: đáy đèo); chỉ đúng khi < 70 m
    qD.dR = 1e9; qD.dP = 1e9; qD.TR = null; qD.TP = null;
    const a = DOAN.get(kD(Math.floor(x / OD), Math.floor(z / OD))); if (!a) return qD;
    let iR = 0, tR = 0, iP = 0, tP = 0;
    for (let k = 0; k < a.length; k++) {
      const s = a[k], dx = s.bx - s.ax, dz = s.bz - s.az, l2 = dx * dx + dz * dz; let t = l2 > 0 ? ((x - s.ax) * dx + (z - s.az) * dz) / l2 : 0; t = t < 0 ? 0 : t > 1 ? 1 : t;
      const ex = x - s.ax - dx * t, ez = z - s.az - dz * t, d = Math.sqrt(ex * ex + ez * ez);
      if (s.nhom === 0) { if (d < qD.dR) { qD.dR = d; qD.TR = s.T; iR = s.i; tR = t; } } else if (d < qD.dP) { qD.dP = d; qD.TP = s.T; iP = s.i; tP = t; }
    }
    if (qD.TR) { const Y = caoDuong(qD.TR); qD.yR = Y[iR] + (Y[iR + 1] - Y[iR]) * tR; }
    if (qD.TP) { const Y = caoDuong(qD.TP); qD.yP = Y[iP] + (Y[iP + 1] - Y[iP]) * tP; }
    return qD;
  }
  function catDeo(x, z, y) { // lòng đèo: đất trong 9 m quanh tim đèo hạ về đáy đèo, sườn đèo thoải dần tới 55 m (chỉ hạ, không đắp)
    const q = hoiDuong(x, z); return q.dP < 55 && y > q.yP ? q.yP + (y - q.yP) * sst(9, vachDeo(x, z), q.dP) : y;
  }
  const vachDeo = (x, z) => 38 + 17 * vn(x * 0.03 + 7.1, z * 0.03 - 3.3); // bề rộng sườn đèo đổi dần dọc đèo (vách không thẳng tắp)
  const trongDeo = (x, z, w) => hoiDuong(x, z).dP <= w;
  const moRong = (x, z) => (dBand(x, z) >= VAO && dOut(x, z) >= MEP) || trongDeo(x, z, DEO_W);
  function hTho(x, z, kDoi) { // đất mở trước khi xẻ đèo, làm đường, san bãi: đồng cỏ, đồi (kDoi: hệ số đồi, nhỏ gần đường), vành núi giáp dải cũ, dãy núi ngoài cùng
    const n1 = fbm(x * 0.0031 + 1.7, z * 0.0031 - 4.2), n2 = fbm(x * 0.011 - 6.3, z * 0.011 + 2.8);
    let y = 1.5 + 10 * (n1 - 0.5) + 3.6 * (n2 - 0.5) + 0.8 * (vn(x * 0.045 + 3.1, z * 0.045 - 7.7) - 0.5);
    const dh = sst(0.5, 0.82, fbm(x * 0.0048 - 9.1, z * 0.0048 + 5.5)); y += 46 * kDoi * dh * dh * (0.65 + 0.7 * n2); // đồi: bình phương nên chân thoải, đỉnh tròn
    const d = dBand(x, z), e = dOut(x, z);
    if (d > 700) { const m1 = fbm(x * 0.00062 + 4.4, z * 0.00062 - 1.3), m2 = fbm(x * 0.0017 - 7.7, z * 0.0017 + 3.1); y += sst(700, 1300, d) * (120 * (m1 - 0.5) + 34 * (m2 - 0.5)); } // đợt 3: đất gợn sóng lớn
    y += nuiMo(x, z); // đợt 3: tám khối núi
    if (d < 150 || e < 200) {
      const kh = 1 - Math.abs(2 * vn(x * 0.031 - 2.6, z * 0.031 + 1.9) - 1), nh = vn(x * 0.08 - 1.2, z * 0.08 + 3.3) - 0.5; // sống phụ / khe (nhiễu gấp), gồ nhỏ
      if (d < 150) { const sg = 1 - Math.abs(2 * vn(x * 0.012 + 4.4, z * 0.012 - 8.1) - 1); y += (70 * (0.7 + 0.6 * n1) + 30 * (sg - 0.5) + 18 * (kh - 0.5) + 6 * nh) * sst(0, 50, d) * (1 - sst(80, 150, d)); }
      if (e < 200) { const sg = 1 - Math.abs(2 * vn(x * 0.009 - 2.2, z * 0.009 + 6.6) - 1); y += (120 + 60 * n2 + 40 * (sg - 0.5) + 28 * (kh - 0.5) + 8 * nh) * sst(200, 30, e); }
    }
    return y;
  }
  function hBien(x, z) { // độ cao đất cũ ở điểm gần nhất trên mép dải
    const qx = Math.min(BAND.x1, Math.max(BAND.x0, x)), qz = Math.min(BAND.z1, Math.max(BAND.z0, z));
    return qx >= 345 ? hDong(qx, qz) : qx <= -285 ? hTay(qx, qz) : nenNoi(qx, qz);
  }
  function hN(x, z) { // độ cao cuối của vùng đất mở (điểm ngoài dải đất cũ)
    const q = hoiDuong(x, z), dR = q.dR, yR = q.yR, dP = q.dP, yP = q.yP; // chép ra: hBien gọi lại hoiDuong
    let y = hTho(x, z, 0.25 + 0.75 * sst(10, 70, dR));
    if (dP < 55 && y > yP) y = yP + (y - yP) * sst(9, vachDeo(x, z), dP); // đèo
    if (dR < 22) y = yR + (y - yR) * sst(3.5, 22, dR);                     // mặt đường vòng / nhánh, lề thoải 18 m
    for (let i = 0; i < BAI.length; i++) { const b = BAI[i], d = Math.hypot(x - b.x, z - b.z); if (d < b.r + 24) { const yb = caoBai(b); y = yb + (y - yb) * sst(b.r, b.r + 24, d); } }
    y = hoMo(x, z, y); // đợt 3: ba hồ
    const d = dBand(x, z);
    if (d < 60) { const e = hBien(x, z); y = e + (y - e) * sst(0, 60, d); } // giáp dải đất cũ: liền với đất bên kia mép
    return y;
  }
  const cua = (x, z) => trongDong(x, z) || trong(H, x, z) || (x > 82.8 && x < 160 && Math.abs(z + 3.4) < 6) || vungLoiTay(x, z, 6) || ngoai(x, z);
  return {
    A, B, H, R1, R2, HW, loiDong, loiTay, CAU, NAIHA, MN, HO, NUI, CHAO, DUNG, HDN, DAO, HEM, LOI_CHAO, SONG,
    sst, vn, fbm, tuyen, gan, diemTai, trong, trongDong, dCanhDong, lHo, uNui, uChao, lHdn, uDao, thoTay, hDong, hTay, nenNoi, sangTay, dayTai, cauY, cua,
    BAND, OUT, VAO, MEP, DEO_W, VONG_HO, VONG_NGOAI, DEO, NHANH, BAI, BAI_GOC, ngoai, dBand, dOut, rungMat, hoiDuong, trongDeo, moRong, caoBai, hN, // vùng đất mở (đợt 2)
    VONG_LON, CHEO, LOI_HO, NUI_MO, HO_MO, lHoMo, uNuiMo, mucHo, // đợt 3
    datGoc(g) { goc = g; NEN.fill(NaN); },
    phang,
    cam(x, z, r = 0) { // 13-scenery.js: không đặt cảnh vật ở đây
      if (ngoai(x, z)) return true; // vùng đất mở (đợt 2)
      if (x > 80 && x < 162 && Math.abs(z + 3.4) < 9 + r) return true;
      if (vungLoiTay(x, z, 9 + r)) return true;
      return trong(A, x, z, r + 3) || trong(B, x, z, r + 3) || trong(H, x, z, r + 3);
    },
    ten(x, z) { // 26-ban-do.js: tên nơi đang đứng
      if (x > 82.8 && x < 157 && Math.abs(z + 3.4) < 9) return 'Đường bờ ruộng ra Rừng Thiền Lâm';
      if (ngoai(x, z) || (x > 345 && !trong(R2, x, z) && trongDeo(x, z, 14))) { // vùng đất mở (đợt 2), lòng đèo ngoài phần đi được của miền đông
        const q = hoiDuong(x, z); if (q.dP < 14) return q.TP.ten;
        for (const b of BAI) if (b.ten && Math.hypot(x - b.x, z - b.z) < b.r + 6) return b.ten;
        for (const L of HO_MO) if (Math.abs(x - L.x) < L.rx * 1.6 && Math.abs(z - L.z) < L.rz * 1.6 && lHoMo(L, x, z) < 1.3) return L.ten; // đợt 3: hồ, núi, vùng xa
        for (const N of NUI_MO) if (Math.abs(x - N.x) < N.r * 1.3 && Math.abs(z - N.z) < N.r * 1.3 && uNuiMo(N, x, z) < 0.72) return N.ten;
        const xa = dBand(x, z) > 1300;
        return z < BAND.z0 ? (xa ? 'Đồng xa phía Bắc' : 'Đồng cỏ phía Bắc') : z > BAND.z1 ? (xa ? 'Đồng xa phía Nam' : 'Đồng cỏ phía Nam') : x > BAND.x1 ? (xa ? 'Đồi xa phía Đông' : 'Đồi cỏ phía Đông') : xa ? 'Đồi xa phía Tây' : 'Đồi cỏ phía Tây';
      }
      if (trongDong(x, z)) { if (lHo(x, z) < 1.55) return 'Hồ Tĩnh Tâm'; const u = uNui(x, z); if (u < 0.16) return 'Đỉnh Linh Thứu'; if (u < 0.8) return 'Núi Linh Thứu'; return 'Rừng Thiền Lâm'; }
      if (vungLoiTay(x, z, 10)) return Math.hypot(x + 222, z + 29) < 13 ? 'Cầu đá qua sông' : 'Đường xuống Cõi U Minh';
      if (trong(H, x, z)) {
        if (uDao(x, z) < 1.4) return 'Đài Địa Tạng';
        if (cauY(NAIHA, x, z, 0, 0) !== null) return 'Cầu Nại Hà';
        if (x > -362 && gan(HEM, x, z, o3).d < 10) return 'Hẻm núi lửa';
        return 'Cõi U Minh';
      }
      return null;
    },
  };
})();
// 05-world.js: G.terrainY = mienRongY(hàm gốc). Mặt cỏ chung phẳng dần quanh hai đường; điểm lưới nằm hẳn trong miền đông chìm xuống −30 (đất riêng phủ lên)
function mienRongY(g) {
  MIEN_RONG.datGoc(g);
  const M = MIEN_RONG;
  return (x, z) => {
    let y = M.phang(x, z, g(x, z));
    if (x > 155.5 && M.trongDong(x, z)) {
      const inA = x < 344.5 && z > -24.5 && z < 44.5, inB = x > 345.5 || (x >= 344.5 && z > -24.5 && z < 44.5);
      if (inA || inB) y = Math.min(y, -30);
    }
    return y;
  };
}
// 05-world.js: núi xa có tâm trong miền (hoặc chân lấn nhiều vào miền) thì bỏ, vành núi của miền thay chỗ
function mienRongBoNon(cx, cz, foot) { // chân nón lấn vào hai đường đi (hoặc sát đường) thì cũng bỏ: nón thấp đa giác chỉ để nhìn từ xa
  const M = MIEN_RONG, f = foot || 0, m = f * 0.5;
  if (M.ngoai(cx, cz)) return true; // đợt 2: tâm ngoài dải đất cũ (vùng đất mở có vành núi riêng)
  if (M.trong(M.B, cx, cz, m) || M.trong(M.H, cx, cz, m) || M.trong(M.A, cx, cz, m)) return true;
  for (const T of M.DEO) if (M.gan(T, cx, cz, {}).d < f + 25) return true; // chân nón lấn lòng đèo
  return Math.hypot(Math.max(0, 80 - cx, cx - 157), cz + 3.4) < f + 25 || M.gan(M.loiTay, cx, cz, {}).d < f + 25;
}

function buildMienRong(G) {
  const { THREE, util: U, scene } = G, W = G.world || (G.world = {}), col = G.collide, KB = G.build, M = MIEN_RONG;
  if (!THREE || !U || !col || !G.heightAt || !G.onUpdate) return;
  const PI = Math.PI, TAU = PI * 2, sst = M.sst;
  const safe = (ten, f) => { try { return f(); } catch (e) { console.warn('[miền rộng] ' + ten + ':', e); return null; } };
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const NHE = !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);
  const TIET_KIEM = !!(navigator.connection && navigator.connection.saveData);
  const S = (W.mienRong = { state: 'building', nhe: NHE, cay: 0, hoa: 0, den: 0, nut: 0, da: 0, tep: {}, error: null, show: null });
  S.M = M; // kiểm thử: hình dạng các miền, tên nơi (MIEN_RONG không ra ngoài tệp dựng)
  const giu = new THREE.Group(); giu.name = 'mienRong'; scene.add(giu);
  const uT = { value: 0 };
  const rnd = U.rng(20261211);
  const C3 = (hex) => new THREE.Color(hex);

  // =====================================================================
  //  VẬT CẢN RIÊNG: lưới ô 8 m (cây, đá, đèn, bia, bệ tượng)
  // =====================================================================
  const LUOI = new Map(), O8 = 8, kL = (i, j) => i * 100003 + j;
  function vatCan(x, z, r) { const k = kL(Math.floor(x / O8), Math.floor(z / O8)); let a = LUOI.get(k); if (!a) LUOI.set(k, (a = [])); a.push({ x, z, r }); }
  function luoiDay(p, r) {
    const i0 = Math.floor((p.x - 3) / O8), i1 = Math.floor((p.x + 3) / O8), j0 = Math.floor((p.z - 3) / O8), j1 = Math.floor((p.z + 3) / O8);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const a = LUOI.get(kL(i, j)); if (!a) continue;
      for (const c of a) { const dx = p.x - c.x, dz = p.z - c.z, m = c.r + r, d2 = dx * dx + dz * dz; if (d2 < m * m) { const d = Math.sqrt(d2) || 1e-4; p.x = c.x + (dx / d) * m; p.z = c.z + (dz / d) * m; } }
    }
  }
  function luoiCham(x, z, r) {
    const i0 = Math.floor((x - 3) / O8), i1 = Math.floor((x + 3) / O8), j0 = Math.floor((z - 3) / O8), j1 = Math.floor((z + 3) / O8);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const a = LUOI.get(kL(i, j)); if (!a) continue;
      for (const c of a) { const dx = x - c.x, dz = z - c.z, m = c.r + r; if (dx * dx + dz * dz < m * m) return true; }
    }
    return false;
  }

  // =====================================================================
  //  VÙNG ĐƯỢC ĐI: hành lang, R1, R2, lòng chảo, hẻm; chắn: hồ, dung nham, sông lửa
  // =====================================================================
  const oA = {}, oB = {};
  function choPhep(x, z) {
    if (M.ngoai(x, z)) return M.moRong(x, z); // vùng đất mở (đợt 2): đồng cỏ giữa vành núi và dãy núi ngoài cùng, lòng đèo
    if (x > 78 && x < 159.2 && Math.abs(z + 3.4) <= M.HW) return true;
    if (M.trong(M.R1, x, z) || M.trong(M.R2, x, z)) return true;
    if (x < -66 && x > -292 && z > -42 && z < 2 && M.gan(M.loiTay, x, z, oA).d <= M.HW) return true;
    if (x < -280) { if (M.uChao(x, z) <= M.CHAO.r) return true; if (M.gan(M.HEM, x, z, oA).d <= 6) return true; }
    if (x > 345 && M.trongDeo(x, z, M.DEO_W)) return true; // lòng đèo xẻ qua vành núi miền đông
    return false;
  }
  function trenCau(C, p, giuLai) { // trong dải cầu (nới 1,5 m hai bên): kẹp vào mặt cầu
    const dx = C.x1 - C.x0, dz = C.z1 - C.z0, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L;
    const t = (p.x - C.x0) * ux + (p.z - C.z0) * uz, e = -(p.x - C.x0) * uz + (p.z - C.z0) * ux;
    if (t < -1 || t > L + 1 || Math.abs(e) > C.rong / 2 + 1.5) return false;
    if (giuLai) { const m = C.rong / 2 - 0.3, e2 = Math.max(-m, Math.min(m, e)); p.x = C.x0 + ux * t - uz * e2; p.z = C.z0 + uz * t + ux * e2; }
    return true;
  }
  function chieuVao(p) { // điểm được đi gần nhất
    let bx = p.x, bz = p.z, bd = Infinity;
    const thu = (x, z) => { const d = (x - p.x) * (x - p.x) + (z - p.z) * (z - p.z); if (d < bd) { bd = d; bx = x; bz = z; } };
    const kep = (v, a, b) => Math.max(a, Math.min(b, v));
    if (p.x > 70 && p.x < 170) thu(kep(p.x, 80, 159), -3.4 + kep(p.z + 3.4, -M.HW + 0.05, M.HW - 0.05));
    if (p.x > 150) { thu(kep(p.x, M.R1.x0 + 0.05, M.R1.x1 - 0.05), kep(p.z, M.R1.z0 + 0.05, M.R1.z1 - 0.05)); thu(kep(p.x, M.R2.x0 + 0.05, M.R2.x1 - 0.05), kep(p.z, M.R2.z0 + 0.05, M.R2.z1 - 0.05)); }
    const vaoTuyen = (T, w) => { const g = M.gan(T, p.x, p.z, oA); const k = g.d > 1e-6 ? Math.min(1, w / g.d) : 1; thu(g.qx + (p.x - g.qx) * k, g.qz + (p.z - g.qz) * k); };
    if (p.x < -60 && p.x > -300) vaoTuyen(M.loiTay, M.HW - 0.05);
    if (p.x < -270) {
      const u = M.uChao(p.x, p.z); if (u > 1e-6) { const k = Math.min(1, (M.CHAO.r - 0.1) / u); thu(M.CHAO.x + (p.x - M.CHAO.x) * k, M.CHAO.z + (p.z - M.CHAO.z) * k); }
      vaoTuyen(M.HEM, 5.95);
    }
    if (p.x > 345 || M.ngoai(p.x, p.z)) for (const T of M.DEO) vaoTuyen(T, M.DEO_W - 0.05);
    if (M.ngoai(p.x, p.z)) { // vùng đất mở: ra khỏi vành núi giáp dải đất cũ, lùi khỏi dãy núi ngoài cùng
      const BD = M.BAND, O = M.OUT, qx = kep(p.x, BD.x0, BD.x1), qz = kep(p.z, BD.z0, BD.z1), dx = p.x - qx, dz = p.z - qz, d = Math.hypot(dx, dz);
      if (d > 1e-6) { const k = Math.max(1, (M.VAO + 0.05) / d); thu(kep(qx + dx * k, O.x0 + M.MEP + 0.05, O.x1 - M.MEP - 0.05), kep(qz + dz * k, O.z0 + M.MEP + 0.05, O.z1 - M.MEP - 0.05)); }
    }
    if (bd < Infinity) { p.x = bx; p.z = bz; }
  }
  function chan(p) { // hồ nước, hồ dung nham (trừ cầu và đảo), sông lửa
    if (p.x > 340) { const L = M.lHo(p.x, p.z); if (L < 1.08) { const k = 1.08 / Math.max(L, 1e-4); p.x = M.HO.x + (p.x - M.HO.x) * k; p.z = M.HO.z + (p.z - M.HO.z) * k; } }
    if (p.x < -370 && p.x > -530) {
      const L = M.lHdn(p.x, p.z);
      if (L < 1.14) {
        if (trenCau(M.NAIHA, p, true)) { /* trên cầu */ }
        else if (M.uDao(p.x, p.z) < 1.3) { const u = M.uDao(p.x, p.z); if (u > 0.9) { const k = 0.9 / u; p.x = M.DAO.x + (p.x - M.DAO.x) * k; p.z = M.DAO.z + (p.z - M.DAO.z) * k; } }
        else { const k = 1.14 / Math.max(L, 1e-4); p.x = M.HDN.x + (p.x - M.HDN.x) * k; p.z = M.HDN.z + (p.z - M.HDN.z) * k; }
      }
      for (const T of M.SONG) { const g = M.gan(T, p.x, p.z, oB); if (g.d < 5.2) { const k = 5.2 / Math.max(g.d, 1e-4); p.x = g.qx + (p.x - g.qx) * k; p.z = g.qz + (p.z - g.qz) * k; } }
    }
    if (M.ngoai(p.x, p.z)) for (const L of M.HO_MO) { // đợt 3: ba hồ (đẩy ra theo tia từ tâm, trong hệ toạ độ elip nên đúng mép)
      if (Math.abs(p.x - L.x) > L.rx * 1.3 || Math.abs(p.z - L.z) > L.rz * 1.3) continue;
      const l = M.lHoMo(L, p.x, p.z); if (l < 1.04) { const k = 1.04 / Math.max(l, 1e-4); p.x = L.x + (p.x - L.x) * k; p.z = L.z + (p.z - L.z) * k; }
    }
  }
  function chanCham(x, z) {
    if (x > 340 && M.lHo(x, z) < 1.08) return true;
    if (x < -370 && x > -530) {
      if (M.lHdn(x, z) < 1.14) { const p = { x, z }; if (!trenCau(M.NAIHA, p, false) && M.uDao(x, z) >= 0.95) return true; }
      for (const T of M.SONG) if (M.gan(T, x, z, oB).d < 5.2) return true;
    }
    if (M.ngoai(x, z)) for (const L of M.HO_MO) if (Math.abs(x - L.x) < L.rx * 1.3 && Math.abs(z - L.z) < L.rz * 1.3 && M.lHoMo(L, x, z) < 1.04) return true; // đợt 3
    return false;
  }
  const diDuoc = (x, z, r) => choPhep(x, z) && !chanCham(x, z) && !luoiCham(x, z, r);

  // =====================================================================
  //  ĐẤT: lưới độ cao + lưới vẽ (khối 50 m để máy tự bỏ khối ngoài khung nhìn)
  // =====================================================================
  const OL = NHE ? 5 : 2.5;
  const LUOI_DAT = [];
  const BM = G.beMat && G.beMat.uni;
  const xam = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); xam.needsUpdate = true;
  const U_CO = BM && BM.bmCo ? BM.bmCo : { value: xam }, U_DA = BM && BM.bmDa ? BM.bmDa : { value: xam }, U_ON = BM && BM.bmOn ? BM.bmOn : { value: 0 };
  function matDat(ten, o) { // Lambert tô màu đỉnh + vân cỏ / đá (ảnh của 19-be-mat.js, theo toạ độ thế giới); o.sang: đất hắt ánh dung nham; o.da: tỉ lệ vân đá tối thiểu
    const m = new THREE.MeshLambertMaterial({ vertexColors: true });
    m.name = ten;
    if (o.lech) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; }
    m.onBeforeCompile = (sh) => {
      sh.uniforms.bmCo = U_CO; sh.uniforms.bmDa = U_DA; sh.uniforms.bmOn = U_ON; sh.uniforms.uMrT = uT;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nvarying vec3 vMrP;\nvarying vec3 vMrN;' + (o.sang ? '\nattribute float aSang;\nvarying float vMrS;' : ''))
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n\tvMrP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz; vMrN = normal;' + (o.sang ? ' vMrS = aSang;' : ''));
      let fs = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform sampler2D bmCo, bmDa;\nuniform float bmOn, uMrT;\nvarying vec3 vMrP;\nvarying vec3 vMrN;' + (o.sang ? '\nvarying float vMrS;' : ''))
        .replace('#include <color_fragment>', [
          '#include <color_fragment>',
          '\t{',
          '\t\tvec3 nW = normalize( vMrN );',
          '\t\tfloat st = max( 1.0 - smoothstep( 0.68, 0.9, nW.y ), ' + (o.da || 0).toFixed(2) + ' );',
          '\t\tfloat tC = texture2D( bmCo, vMrP.xz * 0.55 ).r;',
          '\t\tvec2 uvS = abs( nW.x ) > abs( nW.z ) ? vMrP.zy : vMrP.xy;',
          '\t\tfloat tS = mix( texture2D( bmDa, vMrP.xz * 0.45 ).r, texture2D( bmDa, uvS * 0.45 ).r, 1.0 - smoothstep( 0.68, 0.9, nW.y ) );',
          '\t\tfloat k = mix( 1.0 + ( tC - 0.5 ) * 0.85, 1.0 + ( tS - 0.5 ) * 0.75, st );',
          '\t\tdiffuseColor.rgb *= mix( 1.0, k, bmOn );',
          '\t}',
        ].join('\n'));
      if (o.sang) fs = fs.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance += vMrS * vMrS * vec3( 1.0, 0.28, 0.05 ) * ( 0.8 + 0.2 * sin( uMrT * 1.4 + vMrP.x * 0.23 + vMrP.z * 0.19 ) );');
      sh.fragmentShader = fs;
    };
    m.customProgramCacheKey = () => 'mien-rong-dat|' + (o.sang ? 1 : 0) + '|' + (o.da || 0) + '|' + (o.lech ? 1 : 0);
    return m;
  }
  const matDong = matDat('mienRong:dat-dong', {}), matTay = matDat('mienRong:dat-tay', { sang: true, da: 0.75 });
  const _c = new THREE.Color();
  const MAU = {
    co: C3(0x5d7b35), co2: C3(0x6f8b3d), rung: C3(0x3a5428), cat: C3(0x9a8b64), bun: C3(0x5d5848), da: C3(0x6e6a60), da2: C3(0x858077), reu: C3(0x56603a),
    bazan: C3(0x2a2624), bazan2: C3(0x37312d), tro: C3(0x4b4643), do: C3(0x5c2a17), day: C3(0x1c1412),
  };
  const NEN_A = C3(0x5f8a3a), NEN_B = C3(0x7d9a45), NEN_DK = C3(0x4a7034), _n = new THREE.Color(); // màu mặt cỏ chung (05-world.js)
  const mauNen = (x, z) => _n.copy(NEN_A).lerp(NEN_B, Math.sin(x * 0.21) * Math.cos(z * 0.17) * 0.5 + 0.5).lerp(NEN_DK, sst(80, 200, Math.hypot(x, z - 18)) * 0.6);
  function mauDong(x, z, y, ny, out, o) {
    const n = M.vn(x * 0.05 + 11, z * 0.05 - 5), d = M.fbm(x * 0.011 + 5, z * 0.011 - 7), L = M.lHo(x, z);
    _c.copy(MAU.co).lerp(MAU.co2, n).lerp(MAU.rung, sst(0.36, 0.6, d) * 0.85);
    if (L < 1.3) _c.lerp(MAU.cat, 1 - sst(1.06, 1.28, L));
    if (y < M.MN - 0.05 && L < 1.3) _c.copy(MAU.bun);
    _c.lerp(MAU.rung, sst(10, 34, y) * 0.75);                                   // sườn núi: rừng rậm, tối hơn bãi cỏ
    if (y > 40) _c.lerp(MAU.da, sst(0.6, 0.78, M.vn(x * 0.03 + 2.1, z * 0.03 - 1.4)) * sst(40, 72, y) * 0.45); // từng mảng đá lộ trên vành núi
    const st = 1 - sst(0.22, 0.42, ny), hi = Math.max(sst(98, 122, y), (1 - sst(0.1, 0.2, M.uNui(x, z))) * 0.85); // vách rất dốc, đỉnh vành núi, đỉnh Linh Thứu: đá
    _c.lerp(MAU.da, Math.max(st * 0.85, hi * 0.8)); if (hi > 0) _c.lerp(MAU.da2, hi * n * 0.5);
    if (st > 0.2 && y < 80) _c.lerp(MAU.reu, 0.3 * n);
    _c.multiplyScalar(0.92 + 0.16 * M.vn(x * 0.21 - 3, z * 0.21 + 8));
    const w = sst(0, 30, M.dCanhDong(x, z)); if (w < 1) _c.lerp(mauNen(x, z), 1 - w); // giáp mặt cỏ chung: hoà về màu cỏ của 05-world.js
    out[o] = _c.r; out[o + 1] = _c.g; out[o + 2] = _c.b;
  }
  function mauTay(x, z, y, ny, out, o, s) {
    const n = M.vn(x * 0.06 + 3, z * 0.06 - 9), n2 = M.vn(x * 0.19, z * 0.19);
    _c.copy(MAU.bazan).lerp(MAU.bazan2, n).lerp(MAU.tro, sst(0.62, 0.8, n2) * (1 - s));
    if (y < M.DUNG + 0.2) _c.copy(MAU.day);
    _c.lerp(MAU.do, s * 0.8);
    _c.multiplyScalar(0.9 + 0.2 * n2);
    const w = sst(0, 30, -285 - x); if (w < 1) _c.lerp(mauNen(x, z), 1 - w);
    out[o] = _c.r; out[o + 1] = _c.g; out[o + 2] = _c.b;
  }
  function dungDat(D, hF, mat, mauF, sangF, ten) {
    const c = OL, nx = Math.round((D.x1 - D.x0) / c), nz = Math.round((D.z1 - D.z0) / c), W1 = nx + 1, Hs = new Float32Array(W1 * (nz + 1));
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) Hs[j * W1 + i] = hF(D.x0 + i * c, D.z0 + j * c);
    const hAt = (i, j) => (i >= 0 && i <= nx && j >= 0 && j <= nz ? Hs[j * W1 + i] : hF(D.x0 + i * c, D.z0 + j * c));
    const K = Math.round(50 / c);
    for (let cj = 0; cj < nz; cj += K) for (let ci = 0; ci < nx; ci += K) {
      const ni = Math.min(K, nx - ci), nj = Math.min(K, nz - cj), vw = ni + 1, vc = vw * (nj + 1);
      const pos = new Float32Array(vc * 3), nor = new Float32Array(vc * 3), mau = new Float32Array(vc * 3), sang = sangF ? new Float32Array(vc) : null;
      for (let b = 0; b <= nj; b++) for (let a = 0; a <= ni; a++) {
        const i = ci + a, j = cj + b, v = b * vw + a, x = D.x0 + i * c, z = D.z0 + j * c, y = Hs[j * W1 + i];
        const gx = (hAt(i + 1, j) - hAt(i - 1, j)) / (2 * c), gz = (hAt(i, j + 1) - hAt(i, j - 1)) / (2 * c), l = Math.hypot(gx, 1, gz);
        pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = z;
        nor[v * 3] = -gx / l; nor[v * 3 + 1] = 1 / l; nor[v * 3 + 2] = -gz / l;
        const s = sangF ? sangF(x, z) : 0; if (sang) sang[v] = s;
        mauF(x, z, y, 1 / l, mau, v * 3, s);
      }
      const idx = new Uint16Array(ni * nj * 6); let k = 0;
      for (let b = 0; b < nj; b++) for (let a = 0; a < ni; a++) {
        const a0 = b * vw + a, b0 = (b + 1) * vw + a, c0 = b0 + 1, d0 = a0 + 1;
        idx[k++] = a0; idx[k++] = b0; idx[k++] = d0; idx[k++] = b0; idx[k++] = c0; idx[k++] = d0;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.BufferAttribute(mau, 3));
      if (sang) g.setAttribute('aSang', new THREE.BufferAttribute(sang, 1));
      g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, mat); m.name = 'mienRong:' + ten; m.receiveShadow = true; m.castShadow = false; m.matrixAutoUpdate = false; giu.add(m);
    }
    const L = { D, c, nx, nz, W1, Hs }; LUOI_DAT.push(L); return L;
  }
  function hLuoi(L, x, z) {
    const fx = (x - L.D.x0) / L.c, fz = (z - L.D.z0) / L.c, i = Math.max(0, Math.min(L.nx - 1, Math.floor(fx))), j = Math.max(0, Math.min(L.nz - 1, Math.floor(fz)));
    const u = fx - i, v = fz - j, Wd = L.W1, Hh = L.Hs, h00 = Hh[j * Wd + i], h10 = Hh[j * Wd + i + 1], h01 = Hh[(j + 1) * Wd + i];
    if (u + v <= 1) return h00 + (h10 - h00) * u + (h01 - h00) * v;
    const h11 = Hh[(j + 1) * Wd + i + 1]; return h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v);
  }
  let LA = null, LB = null, LH = null;
  safe('đất', () => {
    LA = dungDat(M.A, M.hDong, matDong, mauDong, null, 'dat-a');
    LB = dungDat(M.B, M.hDong, matDong, mauDong, null, 'dat-b');
    LH = dungDat(M.H, M.hTay, matTay, mauTay, M.sangTay, 'dat-h');
  });
  const luoiTai = (x, z) => (LA && M.trong(M.A, x, z) ? LA : LB && M.trong(M.B, x, z) ? LB : LH && M.trong(M.H, x, z) ? LH : null);
  const yCau = (x, z) => { const v = M.cauY(M.CAU, x, z, M.nenNoi(M.CAU.x0, M.CAU.z0), M.nenNoi(M.CAU.x1, M.CAU.z1)); return v; };
  const yNH0 = M.thoTay(M.NAIHA.x0, M.NAIHA.z0), yNH1 = M.DAO.y;
  const yNaiHa = (x, z) => M.cauY(M.NAIHA, x, z, yNH0, yNH1);
  // vùng đất mở (đợt 2): độ cao ở góc ô lưới VC (nhớ lại), nội suy đúng tam giác của lưới vẽ mức gần (cùng đường chéo với dungDat)
  const VC = NHE ? 10 : 5, VO = M.OUT, CACHE = new Map();
  const hV = (i, j) => { const k = i * 1000003 + j; let v = CACHE.get(k); if (v === undefined) { if (CACHE.size > 250000) CACHE.clear(); v = M.hN(VO.x0 + i * VC, VO.z0 + j * VC); CACHE.set(k, v); } return v; };
  function hVong(x, z) {
    const fx = (x - VO.x0) / VC, fz = (z - VO.z0) / VC, i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, h00 = hV(i, j), h10 = hV(i + 1, j), h01 = hV(i, j + 1);
    if (u + v <= 1) return h00 + (h10 - h00) * u + (h01 - h00) * v;
    const h11 = hV(i + 1, j + 1); return h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v);
  }
  function matDatMR(x, z) { // độ cao mặt đất của miền rộng; null nếu không thuộc
    if (M.ngoai(x, z)) return hVong(x, z);
    const L = luoiTai(x, z);
    if (L) { let y = hLuoi(L, x, z); if (L === LH && x < -403.5 && x > -437) { const c = yNaiHa(x, z); if (c !== null) y = Math.max(y, c); } return y; }
    if ((x > 82.8 && x < 160 && Math.abs(z + 3.4) < 7) || (x < -71.8 && x > -292 && z > -48 && z < 8 && M.gan(M.loiTay, x, z, oA).d < 7)) {
      let y = M.nenNoi(x, z); if (x < -212 && x > -232) { const c = yCau(x, z); if (c !== null) y = Math.max(y, c); } return y;
    }
    return null;
  }

  // =====================================================================
  //  ĐI LẠI: độ cao, máy quay, ranh giới, đường tự đi
  // =====================================================================
  safe('độ cao', () => {
    const base = G.heightAt;
    G.heightAt = (x, z) => { if (x > -71.8 && x < 82.8 && z >= -285 && z <= 285) return base(x, z); const y = matDatMR(x, z); return y === null ? base(x, z) : y; };
    if (G.cam) { const d0 = typeof G.cam.dia === 'function' ? G.cam.dia : null; G.cam.dia = (x, z) => { const a = d0 ? d0(x, z) : -1e9; if (x > -71.8 && x < 82.8 && z >= -285 && z <= 285) return a; const y = matDatMR(x, z); return y === null ? a : Math.max(a, y); }; }
  });
  const cuaR = (x, z) => (x > 82.0 && x < 160 && Math.abs(z + 3.4) < 6) || (x < -71.0 && x > -292 && z > -48 && z < 8 && M.gan(M.loiTay, x, z, oB).d < 6) || M.trongDong(x, z) || M.trong(M.H, x, z) || M.ngoai(x, z);
  safe('ranh giới', () => {
    const baseResolve = col.resolve;
    col.resolve = function (p, r) {
      if (!cuaR(p.x, p.z)) return baseResolve.call(this, p, r); // ngưỡng 82,0 / −71,0: trong lòng cổng đã do mình giữ (móc ranh giới của sân TKC kẹp x ≤ 82,65, vườn Địa Tạng kẹp x ≥ −71,65)
      const b = this.bounds, k0 = b.x0, k1 = b.x1, k2 = b.z0, k3 = b.z1;
      b.x0 = -1e4; b.x1 = 1e4; b.z0 = -1e4; b.z1 = 1e4;
      try { baseResolve.call(this, p, r); } finally { b.x0 = k0; b.x1 = k1; b.z0 = k2; b.z1 = k3; }
      for (let it = 0; it < 2; it++) { if (!choPhep(p.x, p.z)) chieuVao(p); chan(p); luoiDay(p, r); if (p.x < -212 && p.x > -232) trenCau(M.CAU, p, true); } // trên cầu đá: giữ trong lòng cầu
      if (!choPhep(p.x, p.z)) chieuVao(p);
      return p;
    };
    const p0 = col.x0At, p1 = col.x1At; // 22-di-chua-chung.js kẹp vị trí người chơi khác
    const O = M.OUT, trongZ = (z) => z > O.z0 - 5 && z < O.z1 + 5, trongX = (x) => x > O.x0 - 5 && x < O.x1 + 5; // đợt 2: tới mép vùng đất mở
    col.x0At = (z) => { const v = p0 ? p0(z) : col.bounds.x0; return trongZ(z) ? Math.min(v, O.x0 - 5) : v; };
    col.x1At = (z) => { const v = p1 ? p1(z) : col.bounds.x1; return trongZ(z) ? Math.max(v, O.x1 + 5) : v; };
    const q0 = col.z0At, q1 = col.z1At;
    col.z0At = (x) => { const v = q0 ? q0(x) : col.bounds.z0; return trongX(x) ? Math.min(v, O.z0 - 5) : v; };
    col.z1At = (x) => { const v = q1 ? q1(x) : col.bounds.z1; return trongX(x) ? Math.max(v, O.z1 + 5) : v; };
  });
  safe('đường tự đi', () => {
    const nav = G.nav; if (!nav || !nav.los) return;
    const baseLos = nav.los;
    nav.los = function (x0, z0, x1, z1, r = 0.45) {
      if ((M.ngoai(x0, z0) || M.ngoai(x1, z1)) && Math.hypot(x1 - x0, z1 - z0) > 60) return false; // vùng đất mở: chỉ xét đoạn ngắn (đường tự đi đi theo nút dọc đường; tránh lấy mẫu đoạn dài hàng cây số)
      if (!baseLos.call(this, x0, z0, x1, z1, r)) return false;
      const m0 = cuaR(x0, z0), m1 = cuaR(x1, z1);
      if (!m0 && !m1) return true;
      const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.8));
      for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; if (x > -71.8 && x < 82.8 && z >= -285 && z <= 285) continue; if (!diDuoc(x, z, r)) return false; }
      return true;
    };
  });

  // =====================================================================
  //  HAI CỔNG MỚI (biển quay vào sân / vườn)
  // =====================================================================
  safe('cổng Thiền Lâm', () => {
    if (typeof buildCongTKC !== 'function' || typeof TKC_SITE === 'undefined') return;
    buildCongTKC(G, TKC_SITE, { gx: TKC_SITE.wallX, gz: (TKC_SITE.gate.z0 + TKC_SITE.gate.z1) / 2, yaw: PI / 2, phu: true, key: 'congThienLam', ma: 'cong-thien-lam', ten: 'cổng Rừng Thiền Lâm', bien: 'RỪNG THIỀN LÂM', lech: 51.3, tre: 4.5,
      cauDoi: [['Rừng', 'Xanh', 'Gió', 'Mát', 'Lòng', 'Thanh', 'Tịnh'], ['Hồ', 'Lặng', 'Trăng', 'Soi', 'Dạ', 'Sáng', 'Trong']] });
  });
  safe('cổng U Minh', () => {
    if (typeof buildCongTKC !== 'function' || typeof DT_SITE === 'undefined') return;
    buildCongTKC(G, DT_SITE, { gx: DT_SITE.wallX, gz: (DT_SITE.gate.z0 + DT_SITE.gate.z1) / 2, yaw: -PI / 2, phu: true, key: 'congUMinh', ma: 'cong-u-minh', ten: 'cổng Cõi U Minh', bien: 'CÕI U MINH', lech: -88.7, tre: 5.0,
      cauDoi: [['Đại', 'Nguyện', 'Vì', 'Đời', 'Phá', 'Ngục', 'Tối'], ['Từ', 'Tâm', 'Bồ', 'Tát', 'Độ', 'Quần', 'Sinh']] });
  });

  // =====================================================================
  //  LỐI ĐI (dải đất / sỏi / bậc đá nằm trên mặt đất), CẦU
  // =====================================================================
  const matLoi = matDat('mienRong:loi', { da: 1, lech: true }), matLoiTay = matDat('mienRong:loi-tay', { da: 1, lech: true, sang: true });
  function loi(T, w, mau, hF, ten, s0 = 0, s1 = T.dai, mat = matLoi) {
    const n = Math.max(2, Math.ceil((s1 - s0) / 1.0) + 1), pos = [], nor = [], cl = [], idx = [], sg = [], cc = C3(mau);
    for (let i = 0; i < n; i++) {
      const s = s0 + ((s1 - s0) * i) / (n - 1), q = M.diemTai(T, s), px = -q[3], pz = q[2];
      for (const e of [-w / 2, w / 2]) {
        const x = q[0] + px * e, z = q[1] + pz * e, y = hF(x, z) + 0.05, k = 0.86 + 0.24 * M.vn(x * 0.4, z * 0.4);
        pos.push(x, y, z); nor.push(0, 1, 0); cl.push(cc.r * k, cc.g * k, cc.b * k); sg.push(mat === matLoiTay ? M.sangTay(x, z) : 0);
      }
      if (i > 0) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } // mặt quay lên
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3));
    if (mat === matLoiTay) g.setAttribute('aSang', new THREE.Float32BufferAttribute(sg, 1));
    g.setIndex(idx); g.computeBoundingSphere();
    const m = new THREE.Mesh(g, mat); m.name = 'mienRong:loi-' + ten; m.receiveShadow = true; m.matrixAutoUpdate = false; giu.add(m); return m;
  }
  const hMR = (x, z) => { const y = matDatMR(x, z); return y === null ? G.heightAt(x, z) : y; };
  // đường trong rừng, vòng quanh hồ, đường mòn lên núi (đặt sau để còn dùng cho cây, đèn, nút đường)
  const VONG_HO = M.VONG_HO; // đợt 2: dời vào MIEN_RONG (ba đèo bắt đầu từ lối này)
  const DUONG_RUNG = M.tuyen([[156.5, -3.4], [178, -1.2], [203, -5.6], [228, -2.4], [254, -7.2], [280, -3.0], [306, -6.6], [332, -2.6], [356, -4.8], VONG_HO.p[0]]); // nối vào đầu lối vòng hồ
  const DUONG_NUI = (() => { const R = [101, 89, 78, 68, 59, 51, 44, 38, 32, 27, 22, 17.5, 13, 8.5, 3], p = [[M.HO.x + M.HO.rx, 3.8]]; R.forEach((r, i) => { const th = i % 2 ? 2.85 : 1.65; p.push([M.NUI.x + r * Math.cos(th), M.NUI.z + r * Math.sin(th)]); }); return M.tuyen(p); })();
  const LOI_CHAO = M.LOI_CHAO;
  S.duongMR = { rung: DUONG_RUNG, nui: DUONG_NUI }; // 2026-12-12: bản đồ 2D (26-ban-do-vung.js) vẽ hai lối này khi chưa có ảnh chụp dải đất cũ
  safe('lối đi', () => {
    loi(M.loiDong, 2.6, 0x8a7a5c, hMR, 'bo-ruong', 1.2);
    loi(M.loiTay, 2.6, 0x857559, hMR, 'tay-1', 0.8, M.loiTay.L[8] - 0.4);
    loi(M.loiTay, 2.6, 0x857559, hMR, 'tay-2', M.loiTay.L[9] + 0.4, M.loiTay.dai);
    loi(DUONG_RUNG, 2.4, 0x76664a, hMR, 'rung');
    loi(VONG_HO, 2.2, 0x9a927e, hMR, 'vong-ho');
    loi(DUONG_NUI, 2.0, 0x8c8678, hMR, 'nui');
    loi(M.HEM, 3.0, 0x332e2b, hMR, 'hem', 0, M.HEM.dai, matLoiTay);
    loi(LOI_CHAO, 2.6, 0x332e2b, hMR, 'chao', 0, LOI_CHAO.dai - 0.6, matLoiTay);
  });
  function cau(C, mauMat, mauThanh, y0, y1, ten, mat) { // mặt cầu vồng + hai bên thành + lan can, dựng theo trục cục bộ +x rồi xoay
    const dx = C.x1 - C.x0, dz = C.z1 - C.z0, L = Math.hypot(dx, dz), n = Math.max(8, Math.round(L / 0.9)), w = C.rong / 2;
    const yAt = (t) => y0 + (y1 - y0) * t + C.cao * Math.sin(PI * t);
    const B = U.batch(), cm = mauMat, ct = mauThanh;
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, ya = yAt(t0), yb = yAt(t1), ym = (ya + yb) / 2;
      KB.boxMM(B, t0 * L, ym - 0.42, -w, t1 * L, Math.max(ya, yb) - 0.02, w, cm);                         // mặt cầu (bậc rất thấp)
      for (const s of [-1, 1]) KB.boxMM(B, t0 * L, ym - 0.5, s * w - (s > 0 ? 0.2 : 0), t1 * L, ym + 0.55, s * w + (s > 0 ? 0 : 0.2), ct); // thành cầu
    }
    for (let i = 0; i <= n; i += 3) { const t = i / n, y = yAt(t); for (const s of [-1, 1]) KB.boxMM(B, t * L - 0.16, y + 0.5, s * w - 0.18 - (s > 0 ? 0.04 : -0.04), t * L + 0.16, y + 0.82, s * w + 0.18 - (s > 0 ? 0.04 : -0.04), ct); }
    for (const t of [0.33, 0.67]) KB.boxMM(B, t * L - 0.5, Math.min(y0, y1) - 4, -w + 0.2, t * L + 0.5, yAt(t) - 0.4, w - 0.2, ct); // trụ đỡ
    const m = B.mesh(mat || G.mats.vc, { cast: true, receive: true }); m.name = 'mienRong:' + ten;
    m.position.set(C.x0, 0, C.z0); m.rotation.y = Math.atan2(-dz, dx); m.updateMatrix(); giu.add(m);
    return m;
  }
  safe('cầu', () => {
    if (!KB) return;
    cau(M.CAU, 0x8d877c, 0x7a7469, M.nenNoi(M.CAU.x0, M.CAU.z0), M.nenNoi(M.CAU.x1, M.CAU.z1), 'cau-song');
    const daDen = new THREE.MeshLambertMaterial({ vertexColors: true }); daDen.name = 'mienRong:cau-nai-ha'; // không dùng G.mats.vc: vật liệu ấy phủ rêu lên mặt đá
    cau(M.NAIHA, 0x3e3734, 0x302a27, yNH0, yNH1, 'cau-nai-ha', daDen);
  });

  // =====================================================================
  //  NƯỚC HỒ TĨNH TÂM, DUNG NHAM, TÀN LỬA, KHÓI
  // =====================================================================
  const nuocGoc = W.water && W.water.material;
  const matHo = new THREE.MeshPhongMaterial({ color: nuocGoc ? nuocGoc.color.clone() : C3(0x1f5566), emissive: nuocGoc && nuocGoc.emissive ? nuocGoc.emissive.clone() : C3(0x0b2c38), shininess: 110, specular: 0x8a7a60 });
  matHo.name = 'mienRong:nuoc';
  matHo.onBeforeCompile = (sh) => {
    sh.uniforms.uMrT = uT;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vMrP;').replace('#include <begin_vertex>', '#include <begin_vertex>\n\tvMrP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uMrT;\nvarying vec3 vMrP;').replace('#include <normal_fragment_maps>', [
      '#include <normal_fragment_maps>',
      '\t{',
      '\t\tvec2 q = vMrP.xz, g = vec2( 0.0 );',
      '\t\tg += vec2( 0.8, 0.3 ) * cos( dot( q, vec2( 0.8, 0.3 ) ) * 0.9 + uMrT * 1.1 ) * 0.06;',
      '\t\tg += vec2( -0.4, 0.9 ) * cos( dot( q, vec2( -0.4, 0.9 ) ) * 1.4 + uMrT * 1.5 ) * 0.045;',
      '\t\tg += vec2( 0.6, -0.7 ) * cos( dot( q, vec2( 0.6, -0.7 ) ) * 2.3 + uMrT * 2.1 ) * 0.03;',
      '\t\tg += vec2( -0.9, -0.2 ) * cos( dot( q, vec2( -0.9, -0.2 ) ) * 3.7 + uMrT * 2.7 ) * 0.02;',
      '\t\tg *= 1.0 - smoothstep( 25.0, 150.0, length( vViewPosition ) );', // xa thì mặt nước lặng dần (sóng nhỏ ở xa thành sọc)
      '\t\tnormal = normalize( ( viewMatrix * vec4( normalize( vec3( -g.x, 1.0, -g.y ) ), 0.0 ) ).xyz );',
      '\t}',
    ].join('\n'));
  };
  matHo.customProgramCacheKey = () => 'mien-rong-nuoc';
  safe('mặt hồ', () => { // lưới 3 m chỉ ở những ô có đất thấp hơn mặt nước (đĩa tròn để lộ nước ở chỗ trũng ngoài hồ)
    const c = 3, x0 = M.HO.x - M.HO.rx * 1.3, z0 = M.HO.z - M.HO.rz * 1.3, nx = Math.ceil((M.HO.rx * 2.6) / c), nz = Math.ceil((M.HO.rz * 2.6) / c), pos = [], idx = [], dinh = new Map();
    const v = (i, j) => { const k = i * 10007 + j; let r = dinh.get(k); if (r === undefined) { r = pos.length / 3; pos.push(x0 + i * c, 0, z0 + j * c); dinh.set(k, r); } return r; };
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const xa = x0 + i * c, za = z0 + j * c;
      if (M.lHo(xa + c / 2, za + c / 2) > 1.15) continue;
      if (Math.min(M.hDong(xa, za), M.hDong(xa + c, za), M.hDong(xa, za + c), M.hDong(xa + c, za + c)) > M.MN + 0.05) continue;
      const a = v(i, j), b = v(i, j + 1), cc = v(i + 1, j + 1), d = v(i + 1, j);
      idx.push(a, b, d, b, cc, d);
    }
    const g = new THREE.BufferGeometry(), nor = new Float32Array(pos.length); for (let i = 1; i < nor.length; i += 3) nor[i] = 1;
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setIndex(idx); g.computeBoundingSphere();
    const m = new THREE.Mesh(g, matHo); m.position.y = M.MN; m.name = 'mienRong:ho'; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); giu.add(m);
  });
  safe('mặt ba hồ vùng đất mở', () => { // đợt 3: ô 8 m (máy nhẹ 12 m) có tâm trong mép nước (l < 1,06; phần lấn vào bờ bị đất che)
    M.HO_MO.forEach((L, hi) => {
      const c = NHE ? 12 : 8, x0 = L.x - L.rx * 1.3, z0 = L.z - L.rz * 1.3, nx = Math.ceil((L.rx * 2.6) / c), nz = Math.ceil((L.rz * 2.6) / c), pos = [], idx = [], dinh = new Map();
      const v = (i, j) => { const k = i * 10007 + j; let r = dinh.get(k); if (r === undefined) { r = pos.length / 3; pos.push(x0 + i * c, 0, z0 + j * c); dinh.set(k, r); } return r; };
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        if (M.lHoMo(L, x0 + i * c + c / 2, z0 + j * c + c / 2) > 1.06) continue;
        const a = v(i, j), b = v(i, j + 1), cc = v(i + 1, j + 1), d = v(i + 1, j); idx.push(a, b, d, b, cc, d);
      }
      const g = new THREE.BufferGeometry(), nor = new Float32Array(pos.length); for (let i = 1; i < nor.length; i += 3) nor[i] = 1;
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3)); g.setIndex(idx); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, matHo); m.position.y = M.mucHo(L); m.name = 'mienRong:ho-mo-' + hi; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); giu.add(m);
    });
  });
  const GL_NHIEU = [
    'float mrH( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }',
    'float mrN( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( mrH( i ), mrH( i + vec2( 1.0, 0.0 ) ), f.x ), mix( mrH( i + vec2( 0.0, 1.0 ) ), mrH( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }',
    'float mrF( vec2 p ) { return 0.5 * mrN( p ) + 0.3 * mrN( p * 2.07 + 7.1 ) + 0.2 * mrN( p * 4.3 - 3.7 ); }',
  ].join('\n');
  function matDung(chay) { // chay: dòng chảy theo chiều dài (aMrUv.y = mét dọc dòng)
    const m = new THREE.MeshBasicMaterial({ color: 0xffffff });
    m.name = 'mienRong:dung-nham' + (chay ? '-song' : '');
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uMrT = uT;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aMrUv;\nvarying vec2 vMrUv;\nvarying vec3 vMrP;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n\tvMrUv = aMrUv; vMrP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uMrT;\nvarying vec2 vMrUv;\nvarying vec3 vMrP;\n' + GL_NHIEU)
        .replace('vec4 diffuseColor = vec4( diffuse, opacity );', [
          (chay ? '\tvec2 q = vec2( vMrUv.x * 1.6, vMrUv.y * 0.16 - uMrT * 0.55 );' : '\tvec2 q = vMrP.xz * 0.11 + vec2( uMrT * 0.03, -uMrT * 0.022 );'),
          '\tfloat n = mrF( q + mrF( q * 0.7 + uMrT * 0.05 ) * 1.3 );',
          '\tvec3 lc = mix( vec3( 0.1, 0.035, 0.02 ), vec3( 1.45, 0.36, 0.05 ), smoothstep( 0.38, 0.62, n ) );',
          '\tlc = mix( lc, vec3( 2.0, 1.0, 0.28 ), smoothstep( 0.7, 0.86, n ) );',
          '\tlc *= 0.85 + 0.15 * sin( uMrT * 2.0 + vMrP.x * 0.3 + vMrP.z * 0.2 );',
          '\tvec4 diffuseColor = vec4( lc, opacity );',
        ].join('\n'));
    };
    m.customProgramCacheKey = () => 'mien-rong-dung|' + (chay ? 1 : 0);
    return m;
  }
  safe('dung nham', () => {
    const g = new THREE.CircleGeometry(1, 64); g.rotateX(-PI / 2); g.scale(M.HDN.r * 1.3, 1, M.HDN.r * 1.3);
    g.setAttribute('aMrUv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    const m = new THREE.Mesh(g, matDung(false)); m.position.set(M.HDN.x, M.DUNG, M.HDN.z); m.name = 'mienRong:ho-dung-nham'; m.matrixAutoUpdate = false; m.updateMatrix(); giu.add(m);
    const ms = matDung(true);
    M.SONG.forEach((T, k) => { // dòng chảy: dải rộng 6,6 m theo đáy lòng sông
      const n = Math.ceil(T.dai / 1.2) + 1, pos = [], uv = [], idx = [];
      for (let i = 0; i < n; i++) {
        const s = Math.min(T.dai, i * 1.2), q = M.diemTai(T, s), y = M.dayTai(k, s) - 0.15;
        for (const e of [-3.3, 3.3]) { pos.push(q[0] - q[3] * e, y, q[1] + q[2] * e); uv.push(e > 0 ? 1 : 0, s); }
        if (i > 0) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } // mặt quay lên
      }
      const gs = new THREE.BufferGeometry(); gs.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); gs.setAttribute('aMrUv', new THREE.Float32BufferAttribute(uv, 2)); gs.setIndex(idx); gs.computeBoundingSphere();
      const mm = new THREE.Mesh(gs, ms); mm.name = 'mienRong:song-dung-nham-' + k; mm.matrixAutoUpdate = false; giu.add(mm);
    });
  });
  let tanLua = null, khoi = null;
  const uCo = { value: 900 };
  safe('tàn lửa, khói', () => {
    const diem = (n, f) => { const a = new Float32Array(n * 4), p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const d = f(i); p[i * 3] = d[0]; p[i * 3 + 1] = d[1]; p[i * 3 + 2] = d[2]; a[i * 4] = d[0]; a[i * 4 + 1] = d[2]; a[i * 4 + 2] = rnd(); a[i * 4 + 3] = d[3]; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aHat', new THREE.BufferAttribute(a, 4)); return g; };
    const chonCho = () => { // trên mặt hồ dung nham hoặc dọc sông lửa
      if (rnd() < 0.62) { const a = rnd() * TAU, r = Math.sqrt(rnd()) * M.HDN.r * 0.95; return [M.HDN.x + Math.cos(a) * r, M.DUNG, M.HDN.z + Math.sin(a) * r]; }
      const k = rnd() < 0.5 ? 0 : 1, T = M.SONG[k], s = rnd() * T.dai, q = M.diemTai(T, s); return [q[0] + (rnd() - 0.5) * 5, M.dayTai(k, s) - 0.15, q[1] + (rnd() - 0.5) * 5];
    };
    const nT = NHE ? 160 : 420, gT = diem(nT, () => { const c = chonCho(); return [c[0], c[1], c[2], 0.06 + rnd() * 0.1]; });
    gT.boundingSphere = new THREE.Sphere(new THREE.Vector3(M.HDN.x, 10, M.HDN.z - 10), 110);
    const mT = new THREE.ShaderMaterial({
      uniforms: { uT, uCo }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute vec4 aHat; uniform float uT, uCo; varying float vA;\nvoid main() {\n\tfloat life = fract( aHat.z * 7.31 + uT * aHat.w );\n\tvec3 p = vec3( aHat.x + sin( life * 6.0 + aHat.z * 20.0 ) * 0.9, position.y + 0.3 + life * 16.0, aHat.y + cos( life * 5.0 + aHat.z * 13.0 ) * 0.9 );\n\tvec4 mv = modelViewMatrix * vec4( p, 1.0 );\n\tgl_Position = projectionMatrix * mv;\n\tgl_PointSize = uCo * ( 0.1 + 0.08 * fract( aHat.z * 17.0 ) ) / max( 0.5, -mv.z );\n\tvA = ( 1.0 - life ) * smoothstep( 0.0, 0.06, life );\n}',
      fragmentShader: 'varying float vA;\nvoid main() {\n\tfloat d = length( gl_PointCoord - 0.5 );\n\tif ( d > 0.5 ) discard;\n\tgl_FragColor = vec4( vec3( 1.0, 0.42, 0.08 ) * 2.2, vA * ( 1.0 - d * 2.0 ) );\n}',
    });
    tanLua = new THREE.Points(gT, mT); tanLua.name = 'mienRong:tan-lua'; tanLua.frustumCulled = true; tanLua.matrixAutoUpdate = false; giu.add(tanLua);
    const nK = NHE ? 24 : 60, gK = diem(nK, () => { const c = chonCho(); return [c[0], c[1], c[2], 0.012 + rnd() * 0.02]; });
    gK.boundingSphere = new THREE.Sphere(new THREE.Vector3(M.HDN.x, 20, M.HDN.z - 10), 120);
    const mK = new THREE.ShaderMaterial({
      uniforms: { uT, uCo }, transparent: true, depthWrite: false,
      vertexShader: 'attribute vec4 aHat; uniform float uT, uCo; varying float vA;\nvoid main() {\n\tfloat life = fract( aHat.z * 3.7 + uT * aHat.w );\n\tvec3 p = vec3( aHat.x + life * 6.0, position.y + 1.5 + life * 30.0, aHat.y - life * 4.0 );\n\tvec4 mv = modelViewMatrix * vec4( p, 1.0 );\n\tgl_Position = projectionMatrix * mv;\n\tgl_PointSize = min( 320.0, uCo * ( 5.0 + 13.0 * life ) / max( 0.5, -mv.z ) );\n\tvA = 0.2 * ( 1.0 - life ) * smoothstep( 0.0, 0.15, life );\n}',
      fragmentShader: 'varying float vA;\nvoid main() {\n\tfloat d = length( gl_PointCoord - 0.5 );\n\tif ( d > 0.5 ) discard;\n\tgl_FragColor = vec4( 0.16, 0.12, 0.11, vA * smoothstep( 0.5, 0.1, d ) );\n}',
    });
    khoi = new THREE.Points(gK, mK); khoi.name = 'mienRong:khoi'; khoi.matrixAutoUpdate = false; khoi.renderOrder = 2; giu.add(khoi);
  });

  // =====================================================================
  //  CÂY (G.cayDat), HOA (G.hoaMHDat), ĐÈN ĐÁ (G.denDat), DƯƠNG XỈ / ĐÁ / LIỄU / SEN (tải riêng, rải theo khối 100 m)
  // =====================================================================
  const CAY = G.cayDat || (G.cayDat = []), HOA = G.hoaMHDat || (G.hoaMHDat = []), DEN = G.denDat || (G.denDat = []);
  const LOI_ALL = [DUONG_RUNG, VONG_HO, DUONG_NUI, ...M.DEO], o7 = {}; // đợt 2: và ba đèo
  const ganLoi = (x, z) => { let d = Infinity; for (const T of LOI_ALL) d = Math.min(d, M.gan(T, x, z, o7).d); return d; };
  const XI = [], DA_DONG = [], DA_TAY = [], LIEU = [], SEN = { la: [], hoa: [], nu: [] }, GHE = [];
  safe('cây rừng', () => {
    const sp = NHE ? 10 : 6.5;
    let n = 0;
    for (let gx = 158; gx < 642; gx += sp) for (let gz = -282; gz < 282; gz += sp) {
      const x = gx + (rnd() - 0.5) * sp * 0.85, z = gz + (rnd() - 0.5) * sp * 0.85;
      if (!M.trongDong(x, z) || x > 638 || Math.abs(z) > 280) { rnd(); rnd(); rnd(); continue; }
      const y = M.hDong(x, z), dens = M.fbm(x * 0.011 + 5, z * 0.011 - 7), inA = M.trong(M.A, x, z), u = M.uNui(x, z);
      const keep = (inA ? 0.8 : sst(0.26, 0.5, dens)) * (y > 50 ? 0.7 : 1), a = rnd(), b = rnd(), c = rnd();
      if (a > keep || y < M.MN + 0.9 || M.lHo(x, z) < 1.32 || y > 96 || u < 0.2 || ganLoi(x, z) < 4.5 || (x < 162 && Math.abs(z + 3.4) < 6)) continue;
      let k, s;
      if (y > 28 || u < 0.55) { k = b < 0.6 ? 'du' : 'tung'; s = k === 'du' ? 0.85 + c * 0.45 : 1.2 + c * 0.4; }
      else if (b < 0.55) { k = 'vom'; s = 1.05 + c * 0.5; }
      else if (b < 0.8) { k = 'du'; s = 0.95 + c * 0.5; }
      else { k = 'tron'; s = 1.0 + c * 0.35; }
      CAY.push({ k, x, y, z, s, seed: 61000 + n });
      if (choPhep(x, z)) vatCan(x, z, 0.28 + 0.12 * s);
      n++;
      // dương xỉ quanh gốc (gần đường đi mới có, xa thì không ai thấy)
      if (ganLoi(x, z) < 70 && rnd() < (NHE ? 0.45 : 0.9)) for (let q = 0; q < (NHE ? 1 : 2); q++) { const aa = rnd() * TAU, rr = 1.4 + rnd() * 2.2, fx = x + Math.cos(aa) * rr, fz = z + Math.sin(aa) * rr; if (ganLoi(fx, fz) > 2.2 && M.lHo(fx, fz) > 1.2) XI.push({ x: fx, y: M.hDong(fx, fz) - 0.03, z: fz, s: 0.8 + rnd() * 0.7, yaw: rnd() * TAU, d: 1 + ((rnd() * 4) | 0) }); }
    }
    S.cay = n;
  });
  safe('liễu, sen, đá, ghế', () => {
    for (let i = 0; i < 9; i++) { // liễu ven hồ
      const th = -2.2 + i * 0.62 + (rnd() - 0.5) * 0.2, r = 1.12 + rnd() * 0.06, ex = Math.cos(th), ez = Math.sin(th), L0 = M.lHo(M.HO.x + M.HO.rx * ex, M.HO.z + M.HO.rz * ez), k = r / L0;
      const x = M.HO.x + M.HO.rx * ex * k, z = M.HO.z + M.HO.rz * ez * k; if (ganLoi(x, z) < 2.5) continue;
      LIEU.push({ x, y: M.hDong(x, z) - 0.05, z, s: 0.78 + rnd() * 0.25, yaw: rnd() * TAU }); vatCan(x, z, 0.4);
    }
    const vinh = 0.6; // vịnh sen: phía nam hồ (góc quanh 0,6 rad)
    for (let i = 0; i < (NHE ? 45 : 95); i++) {
      const th = vinh + (rnd() - 0.5) * 1.0, rr = 0.72 + rnd() * 0.24, ex = Math.cos(th), ez = Math.sin(th), L0 = M.lHo(M.HO.x + M.HO.rx * ex, M.HO.z + M.HO.rz * ez), k = rr / L0;
      const x = M.HO.x + M.HO.rx * ex * k, z = M.HO.z + M.HO.rz * ez * k, s = 1.1 + rnd() * 0.8;
      SEN.la.push({ x, y: M.MN + 0.015, z, s, yaw: rnd() * TAU });
      if (i % 7 === 0) SEN.hoa.push({ x: x + 0.3, y: M.MN + 0.02, z: z - 0.2, s: 1.1 + rnd() * 0.4, yaw: rnd() * TAU });
      else if (i % 9 === 0) SEN.nu.push({ x: x - 0.2, y: M.MN - 0.05, z: z + 0.3, s: 0.9 + rnd() * 0.3, yaw: rnd() * TAU });
    }
    const daMoi = (arr, x, z, s, sy, dang, can, hF) => { arr.push({ x, y: hF(x, z) - 0.12 * s * sy, z, s, sy: sy || 1, yaw: rnd() * TAU, d: dang }); if (can) vatCan(x, z, 0.55 * s); };
    for (let i = 0; i < (NHE ? 40 : 90); i++) { // đá rêu trong rừng và ven hồ
      const ven = i < 22, th = rnd() * TAU, x = ven ? M.HO.x + M.HO.rx * 1.16 * Math.cos(th) : 160 + rnd() * 435, z = ven ? M.HO.z + M.HO.rz * 1.16 * Math.sin(th) : -205 + rnd() * 410;
      if (!M.trongDong(x, z) || ganLoi(x, z) < 3 || M.lHo(x, z) < 1.1 || (x < 162 && Math.abs(z + 3.4) < 6)) continue;
      daMoi(DA_DONG, x, z, 0.7 + rnd() * 1.1, 1, 1 + ((rnd() * 5) | 0), choPhep(x, z), M.hDong);
    }
    for (let i = 0; i < 10; i++) { const th = (i / 10) * TAU, x = M.NUI.x + Math.cos(th) * 9.5, z = M.NUI.z + Math.sin(th) * 9.5; if (ganLoi(x, z) < 2.5) continue; daMoi(DA_DONG, x, z, 0.8 + rnd() * 0.6, 1, 1 + (i % 5), true, M.hDong); } // quanh đỉnh
    for (let i = 0; i < (NHE ? 80 : 170); i++) { // đá bazan trong chảo, cột đá dọc chân vành
      const cot = i < 26, th = rnd() * TAU, r = cot ? 64 + rnd() * 6 : Math.sqrt(rnd()) * 66;
      const x = M.CHAO.x + Math.cos(th) * r, z = M.CHAO.z + Math.sin(th) * r;
      if (M.lHdn(x, z) < 1.3 || M.uDao(x, z) < 1.5 || M.gan(M.HEM, x, z, o7).d < 7 || M.gan(LOI_CHAO, x, z, o7).d < 4 || M.gan(M.SONG[0], x, z, o7).d < 7 || M.gan(M.SONG[1], x, z, o7).d < 7) continue;
      const s = cot ? 1.6 + rnd() * 1.4 : 0.6 + rnd() * 1.3, sy = cot ? 2.2 + rnd() * 2.4 : 0.8 + rnd() * 0.6;
      daMoi(DA_TAY, x, z, s, sy, 1 + ((rnd() * 5) | 0), true, M.hTay);
    }
    for (let i = 0; i < 26; i++) { // vách hẻm lởm chởm
      const s = rnd() * M.HEM.dai, q = M.diemTai(M.HEM, s), side = rnd() < 0.5 ? -1 : 1, e = side * (6.8 + rnd() * 4), x = q[0] - q[3] * e, z = q[1] + q[2] * e;
      daMoi(DA_TAY, x, z, 1.2 + rnd() * 1.6, 1.4 + rnd() * 1.8, 1 + ((rnd() * 5) | 0), true, M.hTay);
    }
    S.da = DA_DONG.length + DA_TAY.length;
    // ghế đá: hai chỗ ngắm hồ, một trên đỉnh
    const ghe = (x, z, yaw) => { GHE.push({ x, y: hMR(x, z), z, s: 1, yaw }); vatCan(x, z, 0.75); };
    { const q = M.diemTai(VONG_HO, VONG_HO.dai * 0.08); ghe(q[0] - q[3] * 2.4, q[1] + q[2] * 2.4, Math.atan2(M.HO.x - q[0], M.HO.z - q[1])); }
    { const q = M.diemTai(VONG_HO, VONG_HO.dai * 0.58); ghe(q[0] - q[3] * 2.4, q[1] + q[2] * 2.4, Math.atan2(M.HO.x - q[0], M.HO.z - q[1])); }
    ghe(M.NUI.x - 4.2, M.NUI.z + 4.6, Math.atan2(M.HO.x - M.NUI.x, M.HO.z - M.NUI.z));
  });
  safe('hoa', () => {
    const DONG_HOA = ['cuctrang', 'hoatim', 'bocong', 'lupinxanh', 'cucdo', 'phlox', 'hoachuong', 'cuchong', 'bachhop', 'machmon'];
    let n = 0;
    const them = (k, x, z, s) => { HOA.push({ k, x, y: null, z, s, yaw: rnd() * TAU, thua: n % 2 === 1 }); n++; };
    for (let i = 0; i < (NHE ? 26 : 44); i++) { // từng đám hoa ven đường và bãi cỏ ven hồ
      const T = i % 3 === 0 ? DUONG_RUNG : VONG_HO, q = M.diemTai(T, rnd() * T.dai), side = rnd() < 0.5 ? -1 : 1, e = side * (2.4 + rnd() * 5), cx = q[0] - q[3] * e, cz = q[1] + q[2] * e;
      const k = DONG_HOA[(rnd() * DONG_HOA.length) | 0];
      for (let j = 0; j < 6; j++) { const x = cx + (rnd() - 0.5) * 3.2, z = cz + (rnd() - 0.5) * 3.2; if (ganLoi(x, z) < 1.6 || M.lHo(x, z) < 1.12 || !M.trongDong(x, z)) continue; them(k, x, z, 0.45 + rnd() * 0.3); }
    }
    for (let i = 0; i < (NHE ? 40 : 80); i++) { // hoa bỉ ngạn dọc lối trong chảo, quanh đảo, hai bên cầu Nại Hà
      const T = i % 4 === 0 ? M.HEM : LOI_CHAO, q = M.diemTai(T, (0.25 + 0.75 * rnd()) * T.dai), side = rnd() < 0.5 ? -1 : 1, e = side * (1.9 + rnd() * 2.2);
      them('bingan', q[0] - q[3] * e, q[1] + q[2] * e, 0.4 + rnd() * 0.25);
    }
    for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU, r = 6.4 + rnd() * 0.8; them('bingan', M.DAO.x + Math.cos(a) * r, M.DAO.z + Math.sin(a) * r, 0.45 + rnd() * 0.2); }
    S.hoa = n;
  });
  safe('đèn đá', () => {
    const den = (x, z) => { DEN.push({ x, y: hMR(x, z), z, h: 2.0 }); vatCan(x, z, 0.42); S.den++; };
    const doc = (T, buoc, lech, s0 = 6, s1 = T.dai - 4) => { let i = 0; for (let s = s0; s <= s1; s += buoc, i++) { const q = M.diemTai(T, s), e = (i % 2 ? 1 : -1) * lech; den(q[0] - q[3] * e, q[1] + q[2] * e); } };
    doc(M.loiDong, 18, 2.2, 14, 150);
    doc(DUONG_RUNG, 34, 2.1);
    doc(VONG_HO, VONG_HO.dai / 9, 2.0, 10);
    for (let i = 2; i < DUONG_NUI.p.length - 1; i += 2) { const p = DUONG_NUI.p[i], q = M.diemTai(DUONG_NUI, DUONG_NUI.L[i]); den(p[0] - q[3] * 1.9, p[1] + q[2] * 1.9); }
    for (const s of [-1, 1]) den(M.NUI.x + 2.6 * s, M.NUI.z + 3.4);
    doc(M.loiTay, 24, 2.2, 10, M.loiTay.L[8] - 3);
    for (const L of [M.loiTay.L[8] - 1.6, M.loiTay.L[9] + 1.6]) { const q = M.diemTai(M.loiTay, L); for (const s of [-1, 1]) den(q[0] - q[3] * 1.95 * s, q[1] + q[2] * 1.95 * s); } // hai đầu cầu đá
    doc(LOI_CHAO, 12, 2.0, 4, LOI_CHAO.dai - 3);
    for (const s of [-1, 1]) den(M.DAO.x + 3.6, M.DAO.z + 3.4 * s);
  });

  // =====================================================================
  //  BIA ĐÁ (chữ tiếng Việt), BỆ TƯỢNG
  // =====================================================================
  function bia(x, z, tx, tz, dong, rong, cao) { // mặt chữ quay về điểm (tx, tz)
    const yaw = Math.atan2(tx - x, tz - z);
    if (!KB) return;
    const y = hMR(x, z), B = U.batch();
    KB.box(B, 0, y + 0.22, 0, rong + 0.5, 0.44, 0.75, 0x6f6a62);
    KB.box(B, 0, y + 0.44 + (cao + 0.3) / 2, 0, rong + 0.26, cao + 0.3, 0.28, 0x8a857b);
    const m = B.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'mienRong:bia'; m.position.set(x, 0, z); m.rotation.y = yaw; m.updateMatrix(); giu.add(m);
    const bc = typeof MAU_CO !== 'undefined' ? MAU_CO.bien : ['#5c2a1f', '#47201a', '#d6b062'];
    KB.addSign(dong, rong, cao, x + Math.sin(yaw) * 0.15, y + 0.44 + 0.15 + cao / 2, z + Math.cos(yaw) * 0.15, yaw, { ppu: 240, bg1: bc[0], bg2: bc[1], fg: bc[2] });
    vatCan(x, z, Math.max(0.6, rong / 2 + 0.25));
  }
  safe('bia', () => {
    bia(160.5, 1.6, 150, 1.6, ['RỪNG THIỀN LÂM', 'Đường mòn qua rừng ra hồ Tĩnh Tâm', 'rồi lên đỉnh núi Linh Thứu'], 1.7, 0.95);
    { const q = M.diemTai(VONG_HO, 2), dx = q[0] - M.HO.x, dz = q[1] - M.HO.z, l = Math.hypot(dx, dz); bia(q[0] + (dx / l) * 2.8, q[1] + (dz / l) * 2.8, q[0], q[1], ['HỒ TĨNH TÂM', 'Nước lặng thì trăng hiện rõ,', 'lòng lặng thì trí sáng ra'], 1.6, 0.9); }
    bia(M.NUI.x + 4.2, M.NUI.z + 3.6, M.NUI.x - 2, M.NUI.z + 12, ['ĐỈNH LINH THỨU', 'Mượn tên núi Linh Thứu, nơi Đức Phật', 'giảng kinh Pháp Hoa thuở trước'], 1.7, 0.9);
    bia(-292, -15.2, -280, -15.2, ['CÕI U MINH', 'Hình ảnh tượng trưng cho cảnh khổ trong kinh Địa Tạng.', 'Bồ Tát Địa Tạng phát nguyện cứu độ chúng sinh', 'cả ở nơi tối tăm nhất.'], 2.1, 1.15);
    { const q = M.diemTai(LOI_CHAO, LOI_CHAO.dai - 5); bia(q[0] - q[3] * 2.9, q[1] + q[2] * 2.9, q[0] + q[2] * 6, q[1] + q[3] * 6, ['CẦU NẠI HÀ'], 1.1, 0.42); }
  });
  safe('bệ tượng', () => {
    if (!KB) return;
    const B = U.batch();
    KB.box(B, M.NUI.x, M.NUI.dinh + 0.45, M.NUI.z, 2.6, 0.9, 2.6, 0x8d877c); KB.box(B, M.NUI.x, M.NUI.dinh + 1.0, M.NUI.z, 2.1, 0.2, 2.1, 0x9b958a);
    KB.box(B, M.DAO.x, M.DAO.y + 0.55, M.DAO.z, 3.4, 1.1, 3.4, 0x3a3431); KB.box(B, M.DAO.x, M.DAO.y + 1.2, M.DAO.z, 2.8, 0.2, 2.8, 0x4a3a2c);
    const m = B.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'mienRong:be-tuong'; giu.add(m);
    vatCan(M.NUI.x, M.NUI.z, 1.7); vatCan(M.DAO.x, M.DAO.z, 2.2);
  });

  // =====================================================================
  //  VÙNG ĐẤT MỞ BAO QUANH (đợt 2): ô đất dựng dần quanh máy quay, đường vòng, nhánh, đèo, cây, đá, hoa, đèn, bia, ghế
  // =====================================================================
  const MAU_N = { co: C3(0x638240), co2: C3(0x76923f), kho: C3(0x9a9252), rung: C3(0x3c5829), da: C3(0x77736a), da2: C3(0x908b82), bo: C3(0x8a805a) };
  const _e = new Float32Array(3), _c2 = new THREE.Color();
  function mauNgoai(x, z, y, ny, out, o) {
    const d = M.dBand(x, z); let kb = 0;
    if (d < 60) { // giáp dải đất cũ: hoà về màu đất bên kia mép (tính trước: mauDong / mauTay dùng chung _c)
      const BD = M.BAND, qx = Math.min(BD.x1, Math.max(BD.x0, x)), qz = Math.min(BD.z1, Math.max(BD.z0, z));
      if (qx >= 345) mauDong(qx, qz, y, ny, _e, 0); else if (qx <= -285) mauTay(qx, qz, y, ny, _e, 0, 0); else { const c = mauNen(qx, qz); _e[0] = c.r; _e[1] = c.g; _e[2] = c.b; }
      _c2.setRGB(_e[0], _e[1], _e[2]); kb = 1 - sst(0, 60, d);
    }
    const n = M.vn(x * 0.04 + 7.7, z * 0.04 - 2.9), n2 = M.fbm(x * 0.006 - 3.3, z * 0.006 + 9.1);
    _c.copy(MAU_N.co).lerp(MAU_N.co2, n).lerp(MAU_N.kho, sst(0.58, 0.78, n2) * 0.4).lerp(MAU_N.rung, Math.min(1, M.rungMat(x, z) * 0.7 + sst(18, 60, y) * 0.5));
    const st = 1 - sst(0.4, 0.62, ny), hi = sst(110, 165, y);                    // sườn rất dốc, đỉnh núi cao: đá
    _c.lerp(MAU_N.da, Math.max(st * 0.85, hi * 0.75)); if (hi > 0) _c.lerp(MAU_N.da2, hi * n * 0.5);
    for (const L of M.HO_MO) { if (Math.abs(x - L.x) > L.rx * 1.45 || Math.abs(z - L.z) > L.rz * 1.45) continue; const l = M.lHoMo(L, x, z); if (l < 1.25) _c.lerp(MAU_N.bo, 0.6 * (1 - sst(1.0, 1.25, l))); } // đợt 3: bờ hồ
    _c.multiplyScalar(0.92 + 0.16 * M.vn(x * 0.17 + 1, z * 0.17 - 4));
    if (kb > 0) _c.lerp(_c2, kb);
    out[o] = _c.r; out[o + 1] = _c.g; out[o + 2] = _c.b;
  }
  // ô đất: cột / hàng theo bước 100 m tính từ mép vùng đất mở và từ mép dải đất cũ (mép dải trùng mép ô; ô trong dải thì bỏ)
  const O_DS = [];
  {
    const cot = [], hang = [], BD = M.BAND, O = M.OUT;
    for (let x = O.x0; x < BD.x0; x += 100) cot.push(x); for (let x = BD.x0; x < BD.x1; x += 100) cot.push(x); for (let x = BD.x1; x < O.x1; x += 100) cot.push(x); cot.push(O.x1);
    for (let z = O.z0; z < BD.z0; z += 100) hang.push(z); for (let z = BD.z0; z < BD.z1; z += 100) hang.push(z); for (let z = BD.z1; z < O.z1; z += 100) hang.push(z); hang.push(O.z1);
    for (let j = 0; j + 1 < hang.length; j++) for (let i = 0; i + 1 < cot.length; i++) {
      const x0 = cot[i], x1 = cot[i + 1], z0 = hang[j], z1 = hang[j + 1];
      if (x0 >= BD.x0 && x1 <= BD.x1 && z0 >= BD.z0 && z1 <= BD.z1) continue;
      O_DS.push({ x0, x1, z0, z1, gan: null, xa: null, muon: 0, dc: 1e9 });
    }
  }
  function dungO(o, gan) { // gan: mức gần (lưới VC, trùng lưới G.heightAt); không thì mức xa (khoảng 10 m một ô; máy nhẹ 12,5 m; trước 2026-12-12 là 20 / 25 m)
    const w = o.x1 - o.x0, h = o.z1 - o.z0;
    let nx, nz, hAt;
    if (gan) { nx = Math.round(w / VC); nz = Math.round(h / VC); const i0 = Math.round((o.x0 - VO.x0) / VC), j0 = Math.round((o.z0 - VO.z0) / VC); hAt = (i, j) => hV(i0 + i, j0 + j); }
    // 2026-12-12: ô mức xa 20 / 25 m → 10 / 12,5 m: sương núi (00-core.js) để lộ sườn núi xa, lưới thưa thành sống núi lởm chởm
    else { const c = NHE ? 12.5 : 10; nx = Math.max(2, Math.round(w / c)); nz = Math.max(2, Math.round(h / c)); hAt = (i, j) => M.hN(o.x0 + (i * w) / nx, o.z0 + (j * h) / nz); }
    const sx = w / nx, sz = h / nz, W2 = nx + 3, Hs = new Float32Array(W2 * (nz + 3)), H = (i, j) => Hs[(j + 1) * W2 + i + 1];
    for (let j = -1; j <= nz + 1; j++) for (let i = -1; i <= nx + 1; i++) Hs[(j + 1) * W2 + i + 1] = hAt(i, j);
    const vw = nx + 1, pos = [], nor = [], mau = [], idx = [], tmp = [0, 0, 0];
    for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
      const x = o.x0 + i * sx, z = o.z0 + j * sz, y = H(i, j), gx = (H(i + 1, j) - H(i - 1, j)) / (2 * sx), gz = (H(i, j + 1) - H(i, j - 1)) / (2 * sz), l = Math.hypot(gx, 1, gz);
      pos.push(x, y, z); nor.push(-gx / l, 1 / l, -gz / l); mauNgoai(x, z, y, 1 / l, tmp, 0); mau.push(tmp[0], tmp[1], tmp[2]);
    }
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a0 = j * vw + i, b0 = (j + 1) * vw + i, c0 = b0 + 1, d0 = a0 + 1; idx.push(a0, b0, d0, b0, c0, d0); }
    const sau = gan ? 2 : 6; // váy quanh mép ô (hai mặt): che khe giữa hai mức chi tiết và với đất của dải cũ
    const vay = (ds) => {
      const base = pos.length / 3;
      for (const v of ds) { pos.push(pos[v * 3], pos[v * 3 + 1] - sau, pos[v * 3 + 2]); nor.push(nor[v * 3], nor[v * 3 + 1], nor[v * 3 + 2]); mau.push(mau[v * 3], mau[v * 3 + 1], mau[v * 3 + 2]); }
      for (let k = 0; k + 1 < ds.length; k++) { const a = ds[k], b = ds[k + 1], c = base + k + 1, d = base + k; idx.push(a, b, c, a, c, d, a, c, b, a, d, c); }
    };
    const day = [], tren = [], trai = [], phai = [];
    for (let i = 0; i <= nx; i++) { day.push(i); tren.push(nz * vw + i); }
    for (let j = 0; j <= nz; j++) { trai.push(j * vw); phai.push(j * vw + nx); }
    vay(day); vay(tren); vay(trai); vay(phai);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(mau, 3));
    g.setIndex(idx); g.computeBoundingSphere();
    const m = new THREE.Mesh(g, matDong); m.name = 'mienRong:dat-mo-' + (gan ? 'gan' : 'xa'); m.receiveShadow = true; m.castShadow = false; m.matrixAutoUpdate = false; giu.add(m);
    return m;
  }
  const GAN_R = NHE ? 170 : 260, NGAN_SACH = NHE ? 2.5 : 4, CHO = [];
  let oX = 1e9, oZ = 1e9, oTam = 0;
  S.vung = { o: O_DS.length, gan: 0, xa: 0, cho: 0 };
  const boO = (o, k) => { const m = o[k]; giu.remove(m); m.geometry.dispose(); o[k] = null; S.vung[k]--; };
  function hienO(o) { const g = o.muon === 2 ? o.gan || o.xa : o.muon === 1 ? o.xa || o.gan : null; if (o.gan) o.gan.visible = o.gan === g; if (o.xa) o.xa.visible = o.xa === g; }
  function xetO(x, z, tam) { // ô nào cần mức gần (< GAN_R), mức xa (< tam), ô nào bỏ; xếp hàng chờ dựng theo khoảng cách
    oX = x; oZ = z; oTam = tam; CHO.length = 0;
    for (const o of O_DS) {
      const dc = Math.hypot(Math.max(0, o.x0 - x, x - o.x1), Math.max(0, o.z0 - z, z - o.z1)); o.dc = dc;
      o.muon = dc < GAN_R ? 2 : dc < tam ? 1 : 0;
      if (o.gan && dc > GAN_R + 160) boO(o, 'gan');
      if (o.xa && dc > tam + 250) boO(o, 'xa');
      if ((o.muon === 2 && !o.gan) || (o.muon === 1 && !o.xa)) CHO.push(o);
      hienO(o);
    }
    CHO.sort((a, b) => a.dc - b.dc); S.vung.cho = CHO.length;
  }
  function dungTiep(ms) {
    const t0 = performance.now();
    while (CHO.length && performance.now() - t0 < ms) {
      const o = CHO.shift();
      if (o.muon === 2 && !o.gan) { o.gan = dungO(o, true); S.vung.gan++; } else if (o.muon === 1 && !o.xa) { o.xa = dungO(o, false); S.vung.xa++; }
      hienO(o);
    }
    S.vung.cho = CHO.length;
  }
  S.dungQuanh = (x, z, tam) => { xetO(x, z, tam || oTam || 700); dungTiep(1e9); for (const v of VET) if (!v.m && Math.hypot(x - v.x, z - v.z) < GAN_R + 20) dungVet(v); }; // dựng ngay mọi ô, dải đường quanh (x, z): kiểm thử, đi nhanh (27-di-nhanh.js)
  S.lamMoi = () => { nhip = 0; }; // 2026-12-11 đi nhanh: nhịp 0,4 giây (khối mô hình, dải đường, tải mô hình miền) chạy ngay ở khung sau
  S.hVong = hVong;
  // đường vòng, nhánh, đèo: dải đất theo từng đoạn 100 m (chỉ hiện gần máy quay, nơi đất là lưới mức gần)
  const VET = []; // đợt 3: dựng dần khi tới gần (đường dài hàng chục cây số), không dựng lúc vào game
  S.vetDung = 0;
  const dungVet = (v) => { v.m = loi(v.T, v.w, v.mau, hMR, v.ten, v.s, v.e); S.vetDung++; return v.m; };
  safe('đường vùng đất mở', () => {
    const manh = (T, w, mau, ten, s0, s1) => { for (let s = s0; s < s1 - 0.5; s += 100) { const e = Math.min(s1, s + 100), q = M.diemTai(T, (s + e) / 2); VET.push({ m: null, T, w, mau, ten, s, e, x: q[0], z: q[1] }); } };
    manh(M.VONG_NGOAI, 3.2, 0x8a7a5c, 'vong-ngoai', 0, M.VONG_NGOAI.dai);
    manh(M.VONG_LON, 3.2, 0x8a7a5c, 'vong-lon', 0, M.VONG_LON.dai);
    M.NHANH.forEach((T, i) => manh(T, 2.6, 0x8a7a5c, 'nhanh-' + i, 1.6, T.dai));
    M.CHEO.forEach((T, i) => manh(T, 3.0, 0x8a7a5c, 'cheo-' + i, 1.6, T.dai - 1.6));
    M.LOI_HO.forEach((T, i) => manh(T, 2.2, 0x8f8062, 'loi-ho-' + i, 1.4, T.dai));
    M.DEO.forEach((T, i) => manh(T, 2.8, 0x7d6e52, 'deo-' + i, 1.2, T.dai - 1.6));
    S.vet = VET.length;
  });
  const rv = U.rng(20261212); // bộ số riêng: không đổi chỗ cây, đá của phần trước
  const trongBai = (x, z, m) => { for (const b of M.BAI) if (Math.hypot(x - b.x, z - b.z) < b.r + m) return true; return false; };
  const ganHo = (x, z, k) => { for (const L of M.HO_MO) if (Math.abs(x - L.x) < L.rx * k * 1.2 && Math.abs(z - L.z) < L.rz * k * 1.2 && M.lHoMo(L, x, z) < k) return true; return false; }; // đợt 3
  safe('cây vùng đất mở', () => { // đám rừng (rungMat) và cây lẻ, cả trên sườn vành núi; tránh đường, đèo, bãi phẳng
    const sp = NHE ? 30 : 18, MAX = NHE ? 5000 : 20000, O = M.OUT, ds = [];
    for (let gx = O.x0 + sp / 2; gx < O.x1; gx += sp) for (let gz = O.z0 + sp / 2; gz < O.z1; gz += sp) {
      const x = gx + (rv() - 0.5) * sp * 0.9, z = gz + (rv() - 0.5) * sp * 0.9, a = rv(), b = rv(), c = rv(), e = rv();
      if (!M.ngoai(x, z)) continue;
      const dB = M.dBand(x, z), dO = M.dOut(x, z); if (dB < 22 || dO < 55) continue;
      const nui = sst(20, 50, dB) * (1 - sst(110, 145, dB)) + sst(260, 120, dO) * sst(55, 90, dO); // sườn vành núi trong, chân dãy núi ngoài
      const nguong = M.rungMat(x, z) * 0.85 + 0.012 + 0.34 * nui;
      if (a > nguong + 0.1) continue; // lọc sớm (đợt 3: vùng rộng gấp sáu)
      if (trongBai(x, z, 8) || ganHo(x, z, 1.2)) continue;
      const q = M.hoiDuong(x, z); if (q.dR < 7 || q.dP < 10) continue;
      if (a > nguong + (q.dR < 70 ? 0.1 * (1 - sst(20, 70, q.dR)) : 0)) continue;
      ds.push({ x, z, b, c, e });
    }
    const buoc = Math.max(1, ds.length / MAX); let n = 0; // nhiều hơn mức cho phép thì lấy đều khắp vùng; độ cao chỉ tính cho cây được lấy (M.hN, lún 0,12 m cho khỏi hở chân trên sườn)
    for (let f = 0; f < ds.length; f += buoc) {
      const t = ds[Math.floor(f)], y = M.hN(t.x, t.z) - 0.12; if (y > 115) continue;
      let k, s;
      if (y > 30 || t.b < 0.3) { k = t.c < 0.6 ? 'du' : 'tung'; s = k === 'du' ? 0.85 + t.e * 0.45 : 1.2 + t.e * 0.4; }
      else if (t.b < 0.72) { k = 'vom'; s = 1.05 + t.e * 0.5; }
      else { k = 'tron'; s = 1.0 + t.e * 0.35; }
      CAY.push({ k, x: t.x, y, z: t.z, s, seed: 71000 + n }); if (choPhep(t.x, t.z)) vatCan(t.x, t.z, 0.28 + 0.12 * s); n++;
    }
    S.cayNgoai = n; S.cayNgoaiCho = ds.length;
  });
  safe('đá, hoa, đèn, bia, ghế vùng đất mở', () => {
    const O = M.OUT;
    let nDa = 0;
    const DUONG_DA = [M.VONG_NGOAI, M.VONG_LON, M.VONG_LON, ...M.NHANH, ...M.CHEO, ...M.LOI_HO]; // đợt 3: mọi đường
    for (let i = 0; i < (NHE ? 320 : 900); i++) { // đá rêu: nửa ven đường và lòng đèo, nửa rải trên đồng
      let x, z;
      if (i % 2) { const T = i % 8 === 3 ? M.DEO[(i >> 3) % 3] : DUONG_DA[(i >> 1) % DUONG_DA.length], q = M.diemTai(T, rv() * T.dai), e = (rv() < 0.5 ? -1 : 1) * (3.5 + rv() * 9); x = q[0] - q[3] * e; z = q[1] + q[2] * e; }
      else { x = O.x0 + rv() * (O.x1 - O.x0); z = O.z0 + rv() * (O.z1 - O.z0); }
      if (!M.ngoai(x, z) || M.dOut(x, z) < 120 || (M.dBand(x, z) < 100 && !M.trongDeo(x, z, 14)) || trongBai(x, z, 3) || ganHo(x, z, 1.12)) continue;
      const q = M.hoiDuong(x, z); if (q.dR < 3 || q.dP < 4) continue;
      const s = 0.7 + rv() * 1.3;
      DA_DONG.push({ x, y: hVong(x, z) - 0.12 * s, z, s, sy: 1, yaw: rv() * TAU, d: 1 + ((rv() * 5) | 0) }); if (choPhep(x, z)) vatCan(x, z, 0.55 * s); nDa++;
    }
    S.da += nDa;
    const DONG_HOA = ['cuctrang', 'hoatim', 'bocong', 'lupinxanh', 'cucdo', 'phlox', 'hoachuong', 'cuchong', 'bachhop', 'machmon'];
    let nh = 0;
    const them = (k, x, z, s) => { HOA.push({ k, x, y: null, z, s, yaw: rv() * TAU, thua: nh % 2 === 1 }); nh++; };
    for (const b of M.BAI_GOC) for (let i = 0; i < (NHE ? 5 : 10); i++) { // đám hoa quanh mép bãi (lòng bãi để trống cho việc dựng sau)
      const a = rv() * TAU, r = b.r * (0.85 + rv() * 0.45), cx = b.x + Math.cos(a) * r, cz = b.z + Math.sin(a) * r, k = DONG_HOA[(rv() * DONG_HOA.length) | 0];
      for (let j = 0; j < 6; j++) { const x = cx + (rv() - 0.5) * 3.4, z = cz + (rv() - 0.5) * 3.4; if (M.hoiDuong(x, z).dR < 2.2) continue; them(k, x, z, 0.45 + rv() * 0.3); }
    }
    const DUONG_HOA = [M.VONG_NGOAI, M.VONG_LON, ...M.NHANH, ...M.CHEO, ...M.LOI_HO];
    for (let i = 0; i < (NHE ? 30 : 75); i++) { // đám hoa ven các đường (đợt 3: cả đường mới)
      const T = DUONG_HOA[i % DUONG_HOA.length], q = M.diemTai(T, rv() * T.dai), e = (rv() < 0.5 ? -1 : 1) * (3 + rv() * 5), cx = q[0] - q[3] * e, cz = q[1] + q[2] * e, k = DONG_HOA[(rv() * DONG_HOA.length) | 0];
      for (let j = 0; j < 5; j++) { const x = cx + (rv() - 0.5) * 3.2, z = cz + (rv() - 0.5) * 3.2; if (!M.ngoai(x, z) || M.hoiDuong(x, z).dR < 2.2) continue; them(k, x, z, 0.45 + rv() * 0.3); }
    }
    S.hoa += nh;
    const den = (x, z) => { DEN.push({ x, y: hMR(x, z), z, h: 2.0 }); vatCan(x, z, 0.42); S.den++; };
    const doc = (T, buoc, lech, s0, s1) => { let i = 0; for (let s = s0; s <= s1; s += buoc, i++) { const q = M.diemTai(T, s), e = (i % 2 ? 1 : -1) * lech; den(q[0] - q[3] * e, q[1] + q[2] * e); } };
    for (const T of M.DEO) doc(T, 45, 2.4, 30, T.dai - 25);
    doc(M.VONG_NGOAI, 160, 2.6, 40, M.VONG_NGOAI.dai - 40);
    doc(M.VONG_LON, 220, 2.6, 60, M.VONG_LON.dai - 60); // đợt 3
    for (const T of M.NHANH) doc(T, T.loai === 'noi' ? 120 : 90, 2.3, 60, T.dai - 50);
    for (const T of M.CHEO) doc(T, 160, 2.4, 50, T.dai - 50);
    const biaDeo = (T, x0, z0, dong) => { const q = M.diemTai(T, M.gan(T, x0, z0, {}).s); bia(q[0] - q[3] * 3.3, q[1] + q[2] * 3.3, q[0], q[1], dong, 1.9, 0.95); };
    biaDeo(M.DEO[0], 408.2, -205, ['ĐÈO BẮC', 'Qua vành núi ra đồng cỏ phía Bắc', 'và đường vòng quanh vùng đất mở']);
    biaDeo(M.DEO[1], 461.5, 205, ['ĐÈO NAM', 'Qua vành núi ra đồng cỏ phía Nam', 'và đường vòng quanh vùng đất mở']);
    biaDeo(M.DEO[2], 590, 57.5, ['ĐÈO ĐÔNG', 'Qua vành núi ra đồi cỏ phía Đông', 'và đường vòng quanh vùng đất mở']);
    for (const b of M.BAI_GOC) { // cuối mỗi nhánh: bia, hai đèn, hai ghế đá
      const P = M.NHANH[b.nhanh].p, a = P[P.length - 2], e = P[P.length - 1], l = Math.hypot(e[0] - a[0], e[1] - a[1]), ux = (e[0] - a[0]) / l, uz = (e[1] - a[1]) / l;
      const sx = e[0] + ux * 6, sz = e[1] + uz * 6;
      bia(sx, sz, e[0] - ux * 10, e[1] - uz * 10, [b.ten.toUpperCase(), b.tho], 1.9, 0.8);
      for (const s of [-1, 1]) den(sx - uz * 2.6 * s, sz + ux * 2.6 * s);
      for (const s of [-1, 1]) { const gx = e[0] - uz * 9 * s, gz = e[1] + ux * 9 * s; GHE.push({ x: gx, y: hMR(gx, gz), z: gz, s: 1, yaw: Math.atan2(e[0] - gx, e[1] - gz) }); vatCan(gx, gz, 0.75); }
    }
    // đợt 3: bia đầu bốn đường chéo
    M.CHEO.forEach((T) => { const q = M.diemTai(T, 18); bia(q[0] - q[3] * 3.4, q[1] + q[2] * 3.4, q[0], q[1], ['ĐƯỜNG RA GÓC ' + T.ten.toUpperCase(), 'Lên đường vòng lớn', 'tới Bãi ' + T.ten], 1.9, 0.95); });
    let nLieu = 0;
    for (const L of M.HO_MO) { // đợt 3: cuối lối ra hồ có bia, hai đèn, hai ghế nhìn ra hồ; liễu quanh bờ; một vịnh sen trước chỗ ngắm
      const P = L.loi.p, a = P[P.length - 2], e = P[P.length - 1], l = Math.hypot(e[0] - a[0], e[1] - a[1]), ux = (e[0] - a[0]) / l, uz = (e[1] - a[1]) / l;
      bia(e[0] - uz * 5.5, e[1] + ux * 5.5, e[0] - ux * 8, e[1] - uz * 8, [L.ten.toUpperCase(), L.tho], 1.9, 0.8);
      for (const s of [-1, 1]) den(e[0] - uz * 3 * s - ux * 2, e[1] + ux * 3 * s - uz * 2);
      for (const s of [-1, 1]) { const gx = e[0] + ux * 4 - uz * 4.5 * s, gz = e[1] + uz * 4 + ux * 4.5 * s; GHE.push({ x: gx, y: hMR(gx, gz), z: gz, s: 1, yaw: Math.atan2(L.x - gx, L.z - gz) }); vatCan(gx, gz, 0.75); }
      const lv = M.mucHo(L), w = (g) => 1 + 0.09 * Math.sin(3 * g + L.p) + 0.05 * Math.sin(5 * g + 2.1 * L.p), diem = (g, r) => [L.x + L.rx * r * w(g) * Math.cos(g), L.z + L.rz * r * w(g) * Math.sin(g)];
      for (let i = 0; i < (NHE ? 14 : 34); i++) {
        const [x, z] = diem(rv() * TAU, 1.1 + rv() * 0.2); if (M.hoiDuong(x, z).dR < 8 || trongBai(x, z, 4)) continue;
        LIEU.push({ x, y: hMR(x, z) - 0.05, z, s: 0.78 + rv() * 0.25, yaw: rv() * TAU }); vatCan(x, z, 0.4); nLieu++;
      }
      const vinh = Math.atan2((e[1] - L.z) / L.rz, (e[0] - L.x) / L.rx);
      for (let i = 0; i < (NHE ? 30 : 80); i++) {
        const [x, z] = diem(vinh + (rv() - 0.5) * 0.9, 0.66 + rv() * 0.26), s = 1.1 + rv() * 0.8;
        SEN.la.push({ x, y: lv + 0.015, z, s, yaw: rv() * TAU });
        if (i % 7 === 0) SEN.hoa.push({ x: x + 0.3, y: lv + 0.02, z: z - 0.2, s: 1.1 + rv() * 0.4, yaw: rv() * TAU });
        else if (i % 9 === 0) SEN.nu.push({ x: x - 0.2, y: lv - 0.05, z: z + 0.3, s: 0.9 + rv() * 0.3, yaw: rv() * TAU });
      }
    }
    S.lieuNgoai = nLieu;
  });

  // =====================================================================
  //  NÚT ĐƯỜNG TỰ ĐI
  // =====================================================================
  safe('nút đường', () => {
    const nav = G.nav; if (!nav || !nav.add) return;
    let n = 0; const nut = (x, z) => { nav.add(x, z, 'mr' + n++); };
    const doc = (T, buoc, s0 = 0, s1 = T.dai) => { for (let s = s0; s < s1; s += buoc) { const q = M.diemTai(T, s); nut(q[0], q[1]); } const q = M.diemTai(T, s1); nut(q[0], q[1]); };
    // nút dày (8–12 m): dây cung giữa hai nút ở khúc cong phải còn nằm trong dải đi được (± 2,7 m) và tránh đèn đá hai bên đường
    nut(80.6, -3.4); doc(M.loiDong, 12, 4);
    doc(DUONG_RUNG, 10); doc(VONG_HO, 10); doc(DUONG_NUI, 9); nut(M.NUI.x + 3.2, M.NUI.z + 2.5);
    nut(-70, -3.4); doc(M.loiTay, 8, 4); doc(M.HEM, 9); doc(LOI_CHAO, 8); nut(M.DAO.x + 4.2, M.DAO.z);
    S.nut = n;
    // danh sách "Đi tới" (00-core.js) và bản đồ (26-ban-do.js chỉ vẽ điểm trong khung bản đồ)
    const PL = W.places || (W.places = []), qh = M.diemTai(VONG_HO, 6);
    PL.push({ label: 'Rừng Thiền Lâm', desc: 'Qua cổng đông sân Tàng Kinh Các, theo đường bờ ruộng vào rừng', icon: 'walk', x: 163, z: -3.2 },
      { label: 'Hồ Tĩnh Tâm', desc: 'Hồ lớn giữa rừng, lối dạo quanh hồ, sen và liễu ven bờ', icon: 'lotus', x: qh[0], z: qh[1] },
      { label: 'Đỉnh Linh Thứu', desc: 'Đường mòn gấp khúc lên đỉnh núi, tượng Bồ Tát đứng nhìn xuống hồ', icon: 'stupa', x: M.NUI.x + 3.2, z: M.NUI.z + 2.5 },
      { label: 'Cõi U Minh', desc: 'Qua cổng tây vườn Địa Tạng, cầu đá qua sông và hẻm núi lửa xuống lòng chảo dung nham', icon: 'gate', x: -370, z: -16.4 },
      { label: 'Đài Địa Tạng', desc: 'Qua cầu Nại Hà ra đảo đá giữa hồ dung nham, nơi tượng Bồ Tát Địa Tạng', icon: 'lotus', x: M.DAO.x + 4.2, z: M.DAO.z });
  });
  safe('nút đường vùng đất mở', () => { // đèo mỗi 10 m (lòng đèo hẹp), đường vòng mỗi 20 m, nhánh mỗi 15 m; nút đầu đèo nối với nút lối dạo quanh hồ
    const nav = G.nav; if (!nav || !nav.add) return;
    let n = 0; const nut = (x, z) => { nav.add(x, z, 'mrv' + n++); };
    for (const T of M.DEO) { for (let s = 10; s < T.dai - 4; s += 10) { const q = M.diemTai(T, s); nut(q[0], q[1]); } const e = T.p[T.p.length - 1]; nut(e[0], e[1]); }
    for (let s = 0; s < M.VONG_NGOAI.dai - 10; s += 20) { const q = M.diemTai(M.VONG_NGOAI, s); nut(q[0], q[1]); }
    for (const T of M.NHANH) { const b = T.loai === 'noi' ? 22 : 15; for (let s = T.loai === 'noi' ? 12 : 15; s < T.dai - 4; s += b) { const q = M.diemTai(T, s); nut(q[0], q[1]); } const e = T.p[T.p.length - 1]; nut(e[0], e[1]); }
    const nL = Math.round(M.VONG_LON.dai / 25), bL = M.VONG_LON.dai / nL; // đợt 3: đường vòng lớn đều 25 m (chỗ khép vòng không hở quá 34 m)
    for (let i = 0; i < nL; i++) { const q = M.diemTai(M.VONG_LON, i * bL); nut(q[0], q[1]); }
    for (const T of [...M.CHEO, ...M.LOI_HO]) { const b = T.ho ? 16 : 22; for (let s = 12; s < T.dai - 4; s += b) { const q = M.diemTai(T, s); nut(q[0], q[1]); } const e = T.p[T.p.length - 1]; nut(e[0], e[1]); }
    S.nutNgoai = n;
    const PL = W.places || (W.places = []);
    for (const b of M.BAI_GOC) PL.push({ label: b.ten, desc: b.mo, icon: 'walk', x: b.x, z: b.z });
    for (const L of M.HO_MO) { const e = L.loi.p[L.loi.p.length - 1]; PL.push({ label: L.ten, desc: L.mo, icon: 'lotus', x: e[0], z: e[1] }); } // đợt 3
  });

  // =====================================================================
  //  MÔ HÌNH TẢI VỀ: rải theo khối 100 m (máy tự bỏ khối ngoài khung nhìn, khối xa thì ẩn)
  // =====================================================================
  const taiGLB = (url) => {
    if (W.ext && W.ext.taiGLB) return W.ext.taiGLB(url);
    return Promise.reject(new Error('chưa có bộ tải GLB dùng chung (18-ban-tho-quet.js)'));
  };
  const f32 = (g) => {
    for (const k of ['position', 'normal', 'uv']) {
      const a = g.getAttribute(k); if (!a || (a.array instanceof Float32Array && !a.normalized && !a.isInterleavedBufferAttribute)) continue;
      const n = a.count, s = a.itemSize, o = new Float32Array(n * s);
      for (let i = 0; i < n; i++) { o[i * s] = a.getX(i); if (s > 1) o[i * s + 1] = a.getY(i); if (s > 2) o[i * s + 2] = a.getZ(i); if (s > 3) o[i * s + 3] = a.getW(i); }
      g.setAttribute(k, new THREE.BufferAttribute(o, s));
    }
    return g;
  };
  function layPhan(gltf, ten) {
    const root = gltf.scene || (gltf.scenes && gltf.scenes[0]); if (!root) return null;
    root.updateMatrixWorld(true);
    const ds = []; root.traverse((o) => { if (o.isMesh && (o.name === ten || (o.parent && o.parent.name === ten))) ds.push(o); });
    return ds.map((m) => { const g = f32(m.geometry.clone()); g.applyMatrix4(m.matrixWorld); g.computeBoundingSphere(); return { geo: g, mat: m.material }; });
  }
  const KHOI = [], _P = new THREE.Vector3(), _Q = new THREE.Quaternion(), _S = new THREE.Vector3(), _M = new THREE.Matrix4(), _UP = new THREE.Vector3(0, 1, 0);
  function rai(ds, phan, o) {
    const nhom = new Map();
    for (const d of ds) { const k = Math.floor(d.x / 100) + ':' + Math.floor(d.z / 100); let a = nhom.get(k); if (!a) nhom.set(k, (a = [])); a.push(d); }
    for (const a of nhom.values()) {
      let cx = 0, cz = 0; for (const d of a) { cx += d.x; cz += d.z; } cx /= a.length; cz /= a.length;
      for (const p of phan) {
        const im = new THREE.InstancedMesh(p.geo, p.mat, a.length);
        a.forEach((d, i) => { _P.set(d.x, d.y, d.z); _Q.setFromAxisAngle(_UP, d.yaw || 0); _S.set(d.s * (d.sx || 1), d.s * (d.sy || 1), d.s * (d.sx || 1)); _M.compose(_P, _Q, _S); im.setMatrixAt(i, _M); });
        im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.castShadow = !!o.bong; im.receiveShadow = true; im.name = 'mienRong:' + o.ten; im.matrixAutoUpdate = false; im.updateMatrix();
        giu.add(im); KHOI.push({ im, x: cx, z: cz, xa: o.xa || 220 });
      }
    }
  }
  const theoDang = (ds, nDang) => { const out = []; for (let k = 1; k <= nDang; k++) out.push(ds.filter((d) => (d.d || 1) === k)); return out; };
  const VIEC = { dong: [], tay: [] }, xong = { dong: false, tay: false };
  const viec = (vung, ten, f) => VIEC[vung].push({ ten, f });
  const tep = (ten) => (S.tep[ten] = S.tep[ten] || { state: 'idle', error: null });
  viec('dong', 'da-canh', async () => {
    const gl = await taiGLB('assets/mo-hinh/' + (NHE ? 'da-canh-nhe' : 'da-canh') + '.glb'), dang = theoDang(DA_DONG, 5), dangT = theoDang(DA_TAY, 5);
    for (let k = 1; k <= 5; k++) {
      const ph = layPhan(gl, 'da_' + k + '_x_da'); if (!ph || !ph.length) continue;
      const reu = ph.map((p) => { const m = p.mat.clone(); if (G.beMat && G.beMat.reuGLB) safe('rêu đá', () => G.beMat.reuGLB(m, 'mienRong:da')); return { geo: p.geo, mat: m }; });
      const den = ph.map((p) => { const m = new THREE.MeshStandardMaterial({ map: p.mat.map || null, normalMap: p.mat.normalMap || null, color: 0x4a4542, roughness: 0.93, metalness: 0 }); m.name = 'mienRong:da-bazan'; return { geo: p.geo, mat: m }; }); // vật liệu mới: không dính rêu của đá vườn
      if (dang[k - 1].length) rai(dang[k - 1], reu, { ten: 'da-reu', bong: true, xa: 220 });
      if (dangT[k - 1].length) rai(dangT[k - 1], den, { ten: 'da-bazan', bong: true, xa: 260 });
    }
  });
  viec('dong', 'duong-xi', async () => {
    const gl = await taiGLB('assets/mo-hinh/' + (NHE ? 'duong-xi-nhe' : 'duong-xi') + '.glb'), dang = theoDang(XI, 4);
    for (let k = 1; k <= 4; k++) { const ph = layPhan(gl, 'duongxi_' + k + '_g'); if (ph && ph.length && dang[k - 1].length) rai(dang[k - 1], ph, { ten: 'duong-xi', bong: false, xa: NHE ? 60 : 95 }); }
  });
  viec('dong', 'lieu', async () => {
    const gl = await taiGLB('assets/mo-hinh/' + (NHE ? 'lieu-nhe' : 'lieu') + '.glb');
    const ph = [].concat(layPhan(gl, 'lieu_1_x_than') || [], layPhan(gl, 'lieu_1_x_la') || []); if (ph.length && LIEU.length) rai(LIEU, ph, { ten: 'lieu', bong: true, xa: 320 });
  });
  viec('dong', 'sen', async () => {
    const gl = await taiGLB('assets/mo-hinh/' + (NHE ? 'sen-ho-nhe' : 'sen-ho') + '.glb');
    for (const [k, ds] of [['la', SEN.la], ['hoa', SEN.hoa], ['nu', SEN.nu]]) { const ph = layPhan(gl, k); if (ph && ph.length && ds.length) rai(ds, ph, { ten: 'sen-' + k, bong: false, xa: 200 }); }
  });
  viec('dong', 'ghe-da', async () => {
    const gl = await taiGLB('assets/mo-hinh/' + (NHE ? 'ghe-da-nhe' : 'ghe-da') + '.glb'), ph = layPhan(gl, 'ghe_1_x_da'); if (ph && ph.length) rai(GHE, ph, { ten: 'ghe-da', bong: true, xa: 160 });
  });
  async function datTuong(url, h, x, y, z, yaw, doiMat, ten) {
    const gl = await taiGLB(url), root = (gl.scene || gl.scenes[0]).clone(true);
    root.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(root), sz = bb.getSize(new THREE.Vector3()), k = h / Math.max(1e-6, sz.y), g = new THREE.Group();
    root.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
    g.add(root); g.scale.setScalar(k); g.position.set(x, y, z); g.rotation.y = yaw; g.name = 'mienRong:' + ten;
    root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; if (doiMat) o.material = doiMat(o.material); } });
    giu.add(g); return g;
  }
  viec('dong', 'bo-tat-dung', () => datTuong('assets/mo-hinh/' + (NHE ? 'bo-tat-dung-nhe' : 'bo-tat-dung') + '.glb', 4.6, M.NUI.x, M.NUI.dinh + 1.1, M.NUI.z, Math.atan2(M.HO.x - M.NUI.x, M.HO.z - M.NUI.z), null, 'bo-tat-dinh-nui'));
  let quang = null;
  viec('tay', 'dia-tang', async () => {
    const h = 7.2, y0 = M.DAO.y + 1.3;
    await datTuong('assets/mo-hinh/dia-tang.glb', h, M.DAO.x, y0, M.DAO.z, PI / 2, (m) => {
      const n = m.clone(); if (n.color) n.color.multiply(C3(0xfff0c8)).multiplyScalar(1.25);
      if ('metalness' in n) { n.metalness = 0.5; n.roughness = 0.45; }
      if (n.emissive) { n.emissive.setRGB(0.32, 0.2, 0.06); n.emissiveIntensity = 0.45; }
      return n;
    }, 'dia-tang-dao');
    // quầng sáng sau đầu (cộng sáng, nhịp chậm)
    const tex = U.canvasTex(256, 256, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,230,160,0.95)'); gr.addColorStop(0.45, 'rgba(255,190,90,0.45)'); gr.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
    quang = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 3.6), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    quang.position.set(M.DAO.x - 0.55, y0 + h * 0.77, M.DAO.z); quang.rotation.y = PI / 2; quang.name = 'mienRong:quang-dia-tang'; giu.add(quang);
  });

  S.tai = (vung) => chay(vung); // kiểm thử: tải mô hình của một miền ngay ('dong' / 'tay')
  async function chay(vung) {
    if (xong[vung]) return; xong[vung] = true;
    for (const v of VIEC[vung]) {
      const t = tep(v.ten); if (t.state !== 'idle') continue;
      t.state = 'loading';
      try { await v.f(); t.state = 'ready'; } catch (e) { t.state = 'failed'; t.error = String((e && e.message) || e); console.warn('[miền rộng] tải ' + v.ten + ':', e); }
    }
  }

  // =====================================================================
  //  MỖI KHUNG HÌNH: thời gian shader, màu nước, ẩn khối xa, tải theo chỗ đứng, sương đỏ trong chảo
  // =====================================================================
  const sg = { c: new THREE.Color(), n: 0, f: 0, ok: false }, daDat = { c: new THREE.Color(), n: -1, f: -1 }, DO_SUONG = C3(0x3b1a12), _v = new THREE.Vector2();
  let nhip = 0, hien = true;
  S.show = (on) => { hien = !!on; giu.visible = hien; };
  G.onUpdate((dt, t) => {
    uT.value += Math.min(0.1, dt || 0);
    if (nuocGoc) { matHo.color.copy(nuocGoc.color); if (nuocGoc.emissive) matHo.emissive.copy(nuocGoc.emissive); }
    if (G.renderer) { G.renderer.getDrawingBufferSize(_v); uCo.value = _v.y * 0.9; }
    const cp = G.camera && G.camera.position, pp = G.player && G.player.pos;
    nhip -= dt || 0;
    if (nhip <= 0 && cp) {
      nhip = 0.4;
      for (const k of KHOI) k.im.visible = Math.hypot(cp.x - k.x, cp.z - k.z) < k.xa + 72;
      let nv = 0; // đợt 3: dải đường dựng dần, tối đa bốn đoạn mỗi lần xét
      for (const v of VET) { const on = Math.hypot(cp.x - v.x, cp.z - v.z) < GAN_R + 20; if (on && !v.m && nv < 4) { dungVet(v); nv++; } if (v.m) v.m.visible = on; }
      if (!TIET_KIEM) {
        const px = pp ? pp.x : cp.x;
        if (!xong.dong && (px > 40 || t > 45)) chay('dong');
        if (!xong.tay && (px < -40 || t > 50)) chay('tay');
      }
      if (quang) quang.material.opacity = 0.75 + 0.2 * Math.sin(uT.value * 0.9);
    }
    // sương theo chỗ máy quay: miền đông (rừng, hồ, núi) nhìn xa hơn (sương lùi ra khoảng 2,3 lần); trong chảo U Minh ngả đỏ và gần lại.
    // 05-world.js đặt lại sương theo giờ: chỉ lấy làm gốc khi giá trị khác lần mình đặt. Hàm này chạy sau cùng (thứ tự 9500) để không bị ghi đè trước khi vẽ
    const fog = scene.fog;
    if (fog && cp) {
      if (!sg.ok || !fog.color.equals(daDat.c) || fog.near !== daDat.n || fog.far !== daDat.f) { sg.c.copy(fog.color); sg.n = fog.near; sg.f = fog.far; sg.ok = true; }
      let kH = 0, kE = 0;
      if (cp.x < -280) { const u = M.uChao(cp.x, cp.z); kH = Math.max(1 - sst(70, 112, u), (1 - sst(6, 20, M.gan(M.HEM, cp.x, cp.z, o7).d)) * sst(-290, -340, cp.x) * 0.8); }
      else if (cp.x > 150 && Math.abs(cp.z) < 300) kE = sst(160, 300, cp.x);
      if (M.ngoai(cp.x, cp.z)) kE = Math.max(kE, sst(0, 60, M.dBand(cp.x, cp.z))); // vùng đất mở: nhìn xa như miền đông
      if (kH > 0.001 || kE > 0.001 || fog.near !== sg.n || fog.far !== sg.f || !fog.color.equals(sg.c)) {
        const n0 = sg.n * (1 + 1.5 * kE), f0 = sg.f * (1 + 1.3 * kE);
        fog.color.copy(sg.c).lerp(DO_SUONG, 0.72 * kH); fog.near = n0 + (14 - n0) * kH; fog.far = f0 + (175 - f0) * kH;
        daDat.c.copy(fog.color); daDat.n = fog.near; daDat.f = fog.far;
      }
      // đợt 3: nửa dưới quả cầu trời (màu bot của 05-world.js, đặt lại mỗi khung ở thứ tự 5) ngả về màu sương khi ở vùng đất mở hay ở cao,
      // vì từ đỉnh núi nhìn ra, quá tầm ô đất đã dựng là trời phía dưới chân trời
      const sU = W.skyU, kB = Math.max(kE, sst(40, 110, cp.y));
      if (sU && sU.bot && kB > 0.001) sU.bot.value.lerp(fog.color, kB);
    }
    // vùng đất mở: xét lại ô đất khi máy quay đi quá 10 m hoặc tầm sương đổi; dựng dần trong vài mili giây mỗi khung hình
    if (cp) {
      // 2026-12-12: có sương núi (00-core.js) thì núi xa không còn chìm hẳn ở fog.far: dựng đất tới tầm sương núi phủ kín (900 m, máy nhẹ 560 m), không thì cây đá trôi trên trời
      const SN = G.suongNui, tam = SN && SN.ok ? SN.tam : Math.max(300, Math.min(NHE ? 560 : 900, (fog ? fog.far : 600) + 80));
      if (Math.abs(cp.x - oX) + Math.abs(cp.z - oZ) > 10 || Math.abs(tam - oTam) > 40) xetO(cp.x, cp.z, tam);
      if (CHO.length) dungTiep(NGAN_SACH);
    }
  }, 9500);
  S.diDuoc = diDuoc; // kiểm thử
  S.state = 'ready';
}
