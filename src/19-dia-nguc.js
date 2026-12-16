// =====================================================================
//  CÕI U MINH: CHÍN TẦNG ĐỊA NGỤC (2026-12-17)
//  Chủ chùa: "Sử dụng các file GLB https://sketchfab.com/Lisenays/collections/dia-tang-vuong-bo-tat-… Dựng lại cõi u minh thành 1 map địa ngục rộng lớn,
//  trong đó có các loài quỷ quái. Tạo đường đi xuống dưới thung lũng theo hình bậc thang vòng tròn, khi xuống dưới cùng là điện của địa tạng vương bồ tát
//  tỏa sáng soi sáng cõi u minh địa ngục, 9 tầng địa ngục."
//
//  THAY CHO lòng chảo dung nham cũ của 19-mien-rong.js (hồ dung nham, hai sông lửa, cầu Nại Hà, đảo đá có tượng Địa Tạng: bỏ hết). Giữ: cổng U Minh trên tường tây
//  vườn Địa Tạng, đường đất, cầu đá qua sông, hẻm núi lửa (rút ngắn: nay dừng ở miệng hố x −311,5).
//
//  HÌNH DẠNG (DIA_NGUC, toạ độ thế giới, mét): hố tròn tâm C (−427; −18), miệng hố R_LIP 117 m; vành núi đá quanh miệng (19-mien-rong.js thoTayNgoai) cao 20…60 m.
//    Chín tầng là chín vành bậc thang đồng tâm. Tầng 1 sát chân vách miệng hố (R_W0 114 m) ở y 0,2 (ngang đáy hẻm); mỗi tầng thấp hơn tầng trên SAU = 7 m;
//    mặt tầng rộng 8,6 m (tầng 1) giảm dần 0,3 m mỗi tầng tới 6,2 m (tầng 9); giữa hai tầng là vách đá dốc đứng rộng chừng VACH = 2,4 m (mép vách có nhiễu, trừ quanh dốc).
//    Đáy (y −62,8) là vòng tròn bán kính 25,8 m: lối vòng đá ngoài cùng, hào dung nham (r 16,5…20,5), đảo đá giữa có nền tròn ba bậc (r 11 → 9,5) và ĐIỆN ĐỊA TẠNG.
//    Đường xuống: mỗi tầng một DỐC BẬC THANG men theo mép trong của tầng (dọc vách, dài 24 m theo cung: 4 m chiếu nghỉ trên, 16 m bậc đá, 4 m chiếu nghỉ dưới),
//    nằm trong dải [ri − VACH, ri + 1,4] (nửa ngoài khoét vào mặt tầng thành rãnh, nửa trong lấp vách); dốc sau lệch theo chiều quay một cung VAO = 55 m
//    so với chân dốc trước. Đi từ hẻm (góc 0, phía đông) xuống đáy là xoắn khoảng hai vòng, chừng 0,7 km. Cầu Nại Hà bắc qua hào ngay chân dốc cuối, điện quay mặt ra cầu.
//    Vũng dung nham trên các tầng (VUNG), thác dung nham đổ qua vách (THAC: bốn thác giữa các tầng, hai thác từ vành miệng hố xuống tầng 1).
//  ĐI LẠI (không dùng vật cản cho vách): G.heightAt / G.cam.dia đọc DIA_NGUC.h; col.resolve nhớ chỗ đứng trước của từng vật (WeakMap theo đối tượng vị trí) và
//    không cho bước nào dốc quá DOC_MAX (1,15 ≈ 49°): vách, mép dốc, bờ vũng, bờ hào, kè đảo đều tự chặn; trượt theo phương tiếp tuyến khi bị chặn.
//    G.nav.los lấy mẫu từng 0,5 m với cùng luật dốc; nút đường tự đi dọc TUYEN (đường xoắn xuống đáy, mỗi ≤ 8 m).
//  MÔ HÌNH: bộ sưu tập "Dia tang vuong bo tat" (Lisenays) trên Sketchfab, chỉ lấy mô hình CC BY 4.0 do chính tác giả làm (xem QUY bên dưới, bảng Cài đặt, README);
//    điện dựng bằng mã; tượng Địa Tạng dùng lại dia-tang.glb (chiwei, CC BY 4.0, cùng tệp với chính điện).
//  Cảnh tượng trưng (bia ở cửa hẻm và bia từng tầng nói rõ: mỗi tầng là một phiền não), không tả hình phạt; quỷ chỉ đi lại, không đuổi, không đánh người chơi.
//  QUỶ QUÁI: tám loài dựng bằng mã đặt sẵn (chó ngục, trâu lửa, quỷ ba đầu, mắt quỷ, dơi, quỷ dung nham, người cây, quỷ canh thành), cùng cây khô tầng 1–2 và cột đá
//    đấu trường tầng 5. Tệp mô hình nào đã chuyển vào assets/mo-hinh (QUY[i].glb.co = true) thì tải về thay đúng loài ấy. 2026-12-17 chưa tải được tệp nào
//    (chủ chùa chưa đăng nhập Sketchfab trong pane), nên mọi Q.glb.co = false.
//  MÁY QUAY: trong hố G.cam.dia chỉ đọc mặt hố; G.cam.duoiDat (00-core) cho máy quay xuống dưới mức 0,4 m.
//  Trạng thái: G.world.diaNguc = { state, nhe, tep: { ten: { state, error } }, quy, tris, bat, show(on), DN, hoa, nut, QUY, tai(), diDuoc(x, z), qua }.
// =====================================================================
const DIA_NGUC = (() => {
  const PI = Math.PI, TAU = PI * 2;
  const sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const hsh = (i, j) => { let h = Math.imul(i | 0, 374761393) ^ Math.imul(j | 0, 668265263); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const vn = (x, z) => {
    const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
    const a = hsh(xi, zi), b = hsh(xi + 1, zi), c = hsh(xi, zi + 1), d = hsh(xi + 1, zi + 1);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  };
  const C = { x: -427, z: -18 };
  const R_LIP = 117, R_W0 = 114, VACH = 2.4, SAU = 7, Y1 = 0.2, DOC_MAX = 1.15;
  // tên chín tầng: [số, tên nơi, phiền não, câu trên bia]
  const TEN = [
    ['MỘT', 'Vực Tro Tàn', 'Tham', 'Lòng tham như lửa, càng thêm củi càng cháy, cháy hết chỉ còn tro.'],
    ['HAI', 'Rừng Cây Khô', 'Sân', 'Một niệm sân nổi lên, lửa đốt cả rừng công đức.'],
    ['BA', 'Đồng Chó Ngục', 'Si', 'Si mê đuổi theo bóng mình, chạy mãi chẳng tới đâu.'],
    ['BỐN', 'Suối Dung Nham', 'Mạn', 'Ngã mạn sôi như dung nham, không còn chỗ cho nước mát.'],
    ['NĂM', 'Đấu Trường Lửa', 'Đố kỵ', 'Hơn thua, ganh ghét: thắng người cũng là thua chính mình.'],
    ['SÁU', 'Hang Mắt Quỷ', 'Nghi', 'Lòng nghi sinh ra trăm con mắt, mắt nào cũng thấy quỷ.'],
    ['BẢY', 'Vực Ba Đầu', 'Tà kiến', 'Ba đầu ba hướng: thấy sai thì lòng chia ba, không yên.'],
    ['TÁM', 'Thành Lửa Đen', 'Oán hận', 'Ôm oán như nắm than hồng định ném người, tay mình bỏng trước.'],
    ['CHÍN', 'Bờ Vô Minh', 'Vô minh', 'Vô minh là gốc mọi khổ; trí tuệ soi tới đâu, bóng tối tan tới đó.'],
  ];
  const TANG = [];
  let rr0 = R_W0;
  for (let k = 0; k < 9; k++) { const w = 8.6 - 0.3 * k; TANG.push({ k, ro: rr0, ri: rr0 - w, w, rm: rr0 - w / 2, y: Y1 - SAU * k, vung: [] }); rr0 -= w + VACH; }
  const DAY = { r: rr0, y: Y1 - SAU * 9 };                  // r 25,8; y −62,8
  const HAO = { r0: 16.5, r1: 20.5, y: DAY.y - 0.85, day: DAY.y - 1.7 }; // hào dung nham quanh đảo (mặt dung nham y)
  const DAO = { r: 16.5, y: DAY.y + 0.5 };                   // đảo giữa đáy
  const NEN = { r0: 11, r1: 9.5, y: DAY.y + 0.5 + 1.05 };    // nền tròn của điện: ba bậc từ r 11 lên r 9,5
  const goc = (th, a) => { let d = (th - a) % TAU; if (d < 0) d += TAU; return d; }; // góc đi từ a tới th theo chiều tăng, 0…2π
  // ---------- dốc bậc thang ----------
  const DOC_DAI = 24, VAO = 55;
  { let th = 0; for (let k = 0; k < 9; k++) { const T = TANG[k], rr = T.ri - 0.5; th += VAO / T.rm; const a = th; th += DOC_DAI / rr; T.doc = { k, a, b: th, rr, r0: T.ri - VACH, r1: T.ri + 1.4, y0: T.y, y1: k < 8 ? TANG[k + 1].y : DAY.y }; } }
  const docS = (D, th) => { const d = goc(th, D.a), L = D.b - D.a; return d > L ? -1 : d / L; }; // vị trí dọc dốc 0…1, −1 nếu ngoài
  const docYs = (D, s) => (s < 0.16 ? D.y0 : s > 0.76 ? D.y1 : D.y0 + ((D.y1 - D.y0) * (s - 0.16)) / 0.6);
  const cungDoc = (D, th, r) => { const d = goc(th, D.a), L = D.b - D.a; return d <= L ? 0 : Math.min(d - L, TAU - d) * r; }; // cung (m) từ th tới khoảng góc của dốc
  // tầng một đón người từ hẻm ở góc 0; đoạn đường đi trên mỗi tầng (để vũng, thác, quỷ tránh lối)
  for (let k = 0; k < 9; k++) TANG[k].di = [k ? TANG[k - 1].doc.b : -0.1, TANG[k].doc.b];
  const trenLoi = (k, th, r, mm) => { const T = TANG[k], a = T.di[0], b = T.di[1], d = goc(th, a), L = b - a; return d <= L + mm / r || TAU - d <= mm / r; };
  // ---------- cầu Nại Hà qua hào: thẳng phía trong chân dốc cuối ----------
  const D9 = TANG[8].doc, CAU = { th: D9.a + 0.88 * (D9.b - D9.a), r0: HAO.r1 + 1.0, r1: HAO.r0 - 0.7, rong: 2.8, vong: 0.9 };
  CAU.ux = Math.cos(CAU.th); CAU.uz = Math.sin(CAU.th);
  function cauY(x, z) {
    const dx = x - C.x, dz = z - C.z, a = dx * CAU.ux + dz * CAU.uz, e = -dx * CAU.uz + dz * CAU.ux;
    if (Math.abs(e) > CAU.rong / 2 + 0.05) return null;
    const t = (CAU.r0 - a) / (CAU.r0 - CAU.r1); if (t < 0 || t > 1) return null;
    return DAY.y + (DAO.y - DAY.y) * t + CAU.vong * Math.sin(PI * t);
  }
  // ---------- vũng dung nham trên mặt tầng, thác ----------
  const VUNG = [], THAC = [];
  function vung(k, th, r, rx, rz, nguon) { // rx: nửa trục theo phương tiếp tuyến, rz: theo phương bán kính
    const T = k >= 0 ? TANG[k] : null, c = Math.cos(th), s = Math.sin(th);
    const V = { k, th, r, x: C.x + c * r, z: C.z + s * r, rx, rz, tx: -s, tz: c, nx: c, nz: s, y: (T ? T.y : DAY.y) - 0.32, p: (k * 1.7 + th * 3.1) % 6.3, nguon: !!nguon };
    VUNG.push(V); if (T) T.vung.push(V); return V;
  }
  const lVung = (V, x, z) => { const dx = x - V.x, dz = z - V.z, a = (dx * V.tx + dz * V.tz) / V.rx, b = (dx * V.nx + dz * V.nz) / V.rz, g = Math.atan2(b, a); return Math.hypot(a, b) / (1 + 0.1 * Math.sin(3 * g + V.p) + 0.05 * Math.sin(5 * g + 2 * V.p)); };
  const xaVung = (th, r, m) => { for (const V of VUNG) if (Math.hypot(C.x + Math.cos(th) * r - V.x, C.z + Math.sin(th) * r - V.z) < m) return false; return true; };
  function chonGoc(k, th0, r, mm, xaM, k2) { // góc gần th0 nhất mà không nằm trên lối đi của tầng k (và k2), không gần vũng khác
    for (let i = 0; i < 120; i++) {
      const th = th0 + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 0.05;
      if (trenLoi(k, th, r, mm)) continue;
      if (k2 !== undefined && k2 < 9 && trenLoi(k2, th, TANG[k2].rm, mm)) continue;
      if (!xaVung(th, r, xaM)) continue;
      return th;
    }
    return th0;
  }
  // thác giữa hai tầng: nguồn là vũng nhỏ ở mép trong tầng k, rơi qua vách xuống vũng ở mép ngoài tầng k + 1
  for (const [k, th0] of [[2, 5.0], [3, 1.0], [6, 4.2], [7, 0.6]]) {
    const T = TANG[k], th = chonGoc(k, th0, T.ri + 1.4, 9, 10, k + 1), T2 = k < 8 ? TANG[k + 1] : null;
    vung(k, th, T.ri + 1.5, 1.9, 1.0, true);
    if (T2) vung(k + 1, th, T2.ro - 1.6, 2.4, 1.3);
    THAC.push({ k, th, r0: T.ri + 0.8, r1: T.ri - VACH - 0.6, rong: 2.2, y0: T.y, y1: T2 ? T2.y : DAY.y });
  }
  // hai thác từ vành miệng hố xuống tầng một (phía tây, phía bắc)
  for (const th0 of [3.3, 4.55]) { const th = chonGoc(0, th0, R_W0 - 1.8, 9, 10); vung(0, th, R_W0 - 1.9, 3.0, 1.5); THAC.push({ k: -1, th, r0: R_LIP + 1.5, r1: R_W0 - 1.0, rong: 3.2, y0: null, y1: Y1, vanh: true }); }
  // vũng lớn: tầng bốn (Suối Dung Nham) năm vũng, tầng tám ba vũng
  for (const th0 of [4.0, 4.8, 5.7, 0.45, 1.35]) { const T = TANG[3], th = chonGoc(3, th0, T.ro - 2.1, 7, 9); vung(3, th, T.ro - 2.1, 3.2, 1.5); }
  for (const th0 of [5.0, 5.8, 3.9]) { const T = TANG[7], th = chonGoc(7, th0, T.ro - 1.9, 7, 8); vung(7, th, T.ro - 1.9, 2.6, 1.3); }

  // ---------- độ cao ----------
  let ngoaiY = () => Y1; // độ cao đất ngay ngoài miệng hố (19-mien-rong.js gắn hTay vào đây)
  let E_IN = 0, E_OUT = 0, NK = 1;
  function canh(k, th) { // mép trong tầng k (đỉnh vách k → k + 1) và chân vách (mép ngoài tầng k + 1), có nhiễu; gần dốc k thì phẳng tròn
    const T = TANG[k], c = Math.cos(th), s = Math.sin(th), x = c * T.ri, z = s * T.ri;
    NK = sst(3, 10, cungDoc(T.doc, th, T.ri));
    const n1 = vn(x * 0.21 + k * 7.31, z * 0.21 - k * 3.17), n2 = vn(x * 0.13 - k * 2.9, z * 0.13 + k * 5.3);
    E_IN = T.ri + 1.0 * (n1 - 0.5) * NK;
    E_OUT = E_IN - VACH * (1 + 0.5 * (n2 - 0.5) * NK);
  }
  function vachNgoai(th) { // chân vách miệng hố (mép ngoài tầng một); quanh cửa hẻm thì tròn đều
    const g0 = Math.abs(Math.atan2(Math.sin(th), Math.cos(th))) * R_W0, nG = sst(6, 16, g0);
    return R_W0 + 0.9 * (vn(Math.cos(th) * 27 + 3.3, Math.sin(th) * 27 - 1.7) - 0.5) * nG;
  }
  function matTang(k, r, th, eOut, nkTren) { // mặt tầng k: gồ nhẹ, chân vách phía trên có ụ đá vụn, vũng dung nham
    const T = TANG[k], c = Math.cos(th), s = Math.sin(th), x = C.x + c * r, z = C.z + s * r;
    let y = T.y + 0.16 * (vn(x * 0.35 + k, z * 0.35 - k) - 0.5) + 0.3 * sst(eOut - 0.9, eOut, r) * nkTren;
    for (let i = 0; i < T.vung.length; i++) {
      const V = T.vung[i]; if (Math.abs(x - V.x) > V.rx + 3 || Math.abs(z - V.z) > V.rx + 3) continue;
      const L = lVung(V, x, z); if (L < 1.35) y = Math.min(y, L < 1 ? T.y - 0.9 : T.y - 0.9 + ((L - 1) / 0.35) * 0.9);
    }
    return y;
  }
  function hP(r, th) { // độ cao trong hố theo bán kính, góc (không tính cầu)
    const e1 = vachNgoai(th);
    if (r >= e1) { // vách miệng hố: từ tầng một lên tới đất ngoài miệng hố, mép trên bo tròn, mặt vách gồ ghề
      const yo = ngoaiY(C.x + Math.cos(th) * R_LIP, C.z + Math.sin(th) * R_LIP), t = Math.min(1, (r - e1) / Math.max(0.5, R_LIP - e1));
      const g0 = Math.abs(Math.atan2(Math.sin(th), Math.cos(th))) * R_W0, bu = 1.4 * (vn(Math.cos(th) * 34 + r * 0.35, Math.sin(th) * 34 - r * 0.2) - 0.5) * Math.sin(PI * t) * sst(6, 16, g0);
      return Y1 + (yo - Y1) * Math.pow(t, 0.8) + bu;
    }
    let eOut = e1, nkTren = sst(6, 16, Math.abs(Math.atan2(Math.sin(th), Math.cos(th))) * R_W0);
    for (let k = 0; k < 9; k++) {
      const T = TANG[k];
      canh(k, th);
      if (r >= E_IN) { // trên mặt tầng k
        const s = r <= T.doc.r1 ? docS(T.doc, th) : -1; if (s >= 0) return docYs(T.doc, s);
        return matTang(k, r, th, eOut, nkTren);
      }
      if (r >= E_OUT) { // vách k → k + 1 (hoặc dốc lấp vách)
        const s = r >= T.doc.r0 ? docS(T.doc, th) : -1; if (s >= 0) return docYs(T.doc, s);
        const y1 = k < 8 ? TANG[k + 1].y : DAY.y, t = (r - E_OUT) / Math.max(0.3, E_IN - E_OUT), c = Math.cos(th) * r, s2 = Math.sin(th) * r;
        return y1 + (T.y - y1) * (0.88 * t + 0.12 * sst(0, 1, t)) + 0.5 * (vn(c * 0.4 + k * 2.1, s2 * 0.4 - k * 1.3 + (T.y - y1) * t * 0.35) - 0.5) * Math.sin(PI * t);
      }
      eOut = E_OUT; nkTren = NK;
    }
    // đáy
    if (r >= HAO.r1) { const x = C.x + Math.cos(th) * r, z = C.z + Math.sin(th) * r; return DAY.y + 0.1 * (vn(x * 0.4, z * 0.4) - 0.5) + 0.3 * sst(eOut - 0.9, eOut, r) * nkTren; }
    if (r > HAO.r0) return HAO.day + 1.7 * sst(HAO.r1 - 0.6, HAO.r1, r);       // hào: bờ ngoài thoải, phía đảo là kè đứng
    if (r > NEN.r0) return DAO.y;
    if (r > NEN.r1) return DAO.y + ((NEN.y - DAO.y) * (NEN.r0 - r)) / (NEN.r0 - NEN.r1); // ba bậc nền điện (đi như dốc)
    return NEN.y;
  }
  const rTai = (x, z) => Math.hypot(x - C.x, z - C.z);
  function h(x, z) { // độ cao mặt đất trong hố (cả cầu Nại Hà); null nếu ngoài miệng hố
    const dx = x - C.x, dz = z - C.z; if (dx * dx + dz * dz >= R_LIP * R_LIP) return null;
    const c = cauY(x, z); if (c !== null) return c;
    return hP(Math.hypot(dx, dz), Math.atan2(dz, dx));
  }
  function sang(x, z) { // 0…1: gần dung nham (vũng, hào, thác) thì đất hắt ánh đỏ
    const r = rTai(x, z); let s = 0;
    if (r < HAO.r1 + 4 && r > HAO.r0 - 3) s = 1 - sst(0, 3.2, Math.max(HAO.r0 - r, r - HAO.r1, 0));
    for (const V of VUNG) { if (Math.abs(x - V.x) > V.rx + 4 || Math.abs(z - V.z) > V.rx + 4) continue; s = Math.max(s, 1 - sst(1.0, 2.0, lVung(V, x, z))); }
    for (const F of THAC) {
      const c = Math.cos(F.th), sn = Math.sin(F.th), dx = x - C.x, dz = z - C.z, a = dx * c + dz * sn, e = Math.abs(-dx * sn + dz * c);
      if (a > F.r1 - 1 && a < F.r0 + 1) s = Math.max(s, (1 - sst(F.rong * 0.5, F.rong * 0.5 + 2.5, e)) * 0.85);
    }
    return s;
  }
  function tang(x, z) { // tầng đang đứng (0…8), 9 = đáy, −1 = vách miệng hố / ngoài
    const y = h(x, z); if (y === null) return -1;
    if (rTai(x, z) < DAY.r + 0.3 && y < DAY.y + 2.5) return 9;
    const k = Math.round((Y1 - y) / SAU); return k < 0 ? -1 : Math.min(8, k);
  }
  function ten(x, z) { // tên nơi (26-ban-do.js qua MIEN_RONG.ten); null nếu ngoài hố
    const r = rTai(x, z); if (r >= R_LIP + 1) return null;
    if (cauY(x, z) !== null) return 'Cầu Nại Hà';
    if (r < NEN.r0 + 0.6) return 'Điện Địa Tạng';
    const k = tang(x, z);
    if (k === 9) return 'Đáy U Minh';
    if (k < 0 || (r > R_W0 - 0.5 && h(x, z) > Y1 + 2)) return Math.abs(Math.atan2(z - C.z, x - C.x)) * R_LIP < 12 ? 'Cửa U Minh' : 'Vách hố U Minh';
    return 'Tầng ' + TEN[k][0].charAt(0) + TEN[k][0].slice(1).toLowerCase() + ' · ' + TEN[k][1];
  }
  // ---------- đường xoắn từ cửa hẻm xuống điện (bản đồ, nút đường tự đi) ----------
  const P = (r, th) => [C.x + r * Math.cos(th), C.z + r * Math.sin(th)];
  const TUYEN = [[-311.5, -18]];
  {
    let thc = 0;
    const cung = (r, a, b, buoc) => { const n = Math.max(1, Math.ceil(((b - a) * r) / buoc)); for (let i = 1; i <= n; i++) TUYEN.push(P(r, a + ((b - a) * i) / n)); };
    for (let k = 0; k < 9; k++) {
      const T = TANG[k], D = T.doc, thA = D.a + 0.08 * (D.b - D.a), thB = D.a + 0.88 * (D.b - D.a);
      TUYEN.push(P(T.rm, thc)); cung(T.rm, thc, thA, 6.5);
      TUYEN.push(P(D.rr, thA)); cung(D.rr, thA, thB, 5);
      thc = thB;
    }
    TUYEN.push(P(23.3, thc), P(CAU.r0 + 0.2, CAU.th), P((CAU.r0 + CAU.r1) / 2, CAU.th), P(CAU.r1 - 0.4, CAU.th), P(NEN.r0 + 1.0, CAU.th), P(7.6, CAU.th));
  }
  return {
    C, R_LIP, R_W0, VACH, SAU, Y1, DOC_MAX, TEN, TANG, DAY, HAO, DAO, NEN, CAU, VUNG, THAC, TUYEN, DOC_DAI,
    sst, vn, goc, docS, docYs, cauY, lVung, trenLoi, vachNgoai, hP, h, rTai, sang, tang, ten, P,
    datNgoai(f) { ngoaiY = f; },
    trong: (x, z, m = 0) => rTai(x, z) < R_LIP + m,
  };
})();

function buildDiaNguc(G) {
  const { THREE, util: U, scene } = G, W = G.world || (G.world = {}), col = G.collide, KB = G.build, DN = DIA_NGUC;
  if (!THREE || !U || !scene || !col || !G.heightAt || !G.onUpdate) return;
  const PI = Math.PI, TAU = PI * 2, sst = DN.sst, C = DN.C;
  const safe = (ten, f) => { try { return f(); } catch (e) { console.warn('[địa ngục] ' + ten + ':', e); return null; } };
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const NHE = !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);
  const TIET_KIEM = !!(navigator.connection && navigator.connection.saveData);
  const S = (W.diaNguc = { state: 'building', nhe: NHE, tep: {}, quy: 0, tris: 0, bat: true, error: null, show: null, DN });
  const giu = new THREE.Group(); giu.name = 'diaNguc'; scene.add(giu);
  const bien = (...a) => { const m = KB.addSign(...a); if (m && m.parent) { m.parent.remove(m); giu.add(m); } return m; }; // KB.addSign thêm thẳng vào scene; dời vào giu (gốc toạ độ) để ẩn cùng cả cõi
  const uT = { value: 0 };
  const rnd = U.rng(20261217);
  const C3 = (hex) => new THREE.Color(hex);
  const P3 = (r, th, y) => new THREE.Vector3(C.x + r * Math.cos(th), y, C.z + r * Math.sin(th));
  const yaw = (dx, dz) => Math.atan2(dx, dz); // quay trục +z cục bộ về hướng (dx, dz)
  const DEN_DN = { value: new THREE.Vector4(C.x, DN.NEN.y + 6.5, C.z, 1) }; // ánh sáng của Bồ Tát: tâm sáng, cường độ (nhịp chậm)

  // =====================================================================
  //  VẬT CẢN RIÊNG (lưới ô 8 m) + quỷ đang đi (vật cản động)
  // =====================================================================
  const LUOI = new Map(), O8 = 8, kL = (i, j) => i * 100003 + j, DONG = [];
  function vatCan(x, z, r) { const k = kL(Math.floor(x / O8), Math.floor(z / O8)); let a = LUOI.get(k); if (!a) LUOI.set(k, (a = [])); a.push({ x, z, r }); }
  function quetCan(x, z, r, f) {
    const i0 = Math.floor((x - 4) / O8), i1 = Math.floor((x + 4) / O8), j0 = Math.floor((z - 4) / O8), j1 = Math.floor((z + 4) / O8);
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) { const a = LUOI.get(kL(i, j)); if (a) for (const c of a) if (f(c)) return true; }
    for (const c of DONG) if (c.on && f(c)) return true;
    return false;
  }
  const cham = (x, z, r) => quetCan(x, z, r, (c) => { const dx = x - c.x, dz = z - c.z, m = c.r + r; return dx * dx + dz * dz < m * m; });
  const day = (p, r) => quetCan(p.x, p.z, r, (c) => { const dx = p.x - c.x, dz = p.z - c.z, m = c.r + r, d2 = dx * dx + dz * dz; if (d2 < m * m) { const d = Math.sqrt(d2) || 1e-4; p.x = c.x + (dx / d) * m; p.z = c.z + (dz / d) * m; } return false; });
  const ganTuyen = (() => { // khoảng cách tới đường xoắn (lúc dựng)
    const T = DN.TUYEN;
    return (x, z) => { let b = Infinity; for (let i = 0; i + 1 < T.length; i++) { const a = T[i], c = T[i + 1], dx = c[0] - a[0], dz = c[1] - a[1], l2 = dx * dx + dz * dz; let t = l2 ? ((x - a[0]) * dx + (z - a[1]) * dz) / l2 : 0; t = t < 0 ? 0 : t > 1 ? 1 : t; b = Math.min(b, Math.hypot(x - a[0] - dx * t, z - a[1] - dz * t)); } return b; };
  })();
  const trongVung = (x, z, m) => { for (const V of DN.VUNG) if (Math.hypot(x - V.x, z - V.z) < V.rx + m) return true; return false; };

  // =====================================================================
  //  VẬT LIỆU
  // =====================================================================
  const BM = G.beMat && G.beMat.uni;
  const xam = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); xam.needsUpdate = true;
  const U_DA = BM && BM.bmDa ? BM.bmDa : { value: xam }, U_ON = BM && BM.bmOn ? BM.bmOn : { value: 0 };
  const GL_NHIEU = [
    'float dnH( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }',
    'float dnN( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( dnH( i ), dnH( i + vec2( 1.0, 0.0 ) ), f.x ), mix( dnH( i + vec2( 0.0, 1.0 ) ), dnH( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }',
    'float dnF( vec2 p ) { return 0.5 * dnN( p ) + 0.3 * dnN( p * 2.07 + 7.1 ) + 0.2 * dnN( p * 4.3 - 3.7 ); }',
  ].join('\n');
  // đất hố: Lambert màu đỉnh + vân đá (19-be-mat.js), sâu thì tối dần (vách che trời), vết nứt lửa trên vách, ánh dung nham (aSang), ánh vàng của điện (DEN_DN)
  function matHo(ten, o = {}) {
    const m = new THREE.MeshLambertMaterial({ vertexColors: true });
    m.name = ten;
    if (o.lech) { m.polygonOffset = true; m.polygonOffsetFactor = -2; m.polygonOffsetUnits = -2; }
    m.onBeforeCompile = (sh) => {
      sh.uniforms.bmDa = U_DA; sh.uniforms.bmOn = U_ON; sh.uniforms.uDnT = uT; sh.uniforms.uDnDen = DEN_DN;
      sh.vertexShader = sh.vertexShader
        .replace('#include <common>', '#include <common>\nattribute float aSang;\nvarying float vDnS;\nvarying vec3 vDnP;\nvarying vec3 vDnN;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n\tvDnP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz; vDnN = normalize( mat3( modelMatrix ) * objectNormal ); vDnS = aSang;');
      sh.fragmentShader = sh.fragmentShader
        .replace('#include <common>', '#include <common>\nuniform sampler2D bmDa;\nuniform float bmOn, uDnT;\nuniform vec4 uDnDen;\nvarying float vDnS;\nvarying vec3 vDnP;\nvarying vec3 vDnN;\n' + GL_NHIEU)
        .replace('#include <color_fragment>', [
          '#include <color_fragment>',
          '\tvec3 dnNw = normalize( vDnN );',
          '\tfloat dnSt = 1.0 - smoothstep( 0.55, 0.85, dnNw.y );',
          '\tvec2 dnUv = abs( dnNw.x ) > abs( dnNw.z ) ? vDnP.zy : vDnP.xy;',
          '\tfloat dnTs = mix( texture2D( bmDa, vDnP.xz * 0.45 ).r, texture2D( bmDa, dnUv * 0.38 ).r, dnSt );',
          '\tdiffuseColor.rgb *= mix( 1.0, 1.0 + ( dnTs - 0.5 ) * 0.9, bmOn );',
          '\tvec3 dnAlb = diffuseColor.rgb;',
          '\tdiffuseColor.rgb *= mix( 1.0, 0.42, smoothstep( 2.0, -58.0, vDnP.y ) );',
        ].join('\n'))
        .replace('#include <emissivemap_fragment>', [
          '#include <emissivemap_fragment>',
          '\ttotalEmissiveRadiance += vDnS * vDnS * vec3( 1.0, 0.3, 0.06 ) * ( 0.75 + 0.25 * sin( uDnT * 1.3 + vDnP.x * 0.21 + vDnP.z * 0.17 ) );',
          '\t{',
          '\t\tfloat n = dnF( vDnP.xz * 0.23 + vec2( vDnP.y * 0.31, -vDnP.y * 0.17 ) );',
          '\t\tfloat nut = smoothstep( 0.03, 0.0, abs( n - 0.5 ) ) * dnSt;',
          '\t\tfloat sau = smoothstep( -4.0, -50.0, vDnP.y );',
          '\t\ttotalEmissiveRadiance += nut * vec3( 1.0, 0.3, 0.05 ) * ( 0.2 + 0.9 * sau ) * ( 0.7 + 0.3 * sin( uDnT * 0.9 + n * 12.0 ) );',
          '\t\tvec3 toL = uDnDen.xyz - vDnP; float d = length( toL );',
          '\t\tfloat g = ( exp( -d / 26.0 ) + exp( -d / 75.0 ) * 0.3 ) * uDnDen.w;',
          '\t\tfloat f = 0.3 + 0.7 * max( 0.0, dot( dnNw, toL / max( d, 0.001 ) ) );',
          '\t\ttotalEmissiveRadiance += dnAlb * vec3( 1.0, 0.78, 0.42 ) * g * f * 3.2;',
          '\t}',
        ].join('\n'));
    };
    m.customProgramCacheKey = () => 'dia-nguc-dat|' + (o.lech ? 1 : 0);
    return m;
  }
  const matDat = matHo('diaNguc:dat'), matDaBac = matHo('diaNguc:bac-da', { lech: true });
  // dung nham: tự phát sáng, vân chảy (chay: chảy theo chiều dài dải, aDnUv.y = mét); có ảnh dung nham tải về thì trộn vào
  const U_ANH = { value: xam }, U_ANH_ON = { value: 0 };
  function matDung(chay) {
    const m = new THREE.MeshBasicMaterial({ color: 0xffffff, side: chay ? THREE.DoubleSide : THREE.FrontSide });
    m.name = 'diaNguc:dung-nham' + (chay ? '-thac' : '');
    m.onBeforeCompile = (sh) => {
      sh.uniforms.uDnT = uT; sh.uniforms.uAnh = U_ANH; sh.uniforms.uAnhOn = U_ANH_ON;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aDnUv;\nvarying vec2 vDnUv;\nvarying vec3 vDnP;')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n\tvDnUv = aDnUv; vDnP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uDnT, uAnhOn;\nuniform sampler2D uAnh;\nvarying vec2 vDnUv;\nvarying vec3 vDnP;\n' + GL_NHIEU)
        .replace('vec4 diffuseColor = vec4( diffuse, opacity );', [
          (chay ? '\tvec2 q = vec2( vDnUv.x * 1.4, vDnUv.y * 0.22 - uDnT * 1.6 );' : '\tvec2 q = vDnP.xz * 0.13 + vec2( uDnT * 0.035, -uDnT * 0.025 );'),
          '\tfloat n = dnF( q + dnF( q * 0.7 + uDnT * 0.05 ) * 1.3 );',
          '\tvec3 lc = mix( vec3( 0.09, 0.03, 0.02 ), vec3( 1.45, 0.36, 0.05 ), smoothstep( 0.36, 0.6, n ) );',
          '\tlc = mix( lc, vec3( 2.0, 1.0, 0.28 ), smoothstep( 0.7, 0.86, n ) );',
          '\tif ( uAnhOn > 0.5 ) { vec3 a = texture2D( uAnh, q * 0.55 ).rgb; lc = mix( lc, a * a * vec3( 2.2, 1.5, 1.1 ) + lc * 0.35, 0.6 ); }',
          '\tlc *= 0.85 + 0.15 * sin( uDnT * 2.0 + vDnP.x * 0.3 + vDnP.z * 0.2 );',
          '\tvec4 diffuseColor = vec4( lc, opacity );',
        ].join('\n'));
    };
    m.customProgramCacheKey = () => 'dia-nguc-dung|' + (chay ? 1 : 0);
    return m;
  }
  const matDungNam = matDung(false), matDungThac = matDung(true);
  const matDa = new THREE.MeshLambertMaterial({ vertexColors: true }); matDa.name = 'diaNguc:da'; // không dùng G.mats.vc (vật liệu ấy phủ rêu lên đá)
  const matSon = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 30, specular: 0x3a2010, emissive: 0x1a0805 }); matSon.name = 'diaNguc:son';
  const matVang = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 70, specular: 0xb08a40, emissive: 0x5a3c0c, flatShading: true }); matVang.name = 'diaNguc:vang';
  const matNgoi = new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 50, specular: 0x8a6a30, emissive: 0x3a2606, side: THREE.DoubleSide }); matNgoi.name = 'diaNguc:ngoi';

  // =====================================================================
  //  ĐẤT HỐ: lưới cực (cột theo góc, mỗi cột cùng số nút theo bán kính; nút bám đúng mép tầng / chân vách có nhiễu), chia 16 khối cho máy tự bỏ khối ngoài khung nhìn
  // =====================================================================
  const NA = NHE ? 176 : 320, NI = NHE ? 1 : 3, NV = NHE ? 2 : 3;
  const MAU = { tro: C3(0x4a4440), tro2: C3(0x3a3532), bazan: C3(0x25201e), bazan2: C3(0x302926), do: C3(0x6a2a14), da: C3(0x585048), daSang: C3(0x7c705e), vach: C3(0x2b2522) };
  function cotNut(th) { // bán kính các nút của một cột (từ ngoài vào trong)
    const R = [DN.R_LIP + 4, DN.R_LIP + 2.4, DN.R_LIP + 1.1, DN.R_LIP];
    const e1 = DN.vachNgoai(th);
    for (const f of [0.75, 0.5, 0.28, 0.12, 0.04]) R.push(e1 + (DN.R_LIP - e1) * f);
    R.push(e1);
    let eOut = e1;
    const tmp = { };
    for (let k = 0; k < 9; k++) {
      const T = DN.TANG[k];
      // mép tầng (lặp lại công thức canh() của DIA_NGUC: tính qua hP ở hai bán kính dò thì đắt; dùng lại bằng cách gọi hP không được nên tính trực tiếp)
      const c = Math.cos(th), s = Math.sin(th), x = c * T.ri, z = s * T.ri;
      const d = DN.goc(th, T.doc.a), L = T.doc.b - T.doc.a, cung = d <= L ? 0 : Math.min(d - L, TAU - d) * T.ri, nk = sst(3, 10, cung);
      const n1 = DN.vn(x * 0.21 + k * 7.31, z * 0.21 - k * 3.17), n2 = DN.vn(x * 0.13 - k * 2.9, z * 0.13 + k * 5.3);
      const eIn = T.ri + 1.0 * (n1 - 0.5) * nk, eNext = eIn - DN.VACH * (1 + 0.5 * (n2 - 0.5) * nk);
      // mặt tầng: eOut … eIn
      R.push(eOut - 0.22);
      const a = eOut - 0.22, b = eIn + 1.65;
      for (let i = 1; i <= NI; i++) R.push(a + ((b - a) * i) / (NI + 1));
      R.push(eIn + 1.65, eIn + 1.4, eIn + 0.22, eIn);
      // vách: eIn … eNext
      R.push(eIn - 0.12);
      for (let i = 1; i <= NV; i++) R.push(eIn - 0.12 + ((eNext + 0.1 - (eIn - 0.12)) * i) / (NV + 1));
      R.push(eNext + 0.1, eNext);
      eOut = eNext;
      tmp.e = eOut;
    }
    // đáy: lối vòng, hào, đảo, nền điện
    R.push(eOut - 0.22, DN.HAO.r1 + 2.2, DN.HAO.r1 + 0.9, DN.HAO.r1, DN.HAO.r1 - 0.35, DN.HAO.r1 - 0.7, (DN.HAO.r0 + DN.HAO.r1) / 2, DN.HAO.r0 + 0.3, DN.HAO.r0 + 0.04, DN.HAO.r0);
    R.push(DN.HAO.r0 - 0.3, 14.2, 12.4, DN.NEN.r0, 10.5, 10.0, DN.NEN.r1, 7, 4, 1.2);
    return R;
  }
  const NR = cotNut(0).length;
  safe('đất hố', () => {
    const KHOI = 16, mot = NA / KHOI, hNgoai = G.heightAt; // lúc này G.heightAt còn là của 19-mien-rong.js (đúng lưới đất miền tây, vùng đất mở)
    const cot = []; // [{ th, R, Y, S }]
    for (let i = 0; i < NA; i++) {
      const th = (i / NA) * TAU, R = cotNut(th), Y = new Float32Array(NR), Sg = new Float32Array(NR);
      for (let j = 0; j < NR; j++) {
        const r = R[j], x = C.x + r * Math.cos(th), z = C.z + r * Math.sin(th);
        let y;
        if (r >= DN.R_LIP) y = hNgoai(x, z) - (r > DN.R_LIP + 2 ? 0.3 : 0); // vòng chồng mép với đất miền tây: ngoài vòng khoét thì hạ nhẹ cho đất kia phủ lên
        else {
          y = DN.hP(r, th);
          if (r < DN.NEN.r1 + 0.1) y -= 0.06; // dưới mặt nền điện (nền dựng riêng): khỏi nhấp nháy
          for (const T of DN.TANG) { const D = T.doc; if (r >= D.r0 && r <= D.r1) { const s = DN.docS(D, th); if (s > 0.15 && s < 0.77) y -= 0.25; } } // dưới bậc đá: hạ cho bậc phủ kín
        }
        Y[j] = y; Sg[j] = r >= DN.R_LIP ? 0 : DN.sang(x, z);
      }
      cot.push({ th, R, Y, S: Sg });
    }
    const _c = new THREE.Color();
    for (let b = 0; b < KHOI; b++) {
      const i0 = b * mot, i1 = (b + 1) * mot, nc = i1 - i0 + 1, vc = nc * NR;
      const pos = new Float32Array(vc * 3), nor = new Float32Array(vc * 3), mau = new Float32Array(vc * 3), sg = new Float32Array(vc);
      for (let ii = 0; ii < nc; ii++) {
        const i = (i0 + ii) % NA, cc = cot[i], cp = cot[(i + NA - 1) % NA], cn = cot[(i + 1) % NA], th = cc.th;
        for (let j = 0; j < NR; j++) {
          const v = ii * NR + j, r = cc.R[j], x = C.x + r * Math.cos(th), z = C.z + r * Math.sin(th), y = cc.Y[j];
          pos[v * 3] = x; pos[v * 3 + 1] = y; pos[v * 3 + 2] = z;
          // pháp tuyến: hai véc tơ tiếp theo bán kính (nút trên / dưới) và theo góc (cột trước / sau)
          const ja = Math.max(0, j - 1), jb = Math.min(NR - 1, j + 1);
          const ax = (cc.R[jb] - cc.R[ja]) * Math.cos(th), ay = cc.Y[jb] - cc.Y[ja], az = (cc.R[jb] - cc.R[ja]) * Math.sin(th);
          const px = C.x + cp.R[j] * Math.cos(cp.th), pz = C.z + cp.R[j] * Math.sin(cp.th), nx2 = C.x + cn.R[j] * Math.cos(cn.th), nz2 = C.z + cn.R[j] * Math.sin(cn.th);
          const bx = nx2 - px, by = cn.Y[j] - cp.Y[j], bz = nz2 - pz;
          let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; const l = Math.hypot(nx, ny, nz) || 1;
          if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; }
          nor[v * 3] = nx / l; nor[v * 3 + 1] = ny / l; nor[v * 3 + 2] = nz / l;
          const s = cc.S[j]; sg[v] = s;
          // màu: mặt tầng tro xám (tầng trên xám tro, càng xuống càng nâu đỏ), vách bazan, đáy đá, gần dung nham ngả đỏ
          const doc = 1 - nor[v * 3 + 1], n = DN.vn(x * 0.11 + 3, z * 0.11 - 9), n2 = DN.vn(x * 0.37, z * 0.37), sau = sst(0, -60, y);
          _c.copy(MAU.tro).lerp(MAU.tro2, n).lerp(MAU.do, sau * 0.22);
          if (doc > 0.3) _c.lerp(MAU.vach, sst(0.3, 0.6, doc)).lerp(MAU.bazan2, n2 * 0.5 * sst(0.3, 0.6, doc));
          if (r < DN.HAO.r0 + 0.05 && y > DN.DAY.y) _c.copy(MAU.da).lerp(MAU.daSang, n * 0.6);              // đảo đá
          else if (r < DN.DAY.r && r > DN.HAO.r1) _c.copy(MAU.bazan2).lerp(MAU.da, 0.35 + 0.3 * n);           // lối vòng dưới đáy
          if (r >= DN.R_LIP - 0.5) _c.copy(MAU.bazan).lerp(MAU.tro2, n * 0.4);
          _c.lerp(MAU.do, s * 0.75);
          _c.multiplyScalar(0.88 + 0.24 * n2);
          mau[v * 3] = _c.r; mau[v * 3 + 1] = _c.g; mau[v * 3 + 2] = _c.b;
        }
      }
      const idx = new Uint32Array((nc - 1) * (NR - 1) * 6); let q = 0;
      for (let ii = 0; ii < nc - 1; ii++) for (let j = 0; j < NR - 1; j++) {
        const a = ii * NR + j, bb = a + 1, c2 = a + NR, d = c2 + 1;
        idx[q++] = a; idx[q++] = c2; idx[q++] = bb; idx[q++] = bb; idx[q++] = c2; idx[q++] = d;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      g.setAttribute('color', new THREE.BufferAttribute(mau, 3)); g.setAttribute('aSang', new THREE.BufferAttribute(sg, 1));
      g.setIndex(new THREE.BufferAttribute(idx, 1)); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, matDat); m.name = 'diaNguc:dat-' + b; m.receiveShadow = true; m.castShadow = false; m.matrixAutoUpdate = false; giu.add(m);
      S.tris += idx.length / 3;
    }
    // khoét đất miền tây (19-mien-rong.js) trong miệng hố: đất ấy là lưới vuông 2,5 m, không vẽ được vách tròn sắc
    const HD = W.mienRong && W.mienRong.hoDat; if (HD) { HD.value.set(C.x, C.z, DN.R_LIP + 2, 1); }
  });

  // =====================================================================
  //  DỐC BẬC THANG: bậc đá, chiếu nghỉ, lan can phía vực
  // =====================================================================
  safe('dốc bậc thang', () => {
    if (!KB) return;
    const B = U.batch(), BL = U.batch(), BOX = new THREE.BoxGeometry(1, 1, 1), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _p = new THREE.Vector3(), _s = new THREE.Vector3(), _UP = new THREE.Vector3(0, 1, 0);
    const hop = (Bt, r, th, y, w, dai, cao, mau) => { // hộp tâm (r, th, y) quay theo tiếp tuyến: rộng w theo bán kính, dài theo tiếp tuyến
      _p.set(C.x + r * Math.cos(th), y, C.z + r * Math.sin(th)); _q.setFromAxisAngle(_UP, -th); _s.set(w, cao, dai); _m.compose(_p, _q, _s);
      Bt.add(BOX, mau, { m: _m.clone() });
    };
    for (const T of DN.TANG) {
      const D = T.doc, L = D.b - D.a, w = D.r1 - D.r0 - 0.08, rc = (D.r0 + D.r1) / 2, nB = 36;
      // chiếu nghỉ trên, dưới
      for (const [s0, s1, y] of [[0, 0.16, D.y0], [0.76, 1, D.y1]]) { const a = D.a + L * s0, b = D.a + L * s1, n = 3; for (let i = 0; i < n; i++) { const t0 = a + ((b - a) * i) / n, t1 = a + ((b - a) * (i + 1)) / n; hop(B, rc, (t0 + t1) / 2, y - 0.2, w, (t1 - t0) * rc + 0.04, 0.44, 0x4d463f); } }
      // bậc (36 bậc, mỗi bậc cao khoảng 0,19 m): mặt bậc ngang độ cao dốc ở giữa bậc (chân người lệch tối đa một nửa bậc); đất dưới bậc đã hạ 0,25 m
      for (let i = 0; i < nB; i++) {
        const s0 = 0.16 + (0.6 * i) / nB, s1 = 0.16 + (0.6 * (i + 1)) / nB, t0 = D.a + L * s0, t1 = D.a + L * s1, yt = DN.docYs(D, (s0 + s1) / 2) + 0.03;
        hop(B, rc, (t0 + t1) / 2, yt - 0.4, w, (t1 - t0) * (D.r1 + 0.1) + 0.04, 0.8, i % 2 ? 0x4f4841 : 0x48423b);
      }
      // lan can phía vực (mép trong) từ đầu dốc tới hết bậc; trụ mỗi 2 m
      const rl = D.r0 + 0.16, nL = Math.ceil((0.76 * L * rl) / 2);
      for (let i = 0; i < nL; i++) {
        const s0 = (0.76 * i) / nL, s1 = (0.76 * (i + 1)) / nL, t0 = D.a + L * s0, t1 = D.a + L * s1, ya = DN.docYs(D, s0), yb = DN.docYs(D, s1);
        hop(BL, rl, t0, ya + 0.45, 0.32, 0.32, 0.95, 0x3c3531);
        // thanh ngang nghiêng theo dốc
        const xa = C.x + rl * Math.cos(t0), za = C.z + rl * Math.sin(t0), xb = C.x + rl * Math.cos(t1), zb = C.z + rl * Math.sin(t1);
        KB.beam(BL, [xa, ya + 0.86, za], [xb, yb + 0.86, zb], 0.24, 0.16, 0x463e38);
      }
    }
    const m = B.mesh(matDaBac, { cast: true, receive: true }); m.name = 'diaNguc:bac'; giu.add(m);
    const ml = BL.mesh(matDa, { cast: true, receive: true }); ml.name = 'diaNguc:lan-can'; giu.add(ml);
  });

  // =====================================================================
  //  DUNG NHAM: vũng, hào quanh đảo, thác qua vách và từ vành miệng hố
  // =====================================================================
  const uvRong = (g) => { g.setAttribute('aDnUv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; };
  safe('dung nham', () => {
    for (const V of DN.VUNG) {
      const g = uvRong(new THREE.CircleGeometry(1, 40)); g.rotateX(-PI / 2); g.scale(V.rx * 1.12, 1, V.rz * 1.12);
      const m = new THREE.Mesh(g, matDungNam); m.position.set(V.x, V.y, V.z); m.rotation.y = -Math.atan2(V.tz, V.tx); m.name = 'diaNguc:vung'; m.updateMatrix(); m.matrixAutoUpdate = false; giu.add(m);
    }
    { const g = uvRong(new THREE.RingGeometry(DN.HAO.r0 - 0.05, DN.HAO.r1 + 0.1, 96, 1)); g.rotateX(-PI / 2); const m = new THREE.Mesh(g, matDungNam); m.position.set(C.x, DN.HAO.y, C.z); m.name = 'diaNguc:hao'; m.updateMatrix(); m.matrixAutoUpdate = false; giu.add(m); }
    for (const F of DN.THAC) { // dải chảy bám mặt vách, lệch ra ngoài 0,15 m
      const c = Math.cos(F.th), s = Math.sin(F.th), pos = [], uv = [], idx = [];
      const n = Math.max(8, Math.ceil((F.r0 - F.r1) / 0.18)); let dai = 0, py = null, pr = null;
      for (let i = 0; i <= n; i++) {
        const r = F.r0 + ((F.r1 - F.r0) * i) / n, y = (DN.h(C.x + c * r, C.z + s * r) ?? F.y1) + 0.15;
        if (py !== null) dai += Math.hypot(r - pr, y - py); py = y; pr = r;
        for (const e of [-F.rong / 2, F.rong / 2]) { const ee = e * (0.85 + 0.3 * DN.vn(i * 0.3, e)); pos.push(C.x + c * r - s * ee, y, C.z + s * r + c * ee); uv.push(e > 0 ? 1 : 0, dai); }
        if (i) { const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aDnUv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeBoundingSphere();
      const m = new THREE.Mesh(g, matDungThac); m.name = 'diaNguc:thac'; m.matrixAutoUpdate = false; giu.add(m);
    }
  });
  // tàn lửa bay lên từ vũng, hào, chân thác; khói mỏng; đốm sáng vàng quanh điện
  let uCo = { value: 900 };
  safe('tàn lửa, khói, đốm sáng', () => {
    const diem = (n, f) => { const a = new Float32Array(n * 4), p = new Float32Array(n * 3); for (let i = 0; i < n; i++) { const d = f(i); p[i * 3] = d[0]; p[i * 3 + 1] = d[1]; p[i * 3 + 2] = d[2]; a[i * 4] = d[0]; a[i * 4 + 1] = d[2]; a[i * 4 + 2] = rnd(); a[i * 4 + 3] = d[3]; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aHat', new THREE.BufferAttribute(a, 4)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(C.x, -25, C.z), 150); return g; };
    const cho = () => {
      const u = rnd();
      if (u < 0.35) { const a = rnd() * TAU, r = DN.HAO.r0 + rnd() * (DN.HAO.r1 - DN.HAO.r0); return [C.x + Math.cos(a) * r, DN.HAO.y, C.z + Math.sin(a) * r]; }
      if (u < 0.8) { const V = DN.VUNG[(rnd() * DN.VUNG.length) | 0], a = rnd() * TAU, k = Math.sqrt(rnd()) * 0.9; return [V.x + (V.tx * Math.cos(a) * V.rx + V.nx * Math.sin(a) * V.rz) * k, V.y, V.z + (V.tz * Math.cos(a) * V.rx + V.nz * Math.sin(a) * V.rz) * k]; }
      const F = DN.THAC[(rnd() * DN.THAC.length) | 0], r = F.r1 + rnd() * 1.5; return [C.x + Math.cos(F.th) * r, F.y1 - 0.2, C.z + Math.sin(F.th) * r];
    };
    const nT = NHE ? 220 : 560;
    const mT = new THREE.ShaderMaterial({
      uniforms: { uT, uCo }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute vec4 aHat; uniform float uT, uCo; varying float vA;\nvoid main() {\n\tfloat life = fract( aHat.z * 7.31 + uT * aHat.w );\n\tvec3 p = vec3( aHat.x + sin( life * 6.0 + aHat.z * 20.0 ) * 1.1, position.y + 0.3 + life * 22.0, aHat.y + cos( life * 5.0 + aHat.z * 13.0 ) * 1.1 );\n\tvec4 mv = modelViewMatrix * vec4( p, 1.0 );\n\tgl_Position = projectionMatrix * mv;\n\tgl_PointSize = uCo * ( 0.1 + 0.09 * fract( aHat.z * 17.0 ) ) / max( 0.5, -mv.z );\n\tvA = ( 1.0 - life ) * smoothstep( 0.0, 0.06, life );\n}',
      fragmentShader: 'varying float vA;\nvoid main() {\n\tfloat d = length( gl_PointCoord - 0.5 );\n\tif ( d > 0.5 ) discard;\n\tgl_FragColor = vec4( vec3( 1.0, 0.42, 0.08 ) * 2.2, vA * ( 1.0 - d * 2.0 ) );\n}',
    });
    const tan = new THREE.Points(diem(nT, () => { const c = cho(); return [c[0], c[1], c[2], 0.05 + rnd() * 0.09]; }), mT); tan.name = 'diaNguc:tan-lua'; tan.matrixAutoUpdate = false; giu.add(tan);
    const nK = NHE ? 30 : 80;
    const mK = new THREE.ShaderMaterial({
      uniforms: { uT, uCo }, transparent: true, depthWrite: false,
      vertexShader: 'attribute vec4 aHat; uniform float uT, uCo; varying float vA;\nvoid main() {\n\tfloat life = fract( aHat.z * 3.7 + uT * aHat.w );\n\tvec3 p = vec3( aHat.x + life * 7.0, position.y + 1.5 + life * 42.0, aHat.y - life * 5.0 );\n\tvec4 mv = modelViewMatrix * vec4( p, 1.0 );\n\tgl_Position = projectionMatrix * mv;\n\tgl_PointSize = min( 340.0, uCo * ( 6.0 + 16.0 * life ) / max( 0.5, -mv.z ) );\n\tvA = 0.2 * ( 1.0 - life ) * smoothstep( 0.0, 0.15, life );\n}',
      fragmentShader: 'varying float vA;\nvoid main() {\n\tfloat d = length( gl_PointCoord - 0.5 );\n\tif ( d > 0.5 ) discard;\n\tgl_FragColor = vec4( 0.15, 0.11, 0.1, vA * smoothstep( 0.5, 0.1, d ) );\n}',
    });
    const khoi = new THREE.Points(diem(nK, () => { const c = cho(); return [c[0], c[1], c[2], 0.01 + rnd() * 0.018]; }), mK); khoi.name = 'diaNguc:khoi'; khoi.matrixAutoUpdate = false; khoi.renderOrder = 2; giu.add(khoi);
    // đốm sáng vàng bay lên quanh điện (ánh sáng của Bồ Tát)
    const nV = NHE ? 90 : 220;
    const mV = new THREE.ShaderMaterial({
      uniforms: { uT, uCo }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      vertexShader: 'attribute vec4 aHat; uniform float uT, uCo; varying float vA;\nvoid main() {\n\tfloat life = fract( aHat.z * 5.13 + uT * aHat.w );\n\tfloat a = aHat.z * 40.0 + life * 2.5;\n\tfloat r = 2.0 + fract( aHat.z * 31.0 ) * 15.0 + life * 6.0;\n\tvec3 p = vec3( aHat.x + cos( a ) * r, position.y + life * 70.0, aHat.y + sin( a ) * r );\n\tvec4 mv = modelViewMatrix * vec4( p, 1.0 );\n\tgl_Position = projectionMatrix * mv;\n\tgl_PointSize = uCo * ( 0.12 + 0.1 * fract( aHat.z * 23.0 ) ) / max( 0.5, -mv.z );\n\tvA = ( 1.0 - life ) * smoothstep( 0.0, 0.1, life );\n}',
      fragmentShader: 'varying float vA;\nvoid main() {\n\tfloat d = length( gl_PointCoord - 0.5 );\n\tif ( d > 0.5 ) discard;\n\tgl_FragColor = vec4( vec3( 1.0, 0.82, 0.45 ) * 1.6, vA * ( 1.0 - d * 2.0 ) );\n}',
    });
    const vang = new THREE.Points(diem(nV, () => [C.x, DN.NEN.y, C.z, 0.018 + rnd() * 0.03]), mV); vang.name = 'diaNguc:dom-vang'; vang.matrixAutoUpdate = false; giu.add(vang);
  });

  // =====================================================================
  //  CẦU NẠI HÀ, KÈ ĐẢO, CỔNG MIỆNG HỐ, BIA TỪNG TẦNG, LÒ LỬA
  // =====================================================================
  safe('cầu Nại Hà, kè đảo', () => {
    if (!KB) return;
    const B = U.batch(), CA = DN.CAU, L = CA.r0 - CA.r1, n = 16, w = CA.rong / 2;
    const yAt = (t) => DN.DAY.y + (DN.DAO.y - DN.DAY.y) * t + CA.vong * Math.sin(PI * t);
    for (let i = 0; i < n; i++) { // dựng theo trục cục bộ +x (từ đầu cầu ngoài vào đảo), rồi xoay
      const t0 = i / n, t1 = (i + 1) / n, ya = yAt(t0), yb = yAt(t1), ym = (ya + yb) / 2;
      KB.boxMM(B, t0 * L, ym - 0.5, -w, t1 * L, Math.max(ya, yb) - 0.02, w, 0x4a433d);
      for (const s of [-1, 1]) KB.boxMM(B, t0 * L, ym - 0.6, s * w - (s > 0 ? 0.22 : 0), t1 * L, ym + 0.62, s * w + (s > 0 ? 0 : 0.22), 0x3a3330);
    }
    for (let i = 0; i <= n; i += 4) { const t = i / n, y = yAt(t); for (const s of [-1, 1]) KB.boxMM(B, t * L - 0.18, y + 0.55, s * w - 0.2, t * L + 0.18, y + 1.0, s * w + 0.2, 0x2f2926); }
    KB.boxMM(B, L * 0.35, DN.HAO.day, -w + 0.2, L * 0.65, yAt(0.5) - 0.5, w - 0.2, 0x2f2926); // trụ giữa hào
    const m = B.mesh(matDa, { cast: true, receive: true }); m.name = 'diaNguc:cau-nai-ha';
    m.position.set(C.x + CA.ux * CA.r0, 0, C.z + CA.uz * CA.r0); m.rotation.y = Math.atan2(CA.uz, -CA.ux); m.updateMatrix(); giu.add(m);
    // kè đá quanh đảo, gờ đá mép lối vòng phía hào
    const g1 = new THREE.CylinderGeometry(DN.HAO.r0 + 0.02, DN.HAO.r0 + 0.12, DN.DAO.y - DN.HAO.day + 0.25, 96, 1, true); g1.translate(0, (DN.DAO.y + 0.25 + DN.HAO.day) / 2, 0);
    const K = U.batch(); K.add(g1, 0x3c3631, { j: 0.05 });
    const g2 = new THREE.TorusGeometry(DN.HAO.r1 + 0.25, 0.28, 5, 96); g2.rotateX(PI / 2); g2.translate(0, DN.DAY.y + 0.12, 0); K.add(g2, 0x35302c, { j: 0.05 });
    const mk = K.mesh(matDa, { cast: false, receive: true }); mk.name = 'diaNguc:ke-dao'; mk.position.set(C.x, 0, C.z); mk.updateMatrix(); giu.add(mk);
  });
  function bia(x, z, tx, tz, dong, rong, cao, mau) { // bia đá, mặt chữ quay về (tx, tz)
    if (!KB) return;
    const yw = Math.atan2(tx - x, tz - z), y = DN.h(x, z) ?? G.heightAt(x, z), B = U.batch();
    KB.box(B, 0, y + 0.22, 0, rong + 0.5, 0.44, 0.75, 0x3a3431);
    KB.box(B, 0, y + 0.44 + (cao + 0.3) / 2, 0, rong + 0.26, cao + 0.3, 0.28, 0x4a423d);
    const m = B.mesh(matDa, { cast: true, receive: true }); m.name = 'diaNguc:bia'; m.position.set(x, 0, z); m.rotation.y = yw; m.updateMatrix(); giu.add(m);
    const bc = mau || ['#3a1410', '#260c09', '#f0b860'];
    bien(dong, rong, cao, x + Math.sin(yw) * 0.15, y + 0.44 + 0.15 + cao / 2, z + Math.cos(yw) * 0.15, yw, { ppu: 240, bg1: bc[0], bg2: bc[1], fg: bc[2] });
    vatCan(x, z, Math.max(0.6, rong / 2 + 0.25));
  }
  safe('bia các tầng', () => {
    DN.TANG.forEach((T, k) => { // ngay chỗ bước xuống mặt tầng, sát mép trong (vực), mặt chữ quay về phía người đi tới
      const th = (k ? T.di[0] : 0) + 7 / T.rm, r = T.ri + 1.0, rl = T.rm;
      const x = C.x + r * Math.cos(th), z = C.z + r * Math.sin(th), tx = C.x + rl * Math.cos(th - 4 / rl), tz = C.z + rl * Math.sin(th - 4 / rl);
      const t = DN.TEN[k];
      bia(x, z, tx, tz, ['TẦNG ' + t[0] + ' · ' + t[1].toUpperCase(), 'Tượng trưng cho tâm ' + t[2].toLowerCase(), t[3]], 2.4, 1.05);
    });
    const CA = DN.CAU, ra = CA.r0 + 1.8, e = 4.3, x = C.x + CA.ux * ra - CA.uz * e, z = C.z + CA.uz * ra + CA.ux * e;
    bia(x, z, C.x + CA.ux * (ra + 6), C.z + CA.uz * (ra + 6), ['ĐẠI NGUYỆN ĐỊA TẠNG', 'Địa ngục chưa trống, thề không thành Phật;', 'chúng sinh độ hết, mới chứng Bồ Đề.'], 2.1, 0.95, ['#5c2a1f', '#47201a', '#f6d27a']);
  });
  safe('cổng miệng hố', () => {
    if (!KB) return;
    const B = U.batch(), x0 = -309.2, z0 = -18, y0 = DN.h(x0, z0) ?? G.heightAt(x0, z0), H = 6.4;
    for (const s of [-1, 1]) { KB.box(B, 0, y0 + H / 2, s * 3.5, 1.0, H, 1.0, 0x2c2624); KB.box(B, 0, y0 + 0.35, s * 3.5, 1.5, 0.7, 1.5, 0x3a3330); vatCan(x0, z0 + s * 3.5, 0.75); }
    KB.box(B, 0, y0 + H + 0.3, 0, 1.3, 0.6, 9.4, 0x332c29); KB.box(B, 0, y0 + H + 0.75, 0, 1.0, 0.3, 10.2, 0x2a2422);
    KB.box(B, 0, y0 + H - 0.75, 0, 1.0, 1.15, 4.6, 0x2a2422); for (const s of [-1, 1]) KB.box(B, 0, y0 + H - 0.08, s * 1.6, 0.16, 0.3, 0.16, 0x1e1a18); // tấm biển và hai móc treo
    const m = B.mesh(matDa, { cast: true, receive: true }); m.name = 'diaNguc:cong'; m.position.set(x0, 0, z0); m.updateMatrix(); giu.add(m);
    bien(['CÕI U MINH'], 4.2, 0.95, x0 + 0.53, y0 + H - 0.75, z0, PI / 2, { ppu: 220, bg1: '#3a1410', bg2: '#260c09', fg: '#f0b860' });                  // mặt đông: người từ hẻm đi tới
    bien(['NAM MÔ ĐỊA TẠNG VƯƠNG BỒ TÁT'], 4.2, 0.8, x0 - 0.53, y0 + H - 0.75, z0, -PI / 2, { ppu: 220, bg1: '#3a1410', bg2: '#260c09', fg: '#f0b860' }); // mặt tây: người trong hố đi ra
  });
  // lò lửa (chậu sắt trên chân đá) ở đầu và chân mỗi dốc, hai bên cổng, hai đầu cầu; ngọn lửa là điểm ảnh động
  const LUA = [];
  safe('lò lửa', () => {
    if (!KB) return;
    const B = U.batch();
    const lo = (x, z) => { const y = DN.h(x, z) ?? G.heightAt(x, z); KB.cyl(B, x, y + 0.45, z, 0.22, 0.3, 0.9, 0x2e2826, 8); KB.cyl(B, x, y + 1.02, z, 0.42, 0.2, 0.28, 0x1e1a18, 10); LUA.push([x, y + 1.2, z]); vatCan(x, z, 0.45); };
    for (const T of DN.TANG) { const D = T.doc, L = D.b - D.a; for (const s of [0.02, 0.98]) { const th = D.a + L * s, r = D.r1 + 0.6; lo(C.x + r * Math.cos(th), C.z + r * Math.sin(th)); } }
    for (const s of [-1, 1]) lo(-307.6, -18 + s * 3.5);
    const CA = DN.CAU; for (const [ra, e] of [[CA.r0 + 0.6, 2.2], [CA.r0 + 0.6, -2.2], [CA.r1 - 0.6, 2.0], [CA.r1 - 0.6, -2.0]]) lo(C.x + CA.ux * ra - CA.uz * e, C.z + CA.uz * ra + CA.ux * e);
    const m = B.mesh(matDa, { cast: true, receive: true }); m.name = 'diaNguc:lo-lua'; giu.add(m);
  });

  // =====================================================================
  //  ĐIỆN ĐỊA TẠNG DƯỚI ĐÁY (dựng bằng mã): nền tròn ba bậc, tám cột son, hai tầng mái bát giác ngói lưu ly vàng, bảo châu; quay mặt ra cầu Nại Hà
  // =====================================================================
  const DIEN = new THREE.Group(); DIEN.name = 'diaNguc:dien';
  DIEN.position.set(C.x, 0, C.z); DIEN.rotation.y = yaw(DN.CAU.ux, DN.CAU.uz); giu.add(DIEN);
  const yN = DN.NEN.y, Y_TUONG = yN + 0.5 + 1.05, H_TUONG = 4.0; // tượng đứng trên mặt bệ sen (chân đá 0,5 m + sen 1,05 m), cao 4 m: đỉnh dưới trần mái dưới
  function maiBatGiac(B, rE, rT, yE, yT, cong, mau, xoay) { // mái tám mặt: mép mái võng, góc mái cong vút
    const pos = [], idx = [], nU = 8, nV = 6;
    for (let i = 0; i < 8; i++) {
      const a0 = xoay + (i * PI) / 4, a1 = xoay + ((i + 1) * PI) / 4, base = pos.length / 3;
      for (let v = 0; v <= nV; v++) {
        const t = v / nV, R = rE + (rT - rE) * t, y = yE + (yT - yE) * Math.pow(t, 1.7);
        for (let u = 0; u <= nU; u++) {
          const f = u / nU, x = R * ((1 - f) * Math.sin(a0) + f * Math.sin(a1)), z = R * ((1 - f) * Math.cos(a0) + f * Math.cos(a1)), e = Math.abs(2 * f - 1);
          pos.push(x, y + cong * (1 - t) * (1 - t) * Math.pow(e, 4) - 0.12 * (1 - e * e) * (1 - t), z);
        }
      }
      for (let v = 0; v < nV; v++) for (let u = 0; u < nU; u++) { const a = base + v * (nU + 1) + u, b = a + 1, c = a + nU + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    B.add(g, mau, { j: 0.05 });
    // bờ nóc chạy dọc tám góc
    for (let i = 0; i < 8; i++) {
      const a = xoay + (i * PI) / 4; let pr = null;
      for (let v = 0; v <= nV; v++) {
        const t = v / nV, R = rE + (rT - rE) * t, y = yE + (yT - yE) * Math.pow(t, 1.7) + cong * (1 - t) * (1 - t) + 0.12, q = [R * Math.sin(a), y, R * Math.cos(a)];
        if (pr) KB.beam(B, pr, q, 0.26, 0.22, 0xc99a3a); pr = q;
      }
    }
  }
  safe('điện Địa Tạng', () => {
    if (!KB) return;
    const D = U.batch(), SN = U.batch(), V = U.batch(), NG = U.batch(), xo = PI / 8;
    // nền: ba bậc tròn đá sáng
    for (const [r, y] of [[DN.NEN.r0, DN.DAO.y + 0.35], [10.5, DN.DAO.y + 0.7], [10.0, yN]]) { const g = new THREE.CylinderGeometry(r, r + 0.05, y - DN.DAO.y + 0.3, 72); g.translate(0, (y + DN.DAO.y - 0.3) / 2, 0); D.add(g, 0x8a7d68, { j: 0.04 }); }
    { const g = new THREE.CylinderGeometry(9.5, 9.5, 0.08, 72); g.translate(0, yN + 0.02, 0); D.add(g, 0x9c8f78, { j: 0.03 }); }
    // tám cột son, chân đá, đầu cột vàng
    const RC = 6.3, HC = 5.4;
    for (let i = 0; i < 8; i++) {
      const a = xo + (i * PI) / 4, x = RC * Math.sin(a), z = RC * Math.cos(a);
      KB.cyl(D, x, yN + 0.2, z, 0.48, 0.55, 0.4, 0x6d6150, 10);
      KB.cyl(SN, x, yN + 0.4 + HC / 2, z, 0.3, 0.33, HC, 0x8a1c12, 12);
      KB.cyl(V, x, yN + 0.4 + HC - 0.1, z, 0.36, 0.36, 0.22, 0xc99a3a, 12);
      const wx = DIEN.position.x, wz = DIEN.position.z, ry = DIEN.rotation.y, X = wx + x * Math.cos(ry) + z * Math.sin(ry), Z = wz - x * Math.sin(ry) + z * Math.cos(ry);
      vatCan(X, Z, 0.42);
    }
    KB.box(SN, 0, yN + 0.4 + HC - 0.55, RC * Math.cos(xo) + 0.24, 3.6, 1.05, 0.2, 0x5a140c); // tấm gỗ sau biển điện
    // xà quanh đầu cột, diềm vàng
    for (let i = 0; i < 8; i++) {
      const a0 = xo + (i * PI) / 4, a1 = xo + ((i + 1) * PI) / 4, p0 = [RC * Math.sin(a0), yN + 0.4 + HC + 0.05, RC * Math.cos(a0)], p1 = [RC * Math.sin(a1), yN + 0.4 + HC + 0.05, RC * Math.cos(a1)];
      KB.beam(SN, p0, p1, 0.36, 0.5, 0x7a1810);
      KB.beam(V, [p0[0], p0[1] - 0.42, p0[2]], [p1[0], p1[1] - 0.42, p1[2]], 0.12, 0.14, 0xc99a3a);
    }
    // mái dưới, thân tầng hai (vách bát giác son, khung vàng), mái trên, bảo châu
    const yE1 = yN + 0.4 + HC + 0.35;
    maiBatGiac(NG, 9.2, 4.7, yE1, yE1 + 2.3, 0.85, 0xd8a838, xo);
    const g8 = new THREE.CylinderGeometry(4.45, 4.6, 1.9, 8, 1, true); g8.rotateY(xo); g8.translate(0, yE1 + 2.3 + 0.95 - 0.15, 0); SN.add(g8, 0x861a10, { j: 0.04 });
    for (let i = 0; i < 8; i++) { const a = xo + (i * PI) / 4; KB.cyl(V, 4.55 * Math.sin(a), yE1 + 2.15 + 0.95, 4.55 * Math.cos(a), 0.14, 0.14, 1.95, 0xc99a3a, 6); }
    const yE2 = yE1 + 2.3 + 1.75;
    maiBatGiac(NG, 6.1, 0.5, yE2, yE2 + 3.0, 0.7, 0xdcae3c, xo);
    KB.cyl(V, 0, yE2 + 3.15, 0, 0.55, 0.75, 0.5, 0xc99a3a, 12);
    KB.sph(V, 0, yE2 + 3.75, 0, 0.62, 0xe0b448, 14, 10);
    KB.cyl(V, 0, yE2 + 4.55, 0, 0.08, 0.32, 1.1, 0xe8c058, 8);
    // trần dưới mái dưới: tấm son che lòng mái (nhìn từ trong điện)
    const gT = new THREE.CircleGeometry(6.9, 8); gT.rotateX(PI / 2); gT.rotateY(xo); gT.translate(0, yN + 0.4 + HC + 0.32, 0); SN.add(gT, 0x5a140c, { j: 0.03 });
    // bệ sen tượng
    const sen = KB.lathe([[0, 0], [1.55, 0], [1.6, 0.18], [1.35, 0.3], [1.6, 0.55], [1.25, 0.75], [1.45, 0.98], [0.9, 1.05], [0, 1.05]], 20);
    D.add(new THREE.CylinderGeometry(1.9, 2.05, 0.5, 8).translate(0, yN + 0.25, 0), 0x5e5446, { j: 0.03 });
    V.add(sen, 0xc9982f, { p: [0, yN + 0.5, 0], j: 0.04 });
    vatCan(C.x, C.z, 2.1);
    const m1 = D.mesh(matDa, { cast: true, receive: true }); m1.name = 'diaNguc:dien-nen'; DIEN.add(m1);
    const m2 = SN.mesh(matSon, { cast: true, receive: true }); m2.name = 'diaNguc:dien-son'; DIEN.add(m2);
    const m3 = V.mesh(matVang, { cast: true, receive: true }); m3.name = 'diaNguc:dien-vang'; DIEN.add(m3);
    const m4 = NG.mesh(matNgoi, { cast: true, receive: true }); m4.name = 'diaNguc:dien-mai'; DIEN.add(m4);
    for (const m of [m1, m2, m3, m4]) S.tris += m.geometry.attributes.position.count / 3;
    // biển, câu đối (mặt trước +z cục bộ; bien() đặt theo toạ độ thế giới)
    const ry = DIEN.rotation.y, W2 = (x, y, z) => [C.x + x * Math.cos(ry) + z * Math.sin(ry), y, C.z - x * Math.sin(ry) + z * Math.cos(ry)];
    { const p = W2(0, yN + 0.4 + HC - 0.55, RC * Math.cos(xo) + 0.42); bien(['ĐIỆN ĐỊA TẠNG'], 3.4, 0.9, p[0], p[1], p[2], ry, { ppu: 240 }); }
    { const p = W2(0, yE1 + 2.3 + 0.85, 4.32); bien(['U MINH GIÁO CHỦ'], 2.6, 0.62, p[0], p[1], p[2], ry, { ppu: 240 }); }
    const doi = [['NGUYỆN', 'LỚN', 'SOI', 'KHẮP', 'CÕI', 'U', 'MINH'], ['LÒNG', 'TỪ', 'ĐỘ', 'HẾT', 'CHÚNG', 'SINH', 'KHỔ']]; // vế đầu bên phải người đứng nhìn vào điện
    for (const s of [-1, 1]) { const a = s * xo, p = W2(RC * Math.sin(a), yN + 0.4 + HC * 0.52, RC * Math.cos(a) + 0.36); bien(doi[s > 0 ? 0 : 1], 0.5, 3.4, p[0], p[1], p[2], ry, { vertical: true, ppu: 200 }); }
  });
  // tượng Địa Tạng (dia-tang.glb, dùng chung với chính điện), hào quang sau đầu, vầng sáng sau thân
  let quang = null, vang2 = null, cotSang = null, vangLon = null;
  safe('hào quang, cột sáng', () => {
    const tex = U.canvasTex(256, 256, (g, w) => { const gr = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); gr.addColorStop(0, 'rgba(255,236,170,1)'); gr.addColorStop(0.4, 'rgba(255,200,100,0.55)'); gr.addColorStop(1, 'rgba(255,160,60,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, w); });
    const texTia = U.canvasTex(512, 512, (g, w) => { // vầng sáng có tia
      const c = w / 2; g.translate(c, c);
      for (let i = 0; i < 48; i++) { const a = (i / 48) * TAU, l = c * (0.75 + 0.25 * ((i * 7) % 5) / 4); const gr = g.createLinearGradient(0, 0, Math.cos(a) * l, Math.sin(a) * l); gr.addColorStop(0, 'rgba(255,220,140,0.5)'); gr.addColorStop(1, 'rgba(255,200,100,0)'); g.strokeStyle = gr; g.lineWidth = 7; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(a) * l, Math.sin(a) * l); g.stroke(); }
      const gr = g.createRadialGradient(0, 0, 0, 0, 0, c * 0.6); gr.addColorStop(0, 'rgba(255,235,170,0.8)'); gr.addColorStop(1, 'rgba(255,200,100,0)'); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, c * 0.6, 0, TAU); g.fill();
    });
    const mkQ = (t, s, op) => new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: op }));
    vang2 = mkQ(texTia, 7.5, 0.6); vang2.position.set(0, Y_TUONG + 0.48 * H_TUONG, -0.6); DIEN.add(vang2);
    quang = mkQ(tex, 2.4, 0.9); quang.position.set(0, Y_TUONG + 0.78 * H_TUONG, -0.36); DIEN.add(quang);
    // cột sáng từ nóc điện vọt lên khỏi miệng hố (thấy từ xa; không chịu sương). pow() chỉ nhận số trong 0…1: số âm cho NaN, bloom loang NaN thành khối vuông
    const hCot = 140, gC = new THREE.CylinderGeometry(4.2, 2.4, hCot, 40, 1, true); gC.translate(0, hCot / 2, 0);
    const mC = new THREE.ShaderMaterial({
      uniforms: { uT }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV;\nvoid main() { vUv = uv; vec4 mv = modelViewMatrix * vec4( position, 1.0 ); vN = normalize( normalMatrix * normal ); vV = normalize( -mv.xyz ); gl_Position = projectionMatrix * mv; }',
      fragmentShader: 'uniform float uT; varying vec2 vUv; varying vec3 vN; varying vec3 vV;\nvoid main() {\n\tfloat f = clamp( abs( dot( normalize( vN ), normalize( vV ) ) ), 0.0, 1.0 );\n\tfloat s = 0.7 + 0.3 * sin( vUv.x * 6.2832 * 7.0 + uT * 0.6 + vUv.y * 9.0 );\n\tfloat a = pow( clamp( 1.0 - vUv.y, 0.0, 1.0 ), 1.6 ) * pow( f, 1.5 ) * s * 0.42 * smoothstep( 0.0, 0.03, vUv.y );\n\tgl_FragColor = vec4( vec3( 1.0, 0.8, 0.45 ) * a, a );\n}',
    });
    cotSang = new THREE.Mesh(gC, mC); cotSang.position.set(C.x, yN + 11.5, C.z); cotSang.name = 'diaNguc:cot-sang'; cotSang.renderOrder = 3; scene.add(cotSang);
    // quầng sáng lớn quanh điện (thấy qua sương trong hố)
    const sp = new THREE.SpriteMaterial({ map: tex, color: 0xffd28a, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.32 });
    vangLon = new THREE.Sprite(sp); vangLon.scale.set(56, 56, 1); vangLon.position.set(C.x, yN + 6, C.z); vangLon.name = 'diaNguc:vang-lon'; giu.add(vangLon);
    // vũng sáng trên mặt đảo
    const gV = new THREE.CircleGeometry(16.3, 64); gV.rotateX(-PI / 2);
    const mV = new THREE.MeshBasicMaterial({ map: tex, color: 0xffcf80, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.4, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const mv = new THREE.Mesh(gV, mV); mv.position.set(C.x, DN.DAO.y + 0.03, C.z); mv.name = 'diaNguc:vung-sang'; giu.add(mv);
  });
  // =====================================================================
  //  TẢI MÔ HÌNH: tượng, đá, cây chết, đấu trường, quỷ
  // =====================================================================
  const taiGLB = (url) => (W.ext && W.ext.taiGLB ? W.ext.taiGLB(url) : Promise.reject(new Error('chưa có bộ tải GLB dùng chung (18-ban-tho-quet.js)')));
  const tep = (ten) => (S.tep[ten] = S.tep[ten] || { state: 'idle', error: null });
  const VIEC = [];
  const viec = (ten, f) => VIEC.push({ ten, f });
  viec('dia-tang', async () => {
    const gl = await taiGLB('assets/mo-hinh/dia-tang.glb'), root = (gl.scene || gl.scenes[0]).clone(true);
    root.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(root), sz = bb.getSize(new THREE.Vector3()), h = H_TUONG, k = h / Math.max(1e-6, sz.y), g = new THREE.Group();
    root.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2);
    g.add(root); g.scale.setScalar(k); g.position.set(0, Y_TUONG, 0); g.name = 'diaNguc:tuong-dia-tang';
    root.traverse((o) => {
      if (!o.isMesh) return; o.castShadow = true; o.receiveShadow = true;
      const n = o.material.clone(); if (n.color) n.color.multiply(C3(0xfff0c8)).multiplyScalar(1.25);
      if ('metalness' in n) { n.metalness = 0.55; n.roughness = 0.42; }
      if (n.emissive) { n.emissive.setRGB(0.42, 0.27, 0.08); n.emissiveIntensity = 0.75; }
      o.material = n;
    });
    DIEN.add(g);
  });
  // đá bazan rải trên các tầng (da-canh.glb, vật liệu tối riêng)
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
    const ds = []; root.traverse((o) => { if (o.isMesh && (!ten || o.name === ten || (o.parent && o.parent.name === ten))) ds.push(o); });
    return ds.map((m) => { const g = f32(m.geometry.clone()); g.applyMatrix4(m.matrixWorld); g.computeBoundingSphere(); return { geo: g, mat: m.material }; });
  }
  const KHOI = [], _P = new THREE.Vector3(), _Q = new THREE.Quaternion(), _S = new THREE.Vector3(), _M = new THREE.Matrix4(), _UP = new THREE.Vector3(0, 1, 0);
  function rai(ds, phan, o) { // nhóm theo ô 60 m
    const nhom = new Map();
    for (const d of ds) { const k = Math.floor(d.x / 60) + ':' + Math.floor(d.z / 60); let a = nhom.get(k); if (!a) nhom.set(k, (a = [])); a.push(d); }
    for (const a of nhom.values()) {
      let cx = 0, cz = 0; for (const d of a) { cx += d.x; cz += d.z; } cx /= a.length; cz /= a.length;
      for (const p of phan) {
        const im = new THREE.InstancedMesh(p.geo, p.mat, a.length);
        a.forEach((d, i) => { _P.set(d.x, d.y, d.z); _Q.setFromAxisAngle(_UP, d.yaw || 0); _S.set(d.s * (d.sx || 1), d.s * (d.sy || 1), d.s * (d.sx || 1)); _M.compose(_P, _Q, _S); im.setMatrixAt(i, _M); });
        im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.castShadow = !!o.bong; im.receiveShadow = true; im.name = 'diaNguc:' + o.ten; im.matrixAutoUpdate = false; im.updateMatrix();
        giu.add(im); KHOI.push({ im, x: cx, z: cz, xa: o.xa || 200 });
        S.tris += (p.geo.index ? p.geo.index.count : p.geo.attributes.position.count) / 3 * a.length;
      }
    }
  }
  const DA = [];
  safe('chỗ đá', () => {
    for (let i = 0; i < (NHE ? 150 : 320); i++) {
      const k = (rnd() * 9) | 0, T = DN.TANG[k], th = rnd() * TAU, chan = rnd() < 0.55, r = chan ? T.ro - 0.5 - rnd() * 0.9 : T.ri + 0.8 + rnd() * (T.w - 1.6);
      const x = C.x + r * Math.cos(th), z = C.z + r * Math.sin(th);
      if (ganTuyen(x, z) < 2.6 || trongVung(x, z, 1.5) || DN.docS(T.doc, th) >= 0 && r < T.doc.r1 + 1.5) continue;
      if (k && DN.docS(DN.TANG[k - 1].doc, th) >= 0 && r > T.ro - 1.5) continue;
      const s = chan ? 0.9 + rnd() * 1.4 : 0.5 + rnd() * 0.9, sy = chan ? 1.2 + rnd() * 1.6 : 0.7 + rnd() * 0.6, y = DN.h(x, z);
      if (y === null) continue;
      DA.push({ x, y: y - 0.12 * s * sy, z, s, sy, yaw: rnd() * TAU, d: 1 + ((rnd() * 5) | 0) });
      vatCan(x, z, 0.55 * s);
    }
  });
  viec('da', async () => {
    const gl = await taiGLB('assets/mo-hinh/' + (NHE ? 'da-canh-nhe' : 'da-canh') + '.glb');
    for (let k = 1; k <= 5; k++) {
      const ph = layPhan(gl, 'da_' + k + '_x_da'); if (!ph || !ph.length) continue;
      const den = ph.map((p) => { const m = new THREE.MeshStandardMaterial({ map: p.mat.map || null, normalMap: p.mat.normalMap || null, color: 0x3e3936, roughness: 0.95, metalness: 0 }); m.name = 'diaNguc:da-bazan'; return { geo: p.geo, mat: m }; });
      const ds = DA.filter((d) => d.d === k); if (ds.length) rai(ds, den, { ten: 'da', bong: true, xa: 240 });
    }
  });
  // hoa bỉ ngạn dọc đường xuống (G.hoaMHDat, 19-hoa-mo-hinh.js dựng; y tính lại bằng G.heightAt đã bọc)
  safe('hoa bỉ ngạn', () => {
    const HOA = G.hoaMHDat || (G.hoaMHDat = []), T = DN.TUYEN; let n = 0;
    for (let i = 0; i < (NHE ? 70 : 150); i++) {
      const j = (rnd() * (T.length - 1)) | 0, a = T[j], b = T[j + 1], t = rnd(), dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1, e = (rnd() < 0.5 ? -1 : 1) * (1.6 + rnd() * 1.6);
      const x = a[0] + dx * t - (dz / l) * e, z = a[1] + dz * t + (dx / l) * e, y = DN.h(x, z); if (y === null) continue;
      const y2 = DN.h(a[0] + dx * t, a[1] + dz * t); if (y2 === null || Math.abs(y - y2) > 0.4 || trongVung(x, z, 1.2) || cham(x, z, 0.3)) continue;
      HOA.push({ k: 'bingan', x, y: null, z, s: 0.42 + rnd() * 0.25, yaw: rnd() * TAU, thua: n % 2 === 1 }); n++;
    }
    for (let i = 0; i < 26; i++) { const a = (i / 26) * TAU, r = 13.2 + rnd() * 1.6; HOA.push({ k: 'bingan', x: C.x + r * Math.cos(a), y: null, z: C.z + r * Math.sin(a), s: 0.5 + rnd() * 0.2, yaw: rnd() * TAU, thua: i % 2 === 1 }); n++; }
    S.hoa = n;
  });

  // =====================================================================
  //  QUỶ QUÁI. Mỗi loài dựng sẵn bằng mã (khối thấp đa giác, mắt và vết nứt phát sáng) để cảnh có quỷ ngay; mô hình CC BY 4.0 trong bộ sưu tập
  //  "Dia tang vuong bo tat" (Lisenays, Sketchfab) có tệp trong assets/mo-hinh (Q.glb.co = true, đặt lúc chuyển tệp) thì tải về thay đúng chỗ ấy.
  //  Tệp đã chuẩn hoá lúc chuyển: +Y lên, mặt quay +Z, chân ở y 0, cao đúng cỡ thật (mét), tên hoạt ảnh giữ nguyên.
  //  kieu: 'di' đi qua đi lại theo cung trên một tầng (đứng lại khi người chơi chắn trước mặt) · 'bay' lượn vòng trên không · 'lo' lơ lửng · 'dung' đứng yên
  //  Không con nào đuổi hay đánh người chơi.
  // =====================================================================
  const matThan = new THREE.MeshLambertMaterial({ vertexColors: true, emissive: 0x1c0a06 }); // tự sáng nhẹ: trong hố tối thân quỷ không thành bóng đen matThan.name = 'diaNguc:quy-than';
  const matCanh = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); matCanh.name = 'diaNguc:quy-canh';
  const matSangQ = new THREE.MeshBasicMaterial({ vertexColors: true, color: new THREE.Color(2.4, 2.4, 2.4) }); matSangQ.name = 'diaNguc:quy-sang';
  const phan = (cha, ten, x, y, z) => { const g = new THREE.Group(); g.name = ten; g.position.set(x, y, z); cha.add(g); return g; };
  const lo2 = () => ({ T: U.batch(), S: U.batch(), C: U.batch() });
  function xong(g, P) { for (const [B, m] of [[P.T, matThan], [P.S, matSangQ], [P.C, matCanh]]) if (B.list.length) { const me = B.mesh(m, { cast: false, receive: false }); g.add(me); } }
  const non = (P, r, h, mau, p, rot) => P.add(new THREE.ConeGeometry(r, h, 5), mau, { p, r: rot });
  // bốn chân: chó ngục, trâu lửa, quỷ ba đầu
  function quyBonChan(o) {
    const g = new THREE.Group(), H = o.cao, L = o.dai, R = o.rong, M1 = o.mau, M2 = o.mau2, SG = o.sang, MT = o.mat;
    const than = phan(g, 'than', 0, 0, 0), P = lo2();
    KB.box(P.T, 0, H * 0.68, -L * 0.12, R * 0.9, H * 0.36, L * 0.55, M1);
    KB.box(P.T, 0, H * 0.74, L * 0.18, R, H * 0.44, L * 0.42, M2);
    for (let i = 0; i < o.gai; i++) { const t = i / Math.max(1, o.gai - 1); non(P.T, R * 0.09, H * (0.16 + 0.1 * Math.sin(t * 3)), 0x1a1210, [0, H * 0.98, -L * 0.3 + t * L * 0.55], [-0.4, 0, 0]); }
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) KB.box(P.S, s * (R * 0.5 + 0.01), H * (0.62 + 0.08 * i), -L * 0.25 + i * L * 0.18, 0.02, H * 0.035, L * 0.12, SG, { r: [0.4 * (i - 1), 0, 0] });
    if (o.lungLua) for (let i = 0; i < 5; i++) KB.box(P.S, (i % 2 ? 0.5 : -0.5) * R * 0.3, H * 0.92 + H * 0.05 * (i % 3), -L * 0.2 + i * L * 0.1, R * 0.12, H * 0.14, R * 0.12, SG, { r: [0, i, 0.3] });
    xong(than, P);
    const dau = [], nD = o.dau || 1;
    for (let k = 0; k < nD; k++) {
      const lech = nD === 1 ? 0 : (k - (nD - 1) / 2) * R * 0.62, c = phan(g, 'dau' + k, lech, H * 0.84, L * 0.4), Q2 = lo2(), hd = o.dauDai || L * 0.32, hr = R * (nD > 1 ? 0.42 : 0.62);
      KB.box(Q2.T, 0, H * 0.04, hd * 0.15, hr, H * 0.3, hd * 0.55, M2);
      KB.box(Q2.T, 0, -H * 0.04, hd * 0.6, hr * 0.7, H * 0.18, hd * 0.5, M1);
      KB.box(Q2.T, 0, -H * 0.15, hd * 0.55, hr * 0.62, H * 0.06, hd * 0.45, 0x14100e);
      for (const s of [-1, 1]) {
        KB.box(Q2.S, s * hr * 0.3, H * 0.09, hd * 0.43, hr * 0.16, H * 0.05, 0.03, MT);
        if (o.sung) non(Q2.T, hr * 0.13, o.sung, 0x1a1412, [s * hr * 0.42, H * 0.2 + o.sung * 0.35, hd * 0.05], [-0.5, 0, -s * 0.6]);
        KB.box(Q2.T, s * hr * 0.22, -H * 0.1, hd * 0.83, 0.025, H * 0.06, 0.025, 0xd8cdb4); // nanh
      }
      KB.box(Q2.S, 0, -H * 0.1, hd * 0.85, hr * 0.5, H * 0.03, 0.03, SG);
      xong(c, Q2); dau.push(c);
    }
    const chan = [];
    for (const [sx, sz] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
      const c = phan(g, 'chan', sx * R * 0.36, H * 0.62, sz * L * 0.3), Q2 = lo2();
      KB.box(Q2.T, 0, -H * 0.16, 0, R * 0.26, H * 0.36, R * 0.3, M2);
      KB.box(Q2.T, 0, -H * 0.44, 0.02 * sz, R * 0.18, H * 0.3, R * 0.2, M1);
      KB.box(Q2.T, 0, -H * 0.6, R * 0.08, R * 0.24, H * 0.05, R * 0.34, 0x14100e);
      xong(c, Q2); chan.push(c);
    }
    const duoi = phan(g, 'duoi', 0, H * 0.8, -L * 0.4), Q3 = lo2();
    KB.branch(Q3.T, [0, 0, 0], [0, -H * 0.22, -L * 0.36], R * 0.08, R * 0.03, M1);
    if (o.duoiLua) KB.box(Q3.S, 0, -H * 0.22, -L * 0.37, R * 0.12, R * 0.12, R * 0.12, SG);
    xong(duoi, Q3);
    g.userData.hoat = (c, t, di) => {
      const f = di ? o.buoc || 7 : 0, a = di ? 0.5 : 0;
      chan.forEach((l, i) => { l.rotation.x = Math.sin(t * f + (i === 0 || i === 3 ? 0 : PI)) * a; });
      than.position.y = di ? Math.abs(Math.sin(t * f)) * H * 0.03 : Math.sin(t * 1.6 + c.pha) * H * 0.012;
      dau.forEach((d, i) => { d.rotation.x = (di ? 0.05 : 0.12) * Math.sin(t * (di ? f : 1.1) + i); d.rotation.y = (nD > 1 ? (i - (nD - 1) / 2) * 0.35 : 0) + (di ? 0 : 0.35 * Math.sin(t * 0.4 + i * 1.7 + c.pha)); });
      duoi.rotation.y = Math.sin(t * (di ? f * 0.5 : 1.2) + c.pha) * 0.4;
    };
    return g;
  }
  // hai chân to lớn: quỷ dung nham, quỷ canh thành, người cây
  function quyHaiChan(o) {
    const g = new THREE.Group(), H = o.cao, R = o.rong, M1 = o.mau, M2 = o.mau2, SG = o.sang, MT = o.mat;
    const than = phan(g, 'than', 0, H * 0.5, 0), P = lo2();
    P.T.add(new THREE.CylinderGeometry(R * 0.5, R * 0.32, H * 0.36, 7), M1, { p: [0, H * 0.14, 0], s: [1, 1, 0.68] });
    P.T.add(new THREE.CylinderGeometry(R * 0.3, R * 0.27, H * 0.14, 7), M2, { p: [0, -H * 0.1, 0], s: [1, 1, 0.72] });
    for (let i = 0; i < (o.nut || 5); i++) KB.box(P.S, ((i % 3) - 1) * R * 0.14, H * (0.02 + 0.055 * i), R * 0.33, R * 0.045, H * 0.09, 0.03, SG, { r: [0, 0, 0.55 * (i - 2)] });
    for (const s of [-1, 1]) {
      KB.sph(P.T, s * R * 0.48, H * 0.3, 0, R * 0.2, M2, 7, 5);
      if (o.gai) non(P.T, R * 0.07, H * 0.12, 0x161110, [s * R * 0.52, H * 0.4, -R * 0.04], [0, 0, -s * 0.5]);
      if (o.canh) for (let i = 0; i < 3; i++) { const a = [s * R * 0.45, H * 0.36, 0], b = [s * R * (0.7 + 0.25 * i), H * (0.62 + 0.1 * i), R * (0.2 * i - 0.2)]; KB.branch(P.T, a, b, R * 0.07, R * 0.02, M2); KB.branch(P.T, b, [b[0] + s * R * 0.2, b[1] + H * 0.1, b[2] + R * 0.15], R * 0.02, R * 0.008, M2); }
    }
    xong(than, P);
    const dau = phan(g, 'dau', 0, H * 0.86, R * 0.08), PD = lo2();
    KB.box(PD.T, 0, 0, 0, R * 0.36, H * 0.12, R * 0.34, M2);
    KB.box(PD.T, 0, -H * 0.05, R * 0.12, R * 0.3, H * 0.05, R * 0.2, 0x14100e);
    for (const s of [-1, 1]) { KB.box(PD.S, s * R * 0.09, H * 0.015, R * 0.175, R * 0.08, H * 0.018, 0.02, MT); if (o.sung) non(PD.T, R * 0.06, o.sung, 0x1a1412, [s * R * 0.17, H * 0.06 + o.sung * 0.4, -R * 0.02], [-0.3, 0, -s * 0.7]); }
    KB.box(PD.S, 0, -H * 0.035, R * 0.18, R * 0.16, H * 0.012, 0.02, SG);
    xong(dau, PD);
    const tay = [];
    for (const s of [-1, 1]) {
      const c = phan(g, 'tay', s * R * 0.58, H * 0.8, 0), PT = lo2();
      KB.branch(PT.T, [0, 0, 0], [s * R * 0.08, -H * 0.26, R * 0.04], R * 0.13, R * 0.11, M1);
      KB.branch(PT.T, [s * R * 0.08, -H * 0.26, R * 0.04], [s * R * 0.1, -H * 0.5, R * 0.12], R * 0.11, R * 0.14, M2);
      KB.box(PT.T, s * R * 0.1, -H * 0.54, R * 0.14, R * 0.2, H * 0.06, R * 0.2, 0x14100e);
      if (o.tayLua) KB.box(PT.S, s * R * 0.1, -H * 0.4, R * 0.12, R * 0.05, H * 0.12, R * 0.05, SG);
      xong(c, PT); tay.push(c);
    }
    const chan = [];
    for (const s of [-1, 1]) {
      const c = phan(g, 'chan', s * R * 0.2, H * 0.42, 0), PC = lo2();
      KB.branch(PC.T, [0, 0, 0], [s * R * 0.04, -H * 0.22, R * 0.04], R * 0.16, R * 0.13, M2);
      KB.branch(PC.T, [s * R * 0.04, -H * 0.22, R * 0.04], [s * R * 0.04, -H * 0.4, -R * 0.02], R * 0.13, R * 0.12, M1);
      KB.box(PC.T, s * R * 0.04, -H * 0.41, R * 0.06, R * 0.22, H * 0.03, R * 0.3, 0x14100e);
      xong(c, PC); chan.push(c);
    }
    g.userData.hoat = (c, t, di) => {
      const f = di ? 3.2 : 0;
      chan.forEach((l, i) => { l.rotation.x = di ? Math.sin(t * f + i * PI) * 0.4 : 0; });
      tay.forEach((l, i) => { l.rotation.x = di ? -Math.sin(t * f + i * PI) * 0.35 : 0.08 * Math.sin(t * 0.9 + i + c.pha); l.rotation.z = (i ? 1 : -1) * (0.08 + 0.04 * Math.sin(t * 0.7 + c.pha)); });
      than.scale.set(1, 1 + 0.015 * Math.sin(t * 1.3 + c.pha), 1);
      dau.rotation.y = 0.4 * Math.sin(t * 0.3 + c.pha); dau.rotation.x = 0.06 * Math.sin(t * 0.8);
    };
    return g;
  }
  // dơi: thân nhỏ, hai cánh vỗ
  function quyDoi(o) {
    const g = new THREE.Group(), S2 = o.co, P = lo2();
    KB.sph(P.T, 0, 0, 0, S2 * 0.1, 0x1c1412, 6, 5, { s: [1, 0.9, 1.7] });
    for (const s of [-1, 1]) { KB.box(P.S, s * S2 * 0.03, S2 * 0.03, S2 * 0.15, S2 * 0.025, S2 * 0.02, 0.01, 0xff6a20); non(P.T, S2 * 0.025, S2 * 0.07, 0x1c1412, [s * S2 * 0.04, S2 * 0.09, S2 * 0.1], [0, 0, -s * 0.3]); }
    xong(g, P);
    const canh = [];
    for (const s of [-1, 1]) {
      const c = phan(g, 'canh', s * S2 * 0.06, 0, 0), PC = lo2(), pts = [[0, 0, 0.08], [0.55, 0.08, 0.12], [0.5, 0, -0.1], [0.36, 0, -0.04], [0.26, 0, -0.16], [0.14, 0, -0.06], [0, 0, -0.1]];
      const pos = []; for (let i = 1; i + 1 < pts.length; i++) for (const q of [pts[0], pts[i], pts[i + 1]]) pos.push(s * q[0] * S2, q[1] * S2, q[2] * S2);
      const gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      PC.C.add(gm, 0x2a1a16, { j: 0.02 }); xong(c, PC); canh.push(c);
    }
    g.userData.hoat = (c, t) => { const a = Math.sin(t * 11 + c.pha) * 0.75; canh[0].rotation.z = -a; canh[1].rotation.z = a; };
    return g;
  }
  // mắt quỷ: khối thịt tròn, một mắt lớn, xúc tu đung đưa
  function quyMat(o) {
    const g = new THREE.Group(), S2 = o.co, P = lo2();
    KB.sph(P.T, 0, 0, 0, S2 * 0.5, 0x2c141a, 12, 9);
    KB.sph(P.T, 0, 0.02 * S2, S2 * 0.3, S2 * 0.3, 0xcfc2ae, 12, 9);
    KB.sph(P.S, 0, 0.02 * S2, S2 * 0.55, S2 * 0.12, 0xff3a1a, 10, 7, { s: [1, 1, 0.35] });
    KB.sph(P.T, 0, 0.02 * S2, S2 * 0.6, S2 * 0.05, 0x050303, 8, 6, { s: [0.6, 1.4, 0.4] });
    for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU, x = Math.cos(a) * S2 * 0.36, y = Math.sin(a) * S2 * 0.3 + S2 * 0.12; KB.sph(P.S, x, y, S2 * 0.34, S2 * 0.04, 0xffa21a, 6, 4); }
    for (let i = 0; i < 5; i++) non(P.T, S2 * 0.05, S2 * 0.22, 0x1c0e10, [(i - 2) * S2 * 0.15, S2 * 0.48, -S2 * 0.08], [-0.3, 0, (i - 2) * 0.25]);
    xong(g, P);
    const tu = [];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * TAU; let cha = phan(g, 'tu', Math.cos(a) * S2 * 0.28, -S2 * 0.36, Math.sin(a) * S2 * 0.28 - S2 * 0.05); const day = [];
      for (let k = 0; k < 2; k++) { const PC = lo2(), l = S2 * (0.4 - 0.1 * k); KB.branch(PC.T, [0, 0, 0], [0, -l, 0], S2 * (0.06 - 0.02 * k), S2 * (0.04 - 0.02 * k), 0x2c141a); xong(cha, PC); day.push(cha); cha = phan(cha, 'tu', 0, -l, 0); }
      tu.push(day);
    }
    g.userData.hoat = (c, t) => { tu.forEach((d, i) => d.forEach((s, k) => { s.rotation.x = 0.28 * Math.sin(t * 1.7 + i * 1.3 + k * 0.8 + c.pha); s.rotation.z = 0.2 * Math.sin(t * 1.3 + i + k); })); };
    return g;
  }
  // cây khô (cây chết cháy đen): ba dáng, gộp sẵn để rải bằng InstancedMesh
  function cayKho(seed) {
    const r = U.rng(seed), B = U.batch(), M1 = 0x2a2220, M2 = 0x1e1816;
    const nhanh = (a, dir, len, rad, cap) => {
      const b = [a[0] + dir[0] * len, a[1] + dir[1] * len, a[2] + dir[2] * len];
      KB.branch(B, a, b, rad, rad * 0.62, cap ? M2 : M1, 6);
      if (cap >= 3 || len < 0.5) return;
      const n = cap === 0 ? 3 + ((r() * 2) | 0) : 2;
      for (let i = 0; i < n; i++) {
        const ph = r() * TAU, nghieng = 0.5 + r() * 0.6, d = [dir[0] * 0.5 + Math.cos(ph) * nghieng, dir[1] * 0.6 + 0.15, dir[2] * 0.5 + Math.sin(ph) * nghieng], l = Math.hypot(d[0], d[1], d[2]);
        nhanh(b, [d[0] / l, d[1] / l, d[2] / l], len * (0.5 + r() * 0.25), rad * 0.55, cap + 1);
      }
    };
    const h0 = 2.2 + r() * 1.6;
    nhanh([0, -0.2, 0], [0.08 * (r() - 0.5), 1, 0.08 * (r() - 0.5)], h0, 0.24 + r() * 0.08, 0);
    for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + r(); KB.branch(B, [0, 0.25, 0], [Math.cos(a) * 0.7, -0.15, Math.sin(a) * 0.7], 0.12, 0.04, M2, 5); } // rễ trồi
    return U.merge(B.list);
  }
  // cột đá vỡ của đấu trường lửa (tầng năm), lò lửa trên đỉnh cột còn nguyên
  function cotVo(seed, h) {
    const r = U.rng(seed), B = U.batch();
    KB.box(B, 0, 0.25, 0, 1.3, 0.5, 1.3, 0x2f2826);
    for (let i = 0, y = 0.5; y < h; i++) { const hh = Math.min(h - y, 0.9 + r() * 0.5); KB.box(B, (r() - 0.5) * 0.08, y + hh / 2, (r() - 0.5) * 0.08, 0.86 - 0.05 * i, hh, 0.86 - 0.05 * i, i % 2 ? 0x3a322e : 0x332c29, { r: [0, r() * 0.3, 0] }); y += hh; }
    return U.merge(B.list);
  }

  // ---------- chỗ đứng: trên mặt tầng, cung đi, trên vực, trên không ----------
  const DUNG_CHO = []; // cung đã dùng: { k, r, a0, a1 }
  function okDiem(k, x, z, th, r, m, rc) {
    const T = DN.TANG[k];
    if (ganTuyen(x, z) < m || trongVung(x, z, 1.8) || cham(x, z, rc)) return false;
    if (DN.docS(T.doc, th) >= 0 && r < T.doc.r1 + 1.2) return false;
    return true;
  }
  function diemTang(k, m = 2.4, rc = 1.2, r0, r1) {
    const T = DN.TANG[k];
    for (let i = 0; i < 80; i++) {
      const th = rnd() * TAU, r = (r0 ?? T.ri + 1.8) + rnd() * ((r1 ?? T.ro - 1.2) - (r0 ?? T.ri + 1.8)), x = C.x + r * Math.cos(th), z = C.z + r * Math.sin(th);
      if (okDiem(k, x, z, th, r, m, rc)) return { x, z, th, r, y: DN.h(x, z) };
    }
    return null;
  }
  function cungTang(k, dai, o = {}) {
    const T = DN.TANG[k];
    for (let i = 0; i < 60; i++) {
      const r = rnd() < 0.5 ? T.ro - 1.3 : T.ri + 1.7, L = Math.min(dai, 0.7 * TAU * r) / r, a0 = rnd() * TAU, a1 = a0 + L;
      if (DUNG_CHO.some((u) => u.k === k && Math.abs(u.r - r) < 2 && DN.goc(a0, u.a0 - L - 0.3) < u.a1 - u.a0 + L + 0.6)) continue;
      let ok = true;
      for (let s = 0; s <= L * r && ok; s += 1) { const th = a0 + s / r, x = C.x + r * Math.cos(th), z = C.z + r * Math.sin(th); ok = okDiem(k, x, z, th, r, 1.6, 1.0); }
      if (!ok) continue;
      DUNG_CHO.push({ k, r, a0, a1 });
      return Object.assign({ kieu: 'di', r, a0, a1, v: 1.2 }, o);
    }
    return null;
  }
  const huongTam = (x, z) => Math.atan2(C.x - x, C.z - z);
  const CHO = {
    di: (k, n, dai, o) => { const a = []; for (let i = 0; i < n; i++) { const d = cungTang(k, dai, o); if (d) a.push(d); } return a; },
    dung: (k, n, o = {}) => { const a = []; for (let i = 0; i < n; i++) { const p = diemTang(k, o.m ?? 2.6, o.rc ?? 1.4, o.r0, o.r1); if (!p) continue; const d = Object.assign({ kieu: 'dung', x: p.x, z: p.z, yaw: o.nhinTam ? huongTam(p.x, p.z) : rnd() * TAU }, o); a.push(d); if (d.can) vatCan(p.x, p.z, d.can); } return a; },
    vuc: (k, n, o = {}) => { // lơ lửng trên mép vực (ngoài khoảng góc của dốc)
      const T = DN.TANG[k], a = [];
      for (let i = 0, t = 0; i < n && t < 200; t++) { const th = rnd() * TAU, r = T.ri - DN.VACH * 0.55, x = C.x + r * Math.cos(th), z = C.z + r * Math.sin(th); if (DN.docS(T.doc, (th - 0.15)) >= 0 || DN.docS(T.doc, th + 0.15) >= 0 || ganTuyen(x, z) < 4) continue; a.push(Object.assign({ kieu: 'lo', x, z, y: T.y + 1.6 + rnd() * 2.2, yaw: huongTam(x, z) + PI + (rnd() - 0.5) }, o)); i++; }
      return a;
    },
    bay: (n, o = {}) => { // trên mặt các tầng ít nhất 5 m
      const a = [];
      for (let i = 0; i < n; i++) { const r = 30 + rnd() * 75; let san = -1e9; for (let j = 0; j < 8; j++) san = Math.max(san, DN.hP(r, (j / 8) * TAU)); a.push(Object.assign({ kieu: 'bay', r, y: Math.max(-8 + rnd() * 26, san + 5 + rnd() * 3), v: 7 + rnd() * 5, huong: rnd() < 0.5 ? 1 : -1 }, o)); }
      return a;
    },
    day: (n, o = {}) => { const a = []; for (let i = 0; i < n; i++) { const th = DN.CAU.th + 0.9 + (i * (TAU - 1.8)) / Math.max(1, n - 1) * 0.5, r = 23.4, x = C.x + r * Math.cos(th), z = C.z + r * Math.sin(th); if (cham(x, z, 1)) continue; a.push(Object.assign({ kieu: 'dung', x, z, yaw: huongTam(x, z) }, o)); if (o.can) vatCan(x, z, o.can); } return a; },
    vung: (k, n, o = {}) => { const a = []; for (const V of DN.VUNG) if (V.k === k && !V.nguon && a.length < n) a.push(Object.assign({ kieu: 'dung', x: V.x, z: V.z, y: V.y - 0.45, yaw: huongTam(V.x, V.z) + PI * 0.15 }, o)); return a; },
  };
  const CC = { sketchfab: 'https://sketchfab.com/3d-models/' };
  // glb.co: tệp đã có trong assets/mo-hinh (đặt khi chuyển tệp xong); chưa có thì chỉ dùng quỷ dựng bằng mã
  const QUY = [
    { ten: 'cho-nguc', la: 'Chó ngục', glb: { co: false, f: 'quy-cho-nguc', goc: 'Hellhound', tg: 'Kolbaca', href: CC.sketchfab + 'hellhound-2b661389de024343b17cab26e75c108f', anDi: ['walk', 'run'], anDung: ['idle'], xuong: true },
      ma: () => quyBonChan({ cao: 1.05, dai: 1.75, rong: 0.58, mau: 0x201614, mau2: 0x2c1d18, sung: 0.16, gai: 4, sang: 0xff4a10, mat: 0xffb02a, buoc: 8, duoiLua: true }),
      cho: () => [...CHO.di(2, NHE ? 3 : 5, 34, { v: 1.5, can: 0.6 }), ...CHO.day(NHE ? 2 : 3, { can: 0.7 })] },
    { ten: 'trau-lua', la: 'Trâu lửa', glb: { co: false, f: 'quy-trau-lua', goc: 'FLAME BULL', tg: 'Atahan3D', href: CC.sketchfab + 'flame-bull-0f6ac3ada7e648c7b727ba22c67bb684', anDi: ['walk'], anDung: ['idle'] },
      ma: () => quyBonChan({ cao: 1.8, dai: 2.9, rong: 1.05, mau: 0x2e1610, mau2: 0x3a1c12, sung: 0.75, gai: 0, sang: 0xff5a14, mat: 0xffd040, buoc: 5, lungLua: true, duoiLua: true }),
      cho: () => [...CHO.di(4, 2, 30, { v: 1.0, can: 1.1 }), ...CHO.dung(4, NHE ? 1 : 2, { can: 1.2, r0: DN.TANG[4].ro - 2.2, r1: DN.TANG[4].ro - 1.6 })] },
    { ten: 'ba-dau', la: 'Quỷ ba đầu', glb: { co: false, f: 'quy-ba-dau', goc: 'Three-headed Beast', tg: 'Chenchanchong', href: CC.sketchfab + 'three-headed-beast-739953b21079401ca3ef56f2b014c7a0', anDi: ['walk'], anDung: ['idle'] },
      ma: () => quyBonChan({ cao: 1.7, dai: 2.7, rong: 1.0, mau: 0x241a18, mau2: 0x30211c, sung: 0.3, gai: 6, dau: 3, sang: 0xff3a10, mat: 0xff8a20, buoc: 5 }),
      cho: () => [...CHO.di(6, 2, 30, { v: 0.9, can: 1.1 }), ...CHO.dung(6, 1, { can: 1.2, nhinTam: true, r0: DN.TANG[6].ro - 2.0, r1: DN.TANG[6].ro - 1.5 })] },
    { ten: 'mat-quy', la: 'Mắt quỷ', glb: { co: false, f: 'quy-mat', goc: 'Eyebeast 2-Animated', tg: 'nodoxi', href: CC.sketchfab + 'eyebeast-2-animated-b458af2e4e6f4c61849ad4e1d69e89b1', anDung: ['idle'] },
      ma: () => quyMat({ co: 1.7 }),
      cho: () => CHO.vuc(5, NHE ? 3 : 6) },
    { ten: 'doi', la: 'Dơi quỷ', glb: { co: false, f: 'quy-doi', goc: 'Bat Attack', tg: 'LostBoyz2078', href: CC.sketchfab + 'bat-attack-c6abf0e73f904f959522f7d9da6891a7' },
      ma: () => quyDoi({ co: 1.4 }),
      cho: () => CHO.bay(NHE ? 6 : 12) },
    { ten: 'dung-nham', la: 'Quỷ dung nham', glb: { co: false, f: 'quy-dung-nham', goc: 'lava monster', tg: 'Satwik.Bandi', href: CC.sketchfab + 'lava-monster-2e2a1eac6f834857af5347a0662b075d' },
      ma: () => quyHaiChan({ cao: 3.4, rong: 1.6, mau: 0x2a1d18, mau2: 0x352620, sang: 0xff5a10, mat: 0xffd040, nut: 9, gai: true, tayLua: true }),
      cho: () => CHO.vung(3, NHE ? 2 : 3) },
    { ten: 'cay', la: 'Người cây', glb: { co: false, f: 'quy-cay', goc: 'Treeman', tg: 'DJMaesen', href: CC.sketchfab + 'treeman-e3a094316a8c4820a94d271afffe497c' },
      ma: () => quyHaiChan({ cao: 4.2, rong: 1.5, mau: 0x2b221c, mau2: 0x231b16, sang: 0xff7a24, mat: 0xffa030, nut: 3, canh: true }),
      cho: () => CHO.dung(1, NHE ? 2 : 3, { can: 0.9, nhinTam: false }) },
    { ten: 'canh-thanh', la: 'Quỷ canh thành', glb: { co: false, f: 'quy-canh-thanh', goc: 'GORETHRAX', tg: 'Atahan3D', href: CC.sketchfab + 'gorethrax-90f3e2338d6f41b8a94f376fbc3db3e4', anDung: ['idle'] },
      ma: () => quyHaiChan({ cao: 5.6, rong: 2.4, mau: 0x221614, mau2: 0x2e1c18, sang: 0xff3a10, mat: 0xff6a20, nut: 7, gai: true, sung: 0.9, tayLua: true }),
      cho: () => CHO.dung(7, 1, { can: 1.7, nhinTam: true, m: 3.4, r0: DN.TANG[7].ro - 2.4, r1: DN.TANG[7].ro - 2.0 }) },
  ];
  S.QUY = QUY;
  const CON = []; // mỗi con: { Q, d, o, mixer, kieu, t, pha, huong, dung, can, hoat }
  function datCon(c, g) { // đặt nhóm hình của một con vào cảnh (lần đầu hoặc khi đổi sang mô hình)
    const d = c.d; g.scale.multiplyScalar(d.s || 1); g.name = 'diaNguc:quy-' + c.Q.ten; giu.add(g);
    if (c.kieu === 'dung' || c.kieu === 'lo') { const y = d.y !== undefined ? d.y : DN.h(d.x, d.z) ?? 0; g.position.set(d.x, y, d.z); g.rotation.y = d.yaw || 0; c.y0 = y; }
    c.o = g; c.hoat = g.userData.hoat || null;
  }
  // cây khô (tầng một, hai), cột đá vỡ của đấu trường lửa (tầng năm)
  const CAY_KHO = [], COT = [];
  safe('cây khô, cột đá', () => {
    if (!KB) return;
    for (const [k, n] of [[0, NHE ? 14 : 26], [1, NHE ? 24 : 46]]) for (let i = 0; i < n; i++) { const p = diemTang(k, 2.4, 1.0); if (!p) continue; const s = 0.8 + rnd() * 0.7; CAY_KHO.push({ x: p.x, y: p.y - 0.1, z: p.z, s, yaw: rnd() * TAU, d: i % 3 }); vatCan(p.x, p.z, 0.3 * s); }
    const phanCay = [0, 1, 2].map((i) => ({ geo: cayKho(7701 + i * 13), mat: matThan }));
    for (let i = 0; i < 3; i++) { const ds = CAY_KHO.filter((d) => d.d === i); if (ds.length) rai(ds, [phanCay[i]], { ten: 'cay-kho', bong: true, xa: 240 }); }
    const T = DN.TANG[4];
    for (let i = 0; i < (NHE ? 8 : 14); i++) { const p = diemTang(4, 2.6, 1.4, T.ro - 1.4, T.ro - 0.9); if (!p) continue; const h = rnd() < 0.4 ? 1.2 + rnd() * 1.4 : 3.2 + rnd() * 1.6; COT.push({ x: p.x, y: p.y - 0.05, z: p.z, s: 1, yaw: rnd() * TAU, h }); vatCan(p.x, p.z, 0.8); }
    for (const c of COT) { const m = new THREE.Mesh(cotVo((c.x * 7) | 0, c.h), matDa); m.position.set(c.x, c.y, c.z); m.rotation.y = c.yaw; m.castShadow = true; m.receiveShadow = true; m.name = 'diaNguc:cot-vo'; m.updateMatrix(); m.matrixAutoUpdate = false; giu.add(m); if (c.h > 3) { LUA.push([c.x, c.y + c.h + 0.15, c.z]); const B2 = U.batch(); KB.cyl(B2, c.x, c.y + c.h + 0.08, c.z, 0.4, 0.22, 0.16, 0x1e1a18, 10); const mb = B2.mesh(matDa, { cast: false, receive: true }); mb.name = 'diaNguc:cot-lo'; giu.add(mb); } }
  });
  safe('quỷ dựng bằng mã', () => {
    if (!KB) return;
    for (const Q of QUY) {
      const ds = safe('chỗ ' + Q.ten, () => Q.cho()) || [];
      for (const d of ds) {
        const c = { Q, d, o: null, mixer: null, kieu: d.kieu, t: rnd() * 100, pha: rnd() * TAU, huong: d.huong || 1, dung: 0, can: null, s: rnd() };
        if (c.kieu === 'di') { c.can = { x: 0, z: 0, r: d.can || 0.6, on: true }; DONG.push(c.can); }
        datCon(c, Q.ma(d));
        CON.push(c); S.quy++;
      }
    }
  });
  // mô hình tải về: thay quỷ dựng bằng mã của đúng loài ấy (giữ chỗ, giữ nhịp đi)
  let SU = null; // SkeletonUtils
  function doiSangGLB(Q, gl) {
    const goc = gl.scene || gl.scenes[0], clips = gl.animations || [], G2 = Q.glb;
    const chon = (ds) => { for (const t of [].concat(ds || [])) { const c = clips.find((a) => a.name === t) || clips.find((a) => a.name.toLowerCase().includes(String(t).toLowerCase())); if (c) return c; } return null; };
    for (const c of CON) {
      if (c.Q !== Q) continue;
      const o = SU && G2.xuong ? SU.clone(goc) : goc.clone(true);
      o.traverse((m) => { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; if (m.isSkinnedMesh) m.frustumCulled = false; } });
      const g = new THREE.Group(); g.add(o);
      if (c.o) { giu.remove(c.o); c.o.traverse((m) => { if (m.isMesh && m.geometry) m.geometry.dispose(); }); }
      c.mixer = null; c.act = null; c.cur = null;
      datCon(c, g); c.hoat = null;
      if (clips.length) {
        c.mixer = new THREE.AnimationMixer(o);
        c.aDi = chon(G2.anDi) || clips[0]; c.aDung = chon(G2.anDung) || (G2.anDi ? null : clips[0]);
        const a0 = c.kieu === 'di' ? c.aDi : c.aDung || c.aDi;
        if (a0) { c.act = c.mixer.clipAction(a0); c.act.time = rnd() * a0.duration; c.act.play(); c.cur = a0; }
      }
    }
  }
  for (const Q of QUY) if (Q.glb && Q.glb.co) viec('quy-' + Q.ten, async () => {
    if (Q.glb.xuong && !SU) SU = await import('three/addons/utils/SkeletonUtils.js');
    const gl = await taiGLB('assets/mo-hinh/' + (NHE && Q.glb.nhe ? Q.glb.nhe : Q.glb.f) + '.glb');
    doiSangGLB(Q, gl);
  });
  function capNhatQuy(dt, cp, pp) {
    for (const c of CON) {
      const g = c.o, d = c.d; if (!g) continue;
      const bay = c.kieu === 'bay', xa = Math.hypot(cp.x - (bay ? C.x : g.position.x), cp.z - (bay ? C.z : g.position.z));
      g.visible = xa < (bay ? 230 : 165);
      if (!g.visible) continue;
      c.t += dt;
      let di = false;
      if (c.kieu === 'di') { // đi qua đi lại trên cung bán kính d.r, góc d.a0 … d.a1; người chơi đứng chắn trước mặt thì dừng
        const L = (d.a1 - d.a0) * d.r;
        let th = d.a0 + c.s * (d.a1 - d.a0), chan = false;
        if (pp) { const x = C.x + d.r * Math.cos(th), z = C.z + d.r * Math.sin(th), tx = -Math.sin(th) * c.huong, tz = Math.cos(th) * c.huong, dx = pp.x - x, dz = pp.z - z; if (dx * dx + dz * dz < 12 && dx * tx + dz * tz > 0) chan = true; }
        if (c.dung > 0) { c.dung -= dt; chan = true; } else if (rnd() < dt * 0.04) c.dung = 2 + rnd() * 4; // thỉnh thoảng đứng nghỉ
        if (!chan) { c.s += (c.huong * (d.v || 1.2) * dt) / L; if (c.s > 1) { c.s = 1; c.huong = -1; } else if (c.s < 0) { c.s = 0; c.huong = 1; } }
        th = d.a0 + c.s * (d.a1 - d.a0);
        const x = C.x + d.r * Math.cos(th), z = C.z + d.r * Math.sin(th), y = DN.h(x, z);
        g.position.set(x, y === null ? g.position.y : y, z);
        g.rotation.y = yaw(-Math.sin(th) * c.huong, Math.cos(th) * c.huong);
        c.can.x = x; c.can.z = z; di = !chan;
        if (c.mixer && c.aDi && c.aDung) { const muon = chan ? c.aDung : c.aDi; if (muon !== c.cur) { const n = c.mixer.clipAction(muon); n.reset().play(); if (c.act) n.crossFadeFrom(c.act, 0.35, false); c.act = n; c.cur = muon; } }
        if (c.act) c.act.timeScale = chan && !c.aDung ? 0.25 : 1;
      } else if (bay) { // lượn vòng quanh tâm hố
        const a = c.pha + ((c.t * d.v) / d.r) * c.huong;
        g.position.set(C.x + d.r * Math.cos(a), d.y + Math.sin(c.t * 0.7 + c.pha) * 3, C.z + d.r * Math.sin(a));
        g.rotation.set(0, yaw(-Math.sin(a) * c.huong, Math.cos(a) * c.huong), -0.25 * c.huong);
        di = true;
      } else if (c.kieu === 'lo') { g.position.y = c.y0 + Math.sin(c.t * 1.1 + c.pha) * 0.35; g.rotation.y = (d.yaw || 0) + Math.sin(c.t * 0.3 + c.pha) * 0.5; }
      if (c.hoat) c.hoat(c, c.t, di);
      if (c.mixer) c.mixer.update(dt);
    }
  }
  // ngọn lửa trên mọi lò (lò ở dốc, cổng, cầu, đỉnh cột đá đấu trường): sáu đốm lửa chồng nhau mỗi lò
  safe('ngọn lửa', () => {
    if (!LUA.length) return;
    const n = LUA.length, p = new Float32Array(n * 3 * 6), a = new Float32Array(n * 6); // mỗi lò sáu đốm lửa chồng nhau
    for (let i = 0; i < n; i++) for (let k = 0; k < 6; k++) { const o = (i * 6 + k) * 3; p[o] = LUA[i][0]; p[o + 1] = LUA[i][1]; p[o + 2] = LUA[i][2]; a[i * 6 + k] = k / 6 + rnd() * 0.1; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); g.setAttribute('aPha', new THREE.BufferAttribute(a, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(C.x, -25, C.z), 160);
    const mL = new THREE.ShaderMaterial({
      uniforms: { uT, uCo }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: 'attribute float aPha; uniform float uT, uCo; varying float vA;\nvoid main() {\n\tfloat life = fract( aPha + uT * 1.6 );\n\tvec3 p = position + vec3( sin( uT * 7.0 + aPha * 30.0 ) * 0.08, life * 0.9, cos( uT * 6.0 + aPha * 20.0 ) * 0.08 );\n\tvec4 mv = modelViewMatrix * vec4( p, 1.0 );\n\tgl_Position = projectionMatrix * mv;\n\tgl_PointSize = uCo * ( 0.55 - 0.35 * life ) / max( 0.5, -mv.z );\n\tvA = ( 1.0 - life );\n}',
      fragmentShader: 'varying float vA;\nvoid main() {\n\tfloat d = length( gl_PointCoord - 0.5 );\n\tif ( d > 0.5 ) discard;\n\tvec3 c = mix( vec3( 1.0, 0.25, 0.03 ), vec3( 1.0, 0.8, 0.35 ), vA );\n\tgl_FragColor = vec4( c * 1.8, vA * vA * ( 1.0 - d * 2.0 ) );\n}',
    });
    const pts = new THREE.Points(g, mL); pts.name = 'diaNguc:ngon-lua'; pts.matrixAutoUpdate = false; giu.add(pts);
  });

  // =====================================================================
  //  NỐI VÀO CHUỖI ĐỘ CAO, VA CHẠM, DẪN ĐƯỜNG, TÊN NƠI, ĐI TỚI
  // =====================================================================
  const R2 = (DN.R_LIP + 3) * (DN.R_LIP + 3);
  const trongHo = (x, z) => { const dx = x - C.x, dz = z - C.z; return dx * dx + dz * dz < R2; };
  safe('độ cao', () => {
    const base = G.heightAt;
    G.heightAt = (x, z) => { if (!S.bat) return base(x, z); const y = DN.h(x, z); return y === null ? base(x, z) : y; };
    if (G.cam && typeof G.cam.dia === 'function') { const d0 = G.cam.dia; G.cam.dia = (x, z) => { if (S.bat) { const y = DN.h(x, z); if (y !== null) return y; } return d0(x, z); }; } // trong hố chỉ đọc mặt hố: lưới thưa của miền rộng nội suy qua các vách tầng nên cao hơn mặt thật
    if (G.cam) G.cam.duoiDat = (x, z) => S.bat && trongHo(x, z); // máy quay được xuống dưới mức 0,4 m (00-core) khi ở trong hố
  });
  const NHO = new WeakMap(), DOC = DN.DOC_MAX;
  const qua = (x0, z0, y0, x1, z1) => { const y1 = DN.h(x1, z1); if (y1 === null) return true; const d = Math.hypot(x1 - x0, z1 - z0); return Math.abs(y1 - y0) <= 0.06 + DOC * d; }; // bước (x0,z0) → (x1,z1) có đi được không
  safe('va chạm', () => {
    const baseResolve = col.resolve, baseHit = col.hit, GIA = { t: 0, x: 0, z: 0, r: 0, tag: 'diaNguc' };
    col.resolve = function (p, r) {
      const o = baseResolve.call(this, p, r);
      if (!S.bat || !trongHo(p.x, p.z)) { NHO.delete(p); return o; }
      const rr = Math.max(r || 0, 0.05);
      day(p, rr);
      const m = NHO.get(p);
      if (m) {
        const d = Math.hypot(p.x - m.x, p.z - m.z);
        if (d < 3 && d > 1e-5 && !qua(m.x, m.z, m.y, p.x, p.z)) { // dốc quá: trượt theo tiếp tuyến (vách tròn), rồi theo trục, không thì đứng lại
          const ux = m.x - C.x, uz = m.z - C.z, ul = Math.hypot(ux, uz) || 1, nx = ux / ul, nz = uz / ul, mx = p.x - m.x, mz = p.z - m.z, k = mx * nx + mz * nz;
          const tx = m.x + mx - k * nx, tz = m.z + mz - k * nz;
          if (qua(m.x, m.z, m.y, tx, tz) && !cham(tx, tz, rr)) { p.x = tx; p.z = tz; }
          else if (qua(m.x, m.z, m.y, p.x, m.z) && !cham(p.x, m.z, rr)) p.z = m.z;
          else if (qua(m.x, m.z, m.y, m.x, p.z) && !cham(m.x, p.z, rr)) p.x = m.x;
          else { p.x = m.x; p.z = m.z; }
        }
      }
      const y = DN.h(p.x, p.z);
      if (y === null) NHO.delete(p); else if (m) { m.x = p.x; m.z = p.z; m.y = y; } else NHO.set(p, { x: p.x, z: p.z, y });
      return o;
    };
    col.hit = function (x, z, r = 0) {
      const h = baseHit.call(this, x, z, r); if (h || !S.bat || !trongHo(x, z)) return h;
      if (cham(x, z, r)) { GIA.x = x; GIA.z = z; return GIA; }
      return null;
    };
  });
  safe('đường tự đi', () => {
    const nav = G.nav; if (!nav || !nav.los) return;
    const baseLos = nav.los;
    nav.los = function (x0, z0, x1, z1, r = 0.45) {
      if (S.bat && (trongHo(x0, z0) || trongHo(x1, z1))) {
        const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.5)); let px = x0, pz = z0, py = DN.h(x0, z0);
        for (let k = 1; k <= n; k++) {
          const t = k / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t;
          if (py !== null && !qua(px, pz, py, x, z)) return false;
          if (trongHo(x, z) && cham(x, z, r)) return false;
          px = x; pz = z; py = DN.h(x, z);
        }
      }
      return baseLos.call(this, x0, z0, x1, z1, r);
    };
    const T = DN.TUYEN; let n = 0;
    for (let i = 0; i < T.length; i++) {
      const a = T[i]; nav.add(a[0], a[1], 'dn' + n++);
      if (i + 1 < T.length) { const b = T[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.floor(l / 8); for (let j = 1; j <= k; j++) nav.add(a[0] + ((b[0] - a[0]) * j) / (k + 1), a[1] + ((b[1] - a[1]) * j) / (k + 1), 'dn' + n++); }
    }
    S.nut = n; nav.built = false;
  });
  safe('nơi đi tới', () => {
    const PL = W.places || (W.places = []), CA = DN.CAU, q = DN.P(23.3, CA.th);
    PL.push({ label: 'Cõi U Minh', desc: 'Qua cổng tây vườn Địa Tạng, cầu đá qua sông, hẻm núi lửa tới miệng hố chín tầng địa ngục', icon: 'gate', x: -306.5, z: -18 },
      { label: 'Điện Địa Tạng U Minh', desc: 'Dưới đáy hố chín tầng, qua cầu Nại Hà vào điện Bồ Tát Địa Tạng tỏa sáng khắp cõi tối', icon: 'lotus', x: q[0], z: q[1] });
  });

  // =====================================================================
  //  GHI CÔNG (cuối bảng Cài đặt): chỉ các tệp đã tải được
  // =====================================================================
  const BY = 'https://creativecommons.org/licenses/by/4.0/', GHI_THEM = []; // GHI_THEM: tệp cảnh vật (không phải quỷ) { viec, la, goc, href, tg }
  if (G.events && G.events.on) G.events.on('ui:settings', (box) => {
    const ds = QUY.filter((Q) => Q.glb && S.tep['quy-' + Q.ten] && S.tep['quy-' + Q.ten].state === 'ready').map((Q) => ({ la: Q.la, goc: Q.glb.goc, href: Q.glb.href, tg: Q.glb.tg })).concat(GHI_THEM.filter((o) => S.tep[o.viec] && S.tep[o.viec].state === 'ready'));
    if (!box || !box.appendChild || !ds.length) return;
    const lk = (label, href) => { const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px'; return a; };
    const p = U.el('p', 'muted small', 'Một số quỷ quái và cảnh vật ở Cõi U Minh là mô hình 3D trên Sketchfab (bộ sưu tập "Dia tang vuong bo tat"), đã chỉnh sửa cho vừa trò chơi (giảm số mặt, thu nhỏ và nén ảnh bề mặt, đổi cỡ, xếp lại chỗ đặt): ');
    ds.forEach((Q, i) => { if (i) p.append('; '); p.append(Q.la + ' — ', lk('"' + Q.goc + '"', Q.href), ' của ' + Q.tg + ' (', lk('CC BY 4.0', BY), ')'); });
    p.append('.');
    box.appendChild(p);
  });

  // =====================================================================
  //  MỖI KHUNG HÌNH
  // =====================================================================
  let nhip = 0, hien = true, daTai = false;
  async function chay() {
    if (daTai) return; daTai = true;
    for (const v of VIEC) {
      const t = tep(v.ten); if (t.state !== 'idle') continue;
      t.state = 'loading';
      try { await v.f(); t.state = 'ready'; } catch (e) { t.state = 'failed'; t.error = String((e && e.message) || e); console.warn('[địa ngục] tải ' + v.ten + ':', e); }
    }
  }
  S.tai = () => chay();
  S.show = (on) => { hien = !!on; giu.visible = hien; if (cotSang) cotSang.visible = hien; };
  const _sz = new THREE.Vector2();
  G.onUpdate((dt, t) => {
    dt = Math.min(0.1, dt || 0);
    uT.value += dt;
    if (G.renderer) { G.renderer.getDrawingBufferSize(_sz); uCo.value = _sz.y * 0.9; }
    DEN_DN.value.w = 0.92 + 0.08 * Math.sin(uT.value * 0.7);
    const cp = G.camera && G.camera.position, pp = G.player && G.player.pos;
    if (!cp) return;
    const dc = Math.hypot(cp.x - C.x, cp.z - C.z);
    nhip -= dt;
    if (nhip <= 0) {
      nhip = 0.4;
      const on = hien && dc < 560; giu.visible = on;
      if (cotSang) cotSang.visible = hien && dc < 900;
      for (const k of KHOI) k.im.visible = Math.hypot(cp.x - k.x, cp.z - k.z) < k.xa + 60;
      const px = pp ? pp.x : cp.x;
      if (!TIET_KIEM && !daTai && (px < -150 || t > 55)) chay();
      else if (TIET_KIEM && !daTai && dc < 200) chay();
    }
    if (giu.visible) {
      capNhatQuy(dt, cp, pp);
      if (quang) quang.material.opacity = 0.8 + 0.15 * Math.sin(uT.value * 0.9);
      if (vang2) { vang2.material.opacity = 0.5 + 0.12 * Math.sin(uT.value * 0.6); vang2.rotation.z += dt * 0.05; }
      if (vangLon) vangLon.material.opacity = 0.26 + 0.06 * Math.sin(uT.value * 0.7);
    }
  });
  S.diDuoc = (x, z) => !cham(x, z, 0.3);
  S.qua = qua;
  S.state = 'ready';
}
