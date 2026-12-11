// =====================================================================
//  ĐI NHANH (module 27, 2026-12-11): tới ngay một nơi trong bản đồ / danh sách "Đi tới" thay vì đi bộ.
//  Chủ chùa: "Có, thêm đi nhanh" (sau đợt 3 của 19-mien-rong.js: thế giới rộng chừng 7 km, đi bộ ra bãi xa mất chừng nửa tiếng).
//  Nút "Đi nhanh" nằm cạnh "Đi tới đây" trên thẻ nơi đã chọn và ở mỗi dòng thẻ "Danh sách" của bảng "Bản đồ chùa" (26-ban-do.js).
//  G.diNhanh.toi(m), m = { x, z, ten, noi }:
//   1) mở hoạt động G.activity 'diNhanh' (khoá di chuyển, dừng đi tự động, ẩn nút điều khiển, không mở được bảng hay hoạt động khác trong lúc chuyển);
//   2) màn hình tối dần (lớp #diNhanh, z-index 45: trên bảng 40, dưới lời báo 50), giữa màn chữ "Đang tới …";
//   3) khi đã tối hẳn: chọn chỗ đứng được gần nơi đó nhất (choDung: đẩy ra khỏi vật cản; bị đẩy xa thì đứng ở nút đường tự đi gần nhất, các nút luôn
//      cách vật cản ≥ 0,45 m), đặt nhân vật (quay mặt theo hướng đi, hay về phía nơi đó nếu phải đứng lệch), đặt máy quay ngay sau lưng (G.cam.cut,
//      00-core.js: không trượt từ chỗ cũ tới), vùng đất mở thì dựng ngay ô đất và dải đường trong 400 m (19-mien-rong.js dungQuanh; phần xa hơn tự dựng
//      tiếp ở các khung sau), xét lại khối mô hình ngay nhịp sau (lamMoi), tải mô hình miền đông / tây nếu chưa tải (trừ máy bật tiết kiệm dữ liệu),
//      vẽ lại bóng nắng, phát sự kiện 'player:teleport' { x, z, tu: { x, z } } (22: gửi ngay vị trí mới cho người cùng đi chùa; 50: dừng đi nhiễu tháp);
//   4) chờ theo thời gian trò chơi tới khi ô đất quanh chỗ mới và cỏ đã tính xong (ít nhất 0,6 giây, nhiều nhất 2,5 giây), sáng dần, báo "Đã tới …".
//  Không chuyển khi chưa vào chùa, đang có hoạt động khác hay đang chuyển. Máy bật "giảm chuyển động": tối / sáng nhanh hơn.
//  Không lưu gì, không gửi gì thêm ngoài vị trí như khi đi bộ.
//  API: G.diNhanh = { toi(m) → Promise<boolean>, get dang (đang chuyển), choDung(x, z) → { x, z, lech } }.
// =====================================================================
function installDiNhanh(G) {
  const { util: U } = G;
  if (!U || !G.player || !G.cam || !G.activity || !G.ui || !G.events || !G.collide || !G.heightAt || !G.tween) return;
  const P = G.player, W = G.world || {};
  const giamCD = () => { try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
  const tietKiem = () => !!(navigator.connection && navigator.connection.saveData);

  G.ui.addStyle(`
#diNhanh{position:fixed;inset:0;z-index:45;background:#0f0804;opacity:0;pointer-events:none;display:grid;place-items:center}
#diNhanh.on{pointer-events:auto}
#diNhanh.an{display:none}
#diNhanh .dn-chu{color:var(--gold2,#f7d793);font:600 17px/1.45 var(--font,system-ui,sans-serif);text-align:center;padding:0 24px;max-width:36em}
`);
  const lop = document.createElement('div'); lop.id = 'diNhanh'; lop.className = 'an'; lop.setAttribute('aria-live', 'polite');
  const chu = document.createElement('div'); chu.className = 'dn-chu'; lop.appendChild(chu);
  document.body.appendChild(lop);
  const toi_ = (k) => { lop.style.opacity = String(k); };

  // chỗ đứng được gần (x, z) nhất: đẩy ra khỏi vật cản (và về vùng đi được của các khu); bị đẩy xa hay vẫn chạm vật cản thì lấy nút đường tự đi gần nhất
  function choDung(x, z) {
    const r = P.radius || 0.35, q = { x, z };
    try { G.collide.resolve(q, r); } catch (e) { q.x = x; q.z = z; }
    const lech = Math.hypot(q.x - x, q.z - z);
    let cham = false;
    try { cham = !!G.collide.hit(q.x, q.z, r * 0.9); } catch (e) { /* bỏ qua */ }
    if (lech < 1.5 && !cham) return { x: q.x, z: q.z, lech };
    const N = G.nav && G.nav.nodes;
    if (N && N.length) {
      const i = G.nav.nearest(x, z, false), n = i >= 0 ? N[i] : null;
      if (n && Math.hypot(n.x - x, n.z - z) < 14) return { x: n.x, z: n.z, lech: Math.hypot(n.x - x, n.z - z) };
    }
    return { x: q.x, z: q.z, lech };
  }

  function datMayQuay() {
    if (G.cam.cut) { G.cam.cut(); return; }
    const C = G.cam; C.blend = C.blendT = 0; C.yaw = P.yaw; C.collDist = C.dist;
    C.target.set(P.pos.x, P.pos.y + (P.camY || 1.55 * (G.chibi ? G.chibi.k : 1)), P.pos.z);
  }

  let dang = false;
  async function toi(m) {
    if (dang || !m || !Number.isFinite(m.x) || !Number.isFinite(m.z) || !G.started || G.activity.current) return false;
    if (!G.activity.begin('diNhanh')) return false;
    dang = true;
    const ten = String(m.noi || m.ten || 'nơi đã chọn'), nhanh = giamCD();
    let xong = false;
    try {
      G.audio?.play?.('ui');
      chu.textContent = 'Đang tới ' + ten + '…';
      toi_(0); lop.classList.remove('an'); lop.classList.add('on');
      await G.tween(nhanh ? 0.12 : 0.45, (k) => toi_(k), G.ease.inOut);
      toi_(1);
      await G.wait(0.05); // một khung tối hẳn đã vẽ xong
      // --- chuyển (chạy giữa hai khung hình: nhịp sau thấy đủ trạng thái mới) ---
      const x0 = P.pos.x, z0 = P.pos.z, q = choDung(m.x, m.z);
      let yaw = P.yaw;
      if (q.lech > 1.5) yaw = Math.atan2(m.x - q.x, m.z - q.z);            // đứng lệch: quay về phía nơi đã chọn
      else if (Math.hypot(q.x - x0, q.z - z0) > 2) yaw = Math.atan2(q.x - x0, q.z - z0); // còn lại: quay theo hướng đi (như vừa đi tới)
      P.stopWalk();
      P.placeAt(q.x, q.z, yaw);
      if (P.root) P.root.rotation.y = P.yaw;
      datMayQuay();
      const MR = W.mienRong;
      if (MR && MR.state === 'ready') {
        try {
          if (typeof MIEN_RONG !== 'undefined' && MIEN_RONG.ngoai(q.x, q.z) && MR.dungQuanh) MR.dungQuanh(q.x, q.z, 400);
          if (MR.lamMoi) MR.lamMoi();
          if (MR.tai && !tietKiem()) { if (q.x > 40) MR.tai('dong'); else if (q.x < -40) MR.tai('tay'); }
        } catch (e) { console.warn('[đi nhanh] miền rộng:', e); }
      }
      if (G.tod) G.tod.lastShadowTime = -1e9; // 05-world.js: bóng nắng vẽ lại ngay ở nhịp sau (bình thường cách nhau ≥ 2 giây)
      if (G.renderer && G.renderer.shadowMap) G.renderer.shadowMap.needsUpdate = true;
      G.events.emit('player:teleport', { x: q.x, z: q.z, tu: { x: x0, z: z0 } });
      // --- chờ cảnh quanh chỗ mới dựng xong (theo thời gian trò chơi: tab ẩn thì cũng chờ) ---
      const tMin = nhanh ? 0.3 : 0.6, tMax = 2.5;
      for (let t = 0; t < tMax; t += 0.1) {
        await G.wait(0.1);
        if (t + 0.1 < tMin) continue;
        const cho = (MR && MR.vung && MR.vung.cho) || 0, co = W.coDat && W.coDat.dangTinh ? W.coDat.dangTinh() : 0;
        if (!cho && !co) break;
      }
      await G.tween(nhanh ? 0.12 : 0.5, (k) => toi_(1 - k), G.ease.inOut);
      xong = true;
    } catch (e) {
      console.error('[đi nhanh]', e);
    } finally {
      toi_(0); lop.classList.remove('on'); lop.classList.add('an'); chu.textContent = '';
      dang = false;
      if (G.activity.current === 'diNhanh') G.activity.end();
    }
    if (xong) G.ui.toast('Đã tới ' + ten + '.', 2200);
    return xong;
  }

  G.diNhanh = { toi, choDung, get dang() { return dang; } };
}
