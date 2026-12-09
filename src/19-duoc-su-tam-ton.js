// =====================================================================
//  ĐIỆN DƯỢC SƯ — TAM TÔN, LƯ HƯƠNG, ĐỈNH ĐỒNG, SEN HỒ LƯU LY BẰNG MÔ HÌNH 3D; MÁI NGÓI LƯU LY (2026-12-09)
//  Chủ chùa: "thiết kế không gian và quang cảnh điện dược sư cho tôi, dùng GLB cho tôi nhé" → chọn "Bộ khuyên dùng + 4a". Năm tệp mô hình, mỗi tệp hai bản
//  (máy tính / -nhe cho máy cảm ứng, đồ hoạ thấp, máy đã ghi nhớ là yếu trong 7 ngày; cũng là bản dùng khi thử lại sau khi bản nét tải hỏng):
//   - duoc-su-tuong(-nhe).glb  "長福寺薬師如来坐像 Yakushi Nyorai at Chofuku-ji" của TerraPictures, CC BY 4.0: tượng Phật Dược Sư ngồi, tay trái nâng bình thuốc,
//                              lọng thếp vàng trên đầu. Đặt lên bệ tượng của lầu bát giác (W.ext.duocSu.seat), cao 2,42 m tính cả lọng (như tượng dựng bằng mã).
//   - bo-tat-dung(-nhe).glb    "1997.11 Standing Bodhisattva" của Bảo tàng Nghệ thuật Cleveland, CC0: dùng hai lần làm Bồ Tát NHẬT QUANG (bên trái Phật, +x của lầu,
//                              nhuộm vàng ấm, đĩa mặt trời đỏ sau đầu) và NGUYỆT QUANG (bên phải, lật đối xứng, nhuộm bạc xanh, đĩa mặt trăng bạc), đứng trên đài sen
//                              dựng bằng mã, hơi xoay vào giữa.
//   - lu-men-lam(-nhe).glb     "Ding censer with an openwork cover" của Virtual Museums of Małopolska, CC0: lư hương men lam nắp vàng chạm thủng trên hương án
//                              dựng bằng mã, giữa bàn thờ và bồ đoàn.
//   - dinh-dong(-nhe).glb      "Chinese Incense Burner-LowPory-Material test" của chiwei, CC BY 4.0: đỉnh đồng xanh ba chân cắm ba nén hương, thay đỉnh dựng
//                              bằng mã giữa sân (lưới 'dsv:dinh' của 19-duoc-su-vien.js, chỗ đặt ở W.duocSuVien.dinh).
//   (Tác giả, giấy phép của từng tệp đọc từ asset.extras của tệp Sketchfab tải về; tệp trong assets/ ghi lại ở asset.copyright.)
//   - sen-ho(-nhe).glb         dùng lại tệp sen của hồ vườn sau ("Lotus" của yinhu, CC BY 4.0): thay sen dựng bằng mã ('dsv:sen') trong hai hồ Lưu Ly (W.duocSuVien.sen).
//  Lệnh chuyển tệp: tests-local/quan-am-tools/LENH-DIEN-DUOC-SU.md.
//  - Tải lần lượt từng tệp khi người chơi vào trong CFG.near mét quanh lầu (qua W.ext.taiGLB của 18-ban-tho-quet.js nếu có). Máy bật "tiết kiệm dữ liệu" thì không tải.
//  - Tệp nào lỗi thì riêng phần ấy giữ bản dựng bằng mã (tượng Phật, đỉnh, sen) hoặc không có (hai Bồ Tát, lư hương: chỉ hiện khi tải được), một dòng console.warn;
//    lỗi tải thử lại một lần sau 45 giây bằng bản nhẹ; lỗi import / mô hình hỏng thì không thử lại.
//  - Vật cản: đài sen hai Bồ Tát, hương án thêm vào lúc tải xong (G.nav.built = false để đồ thị dẫn đường dựng lại). Đỉnh dùng vật cản của bệ đá sẵn có.
//  - MÁI NGÓI LƯU LY: duocSuMaiLuuLy(G, mat) được lầu bát giác gọi (O.mai của 17-dien-phu.js → 17-dia-tang-dien.js) với vật liệu của toà mô hình: chỗ nào cao hơn
//    3,9 m mà màu đỉnh xám tối, ít sắc (ngói, bờ nóc) thì đổi sang xanh lưu ly, giữ độ sáng tối của từng viên; gỗ đỏ, vàng, đá không đổi.
//    Bật / tắt: W.duocSuTamTon.maiLuuLy(true | false) (một uniform, không dựng lại shader).
//  - Ghi công: bảng Lễ của Điện Dược Sư (W.ext.duocSu.credits) và cuối bảng Cài đặt, mỗi mô hình đang hiện một đoạn; CC0 ghi "Giấy phép CC0".
//  - Trạng thái: W.duocSuTamTon = { items: { phat, botat, lu, dinh, sen: { state: 'idle' | 'loading' | 'ready' | 'failed' | 'skipped', url, error, tris, show(bool) } },
//    maiLuuLy(bool) }.
// =====================================================================
function duocSuMaiLuuLy(G, mat) {
  if (!mat) return mat;
  const W = G.world || {}, U = W.maiLuuLyU || (W.maiLuuLyU = { value: 1 });
  const truoc = mat.onBeforeCompile, khoa = mat.customProgramCacheKey;
  // 2026-12-09 (lần hai): lầu lên đứng trên đỉnh núi Lưu Ly (DS_SITE.lau.oy = 11): ngưỡng độ cao của mái tính từ NỀN toà (vLlP là toạ độ thế giới)
  const Y0 = typeof DS_SITE !== 'undefined' && DS_SITE.lau && Number.isFinite(+DS_SITE.lau.oy) ? +DS_SITE.lau.oy : 0, y1 = (3.9 + Y0).toFixed(2), y2 = (4.3 + Y0).toFixed(2);
  // Màu đỉnh của tệp lầu là màu tuyến tính: ngói độ sáng 0,03–0,1, độ đậm 0,2–0,35; gỗ đỏ độ đậm 0,9; vàng 0,8; đá sáng 0,3 (đo bằng thống kê màu theo độ cao).
  // Màu lưu ly (tuyến tính) nhân theo độ sáng gốc của viên ngói nên các lớp ngói, rãnh, bờ nóc vẫn đọc được.
  const FS = `#include <color_fragment>
	if ( uLuuLy > 0.0 && vLlP.y > ${y1} ) {
		vec3 c0 = diffuseColor.rgb;
		float mx = max( c0.r, max( c0.g, c0.b ) ), mn = min( c0.r, min( c0.g, c0.b ) );
		float dam = ( mx - mn ) / max( mx, 1e-4 ), sang = dot( c0, vec3( 0.2126, 0.7152, 0.0722 ) );
		float w = uLuuLy * ( 1.0 - smoothstep( 0.38, 0.6, dam ) ) * ( 1.0 - smoothstep( 0.15, 0.22, sang ) ) * smoothstep( ${y1}, ${y2}, vLlP.y );
		diffuseColor.rgb = mix( c0, vec3( 0.03, 0.10, 0.34 ) * clamp( sang / 0.075, 0.45, 1.5 ), w );
	}`;
  mat.onBeforeCompile = (sh, r) => {
    if (typeof truoc === 'function') truoc(sh, r);
    if (sh.vertexShader.indexOf('#include <project_vertex>') < 0 || sh.fragmentShader.indexOf('#include <color_fragment>') < 0) return; // chương trình lạ: để nguyên
    sh.uniforms.uLuuLy = U;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vLlP;')
      .replace('#include <project_vertex>', '#include <project_vertex>\n\tvLlP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLlP;\nuniform float uLuuLy;')
      .replace('#include <color_fragment>', FS);
  };
  mat.customProgramCacheKey = () => (typeof khoa === 'function' ? khoa.call(mat) + '|' : '') + 'luu-ly-1-' + y1;
  mat.needsUpdate = true;
  return mat;
}

function installDuocSuTamTon(G) {
  const { THREE, util: U, world: W, scene } = G;
  if (!W || !G.onUpdate || W.duocSuTamTon) return;
  const D = W.ext && W.ext.duocSu, LBG = W.lauBatGiac, V = W.duocSuVien, GB = G.build, col = G.collide;
  const LAU = !!(D && D.statue && D.seat && LBG && LBG.chu === 'duoc-su' && LBG.site);  // tam tôn, lư hương: chỉ khi điện Dược Sư là lầu bát giác
  const DINH = !!(V && V.dinh), SEN = !!(V && V.sen && V.sen.pads && V.sen.pads.length && V.ho && V.ho.length);
  const UL = W.maiLuuLyU || (W.maiLuuLyU = { value: 1 });
  const T = (W.duocSuTamTon = { items: {}, maiLuuLy: (on) => { UL.value = on === false ? 0 : 1; } });
  if (!LAU && !DINH && !SEN) return;
  const PI = Math.PI, TAU = PI * 2, BY = 'https://creativecommons.org/licenses/by/4.0/', CC0 = 'https://creativecommons.org/publicdomain/zero/1.0/';
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low);

  const CFG = {
    near: 60,            // m quanh lầu (hoặc quanh đỉnh khi không có lầu): vào trong chừng này thì bắt đầu tải, lần lượt từng tệp
    xa: 140,             // m: máy quay xa hai hồ hơn chừng này thì ẩn sen mô hình
    retryAfter: 45,      // giây
    // cao: đáy tượng → đỉnh lọng (mặt ở 0,6 chiều cao, đầu ở 0,66); ngồi trên đài sen dựng bằng mã (dai) cho mặt cao hơn bàn thờ và tượng chính lớn hơn hai Bồ Tát đứng:
    // mặt ở khoảng 2,3 m trên sàn, đỉnh lọng 4,7 m (lòng giếng trời giữa lầu thông lên tầng hai). Rộng 0,59 × cao = 1,6 m, sâu 0,92 m (bệ cũ rộng 2,4 m, sâu 1,5 m).
    phat: { url: 'assets/mo-hinh/duoc-su-tuong-nhe.glb', urlHi: 'assets/mo-hinh/duoc-su-tuong.glb', cao: 2.7, dai: { cao: 0.34, r: 0.74 }, minTris: 15000,
      // quầng sáng lớn của điện (17-dia-tang-dien.js đặt ngang đầu tượng) hạ xuống trước bệ như Điện Địa Tạng cũ: không loá mặt tượng
      hallGlow: { y: -0.05, z: 1.35, r: 1.5, c: [0.5, 0.36, 0.16] } },
    // hai Bồ Tát: so với tâm lầu (x sang bên trái Phật, z ra cửa); de: đài sen cao; quay: xoay vào giữa (rad); dau: tâm đầu trong hệ của tệp (cao 1), đo bằng do.mjs
    botat: { url: 'assets/mo-hinh/bo-tat-dung-nhe.glb', urlHi: 'assets/mo-hinh/bo-tat-dung.glb', cao: 1.95, x: 2.45, z: -2.3, de: 0.32, deR: 0.42, va: 0.48, quay: 0.21,
      dau: [-0.01, 0.92, -0.07], dia: { lui: 0.34, r: 0.3 }, minTris: 5000 },
    lu: { url: 'assets/mo-hinh/lu-men-lam-nhe.glb', urlHi: 'assets/mo-hinh/lu-men-lam.glb', cao: 0.46, z: 0.1, an: [0.56, 0.55, 0.42], minTris: 3000 }, // an: hương án rộng × cao × sâu
    dinh: { url: 'assets/mo-hinh/dinh-dong-nhe.glb', urlHi: 'assets/mo-hinh/dinh-dong.glb', cao: 2.2, quay: PI / 2, minTris: 3000 }, // quay: hai quai sang hai bên người đứng nhìn vào điện
    sen: { url: 'assets/mo-hinh/sen-ho-nhe.glb', urlHi: 'assets/mo-hinh/sen-ho.glb', padY: 0.02, padRelief: 0.03, padWide: 1.12, nu: 8, dai: 5, cao: 8, stem: [0.38, 0.52, 0.2] },
  };
  // Vật liệu (như 17-dia-tang-quet.js): có bản đồ phản chiếu "phòng ấm" (W.banTho.envTex, 18-ban-tho.js) thì bán kim loại; col nhân ảnh màu, glow: ảnh màu tự sáng nhẹ
  // để phần khuất đèn vẫn đọc được nếp áo. Không có bản đồ ấy: nhám hẳn, env là cường độ ánh trời phản chiếu (19-anh-troi.js) nếu máy có.
  const VL = {
    phat:   { env: { rough: 0.55, metal: 0.45, env: 0.9, col: [1.22, 1.16, 1.08], glow: 0.2 },  no: { rough: 0.8, metal: 0, env: 0.4, col: [1.05, 1.02, 0.98], glow: 0.32 } },
    nhat:   { env: { rough: 0.42, metal: 0.7, env: 1.0, col: [1.34, 1.2, 0.94], glow: 0.14 },   no: { rough: 0.7, metal: 0, env: 0.4, col: [1.0, 0.92, 0.76], glow: 0.3 } },
    nguyet: { env: { rough: 0.42, metal: 0.7, env: 1.0, col: [1.08, 1.16, 1.34], glow: 0.14 },  no: { rough: 0.7, metal: 0, env: 0.4, col: [0.84, 0.9, 1.02], glow: 0.3 } },
    lu:     { env: { rough: 0.35, metal: 0.3, env: 1.0, col: [1.1, 1.1, 1.1], glow: 0.14 },     no: { rough: 0.6, metal: 0, env: 0.4, col: [1, 1, 1], glow: 0.26 } },
    dinh:   { no: { rough: 0.62, metal: 0.3, env: 0.5, col: [1, 1, 1], glow: 0.04 } },          // ngoài trời: không dùng bản đồ phòng ấm
  };
  const CR = {
    phat: { text: 'Tượng Đức Phật Dược Sư trong Điện Dược Sư là mô hình 3D "長福寺薬師如来坐像 Yakushi Nyorai at Chofuku-ji" của TerraPictures trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (giảm số mặt, thu nhỏ ảnh bề mặt, chỉnh vật liệu).',
      href: 'https://sketchfab.com/3d-models/yakushi-nyorai-at-chofuku-ji-701eb01e1f494d29a2e8466b47c191fb', licence: BY },
    botat: { text: 'Hai tượng Bồ Tát Nhật Quang và Nguyệt Quang hai bên Đức Phật Dược Sư dùng mô hình 3D "1997.11 Standing Bodhisattva" của Bảo tàng Nghệ thuật Cleveland (Cleveland Museum of Art) trên Sketchfab, giấy phép CC0 (tặng vào phạm vi công cộng), đã chỉnh sửa cho vừa trò chơi (giảm số mặt, thu nhỏ ảnh bề mặt, nhuộm vàng ấm và bạc xanh, một tượng lật đối xứng, thêm đài sen và đĩa nhật nguyệt).',
      href: 'https://sketchfab.com/3d-models/199711-standing-bodhisattva-1a57a0d6609145b486ed5b1d3e9ec7fb', licence: CC0, giayPhep: 'Giấy phép CC0' },
    lu: { text: 'Lư hương men lam trước bàn thờ Điện Dược Sư là mô hình 3D "Ding censer with an openwork cover" của Virtual Museums of Małopolska (Bảo tàng ảo Małopolska) trên Sketchfab, giấy phép CC0 (tặng vào phạm vi công cộng), đã chỉnh sửa cho vừa trò chơi (giảm số mặt, thu nhỏ ảnh bề mặt).',
      href: 'https://sketchfab.com/3d-models/ding-censer-with-an-openwork-cover-1034cd8e4df5430cb874f012415a43b0', licence: CC0, giayPhep: 'Giấy phép CC0' },
    dinh: { text: 'Đỉnh đồng giữa sân Điện Dược Sư là mô hình 3D "Chinese Incense Burner-LowPory-Material test" của chiwei trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (thu nhỏ ảnh bề mặt, bản nhẹ giảm số mặt).',
      href: 'https://sketchfab.com/3d-models/chinese-incense-burner-lowpory-material-test-69dbb96caea84dcab6ac8fa83af78ff9', licence: BY },
    sen: { text: 'Sen trong hai hồ Lưu Ly ở vườn Dược Sư là mô hình 3D "Lotus" của 寅虎 (yinhu) trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (tách từng phần, giảm số mặt).',
      href: 'https://sketchfab.com/3d-models/lotus-a96bda0564d34674acc0431d32aad81a', licence: BY },
  };
  if (LAU) {
    D.credits = [];
    if (LBG.credit && LBG.credit.text && LBG.credit.text.indexOf('lưu ly') < 0) LBG.credit.text = LBG.credit.text.replace(/\)\.$/, ', mái điện Dược Sư đổi sang ngói lưu ly xanh).');
  }

  // ---------- hệ toạ độ của lầu (như 17-dia-tang-dien.js: gốc tâm lầu trên mặt sân, z ra cửa chính, x sang bên trái Phật) ----------
  const lau = LAU ? new THREE.Group() : null;
  const KL = LAU && +LBG.site.k > 0 ? +LBG.site.k : 1; // 2026-12-09: lầu phóng 1,25 lần (DS_SITE.lau.k): tam tôn, hương án, lư phóng theo cùng hệ
  let FY = 0, seatL = null;
  if (lau) {
    lau.name = 'dsTamTon'; lau.position.set(LBG.site.ox, Number.isFinite(+LBG.site.oy) ? +LBG.site.oy : 0, LBG.site.oz); lau.rotation.y = LBG.site.yaw || 0; lau.scale.setScalar(KL); scene.add(lau); lau.updateMatrixWorld(true); // oy: nền lầu trên đỉnh núi Lưu Ly
    FY = Number.isFinite(+LBG.site.floor) ? +LBG.site.floor / KL : 1.365; // site.floor ở thế giới (đã nhân hệ số phóng của lầu); FY trong hệ lầu
    seatL = lau.worldToLocal(new THREE.Vector3(D.seat.x, D.seat.y, D.seat.z));
  }
  const toW = (x, y, z) => lau.localToWorld(new THREE.Vector3(x, y, z));
  const vatCanHop = (x0, z0, x1, z1, tag) => { // hộp trong hệ lầu → hộp thế giới bao bốn góc
    const p = [toW(x0, 0, z0), toW(x1, 0, z0), toW(x0, 0, z1), toW(x1, 0, z1)];
    col.box(Math.min(...p.map((v) => v.x)), Math.min(...p.map((v) => v.z)), Math.max(...p.map((v) => v.x)), Math.max(...p.map((v) => v.z)), tag);
  };
  // quầng sáng tĩnh (07-fx.js gắn q.fx = { pts, i }); q giữ số gốc để trả lại
  const glowTo = (q, x, y, z, size, r, g, b) => { if (!q || !q.fx) return; q.fx.pts.set(q.fx.i, x, y, z, size, r, g, b, 1); q.fx.pts.commit(); };
  const glowBack = (q) => { if (q) glowTo(q, q.x, q.y, q.z, q.size, q.r, q.g, q.b); };
  // Quầng xanh lưu ly sau lưng Phật (cả tượng dựng bằng mã) và hai quầng nhật / nguyệt (tắt — màu đen — cho tới khi hai Bồ Tát hiện): đẩy vào W.glows trước bước "hiệu ứng"
  const qNhat = LAU ? { x: 0, y: -50, z: 0, size: 0.01, r: 0, g: 0, b: 0, night: true } : null, qNguyet = LAU ? Object.assign({}, qNhat) : null;
  if (LAU && W.glows) {
    const p = toW(seatL.x, seatL.y + 1.25, seatL.z - 0.55);
    W.glows.push({ x: p.x, y: p.y, z: p.z, size: 2.3, r: 0.3, g: 0.5, b: 1.0, night: true }, qNhat, qNguyet);
  }

  // ---------- chung: chuẩn hoá mô hình, đổi vật liệu ----------
  const ani = (() => { try { return Math.min(8, G.renderer.capabilities.getMaxAnisotropy()); } catch (e) { return 1; } })();
  function chuan(gltf, cao) { // nhân bản cảnh (tệp có thể dùng chung), tâm đáy về gốc, co cho vừa chiều cao
    const src = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!src) throw new Error('mô hình không có cảnh');
    const root = src.clone(true); root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    if (!(size.y > 1e-6) || !isFinite(size.x + size.y + size.z)) throw new Error('mô hình rỗng');
    root.position.x -= c.x; root.position.y -= box.min.y; root.position.z -= c.z;
    const g = new THREE.Group(); g.add(root); g.scale.setScalar(cao / size.y);
    return g;
  }
  function vatLieu(root, M, bong, minTris) { // vật liệu của tệp → MeshStandardMaterial riêng; trả số mặt
    const env = M.env && W.banTho && W.banTho.envTex && W.banTho.envTex(), P = env ? M.env : M.no;
    const swap = new Map(), mats = new Set(); let tris = 0;
    const std = (m) => {
      if (!m) return m;
      if (!swap.has(m)) swap.set(m, m.isMeshStandardMaterial ? m.clone() : new THREE.MeshStandardMaterial({ map: m.map || null, color: 0xffffff, side: m.side, transparent: !!m.transparent, alphaTest: m.alphaTest || 0 }));
      return swap.get(m);
    };
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      o.castShadow = !!bong; o.receiveShadow = !!bong;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      o.material = Array.isArray(o.material) ? o.material.map(std) : std(o.material);
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m) mats.add(m);
    });
    if (tris < (minTris || 1)) throw new Error('mô hình quá ít mặt: ' + Math.round(tris));
    let anh = 0;
    for (const m of mats) {
      if (!m.isMeshStandardMaterial) continue;
      m.roughness = P.rough; m.metalness = P.metal; m.roughnessMap = null; m.metalnessMap = null; m.normalMap = null; m.aoMap = null;
      m.color.setRGB(P.col[0], P.col[1], P.col[2]);
      if (m.map && m.map.image) {
        anh++;
        if (m.map.anisotropy !== ani) { m.map.anisotropy = ani; m.map.needsUpdate = true; }
        m.emissive.setHex(0xffffff); m.emissiveMap = m.map; m.emissiveIntensity = P.glow;
        try { G.renderer.initTexture(m.map); } catch (e) { /* lần vẽ đầu tự đẩy ảnh lên */ }
      }
      if (env) { m.envMap = env; m.envMapIntensity = P.env; if (W.banTho.envMats) W.banTho.envMats.push(m); } // 18-ban-tho.js gán lại khi khôi phục ngữ cảnh WebGL
      else m.envMapIntensity = P.env;
      m.needsUpdate = true;
    }
    if (!anh) throw new Error('mô hình không có ảnh bề mặt'); // GLTFLoader nuốt lỗi giải mã ảnh: tượng trơn thì thà giữ bản cũ
    return Math.round(tris);
  }
  const ghiCong = (it, cr, on) => { it.credit = on ? cr : null; if (LAU && D.credits && (it === T.items.phat || it === T.items.botat || it === T.items.lu)) { const k = D.credits.indexOf(cr); if (on && k < 0) D.credits.push(cr); if (!on && k >= 0) D.credits.splice(k, 1); } };

  // ---------- từng phần ----------
  const MUC = [];
  if (LAU) MUC.push(
    { ten: 'phat', cfg: CFG.phat, dat(gltf, it) { // tượng Phật Dược Sư trên đài sen, đặt lên bệ cũ
      const C = CFG.phat, A = C.dai, g0 = chuan(gltf, C.cao); it.tris = vatLieu(g0, VL.phat, false, C.minTris);
      const g = new THREE.Group(); g.name = 'dsTamTon:phat';
      g0.position.set(seatL.x, seatL.y + A.cao - 0.01, seatL.z); g.add(g0);
      const B = U.batch(), PET = new THREE.SphereGeometry(1, 8, 6), x = seatL.x, y = seatL.y, z = seatL.z;
      GB.cyl(B, x, y + 0.05, z, A.r - 0.02, A.r, 0.1, 0x5a1a14, 8);                       // bệ bát giác gỗ son
      GB.cyl(B, x, y + 0.11, z, A.r - 0.05, A.r - 0.02, 0.03, 0xa88446, 8);               // nẹp vàng
      GB.cyl(B, x, y + 0.17, z, A.r - 0.2, A.r - 0.1, 0.1, 0x8a2a20, 16);                 // thân đài
      for (const [n, rr, yy, s] of [[18, A.r - 0.1, 0.2, 0.13], [14, A.r - 0.2, 0.27, 0.12]]) for (let k = 0; k < n; k++) { // hai vòng cánh sen
        const a = ((k + (yy > 0.25 ? 0.5 : 0)) / n) * TAU; B.add(PET, k % 2 ? 0xc89a50 : 0xb8873e, { p: [x + Math.cos(a) * rr, y + yy, z + Math.sin(a) * rr], s: [s, s * 0.8, s] });
      }
      GB.cyl(B, x, y + A.cao - 0.025, z, A.r - 0.16, A.r - 0.14, 0.05, 0xa88446, 16);    // mặt đài
      const dai = B.mesh(G.mats.vc, { cast: false, receive: true }); dai.name = 'dsTamTon:dai-sen-phat'; g.add(dai);
      PET.dispose();
      lau.add(g); g.updateMatrixWorld(true);
      const hq = D.hallGlow, H = CFG.phat.hallGlow, hp = toW(seatL.x, seatL.y + H.y, seatL.z + H.z);
      const old = D.statue.children.slice();
      it.show = (on) => { g.visible = !!on; D.statue.visible = !on; if (on) glowTo(hq, hp.x, hp.y, hp.z, H.r, H.c[0], H.c[1], H.c[2]); else glowBack(hq); ghiCong(it, CR.phat, !!on); };
      it.show(true);
      for (const o of old) o.traverse((n) => { if (n.geometry) n.geometry.dispose(); }); // trả bộ nhớ đồ hoạ của tượng cũ; hiện lại thì Three.js tự đẩy lên lại
    } },
    { ten: 'botat', cfg: CFG.botat, dat(gltf, it) { // Nhật Quang (+x, bên trái Phật), Nguyệt Quang (−x, lật đối xứng)
      const C = CFG.botat, grp = new THREE.Group(); grp.name = 'dsTamTon:bo-tat';
      const B = U.batch(), PET = new THREE.SphereGeometry(1, 8, 6);
      const DIA = new THREE.CircleGeometry(C.dia.r, 40), VANH = new THREE.TorusGeometry(C.dia.r, 0.022, 6, 48);
      const mNhat = new THREE.MeshBasicMaterial({ color: 0xff6a2e, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
      const mNguyet = new THREE.MeshBasicMaterial({ color: 0xdfe9ff, side: THREE.DoubleSide, transparent: true, opacity: 0.9 });
      const mVanh = new THREE.MeshStandardMaterial({ color: 0xd8b060, metalness: 0.6, roughness: 0.4, emissive: 0x4a3410 });
      let tris = 0; const glows = [];
      for (const ben of [1, -1]) {
        const g = chuan(gltf, C.cao); tris += vatLieu(g, ben > 0 ? VL.nhat : VL.nguyet, false, C.minTris);
        if (ben < 0) g.scale.x *= -1; // Nguyệt Quang: lật đối xứng (three tự đảo mặt trước khi định thức âm)
        const x = ben * C.x, z = C.z, y = FY + C.de;
        const t = new THREE.Group(); t.position.set(x, y, z); t.rotation.y = -ben * C.quay; t.add(g);
        const dp = new THREE.Vector3(ben * C.dau[0] * C.cao, C.dau[1] * C.cao, C.dau[2] * C.cao - C.dia.lui); // đĩa sau đầu
        const d = new THREE.Mesh(DIA, ben > 0 ? mNhat : mNguyet); d.position.copy(dp); t.add(d);
        const v = new THREE.Mesh(VANH, mVanh); v.position.copy(dp); t.add(v);
        grp.add(t);
        // đài sen dựng bằng mã: bệ bát giác gỗ son viền vàng, vòng cánh sen, mặt đài
        GB.cyl(B, x, FY + 0.05, z, C.deR + 0.06, C.deR + 0.1, 0.1, 0x5a1a14, 8);
        GB.cyl(B, x, FY + 0.115, z, C.deR + 0.02, C.deR + 0.06, 0.03, 0xa88446, 8);
        GB.cyl(B, x, FY + 0.17, z, C.deR - 0.1, C.deR - 0.02, 0.08, 0x8a2a20, 12);
        for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU; B.add(PET, k % 2 ? 0xc89a50 : 0xb8873e, { p: [x + Math.cos(a) * (C.deR - 0.06), FY + 0.25, z + Math.sin(a) * (C.deR - 0.06)], s: [0.1, 0.08, 0.1] }); }
        GB.cyl(B, x, FY + C.de - 0.02, z, C.deR - 0.08, C.deR - 0.06, 0.04, 0xa88446, 16);
        const w = toW(x, 0, z); col.circle(w.x, w.z, C.va * KL, 'statue');
        grp.updateMatrixWorld(true);                                     // grp chưa vào lầu: localToWorld cho toạ độ trong hệ lầu, rồi toW ra thế giới
        const gl = t.localToWorld(dp.clone()), gp = toW(gl.x, gl.y, gl.z);
        glows.push([ben > 0 ? qNhat : qNguyet, gp, ben > 0 ? [1, 0.45, 0.16] : [0.62, 0.78, 1]]);
      }
      const de = B.mesh(G.mats.vc, { cast: false, receive: true }); de.name = 'dsTamTon:dai-sen'; grp.add(de);
      PET.dispose();
      lau.add(grp); grp.updateMatrixWorld(true);
      G.nav.built = false;
      it.tris = tris;
      it.show = (on) => { grp.visible = !!on; for (const [q, p, c] of glows) if (on) glowTo(q, p.x, p.y, p.z, 0.9, c[0], c[1], c[2]); else glowBack(q); ghiCong(it, CR.botat, !!on); };
      it.show(true);
    } },
    { ten: 'lu', cfg: CFG.lu, dat(gltf, it) { // hương án + lư men lam giữa bàn thờ và bồ đoàn
      const C = CFG.lu, [w, h, d] = C.an, grp = new THREE.Group(); grp.name = 'dsTamTon:lu';
      const g = chuan(gltf, C.cao); it.tris = vatLieu(g, VL.lu, false, C.minTris);
      g.position.set(0, FY + h, C.z); grp.add(g);
      const B = U.batch();
      GB.box(B, 0, FY + h - 0.03, C.z, w, 0.06, d, 0x5a1a14); GB.box(B, 0, FY + h - 0.065, C.z, w + 0.03, 0.012, d + 0.03, 0xa88446);           // mặt án, nẹp vàng
      GB.box(B, 0, FY + h - 0.13, C.z, w - 0.06, 0.1, d - 0.06, 0x4a1510); GB.box(B, 0, FY + h - 0.13, C.z + d / 2 - 0.028, w - 0.16, 0.05, 0.006, 0xa88446); // yếm, chỉ vàng
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) GB.box(B, sx * (w / 2 - 0.05), FY + (h - 0.16) / 2, C.z + sz * (d / 2 - 0.05), 0.06, h - 0.16, 0.06, 0x5a1a14); // bốn chân
      GB.box(B, 0, FY + 0.06, C.z, w - 0.04, 0.03, d - 0.04, 0x4a1510);                                                                        // thanh giằng
      const an = B.mesh(G.mats.vc, { cast: false, receive: true }); an.name = 'dsTamTon:huong-an'; grp.add(an);
      lau.add(grp); grp.updateMatrixWorld(true);
      vatCanHop(-w / 2 - 0.02, C.z - d / 2 - 0.02, w / 2 + 0.02, C.z + d / 2 + 0.02, 'altar');
      G.nav.built = false;
      it.show = (on) => { grp.visible = !!on; ghiCong(it, CR.lu, !!on); };
      it.show(true);
    } });
  if (DINH) MUC.push({ ten: 'dinh', cfg: CFG.dinh, dat(gltf, it) { // đỉnh đồng giữa sân (bệ đá và vật cản của 19-duoc-su-vien.js giữ nguyên)
    const dd = V.dinh, g = chuan(gltf, CFG.dinh.cao); it.tris = vatLieu(g, VL.dinh, true, CFG.dinh.minTris);
    g.name = 'dsTamTon:dinh'; g.position.set(dd.x, dd.y, dd.z); g.rotation.y = CFG.dinh.quay; scene.add(g); g.updateMatrixWorld(true);
    const code = dd.luoi ? scene.getObjectByName(dd.luoi) : null;
    it.show = (on) => { g.visible = !!on; if (code) code.visible = !on; ghiCong(it, CR.dinh, !!on); };
    it.show(true);
  } });
  if (SEN) MUC.push({ ten: 'sen', cfg: CFG.sen, dat(gltf, it, small) { // sen mô hình trong hai hồ Lưu Ly (cách làm như 19-sen-cam-lo.js)
    const C = CFG.sen, SV = V.sen, WY = +SV.y || 0, root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const part = (name) => {
      const o = root.getObjectByName(name);
      if (!o || !o.isMesh || !o.geometry || !o.geometry.attributes.position) throw new Error('mô hình thiếu lưới "' + name + '"');
      const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld);
      if (!g.attributes.color) throw new Error('lưới "' + name + '" không có màu đỉnh');
      if (!g.attributes.normal) g.computeVertexNormals();
      for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'color') g.deleteAttribute(k);
      g.computeBoundingBox(); g.computeBoundingSphere();
      return g;
    };
    const gLa = part('la'), gHoa = part('hoa'), gNu = part('nu'), gDai = part('dai');
    const gThan = new THREE.CylinderGeometry(0.8, 1, 1, 5, 1, true); gThan.translate(0, 0.5, 0);
    { const c = new THREE.Color().setRGB(C.stem[0], C.stem[1], C.stem[2], THREE.SRGBColorSpace), n = gThan.attributes.position.count, a = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const k = 0.8 + 0.25 * gThan.attributes.position.getY(i); a[i * 3] = c.r * k; a[i * 3 + 1] = c.g * k; a[i * 3 + 2] = c.b * k; }
      gThan.setAttribute('color', new THREE.BufferAttribute(a, 3)); gThan.deleteAttribute('uv'); }
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    const r = U.rng ? U.rng(6203) : Math.random, rr = (a, b) => a + (b - a) * r();
    const pads = SV.pads, nH = Math.min(SV.hoa | 0, pads.length), nua = small ? 0.5 : 1;
    const nNu = Math.min(Math.round(C.nu * nua), Math.max(0, pads.length - nH)), nDai = Math.min(Math.round(C.dai * nua), Math.max(0, pads.length - nH - nNu));
    const L = [], H = [], N = [], Dg = [], S = [];
    const laLo = gLa.boundingBox.min.y, laRelief = Math.max(1e-4, gLa.boundingBox.max.y - laLo);
    for (const p of pads) { const d = 2 * p.r * C.padWide, sy = Math.min(d, C.padRelief / laRelief), k = rr(0.86, 1.12); L.push({ x: p.x, y: WY + C.padY - laLo * sy, z: p.z, sx: d, sy, sz: d, rx: 0, ry: r() * TAU, rz: 0, c: [k, k * rr(0.97, 1.05), k * 0.92] }); }
    const stem = (x, z, h, rad) => S.push({ x, y: WY - 0.04, z, sx: rad, sy: h + 0.04, sz: rad, rx: 0, ry: r() * TAU, rz: 0, c: [1, 1, 1] });
    const beside = (p, d0, d1) => { const a = r() * TAU, d = rr(d0, d1); return [p.x + Math.cos(a) * d, p.z + Math.sin(a) * d]; };
    pads.slice(0, nH).forEach((p, i) => { // hoa: một nửa trắng ngả xanh nhạt (hồ Lưu Ly), một nửa hồng
      const [x, z] = beside(p, 0.08, 0.2), h = rr(0.4, 0.7), d = rr(0.42, 0.56), w = i % 2 ? rr(0.75, 1.0) : rr(0, 0.2);
      H.push({ x, y: WY + h, z, sx: d, sy: d, sz: d, rx: rr(-0.14, 0.14), ry: r() * TAU, rz: rr(-0.14, 0.14), c: i % 2 ? [1 + w * 0.06, 1 + w * 0.5, 1 + w * 0.55] : [1, 1, 1] });
      stem(x, z, h, 0.016);
    });
    pads.slice(nH, nH + nNu).forEach((p) => { const [x, z] = beside(p, 0.08, 0.18), h = rr(0.4, 0.8), s = rr(0.24, 0.32); N.push({ x, y: WY + h, z, sx: s, sy: s, sz: s, rx: rr(-0.16, 0.16), ry: r() * TAU, rz: rr(-0.16, 0.16), c: [1.04, 1.25, 1.2] }); stem(x, z, h, 0.013); });
    pads.slice(nH + nNu, nH + nNu + nDai).forEach((p) => { const [x, z] = beside(p, 0.1, 0.22), h = rr(0.5, 0.75), d = rr(0.2, 0.25), a = r() * TAU, t = rr(0.25, 0.5); Dg.push({ x, y: WY + h, z, sx: d, sy: d, sz: d, rx: Math.cos(a) * t, ry: r() * TAU, rz: Math.sin(a) * t, c: [1, 1, 1] }); stem(x, z, h, 0.016); });
    for (let i = 0, n = Math.round(C.cao * nua); i < n; i++) { const p = pads[pads.length - 1 - i * 2]; if (!p) break; const [x, z] = beside(p, 0.18, 0.34), h = rr(0.35, 0.8), d = rr(0.7, 1.0), k = rr(0.9, 1.1); L.push({ x, y: WY + h, z, sx: d, sy: d, sz: d, rx: rr(-0.22, 0.22), ry: r() * TAU, rz: rr(-0.22, 0.22), c: [k, k, k * 0.95] }); stem(x, z, h, 0.018); }
    const grp = new THREE.Group(); grp.name = 'dsTamTon:sen'; grp.matrixAutoUpdate = false;
    const dm = new THREE.Object3D(), cl = new THREE.Color();
    const batch = (name, geo, list, shadow) => {
      if (!list.length) return 0;
      const im = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((q, i) => { dm.position.set(q.x, q.y, q.z); dm.rotation.set(q.rx, q.ry, q.rz, 'YXZ'); dm.scale.set(q.sx, q.sy, q.sz); dm.updateMatrix(); im.setMatrixAt(i, dm.matrix); im.setColorAt(i, cl.setRGB(q.c[0], q.c[1], q.c[2])); });
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.computeBoundingSphere(); im.castShadow = false; im.receiveShadow = !!shadow; im.matrixAutoUpdate = false; im.name = 'dsTamTon:sen-' + name;
      grp.add(im);
      return list.length * ((geo.index ? geo.index.count : geo.attributes.position.count) / 3);
    };
    it.tris = Math.round(batch('la', gLa, L, true) + batch('hoa', gHoa, H) + batch('nu', gNu, N) + batch('dai', gDai, Dg) + batch('than', gThan, S));
    scene.add(grp); it.grp = grp;
    const code = scene.getObjectByName(SV.luoi || 'dsv:sen');
    it.show = (on) => { it.shown = !!on; grp.visible = it.shown; if (code) code.visible = !it.shown; ghiCong(it, CR.sen, it.shown && !(G.senHo && G.senHo.credit)); };
    it.show(true);
  } });
  for (const m of MUC) T.items[m.ten] = { state: 'idle', url: null, error: null, tris: 0, tries: 0, next: 0, show: null, credit: null };

  // ---------- tải ----------
  let Loader = null, Decoder = null, now = 0, dangTai = false;
  async function lay(url) {
    if (W.ext && typeof W.ext.taiGLB === 'function') return W.ext.taiGLB(url); // 18-ban-tho-quet.js: tải chung, lỗi import gắn e.khongThuLai
    if (!Loader || !Decoder) {
      try {
        const [L, Mo] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]);
        Loader = L.GLTFLoader; Decoder = Mo.MeshoptDecoder || Mo.default;
      } catch (e) { e.khongThuLai = true; throw e; }
      if (!Loader || !Decoder || Decoder.supported === false) { const e = new Error('addon không có GLTFLoader / MeshoptDecoder hoặc máy không chạy được WebAssembly'); e.khongThuLai = true; throw e; }
    }
    const l = new Loader(); l.setMeshoptDecoder(Decoder);
    return l.loadAsync(url);
  }
  async function tai(m) {
    const it = T.items[m.ten];
    it.state = 'loading'; it.tries++; dangTai = true;
    const small = it.tries > 1 || nhe();
    it.url = small ? m.cfg.url : m.cfg.urlHi;
    try {
      let gltf;
      try { gltf = await lay(it.url); } catch (e) { if (e && e.khongThuLai) it.tries = 99; throw e; }
      try { m.dat(gltf, it, small); } catch (e) { it.tries = 99; throw e; }
      it.state = 'ready'; it.error = null;
    } catch (e) {
      it.error = (e && e.message) || String(e);
      if (it.tries < 2) { it.state = 'idle'; it.next = now + CFG.retryAfter; }
      else { it.state = 'failed'; console.warn('[Điện Dược Sư] không tải được mô hình "' + m.ten + '" — giữ bản dựng bằng mã: ' + it.error); }
    }
    dangTai = false;
  }
  const tam = LAU ? { x: LBG.site.ox, z: LBG.site.oz } : DINH ? { x: V.dinh.x, z: V.dinh.z } : { x: (V.ho[0].x0 + V.ho[0].x1) / 2, z: (V.ho[0].z0 + V.ho[0].z1) / 2 };
  const hoT = SEN ? { x: V.ho.reduce((s, h) => s + (h.x0 + h.x1) / 2, 0) / V.ho.length, z: V.ho.reduce((s, h) => s + (h.z0 + h.z1) / 2, 0) / V.ho.length } : null;
  const near2 = CFG.near * CFG.near, xa2 = CFG.xa * CFG.xa, cp = G.camera.position;
  G.onUpdate((dt, t) => {
    now = t || 0;
    const sen = T.items.sen;
    if (sen && sen.grp && sen.shown) { const dx = cp.x - hoT.x, dz = cp.z - hoT.z; sen.grp.visible = dx * dx + dz * dz < xa2; } // xa hồ: khỏi vẽ
    if (dangTai) return;
    const m = MUC.find((q) => T.items[q.ten].state === 'idle' && now >= T.items[q.ten].next);
    if (!m) return;
    const P = G.player; if (!P || !P.pos) return;
    const dx = P.pos.x - tam.x, dz = P.pos.z - tam.z;
    if (dx * dx + dz * dz > near2) return;
    const conn = navigator.connection;
    if (conn && conn.saveData) { for (const q of MUC) if (T.items[q.ten].state === 'idle') T.items[q.ten].state = 'skipped'; return; } // tiết kiệm dữ liệu: giữ bản dựng bằng mã
    tai(m);
  }, 57);

  if (G.events && G.events.on) {
    G.events.on('snapshot:before', () => { const s = T.items.sen; if (s && s.grp && s.shown) s.grp.visible = true; }); // ảnh từ trên cao cho bản đồ 2D
    // ghi công ở cuối bảng Cài đặt: mỗi mô hình đang hiện một đoạn
    G.events.on('ui:settings', (box) => {
      if (!box || !box.appendChild) return;
      for (const m of MUC) {
        const cr = T.items[m.ten].credit; if (!cr) continue;
        const p = U.el('p', 'muted small', cr.text + ' ');
        [['Xem mô hình gốc', cr.href], [cr.giayPhep || 'Giấy phép CC BY 4.0', cr.licence]].forEach(([label, href], i) => {
          const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
          a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px';
          if (i) p.append(' · ');
          p.append(a);
        });
        box.appendChild(p);
      }
    });
  }
}
