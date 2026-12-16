// =====================================================================
//  BẢN ĐỒ 2D · NỀN VÙNG ĐẤT RỘNG (module 26, 2026-12-12)
//  Chủ chùa: "Vẽ thêm map 2D cho tôi" (sau khi vùng đất quanh chùa rộng ra 3 km mỗi phía ở 19-mien-rong.js; bản đồ cũ chỉ có ảnh khuôn viên chùa).
//  taoNenVung(G, { bo }) → { R, canvas, m, xong, tienDo, ms, lam(ms), ve(g, s, bb, lop, che), nhan } cho 26-ban-do.js (bảng lớn và bản đồ nhỏ).
//  1) ẢNH NỀN cả thế giới MIEN_RONG.OUT (x −3545…3645, z −3285…3285; khoảng 7,2 × 6,6 km), mỗi điểm ảnh một ô 4 m (máy cảm ứng / máy yếu 8 m):
//     độ cao M.hN ngoài dải đất cũ, G.heightAt trong dải; màu đất theo đúng công thức của 19-mien-rong.js (mauNgoai, mauDong, mauTay) và mặt cỏ chung
//     của 05-world.js; chiếu sáng như lúc chụp ảnh nền (đèn bán cầu 1,3 + nắng 1,75 cao 55°, cùng màu đèn, tính trong không gian tuyến tính, không nén
//     tông như renderer) với nắng từ phía tây bắc, cùng hướng ảnh chụp dải đất cũ của 26-ban-do.js, nên hai lớp ghép êm. Đồi núi ngoài xa dốc gấp 1,3
//     cho dễ thấy. Rồi vẽ đè mặt nước (sông, hồ Tĩnh Tâm, ba hồ vùng đất mở), dung nham (hồ, hai dòng sông lửa, đảo đá) và tán cây (G.cayDat, trừ các
//     khung trong bo: khuôn viên chùa đã có ảnh chụp). Vẽ dần từng hàng (lam(ms): vài mili giây mỗi khung, bảng bản đồ mở thì nhiều hơn), không khựng.
//  2) LỚP VẼ THEO TỈ LỆ ĐANG XEM (ve; g đã đặt phép đổi toạ độ thế giới → màn hình, s = điểm ảnh CSS mỗi mét, bb = khung thế giới đang thấy):
//     'duoi' (dưới hai ảnh chụp): mặt nước, dung nham và tán cây khi phóng to (s ≥ 0,9), lối đi trong dải đất cũ;
//     'tren' (trên ảnh chụp): đường vòng, đường vòng lớn, đường chéo, nhánh, lối ra hồ, ba đèo (sắc nét ở mọi mức phóng), bãi phẳng (viền đứt).
//     che = các khung đã có ảnh chụp: bỏ nước, cây, lối nằm hẳn trong đó.
//  3) NHÃN: miền (Rừng Thiền Lâm, Cõi U Minh, đồng cỏ, đồi bốn phía), núi (tên, độ cao đỉnh), hồ, đèo; mỗi nhãn có mức phóng nhỏ nhất / lớn nhất.
//  Không gửi gì đi đâu, không lưu gì.
// =====================================================================
function taoNenVung(G, opt) {
  if (typeof MIEN_RONG === 'undefined' || !G || typeof G.heightAt !== 'function' || typeof Path2D === 'undefined') return null;
  const M = MIEN_RONG, O = M.OUT, BD = M.BAND, W = G.world || {}, sst = M.sst, TAU = Math.PI * 2;
  const BO = (opt && opt.bo) || [];
  const nhe = !!(G.isTouch || (G.quality && G.quality.low));
  const HC = nhe ? 8 : 4; // mét mỗi điểm ảnh
  const NX = Math.ceil((O.x1 - O.x0) / HC), NZ = Math.ceil((O.z1 - O.z0) / HC);
  const R = { x0: O.x0, x1: O.x0 + NX * HC, z0: O.z0, z1: O.z0 + NZ * HC };
  const cv = document.createElement('canvas'); cv.width = NX; cv.height = NZ;
  const ctx = cv.getContext('2d'); if (!ctx) return null;
  const trongR = (r, x, z, m = 0) => x >= r.x0 - m && x <= r.x1 + m && z >= r.z0 - m && z <= r.z1 + m;
  const boCay = (x, z) => { for (const r of BO) if (trongR(r, x, z)) return true; return false; };

  // ---------- màu (tuyến tính) ----------
  const lin = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const C = (hex) => [lin((hex >> 16) & 255), lin((hex >> 8) & 255), lin(hex & 255)];
  const LUT = new Uint8ClampedArray(4096);
  for (let i = 0; i < 4096; i++) { const v = i / 4095; LUT[i] = Math.round(255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055)); }
  const ra = (v) => LUT[v >= 1 ? 4095 : v <= 0 ? 0 : (v * 4095) | 0];
  const N_ = { co: C(0x638240), co2: C(0x76923f), kho: C(0x9a9252), rung: C(0x3c5829), da: C(0x77736a), da2: C(0x908b82), bo: C(0x8a805a) };       // mauNgoai
  const D_ = { co: C(0x5d7b35), co2: C(0x6f8b3d), rung: C(0x3a5428), cat: C(0x9a8b64), bun: C(0x5d5848), da: C(0x6e6a60), da2: C(0x858077), reu: C(0x56603a) }; // mauDong
  const T_ = { bazan: C(0x2a2624), bazan2: C(0x37312d), tro: C(0x4b4643), do: C(0x5c2a17), day: C(0x1c1412) };                                       // mauTay
  const NEN_A = C(0x5f8a3a), NEN_B = C(0x7d9a45), NEN_DK = C(0x4a7034);                                                                              // 05-world.js
  const TROI = C(0xfff1df), DAT = C(0x7d6852), NANG = C(0xffe6c2), EM = [0.9, 0.25, 0.045];
  const goc = (55 * Math.PI) / 180, LX = -Math.SQRT1_2 * Math.cos(goc), LY = Math.sin(goc), LZ = -Math.SQRT1_2 * Math.cos(goc); // hướng tới mặt trời: tây bắc, cao 55°
  const c = [0, 0, 0], S1 = [0, 0, 0], S2 = [0, 0, 0];
  const dat = (a) => { c[0] = a[0]; c[1] = a[1]; c[2] = a[2]; };
  const tron = (a, t) => { if (!(t > 0)) return; if (t > 1) t = 1; c[0] += (a[0] - c[0]) * t; c[1] += (a[1] - c[1]) * t; c[2] += (a[2] - c[2]) * t; };
  const nhan = (k) => { c[0] *= k; c[1] *= k; c[2] *= k; };
  const chep = (o) => { o[0] = c[0]; o[1] = c[1]; o[2] = c[2]; };
  function mauNen(x, z) { dat(NEN_A); tron(NEN_B, Math.sin(x * 0.21) * Math.cos(z * 0.17) * 0.5 + 0.5); tron(NEN_DK, sst(80, 200, Math.hypot(x, z - 18)) * 0.6); }
  function mauDong(x, z, y, ny) {
    const n = M.vn(x * 0.05 + 11, z * 0.05 - 5), d = M.fbm(x * 0.011 + 5, z * 0.011 - 7), L = M.lHo(x, z);
    dat(D_.co); tron(D_.co2, n); tron(D_.rung, sst(0.36, 0.6, d) * 0.85);
    if (L < 1.3) tron(D_.cat, 1 - sst(1.06, 1.28, L));
    if (y < M.MN - 0.05 && L < 1.3) dat(D_.bun);
    tron(D_.rung, sst(10, 34, y) * 0.75);
    if (y > 40) tron(D_.da, sst(0.6, 0.78, M.vn(x * 0.03 + 2.1, z * 0.03 - 1.4)) * sst(40, 72, y) * 0.45);
    const st = 1 - sst(0.22, 0.42, ny), hi = Math.max(sst(98, 122, y), (1 - sst(0.1, 0.2, M.uNui(x, z))) * 0.85);
    tron(D_.da, Math.max(st * 0.85, hi * 0.8)); if (hi > 0) tron(D_.da2, hi * n * 0.5);
    if (st > 0.2 && y < 80) tron(D_.reu, 0.3 * n);
    nhan(0.92 + 0.16 * M.vn(x * 0.21 - 3, z * 0.21 + 8));
    const w = sst(0, 30, M.dCanhDong(x, z)); if (w < 1) { chep(S1); mauNen(x, z); tron(S1, w); }
  }
  function mauTay(x, z, y, s) {
    const n = M.vn(x * 0.06 + 3, z * 0.06 - 9), n2 = M.vn(x * 0.19, z * 0.19);
    dat(T_.bazan); tron(T_.bazan2, n); tron(T_.tro, sst(0.62, 0.8, n2) * (1 - s));
    if (y < -1.5) tron(T_.day, sst(-1.5, -60, y) * 0.6); // 2026-12-17: hố chín tầng địa ngục (19-dia-nguc.js): càng sâu càng tối
    tron(T_.do, s * 0.8);
    nhan(0.9 + 0.2 * n2);
    const w = sst(0, 30, -285 - x); if (w < 1) { chep(S1); mauNen(x, z); tron(S1, w); }
  }
  function mauNgoai(x, z, y, ny) {
    const d = M.dBand(x, z); let kb = 0;
    if (d < 60) { // giáp dải đất cũ: hoà về màu đất bên kia mép
      const qx = Math.min(BD.x1, Math.max(BD.x0, x)), qz = Math.min(BD.z1, Math.max(BD.z0, z));
      if (qx >= 345) mauDong(qx, qz, y, ny); else if (qx <= -285) mauTay(qx, qz, y, 0); else mauNen(qx, qz);
      chep(S2); kb = 1 - sst(0, 60, d);
    }
    const n = M.vn(x * 0.04 + 7.7, z * 0.04 - 2.9), n2 = M.fbm(x * 0.006 - 3.3, z * 0.006 + 9.1);
    dat(N_.co); tron(N_.co2, n); tron(N_.kho, sst(0.58, 0.78, n2) * 0.4); tron(N_.rung, Math.min(1, M.rungMat(x, z) * 0.7 + sst(18, 60, y) * 0.5));
    const st = 1 - sst(0.4, 0.62, ny), hi = sst(110, 165, y);
    tron(N_.da, Math.max(st * 0.85, hi * 0.75)); if (hi > 0) tron(N_.da2, hi * n * 0.5);
    for (const L of M.HO_MO) { if (Math.abs(x - L.x) > L.rx * 1.45 || Math.abs(z - L.z) > L.rz * 1.45) continue; const l = M.lHoMo(L, x, z); if (l < 1.25) tron(N_.bo, 0.6 * (1 - sst(1.0, 1.25, l))); }
    nhan(0.92 + 0.16 * M.vn(x * 0.17 + 1, z * 0.17 - 4));
    if (kb > 0) tron(S2, kb);
  }

  // ---------- ảnh nền: độ cao từng hàng (giữ ba hàng), tô màu, chiếu sáng ----------
  const hang = new Map();
  function layHang(j) {
    j = j < 0 ? 0 : j >= NZ ? NZ - 1 : j;
    let a = hang.get(j);
    if (!a) {
      a = new Float32Array(NX); const z = R.z0 + (j + 0.5) * HC;
      for (let i = 0; i < NX; i++) { const x = R.x0 + (i + 0.5) * HC; let y = M.ngoai(x, z) ? M.hN(x, z) : G.heightAt(x, z); if (!Number.isFinite(y)) y = 0; a[i] = y; }
      hang.set(j, a);
    }
    return a;
  }
  const img = ctx.createImageData(NX, 1), PX = img.data, k2 = 1 / (2 * HC), PI = Math.PI;
  function toHang(j) {
    const prv = layHang(j - 1), cur = layHang(j), nxt = layHang(j + 1), z = R.z0 + (j + 0.5) * HC;
    for (let i = 0; i < NX; i++) {
      const x = R.x0 + (i + 0.5) * HC, y = cur[i];
      const gx = (cur[i < NX - 1 ? i + 1 : i] - cur[i > 0 ? i - 1 : i]) * k2, gz = (nxt[i] - prv[i]) * k2;
      const ny = 1 / Math.hypot(gx, 1, gz);
      let em = 0, doi = 1, dm = 1;
      if (M.ngoai(x, z)) {
        mauNgoai(x, z, y, ny);
        // vùng đất mở, xa dải đất cũ: bóng đồi đậm hơn (dốc phóng 2,5 lần) và đường đồng mức 25 m (mỗi 100 m đậm hơn) cho núi đồi nổi khối
        const dB = M.dBand(x, z), wD = sst(90, 260, dB);
        doi = 1 + 0.3 * sst(60, 220, dB) + 1.2 * wD;
        if (wD > 0) {
          const yR = cur[i < NX - 1 ? i + 1 : i], yD = nxt[i], b0 = Math.floor(y / 25);
          if (b0 !== Math.floor(yR / 25) || b0 !== Math.floor(yD / 25)) {
            const hi = Math.max(y, yR, yD), lo = Math.min(y, yR, yD);
            dm = 1 - (Math.floor(hi / 100) !== Math.floor(lo / 100) ? 0.26 : 0.13) * wD;
          }
        }
      }
      else if (M.trongDong(x, z)) mauDong(x, z, y, ny);
      else if (M.trong(M.H, x, z)) { const s = M.sangTay(x, z); mauTay(x, z, y, s); em = s * s; }
      else mauNen(x, z);
      const ex = gx * doi, ez = gz * doi, l = Math.hypot(ex, 1, ez), hw = 0.5 / l + 0.5, nL = Math.max(0, (-ex * LX + LY - ez * LZ) / l), o = i * 4;
      for (let k = 0; k < 3; k++) PX[o + k] = ra(((c[k] * (1.3 * (TROI[k] * hw + DAT[k] * (1 - hw)) + 1.75 * NANG[k] * nL)) / PI) * dm + em * EM[k]);
      PX[o + 3] = 255;
    }
    ctx.putImageData(img, 0, j);
    hang.delete(j - 1);
  }

  // ---------- đường nét (Path2D theo toạ độ thế giới) ----------
  const bbOf = (pts) => { let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity; for (const p of pts) { if (p[0] < x0) x0 = p[0]; if (p[0] > x1) x1 = p[0]; if (p[1] < z0) z0 = p[1]; if (p[1] > z1) z1 = p[1]; } return [x0, z0, x1, z1]; };
  const duongPath = (pts, dong) => { const p = new Path2D(); pts.forEach((q, i) => (i ? p.lineTo(q[0], q[1]) : p.moveTo(q[0], q[1]))); if (dong) p.closePath(); return p; };
  const vong = (f) => { const pts = []; for (let a = 0; a <= 96; a++) pts.push(f((a / 96) * TAU)); return pts; };
  const NUOC = '#4c7e92', NUOC_SAU = '#45768b', VIEN_NUOC = 'rgba(214,234,238,.42)', LUA = '#cf4a1b', LUA_SANG = '#f59a3c', DA_DEN = '#2b2523';
  const HO = []; // { p, bb, mau, vien?, trong?, mauTrong? }
  const hoMo = (L, k) => vong((a) => { const w = k * (1 + 0.09 * Math.sin(3 * a + L.p) + 0.05 * Math.sin(5 * a + 2.1 * L.p)); return [L.x + L.rx * w * Math.cos(a), L.z + L.rz * w * Math.sin(a)]; });
  for (const L of M.HO_MO) { const v = hoMo(L, 1); HO.push({ p: duongPath(v, true), bb: bbOf(v), mau: NUOC, vien: VIEN_NUOC, trong: duongPath(hoMo(L, 0.55), true), mauTrong: NUOC_SAU }); }
  { const H0 = M.HO, f = (k) => vong((t) => { const w = k * (1 + 0.1 * Math.sin(3 * t + 0.7) + 0.06 * Math.sin(5 * t + 2.1) + 0.035 * Math.sin(8 * t + 0.4)); return [H0.x + H0.rx * w * Math.cos(t), H0.z + H0.rz * w * Math.sin(t)]; }); const v = f(1); HO.push({ p: duongPath(v, true), bb: bbOf(v), mau: NUOC, vien: VIEN_NUOC, trong: duongPath(f(0.55), true), mauTrong: NUOC_SAU }); }
  // 2026-12-17: hố chín tầng địa ngục (DIA_NGUC, 19-dia-nguc.js) thay hồ dung nham, hai sông lửa, đảo đá cũ: hào dung nham quanh đảo, vũng dung nham, thác qua vách, đảo, điện
  const DN = typeof DIA_NGUC !== 'undefined' ? DIA_NGUC : null;
  if (DN) {
    const C0 = DN.C, H0 = DN.HAO, p = new Path2D(); p.arc(C0.x, C0.z, H0.r1, 0, TAU, false); p.moveTo(C0.x + H0.r0, C0.z); p.arc(C0.x, C0.z, H0.r0, 0, TAU, true); // vòng hào (lỗ giữa)
    const p2 = new Path2D(); p2.arc(C0.x, C0.z, (H0.r0 + H0.r1) / 2 + 0.9, 0, TAU, false); p2.moveTo(C0.x + (H0.r0 + H0.r1) / 2 - 0.9, C0.z); p2.arc(C0.x, C0.z, (H0.r0 + H0.r1) / 2 - 0.9, 0, TAU, true);
    HO.push({ p, bb: [C0.x - H0.r1, C0.z - H0.r1, C0.x + H0.r1, C0.z + H0.r1], mau: LUA, trong: p2, mauTrong: LUA_SANG });
    for (const V of DN.VUNG) { const g = Math.atan2(V.tz, V.tx), a = new Path2D(), b = new Path2D(); a.ellipse(V.x, V.z, V.rx, V.rz, g, 0, TAU); b.ellipse(V.x, V.z, V.rx * 0.55, V.rz * 0.5, g, 0, TAU); HO.push({ p: a, bb: [V.x - V.rx, V.z - V.rx, V.x + V.rx, V.z + V.rx], mau: LUA, trong: b, mauTrong: LUA_SANG }); }
  }
  const SONG_LUA = DN ? DN.THAC.map((F) => { const c = Math.cos(F.th), s2 = Math.sin(F.th), q = [[DN.C.x + c * F.r0, DN.C.z + s2 * F.r0], [DN.C.x + c * F.r1, DN.C.z + s2 * F.r1]]; return { p: duongPath(q), bb: bbOf(q), w: F.rong }; }) : [];
  const SONG = (() => { const rv = W.scenery && W.scenery.river; if (!Array.isArray(rv) || rv.length < 2) return null; const pts = rv.map((q) => [q.x, q.z]); return { rv, bb: bbOf(pts) }; })();
  const DAO = DN ? { x: DN.C.x, z: DN.C.z, r: DN.DAO.r } : null, NEN_DIEN = DN ? DN.NEN.r0 : 0;
  const thayF = (bb) => (b) => b[2] >= bb.x0 && b[0] <= bb.x1 && b[3] >= bb.z0 && b[1] <= bb.z1;
  const cheF = (che) => (b) => { if (che) for (const r of che) if (r && b[0] >= r.x0 && b[2] <= r.x1 && b[1] >= r.z0 && b[3] <= r.z1) return true; return false; };
  function veNuoc(g, s, thay, che) {
    for (const h of HO) {
      if (!thay(h.bb) || che(h.bb)) continue;
      g.fillStyle = h.mau; g.fill(h.p);
      if (h.trong) { g.fillStyle = h.mauTrong; g.fill(h.trong); }
      if (h.vien) { g.lineWidth = Math.max(0.8, 1.1 / s); g.strokeStyle = h.vien; g.stroke(h.p); }
    }
    g.lineCap = 'round'; g.lineJoin = 'round';
    if (SONG && thay(SONG.bb) && !che(SONG.bb)) {
      g.strokeStyle = NUOC;
      for (let i = 1; i < SONG.rv.length; i++) { const a = SONG.rv[i - 1], b = SONG.rv[i]; g.lineWidth = Math.max((a.hw || 3.7) + (b.hw || 3.7), 1.2 / s); g.beginPath(); g.moveTo(a.x, a.z); g.lineTo(b.x, b.z); g.stroke(); }
    }
    for (const t of SONG_LUA) { if (!thay(t.bb) || che(t.bb)) continue; g.strokeStyle = LUA; g.lineWidth = Math.max(t.w, 1.4 / s); g.stroke(t.p); g.strokeStyle = LUA_SANG; g.lineWidth = Math.max(t.w * 0.4, 0.7 / s); g.stroke(t.p); }
    const bd = DAO ? [DAO.x - DAO.r, DAO.z - DAO.r, DAO.x + DAO.r, DAO.z + DAO.r] : null;
    if (bd && thay(bd) && !che(bd)) { // đảo đá giữa hào, nền tròn và mái điện Địa Tạng (vàng)
      g.fillStyle = '#5e554c'; g.beginPath(); g.arc(DAO.x, DAO.z, DAO.r, 0, TAU); g.fill();
      g.fillStyle = '#8f826c'; g.beginPath(); g.arc(DAO.x, DAO.z, NEN_DIEN, 0, TAU); g.fill();
      g.fillStyle = '#d2a23c'; g.beginPath(); for (let i = 0; i <= 8; i++) { const a = ((i + 0.5) * TAU) / 8, r = 7.2; if (i) g.lineTo(DAO.x + Math.cos(a) * r, DAO.z + Math.sin(a) * r); else g.moveTo(DAO.x + Math.cos(a) * r, DAO.z + Math.sin(a) * r); } g.fill();
    }
  }
  // lối đi: 'trong' = trong dải đất cũ (dưới ảnh chụp), 'ngoai' = vùng đất mở và ba đèo (trên ảnh chụp)
  const lo = (T, w, mau) => (T && T.p && T.p.length > 1 ? { p: duongPath(T.p), bb: bbOf(T.p), w, mau } : null);
  const MR = W.mienRong && W.mienRong.duongMR;
  const LOI_TRONG = [lo(M.loiDong, 2.6, '#b49c70'), lo(M.loiTay, 2.6, '#ad9670'), lo(MR && MR.rung, 2.4, '#a58f68'), lo(M.VONG_HO, 2.2, '#bfb39a'), lo(MR && MR.nui, 2.0, '#aea492'),
    lo(M.HEM, 3.0, '#4a413d'), lo(DN && { p: DN.TUYEN.slice(0, -1) }, 2.2, '#6a5a50'), lo({ p: [[M.CAU.x0, M.CAU.z0], [M.CAU.x1, M.CAU.z1]] }, M.CAU.rong, '#a39d92'),
    lo(DN && { p: [DN.P(DN.CAU.r0, DN.CAU.th), DN.P(DN.CAU.r1, DN.CAU.th)] }, DN ? DN.CAU.rong : 0, '#4f4744')].filter(Boolean); // 2026-12-17: đường xoắn xuống đáy hố, cầu Nại Hà qua hào
  const LOI_NGOAI = [lo(M.VONG_NGOAI, 3.2, '#cdb582'), lo(M.VONG_LON, 3.2, '#cdb582')]
    .concat(M.CHEO.map((T) => lo(T, 3.0, '#cdb582')), M.NHANH.map((T) => lo(T, 2.6, '#c4ab78')), M.LOI_HO.map((T) => lo(T, 2.2, '#c4ab78')), M.DEO.map((T) => lo(T, 2.8, '#b8a175'))).filter(Boolean);
  function veLoi(g, s, ds, thay, che) {
    g.lineCap = 'round'; g.lineJoin = 'round';
    const mn = 1.3 / s;
    if (s >= 0.3) for (const d of ds) { if (!thay(d.bb) || che(d.bb)) continue; g.lineWidth = Math.max(d.w, mn) + 1.7 / s; g.strokeStyle = 'rgba(46,34,22,.5)'; g.stroke(d.p); }
    for (const d of ds) { if (!thay(d.bb) || che(d.bb)) continue; g.lineWidth = Math.max(d.w, mn); g.strokeStyle = d.mau; g.stroke(d.p); }
  }
  function veBai(g, s, thay) {
    for (const b of M.BAI) {
      if (!b || !Number.isFinite(b.x) || !Number.isFinite(b.z) || !(b.r > 0)) continue;
      if (!thay([b.x - b.r, b.z - b.r, b.x + b.r, b.z + b.r]) || b.r * s < 2) continue;
      g.beginPath(); g.arc(b.x, b.z, b.r, 0, TAU); g.fillStyle = 'rgba(236,220,170,.16)'; g.fill();
      if (b.r * s >= 6) { g.setLineDash([5 / s, 4 / s]); g.lineWidth = 1.4 / s; g.strokeStyle = 'rgba(247,215,147,.85)'; g.stroke(); g.setLineDash([]); }
    }
  }
  // tán cây khi phóng to: lưới ô 100 m dựng một lần từ G.cayDat (bỏ khung trong bo)
  const OC = 100, kC = (i, j) => i * 100003 + j;
  let luoi = null, luoiN = -1;
  function luoiCay() {
    const nCay = (G.cayDat || []).length;
    if (luoi && nCay === luoiN) return luoi; // dựng lại nếu có thêm cây sau lần dựng trước
    luoi = new Map(); luoiN = nCay;
    for (const t of G.cayDat || []) {
      if (!t || !Number.isFinite(t.x) || !Number.isFinite(t.z) || boCay(t.x, t.z)) continue;
      const k = kC(Math.floor(t.x / OC), Math.floor(t.z / OC)); let a = luoi.get(k); if (!a) luoi.set(k, (a = []));
      a.push(t.x, t.z, Math.max(1.6, 2.6 * (t.s || 1)), (t.seed || 0) & 1);
    }
    return luoi;
  }
  function veCay(g, s, bb, che) {
    const i0 = Math.floor(bb.x0 / OC), i1 = Math.floor(bb.x1 / OC), j0 = Math.floor(bb.z0 / OC), j1 = Math.floor(bb.z1 / OC);
    if ((i1 - i0 + 1) * (j1 - j0 + 1) > 420) return; // nhìn rộng quá: ảnh nền đã có tán cây
    const L = luoiCay(), bong = new Path2D(), p1 = new Path2D(), p2 = new Path2D(), sang = new Path2D();
    let n = 0;
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      if (che([i * OC, j * OC, (i + 1) * OC, (j + 1) * OC])) continue;
      const a = L.get(kC(i, j)); if (!a) continue;
      for (let q = 0; q < a.length; q += 4) {
        const x = a[q], z = a[q + 1], r = a[q + 2];
        if (x + r < bb.x0 || x - r > bb.x1 || z + r < bb.z0 || z - r > bb.z1 || che([x, z, x, z])) continue;
        bong.moveTo(x + r * 1.35, z + r * 0.35); bong.arc(x + r * 0.35, z + r * 0.35, r, 0, TAU);
        const p = a[q + 3] ? p1 : p2; p.moveTo(x + r, z); p.arc(x, z, r, 0, TAU);
        const r2 = r * 0.56, ox = x - r * 0.26, oz = z - r * 0.26; sang.moveTo(ox + r2, oz); sang.arc(ox, oz, r2, 0, TAU);
        n++;
      }
    }
    if (!n) return;
    g.fillStyle = 'rgba(18,28,12,.32)'; g.fill(bong);
    g.fillStyle = '#2c4624'; g.fill(p1); g.fillStyle = '#34532a'; g.fill(p2);
    g.fillStyle = 'rgba(104,140,70,.5)'; g.fill(sang);
  }
  function ve(g, s, bb, lop, che) {
    const thay = thayF(bb), ch = cheF(che);
    if (lop === 'duoi') {
      if (s >= 0.9) { veNuoc(g, s, thay, ch); veCay(g, s, bb, ch); }
      veLoi(g, s, LOI_TRONG, thay, ch);
    } else {
      veBai(g, s, thay);
      veLoi(g, s, LOI_NGOAI, thay, () => false);
    }
  }

  // ---------- nhãn ----------
  const NHAN = [];
  const nh = (ten, x, z, kieu, sMin, sMax) => { if (Number.isFinite(x) && Number.isFinite(z)) NHAN.push({ ten, x, z, kieu, sMin, sMax }); };
  const dinh = (x, z, r) => { let m = -Infinity; for (const f of [0, 0.04, 0.08, 0.13]) for (let a = 0; a < (f ? 8 : 1); a++) { const px = x + Math.cos((a / 8) * TAU) * r * f, pz = z + Math.sin((a / 8) * TAU) * r * f; m = Math.max(m, M.ngoai(px, pz) ? M.hN(px, pz) : G.heightAt(px, pz)); } return m; };
  // bốn nơi trong dải đất cũ: thu nhỏ hẳn (cả vùng đất) thì chỗ đó chỉ còn tên chùa
  nh('Rừng Thiền Lâm', 392, -205, 'mien', 0.15, 2.6);
  nh('Cõi U Minh', M.CHAO.x, M.CHAO.z - 92, 'lua', 0.15, 2.6);
  if (DN) nh('Điện Địa Tạng U Minh', DN.C.x, DN.C.z + 31, 'lua', 0.6, 8); // 2026-12-17
  nh('Hồ Tĩnh Tâm', M.HO.x, M.HO.z, 'ho', 0.15, 4);
  nh('Núi Linh Thứu · ' + Math.round(M.NUI.dinh) + ' m', M.NUI.x, M.NUI.z, 'nui', 0.15, 4);
  for (const N of M.NUI_MO) nh(N.ten + ' · ' + Math.round(dinh(N.x, N.z, N.r)) + ' m', N.x, N.z, 'nui', 0.04, 3);
  for (const L of M.HO_MO) nh(L.ten, L.x, L.z, 'ho', 0.04, 3);
  for (const T of M.DEO) { const q = M.diemTai(T, T.dai * 0.62); nh(T.ten, q[0], q[1], 'deo', 0.3, 6); }
  for (const [t, x, z, a, b] of [['Đồng cỏ phía Bắc', 60, -640, 0.07, 1.4], ['Đồng cỏ phía Nam', 280, 640, 0.07, 1.4], ['Đồi cỏ phía Đông', 1030, 140, 0.07, 1.4], ['Đồi cỏ phía Tây', -900, 330, 0.07, 1.4],
    ['Đồng xa phía Bắc', -420, -2250, 0.04, 0.9], ['Đồng xa phía Nam', 420, 2250, 0.04, 0.9], ['Đồi xa phía Đông', 2480, 380, 0.04, 0.9], ['Đồi xa phía Tây', -2380, 760, 0.04, 0.9]]) nh(t, x, z, 'vung', a, b);

  // ---------- làm dần ----------
  let buoc = 0, jM = 0, iC = 0, ms = 0, ver = 0;
  function cayLo(t0, han) { // tán cây trên ảnh nền (ngoài khung bo), từng lô
    const L = G.cayDat || [];
    ctx.setTransform(1 / HC, 0, 0, 1 / HC, -R.x0 / HC, -R.z0 / HC);
    const p1 = new Path2D(), p2 = new Path2D(); let n = 0;
    while (iC < L.length) {
      const t = L[iC++];
      if (!t || !Number.isFinite(t.x) || !Number.isFinite(t.z) || boCay(t.x, t.z) || !trongR(R, t.x, t.z)) continue;
      const r = Math.max(2.6 * (t.s || 1), HC * 0.45), p = (t.seed || 0) & 1 ? p1 : p2; p.moveTo(t.x + r, t.z); p.arc(t.x, t.z, r, 0, TAU);
      if (++n % 400 === 0 && performance.now() - t0 > han) break;
    }
    ctx.globalAlpha = 0.85; ctx.fillStyle = '#2c4624'; ctx.fill(p1); ctx.fillStyle = '#33502a'; ctx.fill(p2); ctx.globalAlpha = 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    return iC >= L.length;
  }
  function lam(han) {
    if (buoc >= 3) return false;
    const t0 = performance.now();
    try {
      if (buoc === 0) { while (jM < NZ && performance.now() - t0 < han) toHang(jM++); if (jM >= NZ) { buoc = 1; hang.clear(); } }
      else if (buoc === 1) { // nước, dung nham: một lần
        ctx.setTransform(1 / HC, 0, 0, 1 / HC, -R.x0 / HC, -R.z0 / HC);
        veNuoc(ctx, 1 / HC, () => true, () => false);
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        buoc = 2;
      } else if (buoc === 2) { if (cayLo(t0, han)) buoc = 3; }
    } catch (e) { console.warn('[bản đồ] vẽ nền vùng đất lỗi', e); buoc = 3; ctx.setTransform(1, 0, 0, 1, 0, 0); }
    ms += performance.now() - t0; ver++;
    return true;
  }
  return {
    R, canvas: cv, m: HC, nhan: NHAN, ve, lam,
    get xong() { return buoc >= 3; },
    get tienDo() { return buoc >= 3 ? 1 : buoc > 0 ? 0.97 : (jM / NZ) * 0.96; },
    get ms() { return Math.round(ms); },
    get ver() { return ver; },
  };
}
