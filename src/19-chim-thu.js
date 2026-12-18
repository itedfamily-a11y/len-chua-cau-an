// =====================================================================
//  CHIM VÀ LINH THÚ ĐÁ (2026-12-08)
//  Chủ chùa gửi chín tệp mô hình tải từ Sketchfab và dặn: "Thêm các loài động vật, chim này vào chùa". Tám tệp mang giấy phép CC BY 4.0, đã chuyển cho
//  vừa trò chơi (lệnh ở tests-local/chim-tools, xem LENH.md). Tệp thứ chín "gisheregrus_nigricollis" (sếu cổ đen) mang giấy phép Sketchfab Standard nên KHÔNG
//  đưa vào (như tiền lệ tệp nước hồ). Mỗi tệp có bản máy tính và bản nhẹ (đuôi -nhe: máy cảm ứng, đồ hoạ thấp, lần thử lại).
//      đôi sư tử đá     "Stone Big Lion 01" — Game industry veteran            → su-tu-da.glb      (60 / 18 nghìn mặt, cao 2,3 m)
//      đôi cột rồng đá  "Stone Dragon Pillar 02" — Game industry veteran       → cot-rong-da.glb   (45 / 15 nghìn mặt, cao 6,2 m)
//      ngỗng trắng      "Snow goose Bird 3d model free" — iRahulRajput         → ngong-tuyet.glb   (dáng tĩnh; cánh gập / vỗ bằng shader)
//      chim hồng y      "Northern cardinal Bird 3d model free" — iRahulRajput  → chim-hong-y.glb   (dáng tĩnh; cánh vỗ bằng shader)
//      hạc              "Whooping Crane – Flying Rigged Bird" — Pigcraft       → hac-bay.glb       (bỏ khung xương, chân duỗi về sau; cánh vỗ bằng shader)
//      chim cổ đỏ       "Eurasian Robin ( Free download )" — Nestaeric         → chim-co-do.glb    (giữ khung xương + 3 hoạt ảnh: nhảy, bay, đứng)
//      chim ruồi        "LowPoly humming-bird animated" — alexi.smnd           → chim-ruoi.glb     (giữ khung xương + hoạt ảnh bay lượn)
//      phượng hoàng     "phoenix bird" — NORBERTO-3D                           → phuong-hoang.glb  (giữ khung xương + hoạt ảnh vỗ cánh)
//      cò trắng         "stork" — chernyi.r (thêm cùng ngày, chủ chùa chọn)      → co-trang.glb      (giữ khung xương hai cánh + nhịp vỗ; bỏ bọc vải ngậm ở mỏ)
//  Trong tệp dáng tĩnh: một nút, extras { loai, cao, rong, sau, y0, y1, tris, sai?, vai? }, đầu chim hướng +z, cánh dọc trục x (đơn vị mét).
//  ĐẶT Ở ĐÂU, LÀM GÌ (số con: máy tính / bản nhẹ):
//    - sân chính điện: đôi sư tử đá thay đôi sư tử đồng trên bệ (±9,0; −73,6), đôi cột rồng đá thay đôi hoa biểu (±9,8; −60,9) — chỗ đọc ở G.cungDinh.linhThu;
//      tải xong thì ẩn bản code, thay vật cản; tệp lỗi thì bản code vẫn hiện. Nhìn +z, con bên x > 0 soi gương, có đổ bóng. (Bản đầu 2026-12-08 đặt ngoài cổng
//      tam quan, chủ chùa bảo không phải để đó.)
//    - ngỗng 5 / 3 trên hồ sen vườn sau, 2 / 1 trên ao Long Trì (mỗi con một bên cầu): bơi chậm, nghỉ, thỉnh thoảng nhổm lên vỗ cánh.
//    - chim hồng y 8 / 4: bay từ tán cây này sang tán cây gần đó (G.cayDat); đậu thì khuất trong tán.
//    - chim cổ đỏ 6 / 3 (4 / 2 ở sân trước, 2 / 1 trên bãi cỏ vườn sau): đứng, nhảy, ngó quanh; người chơi hay khách tới gần ~3 m thì bay đi chỗ khác.
//    - chim ruồi 4 / 2: lượn bên các khóm cúc vườn Quan Âm (G.hoaDat), lao từ khóm này sang khóm khác.
//    - hạc 5 / 3: một đàn bay hình chữ V vòng rộng trên cả chùa, cao ~42 m, lúc vỗ lúc liệng.
//    - phượng hoàng 1: bay vòng rất cao (~68 m) quanh chùa, ngược chiều đàn hạc; đêm xuống lông sáng lên.
//    - cò trắng 12 / 6 (ba đàn): thay đàn cò tam giác của 13-scenery.js (chủ chùa chụp từ sân đỉnh núi Quan Âm: "tìm kiếm thay các con chim này bằng các con chim
//      GLB"), bay đúng ba vòng W.storks ở 9–17 m, lúc vỗ lúc liệng; tải xong thì W.coCu.an(true) ẩn cò tam giác, tệp lỗi thì cò tam giác vẫn bay.
//  ĐÊM (G.tod.night > 0,9, dậy khi < 0,8 — từ 2026-12-18; trước là G.denDem.dem > 0,6 / < 0,4): chim nhỏ và hạc đi ngủ (ẩn), ngỗng nổi yên; phượng hoàng vẫn bay;
//  cò bay qua hoàng hôn, ẩn khi G.tod.night > 0,9. Lý do đổi: từ khi giờ trong game là giờ chung (05-world.js, 2026-12-15) người chơi vào giữa vòng ngày đêm, mà
//  ngưỡng cũ (đèn đêm lên từ tod.t 0,4) cho chim ngủ ~69% vòng 640 giây nên chủ chùa vào thường không thấy con nào; ngưỡng mới chỉ ngủ lúc tối hẳn (~49%). Máy bật "giảm chuyển động": từ 2026-12-18
//  chim bay như mọi máy (trước đó không tải loài bay mà cò tam giác của 13-scenery.js vẫn bay, nên máy ấy chỉ thấy chim dựng bằng mã — chủ chùa: "trên
//  github bị mất hết chim, chỉ còn chim bằng code bay").
//  Chim không phải vật cản, không đổ bóng; chim cổ đỏ / chim ruồi chỉ vẽ và chạy hoạt ảnh khi máy quay ở gần.
//  BỘ TẢI: chín tệp tải lần lượt, 7 giây sau khi game chạy (qua W.ext.taiGLB nếu có), tệp chim nhỏ trước (cò 140 KB đầu tiên), sư tử / cột rồng đá
//  (4 MB) sau cùng; tệp lỗi thử lại một lần sau 45 giây bằng bản nhẹ, vẫn lỗi thì bỏ loài ấy (một dòng console.warn). Máy bật "tiết kiệm dữ liệu" tải
//  bản nhẹ (trước 2026-12-18: không tải gì). Cò tam giác ẩn ngay khi cò mô hình vào hàng tải, chỉ hiện lại nếu tệp cò lỗi hẳn.
//  Trạng thái: G.world.chimThu = { state: 'idle' | 'loading' | 'ready' | 'failed' | 'skipped', tep: { <tên tệp>: { state, url, error, count } }, count, tris,
//  con: { <loài>: [từng con] }, show(bool), credit, cfg }. Ghi công ở cuối bảng Cài đặt (chỉ những tệp đã tải được).
// =====================================================================
function installChimThu(G) {
  const { THREE, util: U, world: W, scene } = G;
  if (!THREE || !U || !W || !scene || !G.renderer || !G.onUpdate || !G.camera || W.chimThu) return;

  const SF = 'https://sketchfab.com/3d-models/', BY = 'https://creativecommons.org/licenses/by/4.0/';
  const CFG = {
    dir: 'assets/mo-hinh/',
    // thứ tự tải (2026-12-18): chim trước, tệp nhỏ trước (cò 140 KB đầu tiên để cò tam giác không bay một mình lâu trên mạng chậm), hai linh thú đá ở sân
    // chính điện (4 MB, bản code vẫn đứng đó tới lúc thay) sau cùng; trước đó hai linh thú đá tải đầu. bay: loài chỉ bay (nay không còn dùng để bỏ tải)
    tep: [
      { ten: 'co-trang', loai: 'co', xuong: true, bay: true, la: 'đàn cò trắng bay vòng trên đồng', goc: 'stork', tg: 'chernyi.r', href: SF + 'stork-224ec84e92424611a1ba9178b663be0b' },
      { ten: 'ngong-tuyet', loai: 'ngong', la: 'ngỗng trắng trên hồ', goc: 'Snow goose Bird 3d model free', tg: 'iRahulRajput', href: SF + 'snow-goose-bird-3d-model-free-d2719a2573c348379310eb27d55e9745' },
      { ten: 'chim-hong-y', loai: 'hongy', bay: true, la: 'chim hồng y giữa các tán cây', goc: 'Northern cardinal Bird 3d model free', tg: 'iRahulRajput', href: SF + 'northern-cardinal-bird-3d-model-free-5c7f1e2c718641c0bf139384082b5ae0' },
      { ten: 'hac-bay', loai: 'hac', bay: true, la: 'đàn hạc bay trên chùa', goc: 'Whooping Crane – Flying Rigged Bird', tg: 'Pigcraft', href: SF + 'whooping-crane-flying-rigged-bird-c207f839b5ad4f8eb5605c166fe6d790' },
      { ten: 'phuong-hoang', loai: 'phuong', xuong: true, bay: true, la: 'chim phượng hoàng bay cao trên chùa', goc: 'phoenix bird', tg: 'NORBERTO-3D', href: SF + 'phoenix-bird-844ba0cf144a413ea92c779f18912042' },
      { ten: 'chim-ruoi', loai: 'ruoi', xuong: true, bay: true, la: 'chim ruồi bên khóm cúc vườn Quan Âm', goc: 'LowPoly humming-bird animated', tg: 'alexi.smnd', href: SF + 'lowpoly-humming-bird-animated-abc35c5c30fc44c282188c3065a6daf0' },
      { ten: 'chim-co-do', loai: 'codo', xuong: true, la: 'chim cổ đỏ trên sân', goc: 'Eurasian Robin ( Free download )', tg: 'Nestaeric', href: SF + 'eurasian-robin-free-download-1fe1c2ba2c854eaca7703cce3c296b57' },
      { ten: 'su-tu-da', loai: 'sutu', la: 'đôi sư tử đá trước chính điện', goc: 'Stone Big Lion 01', tg: 'Game industry veteran', href: SF + 'stone-big-lion-01-68e7b4db10214d12bf4ae6ec53bf1e4f' },
      { ten: 'cot-rong-da', loai: 'cotrong', la: 'đôi cột rồng đá ở sân chính điện', goc: 'Stone Dragon Pillar 02', tg: 'Game industry veteran', href: SF + 'stone-dragon-pillar-02-af12c8a1150a4e00add098e3e5f8d6ea' },
    ],
    start: 7, cach: 0.6,     // giây sau khi game chạy thì tải tệp đầu; nghỉ giữa hai tệp
    retryAfter: 45,          // giây; lần thử lại dùng bản nhẹ
    ngu: [0.9, 0.8],         // G.tod.night vượt số đầu thì chim đi ngủ, xuống dưới số sau thì dậy (tối hẳn mới ngủ; xem đầu tệp)
    // linh thú đá (2026-12-08, chủ chùa: "Cột và sư tử đá ko phải để đây mà là thay cho con sư tử và cột đá" ở sân chính điện): thay đúng chỗ đôi sư tử
    // đồng (cu 'sutu') và đôi hoa biểu (cu 'hoaBieu') của 19-cung-dinh.js, đọc ở G.cungDinh.linhThu; cho = [x, z, 1 = nguyên / −1 = soi gương] chỉ dùng
    // khi không có G.cungDinh. Đầu nhìn +z (về phía cổng), con bên x > 0 soi gương. s: thu phóng (sư tử 2,3 → 2,65 m như sư tử đồng trên bệ; cột 6,2 → 7,4 m)
    sutu: { cu: 'sutu', s: 1.15, cho: [[-9.0, -73.6, 1], [9.0, -73.6, -1]] },
    cotrong: { cu: 'hoaBieu', s: 1.2, cho: [[-9.8, -60.9, 1], [9.8, -60.9, -1]] },
    // vai: [nửa bề ngang thân (gốc cánh), độ cao gốc cánh, trục gập theo z, bề rộng vùng chuyển] theo đơn vị mô hình (đo trên ảnh bốn phía, tests-local/chim-tools/xem.html)
    ngong: { s: 1.0, chim: 0.22, so: [5, 2], soNhe: [3, 1], vai: [0.1, 0.08, 0, 0.12], tocDo: [0.22, 0.4] },   // chim: phần thân chìm dưới mặt nước (m)
    hongy: { s: 1.2, so: 8, soNhe: 4, vai: [0.02, 0.028, 0, 0.03], tocDo: [6, 8.5], nha: 30, an: [2, 9], xa: 90 },
    hac: { s: 1.3, so: 5, soNhe: 3, vai: [0.25, 0.42, -0.1, 0.25], tam: [0, -80], r: [95, 110], cao: 42, tocDo: 9 },
    codo: { s: 0.12, so: [4, 2], soNhe: [2, 1], chay: 2.8, tranh: 5, xa: 45, tocDo: 5.5 },
    ruoi: { s: 0.065, so: 4, soNhe: 2, xa: 70, nha: 10 },
    phuong: { s: 0.007, tam: [0, -80], r: 120, cao: 68, tocDo: 10, nhip: 0.7, sang: [0.2, 1.1] },
    // cò trắng (2026-12-08): thay đàn cò tam giác của 13-scenery.js, bay đúng ba vòng W.storks ([tâm x, tâm z, bán kính, độ cao, tốc độ góc]; dan chỉ dùng khi
    // không có W.storks). s: sải cánh tệp 4,47 đơn vị → 2 m. Clip "Take 001" (8,3 giây) là MỘT nhịp vỗ chậm: cánh nâng → ngang (giây 2,4) → hạ (4,8) → ngang (6,8)
    // → nâng; nhip: chơi nhanh gấp mấy lần (≈ 1,3 giây một nhịp), ngang: giây clip giữ cánh khi liệng; vo / lieng: số giây vỗ / liệng mỗi lượt; xa: ngoài
    // khoảng này (m) quanh máy quay thì không vẽ; dem: G.tod.night vượt số này thì cò ẩn (trước 0,6 như cò tam giác; 2026-12-18 lên 0,9 cùng ngưỡng ngủ CFG.ngu)
    co: { s: 0.45, so: 4, soNhe: 2, nhip: 6.5, ngang: 2.4, vo: [3, 6], lieng: [2.5, 6], nghieng: 0.22, xa: 260, dem: 0.9,
      dan: [[40, 40, 38, 14, 0.09], [-50, 10, 46, 9, -0.075], [84.3, -72, 44, 12, 0.08]] },
  };
  const S = (W.chimThu = { state: 'idle', tep: {}, count: 0, tris: 0, con: {}, show: null, shown: true, credit: null, cfg: CFG, small: false, error: null });
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);
  // 2026-12-18: không còn theo "giảm chuyển động" của máy (cò tam giác, diều, cá, khách hành hương vẫn chuyển động trên máy ấy; bỏ chim mô hình chỉ để lại
  // chim dựng bằng mã). Giữ tên biến cho các nhánh cũ; muốn bật lại: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const dungYen = false;
  const tietKiem = () => !!(navigator.connection && navigator.connection.saveData);   // máy bật "tiết kiệm dữ liệu": tải bản nhẹ
  const TAU = Math.PI * 2, PI = Math.PI, col = G.collide, cp = G.camera.position;
  const rn = U.rng(120801), rr = (a, b) => a + (b - a) * rn();
  const hAt = (x, z) => { const h = G.heightAt ? G.heightAt(x, z) : 0; return Number.isFinite(h) ? h : 0; };
  const gocLech = (a) => { a %= TAU; if (a > PI) a -= TAU; else if (a < -PI) a += TAU; return a; };
  const huong = (dx, dz) => Math.atan2(dx, dz);   // góc quay quanh trục đứng đưa đầu chim (+z của mô hình) về hướng (dx, dz)
  const nghieng = (om, v) => U.clamp(-Math.atan((v * om) / 9.8), -0.6, 0.6);   // góc nghiêng thân khi lượn vòng (rẽ phải thì nghiêng phải)
  const coNguoi = (x, z, r) => { // có người chơi hay khách nào trong vòng r mét
    const r2 = r * r, p = G.player && G.player.pos;
    if (p && (p.x - x) * (p.x - x) + (p.z - z) * (p.z - z) < r2) return true;
    const L = G.crowd && G.crowd.list;
    if (L) for (let i = 0; i < L.length; i++) { const q = L[i] && L[i].pos; if (q && (q.x - x) * (q.x - x) + (q.z - z) * (q.z - z) < r2) return true; }
    return false;
  };
  let ngu = false, dem = 0;

  const hold = new THREE.Group(); hold.name = 'chimThu'; hold.matrixAutoUpdate = false; scene.add(hold);
  const CAP = {}, SANG = [];   // CAP[loài] = hàm chạy mỗi khung; SANG: vật liệu tự sáng theo giờ

  // ---------- vật liệu ----------
  const lambert = (src, o = {}) => {
    const map = src && src.map && src.map.image ? src.map : null;
    if (map) { map.anisotropy = Math.min(4, G.renderer.capabilities.getMaxAnisotropy()); map.needsUpdate = true; }
    const m = new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide, alphaTest: o.cat || 0 });
    if (src && src.color) m.color.copy(src.color);
    if (o.sang && src && src.emissiveMap && src.emissiveMap.image) { m.emissiveMap = src.emissiveMap; m.emissive.setRGB(1, 1, 1); m.emissiveIntensity = o.sang[0]; SANG.push([m, o.sang[0], o.sang[1]]); }
    m.name = 'chim:' + ((src && src.name) || 'khac');
    return m;
  };
  const doiVatLieu = (root, o = {}) => { // mọi lưới trong cảnh (kể cả lưới có khung xương) → Lambert; giữ ngưỡng cắt alpha, lông trong suốt thành cắt alpha
    const doi = new Map();
    root.traverse((m) => {
      if (!m.isMesh) return;
      const src = m.material;
      if (!doi.has(src)) doi.set(src, lambert(src, { cat: src && src.alphaTest > 0 ? src.alphaTest : src && src.transparent ? 0.4 : 0, sang: o.sang }));
      m.material = doi.get(src);
    });
  };
  // tệp nén meshopt: thuộc tính có thể là số nguyên chuẩn hoá hoặc xen kẽ → đổi sang Float32 trước khi nướng ma trận nút vào đỉnh
  const veFloat = (g) => {
    const doc = [(a, i) => a.getX(i), (a, i) => a.getY(i), (a, i) => a.getZ(i), (a, i) => a.getW(i)];
    for (const k of Object.keys(g.attributes)) {
      const a = g.attributes[k];
      if (!a.isInterleavedBufferAttribute && a.array instanceof Float32Array && !a.normalized) continue;
      const n = a.count, s = a.itemSize, arr = new Float32Array(n * s);
      for (let i = 0; i < n; i++) for (let j = 0; j < s; j++) arr[i * s + j] = doc[j](a, i);
      g.setAttribute(k, new THREE.BufferAttribute(arr, s));
    }
    return g;
  };
  const canh = (gltf) => { const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0])); if (!root) throw new Error('mô hình không có cảnh'); root.updateMatrixWorld(true); return root; };
  const nutLoai = (root, loai) => { let o = null; root.traverse((m) => { if (!o && m.isMesh && m.userData && m.userData.loai === loai) o = m; }); if (!o) throw new Error('tệp không có ' + loai); return o; };
  const soMat = (g) => (g.index ? g.index.count : g.attributes.position.count) / 3;

  // ---------- cánh vỗ bằng shader (chim dáng tĩnh) ----------
  // mỗi con một bộ ba ctCanh = (góc vỗ: dương là nâng cánh; góc gập về sau; độ khép 0…1). Đỉnh có |x| ngoài gốc cánh xoay quanh vai,
  // càng xa vai càng xoay đủ góc (vùng chuyển ctVai.w); cánh trái là ảnh gương của cánh phải. Pháp tuyến xoay theo.
  const SH_KHAI = [
    'attribute vec3 ctCanh;',
    'uniform vec4 ctVai;',
    'mat3 ctXoay( float ax ) {',
    '\tfloat w = smoothstep( ctVai.x, ctVai.x + ctVai.w, ax );',
    '\tfloat a = ctCanh.x * w, b = ctCanh.y * w;',
    '\tfloat ca = cos( a ), sa = sin( a ), cb = cos( b ), sb = sin( b );',
    '\treturn mat3( cb, 0.0, -sb, 0.0, 1.0, 0.0, sb, 0.0, cb ) * mat3( ca, sa, 0.0, -sa, ca, 0.0, 0.0, 0.0, 1.0 );',
    '}',
  ].join('\n');
  const SH_N = [
    'float ctS = position.x < 0.0 ? -1.0 : 1.0;',
    'mat3 ctM = ctXoay( abs( position.x ) );',
    '{ vec3 ctN = ctM * vec3( objectNormal.x * ctS, objectNormal.y, objectNormal.z ); objectNormal = vec3( ctN.x * ctS, ctN.y, ctN.z ); }',
  ].join('\n');
  const SH_P = [
    '{',
    '\tfloat ctA = abs( transformed.x ), ctW = smoothstep( ctVai.x, ctVai.x + ctVai.w, ctA );',
    '\tvec3 ctP = ctM * vec3( ctA - ctVai.x, transformed.y - ctVai.y, ( transformed.z - ctVai.z ) * ( 1.0 - 0.75 * ctCanh.z * ctW ) );',
    '\ttransformed = vec3( ctS * ( ctP.x + ctVai.x ), ctP.y + ctVai.y, ctP.z + ctVai.z );',
    '}',
  ].join('\n');
  function chimCanh(gltf, loai, n, vai) { // một InstancedMesh n con của tệp dáng tĩnh; chưa thêm vào cảnh
    const o = nutLoai(canh(gltf), loai);
    const g = veFloat(o.geometry.clone());
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
    g.applyMatrix4(o.matrixWorld);
    if (!g.attributes.normal) g.computeVertexNormals();
    const at = new THREE.InstancedBufferAttribute(new Float32Array(n * 3), 3); at.setUsage(THREE.DynamicDrawUsage); g.setAttribute('ctCanh', at);
    const mat = lambert(o.material), uV = { value: new THREE.Vector4(vai[0], vai[1], vai[2], vai[3]) };
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.ctVai = uV;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + SH_KHAI)
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + SH_N)
        .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + SH_P);
    };
    mat.customProgramCacheKey = () => 'chim-canh';
    const im = new THREE.InstancedMesh(g, mat, n);
    im.frustumCulled = false; im.castShadow = false; im.receiveShadow = false; im.name = 'chim:' + loai;   // frustumCulled false: bản đồ 2D bỏ qua khi chụp ảnh nền
    im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < n; i++) im.setMatrixAt(i, M0);
    return { im, at, u: o.userData || {}, uV, tris: Math.round(soMat(g) * n) };
  }
  const _o = new THREE.Object3D(); _o.rotation.order = 'YXZ';
  const M0 = new THREE.Matrix4().makeScale(0, 0, 0);
  const datCon = (im, i, x, y, z, yaw, pitch, bank, s) => { _o.position.set(x, y, z); _o.rotation.set(pitch, yaw, bank); _o.scale.setScalar(s); _o.updateMatrix(); im.setMatrixAt(i, _o.matrix); };
  const datCanh = (at, i, a, b, c) => { const A = at.array; A[i * 3] = a; A[i * 3 + 1] = b; A[i * 3 + 2] = c; };

  // ---------- sư tử đá, cột rồng đá: thay đôi sư tử đồng / đôi hoa biểu ở sân chính điện (19-cung-dinh.js, G.cungDinh.linhThu) ----------
  const THAY = [];   // mesh code đã ẩn vì có tượng đá thay (S.show(false) cho hiện lại)
  function datTuong(gltf, T) {
    const C = CFG[T.loai], o = nutLoai(canh(gltf), T.loai), u = o.userData || {};
    const LT = G.cungDinh && G.cungDinh.linhThu, CD = LT && LT[C.cu];   // đôi cũ: chỗ đặt, mesh, vật cản
    const cho = CD && CD.cho && CD.cho.length ? CD.cho.map(([x, z]) => [x, z, x > 0 ? -1 : 1]) : C.cho;
    const mat = lambert(o.material), M = o.matrixWorld.clone(), s = +C.s || 1;   // ma trận nút trong tệp: chỉnh cỡ, dời gốc về chân tượng
    const rx = ((+u.rong || 1) / 2) * s + 0.04, rz = ((+u.sau || 1) / 2) * s + 0.04, grp = [];
    for (const [x, z, gu] of cho) {
      // trong sân chính điện: đứng trên mặt sân (CD.y) như đôi cũ; chỗ khác: chân tượng không lơ lửng ở chỗ đất dốc
      const y = (CD && Number.isFinite(+CD.y) ? +CD.y : Math.min(hAt(x, z), hAt(x - rx, z - rz), hAt(x + rx, z - rz), hAt(x - rx, z + rz), hAt(x + rx, z + rz))) - 0.03;
      const g = new THREE.Group(); g.name = 'chim:' + T.loai; g.position.set(x, y, z); g.scale.set(gu * s, s, s); g.updateMatrix(); g.matrixAutoUpdate = false;
      const m = new THREE.Mesh(o.geometry, mat); m.matrixAutoUpdate = false; m.matrix.copy(M); m.castShadow = true; m.receiveShadow = true;
      g.add(m); grp.push([g, x, z]);
    }
    if (CD) { // ẩn đôi cũ, bỏ vật cản cũ (vật cản mới theo cỡ tượng đá, cùng nhãn để bản đồ vẽ màu đá)
      for (const m of CD.mesh || []) { m.visible = false; THAY.push(m); }
      if (col && col.remove) for (const c of CD.col || []) col.remove(c);
    }
    for (const [g, x, z] of grp) { hold.add(g); if (col && col.box) col.box(x - rx, z - rz, x + rx, z + rz, CD ? CD.tag : 'pillar'); }
    G.renderer.shadowMap.needsUpdate = true;
    S.tris += grp.length * soMat(o.geometry);
    return grp.length;
  }

  // ---------- ngỗng trên hồ sen vườn sau và ao Long Trì ----------
  function datNgong(gltf, T, small) {
    const C = CFG.ngong, so = small ? C.soNhe : C.so, VS = G.vuonSau || W.vuonSau, LP = VS && VS.lanternPond, P2 = G.L2 && G.L2.pond, HO = [];
    if (VS && VS.pond && ((LP && LP.inside) || VS.inPond)) {
      const P = VS.pond, I = VS.island, pads = VS.pads || [];
      const nuoc = LP && LP.inside ? (x, z) => LP.inside(x, z, 0.9) : (x, z) => VS.inPond(x, z, -0.9) && (!I || Math.hypot(x - I.x, z - I.z) > I.r + 1.2);
      HO.push({ y: Number.isFinite(+P.water) ? +P.water : 0.04, x0: P.x0, x1: P.x1, z0: P.z0, z1: P.z1, n: so[0], ben: false, xa: 9,
        trong: (x, z) => nuoc(x, z) && pads.every((q) => Math.hypot(q.x - x, q.z - z) > q.r + 0.45) });   // không bơi xuyên lá sen
    }
    if (P2 && Number.isFinite(P2.x0)) HO.push({ y: Number.isFinite(+P2.waterY) ? +P2.waterY : 0.05, x0: P2.x0, x1: P2.x1, z0: P2.z0, z1: P2.z1, n: so[1], ben: true, xa: 5,
      trong: (x, z) => x > P2.x0 + 0.7 && x < P2.x1 - 0.7 && z > P2.z0 + 0.7 && z < P2.z1 - 0.7 && Math.abs(x) > 2.4 });   // tránh cầu giữa ao (|x| < 1,5)
    const diem = (H, ben, gan) => { // một điểm nước trống ngẫu nhiên (gan: { x, z, r } thì chỉ trong vòng r quanh đó)
      for (let k = 0; k < 40; k++) {
        let x, z;
        if (gan) { const a = rn() * TAU, d = Math.sqrt(rn()) * gan.r; x = gan.x + Math.cos(a) * d; z = gan.z + Math.sin(a) * d; } else { x = rr(H.x0, H.x1); z = rr(H.z0, H.z1); }
        if ((!ben || Math.sign(x) === ben) && H.trong(x, z)) return [x, z];
      }
      return null;
    };
    const thang = (H, x0, z0, x1, z1) => { for (let k = 1; k <= 6; k++) { const u = k / 6; if (!H.trong(x0 + (x1 - x0) * u, z0 + (z1 - z0) * u)) return false; } return true; };
    const L = [];
    for (const H of HO) for (let i = 0; i < H.n; i++) {
      const ben = H.ben ? (i % 2 ? -1 : 1) : 0, p = diem(H, ben);
      if (p) L.push({ H, ben, x: p[0], z: p[1], yaw: rn() * TAU, v: 0, tx: p[0], tz: p[1], cho: rr(0, 6), toc: rr(C.tocDo[0], C.tocDo[1]), ph: rn() * TAU, vo: rr(8, 40), voT: -1 });
    }
    if (!L.length) throw new Error('không có mặt nước trống cho ngỗng');
    const B = chimCanh(gltf, 'ngong', L.length, C.vai);
    const dich = (g) => { for (let k = 0; k < 10; k++) { const q = diem(g.H, g.ben, { x: g.x, z: g.z, r: g.H.xa }); if (q && thang(g.H, g.x, g.z, q[0], q[1])) { g.tx = q[0]; g.tz = q[1]; return; } } };
    const T1 = 2.4;   // giây một lần nhổm lên vỗ cánh
    CAP.ngong = (dt, t) => {
      if (!L.some((g) => (g.x - cp.x) * (g.x - cp.x) + (g.z - cp.z) * (g.z - cp.z) < 160 * 160)) { B.im.visible = false; return; }
      B.im.visible = true;
      for (let i = 0; i < L.length; i++) {
        const g = L[i];
        if (!dungYen) {
          if (g.cho > 0) { g.cho -= dt; g.v = Math.max(0, g.v - dt * 0.25); } // nghỉ: trôi chậm dần
          else {
            const dx = g.tx - g.x, dz = g.tz - g.z, d = Math.hypot(dx, dz);
            if (d < 0.35) { g.cho = ngu ? rr(25, 70) : rr(3, 12); dich(g); }
            else {
              const lech = gocLech(huong(dx, dz) - g.yaw);
              g.yaw += U.clamp(lech, -0.7 * dt, 0.7 * dt);
              g.v += ((Math.abs(lech) > 1.2 ? 0.3 : 1) * g.toc - g.v) * Math.min(1, dt * 1.5);
            }
          }
          const nx = g.x + Math.sin(g.yaw) * g.v * dt, nz = g.z + Math.cos(g.yaw) * g.v * dt;
          if (g.H.trong(nx, nz)) { g.x = nx; g.z = nz; } else { g.v = 0; g.cho = rr(0.5, 2); g.tx = g.x; g.tz = g.z; }   // sắp chạm bờ / lá sen: dừng rồi chọn đích khác
        }
        // nhổm lên vỗ cánh: mở cánh 0,35 giây, vỗ, gập lại 0,35 giây
        let e = 0;
        if (g.voT >= 0) {
          g.voT += dt;
          const u = g.voT, mo = Math.max(0, Math.min(1, u / 0.35, (T1 - u) / 0.35)); e = mo * mo * (3 - 2 * mo);
          if (u >= T1) { g.voT = -1; g.vo = rr(18, 55); }
        } else if (!ngu && !dungYen) { g.vo -= dt; if (g.vo <= 0) g.voT = 0; }
        const a = -0.4 + e * (0.5 + 0.6 * Math.sin((g.voT - 0.35) * TAU * 2.6)), b = 1.55 * (1 - e), c = 1 - e;   // gập: cánh hạ, quặp về sau dọc thân, khép hẹp
        const song = dungYen ? 0 : 1, y = g.H.y + C.chim * C.s + song * 0.012 * Math.sin(t * 1.6 + g.ph) + 0.05 * e;
        datCon(B.im, i, g.x, y, g.z, g.yaw, -0.2 * e + song * 0.02 * Math.sin(t * 1.3 + g.ph), song * 0.03 * Math.sin(t * 1.1 + g.ph * 2), C.s);
        datCanh(B.at, i, a, b, c);
      }
      B.im.instanceMatrix.needsUpdate = true; B.at.needsUpdate = true;
    };
    hold.add(B.im); S.tris += B.tris; S.con.ngong = L;
    return L.length;
  }

  // ---------- chim hồng y: bay giữa các tán cây ----------
  const CAO_CAY = { tron: 6.4, vom: 6.3, du: 8.2, da: 11, bode: 8, bodenho: 3.4, tung: 6.2, tkc: 6.2 };   // chiều cao cây (m) khi s = 1, theo 13-cay-mo-hinh.js
  function datHongY(gltf, T, small) {
    const C = CFG.hongy, n0 = small ? C.soNhe : C.so, cay = [];
    for (const t of G.cayDat || []) {
      const H = (CAO_CAY[t.k] || 0) * (+t.s || 1);
      if (H >= 3.2 && Number.isFinite(t.x) && Number.isFinite(t.z)) cay.push({ x: t.x, z: t.z, y: (+t.y || 0) + 0.62 * H, r: Math.max(0.8, 0.22 * H), k: U.rng((t.seed | 0) * 13 + cay.length)() + (Math.hypot(t.x, t.z + 40) > 85 ? 1 : 0) });
    }
    if (cay.length < 3) throw new Error('không đủ cây cho chim hồng y');
    // cây khởi đầu cách nhau ≥ 22 m, ưu tiên cây trong khu chùa chính; các cây trong vòng C.nha mét làm "nhà"
    const L = [], dau = [];
    for (const c of cay.slice().sort((a, b) => a.k - b.k)) {
      if (L.length >= n0) break;
      if (dau.some((q) => Math.hypot(q.x - c.x, q.z - c.z) < 22)) continue;
      const nha = cay.filter((q) => q !== c && Math.hypot(q.x - c.x, q.z - c.z) < C.nha).slice(0, 10);
      if (nha.length < 2) continue;
      nha.push(c); dau.push(c);
      L.push({ nha, o: c, toi: null, an: rr(0.5, 8), u: 0, d: 1, p0: [0, 0, 0], p1: [0, 0, 0], p2: [0, 0, 0], v: rr(C.tocDo[0], C.tocDo[1]), ph: rn() * TAU, yaw: 0, bank: 0 });
    }
    if (!L.length) throw new Error('không có cây nào đủ gần nhau cho chim hồng y');
    const B = chimCanh(gltf, 'hongy', L.length, C.vai);
    const batDau = (b) => { // chọn cây kế tiếp và đường bay (cong bậc hai, vồng lên giữa)
      const o = b.o; let c = null;
      for (let k = 0; k < 6 && !c; k++) { const q = b.nha[Math.floor(rn() * b.nha.length) % b.nha.length]; if (q !== o) c = q; }
      if (!c) return false;
      const dx = c.x - o.x, dz = c.z - o.z, d = Math.hypot(dx, dz) || 1, ux = dx / d, uz = dz / d;
      b.p0 = [o.x + ux * o.r * 0.7, o.y + rr(-0.4, 0.6), o.z + uz * o.r * 0.7];
      b.p2 = [c.x - ux * c.r * 0.7, c.y + rr(-0.4, 0.6), c.z - uz * c.r * 0.7];
      const L2 = Math.hypot(b.p2[0] - b.p0[0], b.p2[2] - b.p0[2]), lech = rr(-0.15, 0.15) * L2;
      b.p1 = [(b.p0[0] + b.p2[0]) / 2 - uz * lech, Math.max(b.p0[1], b.p2[1]) + 1.2 + 0.1 * L2, (b.p0[2] + b.p2[2]) / 2 + ux * lech];
      b.d = Math.max(0.6, (L2 + 2) / b.v); b.u = 0; b.toi = c; b.yaw = huong(dx, dz); b.bank = 0;
      return true;
    };
    CAP.hongy = (dt, t) => {
      for (let i = 0; i < L.length; i++) {
        const b = L[i];
        if (!b.toi) { // đậu trong tán: khuất
          b.an -= dt;
          if (b.an <= 0 && !ngu && !dungYen && !batDau(b)) b.an = rr(2, 6);
          if (!b.toi) { B.im.setMatrixAt(i, M0); continue; }
        }
        b.u += dt / b.d;
        if (b.u >= 1) { b.o = b.toi; b.toi = null; b.an = rr(C.an[0], C.an[1]); B.im.setMatrixAt(i, M0); continue; }
        const u = b.u, w = 1 - u, P0 = b.p0, P1 = b.p1, P2 = b.p2;
        const x = w * w * P0[0] + 2 * w * u * P1[0] + u * u * P2[0], y = w * w * P0[1] + 2 * w * u * P1[1] + u * u * P2[1], z = w * w * P0[2] + 2 * w * u * P1[2] + u * u * P2[2];
        if ((x - cp.x) * (x - cp.x) + (z - cp.z) * (z - cp.z) > C.xa * C.xa) { B.im.setMatrixAt(i, M0); continue; }
        const tx = w * (P1[0] - P0[0]) + u * (P2[0] - P1[0]), ty = w * (P1[1] - P0[1]) + u * (P2[1] - P1[1]), tz = w * (P1[2] - P0[2]) + u * (P2[2] - P1[2]);
        const yaw = huong(tx, tz), om = gocLech(yaw - b.yaw) / Math.max(dt, 1e-3); b.yaw = yaw;
        b.bank += (nghieng(om, b.v) - b.bank) * Math.min(1, dt * 5);
        // bay nhấp nhô kiểu chim sẻ: vỗ dồn rồi khép cánh lướt; gần tới nơi thì vỗ liền để hãm
        const nhip = (t * 1.35 + b.ph) % 1, vo = u > 0.8 || nhip < 0.66;
        if (vo) datCanh(B.at, i, -0.62 + 0.68 * Math.sin(t * TAU * 8 + b.ph), 0, 0); else datCanh(B.at, i, -1.2, 0.8, 0.5);
        datCon(B.im, i, x, y, z, yaw, -Math.atan2(ty, Math.hypot(tx, tz)) * 0.7, b.bank, C.s);
      }
      B.im.instanceMatrix.needsUpdate = true; B.at.needsUpdate = true;
    };
    hold.add(B.im); S.tris += B.tris; S.con.hongy = L;
    return L.length;
  }

  // ---------- đàn hạc bay hình chữ V ----------
  function datHac(gltf, T, small) {
    const C = CFG.hac, n = small ? C.soNhe : C.so, B = chimCanh(gltf, 'hac', n, C.vai);
    const P = (th, o) => { o[0] = C.tam[0] + C.r[0] * Math.cos(th) + 12 * Math.sin(2 * th + 1); o[1] = C.tam[1] + C.r[1] * Math.sin(th) + 10 * Math.cos(3 * th); return o; };
    const L = [];
    for (let i = 0; i < n; i++) { const m = Math.ceil(i / 2); L.push({ sau: 3.4 * m, ngang: i ? 2.8 * m * (i % 2 ? 1 : -1) : 0, len: -0.35 * m, ph: rn() * TAU, vo: rn() * 10, nh: rr(1.45, 1.75) }); }
    const a0 = [0, 0], a1 = [0, 0];
    let th = rn() * TAU, yaw0 = null, bank = 0;
    CAP.hac = (dt, t) => {
      B.im.visible = !ngu && !dungYen;
      if (!B.im.visible) return;
      P(th, a0); P(th + 0.001, a1);
      th += (C.tocDo * dt) / (Math.hypot(a1[0] - a0[0], a1[1] - a0[1]) / 0.001 || 1);   // tốc độ đều trên đường vòng
      P(th, a0); P(th + 0.001, a1);
      const fx = a1[0] - a0[0], fz = a1[1] - a0[1], fl = Math.hypot(fx, fz) || 1, ux = fx / fl, uz = fz / fl, yaw = huong(ux, uz);
      const om = yaw0 === null ? 0 : gocLech(yaw - yaw0) / Math.max(dt, 1e-3); yaw0 = yaw;
      bank += (nghieng(om, C.tocDo) * 1.4 - bank) * Math.min(1, dt * 2);
      const y0 = C.cao + 5 * Math.sin(th * 2 + 0.7), lx = uz, lz = -ux;   // (lx, lz): phía trái của con đầu đàn
      for (let i = 0; i < n; i++) {
        const c = L[i], ng = c.ngang + 0.5 * Math.sin(t * 0.31 + c.ph), sa = c.sau + 0.4 * Math.sin(t * 0.23 + c.ph * 1.3);
        const x = a0[0] - ux * sa + lx * ng, z = a0[1] - uz * sa + lz * ng, y = y0 + c.len + 0.6 * Math.sin(t * 0.4 + c.ph);
        const k = (t + c.vo) % 10, vo = k < 7 ? Math.max(0, Math.min(1, k / 0.6, (7 - k) / 0.6)) : 0;   // mỗi 10 giây: 7 giây vỗ, 3 giây liệng
        datCon(B.im, i, x, y, z, yaw, -0.04, bank, C.s);
        datCanh(B.at, i, 0.32 + vo * 0.6 * Math.sin(t * TAU * c.nh + c.ph), 0, 0);
      }
      B.im.instanceMatrix.needsUpdate = true; B.at.needsUpdate = true;
    };
    hold.add(B.im); S.tris += B.tris; S.con.hac = L;
    return n;
  }

  // ---------- chim có khung xương: nhân bản cảnh, mỗi con một bộ trộn hoạt ảnh ----------
  let SU = null;
  const nhanBan = (root0, s, yaw0) => {
    const md = SU.clone(root0); md.scale.setScalar(s); if (yaw0) md.rotation.y = yaw0;
    md.traverse((o) => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = false; o.receiveShadow = false; } });
    const g = new THREE.Group(); g.rotation.order = 'YXZ'; g.add(md);
    return { g, md, mx: new THREE.AnimationMixer(md) };
  };

  // ---------- chim cổ đỏ: nhảy trên sân trước và bãi cỏ vườn sau ----------
  function datCoDo(gltf, T, small) {
    const C = CFG.codo, so = small ? C.soNhe : C.so, P2 = G.L2 && G.L2.pond, VS = G.vuonSau || W.vuonSau;
    const trongAo = (x, z) => !!((P2 && x > P2.x0 - 1 && x < P2.x1 + 1 && z > P2.z0 - 1 && z < P2.z1 + 1) || (VS && VS.inPond && VS.inPond(x, z, 1.5)));
    const datTot = (x, z) => { // đất bằng, trống, không phải nước
      if (trongAo(x, z) || (col && col.hit && col.hit(x, z, 0.5))) return false;
      const h = hAt(x, z);
      return Math.abs(hAt(x + 0.4, z) - h) < 0.04 && Math.abs(hAt(x - 0.4, z) - h) < 0.04 && Math.abs(hAt(x, z + 0.4) - h) < 0.04 && Math.abs(hAt(x, z - 0.4) - h) < 0.04;
    };
    const luoi = (x0, x1, z0, z1, b) => { const A = []; for (let x = x0; x <= x1; x += b) for (let z = z0; z <= z1; z += b) { const px = x + rr(-0.4, 0.4) * b, pz = z + rr(-0.4, 0.4) * b; if (datTot(px, pz)) A.push([px, pz]); } return A; };
    const VUNG = [luoi(-30, 30, -24, 27, 2), luoi(-50, 50, -212, -122, 3)];   // sân trước (sau cổng tới trước Long Trì), bãi cỏ vườn sau
    const root0 = canh(gltf); doiVatLieu(root0);
    const clips = gltf.animations || [], tim = (k) => clips.find((c) => (c.name || '').indexOf(k) >= 0);
    const cDung = tim('idle'), cNhay = tim('hop'), cBay = tim('fly');
    if (!cDung || !cBay) throw new Error('tệp chim cổ đỏ thiếu hoạt ảnh');
    const L = [];
    for (let v = 0; v < VUNG.length; v++) for (let i = 0; i < so[v] && VUNG[v].length; i++) {
      const p = VUNG[v][Math.floor(rn() * VUNG[v].length) % VUNG[v].length], N = nhanBan(root0, C.s, 0);
      const A = { dung: N.mx.clipAction(cDung), nhay: cNhay ? N.mx.clipAction(cNhay) : null, bay: N.mx.clipAction(cBay) };
      if (A.nhay) { A.nhay.setLoop(THREE.LoopOnce, 1); A.nhay.clampWhenFinished = true; }
      A.dung.play(); A.dung.time = rn() * cDung.duration;
      N.g.name = 'chim:codo';
      L.push({ ...N, A, cur: A.dung, vung: VUNG[v], x: p[0], z: p[1], y: hAt(p[0], p[1]), yaw: rn() * TAU, quay: null, st: 'dat', cho: rr(0.5, 3), k: 0, d: 1, p0: null, p1: null, p2: null, xet: rn() * 0.25, di: rr(40, 90), trong: false });
    }
    if (!L.length) throw new Error('không có chỗ đất trống cho chim cổ đỏ');
    const chuyen = (b, ten, t = 0.15) => { const a = b.A[ten]; if (!a || b.cur === a) return; a.reset(); a.play(); if (b.cur) b.cur.crossFadeTo(a, t, false); b.cur = a; };
    const bayDi = (b) => { // chọn chỗ đáp cách 6–18 m, xa người
      const V = b.vung; let q = null;
      for (let k = 0; k < 24 && !q; k++) { const c = V[Math.floor(rn() * V.length) % V.length], d = Math.hypot(c[0] - b.x, c[1] - b.z); if (d > 6 && d < (k < 16 ? 18 : 30) && (k > 20 || !coNguoi(c[0], c[1], C.tranh))) q = c; }
      if (!q) return;
      const y2 = hAt(q[0], q[1]), d = Math.hypot(q[0] - b.x, q[1] - b.z);
      b.p0 = [b.x, b.y, b.z]; b.p2 = [q[0], y2, q[1]]; b.p1 = [(b.x + q[0]) / 2, Math.max(b.y, y2) + 1.2 + 0.1 * d, (b.z + q[1]) / 2];
      b.k = 0; b.d = Math.max(0.8, d / C.tocDo); b.st = 'bay'; b.yaw = huong(q[0] - b.x, q[1] - b.z); chuyen(b, 'bay', 0.12);
    };
    const nhay = (b) => { // nhảy một bước ngắn tới chỗ trống
      const yaw = b.yaw + rr(-0.8, 0.8), d = rr(0.12, 0.25), x = b.x + Math.sin(yaw) * d, z = b.z + Math.cos(yaw) * d, y = hAt(x, z);
      if (!b.A.nhay || trongAo(x, z) || (col && col.hit && col.hit(x, z, 0.15)) || Math.abs(y - b.y) > 0.1) { b.quay = b.yaw + rr(-1.2, 1.2); return; }
      b.p0 = [b.x, b.y, b.z]; b.p2 = [x, y, z]; b.k = 0; b.st = 'nhay'; b.yaw = yaw; chuyen(b, 'nhay', 0.08);
    };
    CAP.codo = (dt, t) => {
      for (const b of L) {
        if (!dungYen && !ngu) {
          b.xet -= dt; b.di -= dt;
          if (b.st !== 'bay' && (b.xet <= 0 || b.di <= 0)) { b.xet = 0.25; if (b.di <= 0 || coNguoi(b.x, b.z, C.chay)) { b.di = rr(40, 90); bayDi(b); } }
          if (b.st === 'dat') {
            if (b.quay !== null) { const l = gocLech(b.quay - b.yaw); b.yaw += U.clamp(l, -4 * dt, 4 * dt); if (Math.abs(l) < 0.02) b.quay = null; }
            b.cho -= dt;
            if (b.cho <= 0) { b.cho = rr(0.8, 3.2); if (rn() < 0.6) nhay(b); else b.quay = b.yaw + rr(-1.2, 1.2); }
          } else if (b.st === 'nhay') {
            b.k += dt; const u = Math.min(1, b.k / 0.5), e = u * u * (3 - 2 * u);
            b.x = b.p0[0] + (b.p2[0] - b.p0[0]) * e; b.z = b.p0[2] + (b.p2[2] - b.p0[2]) * e; b.y = b.p0[1] + (b.p2[1] - b.p0[1]) * e + 0.05 * Math.sin(PI * u);
            if (b.k >= 0.8) { b.st = 'dat'; chuyen(b, 'dung', 0.15); }
          } else if (b.st === 'bay') {
            b.k += dt; const u = Math.min(1, b.k / b.d), w = 1 - u, P0 = b.p0, P1 = b.p1, P2 = b.p2;
            b.x = w * w * P0[0] + 2 * w * u * P1[0] + u * u * P2[0]; b.y = w * w * P0[1] + 2 * w * u * P1[1] + u * u * P2[1]; b.z = w * w * P0[2] + 2 * w * u * P1[2] + u * u * P2[2];
            if (u >= 1) { b.st = 'dat'; b.cho = rr(0.8, 2.5); chuyen(b, 'dung', 0.2); }
          }
        }
        const hien = !ngu && (b.x - cp.x) * (b.x - cp.x) + (b.z - cp.z) * (b.z - cp.z) < C.xa * C.xa;
        if (hien !== b.trong) { b.trong = hien; if (hien) hold.add(b.g); else hold.remove(b.g); }
        if (!hien) continue;
        let pitch = 0;
        if (b.st === 'bay') { const u = Math.min(1, b.k / b.d), w = 1 - u, ty = w * (b.p1[1] - b.p0[1]) + u * (b.p2[1] - b.p1[1]), tl = Math.hypot(b.p2[0] - b.p0[0], b.p2[2] - b.p0[2]) / 2 || 1; pitch = -Math.atan2(ty, tl) * 0.6; }
        b.g.position.set(b.x, b.y, b.z); b.g.rotation.set(pitch, b.yaw, 0);
        b.mx.update(dt);
      }
    };
    S.tris += L.length * soMatCay(root0); S.con.codo = L;
    return L.length;
  }
  const soMatCay = (root) => { let n = 0; root.traverse((o) => { if (o.isMesh && o.geometry) n += soMat(o.geometry); }); return Math.round(n); };

  // ---------- chim ruồi bên các khóm cúc vườn Quan Âm ----------
  function datRuoi(gltf, T, small) {
    const C = CFG.ruoi, QS = typeof QA_SITE !== 'undefined' ? QA_SITE : null, K = QS && QS.court, neo = [];
    for (const t of G.hoaDat || []) {
      if ((t.loai !== 'cuc' && t.loai !== 'cucdai') || t.nui || !Number.isFinite(t.x) || !Number.isFinite(t.z)) continue;
      if (K && !(t.x > K.x0 + 1 && t.x < K.x1 - 1 && t.z > K.z0 + 1 && t.z < K.z1 - 1)) continue;
      neo.push({ x: t.x, y: (+t.y || 0) + (t.loai === 'cuc' ? 0.5 * (+t.s || 1) : 0.22), z: t.z });
    }
    if (neo.length < 3) throw new Error('không có khóm cúc cho chim ruồi');
    const root0 = canh(gltf); doiVatLieu(root0);
    const clip = (gltf.animations || [])[0];
    const n = Math.min(small ? C.soNhe : C.so, neo.length), L = [];
    for (let i = 0; i < n; i++) {
      const a0 = neo[Math.floor(((i + 0.5) / n) * neo.length + rn() * 5) % neo.length], nha = [a0];
      for (const q of neo) if (q !== a0 && nha.length < 8 && Math.hypot(q.x - a0.x, q.z - a0.z) < C.nha) nha.push(q);
      const N = nhanBan(root0, C.s, 0); N.g.name = 'chim:ruoi';
      if (clip) { const a = N.mx.clipAction(clip); a.play(); a.time = rn() * clip.duration; }
      const b = { ...N, nha, f: a0, goc: rn() * TAU, st: 'treo', cho: rr(0.5, 3), k: 0, d: 1, p0: [0, 0, 0], p2: [0, 0, 0], ph: rn() * TAU, x: 0, y: 0, z: 0, yaw: 0, trong: false };
      const p = cho(b.f, b.goc); b.x = p[0]; b.y = p[1]; b.z = p[2];
      L.push(b);
    }
    function cho(f, goc) { return [f.x + Math.cos(goc) * 0.32, f.y + 0.12, f.z + Math.sin(goc) * 0.32]; }   // chỗ lượn: bên cạnh bông hoa, ngang tầm hoa
    const xaVuon = () => !K ? 0 : Math.hypot(Math.max(K.x0 - cp.x, 0, cp.x - K.x1), Math.max(K.z0 - cp.z, 0, cp.z - K.z1));
    CAP.ruoi = (dt, t) => {
      const hien = !ngu && !dungYen && xaVuon() < C.xa;
      for (const b of L) {
        if (hien !== b.trong) { b.trong = hien; if (hien) hold.add(b.g); else hold.remove(b.g); }
        if (!hien) continue;
        let pitch = 0, x = b.x, y = b.y, z = b.z;
        if (b.st === 'treo') {
          b.cho -= dt;
          x += 0.025 * Math.sin(t * 4.1 + b.ph); y += 0.03 * Math.sin(t * 5.3 + b.ph * 2); z += 0.025 * Math.cos(t * 3.7 + b.ph);
          b.yaw += U.clamp(gocLech(huong(b.f.x - b.x, b.f.z - b.z) - b.yaw), -6 * dt, 6 * dt);   // quay mặt vào hoa
          if (b.cho <= 0) { // lao sang khóm khác trong nhà
            const f = b.nha[Math.floor(rn() * b.nha.length) % b.nha.length], goc = rn() * TAU, p = cho(f, goc), d = Math.hypot(p[0] - b.x, p[1] - b.y, p[2] - b.z);
            b.p0 = [b.x, b.y, b.z]; b.p2 = p; b.f = f; b.goc = goc; b.k = 0; b.d = Math.max(0.35, d / 4.5); b.st = 'lao';
          }
        } else {
          b.k += dt; const u = Math.min(1, b.k / b.d), e = u * u * (3 - 2 * u);
          b.x = b.p0[0] + (b.p2[0] - b.p0[0]) * e; b.y = b.p0[1] + (b.p2[1] - b.p0[1]) * e + 0.35 * Math.sin(PI * u); b.z = b.p0[2] + (b.p2[2] - b.p0[2]) * e;
          x = b.x; y = b.y; z = b.z;
          if (u < 0.9) b.yaw += U.clamp(gocLech(huong(b.p2[0] - b.p0[0], b.p2[2] - b.p0[2]) - b.yaw), -10 * dt, 10 * dt);
          pitch = 0.5 * Math.sin(PI * u);   // chúi người về trước khi lao
          if (u >= 1) { b.st = 'treo'; b.cho = rr(1.5, 4); }
        }
        b.g.position.set(x, y, z); b.g.rotation.set(pitch, b.yaw, 0);
        b.mx.update(dt);
      }
    };
    S.tris += L.length * soMatCay(root0); S.con.ruoi = L;
    return L.length;
  }

  // ---------- phượng hoàng bay vòng rất cao ----------
  function datPhuong(gltf, T, small) {
    const C = CFG.phuong, root0 = canh(gltf); doiVatLieu(root0, { sang: C.sang });
    const N = nhanBan(root0, C.s, -PI / 2);   // đầu mô hình hướng +x → xoay về +z
    N.g.name = 'chim:phuong';
    const clip = (gltf.animations || [])[0];
    if (clip) { const a = N.mx.clipAction(clip); a.play(); a.timeScale = C.nhip; }
    let th = rn() * TAU, yaw0 = null, bank = 0;
    CAP.phuong = (dt, t) => {
      N.g.visible = !dungYen;
      if (!N.g.visible) return;
      th -= (C.tocDo * dt) / C.r;   // ngược chiều đàn hạc
      const x = C.tam[0] + C.r * Math.cos(th), z = C.tam[1] + C.r * Math.sin(th), y = C.cao + 6 * Math.sin(th * 2), yaw = huong(Math.sin(th), -Math.cos(th));
      const om = yaw0 === null ? 0 : gocLech(yaw - yaw0) / Math.max(dt, 1e-3); yaw0 = yaw;
      bank += (nghieng(om, C.tocDo) * 2.5 - bank) * Math.min(1, dt * 2);
      N.g.position.set(x, y, z); N.g.rotation.set(-0.05 + 0.1 * Math.cos(th * 2), yaw, bank);   // đang lên cao (cos 2th < 0, th giảm dần) thì ngóc đầu
      N.mx.update(dt);
    };
    hold.add(N.g); S.tris += soMatCay(root0); S.con.phuong = [N];
    return 1;
  }

  // ---------- đàn cò trắng bay vòng trên đồng: thay đàn cò tam giác của 13-scenery.js (W.storks, ẩn bằng W.coCu.an) ----------
  // Đường bay giữ đúng như cò tam giác (cùng pha, bán kính, độ cao, nhấp nhô theo thời gian chung) nên lúc đổi không thấy cò nhảy chỗ.
  let coThay = false;   // đã ẩn cò tam giác
  const _fr = new THREE.Frustum(), _pm = new THREE.Matrix4(), _cs = new THREE.Sphere();
  function datCo(gltf, T, small) {
    const C = CFG.co, DAN = Array.isArray(W.storks) && W.storks.length ? W.storks : C.dan;
    const root0 = canh(gltf); doiVatLieu(root0);
    const clip = (gltf.animations || [])[0];
    if (!clip) throw new Error('tệp cò không có hoạt ảnh vỗ cánh');
    const moi = small ? C.soNhe : C.so, L = [];
    DAN.forEach(([cx, cz, R, h, om], i) => {
      for (let b = 0; b < moi; b++) {
        const N = nhanBan(root0, C.s, PI);   // đầu mô hình hướng −z → xoay về +z
        N.g.name = 'chim:co';
        const a = N.mx.clipAction(clip); a.play();
        L.push({ ...N, a, cx, cz, R: R + b * 1.8 * (b % 2 ? 1 : -1), h: h + b * 0.8, om, ph: i * 1.7 + b * 0.16, sg: Math.sign(om) || 1,
          tau: C.ngang + rn() * clip.duration, vo: rr(C.vo[0], C.vo[1]) * rn(), lieng: 0, ve: false, trong: false });
      }
    });
    const D = clip.duration;
    CAP.co = (dt, t) => {
      const hien = !dungYen && !(G.tod && G.tod.night > C.dem);   // ngủ theo đúng ngưỡng của cò tam giác: hoàng hôn vẫn bay, tối hẳn mới ẩn
      if (hien) { const cam = G.camera; _pm.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); _fr.setFromProjectionMatrix(_pm); }
      for (const c of L) {
        const a = c.ph + t * c.om, x = c.cx + c.R * Math.cos(a), z = c.cz + c.R * Math.sin(a), y = c.h + Math.sin(t * 0.7 + c.ph) * 0.8;
        // nhịp cánh: vỗ một lúc, rồi vỗ nốt tới lúc cánh ngang thì liệng (giữ cánh ngang), hết liệng lại vỗ
        if (c.lieng > 0) { c.lieng -= dt; c.tau = C.ngang; if (c.lieng <= 0) c.vo = rr(C.vo[0], C.vo[1]); }
        else {
          const t0 = c.tau; c.tau += dt * C.nhip; if (c.tau >= D) c.tau -= D;
          c.vo -= dt; if (c.vo <= 0) c.ve = true;
          if (c.ve && t0 < C.ngang && c.tau >= C.ngang) { c.ve = false; c.tau = C.ngang; c.lieng = rr(C.lieng[0], C.lieng[1]); }
        }
        const gan = hien && (x - cp.x) * (x - cp.x) + (z - cp.z) * (z - cp.z) < C.xa * C.xa && _fr.intersectsSphere(_cs.set(_cs.center.set(x, y, z), 2.5));
        if (gan !== c.trong) { c.trong = gan; if (gan) hold.add(c.g); else hold.remove(c.g); }
        if (!gan) continue;
        const v = c.R * Math.abs(c.om), dy = 0.56 * Math.cos(t * 0.7 + c.ph);
        c.g.position.set(x, y, z);
        c.g.rotation.set(-Math.atan2(dy, v) * 0.6, huong(-Math.sin(a) * c.sg, Math.cos(a) * c.sg), C.nghieng * c.sg + 0.04 * Math.sin(t * 0.5 + c.ph));
        c.a.time = c.tau; c.mx.update(0);
      }
    };
    if (W.coCu && W.coCu.an) { W.coCu.an(true); coThay = true; }
    S.tris += L.length * soMatCay(root0); S.con.co = L;
    return L.length;
  }

  // ---------- bộ tải ----------
  const DAT = { sutu: datTuong, cotrong: datTuong, co: datCo, ngong: datNgong, hongy: datHongY, hac: datHac, codo: datCoDo, ruoi: datRuoi, phuong: datPhuong };
  let Loader = null, Decoder = null, now = 0, busy = false;
  const taiRieng = async (url) => { // dự phòng khi chưa có bộ tải chung W.ext.taiGLB
    if (!Loader) {
      const [Lm, Mm] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]);
      Loader = Lm.GLTFLoader; Decoder = Mm.MeshoptDecoder || Mm.default;
    }
    const l = new Loader(); if (Decoder) l.setMeshoptDecoder(Decoder);
    return l.loadAsync(url);
  };
  const CHO = [];
  for (const T of CFG.tep) {
    S.tep[T.ten] = T.tt = { state: 'idle', url: null, error: null, count: 0, tries: 0 };
    if (dungYen && T.bay) { T.tt.state = 'skipped'; continue; }   // máy bật "giảm chuyển động": loài chỉ bay thì không tải
    T.next = CFG.start; CHO.push(T);
  }
  if (!CHO.length) { S.state = 'skipped'; return; }
  if (CHO.some((T) => T.loai === 'co') && W.coCu && W.coCu.an) { W.coCu.an(true); coThay = true; }   // đợi cò mô hình thì không cho cò tam giác bay

  async function load(T) {
    const tt = T.tt; busy = true; tt.state = 'loading'; tt.tries++; S.state = 'loading';
    try {
      const small = tt.tries > 1 || nhe() || tietKiem();                                   // lần thử lại / tiết kiệm dữ liệu: bản nhẹ
      S.small = S.small || small; tt.url = CFG.dir + T.ten + (small ? '-nhe' : '') + '.glb';
      let gltf;
      try { gltf = await (W.ext && typeof W.ext.taiGLB === 'function' ? W.ext.taiGLB(tt.url) : taiRieng(tt.url)); } catch (e) { if (e && e.khongThuLai) tt.tries = 99; throw e; }
      if (T.xuong && !SU) { try { SU = await import('three/addons/utils/SkeletonUtils.js'); } catch (e) { tt.tries = 99; throw e; } if (!SU || !SU.clone) { tt.tries = 99; throw new Error('không có SkeletonUtils.clone'); } }
      try { tt.count = DAT[T.loai](gltf, T, small) || 0; } catch (e) { tt.tries = 99; throw e; }
      S.count += tt.count; tt.state = 'ready'; tt.error = null;
    } catch (e) {
      tt.error = (e && e.message) || String(e);
      if (tt.tries < 2) { tt.state = 'idle'; T.next = now + CFG.retryAfter; CHO.push(T); }
      else {
        if (T.loai === 'co' && coThay && W.coCu && W.coCu.an) { W.coCu.an(false); coThay = false; }   // cò mô hình lỗi hẳn: cò tam giác bay lại
        tt.state = 'failed'; S.error = tt.error; console.warn('[chim] không tải được ' + T.ten + ' (' + T.la + ') — bỏ loài này: ' + tt.error); }
    }
    busy = false;
    if (CHO.length) { if (CHO[0].next < now + CFG.cach) CHO[0].next = now + CFG.cach; }
    else S.state = S.count ? 'ready' : 'failed';
    S.credit = CFG.tep.filter((t) => t.tt && t.tt.state === 'ready');
  }
  S.show = (on) => { // false: ẩn hết chim và linh thú đá, hiện lại sư tử đồng / hoa biểu (vật cản của tượng đá vẫn giữ) và đàn cò tam giác
    S.shown = hold.visible = !!on; for (const m of THAY) m.visible = !on; G.renderer.shadowMap.needsUpdate = true;
    if (coThay && W.coCu && W.coCu.an) W.coCu.an(!!on);
  };

  const loi = new Set();
  G.onUpdate((dt, t) => {
    now = t || 0;
    if (S.count && S.shown) {
      dem = G.denDem && G.denDem.dem ? +G.denDem.dem.value || 0 : 0;
      const toi = G.tod ? +G.tod.night || 0 : dem;   // dem (đèn đêm) chỉ còn để phượng hoàng sáng lông
      ngu = ngu ? toi > CFG.ngu[1] : toi > CFG.ngu[0];
      for (const q of SANG) q[0].emissiveIntensity = q[1] + (q[2] - q[1]) * dem;
      const d = Math.min(dt || 0, 0.05);
      for (const k in CAP) {
        if (loi.has(k)) continue;
        try { CAP[k](d, now); } catch (e) { loi.add(k); console.error('[chim] ' + k, e); if (G.errors) G.errors.push('Chim và linh thú/' + k + ': ' + (e && e.message)); }
      }
    }
    if (busy || !CHO.length || now < CHO[0].next) return;
    load(CHO.shift());
  }, 58);

  // ghi công tác giả ở cuối bảng Cài đặt: chỉ những tệp đã tải được
  if (G.events && G.events.on) G.events.on('ui:settings', (box) => {
    const ds = S.shown && S.credit ? S.credit : [];
    if (!box || !box.appendChild || !ds.length) return;
    const lk = (label, href) => { const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px'; return a; };
    const p = U.el('p', 'muted small', 'Sư tử đá, cột rồng đá và các loài chim trong chùa là các mô hình 3D trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (giảm số mặt, bỏ hoạt ảnh và ảnh bề mặt không dùng, thu nhỏ và nén ảnh bề mặt, đổi cỡ, duỗi chân hạc, bỏ bọc vải ngậm ở mỏ cò, xếp chỗ đặt): ');
    ds.forEach((T, i) => {
      if (i) p.append('; ');
      p.append(T.la + ' — ', lk('"' + T.goc + '"', T.href), ' của ' + T.tg + ' (', lk('CC BY 4.0', BY), ')');
    });
    p.append('.');
    box.appendChild(p);
  });
}
