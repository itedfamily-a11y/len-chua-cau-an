// =====================================================================
//  BƯỚM VƯỜN QUAN ÂM (2026-12-03)
//  Chủ chùa: "... sao cho vườn quan âm chân thật nhìn 3D sống động hơn". Vài con bướm bay quanh các đám cúc trong vườn Quan Âm.
//  ẢNH CÁNH: assets/mo-hinh/buom-canh.webp (512 × 265, nền trong suốt) — ảnh chụp thẳng từ trên xuống của mẫu bướm quét 3D
//  "Common Tiger, Salatura genutia" (bướm hổ vằn, loài có ở Việt Nam) của ffish.asia / floraZia.com trên Sketchfab, giấy phép CC0. Mẫu quét nặng 337 nghìn mặt
//  nên không đưa cả mô hình vào trò chơi: chỉ lấy ảnh mặt lưng, đầu hướng lên, trục thân ở giữa ảnh (lệnh ở tests-local/do-vuon-tools/buom).
//  DỰNG: mỗi con là hai tấm phẳng (cánh trái, cánh phải) gập quanh trục thân; cả đàn là hai InstancedMesh, ma trận tính mỗi khung hình.
//  BAY: mỗi con có vài khóm cúc gần nhau làm "nhà" (đọc G.hoaDat của 19-hoa-vuon.js: loài 'cuc', 'cucdai'); bay lượn quanh một khóm, thỉnh thoảng đậu xuống
//  vài giây (cánh khép mở chậm) rồi sang khóm khác. Chập tối bướm tìm chỗ đậu và ở yên tới sáng. Máy bật "giảm chuyển động": bướm chỉ đậu, không bay.
//  Bướm không phải vật cản, không đổ bóng. Máy quay cách vườn quá CFG.xa mét thì nghỉ (không tính, không vẽ). Bản nhẹ (máy cảm ứng / đồ hoạ thấp): nửa số con.
//  Ảnh tải 9 giây sau khi game chạy; máy bật "tiết kiệm dữ liệu" hoặc ảnh lỗi thì không có bướm (một dòng console.warn).
//  Trạng thái: G.world.buom = { state: 'idle' | 'loading' | 'ready' | 'failed' | 'skipped', so, con (từng con, để gỡ lỗi), credit, show(bool), cfg }. Ghi công: 19-do-vuon.js gộp vào đoạn của mình.
// =====================================================================
function installBuom(G) {
  const { THREE, util: U, world: W, scene } = G;
  const QS = typeof QA_SITE !== 'undefined' ? QA_SITE : null;
  if (!THREE || !U || !W || !QS || !G.onUpdate || !G.camera || W.buom) return;
  const CFG = {
    url: 'assets/mo-hinh/buom-canh.webp',
    so: 14, soNhe: 7,     // số con (bản máy tính, bản nhẹ)
    sai: 0.17,            // m: sải cánh (bướm thật ≈ 0,08 m; để to hơn cho dễ thấy)
    tiLe: 265 / 512,      // ảnh: chiều dọc thân / sải cánh
    tam: 0.4997,          // ảnh: trục thân theo chiều ngang (0…1)
    start: 9,             // giây sau khi game chạy thì tải ảnh
    xa: 85,               // m: máy quay cách vườn quá chừng này thì nghỉ
    toa: 2.4,             // m: bay quanh một khóm hoa trong vòng chừng này
    nha: 12,              // m: các khóm trong vòng chừng này quanh khóm đầu là "nhà" của một con
    tocDo: [0.7, 1.5],    // m/s
    nhip: [8.5, 11.5],    // số lần vỗ cánh mỗi giây
    dau: [2.5, 7.5],      // giây đậu mỗi lần
  };
  const S = (W.buom = { state: 'idle', so: 0, credit: null, show: null, shown: true, cfg: CFG, error: null });
  const CREDIT = { la: 'bướm (ảnh cánh lấy từ mẫu quét)', goc: 'Common Tiger, Salatura genutia', tg: 'ffish.asia / floraZia.com', gp: 'CC0', gph: 'https://creativecommons.org/publicdomain/zero/1.0/', href: 'https://sketchfab.com/3d-models/cc0-common-tiger-salatura-genutia-ea300256d9dc460b871dee878080fe7c' };
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);
  const dungYen = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const TAU = Math.PI * 2, K = QS.court, NU = QS.nui, HO = QS.ho, rn = U.rng(40417);

  // ---------- neo: các khóm cúc trên thảm cỏ và trên sườn tây của núi (hai bên bậc đá) ----------
  const phang = [], nui = [];
  for (const t of G.hoaDat || []) {
    if ((t.loai !== 'cuc' && t.loai !== 'cucdai') || !(t.x > K.x0 + 2 && t.x < K.x1 - 2 && t.z > K.z0 + 2 && t.z < K.z1 - 2)) continue;
    const q = { x: t.x, y: +t.y || 0, z: t.z, h: t.loai === 'cuc' ? 0.5 * (+t.s || 1) : 0.2 };
    if (t.nui) { if (NU && t.x < NU.san.x0 - 1 && Math.abs(t.z - NU.z) < 16) nui.push(q); } else phang.push(q);
  }
  if (phang.length < 8) for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU + 0.3; phang.push({ x: HO.x + Math.cos(a) * (HO.rl + 2.2), y: 0, z: HO.z + Math.sin(a) * (HO.rl + 2.2), h: 0.4 }); }   // không có sổ hoa: bay quanh hồ Cam Lồ
  const NEO = phang.concat(nui);

  let grp = null, imA = null, imB = null, mat = null, now = 0, next = CFG.start, demCu = -1;
  const B = [], dummy = new THREE.Object3D(), cp = G.camera.position;

  const dich = (b, dau) => { // chọn đích mới: dau = true thì đậu xuống một khóm hoa
    if (!b.a || rn() < 0.3) b.a = b.nha[Math.floor(rn() * b.nha.length) % b.nha.length];
    const a = b.a, g = rn() * TAU, d = dau ? rn() * 0.3 : Math.sqrt(rn()) * CFG.toa;
    b.tx = a.x + Math.cos(g) * d; b.tz = a.z + Math.sin(g) * d; b.ty = a.y + a.h + (dau ? 0 : 0.25 + rn() * 1.2); b.seDau = !!dau;
  };

  function dung(tex) {
    const n = Math.min(nhe() ? CFG.soNhe : CFG.so, NEO.length);
    if (!n) throw new Error('không có chỗ cho bướm');
    tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = Math.min(4, G.renderer.capabilities.getMaxAnisotropy()); tex.needsUpdate = true;
    // cánh: tấm phẳng nằm ngang, bản lề là trục z (đầu bướm về +z); nhìn từ trên xuống với đầu hướng lên thì bên phải ảnh là phía −x
    const l = CFG.tiLe / 2, canh = (x1, u1) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, -l, x1, 0, -l, x1, 0, l, 0, 0, l], 3));
      g.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute([CFG.tam, 0, u1, 0, u1, 1, CFG.tam, 1], 2));
      g.setIndex(x1 > 0 ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]);
      return g;
    };
    mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.5, side: THREE.DoubleSide });
    grp = new THREE.Group(); grp.name = 'buom'; grp.matrixAutoUpdate = false;
    imA = new THREE.InstancedMesh(canh(CFG.tam, 0), mat, n); imB = new THREE.InstancedMesh(canh(-(1 - CFG.tam), 1), mat, n);
    for (const im of [imA, imB]) { im.frustumCulled = false; im.castShadow = false; im.receiveShadow = false; im.matrixAutoUpdate = false; im.instanceMatrix.setUsage(THREE.DynamicDrawUsage); grp.add(im); }
    imA.name = 'buom:trai'; imB.name = 'buom:phai';
    // mỗi con: khóm đầu (hai phần ba trên thảm cỏ, còn lại trên sườn núi), các khóm quanh đó làm nhà
    for (let i = 0; i < n; i++) {
      const src = nui.length && i % 3 === 2 ? nui : phang, a0 = src[Math.floor(((i + 0.5) / n) * src.length + rn() * 7) % src.length], nha = [a0];
      for (let k = 0, t = 0; nha.length < 9 && t < 400; t++) { const q = NEO[(k = (k + 1 + Math.floor(rn() * NEO.length)) % NEO.length)]; if (q !== a0 && Math.hypot(q.x - a0.x, q.z - a0.z) < CFG.nha && Math.abs(q.y - a0.y) < 3) nha.push(q); }
      const b = { nha, a: a0, x: a0.x, y: a0.y + a0.h, z: a0.z, vx: 0, vy: 0, vz: 0, tx: 0, ty: 0, tz: 0, seDau: false, dau: 1, cho: rn() * 4, ph: rn() * TAU, v: CFG.tocDo[0] + rn() * (CFG.tocDo[1] - CFG.tocDo[0]), f: CFG.nhip[0] + rn() * (CFG.nhip[1] - CFG.nhip[0]), s: CFG.sai * (0.85 + rn() * 0.3), yaw: rn() * TAU };
      B.push(b);
    }
    scene.add(grp); S.so = n; S.credit = CREDIT; S.con = B;   // con: từng con bướm (đọc chỗ đang bay khi gỡ lỗi)
    S.show = (on) => { S.shown = !!on; grp.visible = S.shown; S.credit = S.shown ? CREDIT : null; };
  }

  function buoc(dt, t) {
    const dem = G.denDem && G.denDem.dem ? G.denDem.dem.value : 0, ngu = dungYen || dem > 0.55;
    if (Math.abs(dem - demCu) > 0.01) { demCu = dem; mat.color.setScalar(0.95 - 0.6 * dem); }
    for (let i = 0; i < B.length; i++) {
      const b = B[i];
      let phi, nghieng = 0;
      if (b.dau) {
        b.cho -= dt;
        if (b.cho <= 0 && !ngu) { b.dau = 0; dich(b, false); }
        phi = dungYen ? 0.9 : 1.02 + 0.3 * Math.sin(t * 1.5 + b.ph);                         // đậu: cánh dựng, khép mở chậm
      } else {
        const dx = b.tx - b.x, dy = b.ty - b.y, dz = b.tz - b.z, d = Math.hypot(dx, dy, dz);
        if (d < 0.14) {
          if (b.seDau) { b.dau = 1; b.cho = CFG.dau[0] + rn() * (CFG.dau[1] - CFG.dau[0]); b.vx = b.vy = b.vz = 0; b.x = b.tx; b.y = b.ty; b.z = b.tz; }
          else dich(b, ngu || rn() < 0.3);
        } else {
          const k = Math.min(1, dt * (d < 0.6 ? 6 : 2.6)), v = (b.v * (b.seDau && d < 0.6 ? 0.45 : 1)) / d;
          b.vx += (dx * v - b.vx) * k; b.vy += (dy * v - b.vy) * k; b.vz += (dz * v - b.vz) * k;
          b.x += b.vx * dt; b.y += (b.vy + (d > 0.6 ? Math.sin(t * 6.3 + b.ph) * 0.22 : 0)) * dt; b.z += b.vz * dt;   // bay dập dờn
          if (b.vx * b.vx + b.vz * b.vz > 1e-4) b.yaw = Math.atan2(b.vx, b.vz);
        }
        phi = 0.25 + 1.0 * Math.sin(t * TAU * b.f + b.ph); nghieng = -0.3;                    // bay: vỗ cánh, đầu hơi ngẩng
      }
      dummy.position.set(b.x, b.y, b.z); dummy.scale.setScalar(b.s);
      dummy.rotation.set(nghieng, b.yaw, phi, 'YXZ'); dummy.updateMatrix(); imA.setMatrixAt(i, dummy.matrix);
      dummy.rotation.set(nghieng, b.yaw, -phi, 'YXZ'); dummy.updateMatrix(); imB.setMatrixAt(i, dummy.matrix);
    }
    imA.instanceMatrix.needsUpdate = true; imB.instanceMatrix.needsUpdate = true;
  }

  G.onUpdate((dt, t) => {
    now = t || 0;
    if (S.state === 'ready') {
      if (!S.shown) return;
      const gan = Math.hypot(Math.max(K.x0 - cp.x, 0, cp.x - K.x1), Math.max(K.z0 - cp.z, 0, cp.z - K.z1)) < CFG.xa;
      grp.visible = gan;
      if (gan) buoc(Math.min(dt || 0, 0.05), now);
      return;
    }
    if (S.state !== 'idle' || now < next) return;
    const conn = navigator.connection;
    if (conn && conn.saveData) { S.state = 'skipped'; return; }                              // máy bật "tiết kiệm dữ liệu"
    S.state = 'loading';
    new THREE.TextureLoader().load(CFG.url, (tex) => {
      try { dung(tex); S.state = 'ready'; } catch (e) { S.state = 'failed'; S.error = (e && e.message) || String(e); console.warn('[bướm] không dựng được: ' + S.error); }
    }, undefined, () => { S.state = 'failed'; S.error = 'không tải được ảnh cánh'; console.warn('[bướm] không tải được ' + CFG.url + ' — vườn không có bướm'); });
  }, 58);
}
