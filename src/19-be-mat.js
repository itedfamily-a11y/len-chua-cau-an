// =====================================================================
//  ẢNH BỀ MẶT (2026-11-29) — mái ngói, gỗ, tường vữa, đá, cỏ, sân lát, lối đi có vân thật thay cho màu phẳng
//  Chủ chùa muốn bỏ vẻ "phẳng 2D" của công trình dựng bằng mã. Ảnh lấy từ ambientCG (giấy phép CC0, dùng tự do), đã đổi cho game
//  (công cụ và lệnh: tests-local/be-mat-tools/LENH-BAU-TROI-BE-MAT.md):
//    ngoi = "Roofing Tiles 002" (ngói vảy cá ≈ ngói mũi hài), go = "Wood 062", vua = "Painted Plaster 018" (vôi vàng bong tróc),
//    da = "Concrete 035" (đá loang ố), co = "Grass 004"   → ảnh xám "độ chi tiết" (0,5 = giữ nguyên màu), 1024 px (máy cảm ứng 512 px)
//    san = "Tiles 143" (đá vôi lát ô)  → ảnh màu thay hoạ tiết gạch vẽ bằng canvas của ba sân lát (05-world.js, 09-world2-geo.js, 19-tang-kinh-cac.js)
//    loi = "Tiles 084" (phiến đá)       → ảnh màu thay hoạ tiết phiến đá vẽ bằng canvas của hai lối đi giữa (05-world.js)
//  Màu trung bình của san / loi đã kéo về đúng màu cũ của game, nên sắc màu chùa không đổi.
//  CÁCH LÀM — vật liệu tô màu đỉnh (G.mats.vc, thảm cỏ, lối đá vườn sau) được gắn thêm một đoạn shader (ganVatLieu):
//    - Chọn loại bề mặt theo hướng mặt + màu đỉnh: màu xanh lá → cỏ; mặt dốc (0,22 < n.y < 0,955) → ngói; màu đỏ son / nâu tối → gỗ;
//      mặt đứng màu vàng đất → vữa; còn lại (xám, kem, trắng…) → đá.
//    - Toạ độ ảnh lấy theo vị trí (mét, hệ toạ độ của lưới — lưới gộp nằm ở gốc nên chính là toạ độ thế giới), chiếu theo trục chính của mặt
//      (mặt đứng: ngang × cao; mặt bằng: x × z; mái: dọc mái × xuôi dốc, đầu viên ngói chĩa xuống dưới dốc; thớ gỗ chạy dọc chiều đứng).
//    - Màu đỉnh nhân với 1 + k·(2t − 1) (t: ảnh xám, k: độ đậm từng loại) → giữ nguyên bảng màu cũ, chỉ thêm vân. Cỏ trộn thêm mảng đậm nhạt cỡ vài mét (nhiễu hai tầng tính trong shader) cho thảm cỏ khỏi phẳng khi nhìn xa.
//    - Máy tính: thêm độ nổi (bump) theo đạo hàm màn hình của t, tắt dần từ 12 m ra 70 m; máy cảm ứng (BM_NHE): không bump.
//    Shader luôn có sẵn từ đầu (không biên dịch lại); trước khi ảnh tải xong bmOn = 0 nên trông y như cũ.
//  Dự phòng: tải lỗi / máy bật tiết kiệm dữ liệu → giữ nguyên màu phẳng và hoạ tiết canvas cũ; máy tụt khung hình (G.quality.low) → tắt vân (bmOn = 0). Tải sau khi game chạy CFG.start giây, lỗi thử lại một lần.
//  RÊU PHONG (2026-12-11, chủ chùa: "trang trí thêm cho chùa, sao cho chân thật hơn, ví dụ thêm cỏ ở đất, rêu phong", chọn ảnh "Moss 003" của ambientCG, CC0):
//    reu = ảnh màu rêu 1024 px (cảm ứng 512 px), màu trung bình kéo về xanh rêu cũ (86, 104, 50). Chỉ phủ lên mặt loại "đá" (bậc, nền, chân tường, bia, ghế đá,
//    bờ hồ, đèn đá dựng bằng mã): nhiều ở mặt trên (n.y lớn) và ở chân mặt đứng gần mặt đất (y < 1,5 m theo toạ độ của lưới), thành mảng loang (nhiễu hai tầng,
//    mảng ~2 m và ~0,6 m) bám vào chỗ tối của vân đá. Độ đậm: UNI.bmReuP.y (đặt về 0 thì tắt rêu). Ảnh rêu tải lỗi thì chỉ thiếu rêu, các bề mặt khác vẫn hiện.
//    Đèn đá mô hình (19-den-da.js) dùng vật liệu riêng: gọi G.beMat.reuGLB(mat, caoVua) để phủ rêu theo cùng ảnh.
//  API: beMat(G) → G.beMat = { state, nhe, error, on, ganVatLieu(mat), san(mat), loi(mat, rộng, dài), reuGLB(mat, nhãn), reu: { k, loi }, show(bool), credit, uni }.
// =====================================================================
function beMat(G) {
  if (G.beMat) return G.beMat;
  const { THREE } = G;
  const NHE = !!G.isTouch;
  const CFG = { start: 2.0, retryAfter: 45, dir: 'assets/be-mat/', tileLoi: 2.45, fade: 1.2 };
  const O = { ngoi: 2.0, go: 1.6, vua: 2.6, da: 2.2, co: 1.8, coLon: 3.0 };   // m: một ô ảnh phủ bao nhiêu mét (coLon: cỡ mảng cỏ đậm nhạt, nhiễu tính trong shader)
  const K = { ngoi: 0.62, go: 0.42, vua: 0.34, da: 0.22, co: 0.5 };             // độ đậm (màu nhân 1 ± k)
  const NOI = { ngoi: 3.2, go: 0.8, vua: 0.5, da: 0.6 };                       // độ nổi
  const CHI = ['ngoi', 'go', 'vua', 'da', 'co'];
  const REU = { o: 0.9, k: 0.85 };   // rêu: một ô ảnh phủ 0,9 m; độ đậm 0…1
  const CREDIT = {
    text: 'Bề mặt mái ngói, gỗ, tường vữa, đá, rêu, cỏ, sân lát và lối đi dùng ảnh của ambientCG, giấy phép CC0 (dùng tự do): "Roofing Tiles 002", "Wood 062", "Painted Plaster 018", "Concrete 035", "Moss 003", "Grass 004", "Tiles 143", "Tiles 084"; đã đổi sang ảnh độ chi tiết, chỉnh màu và thu nhỏ cho vừa trò chơi.',
    href: 'https://ambientcg.com/',
    licence: 'https://creativecommons.org/publicdomain/zero/1.0/',
  };
  const trong = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); trong.needsUpdate = true;
  const UNI = {
    bmOn: { value: 0 },
    bmNgoi: { value: trong }, bmGo: { value: trong }, bmVua: { value: trong }, bmDa: { value: trong }, bmCo: { value: trong },
    bmO: { value: new THREE.Vector4(1 / O.ngoi, 1 / O.go, 1 / O.vua, 1 / O.da) }, bmOCo: { value: new THREE.Vector2(1 / O.co, 1 / O.coLon) },
    bmK: { value: new THREE.Vector4(K.ngoi, K.go, K.vua, K.da) }, bmKCo: { value: K.co },
    bmN: { value: new THREE.Vector4(NOI.ngoi, NOI.go, NOI.vua, NOI.da) },
    bmReu: { value: trong }, bmReuP: { value: new THREE.Vector3(1 / REU.o, 0, 0) },   // rêu: ảnh màu; P = (1 / cỡ ô, độ đậm — 0 tới khi ảnh tải xong, dự trữ)
  };
  const VS_PARS = 'varying vec3 vBmP;\nvarying vec3 vBmN;\n';
  const VS_MAIN = [
    '\tvBmP = transformed; vBmN = objectNormal;',
    '#ifdef USE_INSTANCING',
    '\tvBmP = ( instanceMatrix * vec4( transformed, 1.0 ) ).xyz; vBmN = mat3( instanceMatrix ) * objectNormal;',
    '#endif',
  ].join('\n');
  const FS_HAM = [ // hàm dùng chung: nhiễu + lượng rêu (cả vật liệu tô màu đỉnh lẫn đèn đá mô hình)
    'uniform float bmOn;',
    'float bmBam( vec2 p ) { vec3 q = fract( vec3( p.xyx ) * 0.1031 ); q += dot( q, q.yzx + 33.33 ); return fract( ( q.x + q.y ) * q.z ); }', // băm không dùng sin (đủ chính xác ở toạ độ lớn)
    'float bmNhieu( vec2 p ) { vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f );',
    '\treturn mix( mix( bmBam( i ), bmBam( i + vec2( 1.0, 0.0 ) ), f.x ), mix( bmBam( i + vec2( 0.0, 1.0 ) ), bmBam( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }',
    'uniform sampler2D bmReu; uniform vec3 bmReuP;',
    'float bmReuLuong( vec3 p, vec3 n, float toi, float caoDat ) {', // lượng rêu 0…1: p vị trí (m), n pháp tuyến, toi = chỗ tối của vân (−0,5…0,5), caoDat = cao hơn mặt đất (m)
    '\tfloat rn = 0.62 * bmNhieu( p.xz * 0.42 + p.y * 0.35 ) + 0.38 * bmNhieu( p.xz * 1.6 + vec2( p.y * 0.9, 7.3 ) );',
    '\tfloat up = smoothstep( 0.3, 0.9, n.y ), low = smoothstep( 1.5, 0.1, caoDat ) * ( 1.0 - step( 0.955, n.y ) ) * step( -0.5, n.y );',
    '\tfloat cho = clamp( 0.1 + 0.45 * up + 0.45 * low, 0.0, 1.0 );',
    '\treturn smoothstep( 0.7 - 0.3 * cho, 0.9 - 0.25 * cho, rn + toi * 0.3 + bmReuP.z ) * cho;',
    '}',
  ];
  const FS_PARS = [
    'varying vec3 vBmP;', 'varying vec3 vBmN;',
    'uniform sampler2D bmNgoi, bmGo, bmVua, bmDa, bmCo;',
    'uniform vec4 bmO; uniform vec2 bmOCo; uniform vec4 bmK; uniform float bmKCo; uniform vec4 bmN;',
  ].concat(FS_HAM, [
    'vec3 bmNoi( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDir ) {', // như perturbNormalArb của three (bumpmap_pars_fragment)
    '\tvec3 vSigmaX = normalize( dFdx( surf_pos ) ), vSigmaY = normalize( dFdy( surf_pos ) );',
    '\tvec3 R1 = cross( vSigmaY, surf_norm ), R2 = cross( surf_norm, vSigmaX );',
    '\tfloat fDet = dot( vSigmaX, R1 ) * faceDir;',
    '\tvec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );',
    '\treturn normalize( abs( fDet ) * surf_norm - vGrad );',
    '}',
  ]).join('\n');
  const FS_MAU = [ // sau color_fragment: chọn loại bề mặt, lấy vân, nhân vào màu
    'vec2 bmDH = vec2( 0.0 );',
    'if ( bmOn > 0.001 ) {',
    '\tvec3 bn = normalize( vBmN ), bp = vBmP;',
    '#ifdef USE_COLOR',
    '\tvec3 bc = sqrt( max( vColor.rgb, vec3( 0.0 ) ) );',
    '#else',
    '\tvec3 bc = sqrt( max( diffuse, vec3( 0.0 ) ) );',
    '#endif',
    '\tfloat bmx = max( bc.r, max( bc.g, bc.b ) ), bmn = min( bc.r, min( bc.g, bc.b ) ), bdd = bmx - bmn, bsat = bdd / max( bmx, 1e-3 ), bhue = 0.0;',
    '\tif ( bdd > 1e-4 ) { if ( bmx == bc.r ) bhue = mod( ( bc.g - bc.b ) / bdd, 6.0 ); else if ( bmx == bc.g ) bhue = ( bc.b - bc.r ) / bdd + 2.0; else bhue = ( bc.r - bc.g ) / bdd + 4.0; }',
    '\tbhue *= 60.0;',
    '\tfloat xanh = step( 65.0, bhue ) * step( bhue, 175.0 ) * step( 0.15, bsat );',
    '\tfloat son = max( step( bhue, 22.0 ), step( 335.0, bhue ) ) * step( 0.4, bsat );',
    '\tfloat nau = step( 15.0, bhue ) * step( bhue, 45.0 ) * step( bmx, 0.45 ) * step( 0.2, bsat );',
    '\tfloat go = max( son, nau );',
    '\tfloat vang = step( 22.0, bhue ) * step( bhue, 62.0 ) * step( 0.3, bsat ) * ( 1.0 - go );',
    '\tfloat doc = step( 0.22, bn.y ) * step( bn.y, 0.955 );',
    '\tfloat bang = max( step( 0.955, bn.y ), step( bn.y, -0.5 ) );',
    '\tfloat dung = max( 0.0, 1.0 - doc - bang );',
    '\tfloat wCo = xanh, wNgoi = ( 1.0 - wCo ) * doc, wGo = ( 1.0 - wCo ) * ( 1.0 - doc ) * go, wVua = ( 1.0 - wCo ) * dung * vang;',
    '\tfloat wDa = max( 0.0, 1.0 - wCo - wNgoi - wGo - wVua );',
    '\tfloat ax = step( abs( bn.z ), abs( bn.x ) ), sx = bn.x < 0.0 ? -1.0 : 1.0, sz = bn.z < 0.0 ? -1.0 : 1.0;',
    '\tvec2 uvDung = mix( vec2( bp.x * sz, bp.y ), vec2( -bp.z * sx, bp.y ), ax );',
    '\tvec2 uvBang = vec2( bp.x, -bp.z );',
    '\tvec2 uvMai = mix( vec2( bp.x * sz, -bp.z * sz ), vec2( -bp.z * sx, -bp.x * sx ), ax ) * vec2( 1.0, 1.2 );', // xuôi dốc = −v (đầu viên ngói chĩa xuống); 1,2 ≈ bù độ dốc mái ~35°
    '\tvec2 uvTuong = mix( uvDung, uvBang, bang );',
    '\tvec2 uvGo = mix( uvDung.yx, uvBang, bang );',
    '\tfloat tN = texture2D( bmNgoi, uvMai * bmO.x ).r, tG = texture2D( bmGo, uvGo * bmO.y ).r, tV = texture2D( bmVua, uvTuong * bmO.z ).r, tD = texture2D( bmDa, uvTuong * bmO.w ).r;',
    '\tfloat tC = texture2D( bmCo, uvBang * bmOCo.x ).r;',
    '\ttC = mix( tC, 0.62 * bmNhieu( uvBang * bmOCo.y ) + 0.38 * bmNhieu( uvBang * bmOCo.y * 2.7 + 17.0 ), 0.7 );', // mảng cỏ đậm nhạt cỡ vài mét (nhiễu hai tầng): vân lá cỏ nhỏ mờ đi khi nhìn xa, mảng này vẫn còn
    '\tfloat bt = wNgoi * tN + wGo * tG + wVua * tV + wDa * tD + wCo * tC;',
    '\tfloat bk = wNgoi * bmK.x + wGo * bmK.y + wVua * bmK.z + wDa * bmK.w + wCo * bmKCo;',
    '\tdiffuseColor.rgb *= 1.0 + bmOn * bk * ( 2.0 * bt - 1.0 );',
    '\tif ( bmReuP.y > 0.001 && wDa > 0.01 ) {', // rêu trên đá (2026-12-11)
    '\t\tfloat rm = min( 1.0, bmReuLuong( bp, bn, 0.9 - tD, bp.y ) * 1.4 ) * wDa * bmReuP.y * bmOn;', // đá dựng bằng mã: mảng rêu rộng hơn và đậm hơn đèn đá mô hình (ảnh thử đầu: rêu trên bậc, lan can gần như không thấy)
    '\t\tvec3 rc = texture2D( bmReu, uvTuong * bmReuP.x ).rgb;',
    '\t\tdiffuseColor.rgb = mix( diffuseColor.rgb, rc, rm );',
    '\t\tbt = mix( bt, 0.25 + 2.2 * dot( rc, vec3( 0.3, 0.6, 0.1 ) ), rm );', // độ nổi theo vân rêu
    '\t}',
    '#ifndef BM_NHE',
    '\tfloat bnb = ( wNgoi * bmN.x + wGo * bmN.y + wVua * bmN.z + wDa * bmN.w ) * bmOn * smoothstep( 70.0, 12.0, length( vViewPosition ) );',
    '\tbmDH = vec2( dFdx( bt ), dFdy( bt ) ) * bnb;',
    '#endif',
    '}',
  ].join('\n');
  const FS_NOI = [ // sau normal_fragment_maps: nghiêng pháp tuyến theo vân (máy tính)
    '#ifndef BM_NHE',
    'if ( bmOn > 0.001 ) normal = bmNoi( - vViewPosition, normal, bmDH, faceDirection );',
    '#endif',
  ].join('\n');

  const mats = new Set();
  function ganVatLieu(mat) {
    if (!mat || mats.has(mat)) return mat;
    mats.add(mat);
    const truoc = mat.onBeforeCompile;
    mat.extensions = Object.assign({}, mat.extensions || {}, { derivatives: true });
    mat.onBeforeCompile = (sh, r) => {
      if (typeof truoc === 'function') truoc(sh, r);
      Object.assign(sh.uniforms, UNI);
      const vs = sh.vertexShader, fs = sh.fragmentShader;
      if (vs.indexOf('#include <project_vertex>') < 0 || fs.indexOf('#include <color_fragment>') < 0 || fs.indexOf('#include <normal_fragment_maps>') < 0) return; // chương trình lạ: để nguyên
      sh.vertexShader = vs.replace('#include <common>', '#include <common>\n' + VS_PARS).replace('#include <project_vertex>', '#include <project_vertex>\n' + VS_MAIN);
      sh.fragmentShader = (NHE ? '#define BM_NHE\n' : '') + fs.replace('#include <common>', '#include <common>\n' + FS_PARS)
        .replace('#include <color_fragment>', '#include <color_fragment>\n' + FS_MAU)
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + FS_NOI);
    };
    mat.customProgramCacheKey = () => 'be-mat-2' + (NHE ? '-nhe' : '');
    mat.needsUpdate = true;
    return mat;
  }
  // rêu cho vật liệu đá của mô hình (đèn đá GLB…): mặt trên + phần thấp sát nền (cao hơn gốc của từng bản sao), mảng loang bám vào chỗ tối của ảnh gốc
  const matsReu = new Set();
  function reuGLB(mat, nhan) {
    if (!mat || matsReu.has(mat)) return mat;
    matsReu.add(mat);
    const truoc = mat.onBeforeCompile, k0 = mat.customProgramCacheKey ? mat.customProgramCacheKey.bind(mat) : () => '';
    mat.onBeforeCompile = (sh, r) => {
      if (typeof truoc === 'function') truoc(sh, r);
      const vs = sh.vertexShader, fs = sh.fragmentShader;
      if (vs.indexOf('#include <project_vertex>') < 0 || fs.indexOf('#include <color_fragment>') < 0) return;
      Object.assign(sh.uniforms, { bmOn: UNI.bmOn, bmReu: UNI.bmReu, bmReuP: UNI.bmReuP });
      sh.vertexShader = vs.replace('#include <common>', '#include <common>\nvarying vec3 vReuP;\nvarying vec3 vReuN;\nvarying float vReuC;\n')
        .replace('#include <project_vertex>', [
          '#include <project_vertex>',
          'vec4 rwp = vec4( transformed, 1.0 ); vec3 rwn = objectNormal; float rgoc = 0.0;',
          '#ifdef USE_INSTANCING',
          'rwp = instanceMatrix * rwp; rwn = mat3( instanceMatrix ) * rwn; rgoc = instanceMatrix[3].y;',
          '#endif',
          'rwp = modelMatrix * rwp; vReuP = rwp.xyz; vReuN = mat3( modelMatrix ) * rwn; vReuC = rwp.y - ( modelMatrix * vec4( 0.0, rgoc, 0.0, 1.0 ) ).y;',
        ].join('\n'));
      sh.fragmentShader = fs.replace('#include <common>', '#include <common>\nvarying vec3 vReuP;\nvarying vec3 vReuN;\nvarying float vReuC;\n' + FS_HAM.join('\n') + '\n')
        .replace('#include <color_fragment>', [
          '#include <color_fragment>',
          'if ( bmReuP.y > 0.001 && bmOn > 0.001 ) {',
          '\tvec3 rn = normalize( vReuN ); float rl = dot( diffuseColor.rgb, vec3( 0.3, 0.6, 0.1 ) );',
          '\tfloat rm = bmReuLuong( vReuP, rn, clamp( 0.35 - rl * 1.4, -0.5, 0.5 ), vReuC ) * bmReuP.y * bmOn;',
          '\tvec2 ruv = abs( rn.y ) > 0.6 ? vReuP.xz : ( abs( rn.x ) > abs( rn.z ) ? vReuP.zy : vReuP.xy );',
          '\tdiffuseColor.rgb = mix( diffuseColor.rgb, texture2D( bmReu, ruv * bmReuP.x ).rgb, rm );',
          '}',
        ].join('\n'));
    };
    mat.customProgramCacheKey = () => k0() + '|reu-1' + (nhan || '');
    mat.needsUpdate = true;
    return mat;
  }

  // ---------- sân lát, lối đi: thay ảnh canvas bằng ảnh đá khi tải xong ----------
  const SAN = [], LOI = [];
  function ganAnh(o, src) {
    const t = src.clone();
    if (o.rep) t.repeat.set(o.rep[0], o.rep[1]); else t.repeat.copy(o.cu.repeat);
    t.offset.copy(o.cu.offset); t.needsUpdate = true;
    o.moi = t; o.mat.map = t;
  }
  function san(mat) { // mat: vật liệu có map = hoạ tiết gạch canvas (ô 2,4 m); giữ nguyên repeat / uv của nơi gọi
    if (mat && mat.map) { const o = { mat, cu: mat.map }; SAN.push(o); if (T.state === 'ready' && T.anh.san && want) ganAnh(o, T.anh.san); }
    return mat;
  }
  function loi(mat, rong, dai) { // mat: vật liệu của một mặt phẳng rong × dai (m), uv 0…1 → mỗi ô ảnh phủ CFG.tileLoi m
    if (mat && mat.map) { const o = { mat, cu: mat.map, rep: [rong / CFG.tileLoi, dai / CFG.tileLoi] }; LOI.push(o); if (T.state === 'ready' && T.anh.loi && want) ganAnh(o, T.anh.loi); }
    return mat;
  }

  // ---------- tải ảnh ----------
  const T = (G.beMat = { state: 'idle', nhe: NHE, error: null, on: 0, tries: 0, next: CFG.start, anh: {}, credit: null, ganVatLieu, san, loi, reuGLB, reu: { k: REU.k, loi: null }, show: null, cfg: CFG, uni: UNI }); // uni: chỉnh thử độ đậm / cỡ ô ngay trong trình duyệt
  let want = 1, now = 0;
  T.show = (v) => {
    want = v ? 1 : 0;
    if (T.state !== 'ready') return;
    for (const o of SAN) { if (want && T.anh.san) { if (!o.moi) ganAnh(o, T.anh.san); else o.mat.map = o.moi; } else o.mat.map = o.cu; }
    for (const o of LOI) { if (want && T.anh.loi) { if (!o.moi) ganAnh(o, T.anh.loi); else o.mat.map = o.moi; } else o.mat.map = o.cu; }
  };
  function load() {
    T.state = 'loading'; T.tries++;
    const L = new THREE.TextureLoader(), ten = CHI.concat(['san', 'loi', 'reu']), got = {};
    const aniso = Math.min(NHE ? 4 : 8, (G.renderer && G.renderer.capabilities && G.renderer.capabilities.getMaxAnisotropy()) || 1);
    let left = ten.length, err = null;
    for (const n of ten) {
      L.load(CFG.dir + n + (NHE ? '-nhe' : '') + '.webp', (tex) => {
        const im = tex.image, w = im && (im.naturalWidth || im.width);
        if (!(w >= 16)) { if (n === 'reu') { T.reu.loi = 'ảnh hỏng'; tex.dispose(); if (--left === 0) done(); return; } err = err || new Error('ảnh hỏng: ' + n); }
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = aniso;
        if (n === 'san' || n === 'loi' || n === 'reu') tex.colorSpace = THREE.SRGBColorSpace; // ảnh xám độ chi tiết giữ nguyên số (không đổi hệ màu)
        tex.needsUpdate = true; got[n] = tex;
        if (--left === 0) done();
      }, undefined, (e) => { if (n === 'reu') T.reu.loi = String((e && e.message) || (e && e.type) || e); else err = err || e || new Error('không tải được ' + n); if (--left === 0) done(); }); // rêu tải lỗi: chỉ thiếu rêu
    }
    function done() {
      if (err || ten.some((n) => n !== 'reu' && !got[n])) { for (const k in got) got[k].dispose(); fail(err); return; }
      T.anh = got; T.state = 'ready'; T.error = null; T.credit = CREDIT;
      UNI.bmNgoi.value = got.ngoi; UNI.bmGo.value = got.go; UNI.bmVua.value = got.vua; UNI.bmDa.value = got.da; UNI.bmCo.value = got.co;
      if (got.reu) { UNI.bmReu.value = got.reu; UNI.bmReuP.value.y = T.reu.k; }
      T.show(want);
    }
  }
  function fail(e) {
    T.error = (e && e.message) || (e && e.type) || String(e);
    if (T.tries < 2) { T.state = 'idle'; T.next = now + CFG.retryAfter; }
    else { T.state = 'failed'; console.warn('[bề mặt] không tải được ảnh bề mặt — giữ màu phẳng: ' + T.error); }
  }
  if (G.onUpdate) G.onUpdate((dt, t) => {
    now = t || 0;
    if (T.state === 'idle' && now >= T.next) {
      if (navigator.connection && navigator.connection.saveData) T.state = 'skipped'; // tiết kiệm dữ liệu: giữ màu phẳng
      else load();
    }
    const tg = T.state === 'ready' && !(G.quality && G.quality.low) ? want : 0; // máy tụt khung hình (G.quality.low): tắt vân, bỏ phần tính thêm của shader (sân, lối đi vẫn giữ ảnh đá)
    T.on += (tg - T.on) * Math.min(1, (dt / CFG.fade) * 3);
    if (Math.abs(tg - T.on) < 0.002) T.on = tg;
    UNI.bmOn.value = T.on;
  }, 7);

  // ghi công (CC0 không bắt buộc, vẫn ghi cho rõ nguồn) ở cuối bảng Cài đặt, khi ảnh bề mặt đang hiện
  if (G.events && G.events.on) G.events.on('ui:settings', (box) => {
    const U = G.util;
    if (!box || !box.appendChild || !T.credit || !want || !U || !U.el) return;
    const p = U.el('p', 'muted small', T.credit.text + ' ');
    [['Xem kho ảnh bề mặt', T.credit.href], ['Giấy phép CC0', T.credit.licence]].forEach(([label, href], i) => {
      const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px';
      if (i) p.append(' · ');
      p.append(a);
    });
    box.appendChild(p);
  });
  return T;
}
