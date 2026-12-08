// =====================================================================
//  ÁNH TRỜI PHẢN CHIẾU (G.anhTroi, 2026-12-08) — chỉ máy tính
//  Chủ chùa xem một video thế giới 3D dựng bằng code: "các mô hình họ dựng rất sắc nét, ko xấu như các mô hình trong chùa". Một phần lý do: ngoài trời chùa chỉ có
//  đèn trời bán cầu + mặt trời, không có bản đồ môi trường. File này dựng bản đồ môi trường (scene.environment) từ CHÍNH quả cầu trời đang hiện
//  (shader trời của 05-world.js + ảnh trời của 19-bau-troi-anh.js, dùng chung uniform W.skyU), nên đổi theo giờ trong ngày như trời thật.
//  Ảnh hưởng: chỉ vật liệu PBR (MeshStandardMaterial / Physical) — tức các mô hình GLB và vài vật liệu PBR dựng bằng mã — chưa có bản đồ phản chiếu riêng;
//  three r160 không áp scene.environment cho Lambert / Phong nên các khối dựng bằng mã không đổi. Mô hình trong chùa gần như nhám hẳn (roughness 0,9–1), nên thứ thấy được
//  là ánh trời theo hướng (mặt hướng lên ngả màu trời, mặt bên ngả màu chân trời lúc hoàng hôn, mặt dưới tối hơn) và chút bóng loáng ở góc xiên, không phải gương soi.
//  Cường độ: vật liệu PBR còn envMapIntensity mặc định 1 được hạ về CFG.cuongDo (đánh dấu userData.anhTroi = 1); vật liệu đã tự đặt cường độ, đã có envMap riêng
//  (tượng, ban thờ chính điện) hay có userData.metalEnv (tượng dựng bằng mã chờ envMap của 18-ban-tho.js) giữ nguyên. Dò lại cảnh mỗi CFG.doLai giây cho mô hình tải sau.
//  Dựng lại: PMREMGenerator.fromScene (cube 256) khi giờ trong ngày / ảnh trời đổi đủ nhiều, tối đa CFG.moi giây một lần (vài ms trên máy tính); bản cũ huỷ sau khi gắn bản mới.
//  KHÔNG KHỰNG: bản đồ gắn ngay lúc khởi động (trước khung hình đầu) nên mọi shader PBR dựng một lần với nó; lần đo đầu (gắn ở giây thứ 2) làm cú khựng lúc vào game dài thêm
//  ~1 giây. Tắt bằng công tắc "Hình ngoài trời rõ nét" của 07-hau-ky.js (G.save.data.ngoaiTroi === false) thì thay bằng một bản đồ ĐEN cùng cỡ (ảnh y như không có bản đồ,
//  không phải dựng lại shader); bật lại thì gắn bản trời. Máy cảm ứng / máy yếu (lowQ trong 7 ngày lúc khởi động): không gắn gì. Máy hoá yếu giữa chừng (quality:low):
//  bỏ hẳn (scene.environment = null, một lần dựng lại shader). Mất ngữ cảnh WebGL: dựng lại khi khôi phục.
//  Trạng thái: G.anhTroi = { on (đang gắn bản trời), state, lan (số lần dựng), ms (lần dựng gần nhất), soVL (số vật liệu đã gán), cuongDo, setCuongDo(v), error }.
// =====================================================================
function installAnhTroi(G) {
  if (G.anhTroi) return G.anhTroi;
  const { THREE } = G, W = G.world, renderer = G.renderer, scene = G.scene;
  const CFG = { cuongDo: 0.5, moi: 3, doLai: 2, buocT: 0.008, buocF: 0.05, buocOn: 0.05 };
  const A = (G.anhTroi = { on: false, state: 'idle', lan: 0, ms: 0, soVL: 0, cuongDo: CFG.cuongDo, error: null, setCuongDo: null });
  if (!W || !W.sky || !W.skyU || !THREE.PMREMGenerator) { A.state = 'skipped'; return A; }
  const skyU = W.skyU;

  // cảnh riêng: một quả cầu trời dùng chung hình và uniform với trời thật; không xét / không ghi độ sâu (PMREM không xoá bộ đệm độ sâu giữa các mặt cube)
  const sm0 = W.sky.material;
  const mat = new THREE.ShaderMaterial({
    uniforms: skyU, vertexShader: sm0.vertexShader, fragmentShader: sm0.fragmentShader,
    side: THREE.BackSide, depthTest: false, depthWrite: false, fog: false, extensions: { derivatives: true },
  });
  const envScene = new THREE.Scene();
  const cau = new THREE.Mesh(W.sky.geometry, mat); cau.frustumCulled = false; envScene.add(cau);
  const denScene = new THREE.Scene(); denScene.background = new THREE.Color(0, 0, 0); // bản đồ đen: PMREM tô nền bằng màu này

  const lowQ = () => {
    if (G.quality && G.quality.low) return true;
    const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0);
    return a >= 0 && a < 7 * 864e5;
  };
  const coThe = () => !G.isTouch && !lowQ();
  const congTac = () => !(G.save && G.save.data && G.save.data.ngoaiTroi === false);

  let pm = null, rt = null, rtDen = null, hong = 0;
  const last = { t: -9, f: -9, on: -9, a: null, at: -1e9, vl: -1e9 };
  const ds = []; // vật liệu đã hạ cường độ (để đổi cường độ lúc chạy / trả về 1 khi tắt)

  function ganVatLieu() {
    scene.traverse((o) => {
      if (!o.isMesh || !o.material) return;
      const ms = Array.isArray(o.material) ? o.material : [o.material];
      for (let i = 0; i < ms.length; i++) {
        const m = ms[i];
        if (!m || !m.isMeshStandardMaterial || m.envMap) continue;
        const u = m.userData;
        if (u.anhTroi != null || u.metalEnv != null) continue;
        if (m.envMapIntensity !== 1) { u.anhTroi = -1; continue; } // đã tự đặt cường độ: để nguyên
        u.anhTroi = 1; m.envMapIntensity = A.on ? A.cuongDo : 1; ds.push(m);
      }
    });
    A.soVL = ds.length;
  }
  A.setCuongDo = (v) => { A.cuongDo = Math.max(0, +v || 0); if (A.on) for (const m of ds) m.envMapIntensity = A.cuongDo; };

  const giuBong = (fn) => { const sh = renderer.shadowMap.needsUpdate; try { return fn(); } finally { renderer.shadowMap.needsUpdate = sh; } }; // lượt vẽ cube không "ăn" lần cập nhật bóng đang chờ
  function veTroi() {
    const t0 = performance.now();
    if (!pm) pm = new THREE.PMREMGenerator(renderer);
    const nrt = giuBong(() => pm.fromScene(envScene, 0, 0.1, 1000));
    const cu = rt; rt = nrt;
    if (A.on) scene.environment = rt.texture;
    if (cu) cu.dispose();
    last.t = G.tod ? G.tod.t : 0; last.f = skyU.anhF.value; last.on = skyU.anhOn.value; last.a = skyU.anhA.value; last.at = G.time || 0;
    A.lan++; A.ms = +(performance.now() - t0).toFixed(1);
  }
  function denTex() {
    if (!pm) pm = new THREE.PMREMGenerator(renderer);
    if (!rtDen) rtDen = giuBong(() => pm.fromScene(denScene, 0, 0.1, 10));
    return rtDen.texture;
  }
  function batTroi() { A.on = true; scene.environment = rt.texture; for (const m of ds) m.envMapIntensity = A.cuongDo; }
  function tatTroi() { A.on = false; scene.environment = denTex(); for (const m of ds) m.envMapIntensity = 1; }
  function boHan() { // máy yếu: bỏ hẳn bản đồ (giải phóng bộ nhớ GPU)
    A.on = false; scene.environment = null; for (const m of ds) m.envMapIntensity = 1;
    for (const r of [rt, rtDen]) { try { r && r.dispose(); } catch (e) { /* bỏ qua */ } }
    try { if (pm) pm.dispose(); } catch (e) { /* bỏ qua */ }
    rt = rtDen = pm = null; A.state = 'off';
  }
  function hongMot(e) {
    A.error = (e && e.message) || String(e);
    try { boHan(); } catch (e2) { /* bỏ qua */ }
    A.state = ++hong >= 2 ? 'failed' : 'idle';
    if (A.state === 'failed') console.warn('[ánh trời] không dựng được bản đồ phản chiếu — giữ ánh sáng cũ: ' + A.error);
  }
  // dựng (hoặc dựng lại sau khi mất ngữ cảnh) và gắn theo công tắc
  function batDau() {
    try { veTroi(); if (congTac()) batTroi(); else tatTroi(); A.state = 'ready'; }
    catch (e) { hongMot(e); }
  }

  if (coThe()) batDau(); // ngay lúc khởi động: trước khung hình đầu, shader PBR dựng một lần với bản đồ này
  else A.state = 'off';

  G.onUpdate(() => { // sau 19-bau-troi-anh.js (thứ tự 6): uniform trời của khung này đã xong
    if (A.state === 'idle' && coThe()) { batDau(); return; } // lần trước lỗi một lần, hoặc vừa khôi phục ngữ cảnh
    if (A.state !== 'ready') return;
    if (!coThe()) { boHan(); return; }
    if (!congTac()) { if (A.on) tatTroi(); return; }
    if (!A.on) batTroi();
    const now = G.time || 0;
    if (now - last.vl >= CFG.doLai) { last.vl = now; ganVatLieu(); }
    if (now - last.at < CFG.moi) return;
    const t = G.tod ? G.tod.t : 0;
    if (Math.abs(t - last.t) < CFG.buocT && Math.abs(skyU.anhF.value - last.f) < CFG.buocF && Math.abs(skyU.anhOn.value - last.on) < CFG.buocOn && skyU.anhA.value === last.a) return;
    try { veTroi(); hong = 0; } catch (e) { hongMot(e); }
  }, 7);

  renderer.domElement.addEventListener('webglcontextrestored', () => { // mục tiêu cũ đã mất cùng ngữ cảnh: bỏ hết, khung sau dựng lại
    try { if (pm) pm.dispose(); } catch (e) { /* bỏ qua */ }
    pm = rt = rtDen = null; scene.environment = null; A.on = false;
    for (const m of ds) m.envMapIntensity = 1;
    if (A.state === 'ready') A.state = 'idle';
  });
  return A;
}
