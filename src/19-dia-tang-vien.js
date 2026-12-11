// =====================================================================
//  VƯỜN ĐỊA TẠNG — KHU ĐẤT MỚI NGOÀI TƯỜNG TÂY (2026-11-30)
//  Chủ chùa: "Mở 1 khu đất rộng cho Địa Tạng Vương Bồ Tát, trang trí khu đất sao cho có ý nghĩa với vị Phật này, cổng làm giống Tàng Kinh Các".
//  - CHỖ: ngoài tường tây sân trước, đối xứng với sân Tàng Kinh Các bên tường đông: lòng vườn x −71,0…−36,6 (sâu 34,4 m), z −31…23 (dài 54 m, đúng bằng sân
//    Tàng Kinh Các). Cổng nằm trên tường tây ở z −3,4, thẳng hàng với cổng Tàng Kinh Các: đứng giữa sân trước nhìn sang đông thấy cổng lầu kinh, nhìn sang tây
//    thấy cổng vườn này. Lầu Địa Tạng (17-dia-tang-dien.js) rời góc tây nam sân trước, ra đứng giữa vườn, tâm (−56; −3,4), mặt chính quay về cổng.
//  - SÔNG: bờ tây trước đây chỉ cách tường 22 m (tim sông x −68 ở z −30) nên không đủ đất. Bốn điểm điều khiển phía tây của sông lùi ra x −82…−85
//    (05-world.js W.riverCP, bản sao ở 13-scenery.js); cầu cong tự theo sông; đường làng và xóm tây lùi theo 10 m (13-scenery.js ROADS, VILL).
//    Địa hình phía tây phẳng tới x −75 (DT_SITE.flatX, G.terrainY). Cây, ruộng, cỏ dại, núi xa chừa khu vườn bằng DT_SITE.keep (05, 13) như TKC_SITE.keep.
//  - CỔNG: cùng mô hình với cổng Tàng Kinh Các (19-cong-tkc.js, buildCongTKC với O.tay): biển "VƯỜN ĐỊA TẠNG", đôi câu đối tiếng Việt lấy ý hai câu
//    đại nguyện thường được nhắc ("Địa ngục chưa trống, thề không thành Phật; chúng sinh độ hết, mới chứng Bồ Đề"): thất ngôn, đối thanh ở chữ 2 / 4 / 6 / 7.
//  - TRANG TRÍ (dựng bằng mã, không dùng file ngoài; cây và đèn đá đăng ký vào G.cayDat / G.denDat để hai mô-đun mô hình thay bằng cây thông, đèn đá thật):
//      trục chính   cổng → đôi đèn đá → lối lát → bậc chính của lầu; quanh lầu một vòng lối lát để đi nhiễu;
//      phía bắc     BIA ĐẠI NGUYỆN (hai câu nguyện) trước dãy NON BỘ CHÍN NGỌN gợi núi Cửu Hoa, lư hương, đôi đèn đá;
//                   ĐÀI ĐÈN TƯỞNG NIỆM ở góc đông bắc: ba bậc đá, 27 ngọn đèn nhỏ, bình phong "Uống nước nhớ nguồn";
//      phía nam     LỐI LỤC ĐẠO: sáu trụ đèn đá, mỗi trụ đội một vòng khuyên đồng (sáu vòng khuyên trên tích trượng) và khắc tên một nẻo luân hồi,
//                   dẫn tới ĐÀI MINH CHÂU (viên ngọc sáng trên đài sen: ánh sáng soi chỗ tối);
//                   VƯỜN HỒNG HIẾU HẠNH ở góc đông nam: luống hồng đỏ, luống hồng trắng và bia nhắc chữ hiếu (kinh Địa Tạng thường được gọi là kinh về chữ hiếu);
//      quanh tường  thông, hai ghế đá.
//    Bốn điểm dừng (G.poi) mở bảng chữ ngắn giải thích từng nơi; lời lẽ chỉ nêu ý nghĩa thường được nhắc tới, không hứa hẹn linh ứng.
//  - Số liệu bố cục: DT_SITE (khai báo ở đầu file để 05-world.js, 13-scenery.js, 17-dia-tang-dien.js cùng đọc).
//  - Chạy sau Tàng Kinh Các, trước 12-decor-inside.js và 13-scenery.js (99-boot.js): hai nơi ấy đọc vật cản, nút dẫn đường, vùng chừa lúc dựng.
//  - Trạng thái: W.diaTangVien = { site, inside(x, z), surfaceAt(x, z) → 'stone' | 'grass' | null, lat: { rect, ring } }; cổng: W.congDiaTang (như W.congTKC).
// =====================================================================
// 2026-11-30 (tối), chủ chùa: "Đổi điện địa tạng và điện dược sư cho nhau" → hai toà đổi chỗ: vườn này nay có BẢO THÁP chín tầng (17-duoc-su-thap.js) làm Tháp Địa Tạng,
// lầu bát giác sang vườn Dược Sư. `toa` nói toà nào đứng ở đây ('thap' | 'lau'), 17-dien-phu.js đọc; chỗ đặt ở `thap` / `lau` (cùng một tâm, trên trục cổng).
const DT_SITE = {
  toa: 'thap', thap: { ox: -56.0, oz: -3.4 }, lau: { ox: -56.0, oz: -3.4 },
  ox: -56.0, oz: -3.4,                                // tâm lầu Địa Tạng: trên trục cổng (z −3,4), bậc chính cách cổng 9 m, vành nền cách tường tây 5,4 m
  court: { x0: -71.0, x1: -36.6, z0: -31.0, z1: 23.0 },  // lòng vườn (mép đông = mặt ngoài tường tây của sân chùa)
  wallX: -71.3, wallZN: -31.3, wallZS: 23.3,             // tim ba bức tường mới (tây, bắc, nam)
  gate: { z0: -6.42, z1: -0.38 },                        // khoảng trống trên tường tây x −36,3 = bề ngang nền đá của cổng ba gian; cùng z với TKC_SITE.gate
  keep: { x0: -73.6, x1: -36.6, z0: -33.6, z1: 25.6 },   // vùng cảnh vật ngoài tường phải chừa (vườn + tường + 2 m)
  flatX: 50,                                             // địa hình phẳng tới x = −(flatX + 25) ở phía tây (phía đông: TKC_SITE.flatX)
};
function buildDiaTangVien(G) {
  const { THREE, util: U, scene } = G;
  const GB = G.build, W = G.world, col = G.collide;
  if (!GB || !W || !G.mats || !G.nav) return;
  const { C, BOX, box, boxMM, cyl, lathe, addSign, glow } = GB;
  const PI = Math.PI, TAU = PI * 2, T = DT_SITE, CT = T.court, CX = T.ox, CZ = T.oz;
  const PZ = 19.2;                                       // z của đài Minh Châu và lối ngang phía nam
  const THAP = T.toa === 'thap' && typeof buildDuocSuThap === 'function', RS = 14.4; // có bảo tháp chín tầng đứng giữa vườn (chân bốn bậc cách trục 12,75 m): sân lát tròn bán kính RS thay vòng lối nhiễu của lầu bát giác
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[vườn Địa Tạng]', name, e); if (G.errors) G.errors.push('Vườn Địa Tạng/' + name + ': ' + (e && e.message)); } };
  const inside = (x, z) => x > CT.x0 && x < CT.x1 && z > CT.z0 && z < CT.z1;
  const LAT = { rect: [], ring: [] };
  const V = (W.diaTangVien = { site: T, inside, surfaceAt: null, lat: LAT });
  let latMat = null; // vật liệu của lưới lối lát: gắn ánh đèn đêm (khối "đèn vườn" bên dưới)
  const BIA = { ppu: 260, bg1: '#5a4a3a', bg2: '#3e3226', fg: '#f3e3c3' }; // bia đá khắc chữ, như bia tên Tàng Kinh Các

  // ---------- Ranh giới đi lại: chỉ trong dải z của vườn mới được đi quá x −37 (đối xứng với sân Tàng Kinh Các) ----------
  safe('ranh giới', () => {
    const baseResolve = col.resolve, X0 = T.wallX - 0.7;
    const prev = col.x0At; // 2026-12-02: nối tiếp hàm có sẵn (vườn sau chùa đã nới ngang dựng trước, 19-vuon-sau.js) thay vì ghi đè
    col.x0At = (z) => { const v = prev ? prev(z) : col.bounds.x0; return z > CT.z0 - 0.3 && z < CT.z1 + 0.3 ? Math.min(v, X0) : v; }; // 22-di-chua-chung.js dùng để kẹp vị trí người chơi khác
    col.resolve = function (p, r) {
      if (p.x < -35.5 && p.z > CT.z0 - 0.3 && p.z < CT.z1 + 0.3) {
        const b = this.bounds, keep = b.x0; b.x0 = Math.min(keep, X0);
        try { return baseResolve.call(this, p, r); } finally { b.x0 = keep; }
      }
      return baseResolve.call(this, p, r);
    };
  });

  // ---------- Dẫn đường, bản đồ ----------
  safe('dẫn đường', () => {
    const N = (x, z, id) => G.nav.add(x, z, 'dtv' + id);
    N(-34.4, CZ, 'CongTrong'); N(-38.6, CZ, 'CongNgoai'); N(-42.6, CZ, 'Loi');
    N(-41.4, -9.4, 'DongBac'); N(-41.4, 3.2, 'DongNam');                                                          // hai thảm cỏ cạnh cổng
    if (THAP) { for (let k = 1; k < 8; k++) { const a = (k / 8) * TAU, r = k === 4 ? RS : RS + 0.3; N(CX + Math.cos(a) * r, CZ + Math.sin(a) * r, 'Thap' + k); } } // quanh chân tháp: bảy nút trên sân lát (phía đông là nút Loi trên lối chính)
    else {
      N(-47.6, -11.8, 'VongDB'); N(-47.6, 5.0, 'VongDN'); N(-64.4, -11.8, 'VongTB'); N(-64.4, 5.0, 'VongTN');     // lối nhiễu quanh lầu (bán kính 11)
      N(CX, -14.6, 'VongBac'); N(CX, 7.8, 'VongNam'); N(-67.2, CZ, 'VongTay');
    }
    N(CX, -23.6, 'Bia'); N(-47.6, -23.6, 'DaiDen'); N(-65.8, -23.6, 'TayBac'); N(-50.6, -19.2, 'BacDong'); N(-62.0, -19.2, 'BacTay');
    N(CX, 12.4, 'LucDao'); N(CX - 2.5, PZ - 1.0, 'ChauTay'); N(CX + 2.5, PZ - 1.0, 'ChauDong'); N(-48.6, PZ, 'Hong'); N(-43.6, PZ, 'HongTrong'); N(-63.2, PZ, 'TayNam');
    N(-49.6, 11.6, 'NamDong'); N(-63.0, 11.6, 'NamTay');
    W.places.push({ label: 'Vườn Địa Tạng', desc: 'Khu vườn phía tây quanh ' + (THAP ? 'Tháp' : 'lầu') + ' Địa Tạng, qua cổng ba gian trên tường tây sân trước', icon: 'gate', x: -40.4, z: CZ },
      { label: 'Bia Đại Nguyện', desc: 'Hai câu đại nguyện của Bồ Tát Địa Tạng, trước dãy non bộ chín ngọn', icon: 'lotus', x: CX, z: -23.6 },
      { label: 'Đài Minh Châu', desc: 'Viên ngọc sáng trên đài sen, cuối lối sáu trụ đèn Lục Đạo', icon: 'lantern', x: CX, z: PZ - 2.3 },
      { label: 'Đài đèn tưởng niệm', desc: 'Những ngọn đèn nhỏ tưởng nhớ ông bà, người đi trước', icon: 'lantern', x: -47.4, z: -23.6 },
      { label: 'Vườn hồng hiếu hạnh', desc: 'Luống hồng đỏ, hồng trắng nhắc chữ hiếu', icon: 'lotus', x: -43.6, z: PZ });
  });

  // ---------- Tường, cổng ----------
  const S = U.batch(), F = U.batch(), LB = U.batch(), own = [];
  const HB = {}, HDAT = G.hoaMHDat || (G.hoaMHDat = []); // 2026-12-10: hoa dựng bằng mã theo từng loại mô hình (bản dự phòng của 19-hoa-mo-hinh.js) + chỗ trồng hoa mô hình
  const DEN = U.batch(); // đèn đá dựng bằng mã đi riêng một lưới 'dtv:den-da' để 19-den-da.js ẩn đi khi mô hình đèn tải xong; chỗ đứng ghi vào G.denDat
  const TR = U.batch();  // cây dựng bằng mã đi riêng một lưới 'dtv:cay' để 13-cay-mo-hinh.js ẩn đi khi mô hình cây tải xong; chỗ đứng ghi vào G.cayDat
  const ICO = new THREE.IcosahedronGeometry(1, 0), ICO1 = new THREE.IcosahedronGeometry(1, 1), OCT = new THREE.OctahedronGeometry(1, 0); own.push(ICO, ICO1, OCT);
  const TG = typeof tuongGach === 'function' ? tuongGach(G) : null; // thân tường dán ảnh gạch cũ (19-tuong-gach.js); không có module thì hộp vàng đất
  function wall(x0, z0, x1, z1) { // như tường bao của 05-world.js và sân Tàng Kinh Các: chân đá, thân gạch cũ, mái ngói, cột mỗi 6 m
    const lx = Math.abs(x1 - x0), lz = Math.abs(z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, alongX = lx > lz, L = Math.max(lx, lz);
    const sz = (a, b) => (alongX ? [a, b] : [b, a]);
    const s1 = sz(L, 0.45), s2 = sz(L + 0.1, 0.62), s3 = sz(L + 0.2, 0.8), s4 = sz(L + 0.2, 0.22);
    box(S, cx, 0.2, cz, s2[0], 0.4, s2[1], C.stoneD); if (TG) TG.than(x0, z0, x1, z1); else box(S, cx, 1.05, cz, s1[0], 1.3, s1[1], C.ochre);
    box(S, cx, 1.78, cz, s3[0], 0.18, s3[1], C.roof); box(S, cx, 1.93, cz, s4[0], 0.14, s4[1], C.ridge);
    const lo = alongX ? Math.min(x0, x1) : Math.min(z0, z1);
    for (let t = 0; t <= L + 0.01; t += 6) { const q = Math.min(lo + t, lo + L), px = alongX ? q : cx, pz = alongX ? cz : q; box(S, px, 1.0, pz, 0.62, 2.0, 0.62, C.ochreD); box(S, px, 2.08, pz, 0.78, 0.16, 0.78, C.ridge); }
    col.box(Math.min(x0, x1) - (alongX ? 0 : 0.3), Math.min(z0, z1) - (alongX ? 0.3 : 0), Math.max(x0, x1) + (alongX ? 0 : 0.3), Math.max(z0, z1) + (alongX ? 0.3 : 0), 'wall');
  }
  safe('tường vườn', () => {
    wall(T.wallX, T.wallZN, -36.6, T.wallZN); wall(T.wallX, T.wallZS, -36.6, T.wallZS);
    if (typeof MIEN_RONG !== 'undefined') { wall(T.wallX, T.wallZN, T.wallX, T.gate.z0); wall(T.wallX, T.gate.z1, T.wallX, T.wallZS); } // 2026-12-11: chừa chỗ cổng Cõi U Minh (19-mien-rong.js dựng cổng, cùng dải z với cổng đông của vườn)
    else wall(T.wallX, T.wallZN, T.wallX, T.wallZS);
    for (const z of [T.wallZN, T.wallZS]) { box(S, -36.6, 1.0, z, 0.62, 2.0, 0.62, C.ochreD); box(S, -36.6, 2.08, z, 0.78, 0.16, 0.78, C.ridge); } // hai cột nối vào tường tây của sân chùa
  });
  safe('cổng', () => { // cùng mô hình, cùng màu gỗ cổ với cổng Tàng Kinh Các; vế trên ở tấm trái (đứng ngoài sân nhìn vào), kết vần trắc, vế dưới kết vần bằng
    if (typeof buildCongTKC === 'function') buildCongTKC(G, T, { tay: true, key: 'congDiaTang', ten: 'cổng vườn Địa Tạng', bien: 'VƯỜN ĐỊA TẠNG', tre: 3.8,
      cauDoi: [['Địa', 'Ngục', 'Chưa', 'Không', 'Thề', 'Ở', 'Lại'], ['Chúng', 'Sinh', 'Độ', 'Hết', 'Mới', 'Bồ', 'Đề']] });
  });

  // ---------- Lối lát: một lưới, uv theo toạ độ thế giới (ô 2,4 m, cùng pha với sân chùa) ----------
  safe('lối lát', () => {
    const pos = [], nor = [], uv = [], Y = 0.014;
    const vtx = (x, z) => { pos.push(x, Y, z); nor.push(0, 1, 0); uv.push((x + 24) / 2.4, (31 - z) / 2.4); };
    const tri = (ax, az, bx, bz, cx, cz) => { // tự xoay chiều cho mặt ngửa lên
      if ((bz - az) * (cx - ax) - (bx - ax) * (cz - az) < 0) { const tx = bx, tz = bz; bx = cx; bz = cz; cx = tx; cz = tz; }
      vtx(ax, az); vtx(bx, bz); vtx(cx, cz);
    };
    const rect = (x0, z0, x1, z1) => { tri(x0, z0, x0, z1, x1, z1); tri(x0, z0, x1, z1, x1, z0); LAT.rect.push([Math.min(x0, x1), Math.max(x0, x1), Math.min(z0, z1), Math.max(z0, z1)]); };
    const ring = (cx, cz, r0, r1, n) => {
      for (let i = 0; i < n; i++) {
        const a0 = (i / n) * TAU, a1 = ((i + 1) / n) * TAU, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
        if (r0 > 0) { tri(cx + c0 * r0, cz + s0 * r0, cx + c0 * r1, cz + s0 * r1, cx + c1 * r1, cz + s1 * r1); tri(cx + c0 * r0, cz + s0 * r0, cx + c1 * r1, cz + s1 * r1, cx + c1 * r0, cz + s1 * r0); }
        else tri(cx, cz, cx + c0 * r1, cz + s0 * r1, cx + c1 * r1, cz + s1 * r1);
      }
      LAT.ring.push([cx, cz, r0, r1]);
    };
    rect(-46.7, CZ - 2.2, -37.15, CZ + 2.2);            // lối chính: cổng → bậc chính của lầu
    if (THAP) ring(CX, CZ, 0, RS, 72);                  // sân lát tròn quanh chân tháp (chân bốn bậc ở bán kính 12,75)
    else ring(CX, CZ, 9.3, 12.6, 72);                   // lối nhiễu quanh lầu (đĩa nền của lầu bán kính 9,63)
    rect(CX - 1.5, -22.1, CX + 1.5, CZ - 12.3);         // lối bắc → sân bia
    rect(-67.0, -25.2, -45.9, -22.0);                   // sân bia: ghế đá phía tây … đài đèn phía đông
    rect(CX - 1.5, CZ + 12.3, CX + 1.5, PZ - 3.0);      // lối Lục Đạo
    ring(CX, PZ, 0, 3.4, 40);                           // sân tròn quanh đài Minh Châu
    rect(-52.8, PZ - 1.1, -40.3, PZ + 1.1);             // lối sang vườn hồng và lối giữa hai luống
    rect(-64.4, PZ - 1.1, -59.2, PZ + 1.1);             // lối sang ghế đá phía tây
    const tex = U.canvasTex(256, 256, (g, w, h) => {    // hoạ tiết đá lát như sân Tàng Kinh Các; 19-be-mat.js thay bằng ảnh đá thật khi tải xong
      g.fillStyle = '#7f7566'; g.fillRect(0, 0, w, h);
      const rnd = U.rng(31);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const v = 0.9 + rnd() * 0.16, s = w / 2;
        g.fillStyle = `rgb(${(190 * v) | 0},${(182 * v) | 0},${(168 * v) | 0})`; g.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
        for (let k = 0; k < 90; k++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '70,55,40' : '255,245,225'},${rnd() * 0.09})`; g.fillRect(i * s + rnd() * s, j * s + rnd() * s, 3, 3); }
      }
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = Math.min(8, G.renderer.capabilities.getMaxAnisotropy());
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex }));
    m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); m.name = 'dtv:lat'; scene.add(m);
    if (G.beMat) G.beMat.san(m.material);
    latMat = m.material;
  });
  V.surfaceAt = (x, z) => { // tiếng bước chân (10-audio.js): lối lát và nền lầu 'stone', thảm cỏ 'grass'; ngoài vườn null
    if (!inside(x, z)) return null;
    if (Math.hypot(x - CX, z - CZ) < 9.7) return 'stone';
    for (const r of LAT.rect) if (x > r[0] && x < r[1] && z > r[2] && z < r[3]) return 'stone';
    for (const r of LAT.ring) { const d = Math.hypot(x - r[0], z - r[1]); if (d >= r[2] && d <= r[3]) return 'stone'; }
    return 'grass';
  };

  // ---------- Đồ dựng dùng chung ----------
  const denDa = (x, z) => { // đèn đá dựng bằng mã (bản dự phòng của mô hình đèn), cùng số đo với đèn sân Tàng Kinh Các
    box(DEN, x, 0.12, z, 0.56, 0.24, 0.56, C.stoneD); box(DEN, x, 0.72, z, 0.26, 0.96, 0.26, C.stone); box(DEN, x, 1.27, z, 0.5, 0.14, 0.5, C.stoneD);
    box(DEN, x, 1.52, z, 0.36, 0.36, 0.36, 0xe9d7a4); box(DEN, x, 1.76, z, 0.6, 0.12, 0.6, C.stoneD); box(DEN, x, 1.88, z, 0.3, 0.12, 0.3, C.stone);
    col.circle(x, z, 0.36, 'stonelamp');
    (G.denDat || (G.denDat = [])).push({ x, y: 0, z, h: 2.0 });
    glow(x, 1.52, z, 1.2, [1, 0.78, 0.42], true);
  };
  let soCay = 0;
  const thong = (x, z, cao, kieu) => { // thông: kieu 'du' (cao, 8,2 m × s) hoặc 'tung' (thấp, 4,9 m × s); bản dựng bằng mã = thân + ba tầng tán nón
    const k = soCay++;
    const tr = new THREE.CylinderGeometry(0.1, 0.18, cao * 0.45, 6); own.push(tr);
    TR.add(tr, 0x5b4634, { p: [x, cao * 0.225, z] });
    for (let i = 0; i < 3; i++) { const g = new THREE.ConeGeometry(cao * (0.26 - i * 0.055), cao * 0.34, 7); own.push(g); TR.add(g, [0x2f5a2c, 0x38662f, 0x2a5228][(k + i) % 3], { p: [x, cao * (0.42 + i * 0.2), z], r: [0, i * 0.5, 0] }); }
    (G.cayDat || (G.cayDat = [])).push({ k: kieu, x, y: -0.03, z, s: cao / (kieu === 'du' ? 8.2 : 4.9), seed: 640 + k });
    col.circle(x, z, 0.3, 'tree');
  };
  const cayTron = (x, z, s) => { // cây tán tròn như cây sân Tàng Kinh Các (mô hình: sồi dáng thân cao)
    const k = soCay++;
    const trunk = new THREE.CylinderGeometry(0.16 * s, 0.24 * s, 2.6 * s, 6); own.push(trunk);
    TR.add(trunk, 0x6b4a2e, { p: [x, 1.3 * s, z] });
    const g = [0x4f7f36, 0x5b8c3d, 0x467231];
    TR.add(ICO1, g[k % 3], { p: [x, 3.5 * s, z], s: [1.9 * s, 1.5 * s, 1.9 * s] });
    TR.add(ICO1, g[(k + 1) % 3], { p: [x + 0.9 * s, 3.0 * s, z + 0.4 * s], s: [1.3 * s, 1.0 * s, 1.3 * s] });
    TR.add(ICO1, g[(k + 2) % 3], { p: [x - 0.8 * s, 3.1 * s, z - 0.5 * s], s: [1.2 * s, 1.0 * s, 1.2 * s] });
    (G.cayDat || (G.cayDat = [])).push({ k: 'tkc', x, y: -0.05, z, s, seed: 640 + k });
    col.circle(x, z, 0.3, 'tree');
  };
  const ghe = (x, z) => { // ghế đá, lưng quay về tây, người ngồi nhìn về đông
    box(S, x, 0.46, z, 0.52, 0.1, 1.7, C.stoneL); for (const s of [-0.62, 0.62]) box(S, x, 0.21, z + s, 0.4, 0.42, 0.2, C.stoneD);
    col.box(x - 0.3, z - 0.9, x + 0.3, z + 0.9, 'bench');
  };
  // bia đá: bệ + thân + mũ; huong = hướng mặt chữ ('dong' | 'tay' | 'nam'); rong = bề ngang thân bia
  const bia = (x, z, huong, rong, cao, lines, sw, sh) => {
    const dx = huong === 'dong' ? 1 : huong === 'tay' ? -1 : 0, dz = huong === 'nam' ? 1 : 0, ry = dx ? dx * PI / 2 : 0;
    const sx = (a, b) => (dx ? [b, a] : [a, b]);   // (bề ngang, bề dày) → (x, z)
    const b0 = sx(rong + 0.4, 0.8), b1 = sx(rong, 0.34), b2 = sx(rong + 0.36, 0.56);
    box(S, x, 0.22, z, b0[0], 0.44, b0[1], C.stoneD); box(S, x, 0.44 + cao / 2, z, b1[0], cao, b1[1], C.stone);
    box(S, x, 0.44 + cao + 0.09, z, b2[0], 0.18, b2[1], C.stoneD); box(S, x, 0.44 + cao + 0.24, z, b2[0] - 0.24, 0.12, b2[1] - 0.16, C.ridge);
    addSign(lines, sw, sh, x + dx * 0.178, 0.44 + cao / 2, z + dz * 0.178, ry, BIA);
    col.box(x - b0[0] / 2, z - b0[1] / 2, x + b0[0] / 2, z + b0[1] / 2, 'stele');
  };

  // ---------- Trục chính: đôi đèn đá sau cổng, bia tên vườn, hai cây tán tròn ----------
  safe('trục chính', () => {
    for (const s of [-1, 1]) denDa(-39.7, CZ + s * 3.0);
    bia(THAP ? -39.6 : -43.6, CZ + (THAP ? 5.6 : 4.7), 'dong', 1.7, 1.4, ['VƯỜN ĐỊA TẠNG', 'Đại nguyện · Hiếu hạnh', 'Tưởng niệm'], 1.5, 1.2); // bên trái lối vào, mặt chữ quay ra cổng (có tháp thì lùi ra khỏi chân nền tháp)
    cayTron(-41.6, -13.2, 1.0); cayTron(-41.4, 7.4, 1.04);
  });

  // ---------- Phía bắc: bia Đại Nguyện, non bộ chín ngọn (gợi núi Cửu Hoa), lư hương ----------
  safe('bia đại nguyện', () => {
    const BZ = -26.2;
    bia(CX, BZ, 'nam', 2.9, 2.0, ['ĐẠI NGUYỆN', 'Địa ngục chưa trống', 'thề không thành Phật', 'Chúng sinh độ hết', 'mới chứng Bồ Đề'], 2.6, 1.8);
    for (const s of [-1, 1]) denDa(CX + s * 2.7, -25.75);
    { // lư hương đồng ba chân trước bia
      const x = CX, z = -24.75;
      for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.5; box(S, x + Math.cos(a) * 0.24, 0.16, z + Math.sin(a) * 0.24, 0.09, 0.32, 0.09, C.bronze); }
      cyl(S, x, 0.5, z, 0.36, 0.25, 0.4, C.bronze, 10); cyl(S, x, 0.72, z, 0.4, 0.38, 0.06, C.goldD, 10); cyl(F, x, 0.755, z, 0.33, 0.33, 0.02, 0xb9b2a4, 10);
      for (const [ox, oz] of [[0, 0], [0.09, 0.05], [-0.08, 0.06]]) { box(S, x + ox, 0.93, z + oz, 0.014, 0.34, 0.014, 0x7a2a22); LB.add(OCT, 0xff9a4a, { p: [x + ox, 1.11, z + oz], s: 0.018 }); }
      col.circle(x, z, 0.42, 'burner');
    }
    // non bộ: bồn đá thấp sát tường bắc, chín ngọn đá cao thấp, ngọn giữa cao nhất; vài tảng đá chân núi, rêu, ba cây tùng nhỏ
    const X0 = -63.1, X1 = -48.9, Z0 = -30.7, Z1 = -27.1, KY = 0.3;
    boxMM(S, X0, 0, Z0, X1, KY, Z0 + 0.22, C.stoneD); boxMM(S, X0, 0, Z1 - 0.22, X1, KY, Z1, C.stoneD); boxMM(S, X0, 0, Z0, X0 + 0.22, KY, Z1, C.stoneD); boxMM(S, X1 - 0.22, 0, Z0, X1, KY, Z1, C.stoneD);
    boxMM(F, X0 + 0.2, 0, Z0 + 0.2, X1 - 0.2, 0.24, Z1 - 0.2, 0xb7b1a3, { j: 0.03 });                             // lớp sỏi
    const rnd = U.rng(909), rr = (a, b) => a + (b - a) * rnd(), DA = [0x6c6a66, 0x7a776f, 0x5c5b58, 0x86827a];
    [1.5, 2.2, 2.8, 2.3, 3.5, 2.6, 3.0, 2.0, 1.4].forEach((h, i) => {
      const x = -61.6 + i * 1.4 + rr(-0.15, 0.15), z = -29.2 + (i % 2 ? 0.4 : -0.3) + rr(-0.1, 0.1), r = 0.62 + h * 0.13;
      const g1 = new THREE.ConeGeometry(r, h, 6); own.push(g1);
      S.add(g1, DA[i % 4], { p: [x, 0.22 + h / 2, z], r: [rr(-0.06, 0.06), rr(0, TAU), rr(-0.06, 0.06)], j: 0.12 });
      const g2 = new THREE.ConeGeometry(r * 0.62, h * 0.66, 5); own.push(g2);
      S.add(g2, DA[(i + 1) % 4], { p: [x + rr(-0.45, 0.45), 0.22 + h * 0.33, z + rr(0.3, 0.6)], r: [0, rr(0, TAU), 0], j: 0.12 });
      S.add(ICO, DA[(i + 2) % 4], { p: [x + rr(-0.5, 0.5), 0.36, z + rr(0.8, 1.15)], s: [rr(0.28, 0.46), rr(0.2, 0.32), rr(0.26, 0.4)], r: [0, rr(0, TAU), 0], j: 0.14 });
      if (i % 2 === 0) S.add(ICO, 0x55683c, { p: [x + rr(-0.3, 0.3), 0.22 + h * rr(0.18, 0.36), z + r * 0.5], s: [0.36, 0.12, 0.28], j: 0.1 }); // mảng rêu
    });
    for (const [x, z, s] of [[-60.3, -27.75, 1.15], [-54.6, -27.7, 1.3], [-51.3, -27.8, 1.1]]) { // tùng nhỏ trên bồn đá
      const g = new THREE.ConeGeometry(0.34 * s, 0.9 * s, 6); own.push(g);
      TR.add(g, 0x2f5a2c, { p: [x, 0.24 + 0.2 * s + 0.45 * s, z] }); box(TR, x, 0.24 + 0.1 * s, z, 0.07, 0.2 * s, 0.07, 0x5b4634);
      (G.cayDat || (G.cayDat = [])).push({ k: 'chau', x, y: 0.24, z, s, seed: 700 + ((x * 10) | 0) });
    }
    box(S, -61.6, 0.3, -26.72, 1.9, 0.6, 0.3, C.stoneD);                                                          // phiến đá ghi tên non bộ, sát mép bồn
    addSign(['NON BỘ CỬU HOA'], 1.7, 0.42, -61.6, 0.33, -26.565, 0, Object.assign({}, BIA, { ppu: 300 }));
    col.box(X0, Z0, X1, Z1, 'rock'); col.box(-62.55, -26.9, -60.65, -26.55, 'stele');
    thong(-68.6, -28.6, 8.2, 'du'); thong(-65.6, -29.4, 5.2, 'tung'); thong(-68.9, -16.4, 7.6, 'du');
    ghe(-68.3, -23.6);
  });

  // ---------- Góc đông bắc: đài đèn tưởng niệm (ba bậc đá, 27 ngọn đèn, bình phong) ----------
  safe('đài đèn tưởng niệm', () => {
    const X0 = -45.9, Z0 = -28.6, Z1 = -18.6, BW = 1.3, BH = 0.4;
    for (let k = 0; k < 3; k++) {
      boxMM(S, X0 + k * BW, 0, Z0, X0 + (k + 1) * BW + 0.02, BH * (k + 1), Z1, k % 2 ? C.stone : C.stoneL);
      for (let i = 0; i < 9; i++) {
        const x = X0 + (k + 0.5) * BW, z = Z0 + 1.0 + i * 1.0, y = BH * (k + 1);
        cyl(S, x, y + 0.05, z, 0.11, 0.07, 0.1, C.stoneD, 6); cyl(S, x, y + 0.115, z, 0.085, 0.085, 0.03, 0x8a5a2a, 6);
        LB.add(OCT, 0xffc46a, { p: [x, y + 0.2, z], s: [0.035, 0.075, 0.035] });
        glow(x, y + 0.22, z, 0.55, [1, 0.72, 0.36], true);
      }
    }
    // bình phong đá phía sau, mặt chữ quay về tây
    const BX = X0 + 3 * BW + 0.32;
    boxMM(S, BX - 0.22, 0, Z0 + 0.6, BX + 0.22, 2.9, Z1 - 0.6, C.stone); boxMM(S, BX - 0.32, 2.9, Z0 + 0.4, BX + 0.32, 3.08, Z1 - 0.4, C.stoneD); boxMM(S, BX - 0.2, 3.08, Z0 + 0.7, BX + 0.2, 3.2, Z1 - 0.7, C.ridge);
    for (const z of [Z0 + 0.6, Z1 - 0.6]) boxMM(S, BX - 0.3, 0, z - 0.3, BX + 0.3, 3.0, z + 0.3, C.stoneD);
    addSign(['TƯỞNG NIỆM', 'Uống nước nhớ nguồn'], 4.2, 1.15, BX - 0.225, 2.1, (Z0 + Z1) / 2, -PI / 2, BIA);
    col.box(X0, Z0, BX + 0.32, Z1, 'memorial');
    thong(-38.9, -28.9, 7.4, 'du'); thong(-38.8, -18.2, 5.0, 'tung');
    W.fireflyAreas.push({ x: -47.5, z: -23.6, r: 7 });
  });

  // ---------- Phía nam: lối Lục Đạo (sáu trụ đèn) → đài Minh Châu ----------
  safe('lục đạo, minh châu', () => {
    const TEN = [[['Địa', 'Ngục'], ['Ngạ', 'Quỷ']], [['Súc', 'Sinh'], ['A', 'Tu', 'La']], [['Cõi', 'Người'], ['Cõi', 'Trời']]]; // từ nẻo tối tới nẻo sáng, càng gần viên ngọc
    const TOR = new THREE.TorusGeometry(0.15, 0.024, 6, 14); own.push(TOR);
    const NOC = new THREE.ConeGeometry(0.4, 0.26, 4); own.push(NOC);
    TEN.forEach((cap, i) => cap.forEach((lines, j) => {
      const sx = j ? 1 : -1, x = CX + sx * 2.3, z = 10.3 + i * 2.1;
      box(S, x, 0.11, z, 0.56, 0.22, 0.56, C.stoneD); box(S, x, 1.0, z, 0.32, 1.56, 0.32, C.stone); box(S, x, 1.83, z, 0.5, 0.1, 0.5, C.stoneD);
      LB.add(BOX, 0xffe2a8, { p: [x, 2.04, z], s: [0.3, 0.32, 0.3] });
      for (const [ox, oz] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) box(S, x + ox, 2.04, z + oz, 0.05, 0.34, 0.05, C.stoneD);
      S.add(NOC, C.stoneD, { p: [x, 2.34, z], r: [0, PI / 4, 0] });
      box(S, x, 2.53, z, 0.035, 0.14, 0.035, C.bronze); S.add(TOR, C.bronze, { p: [x, 2.74, z] });                 // vòng khuyên đồng trên đỉnh trụ
      addSign(lines, 0.26, lines.length > 2 ? 0.96 : 0.74, x - sx * 0.165, 1.08, z, -sx * PI / 2, Object.assign({ vertical: true }, BIA, { ppu: 380 })); // mặt chữ quay vào lối đi
      glow(x, 2.04, z, 1.15, [1, 0.8, 0.45], true);
      col.circle(x, z, 0.3, 'pillar');
    }));
    // đài Minh Châu: hai cấp bệ tám cạnh, đài sen, viên ngọc sáng
    const x = CX, z = PZ;
    cyl(S, x, 0.17, z, 1.25, 1.32, 0.34, C.stoneD, 8); cyl(S, x, 0.48, z, 0.98, 1.04, 0.28, C.stone, 8);
    const than = lathe([[0.5, 0], [0.62, 0.08], [0.56, 0.2], [0.4, 0.34], [0.36, 0.52], [0.5, 0.66], [0.7, 0.74], [0.74, 0.86], [0, 0.86]], 12); own.push(than);
    S.add(than, 0xd9d2c4, { p: [x, 0.62, z] });
    const canh = new THREE.ConeGeometry(0.15, 0.4, 4); own.push(canh);
    for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; S.add(canh, 0xe6ddd0, { p: [x + Math.cos(a) * 0.62, 1.6, z + Math.sin(a) * 0.62], r: [0, -a, -0.5], order: 'YXZ', s: [0.5, 1, 1] }); } // cánh sen: chóp bốn cạnh dẹt, ngả ra ngoài
    for (let k = 0; k < 8; k++) { const a = ((k + 0.5) / 8) * TAU; S.add(canh, 0xf0e8dc, { p: [x + Math.cos(a) * 0.38, 1.7, z + Math.sin(a) * 0.38], r: [0, -a, -0.3], order: 'YXZ', s: [0.45, 1, 0.9] }); }
    const ngoc = new THREE.SphereGeometry(0.4, 16, 12); own.push(ngoc);
    LB.add(ngoc, 0xe9f6ff, { p: [x, 2.08, z], j: 0.015 });
    glow(x, 2.08, z, 3.6, [0.72, 0.88, 1.0], true); glow(x, 2.08, z, 1.3, [0.9, 0.97, 1.0], false);
    col.circle(x, z, 1.36, 'pearl');
    thong(-68.8, 21.0, 7.8, 'du'); thong(-68.9, 11.4, 5.2, 'tung'); thong(-61.6, 21.6, 4.6, 'tung');
    ghe(-65.4, PZ);
    W.fireflyAreas.push({ x: CX, z: PZ - 2, r: 8 });
  });

  // ---------- Góc đông nam: vườn hồng hiếu hạnh (luống hồng đỏ, luống hồng trắng, bia) ----------
  safe('vườn hồng', () => {
    const rnd = U.rng(517), rr = (a, b) => a + (b - a) * rnd();
    // 2026-12-10: khóm hồng là mô hình (19-hoa-mo-hinh.js): hồng đỏ = 'hongdo', hồng trắng = 'hongtrang' (cùng mô hình hoa hồng phấn, cánh đổi màu);
    // khóm dựng bằng mã vào lưới riêng từng loại (HB, ẩn khi mô hình tải xong), chỗ trồng ghi vào G.hoaMHDat
    const luong = (x0, z0, x1, z1, mau, K) => {
      const B = HB[K] || (HB[K] = U.batch()); let n = 0;
      boxMM(S, x0, 0, z0, x1, 0.26, z0 + 0.18, C.stoneD); boxMM(S, x0, 0, z1 - 0.18, x1, 0.26, z1, C.stoneD); boxMM(S, x0, 0, z0, x0 + 0.18, 0.26, z1, C.stoneD); boxMM(S, x1 - 0.18, 0, z0, x1, 0.26, z1, C.stoneD);
      boxMM(F, x0 + 0.16, 0, z0 + 0.16, x1 - 0.16, 0.2, z1 - 0.16, 0x5a4332, { j: 0.05 });
      const nx = Math.max(1, Math.round((x1 - x0 - 0.7) / 0.85)), nz = Math.max(1, Math.round((z1 - z0 - 0.7) / 0.85));
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
        const x = x0 + 0.35 + ((i + 0.5) / nx) * (x1 - x0 - 0.7) + rr(-0.1, 0.1), z = z0 + 0.35 + ((j + 0.5) / nz) * (z1 - z0 - 0.7) + rr(-0.1, 0.1), s = rr(0.3, 0.4);
        B.add(ICO, rnd() < 0.5 ? 0x3f6b30 : 0x4c7a35, { p: [x, 0.2 + s * 0.8, z], s: [s, s * 0.85, s], r: [0, rr(0, TAU), 0], j: 0.1 });
        for (let k = 0; k < 4; k++) { const a = rr(0, TAU), d = rr(0.05, s * 0.8); B.add(OCT, mau[(rnd() * mau.length) | 0], { p: [x + Math.cos(a) * d, 0.2 + s * 1.5 + rr(0, 0.1), z + Math.sin(a) * d], s: rr(0.07, 0.1), j: 0.08 }); }
        HDAT.push({ k: K, x, y: 0.2, z, s: 0.82 * rr(0.88, 1.12), yaw: rr(0, TAU), thua: n++ % 2 === 1 });
      }
      col.box(x0, z0, x1, z1, 'bed');
    };
    luong(-47.0, 14.3, -40.9, 17.75, [0xc8302a, 0xb5242a, 0xd9434a], 'hongdo');       // hồng đỏ
    luong(-47.0, 20.65, -40.9, 22.5, [0xf6f1e8, 0xfbf7f0, 0xefe6da], 'hongtrang');    // hồng trắng
    bia(-39.5, PZ, 'tay', 2.9, 1.6, ['HIẾU HẠNH', 'Hồng đỏ: còn mẹ còn cha', 'Hồng trắng: lòng tưởng nhớ'], 2.6, 1.4);
    thong(-38.7, 13.2, 5.0, 'tung');
  });

  // ---------- Đèn vườn (2026-12-01) — chủ chùa: "làm tiếp đèn" (sau khi Vườn Quan Âm có đèn) ----------
  // Bộ đồ dùng chung 19-den-dem.js. Bốn CỘT ĐÈN gỗ ở bốn hướng chéo quanh toà giữa vườn (bảo tháp: bán kính 13,6 trên sân lát tròn, ngoài góc nền tháp 12,1;
  // lầu bát giác: 12,95, ngay ngoài vòng lối nhiễu), cần vươn về phía toà. Vườn này vốn nhiều đèn nhỏ (đèn đá, sáu trụ Lục Đạo, ngọc Minh Châu, 27 ngọn đèn
  // tưởng niệm): ánh của tất cả được tính trên lưới lối lát thành vũng sáng (ngọc Minh Châu ánh xanh bạc). Đèn của chính toà ở 17-duoc-su-thap.js / 17-dia-tang-dien.js.
  // Cột đèn đứng đúng phương của các nút dẫn đường quanh toà (hướng chéo), cách dây nối giữa các nút hơn 1 m.
  safe('đèn vườn', () => {
    const DD = typeof denDem === 'function' ? denDem(G) : null;
    if (!DD) return;
    const diem = [], P = (p, mau) => diem.push(p.concat(p, mau || []));
    for (let k = 0; k < 4; k++) {
      const a = (45 + k * 90) * PI / 180, r = THAP ? 13.6 : 12.95, x = CX + Math.cos(a) * r, z = CZ + Math.sin(a) * r;
      P(DD.cot(S, LB, x, z, CX - x, CZ - z));
    }
    for (const d of G.denDat || []) if (inside(d.x, d.z)) P([d.x, 1.52, d.z]);                                   // đèn đá
    for (let i = 0; i < 3; i++) for (const sx of [-1, 1]) P([CX + sx * 2.3, 2.04, 10.3 + i * 2.1], [1, 0.8, 0.45]);  // sáu trụ Lục Đạo
    P([CX, 2.08, PZ], [0.72, 0.88, 1.0]);                                                                        // ngọc Minh Châu
    for (let k = 0; k < 3; k++) { const x = -45.9 + (k + 0.5) * 1.3, y = 0.4 * (k + 1) + 0.2; diem.push([x, y, -27.6, x, y, -19.6, 1, 0.72, 0.36]); } // ba hàng đèn tưởng niệm
    if (latMat) DD.gan(latMat, DD.nguon('dtv', diem, { sang: 0.8, tat: 0.8, tran: 1.0, nen: 0, cat: 6 }));
  });

  // ---------- Bốn điểm dừng: bảng chữ ngắn về ý nghĩa từng nơi ----------
  safe('điểm dừng', () => {
    if (!G.poi || !G.ui || !G.ui.panel) return;
    const sfx = (n) => { try { G.audio?.play?.(n); } catch (e) { /* âm thanh lỗi thì bỏ qua */ } };
    const bang = (title, doan, them) => {
      const body = U.el('div');
      for (const t of doan) body.append(U.el('p', 'small', t));
      G.ui.panel({ title, body, actions: (them || []).concat([{ label: 'Đóng', primary: !them, onClick: (close) => close() }]) });
    };
    G.poi.add({ id: 'dtv-dai-nguyen', label: 'Đọc bia Đại Nguyện', icon: 'lotus', x: CX, z: -23.4, r: 2.3, desc: 'Hai câu đại nguyện của Bồ Tát Địa Tạng',
      onAction: () => bang('Bia Đại Nguyện', [
        'Đại nguyện của Bồ Tát Địa Tạng thường được nhắc bằng hai câu: “Địa ngục chưa trống, thề không thành Phật; chúng sinh độ hết, mới chứng Bồ Đề.”',
        'Lời nguyện ấy nói về lòng kiên trì: còn ai đang khổ thì còn ở lại bên họ. Người đến chùa đọc lời nguyện để tự nhắc mình bền lòng giúp người, từ những việc nhỏ.',
        'Dãy non bộ chín ngọn sau bia gợi núi Cửu Hoa, nơi nhiều người con Phật kính ngưỡng là đạo tràng của Ngài.',
      ]) });
    G.poi.add({ id: 'dtv-minh-chau', label: 'Đài Minh Châu', icon: 'lantern', x: CX, z: PZ - 2.3, r: 2.2, desc: 'Viên ngọc sáng và sáu trụ đèn Lục Đạo',
      onAction: () => bang('Đài Minh Châu và lối Lục Đạo', [
        'Tượng Bồ Tát Địa Tạng thường cầm tích trượng và viên minh châu. Viên ngọc tượng trưng cho ánh sáng soi vào nơi tối tăm; tiếng vòng khuyên trên tích trượng để thức tỉnh.',
        'Sáu vòng khuyên thường được hiểu là sáu nẻo luân hồi: trời, người, a-tu-la, súc sinh, ngạ quỷ, địa ngục. Sáu trụ đèn dọc lối đi mang tên sáu nẻo ấy, mỗi trụ đội một vòng khuyên đồng.',
        'Lối đi dẫn từ nẻo tối tới nẻo sáng rồi dừng trước viên ngọc: ở cảnh nào cũng có một ánh sáng để hướng về.',
      ]) });
    G.poi.add({ id: 'dtv-tuong-niem', label: 'Đài đèn tưởng niệm', icon: 'lantern', x: -47.4, z: -23.6, r: 2.3, desc: 'Dành một phút tưởng nhớ người đi trước',
      onAction: () => bang('Đài đèn tưởng niệm', [
        'Nhiều người hướng về Bồ Tát Địa Tạng khi tưởng nhớ ông bà, cha mẹ, người thân đã khuất.',
        'Mỗi ngọn đèn nhỏ ở đây là một lời nhớ ơn: nhớ người đi trước, và sống tử tế hơn với người còn ở bên mình.',
      ], [{ label: 'Chắp tay tưởng nhớ', primary: true, onClick: (close) => { close(); sfx('bowlBell'); G.ui.toast('Bạn vừa dành một phút tưởng nhớ người đi trước. Uống nước nhớ nguồn.', 4200); } }]) });
    G.poi.add({ id: 'dtv-hieu-hanh', label: 'Vườn hồng hiếu hạnh', icon: 'lotus', x: -43.6, z: PZ, r: 2.2, desc: 'Hoa hồng đỏ, hoa hồng trắng và chữ hiếu',
      onAction: () => bang('Vườn hồng hiếu hạnh', [
        'Kinh Địa Tạng thường được gọi là bộ kinh về chữ hiếu: kinh kể những kiếp trước của Bồ Tát là người con hết lòng vì mẹ.',
        'Mùa Vu Lan, nhiều người cài một bông hồng lên áo: hồng đỏ khi còn mẹ còn cha, hồng trắng để tưởng nhớ. Hai luống hồng ở đây nhắc ta thương kính cha mẹ khi còn có thể.',
      ]) });
  });

  // ---------- Gom lưới ----------
  safe('gom mesh', () => {
    if (S.list.length) { const m = S.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'dtv:than'; scene.add(m); }
    for (const k of Object.keys(HB)) if (HB[k].list.length) { const m = HB[k].mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'dtv:hoa-cu:' + k; scene.add(m); (G.hoaMHDuPhong || (G.hoaMHDuPhong = [])).push({ k, m }); }
    if (TG) { const m = TG.mesh('dtv'); if (m) scene.add(m); }
    if (TR.list.length) { const m = TR.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'dtv:cay'; scene.add(m); (G.cayCu || (G.cayCu = [])).push(m); }
    if (DEN.list.length) { const m = DEN.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'dtv:den-da'; scene.add(m); (G.denCu || (G.denCu = [])).push(m); }
    if (F.list.length) { const m = F.mesh(G.mats.vc, { cast: false, receive: true }); m.name = 'dtv:phang'; scene.add(m); }
    if (LB.list.length) { const m = LB.mesh(G.mats.lantern, { cast: false, receive: false }); m.name = 'dtv:den'; scene.add(m); }
    for (const g of own) g.dispose();
  });
}
