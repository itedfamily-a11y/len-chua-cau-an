// =====================================================================
//  RỪNG TRÚC VƯỜN QUAN ÂM — TRÚC THEO MÔ HÌNH 3D (2026-12-02)
//  Chủ chùa gửi file "Sagano Bamboo Forest" của Asadawut.Kaewma trên Sketchfab, giấy phép CC BY 4.0, và bảo: "Thay rừng trúc bằng trúc GLB này".
//  File gốc là cả một cánh rừng trúc (1 056 thân, tán lá dùng chung, 12 MB). File trong game lấy ra sáu cây (bản nhẹ: bốn cây):
//      assets/mo-hinh/truc-sagano.glb      (170 KB)  mỗi dáng hai mức: g = thân ống 6 cạnh + 13 cụm lá 8 mặt, x = thân 4 cạnh + cụm lá 2 mặt
//      assets/mo-hinh/truc-sagano-nhe.glb  (44 KB)   máy cảm ứng / đồ hoạ thấp: chỉ mức x (thân 5 cạnh, 9 cụm lá)
//  Thân dựng lại thành ống tròn (thân gốc là lăng trụ ba cạnh), ảnh thân và ảnh lá nâng sáng (ảnh gốc rất tối), thu nhỏ 0,42 lần:
//  thân 20 m của rừng thật còn 6,6–9,2 m cho vừa vườn. Lệnh dựng file: tests-local/truc-tools/truc-lam.mjs.
//  Chỗ đặt KHÔNG đổi: 32 khóm của rừng trúc (19-quan-am-vien.js ghi tâm từng khóm vào G.trucDat = [{ x, y, z, seed }], toạ độ thế giới sau khi vườn dời chỗ).
//  Mỗi khóm 6–8 thân, gốc nằm trong vòng 0,5 m quanh tâm (vật cản của khóm vẫn là vòng tròn bán kính 0,6 m), thân giữa đứng thẳng, các thân ngoài
//  ngả ra ngoài; số thân, dáng, độ cao lấy theo seed của khóm nên ai chơi cũng thấy cùng một rừng trúc. Vật cản, lối đi, đom đóm, tên nơi chốn không đổi.
//  Mỗi dáng × mức × phần là một InstancedMesh; cả rừng đổi mức cùng lúc theo khoảng cách từ máy quay tới mép rừng (CFG.gan).
//  2026-12-02 (cùng ngày): rừng trúc dời ra LỐI VÀO vườn (19-rung-truc.js) và trồng theo kiểu rừng Sagano — hàng trong G.trucDat có don = 1 là một THÂN LẺ
//  ({ x, y, z, seed, don, s, huong: [dx, dz], nga, thua }): đứng đúng chỗ, cỡ s, ngả về huong một góc nga; ~1 450 thân (bản nhẹ bỏ hàng thua = 1, còn một nửa).
//  Vì số thân nhiều gấp năm, mức chi tiết nay xét TỪNG THÂN: thân cách máy quay dưới CFG.gan (40 m) vẽ ở mức g, xa hơn ở mức x; máy quay đi quá CFG.buoc mới xét lại
//  (chép ma trận sang lưới của mức tương ứng, đổi .count). Hàng không có don vẫn là khóm 6–8 thân như trước (hiện không còn nơi nào ghi khóm).
//  Thân và lá đung đưa nhẹ trong gió (dời đỉnh trong shader, ngọn lệch chừng 10–15 cm); máy bật "giảm chuyển động" thì đứng yên.
//  Trúc dựng bằng mã (lưới 'qav:truc', G.trucCu) là bản dự phòng: ẩn khi mô hình hiện.
//  Tải 2 giây sau khi game chạy; máy bật "tiết kiệm dữ liệu" thì không tải. Lỗi: giữ trúc dựng bằng mã, một dòng console.warn;
//  lỗi tải file thử lại một lần sau 45 giây (bằng bản nhẹ).
//  Trạng thái: G.world.trucMoHinh = { state: 'idle' | 'loading' | 'ready' | 'failed' | 'skipped', url, small, error, count, tris, lv, show(bool), lod(force, at), credit, cfg }.
//  Ghi công tác giả ở cuối bảng Cài đặt khi trúc mô hình đang hiện.
//  CHƯA thay: bụi tre ngoài tường và quanh làng (05-world.js, 13-scenery.js), hai góc trúc ở vườn sau chùa (19-vuon-sau.js) — vẫn dựng bằng mã.
// =====================================================================
function installTrucMoHinh(G) {
  const { THREE, util: U, world: W, scene } = G;
  const DAT = G.trucDat, CU = G.trucCu || [];
  if (!DAT || !DAT.length || !G.onUpdate || !W) return;
  const TAU = Math.PI * 2;

  const CFG = {
    url: 'assets/mo-hinh/truc-sagano.glb', urlNhe: 'assets/mo-hinh/truc-sagano-nhe.glb',
    start: 2.0,            // giây sau khi game chạy thì bắt đầu tải
    retryAfter: 45,        // giây; lần thử lại dùng bản nhẹ
    gan: 40, buoc: 2.5,    // 2026-12-02: mức chi tiết xét TỪNG THÂN — thân cách máy quay dưới gan mét dùng mức g, xa hơn dùng mức x; máy quay đi quá buoc mét mới xét lại (trước: cả rừng đổi cùng lúc ở 40 m)
    than: [6, 8],          // số thân mỗi khóm (ít nhất, nhiều nhất)
    toa: 0.5,              // m: gốc thân cách tâm khóm xa nhất (vật cản của khóm là vòng tròn bán kính 0,6 m)
    co: [0.78, 1.12],      // mỗi thân cao thấp khác nhau: hệ số co giãn
    mau: { 'than-truc': [1, 1, 1], 'la-truc': [1.1, 1.15, 1.05] }, // hệ số nhân màu ảnh (ảnh đã nâng sáng sẵn trong file)
    cat: 0.3,              // ngưỡng cắt alpha của lá
    gio: 0.0016,           // đung đưa: ngọn lệch ≈ gio × (độ cao)² mét (0 = đứng yên)
  };
  const CREDIT = {
    text: 'Trúc trong rừng trúc ở lối vào vườn Quan Âm là mô hình 3D "Sagano Bamboo Forest" của Asadawut.Kaewma trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (tách sáu cây khỏi cảnh rừng, dựng lại thân thành ống tròn, lược bớt cụm lá, chỉnh pháp tuyến lá, nâng sáng và ghép ảnh bề mặt, thu nhỏ).',
    href: 'https://sketchfab.com/3d-models/sagano-bamboo-forest-bb3928c27f73482cab8810f21e821a6c',
    licence: 'https://creativecommons.org/licenses/by/4.0/', // CC BY 4.0: nêu tên tác giả, nguồn, giấy phép (kèm đường dẫn) và việc đã chỉnh sửa
  };
  const S = (W.trucMoHinh = { state: 'idle', url: CFG.url, small: false, error: null, tris: 0, count: 0, lv: null, tries: 0, next: CFG.start, show: null, lod: null, credit: null, shown: false, cfg: CFG });
  let Loader = null, now = 0;
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);
  const dungYen = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const uT = { value: 0 }, uK = { value: dungYen ? 0 : CFG.gio };

  // ---------- đặt trúc: gltf → các InstancedMesh ----------
  function place(gltf) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const aniso = Math.min(4, G.renderer.capabilities.getMaxAnisotropy());

    // 1. mục lục: idx[dang] = { u (extras), g: { than, la }, x: { than, la } }; vật liệu theo tên trong file
    const idx = {}, mats = new Map();
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.index || !o.geometry.attributes.position) return;
      const u = o.userData || {};
      if (!u.dang || (u.muc !== 'g' && u.muc !== 'x') || (u.phan !== 'than' && u.phan !== 'la')) return;
      const src = o.material, name = (src && src.name) || 'khac';
      if (!mats.has(name)) {
        if (!src || !src.map || !src.map.image) throw new Error('mô hình trúc thiếu ảnh bề mặt: ' + name);
        src.map.anisotropy = aniso; src.map.needsUpdate = true;
        const la = u.phan === 'la', k = CFG.mau[name] || [1, 1, 1];
        const m = new THREE.MeshLambertMaterial({ map: src.map, alphaTest: la ? CFG.cat : 0, side: la ? THREE.DoubleSide : THREE.FrontSide });
        m.color.setRGB(k[0], k[1], k[2]); m.name = 'truc:' + name;
        m.onBeforeCompile = (sh) => {
          sh.uniforms.trT = uT; sh.uniforms.trK = uK;
          // gió: đỉnh càng cao lệch càng nhiều (theo bình phương độ cao), mỗi thân một nhịp riêng lấy từ chỗ đứng; thân và lá cùng công thức nên lá không rời thân
          sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float trT;\nuniform float trK;').replace('#include <begin_vertex>', [
            '#include <begin_vertex>',
            '#ifdef USE_INSTANCING',
            '\tfloat trP = instanceMatrix[3][0] * 0.61 + instanceMatrix[3][2] * 0.47;',
            '#else',
            '\tfloat trP = 0.0;',
            '#endif',
            '\tfloat trH = max( position.y, 0.0 );',
            '\tfloat trA = trK * trH * trH;',
            '\ttransformed.x += trA * ( sin( trT * 0.83 + trP ) + 0.35 * sin( trT * 1.9 + trP * 1.7 ) );',
            '\ttransformed.z += trA * ( 0.8 * cos( trT * 0.67 + trP * 1.3 ) + 0.3 * sin( trT * 2.3 + trP * 0.6 ) );',
            la ? '\ttransformed.y += trK * 9.0 * sin( trT * 2.7 + position.x * 3.1 + position.z * 2.3 + trP );' : '',
          ].join('\n'));
          // lá hai mặt: không lật pháp tuyến ở mặt sau, hai mặt sáng như nhau (pháp tuyến đã chỉnh hướng ra ngoài tán trong file)
          if (la) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n\tnormal = normalize( vNormal );');
        };
        m.customProgramCacheKey = () => 'truc-' + (la ? 'la' : 'than');
        mats.set(name, m);
      }
      const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld);
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) throw new Error('lưới "' + o.name + '" không có toạ độ ảnh');
      const d = idx[u.dang] || (idx[u.dang] = { u, g: null, x: null });
      (d[u.muc] || (d[u.muc] = {}))[u.phan] = { geo: g, mat: mats.get(name), tris: g.index.count / 3 };
    });
    const du = (d, muc) => !!(d[muc] && d[muc].than && d[muc].la);
    const dangs = Object.keys(idx).filter((k) => du(idx[k], 'x')).sort();
    if (!dangs.length) throw new Error('mô hình trúc không có dáng nào đủ thân và lá');
    const coG = dangs.every((k) => du(idx[k], 'g'));                                   // bản nhẹ không có mức g
    const lech = (k) => { const n = idx[k].u.nghieng || [0, 0]; return Math.hypot(+n[0] || 0, +n[1] || 0); };
    const thang = dangs.reduce((a, b) => (lech(a) <= lech(b) ? a : b));                // dáng đứng thẳng nhất: thân giữa khóm

    // 2. chỗ đứng từng thân (tất định theo seed của khóm)
    // 2026-12-02: hàng trong G.trucDat có don = 1 là MỘT THÂN LẺ của rừng trúc lối vào (19-rung-truc.js): đứng đúng chỗ (x, z), cỡ t.s, ngả về hướng t.huong
    // một góc t.nga (rad) để tán khép lại trên lối; hàng có thua = 1 bị bỏ ở bản nhẹ (điện thoại, máy yếu). Hàng không có don vẫn là khóm 6–8 thân như cũ.
    const list = {}; dangs.forEach((k) => (list[k] = []));
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const t of DAT) {
      if (!Number.isFinite(t.x) || !Number.isFinite(t.z)) continue;
      const r = U.rng((t.seed | 0) * 13 + 5), rr = (a, b) => a + (b - a) * r();
      if (t.don) {
        if (t.thua && !coG) continue;
        const dang = dangs[Math.floor(r() * dangs.length) % dangs.length], ng = idx[dang].u.nghieng || [0, 0], h = Array.isArray(t.huong) ? t.huong : null;
        const yaw = h && lech(dang) > 0.15 ? Math.atan2(+ng[1], +ng[0]) - (Math.atan2(h[1], h[0]) + rr(-0.5, 0.5)) : r() * TAU;
        list[dang].push({ x: t.x, y: t.y || 0, z: t.z, yaw, s: (+t.s || 1) * rr(0.94, 1.06), h: h && t.nga ? h : null, nga: +t.nga || 0 });
      } else {
        const n = CFG.than[0] + Math.floor(r() * (CFG.than[1] - CFG.than[0] + 1)), a0 = r() * TAU, goc = [];
        for (let k = 0; k < n; k++) {
          let a = 0, x = 0, z = 0, lan = 0;
          do { a = a0 + ((k + rr(-0.3, 0.3)) / n) * TAU; const d = k === 0 ? rr(0, 0.1) : rr(0.2, CFG.toa); x = Math.cos(a) * d; z = Math.sin(a) * d; } while (++lan < 8 && goc.some((q) => Math.hypot(q[0] - x, q[1] - z) < 0.17));
          goc.push([x, z]);
          const dang = k === 0 ? thang : dangs[Math.floor(r() * dangs.length) % dangs.length], ng = idx[dang].u.nghieng || [0, 0];
          // thân ngả ra ngoài khóm: xoay sao cho hướng nghiêng của dáng trùng hướng từ tâm khóm ra gốc thân (lệch ngẫu nhiên ±0,7 rad)
          const yaw = lech(dang) > 0.15 ? Math.atan2(+ng[1], +ng[0]) - (a + rr(-0.7, 0.7)) : r() * TAU;
          const s = rr(CFG.co[0], CFG.co[1]) * (k === 0 ? 1.06 : 1) * (+t.s || 1); // 2026-12-11: khóm có thể mang cỡ s (tre làng 13-scenery, 05-world: 0,6)
          list[dang].push({ x: t.x + x, y: t.y || 0, z: t.z + z, yaw, s, h: null, nga: 0 });
        }
      }
      x0 = Math.min(x0, t.x); x1 = Math.max(x1, t.x); z0 = Math.min(z0, t.z); z1 = Math.max(z1, t.z);
    }
    const CX = (x0 + x1) / 2, CZ = (z0 + z1) / 2, RR = Math.hypot(x1 - x0, z1 - z0) / 2 + 3;   // vòng tròn bao cả rừng (tán vươn ra ngoài gốc chừng 3 m)

    // 3. InstancedMesh: mỗi dáng × mức × phần. Ma trận từng thân giữ sẵn trong N.M; mỗi lần xét mức chi tiết chỉ chép ma trận sang lưới mức g hoặc mức x
    const hold = new THREE.Group(); hold.name = 'trucMoHinh';
    const dummy = new THREE.Object3D(), qY = new THREE.Quaternion(), qN = new THREE.Quaternion(), truc = new THREE.Vector3(), LEN = new THREE.Vector3(0, 1, 0);
    const NHOM = [];
    let trisX = 0, count = 0;
    for (const dang of dangs) {
      const L = list[dang]; if (!L.length) continue;
      const n = L.length, M = new Float32Array(16 * n), P = new Float32Array(2 * n);
      L.forEach((q, i) => {
        qY.setFromAxisAngle(LEN, q.yaw);
        if (q.h) { truc.set(q.h[1], 0, -q.h[0]).normalize(); qN.setFromAxisAngle(truc, q.nga); qY.premultiply(qN); }   // ngả cả thân về hướng h (trục quay nằm ngang, vuông góc với h)
        dummy.position.set(q.x, q.y, q.z); dummy.quaternion.copy(qY); dummy.scale.setScalar(q.s); dummy.updateMatrix(); dummy.matrix.toArray(M, i * 16);
        P[2 * i] = q.x; P[2 * i + 1] = q.z;
      });
      const N = { n, M, P, g: [], x: [], tg: 0, tx: 0 };
      for (const muc of coG ? ['g', 'x'] : ['x']) for (const phan of ['than', 'la']) {
        const D = idx[dang][muc][phan], im = new THREE.InstancedMesh(D.geo, D.mat, n);
        im.instanceMatrix.array.set(M); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere();                   // quả cầu bao tính một lần với đủ mọi thân
        if (coG) im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        im.castShadow = true; im.receiveShadow = phan === 'than'; im.matrixAutoUpdate = false; im.name = 'truc:' + dang + ':' + muc + ':' + phan;
        hold.add(im); N[muc].push(im);
        if (muc === 'g') N.tg += D.tris; else N.tx += D.tris;
      }
      NHOM.push(N); count += n; trisX += N.tx * n;
    }
    if (!count) throw new Error('không đặt được thân trúc nào');

    // 4. mức chi tiết theo từng thân: thân gần máy quay (dưới CFG.gan) vẽ ở mức g, còn lại mức x. Bóng đổ không dựng lại khi đổi mức (hai mức cùng dáng)
    const cp = G.camera.position; let lx = 1e9, lz = 1e9;
    S.lod = (force, at) => { // at: vị trí khác máy quay chính (máy quay chụp ảnh chia sẻ)
      const p = at || cp;
      if (!coG) { if (S.lv !== 'x') { S.lv = 'x'; S.gan = 0; S.tris = trisX; } return; }
      if (!force && Math.abs(p.x - lx) + Math.abs(p.z - lz) < CFG.buoc) return;
      lx = p.x; lz = p.z;
      const R = CFG.gan;
      if (!force && S.gan === 0 && Math.hypot(p.x - CX, p.z - CZ) > RR + R) return;      // còn xa cả rừng và mọi thân đang ở mức x: khỏi xét
      const R2 = R * R; let tris = 0, gan = 0;
      for (const N of NHOM) {
        let a = 0, b = 0;
        for (let i = 0; i < N.n; i++) {
          const dx = N.P[2 * i] - p.x, dz = N.P[2 * i + 1] - p.z, src = N.M.subarray(16 * i, 16 * i + 16);
          if (dx * dx + dz * dz < R2) { for (const im of N.g) im.instanceMatrix.array.set(src, 16 * a); a++; } else { for (const im of N.x) im.instanceMatrix.array.set(src, 16 * b); b++; }
        }
        for (const im of N.g) { im.count = a; im.visible = a > 0; im.instanceMatrix.needsUpdate = true; }
        for (const im of N.x) { im.count = b; im.visible = b > 0; im.instanceMatrix.needsUpdate = true; }
        tris += a * N.tg + b * N.tx; gan += a;
      }
      S.gan = gan; S.tris = tris; S.lv = gan ? 'g' : 'x';
    };
    S.gan = -1; S.lod(true);
    scene.add(hold); hold.updateMatrixWorld(true);
    S.show = (on) => { // true: trúc mô hình; false: trúc dựng bằng mã (để so sánh / gỡ lỗi)
      on = !!on; hold.visible = on;
      for (const m of CU) m.visible = !on;
      S.shown = on; S.credit = on ? CREDIT : null;
      G.renderer.shadowMap.needsUpdate = true;
    };
    S.show(true);
    for (const m of CU) if (m.geometry) m.geometry.dispose();                          // trả bộ nhớ đồ hoạ của trúc cũ; hiện lại thì Three.js tự đẩy lên lại
    S.count = count; S.hold = hold; S.tam = { x: CX, z: CZ, r: RR }; S.trisMuc = { g: NHOM.reduce((t, N) => t + N.tg * N.n, 0), x: trisX };
  }

  async function load() {
    S.state = 'loading'; S.tries++;
    try {
      if (!Loader) {
        try { Loader = (await import('three/addons/loaders/GLTFLoader.js')).GLTFLoader; } catch (e) { S.tries = 99; throw e; }
        if (!Loader) { S.tries = 99; throw new Error('addon không có GLTFLoader'); }
      }
      S.small = S.tries > 1 || nhe();                                                  // lần thử lại: bản nhẹ
      S.url = S.small ? CFG.urlNhe : CFG.url;
      const gltf = await new Loader().loadAsync(S.url);
      try { place(gltf); } catch (e) { S.tries = 99; throw e; }
      S.state = 'ready'; S.error = null;
    } catch (e) {
      S.error = (e && e.message) || String(e);
      if (S.tries < 2) { S.state = 'idle'; S.next = now + CFG.retryAfter; }
      else { S.state = 'failed'; console.warn('[trúc] không tải được mô hình trúc — giữ trúc dựng bằng mã: ' + S.error); }
    }
  }
  G.onUpdate((dt, t) => {
    now = t || 0;
    if (S.state === 'ready') { if (S.shown) { uT.value = now; if (S.lod) S.lod(false); } return; } // sau máy quay (thứ tự 50)
    if (S.state !== 'idle' || now < S.next) return;
    const conn = navigator.connection;
    if (conn && conn.saveData) { S.state = 'skipped'; return; }                        // máy bật "tiết kiệm dữ liệu": giữ trúc dựng bằng mã
    load();
  }, 58);

  // ảnh chia sẻ (G.snapshot) chụp bằng máy quay riêng: xét mức chi tiết theo máy quay ấy, chụp xong trả về máy quay chính
  if (G.events && G.events.on) {
    G.events.on('snapshot:before', (sc) => { if (S.state === 'ready' && S.shown && S.lod && sc && sc.position) S.lod(true, sc.position); });
    G.events.on('snapshot:after', () => { if (S.state === 'ready' && S.shown && S.lod) S.lod(true); });
  }

  // ghi công tác giả (CC BY 4.0) ở cuối bảng Cài đặt, khi trúc mô hình đang hiện
  if (G.events && G.events.on) G.events.on('ui:settings', (box) => {
    if (!box || !box.appendChild || !S.credit) return;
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
