// =====================================================================
//  ĐỒ VƯỜN QUAN ÂM — LIỄU, ĐÁ CẢNH, TỊNH BÌNH, ĐÈN, GHẾ ĐÁ, CỎ NẾN, RÙA THEO MÔ HÌNH 3D (2026-12-03)
//  Chủ chùa: "Còn rất nhiều hiệu ứng ở đây vẫn là các khối, cho phép truy cập https://sketchfab.com/ để tìm ... sao cho vườn quan âm chân thật nhìn 3D
//  sống động hơn". Tám mô hình trên Sketchfab (chủ chùa đăng nhập, cho tải), đã chuyển cho vừa trò chơi (lệnh ở tests-local/do-vuon-tools):
//      liễu rủ             "Willow" — evolveduk, CC BY 4.0                                              → lieu.glb       (loài 'lieu': thân + lá)
//      đá cảnh             "Rocks Set Stone Collection Scan" — Pers Scans, CC BY 4.0                    → da-canh.glb    (loài 'da': 5 tảng đá quét từ đá thật)
//      tịnh bình           "1921.631 Water Ewer for Rituals (Kundika)" — Cleveland Museum of Art, CC0   → tinh-binh.glb  (loài 'binh': bình nước làm lễ bằng đồng, hiện vật bảo tàng)
//      ghế đá              "Stone Bench" — Maria Canitrot, CC BY 4.0                                    → ghe-da.glb     (loài 'ghe')
//      đèn lồng giấy       "Japanese Style Lantern" — Mizuchi Sensei, CC BY 4.0                         → long-den.glb   (loài 'longden': giấy tự sáng + khung)
//      đèn thấp ven lối    "Old Japanese Lamp : Andon" — K, CC BY 4.0                                   → den-andon.glb  (loài 'andon': tự sáng)
//      cỏ nến              "Cattail" — Hakujin, CC BY 4.0                                               → co-nen.glb     (loài 'conen': 3–4 dáng)
//      rùa                 "Japanese Pond Turtle" — ffish.asia / floraZia.com, CC0                      → rua.glb        (loài 'rua': 2 dáng)
//  Mỗi tệp có bản máy tính và bản nhẹ (thêm đuôi -nhe: máy cảm ứng / đồ hoạ thấp). Trong tệp, mỗi nút là một lưới, extras { loai, dang, phan, cao, rong, … }.
//  THAY CÁI GÌ (chỗ đặt đọc ở W.quanAmVien.do, 19-quan-am-vien.js ghi bằng toạ độ thế giới; lưới dựng bằng mã của món ấy ẩn đi khi mô hình hiện, tệp lỗi thì giữ):
//      bốn cây liễu quanh hồ Cam Lồ ('qav:lieu') và cành dương liễu trong tịnh bình ('qav:canh-lieu': chính mô hình liễu thu nhỏ còn một phần mười) · đá lô nhô mép
//      nam đảo và tảng đá giữa đảo ('qav:da-dao') · tịnh bình trên tảng đá ('qav:binh') · năm ghế đá ('qav:ghe') · tám đèn lồng treo trên cột đèn quanh hồ ('qav:long', cột gỗ giữ nguyên) · mười đèn thấp ở cửa
//      rừng trúc và dọc lối rừng trúc ('qav:den-thap').
//  THÊM CÁI GÌ: đá nổi trên mặt hồ, đá cạnh gốc liễu (có vật cản, đặt khi tệp đá tải xong), cụm cỏ nến ven mép nước, rùa phơi nắng trên đá, trên đảo và bờ kè.
//  Quầng sáng đêm, ánh đèn trên lối lát, vật cản của cột đèn / ghế / liễu không đổi (vẫn do 19-quan-am-vien.js và 19-den-dem.js lo).
//  BỘ TẢI: tám tệp tải lần lượt, 6 giây sau khi game chạy; tệp lỗi thử lại một lần sau 45 giây bằng bản nhẹ, vẫn lỗi thì bỏ (một dòng console.warn, món ấy giữ bản
//  dựng bằng mã). Máy bật "tiết kiệm dữ liệu" thì không tải. Mỗi dáng × phần là một InstancedMesh. Liễu, đá, ghế, bình có đổ bóng. Liễu và cỏ nến đung đưa nhẹ
//  (máy bật "giảm chuyển động": đứng yên). Đèn tự sáng theo giờ (G.denDem.dem: ngày mờ, đêm rõ).
//  Trạng thái: G.world.doVuon = { state: 'idle' | 'loading' | 'ready' | 'failed' | 'skipped', tep: { <tên tệp>: { state, url, error, count } }, count, tris,
//  hang (chỗ đặt theo loài), show(bool), credit, cfg }. Ghi công ở cuối bảng Cài đặt (chỉ những tệp đã tải được; kèm bướm của 19-buom.js nếu có).
// =====================================================================
function installDoVuon(G) {
  const { THREE, util: U, world: W, scene } = G;
  const QS = typeof QA_SITE !== 'undefined' ? QA_SITE : null, QV = W && W.quanAmVien, DO = QV && QV.do, col = G.collide;
  if (!THREE || !U || !QS || !DO || !G.renderer || !G.onUpdate || W.doVuon) return;

  const BY = 'https://creativecommons.org/licenses/by/4.0/', C0 = 'https://creativecommons.org/publicdomain/zero/1.0/';
  const CFG = {
    dir: 'assets/mo-hinh/',
    // loai: loài trong tệp; an: khoá trong W.quanAmVien.do.luoi (các lưới dựng bằng mã phải ẩn khi tệp hiện); bong: có đổ bóng;
    // gio: [a, b] ngọn lệch ≈ a × (độ cao)² + b × (khoảng cách tới trục thân)² mét; sang: [ngày, đêm] độ tự sáng; mau: hệ số nhân màu theo tên vật liệu trong tệp
    tep: [
      { ten: 'lieu', loai: 'lieu', an: 'lieu', bong: true, gio: [0, 0.0042], la: 'liễu rủ quanh hồ Cam Lồ', goc: 'Willow', tg: 'evolveduk', gp: 'CC BY 4.0', gph: BY, href: 'https://sketchfab.com/3d-models/willow-422de2372f3d46dfb314a0cd5da512fe' },
      { ten: 'da-canh', loai: 'da', an: 'da', bong: true, la: 'đá cảnh trên đảo, trên mặt hồ và cạnh gốc liễu', goc: 'Rocks Set Stone Collection Scan', tg: 'Pers Scans', gp: 'CC BY 4.0', gph: BY, href: 'https://sketchfab.com/3d-models/rocks-set-stone-collection-scan-b45a40fd145c4b9ba7bc5351d344db17' },
      { ten: 'tinh-binh', loai: 'binh', an: 'binh', bong: true, la: 'tịnh bình trên đảo đá', goc: '1921.631 Water Ewer for Rituals (Kundika)', tg: 'Cleveland Museum of Art', gp: 'CC0', gph: C0, href: 'https://sketchfab.com/3d-models/1921631-water-ewer-for-rituals-kundika-f469d0ee3bd9496bb5297c803d4b1e0c' },
      { ten: 'ghe-da', loai: 'ghe', an: 'ghe', bong: true, la: 'ghế đá', goc: 'Stone Bench', tg: 'Maria Canitrot', gp: 'CC BY 4.0', gph: BY, href: 'https://sketchfab.com/3d-models/stone-bench-1337587058ba41ff8d70bdfc9dd04ec7' },
      { ten: 'long-den', loai: 'longden', an: 'long', sang: [0.3, 1.0], la: 'đèn lồng giấy quanh hồ', goc: 'Japanese Style Lantern', tg: 'Mizuchi Sensei', gp: 'CC BY 4.0', gph: BY, href: 'https://sketchfab.com/3d-models/japanese-style-lantern-bedd61104d3b458b93fe2c78874ae8e0' },
      { ten: 'den-andon', loai: 'andon', an: 'thap', sang: [0.25, 1.0], la: 'đèn thấp dọc lối rừng trúc', goc: 'Old Japanese Lamp : Andon', tg: 'K', gp: 'CC BY 4.0', gph: BY, href: 'https://sketchfab.com/3d-models/old-japanese-lamp-andon-0f5cff9fb78b4657b26ddefff4e10fcf' },
      { ten: 'co-nen', loai: 'conen', gio: [0.03, 0], la: 'cỏ nến ven hồ', goc: 'Cattail', tg: 'Hakujin', gp: 'CC BY 4.0', gph: BY, href: 'https://sketchfab.com/3d-models/cattail-00cf5598ba274050b784b8a4beb00f03' },
      { ten: 'rua', loai: 'rua', la: 'rùa phơi nắng', goc: 'Japanese Pond Turtle', tg: 'ffish.asia / floraZia.com', gp: 'CC0', gph: C0, href: 'https://sketchfab.com/3d-models/cc0-japanese-pond-turtle-b6377a0d28cf45349dda4945669e4ec1' },
    ],
    start: 6.0, cach: 0.5,   // giây sau khi game chạy thì tải tệp đầu; nghỉ giữa hai tệp
    retryAfter: 45,          // giây; lần thử lại dùng bản nhẹ
    cat: 0.4,                // ngưỡng cắt alpha của lá
    lieu: 0.82,              // cỡ liễu so với mô hình (mô hình cao 7,4 m, tán rộng 8,3 m)
    canh: 0.09,              // cỡ cành dương liễu trong tịnh bình so với mô hình liễu (cao ≈ 0,67 m, toả ≈ 0,75 m)
    longden: 1.2,            // cỡ đèn lồng so với mô hình (mô hình cao 0,52 m kể cả móc)
    rua: 1.6,                // cỡ rùa so với mô hình (mô hình dài 0,2 m như rùa thật; để to hơn cho dễ thấy)
    da3: 0.821,              // chiều cao tảng đá dáng 3 trong da-canh.glb (rùa nằm trên đỉnh tảng đá nổi; đổi tệp đá thì sửa số này)
    mau: {},                 // hệ số nhân màu theo tên vật liệu trong tệp, vd { 'tinh-binh': [1.2, 1.2, 1.2] }
  };
  const S = (W.doVuon = { state: 'idle', tep: {}, count: 0, tris: 0, hang: null, show: null, credit: null, shown: true, cfg: CFG, small: false, error: null });
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);
  const dungYen = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const TAU = Math.PI * 2, DOr = Math.PI / 180;
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[đồ vườn]', name, e); if (G.errors) G.errors.push('Đồ vườn Quan Âm/' + name + ': ' + (e && e.message)); } };

  // ---------- chỗ đặt (toạ độ thế giới; số ngẫu nhiên cố định: ai chơi cũng thấy cùng một vườn) ----------
  // một hàng: { x, y, z, s (số, hoặc hàm của extras dáng được chọn), yaw, dang (số | mảng), thua (bỏ ở bản nhẹ), can (tên tệp phải tải xong trước), vc (bán kính vật cản thêm khi đặt) }
  const HANG = (S.hang = { lieu: [], da: [], binh: [], ghe: [], longden: [], andon: [], conen: [], rua: [] });
  const them = (loai, o) => { o.seed = 500 + HANG[loai].length * 13; HANG[loai].push(o); return o; };
  const r = U.rng(81207), rr = (a, b) => a + (b - a) * r();
  const HO = QS.ho, hx = HO.x, hz = HO.z, RW = HO.rw, WY = (QV.sen && +QV.sen.y) || 0.17;
  const pads = (QV.sen && QV.sen.pads) || [];
  const xaSen = (x, z, d) => pads.every((p) => Math.hypot(p.x - x, p.z - z) > p.r + d);   // true: không đè lên lá sen nào
  const huong = (dx, dz) => Math.atan2(-dz, dx);                                          // góc quay quanh trục đứng đưa trục x của mô hình về hướng (dx, dz)

  safe('liễu', () => {
    (DO.lieu || []).forEach((t, i) => them('lieu', { x: t.x, y: 0, z: t.z, s: CFG.lieu * (t.s || 1), yaw: U.rng((t.seed || i) + 17)() * TAU }));
    if (DO.canh) them('lieu', { x: DO.canh.x, y: DO.canh.y - 0.04, z: DO.canh.z, s: CFG.canh, yaw: 2.2 });   // cành dương liễu trong tịnh bình: cả cây liễu thu nhỏ
  });
  safe('đá', () => {
    const G0 = DO.daGiua;
    if (G0) them('da', { x: G0.x, y: G0.y - 0.08, z: G0.z, dang: 2, s: (u) => (G0.cao + 0.15) / (u.caoGiua || 1.03), yaw: 0.6 });   // tảng giữa đảo: đỉnh vừa chạm đáy tịnh bình; chìm 8 cm cho khuất vạt đất quét dính theo chân đá
    (DO.da || []).forEach((t, i) => { // đá mép đảo: chiều dài nằm dọc mép
      const a = Math.atan2(t.z - hz, t.x - hx);
      them('da', { x: t.x, y: -0.06, z: t.z, dang: [1, 3, 4, 5, 3, 1, 4, 5, 3][i % 9], s: 0.55 + 0.3 * U.clamp(((t.r || 0.4) - 0.3) / 0.2, 0, 1), yaw: -a + rr(-0.3, 0.3) + (i % 2 ? Math.PI : 0) });
    });
    // đá nổi trên mặt hồ (dáng 3, đỉnh ở giữa): [góc độ, bán kính, cỡ, có rùa, bỏ ở bản nhẹ]
    for (const [g, d0, s, rua, thua] of [[58, 6.0, 0.62, 1, 0], [238, 5.8, 0.56, 1, 0], [126, 6.3, 0.5, 0, 1], [302, 6.2, 0.46, 0, 1]]) {
      let x = 0, z = 0, ok = false;
      for (const dg of [0, 7, -7, 14, -14, 21]) { for (const dd of [0, 0.5, -0.5]) { const a = (g + dg) * DOr; x = hx + Math.cos(a) * (d0 + dd); z = hz + Math.sin(a) * (d0 + dd); if (xaSen(x, z, 0.75 * s)) { ok = true; break; } } if (ok) break; }
      if (!ok) { const a = g * DOr; x = hx + Math.cos(a) * d0; z = hz + Math.sin(a) * d0; }
      them('da', { x, y: -0.05, z, dang: 3, s, yaw: rr(0, TAU), thua });
      if (rua) them('rua', { x, y: -0.05 + CFG.da3 * s - 0.03, z, s: CFG.rua, yaw: rr(0, TAU), dang: 1, can: 'da-canh', thua });
    }
    // đá cạnh gốc liễu: một tảng vừa, một tảng nhỏ
    (DO.lieu || []).forEach((t) => {
      const a0 = Math.atan2(t.z - hz, t.x - hx);
      for (const [da, d, s, dang, thua, vc] of [[1.9, 1.4, 0.7, 1, 0, 0.42], [-2.2, 1.15, 0.44, 4, 1, 0.28]]) {
        const a = a0 + da + rr(-0.2, 0.2), x = t.x + Math.cos(a) * d, z = t.z + Math.sin(a) * d;
        if (QV.surfaceAt && QV.surfaceAt(x, z) === 'stone') continue;
        them('da', { x, y: -0.08, z, dang, s, yaw: rr(0, TAU), thua, vc });
      }
    });
  });
  safe('tịnh bình', () => { const B = DO.binh; if (B) them('binh', { x: B.x, y: B.y - 0.02, z: B.z, s: (u) => (B.cao || 0.95) / (u.cao || 0.95), yaw: 0 }); });
  safe('ghế đá', () => { (DO.ghe || []).forEach((t) => them('ghe', { x: t.x, y: 0, z: t.z, s: 1, yaw: t.yaw || 0 })); });
  safe('đèn', () => {
    (DO.long || []).forEach((t) => them('longden', { x: t.x, y: t.y, z: t.z, s: CFG.longden, yaw: rr(0, TAU) }));
    (DO.thap || []).forEach((t) => them('andon', { x: t.x, y: 0, z: t.z, s: 1, yaw: 0 }));
  });
  safe('cỏ nến', () => { // tám cụm ven mép nước, tránh hai lối phiến đá (tây, đông) và lá sen
    for (const g of [34, 68, 112, 146, 214, 248, 292, 326]) {
      const n = 5 + Math.floor(r() * 4), a0 = (g + rr(-5, 5)) * DOr;
      for (let i = 0; i < n; i++) {
        let x = 0, z = 0, ok = false;
        for (let t = 0; t < 8 && !ok; t++) { const a = a0 + rr(-0.085, 0.085), d = RW - rr(0.3, 0.95); x = hx + Math.cos(a) * d; z = hz + Math.sin(a) * d; ok = xaSen(x, z, 0.12); }
        if (ok) them('conen', { x, y: WY - 0.07, z, s: rr(0.8, 1.2), yaw: rr(0, TAU), thua: i % 2 });
      }
    }
  });
  safe('rùa', () => {
    const YD = (DO.daGiua && +DO.daGiua.y) || 0.36;
    for (const [g, d, thua] of [[262, 1.9, 0], [304, 2.15, 1]]) { const a = g * DOr; them('rua', { x: hx + Math.cos(a) * d, y: YD - 0.004, z: hz + Math.sin(a) * d, s: CFG.rua, yaw: huong(Math.cos(a + 0.5), Math.sin(a + 0.5)), dang: 2, thua }); }   // trên mặt đảo, nửa bắc, đầu hướng ra nước
    { const a = 152 * DOr; them('rua', { x: hx + Math.cos(a) * (RW + 0.18), y: 0.325, z: hz + Math.sin(a) * (RW + 0.18), s: CFG.rua, yaw: huong(-Math.cos(a - 0.4), -Math.sin(a - 0.4)), dang: 1, thua: 1 }); }                                 // trên bờ kè, đầu hướng vào hồ
  });

  // ---------- bộ tải ----------
  let Loader = null, now = 0, busy = false, demCu = -1;
  const uT = { value: 0 }, SANG = [], AN = [];
  const hold = new THREE.Group(); hold.name = 'doVuon'; hold.matrixAutoUpdate = false; scene.add(hold);
  const CHO = CFG.tep.filter((T) => HANG[T.loai] && HANG[T.loai].length).map((T) => { S.tep[T.ten] = T.tt = { state: 'idle', url: null, error: null, count: 0, tries: 0 }; T.next = CFG.start; return T; });
  if (!CHO.length) { S.state = 'skipped'; return; }

  function place(gltf, T, small) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const aniso = Math.min(4, G.renderer.capabilities.getMaxAnisotropy());
    const gio = dungYen || !T.gio ? [0, 0] : T.gio, uK = { value: new THREE.Vector2(gio[0], gio[1]) }, coGio = gio[0] > 0 || gio[1] > 0;

    // 1. mục lục: idx[dáng] = { u: extras, p: [phần…] }; vật liệu theo tên trong tệp
    const idx = {}, mats = new Map();
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      const u = o.userData || {}, dang = +u.dang;
      if (u.loai !== T.loai || !(dang > 0)) return;
      const src = o.material, name = (src && src.name) || 'khac';
      if (!mats.has(name)) {
        const map = src && src.map && src.map.image ? src.map : null, la = !!(src && (src.alphaTest > 0 || src.transparent)), k = CFG.mau[name] || [1, 1, 1];
        if (map) { map.anisotropy = aniso; map.needsUpdate = true; }
        const m = new THREE.MeshLambertMaterial({ map, alphaTest: la ? CFG.cat : 0, side: la || (src && src.side === THREE.DoubleSide) ? THREE.DoubleSide : THREE.FrontSide });
        if (src && src.color) m.color.copy(src.color);
        m.color.r *= k[0]; m.color.g *= k[1]; m.color.b *= k[2]; m.name = 'do:' + name;
        if (T.sang && src && src.emissiveMap && src.emissiveMap.image) { // đèn: ảnh tự sáng trong tệp, độ sáng theo giờ
          m.emissiveMap = src.emissiveMap; m.emissive.setRGB(1, 1, 1); m.emissiveIntensity = T.sang[0];
          SANG.push([m, T.sang[0], T.sang[1]]); demCu = -1;
        }
        if (coGio || la) {
          m.onBeforeCompile = (sh) => {
            if (coGio) {
              sh.uniforms.dvT = uT; sh.uniforms.dvK = uK;
              // gió: đỉnh càng cao (cỏ) hoặc càng xa trục thân (cành liễu) lệch càng nhiều; mỗi cây một nhịp riêng lấy từ chỗ đứng
              sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float dvT;\nuniform vec2 dvK;').replace('#include <begin_vertex>', [
                '#include <begin_vertex>',
                '#ifdef USE_INSTANCING',
                '\tfloat dvP = instanceMatrix[3][0] * 0.61 + instanceMatrix[3][2] * 0.47;',
                '#else',
                '\tfloat dvP = 0.0;',
                '#endif',
                '\tfloat dvH = max( position.y, 0.0 );',
                '\tfloat dvA = dvK.x * dvH * dvH + dvK.y * dot( position.xz, position.xz );',
                '\ttransformed.x += dvA * ( sin( dvT * 1.3 + dvP ) + 0.4 * sin( dvT * 2.9 + dvP * 1.7 + position.y ) );',
                '\ttransformed.z += dvA * ( 0.8 * cos( dvT * 1.1 + dvP * 1.3 ) + 0.35 * sin( dvT * 3.3 + dvP * 0.6 + position.y ) );',
              ].join('\n'));
            }
            // lá hai mặt: không lật pháp tuyến ở mặt sau, hai mặt sáng như nhau
            if (la) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n\tnormal = normalize( vNormal );');
          };
          m.customProgramCacheKey = () => 'do-' + (coGio ? 'gio' : 'yen') + (la ? '-la' : '');
        }
        mats.set(name, m);
      }
      const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld);
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
      if (!g.attributes.normal) g.computeVertexNormals();
      (idx[dang] || (idx[dang] = { u, p: [] })).p.push({ geo: g, mat: mats.get(name), tris: (g.index ? g.index.count : g.attributes.position.count) / 3 });
    });
    const ds = Object.keys(idx).map(Number).sort((a, b) => a - b);
    if (!ds.length) throw new Error('tệp không có loài ' + T.loai);

    // 2. xếp từng hàng vào dáng của nó (tất định theo seed của hàng)
    const list = {};
    for (const t of HANG[T.loai]) {
      if ((t.thua && small) || !Number.isFinite(t.x) || !Number.isFinite(t.z)) continue;
      if (t.can && !(S.tep[t.can] && S.tep[t.can].state === 'ready')) continue;
      const rn = U.rng((t.seed | 0) * 7 + 3), chon = (a) => a[Math.floor(rn() * a.length) % a.length];
      let dang;
      if (Array.isArray(t.dang)) { const c = t.dang.filter((k) => ds.includes(k)); dang = chon(c.length ? c : ds); }
      else dang = t.dang != null && ds.includes(+t.dang) ? +t.dang : chon(ds);
      (list[dang] || (list[dang] = [])).push(t);
    }

    // 3. InstancedMesh: mỗi dáng × phần
    const dummy = new THREE.Object3D();
    let count = 0;
    for (const k of Object.keys(list)) {
      const L = list[k], D = idx[k], n = L.length;
      for (const p of D.p) {
        const im = new THREE.InstancedMesh(p.geo, p.mat, n);
        L.forEach((t, i) => {
          const s = typeof t.s === 'function' ? t.s(D.u) : +t.s || 1;
          dummy.position.set(t.x, t.y || 0, t.z); dummy.rotation.set(0, t.yaw || 0, 0); dummy.scale.set(s, s, s); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix);
        });
        im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere();
        im.castShadow = !!T.bong; im.receiveShadow = true; im.matrixAutoUpdate = false; im.name = 'do:' + T.loai + ':' + k;
        hold.add(im); S.tris += Math.round(p.tris * n);
      }
      for (const t of L) if (t.vc && col && col.circle) col.circle(t.x, t.z, t.vc, 'rock');   // vật cản chỉ thêm khi món ấy thật sự hiện
      count += n;
    }
    if (!count) throw new Error('không có chỗ đặt nào cho ' + T.loai);
    T.tt.count = count; S.count += count;
    // 4. ẩn bản dựng bằng mã của món này
    for (const ten of (T.an && DO.luoi && DO.luoi[T.an]) || []) { const m = scene.getObjectByName(ten); if (m) { AN.push(m); m.visible = !S.shown; } }
    if (T.bong) G.renderer.shadowMap.needsUpdate = true;
  }
  S.show = (on) => { // true: mô hình; false: bản dựng bằng mã (để so sánh / gỡ lỗi)
    S.shown = hold.visible = !!on;
    for (const m of AN) m.visible = !S.shown;
    G.renderer.shadowMap.needsUpdate = true;
  };

  async function load(T) {
    const tt = T.tt; busy = true; tt.state = 'loading'; tt.tries++; S.state = 'loading';
    try {
      if (!Loader) {
        try { Loader = (await import('three/addons/loaders/GLTFLoader.js')).GLTFLoader; } catch (e) { tt.tries = 99; throw e; }
        if (!Loader) { tt.tries = 99; throw new Error('addon không có GLTFLoader'); }
      }
      const small = tt.tries > 1 || nhe();                                               // lần thử lại: bản nhẹ
      S.small = S.small || small; tt.url = CFG.dir + T.ten + (small ? '-nhe' : '') + '.glb';
      const gltf = await new Loader().loadAsync(tt.url);
      try { place(gltf, T, small); } catch (e) { tt.tries = 99; throw e; }
      tt.state = 'ready'; tt.error = null;
    } catch (e) {
      tt.error = (e && e.message) || String(e);
      if (tt.tries < 2) { tt.state = 'idle'; T.next = now + CFG.retryAfter; CHO.push(T); }
      else { tt.state = 'failed'; S.error = tt.error; console.warn('[đồ vườn] không tải được ' + T.ten + ' (' + T.la + ') — giữ bản dựng bằng mã: ' + tt.error); }
    }
    busy = false;
    if (CHO.length) { if (CHO[0].next < now + CFG.cach) CHO[0].next = now + CFG.cach; }
    else S.state = S.count ? 'ready' : 'failed';
    S.credit = CFG.tep.filter((t) => t.tt && t.tt.state === 'ready');
  }
  G.onUpdate((dt, t) => {
    now = t || 0;
    if (S.count && S.shown) {
      uT.value = now;
      const d = G.denDem && G.denDem.dem ? G.denDem.dem.value : 0;
      if (SANG.length && Math.abs(d - demCu) > 0.004) { demCu = d; for (const q of SANG) q[0].emissiveIntensity = q[1] + (q[2] - q[1]) * d; }
    }
    if (busy || !CHO.length || now < CHO[0].next) return;
    const conn = navigator.connection;
    if (conn && conn.saveData) { for (const T of CHO) T.tt.state = 'skipped'; CHO.length = 0; if (!S.count) S.state = 'skipped'; return; } // máy bật "tiết kiệm dữ liệu"
    load(CHO.shift());
  }, 58);

  // ghi công tác giả ở cuối bảng Cài đặt: chỉ những tệp đã tải được; kèm bướm (19-buom.js) nếu đang bay
  if (G.events && G.events.on) G.events.on('ui:settings', (box) => {
    const ds = (S.shown && S.credit ? S.credit : []).concat(W.buom && W.buom.credit ? [W.buom.credit] : []);
    if (!box || !box.appendChild || !ds.length) return;
    const lk = (label, href) => { const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px'; return a; };
    const p = U.el('p', 'muted small', 'Liễu, đá, tịnh bình, đèn, ghế đá và các con vật nhỏ trong vườn Quan Âm là các mô hình 3D trên Sketchfab, đã chỉnh sửa cho vừa trò chơi (giảm số mặt, bỏ khung xương và hoạt ảnh, thu nhỏ và nén ảnh bề mặt, đổi cỡ, xếp lại chỗ đặt): ');
    ds.forEach((T, i) => {
      if (i) p.append('; ');
      p.append(T.la + ' — ', lk('"' + T.goc + '"', T.href), ' của ' + T.tg + ' (', lk(T.gp, T.gph), ')');
    });
    p.append('.');
    box.appendChild(p);
  });
}
