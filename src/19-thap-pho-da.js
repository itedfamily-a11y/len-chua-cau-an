// =====================================================================
//  BẢO THÁP PHỔ ĐÀ — TOÀ THÁP GỖ TÁM MẶT SAU QUAN ÂM CÁC, TRÊN ĐÀI CAO HƠN SÂN ĐỈNH NÚI (2026-12-03)
//  Chủ chùa gửi mô hình "Chinese Buddhist Pagoda" của Aaron Huo (Sketchfab, CC BY 4.0) và hỏi nên thay Quan Âm Các hay giữ; sau khi xem ảnh dựng thử
//  chủ chùa chọn "Dựng thêm tháp": GIỮ Quan Âm Các, dựng tháp phía sau trên một nền cao hơn, đổi các biển chữ Hán sang biển chữ Việt.
//  File gốc 84 MB, 501 369 mặt, mười ảnh 2048 px. File trong game (tests-local/thap-pho-da-tools, xem LENH.md ở đó):
//      assets/mo-hinh/thap-pho-da.glb      máy tính: 80 855 mặt (77 920 mặt được vẽ), ba ảnh WebP 2048 / 1024 / 1024 px, 5,0 MB
//      assets/mo-hinh/thap-pho-da-nhe.glb  máy cảm ứng / đồ hoạ thấp / tiết kiệm dữ liệu: 33 878 mặt, ảnh 1024 / 512 / 512 px, 1,8 MB
//  Toạ độ trong file = 0,35 × toạ độ gốc, không xoay, không dời: trục tháp ở x = z = 0, +Y lên trên, mặt chính (cửa, tượng, biển) quay về −X = hướng TÂY trong
//  game, tức quay lưng Quan Âm Các nhìn ra hồ. Trong game tháp dựng ở tỉ lệ QA_SITE.thap.s (0,32) của mô hình gốc → nhân thêm K = s / 0,35.
//  Nút của file: 'than' (thân gỗ, mái), 'chop' (chóp), 'tuong' (tượng đức Thích Ca ở khám tầng một), 'nen' (nền gạch của mô hình: ẩn, đài của game thay).
//  Biển chữ Hán của mô hình gốc đã bỏ khi chuyển file; biển chữ Việt vẽ bằng canvas đặt đúng chỗ các biển cũ (BIEN bên dưới).
//
//  NƠI DỰNG (số đo ở QA_SITE.thap, 19-quan-am-vien.js): mỏm đá sau sân đỉnh (cao tới 13,1 m) được trùm bằng một ĐÀI GẠCH mặt phẳng ở cao độ 13,5 m
//  (x 163,7…179,9; z −87…−71), tháp đứng giữa đài. Từ sân đỉnh (9 m) lên đài bằng HAI NHÁNH BẬC đối xứng nằm sát mép đông của sân, sau lưng Quan Âm Các:
//  chân bậc ở hai góc sau của sân (chiếu nghỉ 2,2 × 2,6 m), hai nhánh cùng leo vào giữa (27 cấp 16,7 × 30 cm), gặp nhau ở chiếu nghỉ trên ngay trục tháp
//  rồi bước sang đài. 19-nui-quan-am.js chừa chỗ: lan can mép đông của sân chỉ còn hai đoạn góc, ô vật cản và cây của sườn núi tránh đài.
//  ĐỘ CAO ĐI BỘ: lớp ngoài cùng của G.heightAt — trong đài và trong dải bậc thì trả đúng độ cao của đài / đường dốc của bậc (không lấy max với núi),
//  ngoài ra trả lớp dưới. G.cam.dia và tiếng bước chân (W.quanAmVien.surfaceAt) cũng thêm một lớp như thế.
//  ĐI LẠI: mọi mép đài, tường bậc là vật cản 'rail'; thân tháp là một vòng tròn, cột hiên là các vòng nhỏ; không vào trong tháp (khám thờ hẹp, đứng ngoài cửa chiêm bái).
//  Dựng bằng mã: bốn mặt tường gạch của đài (cùng ảnh gạch cũ của tường bao, 19-tuong-gach.js), gờ đá, trụ đá, lan can, mặt lát, nền bát giác dưới tháp,
//  bậc và tường bậc, sáu đèn đá (G.denDat / G.denCu), biển tên trên tường giữa hai nhánh bậc, tháp tạm tám mặt (hiện tới khi mô hình tải xong hoặc khi tải lỗi).
//  ĐÈN ĐÊM: đèn đá soi mặt lát, lan can (nguồn 'thapPD' của 19-den-dem.js); đèn lồng vàng treo ở đầu đao các tầng mái; ánh đèn hắt lên thân tháp tính ngay
//  trong vật liệu của tháp: mỗi tầng mái một vòng đèn hình bát giác dưới diềm (một vòng lặp theo TẦNG, không theo từng đoạn: gập điểm đang tô về mặt bát giác gần nhất).
//  Trạng thái: G.world.thapPhoDa = { site, state: 'idle' | 'loading' | 'ready' | 'failed', url, error, tris, show(bool), credit, y(x, z), den, bien, tam }.
//  Ghi công tác giả ở cuối bảng Cài đặt khi mô hình đang hiện.
// =====================================================================
function buildThapPhoDa(G) {
  const { THREE, util: U, scene } = G;
  const GB = G.build, W = G.world, col = G.collide;
  const QS = typeof QA_SITE !== 'undefined' ? QA_SITE : null, TP = QS && QS.thap, NU = QS && QS.nui;
  if (!TP || !NU || !GB || !W || !col || !G.nav || !G.mats) return;
  const { C, box, boxMM, glow } = GB;
  const PI = Math.PI;
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[tháp Phổ Đà]', name, e); if (G.errors) G.errors.push('Tháp Phổ Đà/' + name + ': ' + (e && e.message)); } };

  // ---------- số đo nơi dựng (thế giới) ----------
  const TX = TP.x, TZ = TP.z, Y = TP.y, TH = NU.cao, D = TP.dai, BA = TP.bac;
  const A = BA.chan, DA = BA.dau, NG = BA.nghi, RUN = A - DA;                          // chân bậc, đầu bậc cách trục z; chiếu nghỉ chân; bề dài một nhánh
  const CAP = Math.max(2, Math.round((Y - TH) / 0.167)), rh = (Y - TH) / CAP, td = RUN / CAP;   // 27 cấp 16,7 × 30,4 cm
  const HZ0 = TZ - D.z0, HZ1 = D.z1 - TZ;                                              // nửa bề sâu của đài về phía bắc, phía nam
  const XF = BA.x0, XE = BA.x1 + 0.2;                                                  // tim tường mặt tiền (sát mép sân), tim tường bậc phía đông (ngoài phạm vi đài)
  const DAYT = 0.4, LAN = 0.85, DAY = 5.5, YB = -1.2;                                  // tường lửng: dày, cao hơn mặt bậc; đáy tường ngoài (chìm trong sườn núi); đáy tường đài
  const lenBac = (l) => (l <= DA ? Y : l <= A ? TH + ((A - l) / RUN) * (Y - TH) : TH); // đường dốc của một nhánh bậc theo khoảng cách tới trục z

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
  const NANG = 0.14;      // nền bát giác nhô lên khỏi mặt lát của đài (một cấp thấp, bước thẳng lên được)
  const yThap = Y + NANG - DO.san * K;   // cao độ đặt gốc mô hình: mặt hiên của mô hình trùng mặt nền bát giác
  const NEN = DO.nen * K;                // nền bát giác trong game: tâm → giữa cạnh (6,4 m)
  const thapY = (x, z) => { // độ cao đi bộ trong đài và trong dải bậc; ngoài ra null
    if (x < XF - 0.25 || x > D.x1) return null;
    if (x >= D.x0) {
      if (z < D.z0 || z > D.z1) return null;
      const dx = Math.abs(x - TX), dz = Math.abs(z - TZ);
      return dx <= NEN && dz <= NEN && dx + dz <= NEN * 1.41421356 ? Y + NANG : Y;
    }
    const l = Math.abs(z - TZ);
    return l <= A + NG ? lenBac(l) : null;
  };

  const CREDIT = {
    text: 'Bảo tháp Phổ Đà sau Quan Âm Các là mô hình 3D "Chinese Buddhist Pagoda" của Aaron Huo trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (bỏ nền đất và nền gạch của mô hình, thay các biển chữ Hán bằng biển chữ Việt, giảm số mặt, thu nhỏ ảnh bề mặt, dựng nhỏ hơn mô hình gốc).',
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

  // ---------- vật liệu, ánh đèn đêm của đèn đá ----------
  const DD = typeof denDem === 'function' ? denDem(G) : null;
  const matDa = G.mats.vc.clone(); matDa.name = 'thap:da'; if (G.beMat && G.beMat.ganVatLieu) G.beMat.ganVatLieu(matDa);
  if (typeof tuongGach === 'function') tuongGach(G);                                    // bảo đảm đã có G.mats.tuong (ảnh gạch cũ của tường bao)
  const matGach = G.mats.tuong || new THREE.MeshLambertMaterial({ vertexColors: true, color: 0x77655e });
  const matXien = G.mats.vc.clone(); matXien.name = 'thap:da-xien';                     // mũ đá xiên của tường bậc: KHÔNG gắn vân bề mặt (19-be-mat.js coi mặt dốc là mái ngói → mũ đá sẽ ra vảy ngói)
  const S = U.batch(), SX = U.batch(), DEN = U.batch(), diemDen = [];

  // ---------- mặt tường gạch: lưới ô ~1,5 m, toạ độ ảnh theo toạ độ thế giới (một ô ảnh 2,7 × 1,33 m), vết loang ghi vào màu đỉnh ----------
  const GA = { P: [], N: [], UV: [], C: [], I: [] };
  const hash3 = (x, y, z) => { let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 1274126177); h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const sm1 = (t) => t * t * (3 - 2 * t);
  const vn = (x, y, z) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), fx = sm1(x - xi), fy = sm1(y - yi), fz = sm1(z - zi);
    let v = 0;
    for (let k = 0; k < 8; k++) { const dx = k & 1, dy = (k >> 1) & 1, dz = k >> 2; v += hash3(xi + dx, yi + dy, zi + dz) * (dx ? fx : 1 - fx) * (dy ? fy : 1 - fy) * (dz ? fz : 1 - fz); }
    return v;
  };
  const NV = W.nuiQuanAm, datY = (x, z) => (NV && NV.y ? NV.y(x, z) : 0);
  // một mặt đứng đi từ A tới B (nhìn vào mặt thì A bên trái): pháp tuyến (−dz, dx); đáy yb, đỉnh ta ở A và tb ở B (đỉnh xiên theo bậc)
  function gach(ax, az, bx, bz, yb, ta, tb) {
    const dx = bx - ax, dz = bz - az, L = Math.hypot(dx, dz), hm = Math.max(ta, tb) - yb;
    if (!(L > 0.01) || !(hm > 0.01)) return;
    const ux = dx / L, uz = dz / L, nx = -uz, nz = ux, nu = Math.max(1, Math.ceil(L / 1.5)), nv = Math.max(1, Math.ceil(hm / 1.4)), base = GA.P.length / 3;
    for (let i = 0; i <= nu; i++) {
      const t = i / nu, x = ax + dx * t, z = az + dz * t, top = ta + (tb - ta) * t, u = (x * ux + z * uz) / 2.7, dat = datY(x + nx * 0.4, z + nz * 0.4);
      for (let j = 0; j <= nv; j++) {
        const y = yb + (top - yb) * (j / nv);
        GA.P.push(x, y, z); GA.N.push(nx, 0, nz); GA.UV.push(u, y / 1.33);
        let k = 0.95 + 0.2 * (vn(x * 0.19 + 11, y * 0.3, z * 0.19 - 7) - 0.5) + 0.12 * (vn(x * 0.62 - 3, y * 0.9 + 5, z * 0.62 + 13) - 0.5);   // mảng sáng tối lớn
        k *= 1 - 0.14 * vn(x * 0.9 + 31, y * 0.11, z * 0.9 - 17);                                                                             // vệt nước chảy dọc tường
        const am = U.clamp(1 - (y - dat) / 1.6, 0, 1); k *= 1 - 0.26 * am * am;                                                               // ố ẩm sát mặt đất
        if (top - y < 0.2) k *= 0.92;                                                                                                         // vệt tối dưới gờ đá
        const reu = am * U.clamp((vn(x * 0.33 - 21, 0.3, z * 0.33 + 9) - 0.42) * 2.4, 0, 1);                                                  // rêu từng đám ở chân tường
        GA.C.push(k * (1 - 0.26 * reu), k * (1 - 0.14 * reu), k * (1 - 0.4 * reu));
      }
    }
    const R = nv + 1;
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = base + i * R + j, b = a + R; GA.I.push(a, b, b + 1, a, b + 1, a + 1); }
  }
  // tường lửng dày DAYT từ (x0, z0) tới (x1, z1) (thẳng trục): hai mặt gạch (đáy ybL ở phía pháp tuyến (−dz, dx), ybR phía kia), hai đầu, mũ đá xiên theo đỉnh
  function tuongLung(x0, z0, x1, z1, ybL, ybR, ta, tb) {
    const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), ux = dx / L, uz = dz / L, h = DAYT / 2, px = -uz * h, pz = ux * h;
    gach(x0 + px, z0 + pz, x1 + px, z1 + pz, ybL, ta, tb);
    gach(x1 - px, z1 - pz, x0 - px, z0 - pz, ybR, tb, ta);
    gach(x0 - px, z0 - pz, x0 + px, z0 + pz, Math.min(ybL, ybR), ta, ta);
    gach(x1 + px, z1 + pz, x1 - px, z1 - pz, Math.min(ybL, ybR), tb, tb);
    const goc = Math.atan2(tb - ta, L), len = Math.hypot(L, tb - ta) + 0.08, docX = Math.abs(ux) > 0.5, w = DAYT + 0.14;
    box(Math.abs(goc) > 0.02 ? SX : S, (x0 + x1) / 2, (ta + tb) / 2 + 0.075 / Math.cos(goc) - 0.01, (z0 + z1) / 2, docX ? len : w, 0.15, docX ? w : len, C.stone, { r: docX ? [0, 0, ux > 0 ? goc : -goc] : [uz > 0 ? -goc : goc, 0, 0] });
  }
  const tru = (x, z, yb, yt, w = 0.56) => { // trụ đá vuông có mũ
    box(S, x, (yb + yt) / 2, z, w, yt - yb, w, C.stoneD); box(S, x, yt + 0.06, z, w + 0.14, 0.12, w + 0.14, C.stone); box(S, x, yt + 0.2, z, w * 0.55, 0.16, w * 0.55, C.stoneL);
  };
  const lanCan = (x0, z0, x1, z1, y) => { // lan can đá cùng kiểu sân đỉnh: bờ, tấm chắn, tay vịn, trụ mỗi ~2,7 m (vật cản ghi riêng)
    const docZ = Math.abs(x1 - x0) < 0.01, L = docZ ? Math.abs(z1 - z0) : Math.abs(x1 - x0), n = Math.max(1, Math.round(L / 2.7)), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const sz = (a, b) => (docZ ? [b, a] : [a, b]), k = sz(L, 0.4), p = sz(L, 0.12), r = sz(L + 0.1, 0.2);
    box(S, cx, y + 0.07, cz, k[0], 0.14, k[1], C.stoneD); box(S, cx, y + 0.5, cz, p[0], 0.56, p[1], C.stone); box(S, cx, y + 0.95, cz, r[0], 0.12, r[1], C.stoneL);
    for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; box(S, x, y + 0.55, z, 0.3, 1.1, 0.3, C.stoneD); box(S, x, y + 1.14, z, 0.38, 0.1, 0.38, C.stone); }
  };
  const denDa = (x, z, y) => { // đèn đá dựng bằng mã (bản dự phòng) + sổ G.denDat, như đèn của núi
    box(DEN, x, y + 0.12, z, 0.56, 0.24, 0.56, C.stoneD); box(DEN, x, y + 0.72, z, 0.26, 0.96, 0.26, C.stone); box(DEN, x, y + 1.27, z, 0.5, 0.14, 0.5, C.stoneD);
    box(DEN, x, y + 1.52, z, 0.36, 0.36, 0.36, 0xe9d7a4); box(DEN, x, y + 1.76, z, 0.6, 0.12, 0.6, C.stoneD); box(DEN, x, y + 1.88, z, 0.3, 0.12, 0.3, C.stone);
    col.circle(x, z, 0.36, 'stonelamp');
    (G.denDat || (G.denDat = [])).push({ x, y, z, h: 2.0 });
    glow(x, y + 1.52, z, 1.2, [1, 0.78, 0.42], true);
    diemDen.push([x, y + 1.52, z]);
  };

  // =====================================================================
  //  ĐÀI THÁP
  // =====================================================================
  let matSan = null;
  safe('đài tháp', () => {
    // mặt tây (chỉ lộ phần trên hai nhánh bậc); ba mặt bắc, nam, đông xây giật ba cấp cho đài cao 13,5 m khỏi thành một khối hộp trơn:
    // cấp dưới (tới 4,5 m) nhô 0,8 m, cấp giữa (tới 9 m) nhô 0,4 m, cấp trên thẳng mép đài; mặt mỗi cấp lát một dải đá gờ, mỗi mặt hai trụ ốp, góc đông có trụ đá
    gach(D.x0, D.z0, D.x0, D.z1, TH - 0.6, Y, Y);
    for (const [ya, yb, e] of [[YB, 4.5, 0.8], [4.5, 9.0, 0.4], [9.0, Y, 0]]) {
      const x0 = e ? D.x0 + 0.5 : D.x0, x1 = D.x1 + e, z0 = D.z0 - e, z1 = D.z1 + e, yt = e ? yb - 0.2 : yb - 0.24;
      gach(x1, z1, x1, z0, ya, yb, yb); gach(x1, z0, x0, z0, ya, yb, yb); gach(x0, z1, x1, z1, ya, yb, yb);
      if (e) { // dải đá gờ phủ mặt cấp, nhô 10 cm
        boxMM(S, D.x1 - 0.05, yb - 0.2, z0 - 0.1, x1 + 0.1, yb + 0.04, z1 + 0.1, C.stoneL);
        boxMM(S, x0, yb - 0.2, z0 - 0.1, D.x1 - 0.05, yb + 0.04, D.z0 + 0.05, C.stoneL); boxMM(S, x0, yb - 0.2, D.z1 - 0.05, D.x1 - 0.05, yb + 0.04, z1 + 0.1, C.stoneL);
      }
      for (const f of [1 / 3, 2 / 3]) {
        const z = D.z0 + (D.z1 - D.z0) * f, x = D.x0 + (D.x1 - D.x0) * f;
        boxMM(S, x1, ya, z - 0.42, x1 + 0.2, yt, z + 0.42, C.stoneD);
        boxMM(S, x - 0.42, ya, z0 - 0.2, x + 0.42, yt, z0, C.stoneD); boxMM(S, x - 0.42, ya, z1, x + 0.42, yt, z1 + 0.2, C.stoneD);
      }
      if (e) for (const z of [z0, z1]) boxMM(S, x1 - 0.5, ya, z - (z < TZ ? 0.2 : 0.5), x1 + 0.2, yt, z + (z < TZ ? 0.5 : 0.2), C.stoneD);   // trụ góc đông của cấp dưới, cấp giữa
    }
    // gờ đá mép trên (mặt lát phủ lên)
    const mep = (x0, z0, x1, z1) => boxMM(S, x0, Y - 0.24, z0, x1, Y, z1, C.stoneL);
    mep(D.x0 - 0.16, D.z0 - 0.16, D.x1 + 0.16, D.z0 + 0.34); mep(D.x0 - 0.16, D.z1 - 0.34, D.x1 + 0.16, D.z1 + 0.16);
    mep(D.x0 - 0.16, D.z0 + 0.34, D.x0 + 0.34, D.z1 - 0.34); mep(D.x1 - 0.34, D.z0 + 0.34, D.x1 + 0.16, D.z1 - 0.34);
    // bốn trụ góc của cấp trên (hai góc tây nhỏ hơn cho khỏi lấn bậc)
    tru(D.x1 - 0.2, D.z0 + 0.2, 9.0, Y + 1.3, 0.9); tru(D.x1 - 0.2, D.z1 - 0.2, 9.0, Y + 1.3, 0.9);
    tru(D.x0 + 0.25, D.z0 + 0.2, DAY, Y + 1.3, 0.7); tru(D.x0 + 0.25, D.z1 - 0.2, DAY, Y + 1.3, 0.7);
    // lan can bốn phía, mép tây hở 2 × DA ở đầu bậc (hai trụ cổng)
    lanCan(D.x0 + 0.6, D.z0 + 0.2, D.x1 - 0.65, D.z0 + 0.2, Y); lanCan(D.x0 + 0.6, D.z1 - 0.2, D.x1 - 0.65, D.z1 - 0.2, Y);
    lanCan(D.x1 - 0.2, D.z0 + 0.65, D.x1 - 0.2, D.z1 - 0.65, Y);
    lanCan(D.x0 + 0.2, D.z0 + 0.55, D.x0 + 0.2, TZ - DA - 0.25, Y); lanCan(D.x0 + 0.2, TZ + DA + 0.25, D.x0 + 0.2, D.z1 - 0.55, Y);
    tru(D.x0 + 0.2, TZ - DA - 0.25, Y - 0.2, Y + 1.5, 0.5); tru(D.x0 + 0.2, TZ + DA + 0.25, Y - 0.2, Y + 1.5, 0.5);
    col.box(D.x0, D.z0 - 0.95, D.x1 + 0.95, D.z0 + 0.45, 'rail'); col.box(D.x0, D.z1 - 0.45, D.x1 + 0.95, D.z1 + 0.95, 'rail');   // vật cản 2D: trùm luôn hai cấp đài nhô ra ở dưới
    col.box(D.x1 - 0.45, D.z0, D.x1 + 0.95, D.z1, 'rail');
    col.box(D.x0 - 0.16, D.z0, D.x0 + 0.45, TZ - DA, 'rail'); col.box(D.x0 - 0.16, TZ + DA, D.x0 + 0.45, D.z1, 'rail');
    // mặt lát của đài (cùng hoạ tiết đá lát của sân đỉnh)
    const tex = U.canvasTex(256, 256, (g, w, h) => {
      g.fillStyle = '#7f7566'; g.fillRect(0, 0, w, h);
      const rnd = U.rng(43);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const v = 0.9 + rnd() * 0.16, s = w / 2;
        g.fillStyle = `rgb(${(190 * v) | 0},${(182 * v) | 0},${(168 * v) | 0})`; g.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
        for (let k = 0; k < 90; k++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '70,55,40' : '255,245,225'},${rnd() * 0.09})`; g.fillRect(i * s + rnd() * s, j * s + rnd() * s, 3, 3); }
      }
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = Math.min(8, G.renderer.capabilities.getMaxAnisotropy());
    const YS = Y + 0.03, geo = new THREE.BufferGeometry(), P = [D.x0, YS, D.z0, D.x0, YS, D.z1, D.x1, YS, D.z1, D.x1, YS, D.z0];
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([D.x0 / 2.4, -D.z0 / 2.4, D.x0 / 2.4, -D.z1 / 2.4, D.x1 / 2.4, -D.z1 / 2.4, D.x1 / 2.4, -D.z0 / 2.4], 2)); geo.setIndex([0, 1, 2, 0, 2, 3]);
    matSan = new THREE.MeshLambertMaterial({ map: tex }); matSan.name = 'thap:san';
    const m = new THREE.Mesh(geo, matSan); m.receiveShadow = true; m.castShadow = false; them(m, 'thap:san');
    if (G.beMat && G.beMat.san) G.beMat.san(matSan);
    // nền bát giác dưới tháp: hai lớp đá, mặt phẳng quay về bốn hướng như thân tháp
    const bat = (a, y0, y1, mau) => { const g8 = new THREE.CylinderGeometry(a / Math.cos(PI / 8), a / Math.cos(PI / 8), y1 - y0, 8); S.add(g8, mau, { p: [TX, (y0 + y1) / 2, TZ], r: [0, PI / 8, 0] }); g8.dispose(); };
    bat(NEN, Y - 0.1, Y + NANG - 0.035, C.stoneD); bat(NEN - 0.3, Y, Y + NANG, C.stoneL);
    // (toà sen dưới tượng trong khám dựng ở bước 'toà sen', sau khi có ánh đèn của tháp)
    // bốn đèn đá ở bốn góc đài
    for (const x of [D.x0 + 1.15, D.x1 - 1.15]) for (const z of [D.z0 + 1.15, D.z1 - 1.15]) denDa(x, z, Y);
  });

  // =====================================================================
  //  HAI NHÁNH BẬC, CHIẾU NGHỈ, TƯỜNG BẬC
  // =====================================================================
  safe('bậc lên đài', () => {
    for (const s of [-1, 1]) {
      const zl = (l) => TZ + s * l, HZ = s < 0 ? HZ0 : HZ1, zc = zl(A + NG + DAYT / 2);
      // 26 mặt bậc (mặt thứ 27 là chiếu nghỉ trên); cả dãy lùi nửa mặt bậc so với đường dốc như bậc đá của núi
      for (let i = 0; i < CAP - 1; i++) { const l0 = A - (i + 0.5) * td, top = TH + (i + 1) * rh; boxMM(S, XF + DAYT / 2, top - 0.8, zl(l0), D.x0, top, zl(l0 - td - 0.02), i % 2 ? C.stone : C.stoneL); }
      boxMM(S, XF, TH - 0.9, zl(A + NG), D.x0, TH + 0.02, zl(A - 0.5 * td - 0.02), C.stoneL);                                   // chiếu nghỉ chân bậc (ngang mặt sân đỉnh)
      // tường mặt tiền: đoạn xiên theo nhánh bậc (đi +z: mặt tây là mặt pháp tuyến)
      if (s < 0) tuongLung(XF, zl(A), XF, zl(DA), TH - 0.6, TH - 0.2, TH + LAN, Y + LAN); else tuongLung(XF, zl(DA), XF, zl(A), TH - 0.6, TH - 0.2, Y + LAN, TH + LAN);
      tru(XF, zl(A), TH - 0.6, TH + LAN + 0.4); tru(XF, zl(DA), TH - 0.6, Y + LAN + 0.4);
      // tường bậc phía đông ngoài phạm vi đài: đoạn xiên tới trụ góc đài, đoạn bằng dọc chiếu nghỉ; tường cuối chiếu nghỉ
      const yH = lenBac(HZ) + LAN;
      if (s < 0) { tuongLung(XE, zl(A + NG + DAYT), XE, zl(A), TH - 0.5, DAY, TH + LAN, TH + LAN); tuongLung(XE, zl(A), XE, zl(HZ + 0.1), TH - 0.5, DAY, TH + LAN, yH); }
      else { tuongLung(XE, zl(HZ + 0.1), XE, zl(A), TH - 0.5, DAY, yH, TH + LAN); tuongLung(XE, zl(A), XE, zl(A + NG + DAYT), TH - 0.5, DAY, TH + LAN, TH + LAN); }
      tuongLung(XF + 0.5, zc, XE - DAYT / 2, zc, s < 0 ? TH - 0.5 : DAY, s < 0 ? DAY : TH - 0.5, TH + LAN, TH + LAN);
      tru(XE, zc, DAY, TH + LAN + 0.4); tru(XF + 0.33, zc, TH - 0.6, TH + LAN + 0.4, 0.5);
      // vật cản
      col.box(XE - 0.25, Math.min(zl(A + NG + DAYT + 0.05), zl(HZ)), XE + 0.25, Math.max(zl(A + NG + DAYT + 0.05), zl(HZ)), 'rail');
      col.box(XF + 0.05, Math.min(zl(A + NG), zl(A + NG + DAYT + 0.05)), XE + 0.25, Math.max(zl(A + NG), zl(A + NG + DAYT + 0.05)), 'rail');
      denDa(D.x0 - 0.5, zl(A + NG - 0.5), TH);                                                                                  // đèn đá ở góc trong của chiếu nghỉ
    }
    boxMM(S, XF + DAYT / 2, Y - 0.9, TZ - DA - 0.5 * td - 0.02, D.x0, Y + 0.03, TZ + DA + 0.5 * td + 0.02, C.stoneL);             // chiếu nghỉ trên, ngang mặt lát của đài
    tuongLung(XF, TZ - DA, XF, TZ + DA, TH - 0.6, Y - 0.9, Y + LAN, Y + LAN);                                                    // tường mặt tiền, đoạn giữa
    col.box(XF - 0.25, TZ - A - 0.3, XF + 0.25, TZ + A + 0.3, 'rail');
    // biển tên trên tường giữa, quay về sân sau Quan Âm Các
    box(S, XF - DAYT / 2 - 0.03, TH + 3.0, TZ, 0.06, 0.98, 3.36, C.stoneD);
    if (GB.addSign) GB.addSign(['BẢO THÁP PHỔ ĐÀ'], 3.2, 0.82, XF - DAYT / 2 - 0.07, TH + 3.0, TZ, -PI / 2, { ppu: 240 });
  });

  // ---------- gom lưới, đèn đêm của đèn đá ----------
  safe('gom lưới', () => {
    if (GA.I.length) {
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(GA.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(GA.N, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(GA.UV, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(GA.C, 3));
      g.setIndex(GA.I); g.computeBoundingSphere(); g.computeBoundingBox();
      const m = new THREE.Mesh(g, matGach); m.castShadow = true; m.receiveShadow = true; them(m, 'thap:gach');
    }
    if (S.list.length) them(S.mesh(matDa, { cast: true, receive: true }), 'thap:da');
    if (SX.list.length) them(SX.mesh(matXien, { cast: true, receive: true }), 'thap:da-xien');
    if (DEN.list.length) { const m = them(DEN.mesh(G.mats.vc, { cast: true, receive: true }), 'thap:den-da'); (G.denCu || (G.denCu = [])).push(m); }
    if (DD && diemDen.length) {
      V.nguon = DD.nguon('thapPD', diemDen.map(([x, y, z]) => [x, y, z, x, y, z]), { sang: 0.8, tat: 0.8, tran: 1.0, nen: 0, cat: 6 });
      DD.gan(matDa, V.nguon); DD.gan(matXien, V.nguon); if (matSan) DD.gan(matSan, V.nguon);
    }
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
  safe('dẫn đường', () => {
    const SAN = NU.san, N = (x, z, id) => G.nav.add(x, z, 'thap' + id);
    for (const s of [-1, 1]) {
      const t = s < 0 ? 'B' : 'N', zs = s < 0 ? SAN.z0 + 1.4 : SAN.z1 - 1.4;                // dải sân bên hông Quan Âm Các
      N(SAN.x0 + 5.5, zs, 'Hong1' + t); N((SAN.x0 + SAN.x1) / 2 + 2, zs, 'Hong2' + t); N(XF - 1.9, TZ + s * (A + NG * 0.42), 'Hong3' + t);
      N(XF + 1.15, TZ + s * (A + NG * 0.5), 'Chan' + t);
    }
    N(XF + 1.15, TZ, 'Dau'); N(D.x0 + 1.3, TZ, 'San');
    G.nav.built = false;
    if (W.places) W.places.push({ label: 'Bảo tháp Phổ Đà', desc: 'Tháp gỗ tám mặt trên đài cao sau Quan Âm Các; lên bằng hai nhánh bậc ở hai góc sau của sân đỉnh núi', icon: 'lotus', x: D.x0 + 1.3, z: TZ });
    if (!G.poi || !G.ui || !G.ui.panel) return;
    G.poi.add({ id: 'qav-thap', label: 'Bảo tháp Phổ Đà', icon: 'lotus', x: D.x0 + 1.5, z: TZ, r: 2.2, desc: 'Tháp gỗ tám mặt, tầng dưới thờ đức Bổn Sư',
      onAction: () => {
        const body = U.el('div');
        for (const t of ['Bảo tháp Phổ Đà đứng sau Quan Âm Các, trên đài cao nhất của núi. Tháp gỗ tám mặt, nhìn ngoài năm tầng với sáu lớp mái, dựng theo dáng những ngôi tháp gỗ cổ của Á Đông.',
          'Khám thờ ở tầng dưới cùng tôn trí tượng đức Bổn Sư Thích Ca Mâu Ni. Đứng trước cửa tháp chắp tay xá ba xá, rồi đi nhiễu quanh tháp theo chiều kim đồng hồ, mỗi bước một câu niệm Phật.',
          'Từ đài tháp nhìn về phía tây: mái Quan Âm Các ngay dưới chân, xa hơn là hồ Cam Lồ và lối rừng trúc dẫn ra cổng vườn.']) body.append(U.el('p', 'small', t));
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
    root.traverse((o) => { if (o.name === 'nen' || (o.parent && o.parent.name === 'nen')) o.visible = false; });   // nền gạch của mô hình: đài của game thay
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
