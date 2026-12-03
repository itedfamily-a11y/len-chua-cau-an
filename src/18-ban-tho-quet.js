// =====================================================================
//  HAI PHO BÊN BÀN THỜ CHÍNH ĐIỆN — MÔ HÌNH 3D TẢI VỀ (2026-12-03)
//  Chủ chùa gửi "wood-carving.glb" và "dizangpusa_v2022-hipory-4k-materialtest.glb" với lời: "Thay tượng địa tạng và tượng quan âm trong đại hùng bảo điện bằng 2 file GLB sau".
//  - Bên trái (phía người xem nhìn vào): Bồ Tát Quán Thế Âm = "Wood-carving" (Thunk3D scanner, Sketchfab Diana123456, CC BY 4.0) — bản quét tượng gỗ chạm:
//    Bồ Tát ngồi trên tảng đá phủ khăn, tay phải giơ ấn, tay trái nâng bình, hào quang chạm thủng hình búp sen, đế hộp gỗ chạm.
//    File gốc KHÔNG có ảnh bề mặt → lúc dựng file trong game đã gộp đỉnh (mặt mịn), làm nét nhẹ và nướng bóng khe nếp vào màu đỉnh: thân ngà trắng
//    như pho sứ cũ, đế gỗ sơn son sẫm (tests-local/quan-am-tools/qa-go.mjs, lệnh ở LENH-TUONG-QUAN-AM-GO.md). Vẽ bằng chính vật liệu sứ trắng của bàn thờ
//    (W.banTho.whiteMat: bóng phủ, phản chiếu "phòng ấm", sáng nhẹ ban đêm) nên cùng một chất với bình sứ, khăn sứ cũ.
//    Hai bản: quan-am-go.glb 160 nghìn mặt (~0,9 MB, máy tính); quan-am-go-nhe.glb 60 nghìn mặt (máy cảm ứng, máy yếu, lần thử lại).
//  - Bên phải: Bồ Tát Địa Tạng = hai file của Điện Địa Tạng (dia-tang-4k.glb / dia-tang.glb; "diZangPuSa_v2022-HiPory-4K-MaterialTest", chiwei, CC BY 4.0).
//    Hai nơi dùng CHUNG một lần tải (W.ext.taiGLB, khai báo ở đây; 17-dia-tang-quet.js cũng gọi): cùng đường dẫn → một lần đọc và giải mã; mỗi nơi nhân bản cảnh
//    và vật liệu, chung lưới và ảnh → không tốn thêm bộ nhớ đồ hoạ. Vật liệu thếp vàng như ở Điện Địa Tạng.
//  - Đặt đúng chỗ hai pho cũ (W.banTho.ben.*.seat: tâm mặt phiến đá dưới pho, quay ±0,2 rad vào giữa), đầu hai pho cao ngang nhau và ngang đầu pho cũ
//    (≈ 3,35 m trên phiến đá; đầu pho giữa ở 5,08 m). Chiều cao chỉnh ở CFG.*.height, màu Địa Tạng ở CFG.diaTang.mat.col.
//  - Chỉ tải khi người chơi tới gần chính điện (CFG.near mét quanh bàn thờ). Máy bật "tiết kiệm dữ liệu" thì không tải. Lỗi ở pho nào thì pho ấy giữ tượng dựng bằng mã
//    (18-ban-tho.js), thử lại một lần sau 45 giây bằng bản nhẹ; lỗi import() / mô hình hỏng thì không thử lại. Một dòng console.warn.
//  - Khi pho tải về hiện: nhóm mesh pho cũ bị ẩn (W.banTho.ben.*.grp), quầng sáng sau đầu dời ra sau đầu tượng mới, quầng minh châu tới viên ngọc trên tay Địa Tạng,
//    bản đồ bóng đèn rọi dựng lại (W.banTho.veLaiBong); ghi công ở cuối bảng Cài đặt.
//  - Cắt cảnh: nhóm "bọc" của mỗi pho nằm trong W.chinhDien.meshIn (setVis của 18-chinh-dien bật / tắt nó như nội thất); show() bật / tắt nhóm con bên trong.
//  - Trạng thái: W.banTho.quet = { quanAm: S, diaTang: S }, S = { state: 'idle' | 'loading' | 'ready' | 'failed' | 'skipped', url, error, tris, tries, mesh, show(bool) }.
// =====================================================================
function installBanThoQuet(G) {
  const { THREE, world: W, util: U } = G;
  if (!W || !G.onUpdate) return;

  // ---------- tải GLB dùng chung (một đường dẫn → một Promise) ----------
  // Trả gltf của GLTFLoader; NGƯỜI DÙNG PHẢI NHÂN BẢN: gltf.scene.clone(true) (chung lưới + vật liệu) rồi clone vật liệu trước khi đổi thông số.
  // Lỗi import / máy không chạy được WebAssembly gắn e.khongThuLai = true. Lỗi tải file: bỏ khỏi bộ nhớ đệm để lần sau tải lại được.
  W.ext = W.ext || {};
  if (!W.ext.taiGLB) {
    let loader = null; const cache = new Map();
    const getLoader = async () => {
      if (loader) return loader;
      let L, D;
      try {
        const [A, B] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]);
        L = A.GLTFLoader; D = B.MeshoptDecoder || B.default;
      } catch (e) { e.khongThuLai = true; throw e; }
      if (!L || !D || D.supported === false) { const e = new Error(L && D ? 'trình duyệt không chạy được WebAssembly (MeshoptDecoder không dùng được)' : 'addon không có GLTFLoader / MeshoptDecoder'); e.khongThuLai = true; throw e; }
      if (D.ready) await D.ready;
      loader = new L(); loader.setMeshoptDecoder(D);
      return loader;
    };
    W.ext.taiGLB = (url) => {
      if (!cache.has(url)) cache.set(url, getLoader().then((l) => l.loadAsync(url)).catch((e) => { cache.delete(url); throw e; }));
      return cache.get(url);
    };
  }

  const BT = W.banTho, BEN = BT && BT.ben;
  if (!BEN || (!BEN.quanAm && !BEN.diaTang)) return;

  const CFG = {
    near: 45,            // m quanh bàn thờ (tâm hai pho): bắt đầu tải từ sân trước chính điện
    retryAfter: 45,      // giây
    quanAm: {
      url: 'assets/mo-hinh/quan-am-go-nhe.glb', urlHi: 'assets/mo-hinh/quan-am-go.glb',
      height: 5.1,       // m, đáy đế hộp → đỉnh hào quang (đầu ở 0,655 chiều cao ≈ 3,35 m như đầu pho cũ; rộng 0,433 → 2,2 m; sâu 0,331 → 1,7 m)
      headGlow: [0, 0.66, -0.1], // quầng sau đầu, trong hệ của file (cao 1; mặt +z): giữa gáy và hào quang
      minTris: 20000,
    },
    diaTang: {
      url: 'assets/mo-hinh/dia-tang.glb', urlHi: 'assets/mo-hinh/dia-tang-4k.glb',
      height: 4.35,      // m, đáy tảng đá → đỉnh hào quang lửa (đầu ở 0,77 ≈ 3,35 m; rộng và sâu 0,53 → 2,3 m)
      headGlow: [0, 0.77, -0.15], pearl: [0.012, 0.426, 0.014], pearlSize: 0.75, // viên minh châu trong hệ của file (đo ở 17-dia-tang-quet.js / pearl.mjs)
      // như Điện Địa Tạng nhưng số giữa của col cao hơn: cạnh tượng Phật vàng ở giữa, vàng cam của file trông như đồng → kéo về vàng thếp
      mat: { rough: 0.42, metal: 0.75, env: 1.1, col: [1.3, 1.42, 1.12], glow: 0.14 },
      matNoEnv: { rough: 0.7, metal: 0, env: 0, col: [0.9, 0.88, 0.84], glow: 0.35 },
      minTris: 20000,
    },
  };
  const CREDIT = [
    { key: 'quanAm', text: 'Tượng Bồ Tát Quán Thế Âm bên trái bàn thờ Chính điện là mô hình 3D "Wood-carving" (bản quét Thunk3D scanner, tác giả Diana123456 trên Sketchfab), giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (gộp đỉnh, giảm số mặt, tô màu ngà và màu đế gỗ, nướng bóng khe nếp).',
      href: 'https://sketchfab.com/3d-models/wood-carving-3f19842305bc479ca65d92fb5d40d60a', licence: 'https://creativecommons.org/licenses/by/4.0/' },
    { key: 'diaTang', text: 'Tượng Bồ Tát Địa Tạng bên phải bàn thờ Chính điện là mô hình 3D "diZangPuSa_v2022-HiPory-4K-MaterialTest" của chiwei trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (giảm số mặt, thu nhỏ ảnh bề mặt, chỉnh vật liệu).',
      href: 'https://sketchfab.com/3d-models/dizangpusa-v2022-hipory-4k-materialtest-c65b04e74d5843b6898b2918c2969d73', licence: 'https://creativecommons.org/licenses/by/4.0/' },
  ];

  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const pickUrl = (C) => { // như 17-dia-tang-quet.js: cùng máy chọn cùng bản → Địa Tạng dùng chung một lần tải với Điện Địa Tạng
    let small = !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);
    try { if (G.renderer.capabilities.maxTextureSize < 4096) small = true; } catch (e) { small = true; }
    return small ? C.url : C.urlHi;
  };
  // quầng sáng tĩnh (07-fx.js gắn q.fx = { pts, i }): đặt lại vị trí / cỡ; q giữ số gốc để trả về pho cũ
  const glowTo = (q, x, y, z, size) => { if (!q || !q.fx) return; q.fx.pts.set(q.fx.i, x, y, z, size, q.r, q.g, q.b, 1); q.fx.pts.commit(); };
  const glowBack = (q) => { if (q) glowTo(q, q.x, q.y, q.z, q.size); };
  const meshIn = (W.chinhDien && W.chinhDien.meshIn) || null;
  const hallShown = () => { const B = BEN.quanAm || BEN.diaTang, m = B && B.grp && B.grp.children[0]; return m ? m.visible !== false : true; };
  const aniso = (() => { try { return Math.min(8, G.renderer.capabilities.getMaxAnisotropy()); } catch (e) { return 1; } })();
  const dtMats = []; // vật liệu Địa Tạng (ngày / đêm)
  const QUET = (BT.quet = {});
  const center = (() => { let x = 0, z = 0, n = 0; for (const B of [BEN.quanAm, BEN.diaTang]) if (B) { x += B.seat.x; z += B.seat.z; n++; } return { x: x / n, z: z / n }; })();

  // ---------- đặt một pho ----------
  function place(key, gltf) {
    const B = BEN[key], C = CFG[key], S = QUET[key];
    const src = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!src) throw new Error('mô hình không có cảnh');
    const root = src.clone(true); // chung lưới + vật liệu với nơi khác dùng cùng file → vật liệu clone riêng bên dưới
    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root), size = box.getSize(new THREE.Vector3());
    if (!(size.y > 1e-6) || !isFinite(size.x + size.y + size.z)) throw new Error('mô hình rỗng');
    const env = BT.envTex && BT.envTex();
    let tris = 0, withMap = 0; const swap = new Map();
    const matOf = (m) => {
      if (!m) return m;
      if (key === 'quanAm') return BT.whiteMat || m; // sứ trắng của bàn thờ (màu đỉnh ngà + bóng khe nếp nằm trong file)
      if (!swap.has(m)) {
        const M = env ? C.mat : C.matNoEnv;
        const n = new THREE.MeshStandardMaterial({ map: m.map || null, side: m.side, transparent: !!m.transparent, alphaTest: m.alphaTest || 0 });
        n.roughness = M.rough; n.metalness = M.metal; n.color.setRGB(M.col[0], M.col[1], M.col[2]);
        if (n.map) {
          withMap++;
          if (n.map.anisotropy !== aniso) { n.map.anisotropy = aniso; n.map.needsUpdate = true; } // ảnh dùng chung với Điện Địa Tạng: đã đặt thì thôi (khỏi đẩy lại 4096 px)
          n.emissive.setHex(0xffffff); n.emissiveMap = n.map; n.emissiveIntensity = M.glow;
          try { G.renderer.initTexture(n.map); } catch (e) { /* lần vẽ đầu tự đẩy ảnh lên */ }
        }
        if (env && M.env > 0) { n.envMap = env; n.envMapIntensity = M.env; if (BT.envMats) BT.envMats.push(n); } // 18-ban-tho.js gán lại bản đồ phản chiếu khi khôi phục ngữ cảnh WebGL
        n.userData.ngay = { env: M.env, glow: M.glow };
        swap.set(m, n); dtMats.push(n);
      }
      return swap.get(m);
    };
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      o.material = Array.isArray(o.material) ? o.material.map(matOf) : matOf(o.material);
      o.castShadow = true; o.receiveShadow = true; // bóng đèn rọi tĩnh của bàn thờ (dựng lại khi đổi pho)
    });
    if (tris < C.minTris) throw new Error('mô hình quá ít mặt: ' + Math.round(tris));
    if (key === 'diaTang' && !withMap) throw new Error('mô hình không có ảnh bề mặt'); // GLTFLoader nuốt lỗi giải mã ảnh (map = null): tượng trơn thì thà giữ pho cũ
    // gốc của file = tâm đáy (đã chuẩn hoá cao 1); lún 1 cm vào phiến đá cho kín mép đáy
    const k = C.height / size.y, seat = B.seat;
    root.position.y -= box.min.y;
    const hold = new THREE.Group(); hold.name = 'chinhDien:pho-quet-' + key;
    hold.add(root); hold.scale.setScalar(k); hold.position.set(seat.x, seat.y - 0.01, seat.z); hold.rotation.y = seat.yaw;
    const wrap = new THREE.Group(); wrap.name = 'chinhDien:pho-quet-boc-' + key; wrap.add(hold);
    wrap.visible = hallShown(); G.scene.add(wrap); if (meshIn) meshIn.push(wrap); // cắt cảnh cùng nội thất điện
    wrap.updateMatrixWorld(true);
    const wp = (p) => root.localToWorld(new THREE.Vector3(p[0], p[1], p[2])); // root giữ hệ của file (cao 1)
    const hg = wp(C.headGlow), pg = C.pearl ? wp(C.pearl) : null;
    const qHead = key === 'diaTang' ? B.glows[1] : B.glows[0], qPearl = key === 'diaTang' ? B.glows[0] : null;
    S.mesh = hold; S.tris = Math.round(tris);
    S.show = (scan) => { // true: mô hình tải về; false: pho dựng bằng mã (so sánh / gỡ lỗi)
      scan = !!scan;
      hold.visible = scan; B.grp.visible = !scan;
      if (scan) { glowTo(qHead, hg.x, hg.y, hg.z, qHead ? qHead.size : 2); if (qPearl && pg) glowTo(qPearl, pg.x, pg.y, pg.z, C.pearlSize); }
      else { glowBack(qHead); glowBack(qPearl); }
      if (BT.veLaiBong) BT.veLaiBong();
    };
    S.show(true);
  }

  async function load(key) {
    const C = CFG[key], S = QUET[key];
    S.state = 'loading'; S.tries++;
    try {
      S.url = (S.tries > 1 && S.url === C.urlHi) ? C.url : pickUrl(C); // lần thử lại sau khi bản nét hỏng: lùi về bản nhẹ
      const gltf = await W.ext.taiGLB(S.url);
      try { place(key, gltf); } catch (e) { e.khongThuLai = true; throw e; }
      S.state = 'ready'; S.error = null;
    } catch (e) {
      S.error = (e && e.message) || String(e);
      if (e && e.khongThuLai) S.tries = 99;
      if (S.tries < 2) { S.state = 'idle'; S.next = now + CFG.retryAfter; }
      else { S.state = 'failed'; console.warn('[chính điện] không tải được tượng ' + (key === 'quanAm' ? 'Quan Âm' : 'Địa Tạng') + ' (mô hình 3D) — giữ pho dựng bằng mã: ' + S.error); }
    }
  }

  for (const key of ['quanAm', 'diaTang']) if (BEN[key] && BEN[key].grp) QUET[key] = { state: 'idle', url: CFG[key].urlHi, error: null, tris: 0, tries: 0, next: 0, mesh: null, show: null };
  let now = 0;
  const near2 = CFG.near * CFG.near;
  G.onUpdate((dt, t) => {
    now = t || 0;
    // Địa Tạng ban đêm: phản chiếu + tự sáng nhẹ hơn ban ngày một chút (như vàng của bàn thờ, 18-ban-tho.js khối 'ngày đêm')
    if (dtMats.length) { const n = (G.tod && G.tod.night) || 0; for (const m of dtMats) { const d = m.userData.ngay; m.envMapIntensity = d.env * (1 + 0.25 * n); m.emissiveIntensity = d.glow * (1 + 0.5 * n); } }
    let wait = false;
    for (const key in QUET) { const S = QUET[key]; if (S.state === 'idle') { wait = true; break; } }
    if (!wait) return;
    const P = G.player; if (!P || !P.pos) return;
    const dx = P.pos.x - center.x, dz = P.pos.z - center.z;
    if (dx * dx + dz * dz > near2) return;
    for (const key in QUET) {
      const S = QUET[key]; if (S.state !== 'idle' || now < S.next) continue;
      const conn = navigator.connection;
      if (conn && conn.saveData) { S.state = 'skipped'; continue; }
      load(key);
    }
  }, 58);

  // ghi công tác giả (CC BY 4.0) ở cuối bảng Cài đặt, cho pho nào đang hiện bản tải về
  if (G.events && G.events.on) G.events.on('ui:settings', (box) => {
    if (!box || !box.appendChild) return;
    for (const c of CREDIT) {
      const S = QUET[c.key]; if (!S || S.state !== 'ready' || !S.mesh || !S.mesh.visible) continue;
      const p = U.el('p', 'muted small', c.text + ' ');
      [['Xem mô hình gốc', c.href], ['Giấy phép CC BY 4.0', c.licence]].forEach(([label, href], i) => {
        const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
        a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px';
        if (i) p.append(' · ');
        p.append(a);
      });
      box.appendChild(p);
    }
  });
}
