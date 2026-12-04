// =====================================================================
//  HOA CỎ VƯỜN QUAN ÂM — CÚC TRẮNG, CÚC DẠI, DƯƠNG XỈ, CỎ THUỐC, BÁCH (2026-12-03)
//  Chủ chùa gửi năm mô hình trên Sketchfab và bảo: "sửa và thêm các loài hoa (nếu phù hợp) vào trong vườn quan âm".
//  Cả năm đều hợp một khu vườn chùa nên đều dùng, mỗi loài một việc:
//      cúc trắng thân cao  "Daisy models pack (realistic, optimized)" — LOLIPOP, CC BY 4.0        → hoa-cuc.glb      (loài 'cuc': 3 cành lẻ, 3 khóm nhỏ, 3 khóm lớn)
//      cúc dại mọc thấp    "Daisies" — evolveduk, CC BY 4.0                                         → hoa-cuc-dai.glb  (loài 'cucdai': 4 khóm)
//      dương xỉ            "fern grass 01" — POLYSCAN, CC BY 4.0                                    → duong-xi.glb     (loài 'duongxi': 4 bụi)
//      ba cây thuốc        "Dock, brookmint, valerian three medicinal plants" — LadyIReyna,
//                          CC BY-NC 4.0 (KHÔNG dùng cho mục đích thương mại)                       → co-thuoc.glb     (loài 'chutchit', 'bachha', 'nulang')
//      cây bách            "Low Poly Trees Free" — Nicholas-3D, CC BY 4.0                           → cay-bach.glb     (loài 'bach': 3 dáng, thân + lá)
//  Mỗi tệp có bản máy tính và bản nhẹ (thêm đuôi -nhe: máy cảm ứng / đồ hoạ thấp), mỗi dáng hai mức chi tiết: g (gần) và x (xa, vài tấm phẳng).
//  Lệnh dựng tệp: tests-local/hoa-tools (tách từng cây khỏi cảnh gốc, giảm số mặt, ghép ảnh bề mặt, chỉnh pháp tuyến, đổi cỡ ra mét).
//  CHỖ TRỒNG (buildHoaQuanAm → G.hoaDat, toạ độ thế giới, tất định theo hạt giống nên ai chơi cũng thấy cùng một vườn hoa):
//      sân cổng        hai đám cúc trắng sau đôi luống huệ, dương xỉ viền cửa rừng trúc
//      lối rừng trúc   dương xỉ nhỏ ở chân hai hàng rào, bụi lớn trên bờ đất sau rào, quanh khoảng trống "Lắng nghe" và dọc hai mép ngoài của rừng
//      hồ Cam Lồ       bạc hà nước và nữ lang từng cụm ngoài vòng lối lát, cúc dại sát mép lối, dương xỉ dưới gốc liễu và giữa đá trên đảo
//      lối Ứng Thân    vòng cúc dại quanh bồn huệ tròn, sáu đám cúc trắng trên thảm cỏ, dương xỉ dưới gốc cây; nữ lang, bạc hà nước sau ba ghế đá
//      thảm cỏ bắc và vườn cây   bốn + năm đám cúc trắng, chút chít điểm mép đám, dương xỉ dưới gốc cây, cỏ thuốc sau ghế đá
//      sân bia Đại Bi  cúc dại viền hai mép sân, chút chít và nữ lang ở hai góc phía hồ
//      núi Quan Âm     SƯỜN NÚI ĐẦY CÚC TRẮNG hai bên bậc đá (dày nhất ở sườn tây nhìn từ bậc lên), chỗ dốc và dưới gốc cây là dương xỉ, điểm chút chít;
//                      chín cây bách quanh sân đỉnh (sau lưng và hai bên Quan Âm Các)
//      núi tháp        (2026-12-03, đêm) sườn thoải có cúc trắng, cúc dại, dương xỉ như núi Quan Âm nhưng thưa hơn (nửa tây dày hơn nửa đông); vách đá,
//                      hai vai đá bên khe bậc để trơ. Khối trồng này đứng CUỐI CÙNG nên các khóm cũ không đổi chỗ. Hàng có nui = 2 (núi Quan Âm: nui = 1).
//  Hoa cỏ KHÔNG phải vật cản, không có nút dẫn đường: người chơi và khách đi qua được. Hàng có thua = 1 (một nửa) bị bỏ ở bản nhẹ.
//  ĐỘ CAO: thảm cỏ y 0; bờ đất rừng trúc theo W.rungTruc.dat; sườn núi theo lưới độ cao 1 m của 19-nui-quan-am.js / 19-nui-thap.js và NGHIÊNG theo mặt dốc; khi mô hình núi
//  tải xong, gốc từng khóm trên núi được đặt lại theo mặt núi thật cho khỏi chìm, khỏi lơ lửng (các tam giác của núi xếp một lần vào ô lưới 2 m, mỗi khóm
//  chỉ thử vài tam giác trong ô của nó; KHÔNG dùng tia chiếu của three: một tia thử đủ 30 nghìn tam giác mất ≈ 8 ms, nghìn khóm làm máy chậm hẳn lúc mới vào).
//  BỘ TẢI (installHoaVuon): năm tệp tải lần lượt, 4 giây sau khi game chạy; tệp nào lỗi thử lại một lần sau 45 giây bằng bản nhẹ, vẫn lỗi thì bỏ loài ấy
//  (một dòng console.warn) — đây là phần thêm vào nên không có bản dựng bằng mã. Máy bật "tiết kiệm dữ liệu" thì không tải.
//  Mỗi loài × dáng × mức × phần là một InstancedMesh; mức chi tiết xét TỪNG KHÓM theo khoảng cách tới máy quay (gần hơn T.gan mét: mức g; xa hơn T.xa: không vẽ),
//  máy quay đi quá CFG.buoc mét mới xét lại. Hoa cỏ không đổ bóng (nhận bóng), cây bách có đổ bóng. Thân lá đung đưa nhẹ trong gió (máy bật "giảm chuyển động": đứng yên).
//  Trạng thái: G.world.hoaVuon = { state: 'idle' | 'loading' | 'ready' | 'failed' | 'skipped', tep: { <tên tệp>: { state, url, error, count } }, count, tris, gan,
//  dem (số hàng mỗi loài), show(bool), lod(force, at), credit, cfg }. Ghi công năm tác giả ở cuối bảng Cài đặt (chỉ những tệp đã tải được).
// =====================================================================
function buildHoaQuanAm(G) {
  const { util: U, world: W } = G, col = G.collide;
  const QS = typeof QA_SITE !== 'undefined' ? QA_SITE : null, QV = W && W.quanAmVien;
  if (!QS || !QV || !QV.surfaceAt || !col || !U || G.hoaDat) return;
  const DAT = (G.hoaDat = []);
  const K = QS.court, HO = QS.ho, RU = QS.rung, NU = QS.nui, RT = W.rungTruc || null, NV = W.nuiQuanAm || null;
  const TAU = Math.PI * 2, DO = Math.PI / 180;
  const r = U.rng(60123), rr = (a, b) => a + (b - a) * r();
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[hoa vườn]', name, e); if (G.errors) G.errors.push('Hoa vườn Quan Âm/' + name + ': ' + (e && e.message)); } };

  // ---------- đồ dùng chung: vật cản trong vườn (lọc một lần), lối lát, khoảng cách giữa các khóm, độ cao ----------
  const CAN = col.list.filter((c) => (c.t === 1 ? c.x1 > K.x0 - 1 && c.x0 < K.x1 + 1 && c.z1 > K.z0 - 1 && c.z0 < K.z1 + 1 : c.x > K.x0 - 3 && c.x < K.x1 + 3 && c.z > K.z0 - 3 && c.z < K.z1 + 3));
  const vuong = (x, z, rad, bo) => { // true: chạm một vật cản (bo: các nhãn bỏ qua)
    for (const c of CAN) {
      if (bo && bo[c.tag]) continue;
      if (c.t === 1) { if (x > c.x0 - rad && x < c.x1 + rad && z > c.z0 - rad && z < c.z1 + rad) return true; }
      else { const R = (c.t === 2 ? Math.max(c.rx, c.rz) : c.r) + rad, dx = x - c.x, dz = z - c.z; if (dx * dx + dz * dz < R * R) return true; }
    }
    return false;
  };
  const sf = (x, z) => QV.surfaceAt(x, z) === 'stone';
  const lat = (x, z, le) => sf(x, z) || sf(x + le, z) || sf(x - le, z) || sf(x, z + le) || sf(x, z - le); // true: trên lối lát (hoặc cách mép lối dưới le mét)
  const NX = RU.nghe[0], NZ = RU.nghe[1], ZRB = RU.z - RU.rao;
  const cachTrong = (x, z) => Math.min(Math.hypot(Math.max(0, Math.abs(x - NX) - 0.8), Math.max(0, NZ - z, z - ZRB)), Math.max(0, Math.hypot(x - NX, z - NZ) - 2.3)); // như 19-rung-truc.js: cách mép khoảng trống "Lắng nghe" và lối đá vào
  const NT = W.nuiThap || null;   // núi tháp (19-nui-thap.js, 2026-12-03): ngoài phạm vi của nó y() trả 0, nên lấy số lớn hơn trong hai núi
  const cao = (x, z) => (RT && x >= RU.x0 && x <= RU.x1 && z >= RU.bac && z <= RU.nam ? RT.dat(x, z) : Math.max(NV && NV.y ? NV.y(x, z) : 0, NT && NT.y ? NT.y(x, z) : 0));
  const O = new Map(), okey = (x, z) => Math.floor(x / 2) * 4096 + Math.floor(z / 2);   // sổ các khóm đã trồng, ô 2 m
  const gan = (x, z, b) => { // true: sát một khóm đã trồng (hai vòng chân chạm nhau)
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const L = O.get(okey(x + i * 2, z + j * 2)); if (!L) continue;
      for (const q of L) { const d = b + q[2], dx = q[0] - x, dz = q[1] - z; if (dx * dx + dz * dz < d * d) return true; }
    }
    return false;
  };
  const SO = {};
  const them = (loai, x, z, o) => { // ghi một khóm vào sổ. o: { s, b (bán kính chân), dang, y, chim, nui, nga, giu }
    o = o || {};
    const n = (SO[loai] = (SO[loai] || 0) + 1), chim = o.chim != null ? o.chim : 0.02, b = o.b || 0.3;
    const row = { loai, x, y: (o.y != null ? o.y : cao(x, z)) - chim, z, s: o.s || 1, yaw: rr(0, TAU), seed: 100 + DAT.length };
    if (o.dang != null) row.dang = o.dang;
    if (o.nui) { row.nui = o.nui === 2 ? 2 : 1; row.c = chim; }   // 1: núi Quan Âm, 2: núi tháp (đặt lại độ cao theo mô hình của đúng ngọn núi ấy)
    if (o.nga) row.nga = o.nga;
    if (n % 2 === 0 && !o.giu) row.thua = 1;
    DAT.push(row);
    const k = okey(x, z); let L = O.get(k); if (!L) O.set(k, (L = [])); L.push([x, z, b]);
    return row;
  };
  const thu = (loai, x, z, o) => { // thử trồng trên thảm cỏ: trong lòng vườn, không trên lối lát, không chạm vật cản, không sát khóm khác
    const b = o.b || 0.3;
    if (!(x > K.x0 + 0.6 && x < K.x1 - 0.6 && z > K.z0 + 0.6 && z < K.z1 - 0.6)) return false;
    if (lat(x, z, o.le != null ? o.le : b + 0.15)) return false;
    if (vuong(x, z, o.can != null ? o.can : b * 0.6 + 0.12, o.bo)) return false;
    if (gan(x, z, b)) return false;
    them(loai, x, z, o); return true;
  };
  const dam = (loai, cx, cz, rx, rz, n, o) => { // một đám hình bầu dục, dày ở giữa; o là hàm của khoảng cách tới tâm (0…1) hoặc một bộ số cố định
    let da = 0;
    for (let t = 0; t < n * 7 && da < n; t++) {
      const a = rr(0, TAU), d = Math.pow(r(), 0.7);
      if (thu(loai, cx + Math.cos(a) * d * rx, cz + Math.sin(a) * d * rz, typeof o === 'function' ? o(d) : Object.assign({}, o))) da++;
    }
    return da;
  };
  // cúc trắng: giữa đám là khóm lớn (dáng 7–9), ra ngoài là khóm nhỏ (4–6) rồi cành lẻ (1–3)
  const CUC = (d) => (d < 0.5 ? { dang: [7, 8, 9], b: 0.38, s: rr(1.0, 1.25) } : d < 0.85 ? { dang: [4, 5, 6], b: 0.27, s: rr(1.0, 1.3) } : { dang: [1, 2, 3], b: 0.14, s: rr(1.0, 1.4) });
  const DAI = () => ({ b: 0.26, s: rr(0.95, 1.35) });
  const XI = (a, b) => ({ b: 0.34, s: rr(a, b) });
  const THUOC = { chutchit: () => ({ b: 0.42, s: rr(0.8, 1.05) }), bachha: () => ({ b: 0.1, s: rr(0.85, 1.25), le: 0.4 }), nulang: () => ({ b: 0.16, s: rr(0.8, 1.15), le: 0.45 }) };
  const bui = (loai, x, z, n, toa) => { // một bụi cỏ thuốc: n cây mọc sát nhau trong vòng toa mét (một cây đứng riêng trông lẻ loi)
    let da = 0;
    for (let t = 0; t < n * 6 && da < n; t++) { const a = rr(0, TAU), d = Math.sqrt(r()) * toa; if (thu(loai, x + Math.cos(a) * d, z + Math.sin(a) * d, THUOC[loai]())) da++; }
    return da;
  };
  const gocCay = (x, z, n, a, b) => { for (let i = 0, t = 0; i < n && t < n * 6; t++) { const g = rr(0, TAU), d = rr(0.75, 1.5); if (thu('duongxi', x + Math.cos(g) * d, z + Math.sin(g) * d, XI(a || 0.6, b || 0.95))) i++; } };
  const BO_RUNG = { bamboo: 1 };

  // ---------- sân cổng: hai đám cúc trắng sau đôi luống huệ; dương xỉ viền mặt tây của rừng trúc ----------
  safe('sân cổng', () => {
    dam('cuc', 40.7, -88.3, 1.6, 2.5, 24, CUC); dam('cuc', 40.6, -70.4, 1.5, 2.3, 22, CUC);
    for (const [z0, z1] of [[RU.bac + 0.6, ZRB - 1.2], [RU.z + RU.rao + 1.2, RU.nam - 0.6]]) for (let z = z0; z < z1; z += 1.25) thu('duongxi', RU.x0 - rr(0.4, 0.75), z + rr(-0.35, 0.35), XI(0.5, 0.8));
    for (let i = 0; i < 5; i++) thu('cucdai', 38.0 + rr(-0.3, 0.5), -86.3 - i * 0.8 + rr(-0.2, 0.2), DAI());   // dải cúc dại sau bia tên vườn
  });

  // ---------- lối rừng trúc: dương xỉ ở chân rào, trên bờ đất, quanh khoảng trống "Lắng nghe", dọc hai mép ngoài của rừng ----------
  safe('rừng trúc', () => {
    if (!RT) return;
    const HT = new Map(), tkey = (x, z) => Math.floor(x) * 4096 + Math.floor(z);
    for (const t of G.trucDat || []) if (t.don) { const k = tkey(t.x, t.z); let L = HT.get(k); if (!L) HT.set(k, (L = [])); L.push(t); }
    const satTruc = (x, z, d) => { for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const L = HT.get(tkey(x + i, z + j)); if (L) for (const t of L) if (Math.hypot(t.x - x, t.z - z) < d) return true; } return false; };
    const xi = (x, z, o) => { // một bụi dương xỉ trong khối rừng (bỏ qua khối vật cản của rừng; tránh gốc trúc, bia, ghế, lối vào khoảng trống)
      if (x < RU.x0 + 0.3 || x > RU.x1 - 0.3 || cachTrong(x, z) < 0.3 || satTruc(x, z, 0.2) || vuong(x, z, 0.3, BO_RUNG) || gan(x, z, o.b)) return false;
      them('duongxi', x, z, o); return true;
    };
    for (const sg of [-1, 1]) {
      const zr = RU.z + sg * RU.rao;
      for (let x = RU.x0 + 0.7; x < RU.x1 - 0.4; x += 1.15) {
        const px = x + rr(-0.4, 0.4), k = Math.round((px - 45.8) / 5), u = r();
        const den = k >= 0 && k <= 7 && Math.abs(px - (45.8 + 5 * k)) < 0.75 && (k % 2 ? sg < 0 : sg > 0);   // tám đèn thấp so le dọc lối (19-quan-am-vien.js): chừa chỗ
        if (!den && u < 0.8 && cachTrong(px, zr) > 0.5) them('duongxi', px, zr - sg * rr(0.1, 0.2), { s: rr(0.34, 0.52), b: 0.2, y: 0.02 });   // bụi nhỏ ở chân rào, phía lòng lối
        xi(px + rr(-0.3, 0.3), zr + sg * rr(1.1, 2.0), { s: rr(0.7, 1.0), b: 0.36 });                                                       // bụi lớn trên bờ đất sau rào
        if (r() < 0.5) xi(px + rr(-0.4, 0.4), zr + sg * rr(2.3, 3.6), { s: rr(0.8, 1.15), b: 0.4 });
      }
    }
    for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + rr(-0.1, 0.1), d = 2.3 + rr(0.45, 1.0); xi(NX + Math.cos(a) * d, NZ + Math.sin(a) * d, { s: rr(0.6, 0.95), b: 0.34 }); } // quanh vòng sỏi "Lắng nghe"
    for (let x = RU.x0 + 1; x < RU.x1 - 0.5; x += 1.5) { // hai mép ngoài của rừng (trên thảm cỏ): dương xỉ xen cúc dại
      thu(r() < 0.65 ? 'duongxi' : 'cucdai', x + rr(-0.5, 0.5), RU.bac - rr(0.45, 1.0), XI(0.55, 0.9));
      thu(r() < 0.65 ? 'duongxi' : 'cucdai', x + rr(-0.5, 0.5), RU.nam + rr(0.45, 1.0), XI(0.55, 0.9));
    }
  });

  // ---------- hồ Cam Lồ: cỏ thuốc từng cụm ngoài vòng lối lát, cúc dại sát mép lối, dương xỉ dưới gốc liễu và trên đảo ----------
  safe('hồ cam lồ', () => {
    const hx = HO.x, hz = HO.z, R = HO.rl;
    let cum = 0;
    for (let g = 12; g < 360; g += 17) { // góc thế giới: 0° = đông (+x), 90° = nam (+z); chỗ nào là rừng trúc, lối lát, sân bia thì tự rớt
      const a = (g + rr(-3, 3)) * DO, ca = Math.cos(a), sa = Math.sin(a), tx = -sa, tz = ca;
      if (cum++ % 2 === 0) {
        const d1 = R + rr(0.95, 1.2), d2 = R + rr(2.0, 2.5), k1 = rr(-0.5, 0.5), k2 = rr(-0.6, 0.6);
        bui('bachha', hx + ca * d1 + tx * k1, hz + sa * d1 + tz * k1, 6, 0.5);    // bạc hà nước: bụi thấp phía trước
        bui('nulang', hx + ca * d2 + tx * k2, hz + sa * d2 + tz * k2, 4, 0.55);   // nữ lang: bụi cao phía sau
      } else {
        for (let k = -1; k <= 1; k++) thu('cucdai', hx + ca * (R + rr(0.6, 1.0)) + tx * k * rr(0.55, 0.8), hz + sa * (R + rr(0.6, 1.0)) + tz * k * rr(0.55, 0.8), DAI());
        thu('duongxi', hx + ca * (R + rr(1.8, 2.6)), hz + sa * (R + rr(1.8, 2.6)), XI(0.6, 0.9));
      }
    }
    for (const [x, z] of [[84.1, -70.2], [85.7, -89.2], [102.5, -70.1], [100.9, -89.2]]) { gocCay(x, z, 3, 0.65, 1.0); const a = rr(0, TAU); bui('bachha', x + Math.cos(a) * 1.5, z + Math.sin(a) * 1.5, 4, 0.4); } // bốn gốc liễu
    // đảo đá (mặt đảo cao 0,36): dương xỉ giữa những tảng đá mép nam, cúc dại ở mép bắc; lối phiến đá đông – tây để trống
    for (const g of [52, 78, 104, 130]) { const a = (g + rr(-5, 5)) * DO; them('duongxi', hx + Math.cos(a) * rr(2.45, 2.75), hz + Math.sin(a) * rr(2.45, 2.75), { s: rr(0.42, 0.62), b: 0.25, y: 0.36 }); }
    for (const g of [238, 262, 286, 310]) { const a = (g + rr(-5, 5)) * DO; them('cucdai', hx + Math.cos(a) * rr(2.4, 2.75), hz + Math.sin(a) * rr(2.4, 2.75), { s: rr(0.75, 1.0), b: 0.25, y: 0.36 }); }
  });

  // ---------- lối Ba Mươi Ba Ứng Thân: vòng cúc dại quanh bồn huệ, sáu đám cúc trắng, dương xỉ dưới gốc cây; cỏ thuốc sau ba ghế đá ----------
  safe('vòng ứng thân', () => {
    const cz = -51.5, bx = 75.3;
    for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU + rr(-0.04, 0.04), d = 3.2 + rr(0.45, 0.75); thu('cucdai', bx + Math.cos(a) * d, cz + Math.sin(a) * d, DAI()); }
    for (let i = 0; i < 26; i++) { const a = ((i + 0.5) / 26) * TAU + rr(-0.08, 0.08), d = 3.2 + rr(1.05, 1.6); thu(i % 3 ? 'cucdai' : 'cuc', bx + Math.cos(a) * d, cz + Math.sin(a) * d, i % 3 ? DAI() : CUC(0.9)); }
    for (const [x, z, rx, rz, n] of [[47.6, -51.5, 2.8, 3.8, 36], [64.6, -46.2, 3.2, 1.8, 26], [65.6, -57.0, 3.2, 1.8, 26], [85.6, -46.2, 3.2, 1.8, 26], [84.6, -57.0, 3.2, 1.8, 26], [103.0, -51.5, 2.8, 3.8, 36]]) dam('cuc', x, z, rx, rz, n, CUC);
    for (const [x, z] of [[57.3, -45.5], [57.3, -57.5], [93.3, -45.5], [93.3, -57.5]]) gocCay(x, z, 3);
    for (const x of [63.3, 75.3, 87.3]) { // ba ghế đá ở mép nam (người ngồi nhìn vào vòng lối): nữ lang sau lưng ghế, bạc hà nước hai đầu ghế
      for (const k of [-0.8, 0.8]) bui('nulang', x + k + rr(-0.15, 0.15), -37.2, 4, 0.5);
      for (const k of [-1.6, 1.6]) bui('bachha', x + k, -38.3, 5, 0.35);
    }
    for (let x = 45; x < 106; x += 1.7) thu(r() < 0.8 ? 'cucdai' : 'duongxi', x + rr(-0.5, 0.5), -37.1 + rr(-0.25, 0.25), DAI());   // dải cúc dại dọc chân tường nam
  });

  // ---------- thảm cỏ bắc (phía bắc rừng trúc): bốn đám cúc trắng, chút chít điểm mép đám, dương xỉ dưới gốc cây ----------
  safe('thảm cỏ bắc', () => {
    for (const [x, z, rx, rz, n] of [[49.2, -102.2, 2.4, 2.2, 26], [59.0, -104.0, 3.4, 2.4, 36], [68.5, -107.0, 3.4, 2.6, 36], [78.6, -103.0, 3.0, 2.4, 32]]) {
      dam('cuc', x, z, rx, rz, n, CUC);
      for (let i = 0; i < 2; i++) { const a = rr(0, TAU); thu('chutchit', x + Math.cos(a) * (rx + 0.7), z + Math.sin(a) * (rz + 0.7), THUOC.chutchit()); }
      for (let i = 0; i < 5; i++) { const a = rr(0, TAU); thu('cucdai', x + Math.cos(a) * (rx + rr(0.3, 1.2)), z + Math.sin(a) * (rz + rr(0.3, 1.2)), DAI()); }
    }
    for (const [x, z] of [[51.3, -97.5], [52.8, -110.0], [43.3, -114.0], [63.3, -114.3], [75.3, -114.3], [41.5, -104.6], [40.9, -91.6]]) gocCay(x, z, 3);
  });

  // ---------- vườn cây phía bắc hồ: dương xỉ dưới tám gốc cây, cỏ thuốc sau hai ghế đá, năm đám cúc trắng ở chỗ nắng ----------
  safe('vườn cây', () => {
    for (const [x, z] of [[86.8, -95.5], [86.3, -106.5], [89.8, -114.0], [97.8, -100.0], [99.3, -111.0], [107.8, -95.0], [109.3, -105.5], [109.8, -114.5]]) gocCay(x, z, 4, 0.65, 1.05);
    for (const z of [-93.5, -105.0]) { // ghế đá (97,8; z), người ngồi nhìn về bắc: cỏ thuốc sau lưng ghế
      for (const k of [-0.75, 0.75]) bui('nulang', 97.8 + k + rr(-0.15, 0.15), z + 1.15, 4, 0.5);
      for (const k of [-1.65, 1.65]) bui('bachha', 97.8 + k, z + 0.2, 5, 0.35);
    }
    for (const [x, z, rx, rz, n] of [[90.0, -101.3, 1.7, 2.4, 20], [94.6, -114.6, 2.8, 1.2, 20], [104.8, -100.4, 1.8, 2.2, 20], [104.6, -110.6, 1.7, 2.0, 18], [92.6, -93.6, 2.0, 1.1, 13]]) dam('cuc', x, z, rx, rz, n, CUC);
    for (let i = 0; i < 4; i++) thu('chutchit', rr(85, 110), rr(-115.5, -94), THUOC.chutchit());
  });

  // ---------- sân bia Đại Bi: cúc dại viền hai mép sân, chút chít và nữ lang ở hai góc phía hồ ----------
  safe('sân bia', () => {
    for (const sg of [-1, 1]) {
      for (let x = 104.0; x < 110.7; x += 0.72) thu('cucdai', x + rr(-0.15, 0.15), HO.z + sg * (4.4 + rr(0.5, 0.75)), DAI());
      thu('chutchit', 102.9 + rr(-0.2, 0.2), HO.z + sg * 5.5, THUOC.chutchit());
      bui('nulang', 103.6, HO.z + sg * 6.4, 4, 0.55);
    }
  });

  // ---------- núi Quan Âm: chín cây bách quanh sân đỉnh; sườn núi đầy cúc trắng, chỗ dốc và dưới gốc cây là dương xỉ ----------
  safe('sườn núi', () => {
    if (!NV || !NV.y) return;
    const cx = NU.x, cz = NU.z, S = NU.san, Y = NV.y;
    const CAY = (G.cayDat || []).filter((c) => Math.abs(c.x - cx) < 41 && Math.abs(c.z - cz) < 39);
    const ganCay = (x, z) => { let m = 1e9; for (const c of CAY) m = Math.min(m, Math.hypot(c.x - x, c.z - z)); return m; };
    const dom = (x, z) => 0.5 + 0.27 * Math.sin(x * 0.29 + z * 0.16 + 1.3) + 0.23 * Math.sin(x * 0.12 - z * 0.31 + 4.1);   // 0…1: chỗ cao là đám cúc trắng, chỗ thấp là cỏ lẫn dương xỉ
    const DGH = NU.dong || null;   // 2026-12-03 (đêm): lối bậc xuống phía đông qua khe đá sau sân đỉnh (19-nui-quan-am.js; đài Bảo tháp Phổ Đà ở chỗ này đã bỏ): cây bách giữa dời lên vai đá phía nam, hoa cỏ chừa dải bậc
    (DGH ? [[22.6, -7.5], [27.0, 9.0], [22.6, 8.0]] : [[22.6, -7.5], [23.4, 0.5], [22.6, 8.0]]).concat([[1.0, -17.6], [11.0, -18.2], [-3.0, 17.4], [8.0, 18.4], [21.8, -16.2], [21.6, 16.4]]).forEach(([lx, lz], i) => {
      them('bach', cx + lx, cz + lz, { s: rr(0.92, 1.12), dang: (i % 3) + 1, nui: 1, chim: 0.35, b: 0.9, giu: 1 });
    });
    for (let gx = -39; gx <= 39; gx += 0.95) for (let gz = -37; gz <= 37; gz += 0.95) {
      const lx = gx + rr(-0.4, 0.4), lz = gz + rr(-0.4, 0.4), x = cx + lx, z = cz + lz, u = r(), v = r(), w = r();   // luôn rút đủ số ngẫu nhiên: sửa điều kiện bên dưới không làm đổi chỗ các khóm khác
      const h = Y(x, z);
      if (h < 0.08) continue;                                                                           // ngoài chân núi
      if (NT && NT.y && NT.y(x, z) > h + 0.02) continue;                                                // 2026-12-04: chỗ sống núi của núi tháp phủ lên (khóm ở đó do khối 'sườn núi tháp' trồng)
      if (x > S.x0 - 1.3 && x < S.x1 + 1.3 && z > S.z0 - 1.3 && z < S.z1 + 1.3) continue;               // sân đỉnh, lan can
      if (x > NU.chan - 1.6 && x < S.x0 + 0.5 && Math.abs(lz) < 3.6) continue;                          // bậc đá, tường bậc, đèn ở chiếu nghỉ
      if (x > K.x1 - 0.8 || z < K.z0 + 0.8 || z > K.z1 - 0.8) continue;
      if (DGH && x > S.x1 - 0.5 && Math.abs(lz) < 3.6) continue;                                        // cổng đá và lối bậc sống núi lên tháp, tường bậc, đèn ở chiếu nghỉ
      if (u > (x < S.x0 ? 0.95 : x > S.x1 ? (DGH ? 0.5 : 0.22) : 0.36)) continue;                        // dày nhất ở sườn tây (nhìn từ bậc đá và từ hồ lên); sườn đông (hai bên lối bậc lên tháp) dày vừa
      const dgx = Y(x + 0.5, z) - Y(x - 0.5, z), dgz = Y(x, z + 0.5) - Y(x, z - 0.5), d = Math.hypot(dgx, dgz);
      if (d > 1.6) continue;                                                                            // vách đá
      const dc = ganCay(x, z), n = dom(x, z);
      if (dc < 0.9) continue;
      let loai = null, o = null;
      if (dc < 2.4 || d > 0.75) { // dưới gốc cây, chỗ dốc: dương xỉ, điểm chút chít
        if (v < (dc < 2.4 ? 0.8 : 0.6)) { loai = 'duongxi'; o = { b: 0.4, s: 0.65 + 0.4 * w }; }
        else if (v > 0.86 && d > 0.75) { loai = 'chutchit'; o = { b: 0.4, s: 0.8 + 0.25 * w }; }
      } else if (n > 0.42) {      // đám cúc trắng (trên núi cho to hơn một chút để từ dưới hồ nhìn lên còn thấy)
        loai = 'cuc';
        o = n > 0.62 && d < 0.45 ? { dang: [7, 8, 9], b: 0.4, s: 1.1 + 0.3 * w } : n > 0.5 || v < 0.6 ? { dang: [4, 5, 6], b: 0.3, s: 1.1 + 0.35 * w } : { dang: [1, 2, 3], b: 0.15, s: 1.15 + 0.4 * w };
      } else if (n > 0.3) {      // mép đám: cúc dại, điểm nữ lang
        if (v < 0.72) { loai = 'cucdai'; o = { b: 0.3, s: 0.85 + 0.35 * w }; } else if (v > 0.93) { loai = 'nulang'; o = { b: 0.3, s: 0.85 + 0.27 * w }; }
      } else if (v < 0.38) { loai = 'duongxi'; o = { b: 0.4, s: 0.6 + 0.4 * w }; } else if (v < 0.52) { loai = 'cucdai'; o = { b: 0.3, s: 0.85 + 0.35 * w }; }
      if (!loai || gan(x, z, o.b)) continue;
      o.nui = 1; o.nga = [dgx, dgz]; o.chim = 0.03 + 0.1 * d;
      them(loai, x, z, o);
    }
  });

  // ---------- núi tháp (2026-12-03, đêm; 2026-12-04 thành sống núi nối thẳng từ núi Quan Âm): sườn thoải có cúc trắng, cúc dại, dương xỉ như núi Quan Âm nhưng thưa hơn;
  //  vách đá để trơ. Khối này đặt SAU mọi chỗ trồng cũ: số ngẫu nhiên rút thêm ở cuối dãy nên các khóm đã có không đổi chỗ, không đổi dáng. ----------
  safe('sườn núi tháp', () => {
    const N2 = QS.nui2;
    if (!N2 || !NT || !NT.y) return;
    const cx = N2.x, cz = N2.z, S = N2.san, Y = NT.y, BO = { nui: 1 };
    const CAY = (G.cayDat || []).filter((c) => Math.abs(c.x - cx) < 53 && Math.abs(c.z - cz) < 39);
    const ganCay = (x, z) => { let m = 1e9; for (const c of CAY) m = Math.min(m, Math.hypot(c.x - x, c.z - z)); return m; };
    const dom = (x, z) => 0.5 + 0.27 * Math.sin(x * 0.27 + z * 0.18 + 2.6) + 0.23 * Math.sin(x * 0.13 - z * 0.29 + 0.7);
    for (let gx = -50; gx <= 51; gx += 0.95) for (let gz = -37; gz <= 37; gz += 0.95) {
      const lx = gx + rr(-0.4, 0.4), lz = gz + rr(-0.4, 0.4), x = cx + lx, z = cz + lz, u = r(), v = r(), w = r();   // luôn rút đủ số ngẫu nhiên
      const h = Y(x, z);
      if (h < 0.08) continue;                                                                           // ngoài chân núi
      if (NV && NV.y && NV.y(x, z) > h + 0.02) continue;                                                // chỗ núi Quan Âm cao hơn (mỏm đá sau sân Quan Âm Các): khối 'sườn núi' đã trồng
      if (x > S.x0 - 1.3 && x < S.x1 + 1.3 && z > S.z0 - 1.3 && z < S.z1 + 1.3) continue;               // sân tháp, lan can
      if (x < S.x0 + 0.5 && Math.abs(lz) < 3.6) continue;                                               // cổng đá, chín đợt bậc, tường bậc, đèn ở chiếu nghỉ
      if (x > K.x1 - 0.8 || z < K.z0 + 0.8 || z > K.z1 - 0.8) continue;
      if (u > (x < S.x0 ? 0.45 : 0.24)) continue;                                                       // dày hơn dọc sống núi (nhìn từ bậc đá và từ sân Quan Âm Các sang)
      const dgx = Y(x + 0.5, z) - Y(x - 0.5, z), dgz = Y(x, z + 0.5) - Y(x, z - 0.5), d = Math.hypot(dgx, dgz);
      if (d > 1.6) continue;                                                                            // vách đá
      const dc = ganCay(x, z), n = dom(x, z);
      if (dc < 0.9 || vuong(x, z, 0.25, BO)) continue;                                                  // gốc cây; bia đá, trụ, đèn (ô vật cản 'nui' của sườn núi thì bỏ qua)
      let loai = null, o = null;
      if (dc < 2.4 || d > 0.75) { // dưới gốc cây, chỗ dốc: dương xỉ, điểm chút chít
        if (v < (dc < 2.4 ? 0.8 : 0.6)) { loai = 'duongxi'; o = { b: 0.4, s: 0.65 + 0.4 * w }; }
        else if (v > 0.86 && d > 0.75) { loai = 'chutchit'; o = { b: 0.4, s: 0.8 + 0.25 * w }; }
      } else if (n > 0.42) {      // đám cúc trắng
        loai = 'cuc';
        o = n > 0.62 && d < 0.45 ? { dang: [7, 8, 9], b: 0.4, s: 1.1 + 0.3 * w } : n > 0.5 || v < 0.6 ? { dang: [4, 5, 6], b: 0.3, s: 1.1 + 0.35 * w } : { dang: [1, 2, 3], b: 0.15, s: 1.15 + 0.4 * w };
      } else if (n > 0.3) {      // mép đám: cúc dại, điểm nữ lang
        if (v < 0.72) { loai = 'cucdai'; o = { b: 0.3, s: 0.85 + 0.35 * w }; } else if (v > 0.93) { loai = 'nulang'; o = { b: 0.3, s: 0.85 + 0.27 * w }; }
      } else if (v < 0.38) { loai = 'duongxi'; o = { b: 0.4, s: 0.6 + 0.4 * w }; } else if (v < 0.52) { loai = 'cucdai'; o = { b: 0.3, s: 0.85 + 0.35 * w }; }
      if (!loai || gan(x, z, o.b)) continue;
      o.nui = 2; o.nga = [dgx, dgz]; o.chim = 0.03 + 0.1 * d;
      them(loai, x, z, o);
    }
  });
  G.hoaDem = SO;
}

function installHoaVuon(G) {
  const { THREE, util: U, world: W, scene } = G;
  if (!THREE || !W || !G.onUpdate) return;
  try { buildHoaQuanAm(G); } catch (e) { console.error('[hoa vườn] chỗ trồng', e); if (G.errors) G.errors.push('Hoa vườn Quan Âm/chỗ trồng: ' + (e && e.message)); }
  const DAT = G.hoaDat;
  if (!DAT || !DAT.length) return;

  const BY = 'https://creativecommons.org/licenses/by/4.0/', NC = 'https://creativecommons.org/licenses/by-nc/4.0/';
  const CFG = {
    dir: 'assets/mo-hinh/',
    // gan: khóm cách máy quay dưới chừng này mét vẽ ở mức g; xa: quá chừng này mét thì không vẽ; gio: ngọn lệch ≈ gio × (độ cao)² mét; bong: có đổ bóng
    tep: [
      { ten: 'hoa-cuc', loai: ['cuc'], gan: 15, xa: 135, gio: 0.07, la: 'cúc trắng', goc: 'Daisy models pack (realistic, optimized)', tg: 'LOLIPOP', gp: 'CC BY 4.0', gph: BY, href: 'https://sketchfab.com/3d-models/daisy-models-pack-realistic-optimized-0748471f99f2416a8b66b522c293720f' },
      { ten: 'duong-xi', loai: ['duongxi'], gan: 16, xa: 120, gio: 0.03, la: 'dương xỉ', goc: 'fern grass 01', tg: 'POLYSCAN', gp: 'CC BY 4.0', gph: BY, href: 'https://sketchfab.com/3d-models/fern-grass-01-b0a96490483a48d2877d2ed8abc9e436' },
      { ten: 'hoa-cuc-dai', loai: ['cucdai'], gan: 14, xa: 120, gio: 0.05, la: 'cúc dại', goc: 'Daisies', tg: 'evolveduk', gp: 'CC BY 4.0', gph: BY, href: 'https://sketchfab.com/3d-models/daisies-c914e2eb8bab46e0b60b891aa4b125fe' },
      { ten: 'co-thuoc', loai: ['chutchit', 'bachha', 'nulang'], gan: 18, xa: 120, gio: 0.035, la: 'chút chít, bạc hà nước, nữ lang', goc: 'Dock, brookmint, valerian three medicinal plants', tg: 'LadyIReyna', gp: 'CC BY-NC 4.0, không dùng cho mục đích thương mại', gph: NC, href: 'https://sketchfab.com/3d-models/dock-brookmint-valerian-three-medicinal-plants-4644464eb84d4c55a588a01a37413800' },
      { ten: 'cay-bach', loai: ['bach'], gan: 70, xa: 1e9, gio: 0.0012, bong: true, la: 'cây bách quanh sân đỉnh núi', goc: 'Low Poly Trees Free', tg: 'Nicholas-3D', gp: 'CC BY 4.0', gph: BY, href: 'https://sketchfab.com/3d-models/low-poly-trees-free-6a2952e0ebdd41fa93cefda6ae0a4102' },
    ],
    start: 4.0, cach: 0.6,   // giây sau khi game chạy thì tải tệp đầu; nghỉ giữa hai tệp
    retryAfter: 45,          // giây; lần thử lại dùng bản nhẹ
    nhe: 0.6,                // bản nhẹ: khoảng cách gan nhân với số này
    buoc: 2.0,               // m: máy quay đi quá chừng này mới xét lại mức chi tiết
    cat: 0.42,               // ngưỡng cắt alpha của lá, cánh hoa
    nghieng: 0.85,           // khóm trên sườn núi nghiêng theo mặt dốc chừng này phần
    oNui: 2,                 // m: cạnh ô lưới xếp tam giác của mô hình núi (đặt lại độ cao khóm trên sườn núi)
    mau: { 'la-bach': [0.8, 0.85, 0.72] }, // hệ số nhân màu theo tên vật liệu trong tệp (lá bách sẫm lại cho hợp với sồi, thông quanh núi)
  };
  const S = (W.hoaVuon = { state: 'idle', tep: {}, count: 0, tris: 0, gan: 0, dem: G.hoaDem || {}, show: null, lod: null, credit: null, shown: true, cfg: CFG, small: false, bam: 0, error: null });   // bam: số khóm trên núi đã đặt lại theo mô hình núi
  let Loader = null, now = 0, busy = false, luoiNui = null;
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);
  const dungYen = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const uT = { value: 0 };
  const hold = new THREE.Group(); hold.name = 'hoaVuon'; hold.matrixAutoUpdate = false; scene.add(hold);
  const NHOM = [], CHO = [], CHO2 = [], HANG =CFG.tep.map((T) => { S.tep[T.ten] = T.tt = { state: 'idle', url: null, error: null, count: 0, tries: 0 }; T.next = CFG.start; return T; });
  let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
  for (const t of DAT) { if (t.x < x0) x0 = t.x; if (t.x > x1) x1 = t.x; if (t.z < z0) z0 = t.z; if (t.z > z1) z1 = t.z; }

  // ---------- một tệp: gltf → các InstancedMesh ----------
  function place(gltf, T, small) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const aniso = Math.min(4, G.renderer.capabilities.getMaxAnisotropy());
    const uK = { value: dungYen ? 0 : T.gio };

    // 1. mục lục: idx['loai:dang'] = { loai, dang, g: [phần…], x: [phần…] }; vật liệu theo tên trong tệp
    const idx = {}, mats = new Map();
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      const u = o.userData || {}, dang = +u.dang;
      if (!T.loai.includes(u.loai) || !(dang > 0) || (u.muc !== 'g' && u.muc !== 'x')) return;
      const src = o.material, name = (src && src.name) || 'khac';
      if (!mats.has(name)) {
        const map = src && src.map && src.map.image ? src.map : null, la = !!(src && (src.alphaTest > 0 || src.transparent)), k = CFG.mau[name] || [1, 1, 1];
        if (map) { map.anisotropy = aniso; map.needsUpdate = true; }
        const m = new THREE.MeshLambertMaterial({ map, alphaTest: la ? CFG.cat : 0, side: la ? THREE.DoubleSide : THREE.FrontSide });
        if (!map && src && src.color) m.color.copy(src.color);
        m.color.r *= k[0]; m.color.g *= k[1]; m.color.b *= k[2]; m.name = 'hoa:' + name;
        m.onBeforeCompile = (sh) => {
          sh.uniforms.hvT = uT; sh.uniforms.hvK = uK;
          // gió: đỉnh càng cao lệch càng nhiều (theo bình phương độ cao), mỗi khóm một nhịp riêng lấy từ chỗ đứng
          sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float hvT;\nuniform float hvK;').replace('#include <begin_vertex>', [
            '#include <begin_vertex>',
            '#ifdef USE_INSTANCING',
            '\tfloat hvP = instanceMatrix[3][0] * 0.61 + instanceMatrix[3][2] * 0.47;',
            '#else',
            '\tfloat hvP = 0.0;',
            '#endif',
            '\tfloat hvH = max( position.y, 0.0 );',
            '\tfloat hvA = hvK * hvH * hvH;',
            '\ttransformed.x += hvA * ( sin( hvT * 1.3 + hvP ) + 0.4 * sin( hvT * 2.9 + hvP * 1.7 ) );',
            '\ttransformed.z += hvA * ( 0.8 * cos( hvT * 1.1 + hvP * 1.3 ) + 0.35 * sin( hvT * 3.3 + hvP * 0.6 ) );',
          ].join('\n'));
          // lá, cánh hoa hai mặt: không lật pháp tuyến ở mặt sau, hai mặt sáng như nhau (pháp tuyến trong tệp đã chỉnh hướng lên và ra ngoài khóm)
          if (la) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n\tnormal = normalize( vNormal );');
        };
        m.customProgramCacheKey = () => 'hoa-' + (la ? 'la' : 'than');
        mats.set(name, m);
      }
      const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld);
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
      if (!g.attributes.normal) g.computeVertexNormals();
      const key = u.loai + ':' + dang, d = idx[key] || (idx[key] = { loai: u.loai, dang, g: [], x: [] });
      d[u.muc].push({ geo: g, mat: mats.get(name), tris: (g.index ? g.index.count : g.attributes.position.count) / 3 });
    });
    const co = {};   // co[loai] = các dáng có trong tệp
    for (const k of Object.keys(idx)) { const d = idx[k]; if (!d.x.length) d.x = d.g; if (!d.g.length) d.g = d.x; if (d.x.length) (co[d.loai] || (co[d.loai] = [])).push(d.dang); }
    for (const l of Object.keys(co)) co[l].sort((a, b) => a - b);
    if (!Object.keys(co).length) throw new Error('tệp không có loài nào trong ' + T.loai.join(', '));

    // 2. xếp từng hàng của G.hoaDat vào dáng của nó (tất định theo seed của hàng)
    const list = {};
    for (const t of DAT) {
      const ds = co[t.loai];
      if (!ds || !T.loai.includes(t.loai) || !Number.isFinite(t.x) || !Number.isFinite(t.z) || (t.thua && small)) continue;
      const rn = U.rng((t.seed | 0) * 7 + 3), chon = (a) => a[Math.floor(rn() * a.length) % a.length];
      let dang;
      if (Array.isArray(t.dang)) { const c = t.dang.filter((k) => ds.includes(k)); dang = chon(c.length ? c : ds); }
      else dang = t.dang != null && ds.includes(+t.dang) ? +t.dang : chon(ds);
      (list[t.loai + ':' + dang] || (list[t.loai + ':' + dang] = [])).push([t, rn()]);
    }

    // 3. InstancedMesh: mỗi dáng × mức × phần. Ma trận từng khóm giữ sẵn trong N.M; mỗi lần xét mức chi tiết chỉ chép sang lưới mức g hoặc mức x
    const dummy = new THREE.Object3D(), qY = new THREE.Quaternion(), qN = new THREE.Quaternion(), LEN = new THREE.Vector3(0, 1, 0), nor = new THREE.Vector3();
    const kc = small ? CFG.nhe : 1;
    let count = 0;
    for (const key of Object.keys(list)) {
      const L = list[key], D = idx[key], n = L.length, M = new Float32Array(16 * n), P = new Float32Array(2 * n);
      const N = { key, n, M, P, g: [], x: [], tg: 0, tx: 0, gan2: (T.gan * kc) ** 2, xa2: T.xa >= 1e8 ? Infinity : T.xa ** 2 };
      L.forEach(([t, lech], i) => {
        qY.setFromAxisAngle(LEN, t.yaw || 0);
        if (t.nga) { nor.set(-t.nga[0] * CFG.nghieng, 1, -t.nga[1] * CFG.nghieng).normalize(); qN.setFromUnitVectors(LEN, nor); qY.premultiply(qN); }   // nghiêng theo mặt dốc
        const s = +t.s || 1;
        dummy.position.set(t.x, t.y || 0, t.z); dummy.quaternion.copy(qY); dummy.scale.set(s, s * (0.92 + 0.16 * lech), s); dummy.updateMatrix(); dummy.matrix.toArray(M, i * 16);
        P[2 * i] = t.x; P[2 * i + 1] = t.z;
        if (t.nui) (t.nui === 2 ? CHO2 : CHO).push([N, i, +t.c || 0]);
      });
      const hai = D.g !== D.x;
      for (const muc of hai ? ['g', 'x'] : ['x']) for (const p of D[muc]) {
        const im = new THREE.InstancedMesh(p.geo, p.mat, n);
        im.instanceMatrix.array.set(M); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere();   // quả cầu bao tính một lần với đủ mọi khóm
        im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        im.castShadow = !!T.bong; im.receiveShadow = true; im.matrixAutoUpdate = false; im.name = 'hoa:' + key + ':' + muc;
        hold.add(im); N[muc].push(im);
        if (muc === 'g') N.tg += p.tris; else N.tx += p.tris;
      }
      if (!hai) { N.g = N.x; N.tg = N.tx; N.mot = true; }
      NHOM.push(N); count += n;
    }
    if (!count) throw new Error('không có chỗ trồng nào cho ' + T.loai.join(', '));
    T.tt.count = count; S.count += count;
    lx = 1e9; S.lod(true);
    if (T.bong) G.renderer.shadowMap.needsUpdate = true;
  }

  // ---------- mức chi tiết theo từng khóm ----------
  const cp = G.camera.position; let lx = 1e9, lz = 1e9, xaCu = false;
  S.lod = (force, at) => { // at: vị trí khác máy quay chính (máy quay chụp ảnh chia sẻ)
    const p = at || cp;
    if (!force && Math.abs(p.x - lx) + Math.abs(p.z - lz) < CFG.buoc) return;
    lx = p.x; lz = p.z;
    const xa = Math.hypot(Math.max(x0 - p.x, 0, p.x - x1), Math.max(z0 - p.z, 0, p.z - z1)) > 150;   // còn xa cả vườn: hoa không vẽ, bách ở mức x
    if (!force && xa && xaCu) return;
    xaCu = xa;
    let tris = 0, gan = 0;
    for (const N of NHOM) {
      let a = 0, b = 0;
      for (let i = 0; i < N.n; i++) {
        const dx = N.P[2 * i] - p.x, dz = N.P[2 * i + 1] - p.z, d2 = dx * dx + dz * dz;
        if (d2 >= N.xa2) continue;
        const src = N.M.subarray(16 * i, 16 * i + 16);
        if (N.mot) { for (const im of N.x) im.instanceMatrix.array.set(src, 16 * b); b++; }
        else if (d2 < N.gan2) { for (const im of N.g) im.instanceMatrix.array.set(src, 16 * a); a++; }
        else { for (const im of N.x) im.instanceMatrix.array.set(src, 16 * b); b++; }
      }
      if (!N.mot) for (const im of N.g) { im.count = a; im.visible = a > 0; im.instanceMatrix.needsUpdate = true; }
      for (const im of N.x) { im.count = b; im.visible = b > 0; im.instanceMatrix.needsUpdate = true; }
      tris += a * N.tg + b * N.tx; gan += a;
    }
    S.tris = tris; S.gan = gan;
  };
  S.show = (on) => { S.shown = hold.visible = !!on; G.renderer.shadowMap.needsUpdate = true; };

  // ---------- khóm trên sườn núi bám mặt núi thật ----------
  //  Sau khi mô hình núi tải xong: xếp MỘT LẦN các tam giác của núi (toạ độ thế giới) vào ô lưới CFG.oNui mét trên mặt bằng, rồi mỗi khóm chỉ thử vài tam giác
  //  trong ô của nó và lấy mặt cao nhất. Cả việc xếp lẫn đặt lại nghìn khóm gói trong một khung hình (vài mili giây).
  function xepNui(root) {
    root.updateWorldMatrix(true, true);
    const coLuoi = (o) => o.isMesh && o.geometry && o.geometry.attributes && o.geometry.attributes.position;
    let n = 0;
    root.traverse((o) => { if (coLuoi(o)) n += ((o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3) | 0; });
    const P = new Float32Array(n * 9), v = new THREE.Vector3();
    let k = 0, ax = 1e9, bx = -1e9, az = 1e9, bz = -1e9;
    root.traverse((o) => {
      if (!coLuoi(o)) return;
      const pos = o.geometry.attributes.position, ix = o.geometry.index, m = (((ix ? ix.count : pos.count) / 3) | 0) * 3;
      for (let i = 0; i < m; i++) {
        v.fromBufferAttribute(pos, ix ? ix.getX(i) : i).applyMatrix4(o.matrixWorld);
        P[k++] = v.x; P[k++] = v.y; P[k++] = v.z;
        if (v.x < ax) ax = v.x; if (v.x > bx) bx = v.x; if (v.z < az) az = v.z; if (v.z > bz) bz = v.z;
      }
    });
    if (!n) return null;
    const c = CFG.oNui, nx = Math.max(1, Math.ceil((bx - ax) / c)), nz = Math.max(1, Math.ceil((bz - az) / c)), O = new Array(nx * nz);
    for (let a = 0; a < n * 9; a += 9) {
      const xa = P[a], za = P[a + 2], xb = P[a + 3], zb = P[a + 5], xc = P[a + 6], zc = P[a + 8];
      if (Math.abs((xb - xa) * (zc - za) - (xc - xa) * (zb - za)) < 1e-9) continue;   // mặt dựng đứng: không cho độ cao
      const i0 = Math.max(0, Math.floor((Math.min(xa, xb, xc) - ax) / c)), i1 = Math.min(nx - 1, Math.floor((Math.max(xa, xb, xc) - ax) / c));
      const j0 = Math.max(0, Math.floor((Math.min(za, zb, zc) - az) / c)), j1 = Math.min(nz - 1, Math.floor((Math.max(za, zb, zc) - az) / c));
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) (O[j * nx + i] || (O[j * nx + i] = [])).push(a);
    }
    return { P, O, ax, az, nx, nz, c };
  }
  function caoNui(L, x, z) {   // độ cao mặt núi thật tại (x, z); null: chỗ ấy mô hình không có mặt nào
    const i = Math.floor((x - L.ax) / L.c), j = Math.floor((z - L.az) / L.c);
    if (i < 0 || j < 0 || i >= L.nx || j >= L.nz) return null;
    const o = L.O[j * L.nx + i], P = L.P;
    if (!o) return null;
    let y = null;
    for (let k = 0; k < o.length; k++) {
      const a = o[k], xa = P[a], za = P[a + 2], ux = P[a + 3] - xa, uz = P[a + 5] - za, wx = P[a + 6] - xa, wz = P[a + 8] - za;
      const det = ux * wz - wx * uz, px = x - xa, pz = z - za, s = (px * wz - wx * pz) / det, t = (ux * pz - px * uz) / det;
      if (s < -1e-4 || t < -1e-4 || s + t > 1.0001) continue;
      const h = P[a + 1] + s * (P[a + 4] - P[a + 1]) + t * (P[a + 7] - P[a + 1]);
      if (y === null || h > y) y = h;
    }
    return y;
  }
  function bamNui() { bamMot(CHO, W.nuiQuanAm, 0); bamMot(CHO2, W.nuiThap, 1); }   // mỗi ngọn núi một sổ khóm chờ, một lưới tam giác riêng
  function bamMot(DS, NV, k) {
    if (!DS.length || !NV || NV.state !== 'ready' || !NV.mesh) return;
    if (!luoiNui) luoiNui = [null, null];
    if (!luoiNui[k]) { try { luoiNui[k] = xepNui(NV.mesh); } catch (e) { luoiNui[k] = null; } }
    const L = luoiNui[k];
    if (!L) { DS.length = 0; return; }   // không đọc được lưới núi: giữ độ cao theo lưới 1 m
    for (const q of DS) {
      const N = q[0], i = q[1], y = caoNui(L, N.P[2 * i], N.P[2 * i + 1]);
      if (y !== null && Math.abs(y - q[2] - N.M[16 * i + 13]) < 2.5) N.M[16 * i + 13] = y - q[2];   // lệch quá 2,5 m so với lưới đi bộ: coi như đo nhầm, giữ nguyên
    }
    S.bam = (S.bam || 0) + DS.length; DS.length = 0;
    if (!HANG.length && !busy) luoiNui[k] = null;   // mọi tệp đã đặt xong: trả bộ nhớ (cần lại thì xếp lại)
    lx = 1e9;   // xét lại ở khung này: chép ma trận mới sang lưới
  }

  async function load(T) {
    const tt = T.tt; busy = true; tt.state = 'loading'; tt.tries++; S.state = 'loading';
    try {
      if (!Loader) {
        try { Loader = (await import('three/addons/loaders/GLTFLoader.js')).GLTFLoader; } catch (e) { tt.tries = 99; throw e; }
        if (!Loader) { tt.tries = 99; throw new Error('addon không có GLTFLoader'); }
      }
      const small = tt.tries > 1 || nhe();                                             // lần thử lại: bản nhẹ
      S.small = S.small || small; tt.url = CFG.dir + T.ten + (small ? '-nhe' : '') + '.glb';
      const gltf = await new Loader().loadAsync(tt.url);
      try { place(gltf, T, small); } catch (e) { tt.tries = 99; throw e; }
      tt.state = 'ready'; tt.error = null;
    } catch (e) {
      tt.error = (e && e.message) || String(e);
      if (tt.tries < 2) { tt.state = 'idle'; T.next = now + CFG.retryAfter; HANG.push(T); }
      else { tt.state = 'failed'; S.error = tt.error; console.warn('[hoa vườn] không tải được ' + T.ten + ' (' + T.la + ') — bỏ loài này: ' + tt.error); }
    }
    busy = false;
    if (HANG.length) { if (HANG[0].next < now + CFG.cach) HANG[0].next = now + CFG.cach; }
    else S.state = NHOM.length ? 'ready' : 'failed';
    S.credit = CFG.tep.filter((t) => t.tt.state === 'ready');
  }
  G.onUpdate((dt, t) => {
    now = t || 0;
    if (NHOM.length && S.shown) { uT.value = now; bamNui(); S.lod(false); }             // sau máy quay (thứ tự 50)
    if (busy || !HANG.length || now < HANG[0].next) return;
    const conn = navigator.connection;
    if (conn && conn.saveData) { for (const T of HANG) T.tt.state = 'skipped'; HANG.length = 0; if (!NHOM.length) S.state = 'skipped'; return; } // máy bật "tiết kiệm dữ liệu"
    load(HANG.shift());
  }, 58);

  // ảnh chia sẻ (G.snapshot) chụp bằng máy quay riêng: xét mức chi tiết theo máy quay ấy, chụp xong trả về máy quay chính
  if (G.events && G.events.on) {
    G.events.on('snapshot:before', (sc) => { if (NHOM.length && S.shown && sc && sc.position) S.lod(true, sc.position); });
    G.events.on('snapshot:after', () => { if (NHOM.length && S.shown) S.lod(true); });
  }

  // ghi công tác giả ở cuối bảng Cài đặt: chỉ những tệp đã tải được
  if (G.events && G.events.on) G.events.on('ui:settings', (box) => {
    if (!box || !box.appendChild || !S.credit || !S.credit.length || !S.shown) return;
    const lk = (label, href) => { const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px'; return a; };
    const p = U.el('p', 'muted small', 'Hoa cỏ trong vườn Quan Âm là các mô hình 3D trên Sketchfab, đã chỉnh sửa cho vừa trò chơi (tách từng khóm, giảm số mặt, ghép và chỉnh màu ảnh bề mặt, chỉnh pháp tuyến, đổi cỡ): ');
    S.credit.forEach((T, i) => {
      if (i) p.append('; ');
      p.append(T.la + ' — ', lk('"' + T.goc + '"', T.href), ' của ' + T.tg + ' (', lk(T.gp, T.gph), ')');
    });
    p.append('.');
    box.appendChild(p);
  });
}
