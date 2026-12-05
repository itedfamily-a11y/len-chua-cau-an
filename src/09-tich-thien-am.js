// =====================================================================
//  TÍCH THIỆN AM DỰNG TỪ MÔ HÌNH 3D (2026-12-02)
//  Chủ chùa gửi "chinese_ancient_building_h26.glb" (Sketchfab "Chinese ancient building_H26" của LsWaterPipe, giấy phép CC BY 4.0) với lời:
//  "Sửa tích thiện am thay bằng toà này".
//  Mô hình là toà hai tầng mái, tường gỗ cửa bức bàn, hàng cột hiên bốn phía, bên trong để trống tới mái. File đã ở hệ của game
//  (tests-local/tich-thien-tools/convert.mjs: x × 2,1, z × 2,3, trên nền × 2,4, nền đá ép còn 0,12 m, mở gian giữa mặt trước + mặt sau làm cửa đi):
//  gốc ở tâm toà trên mặt tầng nền, +z = mặt trước; game đặt gốc ở (0; 1,2; −51). Bố cục (tường, cột, cửa, tượng, tháp, vạc) ở G.L2.am (08-world2.js).
//  Ở đây (gọi từ 09-world2-geo.js, mục 5):
//    - mặt nền đá cao 0,12 m: G.heightAt trả 1,32 trên nền (x ±9,18, z −56,84 … −45,16);
//    - BÊN TRONG (luôn hiện, che mặt trong hai mặt của mô hình): ván lót tường tới trần vòng 6,4 m, chân tường đá, nẹp gỗ, khung hai cửa, hai mảng phông đỏ
//      viền vàng hai bên cửa sau, trần vòng gỗ sẫm, giếng trần giữa (vách son, nắp ô cờ viền vàng, cao 8,7 m — tháp Cửu phẩm cao 7,36 m lọt vào giếng);
//      số đo mái để trần không lòi ra ngoài: tests-local/tich-thien-tools/do-mai.mjs;
//    - đèn lồng: bốn đèn dưới hiên trước, hai đèn treo trong giếng trần (19-den-dem.js); ánh đèn đêm hắt lên mặt tiền của mô hình;
//      2026-12-05 thêm đèn bốn mặt, hai tầng mái, tám đầu đao và bốn cột đèn trên sân (xem "ĐÈN ĐÊM THÊM");
//    - biển "TÍCH THIỆN AM" trên vách tầng trên mặt trước;
//    - BẢN DỰNG TẠM (nền đá, 16 cột hiên, hai tầng mái addRoof, thân tầng trên) — hiện khi chưa có / không tải được mô hình;
//    - bộ nạp (tải sau khi game chạy vài giây; bản nhẹ cho máy cảm ứng / máy yếu / tiết kiệm dữ liệu), ghi công trong bảng Cài đặt.
//  Trạng thái: G.world.tichThienAm = { state: 'idle' | 'loading' | 'ready' | 'failed', url, error, tris, tries, next, credit, mesh, show(bool) }.
// =====================================================================
function buildTichThienAm(G, A) {
  const { THREE, util: U, scene } = G;
  const W = G.world, B = G.build;
  if (!W || !B || !A || !A.nen || !A.lot || !A.gieng) return;
  const { C, cyl, boxMM, addRoof, addSign, hangLanternInto } = B;
  const NE = A.nen, LT = A.lot, GI = A.gieng, DX = A.door.x, y0 = A.floorY, yC = LT.top, yG = GI.top, yD = y0 + A.door.h;
  const OX = A.cx, OY = NE.y, OZ = A.cz;   // gốc của file: (0; 1,2; −51)
  const URL = 'assets/mo-hinh/tich-thien-am.glb', URL_LO = 'assets/mo-hinh/tich-thien-am-nhe.glb';
  const SIZE = [21.92, 13.99, 16.9];      // hộp bao của file (x, y, z) để kiểm file đúng

  // ---------- mặt nền đá: người đi trên mặt nền (1,32) ----------
  const h0 = G.heightAt;
  G.heightAt = (x, z) => (x > OX - NE.x && x < OX + NE.x && z > NE.z0 && z < NE.z1 ? y0 : h0(x, z));

  // =====================================================================
  //  BÊN TRONG (luôn hiện)
  // =====================================================================
  const SI = U.batch(), LB = U.batch();
  const VOI = C.ochre, GO = C.woodD, DA = C.stoneD, SON = 0x5e1a12, VANG = C.gold;
  const XN = LT.x + 0.1, ZT = LT.z1 + 0.2, ZS = LT.z0 - 0.1; // mặt ngoài ván lót (vẫn nằm trong lớp tường trong cùng của mô hình: x 7,29; z −46,86 / −55,21)
  // ván lót: [x0, z0, x1, z1, y dưới, y trên]
  const VAN = [
    [-XN, LT.z1, -DX, ZT, y0, yC], [DX, LT.z1, XN, ZT, y0, yC], [-DX, LT.z1, DX, ZT, yD, yC],   // tường trước, chừa cửa
    [-XN, ZS, -DX, LT.z0, y0, yC], [DX, ZS, XN, LT.z0, y0, yC], [-DX, ZS, DX, LT.z0, yD, yC],   // tường sau, chừa cửa
    [-XN, ZS, -LT.x, ZT, y0, yC], [LT.x, ZS, XN, ZT, y0, yC],                                     // hai tường bên
  ];
  for (const [x0, z0, x1, z1, ya, yb] of VAN) {
    boxMM(SI, x0, ya, z0, x1, yb, z1, VOI);
    const e = 0.03, cuaDuoi = ya > y0; // mảng trên cửa: không chân tường
    if (!cuaDuoi) boxMM(SI, x0 - e, y0, z0 - e, x1 + e, y0 + 0.32, z1 + e, DA);                               // chân tường đá
    if (!cuaDuoi) boxMM(SI, x0 - e, y0 + 1.02, z0 - e, x1 + e, y0 + 1.08, z1 + e, GO);                        // nẹp gỗ ngang
    boxMM(SI, x0 - e, yC - 0.42, z0 - e, x1 + e, yC, z1 + e, GO);                                            // diềm gỗ sát trần
    boxMM(SI, x0 - e, yC - 0.48, z0 - e, x1 + e, yC - 0.42, z1 + e, VANG);
  }
  // khung hai cửa: má cửa + mày cửa gỗ sẫm, phủ khe giữa ván lót và tường mô hình
  for (const [za, zb] of [[LT.z1 - 0.04, A.z1 + 0.03], [A.z0 - 0.03, LT.z0 + 0.04]]) {
    for (const s of [-1, 1]) boxMM(SI, Math.min(s * DX, s * (DX + 0.16)), y0, za, Math.max(s * DX, s * (DX + 0.16)), yD + 0.16, zb, GO);
    boxMM(SI, -DX - 0.16, yD, za, DX + 0.16, yD + 0.16, zb, GO);
    boxMM(SI, -DX, y0, za, DX, y0 + 0.04, zb, DA);                                                              // ngưỡng đá
  }
  // phông đỏ viền vàng hai bên cửa sau (như am cũ)
  for (const s of [-1, 1]) {
    const xa = s * (DX + 0.45), xb = s * (LT.x - 0.5), x0 = Math.min(xa, xb), x1 = Math.max(xa, xb), ya = y0 + 0.5, yb = y0 + 4.1, z = LT.z0;
    boxMM(SI, x0, ya, z, x1, yb, z + 0.03, SON);
    boxMM(SI, x0, yb - 0.08, z, x1, yb, z + 0.05, VANG); boxMM(SI, x0, ya, z, x1, ya + 0.08, z + 0.05, VANG);
    boxMM(SI, x0, ya, z, x0 + 0.07, yb, z + 0.05, VANG); boxMM(SI, x1 - 0.07, ya, z, x1, yb, z + 0.05, VANG);
  }
  // trần vòng (gỗ sẫm) quanh giếng trần
  const TD = 0.12;
  for (const [x0, z0, x1, z1] of [[-LT.x, GI.z1, LT.x, LT.z1], [-LT.x, LT.z0, LT.x, GI.z0], [-LT.x, GI.z0, -GI.x, GI.z1], [GI.x, GI.z0, LT.x, GI.z1]]) boxMM(SI, x0, yC, z0, x1, yC + TD, z1, GO);
  for (const z of [LT.z1 - 0.4, LT.z0 + 0.4]) boxMM(SI, -LT.x, yC - 0.2, z - 0.1, LT.x, yC, z + 0.1, 0x3f2516); // hai xà ngang dưới trần vòng
  // giếng trần: vách son viền vàng, nắp ô cờ
  const GW = 0.08;
  for (const [x0, z0, x1, z1] of [[-GI.x - GW, GI.z1, GI.x + GW, GI.z1 + GW], [-GI.x - GW, GI.z0 - GW, GI.x + GW, GI.z0], [-GI.x - GW, GI.z0, -GI.x, GI.z1], [GI.x, GI.z0, GI.x + GW, GI.z1]]) {
    boxMM(SI, x0, yC, z0, x1, yG, z1, SON);
    boxMM(SI, x0 - 0.02, yC - 0.06, z0 - 0.02, x1 + 0.02, yC + 0.04, z1 + 0.02, VANG);
    boxMM(SI, x0 - 0.02, yC + 1.05, z0 - 0.02, x1 + 0.02, yC + 1.11, z1 + 0.02, VANG);
  }
  boxMM(SI, -GI.x - GW, yG, GI.z0 - GW, GI.x + GW, yG + TD, GI.z1 + GW, 0x4a1810);
  for (let k = 1; k < 6; k++) { const x = -GI.x + (k * 2 * GI.x) / 6; boxMM(SI, x - 0.04, yG - 0.05, GI.z0, x + 0.04, yG, GI.z1, VANG); }
  for (let k = 1; k < 4; k++) { const z = GI.z0 + (k * (GI.z1 - GI.z0)) / 4; boxMM(SI, -GI.x, yG - 0.05, z - 0.04, GI.x, yG, z + 0.04, VANG); }

  // ---------- đèn lồng: bốn đèn dưới hiên trước, hai đèn trong giếng trần; ánh đèn đêm hắt lên mặt tiền (19-den-dem.js) ----------
  const DD = typeof denDem === 'function' ? denDem(G) : null;
  const zHien = (A.z1 + A.cot.z[0]) / 2, yHien = OY + 3.8; // giữa tường trước và hàng cột hiên; dưới trần hiên (≈ 5,06)
  let nguon = null, yL = yHien - 0.6;
  for (const x of [-6.7, -3.34, 3.34, 6.7]) yL = DD ? DD.treo(SI, LB, OX + x, yHien, zHien, 0.6, 0.3)[1] : (hangLanternInto(SI, LB, OX + x, yHien, zHien, 0.3, 0.8), yL);
  for (const x of [-4.2, 4.2]) { if (DD) DD.treo(SI, LB, OX + x, yG, OZ, 0.65, 2.3); else hangLanternInto(SI, LB, OX + x, yG, OZ, 2.3, 0.85); }
  // ---------- ĐÈN ĐÊM THÊM (2026-12-05) — chủ chùa: "thêm đèn chiếu sáng cho … tích thiện am" (trước đó chỉ có dải đèn hiên trước) ----------
  //  Số đo mặt dưới mái lấy từ file mô hình (tests-local/net-tools: do-mai.mjs, vien-mai.mjs, ban-do-cao.mjs), toạ độ thế giới:
  //  mái dưới: mặt dưới dọc mép 5,03 … 5,17 (trước / sau z −44,5 / −57,5; hai bên x ±9,7), ở x ±9,0 là 5,06 … 5,08; đầu đao (±10,4; z −43,5 / −58,5) mặt dưới 6,81;
  //  mái trên: mặt dưới giữa cạnh 8,95 … 9,07 (mép z −45,5 / −56,5, x ±9,2), đầu đao (±9,7; z −44,7 / −57,3) mặt dưới 11,77.
  //  Đèn treo của toà (hiện cùng mô hình, quầng sáng ẩn khi còn bản dựng tạm): đèn gian giữa hiên trước (trên cửa), năm đèn hiên sau, ba đèn mỗi đầu hồi
  //  (ngoài hàng cột bên x ±8,38), bốn đầu đao mái dưới, hai đèn dưới diềm mái trên ở mặt trước và mặt sau (x ±5: chừa biển tên), một đèn mỗi đầu hồi tầng trên,
  //  bốn đầu đao mái trên. Bốn cột đèn gỗ trên sân tầng nền (luôn hiện): hai bên lối trước (±5,9; −42,8), hai bên lối sau (±6,0; −58,2), cần vươn về trục giữa;
  //  chỗ đứng đã thử với lưới dẫn đường (cách vật cản ≥ 1,3 m, không cắt lối; không đặt ở hai lối hẹp hai bên toà).
  //  Ánh đèn của toà: một nguồn 'tichthien' gồm dải hiên trước (như cũ), dải hiên sau, dải hai đầu hồi, dải diềm mái trên trước / sau, các điểm đầu đao, đầu hồi tầng trên
  //  và bốn đèn cột (soi mép nền đá); độ sáng giữ như cũ (mặt tiền không đổi nhiều). Sân đá quanh cột đèn: nguồn riêng 'tichthienSan' trên vật liệu sân tầng nền (W.ground2).
  const den = new THREE.Group(); den.name = 'tichThien:den'; den.visible = false;
  const quangMoi = [];
  if (DD) {
    const doan = [[OX - 7.6, yL, zHien, OX + 7.6, yL, zHien]], san = []; // dải đèn dọc hiên trước (có từ 2026-12-02)
    const diem = (p) => doan.push([p[0], p[1], p[2], p[0], p[1], p[2]]);
    for (const [x, z] of [[-5.9, -42.8], [5.9, -42.8], [-6.0, -58.2], [6.0, -58.2]]) {
      const p = DD.cot(SI, LB, OX + x, z, -Math.sign(x), 0, 0.5, null, null, G.heightAt(OX + x, z));
      diem(p); san.push([p[0], p[1], p[2], p[0], p[1], p[2]]);
    }
    const DS = U.batch(), DLB = U.batch(), g0 = W.glows.length, zSau = (A.z0 + A.cot.z[1]) / 2; // −55,795: giữa tường sau và hàng cột hiên sau
    DD.treo(DS, DLB, OX, yHien, zHien, 0.6, 0.3);                                                                      // gian giữa hiên trước (mày cửa 4,08: đáy đèn ≈ 4,4)
    let y = yL;
    for (const x of [0, -3.34, 3.34, -6.7, 6.7]) y = DD.treo(DS, DLB, OX + x, yHien, zSau, 0.6, 0.3)[1];             // hiên sau
    doan.push([OX - 7.6, y, zSau, OX + 7.6, y, zSau]);
    for (const sx of [-1, 1]) {                                                                                         // hai đầu hồi
      for (const z of [-54.3, -51, -47.7]) y = DD.treo(DS, DLB, OX + sx * 9.0, yHien + 0.05, z, 0.6, 0.3)[1];
      doan.push([OX + sx * 9.0, y, -54.3, OX + sx * 9.0, y, -47.7]);
    }
    for (const sx of [-1, 1]) for (const z of [-43.5, -58.5]) diem(DD.treo(DS, DLB, OX + sx * 10.4, 6.8, z, 0.55, 0.22)); // bốn đầu đao mái dưới
    for (const z of [-46.5, -55.5]) {                                                                                   // dưới diềm mái trên, mặt trước + mặt sau
      for (const sx of [-1, 1]) y = DD.treo(DS, DLB, OX + sx * 5.0, 8.98, z, 0.5, 0.2)[1];
      doan.push([OX - 5.0, y, z, OX + 5.0, y, z]);
    }
    for (const sx of [-1, 1]) diem(DD.treo(DS, DLB, OX + sx * 7.9, 8.95, OZ, 0.5, 0.2));                               // dưới diềm mái trên, hai đầu hồi
    for (const sx of [-1, 1]) for (const z of [-44.7, -57.3]) diem(DD.treo(DS, DLB, OX + sx * 9.7, 11.75, z, 0.45, 0.2)); // bốn đầu đao mái trên
    for (let i = g0; i < W.glows.length; i++) quangMoi.push(W.glows[i]);
    for (const [Bt, mat, nm] of [[DS, G.mats.vc, 'than'], [DLB, G.mats.lantern, 'sang']]) { if (!Bt.list.length) continue; const m = Bt.mesh(mat, { cast: false, receive: false }); m.name = 'tichThien:den-' + nm; den.add(m); }
    nguon = DD.nguon('tichthien', doan, { sang: 1.5, tat: 0.45, tran: 1.3, nen: 0.1, cat: 9 });
    if (W.ground2 && W.ground2.material) DD.gan(W.ground2.material, DD.nguon('tichthienSan', san, { sang: 0.8, tat: 0.8, tran: 1.0, nen: 0, cat: 6 }));
  }
  scene.add(den);
  const datQuang = (an) => { let pts = null; for (const q of quangMoi) if (q && q.fx) { q.fx.pts.set(q.fx.i, q.x, q.y, q.z, an ? 0 : q.size, q.r, q.g, q.b, 1); pts = q.fx.pts; } if (pts) pts.commit(); return !!pts; }; // 07-fx.js gắn q.fx sau khi dựng cảnh
  let quangAn = null;

  // ---------- biển "TÍCH THIỆN AM": giữa vách tầng trên mặt trước (mặt vách z −47,69; dải cửa sổ y 7,2 … 9,05) ----------
  const zV = OZ + 3.312;
  boxMM(SI, -2.45, 7.42, zV, 2.45, 8.78, zV + 0.08, 0x5c2a1f);
  boxMM(SI, -2.53, 7.36, zV, 2.53, 7.44, zV + 0.1, VANG); boxMM(SI, -2.53, 8.76, zV, 2.53, 8.84, zV + 0.1, VANG);
  addSign(['TÍCH THIỆN AM'], 4.4, 1.12, 0, 8.1, zV + 0.095, 0, { ppu: 260 });

  const meshIn = [];
  for (const [Bt, mat, nm, cast] of [[SI, G.mats.vc, 'trong', true], [LB, G.mats.lantern, 'den', false]]) {
    if (!Bt.list.length) continue;
    const m = Bt.mesh(mat, { cast, receive: !!cast }); m.name = 'tichThien:' + nm; scene.add(m); meshIn.push(m);
  }

  // =====================================================================
  //  BẢN DỰNG TẠM (hiện khi chưa có / không tải được mô hình): nền đá, cột hiên, hai tầng mái
  // =====================================================================
  const tam = new THREE.Group(); tam.name = 'tichThien:tam';
  {
    // mái dưới đặt cao (mép 6,0) để ván lót + trần vòng (tới 6,52) nằm dưới mặt mái: addRoof cao h·(v − sag·sin πv), v = khoảng vào từ mép / (d / 2)
    const ST = U.batch(), MT = U.batch(), yH = 6.0, zF = A.cot.z[0], zB = A.cot.z[1], xC = A.cot.x[2];
    boxMM(ST, OX - NE.x, OY, NE.z0, OX + NE.x, y0, NE.z1, C.stone);
    const cot = [];
    for (const s of [-1, 1]) { for (const x of A.cot.x) for (const z of A.cot.z) cot.push([s * x, z]); for (const z of A.cot.ben) cot.push([s * xC, z]); }
    for (const [x, z] of cot) {
      cyl(ST, OX + x, y0 + 0.1, z, 0.26, 0.3, 0.2, C.stone, 8);
      cyl(ST, OX + x, (y0 + yH) / 2, z, 0.16, 0.17, yH - y0, C.wood, 10);
    }
    for (const z of [zF, zB]) boxMM(ST, OX - xC - 0.15, yH - 0.3, z - 0.13, OX + xC + 0.15, yH, z + 0.13, GO);   // xà hiên trước / sau
    for (const s of [-1, 1]) boxMM(ST, OX + s * xC - 0.13, yH - 0.3, zB, OX + s * xC + 0.13, yH, zF, GO);          // xà hiên hai bên
    addRoof(ST, OX, yH, OZ, 2 * 10.96, 2 * 8.45, 2.0, { curl: 0.85, sag: 0.1, seg: 8, metal: MT });
    for (const [x0, z0, x1, z1] of [[-6.85, -3.31, 6.85, -3.19], [-6.85, 3.19, 6.85, 3.31], [-6.85, -3.19, -6.73, 3.19], [6.73, -3.19, 6.85, 3.19]])
      boxMM(ST, OX + x0, 6.6, OZ + z0, OX + x1, 9.05, OZ + z1, C.ochreD);                                       // thân tầng trên: bốn vách (để trống lòng cho giếng trần)
    addRoof(ST, OX, 9.0, OZ, 15.0, 10.2, 2.6, { curl: 0.7, sag: 0.08, seg: 7, pearl: true, metal: MT });
    for (const [Bt, mat] of [[ST, G.mats.vc], [MT, G.mats.metal]]) { if (!Bt.list.length) continue; const m = Bt.mesh(mat, { cast: true, receive: true }); tam.add(m); }
  }
  scene.add(tam);

  // =====================================================================
  //  MÔ HÌNH: tải sau khi game chạy; lỗi thì giữ bản dựng tạm
  // =====================================================================
  const CREDIT = {
    text: 'Toà Tích Thiện Am là mô hình "Chinese ancient building_H26" của LsWaterPipe trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (kéo giãn cho vừa tầng nền, hạ thấp nền đá, mở cửa trước và cửa sau ở gian giữa, nén ảnh bề mặt).',
    href: 'https://sketchfab.com/3d-models/chinese-ancient-building-h26-99d2ab2816914c46949b3f6a1bc7ae4d',
    licence: 'https://creativecommons.org/licenses/by/4.0/',
  };
  const V = (W.tichThienAm = { state: 'idle', url: URL, error: null, tris: 0, tries: 0, next: 2.5, credit: null, mesh: null, show: null });
  let Loader = null, Decoder = null, now = 0, hold = null;
  const pickUrl = () => {
    const lowSaved = (() => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; })();
    return (G.isTouch || lowSaved || (G.quality && G.quality.low) || !!(navigator.connection && navigator.connection.saveData)) ? URL_LO : URL;
  };
  function place(gltf) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const size = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
    if (!(Math.abs(size.x - SIZE[0]) < 0.6 && Math.abs(size.y - SIZE[1]) < 0.6 && Math.abs(size.z - SIZE[2]) < 0.6)) throw new Error('mô hình sai cỡ: ' + [size.x, size.y, size.z].map((v) => v.toFixed(2)).join(' × '));
    const aniso = Math.min(8, G.renderer.capabilities.getMaxAnisotropy()), swap = new Map(); let tris = 0, maps = 0;
    const lam = (m) => { // PBR của file → Lambert hai mặt, giữ ảnh màu + pháp tuyến của file; ánh đèn đêm hiên trước
      if (!m) return m;
      if (!swap.has(m)) {
        if (m.map) { m.map.anisotropy = aniso; m.map.needsUpdate = true; maps++; try { G.renderer.initTexture(m.map); } catch (e) { /* lần vẽ đầu tự đẩy ảnh lên */ } }
        const nm = new THREE.MeshLambertMaterial({ map: m.map || null, color: m.color ? m.color.clone() : 0xffffff, side: THREE.DoubleSide });
        if (DD && nguon) DD.gan(nm, nguon);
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
    if (tris < 3000) throw new Error('mô hình quá ít mặt: ' + tris);
    if (!maps) throw new Error('mô hình không có ảnh bề mặt');
    for (const m of swap.keys()) m.dispose();
    hold = new THREE.Group(); hold.name = 'tichThien:mo-hinh'; hold.position.set(OX, OY, OZ); hold.add(root); hold.updateMatrixWorld(true);
    scene.add(hold);
    V.mesh = hold; V.tris = Math.round(tris);
    V.show = (model) => {
      model = !!model;
      hold.visible = model; tam.visible = !model; den.visible = model;
      V.credit = model ? CREDIT : null;
      try { G.renderer.shadowMap.needsUpdate = true; } catch (e) { /* bỏ qua */ }
    };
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
      V.url = (V.tries > 1 && V.url === URL) ? URL_LO : pickUrl(); // lần thử lại: bản nét hỏng thì lùi về bản nhẹ
      const loader = new Loader(); loader.setMeshoptDecoder(Decoder);
      const gltf = await loader.loadAsync(V.url);
      try { place(gltf); } catch (e) { V.tries = 99; throw e; }
      V.state = 'ready'; V.error = null;
    } catch (e) {
      V.error = (e && e.message) || String(e);
      if (V.tries < 2) { V.state = 'idle'; V.next = now + 45; }
      else { V.state = 'failed'; console.warn('[Tích Thiện Am] không tải được toà mô hình — giữ bản dựng tạm: ' + V.error); }
    }
  }
  G.onUpdate((dt, t) => {
    now = t || 0;
    const moi = V.state === 'ready' && !!hold && hold.visible;
    if (moi !== quangAn && datQuang(!moi)) quangAn = moi; // quầng sáng của đèn treo mới chỉ hiện khi toà mô hình đang hiện
    if (V.state !== 'idle' || now < V.next) return;
    load();
  }, 57);

  // ghi công tác giả (CC BY 4.0) ở cuối bảng Cài đặt, khi toà mô hình đang hiện
  if (G.events && G.events.on) G.events.on('ui:settings', (box) => {
    if (!box || !box.appendChild || !V.credit) return;
    const p = U.el('p', 'muted small', V.credit.text + ' ');
    [['Xem mô hình gốc', V.credit.href], ['Giấy phép CC BY 4.0', V.credit.licence]].forEach(([label, href], i) => {
      const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px';
      if (i) p.append(' · ');
      p.append(a);
    });
    box.appendChild(p);
  });
}
