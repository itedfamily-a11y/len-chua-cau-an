// =====================================================================
//  SEN HỒ CAM LỒ (VƯỜN QUAN ÂM) — LÁ, HOA, NỤ, GƯƠNG SEN THEO MÔ HÌNH 3D (2026-12-03)
//  Chủ chùa: "Còn rất nhiều hiệu ứng ở đây vẫn là các khối ... sao cho vườn quan âm chân thật nhìn 3D sống động hơn".
//  Sen hồ Cam Lồ trước là đĩa chín cạnh và hoa bảy chóp nhọn. Nay dùng lại ĐÚNG mô hình sen của hồ vườn sau (19-sen-ho.js):
//  "Lotus" của 寅虎 (yinhu) trên Sketchfab, CC BY 4.0, tệp assets/mo-hinh/sen-ho.glb (máy tính) / sen-ho-nhe.glb (máy cảm ứng, đồ hoạ thấp) —
//  không thêm tệp nào. Bốn lưới trong tệp: la (lá tròn, đường kính 1), hoa (bông nở, đường kính 1), nu (nụ, cao 1), dai (gương sen, đường kính 1).
//  CHỖ ĐẶT đọc ở G.world.quanAmVien.sen (19-quan-am-vien.js ghi, toạ độ thế giới): { y: mặt nước, hoa: số lá đầu danh sách có hoa, pads: [{ x, z, r }], luoi }.
//    - Lá nổi: mỗi chỗ một lá ép dẹp nằm trên mặt nước, rộng hơn đĩa cũ một chút.
//    - Hoa: SEN.hoa lá đầu, mỗi lá một bông trên cuống cao 0,4–0,75 m; hai phần ba ngả trắng (hồ Cam Lồ là hồ sen trắng), còn lại hồng.
//    - Nụ, gương sen: các lá kế tiếp. Lá vươn cao: CFG.cao lá lấy từ cuối danh sách, trên cuống 0,35–0,85 m.
//  Mỗi loại một InstancedMesh (lá, hoa, nụ, gương, cuống), một chất liệu tô màu theo đỉnh. Máy quay cách hồ quá CFG.xa mét thì ẩn cả nhóm.
//  Sen dựng bằng mã (lưới 'qav:sen') là bản dự phòng: ẩn khi mô hình hiện. Vật cản, phiến đá bước, quầng sáng trên hoa không đổi.
//  Tải khi người chơi vào trong CFG.near mét quanh hồ (qua W.ext.taiGLB nếu có: chung một lần tải với nơi khác dùng cùng tệp); máy bật "tiết kiệm dữ liệu"
//  thì không tải. Lỗi: giữ sen dựng bằng mã, một dòng console.warn; lỗi tải thử lại một lần sau 45 giây bằng bản nhẹ.
//  Trạng thái: G.world.senCamLo = { state: 'idle' | 'loading' | 'ready' | 'failed' | 'skipped', url, error, tris, counts, credit, show(bool), grp }.
//  Ghi công: nếu đoạn ghi công sen của hồ vườn sau (G.senHo.credit) chưa hiện thì thêm một đoạn riêng ở cuối bảng Cài đặt.
// =====================================================================
function installSenCamLo(G) {
  const { THREE, util: U, world: W, scene } = G;
  const V = W && W.quanAmVien, SEN = V && V.sen;
  if (!SEN || !SEN.pads || !SEN.pads.length || !V.ho || !G.onUpdate || W.senCamLo) return;
  const WY = +SEN.y || 0, CX = V.ho.x, CZ = V.ho.z, code = scene.getObjectByName(SEN.luoi || 'qav:sen') || null;
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);
  const CFG = {
    url: 'assets/mo-hinh/sen-ho-nhe.glb', urlHi: 'assets/mo-hinh/sen-ho.glb',
    near: 95,            // m quanh hồ: vào trong chừng này thì tải
    xa: 150,             // m: máy quay xa hồ hơn chừng này thì ẩn sen
    padY: 0.022,         // lá nổi: đáy lá trên mặt nước
    padRelief: 0.03,     // lá nổi: độ gợn tối đa sau khi ép dẹp (m)
    padWide: 1.15,       // lá nổi rộng hơn đĩa cũ (đĩa cũ bán kính r)
    cao: 14, nu: 12, dai: 8, // số lá vươn cao, nụ, gương sen (bản nhẹ: một nửa)
    stem: [0.38, 0.52, 0.2], // màu cuống (sRGB)
    retryAfter: 45,      // giây
  };
  const CREDIT = {
    text: 'Lá sen, hoa sen, nụ và gương sen trong hồ Cam Lồ là mô hình 3D "Lotus" của 寅虎 (yinhu) trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (tách từng phần, giảm số mặt, dựng lại nhị và cuống).',
    href: 'https://sketchfab.com/3d-models/lotus-a96bda0564d34674acc0431d32aad81a',
    licence: 'https://creativecommons.org/licenses/by/4.0/',
  };
  const S = (W.senCamLo = { state: 'idle', url: null, error: null, tris: 0, tries: 0, next: 0, counts: null, credit: null, show: null, grp: null, shown: false });
  let Loader = null, now = 0;

  function place(gltf, small) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const part = (name) => {
      const o = root.getObjectByName(name);
      if (!o || !o.isMesh || !o.geometry || !o.geometry.attributes.position) throw new Error('mô hình thiếu lưới "' + name + '"');
      const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld);          // bản sao riêng: tệp có thể đang dùng chung với nơi khác
      if (!g.attributes.color) throw new Error('lưới "' + name + '" không có màu đỉnh');
      if (!g.attributes.normal) g.computeVertexNormals();
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
      g.computeBoundingBox(); g.computeBoundingSphere();
      return g;
    };
    const gLa = part('la'), gHoa = part('hoa'), gNu = part('nu'), gDai = part('dai');
    const gThan = new THREE.CylinderGeometry(0.8, 1, 1, 5, 1, true); gThan.translate(0, 0.5, 0);   // cuống: ống năm cạnh, đáy y 0, đỉnh y 1
    { const c = new THREE.Color().setRGB(CFG.stem[0], CFG.stem[1], CFG.stem[2], THREE.SRGBColorSpace), n = gThan.attributes.position.count, a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const k = 0.8 + 0.25 * gThan.attributes.position.getY(i); a[i * 3] = c.r * k; a[i * 3 + 1] = c.g * k; a[i * 3 + 2] = c.b * k; }
      gThan.setAttribute('color', new THREE.BufferAttribute(a, 3)); gThan.deleteAttribute('uv'); }
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });

    // ---------- chỗ đặt (số ngẫu nhiên cố định: ai chơi cũng thấy cùng một hồ sen) ----------
    const r = U.rng ? U.rng(5127) : Math.random, TAU = Math.PI * 2, rr = (a, b) => a + (b - a) * r();
    const pads = SEN.pads, nH = Math.min(SEN.hoa | 0, pads.length), nua = small ? 0.5 : 1;
    const nNu = Math.min(Math.round(CFG.nu * nua), Math.max(0, pads.length - nH)), nDai = Math.min(Math.round(CFG.dai * nua), Math.max(0, pads.length - nH - nNu));
    const L = [], H = [], N = [], D = [], T = [];   // lá, hoa, nụ, gương, cuống: { x, y, z, sx, sy, sz, rx, ry, rz, c: [r, g, b] }
    const laLo = gLa.boundingBox.min.y, laRelief = Math.max(1e-4, gLa.boundingBox.max.y - laLo);
    for (const p of pads) { // lá nổi
      const d = 2 * p.r * CFG.padWide, sy = Math.min(d, CFG.padRelief / laRelief), k = rr(0.86, 1.12);
      L.push({ x: p.x, y: WY + CFG.padY - laLo * sy, z: p.z, sx: d, sy, sz: d, rx: 0, ry: r() * TAU, rz: 0, c: [k, k * rr(0.97, 1.05), k * 0.92] });
    }
    const stem = (x, z, h, rad) => T.push({ x, y: WY - 0.04, z, sx: rad, sy: h + 0.04, sz: rad, rx: 0, ry: r() * TAU, rz: 0, c: [1, 1, 1] });
    const beside = (p, d0, d1) => { const a = r() * TAU, d = rr(d0, d1); return [p.x + Math.cos(a) * d, p.z + Math.sin(a) * d]; };
    pads.slice(0, nH).forEach((p, i) => { // hoa: hai phần ba ngả trắng
      const [x, z] = beside(p, 0.1, 0.24), h = rr(0.4, 0.75), d = rr(0.44, 0.6), w = i % 3 ? rr(0.75, 1.0) : rr(0, 0.25);
      H.push({ x, y: WY + h, z, sx: d, sy: d, sz: d, rx: rr(-0.14, 0.14), ry: r() * TAU, rz: rr(-0.14, 0.14), c: [1 + w * 0.1, 1 + w * 0.5, 1 + w * 0.42] });
      stem(x, z, h, 0.016);
    });
    pads.slice(nH, nH + nNu).forEach((p) => { // nụ
      const [x, z] = beside(p, 0.1, 0.2), h = rr(0.4, 0.85), s = rr(0.26, 0.34);
      N.push({ x, y: WY + h, z, sx: s, sy: s, sz: s, rx: rr(-0.16, 0.16), ry: r() * TAU, rz: rr(-0.16, 0.16), c: [1.04, 1.25, 1.2] });
      stem(x, z, h, 0.013);
    });
    pads.slice(nH + nNu, nH + nNu + nDai).forEach((p) => { // gương sen, hơi cúi
      const [x, z] = beside(p, 0.12, 0.26), h = rr(0.5, 0.8), d = rr(0.2, 0.26), a = r() * TAU, t = rr(0.25, 0.5);
      D.push({ x, y: WY + h, z, sx: d, sy: d, sz: d, rx: Math.cos(a) * t, ry: r() * TAU, rz: Math.sin(a) * t, c: [1, 1, 1] });
      stem(x, z, h, 0.016);
    });
    for (let i = 0, n = Math.round(CFG.cao * nua); i < n; i++) { // lá vươn cao: cạnh các lá cuối danh sách
      const p = pads[pads.length - 1 - i * 2]; if (!p) break;
      const [x, z] = beside(p, 0.2, 0.4), h = rr(0.35, 0.85), d = rr(0.75, 1.1), k = rr(0.9, 1.1);
      L.push({ x, y: WY + h, z, sx: d, sy: d, sz: d, rx: rr(-0.22, 0.22), ry: r() * TAU, rz: rr(-0.22, 0.22), c: [k, k, k * 0.95] });
      stem(x, z, h, 0.018);
    }

    const grp = new THREE.Group(); grp.name = 'senCamLo'; grp.matrixAutoUpdate = false;
    const dummy = new THREE.Object3D(), col = new THREE.Color();
    const batch = (name, geo, list, shadow) => {
      if (!list.length) return 0;
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((q, i) => {
        dummy.position.set(q.x, q.y, q.z); dummy.rotation.set(q.rx, q.ry, q.rz, 'YXZ'); dummy.scale.set(q.sx, q.sy, q.sz); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix);
        im.setColorAt(i, col.setRGB(q.c[0], q.c[1], q.c[2]));
      });
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere();
      im.castShadow = false; im.receiveShadow = !!shadow; im.matrixAutoUpdate = false; im.name = 'senCamLo:' + name;
      grp.add(im);
      return list.length * ((geo.index ? geo.index.count : geo.attributes.position.count) / 3);
    };
    S.tris = Math.round(batch('la', gLa, L, true) + batch('hoa', gHoa, H) + batch('nu', gNu, N) + batch('dai', gDai, D) + batch('than', gThan, T));
    S.counts = { la: L.length, hoa: H.length, nu: N.length, dai: D.length, than: T.length };
    scene.add(grp); S.grp = grp;
    S.show = (on) => { // true: sen mô hình; false: sen dựng bằng mã (để so sánh / gỡ lỗi)
      S.shown = !!on; grp.visible = S.shown; if (code) code.visible = !S.shown;
      S.credit = S.shown ? CREDIT : null;
    };
    S.show(true);
  }

  async function load() {
    S.state = 'loading'; S.tries++;
    const small = S.tries > 1 || nhe();                                                  // lần thử lại: bản nhẹ
    S.url = small ? CFG.url : CFG.urlHi;
    try {
      let gltf;
      if (W.ext && typeof W.ext.taiGLB === 'function') {
        try { gltf = await W.ext.taiGLB(S.url); } catch (e) { if (e && e.khongThuLai) S.tries = 99; throw e; }
      } else {
        if (!Loader) {
          try { Loader = (await import('three/addons/loaders/GLTFLoader.js')).GLTFLoader; } catch (e) { S.tries = 99; throw e; }
          if (!Loader) { S.tries = 99; throw new Error('addon không có GLTFLoader'); }
        }
        gltf = await new Loader().loadAsync(S.url);
      }
      try { place(gltf, small); } catch (e) { S.tries = 99; throw e; }
      S.state = 'ready'; S.error = null;
    } catch (e) {
      S.error = (e && e.message) || String(e);
      if (S.tries < 2) { S.state = 'idle'; S.next = now + CFG.retryAfter; }
      else { S.state = 'failed'; console.warn('[sen hồ Cam Lồ] không tải được mô hình sen — giữ sen dựng bằng mã: ' + S.error); }
    }
  }

  const near2 = CFG.near * CFG.near, xa2 = CFG.xa * CFG.xa, cp = G.camera.position;
  G.onUpdate((dt, t) => {
    now = t || 0;
    if (S.grp && S.shown) { const dx = cp.x - CX, dz = cp.z - CZ; S.grp.visible = dx * dx + dz * dz < xa2; }   // xa hồ: khỏi vẽ
    if (S.state !== 'idle' || now < S.next) return;
    const P = G.player; if (!P || !P.pos) return;
    const dx = P.pos.x - CX, dz = P.pos.z - CZ;
    if (dx * dx + dz * dz > near2) return;
    const conn = navigator.connection;
    if (conn && conn.saveData) { S.state = 'skipped'; return; }                           // máy bật "tiết kiệm dữ liệu": giữ sen dựng bằng mã
    load();
  }, 59);
  // ảnh chụp từ trên cao cho bản đồ 2D: hiện sen dù máy quay chính đang ở xa
  if (G.events && G.events.on) {
    G.events.on('snapshot:before', () => { if (S.grp && S.shown) S.grp.visible = true; });
    // ghi công tác giả (CC BY 4.0) ở cuối bảng Cài đặt; hồ vườn sau đã ghi cùng mô hình thì thôi
    G.events.on('ui:settings', (box) => {
      if (!box || !box.appendChild || !S.credit || (G.senHo && G.senHo.credit)) return;
      const p = U.el('p', 'muted small', S.credit.text + ' ');
      [['Xem mô hình gốc', S.credit.href], ['Giấy phép CC BY 4.0', S.credit.licence]].forEach(([label, href], i) => {
        const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px';
        if (i) p.append(' · ');
        p.append(a);
      });
      box.appendChild(p);
    });
  }
}
