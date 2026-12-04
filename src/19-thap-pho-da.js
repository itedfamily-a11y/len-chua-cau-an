// =====================================================================
//  BẢO THÁP PHỔ ĐÀ — TOÀ THÁP GỖ TÁM MẶT TRÊN ĐỈNH NÚI THÁP, NGỌN NÚI THỨ HAI CỦA VƯỜN QUAN ÂM (2026-12-03)
//  Chủ chùa gửi mô hình "Chinese Buddhist Pagoda" của Aaron Huo (Sketchfab, CC BY 4.0) và hỏi nên thay Quan Âm Các hay giữ; sau khi xem ảnh dựng thử
//  chủ chùa chọn "Dựng thêm tháp": GIỮ Quan Âm Các, dựng thêm tháp, đổi các biển chữ Hán sang biển chữ Việt. Lần đầu tháp đứng ngay sau Quan Âm Các trên
//  một đài gạch cao 13,5 m (hai nhánh bậc ở hai góc sau của sân đỉnh). Tối cùng ngày chủ chùa bảo: "Tháp phổ đà quá gần quan âm các, mở rộng về phía sau để
//  lùi xa quan âm các hơn, thiết kế bậc thang đi lên được ko, như thể nó ở 1 ngọn núi khác" → tháp dời ra sân đỉnh của NÚI THÁP (19-nui-thap.js), cách
//  Quan Âm Các 87 m về phía đông, cao hơn 9 m; đài gạch và hai nhánh bậc bỏ hẳn. 2026-12-04: thung lũng giữa hai núi bỏ, lối lên là chín đợt bậc đi thẳng
//  dọc một sống núi từ cổng đá sau sân Quan Âm Các.
//  File gốc 84 MB, 501 369 mặt, mười ảnh 2048 px. File trong game (tests-local/thap-pho-da-tools, xem LENH.md ở đó):
//      assets/mo-hinh/thap-pho-da.glb      máy tính: 80 855 mặt (77 920 mặt được vẽ), ba ảnh WebP 2048 / 1024 / 1024 px, 5,0 MB
//      assets/mo-hinh/thap-pho-da-nhe.glb  máy cảm ứng / đồ hoạ thấp / tiết kiệm dữ liệu: 33 878 mặt, ảnh 1024 / 512 / 512 px, 1,8 MB
//  Toạ độ trong file = 0,35 × toạ độ gốc, không xoay, không dời: trục tháp ở x = z = 0, +Y lên trên, mặt chính (cửa, tượng, biển) quay về −X = hướng TÂY trong
//  game, tức nhìn xuống lối bậc sống núi về phía Quan Âm Các và hồ. Trong game tháp dựng ở tỉ lệ QA_SITE.thap.s (0,32) của mô hình gốc → nhân thêm K = s / 0,35.
//  Nút của file: 'than' (thân gỗ, mái), 'chop' (chóp), 'tuong' (tượng đức Thích Ca ở khám tầng một), 'nen' (nền gạch của mô hình: ẩn, sân đỉnh và nền bát giác của game thay).
//  Biển chữ Hán của mô hình gốc đã bỏ khi chuyển file; biển chữ Việt vẽ bằng canvas đặt đúng chỗ các biển cũ (BIEN bên dưới).
//
//  NƠI DỰNG (số đo ở QA_SITE.thap, 19-quan-am-vien.js): tâm tháp (236; −79) trên sân đỉnh núi tháp (sân lát 20 × 20 m ở cao độ 18 m, x 225…245), lùi 1 m về
//  phía đông so với tâm sân để trước cửa tháp rộng hơn. Núi, lối bậc đá, mặt lát, lan can, đèn đá của sân, nút dẫn đường đều do 19-nui-thap.js dựng.
//  ĐỘ CAO ĐI BỘ: file này chỉ thêm một lớp cho NỀN BÁT GIÁC dưới tháp (cao hơn mặt sân 14 cm); G.cam.dia và tiếng bước chân cũng thế.
//  ĐI LẠI: thân tháp là một vòng tròn, cột hiên là các vòng nhỏ; không vào trong tháp (khám thờ hẹp, đứng ngoài cửa chiêm bái); đi nhiễu quanh tháp trên sân.
//  Dựng bằng mã: nền bát giác hai lớp đá dưới tháp, toà sen dưới tượng, tháp tạm tám mặt (hiện tới khi mô hình tải xong hoặc khi tải lỗi).
//  ĐÈN ĐÊM: nền bát giác nhận ánh đèn đá của sân (nguồn 'nuiThap' của 19-nui-thap.js); đèn lồng vàng treo ở đầu đao các tầng mái; ánh đèn hắt lên thân tháp tính ngay
//  trong vật liệu của tháp: mỗi tầng mái một vòng đèn hình bát giác dưới diềm (một vòng lặp theo TẦNG, không theo từng đoạn: gập điểm đang tô về mặt bát giác gần nhất).
//  Trạng thái: G.world.thapPhoDa = { site, state: 'idle' | 'loading' | 'ready' | 'failed', url, error, tris, show(bool), credit, y(x, z), den, bien, tam }.
//  Ghi công tác giả ở cuối bảng Cài đặt khi mô hình đang hiện.
// =====================================================================
function buildThapPhoDa(G) {
  const { THREE, util: U, scene } = G;
  const GB = G.build, W = G.world, col = G.collide;
  const QS = typeof QA_SITE !== 'undefined' ? QA_SITE : null, TP = QS && QS.thap, NU = QS && QS.nui2;   // NU: núi tháp (19-nui-thap.js)
  if (!TP || !NU || !GB || !W || !col || !G.nav || !G.mats) return;
  const { C, box, boxMM, glow } = GB;
  const PI = Math.PI;
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[tháp Phổ Đà]', name, e); if (G.errors) G.errors.push('Tháp Phổ Đà/' + name + ': ' + (e && e.message)); } };

  // ---------- số đo nơi dựng (thế giới) ----------
  const TX = TP.x, TZ = TP.z, Y = TP.y;                                                // tâm tháp, cao độ mặt sân đỉnh núi tháp

  // ---------- số đo mô hình (đơn vị của file = 0,35 × mô hình gốc; đo bằng tests-local/thap-pho-da-tools/so-do.json) ----------
  // Hướng: mặt bát giác quay về 0°, 45°, 90°… (0° = +X = lưng tháp, 180° = −X = mặt cửa), góc ở 22,5° + 45°·k.
  const K = TP.s / 0.35;
  const DO = {
    cao: 27.829,          // mặt đất của mô hình → đỉnh chóp sắt (đỉnh bầu gỗ 23,945)
    san: 0.85,            // mặt hiên tầng một = mặt nền bát giác của mô hình (cột hiên bắt đầu ở 0,844; sàn trong khám 0,88)
    nen: 7.0,             // nền bát giác của mô hình: khoảng cách tâm → giữa cạnh (nền của game dựng lại đúng cỡ này)
    vach: 4.2,            // vòng tròn chắn quanh vách tầng một (vách: giữa cạnh 4,036, góc 4,369)
    cot: [[5.336, 0.726], [5.319, 2.203], [4.333, 3.214], [3.26, 4.287], [2.204, 5.317], [0.792, 5.336], [-0.726, 5.336], [-2.199, 5.319], [-3.214, 4.333], [-4.287, 3.26], [-5.342, 2.204], [-5.342, 1.084],
      [-5.342, -1.016], [-5.342, -2.204], [-4.333, -3.214], [-3.26, -4.287], [-2.199, -5.318], [-0.792, -5.336], [0.726, -5.336], [2.204, -5.318], [3.214, -4.333], [4.287, -3.26], [5.319, -2.203], [5.336, -0.792]],   // 24 cột hiên, bán kính 0,115
    truCua: [[-5.342, -0.978, -4.061, -0.528], [-5.342, 0.582, -4.061, 1.046]],   // hai trụ cửa làm thành hiên cửa: [x0, z0, x1, z1]; lòng cửa rộng 1,11, cao 1,95
    mai: [[7.223, 3.953, 6.665, 3.812], [5.927, 5.787, 5.468, 5.674], [5.927, 9.167, 5.468, 9.053], [5.927, 12.546, 5.468, 12.433], [5.927, 15.925, 5.468, 15.812], [5.927, 19.317, 5.468, 19.203]],
                          // sáu lớp mái từ dưới lên (mái hiên, rồi mái năm tầng): [bán kính đầu đao, cao đầu đao, bán kính mép mái giữa mặt, cao mép mái giữa mặt]
    bien: [[-4.307, 5.394, 0, 1.529, 0.471, 0, -1, 0, 29.1], [-4.197, 6.726, 0, 1.529, 0.447, 0, -1, 0, 29.1], [-4.37, 8.724, 0, 1.529, 0.447, 0, -1, 0, 29.1], [-4.711, 12.058, 0, 0.685, 1.472, 1, -1, 0, 54.05],
      [-3.069, 12.144, 3.069, 1.529, 0.38, 0, -0.7071, 0.7071, 29.1], [-4.319, 15.504, -0.021, 1.529, 0.38, 0, -1, 0, 29.1], [-4.357, 18.902, 0, 1.529, 0.38, 0, -1, 0, 29.1]],
                          // bảy biển của mô hình gốc: [x, y, z tâm mặt biển, rộng, cao, biển đứng?, hướng ngang (x, z) của mặt biển, độ chúi xuống]
    go: 0x935747, ngoi: 0x6a6b5c,   // màu trung bình của vách + cột và của mái (cho tháp tạm)
  };
  const NANG = 0.14;      // nền bát giác nhô lên khỏi mặt lát của sân (một cấp thấp, bước thẳng lên được)
  const yThap = Y + NANG - DO.san * K;   // cao độ đặt gốc mô hình: mặt hiên của mô hình trùng mặt nền bát giác
  const NEN = DO.nen * K;                // nền bát giác trong game: tâm → giữa cạnh (6,4 m)
  const thapY = (x, z) => { // độ cao đi bộ trên nền bát giác; ngoài ra null
    const dx = Math.abs(x - TX), dz = Math.abs(z - TZ);
    return dx <= NEN && dz <= NEN && dx + dz <= NEN * 1.41421356 ? Y + NANG : null;
  };

  const CREDIT = {
    text: 'Bảo tháp Phổ Đà trên núi tháp của vườn Quan Âm là mô hình 3D "Chinese Buddhist Pagoda" của Aaron Huo trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (bỏ nền đất và nền gạch của mô hình, thay các biển chữ Hán bằng biển chữ Việt, giảm số mặt, thu nhỏ ảnh bề mặt, dựng nhỏ hơn mô hình gốc).',
    href: 'https://sketchfab.com/3d-models/chinese-buddhist-pagoda-c95a8214aa6147629d1442c02261d351',
    licence: 'https://creativecommons.org/licenses/by/4.0/', // CC BY 4.0: nêu tên tác giả, nguồn, giấy phép (kèm đường dẫn) và việc đã chỉnh sửa
  };
  const V = (W.thapPhoDa = { site: TP, state: 'idle', url: null, error: null, tris: 0, tries: 0, next: 3.5, credit: null, mesh: null, tam: null, den: null, bien: [], show: null, y: thapY, k: K, so: DO,
    cfg: { url: 'assets/mo-hinh/thap-pho-da.glb', urlNhe: 'assets/mo-hinh/thap-pho-da-nhe.glb' } });

  // ---------- độ cao đi bộ, mặt đất cho máy quay, tiếng bước chân ----------
  safe('độ cao', () => {
    const base = G.heightAt;
    G.heightAt = (x, z) => { const h = thapY(x, z); return h === null ? base(x, z) : h; };
    if (G.cam && typeof G.cam.dia === 'function') { const d0 = G.cam.dia; G.cam.dia = (x, z) => { const h = thapY(x, z); return h === null ? d0(x, z) : h; }; }
    const QV = W.quanAmVien;
    if (QV && QV.surfaceAt) { const sf = QV.surfaceAt; QV.surfaceAt = (x, z) => (thapY(x, z) !== null ? 'stone' : sf(x, z)); }
  });

  const hold = new THREE.Group(); hold.name = 'thap-pho-da'; hold.matrixAutoUpdate = false; hold.updateMatrix(); scene.add(hold);   // toạ độ dựng là toạ độ thế giới
  const them = (m, ten) => { m.name = ten; m.matrixAutoUpdate = false; m.updateMatrix(); hold.add(m); return m; };

  // ---------- vật liệu; nền bát giác dưới tháp: hai lớp đá, mặt phẳng quay về bốn hướng như thân tháp ----------
  const DD = typeof denDem === 'function' ? denDem(G) : null;
  const matDa = G.mats.vc.clone(); matDa.name = 'thap:da'; if (G.beMat && G.beMat.ganVatLieu) G.beMat.ganVatLieu(matDa);
  safe('nền tháp', () => {
    const S = U.batch();
    const bat = (a, y0, y1, mau) => { const g8 = new THREE.CylinderGeometry(a / Math.cos(PI / 8), a / Math.cos(PI / 8), y1 - y0, 8); S.add(g8, mau, { p: [TX, (y0 + y1) / 2, TZ], r: [0, PI / 8, 0] }); g8.dispose(); };
    bat(NEN, Y - 0.1, Y + NANG - 0.035, C.stoneD); bat(NEN - 0.3, Y, Y + NANG, C.stoneL);
    them(S.mesh(matDa, { cast: true, receive: true }), 'thap:da');
    const NT = W.nuiThap;   // ban đêm nền nhận ánh đèn đá của sân đỉnh
    if (DD && NT && NT.nguon) DD.gan(matDa, NT.nguon);
  });

  // =====================================================================
  //  THÂN THÁP: vật cản, máy quay, tháp tạm
  // =====================================================================
  safe('vật cản tháp', () => {
    col.circle(TX, TZ, DO.vach * K, 'thap');
    for (const [x, z] of DO.cot) col.circle(TX + x * K, TZ + z * K, 0.115 * K + 0.06, 'col');
    for (const [x0, z0, x1, z1] of DO.truCua) col.box(TX + x0 * K, TZ + z0 * K, TX + x1 * K, TZ + z1 * K, 'thap');
    const r = 4.036 * K * 0.94;   // khối chắn tia ngắm của máy quay: lõi tháp từ sàn tới mái trên cùng
    if (G.cam && G.cam.blockers) G.cam.blockers.push(new THREE.Box3(new THREE.Vector3(TX - r, Y, TZ - r), new THREE.Vector3(TX + r, yThap + 19.2 * K, TZ + r)));
  });
  safe('tháp tạm', () => { // tám mặt, sáu lớp mái ở đúng cao độ của mô hình, chóp
    const T = U.batch(), yy = (y) => yThap + y * K;
    const tru8 = (r0, r1, ya, yb, mau) => { const g8 = new THREE.CylinderGeometry(r1 * K, r0 * K, (yb - ya) * K, 8); T.add(g8, mau, { p: [TX, yy((ya + yb) / 2), TZ], r: [0, PI / 8, 0] }); g8.dispose(); };
    tru8(4.369, 4.369, DO.san, 19.6, DO.go);
    DO.mai.forEach(([rG, yG, rM, yM], k) => { if (k < 5) tru8(rG, 4.5, yM, yM + (k ? 0.8 : 1.3), DO.ngoi); else tru8(rG, 1.4, yM, 21.0, DO.ngoi); });
    tru8(1.3, 0.5, 21.0, 23.9, DO.go); tru8(0.15, 0.15, 23.9, DO.cao, 0x3a3a3a);
    const m = T.mesh(G.mats.vc, { cast: true, receive: true }); V.tam = them(m, 'thap:tam');
  });

  // =====================================================================
  //  ĐÈN ĐÊM CỦA THÁP
  //  Đèn lồng vàng treo dưới đầu đao từng tầng mái (máy cảm ứng: cách một góc treo một đèn); hiện cùng mô hình (tháp tạm có mái ở độ cao khác).
  //  Ánh đèn hắt lên tháp: mỗi tầng mái một vòng đèn bát giác dưới diềm, tính trong vật liệu của tháp (TP_FS). Điểm đang tô được gập về mặt bát giác gần nhất
  //  (pháp tuyến ở bội số 45°), rồi với từng tầng lấy điểm gần nhất trên cạnh ấy: sáng theo (nen + (1 − nen)·cos góc tới) / (1 + d²·tat), cộng lại, chặn ở `tran`.
  //  Giờ lên đèn dùng chung G.denDem.dem. Chỉnh thử: __CHUA.world.thapPhoDa.uni.tpK.value (x sáng, y tắt, z trần, w nền).
  // =====================================================================
  const den = new THREE.Group(); den.name = 'thap:den'; den.visible = false; hold.add(den); V.den = den;
  const VONG = DO.mai.map(([rG, yG, rM, yM]) => new THREE.Vector2((rM - 0.35) * K, yThap + yM * K - 0.3));   // vòng đèn: lùi vào dưới diềm 35 cm (đơn vị file), thấp hơn mép mái 30 cm
  const uni = (V.uni = { tpTruc: { value: new THREE.Vector3(TX, yThap, TZ) }, tpK: { value: new THREE.Vector4(1.5, 0.55, 1.25, 0.1) }, tpT: { value: VONG.length ? VONG : [new THREE.Vector2(1, -1e4)] } });
  const TP_N = Math.max(1, VONG.length);
  const TP_FS = [
    'if ( ddDem > 0.01 ) {',
    '\tvec2 tpQ = vTpP.xz - tpTruc.xz;',
    '\tfloat tpS = floor( atan( tpQ.y, tpQ.x ) / 0.78539816 + 0.5 ) * 0.78539816;',   // mặt bát giác gần nhất: pháp tuyến ở bội số 45°
    '\tvec2 tpN = vec2( cos( tpS ), sin( tpS ) ), tpU = vec2( - tpN.y, tpN.x );',
    '\tfloat tpD = dot( tpQ, tpU ), tpE = 0.0;',
    '\tfor ( int i = 0; i < TP_N; i ++ ) {',
    '\t\tfloat tpH = tpT[ i ].x * 0.41421356;',                                        // nửa cạnh bát giác = bán kính giữa mặt × tan 22,5°
    '\t\tvec2 tpC = tpN * tpT[ i ].x + tpU * clamp( tpD, - tpH, tpH );',
    '\t\tvec3 tpL = vec3( tpC.x - tpQ.x, tpT[ i ].y - vTpP.y, tpC.y - tpQ.y );',
    '\t\tfloat tpD2 = dot( tpL, tpL );',
    '\t\tfloat tpNL = max( dot( normal, ( viewMatrix * vec4( tpL, 0.0 ) ).xyz ) * inversesqrt( max( tpD2, 1e-6 ) ), 0.0 );',
    '\t\ttpE += ( tpK.w + ( 1.0 - tpK.w ) * tpNL ) / ( 1.0 + tpD2 * tpK.y );',
    '\t}',
    '\ttotalEmissiveRadiance += diffuseColor.rgb * vec3( 1.0, 0.72, 0.34 ) * ( min( tpE, tpK.z ) * ddDem * tpK.x );',
    '}',
  ].join('\n');
  const ganDen = (mat) => { // gắn ánh đèn các tầng mái vào một vật liệu Lambert của tháp
    if (!DD || !VONG.length) return mat;
    mat.onBeforeCompile = (sh) => {
      const vs = sh.vertexShader, fs = sh.fragmentShader;
      if (vs.indexOf('#include <project_vertex>') < 0 || fs.indexOf('#include <emissivemap_fragment>') < 0 || fs.indexOf('#include <normal_fragment_begin>') < 0) return;
      Object.assign(sh.uniforms, uni, { ddDem: DD.dem });
      sh.vertexShader = vs.replace('#include <common>', '#include <common>\nvarying vec3 vTpP;').replace('#include <project_vertex>', '#include <project_vertex>\n\tvTpP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;');
      sh.fragmentShader = '#define TP_N ' + TP_N + '\n' + fs.replace('#include <common>', '#include <common>\nvarying vec3 vTpP;\nuniform float ddDem; uniform vec3 tpTruc; uniform vec4 tpK; uniform vec2 tpT[ TP_N ];')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + TP_FS);
    };
    mat.customProgramCacheKey = () => 'thap-pho-da-den-1-' + TP_N;
    mat.needsUpdate = true;
    return mat;
  };
  // toà sen dưới tượng đức Bổn Sư trong khám (toà sen của mô hình nằm chung nút với nền gạch đã ẩn): hai lớp cánh, đúng chỗ và cỡ của mô hình
  // (tâm x −1,414; cao 0,866…1,198; r 0,95); vật liệu riêng có ánh đèn của tháp để ban đêm sáng cùng pho tượng
  safe('toà sen', () => {
    const SE = U.batch();
    const sen = (r, y0, y1, mau) => { const g12 = new THREE.CylinderGeometry(r * K, r * K * 0.86, (y1 - y0) * K, 14); SE.add(g12, mau, { p: [TX - 1.414 * K, yThap + ((y0 + y1) / 2) * K, TZ] }); g12.dispose(); };
    sen(0.95, 0.85, 1.0, 0xb9975a); sen(0.86, 1.0, 1.2, 0xc9aa6a);
    const mat = ganDen(G.mats.vc.clone()); mat.name = 'thap:toa-sen';
    them(SE.mesh(mat, { cast: false, receive: true }), 'thap:toa-sen');
  });
  safe('đèn lồng tháp', () => {
    if (!DD || !DO.mai.length) return;
    const SB = U.batch(), LB = U.batch(), buoc = G.isTouch ? 2 : 1;
    DO.mai.forEach(([rG, yG], t) => {
      for (let k = t % buoc; k < 8; k += buoc) { const a = PI / 8 + k * PI / 4, r = (rG - 0.2) * K; DD.treo(SB, LB, TX + Math.cos(a) * r, yThap + yG * K - 0.1, TZ + Math.sin(a) * r, 0.5, 0.2); }
    });
    for (const [B, mat] of [[SB, G.mats.vc], [LB, G.mats.lantern]]) { if (!B.list.length || !mat) continue; const m = B.mesh(mat, { cast: false, receive: false }); m.name = 'thap:den'; m.matrixAutoUpdate = false; m.updateMatrix(); den.add(m); }
  });

  // ---------- biển chữ Việt ở chỗ các biển chữ Hán của mô hình gốc (hiện cùng mô hình) ----------
  safe('biển chữ', () => {
    if (!GB.addSign) return;
    // từ dưới lên; biển đứng ở tầng ba là biển tên tháp. Biển của mô hình gốc treo chúi xuống (mép trên ngả ra ngoài) nên biển mới cũng đặt chúi đúng như thế.
    const CHU = [['ĐẠI TỪ ĐẠI BI'], ['CHÁNH NIỆM'], ['PHẬT QUANG PHỔ CHIẾU'], ['BẢO', 'THÁP', 'PHỔ', 'ĐÀ'], ['TỪ BI HỶ XẢ'], ['PHÁP LUÂN THƯỜNG CHUYỂN'], ['QUỐC THÁI DÂN AN']];
    const TO = 1.15, V3 = THREE.Vector3;
    DO.bien.forEach(([x, y, z, w, h, dung, hx, hz, chui], i) => {
      const f = chui * PI / 180, cs = Math.cos(f), sn = Math.sin(f), Zv = new V3(hx * cs, -sn, hz * cs), Yv = new V3(hx * sn, cs, hz * sn), Xv = new V3().crossVectors(Yv, Zv);
      const m = GB.addSign(CHU[i] || CHU[0], w * K * TO, h * K * TO, TX + x * K, yThap + y * K, TZ + z * K, 0, dung ? { vertical: true, ppu: 420 } : { ppu: 420 });
      m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(Xv, Yv, Zv)); m.position.addScaledVector(Zv, 0.04); m.updateMatrix();
      m.name = 'thap:bien'; m.visible = false; V.bien.push(m);
    });
  });

  // ---------- dẫn đường, tên nơi chốn, điểm dừng ----------
  safe('dẫn đường', () => { // nút dẫn đường của sân tháp do 19-nui-thap.js đặt ('ntSan' ngay trước cửa tháp)
    const xc = TX - NEN - 2.0;   // trước cửa tháp
    if (W.places) W.places.push({ label: 'Bảo tháp Phổ Đà', desc: 'Tháp gỗ tám mặt trên đỉnh núi tháp, sau Quan Âm Các; từ cổng đá sau sân Quan Âm Các theo chín đợt bậc đá dọc sống núi đi lên', icon: 'lotus', x: xc, z: TZ });
    if (!G.poi || !G.ui || !G.ui.panel) return;
    G.poi.add({ id: 'qav-thap', label: 'Bảo tháp Phổ Đà', icon: 'lotus', x: xc, z: TZ, r: 2.2, desc: 'Tháp gỗ tám mặt, tầng dưới thờ đức Bổn Sư',
      onAction: () => {
        const body = U.el('div');
        for (const t of ['Bảo tháp Phổ Đà đứng trên đỉnh núi tháp, ngọn núi cao nhất của vườn Quan Âm, nối với núi Quan Âm bằng một sống núi có lối bậc đá. Tháp gỗ tám mặt, nhìn ngoài năm tầng với sáu lớp mái, dựng theo dáng những ngôi tháp gỗ cổ của Á Đông.',
          'Khám thờ ở tầng dưới cùng tôn trí tượng đức Bổn Sư Thích Ca Mâu Ni. Đứng trước cửa tháp chắp tay xá ba xá, rồi đi nhiễu quanh tháp theo chiều kim đồng hồ, mỗi bước một câu niệm Phật.',
          'Từ sân tháp nhìn về phía tây: lối bậc đá chạy dọc sống núi xuống mái Quan Âm Các, xa hơn là hồ Cam Lồ và lối rừng trúc dẫn ra cổng vườn.']) body.append(U.el('p', 'small', t));
        G.ui.panel({ title: 'Bảo tháp Phổ Đà', body, actions: [{ label: 'Đóng', primary: true, onClick: (close) => close() }] });
      } });
  });

  // =====================================================================
  //  MÔ HÌNH THÁP: tải sau khi game chạy; lỗi thì giữ tháp tạm
  // =====================================================================
  let now = 0, Loader = null, Decoder = null;
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low) || !!(navigator.connection && navigator.connection.saveData);
  const taiRieng = async (url) => { // dự phòng khi chưa có bộ tải chung W.ext.taiGLB
    if (!Loader || !Decoder) {
      const [L, M] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]);
      Loader = L.GLTFLoader; Decoder = M.MeshoptDecoder || M.default;
      if (!Loader || !Decoder || Decoder.supported === false) { const e = new Error('không dùng được GLTFLoader / MeshoptDecoder'); e.khongThuLai = true; throw e; }
    }
    const loader = new Loader(); loader.setMeshoptDecoder(Decoder);
    return loader.loadAsync(url);
  };
  function place(gltf) {
    const src = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!src) throw new Error('mô hình không có cảnh');
    const root = src.clone(true);
    root.traverse((o) => { if (o.name === 'nen' || (o.parent && o.parent.name === 'nen')) o.visible = false; });   // nền gạch của mô hình: sân đỉnh và nền bát giác của game thay
    root.updateMatrixWorld(true);
    const bb = new THREE.Box3();
    root.traverse((o) => { if (o.isMesh && o.visible && !(o.parent && o.parent.visible === false)) bb.expandByObject(o); });
    const size = bb.getSize(new THREE.Vector3());
    if (!(size.y > DO.cao * 0.8 && size.y < DO.cao * 1.25 && size.x > 8 && size.x < 30)) throw new Error('mô hình tháp sai cỡ: ' + [size.x, size.y, size.z].map((v) => v.toFixed(1)).join(' × '));
    const aniso = Math.min(8, G.renderer.capabilities.getMaxAnisotropy()), swap = new Map(); let tris = 0, maps = 0;
    const lam = (m) => {
      if (!m) return m;
      if (!swap.has(m)) {
        if (m.map) { m.map.anisotropy = aniso; m.map.needsUpdate = true; maps++; try { G.renderer.initTexture(m.map); } catch (e) { /* lần vẽ đầu tự đẩy ảnh lên */ } }
        const nm = new THREE.MeshLambertMaterial({ map: m.map || null, color: m.color ? m.color.clone() : 0xffffff, side: m.side, alphaTest: m.alphaTest || 0 }); nm.name = 'thap:' + (m.name || 'mo-hinh');
        swap.set(m, ganDen(nm));
      }
      return swap.get(m);
    };
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      if (o.visible) tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
      const old = o.material; o.material = Array.isArray(old) ? old.map(lam) : lam(old);
      o.castShadow = true; o.receiveShadow = true;
    });
    if (tris < 8000) throw new Error('mô hình tháp quá ít mặt: ' + tris);
    if (!maps) throw new Error('mô hình tháp không có ảnh bề mặt');
    const g = new THREE.Group(); g.name = 'thap:mo-hinh'; g.add(root); g.scale.setScalar(K); g.position.set(TX, yThap, TZ); hold.add(g); g.updateMatrixWorld(true);
    V.mesh = g; V.tris = Math.round(tris);
    V.show = (on) => {
      on = !!on; g.visible = on; den.visible = on; for (const b of V.bien) b.visible = on; if (V.tam) V.tam.visible = !on; V.credit = on ? CREDIT : null;
      try { G.renderer.shadowMap.needsUpdate = true; } catch (e) { /* bỏ qua */ }
    };
    V.show(true);
  }
  async function load() {
    V.state = 'loading'; V.tries++;
    try {
      V.url = V.tries > 1 || nhe() ? V.cfg.urlNhe : V.cfg.url;
      let gltf;
      try { gltf = await (W.ext && typeof W.ext.taiGLB === 'function' ? W.ext.taiGLB(V.url) : taiRieng(V.url)); } catch (e) { if (e && e.khongThuLai) V.tries = 99; throw e; }
      try { place(gltf); } catch (e) { V.tries = 99; throw e; }
      V.state = 'ready'; V.error = null;
    } catch (e) {
      V.error = (e && e.message) || String(e);
      if (V.tries < 2) { V.state = 'idle'; V.next = now + 45; }
      else { V.state = 'failed'; console.warn('[tháp Phổ Đà] không tải được mô hình tháp — giữ tháp tạm: ' + V.error); }
    }
  }
  if (G.onUpdate) G.onUpdate((dt, t) => {
    now = t || 0;
    if (V.state !== 'idle' || now < V.next) return;
    load();
  }, 57);

  // ghi công tác giả (CC BY 4.0) ở cuối bảng Cài đặt, khi mô hình tháp đang hiện
  if (G.events && G.events.on) G.events.on('ui:settings', (hop) => {
    if (!hop || !hop.appendChild || !V.credit) return;
    const p = U.el('p', 'muted small', V.credit.text + ' ');
    [['Xem mô hình gốc', V.credit.href], ['Giấy phép CC BY 4.0', V.credit.licence]].forEach(([label, href], i) => {
      const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px';
      if (i) p.append(' · ');
      p.append(a);
    });
    hop.appendChild(p);
  });
}
