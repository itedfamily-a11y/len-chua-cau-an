// =====================================================================
//  CỎ MỌC TRÊN ĐẤT (2026-12-11) — khóm cỏ mô hình 3D mọc trên mọi bãi cỏ quanh người chơi
//  Chủ chùa: "tôi đã thêm nhiều hoa và cây vào đây, trang trí thêm cho chùa, sao cho chân thật hơn, ví dụ thêm cỏ ở đất, rêu phong,
//  hạn chế các vật dùng code để làm" (bộ sưu tập Sketchfab "hoa và cây"); chọn "Ba mẫu cỏ". Trước đây mặt đất cỏ chỉ là ảnh cỏ phẳng.
//  Mô hình (Sketchfab, CC BY 4.0; tác giả đọc từ asset.extras của tệp tải về), gộp thành MỘT tệp assets/mo-hinh/co-dat(-nhe).glb,
//  mỗi biến thể một nút gốc mang tên, đã dời tâm về gốc và chuẩn cao 1 (tests-local/quan-am-tools: chon-prim.mjs → convert.mjs → gop-bien-the.mjs):
//    tuoi0..2, ua0..1, kho0, cao0..1, thap0..1 = "Grass pack (lowpoly, game-ready)" của LOLIPOP (khóm cỏ tươi / úa / khô, cỏ cao / thấp; ~30–75 mặt)
//    tum = "Realistics grass 06" của POLYSCAN (Digital screen official): khóm cỏ bụi rậm (1 800 mặt, bản nhẹ 900) — chỉ ở mép bãi cỏ, gần người chơi
//    dainho / daivua / daicao = "Real Bush" của Marbles studio (Salman Ramezani): cỏ dại có bông (tấm lá, 15–110 mặt)
//  BIẾT CHỖ NÀO LÀ BÃI CỎ: dùng ảnh chụp từ trên cao của bản đồ 2D (G.banDo.anhNen(), ánh sáng ban ngày cố định, khung G.banDo.RECT) thu về 2 điểm/m:
//    điểm xanh lá = cỏ; tô đen mọi vật cản (G.collide: nhà, tường, hồ, gốc cây, đá…). Thêm một lần vẽ độ sâu từ trên cao (MeshDepthMaterial, cùng khung)
//    để biết mặt trên cùng ở mỗi điểm cao bao nhiêu: mặt trên cùng cao hơn mặt đất (G.heightAt) quá 0,3 m (tán cây, mái, bụi rậm, mặt nước) thì không mọc;
//    cỏ đặt đúng độ cao của mặt trên cùng (sườn núi mô hình cũng khớp). Bản đồ chụp lại (mô hình tải thêm) thì dựng lại mặt nạ.
//    Khoảng cách tới mép bãi cỏ (≤ 4 m) tính một lần: mép bãi (chân tường, ven lối, ven hồ) có cỏ cao, khóm cỏ bụi.
//  RẢI: ô 4 m quanh người chơi, mỗi ô một bộ khóm cố định (băm theo toạ độ ô) tính dần vài ô mỗi khung (gần trước), giữ trong bộ nhớ đệm.
//    Mật độ: khóm nhỏ CFG.matDo khóm/m² trong CFG.gan m, thưa dần (bình phương) tới 10% ở CFG.R m (khóm xa to dần bù chỗ thưa), mép vòng thu nhỏ dần vào đất (không bật ra).
//    Cỏ cao, cỏ bụi, cỏ dại giữ đủ tới CFG.R. Mỗi biến thể một InstancedMesh (frustumCulled = false: ảnh bản đồ, ảnh độ sâu tự bỏ qua), viết lại ma trận
//    khi người chơi đi quá CFG.buoc m. Lắc theo gió như hoa mô hình, gốc khóm tối dần như bóng sát đất, pháp tuyến ngả lên trời cho cỏ sáng như mặt đất.
//  Máy cảm ứng / đồ hoạ thấp (7 ngày) / thử lại: tệp -nhe, R 20 m, mật độ thấp, không có khóm cỏ bụi; G.quality.low lúc chạy: thu vòng 0,65 lần, mật độ 0,45 lần.
//  Dự phòng: tệp lỗi thử lại một lần sau 45 s rồi thôi (mặt đất vẫn là ảnh cỏ như cũ); tiết kiệm dữ liệu: không tải; bản đồ không có ảnh chụp: không có cỏ.
//  Trạng thái: W.coDat = { state, error, count, tris, mask: { ver, w, h, co }, show(bool), cfg, rebuild(), matNa, dangTinh() }; ghi công cuối bảng Cài đặt.
// =====================================================================
function installCoDat(G) {
  const { THREE } = G, W = G.world || (G.world = {}), U = G.util;
  if (!THREE || !G.renderer || !G.scene || !G.camera || !G.collide) return;
  const R = G.renderer, sc = G.scene;
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const NHE = !!G.isTouch || lowSaved();
  const SF = 'https://sketchfab.com/3d-models/', BY = 'https://creativecommons.org/licenses/by/4.0/';
  const CFG = {
    dir: 'assets/mo-hinh/', f: 'co-dat', retryAfter: 45,
    ppm: 2,                           // mặt nạ: điểm / m
    o: 4,                             // cạnh ô (m)
    R: NHE ? 20 : 34,                 // bán kính vòng cỏ (m)
    gan: NHE ? 8 : 12,                // trong vòng này khóm nhỏ dày đủ
    matDo: NHE ? 2.4 : 5.5,           // khóm nhỏ / m² ở gần
    xaToi: 0.1,                       // tỉ lệ khóm nhỏ còn lại ở mép vòng (giảm theo bình phương khoảng cách)
    buoc: 1.5,                        // đi quá chừng này (m) thì viết lại ma trận
    oMoiKhung: NHE ? 6 : 10,          // số ô tính mới mỗi khung
    phu: 0.3,                         // mặt trên cùng cao hơn mặt đất quá chừng này (m) = bị che, không mọc
    gio: 0.07, cat: 0.45,
    tumXa: 12,                        // khóm cỏ bụi (1 800 mặt) chỉ trong chừng này (m)
  };
  const KIEU = { // h: chiều cao [nhỏ, lớn] (m); nho: khóm nhỏ (thưa dần theo khoảng cách); cl: độ sáng thân khóm (nhân màu ảnh)
    tuoi0: { h: [0.2, 0.36], nho: 1 }, tuoi1: { h: [0.2, 0.36], nho: 1 }, tuoi2: { h: [0.19, 0.34], nho: 1 },
    ua0: { h: [0.18, 0.3], nho: 1 }, ua1: { h: [0.18, 0.3], nho: 1 }, kho0: { h: [0.15, 0.24], nho: 1 },
    thap0: { h: [0.32, 0.5] }, thap1: { h: [0.3, 0.46] }, cao0: { h: [0.6, 0.95] }, cao1: { h: [0.55, 0.9] },
    tum: { h: [0.3, 0.48] }, dainho: { h: [0.35, 0.55] }, daivua: { h: [0.5, 0.8] }, daicao: { h: [0.7, 1.05] },
  };
  const TEN = Object.keys(KIEU), SO = TEN.length;
  const CREDIT = [
    ['khóm cỏ tươi, úa, khô, cỏ cao', 'Grass pack (lowpoly, game-ready)', 'LOLIPOP', SF + 'grass-pack-lowpoly-game-ready-422f42f618d342c6958b02613dc57403'],
    ['khóm cỏ bụi', 'Realistics grass 06', 'POLYSCAN (Digital screen official)', SF + 'realistics-grass-06-b5956b7d4d1f4ff6ae1dd1320dab0d12'],
    ['cỏ dại có bông', 'Real Bush', 'Marbles studio (Salman Ramezani)', SF + 'real-bush-62618c3260b142cfb7ef499d75a8d21a'],
  ];
  const S = (W.coDat = { state: 'idle', error: null, count: 0, tris: 0, tries: 0, url: null, mask: { ver: -1, w: 0, h: 0, co: 0 }, show: null, cfg: CFG, rebuild: null });
  const dungYen = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const hold = new THREE.Group(); hold.name = 'co-dat'; hold.matrixAutoUpdate = false; sc.add(hold);
  let hien = true;

  // =====================================================================
  //  MẶT NẠ BÃI CỎ: ảnh bản đồ (màu) + vật cản + một lần vẽ độ sâu từ trên cao
  // =====================================================================
  const M = { ok: false, ver: -1, x0: 0, z0: 0, w: 0, h: 0, co: null, bien: null, sau: null, camY: 420, gan: 1, xa: 900 };
  function veDoSau(RECT, w, h) { // Uint8 RGBA (dòng 0 = mép z lớn), độ sâu đóng gói của three r160
    const gl = R.getContext(); if (!gl || gl.isContextLost()) return null;
    const rt = new THREE.WebGLRenderTarget(w, h, { depthBuffer: true, stencilBuffer: false });
    const mat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
    const undo = [], dat = (o, k, v) => { const cu = o[k]; undo.push(() => { o[k] = cu; }); o[k] = v; };
    const CM = W.cayMoHinh, cc = CM && CM.state === 'ready' && CM.lod && CM.shown && CM.cfg ? CM.cfg : null, ccCu = cc && Object.assign({}, cc);
    const VS = G.vuonSau || null, rtCu = R.getRenderTarget(), mau = new THREE.Color(), aCu = R.getClearAlpha(), smCu = R.shadowMap.needsUpdate, smTu = R.shadowMap.autoUpdate;
    R.getClearColor(mau);
    try {
      const near = VS && VS.groups && VS.groups.near; if (near && !near.visible) dat(near, 'visible', true);
      if (W.meshes && W.meshes.FAR && W.meshes.FAR.visible) dat(W.meshes.FAR, 'visible', false);
      sc.traverse((o) => {
        if (!o.visible) return;
        const n = o.name || '';
        if (o.isPoints || o.isSprite || o.isLine || o.isSkinnedMesh || (o.isInstancedMesh && o.frustumCulled === false) ||
          n === 'player' || n === 'scenery-sky' || n.startsWith('nhanVat:') || n.startsWith('chung:') || n.startsWith('giong:')) dat(o, 'visible', false);
      });
      dat(sc, 'overrideMaterial', mat); dat(sc, 'background', null);
      if (cc) { cc.gan = cc.ganThong = cc.chauGan = 0; cc.xa = cc.xaNhe = cc.chau = 1e9; CM.lod(true); } // cây mức đầy đủ ở mọi nơi (tán che cỏ)
      R.shadowMap.needsUpdate = false; R.shadowMap.autoUpdate = false;
      const RW = RECT.x1 - RECT.x0, RH = RECT.z1 - RECT.z0, cx = RECT.x0 + RW / 2, cz = RECT.z0 + RH / 2;
      const cam = new THREE.OrthographicCamera(-RW / 2, RW / 2, RH / 2, -RH / 2, M.gan, M.xa);
      cam.position.set(cx, M.camY, cz); cam.up.set(0, 0, -1); cam.lookAt(cx, 0, cz); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      R.setRenderTarget(rt); R.setClearColor(0xffffff, 1); R.clear(true, true, false);
      R.render(sc, cam);
      const buf = new Uint8Array(w * h * 4);
      R.readRenderTargetPixels(rt, 0, 0, w, h, buf);
      return buf;
    } finally {
      for (let i = undo.length - 1; i >= 0; i--) { try { undo[i](); } catch (e) { /* bỏ qua */ } }
      if (cc) { Object.assign(cc, ccCu); try { CM.lod(true); } catch (e) { /* bỏ qua */ } }
      R.setRenderTarget(rtCu); R.setClearColor(mau, aCu);
      R.shadowMap.needsUpdate = smCu; R.shadowMap.autoUpdate = smTu;
      rt.dispose(); mat.dispose();
    }
  }
  function dungMatNa() {
    const BD = G.banDo, anh = BD && BD.anhNen && BD.anhNen(), RECT = BD && BD.RECT;
    if (!anh || !RECT) return false;
    const p = CFG.ppm, w = Math.round((RECT.x1 - RECT.x0) * p), h = Math.round((RECT.z1 - RECT.z0) * p);
    // xét màu ở 2p điểm/m (không làm mịn), một ô mặt nạ là cỏ khi CẢ BỐN điểm con đều xanh: lát gạch có kẽ cỏ (vườn sau), lối đá hẹp không bị tính là cỏ
    const p2 = p * 2, w2 = w * 2, h2 = h * 2;
    const cv = document.createElement('canvas'); cv.width = w2; cv.height = h2;
    const g = cv.getContext('2d', { willReadFrequently: true }); if (!g) return false;
    g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
    g.drawImage(anh, 0, 0, w2, h2);
    // vật cản: tô đen (lề 0,15 m) — cùng hệ toạ độ ảnh bản đồ: x sang phải, z xuống dưới, gốc ở (RECT.x0, RECT.z0)
    g.setTransform(p2, 0, 0, p2, -RECT.x0 * p2, -RECT.z0 * p2); g.fillStyle = '#000';
    const l = 0.15;
    for (const c of G.collide.list) {
      if (c.t === 1) g.fillRect(c.x0 - l, c.z0 - l, c.x1 - c.x0 + 2 * l, c.z1 - c.z0 + 2 * l);
      else if (c.t === 0) { g.beginPath(); g.arc(c.x, c.z, c.r + l, 0, Math.PI * 2); g.fill(); }
      else if (c.t === 2) { g.beginPath(); g.ellipse(c.x, c.z, c.rx + l, c.rz + l, 0, 0, Math.PI * 2); g.fill(); }
    }
    g.setTransform(1, 0, 0, 1, 0, 0);
    const px = g.getImageData(0, 0, w2, h2).data, n = w * h, co = new Uint8Array(n);
    const xanh = (j) => { const r = px[4 * j], gg = px[4 * j + 1], b = px[4 * j + 2]; return gg > 34 && gg > r * 1.06 && gg > b * 1.15 && gg - b > 16 && r + gg + b < 640; };
    let dem = 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const j = 2 * y * w2 + 2 * x;
      if (xanh(j) && xanh(j + 1) && xanh(j + w2) && xanh(j + w2 + 1)) { co[y * w + x] = 1; dem++; }
    }
    const sau = veDoSau(RECT, w, h);
    if (!sau) return false;
    // khoảng cách (điểm) tới chỗ không phải cỏ, chặn ở 8 (4 m): hai lượt chamfer
    const bien = new Uint8Array(n);
    for (let i = 0; i < n; i++) bien[i] = co[i] ? 255 : 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; if (!bien[i]) continue;
      let v = bien[i];
      if (x > 0) v = Math.min(v, bien[i - 1] + 1); else v = 1;
      if (y > 0) v = Math.min(v, bien[i - w] + 1); else v = Math.min(v, 1);
      bien[i] = Math.min(v, 8);
    }
    for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
      const i = y * w + x; if (!bien[i]) continue;
      let v = bien[i];
      if (x < w - 1) v = Math.min(v, bien[i + 1] + 1); else v = 1;
      if (y < h - 1) v = Math.min(v, bien[i + w] + 1); else v = Math.min(v, 1);
      bien[i] = v;
    }
    Object.assign(M, { ok: true, ver: BD.nen.ver, x0: RECT.x0, z0: RECT.z0, w, h, co, bien, sau });
    S.mask = { ver: M.ver, w, h, co: dem };
    return true;
  }
  // mặt trên cùng tại (x, z) (m), null nếu ngoài khung
  function matTren(x, z) {
    const px = Math.floor((x - M.x0) * CFG.ppm), pz = Math.floor((z - M.z0) * CFG.ppm);
    if (px < 0 || pz < 0 || px >= M.w || pz >= M.h) return null;
    const i = ((M.h - 1 - pz) * M.w + px) * 4, s = M.sau;
    const d = s[i + 3] / 256 + s[i + 2] / 65536 + s[i + 1] / 16777216 + s[i] / 4294967296;
    return M.camY - (M.gan + d * (M.xa - M.gan));
  }

  // =====================================================================
  //  Ô CỎ: mỗi ô một bộ khóm cố định (băm theo toạ độ ô)
  // =====================================================================
  const CACHE = new Map(), CHO = []; // CHO: khoá ô đang đợi tính
  const SL = 8; // số float mỗi khóm: x, y, z, góc, cao, hạng (0…1), biến thể, độ sáng
  const bam = (a, b) => { let h = (Math.imul(a | 0, 73856093) ^ Math.imul(b | 0, 19349663) ^ 0x5bd1e995) >>> 0; return () => { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h / 4294967296; }; };
  const NHO = TEN.filter((k) => KIEU[k].nho), CAO_IDX = {}; TEN.forEach((k, i) => { CAO_IDX[k] = i; });
  const coTum = !NHE;
  function chonKieu(r1, r2, bienM) {
    if (bienM <= 1.0 && r1 < 0.3) { // mép bãi cỏ: cỏ cao, khóm bụi
      if (r2 < 0.1) return coTum ? 'tum' : 'thap0';
      if (r2 < 0.4) return r2 < 0.25 ? 'cao0' : 'cao1';
      return r2 < 0.75 ? 'thap0' : 'thap1';
    }
    if (r1 < 0.025) return r2 < 0.45 ? 'dainho' : r2 < 0.8 ? 'daivua' : 'daicao';
    if (r1 < 0.06) return r2 < 0.5 ? 'thap0' : 'thap1';
    if (r1 < 0.075 && bienM >= 2) return r2 < 0.5 ? 'cao0' : 'cao1';
    // khóm nhỏ: tươi 80%, úa 17%, khô 3%
    return r2 < 0.27 ? 'tuoi0' : r2 < 0.54 ? 'tuoi1' : r2 < 0.8 ? 'tuoi2' : r2 < 0.89 ? 'ua0' : r2 < 0.97 ? 'ua1' : 'kho0';
  }
  function tinhO(cx, cz) {
    const rnd = bam(cx * 7 + 3, cz * 13 - 5), o = CFG.o, nCand = Math.ceil(CFG.matDo * o * o * 1.12);
    const ra = [];
    for (let k = 0; k < nCand; k++) {
      const x = (cx + rnd()) * o, z = (cz + rnd()) * o, r1 = rnd(), r2 = rnd(), rk = rnd(), goc = rnd() * Math.PI * 2, rh = rnd(), sang = rnd();
      const px = Math.floor((x - M.x0) * CFG.ppm), pz = Math.floor((z - M.z0) * CFG.ppm);
      if (px < 0 || pz < 0 || px >= M.w || pz >= M.h) continue;
      const pi = pz * M.w + px;
      if (!M.co[pi]) continue;
      const yt = matTren(x, z); if (yt == null) continue;
      const hd = G.heightAt ? G.heightAt(x, z) || 0 : 0;
      if (yt > hd + CFG.phu || yt < hd - 2.5) continue; // bị che (tán, mái, bụi, mặt nước) / không có mặt đất
      const ten = chonKieu(r1, r2, M.bien[pi] / CFG.ppm), K = KIEU[ten];
      ra.push(x, yt - 0.02, z, goc, K.h[0] + (K.h[1] - K.h[0]) * rh, K.nho ? rk : -1, CAO_IDX[ten], 0.95 + 0.3 * sang);
    }
    return new Float32Array(ra);
  }

  // =====================================================================
  //  VẼ: mỗi biến thể một InstancedMesh, viết lại ma trận khi người chơi đi
  // =====================================================================
  const uT = { value: 0 }, uK = { value: dungYen ? 0 : CFG.gio };
  const VE = new Array(SO).fill(null); // { im, cap, geo, mat, tris }
  function vatLieu(src, ten) {
    const map = src && src.map && src.map.image ? src.map : null;
    if (map) { map.anisotropy = Math.min(4, R.capabilities.getMaxAnisotropy()); map.needsUpdate = true; }
    const m = new THREE.MeshLambertMaterial({ map, alphaTest: CFG.cat, side: THREE.DoubleSide });
    m.name = 'co-dat:' + ten;
    m.onBeforeCompile = (sh) => {
      sh.uniforms.cdT = uT; sh.uniforms.cdK = uK;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float cdT;\nuniform float cdK;\nvarying float vCdY;')
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n\tobjectNormal = normalize( mix( objectNormal, vec3( 0.0, 1.0, 0.0 ), 0.75 ) );') // cỏ sáng như mặt đất, không tối mặt sau
        .replace('#include <begin_vertex>', [
          '#include <begin_vertex>',
          '\tvCdY = clamp( position.y, 0.0, 1.0 );',
          '#ifdef USE_INSTANCING',
          '\tfloat cdP = instanceMatrix[3][0] * 0.61 + instanceMatrix[3][2] * 0.47;',
          '#else',
          '\tfloat cdP = 0.0;',
          '#endif',
          '\tfloat cdA = cdK * vCdY * vCdY;',
          '\ttransformed.x += cdA * ( sin( cdT * 1.4 + cdP ) + 0.4 * sin( cdT * 3.1 + cdP * 1.7 ) );',
          '\ttransformed.z += cdA * ( 0.8 * cos( cdT * 1.2 + cdP * 1.3 ) + 0.35 * sin( cdT * 3.4 + cdP * 0.6 ) );',
        ].join('\n'));
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vCdY;')
        .replace('#include <color_fragment>', '#include <color_fragment>\n\tdiffuseColor.rgb *= mix( 0.62, 1.0, smoothstep( 0.0, 0.55, vCdY ) );') // gốc khóm tối như bóng sát đất
        .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n\tnormal = normalize( vNormal );');
    };
    m.customProgramCacheKey = () => 'co-dat-1';
    return m;
  }
  const f32 = (g) => {
    for (const k of ['position', 'normal', 'uv']) {
      const a = g.getAttribute(k); if (!a || (a.isBufferAttribute && a.array instanceof Float32Array && !a.normalized)) continue;
      const s = a.itemSize, f = new Float32Array(a.count * s);
      for (let i = 0; i < a.count; i++) { f[i * s] = a.getX(i); if (s > 1) f[i * s + 1] = a.getY(i); if (s > 2) f[i * s + 2] = a.getZ(i); }
      g.setAttribute(k, new THREE.BufferAttribute(f, s));
    }
  };
  function datMoHinh(gltf) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const mats = new Map();
    let co = 0;
    TEN.forEach((ten, vi) => {
      const nut = root.getObjectByName(ten); if (!nut) return;
      const geos = [];
      let src = null;
      nut.traverse((o) => {
        if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
        src = src || (Array.isArray(o.material) ? o.material[0] : o.material);
        const g = o.geometry.clone(); f32(g);
        g.applyMatrix4(new THREE.Matrix4().copy(nut.matrixWorld).invert().multiply(o.matrixWorld));
        for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
        if (!g.attributes.normal) g.computeVertexNormals();
        geos.push(g);
      });
      if (!geos.length) return;
      const geo = geos[0]; // mỗi biến thể là một lưới (convert.mjs gộp sẵn)
      let mat = mats.get(src); if (!mat) { mat = vatLieu(src, ten); mats.set(src, mat); }
      const cap = KIEU[ten].nho ? (NHE ? 1200 : 3400) : ten === 'tum' ? (NHE ? 0 : 260) : (NHE ? 300 : 900);
      if (!cap) return;
      const im = new THREE.InstancedMesh(geo, mat, cap);
      im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      im.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(cap * 3).fill(1), 3); im.instanceColor.setUsage(THREE.DynamicDrawUsage);
      im.count = 0; im.frustumCulled = false; im.castShadow = false; im.receiveShadow = true; im.matrixAutoUpdate = false; im.name = 'co-dat:' + ten;
      hold.add(im);
      VE[vi] = { im, cap, tris: (geo.index ? geo.index.count : geo.attributes.position.count) / 3 };
      co++;
    });
    if (!co) throw new Error('tệp không có biến thể cỏ nào');
  }

  const cp = new THREE.Vector3();
  let lx = 1e9, lz = 1e9, canVe = false;
  function viTri() { const P = G.player; if (P && P.pos) cp.set(P.pos.x, 0, P.pos.z); else cp.copy(G.camera.position); return cp; }
  function ve() {
    const p = viTri(); lx = p.x; lz = p.z; canVe = false;
    const thap = !!(G.quality && G.quality.low), Rr = CFG.R * (thap ? 0.65 : 1), gan = CFG.gan * (thap ? 0.8 : 1), mat = thap ? 0.45 : 1, o = CFG.o;
    const R2 = Rr * Rr, tum2 = CFG.tumXa * CFG.tumXa;
    const dem = new Int32Array(SO);
    const c0x = Math.floor((p.x - Rr) / o), c1x = Math.floor((p.x + Rr) / o), c0z = Math.floor((p.z - Rr) / o), c1z = Math.floor((p.z + Rr) / o);
    let tong = 0, tris = 0;
    for (let cz = c0z; cz <= c1z; cz++) for (let cx = c0x; cx <= c1x; cx++) {
      const A = CACHE.get(cx + ',' + cz); if (!A) continue;
      for (let j = 0; j < A.length; j += SL) {
        const x = A[j], z = A[j + 2], dx = x - p.x, dz = z - p.z, d2 = dx * dx + dz * dz;
        if (d2 >= R2) continue;
        const vi = A[j + 6], V = VE[vi]; if (!V) continue;
        const d = Math.sqrt(d2), rk = A[j + 5];
        let s = A[j + 4];
        if (rk >= 0) { // khóm nhỏ: thưa dần, to dần
          const t = d <= gan ? 0 : Math.min(1, (d - gan) / (Rr - gan)), u = 1 - t, f = (CFG.xaToi + (1 - CFG.xaToi) * u * u) * mat;
          if (rk >= f) continue;
          s *= 1 + 0.55 * t;
        } else if (TEN[vi] === 'tum' && d2 > tum2) continue;
        const mep = Math.min(1, (Rr - d) / 4); if (mep <= 0.05) continue;
        s *= mep < 1 ? mep * mep * (3 - 2 * mep) : 1;
        const b = dem[vi]; if (b >= V.cap) continue;
        dem[vi] = b + 1;
        const a = A[j + 3], c = Math.cos(a) * s, sn = Math.sin(a) * s, e = V.im.instanceMatrix.array, k = b * 16;
        e[k] = c; e[k + 1] = 0; e[k + 2] = -sn; e[k + 3] = 0;
        e[k + 4] = 0; e[k + 5] = s; e[k + 6] = 0; e[k + 7] = 0;
        e[k + 8] = sn; e[k + 9] = 0; e[k + 10] = c; e[k + 11] = 0;
        e[k + 12] = x; e[k + 13] = A[j + 1]; e[k + 14] = z; e[k + 15] = 1;
        const cl = A[j + 7], ca = V.im.instanceColor.array; ca[b * 3] = cl * 0.96; ca[b * 3 + 1] = cl * 1.06; ca[b * 3 + 2] = cl * 0.86;
      }
    }
    for (let vi = 0; vi < SO; vi++) {
      const V = VE[vi]; if (!V) continue;
      V.im.count = dem[vi]; V.im.visible = dem[vi] > 0;
      V.im.instanceMatrix.needsUpdate = true; V.im.instanceColor.needsUpdate = true;
      tong += dem[vi]; tris += dem[vi] * V.tris;
    }
    S.count = tong; S.tris = Math.round(tris);
  }
  // xếp các ô cần tính quanh người chơi (gần trước), bỏ ô xa khỏi bộ nhớ đệm
  function xepCho() {
    const p = viTri(), o = CFG.o, Rr = CFG.R + o, c0x = Math.floor((p.x - Rr) / o), c1x = Math.floor((p.x + Rr) / o), c0z = Math.floor((p.z - Rr) / o), c1z = Math.floor((p.z + Rr) / o);
    const ds = [];
    for (let cz = c0z; cz <= c1z; cz++) for (let cx = c0x; cx <= c1x; cx++) {
      const k = cx + ',' + cz; if (CACHE.has(k)) continue;
      const dx = (cx + 0.5) * o - p.x, dz = (cz + 0.5) * o - p.z, d2 = dx * dx + dz * dz;
      if (d2 > Rr * Rr) continue;
      ds.push([d2, cx, cz]);
    }
    ds.sort((a, b) => a[0] - b[0]);
    CHO.length = 0; for (const q of ds) CHO.push(q);
    if (CACHE.size > 900) {
      const xa2 = (CFG.R + 24) ** 2;
      for (const k of CACHE.keys()) { const [cx, cz] = k.split(',').map(Number), dx = (cx + 0.5) * o - p.x, dz = (cz + 0.5) * o - p.z; if (dx * dx + dz * dz > xa2) CACHE.delete(k); }
    }
  }
  S.rebuild = () => { CACHE.clear(); xepCho(); canVe = true; };
  S.matNa = M; S.dangTinh = () => CHO.length; // để kiểm tra (ảnh mặt nạ, đợi tính xong các ô)
  S.show = (on) => { hien = !!on; hold.visible = hien; };

  // =====================================================================
  //  TẢI: khi bản đồ đã có ảnh chụp từ trên cao
  // =====================================================================
  let now = 0, hen = 3, dangTai = false, verCho = -1, choLuc = -1;
  async function lay(url) {
    if (W.ext && typeof W.ext.taiGLB === 'function') return W.ext.taiGLB(url);
    const [L, Mo] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]).catch((e) => { e.khongThuLai = true; throw e; });
    const D = Mo.MeshoptDecoder || Mo.default; if (!L.GLTFLoader || !D || D.supported === false) { const e = new Error('không dùng được GLTFLoader / MeshoptDecoder'); e.khongThuLai = true; throw e; }
    if (D.ready) await D.ready;
    const l = new L.GLTFLoader(); l.setMeshoptDecoder(D); return l.loadAsync(url);
  }
  async function tai() {
    dangTai = true; S.state = 'loading'; S.tries++;
    S.url = CFG.dir + CFG.f + (NHE || S.tries > 1 ? '-nhe' : '') + '.glb';
    try {
      let gltf; try { gltf = await lay(S.url); } catch (e) { if (e && e.khongThuLai) S.tries = 99; throw e; }
      try { datMoHinh(gltf); } catch (e) { S.tries = 99; throw e; }
      S.state = 'ready'; S.error = null; S.rebuild();
    } catch (e) {
      S.error = (e && e.message) || String(e);
      if (S.tries < 2) { S.state = 'idle'; hen = now + CFG.retryAfter; }
      else { S.state = 'failed'; console.warn('[cỏ mọc trên đất] không tải được cỏ mô hình — mặt đất giữ ảnh cỏ: ' + S.error); }
    }
    dangTai = false;
  }
  G.onUpdate((dt, t) => {
    now = t || 0; uT.value = now;
    const BD = G.banDo;
    // mặt nạ: bản đồ vừa có ảnh chụp mới (đợi một giây cho chắc)
    if (BD && BD.nen && BD.nen.kind === 'anh' && BD.nen.ver !== M.ver) {
      if (verCho !== BD.nen.ver) { verCho = BD.nen.ver; choLuc = now; }
      else if (now - choLuc > 1 && !(G.activity && G.activity.current)) {
        let ok = false;
        try { ok = dungMatNa(); } catch (e) { S.error = 'mặt nạ: ' + ((e && e.message) || e); console.warn('[cỏ mọc trên đất] dựng mặt nạ lỗi', e); }
        if (!ok) M.ver = BD.nen.ver; // không thử lại ảnh này
        else if (S.state === 'ready') S.rebuild();
      }
    }
    if (!M.ok) return;
    if (S.state === 'idle' && !dangTai && now >= hen) {
      if (navigator.connection && navigator.connection.saveData) S.state = 'skipped';
      else tai();
    }
    if (S.state !== 'ready' || !hien) return;
    const p = viTri();
    if (Math.abs(p.x - lx) + Math.abs(p.z - lz) > CFG.buoc) { xepCho(); canVe = true; }
    if (CHO.length) {
      for (let i = 0; i < CFG.oMoiKhung && CHO.length; i++) { const [, cx, cz] = CHO.shift(); CACHE.set(cx + ',' + cz, tinhO(cx, cz)); }
      canVe = true;
    }
    if (canVe) ve();
  }, 61);

  // ghi công cuối bảng Cài đặt
  if (G.events && G.events.on) G.events.on('ui:settings', (box) => {
    if (!box || !box.appendChild || S.state !== 'ready' || !hien || !U || !U.el) return;
    const link = (p, label, href) => { const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px'; p.append(a); };
    const p = U.el('p', 'muted small', 'Cỏ mọc trên đất dùng mô hình 3D trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (tách từng khóm, bỏ phần thừa, giảm mặt, thu nhỏ ảnh): ');
    CREDIT.forEach(([la, goc, tg, href], i) => { if (i) p.append('; '); p.append(la + ': '); link(p, '"' + goc + '"', href); p.append(' của ' + tg); });
    p.append('. '); link(p, 'Giấy phép CC BY 4.0', BY); box.appendChild(p);
  });
}
