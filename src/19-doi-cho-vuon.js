// =====================================================================
//  DỜI NGUYÊN KHỐI MỘT KHU VƯỜN (2026-12-02)
//  Chủ chùa: "Điện Dược Sư di chuyển sang phía bên trái Đại Hùng Bảo Điện, còn Quan Âm Các chuyển sang bên phải Đại Hùng Bảo Điện. Thu ngắn lối đi 2 bên đi".
//  Vườn Quan Âm (19-quan-am-vien.js) và vườn Dược Sư (19-duoc-su-vien.js) vẫn được VẼ bằng đúng những con số cũ, ở chỗ cũ ngoài tường trước, cổng trên
//  tường trước (gọi là "hệ vẽ": QA_SITE.ve / DS_SITE.ve). Vẽ xong, vuonDoi xoay cả khu 90° quanh tâm cổng và dời tới chỗ mới: cổng nằm trên tường hông
//  sân chùa, ngang chính điện. Cùng ý với G.frame (00-core.js): ghi mốc trước khi dựng, dời mọi thứ thêm vào sau mốc, mỗi thứ một lần.
//  Xoay bội số 90° nên hộp vật cản vẫn thẳng trục (chỉ đổi hai góc), elip đổi hai bán trục.
//  - vuonMoc(G) → mốc (độ dài các danh sách + hàm độ cao lúc ấy).
//  - vuonDoi(G, moc, D), D = { px, pz: tâm cổng trong hệ vẽ; gx, gz: tâm cổng ở thế giới; q: +1 xoay +90° (vườn bên đông), −1 xoay −90° (vườn bên tây);
//                              bbox: { x0, x1, z0, z1 } vùng thế giới của vườn (cho hàm độ cao) }
//    → { P(x, z) → [X, Z] (hệ vẽ → thế giới), L(X, Z) → [x, z] (ngược lại), hop(x0, z0, x1, z1) → [X0, X1, Z0, Z1], th (góc xoay) }.
//    Dời: vật cản, khối chắn máy quay, vật thêm vào cảnh (vị trí + hướng), nút dẫn đường, nơi chốn (W.places), điểm hoạt động (G.poi, tính lại độ cao),
//    quầng sáng, đom đóm, cánh hoa, khói, chỗ ngồi, chỗ đứng cây / đèn đá cho mô hình thay vào (G.cayDat / G.denDat), vùng cấm trang trí, vùng mái,
//    nguồn ánh đèn đêm mới (19-den-dem.js). Lớp độ cao do vườn thêm vào (mặt đảo, phiến đá) được đọc qua L() rồi cộng lên nền ở chỗ mới.
//  KHÔNG dời được: hàm móc khác (ranh giới đi lại col.resolve / x0At / x1At, hàm inside / surfaceAt của vườn) và vật tải về sau (mô hình cổng):
//  vườn tự viết những thứ ấy theo toạ độ thế giới, cổng dựng SAU khi dời.
// =====================================================================
function vuonMoc(G) {
  const W = G.world || {};
  const n = (a) => (a ? a.length : 0);
  return {
    col: G.collide.list.length, blk: G.cam.blockers.length, kids: G.scene.children.length, nav: G.nav.nodes.length, poi: G.poi ? G.poi.list.length : 0,
    places: n(W.places), glow: n(W.glows), petal: n(W.petalSources), smoke: n(W.smokeSpots), seats: n(W.seats), ff: n(W.fireflyAreas),
    cay: n(G.cayDat), den: n(G.denDat), truc: n(G.trucDat), ban: n(G.decorBans), roof: n(G.roofZones), hoa: n(G.hoaMHDat),
    nguon: Object.keys((G.denDem && G.denDem.nguonDa) || {}), h: G.heightAt,
  };
}
function vuonDoi(G, m, D) {
  const { THREE } = G, W = G.world || {}, q = D.q > 0 ? 1 : -1, th = q * Math.PI / 2;
  const P = (x, z) => [D.gx + q * (z - D.pz), D.gz - q * (x - D.px)];   // = xoay rotation.y = th quanh tâm cổng rồi dời (cùng quy ước với three và A.frame)
  const L = (X, Z) => [D.px - q * (Z - D.gz), D.pz + q * (X - D.gx)];
  const hop = (x0, z0, x1, z1) => { const a = P(x0, z0), b = P(x1, z1); return [Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1])]; };
  const xz = (o) => { const p = P(o.x, o.z); o.x = p[0]; o.z = p[1]; };
  const sau = (a, i0) => (a ? a.slice(i0) : []);
  // vật cản, khối chắn máy quay
  for (const c of sau(G.collide.list, m.col)) {
    if (c.t === 1) { const b = hop(c.x0, c.z0, c.x1, c.z1); c.x0 = b[0]; c.x1 = b[1]; c.z0 = b[2]; c.z1 = b[3]; }
    else { xz(c); if (c.t === 2) { const t = c.rx; c.rx = c.rz; c.rz = t; } }
  }
  for (const b of sau(G.cam.blockers, m.blk)) { const h = hop(b.min.x, b.min.z, b.max.x, b.max.z); b.min.x = h[0]; b.max.x = h[1]; b.min.z = h[2]; b.max.z = h[3]; }
  // vật thêm vào cảnh: lưới gộp (đỉnh ở toạ độ hệ vẽ, gốc ở 0), biển chữ, mặt nước… — dời vị trí, xoay thêm th
  const qR = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), th);
  for (const o of sau(G.scene.children, m.kids)) {
    const p = P(o.position.x, o.position.z); o.position.x = p[0]; o.position.z = p[1];
    o.quaternion.premultiply(qR); o.updateMatrix(); o.matrixWorldNeedsUpdate = true;
  }
  // danh sách điểm
  for (const n of sau(G.nav.nodes, m.nav)) xz(n);
  G.nav.built = false;
  for (const [a, i0] of [[W.places, m.places], [W.glows, m.glow], [W.petalSources, m.petal], [W.fireflyAreas, m.ff], [G.cayDat, m.cay], [G.denDat, m.den], [G.trucDat, m.truc || 0]]) for (const o of sau(a, i0)) xz(o);
  for (const s of sau(W.seats, m.seats)) { xz(s); if (Number.isFinite(s.yaw)) s.yaw += th; }
  for (const h of sau(G.hoaMHDat, m.hoa || 0)) { xz(h); h.yaw = (h.yaw || 0) + th; } // chỗ trồng hoa mô hình (19-hoa-mo-hinh.js); y giữ nguyên (đất phẳng) hoặc null (đọc độ cao lúc đặt)
  for (const s of sau(W.smokeSpots, m.smoke)) { const p = P(s[0], s[2]); s[0] = p[0]; s[2] = p[1]; }
  for (const a of [sau(G.decorBans, m.ban), sau(G.roofZones, m.roof)]) for (const r of a) { const h = hop(r[0], r[2], r[1], r[3]); r[0] = h[0]; r[1] = h[1]; r[2] = h[2]; r[3] = h[3]; }
  // nguồn ánh đèn đêm vườn mới tạo (đoạn đèn ở toạ độ thế giới trong vật liệu: dời theo)
  const ND = (G.denDem && G.denDem.nguonDa) || {};
  for (const k of Object.keys(ND)) if (m.nguon.indexOf(k) < 0) for (const v of ND[k].uni.ddA.value.concat(ND[k].uni.ddB.value)) { const p = P(v.x, v.z); v.x = p[0]; v.z = p[1]; }
  // độ cao: phần vườn thêm vào (so với nền lúc đánh mốc) đọc ở hệ vẽ rồi cộng lên nền ở chỗ mới
  const h0 = m.h, hV = G.heightAt, bb = D.bbox;
  if (hV !== h0 && bb) {
    G.heightAt = (X, Z) => {
      const b = h0(X, Z);
      if (X < bb.x0 || X > bb.x1 || Z < bb.z0 || Z > bb.z1) return b;
      const l = L(X, Z), d = hV(l[0], l[1]) - h0(l[0], l[1]);
      return d > 1e-4 ? b + d : b;
    };
  }
  // điểm hoạt động: dời rồi tính lại độ cao (vòng sáng dưới chân đọc p.y)
  if (G.poi) for (const p of sau(G.poi.list, m.poi)) { xz(p); p.y = G.heightAt(p.x, p.z); }
  return { P, L, hop, th };
}
