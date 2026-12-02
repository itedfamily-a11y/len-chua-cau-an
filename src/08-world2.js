// =====================================================================
//  KHU MỞ RỘNG — BỐ CỤC: phỏng theo nét kiến trúc chùa Bút Tháp và chùa Phật Tích
//  (cầu đá & ao Long Trì, bậc đá lên tầng nền, sân linh thú, Tích Thiện Am với
//  tháp Cửu phẩm, tháp Báo Nghiêm, vườn tháp, hai dãy hành lang; tượng Quan Âm nghìn tay đặt trong Quan Âm Các ở 17-dien-phu.js).
//  Phần này chỉ đặt toạ độ, độ cao, vật cản, đường đi; hình khối dựng ở 09-world2-geo.js
// =====================================================================
function buildWorld2(G) {
  const { util: U } = G;
  const PI = Math.PI, col = G.collide, W = G.world;

  // ---------- Toạ độ các hạng mục (mét; trục chính x = 0, đi sâu vào trong là z âm) ----------
  const L = (G.L2 = {
    zone: { x0: -36, x1: 36, z0: -118, z1: -27 },                      // nền đá phía sau (2026-11-26: x ±24 → ±36 = mặt trong tường bao mới x ±36,3; hành lang dời ra x ±33,1…36; z -27…-9 đã có mặt sân trước lát sẵn nên giữ nguyên, không dời); tường bao sau ở z = −118 (v3: −100; v4 nới thêm 18 m cho sân chính điện sâu 12 m và chính điện sâu 27 m)
    pond: { x0: -10, x1: 10, z0: -20, z1: -14, waterY: 0.05 },         // ao Long Trì (hình chữ nhật)
    bridge: { x0: -1.5, x1: 1.5, z0: -20.6, z1: -13.4, peak: 0.45 },   // cầu đá vồng qua ao
    terrace: { x0: -11, x1: 11, z0: -62, z1: -25, h: 1.2 },             // tầng nền trên (phần giữa, chỗ Tích Thiện Am)
    hallTerrace: { x0: -20.2, x1: 20.2, z0: -117.7, z1: -62, h: 1.2 }, // tầng nền rộng phía sau, đến sát mặt trong tường bao (z −117,7) (2026-11-26: hành lang dời ra x ±33,1 nên hai bên tầng nền là sân hở x ±(20,5…33,1); trước đó cách hàng cột hành lang 0,6 m); sân chính điện z −62…−74 (cao 1,2; v4 sâu 12 m), từ −75,8 (mép tầng 1) là ba tầng đá trắng của 18-chinh-dien.js
    stairsFront: { x0: -4, x1: 4, z0: -25, z1: -23 },                   // bậc đá trước: cao 0 ở z=-23 → 1.2 ở z=-25
    stairsWest: { x0: -13, x1: -11, z0: -43, z1: -37 },                 // bậc đá phía tây: cao 0 ở x=-13 → 1.2 ở x=-11 (từ 2026-11-26 dẫn xuống sân hở phía tây: tháp Báo Nghiêm đã dời vào vườn sau chùa)
    stairsFrontE: { x0: 15.2, x1: 18.8, z0: -62, z1: -59.6 },           // bậc góc đông ở mép trước tầng nền chính điện: cao 1.2 ở z=-62 → 0 ở z=-59.6 (xuống phía nam, vào dải đất sau vườn tháp)
    stairsFrontW: { x0: -18.8, x1: -15.2, z0: -62, z1: -59.6 },         // bậc góc tây, đối xứng
    animals: [                                                          // 10 linh thú, mỗi loài một cặp, quay vào lối giữa
      { kind: 'sutu', name: 'Sư tử', z: -29.0 }, { kind: 'voi', name: 'Voi', z: -32.2 }, { kind: 'tegiac', name: 'Tê giác', z: -35.4 },
      { kind: 'trau', name: 'Trâu', z: -38.6 }, { kind: 'ngua', name: 'Ngựa', z: -41.8 },
    ].flatMap((a) => [Object.assign({ x: -3.7, yaw: PI / 2, side: 'tay' }, a), Object.assign({ x: 3.7, yaw: -PI / 2, side: 'dong' }, a)]),
    // Tích Thiện Am + tháp Cửu phẩm liên hoa. 2026-12-02 chủ chùa: "Sửa tích thiện am thay bằng toà này" (mô hình "Chinese ancient building_H26", 09-tich-thien-am.js):
    // toà hai tầng mái tâm (0; −51), tường lõi x ±7,35, z −55,28 … −46,72 (cao 3,26 m), cửa đi ở gian giữa mặt trước + mặt sau (|x| < 1,31, cao 2,76 m), nền đá thấp 0,12 m
    // x ±9,18, z −56,84 … −45,16; bên trong: ván lót x ±7,14, z −55,05 … −47,12 tới trần vòng 6,4 m, giếng trần giữa tới 8,7 m; tượng Phật z −49,25, tháp z −52,25,
    // vạc hương ra sân trước nền (z −44,35). Trước đó: am 12 × 12 m (x ±6, z −57 … −45, tường cao 5,8 m, mặt trước để ngỏ bốn cột), tháp z −51,2, tượng −47,6, vạc −46,2
    am: { cx: 0, cz: -51, x0: -7.35, x1: 7.35, z0: -55.28, z1: -46.72, frontZ: -46.72, floorY: 1.32, wallTop: 4.58,
      nen: { x: 9.18, z0: -56.84, z1: -45.16, y: 1.2, h: 0.12 },                    // nền đá (mặt 1,32; heightAt do 09-tich-thien-am.js nâng)
      lot: { x: 7.14, z0: -55.05, z1: -47.12, top: 6.4 },                            // mặt trong ván lót + trần vòng
      gieng: { x: 6.5, z0: -53.95, z1: -48.05, top: 8.7 },                           // giếng trần giữa (lọt trong tầng trên của mô hình: x ±6,85, z −54,31 … −47,69; mái dưới luồn vào tới |z| 3,1 quanh tâm, đo bằng do-mai.mjs)
      cot: { x: [1.66, 5.02, 8.38], z: [-45.69, -56.31], ben: [-49.23, -52.77], r: 0.14 }, // cột hiên: sáu cột trước, sáu cột sau, hai cột mỗi bên (x ±8,38)
      door: { x: 1.31, h: 2.76 }, tower: { x: 0, z: -52.25, r: 1.7, h: 6.0, tiers: 9 }, tuongZ: -49.25, vac: { x: 0, z: -44.35 } },
    // tháp Báo Nghiêm: từ 2026-11-26 nằm trong vườn sau chùa (19-vuon-sau.js), trên dải cỏ phía tây, đối xứng qua trục chính với tháp Tổ của vườn tháp (28,6; −151,5); cửa vẫn quay về +z (phía hai cổng nách).
    // Trước đó ở (−16,2; −40) cạnh bậc phía tây của Tích Thiện Am (chỗ cũ nay là sân lát trống). Mọi toạ độ gắn với tháp cũ + (−12,4; −111,5): vật cản, nút, chỗ đứng, bia, đèn đá, vùng dấu ấn, điểm hoạt động đều tính theo BN
    baoNghiem: { x: -28.6, z: -151.5, baseR: 4.0, ringR: 4.75, banR: 6.2, floorY: 0.28, h: 20, tiers: 13 }, // 2026-11-26: bảo tháp gạch đỏ tám mặt dựng theo tỉ lệ mô hình bảo tháp chùa Phật Tích (2 tầng lớn + 11 tầng nhỏ, cao 20 m, đế ngoại tiếp 3,74; trước: tháp đá 8 mặt 5 tầng, h 15,4, ringR 3,8); tầng đáy = hành lang vòm quanh lõi điện Văn Thù, có lối đi nhiễu quanh (r 4,1…5,4)
    // vườn tháp: từ 2026-11-26 nằm trong vườn sau chùa (19-vuon-sau.js), trên dải cỏ phía đông giữa lối vòng quanh hồ (x ≤ 22,5) và tường đông (x 36);
    // trước đó ở dải sân giữa tầng nền Tích Thiện Am và hành lang đông (x 11,3…20,6; z −61…−26). Mọi toạ độ cũ + (11,8; −108,5); pad = nền lát đá dưới khu tháp
    vuonThap: { x0: 23.1, x1: 32.4, z0: -169.5, z1: -134.5, pad: { x0: 23.9, x1: 33.6, z0: -169.8, z1: -135.2 },
      stupas: [ // x, z, nửa bề rộng chân, chiều cao
        { x: 28.6, z: -151.5, r: 1.5, h: 6.6, main: true },
        { x: 26.4, z: -140.1, r: 0.9, h: 3.6 }, { x: 30.4, z: -141.1, r: 1.0, h: 4.2 }, { x: 26.5, z: -145.5, r: 0.8, h: 3.2 },
        { x: 30.4, z: -146.5, r: 0.9, h: 3.8 }, { x: 30.4, z: -156.7, r: 0.9, h: 4.0 }, { x: 26.6, z: -157.9, r: 0.8, h: 3.4 },
        { x: 26.8, z: -163.5, r: 1.0, h: 4.4 }, { x: 30.4, z: -163.1, r: 0.85, h: 3.6 },
      ],
      bench: { x: 25.5, z: -151.5, yaw: PI / 2, y: 0.42 } },             // ghế đá nhìn về tháp Tổ (dùng cho hoạt động thở)
    corridors: { inner: 33.1, outer: 36.0, z0: -65, z1: -13, cols: Array.from({ length: 17 }, (_, k) => -13.6 - k * 3.2), // 17 cột: z −13,6 … −64,8; 2026-11-26: hai dãy dời ra ngoài +12,3 m cùng tường bao (cột trong 20,8 → 33,1, tường ngoài 23,7 → 36,0)
      // 2026-12-02 chủ chùa: "…Quan Âm Các chuyển sang bên phải Đại Hùng Bảo Điện. Thu ngắn lối đi 2 bên đi" — hai dãy bỏ 15 gian đầu bắc (trước: z0 −113, 32 cột tới −112,8):
      // nay chỉ chạy dọc sân giữa, dừng ngang mép trước sân chính điện (z −65), để tường hông ngang chính điện trống cho hai cổng vườn mới (tâm z −79: vườn Dược Sư bên tây, vườn Quan Âm bên đông)
      z1E: -22.6 }, // 2026-11-28 chủ chùa: "thu gọn mái hiên đỏ lại sang bên trái" — dãy ĐÔNG bỏ ba gian đầu nam (cột z −13,6 / −16,8 / −20,0): cột đầu z −23,2, mái tới z −22,1, chừa khoảng sân trước cổng Tàng Kinh Các mới (z −3,4). Dãy tây giữ z1 −13. Cột của từng dãy: corridorCols(sx)
    pondBenches: [{ x: -6.5, z: -22.6, yaw: 0, y: 0.42 }, { x: 6.5, z: -22.6, yaw: 0, y: 0.42 }],
  });
  // mép nam và hàng cột của từng dãy hành lang (sx −1 tây, +1 đông; 2026-11-28 dãy đông ngắn hơn, xem corridors.z1E)
  L.corridorZ1 = (sx) => (sx > 0 && L.corridors.z1E != null ? L.corridors.z1E : L.corridors.z1);
  L.corridorCols = (sx) => L.corridors.cols.filter((z) => z <= L.corridorZ1(sx) - 0.55);
  // 2026-12-02: vườn sau chùa nới ngang (VUON_NGANG, 00-core.js): vườn tháp (đông) và bảo tháp – điện Văn Thù (tây) dời ra xa trục VB = 14 m, nằm giữa lối vòng quanh hồ (nay x ±29) và tường bên vườn (x ±54,3).
  // Số trong bảng trên vẫn là chỗ cũ; vật cản, nút, chỗ đứng, máy quay ở đây và 09 / 12 / 17 / 26 / 50 đọc L.vuonThap / L.baoNghiem sau khi dời; vài số cứng của vườn tháp cộng VB tại chỗ
  const VB = typeof VUON_NGANG === 'object' && VUON_NGANG ? VUON_NGANG.ben : 0;
  if (VB) { const T = L.vuonThap; T.x0 += VB; T.x1 += VB; T.pad.x0 += VB; T.pad.x1 += VB; for (const s of T.stupas) s.x += VB; T.bench.x += VB; L.baoNghiem.x -= VB; }

  // ---------- Độ cao mặt đất: cầu vồng, bậc đá, tầng nền ----------
  const baseHeight = G.heightAt;
  G.heightAt = (x, z) => {
    const B = L.bridge, T = L.terrace, HT = L.hallTerrace, SE = L.stairsFrontE, SW = L.stairsFrontW;
    if (x > B.x0 && x < B.x1 && z < B.z1 && z > B.z0) return B.peak * Math.sin((PI * (B.z1 - z)) / (B.z1 - B.z0));
    if (x > -4 && x < 4 && z <= -23 && z > -25) return ((-23 - z) / 2) * T.h;
    if (z > -43 && z < -37 && x >= -13 && x < -11) return ((x + 13) / 2) * T.h;
    if (z > SE.z0 && z < SE.z1 && ((x > SE.x0 && x < SE.x1) || (x > SW.x0 && x < SW.x1))) return ((SE.z1 - z) / (SE.z1 - SE.z0)) * T.h; // hai bậc góc xuống từ mép trước tầng nền chính điện
    if (x >= T.x0 && x <= T.x1 && z <= T.z1 && z >= T.z0) return T.h;
    if (x >= HT.x0 && x <= HT.x1 && z <= HT.z1 && z >= HT.z0) return HT.h;
    return baseHeight(x, z);
  };
  G.roofZones.push([-L.am.lot.x, L.am.lot.x, L.am.lot.z0, L.am.lot.z1]); // trong Tích Thiện Am (2026-12-02: theo ván lót của toà mới; trước đó [−5,7; 5,7; −56,6; −45,4])

  // ---------- Vật cản (khớp với hình khối ở 09-world2-geo.js) ----------
  G.collide.bounds.z0 = Math.min(G.collide.bounds.z0, -189 - VUON_DAI); // v5: tường sau vườn z −188,2 (v4: −119, tường bao sau −118): giới hạn đi bộ phải sâu hơn −113 (hành lang, hậu điện) và tới hết vườn. 00-core đặt −189; dòng này chỉ để khu mở rộng không phụ thuộc vào con số đó
  const P = L.pond;
  col.box(P.x0 - 0.4, P.z0 - 0.4, -1.45, P.z1 + 0.4, 'pond2'); col.box(1.45, P.z0 - 0.4, P.x1 + 0.4, P.z1 + 0.4, 'pond2');
  // mép tầng nền (tường kè đá + lan can), chừa bậc trước và bậc tây
  col.box(-11.3, -25.3, -4.0, -24.7, 'terrace'); col.box(4.0, -25.3, 11.3, -24.7, 'terrace');
  col.box(-4.3, -25.3, -4.0, -23.0, 'terrace'); col.box(4.0, -25.3, 4.3, -23.0, 'terrace');
  col.box(10.7, -62.3, 11.3, -24.7, 'terrace');
  col.box(-11.3, -62.3, -10.7, -43.0, 'terrace'); col.box(-11.3, -37.0, -10.7, -24.7, 'terrace');
  col.box(-13.0, -43.3, -11.0, -43.0, 'terrace'); col.box(-13.0, -37.0, -11.0, -36.7, 'terrace');
  // tầng nền chính điện nới ra ±20.2 sau z=-62: tường chắn trước chừa hai bậc góc (x ±15.2…18.8), tường hai bên (từ 2026-11-26 nhìn ra sân bên x ±(20,5…33,1); hành lang đã dời ra x ±33,1) chạy đến mặt trong tường bao; phía sau không có tường kè
  col.box(10.7, -62.3, 15.2, -61.7, 'terrace'); col.box(-15.2, -62.3, -10.7, -61.7, 'terrace');
  col.box(18.8, -62.3, 20.5, -61.7, 'terrace'); col.box(-20.5, -62.3, -18.8, -61.7, 'terrace');
  col.box(19.9, -75.8, 20.5, -62.3, 'terrace'); col.box(-20.5, -75.8, -19.9, -62.3, 'terrace'); // tường hai bên của sân chính điện, tới mặt trước tầng 1 (2026-12-02: trước chạy tới −117,7; nay sau z −75,8 là ba tầng đá nới ra ±NEN_CD.hx[0], vật cản của chúng ở 18-chinh-dien.js — hộp cũ sẽ nằm giữa lối đi hiên quanh điện)
  // má hai bậc góc (mép x = ±15.2 và ±18.8, dọc theo bậc)
  for (const sx of [-1, 1]) for (const ex of [15.2, 18.8]) col.box(sx * ex - 0.1, -62.3, sx * ex + 0.1, -59.3, 'terrace');
  // linh thú (thân dài theo trục x vì quay vào lối giữa)
  for (const a of L.animals) col.box(a.x - 0.95, a.z - 0.65, a.x + 0.95, a.z + 0.65, 'linhthu');
  // Tích Thiện Am (2026-12-02, toà mô hình): tường trước / sau chừa cửa gian giữa, hai tường bên (từ mặt ngoài mô hình tới mặt trong ván lót), 16 cột hiên, tháp Cửu phẩm
  const A = L.am, LT = A.lot, DX = A.door.x;
  for (const [za, zb] of [[LT.z1, A.z1], [A.z0, LT.z0]]) { col.box(A.x0, za, -DX, zb, 'am'); col.box(DX, za, A.x1, zb, 'am'); }
  col.box(A.x0, A.z0, -LT.x, A.z1, 'am'); col.box(LT.x, A.z0, A.x1, A.z1, 'am');
  for (const s of [-1, 1]) {
    for (const x of A.cot.x) for (const z of A.cot.z) col.circle(s * x, z, A.cot.r + 0.1, 'col');
    for (const z of A.cot.ben) col.circle(s * A.cot.x[2], z, A.cot.r + 0.1, 'col');
  }
  col.circle(A.tower.x, A.tower.z, A.tower.r + 0.15, 'cuupham');
  {
    const V3 = G.THREE.Vector3, bl = (x0, y0, z0, x1, y1, z1) => G.cam.blockers.push(new G.THREE.Box3(new V3(x0, y0, z0), new V3(x1, y1, z1)));
    const yA = A.floorY, yB = LT.top;
    for (const [za, zb] of [[LT.z1, A.z1], [A.z0, LT.z0]]) { bl(A.x0, yA, za, -DX, yB, zb); bl(DX, yA, za, A.x1, yB, zb); bl(-DX, yA + A.door.h, za, DX, yB, zb); } // phần tường trên hai cửa
    bl(A.x0, yA, A.z0, -LT.x, yB, A.z1); bl(LT.x, yA, A.z0, A.x1, yB, A.z1);
  }
  // tháp Báo Nghiêm: tường tầng trệt (phòng rộng 3 m, cửa 1,3 m ở mặt nam), bệ tháp chặn bằng chuỗi cột tròn; lòng tháp và lối lên cửa để trống; lối nhiễu tháp r 3.1–4.4 để trống
  const BN = L.baoNghiem;
  {
    const a0 = 1.5, a1 = 1.74, g = 0.65;
    col.box(BN.x - a1, BN.z - a1, BN.x + a1, BN.z - a0, 'baonghiem'); col.box(BN.x - a1, BN.z - a0, BN.x - a0, BN.z + a0, 'baonghiem'); col.box(BN.x + a0, BN.z - a0, BN.x + a1, BN.z + a0, 'baonghiem');
    col.box(BN.x - a1, BN.z + a0, BN.x - g, BN.z + a1, 'baonghiem'); col.box(BN.x + g, BN.z + a0, BN.x + a1, BN.z + a1, 'baonghiem');
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) col.circle(BN.x + sx * 1.2, BN.z + sz * 1.2, 0.55, 'baonghiem'); // bốn mặt chéo của phòng
    // 2026-11-26: tầng đáy là hành lang vòm mở tám mặt: chỉ chặn tám trụ góc (tâm r 3,52, bán kính 0,72: khe giữa hai trụ 1,25 m, giữa trụ và lõi 0,9 m), đi được quanh lõi; bỏ chuỗi cột chặn bệ cũ
    for (let k = 0; k < 8; k++) { const a = PI / 8 + (k * PI) / 4; col.circle(BN.x + Math.sin(a) * 3.52, BN.z + Math.cos(a) * 3.52, 0.72, 'baonghiem'); }
    for (const sx of [-1, 1]) col.circle(BN.x + sx * 1.2, BN.z + 3.82, 0.32, 'baonghiem'); // hai chậu cây hai bên vòm trước
  }
  // vườn tháp + ghế đá
  for (const s of L.vuonThap.stupas) col.circle(s.x, s.z, s.r + 0.15, 'stupa');
  const benchCols = (b) => { for (const s of [-0.75, 0.75]) col.circle(b.x + Math.cos(b.yaw) * s, b.z - Math.sin(b.yaw) * s, 0.22, 'bench'); };
  benchCols(L.vuonThap.bench); L.pondBenches.forEach(benchCols);
  // hành lang: hàng cột phía trong (tường ngoài chính là tường bao)
  for (const sx of [-1, 1]) for (const z of L.corridorCols(sx)) col.circle(sx * L.corridors.inner, z, 0.26, 'col');

  // ---------- Điểm mốc dẫn đường ----------
  const N = (x, z, id) => G.nav.add(x, z, id);
  N(0, -11.6, 'backCourt'); N(-11.8, -11.6); N(11.8, -11.6); N(-18.5, -11.6); N(18.5, -11.6);
  for (const sx of [-1, 1]) for (const z of [-15, -24, -33, -42, -51, -59.5, -68.5, -77.5, -86.5, -95, -104, -112.5]) N(sx * 34.5, z); // 2026-11-26: hành lang dời ra x ±34,5 (+12,3). v4: hành lang dài thêm 18 m → thêm nút z −104, −112,5
  for (const sx of [-1, 1]) for (const z of [-20, -35, -50, -70, -90, -110]) N(sx * (z < -75 ? 29.3 : 27), z); // 2026-11-26: sân bên mới x ±(20,5…33,1), cách nhau 15–20 m; nối hành lang ↔ sân giữa ↔ hai cổng nách của vườn sau chùa. 2026-12-02: cạnh ba tầng đá (đã nới ra ±25,4) sân bên còn x ±(25,65…33,1): nút dời ra ±29,3; cổng ở (±28,4; −116,5)
  N(-12.2, -17); N(12.2, -17); N(-12.2, -22.6); N(12.2, -22.6); N(-6.5, -21.2); N(6.5, -21.2);
  N(0, -12.8, 'bridgeS'); N(0, -21.4, 'bridgeN'); N(0, -22.6, 'stairsBottom'); N(0, -26.2, 'stairsTop');
  N(0, -32); N(0, -38); N(0, -43.2, 'amFront');
  // Tích Thiện Am (2026-12-02, toà mô hình): vòng qua vạc hương (0; −44,35) lên hiên, vào cửa trước, đi hai bên tượng + tháp, ra cửa sau
  N(-1.25, -44.6); N(1.25, -44.6); N(0, -46.15); N(0, -47.55); N(-3.0, -47.6); N(3.0, -47.6); N(-3.6, -50.5); N(3.6, -50.5);
  N(-3.4, -54.3); N(3.4, -54.3); N(0, -54.575); N(0, -55.85); N(0, -57.6, 'amBack'); // −54,575: giữa mép va chạm tháp (−54,1) và mặt trong tường sau (−55,05), đủ 0,45 m mỗi bên cho nav.build()
  N(-7.5, -28.5); N(7.5, -28.5); N(-7.5, -37); N(7.5, -37); N(-9.6, -40, 'westStairTop');
  N(9.9, -44.4, 'terraceE'); N(-9.9, -44.4); N(-9.9, -51.0); N(9.9, -51.0); N(-8.5, -59.6); N(0, -59.6); N(8.5, -59.6); // hai dải sân hẹp ngoài nền toà (x ±9,18 … ±10,7)
  N(-12.7, -40, 'westStairBottom'); // chân bậc phía tây: từ 2026-11-26 mở ra sân trống (tháp Báo Nghiêm đã dời vào vườn sau chùa)
  // tháp Báo Nghiêm (trong vườn sau chùa): tám nút trên lối nhiễu (r 3,8; hai nút kề nhau nhìn thấy nhau vì bệ tháp chỉ chắn tới r 2,9) + hai nút nối ra lối vòng quanh hồ (nút (−21; −145 / −150 / −155) của 19-vuon-sau.js)
  for (let k = 0; k < 16; k++) N(BN.x + Math.sin((k * PI) / 8) * BN.ringR, BN.z + Math.cos((k * PI) / 8) * BN.ringR, k === 0 ? 'ringS' : k === 4 ? 'ringE' : undefined); // 2026-11-26: 16 nút ở r 4,75 (đế tháp rộng ra; dây cung giữa hai nút kề cách tâm 4,66 > mép trụ 4,24 + 0,3)
  N(BN.x + 2.0, BN.z + 6.0); N(BN.x + 2.0, BN.z - 6.0);
  N(-16, -52); N(-16, -59.5); N(-14.5, -27);
  N(12.4, -28); N(12.4, -40); N(12.6, -45.4); N(12.4, -52); N(12.4, -60);
  N(16.8, -34.8); N(16.8, -51.6); N(17.0, -59.8); // dải sân cạnh tầng nền Tích Thiện Am (chỗ vườn tháp cũ, trống từ 2026-11-26)
  for (const [x, z] of [[28.6, -143.3], [28.6, -160.1], [28.8, -168.3], [24.2, -136.5], [24.2, -148.5], [24.4, -153.9], [24.2, -160.5], [24.2, -168.5]]) N(x + VB, z); // (2026-12-02: + VB) // vườn tháp trong vườn sau chùa: giữa hai hàng tháp + lối phía tây hàng tháp
  // sân chính điện (y 1.2, z −62…−74 (v4: sâu 12 m, tầng 1 bắt đầu từ −75,8); sau Tích Thiện Am và trước ba tầng đá trắng của 18-chinh-dien.js, nó tự thêm nút trên trục bậc thềm và trong điện):
  // chân + đỉnh hai bậc góc, rồi hai hàng nút (z −63,6…−64,6 và −68,5…−69,5) nối trục với hai cánh sân. Không còn lối đi hai bên / sau điện — các nút walk*/hallBack cũ đã bỏ.
  for (const [sx, s] of [[1, 'E'], [-1, 'W']]) {
    N(sx * 17, -59.0, 'stairFoot' + s); N(sx * 17, -62.8, 'stairTop' + s);
    N(sx * 7.6, -63.8); N(sx * 14, -64.6);
    N(sx * 7.6, -69); N(sx * 14, -69.5); // v4: hàng nút thứ hai giữa sân (sân sâu 12 m)
  }
  N(0, -63.6); N(0, -68.5); // (v4: 18 thêm (0, −73,2 'hallStairFoot') ở chân bậc) (0, −61.2 'hallCourt' + (±7.6, −61.2) do 05-world.js; (0, −59.6), (±8.5, −59.6) ở trên)

  // ---------- Chỗ đứng / ngồi cho khách hành hương AI ----------
  const look = (x, z, lx, lz) => ({ x, z, yaw: U.yawTo(x, z, lx, lz) });
  const S = G.spots;
  S.wander.push(...[[0, -11.6], [-12, -12], [12, -12], [-12.5, -26.5], [12.5, -26.5], [0, -30], [-7.5, -33], [7.5, -33], [BN.x, BN.z - 8],
    [12.4, -46], [-34.5, -27], [34.5, -37], [0, -59.6], [-8.5, -59.6], [-16, -56]].map(([x, z]) => ({ x, z })));
  S.hallFront.push(look(-1.9, -47.7, 0, A.tuongZ), look(1.9, -47.7, 0, A.tuongZ), look(-3.2, -48.3, 0, A.tuongZ), look(3.2, -48.3, 0, A.tuongZ), // bốn chỗ trong am nhìn lên tượng Phật (2026-12-02: theo toà mới)
    look(BN.x, BN.z + 6.3, BN.x, BN.z), look(BN.x - 4.7, BN.z + 4.3, BN.x, BN.z), { x: 28.6 + VB, z: -148.9, yaw: PI }, look(26.8 + VB, -153.7, 28.6 + VB, -151.5)); // hai chỗ cuối: vái tháp Tổ trong vườn tháp (vườn sau chùa)
  S.photo.push(
    { ...look(0, -12.4, 0, -42), subject: { x: 0, z: -42 } }, { ...look(6.4, -26.6, 3.7, -32), subject: { x: 3.7, z: -32 } },
    { ...look(-34.5, -17.5, -34.5, -42), subject: { x: -34.5, z: -42 } }); // 2026-11-26: hành lang dời ra x ±34,5
  S.bench.push(...L.pondBenches.map((b) => ({ x: b.x + Math.sin(b.yaw) * 0.05, z: b.z + Math.cos(b.yaw) * 0.05, yaw: b.yaw, y: b.y })));

  // ---------- Tay nắm cho hoạt động & điểm "dấu ấn hành hương" ----------
  W.ext = {
    cuuPham: { tower: null, center: { x: A.tower.x, z: A.tower.z }, poi: { x: A.tower.x + 3.7, z: A.tower.z, r: 2.2 }, stand: { x: A.tower.x + 3.05, z: A.tower.z, yaw: -PI / 2 }, // đứng phía đông, tượng Phật chắn phía nam
      cam: { pos: [5.6, 3.7, -47.6], look: [1.0, 3.8, A.tower.z] }, camP: { pos: [6.5, 3.2, -51.6], look: [0.7, 3.8, A.tower.z] } }, // 2026-12-02: máy quay trong toà mới (ván lót x ±7,14, z ≤ −47,12; trước: (4,3; 3,4; −44,4), camP (5,4; 2,9; −50,6) dưới ván gác lửng cũ); camP: màn hình dọc, nhìn qua vai người đẩy; 50-activities-c.js chia trước hệ số lùi máy
    baoNghiem: { center: { x: BN.x, z: BN.z }, ringR: BN.ringR, ringIn: 4.1, ringOut: 5.4, poi: { x: BN.x, z: BN.z - BN.ringR, r: 2.4 } }, // 2026-11-26: vành nhiễu nới ra 4,1…5,4 theo đế tháp mới; poi ở phía bắc, giữa lối (trước: 3,1…4,4, poi BN.z − 4,2)
    quanAm: { statue: null }, // tượng nghìn tay do 09 dựng; 17-quan-am-cac.js (gọi từ 17-dien-phu.js) đặt vào Quan Âm Các mới và điền poi / stand / cam
    vuonThap: { poi: { x: 25.0 + VB, z: -148.9, r: 2.4 }, stand: { x: 24.4 + VB, z: -151.5, yaw: PI / 2 }, seat: L.vuonThap.bench, cam: { pos: [22.2 + VB, 2.6, -147.1], look: [28.6 + VB, 2.6, -152.0] } }, // 2026-12-02: + VB (vườn nới ngang) // trong vườn sau chùa từ 2026-11-26
    linhThu: { poi: { x: 0, z: -27.2, r: 2.4 }, animals: L.animals },
    sites: [
      { id: 'cau-da', name: 'Cầu đá & ao Long Trì', rects: [[-11, 11, -21.5, -12.5]] },
      { id: 'linh-thu', name: 'Sân linh thú', rects: [[-6, 6, -43, -26]] },
      { id: 'tich-thien-am', name: 'Tích Thiện Am', rects: [[-A.nen.x, A.nen.x, A.nen.z0, A.vac.z + 0.6]] }, // 2026-12-02: nền toà mới + vạc hương (trước: [−5,7; 5,7; −56,6; −44])
      { id: 'quan-am', name: 'Quan Âm Các', rects: [[17.25, 32.45, 7.92, 27.18]] }, // nền toà điện (17-quan-am-cac.js ghi đè bằng SITE.platform). 2026-11-28: dời vào góc đông nam sân trước, tâm (24,85; 17,55), mặt chính quay tây, nền 15,2 × 19,26 m. Trước đó [13.62, 32.88, -8.55, 6.65] (27/11) và [11.4, 21.5, -1, 7.2]
      { id: 'bao-nghiem', name: 'Bảo tháp', rects: [[BN.x - 6, BN.x + 6, BN.z - 6, BN.z + 6]] }, // trong vườn sau chùa từ 2026-11-26 (rect cũ [−20,4…−11,5; −45…−35] theo BN)
      { id: 'vuon-thap', name: 'Vườn tháp', rects: [[23.3, 32.3, -169.5, -135.5]] }, // trong vườn sau chùa từ 2026-11-26
      { id: 'hanh-lang', name: 'Hành lang', rects: [[-35.9, -32.9, L.corridors.z0, -13], [32.9, 35.9, L.corridors.z0, L.corridorZ1(1)]] }, // 2026-11-26: hành lang dời ra x ±(32,9…35,9); 2026-11-28: dãy đông tới z −22,6; 2026-12-02: hai dãy dừng ở z −65 (trước −113)
    ],
  };
  W.places.push({ label: 'Cầu đá – ao Long Trì', desc: 'Cầu đá vồng qua ao sen sau sân chùa', icon: 'lotus', x: 0, z: -12.2 },
    { label: 'Hành lang dài', desc: 'Hai dãy hành lang có mái chạy dọc hai bên chùa', icon: 'hall', x: -34.5, z: -22 }); // 2026-11-26: hành lang dời ra x ±34,5
  W.fireflyAreas.push({ x: 0, z: -17, r: 9 }, { x: 27.8, z: -152.5, r: 6 }); // vùng thứ hai: vườn tháp (vườn sau chùa)
}
