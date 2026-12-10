// =====================================================================
//  VƯỜN THUỐC LƯU LY VÀ NÚI LƯU LY (2026-12-09) — khu đất mới phía TÂY vườn Dược Sư, ngoài tường tây x −79,6 (120 × 92 m)
//  Chủ chùa: "điện dược sư có bé quá ko, tôi muốn mở rộng ra rồi trang trí thêm hoa lá nhiều, vườn thuốc rộng thơ mộc, nhiều loài hoa mới
//  giống dược sư, kể cả xây thêm núi cũng mở rộng vô hạn nếu cần" → Điện Dược Sư phóng to 1,25 lần tại chỗ (17-dia-tang-dien.js, DS_SITE.lau.k)
//  và khu này (đồng ý tải cả 15 mô hình Sketchfab CC BY 4.0, công thức chuyển: tests-local/quan-am-tools/LENH-VUON-DUOC-SU-MO-RONG.md):
//  - Cổng ba gian cùng mẫu cổng Tàng Kinh Các (buildCongTKC) giữa tường tây vườn Dược Sư (z −90, 19-duoc-su-vien.js chừa khoảng hở), mặt chính
//    quay về đông; lối lát đá chạy thẳng về tây tới chân núi.
//  - Vườn thuốc nam 16 luống (4 cột × 4 hàng, mỗi luống một loài, biển tên ở đầu luống sát lối): bốn luống trồng bằng mô hình (cúc hoa, nha đam,
//    đơn đỏ, nhài), mười hai luống dựng bằng mã như vườn Dược Sư cũ.
//  - Nhà thuốc Tuệ Tĩnh: nền 0,45 m, hiên cột gỗ, quầy, tủ thuốc nhiều ngăn, chum lọ, cân thuốc treo (mô hình), cối giã (mô hình), chậu bạc hà
//    (mô hình) hai bên bậc, giàn phơi nong nia ngoài sân.
//  - Giàn tử đằng 16 m trùm lối chính (chùm hoa mô hình treo dưới giàn), cầu đá vồng qua suối; suối uốn từ Hồ Thất Bảo (hoa súng mô hình, bờ cẩm
//    tú cầu) xuống ao Nhật Nguyệt; đồi hoa phía nam lối (lupin, mẫu đơn, cúc vàng, sứ cùi, đơn đỏ, dâm bụt), chuối và dâm bụt ven tường.
//  - Núi Lưu Ly cao 11 m ở cuối lối (tâm (−174; −90)): cổng đá ở chân bậc, hai đợt bậc đá 32 cấp có chiếu nghỉ trên một sống đất, sân đỉnh tròn
//    bán kính 7 m có lan can, tượng Phật Dược Sư lộ thiên cao 7 m (cùng tệp với tượng trong điện) trên đài sen 1,6 m, quay mặt về ĐÔNG (về chùa);
//    thông trên sườn (sổ G.cayDat). Sườn cao hơn 0,3 m là vật cản: chỉ lên được bằng bậc.
//  Mô hình tải lần lượt khi người chơi vào trong CFG.gan mét quanh khu (W.ext.taiGLB), bản nhẹ trên máy cảm ứng / đồ hoạ thấp và lần thử lại;
//  tiết kiệm dữ liệu thì không tải. Mỗi loại cây là các InstancedMesh (một mức chi tiết), khóm xa hơn `xa` mét không vẽ. Tệp lỗi: thử lại một lần
//  sau 45 giây, rồi loại ấy giữ bản dựng bằng mã (tượng, cây, hoa) hoặc không hiện (cân thuốc).
//  Ghi công: cuối bảng Cài đặt (một đoạn cho tượng, một đoạn cho cây hoa và đồ vật), README.
//  Trạng thái: W.duocSuMoRong = { site, inside(x, z), surfaceAt(x, z), y(x, z) (mặt núi), suoi, tep, count, tris, lod, show, credits }.
//  Các nơi khác đọc DS2_SITE: 05-world.js (vùng phẳng, sông vòng ra tây, chừa cây ngoài), 13-scenery.js (chừa cảnh vật), 26-ban-do.js (vùng, hình vẽ),
//  19-duoc-su-vien.js (khoảng cổng trên tường tây vườn Dược Sư).
// 2026-12-09 (lần hai), chủ chùa: "Vườn thuốc lưu ly gộp với điện dược sư gộp thành 1, đặt tòa tháp dược sư lên núi lưu ly":
//  - GỘP: bỏ bức tường ngăn x −79,6 giữa vườn Dược Sư và khu này cùng cổng ba gian trên đó (S2.gop; 19-duoc-su-vien.js không dựng đoạn tường ấy nữa), lối lát chính
//    chạy thẳng sang sân tượng trong vườn Dược Sư (loi.x1 −66). Hai đoạn tường x −79,6 ở bắc và nam vẫn nối tường bao khu này vào tường vườn Dược Sư.
//  - ĐIỆN LÊN NÚI: lầu bát giác (điện Dược Sư, phóng 1,25, cao 18,75 m) đứng giữa sân đỉnh, mặt chính quay về đông nhìn xuống bậc đá (DS_SITE.lau: tâm núi, oy = H).
//    Sân đỉnh 7 → 14,6 m nên núi to ra (rx 24 → 29,6, rz 26 → 31,6), tâm lùi về tây 7,6 m, bậc dài như cũ, chân bậc vẫn ở x −148; tường tây lùi ra x −213 (trước −200).
//  - TƯỢNG LỘ THIÊN (cao 7 m, đài sen, lư hương, hai đèn, hai cây sứ) dời xuống nền cũ của điện trong vườn Dược Sư (S2.phat), quay mặt về sân đài đèn.
// =====================================================================
const DS2_SITE = {
  court: { x0: -212.7, x1: -79.9, z0: -135.7, z1: -44.3 },                  // lòng sân (trong tường); 2026-12-09 (lần hai): x0 −199,7 → −212,7 cho núi to
  tuong: { xw: -213, xe: -79.6, zn: -136, zs: -44, cu: [-117.3, -70.9] },   // tim tường; cu: chỗ tường x −79,6 gặp tường bắc / nam của vườn Dược Sư (khi gộp: khúc giữa bỏ hẳn)
  gate: { z0: -93.02, z1: -86.98 }, gx: -79.6, gz: -90,                      // khoảng cổng trên tường x −79,6 (nền đá cổng |z − gz| ≤ 3,02); gz: trục lối chính
  gop: true,                                                                // 2026-12-09 (lần hai): gộp với vườn Dược Sư: không tường, không cổng ở x −79,6 (gx, gate chỉ còn là mốc lối đi)
  keep: { x0: -216.5, x1: -77, z0: -139.5, z1: -40.5 },                     // cảnh vật bên ngoài (cây, nhà làng) chừa ra
  flat: { x0: -218, x1: -76, z0: -141, z1: -39 },                           // đất phẳng (05-world.js G.terrainY)
  loi: { x0: -148, x1: -66.0, hw: 1.5 },                                   // lối lát chính (z = gz ± hw); gộp vườn: chạy sang tới sân tượng (trước x1 −80,4)
  nui: { x: -181.6, z: -90, rx: 29.6, rz: 31.6, cao: 11, san: 14.6, bac: { tren: 14.6, chan: 33.6, hw: 2.0, nghi: [23.2, 25.0] } }, // bac: hệ núi (x − nui.x), bậc chạy theo +x
  // (trước 2026-12-09 lần hai: x −174, rx 24, rz 26, san 7, bac 7…26, nghi 15,6…17,4). Điện Dược Sư đứng giữa sân đỉnh: DS_SITE.lau = { ox: x, oz: z, oy: cao } (19-duoc-su-vien.js), sửa thì sửa cả hai
  phat: { x: -58.3, z: -101.6, yaw: 0 },                                    // tượng Dược Sư lộ thiên: nền cũ của điện trong vườn Dược Sư; yaw 0 = mặt về +z (nam, sân đài đèn)
  ho: { x: -136, z: -119, rx: 10, rz: 6.5 },                                // Hồ Thất Bảo
  ao: { x: -127.5, z: -54.5, r: 4.2 },                                      // ao Nhật Nguyệt cuối suối
  suoi: [[-133.5, -113], [-135, -104], [-138, -96], [-138, -84], [-136, -74], [-132, -64.5], [-129, -58.5], [-127.5, -54.5]], // điểm điều khiển (Catmull-Rom)
  cau: { x: -138, dai: 6.6, rong: 3.2, cao: 0.62 },                         // cầu đá qua suối trên lối chính
  gian: { x0: -133, x1: -117, hw: 2.3, cao: 3.0 },                          // giàn tử đằng trên lối chính
  nhaThuoc: { x0: -109, x1: -99, z0: -128.2, z1: -121.8 },                  // nhà thuốc Tuệ Tĩnh (mặt quay về nam)
  thuoc: { cot: [-92.5, -98.9, -105.3, -111.7], rong: 2.6, hang: [[-102.6, -95], [-112.6, -105], [-85, -77.4], [-75, -67.4]] }, // luống thuốc: tâm x từng cột, khoảng z từng hàng
  nhan: [-118, -50],                                                        // chỗ chữ tên vùng trên bản đồ
};

function buildDuocSuMoRong(G) {
  const { THREE, util: U, scene } = G;
  const GB = G.build, W = G.world, col = G.collide;
  if (!GB || !W || !col || !G.nav || !G.mats || W.duocSuMoRong) return;
  const V0 = W.duocSuVien;
  if (!V0 || !V0.doi) { console.warn('[vườn thuốc Lưu Ly] không có vườn Dược Sư đã dời chỗ (19-duoc-su-vien.js): không dựng'); return; }
  const { C, BOX, box, boxMM, cyl, addRoof, addSign, glow } = GB;
  const PI = Math.PI, TAU = PI * 2;
  const S2 = DS2_SITE, K = S2.court, GZ = S2.gz, TU = S2.tuong;
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[vườn thuốc Lưu Ly]', name, e); if (G.errors) G.errors.push('Vườn thuốc Lưu Ly/' + name + ': ' + (e && e.message)); } };
  const sm = (a, b, v) => { const t = U.clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const inside = (x, z) => x > K.x0 - 0.3 && x < K.x1 + 0.3 && z > K.z0 - 0.3 && z < K.z1 + 0.3;
  const V = (W.duocSuMoRong = { site: S2, inside, surfaceAt: null, y: null, suoi: null, tep: {}, count: 0, tris: 0, lod: null, show: null, credits: [], state: 'idle' });
  const BIA = { ppu: 300, bg1: '#5a4a3a', bg2: '#3e3226', fg: '#f3e3c3' };
  const LAM = 0x8fc4ff, LAMG = [0.5, 0.72, 1.0];

  // =====================================================================
  //  NÚI LƯU LY: mặt núi giải tích (hệ núi: lx = x − CX, lz = z − CZ)
  // =====================================================================
  const N2 = S2.nui, CX = N2.x, CZ = N2.z, H = N2.cao, RX = N2.rx, RZ = N2.rz, SAN = N2.san, B2 = N2.bac, HW = B2.hw;
  const E0 = SAN / RX;                                                         // sân đỉnh bằng phẳng tới bán kính SAN
  const L1 = B2.chan - B2.nghi[1], L2 = B2.nghi[0] - B2.tren, Y1 = (H * L1) / (L1 + L2); // hai đợt bậc dài 8,6 m, chiếu nghỉ ở 5,5 m
  const doc = (lx) => (lx >= B2.chan ? 0 : lx >= B2.nghi[1] ? (Y1 * (B2.chan - lx)) / L1 : lx >= B2.nghi[0] ? Y1 : lx >= B2.tren ? Y1 + ((H - Y1) * (B2.nghi[0] - lx)) / L2 : H);
  const doi = (lx, lz) => { // sườn núi tự nhiên: vòm cos, lượn nhẹ theo góc
    const q = Math.hypot(lx / RX, lz / RZ); if (q >= 1) return 0;
    const t = Math.max(0, (q - E0) / (1 - E0)), a = Math.atan2(lz, lx), st = Math.sin(PI * t);
    return H * Math.pow(0.5 + 0.5 * Math.cos(PI * t), 1.2) * (1 + 0.08 * Math.sin(3 * a + 0.7) * st + 0.05 * Math.sin(5 * a + 2.1) * st);
  };
  const song = (lx, lz) => (lx > B2.tren - 0.5 && lx < B2.chan ? doc(lx) - 0.25 - 0.9 * Math.max(0, Math.abs(lz) - HW - 0.6) : -1); // sống đất đỡ lối bậc
  const trenSan = (lx, lz) => lx * lx + lz * lz <= (SAN + 0.2) * (SAN + 0.2);
  const trenBac = (lx, lz) => Math.abs(lz) <= HW + 0.4 && lx >= B2.tren - 0.3 && lx <= B2.chan + 0.3;
  const nuiY = (lx, lz) => (trenSan(lx, lz) ? H : trenBac(lx, lz) ? doc(lx) : Math.max(doi(lx, lz), song(lx, lz)));
  const ngoaiNui = (x, z) => x < CX - RX - 1 || x > CX + B2.chan + 1 || z < CZ - RZ - 1 || z > CZ + RZ + 1;
  V.y = (x, z) => (ngoaiNui(x, z) ? 0 : Math.max(0, nuiY(x - CX, z - CZ)));

  // cầu đá vồng, nền nhà thuốc
  const CAU = S2.cau, CX0 = CAU.x - CAU.dai / 2, CX1 = CAU.x + CAU.dai / 2, CHW = CAU.rong / 2;
  const cauY = (x, z) => (x > CX0 && x < CX1 && Math.abs(z - GZ) <= CHW ? CAU.cao * Math.sin((PI * (x - CX0)) / CAU.dai) : -1);
  const NT = S2.nhaThuoc, NEN = { x0: NT.x0 - 0.2, x1: NT.x1 + 0.2, z0: NT.z0 - 0.2, z1: NT.z1 - 0.2, y: 0.45 }, BNT = { x0: NT.x0 + 2, x1: NT.x1 - 2, d: 0.8 }; // nền 0,45 m; ba cấp ở giữa mặt trước
  const nhaY = (x, z) => {
    if (x < NEN.x0 || x > NEN.x1 || z < NEN.z0) return -1;
    if (z <= NEN.z1) return NEN.y;
    if (x >= BNT.x0 && x <= BNT.x1 && z <= NEN.z1 + BNT.d) return NEN.y * (1 - (z - NEN.z1) / BNT.d);
    return -1;
  };
  const ngoaiSan = (x, z) => x < K.x0 - 1 || x > K.x1 + 1.5 || z < K.z0 - 1 || z > K.z1 + 1;
  const matDat = (x, z) => Math.max(ngoaiNui(x, z) ? -1 : nuiY(x - CX, z - CZ), cauY(x, z), nhaY(x, z));

  // ---------- độ cao đi bộ, mặt đất cho máy quay, ranh giới đi lại ----------
  safe('độ cao', () => {
    const base = G.heightAt;
    G.heightAt = (x, z) => (ngoaiSan(x, z) ? base(x, z) : Math.max(base(x, z), matDat(x, z)));
    if (G.cam) { const d0 = typeof G.cam.dia === 'function' ? G.cam.dia : null; G.cam.dia = (x, z) => { const a = d0 ? d0(x, z) : -1e9; return ngoaiSan(x, z) ? a : Math.max(a, matDat(x, z)); }; }
  });
  safe('ranh giới', () => { // trong dải z của khu được đi về tây tới tường x −200 (như vườn Dược Sư nối thêm col.x0At / col.resolve)
    const X0 = K.x0 - 0.6, inZ = (z) => z > K.z0 - 0.6 && z < K.z1 + 0.6, prev = col.x0At, baseResolve = col.resolve;
    col.x0At = (z) => { const v = prev ? prev(z) : col.bounds.x0; return inZ(z) ? Math.min(v, X0) : v; };
    col.resolve = function (p, r) {
      if (p.x < -78.5 && inZ(p.z)) { const b = this.bounds, keep = b.x0; b.x0 = Math.min(keep, X0); try { return baseResolve.call(this, p, r); } finally { b.x0 = keep; } }
      return baseResolve.call(this, p, r);
    };
  });

  // =====================================================================
  //  VẬT LIỆU, MẺ DỰNG
  // =====================================================================
  const matS = G.mats.vc.clone(); matS.name = 'ds2:than'; if (G.beMat && G.beMat.ganVatLieu) G.beMat.ganVatLieu(matS);
  const texDa = U.canvasTex(256, 256, (g, w, h) => { // đá lát (cùng kiểu sân đỉnh núi tháp); 19-be-mat.js thay bằng ảnh thật khi tải xong
    g.fillStyle = '#7f7566'; g.fillRect(0, 0, w, h);
    const rnd = U.rng(5371), s = w / 2;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
      const v = 0.9 + rnd() * 0.16;
      g.fillStyle = `rgb(${(190 * v) | 0},${(182 * v) | 0},${(168 * v) | 0})`; g.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
      for (let k = 0; k < 90; k++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '70,55,40' : '255,245,225'},${rnd() * 0.09})`; g.fillRect(i * s + rnd() * s, j * s + rnd() * s, 3, 3); }
    }
  });
  texDa.wrapS = texDa.wrapT = THREE.RepeatWrapping; texDa.anisotropy = Math.min(8, G.renderer.capabilities.getMaxAnisotropy());
  const matLat = new THREE.MeshLambertMaterial({ map: texDa }); matLat.name = 'ds2:lat';
  if (G.beMat && G.beMat.san) G.beMat.san(matLat);
  const S = U.batch(), F = U.batch(), LB = U.batch(), DEN = U.batch(), TR = U.batch(), TUONG = U.batch(), own = [];
  const FB = {};   // bản dựng bằng mã của từng loại cây / đồ vật có mô hình: FB[loại] = mẻ riêng (ẩn khi mô hình tải xong)
  const fb = (k) => FB[k] || (FB[k] = U.batch());
  const ICO = new THREE.IcosahedronGeometry(1, 0), ICO1 = new THREE.IcosahedronGeometry(1, 1), OCT = new THREE.OctahedronGeometry(1, 0);
  const CONE = new THREE.ConeGeometry(1, 1, 7), PAD = new THREE.CylinderGeometry(1, 1, 0.02, 9), CYL8 = new THREE.CylinderGeometry(1, 1, 1, 8);
  own.push(ICO, ICO1, OCT, CONE, PAD, CYL8);
  const diemDen = [];   // ánh đèn đêm (một nguồn 'ds2' cho cả khu)
  const DD = typeof denDem === 'function' ? denDem(G) : null;
  const TG = typeof tuongGach === 'function' ? tuongGach(G) : null;
  const ROT = []; // chỗ đã có vật: [x, z, r] (cây trồng không chen vào)
  const chiem = (x, z, r) => ROT.push([x, z, r]);

  const denDa = (x, z, y, can) => { // đèn đá dựng bằng mã (bản dự phòng của 19-den-da.js) + sổ G.denDat + quầng sáng + ánh đèn
    box(DEN, x, y + 0.12, z, 0.56, 0.24, 0.56, C.stoneD); box(DEN, x, y + 0.72, z, 0.26, 0.96, 0.26, C.stone); box(DEN, x, y + 1.27, z, 0.5, 0.14, 0.5, C.stoneD);
    box(DEN, x, y + 1.52, z, 0.36, 0.36, 0.36, 0xe9d7a4); box(DEN, x, y + 1.76, z, 0.6, 0.12, 0.6, C.stoneD); box(DEN, x, y + 1.88, z, 0.3, 0.12, 0.3, C.stone);
    if (can !== false) col.circle(x, z, 0.36, 'stonelamp');
    (G.denDat || (G.denDat = [])).push({ x, y, z, h: 2.0 });
    glow(x, y + 1.52, z, 1.2, [1, 0.78, 0.42], true);
    diemDen.push([x, y + 1.52, z]); chiem(x, z, 0.6);
  };
  const ghe = (x, z, doc_) => { // ghế đá: doc_ = true thì dài theo z
    const sx = doc_ ? 0.5 : 1.7, sz = doc_ ? 1.7 : 0.5;
    for (const s of [-0.6, 0.6]) box(S, x + (doc_ ? 0 : s), 0.2, z + (doc_ ? s : 0), doc_ ? 0.4 : 0.22, 0.4, doc_ ? 0.22 : 0.4, C.stoneD);
    box(S, x, 0.45, z, sx, 0.1, sz, C.stoneL);
    col.box(x - sx / 2, z - sz / 2, x + sx / 2, z + sz / 2, 'bench'); chiem(x, z, 1.1);
  };

  // =====================================================================
  //  TƯỜNG BAO, CỔNG
  // =====================================================================
  function wall(x0, z0, x1, z1, bo) { // như tường vườn Dược Sư (19-duoc-su-vien.js); bo = 'cuoi' | 'hai': không dựng cột ở đầu mút lớn / cả hai đầu
    const lx = Math.abs(x1 - x0), lz = Math.abs(z1 - z0), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, alongX = lx > lz, L = Math.max(lx, lz);
    const sz = (a, b) => (alongX ? [a, b] : [b, a]);
    const s1 = sz(L, 0.45), s2 = sz(L + 0.1, 0.62), s3 = sz(L + 0.2, 0.8), s4 = sz(L + 0.2, 0.22);
    box(S, cx, 0.2, cz, s2[0], 0.4, s2[1], C.stoneD); if (TG) TG.than(x0, z0, x1, z1); else box(S, cx, 1.05, cz, s1[0], 1.3, s1[1], C.ochre);
    box(S, cx, 1.78, cz, s3[0], 0.18, s3[1], C.roof); box(S, cx, 1.93, cz, s4[0], 0.14, s4[1], C.ridge);
    const lo = alongX ? Math.min(x0, x1) : Math.min(z0, z1);
    for (let t = bo === 'hai' ? 6 : 0; t <= L + 0.01 - (bo ? 3 : 0); t += 6) { const q = Math.min(lo + t, lo + L), px = alongX ? q : cx, pz = alongX ? cz : q; box(S, px, 1.0, pz, 0.62, 2.0, 0.62, C.ochreD); box(S, px, 2.08, pz, 0.78, 0.16, 0.78, C.ridge); }
    col.box(Math.min(x0, x1) - (alongX ? 0 : 0.3), Math.min(z0, z1) - (alongX ? 0.3 : 0), Math.max(x0, x1) + (alongX ? 0 : 0.3), Math.max(z0, z1) + (alongX ? 0.3 : 0), 'wall');
  }
  safe('tường', () => {
    wall(TU.xw, TU.zn, TU.xe, TU.zn);                     // tường bắc
    wall(TU.xw, TU.zs, TU.xe, TU.zs);                     // tường nam
    wall(TU.xw, TU.zn, TU.xw, TU.zs, 'hai');              // tường tây (cột góc do hai tường trên dựng)
    wall(TU.xe, TU.zn, TU.xe, TU.cu[0], 'hai');           // hai đoạn tường đông nối vào tường vườn Dược Sư (khúc giữa: gộp thì không có, chưa gộp thì 19-duoc-su-vien.js dựng, có khoảng cổng)
    wall(TU.xe, TU.cu[1], TU.xe, TU.zs, 'hai');
    for (const z of S2.gop ? [TU.zn, TU.zs, TU.cu[0]] : [TU.zn, TU.zs]) { box(S, TU.xe, 1.0, z, 0.62, 2.0, 0.62, C.ochreD); box(S, TU.xe, 2.08, z, 0.78, 0.16, 0.78, C.ridge); } // cột góc đông bắc, đông nam; gộp: thêm cột chỗ gặp tường bắc vườn Dược Sư (cột chỗ gặp tường nam do 19-duoc-su-vien.js dựng)
  });
  safe('cổng', () => { // mặt chính quay về đông (đứng trong vườn Dược Sư nhìn sang); vế trên ở tấm trái, kết vần trắc
    if (typeof buildCongTKC !== 'function' || S2.gop) return; // 2026-12-09 (lần hai): gộp vườn thì không có cổng
    buildCongTKC(G, { gate: S2.gate }, { phu: true, key: 'congDuocSu2', ma: 'cong-duoc-su-2', ten: 'cổng Vườn thuốc Lưu Ly', gx: S2.gx, gz: GZ, yaw: PI / 2, bien: 'VƯỜN THUỐC LƯU LY', tre: 6.0, lech: 57.1,
      cauDoi: [['Trăm', 'Cỏ', 'Ngàn', 'Hoa', 'Ươm', 'Thuốc', 'Quý'], ['Mười', 'Hai', 'Lời', 'Nguyện', 'Độ', 'Người', 'Đau']] });
  });

  // =====================================================================
  //  LỐI LÁT: một lưới, uv theo toạ độ thế giới (ô 2,4 m)
  // =====================================================================
  const LT = S2.thuoc, LR = LT.rong / 2;
  const XC = [(LT.cot[0] + LT.cot[1]) / 2, (LT.cot[1] + LT.cot[2]) / 2, (LT.cot[2] + LT.cot[3]) / 2]; // ba lối dọc giữa các cột luống
  const XW = LT.cot[3] - LR - 0.4, XE = LT.cot[0] + LR + 0.4;                                      // mép tây / đông của vườn thuốc (gồm bờ)
  const ZN = [-114.4, -113.2], ZAB = [-104.4, -103.2], ZCD = [-76.8, -75.6], ZL = [GZ - S2.loi.hw, GZ + S2.loi.hw];
  const SAN_CHAN = { x0: -148, x1: CX0, z0: GZ - 4, z1: GZ + 4 };                                    // sân chân núi
  const SAN_NT = { x0: NT.x0 - 2, x1: NT.x1 + 2, z0: NEN.z1 + BNT.d, z1: ZN[0] };                    // sân nhà thuốc
  const LAT = [];   // các ô lát (thế giới): [x0, x1, z0, z1]
  safe('lối lát', () => {
    const XL = Math.min(S2.loi.x1, TU.xe + 0.2);
    LAT.push([CX1, XL, ZL[0], ZL[1]], [SAN_CHAN.x0, SAN_CHAN.x1, SAN_CHAN.z0, SAN_CHAN.z1], [SAN_NT.x0, SAN_NT.x1, SAN_NT.z0, SAN_NT.z1]);
    if (S2.loi.x1 > XL) LAT.push([XL, S2.loi.x1, ZL[0], ZL[1], 0.026]); // 2026-12-09 (lần hai): khúc lối chính trong vườn Dược Sư (gộp vườn)
    const dai = [ZN, ZAB, ZL, ZCD], xs = XC.map((x) => [x - 0.8, x + 0.8]).sort((a, b) => a[0] - b[0]);
    for (const [a, b] of xs) { // lối dọc: chia khúc giữa các dải ngang
      const z0 = ZN[0], z1 = -66.6; let z = z0;
      for (const d of dai.slice().sort((p, q) => p[0] - q[0])) { if (d[0] > z) LAT.push([a, b, z, d[0]]); z = Math.max(z, d[1]); if (d !== ZL) LAT.push([a, b, d[0], d[1]]); }
      if (z < z1) LAT.push([a, b, z, z1]);
    }
    for (const d of [ZN, ZAB, ZCD]) { // lối ngang: chia khúc giữa các lối dọc
      let x = XW - 0.6;
      for (const [a, b] of xs) { LAT.push([x, a, d[0], d[1]]); x = b; }
      LAT.push([x, XE + 0.6, d[0], d[1]]);
    }
    const P = [], N = [], UV = [], I = [];
    for (const [x0, x1, z0, z1, yq] of LAT) {
      if (!(x1 - x0 > 0.01 && z1 - z0 > 0.01)) continue;
      const b = P.length / 3, y = yq || 0.03;
      P.push(x0, y, z0, x0, y, z1, x1, y, z1, x1, y, z0); N.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
      UV.push(x0 / 2.4, -z0 / 2.4, x0 / 2.4, -z1 / 2.4, x1 / 2.4, -z1 / 2.4, x1 / 2.4, -z0 / 2.4); I.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); geo.setIndex(I);
    const m = new THREE.Mesh(geo, matLat); m.name = 'ds2:loi-lat'; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); scene.add(m);
  });
  const trenLat = (x, z) => { for (const q of LAT) if (x >= q[0] && x <= q[1] && z >= q[2] && z <= q[3]) return true; return false; };

  // =====================================================================
  //  VƯỜN THUỐC NAM: 16 luống
  // =====================================================================
  const khom = (B, x, y, z, kieu, r) => { // một khóm cây thuốc dựng bằng mã (cùng kiểu vườn Dược Sư cũ, thêm vài loài)
    const rr = (a, b) => a + (b - a) * r(), a = rr(0, TAU);
    if (kieu === 'tia-to') { B.add(ICO, r() < 0.6 ? 0x6a3d6e : 0x4f6a3a, { p: [x, y + 0.17, z], s: [0.2, 0.17, 0.2], r: [0, a, 0], j: 0.12 }); B.add(ICO, 0x7d4a82, { p: [x + rr(-0.06, 0.06), y + 0.33, z + rr(-0.06, 0.06)], s: [0.13, 0.1, 0.13], j: 0.1 }); }
    else if (kieu === 'ngai-cuu') { box(B, x, y + 0.24, z, 0.02, 0.48, 0.02, 0x7b8c6c); for (let k = 0; k < 3; k++) B.add(OCT, k % 2 ? 0x93a383 : 0xa3b294, { p: [x + rr(-0.08, 0.08), y + 0.16 + k * 0.15, z + rr(-0.08, 0.08)], s: [0.13, 0.05, 0.08], r: [0, rr(0, TAU), 0], j: 0.08 }); }
    else if (kieu === 'sa') { for (let k = 0; k < 5; k++) { const b = a + k * 1.26; B.add(BOX, k % 2 ? 0x8fae4e : 0x7c9c42, { p: [x + Math.cos(b) * 0.1, y + 0.34, z + Math.sin(b) * 0.1], s: [0.03, 0.72, 0.012], r: [Math.sin(b) * 0.3, -b, Math.cos(b) * -0.3], j: 0.08 }); } }
    else if (kieu === 'gung' || kieu === 'nghe') { const k1 = kieu === 'nghe' ? 1.35 : 1; box(B, x, y + 0.26 * k1, z, 0.022, 0.52 * k1, 0.022, 0x5f9a48); for (let k = 0; k < 4; k++) { const sg = k % 2 ? 1 : -1; B.add(OCT, kieu === 'nghe' ? 0x5c9a3e : 0x4c8a3a, { p: [x + Math.cos(a) * 0.1 * sg * k1, y + (0.14 + k * 0.11) * k1, z + Math.sin(a) * 0.1 * sg * k1], s: [0.12 * k1, 0.025, 0.045 * k1], r: [0, -a, sg * 0.35], order: 'YXZ', j: 0.08 }); } }
    else if (kieu === 'bac-ha' || kieu === 'kinh-gioi') { B.add(ICO, r() < 0.5 ? 0x5fae52 : 0x4f9a46, { p: [x, y + 0.1, z], s: [0.21, 0.12, 0.21], r: [0, a, 0], j: 0.12 }); if (kieu === 'kinh-gioi') for (let k = 0; k < 3; k++) B.add(OCT, 0x9a7ab8, { p: [x + rr(-0.1, 0.1), y + 0.22, z + rr(-0.1, 0.1)], s: [0.03, 0.06, 0.03] }); }
    else if (kieu === 'rau-ma') B.add(ICO, r() < 0.5 ? 0x5aa04a : 0x4e9442, { p: [x, y + 0.04, z], s: [0.17, 0.06, 0.17], r: [0, a, 0], j: 0.1 });
    else if (kieu === 'la-lot') { for (let k = 0; k < 3; k++) B.add(ICO, 0x3f7f35, { p: [x + rr(-0.08, 0.08), y + 0.08 + k * 0.05, z + rr(-0.08, 0.08)], s: [0.14, 0.04, 0.12], r: [0, rr(0, TAU), 0], j: 0.1 }); }
    else if (kieu === 'huong-nhu' || kieu === 'hoac-huong') { B.add(ICO, kieu === 'huong-nhu' ? 0x4a6f3a : 0x557d40, { p: [x, y + 0.2, z], s: [0.24, 0.22, 0.24], r: [0, a, 0], j: 0.12 }); if (kieu === 'huong-nhu') for (let k = 0; k < 3; k++) B.add(OCT, 0xb8a0d0, { p: [x + rr(-0.12, 0.12), y + 0.42, z + rr(-0.12, 0.12)], s: [0.025, 0.08, 0.025] }); }
    else if (kieu === 'ma-de') { for (let k = 0; k < 5; k++) { const b = a + k * 1.26; B.add(OCT, 0x5e8f3e, { p: [x + Math.cos(b) * 0.08, y + 0.04, z + Math.sin(b) * 0.08], s: [0.11, 0.02, 0.05], r: [0, -b, 0.2], order: 'YXZ', j: 0.08 }); } box(B, x, y + 0.16, z, 0.015, 0.26, 0.015, 0x8a9a5a); }
    else if (kieu === 'nha-dam') { for (let k = 0; k < 6; k++) { const b = a + k * 1.05; B.add(BOX, 0x7aa35a, { p: [x + Math.cos(b) * 0.06, y + 0.17, z + Math.sin(b) * 0.06], s: [0.05, 0.36, 0.02], r: [Math.sin(b) * 0.4, -b, Math.cos(b) * -0.4], j: 0.08 }); } }
    else if (kieu === 'don-do') { B.add(ICO, 0x3d6a32, { p: [x, y + 0.3, z], s: [0.32, 0.28, 0.32], r: [0, a, 0], j: 0.1 }); for (let k = 0; k < 4; k++) B.add(OCT, k % 2 ? 0xd8402e : 0xe85a34, { p: [x + rr(-0.18, 0.18), y + 0.5 + rr(0, 0.06), z + rr(-0.18, 0.18)], s: 0.07, j: 0.05 }); }
    else if (kieu === 'nhai') { B.add(ICO, 0x3e6d35, { p: [x, y + 0.28, z], s: [0.3, 0.26, 0.3], r: [0, a, 0], j: 0.1 }); for (let k = 0; k < 6; k++) B.add(OCT, 0xfbf7ee, { p: [x + rr(-0.22, 0.22), y + 0.36 + rr(0, 0.16), z + rr(-0.22, 0.22)], s: 0.04 }); }
    else { B.add(ICO, 0x4c7a35, { p: [x, y + 0.15, z], s: [0.17, 0.15, 0.17], r: [0, a, 0], j: 0.1 }); for (let k = 0; k < 3; k++) B.add(OCT, k ? 0xf2c230 : 0xf7d95a, { p: [x + rr(-0.1, 0.1), y + 0.33 + rr(0, 0.05), z + rr(-0.1, 0.1)], s: [0.06, 0.03, 0.06], j: 0.05 }); } // cúc hoa
  };
  const TRONG = [];   // chỗ trồng cây hoa / đặt đồ vật bằng mô hình: { k, x, y, z, s, yaw, thua } (thua: bỏ trên máy nhẹ)
  const LUONG = [ // [kiểu dựng bằng mã (bản dự phòng), tên trên biển, loại mô hình, cỡ (cao, m), khoảng cách khóm, so le]
    // 2026-12-10: mười hai luống trước chỉ có khóm dựng bằng mã nay trồng cây có mô hình (bộ sưu tập "hoa và cây" chủ chùa chọn), biển đổi theo cây
    [['cuc', 'Cúc hoa', 'cucvang', 0.72, 0.72], ['tia-to', 'Tử hoa địa đinh', 'hoatim', 0.3, 0.34], ['nha-dam', 'Nha đam', 'nhadam', 0.55, 0.72], ['nhai', 'Bồ công anh', 'bocong', 0.32, 0.7]],
    [['sa', 'Mạch môn', 'machmon', 0.58, 0.46], ['tia-to', 'Cù mạch', 'cumach', 0.45, 0.6], ['don-do', 'Đơn đỏ', 'hoatrang', 0.85, 1.4, true], ['huong-nhu', 'Lão quán thảo', 'laoquan', 0.55, 0.55]],
    [['nhai', 'Nhài', 'nhai', 0.85, 0.85, true], ['kinh-gioi', 'Bách hợp', 'bachhop', 0.8, 0.75], ['don-do', 'Mai khôi', 'hoahong', 0.85, 0.85, true], ['don-do', 'Thạch toán', 'bingan', 0.5, 0.4]],
    [['don-do', 'Dâm bụt', 'dambut', 1.1, 1.4, true], ['tia-to', 'Mẫu đơn', 'maudon', 0.85, 0.85, true], ['kinh-gioi', 'Hoa chuông', 'hoachuong', 0.16, 0.6], ['nhai', 'Bạch cúc', 'cuctrang', 0.6, 0.6]],
  ];
  safe('vườn thuốc nam', () => {
    LT.hang.forEach(([za, zb], h) => LT.cot.forEach((xc, c) => {
      const [kieu, ten, loai, s0, buoc, sole] = LUONG[h][c], x0 = xc - LR, x1 = xc + LR, z0 = Math.min(za, zb), z1 = Math.max(za, zb);
      boxMM(S, x0, 0, z0, x1, 0.26, z0 + 0.18, C.stoneD); boxMM(S, x0, 0, z1 - 0.18, x1, 0.26, z1, C.stoneD); boxMM(S, x0, 0, z0, x0 + 0.18, 0.26, z1, C.stoneD); boxMM(S, x1 - 0.18, 0, z0, x1, 0.26, z1, C.stoneD);
      boxMM(F, x0 + 0.16, 0, z0 + 0.16, x1 - 0.16, 0.2, z1 - 0.16, 0x5a4332, { j: 0.05 });
      const r = U.rng(7710 + h * 17 + c * 5), B = loai && loai !== 'cucvang' ? fb(loai) : S; // luống cúc: khóm mã luôn hiện làm lá nền dưới mô hình
      const nx = Math.max(1, Math.round((x1 - x0 - 0.6) / 0.56)), nz = Math.max(1, Math.round((z1 - z0 - 0.6) / 0.6));
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) khom(B, x0 + 0.3 + ((i + 0.5) / nx) * (x1 - x0 - 0.6) + (r() - 0.5) * 0.14, 0.2, z0 + 0.3 + ((j + 0.5) / nz) * (z1 - z0 - 0.6) + (r() - 0.5) * 0.14, kieu, r);
      if (loai) { // luống trồng bằng mô hình: lưới đều (so le: hai hàng lệch nửa bước)
        const w = x1 - x0 - 0.5, L = z1 - z0 - 0.5, mx = sole ? 2 : Math.max(1, Math.floor(w / buoc) + 1), mz = Math.max(1, Math.floor(L / buoc));
        let n = 0;
        for (let i = 0; i < mx; i++) for (let j = 0; j < mz; j++) {
          const lech = sole && i % 2 ? 0.5 : 0, x = mx > 1 ? x0 + 0.25 + (i / (mx - 1)) * w : xc, z = z0 + 0.25 + ((j + 0.5 + lech) / (mz + (sole ? 0.5 : 0))) * L;
          TRONG.push({ k: loai, x: x + (r() - 0.5) * 0.08, y: 0.2, z: z + (r() - 0.5) * 0.08, s: s0 * (0.88 + 0.24 * r()), yaw: r() * TAU, thua: n++ % 2 === 1 });
        }
      }
      // biển tên ở đầu luống sát lối: hàng 0, 1 ở phía nam (đầu z1), hàng 2, 3 ở phía bắc (đầu z0)
      const nam = h < 2, zp = nam ? z1 - 0.09 : z0 + 0.09, dz = nam ? 1 : -1;
      box(S, xc, 0.4, zp, 0.9, 0.28, 0.1, C.stoneD);
      addSign([ten], 0.84, 0.22, xc, 0.4, zp + dz * 0.055, nam ? 0 : PI, Object.assign({}, BIA, { ppu: 320 }));
      col.box(x0, z0, x1, z1, 'bed');
    }));
    // bia tên vườn sau cổng (mặt quay về đông, phía bắc lối) và hai đèn đá
    const bx = -86.6, bz = GZ - 4.6;
    boxMM(S, bx - 0.5, 0, bz - 0.9, bx + 0.5, 0.3, bz + 0.9, C.stoneD); boxMM(S, bx - 0.22, 0.3, bz - 0.72, bx + 0.22, 2.0, bz + 0.72, C.stone); boxMM(S, bx - 0.32, 2.0, bz - 0.84, bx + 0.32, 2.16, bz + 0.84, C.stoneD);
    addSign(['VƯỜN THUỐC LƯU LY', 'Nam mô Dược Sư', 'Lưu Ly Quang Như Lai'], 1.3, 1.36, bx + 0.225, 1.15, bz, PI / 2, BIA);
    col.box(bx - 0.5, bz - 0.9, bx + 0.5, bz + 0.9, 'stele'); chiem(bx, bz, 1.4);
    denDa(-84.2, GZ - 2.6, 0); denDa(-84.2, GZ + 2.6, 0);
    for (const x of [XE + 1.0, XW - 1.0]) for (const z of [GZ - 6.2, GZ + 6.2]) { const p = DD ? DD.tru(S, LB, x, z) : null; if (p) diemDen.push(p); chiem(x, z, 0.5); } // bốn đèn thấp ở bốn góc vườn thuốc, sát lối chính
  });

  // =====================================================================
  //  NHÀ THUỐC TUỆ TĨNH
  // =====================================================================
  safe('nhà thuốc', () => {
    const Y = NEN.y, x0 = NT.x0, x1 = NT.x1, zb = NT.z0, zf = NT.z1, cxN = (x0 + x1) / 2, ZT = zb + 3.8; // ZT: vách trước gian trong (hiên sâu 2,2 m)
    const GO = 0x6b3a24, GOD = 0x4e2a1a, VUA = 0xd9c9a3;
    boxMM(S, NEN.x0, 0, NEN.z0, NEN.x1, Y - 0.04, NEN.z1, C.stoneD);                                    // nền đá
    boxMM(S, NEN.x0 + 0.05, Y - 0.04, NEN.z0 + 0.05, NEN.x1 - 0.05, Y, NEN.z1 - 0.05, 0x8a6a4a);      // sàn gỗ
    for (let k = 0; k < 2; k++) boxMM(S, BNT.x0, 0, NEN.z1 + (k * BNT.d) / 2, BNT.x1, Y - (k + 1) * 0.15, NEN.z1 + ((k + 1) * BNT.d) / 2, k % 2 ? C.stone : C.stoneL); // hai bậc (ba cổ bậc 0,15 m)
    for (const [a, b] of [[NEN.x0, BNT.x0], [BNT.x1, NEN.x1]]) { boxMM(S, a, Y, NEN.z1 - 0.18, b, Y + 0.5, NEN.z1, GO); col.box(a, NEN.z1 - 0.3, b, NEN.z1 + 0.1, 'rail'); } // lan can gỗ thấp hai bên bậc
    // vách: sau, hai hồi (tới vách trước gian trong), vách trước gian trong có quầy mở ở giữa
    boxMM(S, x0, Y, zb, x1, Y + 2.85, zb + 0.25, VUA); col.box(x0, zb, x1, zb + 0.25, 'wall');
    for (const [a, b] of [[x0, x0 + 0.25], [x1 - 0.25, x1]]) { boxMM(S, a, Y, zb, b, Y + 2.85, ZT, VUA); col.box(a, zb, b, ZT, 'wall'); }
    for (const [a, b] of [[x0 + 0.25, cxN - 2.2], [cxN + 2.2, x1 - 0.25]]) {
      boxMM(S, a, Y, ZT - 0.2, b, Y + 0.95, ZT, VUA); boxMM(S, a, Y + 2.2, ZT - 0.2, b, Y + 2.85, ZT, VUA);       // dưới cửa sổ, trên cửa sổ
      for (let x = a + 0.4; x < b - 0.2; x += 0.45) box(S, x, Y + 1.58, ZT - 0.1, 0.06, 1.25, 0.06, GOD);              // chấn song
      col.box(a, ZT - 0.2, b, ZT, 'wall');
    }
    boxMM(S, cxN - 2.2, Y + 2.2, ZT - 0.2, cxN + 2.2, Y + 2.85, ZT, GO);                                       // xà trên khoảng mở
    boxMM(S, cxN - 1.2, Y, ZT - 1.6, cxN + 1.2, Y + 1.0, ZT - 1.0, GO); boxMM(S, cxN - 1.28, Y + 1.0, ZT - 1.66, cxN + 1.28, Y + 1.06, ZT - 0.94, GOD); // quầy thuốc
    col.box(cxN - 1.25, ZT - 1.65, cxN + 1.25, ZT - 0.95, 'counter');
    // tủ thuốc nhiều ngăn kéo sát vách sau, kệ chum lọ hai bên
    boxMM(S, cxN - 1.9, Y, zb + 0.25, cxN + 1.9, Y + 2.3, zb + 0.75, GOD); col.box(cxN - 1.9, zb + 0.25, cxN + 1.9, zb + 0.82, 'shelf');
    for (let i = 0; i < 9; i++) for (let j = 0; j < 6; j++) { const x = cxN - 1.7 + i * 0.425, y = Y + 0.35 + j * 0.33; box(S, x, y, zb + 0.77, 0.36, 0.26, 0.04, (i + j) % 3 ? 0x7a4a2c : 0x845234); box(S, x, y, zb + 0.8, 0.05, 0.03, 0.03, C.gold); }
    const rj = U.rng(3307);
    for (const s of [-1, 1]) {
      const kx0 = s < 0 ? x0 + 0.35 : cxN + 2.1, kx1 = s < 0 ? cxN - 2.1 : x1 - 0.35;
      for (let k = 0; k < 4; k++) {
        const y = Y + 0.3 + k * 0.62; boxMM(S, kx0, y - 0.04, zb + 0.25, kx1, y, zb + 0.7, GO);
        for (let x = kx0 + 0.2; x < kx1 - 0.15; x += 0.32 + rj() * 0.1) { const h = 0.2 + rj() * 0.18, rr = 0.08 + rj() * 0.05; S.add(CYL8, [0x8a5a3a, 0x3f5f8a, 0x6a7a5a, 0xa58a5a][(rj() * 4) | 0], { p: [x, y + h / 2, zb + 0.47], s: [rr, h, rr] }); }
      }
      col.box(kx0, zb + 0.25, kx1, zb + 0.75, 'shelf');
    }
    // hiên: bốn cột gỗ trước, xà, bảng tên, câu đối dọc trên hai cột giữa
    const COT = [x0 + 0.3, cxN - 1.6, cxN + 1.6, x1 - 0.3], zc = zf - 0.45;
    for (const x of COT) { cyl(S, x, Y + 1.4, zc, 0.12, 0.13, 2.8, 0x5a2418, 10); cyl(S, x, Y + 0.08, zc, 0.2, 0.22, 0.16, C.stoneD, 8); col.circle(x, zc, 0.18, 'col'); }
    boxMM(S, x0 - 0.1, Y + 2.72, zc - 0.12, x1 + 0.1, Y + 2.95, zc + 0.12, 0x5a2418); boxMM(S, x0 - 0.1, Y + 2.72, zb, x0 + 0.15, Y + 2.95, zc, 0x5a2418); boxMM(S, x1 - 0.15, Y + 2.72, zb, x1 + 0.1, Y + 2.95, zc, 0x5a2418);
    const MB = U.batch();
    addRoof(S, cxN, Y + 2.95, (zb + zc) / 2 - 0.05, x1 - x0 + 1.9, zc - zb + 2.0, 1.55, { curl: 0.45, sag: 0.06, seg: 6, color: 0x4b5059, edge: 0x3a3e46, metal: MB });
    for (const g of MB.list) S.addGeo(g);
    const BT = { ppu: 260, bg1: '#5c2a1f', bg2: '#47201a', fg: '#d6b062' };
    addSign(['NHÀ THUỐC TUỆ TĨNH'], 2.7, 0.46, cxN, Y + 2.42, zc + 0.14, 0, BT);                               // bảng treo dưới xà hiên, giữa hai cột giữa
    addSign(['Nam', 'Dược', 'Trị', 'Nam', 'Nhân'], 0.3, 1.55, COT[1], Y + 1.55, zc + 0.14, 0, Object.assign({ vertical: true }, BT, { ppu: 300 }));
    addSign(['Từ', 'Bi', 'Cứu', 'Khổ', 'Đau'], 0.3, 1.55, COT[2], Y + 1.55, zc + 0.14, 0, Object.assign({ vertical: true }, BT, { ppu: 300 }));
    if (DD) { const p1 = DD.treo(S, LB, COT[1] - 0.9, Y + 2.72, zc, 0.5), p2 = DD.treo(S, LB, COT[2] + 0.9, Y + 2.72, zc, 0.5); diemDen.push(p1, p2); }
    G.roofZones.push([x0 + 0.1, x1 - 0.1, zb + 0.1, zf - 0.1]);
    G.cam.blockers.push(new THREE.Box3(new THREE.Vector3(x0 - 0.9, Y + 2.95, zb - 0.9), new THREE.Vector3(x1 + 0.9, Y + 4.6, zc + 1.0)));
    // mô hình: cân thuốc treo dưới xà hiên (đầu móc ở y Y + 2.72), cối giã trên hiên và ngoài sân, bốn chậu bạc hà
    TRONG.push({ k: 'canthuoc', x: cxN + 3.4, y: Y + 2.72 - 0.75, z: zc, s: 0.75, yaw: PI / 2 });
    const C1 = [x0 + 1.0, ZT + 0.6], C2 = [NT.x0 - 1.2, SAN_NT.z0 + 1.6];
    TRONG.push({ k: 'coigia', x: C1[0], y: Y, z: C1[1], s: 0.42, yaw: 0.4 }, { k: 'coigia', x: C2[0], y: 0, z: C2[1], s: 0.55, yaw: 1.3 });
    col.circle(C1[0], C1[1], 0.25, 'mortar'); col.circle(C2[0], C2[1], 0.32, 'mortar');
    for (const [x, z] of [[BNT.x0 - 0.5, NEN.z1 + 0.5], [BNT.x1 + 0.5, NEN.z1 + 0.5], [SAN_NT.x0 + 0.5, SAN_NT.z1 - 0.5], [SAN_NT.x1 - 0.5, SAN_NT.z1 - 0.5]]) { TRONG.push({ k: 'bacha', x, y: 0, z, s: 0.5, yaw: x * 1.7 }); col.circle(x, z, 0.24, 'pot'); }
    for (const t of TRONG.filter((q) => q.k === 'coigia' || q.k === 'bacha')) { // bản dựng bằng mã
      const B = fb(t.k), s = t.s;
      if (t.k === 'coigia') { cyl(B, t.x, t.y + 0.5 * s, t.z, 0.3 * s, 0.24 * s, s, 0x8a8478, 10); cyl(B, t.x, t.y + 0.97 * s, t.z, 0.2 * s, 0.2 * s, 0.06 * s, 0x5a5650, 10); B.add(BOX, 0x7a5a3a, { p: [t.x + 0.05 * s, t.y + 1.25 * s, t.z], s: [0.05 * s, 0.7 * s, 0.05 * s], r: [0, 0, 0.25] }); }
      else { cyl(B, t.x, t.y + 0.15 * s, t.z, 0.3 * s, 0.22 * s, 0.3 * s, 0x9a5a3a, 10); B.add(ICO, 0x5fae52, { p: [t.x, t.y + 0.55 * s, t.z], s: [0.38 * s, 0.32 * s, 0.38 * s], j: 0.1 }); }
    }
    // sân: hai giàn phơi nong nia
    const rp = U.rng(4402);
    for (const gx of [cxN - 4.0, cxN + 4.0]) {
      const gz = (SAN_NT.z0 + SAN_NT.z1) / 2, TRE = 0xb89a62;
      for (const [ox, oz] of [[-1.05, -0.45], [1.05, -0.45], [-1.05, 0.45], [1.05, 0.45]]) box(S, gx + ox, 0.45, gz + oz, 0.06, 0.9, 0.06, TRE);
      for (const oz of [-0.45, 0.45]) box(S, gx, 0.86, gz + oz, 2.2, 0.05, 0.05, TRE);
      for (const ox of [-0.55, 0.55]) {
        S.add(CYL8, 0xc8ac72, { p: [gx + ox, 0.9, gz], s: [0.46, 0.04, 0.46] });
        for (let k = 0; k < 14; k++) { const a = rp() * TAU, d = Math.sqrt(rp()) * 0.38; S.add(BOX, [0x6a5a32, 0x8a7a3a, 0x5e6a30, 0xa0763a][k % 4], { p: [gx + ox + Math.cos(a) * d, 0.935, gz + Math.sin(a) * d], s: [0.09, 0.02, 0.05], r: [0, rp() * TAU, 0] }); }
      }
      col.box(gx - 1.15, gz - 0.55, gx + 1.15, gz + 0.55, 'rack'); chiem(gx, gz, 1.5);
    }
    chiem(cxN, (NT.z0 + NT.z1) / 2, 7.5);
  });

  // =====================================================================
  //  GIÀN TỬ ĐẰNG trên lối chính
  // =====================================================================
  safe('giàn tử đằng', () => {
    const GI = S2.gian, Y = GI.cao, GO = 0x5a3a26, za = GZ - GI.hw, zb = GZ + GI.hw;
    for (let x = GI.x0; x <= GI.x1 + 0.01; x += 4) for (const z of [za, zb]) { box(S, x, Y / 2, z, 0.22, Y, 0.22, GO); box(S, x, 0.08, z, 0.36, 0.16, 0.36, C.stoneD); col.circle(x, z, 0.18, 'post'); }
    for (const z of [za, zb]) boxMM(S, GI.x0 - 0.4, Y - 0.05, z - 0.1, GI.x1 + 0.4, Y + 0.16, z + 0.1, GO);
    for (let x = GI.x0 - 0.2; x <= GI.x1 + 0.2; x += 1.0) boxMM(S, x - 0.05, Y + 0.16, za - 0.45, x + 0.05, Y + 0.28, zb + 0.45, GO);
    const r = U.rng(6603), XL = [0x4f7f36, 0x5b8c3d, 0x467231];
    for (let x = GI.x0 + 0.3; x < GI.x1 - 0.1; x += 0.95) for (const z of [za + 0.6, GZ, zb - 0.6]) S.add(ICO1, XL[(r() * 3) | 0], { p: [x + (r() - 0.5) * 0.5, Y + 0.36 + r() * 0.08, z + (r() - 0.5) * 0.5], s: [0.5 + r() * 0.2, 0.16, 0.48 + r() * 0.2], r: [0, r() * TAU, 0], j: 0.12 });
    // chùm hoa: 16 × 4 chùm treo dưới giàn (đầu chùm ở y Y − 0,05)
    const B = fb('tudang');
    for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) {
      const x = GI.x0 + 0.5 + ((i + 0.5) / 16) * (GI.x1 - GI.x0 - 1.0) + (r() - 0.5) * 0.5, z = za + 0.35 + ((j + 0.5) / 4) * (2 * GI.hw - 0.7) + (r() - 0.5) * 0.3, s = 0.75 + r() * 0.35;
      TRONG.push({ k: 'tudang', x, y: Y - 0.05 - s, z, s, yaw: r() * TAU, thua: (i + j) % 3 === 2 });
      B.add(CONE, r() < 0.5 ? 0x9a7ad8 : 0xb79ae6, { p: [x, Y - 0.05 - s * 0.42, z], s: [0.13 * s, 0.84 * s, 0.13 * s], r: [PI, 0, 0] });
    }
    chiem((GI.x0 + GI.x1) / 2, GZ, 0); // (vùng giàn chặn riêng trong chan())
  });

  // =====================================================================
  //  HỒ THẤT BẢO, SUỐI, AO NHẬT NGUYỆT, CẦU ĐÁ
  // =====================================================================
  const YK = 0.36, YN = 0.17, KE = 0.35;
  const nuocMat = () => (W.water ? W.water.material : new THREE.MeshPhongMaterial({ color: 0x1f5566, shininess: 90 }));
  const vanh = (mk, o0, o1, y0, y1) => { // vành đá giữa hai đường viền mk(lùi o0) và mk(lùi o1)
    const s = mk(new THREE.Shape(), o0); s.holes.push(mk(new THREE.Path(), o1));
    const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 40 }); g.rotateX(-PI / 2); g.translate(0, y0, 0); own.push(g);
    return g;
  };
  const mat_ = (mk, o, y, ten) => { const g = new THREE.ShapeGeometry(mk(new THREE.Shape(), o), 40); g.rotateX(-PI / 2); const m = new THREE.Mesh(g, nuocMat()); m.position.y = y; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); m.name = ten; scene.add(m); return m; };
  const HO = S2.ho, AO = S2.ao, SEN_DAT = [], SUNG_LA = 0.86; // hoa-sung.glb: lá ở độ cao 0,87…0,98, hoa 0,86…0,96 (tệp cao 1): đặt mép dưới lá ngang mặt nước, thân chìm
  safe('hồ thất bảo', () => {
    const mk = (P, o) => { P.absellipse(HO.x, -HO.z, HO.rx - o, HO.rz - o, 0, TAU, false, 0); return P; }; // (x, −z): sau rotateX(−π/2) ra đúng (x, y, z)
    S.add(vanh(mk, 0, KE, 0, YK - 0.05), C.stone, { j: 0.04 }); S.add(vanh(mk, -0.05, KE + 0.05, YK - 0.05, YK), C.stoneL, { j: 0.03 });
    mat_(mk, KE - 0.01, YN, 'ds2:nuoc-ho');
    col.ellipse(HO.x, HO.z, HO.rx, HO.rz, 'pond'); chiem(HO.x, HO.z, 0);
    const r = U.rng(9912), B = fb('hoasung');
    for (let t = 0, n = 0; t < 300 && n < 9; t++) { // chín khóm súng, cách bờ trong, cách nhau 1,9 m, chừa giữa hồ
      const a = r() * TAU, q = 0.25 + r() * 0.5, x = HO.x + Math.cos(a) * q * (HO.rx - 1.4), z = HO.z + Math.sin(a) * q * (HO.rz - 1.4);
      if (SEN_DAT.some((p) => Math.hypot(p[0] - x, p[1] - z) < 1.9)) continue;
      const s = 0.75 + r() * 0.25; SEN_DAT.push([x, z]); n++;
      TRONG.push({ k: 'hoasung', x, y: YN + 0.01 - s * SUNG_LA, z, s, yaw: r() * TAU, thua: n % 3 === 0 });
      for (let k = 0; k < 4; k++) B.add(PAD, [0x3f7a34, 0x4c8a3a, 0x376d30][k % 3], { p: [x + (r() - 0.5) * 1.1 * s, YN + 0.012, z + (r() - 0.5) * 1.1 * s], s: [0.28 * s, 1, 0.28 * s], j: 0.08 });
      B.add(OCT, n % 2 ? 0xfbf3f6 : 0xf3b6c8, { p: [x, YN + 0.08, z], s: [0.12, 0.08, 0.12] });
    }
    glow(HO.x, YN + 0.3, HO.z, 3.2, [0.25, 0.42, 0.85], true);
  });
  safe('ao nhật nguyệt', () => {
    const mk = (P, o) => { P.absarc(AO.x, -AO.z, AO.r - o, 0, TAU, false); return P; };
    S.add(vanh(mk, 0, KE, 0, YK - 0.05), C.stone, { j: 0.04 }); S.add(vanh(mk, -0.05, KE + 0.05, YK - 0.05, YK), C.stoneL, { j: 0.03 });
    mat_(mk, KE - 0.01, YN, 'ds2:nuoc-ao');
    col.circle(AO.x, AO.z, AO.r, 'pond'); chiem(AO.x, AO.z, AO.r + 1.0);
    const r = U.rng(2290);
    for (let k = 0; k < 3; k++) { const a = 0.8 + k * 2.1, x = AO.x + Math.cos(a) * 2.1, z = AO.z + Math.sin(a) * 2.1, s = 0.7 + r() * 0.15; TRONG.push({ k: 'hoasung', x, y: YN + 0.01 - s * SUNG_LA, z, s, yaw: r() * TAU, thua: k === 2 }); fb('hoasung').add(PAD, 0x4c8a3a, { p: [x, YN + 0.012, z], s: [0.3, 1, 0.3] }); }
    // đá Nhật, đá Nguyệt: hai tảng đá đỏ / trắng bạc bên ao
    S.add(ICO1, 0xa8584a, { p: [AO.x - AO.r - 0.9, 0.35, AO.z - 1.2], s: [0.55, 0.45, 0.5], j: 0.06 }); S.add(ICO1, 0xc9ced6, { p: [AO.x - AO.r - 0.7, 0.3, AO.z + 1.3], s: [0.5, 0.38, 0.45], j: 0.06 });
    col.circle(AO.x - AO.r - 0.9, AO.z - 1.2, 0.5, 'rock'); col.circle(AO.x - AO.r - 0.7, AO.z + 1.3, 0.45, 'rock');
  });
  let SU = [];   // tim suối (thế giới), mỗi điểm cách nhau ≈ 0,8 m
  safe('suối', () => {
    const P = S2.suoi, cr = (a, b, c, d, t) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (-a + 3 * b - 3 * c + d) * t * t * t), pts = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)], n = Math.max(2, Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / 0.8));
      for (let k = 0; k < n; k++) { const t = k / n; pts.push([cr(a[0], b[0], c[0], d[0], t), cr(a[1], b[1], c[1], d[1], t)]); }
    }
    pts.push(P[P.length - 1].slice());
    SU = pts.filter(([x, z]) => Math.hypot((x - HO.x) / (HO.rx + 0.15), (z - HO.z) / (HO.rz + 0.15)) >= 1 && Math.hypot(x - AO.x, z - AO.z) >= AO.r + 0.15);
    V.suoi = SU;
    const WH = 0.85, KB = 0.3, pos = [], uv = [], idx = [];
    SU.forEach(([x, z], i) => {
      const p = SU[Math.max(0, i - 1)], q = SU[Math.min(SU.length - 1, i + 1)], dx = q[0] - p[0], dz = q[1] - p[1], l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l;
      pos.push(x + nx * WH, 0.14, z + nz * WH, x - nx * WH, 0.14, z - nz * WH); uv.push(x + nx * WH, -(z + nz * WH), x - nx * WH, -(z - nz * WH));
      if (i) { const b = 2 * i; idx.push(b - 2, b, b - 1, b - 1, b, b + 1); }   // mặt quay lên
      if (i) { // bờ đá hai bên: mỗi đoạn một khối dọc theo đoạn
        const [x0, z0] = SU[i - 1], sx = x - x0, sz = z - z0, L = Math.hypot(sx, sz), yaw = Math.atan2(-sz, sx), mx = (x + x0) / 2, mz = (z + z0) / 2, ux = -sz / L, uz = sx / L;
        for (const s of [-1, 1]) box(S, mx + ux * s * (WH + KB / 2), 0.15, mz + uz * s * (WH + KB / 2), L + 0.14, 0.3, KB, i % 3 ? C.stone : C.stoneD, { r: [0, yaw, 0] });
      }
    });
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, nuocMat()); m.name = 'ds2:nuoc-suoi'; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); scene.add(m);
    let last = null; // vật cản: vòng tròn mỗi ≈ 1 m, chừa chỗ cầu
    for (const [x, z] of SU) { if (last && Math.hypot(x - last[0], z - last[1]) < 0.95) continue; last = [x, z]; if (Math.abs(z - GZ) < CHW + 1.25 && Math.abs(x - CAU.x) < 2.5) continue; col.circle(x, z, WH + KB, 'stream'); }
  });
  safe('cầu đá', () => {
    const n = 11, dx = CAU.dai / n, MAU = 0xb3aa98;
    for (let j = 0; j < n; j++) {
      const xa = CX0 + j * dx, xb = xa + dx, ya = CAU.cao * Math.sin((PI * j) / n), yb = CAU.cao * Math.sin((PI * (j + 1)) / n), g = Math.atan2(yb - ya, dx), xm = (xa + xb) / 2, ym = (ya + yb) / 2;
      box(S, xm, ym - 0.15, GZ, dx / Math.cos(g) + 0.04, 0.3, CAU.rong, j % 2 ? MAU : C.stoneL, { r: [0, 0, g] });
      for (const s of [-1, 1]) { box(S, xm, ym + 0.27, GZ + s * (CHW - 0.15), dx / Math.cos(g) + 0.04, 0.55, 0.3, C.stone, { r: [0, 0, g] }); box(S, xm, ym + 0.58, GZ + s * (CHW - 0.15), dx / Math.cos(g) + 0.06, 0.08, 0.38, C.stoneL, { r: [0, 0, g] }); }
    }
    for (const [x0, x1] of [[CX0 - 0.2, CX0 + 1.7], [CX1 - 1.7, CX1 + 0.2]]) boxMM(S, x0, -0.1, GZ - CHW - 0.1, x1, 0.08, GZ + CHW + 0.1, C.stoneD); // mố cầu
    for (const s of [-1, 1]) col.box(CX0 - 0.3, GZ + s * (CHW - 0.32), CX1 + 0.3, GZ + s * (CHW + 0.05), 'rail');
    for (const x of [CX0 - 0.1, CX1 + 0.1]) for (const s of [-1, 1]) { // bốn trụ đầu cầu có đèn nhỏ
      const z = GZ + s * (CHW - 0.15); box(S, x, 0.45, z, 0.42, 0.9, 0.42, C.stoneD); box(S, x, 0.95, z, 0.5, 0.1, 0.5, C.stone);
      box(LB, x, 1.13, z, 0.22, 0.26, 0.22, 0xffe2a0); box(S, x, 1.31, z, 0.36, 0.08, 0.36, C.stoneD);
      glow(x, 1.13, z, 0.8, [1, 0.78, 0.42], true); diemDen.push([x, 1.13, z]);
    }
    chiem(CAU.x, GZ, 0);
  });

  // =====================================================================
  //  NÚI LƯU LY: sân chân núi, cổng đá, bậc đá, sân đỉnh, đài sen, tượng (bản dựng bằng mã), lư hương
  // =====================================================================
  safe('sân chân núi', () => {
    denDa(SAN_CHAN.x0 + 0.9, SAN_CHAN.z0 - 0.9, 0); denDa(SAN_CHAN.x0 + 0.9, SAN_CHAN.z1 + 0.9, 0);
    ghe(SAN_CHAN.x1 - 2.0, SAN_CHAN.z0 - 1.3, false); ghe(SAN_CHAN.x1 - 2.0, SAN_CHAN.z1 + 1.3, false);
  });
  const DOT = [{ xa: B2.chan, xb: B2.nghi[1], y0: 0, y1: Y1 }, { xa: B2.nghi[0], xb: B2.tren, y0: Y1, y1: H }], CAP = 32;
  safe('bậc đá', () => {
    DOT.forEach((d, k) => {
      const td = (d.xa - d.xb) / CAP, rh = (d.y1 - d.y0) / CAP;
      for (let i = 0; i < CAP - 1; i++) { const top = d.y0 + (i + 1) * rh, xa = d.xa - (i + 0.5) * td, xb = d.xa - (i + 1.5) * td; boxMM(S, CX + xb - 0.01, top - 0.9, CZ - HW, CX + xa, top, CZ + HW, i % 2 ? C.stone : C.stoneL); }
      const xEnd = k === 0 ? DOT[1].xa - 0.5 * ((DOT[1].xa - DOT[1].xb) / CAP) : B2.tren - 0.7;      // mặt bậc cuối nối vào chiếu nghỉ / sân đỉnh
      boxMM(S, CX + xEnd, d.y1 - 0.9, CZ - HW, CX + d.xa - (CAP - 0.5) * td, d.y1, CZ + HW, C.stoneL);
      for (let g = 0; g < CAP / 4; g++) for (const s of [-1, 1]) { // tường bậc từng khúc bốn cấp
        const xa = d.xa - g * 4 * td + (g ? 0 : 0.3), xb = d.xa - (g + 1) * 4 * td - 0.02, top = d.y0 + (g + 1) * 4 * rh + 0.6, bot = Math.max(-0.3, d.y0 + g * 4 * rh - 1.4), z0 = s < 0 ? -HW - 0.42 : HW, z1 = s < 0 ? -HW : HW + 0.42;
        boxMM(S, CX + xb, bot, CZ + z0, CX + xa, top, CZ + z1, C.stoneD); boxMM(S, CX + xb - 0.02, top, CZ + z0 - 0.05, CX + xa + 0.02, top + 0.1, CZ + z1 + 0.05, C.stone);
      }
    });
    for (const s of [-1, 1]) { // tường chiếu nghỉ
      const z0 = s < 0 ? -HW - 0.42 : HW, z1 = s < 0 ? -HW : HW + 0.42;
      boxMM(S, CX + B2.nghi[0] - 0.4, Y1 - 1.4, CZ + z0, CX + B2.nghi[1] + 0.1, Y1 + 0.6, CZ + z1, C.stoneD); boxMM(S, CX + B2.nghi[0] - 0.42, Y1 + 0.6, CZ + z0 - 0.05, CX + B2.nghi[1] + 0.12, Y1 + 0.7, CZ + z1 + 0.05, C.stone);
      col.box(CX + B2.tren - 0.4, CZ + (s < 0 ? -HW - 0.55 : HW), CX + B2.chan + 0.25, CZ + (s < 0 ? -HW : HW + 0.55), 'rail');   // hai dải tường bậc
    }
    // cổng đá ở chân bậc: hai trụ, xà, biển "NÚI LƯU LY" quay về đông (về lối chính), mặt sau "NAM MÔ DƯỢC SƯ LƯU LY QUANG NHƯ LAI"
    const GX = CX + B2.chan + 0.35, tz = HW + 0.55;
    for (const s of [-1, 1]) {
      boxMM(S, GX - 0.34, -0.2, CZ + s * tz - 0.34, GX + 0.34, 0.36, CZ + s * tz + 0.34, C.stone); boxMM(S, GX - 0.27, 0.36, CZ + s * tz - 0.27, GX + 0.27, 3.4, CZ + s * tz + 0.27, C.stoneD);
      col.box(GX - 0.36, CZ + s * tz - 0.36, GX + 0.36, CZ + s * tz + 0.36, 'gate');
      boxMM(S, GX - 0.2, 4.24, CZ + s * tz - 0.2, GX + 0.2, 4.42, CZ + s * tz + 0.2, C.stoneD);
      box(LB, GX, 4.6, CZ + s * tz, 0.3, 0.32, 0.3, 0xe9d7a4); box(S, GX, 4.82, CZ + s * tz, 0.46, 0.1, 0.46, C.stoneD);
      glow(GX, 4.6, CZ + s * tz, 1.0, [1, 0.78, 0.42], true); diemDen.push([GX, 4.6, CZ + s * tz]);
    }
    boxMM(S, GX - 0.3, 3.4, CZ - tz - 0.6, GX + 0.3, 4.1, CZ + tz + 0.6, C.stone); boxMM(S, GX - 0.42, 4.1, CZ - tz - 0.8, GX + 0.42, 4.24, CZ + tz + 0.8, C.stoneD);
    addSign(['NÚI LƯU LY'], 3.2, 0.56, GX + 0.31, 3.75, CZ, PI / 2, { ppu: 240 });
    addSign(['NAM MÔ DƯỢC SƯ LƯU LY QUANG NHƯ LAI'], 3.9, 0.5, GX - 0.31, 3.75, CZ, -PI / 2, { ppu: 240 });
  });
  safe('sân đỉnh', () => { // 2026-12-09 (lần hai): sân đỉnh bán kính 14,6 m cho điện Dược Sư (lầu bát giác phóng 1,25: đĩa nền bán kính 12,04, nền ở độ cao H); tượng lộ thiên dời xuống vườn Dược Sư
    const Y = H + 0.03, g = new THREE.CircleGeometry(SAN, 80); g.rotateX(-PI / 2);
    const p = g.attributes.position, uv = g.attributes.uv;
    for (let i = 0; i < p.count; i++) uv.setXY(i, (p.getX(i) + CX) / 2.4, -(p.getZ(i) + CZ) / 2.4);
    const m = new THREE.Mesh(g, matLat); m.position.set(CX, Y, CZ); m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); m.name = 'ds2:san-dinh'; scene.add(m);
    // bờ đá và lan can tròn 40 đoạn, hở ở đầu bậc (phía đông): các đoạn có giữa đoạn trong ±MO (miệng hở 6,8 m, bậc rộng 4 m)
    const NS = 40, da = TAU / NS, R = SAN, MO = Math.asin((HW + 1.0) / R) + da / 2, mo = (k) => { const am = (((k % NS) + NS) % NS + 1) * da; return Math.abs(Math.atan2(Math.sin(am), Math.cos(am))) < MO; };
    for (let k = 0; k < NS; k++) {
      if (mo(k)) continue;
      const a0 = da / 2 + k * da, a1 = a0 + da, am = (a0 + a1) / 2;
      const L = 2 * R * Math.sin(da / 2), rr = R * Math.cos(da / 2), x = CX + Math.cos(am) * rr, z = CZ + Math.sin(am) * rr, yaw = PI / 2 - am;
      box(S, CX + Math.cos(am) * (rr + 0.25), H - 0.85, CZ + Math.sin(am) * (rr + 0.25), L + 0.2, 2.0, 0.5, C.stoneD, { r: [0, yaw, 0] });
      box(S, x, H + 0.5, z, L, 0.56, 0.12, C.stone, { r: [0, yaw, 0] }); box(S, x, H + 0.95, z, L + 0.1, 0.12, 0.2, C.stoneL, { r: [0, yaw, 0] });
      for (const a of mo(k + 1) ? [a0, a1] : [a0]) { const px = CX + Math.cos(a) * R, pz = CZ + Math.sin(a) * R; box(S, px, H + 0.6, pz, 0.3, 1.0, 0.3, C.stoneD); box(S, px, H + 1.14, pz, 0.38, 0.1, 0.38, C.stone); col.circle(px, pz, 0.34, 'rail'); }
      col.circle(x, z, 0.34, 'rail');
    }
    // bốn đèn đá sát lan can: hai bên đầu bậc và hai góc sau điện; hai cây sứ (hoa đại) sau điện. Vòng nút dẫn đường quanh lầu là của chính lầu (17-dia-tang-dien.js)
    for (const a of [PI / 8, -PI / 8, PI - PI / 8, PI + PI / 8]) denDa(CX + Math.cos(a) * 13.9, CZ + Math.sin(a) * 13.9, H);
    for (const s of [-1, 1]) { const a = PI + s * 0.56, x = CX + Math.cos(a) * 13.0, z = CZ + Math.sin(a) * 13.0; TRONG.push({ k: 'hoadai', x, y: H, z, s: 3.9, yaw: s * 1.1 }); col.circle(x, z, 0.3, 'tree'); }
    // hai đèn đá ở chiếu nghỉ, ngoài tường bậc, đứng trên sống đất
    for (const s of [-1, 1]) { const x = CX + (B2.nghi[0] + B2.nghi[1]) / 2, z = CZ + s * (HW + 0.95); denDa(x, z, nuiY(x - CX, z - CZ) - 0.06, false); }
  });

  // ---------- lưới núi (1 m), vật cản sườn, cây trên sườn ----------
  safe('núi', () => {
    const LX0 = Math.floor(-RX - 1), LX1 = Math.ceil(B2.chan + 2), LZ0 = Math.floor(-RZ - 1), LZ1 = Math.ceil(RZ + 1), nx = LX1 - LX0 + 1, nz = LZ1 - LZ0 + 1; // biên nguyên mét: lưới 1 m (rx 29,6 không nguyên)
    const hM = (lx, lz) => {
      if (lx * lx + lz * lz <= (SAN + 0.6) * (SAN + 0.6)) return H - 0.08;                       // dưới mặt lát và bờ đá sân đỉnh
      const y = Math.max(doi(lx, lz), song(lx, lz));
      if (Math.abs(lz) <= HW + 0.45 && lx >= B2.tren - 0.6 && lx <= B2.chan + 0.6) return Math.min(y, doc(lx) - 0.3); // dưới bậc
      return y > 0.02 ? y : -0.05;
    };
    const HH = new Float32Array(nx * nz);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) HH[j * nx + i] = hM(LX0 + i, LZ0 + j);
    const hh = (i, j) => HH[U.clamp(j, 0, nz - 1) * nx + U.clamp(i, 0, nx - 1)];
    const lin = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
    const co = lin(0x5f7c38), da = lin(0x8d887b), dat = lin(0x6f6a45), pos = new Float32Array(nx * nz * 3), mau = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2), idx = [];
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = j * nx + i, d = Math.hypot(hh(i + 1, j) - hh(i - 1, j), hh(i, j + 1) - hh(i, j - 1)) / 2, v = 1.06 + 0.16 * (0.5 + 0.5 * Math.sin(i * 1.9 + j * 2.7)) * (0.5 + 0.5 * Math.cos(i * 0.7 - j * 1.3));
      pos[3 * k] = CX + LX0 + i; pos[3 * k + 1] = HH[k]; pos[3 * k + 2] = CZ + LZ0 + j; uv[2 * k] = (LX0 + i) / 3; uv[2 * k + 1] = (LZ0 + j) / 3;
      for (let q = 0; q < 3; q++) { let c = co[q] + (dat[q] - co[q]) * sm(0.7, 1.15, d); c += (da[q] - c) * sm(1.15, 1.6, d); mau[3 * k + q] = c * v; }
    }
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; if (HH[a] < 0 && HH[b] < 0 && HH[c] < 0 && HH[d] < 0) continue; idx.push(a, c, b, b, c, d); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(mau, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); geo.setIndex(idx); geo.computeVertexNormals();
    const texCo = U.canvasTex(128, 128, (g, w, h) => { // lấm tấm cỏ (nhân với màu đỉnh)
      g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, w, h); const r = U.rng(881);
      for (let k = 0; k < 900; k++) { const v = 150 + ((r() * 105) | 0); g.fillStyle = `rgba(${v},${Math.min(255, v + 18)},${v - 20},0.55)`; g.fillRect(r() * w, r() * h, 1 + r() * 2, 2 + r() * 3); }
    });
    texCo.wrapS = texCo.wrapT = THREE.RepeatWrapping;
    const matNui = new THREE.MeshLambertMaterial({ vertexColors: true, map: texCo }); matNui.name = 'ds2:nui';
    const m = new THREE.Mesh(geo, matNui); m.name = 'ds2:nui'; m.castShadow = true; m.receiveShadow = true; m.matrixAutoUpdate = false; m.updateMatrix(); scene.add(m);
    V.matNui = matNui;
    // vật cản sườn: hàng 2 m theo z (hàng giữa ±2,5 m), ô 1 m theo x; ô cao hơn 0,3 m mà không phải sân đỉnh / lối bậc
    const di = (lx, lz) => lx * lx + lz * lz < (SAN - 0.2) * (SAN - 0.2) || (Math.abs(lz) < HW + 0.5 && lx > B2.tren - 0.7 && lx < B2.chan + 1);
    const hang = [[-2.5, 2.5]]; for (let z = 2.5; z < RZ + 1; z += 2) hang.push([z, z + 2], [-z - 2, -z]);
    let n = 0;
    for (const [z0, z1] of hang) {
      let run = null;
      const xong = () => { if (run) { col.box(CX + run[0], CZ + z0, CX + run[1], CZ + z1, 'nui'); n++; run = null; } };
      for (let lx = -RX - 1; lx <= B2.chan + 1; lx++) {
        let can = false;
        for (const fz of [0.05, 0.5, 0.95]) { const lz = z0 + (z1 - z0) * fz; for (const fx of [0.1, 0.9]) { const x = lx + fx; if (!di(x, lz) && nuiY(x, lz) > 0.3) { can = true; break; } } if (can) break; }
        if (can) { if (run) run[1] = lx + 1; else run = [lx, lx + 1]; } else xong();
      }
      xong();
    }
    V.vatCanNui = n;
    // cây trên sườn: thông và sồi (sổ G.cayDat), né lối bậc, sống đất và sân đỉnh
    const r = U.rng(5150), ICOt = ICO1, XL = [0x4f7f36, 0x5b8c3d, 0x467231];
    let nc = 0;
    for (let t = 0; t < 600 && nc < 30; t++) {
      const a = r() * TAU, q = 0.58 + r() * 0.36, lx = Math.cos(a) * q * RX, lz = Math.sin(a) * q * RZ;
      if (lx > 3 && Math.abs(lz) < 8.5) continue;                                            // lối bậc, sống đất, tầm nhìn tượng
      if (lx * lx + lz * lz < (SAN + 2.5) * (SAN + 2.5)) continue;                               // sân đỉnh (điện Dược Sư) và bờ đá
      const x = CX + lx, z = CZ + lz;
      if (ROT.some((p) => Math.hypot(p[0] - x, p[1] - z) < 4.2)) continue;
      const y0 = nuiY(lx, lz); if (!(y0 > 0.5)) continue;
      const s = 0.9 + r() * 0.55, y = y0 - 0.25, k = nc % 3 === 2 ? 'tkc' : 'tung';
      (G.cayDat || (G.cayDat = [])).push({ k, x, y: y - 0.05, z, s, seed: 3790 + nc });
      cyl(TR, x, y + 1.3 * s, z, 0.16 * s, 0.24 * s, 2.6 * s, 0x6b4a2e, 6);
      TR.add(k === 'tung' ? CONE : ICOt, XL[nc % 3], k === 'tung' ? { p: [x, y + 3.6 * s, z], s: [1.6 * s, 3.2 * s, 1.6 * s] } : { p: [x, y + 3.5 * s, z], s: [1.9 * s, 1.5 * s, 1.9 * s] });
      chiem(x, z, 2.2); nc++;
    }
  });

  // =====================================================================
  //  CÂY HOA: chỗ trồng (mô hình) + bản dựng bằng mã
  // =====================================================================
  const chan = (x, z, r) => { // true: không trồng được ở đây
    if (x < K.x0 + 1.2 + r || x > K.x1 - 1.2 - r || z < K.z0 + 1.2 + r || z > K.z1 - 1.2 - r) return true;
    if (Math.abs(z - GZ) < S2.loi.hw + 0.7 + r && x > SAN_CHAN.x0 - 1) return true;                      // lối chính
    if (x > SAN_CHAN.x0 - 1 - r && x < SAN_CHAN.x1 + 0.5 + r && z > SAN_CHAN.z0 - 1.5 - r && z < SAN_CHAN.z1 + 1.5 + r) return true;
    const lx = x - CX, lz = z - CZ;
    if (Math.hypot(lx / (RX + 1.5 + r), lz / (RZ + 1.5 + r)) < 1) return true;                       // núi (cây núi trồng riêng)
    if (x > XW - 1.4 - r && x < XE + 1.4 + r && z > ZN[0] - 0.8 - r && z < -65.8 + r) return true;    // vườn thuốc
    if (x > SAN_NT.x0 - 0.8 - r && x < SAN_NT.x1 + 0.8 + r && z > NEN.z0 - 0.8 - r && z < SAN_NT.z1 + 0.6 + r) return true; // nhà thuốc + sân
    if (Math.hypot((x - HO.x) / (HO.rx + 1.3 + r), (z - HO.z) / (HO.rz + 1.3 + r)) < 1) return true;
    if (Math.hypot(x - AO.x, z - AO.z) < AO.r + 1.3 + r) return true;
    const GI = S2.gian; if (x > GI.x0 - 1.4 - r && x < GI.x1 + 1.4 + r && Math.abs(z - GZ) < GI.hw + 1.0 + r) return true;
    if (x > S2.gx - 7 - r && Math.abs(z - GZ) < 7 + r) return true;                                    // sau cổng
    for (const p of SU) if (Math.abs(p[0] - x) < 2.2 + r && Math.abs(p[1] - z) < 2.2 + r && Math.hypot(p[0] - x, p[1] - z) < 1.75 + r) return true;
    for (const p of ROT) if (Math.hypot(p[0] - x, p[1] - z) < p[2] + r) return true;
    return false;
  };
  const DP = { // bản dựng bằng mã từng loại (cỡ s = chiều cao mét)
    hoadai: (B, x, y, z, s, r) => {
      cyl(B, x, y + 0.22 * s, z, 0.05 * s, 0.07 * s, 0.44 * s, 0x8a7a68, 6);
      for (let k = 0; k < 4; k++) {
        const a = k * 1.57 + r() * 0.8, ox = Math.cos(a) * 0.3 * s, oz = Math.sin(a) * 0.3 * s;
        B.add(BOX, 0x8a7a68, { p: [x + ox * 0.5, y + 0.55 * s, z + oz * 0.5], s: [0.04 * s, 0.32 * s, 0.04 * s], r: [Math.sin(a) * 0.6, 0, -Math.cos(a) * 0.6] });
        B.add(ICO1, [0x4f7f36, 0x5b8c3d][k % 2], { p: [x + ox, y + 0.78 * s, z + oz], s: [0.3 * s, 0.15 * s, 0.3 * s], j: 0.1 });
        for (let q = 0; q < 4; q++) B.add(OCT, q % 2 ? 0xfdf6e3 : 0xf7e08a, { p: [x + ox + (r() - 0.5) * 0.4 * s, y + 0.9 * s, z + oz + (r() - 0.5) * 0.4 * s], s: 0.045 * s });
      }
    },
    chuoi: (B, x, y, z, s, r) => {
      cyl(B, x, y + 0.3 * s, z, 0.07 * s, 0.1 * s, 0.6 * s, 0x7c8a4a, 7);
      for (let k = 0; k < 7; k++) { const a = (k / 7) * TAU + r() * 0.4; B.add(BOX, k % 2 ? 0x5f9a3a : 0x6fa844, { p: [x + Math.cos(a) * 0.24 * s, y + 0.62 * s, z - Math.sin(a) * 0.24 * s], s: [0.5 * s, 0.015 * s, 0.14 * s], r: [0, a, -0.45], order: 'YXZ', j: 0.08 }); }
    },
    dambut: (B, x, y, z, s, r) => { B.add(ICO1, 0x3f6f32, { p: [x, y + 0.55 * s, z], s: [0.4 * s, 0.45 * s, 0.4 * s], j: 0.1 }); for (let k = 0; k < 9; k++) { const a = r() * TAU; B.add(OCT, k % 3 ? 0xd8323a : 0xe85a6a, { p: [x + Math.cos(a) * 0.36 * s, y + (0.4 + r() * 0.5) * s, z + Math.sin(a) * 0.36 * s], s: 0.06 * s }); } },
    hoatrang: (B, x, y, z, s, r) => { B.add(ICO1, 0x3f6a33, { p: [x, y + 0.42 * s, z], s: [0.55 * s, 0.4 * s, 0.55 * s], j: 0.1 }); for (let k = 0; k < 7; k++) { const a = r() * TAU, d = r() * 0.45 * s; B.add(ICO, k % 2 ? 0xe0522e : 0xd8402e, { p: [x + Math.cos(a) * d, y + 0.78 * s, z + Math.sin(a) * d], s: [0.1 * s, 0.06 * s, 0.1 * s] }); } },
    camtucau: (B, x, y, z, s, r) => { B.add(ICO1, 0x4a7a3c, { p: [x, y + 0.42 * s, z], s: [0.62 * s, 0.42 * s, 0.62 * s], j: 0.1 }); for (let k = 0; k < 7; k++) { const a = r() * TAU, d = r() * 0.5 * s; B.add(ICO1, k % 2 ? 0x7b8fd8 : 0x9a7fd0, { p: [x + Math.cos(a) * d, y + (0.7 + r() * 0.15) * s, z + Math.sin(a) * d], s: 0.14 * s }); } },
    lupin: (B, x, y, z, s, r) => { B.add(ICO, 0x557f3c, { p: [x, y + 0.14 * s, z], s: [0.2 * s, 0.14 * s, 0.2 * s] }); B.add(CONE, [0x7a62c8, 0xd46aa8, 0x5a78d0, 0xe8e0f0][(r() * 4) | 0], { p: [x, y + 0.6 * s, z], s: [0.06 * s, 0.5 * s, 0.06 * s] }); },
    maudon: (B, x, y, z, s, r) => { B.add(ICO1, 0x4c7a3a, { p: [x, y + 0.35 * s, z], s: [0.3 * s, 0.32 * s, 0.3 * s], j: 0.1 }); for (let k = 0; k < 3; k++) { const a = r() * TAU; B.add(ICO1, k % 2 ? 0xf0a0c0 : 0xe86a90, { p: [x + Math.cos(a) * 0.18 * s, y + 0.68 * s, z + Math.sin(a) * 0.18 * s], s: 0.12 * s }); } },
    cucvang: (B, x, y, z, s, r) => { B.add(ICO, 0x4c7a35, { p: [x, y + 0.3 * s, z], s: [0.28 * s, 0.3 * s, 0.28 * s], j: 0.1 }); for (let k = 0; k < 4; k++) B.add(OCT, 0xf2c230, { p: [x + (r() - 0.5) * 0.3 * s, y + 0.66 * s, z + (r() - 0.5) * 0.3 * s], s: 0.07 * s }); },
  };
  const trong = (k, x, z, s, o = {}) => {
    const r = U.rng(((x * 73.1) | 0) ^ ((z * 37.7) | 0)), y = o.y || 0;
    if (o.bui) { // bụi nhiều cành (cẩm tú cầu): mỗi cành một khóm mô hình
      for (let q = 0; q < o.bui; q++) { const a = (q / o.bui) * TAU + r(), d = q ? 0.22 + r() * 0.2 : 0; TRONG.push({ k, x: x + Math.cos(a) * d, y, z: z + Math.sin(a) * d, s: s * (0.85 + r() * 0.3), yaw: r() * TAU, thua: q % 2 === 1 }); }
    } else TRONG.push({ k, x, y, z, s, yaw: r() * TAU, thua: !!o.thua });
    if (DP[k]) DP[k](fb(k), x, y, z, o.bui ? s * 1.15 : s, r);
    if (o.can) col.circle(x, z, o.can, o.tag || 'bush');
    chiem(x, z, o.r || 0.5);
  };
  // ---------- đèn, ghế quanh khu (trước cây hoa: cây chừa chỗ) ----------
  safe('đèn, ghế', () => {
    denDa(HO.x - 7.5, HO.z + HO.rz + 1.2, 0); denDa(HO.x + 7.5, HO.z + HO.rz + 1.2, 0);
    denDa(AO.x + AO.r + 1.0, AO.z - 2.6, 0);
    denDa(S2.gian.x0 - 1.0, GZ - S2.gian.hw - 2.4, 0); denDa(S2.gian.x1 + 1.0, GZ + S2.gian.hw + 2.4, 0);
    ghe(HO.x - 4.2, HO.z + HO.rz + 1.6, false); ghe(HO.x + 4.6, HO.z + HO.rz + 1.6, false);
    ghe(AO.x + AO.r + 1.6, AO.z + 1.2, true);
    for (const [x, z, d] of [[-146, -66, true], [-170, -50, false], [-104, -52, false], [-160, -127, false]]) if (!chan(x, z, 1.0)) ghe(x, z, d);
  });
  safe('cây hoa', () => {
    const r = U.rng(24680), rr = (a, b) => a + (b - a) * r();
    const rai = (k, n, vung, s0, s1, rad, o = {}) => { // rải n khóm trong vùng [x0, x1, z0, z1]
      for (let t = 0, c = 0; t < n * 60 && c < n; t++) {
        const x = rr(vung[0], vung[1]), z = rr(vung[2], vung[3]);
        if (chan(x, z, rad)) continue;
        trong(k, x, z, rr(s0, s1), Object.assign({ r: rad, thua: c % 3 === 2 }, o)); c++;
      }
    };
    const cum = (k, n, m, vung, s0, s1, rad) => { // n đám, mỗi đám m khóm quanh một tâm
      for (let t = 0, c = 0; t < n * 60 && c < n; t++) {
        const x = rr(vung[0], vung[1]), z = rr(vung[2], vung[3]);
        if (chan(x, z, 1.8)) continue;
        c++;
        for (let q = 0, d = 0; q < m * 8 && d < m; q++) { const a = r() * TAU, l = 0.3 + r() * 1.5, px = x + Math.cos(a) * l, pz = z + Math.sin(a) * l; if (chan(px, pz, rad)) continue; trong(k, px, pz, rr(s0, s1), { r: rad, thua: d % 2 === 1 }); d++; }
      }
    };
    // cây lớn trước: sứ cùi (hoa đại), chuối, dâm bụt
    rai('hoadai', 5, [-150, -118, -84, -48], 3.8, 4.8, 2.4, { can: 0.3, tag: 'tree' });
    rai('hoadai', 4, [-211, -150, -62, -47], 3.8, 4.8, 2.4, { can: 0.3, tag: 'tree' });
    rai('hoadai', 3, [-113, -84, -64, -47], 3.8, 4.6, 2.4, { can: 0.3, tag: 'tree' });
    rai('hoadai', 2, [-211, -150, -134, -119], 3.8, 4.6, 2.4, { can: 0.3, tag: 'tree' });
    rai('chuoi', 5, [-97, -83, -133.5, -116], 2.8, 3.6, 1.4, { can: 0.25, tag: 'tree' });
    rai('chuoi', 2, [-117, -111.5, -133.5, -116], 2.8, 3.4, 1.4, { can: 0.25, tag: 'tree' });
    rai('chuoi', 2, [-211, -190, -134, -121], 2.8, 3.4, 1.4, { can: 0.25, tag: 'tree' });
    rai('chuoi', 2, [-90, -82, -62, -46.5], 2.8, 3.4, 1.4, { can: 0.25, tag: 'tree' });
    rai('dambut', 5, [-150, -117, -134, -128], 1.6, 2.2, 1.0, { can: 0.35 });
    rai('dambut', 2, [-124, -114, -62, -46.5], 1.6, 2.1, 1.0, { can: 0.35 });
    rai('dambut', 3, [-150, -118, -48.5, -46.5], 1.6, 2.1, 1.0, { can: 0.35 });
    for (const [x, z] of [[-88.2, GZ - 6.5], [-88.2, GZ + 6.5], [-82.6, GZ - 7.0], [-82.6, GZ + 7.0]]) trong('dambut', x, z, 1.9, { r: 1.0, can: 0.35 });
    // đơn đỏ quanh sân chân núi, hai đầu giàn
    for (const [x, z] of [[SAN_CHAN.x0 - 1.0, GZ - 5.6], [SAN_CHAN.x0 - 1.0, GZ + 5.6], [SAN_CHAN.x0 + 2.8, GZ - 6.2], [SAN_CHAN.x0 + 2.8, GZ + 6.2],
      [S2.gian.x0 - 1.2, GZ - S2.gian.hw - 1.0], [S2.gian.x0 - 1.2, GZ + S2.gian.hw + 1.0], [S2.gian.x1 + 1.2, GZ - S2.gian.hw - 1.0], [S2.gian.x1 + 1.2, GZ + S2.gian.hw + 1.0]]) trong('hoatrang', x, z, 1.05, { r: 0.8, can: 0.3 });
    rai('hoatrang', 6, [-150, -118, -84, -48], 0.9, 1.2, 0.8, { can: 0.3 });
    // cẩm tú cầu quanh Hồ Thất Bảo (chừa chỗ suối ra) và ao
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * TAU + 0.15, x = HO.x + Math.cos(a) * (HO.rx + 2.5), z = HO.z + Math.sin(a) * (HO.rz + 2.5);
      if (chan(x, z, 0.9)) continue; trong('camtucau', x, z, 1.0, { bui: 5, r: 1.0, can: 0.45 });
    }
    for (let k = 0; k < 6; k++) { const a = -0.9 + k * 0.85, x = AO.x + Math.cos(a) * (AO.r + 2.5), z = AO.z + Math.sin(a) * (AO.r + 2.5); if (chan(x, z, 0.9)) continue; trong('camtucau', x, z, 0.95, { bui: 5, r: 1.0, can: 0.45 }); }
    // đồi hoa: lupin, mẫu đơn, cúc vàng thành đám
    cum('lupin', 6, 4, [-150, -118, -84, -48], 0.9, 1.25, 0.45);
    cum('lupin', 2, 4, [-211, -152, -62, -47], 0.9, 1.2, 0.45);
    cum('maudon', 6, 5, [-150, -118, -84, -48], 0.85, 1.1, 0.5);
    cum('maudon', 3, 5, [-113, -84, -64, -47], 0.85, 1.1, 0.5);
    cum('cucvang', 6, 4, [-150, -118, -84, -48], 0.6, 0.78, 0.32);
    cum('cucvang', 3, 4, [-113, -84, -64, -47], 0.6, 0.78, 0.32);
    cum('cucvang', 3, 4, [-211, -152, -62, -47], 0.6, 0.78, 0.32);
    cum('maudon', 2, 5, [-211, -152, -134, -119], 0.85, 1.1, 0.5);
  });

  // =====================================================================
  //  TƯỢNG DƯỢC SƯ LỘ THIÊN (2026-12-09, lần hai): từ đỉnh núi dời xuống nền cũ của điện Dược Sư giữa vườn Dược Sư (S2.phat), giữa hai hồ Lưu Ly,
  //  quay mặt về sân đài đèn bảy tầng. Đài sen 1,6 m, tượng mô hình cao 7 m (bản dựng bằng mã: lưới riêng V.tuongMa, dựng quanh gốc mặt về +x rồi quay ở khối "gom lưới")
  // =====================================================================
  const P7 = S2.phat, PX = P7.x, PZ = P7.z, FX = Math.sin(P7.yaw), FZ = Math.cos(P7.yaw), NX = FZ, NZ = -FX; // F: hướng mặt tượng (yaw 0 = +z), N: sang ngang
  const pw = (u, v) => [PX + FX * u + NX * v, PZ + FZ * u + NZ * v];                                     // u mét ra trước mặt tượng, v mét sang ngang
  safe('tượng lộ thiên', () => {
    // đài sen: hai tầng bệ bát giác đá, thân sen, hai vòng cánh sen, mặt đài
    const B = S;
    cyl(B, PX, 0.3, PZ, 2.9, 3.0, 0.6, C.stoneD, 8); cyl(B, PX, 0.62, PZ, 2.75, 2.85, 0.04, C.stoneL, 8);
    cyl(B, PX, 0.87, PZ, 2.55, 2.62, 0.5, C.stone, 8); cyl(B, PX, 1.27, PZ, 2.0, 1.6, 0.3, 0xb8873e, 16);
    const PET = new THREE.SphereGeometry(1, 8, 6); own.push(PET);
    for (const [n, rr, yy, s] of [[22, 2.05, 1.32, 0.42], [18, 1.7, 1.46, 0.38]]) for (let k = 0; k < n; k++) { const a = ((k + (yy > 1.4 ? 0.5 : 0)) / n) * TAU; B.add(PET, k % 2 ? 0xe9b9b0 : 0xd9a090, { p: [PX + Math.cos(a) * rr, yy, PZ + Math.sin(a) * rr], s: [s, s * 0.62, s], j: 0.04 }); }
    cyl(B, PX, 1.57, PZ, 2.12, 2.1, 0.06, 0xa88446, 24);
    col.circle(PX, PZ, 3.1, 'pedestal');
    // tượng dựng bằng mã (bản dự phòng, quanh gốc, mặt về +x): chân xếp bằng, thân, đầu, nhục kế, hào quang, bình thuốc lưu ly
    const Y0 = 1.6, VANG = 0xc9a24a, AO_ = 0xb3863a;
    TUONG.add(ICO1, AO_, { p: [0, Y0 + 0.55, 0], s: [1.15, 0.55, 1.75] });
    TUONG.add(ICO1, AO_, { p: [-0.1, Y0 + 2.2, 0], s: [0.8, 1.45, 1.1] });
    TUONG.add(ICO1, VANG, { p: [0.05, Y0 + 4.1, 0], s: [0.62, 0.72, 0.6] }); TUONG.add(ICO1, 0x3a2a1a, { p: [-0.02, Y0 + 4.72, 0], s: [0.3, 0.26, 0.3] });
    TUONG.add(CYL8, 0xd9b45a, { p: [-0.7, Y0 + 4.1, 0], s: [1.6, 0.08, 1.6], r: [0, 0, PI / 2] });
    TUONG.add(ICO1, 0x2f6fd0, { p: [0.75, Y0 + 1.25, 0.15], s: [0.24, 0.22, 0.24] });
    G.cam.blockers.push(new THREE.Box3(new THREE.Vector3(PX - 2.1, Y0, PZ - 2.1), new THREE.Vector3(PX + 2.1, Y0 + 7.0, PZ + 2.1)));
    { const [x, z] = pw(-0.6, 0); glow(x, Y0 + 4.4, z, 5.2, LAMG, true); }        // quầng lưu ly sau đầu tượng về đêm
    for (const s of [-1, 1]) { const [x, z] = pw(2.6, s * 1.6); glow(x, 0.6, z, 1.4, [1, 0.8, 0.5], true); }
    // lư hương trước tượng, hai đèn đá hai bên, hai cây sứ sau tượng
    const [lx, lz] = pw(4.5, 0);
    cyl(S, lx, 0.25, lz, 0.34, 0.4, 0.5, C.stoneD, 8); cyl(S, lx, 0.72, lz, 0.42, 0.32, 0.45, 0x6e5530, 12); cyl(S, lx, 0.97, lz, 0.36, 0.42, 0.05, 0x8f6a36, 12);
    for (const s of [-1, 1]) { const [x, z] = pw(4.5, s * 0.36); box(S, x, 1.1, z, 0.06, 0.22, 0.06, 0x8f6a36); }
    col.circle(lx, lz, 0.48, 'censer'); (W.smokeSpots || (W.smokeSpots = [])).push([lx, 1.02, lz]);
    glow(lx, 1.0, lz, 0.6, [1, 0.5, 0.2], true);
    for (const s of [-1, 1]) { const [x, z] = pw(4.4, s * 4.4); denDa(x, z, 0); }
    for (const s of [-1, 1]) { const [x, z] = pw(-6.0, s * 6.0); trong('hoadai', x, z, 3.9, { r: 2.0, can: 0.3, tag: 'tree' }); }
  });

  // ---------- thảm hoa: từng đám một màu phủ kín đồi hoa và các dải ven tường. 2026-12-10: mỗi màu là một loài có mô hình (TEP), khóm dựng bằng mã
  //            vào mẻ dự phòng của loài ấy (ẩn khi tệp tải xong, tệp lỗi thì thảm mã vẫn hiện) ----------
  safe('thảm hoa', () => {
    const r = U.rng(13579), rr = (a, b) => a + (b - a) * r();
    const MAU = [0x9a7fd0, 0xf0a0c0, 0xfbf7ee, 0xf2c230, 0xd8402e, 0x7b8fd8, 0xe86a90, 0xf7d95a];
    // loài mô hình theo màu: [loại, cao (m), bề ngang mô hình / chiều cao (khung bao của tệp)]
    const LOAI = [['phlox', 0.22, 4.27], ['cuchong', 0.6, 1.24], ['cuctrang', 0.62, 0.73], ['bocong', 0.34, 2.62], ['cucdo', 0.55, 1.2], ['lupinxanh', 0.65, 0.6], ['hoachuong', 0.16, 5.26], ['hoacam', 0.52, 0.95]];
    const LA = [0x4c7a35, 0x557f3c, 0x46703a];
    const VUNG = [[[-150, -118, -84, -48], 22], [[-113, -84, -64, -47], 11], [[-211, -150, -62, -47], 12], [[-211, -150, -134, -119], 9], [[-150, -117, -134, -127], 6], [[-211, -196, -134, -124], 3], [[-211, -196, -56, -46], 3], [[-97, -84, -134, -116], 4], [[-117, -84, -114, -94], 3], [[-117, -84, -86, -66], 3]];
    let n = 0, nm = 0;
    for (const [v, so] of VUNG) for (let t = 0, c = 0; t < so * 40 && c < so; t++) {
      const cx = rr(v[0], v[1]), cz = rr(v[2], v[3]);
      if (chan(cx, cz, 0.6)) continue;
      c++;
      const im = (r() * MAU.length) | 0, mau = MAU[im], m = 16 + ((r() * 12) | 0), R0 = 1.4 + r() * 1.4, B = fb(LOAI[im][0]);
      for (let q = 0; q < m; q++) {
        const a = r() * TAU, l = Math.sqrt(r()) * R0, x = cx + Math.cos(a) * l, z = cz + Math.sin(a) * l;
        if (chan(x, z, 0.2)) continue;
        const s = 1.2 + r() * 0.7;
        B.add(ICO, LA[q % 3], { p: [x, 0.07 * s, z], s: [0.2 * s, 0.1 * s, 0.2 * s], r: [0, r() * TAU, 0], j: 0.1 });
        for (let k = 0; k < 5; k++) B.add(OCT, mau, { p: [x + (r() - 0.5) * 0.34 * s, (0.15 + r() * 0.08) * s, z + (r() - 0.5) * 0.34 * s], s: 0.05 * s, j: 0.06 });
        n++;
      }
      // khóm mô hình của đám: số khóm theo diện tích đám / bề ngang một khóm (6…16), đám rộng thì khóm to thêm tới 1,4 lần cho kín
      const [k, h, rong] = LOAI[im], w = h * rong, can = (0.7 * PI * R0 * R0) / (w * w), so2 = Math.max(6, Math.min(16, Math.round(can))), to = Math.min(1.4, Math.sqrt(Math.max(1, can / 16)));
      for (let q = 0, d = 0; q < so2 * 6 && d < so2; q++) {
        const a = r() * TAU, l = Math.sqrt(r()) * Math.max(0.2, R0 - w * to * 0.35), x = cx + Math.cos(a) * l, z = cz + Math.sin(a) * l;
        if (chan(x, z, 0.25)) continue;
        TRONG.push({ k, x, y: 0, z, s: h * to * (0.85 + 0.3 * r()), yaw: r() * TAU, thua: d % 2 === 1 }); d++; nm++;
      }
    }
    V.thamHoa = n; V.thamHoaMH = nm;
  });

  // =====================================================================
  //  TIẾNG BƯỚC CHÂN, DẪN ĐƯỜNG, TÊN NƠI CHỐN, ĐIỂM DỪNG
  // =====================================================================
  V.surfaceAt = (x, z) => {
    if (!inside(x, z)) return trenLat(x, z) ? 'stone' : null; // khúc lối chính trong vườn Dược Sư (gộp vườn)
    const lx = x - CX, lz = z - CZ;
    if (trenSan(lx, lz) || trenBac(lx, lz) || cauY(x, z) >= 0 || trenLat(x, z)) return 'stone';
    return 'grass';
  };
  safe('tiếng bước chân', () => { const sf = V0.surfaceAt; V0.surfaceAt = (x, z) => V.surfaceAt(x, z) || (sf ? sf(x, z) : null); });
  safe('dẫn đường', () => {
    const LECH = [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1.5, 1.5], [-1.5, 1.5], [1.5, -1.5], [-1.5, -1.5]];
    V.navBo = [];
    const N = (x, z, id) => { // nút cách vật cản ≥ 0,45 m; nằm trong vật cản thì xê dịch tối đa 2 m, không được thì bỏ
      for (const [dx, dz] of LECH) if (!col.hit(x + dx, z + dz, 0.45)) { G.nav.add(x + dx, z + dz, 'ds2' + id); return; }
      V.navBo.push(id);
    };
    N(S2.gx + 2.4, GZ, 'CongNgoai'); N(S2.gx - 2.4, GZ, 'Cong');
    for (const x of [-88, XC[0], XC[1], XC[2], -115, -121, -125, -129, CX1 + 1.2]) N(x, GZ, 'Loi' + Math.round(-x));
    N(CAU.x, GZ, 'Cau'); N(CX0 - 1.2, GZ, 'CauTay'); N(SAN_CHAN.x0 + 1.4, GZ, 'ChanNui');
    N(CX + B2.chan - 1.0, CZ, 'BacChan'); N(CX + (B2.nghi[0] + B2.nghi[1]) / 2, CZ, 'BacNghi'); N(CX + B2.tren - 0.4, CZ, 'BacDau');
    // sân đỉnh: vòng nút quanh điện Dược Sư là của chính lầu (17-dia-tang-dien.js: chân bốn bậc, bốn góc chéo); BacDau nối vào nút chân bậc chính
    if (S2.gop) for (const x of [-75.5, -70.0]) N(x, GZ, 'Loi' + Math.round(-x));                           // khúc lối chính trong vườn Dược Sư
    for (let k = 0; k < 8; k++) { const a = PI / 8 + (k * PI) / 4; N(PX + Math.cos(a) * 7.2, PZ + Math.sin(a) * 7.2, 'Phat' + k); } // quanh tượng lộ thiên
    for (const x of XC) for (const z of [ZN[0] + 0.6, (ZAB[0] + ZAB[1]) / 2, (ZCD[0] + ZCD[1]) / 2, -67.2]) N(x, z, 'Thuoc' + Math.round(-x) + '_' + Math.round(-z));
    N(XE + 1.0, (ZAB[0] + ZAB[1]) / 2, 'ThuocDongB'); N(XE + 1.0, (ZCD[0] + ZCD[1]) / 2, 'ThuocDongN');
    N((NT.x0 + NT.x1) / 2, (SAN_NT.z0 + SAN_NT.z1) / 2, 'SanThuoc'); N((NT.x0 + NT.x1) / 2, NEN.z1 - 0.9, 'HienThuoc');
    N(HO.x, HO.z + HO.rz + 3.0, 'HoNam'); N(HO.x + HO.rx + 2.4, HO.z, 'HoDong'); N(HO.x - HO.rx - 2.4, HO.z, 'HoTay'); N(HO.x, HO.z - HO.rz - 2.6, 'HoBac');
    N(AO.x + AO.r + 3.6, AO.z - 0.4, 'AoDong'); N(AO.x, AO.z + AO.r + 2.0, 'AoNam'); N(-124, -72, 'DoiHoa'); N(-146, -72, 'DoiHoaTay'); N(-150, -52, 'DoiHoaNam');
    N(-176, -54.5, 'NuiNam'); N(-176, -126, 'NuiBac'); N(-150, -126, 'NuiBacDong'); N(-96, -60, 'NamDong'); N(-90, -124, 'BacDong');
    G.nav.built = false;
    if (!W.places) return;
    W.places.push(
      { label: 'Vườn thuốc Lưu Ly', desc: 'Phần phía tây của vườn Dược Sư: vườn thuốc nam, nhà thuốc Tuệ Tĩnh, giàn tử đằng, Hồ Thất Bảo và núi Lưu Ly có Điện Dược Sư trên đỉnh', icon: 'gate', x: S2.gx - 3, z: GZ },
      { label: 'Vườn thuốc nam', desc: 'Mười sáu luống thuốc nam, mỗi luống một loài có biển tên', icon: 'lotus', x: XC[1], z: GZ },
      { label: 'Nhà thuốc Tuệ Tĩnh', desc: 'Gian nhà thuốc có quầy, tủ thuốc, cân thuốc, cối giã và giàn phơi', icon: 'lotus', x: (NT.x0 + NT.x1) / 2, z: (SAN_NT.z0 + SAN_NT.z1) / 2 },
      { label: 'Giàn tử đằng', desc: 'Giàn hoa tử đằng tím trùm lối chính', icon: 'lotus', x: (S2.gian.x0 + S2.gian.x1) / 2, z: GZ },
      { label: 'Hồ Thất Bảo', desc: 'Hồ hoa súng, bờ cẩm tú cầu, suối chảy xuống ao Nhật Nguyệt', icon: 'lotus', x: HO.x, z: HO.z + HO.rz + 3.0 },
      { label: 'Núi Lưu Ly', desc: 'Cổng đá và hai đợt bậc đá lên Điện Dược Sư trên đỉnh núi', icon: 'lotus', x: SAN_CHAN.x0 + 1.4, z: GZ },
      { label: 'Tượng Dược Sư lộ thiên', desc: 'Tượng Phật Dược Sư cao 7 m giữa vườn Dược Sư, quay mặt về sân đài đèn bảy tầng', icon: 'lotus', x: pw(7.2, 0)[0], z: pw(7.2, 0)[1] });
  });
  safe('điểm dừng', () => {
    if (!G.poi || !G.ui || !G.ui.panel) return;
    const bang = (title, doan) => () => { const body = U.el('div'); for (const t of doan) body.append(U.el('p', 'small', t)); G.ui.panel({ title, body, actions: [{ label: 'Đóng', primary: true, onClick: (close) => close() }] }); };
    const LOI_KHUYEN = 'Đây là vườn cảnh trong trò chơi, không phải lời khuyên chữa bệnh. Khi ốm đau, bạn hãy đi khám và nghe theo thầy thuốc.';
    G.poi.add({ id: 'ds2-vuon-thuoc', label: 'Vườn thuốc nam', icon: 'lotus', x: XC[1], z: GZ + 0.9, r: 2.0, desc: 'Mười sáu luống thuốc nam và lời của Thiền sư Tuệ Tĩnh',
      onAction: bang('Vườn thuốc nam', ['Mười sáu luống, mỗi luống một loài, biển tên đặt ở đầu luống sát lối đi: cúc hoa, tử hoa địa đinh, nha đam, bồ công anh, mạch môn, cù mạch, đơn đỏ, lão quán thảo, nhài, bách hợp, mai khôi, thạch toán, dâm bụt, mẫu đơn, hoa chuông, bạch cúc.',
        'Thiền sư Tuệ Tĩnh dạy "Nam dược trị Nam nhân": cây cỏ quê nhà chữa bệnh cho người quê nhà. Vườn trồng theo tinh thần ấy, để người đi lễ nhớ ơn cỏ cây và những người thầy thuốc.', LOI_KHUYEN]) });
    G.poi.add({ id: 'ds2-nha-thuoc', label: 'Nhà thuốc Tuệ Tĩnh', icon: 'lotus', x: (NT.x0 + NT.x1) / 2, z: SAN_NT.z0 + 0.9, r: 2.0, desc: 'Quầy thuốc, tủ thuốc, cân thuốc và cối giã',
      onAction: bang('Nhà thuốc Tuệ Tĩnh', ['Gian nhà thuốc nhỏ mang tên Thiền sư Tuệ Tĩnh: hiên rộng, quầy gỗ, tủ thuốc nhiều ngăn kéo, chum lọ trên kệ, cân thuốc treo dưới xà hiên và cối giã thuốc bằng đá.',
        'Ngoài sân là hai giàn phơi với những nong lá thuốc khô; hai bên bậc là chậu bạc hà.', LOI_KHUYEN]) });
    G.poi.add({ id: 'ds2-tu-dang', label: 'Giàn tử đằng', icon: 'lotus', x: (S2.gian.x0 + S2.gian.x1) / 2, z: GZ + 0.9, r: 2.2, desc: 'Dưới giàn hoa tím',
      onAction: bang('Giàn tử đằng', ['Giàn gỗ dài mười sáu mét trùm qua lối chính, chùm hoa tử đằng tím rủ xuống như mưa hoa.', 'Đi chậm dưới giàn, hít thở sâu, rồi qua cầu đá là tới chân núi Lưu Ly.']) });
    G.poi.add({ id: 'ds2-ho', label: 'Hồ Thất Bảo', icon: 'lotus', x: HO.x, z: HO.z + HO.rz + 3.0, r: 2.2, desc: 'Hồ hoa súng và suối nhỏ',
      onAction: bang('Hồ Thất Bảo', ['Hồ trồng hoa súng, bờ có cẩm tú cầu xanh tím. Tên hồ gợi bảy thứ báu (thất bảo) mà kinh điển thường nhắc như vàng, bạc, lưu ly, pha lê.',
        'Kinh Dược Sư tả cõi Tịnh Lưu Ly của Đức Phật Dược Sư ở phương Đông: đất bằng lưu ly, dây vàng giăng bên đường, thành quách cung điện đều bằng bảy báu.',
        'Suối nhỏ từ hồ chảy qua cầu đá, xuống ao Nhật Nguyệt ở cuối đồi hoa.']) });
    G.poi.add({ id: 'ds2-tuong', label: 'Tượng Dược Sư lộ thiên', icon: 'lotus', x: pw(6.4, 0)[0], z: pw(6.4, 0)[1], r: 2.0, desc: 'Đức Phật Dược Sư giữa vườn Dược Sư',
      onAction: bang('Tượng Dược Sư lộ thiên', ['Giữa vườn Dược Sư, giữa hai hồ Lưu Ly, tượng Đức Phật Dược Sư Lưu Ly Quang Như Lai ngồi trên đài sen, tay nâng bình thuốc, quay mặt về đài đèn bảy tầng bốn mươi chín ngọn. Điện Dược Sư nay ở trên đỉnh núi Lưu Ly phía tây, theo lối lát đá qua vườn thuốc.',
        'Theo kinh Dược Sư, khi còn hành đạo Bồ Tát, Ngài phát mười hai đại nguyện, nguyện cho chúng sinh thân tâm khoẻ mạnh, thoát khổ bệnh tật, đủ đầy và an lạc.',
        'Có thể đứng chắp tay, niệm "Nam Mô Dược Sư Lưu Ly Quang Như Lai" ba lần, cầu cho mình và người thân bình an.']) });
  });

  // =====================================================================
  //  GOM LƯỚI, ÁNH ĐÈN ĐÊM
  // =====================================================================
  const FBM = {};   // FBM[loại] = lưới dự phòng
  safe('gom lưới', () => {
    const them = (B, mat, ten, cast) => { if (!B.list.length) return null; const m = B.mesh(mat, { cast, receive: true }); m.name = ten; scene.add(m); return m; };
    them(S, matS, 'ds2:than', true);
    if (TG) { const m = TG.mesh('ds2'); if (m) scene.add(m); }
    them(F, G.mats.vc, 'ds2:phang', false);
    if (LB.list.length) { const m = LB.mesh(G.mats.lantern, { cast: false, receive: false }); m.name = 'ds2:den'; scene.add(m); }
    const den = them(DEN, matS, 'ds2:den-da', true); if (den) (G.denCu || (G.denCu = [])).push(den);
    const cay = them(TR, G.mats.vc, 'ds2:cay', true); if (cay) (G.cayCu || (G.cayCu = [])).push(cay);
    V.tuongMa = them(TUONG, G.mats.vc, 'ds2:tuong-ma', true);
    if (V.tuongMa) { V.tuongMa.position.set(PX, 0, PZ); V.tuongMa.rotation.y = P7.yaw - PI / 2; V.tuongMa.updateMatrix(); } // dựng quanh gốc, mặt về +x
    for (const k of Object.keys(FB)) FBM[k] = them(FB[k], G.mats.vc, 'ds2:du-phong:' + k, k === 'hoadai' || k === 'chuoi');
    for (const g of own) g.dispose();
    if (DD && diemDen.length) {
      V.nguon = DD.nguon('ds2', diemDen.slice(0, 30).map(([x, y, z]) => [x, y, z, x, y, z]), { sang: 0.8, tat: 0.8, tran: 1.0, nen: 0, cat: 6 });
      DD.gan(matS, V.nguon); DD.gan(matLat, V.nguon); if (V.matNui) DD.gan(V.matNui, V.nguon);
      if (diemDen.length > 30) console.warn('[vườn thuốc Lưu Ly] ' + diemDen.length + ' đèn, ánh đèn chỉ tính 30 đèn đầu');
    }
    G.renderer.shadowMap.needsUpdate = true;
  });

  // =====================================================================
  //  MÔ HÌNH: tượng Dược Sư lộ thiên + 15 loại cây hoa, đồ vật (tải lần lượt khi tới gần)
  // =====================================================================
  const BY = 'https://creativecommons.org/licenses/by/4.0/', SF = 'https://sketchfab.com/3d-models/';
  const CFG = { dir: 'assets/mo-hinh/', gan: 70, retryAfter: 45, cat: 0.42, buoc: 2.0, nheXa: 0.6, xaKhu: 170 };
  const TEP = [ // nhe: cả máy tính cũng dùng bản -nhe (đủ nét ở cỡ trồng trong vườn); xa: m; gio: lắc theo gió; treo: chùm hoa rủ (đầu trên đứng yên)
    { ten: 'phat', f: 'duoc-su-tuong', la: 'tượng Phật Dược Sư lộ thiên', goc: '長福寺薬師如来坐像 Yakushi Nyorai at Chofuku-ji', tg: 'TerraPictures', href: SF + 'yakushi-nyorai-at-chofuku-ji-701eb01e1f494d29a2e8466b47c191fb' },
    { ten: 'hoadai', f: 'hoa-dai', nhe: true, xa: 130, gio: 0.012, bong: true, la: 'cây sứ cùi (hoa đại)', goc: 'Realistic HD Frangipani tree (13/50)', tg: 'PlantCatalog', href: SF + 'realistic-hd-frangipani-tree-1350-6afe1892d9fb419993cdfe54721110e9' },
    { ten: 'chuoi', f: 'chuoi', xa: 100, gio: 0.015, bong: true, la: 'chuối', goc: 'Banana Plant', tg: 'evolveduk', href: SF + 'banana-plant-85695b82c7ba4b3497a663616cc3bf25' },
    { ten: 'camtucau', f: 'cam-tu-cau', nhe: true, xa: 45, gio: 0.03, la: 'cẩm tú cầu', goc: 'Hydrangea_blue_20220615 紫陽花（青）', tg: 'Akiko_NAKAMURA', href: SF + 'hydrangea-blue-20220615-69fd19ab6fe545999fa1e71bea910288' },
    { ten: 'lupin', f: 'lupin', nhe: true, xa: 40, gio: 0.05, la: 'lupin', goc: 'Realistic HD Large-leaved lupine (5/18)', tg: 'PlantCatalog', href: SF + 'realistic-hd-large-leaved-lupine-518-787816e2961c45849c2d6a4fe13e212a' },
    { ten: 'tudang', f: 'tu-dang', nhe: true, xa: 60, gio: 0.06, treo: true, la: 'chùm hoa tử đằng', goc: 'Wisteria Flowers', tg: 'omiyaio', href: SF + 'wisteria-flowers-44e2546c4d554d4c8dd6b884e0a9b5e0' },
    { ten: 'hoasung', f: 'hoa-sung', nhe: true, xa: 60, gio: 0, la: 'hoa súng', goc: 'Water Lily (Nymphaea Odorata)', tg: 'Valery.Li', href: SF + 'water-lily-nymphaea-odorata-4c793ce129424a1aa8e05aef5838e269' },
    { ten: 'dambut', f: 'dam-but', nhe: true, xa: 60, gio: 0.02, la: 'dâm bụt', goc: 'Realistic HD Chinese hibiscus (6/20)', tg: 'PlantCatalog', href: SF + 'realistic-hd-chinese-hibiscus-620-805e6e8c0dad4860970a1588827a8c5a' },
    { ten: 'hoatrang', f: 'hoa-trang', nhe: true, xa: 42, gio: 0.03, la: 'đơn đỏ (hoa trang)', goc: 'Realistic HD Chinese jungle geranium (2/10)', tg: 'PlantCatalog', href: SF + 'realistic-hd-chinese-jungle-geranium-210-268a0cc517c24094b66b27b6b8047d7c' },
    { ten: 'maudon', f: 'mau-don', nhe: true, xa: 36, gio: 0.04, la: 'mẫu đơn', goc: 'Moranhwa(peony)', tg: 'KOREA HERITAGE SERVICE [KHS]', href: SF + 'moranhwapeony-77eee05730d049979c86ee46e1bb15a4' },
    { ten: 'cucvang', f: 'cuc-vang', nhe: true, xa: 32, gio: 0.05, la: 'cúc vàng', goc: 'Chrysanthemum', tg: 'KOREA HERITAGE SERVICE [KHS]', href: SF + 'chrysanthemum-dbd44831caae4625834665c86e63af25' },
    { ten: 'nhai', f: 'hoa-nhai', nhe: true, xa: 32, gio: 0.04, la: 'nhài', goc: 'Jasmine', tg: 'SCADL & Co', href: SF + 'jasmine-7ccfc2b34bcb45a2b46cef3d3ba15f5d' },
    { ten: 'nhadam', f: 'nha-dam', xa: 32, gio: 0.01, la: 'nha đam', goc: 'Aloe Vera', tg: 'Aiman.Ghani', href: SF + 'aloe-vera-039478621559470a9bc8b80e62d916c4' },
    { ten: 'bacha', f: 'bac-ha', xa: 30, gio: 0.02, la: 'chậu bạc hà', goc: 'Mint plant', tg: 'ellievaskali', href: SF + 'mint-plant-5af1204900c7476e9ccddf0a1675e252' },
    { ten: 'coigia', f: 'coi-gia', xa: 45, gio: 0, la: 'cối giã thuốc', goc: 'Mortar', tg: 'National Heritage Administration (nay là KOREA HERITAGE SERVICE)', href: SF + 'mortar-c1b42be1370e49458973015674f74364' },
    { ten: 'canthuoc', f: 'can-thuoc', xa: 45, gio: 0, la: 'cân thuốc', goc: 'Pharmacyscale', tg: 'KOREA HERITAGE SERVICE [KHS]', href: SF + 'pharmacyscale-1352878865444adfb44a4876e5313c7d' },
    // 2026-12-10: bộ sưu tập "hoa và cây" (chủ chùa chọn 15 mô hình) cho mười hai luống thuốc và thảm hoa; cả máy tính cũng dùng bản -nhe
    { ten: 'hoatim', f: 'hoa-tim', nhe: true, xa: 30, gio: 0.02, la: 'tử hoa địa đinh', goc: 'Viola odorata, violet, Wohlriechendes Veilchen', tg: 'plantuz', href: SF + 'viola-odorata-violet-wohlriechendes-veilchen-55208d945d6047ac841af7a0e40d7f1d' },
    { ten: 'bocong', f: 'bo-cong-anh', nhe: true, xa: 34, gio: 0.05, la: 'bồ công anh', goc: 'Dandelion Blossom Flower (game ready asset)', tg: 'Pixel Life', href: SF + 'dandelion-blossom-flower-game-ready-asset-c09331338f7745a980865098c4c7da6e' },
    { ten: 'machmon', f: 'mach-mon', nhe: true, xa: 34, gio: 0.03, la: 'mạch môn', goc: 'Lilyturf', tg: 'tojamerlin', href: SF + 'lilyturf-817b0b067f8942c1b8976c338d59982e' },
    { ten: 'cumach', f: 'cu-mach', nhe: true, xa: 34, gio: 0.05, la: 'cù mạch', goc: 'Dianthus carthusianorum, Carthusian pink', tg: 'plantuz', href: SF + 'dianthus-carthusianorum-carthusian-pink-6c1b098527b748da8e1b568a93a69fa4' },
    { ten: 'laoquan', f: 'lao-quan', nhe: true, xa: 34, gio: 0.05, la: 'lão quán thảo', goc: 'Geranium flower', tg: 'MyVisoin', href: SF + 'geranium-flower-e2b49bd91dcd4bc3aecbd65160a38756' },
    { ten: 'bachhop', f: 'bach-hop', nhe: true, xa: 40, gio: 0.04, la: 'bách hợp', goc: 'Purple lilies', tg: 'MyVisoin', href: SF + 'purple-lilies-a73ee85609bf48ef98eb08b29590e40f' },
    { ten: 'hoahong', f: 'hoa-hong', nhe: true, xa: 40, gio: 0.03, la: 'mai khôi (hoa hồng)', goc: 'rose flower', tg: 'SCANIMAT (Makovetkyi Volodymyr)', href: SF + 'rose-flower-65df7c2d34ca47d4ae0c0e2b91850ee7' },
    { ten: 'bingan', f: 'bi-ngan', nhe: true, xa: 34, gio: 0.04, la: 'thạch toán (hoa bỉ ngạn)', goc: 'Flowers', tg: 'Hippocrocaduck', href: SF + 'flowers-e9e8b1ca9d3640f8be00b760e1fad170' },
    { ten: 'hoachuong', f: 'hoa-chuong', nhe: true, xa: 30, gio: 0.03, la: 'hoa chuông', goc: 'Earleaf Bellflower', tg: 'eb78', href: SF + 'earleaf-bellflower-20351c1cc2ef425da9682e76988831aa' },
    { ten: 'cuctrang', f: 'cuc-trang', nhe: true, xa: 40, gio: 0.04, la: 'bạch cúc', goc: 'white flower', tg: 'tojamerlin', href: SF + 'white-flower-9e025b18a39741a4a38b197cee3cdcac' },
    { ten: 'phlox', f: 'phlox', nhe: true, xa: 40, gio: 0.02, la: 'phlox thảm', goc: 'Blanket Phlox', tg: 'eb78', href: SF + 'blanket-phlox-69bf5e21f767419dafec910f7a6be799' },
    { ten: 'cuchong', f: 'cuc-hong', nhe: true, xa: 40, gio: 0.05, la: 'cúc hồng', goc: 'Flowers', tg: 'kieryyxy', href: SF + 'flowers-a840e59c4e8f42c5ad7f433ca879597b' },
    { ten: 'cucdo', f: 'cuc-do', nhe: true, xa: 40, gio: 0.04, la: 'cúc tây đỏ', goc: 'Flowers', tg: 'Ineswithsourabh', href: SF + 'flowers-99ac1973a54848729894a51982222c1e' },
    { ten: 'hoacam', f: 'hoa-cam', nhe: true, xa: 40, gio: 0.04, la: 'hoa cam', goc: 'flower', tg: 'tojamerlin', href: SF + 'flower-0fa50cf622f44f2ba59eff6c11cb8fbd' },
    { ten: 'lupinxanh', f: 'lupin-xanh', nhe: true, xa: 40, gio: 0.05, la: 'lupin xanh', goc: 'Bluebonnets', tg: 'Cartawampus', href: SF + 'bluebonnets-2ba7631844754d5d83fd8a90b2ee8fab' },
  ];
  for (const T of TEP) V.tep[T.ten] = T.tt = { state: 'idle', url: null, error: null, count: 0, tris: 0, tries: 0, next: 0 };
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);
  const dungYen = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const uT = { value: 0 }, hold = new THREE.Group(); hold.name = 'ds2:mo-hinh'; hold.matrixAutoUpdate = false; scene.add(hold);
  const NHOM = [];
  const f32 = (g) => { // thuộc tính lượng tử hoá → Float32 trước khi nhân ma trận nút
    for (const k of ['position', 'normal', 'uv']) {
      const a = g.getAttribute(k); if (!a || (a.isBufferAttribute && a.array instanceof Float32Array && !a.normalized)) continue;
      const s = a.itemSize, f = new Float32Array(a.count * s);
      for (let i = 0; i < a.count; i++) { f[i * s] = a.getX(i); if (s > 1) f[i * s + 1] = a.getY(i); if (s > 2) f[i * s + 2] = a.getZ(i); }
      g.setAttribute(k, new THREE.BufferAttribute(f, s));
    }
  };
  const gio = (m, uK, la, treo) => {
    m.onBeforeCompile = (sh) => {
      sh.uniforms.dsT = uT; sh.uniforms.dsK = uK;
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float dsT;\nuniform float dsK;').replace('#include <begin_vertex>', [
        '#include <begin_vertex>',
        '#ifdef USE_INSTANCING',
        '\tfloat dsP = instanceMatrix[3][0] * 0.61 + instanceMatrix[3][2] * 0.47;',
        '#else',
        '\tfloat dsP = 0.0;',
        '#endif',
        treo ? '\tfloat dsH = max( 1.0 - position.y, 0.0 );' : '\tfloat dsH = max( position.y, 0.0 );',
        '\tfloat dsA = dsK * dsH * dsH;',
        '\ttransformed.x += dsA * ( sin( dsT * 1.3 + dsP ) + 0.4 * sin( dsT * 2.9 + dsP * 1.7 ) );',
        '\ttransformed.z += dsA * ( 0.8 * cos( dsT * 1.1 + dsP * 1.3 ) + 0.35 * sin( dsT * 3.3 + dsP * 0.6 ) );',
      ].join('\n'));
      if (la) sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n\tnormal = normalize( vNormal );');
    };
    m.customProgramCacheKey = () => 'ds2-' + (la ? 'la' : 'than') + (treo ? '-treo' : '');
  };
  function datCay(gltf, T, small) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const ds = TRONG.filter((t) => t.k === T.ten && !(small && t.thua));
    if (!ds.length) throw new Error('không có chỗ đặt');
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
        m.name = 'ds2:' + T.ten + ':' + ((src && src.name) || 'vl');
        gio(m, uK, la, !!T.treo); mats.set(src, m);
      }
      const g = o.geometry.clone(); f32(g); g.applyMatrix4(o.matrixWorld);
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') g.deleteAttribute(k);
      if (!g.attributes.normal) g.computeVertexNormals();
      parts.push({ geo: g, mat: m, tris: (g.index ? g.index.count : g.attributes.position.count) / 3 });
    });
    if (!parts.length) throw new Error('tệp không có lưới nào');
    const n = ds.length, M = new Float32Array(16 * n), P = new Float32Array(2 * n), dm = new THREE.Object3D();
    ds.forEach((t, i) => { dm.position.set(t.x, t.y || 0, t.z); dm.rotation.set(0, t.yaw || 0, 0); dm.scale.setScalar(t.s || 1); dm.updateMatrix(); dm.matrix.toArray(M, 16 * i); P[2 * i] = t.x; P[2 * i + 1] = t.z; });
    const N = { T, n, M, P, ims: [], tris: 0, xa2: (T.xa * (small ? CFG.nheXa : 1)) ** 2 };
    for (const p of parts) {
      const im = new THREE.InstancedMesh(p.geo, p.mat, n);
      im.instanceMatrix.array.set(M); im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere(); im.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      im.castShadow = !!T.bong; im.receiveShadow = true; im.matrixAutoUpdate = false; im.name = 'ds2:' + T.ten; hold.add(im); N.ims.push(im); N.tris += p.tris;
    }
    NHOM.push(N); T.tt.count = n; V.count += n;
    if (FBM[T.ten]) FBM[T.ten].visible = false;
    lx = 1e9; V.lod(true);
    if (T.bong) G.renderer.shadowMap.needsUpdate = true;
  }
  function datTuong(gltf, T) { // tượng Phật Dược Sư cao 7 m trên đài sen giữa vườn Dược Sư (S2.phat), mặt (+z của tệp) quay theo P7.yaw
    const src = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!src) throw new Error('mô hình không có cảnh');
    const root = src.clone(true); root.updateMatrixWorld(true);
    const bb = new THREE.Box3().setFromObject(root), size = bb.getSize(new THREE.Vector3()), c = bb.getCenter(new THREE.Vector3());
    if (!(size.y > 1e-6) || !isFinite(size.x + size.y + size.z)) throw new Error('mô hình rỗng');
    root.position.x -= c.x; root.position.y -= bb.min.y; root.position.z -= c.z;
    const g = new THREE.Group(); g.add(root); g.scale.setScalar(7.0 / size.y); g.rotation.y = P7.yaw; g.position.set(PX, 1.6, PZ); g.name = 'ds2:tuong';
    const swap = new Map(); let tris = 0;
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry) return;
      o.castShadow = true; o.receiveShadow = true; tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      const one = (m) => { if (!m) return m; if (!swap.has(m)) { const n = new THREE.MeshStandardMaterial({ map: m.map || null, color: 0xffffff, side: m.side, roughness: 0.5, metalness: 0.35 }); n.color.setRGB(1.06, 1.0, 0.9); n.name = 'ds2:tuong'; swap.set(m, n); } return swap.get(m); };
      o.material = Array.isArray(o.material) ? o.material.map(one) : one(o.material);
    });
    if (tris < 8000) throw new Error('mô hình quá ít mặt: ' + Math.round(tris));
    if (DD && V.nguon) for (const m of swap.values()) DD.gan(m, V.nguon);
    scene.add(g); g.updateMatrixWorld(true);
    if (V.tuongMa) V.tuongMa.visible = false;
    T.tt.tris = tris; T.tt.count = 1; V.tuong = g;
    G.renderer.shadowMap.needsUpdate = true;
  }

  // ---------- mức chi tiết: từng khóm theo khoảng cách tới máy quay ----------
  const cp = G.camera.position, KC = { x: (K.x0 + K.x1) / 2, z: (K.z0 + K.z1) / 2 };
  let lx = 1e9, lz = 1e9, xaCu = false, tatCa = false;
  V.lod = (force) => {
    if (!force && Math.abs(cp.x - lx) + Math.abs(cp.z - lz) < CFG.buoc) return;
    lx = cp.x; lz = cp.z;
    const xa = !tatCa && Math.hypot(Math.max(K.x0 - cp.x, 0, cp.x - K.x1), Math.max(K.z0 - cp.z, 0, cp.z - K.z1)) > CFG.xaKhu;
    if (!force && xa && xaCu) return;
    xaCu = xa; let tris = 0;
    for (const N of NHOM) {
      let b = 0;
      if (!xa) for (let i = 0; i < N.n; i++) {
        const dx = N.P[2 * i] - cp.x, dz = N.P[2 * i + 1] - cp.z;
        if (!tatCa && dx * dx + dz * dz >= N.xa2) continue;
        const src = N.M.subarray(16 * i, 16 * i + 16); for (const im of N.ims) im.instanceMatrix.array.set(src, 16 * b); b++;
      }
      for (const im of N.ims) { im.count = b; im.visible = b > 0; im.instanceMatrix.needsUpdate = true; }
      tris += b * N.tris;
    }
    V.tris = tris;
  };
  V.show = (on) => { hold.visible = !!on; if (V.tuong) V.tuong.visible = !!on; if (V.tuongMa) V.tuongMa.visible = !on || !V.tuong; for (const k of Object.keys(FBM)) if (FBM[k]) FBM[k].visible = !on || !NHOM.some((N) => N.T.ten === k); G.renderer.shadowMap.needsUpdate = true; };

  // ---------- tải lần lượt ----------
  let now = 0, dangTai = false;
  async function lay(url) {
    if (W.ext && typeof W.ext.taiGLB === 'function') return W.ext.taiGLB(url);
    const [L, Mo] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]).catch((e) => { e.khongThuLai = true; throw e; });
    const D = Mo.MeshoptDecoder || Mo.default; if (!L.GLTFLoader || !D || D.supported === false) { const e = new Error('không dùng được GLTFLoader / MeshoptDecoder'); e.khongThuLai = true; throw e; }
    const l = new L.GLTFLoader(); l.setMeshoptDecoder(D); return l.loadAsync(url);
  }
  async function tai(T) {
    const it = T.tt; it.state = 'loading'; it.tries++; dangTai = true;
    const small = it.tries > 1 || nhe();
    it.url = CFG.dir + T.f + (small || T.nhe ? '-nhe' : '') + '.glb';
    try {
      let gltf; try { gltf = await lay(it.url); } catch (e) { if (e && e.khongThuLai) it.tries = 99; throw e; }
      try { if (T.ten === 'phat') datTuong(gltf, T); else datCay(gltf, T, small); } catch (e) { it.tries = 99; throw e; }
      it.state = 'ready'; it.error = null;
    } catch (e) {
      it.error = (e && e.message) || String(e);
      if (it.tries < 2) { it.state = 'idle'; it.next = now + CFG.retryAfter; }
      else { it.state = 'failed'; console.warn('[vườn thuốc Lưu Ly] không tải được mô hình "' + T.f + '" — ' + (T.ten === 'canthuoc' ? 'không hiện' : 'giữ bản dựng bằng mã') + ': ' + it.error); }
    }
    dangTai = false;
    V.state = TEP.every((q) => q.tt.state === 'ready' || q.tt.state === 'failed' || q.tt.state === 'skipped') ? 'done' : 'loading';
  }
  const gan2 = CFG.gan * CFG.gan;
  G.onUpdate((dt, t) => {
    now = t || 0; uT.value = now;
    if (NHOM.length && hold.visible) V.lod(false);
    if (dangTai) return;
    const T = TEP.find((q) => q.tt.state === 'idle' && now >= q.tt.next);
    if (!T) return;
    const P = G.player; if (!P || !P.pos) return;
    const dx = Math.max(K.x0 - P.pos.x, 0, P.pos.x - K.x1), dz = Math.max(K.z0 - P.pos.z, 0, P.pos.z - K.z1);
    if (dx * dx + dz * dz > gan2) return;
    const conn = navigator.connection;
    if (conn && conn.saveData) { for (const q of TEP) if (q.tt.state === 'idle') q.tt.state = 'skipped'; V.state = 'skipped'; return; } // tiết kiệm dữ liệu: giữ bản dựng bằng mã
    tai(T);
  }, 58);

  // ---------- ảnh chụp (bản đồ 2D, ảnh chia sẻ): hiện đủ mọi khóm; ghi công trong bảng Cài đặt ----------
  if (G.events && G.events.on) {
    G.events.on('snapshot:before', () => { if (NHOM.length && hold.visible) { tatCa = true; V.lod(true); } });
    G.events.on('snapshot:after', () => { if (tatCa) { tatCa = false; V.lod(true); } });
    G.events.on('ui:settings', (box) => {
      if (!box || !box.appendChild) return;
      const link = (p, label, href) => { const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px'; p.append(a); };
      const tuong = TEP[0];
      if (tuong.tt.state === 'ready' && V.tuong && V.tuong.visible) {
        const p = U.el('p', 'muted small', 'Tượng Phật Dược Sư lộ thiên giữa vườn Dược Sư là mô hình 3D "' + tuong.goc + '" của ' + tuong.tg + ' trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (giảm số mặt, thu nhỏ ảnh bề mặt, chỉnh vật liệu). ');
        link(p, 'Xem mô hình gốc', tuong.href); p.append(' · '); link(p, 'Giấy phép CC BY 4.0', BY); box.appendChild(p);
      }
      const co = TEP.slice(1).filter((T) => T.tt.state === 'ready');
      if (!co.length || !hold.visible) return;
      const p = U.el('p', 'muted small', 'Cây hoa và đồ vật trong Vườn thuốc Lưu Ly dùng mô hình 3D trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (giảm số mặt, thu nhỏ ảnh bề mặt): ');
      co.forEach((T, i) => { if (i) p.append('; '); p.append(T.la + ': '); link(p, '"' + T.goc + '"', T.href); p.append(' của ' + T.tg); });
      p.append('. '); link(p, 'Giấy phép CC BY 4.0', BY); box.appendChild(p);
    });
  }
}
