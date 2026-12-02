// =====================================================================
//  QUAN ÂM CÁC MỚI (2026-11-27) — điện lớn hai tầng mái thay toà điện nhỏ 9 × 8,2 m
//  Chủ chùa: "Quan Âm Các quá bé và không phù hợp với tượng", rồi chọn mô hình "Procedural asian architecture test 3"
//  của ghostnoface trên Sketchfab (CC BY 4.0, cùng tác giả với Tàng Kinh Các) và cho phép dời ra khu đất mới nếu cần.
//  Không cần khu đất mới: nửa đông sân trước đủ chỗ. Bản đầu (27/11) đặt ở nửa bắc của nửa đông sân, tâm (23,25; −0,95), mặt chính quay về nam.
//  2026-11-28, chủ chùa: "Quan Âm Các đẩy vào góc này" (ảnh chụp góc ĐÔNG NAM sân trước, nơi tường đông x 36,3 gặp tường trước z 31).
//  Toà điện dời vào sát góc ấy và xoay cho mặt chính quay về TÂY (ra lối giữa sân, như điện phụ mặt 'W' của 17-dien-phu.js): mặt chính quay về nam
//  thì ba gian cửa sẽ nhìn thẳng vào tường trước cách 1,7 m. Trục dài nay chạy bắc – nam dọc tường đông.
//  Cổng sang sân Tàng Kinh Các lúc đầu vẫn ở tường đông z 9…13 (mở vào dải đất 3,5 m giữa nền điện và tường đông); cùng đêm chủ chùa cho dời cổng lên
//  z −6,42…−0,38, giữa khoảng sân trống phía bắc điện (19-cong-tkc.js). Dải đất phía đông điện nay là ngõ cụt, nút dẫn đường ở đó vẫn giữ cho khách AI đi vòng.
//
//  HỆ TOẠ ĐỘ CỤC BỘ (mét, gốc ở tâm toà nhà trên mặt đất): x ngang mặt chính, z ra phía mặt chính, y lên. Mọi số đo dưới đây là số CỤC BỘ;
//  ra thế giới qua fr = A.frame(OX, OZ, YAW) của 17-dien-phu.js, YAW = −π/2: thế giới x = OX − z, thế giới z = OZ + x (mặt chính +z → tây, +x → nam).
//  File mô hình đã được đổi sẵn về hệ này lúc chuyển đổi (x mới = −z gốc, z mới = x gốc). Mọi số dưới đây đo từ hình khối của mô hình
//  (scratchpad v7/hall/analyze3.mjs → analyze3.txt), KHÔNG ước lượng:
//    nền đá cao 1,0 m, |x| ≤ 9,63, |z| ≤ 7,6; bốn bậc thang giữa bốn cạnh, rộng 2,4 m, vươn tới |z| 9,46 / |x| 11,46;
//    lan can ở |z| 7,42 và |x| 9,42, hở 2,3 m chỗ bậc; 34 cột bán kính 0,17 trên lưới x ±8 / ±5,71 / ±3,43 / ±1,14, z ±6 / ±3,6 / ±1,2;
//    vách và cửa cao 3 m (y 1…4) trên các tuyến ghi ở WALLS; mái dưới y 4,25…6,4, mái trên y 6,6…10,3.
//  Hai chỗ đã sửa trong mô hình (lúc chuyển đổi, tests-local/quan-am-cac-tools): gỡ tấm trần gỗ ở y 4,85 (trần cũ chỉ cao 3,85 m, tượng cao 4,7 m);
//  mở ba gian giữa mặt nam (|x| < 3,43) làm lối vào. Gian chính: z −3,6…6, |x| < 5,7 (rộng tới |x| 8 ở phần z > 1,2). Tượng tựa mảng vách trơn giữa vách z −3,6.
//
//  Hàm này được 17-dien-phu.js gọi (không có bước khởi động riêng) và trả về bản ghi điện cùng dạng với dien(): { id, title, lamp, cushion, altar, front, nodes, spots, cam, camP }.
//  A = bộ hàm mượn của 17-dien-phu.js: { frame, locals, flush, toWorldFx, floors, cushion, bowlAt, candleAt, vaseAt }.
//  - Vật cản, độ cao, vùng mái, kính chắn máy quay, nút dẫn đường: đặt ngay, không chờ mô hình.
//  - Bản dựng tạm bằng khối (cùng số đo) hiện ngay; mô hình tải sau khi game chạy 2,5 giây (máy bật "tiết kiệm dữ liệu": bản nhẹ, và chỉ khi tới gần 40 m), tải được thì ẩn bản tạm.
//    Hai cỡ: quan-am-cac.glb (máy tính) và quan-am-cac-nhe.glb (máy cảm ứng, máy yếu). File dùng EXT_meshopt_compression, không có pháp tuyến (tô phẳng trong shader).
//  - Trạng thái: W.quanAmCac = { site, state: 'idle' | 'loading' | 'ready' | 'failed', url, error, tris, credit, show(bool) }.
//    Khi mô hình đang hiển thị, W.ext.quanAm.creditHall = credit để bảng Lễ ghi công tác giả (CC BY 4.0).
// =====================================================================
function buildQuanAmCac(G, A) {
  const { THREE, util: U, scene } = G;
  const W = G.world, col = G.collide, KB = G.build;
  if (!W || !KB || !A || !G.nav || !G.cam) return null;
  const { C, box, boxMM, cyl, addRoof, addSign, glow } = KB;
  const Q = W.ext && W.ext.quanAm;

  // ---------- số đo ----------
  // 2026-11-28: góc đông nam sân trước, mặt chính quay về tây. Đầu bậc cách mặt trong tường 1,7 m (tường đông 36,0, tường trước 30,7):
  // bậc sau tới x OX + SZ = 34,31, bậc đầu hồi nam tới z OZ + SX = 29,01 — còn rãnh 0,7 m cho đường dẫn (bán kính kiểm tra 0,45) giữa đầu tay vịn và tường.
  // Nền thế giới x 17,25…32,45, z 7,92…27,18 (bậc trước tới x 15,39, bậc đầu hồi bắc tới z 6,09). Trước đó (23,25; −0,95), không xoay.
  // 2026-11-30, chủ chùa (sau khi mở vườn Địa Tạng): "làm tương tự với Quan Âm Các" → toà điện rời góc đông nam sân trước, ra đứng trong VƯỜN QUAN ÂM mới mở
  // ngoài tường trước (19-quan-am-vien.js, QA_SITE): tâm (40,3; 53), mặt chính vẫn quay về TÂY, nhìn ra hồ sen. Nền thế giới x 32,7…47,9, z 43,37…62,63.
  // Không có QA_SITE thì đứng ở góc đông nam như cũ.
  // 2026-12-02, chủ chùa: "…Quan Âm Các chuyển sang bên phải Đại Hùng Bảo Điện": cả vườn sang bên phải chính điện, ngoài tường đông sân chùa (19-quan-am-vien.js) →
  // tâm (58,3; −97,3), yaw 0: mặt chính quay về NAM như chính điện, nhìn ra hồ Cam Lồ. Nền thế giới x 48,67…67,93, z −104,9…−89,7. QA_SITE.ox / oz / yaw là toạ độ thế giới.
  // 2026-12-02, vườn Quan Âm gấp 4 (hồ to ra, dời vào giữa vườn): tâm (69,3; −101,0), nền thế giới x 59,67…78,93, z −108,6…−93,4; tường bắc của vườn (z −117,3) cách sau điện 6,8 m.
  // 2026-12-02, chủ chùa: "từ cổng đi vào sẽ đi qua rừng Trúc… sau đó đi lên trên là quan âm các ở trên": toà điện lên SÂN ĐỈNH NÚI ở cuối vườn (19-nui-quan-am.js):
  // tâm (148,5; −79), yaw −90° (mặt chính quay về TÂY, nhìn xuống bậc đá, hồ Cam Lồ và rừng trúc), mặt đất dưới chân cao QA_SITE.y = 9 m (H bên dưới).
  const QS = typeof QA_SITE !== 'undefined' ? QA_SITE : null;
  const OX = QS ? QS.ox : 24.85, OZ = QS ? QS.oz : 17.55, YAW = QS ? QS.yaw : -Math.PI / 2, FY = 1.0;   // gốc mô hình; sàn điện cao 1 m
  const H = (QS && +QS.y) || 0;   // 2026-12-02: cao độ mặt đất dưới chân toà điện (sân đỉnh núi vườn Quan Âm, QA_SITE.y); mọi độ cao thế giới bên dưới cộng thêm H
  const PX = 9.63, PZ = 7.6, RX = 9.42, RZ = 7.42, SX = 11.46, SZ = 9.46, SW = 1.2;
  const fr = A.frame(OX, OZ, YAW);
  if (H) fr.mat.setPosition(OX, H, OZ);   // nội thất gom lưới qua fr.mat (A.flush) lên theo
  const wx = (x, z) => fr.X(x, z), wz = (x, z) => fr.Z(x, z);   // điểm cục bộ → thế giới
  const wbox = (x0, z0, x1, z1) => { // hộp cục bộ → hộp thế giới [x0, x1, z0, z1] (xoay bội số 90° nên vẫn thẳng trục)
    const xs = [wx(x0, z0), wx(x1, z1), wx(x0, z1), wx(x1, z0)], zs = [wz(x0, z0), wz(x1, z1), wz(x0, z1), wz(x1, z0)];
    return [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
  };
  const cbox = (x0, z0, x1, z1, tag) => { const b = wbox(x0, z0, x1, z1); col.box(b[0], b[2], b[1], b[3], tag); };
  const SITE = { ox: OX, oz: OZ, yaw: YAW, y: H, floor: FY, platform: wbox(-PX, -PZ, PX, PZ), bbox: wbox(-SX, -SZ, SX, SZ),
    url: 'assets/mo-hinh/quan-am-cac.glb', urlLo: 'assets/mo-hinh/quan-am-cac-nhe.glb' };
  { const st = W.ext && W.ext.sites && W.ext.sites.find((s) => s.id === 'quan-am'); if (st) st.rects = [SITE.platform.slice()]; } // ô "dấu ấn hành hương" (08-world2.js) đi theo nền điện
  const WALLS = [ // tim vách [x0, z0, x1, z1], dày 0,2 m
    [-8, 6, -3.43, 6], [3.43, 6, 8, 6],                                               // mặt nam: ba gian giữa đã mở
    [-3.43, -6, -1.14, -6], [1.14, -6, 3.43, -6],                                     // mặt bắc
    [-8, 1.15, -8, 6], [8, 1.15, 8, 6],                                               // hai đầu hồi
    [-1.2, -3.6, 1.2, -3.6], [-5.8, -3.6, -3.4, -3.6], [3.4, -3.6, 5.8, -3.6],        // vách ngăn sau gian chính (mảng giữa là lưng tượng)
    [-8, 1.2, -5.65, 1.2], [5.65, 1.2, 8, 1.2],
    [-5.7, -3.65, -5.7, 1.3], [5.7, -3.65, 5.7, 1.3],
    [-3.43, -6, -3.43, -3.5], [3.43, -6, 3.43, -3.5], [-1.14, -6, -1.14, -3.5], [1.14, -6, 1.14, -3.5],
  ];
  const RAILS = [ // lan can quanh nền (hở chỗ bậc) và tay vịn hai bên bậc
    [-RX, RZ, -1.15, RZ], [1.15, RZ, RX, RZ], [-RX, -RZ, -1.15, -RZ], [1.15, -RZ, RX, -RZ],
    [RX, -RZ, RX, -1.15], [RX, 1.15, RX, RZ], [-RX, -RZ, -RX, -1.15], [-RX, 1.15, -RX, RZ],
    [-SW, 7.5, -SW, SZ], [SW, 7.5, SW, SZ], [-SW, -SZ, -SW, -7.5], [SW, -SZ, SW, -7.5],
    [9.5, -SW, SX, -SW], [9.5, SW, SX, SW], [-SX, -SW, -9.5, -SW], [-SX, SW, -9.5, SW],
  ];
  const CXS = [-8, -5.71, -3.43, -1.14, 1.14, 3.43, 5.71, 8], COLS = [];
  for (const x of CXS) { COLS.push([x, -6], [x, -3.6], [x, 6]); if (Math.abs(x) > 5) COLS.push([x, -1.2], [x, 1.2]); if (Math.abs(x) > 7) COLS.push([x, 3.6]); }
  // nội thất dọc trục z: vách lưng −3,6 → bệ tượng → bàn thờ → hai hàng bồ đoàn → cửa 6
  const PW = 2.7, PD = 1.5, PH = 0.5, PZ0 = -3.47, PZC = PZ0 + PD / 2;       // bệ tượng thấp (tượng thật có sẵn đế 0,9 m)
  const TZ = PZ0 + PD + 0.75, TF = TZ + 0.4, TH = 0.95;                       // bàn thờ
  const C1 = TF + 1.4, C2 = C1 + 1.3;                                         // bồ đoàn
  const maroon = 0x7a2418;

  // ---------- dọn nút dẫn đường / chỗ đứng cũ nằm trong nền và bậc ----------
  const inFoot = (x, z, m = 0.5) => { const ax = Math.abs(fr.lx(x, z)), az = Math.abs(fr.lz(x, z)); return (ax < PX + m && az < PZ + m) || (ax < SW + 0.4 && az < SZ + 0.3) || (az < SW + 0.4 && ax < SX + 0.3); };
  G.nav.nodes = G.nav.nodes.filter((n) => !inFoot(n.x, n.z)); G.nav.built = false;
  for (const k of Object.keys(G.spots || {})) { const a = G.spots[k]; if (Array.isArray(a)) for (let i = a.length - 1; i >= 0; i--) if (a[i] && inFoot(a[i].x, a[i].z)) a.splice(i, 1); }

  // ---------- vật cản ----------
  const seg = (s, t, tag) => { const [x0, z0, x1, z1] = s; cbox(Math.min(x0, x1) - t, Math.min(z0, z1) - t, Math.max(x0, x1) + t, Math.max(z0, z1) + t, tag); };
  for (const s of WALLS) seg(s, 0.1, 'qac');
  for (const s of RAILS) seg(s, 0.1, 'qac-rail');
  for (const [x, z] of COLS) col.circle(wx(x, z), wz(x, z), 0.22, 'col');
  cbox(-PW / 2, PZ0, PW / 2, PZ0 + PD, 'altar'); cbox(-1.3, TZ - 0.4, 1.3, TF, 'altar');

  // ---------- độ cao: nền 1 m, bốn bậc là dốc thẳng ----------
  A.floors.push((x, z) => {
    const ax = Math.abs(fr.lx(x, z)), az = Math.abs(fr.lz(x, z));
    if (ax <= PX && az <= PZ) return H + FY;
    if (ax <= SW && az <= SZ) return H + FY * U.clamp((SZ - az) / (SZ - PZ), 0, 1);
    if (az <= SW && ax <= SX) return H + FY * U.clamp((SX - ax) / (SX - PX), 0, 1);
    if (H && ax <= SX + 1.35 && az <= SZ + 1.35) return H;   // dải sân sát chân nền và chân bậc (trên núi: sân đỉnh)
    return null;
  });

  // ---------- máy quay: dưới mái thì giữ máy thấp; vách và khối mái chắn tia ngắm ----------
  G.roofZones.push(SITE.platform.slice());
  const blk = (x0, y0, z0, x1, y1, z1) => { const b = wbox(x0, z0, x1, z1); G.cam.blockers.push(new THREE.Box3(new THREE.Vector3(b[0], y0 + H, b[2]), new THREE.Vector3(b[1], y1 + H, b[3]))); };
  // vách bao (z ±6, hồi x ±8) có dải vách trên tới mái; vách ngăn trong chỉ cao 3 m
  for (const [x0, z0, x1, z1] of WALLS) { const outer = (Math.abs(z0) > 5.9 && Math.abs(z1) > 5.9) || (Math.abs(x0) > 7.9 && Math.abs(x1) > 7.9); blk(x0 - 0.1, FY, z0 - 0.1, x1 + 0.1, outer ? 6.5 : 4.0, z1 + 0.1); }
  blk(-10.3, 4.3, -8.3, 10.3, 10.4, 8.3);                                   // khối hai tầng mái
  blk(-PX, 0, -PZ, PX, FY - 0.05, PZ);                                      // khối nền đá
  if (!QS) (G.decorBans = G.decorBans || []).push(wbox(-SX - 1.2, -SZ - 1.0, SX + 1.0, SZ + 2.4)); // chừa thêm 2,4 m trước mặt chính (chỉ khi còn đứng trong sân trước)

  // ---------- nội thất dựng bằng mã (gom chung lưới với các điện phụ): bệ tượng, bàn thờ, đồ cúng, thảm, bồ đoàn ----------
  const T = A.locals(), g0 = W.glows.length, s0 = (W.smokeSpots || []).length;
  boxMM(T.S, -PW / 2, FY, PZ0, PW / 2, FY + PH, PZ0 + PD, maroon); boxMM(T.S, -PW / 2 - 0.05, FY + PH, PZ0, PW / 2 + 0.05, FY + PH + 0.08, PZ0 + PD + 0.05, C.gold);
  boxMM(T.S, -PW / 2 + 0.2, FY + 0.1, PZ0 + PD, PW / 2 - 0.2, FY + PH - 0.1, PZ0 + PD + 0.03, C.goldD);
  boxMM(T.S, -1.3, FY, TZ - 0.4, 1.3, FY + TH, TF, maroon); boxMM(T.S, -1.36, FY + TH, TZ - 0.44, 1.36, FY + TH + 0.06, TF + 0.04, C.gold);
  boxMM(T.S, -1.1, FY + 0.18, TF, 1.1, FY + TH - 0.16, TF + 0.03, C.goldD);
  A.bowlAt(T, 0, FY + TH + 0.06, TZ, 1.4); A.candleAt(T, -0.85, FY + TH + 0.06, TZ); A.candleAt(T, 0.85, FY + TH + 0.06, TZ);
  A.vaseAt(T, -1.15, FY + TH + 0.06, TZ, 0x3a64a0); A.vaseAt(T, 1.15, FY + TH + 0.06, TZ, 0x3a64a0);
  boxMM(T.F, -1.1, FY + 0.012, TF, 1.1, FY + 0.03, 6.9, 0x7a2418);            // thảm đỏ từ bàn thờ ra tới thềm
  A.cushion(T, 0, FY, C1, true); A.cushion(T, -1.7, FY, C1); A.cushion(T, 1.7, FY, C1); A.cushion(T, 0, FY, C2); A.cushion(T, -1.7, FY, C2); A.cushion(T, 1.7, FY, C2);
  glow(0, FY + TH + 0.3, TZ, 1.5, [0.5, 0.36, 0.16], false);                  // quầng sáng nhỏ ở bàn thờ (toạ độ cục bộ, toWorldFx đổi ra thế giới)
  A.flush(T, fr); A.toWorldFx(fr, g0, s0);
  if (H) { for (const q of W.glows.slice(g0)) q.y += H; for (const q of (W.smokeSpots || []).slice(s0)) q[1] += H; }   // toWorldFx chỉ đổi x, z
  addSign(['QUAN ÂM CÁC'], 3.0, 0.62, wx(0, 6.95), 6.35 + H, wz(0, 6.95), YAW, { ppu: 260 });  // biển treo giữa hai tầng mái, mặt chính (y 6,04…6,66: dưới diềm mái trên ở 6,7)

  // ---------- tượng: đặt lên bệ, mặt quay ra cửa (mặt chính); điểm đứng và máy quay của "Lần chuỗi hạt" ----------
  const alt = { x: wx(0, PZC), z: wz(0, PZC) }, sy = H + FY + PH + 0.08, ss = 1.12;
  if (Q && Q.statue) {
    const st = Q.statue;
    st.position.set(alt.x, sy, alt.z); st.rotation.y = YAW; st.scale.setScalar(ss); scene.add(st);
    const env = W.banTho && W.banTho.envTex && W.banTho.envTex(); // tượng dựng bằng mã (dự phòng) mượn bản đồ phản chiếu của ban thờ chính điện
    if (env && Q.mats) for (const m of Q.mats) { m.envMap = env; if (m.userData.metalEnv != null) m.metalness = m.userData.metalEnv; m.emissive.setHex(0x000000); m.needsUpdate = true; W.banTho.envMats.push(m); }
    Q.poi = { x: wx(0, C2 + 0.9), z: wz(0, C2 + 0.9), r: 2.2 };                                     // sau hàng bồ đoàn thứ hai, trong điện
    Q.stand = { x: wx(0, TF + 0.5), z: wz(0, TF + 0.5), yaw: U.yawTo(wx(0, TF + 0.5), wz(0, TF + 0.5), alt.x, alt.z) }; // sát bàn thờ, quay vào tượng
    Q.cam = { pos: [wx(0.8, 5.4), H + FY + 2.0, wz(0.8, 5.4)], look: [alt.x, sy + 2.05 * ss, alt.z] };            // sát cửa trong (cách tượng ~8 m), máy thấp: trên màn hình dọc lõi máy quay kéo lùi tới ×1,5, ra ngoài thềm; máy ở y 3 thì tia ngắm vẫn lọt dưới dải vách trên cửa (y 4) và thấy trọn tượng
  }

  // ---------- nút dẫn đường (17-dien-phu.js thêm vào đồ thị) và chỗ đứng cho khách ----------
  // Tên nút theo hướng thế giới của chỗ đặt 2026-11-28 (mặt chính quay tây): qacTay = chân bậc trước, qacDong = chân bậc sau (sát tường đông), qacBac / qacNam = chân bậc hai đầu hồi.
  // Chân bậc sau và bậc đầu hồi nam đứng giữa rãnh còn lại giữa đầu tay vịn và tường (cục bộ SZ + 0,9 / SX + 0,9) để đường dẫn đi được dọc dải đất sát tường.
  const N = (x, z, id) => ({ x: wx(x, z), z: wz(x, z), id });
  const BK = SZ + 0.9, GN = SX + 0.9; // tim rãnh sau bậc sau (thế giới x ≈ 35,2) và sau bậc đầu hồi nam (thế giới z ≈ 29,9)
  const nodes = [
    N(0, 10.2, 'qacTay'), N(0, -BK, 'qacDong'), N(-12.2, 0, 'qacBac'), N(GN, 0, 'qacNam'),                // chân bốn bậc
    N(0, 6.72, 'qacThem'), N(0, -6.72), N(-8.72, 0), N(8.72, 0),                                         // đầu bốn bậc, trên nền
    N(-8.72, 6.72), N(8.72, 6.72), N(-8.72, -6.72), N(8.72, -6.72), N(-4.6, 6.72), N(4.6, 6.72), N(-4.6, -6.72), N(4.6, -6.72), // vòng hiên quanh điện
    N(0, 5.0, 'quan-am-cacDoor'), N(0, (C1 + C2) / 2 + 1.4, 'quan-am-cacIn'), N(-2.9, 2.6), N(2.9, 2.6), N(-4.2, 4.6), N(4.2, 4.6),
    // dải đất giữa điện và hai bức tường: góc đông bắc (lối vào dải), dọc tường đông, góc đông nam, dọc tường trước, góc tây nam
    N(-11.55, -8.55, 'qacGocDB'), N(-4.2, -BK), N(4.2, -BK), N(GN, -BK, 'qacGocDN'), N(GN, -4.2), N(GN, 4.2), N(11.75, 8.65, 'qacGocTN'),
  ];
  const spots = [[-1.7, C1], [1.7, C1], [0, C2], [-1.7, C2], [1.7, C2]].map(([x, z]) => ({ x: wx(x, z), z: wz(x, z), yaw: U.yawTo(wx(x, z), wz(x, z), alt.x, alt.z) }));
  const h = {
    id: 'quan-am-cac', title: 'Quan Thế Âm Bồ Tát', extra: [], lamp: [wx(0, 1.4), H + FY + 3.8, wz(0, 1.4)], lampK: 0.85, // đèn điểm dùng chung của 17: đặt giữa gian, cách tượng hơn 4 m; mạnh hơn nữa thì tượng (vốn tự sáng 0,55) bị bạc màu
    cushion: { x: wx(0, C1), z: wz(0, C1), y: H + FY + 0.16, yaw: U.yawTo(wx(0, C1), wz(0, C1), alt.x, alt.z) }, altar: alt,
    front: { x: wx(0, 6.9), z: wz(0, 6.9) },                                                            // điểm "Lễ Quan Âm": trên thềm, ngay trước ba gian cửa
    nodes, spots,
    cam: { pos: [wx(0.3, 5.6), H + FY + 2.5, wz(0.3, 5.6)], look: [wx(1.8, PZC), sy + ss * 1.25, wz(1.8, PZC)] }, // trong điện, sát cửa; nhìn lệch phải để tượng nằm bên trái bảng
    camP: { pos: [wx(0, 13.4), H + FY + 1.9, wz(0, 13.4)], look: [wx(0, 1.5), H + FY - 1.9, wz(0, 1.5)] },          // màn hình dọc hẹp: đứng ngoài sân nhìn qua ba gian cửa
  };

  // =====================================================================
  //  BẢN DỰNG TẠM bằng khối (hiện ngay; ẩn khi mô hình tải xong; ở lại nếu tải lỗi)
  // =====================================================================
  const standIn = new THREE.Group(); standIn.name = 'qac:tam';
  {
    const SB = U.batch(), FB = U.batch(), MB = U.batch(), RC = 0x47474d, WD = 0x7e2a24;
    boxMM(FB, -PX, 0, -PZ, PX, FY, PZ, C.stone); boxMM(FB, -PX - 0.06, 0, -PZ - 0.06, PX + 0.06, 0.3, PZ + 0.06, C.stoneD);
    for (let k = 0; k < 5; k++) { // bốn bậc thang, mỗi bậc năm cấp
      const y = FY * (4.5 - k) / 5, a0 = k / 5, a1 = (k + 1) / 5, lz = (a) => PZ + a * (SZ - PZ), lx = (a) => PX + a * (SX - PX);
      for (const s of [-1, 1]) { boxMM(FB, -SW, 0, s * lz(a0), SW, y, s * lz(a1), k % 2 ? C.stone : C.stoneL); boxMM(FB, s * lx(a0), 0, -SW, s * lx(a1), y, SW, k % 2 ? C.stone : C.stoneL); }
    }
    for (const [x0, z0, x1, z1] of RAILS.slice(0, 8)) { boxMM(SB, Math.min(x0, x1) - 0.04, FY + 0.82, Math.min(z0, z1) - 0.04, Math.max(x0, x1) + 0.04, FY + 0.92, Math.max(z0, z1) + 0.04, WD); boxMM(SB, Math.min(x0, x1) - 0.03, FY + 0.12, Math.min(z0, z1) - 0.03, Math.max(x0, x1) + 0.03, FY + 0.82, Math.max(z0, z1) + 0.03, 0x93403a); }
    for (const [x0, z0, x1, z1] of WALLS) boxMM(SB, Math.min(x0, x1) - 0.08, FY, Math.min(z0, z1) - 0.08, Math.max(x0, x1) + 0.08, FY + 3, Math.max(z0, z1) + 0.08, WD);
    for (const [x, z] of COLS) cyl(SB, x, FY + 2.75, z, 0.17, 0.18, 5.5, C.wood, 8);
    for (const s of [-1, 1]) { boxMM(SB, -8, FY + 3, s * 6 - 0.08, 8, 5.3, s * 6 + 0.08, 0xb9907a); boxMM(SB, s * 8 - 0.08, FY + 3, -6, s * 8 + 0.08, 5.3, 6, 0xb9907a); }
    addRoof(SB, 0, 4.3, 0, 20.6, 16.6, 2.1, { curl: 0.45, sag: 0.1, seg: 8, color: RC, under: 0x8a5a3a, edge: 0x5a2420, metal: MB }); // under sáng: mặt dưới mái chỉ nhận ánh hắt từ đất, màu sẫm sẽ ra đen kịt
    for (const s of [-1, 1]) { boxMM(SB, -7.0, 6.0, s * 5.2 - 0.08, 7.0, 6.8, s * 5.2 + 0.08, 0x6a2a22); boxMM(SB, s * 7.0 - 0.08, 6.0, -5.2, s * 7.0 + 0.08, 6.8, 5.2, 0x6a2a22); } // dải vách giữa hai tầng mái (chỉ bốn mặt, để lòng điện thông lên mái)
    addRoof(SB, 0, 6.7, 0, 18.2, 14.6, 3.5, { curl: 0.45, sag: 0.08, seg: 8, color: RC, under: 0x8a5a3a, edge: 0x5a2420, metal: MB });
    const mv = (B, o) => { if (!B.list.length) return; const m = B.mesh(G.mats.vc, o); m.name = 'qac:tam'; m.position.set(OX, H, OZ); m.rotation.y = YAW; m.matrixAutoUpdate = false; m.updateMatrix(); standIn.add(m); };
    mv(SB, { cast: true, receive: true }); mv(FB, { cast: false, receive: true }); mv(MB, { cast: false, receive: true });
  }
  scene.add(standIn);

  // =====================================================================
  //  ĐÈN ĐÊM (2026-12-01) — chủ chùa, sau khi Tháp Địa Tạng có đèn: "làm tương tự với vường quan âm, tàng kinh các, bố trí đèn chiếu sáng".
  //  Bộ đồ dùng chung 19-den-dem.js (cùng cách làm với tháp). 24 đèn lồng vàng: tám ở tám đầu đao (bốn của mái dưới, bốn của mái trên), bảy dọc hiên
  //  mặt chính (mỗi gian cột một đèn, nhìn ra hồ), ba dọc hiên sau, ba ở mỗi đầu hồi; đèn treo dưới mặt dưới của diềm mái ở đúng chỗ ấy.
  //  Hai vòng ánh đèn tính trong vật liệu của toà điện: vòng dưới (hình chữ nhật |x| 9,1, |z| 7,1, cao 4,0 — dưới diềm mái dưới, cách hàng cột 1,1 m)
  //  soi vách, cột, lan can, mặt nền và mặt dưới diềm; vòng trên (|x| 8,6, |z| 6,85, cao 6,35 — dưới diềm mái trên) soi dải đấu củng và phần trên của mái dưới.
  //  Số đo lấy từ file mô hình (tests-local/net-tools: do-mai.mjs, vien-mai.mjs, mat-cat.mjs, ban-do-cao.mjs), toạ độ CỤC BỘ như mọi số đo ở trên:
  //  đầu đao mái dưới (±9,9; 5,4; ±8,0), mặt dưới ở đó 4,5; đầu đao mái trên (±8,7; 7,85; ±7,0), mặt dưới 6,93; mặt dưới diềm dưới ở |z| 7 là 4,36…4,44.
  //  Đèn treo hiện cùng mô hình (bản dựng tạm có mái khác cỡ); quầng sáng đêm của đèn thì lúc nào cũng có.
  // =====================================================================
  const DD = typeof denDem === 'function' ? denDem(G) : null;
  const den = new THREE.Group(); den.name = 'qac:den'; den.visible = false;
  let nguonQAC = null;
  if (DD) {
    const SB = U.batch(), LBD = U.batch();
    const treoL = (x, z, y) => DD.treo(SB, LBD, wx(x, z), y + H, wz(x, z));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { treoL(sx * 9.72, sz * 7.82, 4.45); treoL(sx * 8.72, sz * 6.95, 6.85); } // đầu đao mái dưới, mái trên
    for (const [x, y] of [[0, 4.32], [2.29, 4.32], [-2.29, 4.32], [4.57, 4.34], [-4.57, 4.34], [6.86, 4.4], [-6.86, 4.4]]) treoL(x, 7.0, y); // hiên mặt chính (ra hồ): giữa các gian cột
    for (const [x, y] of [[0, 4.32], [4.57, 4.34], [-4.57, 4.34]]) treoL(x, -7.0, y);                                                    // hiên sau
    for (const sx of [-1, 1]) for (const [z, y] of [[0, 4.3], [4.8, 4.35], [-4.8, 4.35]]) treoL(sx * 9.0, z, y);                           // hai đầu hồi
    for (const [B, mat] of [[SB, G.mats.vc], [LBD, G.mats.lantern]]) { if (!B.list.length) continue; const m = B.mesh(mat, { cast: false, receive: false }); m.name = 'qac:den'; den.add(m); }
    const vong = (X, Z, y) => { const P = [[-X, -Z], [X, -Z], [X, Z], [-X, Z]]; return P.map((p, i) => { const q = P[(i + 1) % 4]; return [wx(p[0], p[1]), y, wz(p[0], p[1]), wx(q[0], q[1]), y, wz(q[0], q[1])]; }); };
    nguonQAC = DD.nguon('qac', vong(9.1, 7.1, 4.0 + H).concat(vong(8.6, 6.85, 6.35 + H)), { sang: 1.5, tat: 1.0, tran: 1.3, nen: 0.1 });
  }
  scene.add(den);

  // =====================================================================
  //  MÔ HÌNH: tải sau khi game chạy; lỗi thì giữ bản tạm
  // =====================================================================
  const CREDIT = {
    text: 'Toà điện là mô hình "Procedural asian architecture test 3" của ghostnoface trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (giảm số mặt, bỏ tấm trần, mở ba gian cửa, thu nhỏ ảnh bề mặt).',
    href: 'https://sketchfab.com/3d-models/procedural-asian-architecture-test-3-0384ffc832f44e979770b98a6d124f64',
    licence: 'https://creativecommons.org/licenses/by/4.0/',
  };
  const V = (W.quanAmCac = { site: SITE, state: 'idle', url: SITE.url, error: null, tris: 0, tries: 0, next: 2.5, credit: CREDIT, mesh: null, standIn, show: null });
  let Loader = null, Decoder = null, now = 0;
  const pickUrl = () => {
    const lowSaved = (() => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; })();
    return (G.isTouch || lowSaved || (G.quality && G.quality.low) || !!(navigator.connection && navigator.connection.saveData)) ? SITE.urlLo : SITE.url; // tiết kiệm dữ liệu: lấy bản nhẹ
  };
  function place(gltf) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const size = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
    // file đã ở đúng hệ toạ độ và đúng cỡ (18,9 × 22,9 m theo z × x): lệch cỡ quá 0,6 m nghĩa là file sai, thà giữ bản tạm còn hơn lệch với vật cản
    if (!(Math.abs(size.x - 2 * SX) < 0.6 && Math.abs(size.z - 2 * SZ) < 0.6 && size.y > 9 && size.y < 11.5)) throw new Error('mô hình sai cỡ: ' + [size.x, size.y, size.z].map((v) => v.toFixed(2)).join(' × '));
    const aniso = Math.min(8, G.renderer.capabilities.getMaxAnisotropy()), swap = new Map(); let tris = 0, maps = 0;
    const lam = (m) => { // vật liệu PBR của file → Lambert tô phẳng (file không có pháp tuyến), hai mặt; phần lưới mắt cáo dùng ảnh cắt theo alpha
      if (!m) return m;
      if (!swap.has(m)) {
        const cut = m.alphaTest > 0 || m.transparent;
        if (m.map) { m.map.anisotropy = aniso; m.map.needsUpdate = true; maps++; try { G.renderer.initTexture(m.map); } catch (e) { /* đẩy ảnh lên máy ngay lúc tải, như ba bộ nạp kia; lỗi thì để lần vẽ đầu tự làm */ } }
        const nm = new THREE.MeshLambertMaterial({ map: m.map || null, color: m.color ? m.color.clone() : 0xffffff, flatShading: true, side: THREE.DoubleSide, alphaTest: cut ? 0.5 : 0 });
        if (DD && nguonQAC) DD.gan(nm, nguonQAC); // ánh đèn đêm dưới hai tầng diềm (xem "ĐÈN ĐÊM" ở trên)
        swap.set(m, nm);
      }
      return swap.get(m);
    };
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      const old = o.material; o.material = Array.isArray(old) ? old.map(lam) : lam(old);
      o.castShadow = true; o.receiveShadow = true;
    });
    if (tris < 1000) throw new Error('mô hình quá ít mặt: ' + tris);
    if (!maps) throw new Error('mô hình không có ảnh bề mặt');
    for (const m of swap.keys()) m.dispose();
    const hold = new THREE.Group(); hold.name = 'qac:mo-hinh'; hold.position.set(OX, H, OZ); hold.rotation.y = YAW; hold.add(root); hold.updateMatrixWorld(true);
    scene.add(hold);
    V.mesh = hold; V.tris = Math.round(tris);
    V.show = (model) => { hold.visible = !!model; standIn.visible = !model; den.visible = !!model; if (Q) Q.creditHall = model ? CREDIT : null; try { G.renderer.shadowMap.needsUpdate = true; } catch (e) { /* bỏ qua */ } };
    V.show(true);
  }
  async function load() {
    V.state = 'loading'; V.tries++;
    try {
      if (!Loader || !Decoder) {
        try {
          const [L, M] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]);
          Loader = L.GLTFLoader; Decoder = M.MeshoptDecoder || M.default;
        } catch (e) { V.tries = 99; throw e; }
        if (!Loader || !Decoder || Decoder.supported === false) { V.tries = 99; throw new Error(Loader && Decoder ? 'trình duyệt không chạy được WebAssembly (MeshoptDecoder không dùng được)' : 'addon không có GLTFLoader / MeshoptDecoder'); }
      }
      V.url = (V.tries > 1 && V.url === SITE.url) ? SITE.urlLo : pickUrl(); // lần thử lại: bản nét hỏng thì lùi về bản nhẹ
      const loader = new Loader(); loader.setMeshoptDecoder(Decoder);
      const gltf = await loader.loadAsync(V.url);
      try { place(gltf); } catch (e) { V.tries = 99; throw e; }
      V.state = 'ready'; V.error = null;
    } catch (e) {
      V.error = (e && e.message) || String(e);
      if (V.tries < 2) { V.state = 'idle'; V.next = now + 45; }
      else { V.state = 'failed'; console.warn('[Quan Âm Các] không tải được mô hình toà điện — giữ bản dựng tạm: ' + V.error); }
    }
  }
  G.onUpdate((dt, t) => {
    now = t || 0;
    if (V.state !== 'idle' || now < V.next) return;
    const conn = navigator.connection;
    if (conn && conn.saveData) { const P = G.player; if (!P || !P.pos || Math.hypot(P.pos.x - OX, P.pos.z - OZ) > 30) return; } // tiết kiệm dữ liệu: chỉ tải khi tới gần cổng (chỗ vào game cách điện 31,6 m, giữa cổng tam quan 28 m)
    load();
  }, 57);

  return h;
}
