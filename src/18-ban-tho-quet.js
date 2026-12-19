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
//  - Trạng thái: W.banTho.quet = { giua: S, tamChan: S, quanAm: S, diaTang: S }, S = { state: 'idle' | 'loading' | 'ready' | 'failed' | 'skipped', url, error, tris, tries, mesh, show(bool) }.
//  2026-12-16 — PHO GIỮA: chủ chùa gửi "the_buddha_statue_in_a_mountain.glb" với lời "thay tượng giữa trong đại hùng bảo điện bằng file này".
//  - Mô hình "The Buddha statue in a mountain" (AshSkag, Sketchfab, CC BY 4.0): Đức Phật ngồi kiết già, tay phải thí vô uý, tay trái đặt trên gối, trên toà sen
//    bốn phần + đế. Lưới thấp (21 nghìn mặt) + ảnh pháp tuyến giữ nếp áo, sóng tóc. Bề mặt gốc là đá phong hoá có rêu → trong điện THẾP VÀNG bằng shader
//    (độ sáng ảnh màu gốc thành độ đậm nhạt của vàng: khe sâu, chỗ rêu hơi sẫm như vàng cũ); CFG.giua.mau = 'goc' để giữ màu đá gốc.
//  - File dựng bằng tests-local/quan-am-tools/phat-tach.mjs + convert.mjs (lệnh ở LENH-TUONG-PHAT-GIUA.md): phat-giua.glb (ảnh 2048 / 1024, ~3,9 MB, máy tính),
//    phat-giua-nhe.glb (1024 / 512, ~1,05 MB, máy cảm ứng / máy yếu / lần thử lại).
//  - Đặt ở tâm toà sen cũ (W.banTho.giua.seat), cao CFG.giua.height (toà sen rộng 1,02 × chiều cao); đầu ở 0,89 chiều cao. Khi hiện: ẩn pho dựng bằng mã
//    (W.banTho.giua.grp, cả toà sen ba hàng cánh), dời cả cụm hào quang (W.banTho.giua.halo) ra sau gáy pho mới, dựng lại bản đồ bóng; ghi công trong Cài đặt.
//  2026-12-16 (lần 2) — TẤM CHẮN SAU LƯNG: chủ chùa gửi "buddha.glb" với lời "thêm tấm chắn đằng sau của file này cho tượng phật hiện tại".
//  - Lấy từ mô hình "Buddha" (Tomas Ibar, Sketchfab, CC BY 4.0) đúng hai phần: tấm hình giọt nước ("tear_shape": nền gỗ nâu sẫm, hoa văn mây xoắn thếp vàng,
//    đỉnh cong ra trước) và hai vòng hào quang đầu + thân ("back_circles"); bỏ tượng, toà sen, đế, bỏ mặt lưng (không ai thấy), gói lại vùng ảnh dùng tới
//    (tests-local/quan-am-tools/phat-tach.mjs --bo-huong --uv-goi, lệnh ở LENH-TUONG-PHAT-GIUA.md): tam-chan-phat.glb (ảnh 1447, 0,93 MB), tam-chan-phat-nhe.glb (1024, 0,48 MB).
//  - Chỉ tải SAU khi pho giữa tải về đã hiện (pho giữa hỏng / bỏ qua → tấm chắn bỏ qua). Đặt: tâm vòng hào quang đầu (0,49 chiều cao tấm) trùng tâm đầu pho giữa,
//    mặt trước phần phẳng ở z tâm toà sen + CFG.tamChan.dz (sau lưng pho, trước vòm vàng z −88,6 khung v2). Cao CFG.tamChan.cao: 6,1 m (lần 3: 6,7) → đỉnh 7,75 m trên phiến đá
//    (dưới đỉnh vòm vàng, dưới bảng hiệu); vì vậy pho giữa hạ từ 5,5 xuống 5,2 m để vòng hào quang (bán kính 0,82 m) ôm đầu cân như mô hình gốc.
//  - Khi tấm chắn hiện: ẩn đĩa hào quang son + vầng cộng màu + quầng của bàn thờ (W.banTho.giua.halo) — vòng của tấm chắn thay chúng. Vật liệu giữ màu gốc
//    (ảnh màu, nhám-kim loại, che khuất, pháp tuyến) + phản chiếu "phòng ấm" của bàn thờ, tự sáng nhẹ ban đêm. Một hàm capNhat() lo mọi bật / tắt (pho, tấm chắn, hào quang).
//  2026-12-16 (lần 3) — chủ chùa hỏi tấm chắn có hợp màu và cỡ với tượng không, rồi bảo "Sửa cả hai":
//  - MÀU: sơn son thếp vàng bằng shader (sonThep): phần kim loại của tấm giọt nước (kênh B ảnh nhám-kim loại = hoa văn mây) và phần gồ của vòng hào quang
//    (u > 0,6 trong ảnh đã gói = vùng vòng; độ gồ = z của ảnh pháp tuyến: viền hạt châu, tia, gờ) → ĐÚNG màu vàng của pho giữa (uniform chung vangU.mau),
//    còn lại (nền gỗ, mặt đĩa hào quang) → sơn son sẫm CFG.tamChan.son; độ đậm nhạt giữ theo độ sáng ảnh gốc. Gỗ nhám ≥ 0,7 cho hết ánh bạc khi nhìn chéo.
//    Pho giữa để 'goc' (màu đá) thì tấm chắn cũng giữ màu gốc.
//  - CỠ: cao 6,1 → 6,7 m (vòng đầu 0,82 → 0,9 m, tấm rộng 4,5 → 5 m); ngả đỉnh ra sau CFG.tamChan.nghieng độ quanh đáy tấm (đỉnh cong ra trước của file
//    không lấn bảng hiệu), tâm vòng đầu vẫn ngang tâm đầu pho giữa. Đỉnh tấm ≈ 8 m trên phiến đá: che búp lửa trên đỉnh vòm vàng (chủ chùa đã được báo trước).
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

  const BT = W.banTho, BEN = (BT && BT.ben) || {}, GIUA = (BT && BT.giua) || null;
  if (!BEN.quanAm && !BEN.diaTang && !(GIUA && GIUA.grp)) return;

  const CFG = {
    near: 45,            // m quanh bàn thờ (tâm hai pho): bắt đầu tải từ sân trước chính điện
    retryAfter: 45,      // giây
    giua: {
      url: 'assets/mo-hinh/phat-giua-nhe.glb', urlHi: 'assets/mo-hinh/phat-giua.glb',
      height: 5.2,       // m, đáy toà sen → đỉnh nhục kế: toà sen bán kính 2,66 m (pho bên mép trong ≈ 3,1 m; lễ vật từ z −82,8), đầu ở 4,63 m (pho cũ 5,08);
                         // 5,5 trước khi có tấm chắn (2026-12-16 lần 2: hạ để vòng hào quang của tấm chắn ôm đầu cân mà đỉnh tấm vẫn dưới đỉnh vòm vàng)
      head: [0, 0.89, -0.13], headBack: -0.241, // tâm đầu và gáy (z sau cùng của đầu) trong hệ của file (cao 1; mặt +z), đo bằng phat-do.mjs
      haloGap: 0.12,     // m: đĩa hào quang đặt sau gáy chừng này
      dz: 0,             // m: dời cả pho tới trước (+) / lui sau (−) so với tâm toà sen cũ
      mau: 'vang',       // 'vang': thếp vàng (shader); 'goc': giữ màu đá phong hoá có rêu của file
      // vàng: màu vàng × clamp(nen + tuongPhan × √(độ sáng tuyến tính của ảnh gốc), 0,2, 1,25); glow: tự sáng theo màu vàng (đêm × 1,5)
      vang: { mau: 0xe5bf69, nen: 0.55, tuongPhan: 1.05, rough: 0.42, metal: 0.9, env: 1.0, glow: 0.05, roughNoEnv: 0.7 },
      goc: { col: [1.05, 1.05, 1.05], rough: 0.86, metal: 0.15, env: 0.4, glow: 0.08 },
      minTris: 15000,
    },
    tamChan: {
      url: 'assets/mo-hinh/tam-chan-phat-nhe.glb', urlHi: 'assets/mo-hinh/tam-chan-phat.glb',
      cao: 6.7,          // m (đỉnh = tâm đầu + 0,51 × cao ≈ 8 m trên phiến đá; vòng đầu bán kính 0,135 × cao ≈ 0,9 m; tấm rộng nhất 0,74 × cao ≈ 5 m); 6,1 trước lần 3
      nghieng: 4,        // độ: ngả đỉnh ra sau quanh đáy tấm (đỉnh file cong ra trước 0,1275 × cao so với mặt phẳng)
      vong: 0.49,        // tâm vòng hào quang đầu, phần chiều cao tấm (hệ của file: cao 1, gốc = tâm đáy, mặt +z) — đo trên ảnh xem trước có lưới
      matTruoc: -0.055,  // z mặt trước phần phẳng (dưới chỗ uốn ở 0,7 chiều cao) trong hệ của file
      dz: -1.85,         // m: mặt trước phần phẳng ở z tâm toà sen + dz (lưng pho ≈ −1,72, gáy −1,25; vòm vàng −2,6)
      mat: { env: 1.0, glow: 0.06, spec: 0.2 }, // phản chiếu phòng ấm (× 1,25 đêm); tự sáng theo màu đã tô (× 1,5 đêm); spec = specularFactor của file gốc
      // sơn son thếp vàng (bỏ qua khi CFG.giua.mau 'goc'): vàng = vangU.mau (màu pho giữa) × clamp(vangNen + vangTuongPhan × √độ sáng ảnh gốc, 0,2, 1,25);
      // son = son × clamp(sonNen + sonTuongPhan × √độ sáng, 0,1, sonMax); kim: ngưỡng smoothstep kênh kim loại (tấm giọt nước);
      // go: ngưỡng smoothstep z pháp tuyến (vòng hào quang, u > vongU); nhamGo: độ nhám tối thiểu của nền gỗ; kim loại / độ nhám phần vàng lấy của pho giữa
      son: { mau: 0x5a1a10, sonNen: 0.45, sonTuongPhan: 2.0, sonMax: 1.3, vangNen: 0.5, vangTuongPhan: 0.9, kim: [0.25, 0.6], go: [0.93, 0.8], vongU: 0.6, nhamGo: 0.7 },
      minTris: 400,
    },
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
    { key: 'giua', text: 'Tượng Phật ở giữa bàn thờ Chính điện là mô hình 3D "The Buddha statue in a mountain" của AshSkag trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (thu nhỏ ảnh bề mặt, bỏ ảnh nhám-kim loại' + (CFG.giua.mau === 'goc' ? ').' : ', thếp vàng khi vẽ).'),
      href: 'https://sketchfab.com/3d-models/the-buddha-statue-in-a-mountain-53d144d6c081439f9aa5dc1b753ce1ce', licence: 'https://creativecommons.org/licenses/by/4.0/' },
    { key: 'tamChan', text: 'Tấm chắn hình giọt nước và vòng hào quang sau lưng tượng Phật giữa bàn thờ Chính điện lấy từ mô hình 3D "Buddha" của Tomas Ibar trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (chỉ giữ tấm chắn, bỏ mặt lưng, gói lại và nén ảnh bề mặt' + (CFG.giua.mau === 'goc' ? ').' : ', sơn son thếp vàng khi vẽ).'),
      href: 'https://sketchfab.com/3d-models/buddha-ae0f992ba88842649d4655ba650c15d2', licence: 'https://creativecommons.org/licenses/by/4.0/' },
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
  const hallShown = () => { const B = BEN.quanAm || BEN.diaTang || GIUA, m = B && B.grp && B.grp.children[0]; return m ? m.visible !== false : true; };
  const aniso = (() => { try { return Math.min(8, G.renderer.capabilities.getMaxAnisotropy()); } catch (e) { return 1; } })();
  const dtMats = []; // vật liệu Địa Tạng (ngày / đêm)
  const giuaMats = []; // vật liệu pho giữa + tấm chắn (ngày / đêm); vangU: uniform dùng chung của shader thếp vàng
  const HQ = { dy: 0, dz: 0 }; // độ dời cụm hào quang của bàn thờ ra sau gáy pho giữa tải về (THẾ GIỚI), đặt ở placeGiua
  const vangU = { mau: { value: new THREE.Color(CFG.giua.vang.mau) }, k: { value: new THREE.Vector3(CFG.giua.vang.nen, CFG.giua.vang.tuongPhan, CFG.giua.vang.glow) } };
  const QUET = (BT.quet = {});
  const center = (() => { let x = 0, z = 0, n = 0; for (const B of [BEN.quanAm, BEN.diaTang, GIUA && GIUA.grp ? GIUA : null]) if (B) { x += B.seat.x; z += B.seat.z; n++; } return { x: x / n, z: z / n }; })();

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

  // ---------- pho giữa (2026-12-16) ----------
  // thếp vàng: sau khi lấy mẫu ảnh màu, thay màu khuếch tán bằng màu vàng × độ đậm nhạt suy từ độ sáng ảnh gốc; tự sáng theo chính màu vàng ấy
  const thepVang = (n) => {
    n.onBeforeCompile = (sh) => {
      sh.uniforms.uVang = vangU.mau; sh.uniforms.uVangK = vangU.k;
      sh.fragmentShader = 'uniform vec3 uVang;\nuniform vec3 uVangK;\n' + sh.fragmentShader
        .replace('#include <map_fragment>', '#include <map_fragment>\n\t{ float l = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = uVang * clamp(uVangK.x + uVangK.y * sqrt(max(l, 0.0)), 0.2, 1.25); }')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance += diffuseColor.rgb * uVangK.z;');
    };
    n.customProgramCacheKey = () => 'ban-tho-phat-giua-vang';
  };
  function placeGiua(gltf) {
    const B = GIUA, C = CFG.giua, S = QUET.giua, H = B.halo;
    const src = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!src) throw new Error('mô hình không có cảnh');
    const root = src.clone(true);
    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root), size = box.getSize(new THREE.Vector3());
    if (!(size.y > 1e-6) || !isFinite(size.x + size.y + size.z)) throw new Error('mô hình rỗng');
    const env = BT.envTex && BT.envTex(), vang = C.mau !== 'goc', M = vang ? C.vang : C.goc;
    let tris = 0, withMap = 0; const swap = new Map();
    const matOf = (m) => {
      if (!m) return m;
      if (!swap.has(m)) {
        const n = new THREE.MeshStandardMaterial({ map: m.map || null, normalMap: m.normalMap || null, side: m.side });
        if (n.normalMap && m.normalScale) n.normalScale.copy(m.normalScale);
        for (const t of [n.map, n.normalMap]) if (t) { if (t.anisotropy !== aniso) { t.anisotropy = aniso; t.needsUpdate = true; } try { G.renderer.initTexture(t); } catch (e) { /* lần vẽ đầu tự đẩy ảnh lên */ } }
        if (n.map) withMap++;
        if (vang) {
          n.roughness = env ? M.rough : M.roughNoEnv; n.metalness = env ? M.metal : 0;
          if (n.map) thepVang(n); else n.color.copy(vangU.mau);
        } else {
          n.color.setRGB(M.col[0], M.col[1], M.col[2]); n.roughness = M.rough; n.metalness = M.metal;
          if (n.map) { n.emissive.setHex(0xffffff); n.emissiveMap = n.map; n.emissiveIntensity = M.glow; }
        }
        if (env && M.env > 0) { n.envMap = env; n.envMapIntensity = M.env; if (BT.envMats) BT.envMats.push(n); } // 18-ban-tho.js gán lại khi khôi phục ngữ cảnh WebGL
        n.userData.ngay = { env: env ? M.env : 0, glow: M.glow };
        swap.set(m, n); giuaMats.push(n);
      }
      return swap.get(m);
    };
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      o.material = Array.isArray(o.material) ? o.material.map(matOf) : matOf(o.material);
      o.castShadow = true; o.receiveShadow = true;
    });
    if (tris < C.minTris) throw new Error('mô hình quá ít mặt: ' + Math.round(tris));
    if (!withMap) throw new Error('mô hình không có ảnh bề mặt'); // GLTFLoader nuốt lỗi giải mã ảnh: tượng trơn thì thà giữ pho cũ
    const k = C.height / size.y, seat = B.seat;
    root.position.y -= box.min.y; // gốc của file = tâm đáy toà sen (cao 1); lún 1 cm vào phiến đá
    const hold = new THREE.Group(); hold.name = 'chinhDien:pho-quet-giua';
    hold.add(root); hold.scale.setScalar(k); hold.position.set(seat.x, seat.y - 0.01, seat.z + C.dz); hold.rotation.y = seat.yaw;
    const wrap = new THREE.Group(); wrap.name = 'chinhDien:pho-quet-boc-giua'; wrap.add(hold);
    wrap.visible = hallShown(); G.scene.add(wrap); if (meshIn) meshIn.push(wrap);
    wrap.updateMatrixWorld(true);
    const wp = (p) => root.localToWorld(new THREE.Vector3(p[0], p[1], p[2]));
    const head = wp(C.head), back = wp([C.head[0], C.head[1], C.headBack]);
    HQ.dy = H ? head.y - H.y : 0; HQ.dz = H ? back.z - C.haloGap - H.z : 0; // tâm đĩa hào quang: ngang tâm đầu, sau gáy C.haloGap
    S.head = head; S.mesh = hold; S.tris = Math.round(tris);
    S.show = (scan) => { S.on = !!scan; capNhat(); }; // true: mô hình tải về; false: pho dựng bằng mã (so sánh / gỡ lỗi); tấm chắn đi theo
    S.show(true);
  }

  // ---------- tấm chắn sau lưng pho giữa (2026-12-16 lần 2) ----------
  // tấm chắn sơn son thếp vàng (2026-12-16 lần 3): sau khi có kênh kim loại, tô lại màu khuếch tán; phần vàng dùng đúng màu vàng của pho giữa (vangU.mau)
  const sonThep = (n, kim, nham) => {
    const T = CFG.tamChan.son, U = {
      uVang: vangU.mau, uSon: { value: new THREE.Color(T.mau) }, uSonK: { value: new THREE.Vector4(T.sonNen, T.sonTuongPhan, T.sonMax, T.vongU) },
      uVangT: { value: new THREE.Vector2(T.vangNen, T.vangTuongPhan) }, uMatNa: { value: new THREE.Vector4(T.kim[0], T.kim[1], T.go[0], T.go[1]) },
      uKim: { value: new THREE.Vector3(kim, nham, T.nhamGo) },
    };
    n.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, U);
      sh.fragmentShader = 'uniform vec3 uVang;\nuniform vec3 uSon;\nuniform vec4 uSonK;\nuniform vec2 uVangT;\nuniform vec4 uMatNa;\nuniform vec3 uKim;\n' + sh.fragmentShader
        .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n\t{ float l = sqrt(max(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)), 0.0));\n' +
          '\t  float k = smoothstep(uMatNa.x, uMatNa.y, metalnessFactor);\n' +
          '\t  if (vMapUv.x > uSonK.w) k = smoothstep(uMatNa.z, uMatNa.w, texture2D(normalMap, vNormalMapUv).z * 2.0 - 1.0);\n' +
          '\t  diffuseColor.rgb = mix(uSon * clamp(uSonK.x + uSonK.y * l, 0.1, uSonK.z), uVang * clamp(uVangT.x + uVangT.y * l, 0.2, 1.25), k);\n' +
          '\t  metalnessFactor = uKim.x * k; roughnessFactor = mix(max(roughnessFactor, uKim.z), uKim.y, k); }')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n\ttotalEmissiveRadiance = diffuseColor.rgb * emissive;');
    };
    n.customProgramCacheKey = () => 'ban-tho-tam-chan-son-thep';
  };
  function placeTamChan(gltf) {
    const C = CFG.tamChan, S = QUET.tamChan, SG = QUET.giua, B = GIUA;
    if (!SG || SG.state !== 'ready' || !SG.head) throw new Error('pho giữa tải về chưa hiện');
    const src = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!src) throw new Error('mô hình không có cảnh');
    const root = src.clone(true);
    root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root), size = box.getSize(new THREE.Vector3());
    if (!(size.y > 1e-6) || !isFinite(size.x + size.y + size.z)) throw new Error('mô hình rỗng');
    const env = BT.envTex && BT.envTex(), son = CFG.giua.mau !== 'goc' && C.son;
    let tris = 0, withMap = 0; const swap = new Map();
    const matOf = (m) => {
      if (!m) return m;
      if (!swap.has(m)) {
        // vật lý: file gốc có KHR_materials_specular (specularFactor 0,2: nền gỗ gần như không phản chiếu) mà convert.mjs bỏ → đặt lại specularIntensity,
        // không thì nền gỗ nâu sẫm phản chiếu 'phòng ấm' thành xám bạc
        const n = new THREE.MeshPhysicalMaterial({ map: m.map || null, normalMap: m.normalMap || null, roughnessMap: m.roughnessMap || null, metalnessMap: m.metalnessMap || null, aoMap: m.aoMap || null, side: m.side });
        n.specularIntensity = C.mat.spec; n.roughness = m.roughness ?? 1; n.metalness = m.metalness ?? 1; if (n.aoMap) n.aoMapIntensity = m.aoMapIntensity ?? 1;
        const thep = !!(son && n.map && n.metalnessMap && n.normalMap);
        if (n.normalMap && m.normalScale) n.normalScale.copy(m.normalScale);
        for (const t of new Set([n.map, n.normalMap, n.roughnessMap, n.aoMap])) if (t) { if (t.anisotropy !== aniso) { t.anisotropy = aniso; t.needsUpdate = true; } try { G.renderer.initTexture(t); } catch (e) { /* lần vẽ đầu tự đẩy ảnh lên */ } }
        if (n.map) { withMap++; n.emissive.setHex(0xffffff); n.emissiveMap = n.map; n.emissiveIntensity = C.mat.glow; }
        if (env && C.mat.env > 0) { n.envMap = env; n.envMapIntensity = C.mat.env; if (BT.envMats) BT.envMats.push(n); }
        else if (!env && !thep) n.metalness = Math.min(n.metalness, 0.3); // không có bản đồ phản chiếu: kim loại sẽ đen
        if (thep) sonThep(n, env ? CFG.giua.vang.metal : 0, env ? CFG.giua.vang.rough : CFG.giua.vang.roughNoEnv); // metalness giữ 1: kênh B là mặt nạ
        n.userData.ngay = { env: env ? C.mat.env : 0, glow: C.mat.glow };
        swap.set(m, n); giuaMats.push(n);
      }
      return swap.get(m);
    };
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      o.material = Array.isArray(o.material) ? o.material.map(matOf) : matOf(o.material);
      o.castShadow = true; o.receiveShadow = true;
    });
    if (tris < C.minTris) throw new Error('mô hình quá ít mặt: ' + Math.round(tris));
    if (!withMap) throw new Error('mô hình không có ảnh bề mặt');
    const k = C.cao / size.y, seat = B.seat;
    root.position.y -= box.min.y;
    const hold = new THREE.Group(); hold.name = 'chinhDien:tam-chan-giua';
    const ng = THREE.MathUtils.degToRad(C.nghieng || 0), rv = C.vong * C.cao; // ngả quanh đáy tấm: tâm vòng đầu lùi rv·sin, hạ rv·(1 − cos) → bù lại độ cao
    hold.add(root); hold.scale.setScalar(k); hold.rotation.set(-ng, seat.yaw, 0, 'YXZ');
    hold.position.set(seat.x, SG.head.y - rv * Math.cos(ng), seat.z + C.dz - C.matTruoc * C.cao); // tâm vòng đầu ngang tâm đầu pho giữa; đáy mặt trước phần phẳng ở seat.z + dz
    const wrap = new THREE.Group(); wrap.name = 'chinhDien:tam-chan-boc-giua'; wrap.add(hold);
    wrap.visible = hallShown(); G.scene.add(wrap); if (meshIn) meshIn.push(wrap);
    wrap.updateMatrixWorld(true);
    S.mesh = hold; S.tris = Math.round(tris);
    S.show = (on) => { S.on = !!on; capNhat(); };
    S.show(true);
  }

  // bật / tắt pho giữa tải về, tấm chắn và hào quang của bàn thờ theo trạng thái hiện tại (một chỗ duy nhất)
  function capNhat() {
    const SG = QUET.giua, ST = QUET.tamChan, H = GIUA && GIUA.halo;
    const giuaOn = !!(SG && SG.mesh && SG.on), tcOn = giuaOn && !!(ST && ST.mesh && ST.on);
    if (SG && SG.mesh) SG.mesh.visible = giuaOn;
    if (GIUA && GIUA.grp) GIUA.grp.visible = !giuaOn;
    if (ST && ST.mesh) ST.mesh.visible = tcOn;
    if (H && H.grp) {
      H.grp.position.set(0, giuaOn ? HQ.dy : 0, giuaOn ? HQ.dz : 0); H.grp.updateMatrix(); H.grp.visible = !tcOn;
      const q = H.glow; if (q) { if (tcOn) glowTo(q, q.x, q.y, q.z, 0); else if (giuaOn) glowTo(q, q.x, q.y + HQ.dy, q.z + HQ.dz, q.size); else glowBack(q); }
    }
    if (BT.veLaiBong) BT.veLaiBong();
  }

  async function load(key) {
    const C = CFG[key], S = QUET[key];
    S.state = 'loading'; S.tries++;
    try {
      S.url = (S.tries > 1 && S.url === C.urlHi) ? C.url : pickUrl(C); // lần thử lại sau khi bản nét hỏng: lùi về bản nhẹ
      const gltf = await W.ext.taiGLB(S.url);
      try { if (key === 'giua') placeGiua(gltf); else if (key === 'tamChan') placeTamChan(gltf); else place(key, gltf); } catch (e) { e.khongThuLai = true; throw e; }
      S.state = 'ready'; S.error = null;
    } catch (e) {
      S.error = (e && e.message) || String(e);
      if (e && e.khongThuLai) S.tries = 99;
      if (S.tries < 2) { S.state = 'idle'; S.next = now + CFG.retryAfter; }
      else { S.state = 'failed'; console.warn('[chính điện] không tải được tượng ' + ({ giua: 'Phật ở giữa', tamChan: 'tấm chắn sau tượng Phật giữa', quanAm: 'Quan Âm', diaTang: 'Địa Tạng' }[key] || key) + ' (mô hình 3D) — giữ pho dựng bằng mã: ' + S.error); }
    }
  }

  if (GIUA && GIUA.grp) QUET.giua = { state: 'idle', url: CFG.giua.urlHi, error: null, tris: 0, tries: 0, next: 0, mesh: null, show: null }; // pho giữa trước: thấy rõ nhất
  if (GIUA && GIUA.grp) QUET.tamChan = { state: 'idle', url: CFG.tamChan.urlHi, error: null, tris: 0, tries: 0, next: 0, mesh: null, show: null }; // chờ pho giữa 'ready'
  for (const key of ['quanAm', 'diaTang']) if (BEN[key] && BEN[key].grp) QUET[key] = { state: 'idle', url: CFG[key].urlHi, error: null, tris: 0, tries: 0, next: 0, mesh: null, show: null };
  let now = 0;
  const near2 = CFG.near * CFG.near;
  G.onUpdate((dt, t) => {
    now = t || 0;
    // Địa Tạng ban đêm: phản chiếu + tự sáng nhẹ hơn ban ngày một chút (như vàng của bàn thờ, 18-ban-tho.js khối 'ngày đêm')
    // pho giữa: như Địa Tạng (thếp vàng: tự sáng qua uniform dùng chung vangU.k.z)
    if (giuaMats.length) { const n = (G.tod && G.tod.night) || 0; for (const m of giuaMats) { const d = m.userData.ngay; m.envMapIntensity = d.env * (1 + 0.25 * n); if (m.emissiveMap) m.emissiveIntensity = d.glow * (1 + 0.5 * n); } vangU.k.value.z = CFG.giua.vang.glow * (1 + 0.5 * n); }
    if (dtMats.length) { const n = (G.tod && G.tod.night) || 0; for (const m of dtMats) { const d = m.userData.ngay; m.envMapIntensity = d.env * (1 + 0.25 * n); m.emissiveIntensity = d.glow * (1 + 0.5 * n); } }
    let wait = false;
    for (const key in QUET) { const S = QUET[key]; if (S.state === 'idle') { wait = true; break; } }
    if (!wait) return;
    const P = G.player; if (!P || !P.pos) return;
    const dx = P.pos.x - center.x, dz = P.pos.z - center.z;
    if (dx * dx + dz * dz > near2 && !(G.napTruoc && G.napTruoc.dang)) return; // 2026-12-18: lúc nạp trước khi vào chùa (98-nap-truoc.js) thì tải luôn, khỏi giật khi tới bàn thờ
    for (const key in QUET) {
      const S = QUET[key]; if (S.state !== 'idle' || now < S.next) continue;
      if (key === 'tamChan') { const g = QUET.giua; if (!g || g.state === 'failed' || g.state === 'skipped') { S.state = 'skipped'; continue; } if (g.state !== 'ready') continue; }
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
