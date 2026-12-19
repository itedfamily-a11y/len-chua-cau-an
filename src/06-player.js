// =====================================================================
//  NHÂN VẬT NGƯỜI CHƠI: chibi mặc áo lam, đi lại, va chạm, các tư thế
//  (chắp tay, lạy, cầm hương, kéo chày chuông, ngồi gõ mõ, lắc ống xăm…)
//  Hình khối chibi được chia sẻ qua G.chibi để khách AI dùng chung kiểu dáng.
// =====================================================================
function installPlayer(G) {
  const { THREE, util: U, scene } = G;
  const V3 = THREE.Vector3, PI = Math.PI;

  // ---------- Hình khối chibi dùng chung (gốc ở chân, mặt quay về +z) ----------
  const L = { hipY: 0.38, neckY: 0.9, shoulderX: 0.2, shoulderY: 0.8, armLen: 0.36, headR: 0.34, headC: 0.3 };
  // Tỉ lệ người so với công trình (2026-11-27): dáng chibi đầu to, thân rộng (cỡ 1: cao 1,57 m nhưng ngang tới 0,68 m) nên đứng cạnh cột, tường, cổng trông quá to.
  // Thu cả người về K (0,8: cao ≈ 1,26 m, ngang ≈ 0,54 m). MỘT hằng số: khách AI (20), người chơi cùng (22), máy quay (00), chỗ ngồi (30 / 45 / 50) đều đọc G.chibi.k.
  // Hình khối và các số trong L vẫn ở cỡ 1; tỉ lệ đặt ở gốc của từng người. Bán kính va chạm (0,35) và tốc độ đi giữ nguyên.
  const K = 0.8, TOP = 1.57; // TOP: đỉnh đầu ở cỡ 1
  const lathe = (pts, sg) => new THREE.LatheGeometry(pts.map((p) => new THREE.Vector2(p[0], p[1])), sg);
  const geos = {
    body: lathe([[0, 0.05], [0.33, 0.05], [0.335, 0.12], [0.3, 0.32], [0.25, 0.52], [0.22, 0.68], [0.19, 0.8], [0.11, 0.88], [0, 0.9]], 12),
    beads: new THREE.TorusGeometry(0.175, 0.03, 5, 14).rotateX(PI / 2 - 0.25).translate(0, 0.79, 0.02),
    head: new THREE.SphereGeometry(L.headR, 16, 12).scale(1, 0.95, 0.96).translate(0, L.headC, 0), // tâm cách cổ 0.3
    hairShort: new THREE.SphereGeometry(0.355, 16, 8, 0, PI * 2, 0, PI * 0.52).rotateX(-0.32).translate(0, L.headC + 0.01, -0.02),
    bun: new THREE.SphereGeometry(0.13, 10, 8).translate(0, L.headC + 0.3, -0.2),
    hat: new THREE.ConeGeometry(0.62, 0.34, 16, 1, true).translate(0, L.headC + 0.36, 0), // nón lá
    face: null,
    arm: new THREE.CylinderGeometry(0.065, 0.078, 0.34, 7).translate(0, -0.17, 0),
    hand: new THREE.SphereGeometry(0.078, 8, 6).translate(0, -L.armLen, 0),
    foot: new THREE.SphereGeometry(0.085, 8, 6).scale(1, 0.6, 1.45),
    sitLegs: new THREE.SphereGeometry(0.3, 12, 8).scale(1.3, 0.34, 0.85).translate(0, 0.1, 0.14),
  };
  // mặt: mắt nhắm hiền, má hồng (tô màu đỉnh)
  {
    const parts = [];
    for (const sx of [-1, 1]) {
      parts.push(U.piece(new THREE.SphereGeometry(0.038, 6, 4), 0x3a2418, { p: [sx * 0.12, L.headC + 0.0, 0.315], s: [1.25, 0.45, 0.5], j: 0 }));
      parts.push(U.piece(new THREE.SphereGeometry(0.05, 6, 4), 0xf09a8a, { p: [sx * 0.19, L.headC - 0.08, 0.28], s: [1.2, 0.7, 0.35], j: 0 }));
    }
    parts.push(U.piece(new THREE.SphereGeometry(0.025, 6, 4), 0xc0604a, { p: [0, L.headC - 0.12, 0.318], s: [1.4, 0.6, 0.5], j: 0 }));
    geos.face = U.merge(parts);
  }
  G.chibi = { geos, layout: L, k: K, drop: TOP * (1 - K) }; // drop: đỉnh đầu thấp hơn cỡ 1 bao nhiêu mét (bảng tên, bong bóng lời hạ theo)

  // bóng mờ dưới chân (dùng chung)
  const blobTex = U.canvasTex(64, 64, (g, w) => {
    const r = g.createRadialGradient(w / 2, w / 2, 2, w / 2, w / 2, w / 2);
    r.addColorStop(0, 'rgba(0,0,0,0.55)'); r.addColorStop(0.6, 'rgba(0,0,0,0.25)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(0, 0, w, w);
  });
  G.assets = {
    blobGeo: new THREE.PlaneGeometry(1, 1).rotateX(-PI / 2),
    blobMat: new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  };

  // ---------- Dựng nhân vật người chơi ----------
  const COL = { robe: 0x86a3c8, robeD: 0x6f8cb3, skin: 0xf3c9a0, hair: 0x2a1d16, beads: 0xb8742a, shoe: 0x4a3426 };
  const mRobe = new THREE.MeshLambertMaterial({ color: COL.robe, flatShading: true });
  const mSkin = new THREE.MeshLambertMaterial({ color: COL.skin });
  const mHair = new THREE.MeshLambertMaterial({ color: COL.hair });
  const mBeads = new THREE.MeshLambertMaterial({ color: COL.beads, flatShading: true });
  const mShoe = new THREE.MeshLambertMaterial({ color: COL.shoe });
  const mFace = new THREE.MeshBasicMaterial({ vertexColors: true });

  const root = new THREE.Group(); root.name = 'player'; root.scale.setScalar(K);
  const blob = new THREE.Mesh(G.assets.blobGeo, G.assets.blobMat); blob.scale.set(0.95, 1, 0.95); blob.position.y = 0.02; root.add(blob);
  const inner = new THREE.Group(); root.add(inner);
  const footL = new THREE.Mesh(geos.foot, mShoe), footR = new THREE.Mesh(geos.foot, mShoe);
  footL.position.set(0.11, 0.05, 0.04); footR.position.set(-0.11, 0.05, 0.04); inner.add(footL, footR);
  const sitLegs = new THREE.Mesh(geos.sitLegs, mRobe); sitLegs.visible = false; inner.add(sitLegs);
  const hip = new THREE.Group(); hip.position.y = L.hipY; inner.add(hip);
  const body = new THREE.Mesh(geos.body, mRobe); body.position.y = -L.hipY; hip.add(body);
  const beads = new THREE.Mesh(geos.beads, mBeads); beads.position.y = -L.hipY; hip.add(beads);
  const neck = new THREE.Group(); neck.position.y = L.neckY - L.hipY; hip.add(neck);
  const head = new THREE.Mesh(geos.head, mSkin); neck.add(head);
  const hair = new THREE.Mesh(geos.hairShort, mHair); neck.add(hair);
  const bun = new THREE.Mesh(geos.bun, mHair); bun.scale.setScalar(0.8); neck.add(bun);
  const face = new THREE.Mesh(geos.face, mFace); neck.add(face);
  const mkArm = (sx) => {
    const piv = new THREE.Group(); piv.position.set(sx * L.shoulderX, L.shoulderY - L.hipY, 0);
    const a = new THREE.Mesh(geos.arm, mRobe), h = new THREE.Mesh(geos.hand, mSkin);
    const tip = new THREE.Object3D(); tip.position.set(0, -L.armLen - 0.02, 0.02);
    piv.add(a, h, tip); hip.add(piv); return { piv, tip };
  };
  const armL = mkArm(1), armR = mkArm(-1);
  for (const m of [body, head, hair, bun, footL, footR, sitLegs]) m.castShadow = false;
  const handsMid = new THREE.Object3D(); handsMid.scale.setScalar(1 / K); root.add(handsMid); // bù tỉ lệ: vật cầm giữa hai tay (hương, dải lụa, hoa đăng) giữ cỡ thật, không đổi cỡ khi rời tay
  // nhãn tên trên đầu
  const tagCanvas = document.createElement('canvas'); tagCanvas.width = 512; tagCanvas.height = 112;
  const tagTex = new THREE.CanvasTexture(tagCanvas); tagTex.colorSpace = THREE.SRGBColorSpace;
  const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: tagTex, transparent: true, depthWrite: false }));
  tag.scale.set(1.25 / K, 0.27 / K, 1); tag.position.y = (1.95 - TOP * (1 - K)) / K; tag.renderOrder = 5; root.add(tag); // bù tỉ lệ: chữ giữ cỡ cũ, cách đỉnh đầu như cũ
  scene.add(root);

  const start = { x: 0, z: 37 };
  root.position.set(start.x, 0, start.z); root.rotation.y = PI;

  // Tốc độ đi (m/giây) — người chơi chọn trong Bản đồ chùa, lưu trên máy
  // 2026-12-08 thêm "Rất nhanh" 7 m/giây (chủ chùa: thêm tốc độ rất nhanh nữa) — đi các nơi xa như Bảo tháp Phổ Đà cho đỡ lâu
  const SPEEDS = { cham: 2.0, vua: 2.8, nhanh: 4.0, ratnhanh: 7.0 };
  G.speeds = SPEEDS;
  const maxSpeed = () => SPEEDS[G.save.data.walkSpeed] || SPEEDS.vua;
  // nhịp bước theo tốc độ (m/giây): tới 4 m/giây y như cũ; nhanh hơn thì nhịp chỉ tăng thêm 40% phần vượt (bước dài ra) cho chân không đảo loạn.
  // 22-di-chua-chung.js dùng chung cho người chơi khác.
  G.nhipBuoc = (v) => (v > 4 ? 4 + (v - 4) * 0.4 : v);
  // mỗi lần đẩy ra khỏi vật cản chỉ dời tối đa 0,12 m: lan can thủy tạ (chuỗi vòng 0,35 m, 19-vuon-sau.js) kín tới bước 0,13 m,
  // tường mỏng cũng vậy; đi 7 m/giây ở khung hình chậm (tới 0,1 giây) mà dời một lần thì lọt qua.
  const BUOC_VA = 0.12;

  const P = (G.player = {
    root, pos: root.position, yaw: PI, vel: new V3(), moving: false, speedK: 0, radius: 0.35,
    locked: false, pose: 'idle', poseT: 0, poseParam: 0, name: '',
    handR: armR.tip, handL: armL.tip, handsMid, handsWorld: new V3(), head: neck,
    colors: COL,
    setPose(name) { if (name !== this.pose) { this.pose = name; this.poseT = 0; } },
    lock(b) { this.locked = !!b; if (b) this.vel.set(0, 0, 0); },
    placeAt(x, z, yaw) { J.h = J.vy = J.da = J.dap = 0; J.bay = false; this.pos.x = x; this.pos.z = z; this.pos.y = G.heightAt(x, z); if (yaw != null) this.yaw = yaw; this.vel.set(0, 0, 0); },
    faceTo(yaw, dur = 0.35) { const y0 = this.yaw, d = U.angleDiff(y0, yaw); return G.tween(dur, (k) => { this.yaw = y0 + d * k; }, G.ease.inOut); },
    tap() { tapT = 0; },
    setName(n) { this.name = n; drawTag(n); },
    walkTo(x, z) { this.stopWalk(); return new Promise((res) => { walk = { q: G.nav.path(this.pos.x, this.pos.z, x, z), res, goal: { x, z }, lastD: 1e9, stuck: 0 }; }); },
    stopWalk() { if (walk) { const w = walk; walk = null; w.res(false); } },
    get walking() { return !!walk; },
  });
  let walk = null, tapT = 9, phase = 0, lastStepSign = 1;

  // ---------- Nhảy (2026-12-19, chủ chùa: "thêm chuyển động nhảy cho nhân vật") ----------
  // Phím cách (máy tính, 00-core.js) hoặc nút tròn "Nhảy" ở góc phải (điện thoại, #nhayBtn). Lấy đà NHAY.da giây (khuỵu gối) → bật lên cao NHAY.cao m
  // (trên không chừng 0,5 s, vẫn lái được như đi bộ) → chạm đất khuỵu gối NHAY.dap giây, có tiếng bước chân. Độ cao trên mặt đất J.h cộng vào P.pos.y
  // (mặt đất vẫn theo G.heightAt, lên bậc thì đáp sớm hơn); tường, lan can vẫn chặn như cũ (va chạm chỉ xét mặt bằng). Không nhảy khi đang làm hoạt động,
  // đang tự đi tới chỗ hoạt động, đang ngồi hay đang ở tư thế khác 'idle'. Hai mức co chân P.than.nhay (trên không) / P.than.dap (khuỵu, chân vẫn chạm đất)
  // đưa sang mô hình 3D (06-nhan-vat.js NV_TOAN.tuThe); người chơi khác nhận độ cao qua trường j (22-di-chua-chung.js).
  const NHAY = { cao: 0.55, g: 17, da: 0.08, dap: 0.18 };
  const J = (P.nhayTT = { h: 0, vy: 0, bay: false, da: 0, dap: 0, lan: 0 });
  P.nhay = () => {
    if (!G.started || P.locked || walk || G.activity.current || (G.ui && G.ui.panelOpen) || P.pose !== 'idle' || A.sit > 0.1 || J.bay || J.da > 0) return false;
    J.da = NHAY.da; J.dap = 0; J.lan++;
    return true;
  };
  { const nb = document.getElementById('nhayBtn'); if (nb) nb.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); P.nhay(); }); }

  function drawTag(n) {
    const g = tagCanvas.getContext('2d'), w = tagCanvas.width, h = tagCanvas.height;
    g.clearRect(0, 0, w, h);
    g.font = '700 54px system-ui, "Segoe UI", Roboto, Arial, sans-serif';
    const tw = Math.min(w - 20, g.measureText(n).width + 56), x0 = (w - tw) / 2;
    g.fillStyle = 'rgba(42,24,14,0.78)'; g.strokeStyle = 'rgba(247,215,147,0.85)'; g.lineWidth = 4;
    const r = 40; g.beginPath(); g.moveTo(x0 + r, 8); g.arcTo(x0 + tw, 8, x0 + tw, h - 8, r); g.arcTo(x0 + tw, h - 8, x0, h - 8, r); g.arcTo(x0, h - 8, x0, 8, r); g.arcTo(x0, 8, x0 + tw, 8, r); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#f7d793'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, w / 2, h / 2 + 2, w - 60);
    tagTex.needsUpdate = true;
  }
  drawTag('');

  // ---------- Tư thế ----------
  const A = { lx: 0.05, lz: 0.34, rx: 0.05, rz: -0.34, hip: 0, head: 0, sit: 0 };
  const Tg = { ...A };
  // 06-nhan-vat.js (nhân vật mô hình 3D chọn được, 2026-11-28) đọc các phần bên trong của dáng chibi: nhóm thân, bảng tên, hai tay, bảy số tư thế A;
  // di / pha (đang bước, pha bước) ghi lại mỗi khung ở dưới. Dáng chibi vẫn tính tư thế như cũ, chỉ bị giấu khi mô hình đang hiện.
  P.than = { inner, tag, armL, armR, A, tagY: tag.position.y, di: false, pha: 0, nhay: 0, dap: 0 }; // nhay / dap: co chân khi nhảy (xem khối Nhảy ở trên)
  const set = (lx, lz, rx, rz, hipv = 0, headv = 0, sit = 0) => { Tg.lx = lx; Tg.lz = lz; Tg.rx = rx; Tg.rz = rz; Tg.hip = hipv; Tg.head = headv; Tg.sit = sit; };
  function poseTargets(t) {
    const prm = P.poseParam;
    switch (P.pose) {
      case 'pray': set(-1.15, -0.5, -1.15, 0.5, 0.06, 0.16); break;
      case 'bow': { const b = 0.5 - 0.5 * Math.cos((t * PI * 2) / 2.6); set(-1.15, -0.5, -1.15, 0.5, 0.08 + b * 0.42, 0.18 + b * 0.15); break; }
      case 'incense': { const b = prm > 0 ? 0.5 - 0.5 * Math.cos((t * PI * 2) / 2.4) : 0; set(-1.55, -0.42, -1.55, 0.42, 0.05 + b * 0.3, 0.1 + b * 0.12); break; }
      case 'offer': set(-1.35, -0.25, -1.35, 0.25, 0.25, 0.3); break; // đưa tay ra phía trước (cắm hương, đặt đồ)
      case 'strike': set(-1.75 + prm * 0.55, -0.16, -1.75 + prm * 0.55, 0.16, -0.14 * prm, -0.05); break;
      case 'sit': set(-0.55, -0.32, -0.55, 0.32, 0.02, 0.1, 1); break;
      case 'sitPray': set(-1.15, -0.5, -1.15, 0.5, 0.04, 0.16, 1); break;
      case 'sitMo': set(-1.1, -0.42, -1.2, 0.18, 0.04, 0.12, 1); break;
      case 'shake': set(-0.95 + Math.sin(t * 30) * 0.13 * prm, -0.46, -0.95 + Math.sin(t * 30) * 0.13 * prm, 0.46, 0.04 + prm * 0.04, 0.12); break;
      case 'write': set(-0.75, -0.34, -0.85, 0.3, 0.08, 0.3); break;
      case 'release': set(-0.75, -0.25, -0.75, 0.25, 0.5, 0.25); break;
      case 'wave': set(0.05, 0.34, -2.6 + Math.sin(t * 9) * 0.25, 0.25, 0, 0); break;
      default: set(0.05 + Math.sin(t * 1.6) * 0.03, 0.34, 0.05 + Math.sin(t * 1.6) * 0.03, -0.34, 0, Math.sin(t * 0.7) * 0.03);
    }
  }

  // ---------- Cập nhật mỗi khung ----------
  const _hl = new V3(), _hr = new V3();
  G.onUpdate((dt, time) => {
    P.poseT += dt;
    // 1) di chuyển
    let tx = 0, tz = 0, spd = 0;
    const mv = G.input.moveVector();
    if (!P.locked && mv.mag > 0.01 && G.started) {
      if (walk) P.stopWalk();
      tx = mv.x; tz = mv.z; spd = maxSpeed() * mv.mag;
    } else if (walk) {
      const wp = walk.q[0];
      if (!wp) { const w = walk; walk = null; w.res(true); }
      else {
        const dx = wp.x - P.pos.x, dz = wp.z - P.pos.z, d = Math.hypot(dx, dz), last = walk.q.length === 1;
        if (d < (last ? 0.12 : 0.45)) { walk.q.shift(); walk.stuck = 0; }
        else {
          tx = dx / d; tz = dz / d; spd = Math.min(maxSpeed() * 0.9, d * 4 + 0.6);
          if (d > walk.lastD - 0.004) walk.stuck += dt; else walk.stuck = Math.max(0, walk.stuck - dt);
          walk.lastD = d;
          if (walk.stuck > 1.1) {
            walk.q.shift(); walk.stuck = 0; walk.lastD = 1e9;
            if (!walk.q.length) { const w = walk; walk = null; w.res(Math.hypot(w.goal.x - P.pos.x, w.goal.z - P.pos.z) < 1.4); }
          }
        }
      }
    }
    // tăng / giảm tốc nhanh theo tốc độ tối đa (trên 4 m/giây): rẽ ở góc đường tự đi vẫn lệch chừng như mức Nhanh, không văng vào tường
    const acc = (spd > 0 ? 12 : 14) * Math.max(1, maxSpeed() / 4);
    P.vel.x = U.damp(P.vel.x, tx * spd, acc, dt); P.vel.z = U.damp(P.vel.z, tz * spd, acc, dt);
    const sp = Math.hypot(P.vel.x, P.vel.z);
    if (sp > 0.01) {
      const n = Math.min(8, Math.max(1, Math.ceil((sp * dt) / BUOC_VA))), ddt = dt / n;
      for (let i = 0; i < n; i++) { P.pos.x += P.vel.x * ddt; P.pos.z += P.vel.z * ddt; G.collide.resolve(P.pos, P.radius); }
    }
    P.moving = sp > 0.25; P.speedK = U.clamp(sp / maxSpeed(), 0, 1);
    if (P.moving) P.yaw = U.angleDamp(P.yaw, Math.atan2(P.vel.x, P.vel.z), 12, dt);
    // nhảy: lấy đà → bay → chạm đất (chạy cả khi vừa bị khoá giữa chừng để rơi xuống cho hết)
    if (J.da > 0) { J.da -= dt; if (J.da <= 0) { J.da = 0; J.bay = true; J.vy = Math.sqrt(2 * NHAY.g * NHAY.cao); G.events.emit('player:nhay', P.pos); } }
    if (J.bay) {
      J.vy -= NHAY.g * dt; J.h += J.vy * dt;
      if (J.h <= 0 && J.vy < 0) { J.h = 0; J.vy = 0; J.bay = false; J.dap = NHAY.dap; G.events.emit('footstep', P.pos); }
    } else if (J.dap > 0) J.dap = Math.max(0, J.dap - dt);
    if (J.bay) P.pos.y = G.heightAt(P.pos.x, P.pos.z) + J.h;
    else if (!P.locked || walk) P.pos.y = U.damp(P.pos.y, G.heightAt(P.pos.x, P.pos.z), 14, dt);
    root.rotation.y = P.yaw;

    // 2) hoạt ảnh tư thế
    poseTargets(P.poseT);
    const walking = P.moving && (P.pose === 'idle' || P.locked) && !J.bay;
    if (walking) {
      phase += G.nhipBuoc(sp) * dt * 2.6;
      const s = Math.sin(phase);
      if (typeof NV_TOAN !== 'undefined' && NV_TOAN.vungTay) { const vt = NV_TOAN.vungTay(phase); Tg.lx = -vt[0] * 0.6; Tg.rx = -vt[1] * 0.6; } // 2026-11-29: nhịp vung tay theo động tác đi của Quaternius (06-nhan-vat.js)
      else { Tg.lx = s * 0.6; Tg.rx = -s * 0.6; }
      Tg.lz = 0.3; Tg.rz = -0.3;
      if (Math.sign(s) !== lastStepSign) { lastStepSign = Math.sign(s); G.events.emit('footstep', P.pos); }
    }
    P.than.di = walking; P.than.pha = phase;
    // nhảy: trên không dang hai tay ra (nh), lúc lấy đà / chạm đất khuỵu gối, cúi người, hai tay ra sau (dk)
    const nhK = J.bay ? U.clamp(0.35 + J.h / NHAY.cao, 0, 1) : 0, dk = J.da > 0 ? 1 - J.da / NHAY.da : J.dap > 0 ? J.dap / NHAY.dap : 0;
    P.than.nhay = U.damp(P.than.nhay, nhK, 18, dt); P.than.dap = U.damp(P.than.dap, dk, 24, dt);
    if (P.pose === 'idle' && (J.bay || dk > 0.01)) {
      if (J.bay) { Tg.lx = Tg.rx = -0.5 * nhK; Tg.lz = 0.3 + 0.5 * nhK; Tg.rz = -Tg.lz; Tg.hip = 0.06 * nhK; }
      else { Tg.lx = Tg.rx = 0.45 * dk; Tg.hip = 0.28 * dk; }
    }
    const k = 12;
    for (const key in A) A[key] = U.damp(A[key], Tg[key], key === 'sit' ? 6 : k, dt);
    if (tapT < 0.26) { tapT += dt; const p = tapT / 0.26; const o = p < 0.22 ? p / 0.22 : 1 - (p - 0.22) / 0.78; A.rx = Tg.rx + 0.62 * o; }
    armL.piv.rotation.set(A.lx, 0, A.lz); armR.piv.rotation.set(A.rx, 0, A.rz);
    hip.rotation.x = A.hip; neck.rotation.x = A.head;
    const bob = walking ? Math.abs(Math.sin(phase)) * 0.045 : Math.sin(time * 1.6) * 0.006;
    inner.position.y = bob - A.sit * 0.34 - P.than.dap * 0.07;
    const fs = walking ? Math.sin(phase) : 0;
    footL.position.z = 0.04 + fs * 0.1; footR.position.z = 0.04 - fs * 0.1;
    footL.position.y = 0.05 + Math.max(0, fs) * 0.05; footR.position.y = 0.05 + Math.max(0, -fs) * 0.05;
    if (P.than.nhay > 0.01) { const u = P.than.nhay; footL.position.y += 0.13 * u; footR.position.y += 0.1 * u; footL.position.z -= 0.05 * u; footR.position.z -= 0.03 * u; } // co chân khi nhảy
    footL.visible = footR.visible = A.sit < 0.5; sitLegs.visible = A.sit > 0.15;
    sitLegs.scale.setScalar(Math.max(0.01, A.sit));
    blob.visible = true;
    blob.position.y = 0.02 - J.h / K; { const b = 0.95 * (1 - 0.3 * Math.min(1, J.h / NHAY.cao)); blob.scale.set(b, 1, b); } // bóng nằm lại trên mặt đất, nhỏ đi khi nhảy cao
    tag.visible = !G.activity.current; // ẩn tên khi đang làm hoạt động cho khỏi che cảnh
    // điểm giữa hai bàn tay (để gắn nén hương, ống xăm…)
    root.updateMatrixWorld(true);
    armL.tip.getWorldPosition(_hl); armR.tip.getWorldPosition(_hr);
    P.handsWorld.copy(_hl).add(_hr).multiplyScalar(0.5);
    handsMid.position.copy(P.handsWorld); root.worldToLocal(handsMid.position);
  }, 10);
}
