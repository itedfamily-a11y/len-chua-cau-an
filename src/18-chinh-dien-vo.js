// =====================================================================
//  VỎ NGOÀI CHÍNH ĐIỆN TỪ MÔ HÌNH 3D (2026-12-02)
//  Chủ chùa gửi file "chinese_hall.glb" (Sketchfab "Chinese Hall" của LsWaterPipe, giấy phép CC BY-NC-SA 4.0 — PHI THƯƠNG MẠI, chia sẻ tương tự)
//  với lời: "Thay bảo hùng đại điện bằng điện này".
//  Mô hình là một lớp VỎ NGOÀI (tường cửa bức bàn, hàng cột hiên, hai tầng mái ngói xám xanh, không sàn, không trần), nên:
//    - thay phần NGOÀI của thân điện cũ (18-chinh-dien.js: tường son, cột hiên, ba tầng mái vàng, gác mái) — các mesh "ngoai-*" bị ẩn khi mô hình đã tải;
//    - GIỮ NGUYÊN nội thất (sàn, ván lót tường, cột trong, trần cao 11,7 m, ban thờ, 160 bồ đoàn, hạc, đèn), nền đá ba tầng, thang, thềm rồng,
//      mọi toạ độ logic (chỗ ngồi, mõ, máy quay gõ mõ, nút dẫn đường) — không hoạt động nào phải sửa.
//  File đã ở đúng hệ của game (tests-local/chinh-dien-tools/convert.mjs): gốc ở TÂM điện trên MẶT SÀN, +z = mặt trước; game đặt gốc ở (0; 4,8; −99,75).
//  Co giãn KHÁC NHAU theo trục để vỏ ôm đúng tường cũ (x ±18,5; z −86,3 … −113,2) và mái cao hơn trần cũ: x × 0,915; y × 1,15;
//  z × 1,31 trong tường, × 0,85 ngoài tường. Nền đá + bậc của file bị bỏ (đứng trên tầng đá trên cùng, y 4,8); hàng cột hiên hai bên + cột góc bị bỏ
//  (tầng đá trên cùng chỉ rộng ±19 m); gian giữa mặt trước mở làm cửa chính (rộng 7,1 m, cao 6,5 m; cánh cửa vẫn của 19-cung-dinh.js).
//  Ở đây: vật cản sáu cột hiên trước + sáu cột hiên sau (thay tám cột hiên cũ), năm đèn lồng treo dưới xà hiên trước + ánh đèn đêm hắt lên mặt tiền
//  (19-den-dem.js; 2026-12-05 thêm đèn hiên sau, hai bên hông, bốn đầu đao mái dưới và tầng mái trên), biển "ĐẠI HÙNG BẢO ĐIỆN" dời lên vách gác tầng hai của mô hình, ghi công trong bảng Cài đặt, bộ nạp (tải sau khi game chạy;
//  lỗi thì giữ vỏ cũ dựng bằng mã). Gọi từ cuối buildChinhDien (sau bước "mesh": quầng sáng của thân điện đã ở toạ độ thế giới).
//  Trạng thái: G.world.chinhDienVo = { state: 'idle' | 'loading' | 'ready' | 'failed', url, error, tris, tries, mesh, credit, show(bool) }.
// =====================================================================
function buildChinhDienVo(G, A) {
  const { THREE, util: U, scene } = G;
  const W = G.world, col = G.collide;
  if (!W || !col || !A || !A.meshOut) return;
  const OX = 0, OY = A.FLOOR, OZ = A.ZC + A.DZ;   // gốc của file: (0; 4,8; −99,75)
  const URL = 'assets/mo-hinh/chinh-dien.glb', URL_LO = 'assets/mo-hinh/chinh-dien-nhe.glb';
  // số đo trong hệ của file (mét; xem convert.mjs): hàng cột hiên trước / sau ở z ±16,02, cột ở x ±3,96 / ±11,32 / ±18,47, bán kính ≈ 0,4;
  // mặt dưới xà hiên y 5,42; tường trước (mặt ngoài khung cửa) z 13,46; vách gác tầng hai z 12,05…12,4, cửa sổ gác y 12,6…15,7 (mái dưới chạm vách ở 12,5)
  const ZH = 16.02, COT_X = [3.96, 11.32, 18.47], COT_R = 0.42, Y_XA = 5.42;
  const SIZE = [49.56, 27.41, 40.88];             // hộp bao của file (x, y, z) để kiểm file đúng

  // ---------- vật cản: tám cột hiên cũ (z −85,9) → mười hai cột hiên của mô hình ----------
  for (const c of A.hienCu.cot) col.remove(c);
  for (const sz of [1, -1]) for (const x of COT_X) for (const s of [-1, 1]) col.circle(OX + s * x, OZ + sz * ZH, COT_R, 'col');

  // ---------- đèn lồng + ánh đèn đêm (19-den-dem.js) ----------
  //  2026-12-02: năm đèn dưới xà hiên trước + một dải sáng dọc hiên trước.
  //  2026-12-05 — chủ chùa hỏi "đại hùng bảo điện có nên thêm đèn ko", rồi chọn "Thêm đèn chính điện": hai bên hông, mặt sau và tầng mái trên vẫn tối
  //  (toà lớn nhất chùa mà ít đèn nhất), nên thêm 23 đèn và 9 đoạn sáng. Số đo mặt dưới mái trên file mô hình (tests-local/net-tools/ban-do-cao.mjs --do,
  //  toạ độ của file, cộng (0; 4,8; −99,75) ra thế giới): xà hiên sau 5,42 (như hiên trước); diềm mái dưới hai bên hông ở x ±20,3 là 7,49 … 7,52
  //  (tường hông x ±19,3, mép sân tầng ba x ±21,0); đầu đao mái dưới (±22,0; ±16,6) mặt dưới 8,29; diềm mái trên ở z ±13,3 là 15,87 … 15,98
  //  (vách gác z ±12,1 … 12,4; mặt mái dưới bên dưới 11,1 … 11,4; biển tên rộng ±4,05 nên đèn đứng ở x ±7,64 / ±14,9).
  //    - hiên sau: năm đèn đối xứng hiên trước + dải sáng;
  //    - hai bên hông: ba đèn mỗi bên dưới diềm mái dưới (z 0, ±8), dây dài 1,4 m để đèn ngang tầm đèn hiên; dải sáng dọc tường hông;
  //    - bốn đầu đao mái dưới: mỗi đầu một đèn nhỏ hơn (điểm sáng);
  //    - tầng mái trên: bốn đèn mặt trước, bốn đèn mặt sau, trước vách gác; dải sáng soi vách gác, biển "ĐẠI HÙNG BẢO ĐIỆN" và lưng mái dưới.
  //  Một nguồn 'chinhdien' cho cả ba vật liệu của vỏ (10 mục), sáng hơn trước một chút. Mọi đèn hiện cùng vỏ mô hình, quầng sáng ẩn khi còn vỏ cũ.
  const DD = typeof denDem === 'function' ? denDem(G) : null;
  const den = new THREE.Group(); den.name = 'chinhDien:vo-den'; den.visible = false;
  const quangMoi = [];
  let nguon = null;
  if (DD) {
    const SB = U.batch(), LB = U.batch(), g0 = W.glows.length, yTop = OY + Y_XA, z = OZ + ZH, X_HB = 20.3;
    let yL = yTop;
    for (const x of [0, -7.64, 7.64, -14.9, 14.9]) yL = DD.treo(SB, LB, OX + x, yTop, z, 1.0, 0.45)[1]; // giữa năm gian hiên trước, treo dưới xà
    const doan = [[OX - 16.5, yL, z, OX + 16.5, yL, z]];                                                // một dải đèn dọc hiên trước: sáng mặt tiền, cột, trần hiên
    let y = yL;
    for (const x of [0, -7.64, 7.64, -14.9, 14.9]) y = DD.treo(SB, LB, OX + x, yTop, OZ - ZH, 1.0, 0.45)[1]; // hiên sau
    doan.push([OX - 16.5, y, OZ - ZH, OX + 16.5, y, OZ - ZH]);
    for (const sx of [-1, 1]) {                                                                        // hai bên hông
      for (const zz of [-8, 0, 8]) y = DD.treo(SB, LB, OX + sx * X_HB, OY + 7.5, OZ + zz, 1.0, 1.4)[1];
      doan.push([OX + sx * X_HB, y, OZ - 10, OX + sx * X_HB, y, OZ + 10]);
    }
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { const p = DD.treo(SB, LB, OX + sx * 22.0, OY + 8.27, OZ + sz * 16.6, 0.8, 0.3); doan.push([p[0], p[1], p[2], p[0], p[1], p[2]]); } // bốn đầu đao mái dưới
    for (const sz of [-1, 1]) {                                                                        // tầng mái trên, mặt trước + mặt sau
      for (const x of [-7.64, 7.64, -14.9, 14.9]) y = DD.treo(SB, LB, OX + x, OY + 15.9, OZ + sz * 13.3, 0.8, 0.35)[1];
      doan.push([OX - 16, y, OZ + sz * 13.3, OX + 16, y, OZ + sz * 13.3]);
    }
    for (let i = g0; i < W.glows.length; i++) quangMoi.push(W.glows[i]);
    for (const [B, mat, nm] of [[SB, G.mats.vc, 'than'], [LB, G.mats.lantern, 'den']]) { if (!B.list.length) continue; const m = B.mesh(mat, { cast: false, receive: false }); m.name = 'chinhDien:vo-' + nm; den.add(m); }
    nguon = DD.nguon('chinhdien', doan, { sang: 2.0, tat: 0.4, tran: 1.3, nen: 0.1, cat: 12 }); // 2026-12-05: sang 1,6 → 2,0 (gỗ son và cửa bức bàn của vỏ sẫm màu: chụp thử 1,6 / 2,2 ban đêm, 2,2 chưa chỗ nào loá)
  }
  scene.add(den);

  // ---------- quầng sáng: đèn hiên cũ chỉ sáng khi còn vỏ cũ, đèn hiên mới chỉ khi mô hình đã hiện (07-fx.js gắn q.fx = { pts, i } sau khi dựng cảnh) ----------
  const quangCu = A.hienCu.quang || [];
  let quangMoiAn = null;
  const datQuang = (list, an) => { let pts = null; for (const q of list) if (q && q.fx) { q.fx.pts.set(q.fx.i, q.x, q.y, q.z, an ? 0 : q.size, q.r, q.g, q.b, 1); pts = q.fx.pts; } if (pts) pts.commit(); return !!pts; };

  // ---------- biển "ĐẠI HÙNG BẢO ĐIỆN": dời lên vách gác tầng hai của mô hình (biển nằm trong hallGrp: toạ độ khung v2 = thế giới − DY, − DZ) ----------
  const bien = A.bien, bienCu = bien ? { p: bien.position.clone(), s: bien.scale.clone() } : null;
  const datBien = (moi) => {
    if (!bien) return;
    if (moi) { bien.position.set(OX, OY + 14.2 - A.DY, OZ + 12.6 - A.DZ); bien.scale.setScalar(0.9); } // giữa dải cửa sổ gác (thế giới y 19,0; z −87,15), trước mặt vách
    else { bien.position.copy(bienCu.p); bien.scale.copy(bienCu.s); }
    bien.updateMatrix();
  };

  // =====================================================================
  //  MÔ HÌNH: tải sau khi game chạy; lỗi thì giữ vỏ cũ
  // =====================================================================
  const CREDIT = {
    text: 'Vỏ ngoài Chính điện (Đại Hùng Bảo Điện) là mô hình "Chinese Hall" của LsWaterPipe trên Sketchfab, giấy phép CC BY-NC-SA 4.0 (phi thương mại, chia sẻ tương tự), đã chỉnh sửa cho vừa trò chơi (bỏ nền đá và hàng cột hai bên, mở gian giữa làm cửa, co giãn cho vừa lòng điện, thu nhỏ ảnh bề mặt).',
    href: 'https://sketchfab.com/3d-models/chinese-hall-42672df3ccfd4215b5e4c7f4968c0969',
    licence: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
  };
  const V = (W.chinhDienVo = { state: 'idle', url: URL, error: null, tris: 0, tries: 0, next: 2.5, credit: null, mesh: null, show: null });
  let Loader = null, Decoder = null, now = 0, hold = null;
  const pickUrl = () => {
    const lowSaved = (() => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; })();
    return (G.isTouch || lowSaved || (G.quality && G.quality.low) || !!(navigator.connection && navigator.connection.saveData)) ? URL_LO : URL;
  };
  function place(gltf) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const size = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
    if (!(Math.abs(size.x - SIZE[0]) < 0.8 && Math.abs(size.y - SIZE[1]) < 0.8 && Math.abs(size.z - SIZE[2]) < 0.8)) throw new Error('mô hình sai cỡ: ' + [size.x, size.y, size.z].map((v) => v.toFixed(2)).join(' × '));
    const aniso = Math.min(8, G.renderer.capabilities.getMaxAnisotropy()), swap = new Map(); let tris = 0, maps = 0;
    const lam = (m) => { // PBR của file → Lambert hai mặt, giữ ảnh màu + pháp tuyến của file; ánh đèn đêm hiên trước
      if (!m) return m;
      if (!swap.has(m)) {
        if (m.map) { m.map.anisotropy = aniso; m.map.needsUpdate = true; maps++; try { G.renderer.initTexture(m.map); } catch (e) { /* lần vẽ đầu tự đẩy ảnh lên */ } }
        const nm = new THREE.MeshLambertMaterial({ map: m.map || null, color: m.color ? m.color.clone() : 0xffffff, side: THREE.DoubleSide });
        if (DD && nguon) DD.gan(nm, nguon);
        swap.set(m, nm);
      }
      return swap.get(m);
    };
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      const old = o.material; o.material = Array.isArray(old) ? old.map(lam) : lam(old);
      o.castShadow = true; o.receiveShadow = true;
    });
    if (tris < 3000) throw new Error('mô hình quá ít mặt: ' + tris);
    if (!maps) throw new Error('mô hình không có ảnh bề mặt');
    for (const m of swap.keys()) m.dispose();
    hold = new THREE.Group(); hold.name = 'chinhDien:vo-mo-hinh'; hold.position.set(OX, OY, OZ); hold.add(root); hold.updateMatrixWorld(true);
    scene.add(hold);
    V.mesh = hold; V.tris = Math.round(tris);
    V.show = (model) => {
      model = !!model;
      hold.visible = model; den.visible = model;
      for (const m of A.meshOut) m.visible = !model;   // tường son, cột hiên, ba tầng mái vàng của vỏ cũ
      datBien(model);
      V.credit = model ? CREDIT : null;
      try { G.renderer.shadowMap.needsUpdate = true; } catch (e) { /* bỏ qua */ }
    };
    V.show(true);
  }
  async function load() {
    V.state = 'loading'; V.tries++;
    try {
      if (!Loader || !Decoder) {
        try {
          const [L, M] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]);
          Loader = L.GLTFLoader; Decoder = M.MeshoptDecoder || M.default;
        } catch (e) { V.tries = 99; throw e; }
        if (!Loader || !Decoder || Decoder.supported === false) { V.tries = 99; throw new Error(Loader && Decoder ? 'trình duyệt không chạy được WebAssembly (MeshoptDecoder không dùng được)' : 'addon không có GLTFLoader / MeshoptDecoder'); }
      }
      V.url = (V.tries > 1 && V.url === URL) ? URL_LO : pickUrl(); // lần thử lại: bản nét hỏng thì lùi về bản nhẹ
      const loader = new Loader(); loader.setMeshoptDecoder(Decoder);
      const gltf = await loader.loadAsync(V.url);
      try { place(gltf); } catch (e) { V.tries = 99; throw e; }
      V.state = 'ready'; V.error = null;
    } catch (e) {
      V.error = (e && e.message) || String(e);
      if (V.tries < 2) { V.state = 'idle'; V.next = now + 45; }
      else { V.state = 'failed'; console.warn('[chính điện] không tải được vỏ điện mô hình — giữ vỏ dựng bằng mã: ' + V.error); }
    }
  }
  G.onUpdate((dt, t) => {
    now = t || 0;
    const moi = V.state === 'ready' && !!hold && hold.visible;
    if (moi !== quangMoiAn) { if (datQuang(quangMoi, !moi) | datQuang(quangCu, moi)) quangMoiAn = moi; } // đổi quầng sáng theo vỏ đang hiện
    if (V.state !== 'idle' || now < V.next) return;
    load();
  }, 57);

  // ghi công tác giả (CC BY-NC-SA 4.0) ở cuối bảng Cài đặt, khi vỏ mô hình đang hiện
  if (G.events && G.events.on) G.events.on('ui:settings', (box) => {
    if (!box || !box.appendChild || !V.credit) return;
    const p = U.el('p', 'muted small', V.credit.text + ' ');
    [['Xem mô hình gốc', V.credit.href], ['Giấy phép CC BY-NC-SA 4.0', V.credit.licence]].forEach(([label, href], i) => {
      const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px';
      if (i) p.append(' · ');
      p.append(a);
    });
    box.appendChild(p);
  });
}
