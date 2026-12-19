// =====================================================================
//  NẠP TRƯỚC KHI VÀO CHÙA (2026-12-18)
//  Chủ chùa: "game giờ vào bị giật giật, cho load trước khoảng 30s để nạp dữ liệu trước khi chơi để tránh giật".
//  Vì sao giật: các bộ tải mô hình hẹn giờ theo G.time (tường gạch 1 s, cây 1,5 s, trời ảnh 1,5 s, bề mặt 2 s, trúc 2 s, đèn đá 2,5 s,
//  hoa 4 s, đồ vườn 6 s, chim 7 s, bướm 9 s; vỏ chính điện, Tích Thiện Am, núi, tháp, cổng ngay từ đầu), G.time bắt đầu đếm lúc G.start
//  (99-boot) bật nút "Vào chùa". Người chơi bấm vào ngay thì cả loạt tải, giải nén, đưa ảnh lên GPU, dựng shader rơi vào 20–30 giây đầu
//  đang đi → khựng liên tục. Thêm: hai pho tượng và pho Phật giữa chính điện (18-ban-tho-quet.js) chỉ tải khi tới gần bàn thờ.
//  Cách làm: G.start vẫn dựng như cũ nhưng nút "Vào chùa" khoá lại, thay bằng thanh "Đang nạp cảnh chùa… N%":
//   1. nap: chờ mọi bộ tải hẹn giờ đã bắt đầu (CFG.moc giây) và không còn tệp nào đang tải suốt CFG.yen giây (đếm qua
//      THREE.DefaultLoadingManager: GLTFLoader, TextureLoader, ImageBitmapLoader đều báo itemStart / itemEnd, itemEnd của GLB tới sau
//      khi giải xong), hoặc quá CFG.toiDa giây (30 s) thì thôi. Trong lúc này G.napTruoc.dang = true: 18-ban-tho-quet.js tải luôn bốn pho
//      ở bàn thờ chính điện, không đợi người chơi tới gần.
//   2. dung: dựng sẵn shader cho MỌI vật liệu trong cảnh (renderer.compileAsync, hai lượt: vẽ thẳng ra màn hình và vẽ vào khung đệm
//      như chuỗi hậu kỳ 07-hau-ky.js, vì hai đường khác chương trình shader), đưa mọi ảnh lên GPU (renderer.initTexture, chỉ máy tính:
//      điện thoại ít bộ nhớ, để ảnh của khu xa lên khi tới), rồi vẽ thử 8 hướng quanh chỗ đứng và góc máy quay lượn xuống lúc vào (đưa lưới lên GPU). Mỗi khung làm một ít
//      để màn chào vẫn gõ tên được.
//   3. xong: mở nút "Vào chùa". Bộ đo sức máy (00-core qualityTick, 07-hau-ky doSucMay) chỉ đo sau khi vào chùa, để khung chậm lúc nạp
//      không hạ chất lượng cả lượt chơi.
//  Đọc: G.napTruoc { dang, giai: 'cho'|'nap'|'dung'|'xong', t, p, tep: { dang, bd, xong }, ly, ms, giuLai }. Sự kiện 'nap:xong' (ly: 'yen' | 'het-gio').
//  Nhờ chờ thêm: G.napGiu (mảng, mô-đun nào cũng đẩy vào được, kể cả mô-đun dựng TRƯỚC bước này) chứa hàm trả true khi còn muốn màn chào đợi
//  (vd 17-duoc-su-thap.js: ảnh 8192 px của tháp chưa xét xong). Vẫn không quá CFG.toiDa.
//  Thêm bộ tải hẹn giờ mới với start > CFG.moc − 1: nâng CFG.moc.
//  Bước khởi động 'nạp trước khi vào chùa' (99-boot.js), bước cuối: bọc G.start mà 99-boot gọi ngay sau các bước.
// =====================================================================
function installNapTruoc(G) {
  const CFG = {
    moc: 11,       // s: bộ tải hẹn giờ trễ nhất (bướm 9 s, chim 7 s rồi chuỗi tệp cách 0,6 s) đã bắt đầu
    yen: 2.5,      // s: không có tệp nào bắt đầu hay xong trong chừng này thì coi như đã nạp xong
    toiDa: 30,     // s: quá chừng này thì thôi chờ (máy hay mạng chậm), dựng hình rồi cho vào
    dungToiDa: 8,  // s: bước dựng hình quá chừng này thì cho vào luôn
    huong: 8,      // số hướng vẽ thử quanh chỗ đứng
    msKhung: 10,   // ms mỗi khung cho việc đưa ảnh lên GPU
  };
  const N = (G.napTruoc = { dang: false, giai: 'cho', t: 0, p: 0, tep: { dang: 0, bd: 0, xong: 0 }, ly: '', ms: { nap: 0, dung: 0, shader: 0, anh: 0, soAnh: 0 } });
  const btn = document.getElementById('enterBtn');
  let lucDong = 0; // performance.now() lần cuối có tệp bắt đầu hay xong

  // ---- đếm tệp đang tải qua bộ quản lý tải mặc định của three ----
  const M = THREE.DefaultLoadingManager;
  if (M && typeof M.itemStart === 'function' && typeof M.itemEnd === 'function') {
    const s0 = M.itemStart, e0 = M.itemEnd;
    M.itemStart = function (url) { N.tep.dang++; N.tep.bd++; lucDong = performance.now(); return s0.call(this, url); };
    M.itemEnd = function (url) { N.tep.dang = Math.max(0, N.tep.dang - 1); N.tep.xong++; lucDong = performance.now(); return e0.call(this, url); };
  }

  // ---- thanh nạp vẽ ngay trên nút "Vào chùa" ----
  let veCu = '';
  const ve = (p, chu) => {
    if (!btn) return;
    const x = Math.round(p * 100);
    if (veCu === chu + x) return; veCu = chu + x; // chỉ ghi lại khi số đổi
    btn.textContent = chu + ' ' + x + '%';
    btn.style.opacity = '1';
    btn.style.background = 'linear-gradient(90deg,#f6cf7c 0,#e0a344 ' + x + '%,#7a5a32 ' + x + '%,#6a4c2a 100%)';
  };
  const moNut = () => {
    if (!btn) return;
    btn.style.opacity = ''; btn.style.background = '';
    btn.disabled = false; btn.textContent = 'Vào chùa';
  };

  // ---- G.start (00-core, gọi cuối 99-boot): dựng như cũ, nhưng giữ nút lại cho tới khi nạp xong ----
  const goc = G.start;
  G.start = function () {
    goc.apply(this, arguments);
    if (!btn || G.started) return;
    btn.disabled = true; N.dang = true; N.giai = 'nap'; lucDong = performance.now();
    ve(0, 'Đang nạp cảnh chùa…');
  };

  // ---- bước dựng hình: shader, ảnh, lưới ----
  const D = { buoc: 0, t: 0, anh: null, i: 0, huong: 0, shaderXong: false, rt: null };
  function dungShader() {
    const R = G.renderer, S = G.scene, C = G.camera, t0 = performance.now();
    const lan = (rt) => { R.setRenderTarget(rt); try { return R.compileAsync ? R.compileAsync(S, C) : (R.compile(S, C), Promise.resolve()); } finally { R.setRenderTarget(null); } };
    let hua = [];
    try {
      D.rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: true }); // đường hậu kỳ: tô màu, chỉnh tông ở lượt sau → shader không tự chỉnh tông
      hua = [lan(D.rt), lan(null)];
    } catch (e) { console.warn('[nạp trước] dựng shader lỗi', e); }
    N.ms.shader = +(performance.now() - t0).toFixed(1); // phần chạy liền (máy không có KHR_parallel_shader_compile thì là cả việc dựng)
    Promise.all(hua).catch(() => {}).then(() => {
      if (D.rt) { D.rt.dispose(); D.rt = null; }
      N.ms.shaderXong = +(performance.now() - t0).toFixed(1); D.shaderXong = true;
    });
  }
  function gomAnh() {
    const set = new Set(), them = (v) => { if (v && v.isTexture && !v.isRenderTargetTexture && !v.isVideoTexture && v.version > 0 && v.image) set.add(v); };
    const vl = (m) => {
      if (!m) return;
      for (const k in m) { const v = m[k]; if (v && v.isTexture) them(v); }
      if (m.uniforms) for (const k in m.uniforms) { const u = m.uniforms[k]; if (u && u.value) { if (u.value.isTexture) them(u.value); else if (Array.isArray(u.value)) u.value.forEach(them); } }
    };
    G.scene.traverse((o) => { if (Array.isArray(o.material)) o.material.forEach(vl); else vl(o.material); });
    them(G.scene.background); them(G.scene.environment);
    return [...set];
  }
  const cam = new THREE.PerspectiveCamera();
  function veHuong(k) {
    const C = G.camera, R = G.renderer;
    cam.copy(C, false);
    if (k < CFG.huong) { cam.rotation.order = 'YXZ'; cam.rotation.set(-0.08, C.rotation.y + (k / CFG.huong) * Math.PI * 2, 0); }
    else { cam.position.set(0, 15, 60); cam.lookAt(0, 4, 8); } // góc máy quay lượn xuống lúc bấm "Vào chùa" (enterTemple, 00-core): nhìn cả sân từ trên cao
    // vẽ bằng chính máy quay chính (đặt tạm vào góc này rồi trả lại): 07-hau-ky chỉ đi chuỗi hậu kỳ (GTAO, tô màu) với máy quay chính, mà lần đầu
    // vẽ cả sân qua chuỗi ấy (lượt pháp tuyến của GTAO trên từng vật) làm GPU khựng gần nửa giây ngay lúc bấm vào. Góc Euler của máy quay chính không đụng tới.
    const p0 = C.position.clone(), q0 = C.quaternion.clone();
    const sm = R.shadowMap.needsUpdate; R.shadowMap.needsUpdate = false; // lượt vẽ thử không "ăn" lần cập nhật bóng đang chờ
    try { C.position.copy(cam.position); C.quaternion.copy(cam.quaternion); C.updateMatrixWorld(true); G.renderFrame(C); }
    finally { C.position.copy(p0); C.quaternion.copy(q0); C.updateMatrixWorld(true); R.shadowMap.needsUpdate = sm; }
  }

  // ---- mỗi khung ----
  let truoc = 0;
  G.onUpdate(() => {
    if (!N.dang) return;
    const bay = performance.now(), d = truoc ? Math.min(0.5, (bay - truoc) / 1000) : 0; truoc = bay; // giây thật (khung chậm lúc nạp vẫn đếm đủ)
    N.t += d;
    if (G.started) { N.dang = false; N.giai = 'xong'; return; } // phòng xa: đã vào chùa bằng đường khác

    if (N.giai === 'nap') {
      const fT = Math.min(1, N.t / (CFG.moc + CFG.yen)), fF = N.tep.bd ? N.tep.xong / N.tep.bd : 1;
      N.p = Math.max(N.p, Math.min(0.9, 0.9 * fT * (0.4 + 0.6 * fF)));
      const giu = (G.napGiu || []).filter((fn) => { try { return !!fn(); } catch (e) { return false; } }).length; N.giuLai = giu;
      const yen = N.t >= CFG.moc && N.tep.dang === 0 && (bay - lucDong) / 1000 >= CFG.yen && !giu;
      if (yen || N.t >= CFG.toiDa) {
        N.ly = yen ? 'yen' : 'het-gio'; N.ms.nap = +(N.t * 1000).toFixed(0);
        N.giai = 'dung'; D.t = 0; D.buoc = 0;
        N.p = Math.max(N.p, 0.9); ve(N.p, 'Đang dựng hình…');
      } else ve(N.p, 'Đang nạp cảnh chùa…');
      return;
    }

    if (N.giai === 'dung') {
      D.t += d;
      if (D.buoc === 0) { dungShader(); D.buoc = 1; return; }
      if (D.buoc === 1) { // ảnh lên GPU, mỗi khung chừng CFG.msKhung ms (chỉ máy tính)
        if (!D.anh) D.anh = G.isTouch ? [] : gomAnh();
        const t0 = performance.now();
        while (D.i < D.anh.length && performance.now() - t0 < CFG.msKhung) { try { G.renderer.initTexture(D.anh[D.i]); } catch (e) {} D.i++; }
        N.ms.anh += performance.now() - t0; N.ms.soAnh = D.i;
        N.p = Math.max(N.p, 0.9 + 0.05 * (D.anh.length ? D.i / D.anh.length : 1));
        if (D.i >= D.anh.length) D.buoc = 2;
      } else if (D.buoc === 2) { // vẽ thử từng hướng, mỗi khung một hướng
        try { veHuong(D.huong); } catch (e) { console.warn('[nạp trước] vẽ thử lỗi', e); D.huong = CFG.huong; }
        D.huong++;
        N.p = Math.max(N.p, 0.95 + 0.04 * Math.min(1, D.huong / (CFG.huong + 1)));
        if (D.huong > CFG.huong) D.buoc = 3; // CFG.huong hướng quanh chỗ đứng + góc từ trên cao
      } else if (D.buoc === 3 && (D.shaderXong || D.t >= CFG.dungToiDa)) {
        N.ms.dung = +(D.t * 1000).toFixed(0); N.ms.anh = +N.ms.anh.toFixed(1);
        N.p = 1; N.dang = false; N.giai = 'xong'; D.anh = null;
        moNut();
        G.events.emit('nap:xong', N.ly);
        console.info('[nạp trước] xong sau ' + (N.ms.nap / 1000).toFixed(1) + ' s nạp (' + N.ly + ', ' + N.tep.xong + ' tệp) + ' + (N.ms.dung / 1000).toFixed(1) + ' s dựng hình (' + N.ms.soAnh + ' ảnh)');
        return;
      }
      if (D.t >= CFG.dungToiDa && D.buoc < 3) D.buoc = 3; // quá lâu: bỏ phần còn lại
      ve(N.p, 'Đang dựng hình…');
    }
  }, 1100);
}
