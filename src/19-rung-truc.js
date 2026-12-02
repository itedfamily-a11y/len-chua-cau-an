// =====================================================================
//  RỪNG TRÚC Ở LỐI VÀO VƯỜN QUAN ÂM (2026-12-02)
//  Chủ chùa gửi lại mô hình "Sagano Bamboo Forest" cùng một mô hình địa hình núi và bảo: "Tôi muốn từ cổng đi vào sẽ đi qua rừng Trúc như địa hình GLB,
//  sau đó đi lên trên là quan âm các ở trên, cho phép mở rộng diện tích vườn quan âm" ("cổng ở đây là cổng vườn quan âm, ko phải cổng chùa").
//  Mô hình Sagano là một lối đi thẳng giữa rừng trúc: hai hàng rào thấp bện bằng cành trúc khô, sau rào là bờ đất cao gần một mét, trúc mọc dày từng thân một,
//  ngọn ngả vào nhau che kín trời. File này dựng lại đúng cảnh ấy trên lối chính của vườn, ngay sau sân cổng (toạ độ THẾ GIỚI, chạy sau khi vườn đã dời chỗ):
//      lối lát 4 m (19-quan-am-vien.js) dài 40 m, x 43…83, trục z −79; hai hàng rào ở z −79 ± 2,3 (lòng lối 4,6 m);
//      rừng bắc z −96…−81,3 (sâu 14,7 m), rừng nam z −76,7…−66 (sâu 10,7 m, dừng trước vòng lối Ba Mươi Ba Ứng Thân);
//      nền rừng: bờ đất phủ lá khô cao tới 0,8 m sau rào, thoải dần về mép ngoài (lưới riêng, màu theo đỉnh);
//      trúc: ~1 450 THÂN LẺ ghi vào G.trucDat (don = 1) cho 19-truc-mo-hinh.js trồng bằng trúc mô hình — dải 3 m sát rào dày chừng 3 thân/m², ngả về phía lối;
//      phía sau thưa dần. Máy cảm ứng / đồ hoạ thấp trồng một nửa (hàng có thua = 1 bị bỏ). Trúc dựng bằng mã (một phần ba số thân, lưới 'rung-truc:truc',
//      G.trucCu) hiện trong lúc chờ mô hình và ở lại nếu tải lỗi;
//      khoảng trống "Lắng nghe" (dời từ rừng trúc cũ sau bia Đại Bi): lối đá nhỏ rẽ khỏi lối chính ở x 63 qua chỗ hở của hàng rào bắc, vào vòng sỏi tâm (63; −88,6)
//      có bia nhỏ và ghế đá; phiến đá "TỬ TRÚC LÂM" đứng ở cửa rừng phía nam, mặt chữ quay ra cổng.
//  Người chơi đi trong lối và trong khoảng trống; hai khối rừng là vật cản đặc (khối hộp), máy quay cũng bị hai khối ấy chặn nên không chui vào giữa các thân trúc.
//  Hàng rào: mỗi bên một dải tấm phẳng dán ảnh cành trúc cắt theo alpha. Ảnh assets/tuong/rao-truc.webp (40 KB) cắt từ chính mô hình Sagano (CC BY 4.0,
//  ghi công ở bảng Cài đặt); trong lúc chờ ảnh (hoặc ảnh lỗi) dùng ảnh vẽ bằng canvas. Lệnh tách ảnh: tests-local/nui-tools/tach-loi.mjs.
//  API: G.world.rungTruc = { site (QA_SITE.rung), dat(x, z) → độ cao nền rừng, than (số thân), rao (lưới hàng rào), credit }.
// =====================================================================
function buildRungTruc(G) {
  const { THREE, util: U, scene } = G;
  const GB = G.build, W = G.world, col = G.collide;
  const R = typeof QA_SITE !== 'undefined' ? QA_SITE.rung : null;
  if (!R || !GB || !W || !col || !G.nav || !G.mats) return;
  const { C, box, cyl, branch, addSign } = GB;
  const TAU = Math.PI * 2;
  const X0 = R.x0, X1 = R.x1, ZT = R.z, RAO = R.rao, ZB = R.bac, ZN = R.nam, NX = R.nghe[0], NZ = R.nghe[1];
  const ZRB = ZT - RAO, ZRN = ZT + RAO;   // hai hàng rào: bắc, nam
  const LOI = 0.8, RK = 2.3;               // nửa bề ngang lối đá vào khoảng trống; bán kính vòng sỏi
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[rừng trúc]', name, e); if (G.errors) G.errors.push('Rừng trúc/' + name + ': ' + (e && e.message)); } };
  const sm = (a, b, v) => { const t = U.clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const nhieu = (x, z) => 0.5 * Math.sin(x * 0.9 + z * 0.37) + 0.5 * Math.sin(x * 0.33 - z * 1.1 + 1.7);
  const cachTrong = (x, z) => { // m: cách mép khoảng trống "Lắng nghe" và lối đá vào (0 = đang ở trong)
    const d1 = Math.hypot(Math.max(0, Math.abs(x - NX) - LOI), Math.max(0, NZ - z, z - ZRB));
    return Math.min(d1, Math.max(0, Math.hypot(x - NX, z - NZ) - RK));
  };
  const dat = (x, z) => { // độ cao nền rừng (chỉ để vẽ và đặt gốc trúc; người chơi không đi lên bờ đất)
    if (x < X0 || x > X1) return 0;
    const bac = z < ZT, d = Math.abs(z - ZT) - RAO, zo = bac ? z - ZB : ZN - z;
    if (zo < 0) return 0;
    if (d <= 0) return 0.02;
    let h = 0.78 * sm(0.05, 1.8, d) + 0.16 * nhieu(x, z) * sm(0.6, 2.5, d);
    h *= sm(0, 2.6, zo) * sm(0, 2.6, Math.min(x - X0, X1 - x));
    if (bac) h *= sm(0.2, 1.8, cachTrong(x, z));
    return 0.02 + Math.max(0, h);
  };
  const V = (W.rungTruc = { site: R, dat, than: 0, rao: null, credit: null });

  // ---------- nền rừng: bờ đất phủ lá khô ----------
  safe('nền đất', () => {
    const pos = [], mau = [], idx = [];
    const lin = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
    const c1 = lin(0x7c6b46), c2 = lin(0x5a4b2f), c3 = lin(0x55683a), co = lin(0x5d7836);   // lá khô sáng, đất nâu, rêu, cỏ ở mép ngoài
    const khoi = (z0, z1) => {
      const nx = Math.round((X1 - X0) / 0.5), nz = Math.round((z1 - z0) / 0.5), o = pos.length / 3;
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = X0 + (i / nx) * (X1 - X0), z = z0 + (j / nz) * (z1 - z0);
        pos.push(x, dat(x, z), z);
        const t = 0.5 + 0.5 * Math.sin(x * 1.7 + Math.sin(z * 1.3) * 2.1), m = sm(0.55, 0.95, 0.5 + 0.5 * Math.sin(x * 0.41 - z * 0.53 + 0.8));
        const e = 1 - sm(0, 1.6, Math.min(x - X0, X1 - x, z < ZT ? z - ZB : ZN - z));
        const k = 0.9 + 0.2 * (0.5 + 0.5 * Math.sin(x * 5.3 + z * 4.1));
        for (let q = 0; q < 3; q++) { let v = c1[q] + (c2[q] - c1[q]) * t; v += (c3[q] - v) * m * 0.6; v += (co[q] - v) * e; mau.push(v * k); }
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = o + j * (nx + 1) + i, b = a + 1, c = a + nx + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    };
    khoi(ZB, ZRB + 0.3); khoi(ZRN - 0.3, ZN);   // mỗi khối trùm thêm dải đất 0,3 m giữa mép lối lát và chân rào
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(mau, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true }));
    m.name = 'rung-truc:dat'; m.receiveShadow = true; m.castShadow = false; m.matrixAutoUpdate = false; m.updateMatrix(); scene.add(m);
  });

  // ---------- hai hàng rào cành trúc ----------
  const CREDIT = {
    text: 'Hàng rào cành trúc dọc lối rừng trúc dùng ảnh bề mặt cắt từ mô hình 3D "Sagano Bamboo Forest" của Asadawut.Kaewma trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa (cắt một tấm rào, thu nhỏ ảnh).',
    href: 'https://sketchfab.com/3d-models/sagano-bamboo-forest-bb3928c27f73482cab8810f21e821a6c',
    licence: 'https://creativecommons.org/licenses/by/4.0/',
  };
  safe('hàng rào', () => {
    const pos = [], uv = [], nor = [], idx = [], S = U.batch();
    const doan = (xa, xb, z, nz) => { // một đoạn rào dọc trục x, mặt quay về lối (nz = ±1); tấm kề nhau lật ảnh qua lại cho mép ảnh khớp nhau
      const n = Math.max(1, Math.round((xb - xa) / 1.8)), L = (xb - xa) / n;
      for (let i = 0; i < n; i++) {
        const x0 = xa + i * L, x1 = x0 + L, o = pos.length / 3, u0 = i % 2 ? 1 : 0, u1 = 1 - u0;
        pos.push(x0, -0.1, z, x1, -0.1, z, x0, 1.24, z, x1, 1.24, z); uv.push(u0, 0, u1, 0, u0, 1, u1, 1);
        for (let k = 0; k < 4; k++) nor.push(0, 0.33, nz * 0.944);
        idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
      }
      for (const x of [xa, xb]) cyl(S, x, 0.66, z, 0.05, 0.06, 1.32, 0xa98f55, 6);   // cọc trúc ở hai đầu đoạn rào
    };
    doan(X0, NX - LOI, ZRB, 1); doan(NX + LOI, X1, ZRB, 1); doan(X0, X1, ZRN, -1);
    const tam = U.canvasTex(128, 128, (g, w, h) => { // ảnh tạm: cành khô dựng đứng, hai thanh trúc nằm ngang
      const r = U.rng(97);
      g.clearRect(0, 0, w, h);
      for (let x = 0; x < w; x += 2) { const y0 = 6 + r() * 10, v = 0.75 + r() * 0.3; g.fillStyle = `rgb(${(150 * v) | 0},${(118 * v) | 0},${(62 * v) | 0})`; g.fillRect(x, y0, 2, h - 14 - y0 - r() * 6); }
      g.fillStyle = '#c9ad6a'; g.fillRect(0, 30, w, 5); g.fillRect(0, 76, w, 5);
    });
    const mat = new THREE.MeshLambertMaterial({ map: tam, alphaTest: 0.5, side: THREE.DoubleSide });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    const m = new THREE.Mesh(geo, mat);
    m.name = 'rung-truc:rao'; m.castShadow = false; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); scene.add(m); V.rao = m;
    if (S.list.length) { const c = S.mesh(G.mats.vc, { cast: true, receive: true }); c.name = 'rung-truc:coc'; scene.add(c); }
    const conn = navigator.connection;
    if (!(conn && conn.saveData)) new THREE.TextureLoader().load('assets/tuong/rao-truc.webp', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = Math.min(4, G.renderer.capabilities.getMaxAnisotropy());
      mat.map = tex; mat.needsUpdate = true; tam.dispose(); V.credit = CREDIT;
    }, undefined, () => { /* giữ ảnh tạm */ });
  });

  // ---------- trúc: từng thân lẻ ghi vào G.trucDat; một phần ba số thân dựng tạm bằng mã ----------
  safe('trúc', () => {
    const DAT = G.trucDat || (G.trucDat = []), BT = U.batch(), ICO = new THREE.IcosahedronGeometry(1, 0);
    const r = U.rng(8801), rr = (a, b) => a + (b - a) * r();
    let n = 0;
    const them = (x, z, s, huong, nga) => {
      const y = dat(x, z) - 0.06, row = { x, y, z, seed: 3000 + n, don: 1, s };
      if (huong) { row.huong = huong; row.nga = nga; }
      if (n % 2) row.thua = 1;
      DAT.push(row);
      if (n % 3 === 0) {
        const h = 6.5 * s * rr(0.85, 1.1), lx = huong ? huong[0] * h * nga : 0, lz = huong ? huong[1] * h * nga : 0;
        branch(BT, [x, y, z], [x + lx, y + h, z + lz], 0.05, 0.03, n % 2 ? 0x6f8f45 : 0x7f9a4e, 5);
        for (let q = 0; q < 2; q++) { const f = rr(0.7, 0.98); BT.add(ICO, [0x4f7a3a, 0x5d8c3d, 0x466b34][(n + q) % 3], { p: [x + lx * f + rr(-0.3, 0.3), y + h * f, z + lz * f + rr(-0.3, 0.3)], s: [rr(0.6, 0.9), rr(0.2, 0.3), rr(0.6, 0.9)], r: [rr(-0.3, 0.3), rr(0, TAU), rr(-0.3, 0.3)], j: 0.12 }); }
      }
      n++;
    };
    for (const bac of [true, false]) {
      const sg = bac ? -1 : 1, zr = bac ? ZRB : ZRN, sau = bac ? ZRB - ZB : ZN - ZRN, huong = [0, -sg];
      for (let x = X0 + 0.35; x < X1 - 0.3; x += 0.58) for (let d = 0.45; d < 3.2; d += 0.58) { // dải sát rào: lưới 0,58 m xê dịch ngẫu nhiên, thân cao, ngả về lối
        const px = x + rr(-0.22, 0.22), pd = Math.max(0.42, d + rr(-0.2, 0.2)), pz = zr + sg * pd, s = rr(1.05, 1.35), nga = (0.035 + 0.075 * (1 - pd / 3.2)) * rr(0.6, 1.2);
        if (bac && cachTrong(px, pz) < 0.55) continue;
        them(px, pz, s, huong, nga);
      }
      for (let x = X0 + 0.6; x < X1 - 0.5; x += 0.95) for (let d = 3.45; d < sau - 0.6; d += 0.95) {  // phía sau: thưa hơn (≈ 1,1 thân/m²), đứng thẳng
        const px = x + rr(-0.36, 0.36), pz = zr + sg * (d + rr(-0.36, 0.36)), s = rr(0.9, 1.25);
        if (bac && cachTrong(px, pz) < 0.55) continue;
        them(px, pz, s, null, 0);
      }
    }
    V.than = n;
    if (BT.list.length) { const m = BT.mesh(G.mats.vc, { cast: true, receive: false }); m.name = 'rung-truc:truc'; scene.add(m); (G.trucCu || (G.trucCu = [])).push(m); }
    ICO.dispose();
  });

  // ---------- khoảng trống "Lắng nghe", phiến đá tên rừng ----------
  safe('lắng nghe', () => {
    const S = U.batch(), F = U.batch(), BIA = { ppu: 260, bg1: '#5a4a3a', bg2: '#3e3226', fg: '#f3e3c3' };
    for (let i = 0; i < 6; i++) box(S, NX + (i % 2 ? 0.06 : -0.06), 0.045, ZRB - 0.45 - i * 0.82, 1.0, 0.07, 0.6, i % 2 ? C.stoneL : 0xb9ae9b, { j: 0.05 }); // lối đá nhỏ từ lối chính vào
    cyl(F, NX, 0.03, NZ, RK - 0.1, RK - 0.1, 0.03, 0xb7b1a3, 20);                                                                                      // vòng sỏi
    const bz = NZ - RK + 0.15;                                                                                                                       // bia nhỏ ở mép bắc, mặt chữ quay về nam (ra lối vào)
    box(S, NX, 0.22, bz, 2.3, 0.44, 0.8, C.stoneD); box(S, NX, 0.94, bz, 1.9, 1.0, 0.34, C.stone); box(S, NX, 1.53, bz, 2.26, 0.18, 0.56, C.stoneD); box(S, NX, 1.68, bz, 2.02, 0.12, 0.4, C.ridge);
    addSign(['LẮNG NGHE', 'tiếng trúc, tiếng gió', 'tiếng lòng mình'], 1.7, 0.9, NX, 0.94, bz + 0.178, 0, BIA);
    col.box(NX - 1.15, bz - 0.4, NX + 1.15, bz + 0.4, 'stele');
    const gx = NX - RK + 0.45;                                                                                                                       // ghế đá ở mép tây, người ngồi nhìn về đông
    box(S, gx, 0.46, NZ, 0.52, 0.1, 1.7, C.stoneL); for (const s of [-0.62, 0.62]) box(S, gx, 0.21, NZ + s, 0.4, 0.42, 0.2, C.stoneD);
    col.box(gx - 0.3, NZ - 0.9, gx + 0.3, NZ + 0.9, 'bench');
    const tx = X0 - 0.55, tz = ZRN + 3.7;                                                                                                            // phiến đá "TỬ TRÚC LÂM" ở cửa rừng phía nam, mặt chữ quay về tây (ra cổng)
    box(S, tx, 0.3, tz, 0.3, 0.6, 1.9, C.stoneD); addSign(['TỬ TRÚC LÂM'], 1.7, 0.42, tx - 0.155, 0.33, tz, -Math.PI / 2, Object.assign({}, BIA, { ppu: 300 }));
    col.box(tx - 0.2, tz - 0.95, tx + 0.2, tz + 0.95, 'stele');
    if (S.list.length) { const m = S.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'rung-truc:than'; scene.add(m); }
    if (F.list.length) { const m = F.mesh(G.mats.vc, { cast: false, receive: true }); m.name = 'rung-truc:phang'; scene.add(m); }
    if (W.fireflyAreas) W.fireflyAreas.push({ x: (X0 + X1) / 2, z: ZT, r: 21 });
  });

  // ---------- vật cản, khối chắn máy quay ----------
  safe('vật cản', () => {
    const A = NX - 2.7, B = NX + 2.7, ZS = NZ - 2.7, ZM = NZ + 2.6;   // "căn phòng" quanh vòng sỏi: x A…B, z ZS…ZM
    const hop = [[X0, ZB, A, ZRB], [B, ZB, X1, ZRB], [A, ZB, B, ZS], [A, ZM, NX - LOI, ZRB], [NX + LOI, ZM, B, ZRB], [X0, ZRN, X1, ZN]];
    for (const [x0, z0, x1, z1] of hop) {
      col.box(x0, z0, x1, z1, 'bamboo');
      if (G.cam && G.cam.blockers) G.cam.blockers.push(new THREE.Box3(new THREE.Vector3(x0, 0, z0), new THREE.Vector3(x1, 11, z1)));
    }
    for (const x of [A, B]) for (const z of [ZS, ZM]) col.circle(x, z, 1.0, 'bamboo');   // bốn góc phòng có trúc mọc
  });

  // ---------- dẫn đường, điểm dừng, tên nơi chốn ----------
  safe('dẫn đường', () => {
    G.nav.add(NX, ZT - 0.9, 'qavTrucCua'); G.nav.add(NX, ZRB - 2.7, 'qavTruc1'); G.nav.add(NX, NZ + 1.2, 'qavLangNghe'); G.nav.built = false;
    if (W.places) W.places.push({ label: 'Rừng trúc', desc: 'Lối đi giữa hai hàng trúc cao; lối đá nhỏ rẽ vào phiến đá "Lắng nghe"', icon: 'lotus', x: NX, z: NZ + 1.2 });
    if (!G.poi || !G.ui || !G.ui.panel) return;
    G.poi.add({ id: 'qav-lang-nghe', label: 'Rừng trúc – Lắng nghe', icon: 'lotus', x: NX, z: NZ + 1.0, r: 2.0, desc: 'Ngồi nghe tiếng trúc',
      onAction: () => {
        const body = U.el('div');
        for (const t of ['Danh hiệu Quan Thế Âm có nghĩa là người lắng nghe tiếng kêu của thế gian. Trong tranh tượng, Ngài thường ngồi giữa rừng trúc tía (Tử Trúc Lâm).',
          'Ngồi lại đây một lát, nghe tiếng trúc và tiếng gió. Lắng nghe người khác cho trọn vẹn cũng là một cách giúp người.',
          'Hết lối rừng trúc là hồ Cam Lồ; qua hồ, bậc đá dẫn lên Quan Âm Các trên núi.']) body.append(U.el('p', 'small', t));
        G.ui.panel({ title: 'Rừng trúc', body, actions: [{ label: 'Đóng', primary: true, onClick: (close) => close() }] });
      } });
  });

  // ghi công tác giả ảnh hàng rào (CC BY 4.0) ở cuối bảng Cài đặt, khi ảnh thật đang dùng
  if (G.events && G.events.on) G.events.on('ui:settings', (box2) => {
    if (!box2 || !box2.appendChild || !V.credit) return;
    const p = U.el('p', 'muted small', V.credit.text + ' ');
    [['Xem mô hình gốc', V.credit.href], ['Giấy phép CC BY 4.0', V.credit.licence]].forEach(([label, href], i) => {
      const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px';
      if (i) p.append(' · ');
      p.append(a);
    });
    box2.appendChild(p);
  });
}
