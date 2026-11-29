// =====================================================================
//  BẦU TRỜI ẢNH CHỤP (2026-11-29) — trời hoàng hôn → đêm dùng 4 ảnh trời 360° có mây thật thay cho dải màu vẽ bằng code
//  Chủ chùa muốn bầu trời "3D" chứ không phẳng. Bốn ảnh trời "Pure Sky" của Poly Haven (giấy phép CC0, dùng tự do), mỗi ảnh ứng với một mốc giờ
//  của 05-world.js (KEYS t = 0 / 0,38 / 0,64 / 1):
//    t 0    chiều muộn, mây trôi : "Evening Road 01 (Pure Sky)" — Jarod Guest, Sergej Majboroda
//    t 0,38 hoàng hôn, mây hồng  : "Belfast Sunset (Pure Sky)"   — Greg Zaal, Dimitrios Savva, Jarod Guest
//    t 0,64 chạng vạng           : "Qwantani Dusk 2 (Pure Sky)"  — Greg Zaal, Jarod Guest
//    t 1    đêm, dải Ngân Hà      : "Qwantani Night (Pure Sky)"   — Greg Zaal, Jarod Guest
//  Ảnh gốc .hdr 4K đã đổi sang WebP (công cụ và lệnh: tests-local/be-mat-tools/LENH-BAU-TROI-BE-MAT.md): chỉ giữ nửa trên (đỉnh trời → chân trời),
//  xoay cho mặt trời của ảnh nằm đúng hướng mặt trời của game (ảnh đêm: mặt trăng của ảnh nằm đúng hướng trăng của game), phơi sáng chuẩn hoá
//  (vùng cao 20…70° trung bình 0,2 tuyến tính) cho đỡ vệt bậc thang ở 8 bit. Máy tính: 4096 × 1024; máy cảm ứng / máy yếu: bản -nhe 2048 × 512.
//  CÁCH LÀM: shader bầu trời của 05-world.js lấy mẫu hai ảnh của cặp mốc giờ đang qua (anhA, anhB, trộn anhF), nhân màu anhTint, rồi trộn vào
//  dải màu cũ từ độ cao 0° lên 9° (anhOn) — sát chân trời vẫn là màu chân trời / màu sương của mốc giờ nên đồi xa chìm vào sương liền mạch như cũ.
//  anhTint tính mỗi khung: kéo màu trung bình của ảnh (GIUA, đo lúc đổi ảnh) về màu "trời giữa" của mốc giờ = trộn(top, hor, 0,3) của 05-world.js,
//  đủ độ sáng và một nửa sắc màu (căn bậc hai) → giữ nhịp sáng tối, sắc cam hồng của game mà vẫn có mây, sao thật. Đĩa mặt trời, quầng nắng (giảm 60 %),
//  mặt trăng, sao vẽ bằng code vẫn giữ; sao code mờ bớt 40 % khi ảnh đêm đang hiện. Mặt trăng dời lên đúng chỗ trăng của ảnh đêm (TRANG).
//  Dự phòng: chưa tải / tải lỗi / máy bật tiết kiệm dữ liệu → anhOn = 0, trời y như cũ. Tải sau khi game chạy CFG.start giây, lỗi thử lại một lần.
//  Trạng thái: G.bauTroi = { state: 'idle' | 'loading' | 'ready' | 'failed' | 'skipped', nhe, error, on, show(bool), credit }.
// =====================================================================
function bauTroiAnh(G, skyU, W) {
  if (G.bauTroi) return G.bauTroi;
  const { THREE } = G;
  const CFG = { start: 1.5, retryAfter: 40, hue: 0.5, troiGiua: 0.3, fade: 1.5 };
  const ANH = [ // t: mốc giờ (KEYS của 05-world.js); giua: màu trung bình vùng cao 20…70° của ảnh (tuyến tính, đo bằng troi.mjs)
    { t: 0.0, url: 'assets/troi/troi-1', giua: [0.1708, 0.2254, 0.2833] },
    { t: 0.38, url: 'assets/troi/troi-2', giua: [0.1961, 0.197, 0.3027] },
    { t: 0.64, url: 'assets/troi/troi-3', giua: [0.2112, 0.2036, 0.3201] },
    { t: 1.0, url: 'assets/troi/troi-4', giua: [0.2201, 0.2081, 0.2104] },
  ];
  const TRANG = new THREE.Vector3(0.2857, 0.7694, 0.5714).normalize(); // mặt trăng của ảnh đêm sau khi xoay: phương vị 153,4° (như trăng cũ), cao 50,3°
  const CREDIT = {
    text: 'Bầu trời dùng bốn ảnh trời 360° của Poly Haven, giấy phép CC0 (dùng tự do): "Evening Road 01" (Jarod Guest, Sergej Majboroda), "Belfast Sunset" (Greg Zaal, Dimitrios Savva, Jarod Guest), "Qwantani Dusk 2" và "Qwantani Night" (Greg Zaal, Jarod Guest), bản Pure Sky; đã xoay, chỉnh màu và thu nhỏ cho vừa trò chơi.',
    href: 'https://polyhaven.com/hdris/skies',
    licence: 'https://creativecommons.org/publicdomain/zero/1.0/',
  };
  const B = (G.bauTroi = { state: 'idle', nhe: false, error: null, on: 0, tries: 0, next: CFG.start, credit: null, show: null, tex: [] });
  let want = 1, now = 0;
  B.show = (v) => { want = v ? 1 : 0; };
  const _t = new THREE.Color(), _g = [0, 0, 0];

  function load() {
    B.state = 'loading'; B.tries++;
    B.nhe = !!(G.isTouch || (G.quality && G.quality.low));
    const L = new THREE.TextureLoader(), got = [];
    let left = ANH.length, err = null;
    const aniso = Math.min(4, (G.renderer && G.renderer.capabilities && G.renderer.capabilities.getMaxAnisotropy()) || 1);
    ANH.forEach((a, i) => {
      L.load(a.url + (B.nhe ? '-nhe' : '') + '.webp', (tex) => {
        const im = tex.image, w = im && (im.naturalWidth || im.width), h = im && (im.naturalHeight || im.height);
        if (!(w >= 64 && h >= 16)) err = err || new Error('ảnh trời hỏng: ' + a.url);
        tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
        tex.anisotropy = aniso; tex.needsUpdate = true; got[i] = tex;
        if (--left === 0) done();
      }, undefined, (e) => { err = err || e || new Error('không tải được ' + a.url); if (--left === 0) done(); });
    });
    function done() {
      if (err || got.length !== ANH.length || got.some((t) => !t)) { got.forEach((t) => t && t.dispose()); fail(err); return; }
      B.tex = got; B.state = 'ready'; B.error = null; B.credit = CREDIT;
      skyU.moonDir.value.copy(TRANG);
    }
  }
  function fail(e) {
    B.error = (e && e.message) || (e && e.type) || String(e);
    if (B.tries < 2) { B.state = 'idle'; B.next = now + CFG.retryAfter; }
    else { B.state = 'failed'; console.warn('[bầu trời] không tải được ảnh trời — giữ trời vẽ bằng code: ' + B.error); }
  }

  if (G.onUpdate) G.onUpdate((dt, t) => { // sau updateTod (thứ tự 5) của 05-world.js
    now = t || 0;
    if (B.state === 'idle' && now >= B.next) {
      if (navigator.connection && navigator.connection.saveData) B.state = 'skipped'; // tiết kiệm dữ liệu: giữ trời cũ
      else load();
    }
    const tg = B.state === 'ready' ? want : 0;
    B.on += (tg - B.on) * Math.min(1, dt / CFG.fade * 3);
    if (Math.abs(tg - B.on) < 0.002) B.on = tg;
    skyU.anhOn.value = B.on;
    if (B.state !== 'ready') return;
    // cặp ảnh của mốc giờ đang qua
    const tt = G.tod ? G.tod.t : 0;
    let i = 0; while (i < ANH.length - 2 && tt > ANH[i + 1].t) i++;
    const a = ANH[i], b = ANH[i + 1], x = Math.min(1, Math.max(0, (tt - a.t) / (b.t - a.t))), f = x * x * (3 - 2 * x);
    skyU.anhA.value = B.tex[i]; skyU.anhB.value = B.tex[i + 1]; skyU.anhF.value = f;
    // màu: kéo trung bình của ảnh về màu "trời giữa" của mốc giờ (đủ độ sáng, một nửa sắc màu)
    _t.copy(skyU.top.value).lerp(skyU.hor.value, CFG.troiGiua);
    for (let k = 0; k < 3; k++) _g[k] = a.giua[k] + (b.giua[k] - a.giua[k]) * f;
    const lt = 0.2126 * _t.r + 0.7152 * _t.g + 0.0722 * _t.b, lg = 0.2126 * _g[0] + 0.7152 * _g[1] + 0.0722 * _g[2], kl = lt / Math.max(1e-5, lg);
    const tc = [_t.r, _t.g, _t.b], o = skyU.anhTint.value;
    const ch = (k) => Math.pow(Math.max(1e-5, tc[k] / Math.max(1e-5, _g[k]) / kl), CFG.hue) * kl;
    o.set(ch(0), ch(1), ch(2));
    if (W && W.stars) W.stars.material.opacity *= 1 - 0.4 * B.on;
  }, 6);

  // ghi công (CC0 không bắt buộc, vẫn ghi cho rõ nguồn) ở cuối bảng Cài đặt, khi ảnh trời đang hiện
  if (G.events && G.events.on) G.events.on('ui:settings', (box) => {
    const U = G.util;
    if (!box || !box.appendChild || !B.credit || !U || !U.el) return;
    const p = U.el('p', 'muted small', B.credit.text + ' ');
    [['Xem kho ảnh trời', B.credit.href], ['Giấy phép CC0', B.credit.licence]].forEach(([label, href], i) => {
      const el = U.el('a', null, label); el.href = href; el.target = '_blank'; el.rel = 'noopener noreferrer';
      el.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px';
      if (i) p.append(' · ');
      p.append(el);
    });
    box.appendChild(p);
  });
  return B;
}
