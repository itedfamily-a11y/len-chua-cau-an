// =====================================================================
//  HOA CỎ MÔ HÌNH DÙNG CHUNG (2026-12-10)
//  Chủ chùa: "Có nhiều loại hoa và thảo dược, thay cho các thảo dược và cây hoa bằng code đi" (bộ sưu tập Sketchfab "hoa và cây", chọn 15 mẫu,
//  chọn thêm sân chùa chính, vườn Quan Âm + Địa Tạng, ngoài cổng chùa). Vườn thuốc Lưu Ly (19-duoc-su-mo-rong.js) tự tải bằng bảng TEP của nó;
//  module này lo các nơi còn lại.
//  Nơi dựng hoa ghi chỗ trồng vào G.hoaMHDat (toạ độ lúc dựng; 19-doi-cho-vuon.js dời theo như G.cayDat):
//    { k: loại (khoá trong LOAI), x, y (null = đọc G.heightAt lúc đặt), z, s: cao (m), yaw, thua: bỏ trên máy nhẹ }
//  và đẩy lưới hoa dựng bằng mã của từng loại vào G.hoaMHDuPhong: [{ k, m: lưới }] — ẩn khi loại ấy tải xong, tệp lỗi hai lần thì giữ.
//  Tải lần lượt từng loại khi người chơi tới gần một chỗ trồng của loại ấy (CFG.gan); mọi máy dùng tệp -nhe, máy cảm ứng / đồ hoạ thấp / lần thử lại
//  bỏ nửa số khóm (thua) và vẽ gần hơn; tiết kiệm dữ liệu thì không tải. Mỗi phần vật liệu một InstancedMesh, khóm xa quá CFG.xa (bản nhẹ × 0,6) thì không vẽ, gió lắc ngọn.
//  Trạng thái: W.hoaMH = { state, tep: { k: { state, url, error, count, tris } }, count, tris, show(on), lod(force) }
// =====================================================================
function installHoaMoHinh(G) {
  const { THREE, util: U, scene } = G, W = G.world || (G.world = {});
  const DAT = G.hoaMHDat || [], DUP = G.hoaMHDuPhong || [];
  if (!THREE || !U || !G.onUpdate || !DAT.length) return;
  const BY = 'https://creativecommons.org/licenses/by/4.0/', SF = 'https://sketchfab.com/3d-models/';
  const CFG = { dir: 'assets/mo-hinh/', gan: 80, retryAfter: 45, cat: 0.42, buoc: 2.0, nheXa: 0.6 };
  const LOAI = { // f: tên tệp (không đuôi); xa: m; gio: biên độ lắc
    hoacam: { f: 'hoa-cam', xa: 45, gio: 0.04, la: 'hoa cam', goc: 'flower', tg: 'tojamerlin', href: SF + 'flower-0fa50cf622f44f2ba59eff6c11cb8fbd' },
    hoahong: { f: 'hoa-hong', xa: 45, gio: 0.03, la: 'hoa hồng', goc: 'rose flower', tg: 'SCANIMAT (Makovetkyi Volodymyr)', href: SF + 'rose-flower-65df7c2d34ca47d4ae0c0e2b91850ee7' },
    hongdo: { f: 'hoa-hong-do', xa: 45, gio: 0.03, la: 'hoa hồng đỏ (đổi cánh hồng sang đỏ)', goc: 'rose flower', tg: 'SCANIMAT (Makovetkyi Volodymyr)', href: SF + 'rose-flower-65df7c2d34ca47d4ae0c0e2b91850ee7' },
    hongtrang: { f: 'hoa-hong-trang', xa: 45, gio: 0.03, la: 'hoa hồng trắng (đổi cánh hồng sang trắng)', goc: 'rose flower', tg: 'SCANIMAT (Makovetkyi Volodymyr)', href: SF + 'rose-flower-65df7c2d34ca47d4ae0c0e2b91850ee7' },
    cucdo: { f: 'cuc-do', xa: 45, gio: 0.04, la: 'cúc tây đỏ', goc: 'Flowers', tg: 'Ineswithsourabh', href: SF + 'flowers-99ac1973a54848729894a51982222c1e' },
    cuctrang: { f: 'cuc-trang', xa: 45, gio: 0.04, la: 'cúc trắng', goc: 'white flower', tg: 'tojamerlin', href: SF + 'white-flower-9e025b18a39741a4a38b197cee3cdcac' },
    cuchong: { f: 'cuc-hong', xa: 45, gio: 0.05, la: 'cúc hồng', goc: 'Flowers', tg: 'kieryyxy', href: SF + 'flowers-a840e59c4e8f42c5ad7f433ca879597b' },
    bachhop: { f: 'bach-hop', xa: 45, gio: 0.04, la: 'bách hợp (huệ)', goc: 'Purple lilies', tg: 'MyVisoin', href: SF + 'purple-lilies-a73ee85609bf48ef98eb08b29590e40f' },
    machmon: { f: 'mach-mon', xa: 40, gio: 0.03, la: 'mạch môn', goc: 'Lilyturf', tg: 'tojamerlin', href: SF + 'lilyturf-817b0b067f8942c1b8976c338d59982e' },
    hoatim: { f: 'hoa-tim', xa: 32, gio: 0.02, la: 'hoa tím', goc: 'Viola odorata, violet, Wohlriechendes Veilchen', tg: 'plantuz', href: SF + 'viola-odorata-violet-wohlriechendes-veilchen-55208d945d6047ac841af7a0e40d7f1d' },
    bocong: { f: 'bo-cong-anh', xa: 36, gio: 0.05, la: 'bồ công anh', goc: 'Dandelion Blossom Flower (game ready asset)', tg: 'Pixel Life', href: SF + 'dandelion-blossom-flower-game-ready-asset-c09331338f7745a980865098c4c7da6e' },
    cumach: { f: 'cu-mach', xa: 36, gio: 0.05, la: 'cù mạch', goc: 'Dianthus carthusianorum, Carthusian pink', tg: 'plantuz', href: SF + 'dianthus-carthusianorum-carthusian-pink-6c1b098527b748da8e1b568a93a69fa4' },
    laoquan: { f: 'lao-quan', xa: 36, gio: 0.05, la: 'lão quán thảo', goc: 'Geranium flower', tg: 'MyVisoin', href: SF + 'geranium-flower-e2b49bd91dcd4bc3aecbd65160a38756' },
    bingan: { f: 'bi-ngan', xa: 36, gio: 0.04, la: 'hoa bỉ ngạn', goc: 'Flowers', tg: 'Hippocrocaduck', href: SF + 'flowers-e9e8b1ca9d3640f8be00b760e1fad170' },
    phlox: { f: 'phlox', xa: 40, gio: 0.02, la: 'phlox thảm', goc: 'Blanket Phlox', tg: 'eb78', href: SF + 'blanket-phlox-69bf5e21f767419dafec910f7a6be799' },
    hoachuong: { f: 'hoa-chuong', xa: 32, gio: 0.03, la: 'hoa chuông', goc: 'Earleaf Bellflower', tg: 'eb78', href: SF + 'earleaf-bellflower-20351c1cc2ef425da9682e76988831aa' },
    lupinxanh: { f: 'lupin-xanh', xa: 45, gio: 0.05, la: 'lupin xanh', goc: 'Bluebonnets', tg: 'Cartawampus', href: SF + 'bluebonnets-2ba7631844754d5d83fd8a90b2ee8fab' },
    dambut: { f: 'dam-but', nhe: true, xa: 60, gio: 0.02, bong: true, la: 'dâm bụt', goc: 'Realistic HD Chinese hibiscus (6/20)', tg: 'PlantCatalog', href: SF + 'realistic-hd-chinese-hibiscus-620-805e6e8c0dad4860970a1588827a8c5a' },
    nhai: { f: 'hoa-nhai', nhe: true, xa: 40, gio: 0.04, la: 'nhài', goc: 'Jasmine', tg: 'SCADL & Co', href: SF + 'jasmine-7ccfc2b34bcb45a2b46cef3d3ba15f5d' },
    // 2026-12-11 (chủ chùa: "trang trí thêm cho chùa, sao cho chân thật hơn… hạn chế các vật dùng code để làm"): cây, bụi dựng bằng mã ở sân chùa, làng, ven đường
    // (13-scenery cau / dừa / chuối / bụi hoa, hoa đại ở 05-world, 09-world2-geo, 12-decor-inside, 19-vuon-sau) thay bằng mô hình; hoa-dai, chuoi, hoa-trang dùng lại tệp của vườn Dược Sư (19-duoc-su-mo-rong.js)
    hoadai: { f: 'hoa-dai', xa: 150, gio: 0.012, bong: true, la: 'cây sứ cùi (hoa đại)', goc: 'Realistic HD Frangipani tree (13/50)', tg: 'PlantCatalog', href: SF + 'realistic-hd-frangipani-tree-1350-6afe1892d9fb419993cdfe54721110e9' },
    chuoi: { f: 'chuoi', xa: 140, gio: 0.015, bong: true, la: 'chuối', goc: 'Banana Plant', tg: 'evolveduk', href: SF + 'banana-plant-85695b82c7ba4b3497a663616cc3bf25' },
    hoatrang: { f: 'hoa-trang', xa: 55, gio: 0.03, bong: true, la: 'đơn đỏ (hoa trang)', goc: 'Realistic HD Chinese jungle geranium (2/10)', tg: 'PlantCatalog', href: SF + 'realistic-hd-chinese-jungle-geranium-210-268a0cc517c24094b66b27b6b8047d7c' },
    cau: { f: 'cau', xa: 260, gio: 0.008, bong: true, la: 'cau (một cây cọ trong gói, tán thu hẹp)', goc: 'Tropical Plants Pack M02P', tg: 'MozzarellaARC', href: SF + 'tropical-plants-pack-m02p-2f093afb792742438f0f7ba7eaab90f0' },
    dua: { f: 'dua', xa: 260, gio: 0.008, bong: true, la: 'dừa (một cây cọ trong gói)', goc: 'Tropical Plants Pack M02P', tg: 'MozzarellaARC', href: SF + 'tropical-plants-pack-m02p-2f093afb792742438f0f7ba7eaab90f0' },
  };
  const S = (W.hoaMH = { state: 'idle', tep: {}, count: 0, tris: 0, show: null, lod: null, cfg: CFG });
  // gom chỗ trồng theo loại (bỏ loại lạ, toạ độ hỏng)
  const THEO = {};
  for (const d of DAT) {
    if (!d || !LOAI[d.k] || !isFinite(d.x) || !isFinite(d.z) || !(d.s > 0)) continue;
    (THEO[d.k] || (THEO[d.k] = [])).push(d);
  }
  const DS = Object.keys(THEO).map((k) => {
    const T = Object.assign({ ten: k }, LOAI[k]), ds = THEO[k], buoc = Math.max(1, Math.floor(ds.length / 40));
    T.moc = ds.filter((_, i) => i % buoc === 0).map((d) => [d.x, d.z]); // vài chỗ đại diện để đo khoảng cách tới người chơi
    T.tt = S.tep[k] = { state: 'idle', url: null, error: null, count: 0, tris: 0, tries: 0, next: 0 };
    return T;
  });
  if (!DS.length) return;
  const anDuPhong = (k, an) => { for (const d of DUP) if (d && d.k === k && d.m) d.m.visible = !an; };

  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);
  const dungYen = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const uT = { value: 0 }, hold = new THREE.Group(); hold.name = 'hoa-mh'; hold.matrixAutoUpdate = false; scene.add(hold);
  const NHOM = [];
  const f32 = (g) => { // thuộc tính lượng tử hoá → Float32 trước khi nhân ma trận nút
    for (const k of ['position', 'normal', 'uv']) {
      const a = g.getAttribute(k); if (!a || (a.isBufferAttribute && a.array instanceof Float32Array && !a.normalized)) continue;
      const s = a.itemSize, f = new Float32Array(a.count * s);
      for (let i = 0; i < a.count; i++) { f[i * s] = a.getX(i); if (s > 1) f[i * s + 1] = a.getY(i); if (s > 2) f[i * s + 2] = a.getZ(i); }
      g.setAttribute(k, new THREE.BufferAttribute(f, s));
    }
  };
  const gio = (m, uK, la) => { // lắc theo gió: lệch theo bình phương độ cao trong tệp (gốc đứng yên), pha theo chỗ đứng của từng khóm
    m.onBeforeCompile = (sh) => {
      sh.uniforms.hmT = uT; sh.uniforms.hmK = uK;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float hmT;\nuniform float hmK;').replace('#include <begin_vertex>', [
        '#include <begin_vertex>',
        '#ifdef USE_INSTANCING',
        '\tfloat hmP = instanceMatrix[3][0] * 0.61 + instanceMatrix[3][2] * 0.47;',
        '#else',
        '\tfloat hmP = 0.0;',
        '#endif',
        '\tfloat hmA = hmK * max( position.y, 0.0 ) * max( position.y, 0.0 );',
        '\ttransformed.x += hmA * ( sin( hmT * 1.3 + hmP ) + 0.4 * sin( hmT * 2.9 + hmP * 1.7 ) );',
        '\ttransformed.z += hmA * ( 0.8 * cos( hmT * 1.1 + hmP * 1.3 ) + 0.35 * sin( hmT * 3.3 + hmP * 0.6 ) );',
      ].join('\n'));
      if (la) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n\tnormal = normalize( vNormal );');
    };
    m.customProgramCacheKey = () => 'hoa-mh-' + (la ? 'la' : 'than');
  };
  function dat(gltf, T, small) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const ds = THEO[T.ten].filter((d) => !(small && d.thua));
    if (!ds.length) throw new Error('không có chỗ trồng');
    const aniso = Math.min(4, G.renderer.capabilities.getMaxAnisotropy()), uK = { value: dungYen ? 0 : T.gio || 0 }, mats = new Map(), parts = [];
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      const src = Array.isArray(o.material) ? o.material[0] : o.material;
      let m = mats.get(src);
      if (!m) {
        const map = src && src.map && src.map.image ? src.map : null, hai = !!(src && src.side === THREE.DoubleSide), la = !!(src && (src.alphaTest > 0 || src.transparent || (map && hai)));
        if (map) { map.anisotropy = aniso; map.needsUpdate = true; }
        m = new THREE.MeshLambertMaterial({ map, alphaTest: la ? CFG.cat : 0, side: la || hai ? THREE.DoubleSide : THREE.FrontSide });
        if (src && src.color) m.color.copy(src.color);
        m.name = 'hoa-mh:' + T.ten + ':' + ((src && src.name) || 'vl');
        gio(m, uK, la); mats.set(src, m);
      }
      const g = o.geometry.clone(); f32(g); g.applyMatrix4(o.matrixWorld);
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
      if (!g.attributes.normal) g.computeVertexNormals();
      parts.push({ geo: g, mat: m, tris: (g.index ? g.index.count : g.attributes.position.count) / 3 });
    });
    if (!parts.length) throw new Error('tệp không có lưới nào');
    const n = ds.length, M = new Float32Array(16 * n), P = new Float32Array(2 * n), dm = new THREE.Object3D();
    ds.forEach((d, i) => {
      let y = d.y; if (y == null || !isFinite(y)) y = G.heightAt ? G.heightAt(d.x, d.z) || 0 : 0;
      dm.position.set(d.x, y, d.z); dm.rotation.set(0, d.yaw || 0, 0); dm.scale.setScalar(d.s); dm.updateMatrix(); dm.matrix.toArray(M, 16 * i); P[2 * i] = d.x; P[2 * i + 1] = d.z;
    });
    const N = { T, n, M, P, ims: [], tris: 0, xa2: (T.xa * (small ? CFG.nheXa : 1)) ** 2 };
    for (const p of parts) {
      const im = new THREE.InstancedMesh(p.geo, p.mat, n);
      im.instanceMatrix.array.set(M); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      im.castShadow = !!T.bong; im.receiveShadow = true; im.matrixAutoUpdate = false; im.name = 'hoa-mh:' + T.ten; hold.add(im); N.ims.push(im); N.tris += p.tris;
    }
    NHOM.push(N); T.tt.count = n; T.tt.tris = N.tris; S.count += n;
    if (hold.visible) anDuPhong(T.ten, true);
    lx = 1e9; S.lod(true);
    if (T.bong) G.renderer.shadowMap.needsUpdate = true;
  }

  // ---------- mức chi tiết: từng khóm theo khoảng cách tới máy quay ----------
  const cp = G.camera.position;
  let lx = 1e9, lz = 1e9, tatCa = false;
  S.lod = (force) => {
    if (!force && Math.abs(cp.x - lx) + Math.abs(cp.z - lz) < CFG.buoc) return;
    lx = cp.x; lz = cp.z; let tris = 0;
    for (const N of NHOM) {
      let b = 0;
      for (let i = 0; i < N.n; i++) {
        const dx = N.P[2 * i] - cp.x, dz = N.P[2 * i + 1] - cp.z;
        if (!tatCa && dx * dx + dz * dz >= N.xa2) continue;
        const src = N.M.subarray(16 * i, 16 * i + 16); for (const im of N.ims) im.instanceMatrix.array.set(src, 16 * b); b++;
      }
      for (const im of N.ims) { im.count = b; im.visible = b > 0; im.instanceMatrix.needsUpdate = true; }
      tris += b * N.tris;
    }
    S.tris = tris;
  };
  S.show = (on) => { hold.visible = !!on; for (const N of NHOM) anDuPhong(N.T.ten, !!on); if (NHOM.some((N) => N.T.bong)) G.renderer.shadowMap.needsUpdate = true; };

  // ---------- tải lần lượt, loại gần người chơi trước ----------
  let now = 0, dangTai = false, hen = 0;
  async function lay(url) {
    if (W.ext && typeof W.ext.taiGLB === 'function') return W.ext.taiGLB(url);
    const [L, Mo] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]).catch((e) => { e.khongThuLai = true; throw e; });
    const D = Mo.MeshoptDecoder || Mo.default; if (!L.GLTFLoader || !D || D.supported === false) { const e = new Error('không dùng được GLTFLoader / MeshoptDecoder'); e.khongThuLai = true; throw e; }
    if (D.ready) await D.ready;
    const l = new L.GLTFLoader(); l.setMeshoptDecoder(D); return l.loadAsync(url);
  }
  async function tai(T) {
    const it = T.tt; it.state = 'loading'; it.tries++; dangTai = true; S.state = 'loading';
    const small = it.tries > 1 || nhe();
    it.url = CFG.dir + T.f + '-nhe.glb'; // mọi máy dùng bản -nhe (đủ nét ở cỡ trồng; sân chùa có tới ~28 bồn hoa cùng trong tầm nhìn); small: bỏ khóm "thua", vẽ gần hơn
    try {
      let gltf; try { gltf = await lay(it.url); } catch (e) { if (e && e.khongThuLai) it.tries = 99; throw e; }
      try { dat(gltf, T, small); } catch (e) { it.tries = 99; throw e; }
      it.state = 'ready'; it.error = null;
    } catch (e) {
      it.error = (e && e.message) || String(e);
      if (it.tries < 2) { it.state = 'idle'; it.next = now + CFG.retryAfter; }
      else { it.state = 'failed'; console.warn('[hoa cỏ mô hình] không tải được "' + T.f + '" — giữ hoa dựng bằng mã: ' + it.error); }
    }
    dangTai = false;
    S.state = DS.every((q) => q.tt.state === 'ready' || q.tt.state === 'failed' || q.tt.state === 'skipped') ? 'done' : 'loading';
  }
  const gan2 = CFG.gan * CFG.gan;
  G.onUpdate((dt, t) => {
    now = t || 0; uT.value = now;
    if (NHOM.length && hold.visible) S.lod(false);
    if (dangTai || now < hen) return;
    hen = now + 0.5;
    const P = G.player; if (!P || !P.pos) return;
    let T = null, best = gan2;
    for (const q of DS) {
      if (q.tt.state !== 'idle' || now < q.tt.next) continue;
      for (const [x, z] of q.moc) { const d = (x - P.pos.x) ** 2 + (z - P.pos.z) ** 2; if (d < best) { best = d; T = q; } }
    }
    if (!T) return;
    const conn = navigator.connection;
    if (conn && conn.saveData) { for (const q of DS) if (q.tt.state === 'idle') q.tt.state = 'skipped'; S.state = 'skipped'; return; } // tiết kiệm dữ liệu: giữ hoa dựng bằng mã
    tai(T);
  }, 59);

  // ---------- ảnh chụp (bản đồ 2D, ảnh chia sẻ): hiện đủ mọi khóm; ghi công trong bảng Cài đặt ----------
  if (G.events && G.events.on) {
    G.events.on('snapshot:before', () => { if (NHOM.length && hold.visible) { tatCa = true; S.lod(true); } });
    G.events.on('snapshot:after', () => { if (tatCa) { tatCa = false; S.lod(true); } });
    G.events.on('ui:settings', (box) => {
      if (!box || !box.appendChild) return;
      const co = DS.filter((T) => T.tt.state === 'ready');
      if (!co.length || !hold.visible) return;
      const link = (p, label, href) => { const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px'; p.append(a); };
      const p = U.el('p', 'muted small', 'Hoa, bụi hoa, cây hoa đại, cau, dừa, chuối ở sân chùa, các vườn, làng và ngoài cổng chùa dùng mô hình 3D trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (giảm số mặt, thu nhỏ ảnh bề mặt): ');
      co.forEach((T, i) => { if (i) p.append('; '); p.append(T.la + ': '); link(p, '"' + T.goc + '"', T.href); p.append(' của ' + T.tg); });
      p.append('. '); link(p, 'Giấy phép CC BY 4.0', BY); box.appendChild(p);
    });
  }
}
