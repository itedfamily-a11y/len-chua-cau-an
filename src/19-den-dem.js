// =====================================================================
//  ĐÈN ĐÊM CHO TOÀ NHÀ DỰNG TỪ MÔ HÌNH VÀ CHO KHU VƯỜN (2026-12-01)
//  Chủ chùa, sau khi Tháp Địa Tạng có đèn: "làm tương tự với vường quan âm, tàng kinh các, bố trí đèn chiếu sáng".
//  Cùng cách làm với đèn đêm của tháp (17-duoc-su-thap.js, "ĐÈN ĐÊM"), viết thành bộ đồ dùng chung để Quan Âm Các (17-quan-am-cac.js),
//  Tàng Kinh Các (19-tang-kinh-cac.js) và Vườn Quan Âm (19-quan-am-vien.js) gọi. Không thêm đèn thật của three (thêm đèn thật là MỌI vật liệu
//  trong cảnh phải tính thêm), mà:
//    1. ĐÈN LỒNG dựng bằng khối: G.build.lanternInto (thân dùng G.mats.lantern, tự sáng hơn khi về đêm; mỗi đèn một quầng sáng đêm trong W.glows),
//       màu vàng ấm như đèn của tháp. treo(): đèn treo dưới diềm mái; cot(): cột đèn gỗ có cần, đèn treo ở đầu cần; tru(): đèn thấp ven lối.
//    2. ÁNH ĐÈN tính ngay trong vật liệu: mỗi NGUỒN là một bộ đoạn thẳng (dãy đèn chạy dưới diềm mái) hoặc điểm (đèn cột, đèn thấp; điểm = đoạn có hai
//       đầu trùng nhau), toạ độ thế giới. Với mỗi điểm của bề mặt: lấy điểm gần nhất trên từng đoạn, sáng theo (nen + (1 − nen)·cos góc tới) / (1 + d²·tat),
//       nhân màu đèn của đoạn ấy (mặc định vàng MAU; đèn lưu ly, ngọc sáng có màu riêng), cộng hết, chặn cho kênh sáng nhất không quá `tran` (giữ nguyên màu),
//       nhân `sang` và màu bề mặt, cộng vào phần tự sáng (totalEmissiveRadiance). Đoạn xa hơn `cat` mét thì bỏ qua.
//       Vì không có bóng đổ, mặt quay lưng về đèn chỉ nhận phần `nen` (để nhỏ: mặt trong của tường không sáng lên theo đèn bên ngoài).
//  Giờ lên đèn như ở tháp: dem = smoothstep(0,4; 0,58; G.tod.t) — nắng tắt thì bắt đầu sáng, trời vừa sẫm đã sáng đủ. Ban ngày phần tính thêm bỏ qua hẳn.
//  API: denDem(G) → G.denDem = {
//    dem: { value } (0…1, cập nhật mỗi khung), MAU (màu ánh đèn), THAN (màu thân đèn),
//    nguon(ten, doan, o) → nguồn { ten, n, uni }: doan = [[x0, y0, z0, x1, y1, z1(, r, g, b)], …]; o = { sang 1,5, tat 1,0 (1 / m²), tran 1,3, nen 0,12, cat 8 (m) };
//      ten phải khác nhau giữa các nguồn,
//    gan(mat, nguon) → mat: gắn ánh đèn của nguồn vào vật liệu Lambert / Phong / Standard có <emissivemap_fragment> (giữ onBeforeCompile cũ nếu có),
//    treo(SB, LB, x, yTop, z, s = 0.55, day = 0.22) → [x, y, z] tâm đèn,
//    cot(SB, LB, x, z, hx, hz, s = 0.5, DB, DL, y0 = 0) → [x, y, z] tâm đèn (cần vươn 0,55 m về hướng (hx, hz); y0: chân cột trên mặt cao hơn 0); tru(SB, LB, x, z) → [x, y, z] đầu đèn }
//  Chỉnh thử trong trình duyệt: __CHUA.denDem.nguonDa[ten].uni.ddK.value (x sáng, y tắt, z trần, w nền), __CHUA.denDem.dem.value (ép 1 để xem ban ngày).
// =====================================================================
function denDem(G) {
  if (G.denDem) return G.denDem;
  const { THREE, util: U } = G;
  const MAU = [1.0, 0.72, 0.34], THAN = 0xf2b24a;
  const dem = { value: 0 };
  const nguonDa = {};
  function nguon(ten, doan, o = {}) { // doan: [x0, y0, z0, x1, y1, z1] hoặc thêm màu riêng [.., r, g, b] (đèn lưu ly, ngọc sáng…); không ghi màu thì màu đèn vàng MAU
    const A = [], B = [], M = [];
    for (const d of doan) { A.push(new THREE.Vector3(d[0], d[1], d[2])); B.push(new THREE.Vector3(d[3], d[4], d[5])); M.push(new THREE.Vector3(d.length >= 9 ? d[6] : MAU[0], d.length >= 9 ? d[7] : MAU[1], d.length >= 9 ? d[8] : MAU[2])); }
    if (!A.length) { A.push(new THREE.Vector3(0, -1e4, 0)); B.push(new THREE.Vector3(0, -1e4, 0)); M.push(new THREE.Vector3(0, 0, 0)); } // không có đoạn nào: một điểm xa tít, coi như không có đèn
    const cat = o.cat || 8;
    const N = { ten: String(ten).replace(/[^a-z0-9]/gi, '_'), n: A.length, cat2: cat * cat,
      uni: { ddA: { value: A }, ddB: { value: B }, ddC: { value: M }, ddK: { value: new THREE.Vector4(o.sang != null ? o.sang : 1.5, o.tat != null ? o.tat : 1.0, o.tran != null ? o.tran : 1.3, o.nen != null ? o.nen : 0.12) } } };
    nguonDa[N.ten] = N;
    return N;
  }
  const FS = (N) => [
    'if ( ddDem > 0.01 ) {',
    '\tvec3 ddE = vec3( 0.0 );',
    '\tfor ( int i = 0; i < DD_N; i ++ ) {',
    '\t\tvec3 ddAB = ddB[ i ] - ddA[ i ];',
    '\t\tfloat ddT = clamp( dot( vDdP - ddA[ i ], ddAB ) / max( dot( ddAB, ddAB ), 1e-6 ), 0.0, 1.0 );',
    '\t\tvec3 ddL = ddA[ i ] + ddAB * ddT - vDdP;',              // từ điểm đang tô tới điểm gần nhất của đoạn đèn
    '\t\tfloat ddD2 = dot( ddL, ddL );',
    '\t\tif ( ddD2 > ' + N.cat2.toFixed(1) + ' ) continue;',
    '\t\tfloat ddNL = max( dot( normal, ( viewMatrix * vec4( ddL, 0.0 ) ).xyz ) * inversesqrt( max( ddD2, 1e-6 ) ), 0.0 );', // normal ở hệ máy quay
    '\t\tddE += ddC[ i ] * ( ( ddK.w + ( 1.0 - ddK.w ) * ddNL ) / ( 1.0 + ddD2 * ddK.y ) );', // mỗi đoạn một màu đèn
    '\t}',
    '\tddE *= min( 1.0, ddK.z / max( max( ddE.r, ddE.g ), max( ddE.b, 1e-4 ) ) );', // chặn ở `tran` mà giữ màu: kênh sáng nhất không quá tran (nguồn toàn đèn vàng: y hệt bản đầu, vì kênh đỏ của MAU = 1)
    '\ttotalEmissiveRadiance += diffuseColor.rgb * ddE * ( ddDem * ddK.x );',
    '}',
  ].join('\n');
  function gan(mat, N) {
    if (!mat || !N) return mat;
    const truoc = mat.onBeforeCompile, khoa = mat.customProgramCacheKey;
    mat.onBeforeCompile = (sh, r) => {
      if (typeof truoc === 'function') truoc(sh, r);
      const vs = sh.vertexShader, fs = sh.fragmentShader;
      if (vs.indexOf('#include <project_vertex>') < 0 || fs.indexOf('#include <emissivemap_fragment>') < 0 || fs.indexOf('#include <normal_fragment_begin>') < 0) return; // chương trình lạ: để nguyên
      Object.assign(sh.uniforms, N.uni, { ddDem: dem });
      sh.vertexShader = vs.replace('#include <common>', '#include <common>\nvarying vec3 vDdP;')
        .replace('#include <project_vertex>', '#include <project_vertex>\n\tvDdP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;');
      sh.fragmentShader = '#define DD_N ' + N.n + '\n' + fs.replace('#include <common>', '#include <common>\nvarying vec3 vDdP;\nuniform float ddDem; uniform vec4 ddK; uniform vec3 ddA[ DD_N ]; uniform vec3 ddB[ DD_N ]; uniform vec3 ddC[ DD_N ];')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + FS(N));
    };
    mat.customProgramCacheKey = () => (typeof khoa === 'function' ? khoa.call(mat) + '|' : '') + 'den-dem-2-' + N.ten;
    mat.needsUpdate = true;
    return mat;
  }
  // ---------- đèn dựng bằng khối ----------
  const KB = G.build;
  function treo(SB, LB, x, yTop, z, s = 0.55, day = 0.22) { // đèn lồng treo dưới diềm: dây + thân + hai vành + tua + quầng sáng đêm
    KB.box(SB, x, yTop - day / 2, z, 0.025, day, 0.025, 0x2a1a10);
    const y = yTop - day - 0.27 * s;
    KB.lanternInto(SB, LB, x, y, z, s, THAN, MAU);
    return [x, y, z];
  }
  function cot(SB, LB, x, z, hx, hz, s = 0.5, DB, DL, y0 = 0) { // cột đèn gỗ: đế đá, thân 2,5 m, mũ, cần vươn 0,55 m về (hx, hz), đèn treo ở đầu cần; DB / DL (2026-12-03, không bắt buộc): mẻ riêng cho dây + thân đèn lồng và cho phần sáng của nó, để nơi gọi thay đèn lồng bằng mô hình mà vẫn giữ cột; y0 (2026-12-05, không bắt buộc): cao độ mặt đất dưới chân cột (sân tầng nền 1,2 m quanh Tích Thiện Am)
    const C = KB.C, l = Math.hypot(hx, hz) || 1, ux = hx / l, uz = hz / l, H = 2.74, ARM = 0.55;
    KB.box(SB, x, y0 + 0.12, z, 0.36, 0.24, 0.36, C.stoneD); KB.box(SB, x, y0 + 0.27, z, 0.24, 0.06, 0.24, C.stone);
    KB.box(SB, x, y0 + 0.3 + (H - 0.3) / 2, z, 0.12, H - 0.3, 0.12, 0x5a3420);
    KB.box(SB, x, y0 + H + 0.04, z, 0.2, 0.08, 0.2, 0x3e2416); KB.box(SB, x, y0 + H + 0.11, z, 0.1, 0.06, 0.1, C.gold);
    KB.box(SB, x + ux * ARM / 2, y0 + H - 0.14, z + uz * ARM / 2, 0.07, 0.07, ARM, 0x5a3420, { r: [0, Math.atan2(ux, uz), 0] }); // cần: hộp dọc trục z rồi xoay về (ux, uz)
    if (G.collide) G.collide.circle(x, z, 0.22, 'lamppost');
    return treo(DB || SB, DL || LB, x + ux * (ARM - 0.06), y0 + H - 0.18, z + uz * (ARM - 0.06), s, 0.14);
  }
  function tru(SB, LB, x, z) { // đèn thấp ven lối: trụ đá 0,46 m, đầu đèn vuông tự sáng, mũ đá
    const C = KB.C;
    KB.box(SB, x, 0.05, z, 0.26, 0.1, 0.26, C.stoneD); KB.box(SB, x, 0.3, z, 0.15, 0.42, 0.15, C.stone);
    KB.box(LB, x, 0.6, z, 0.2, 0.18, 0.2, 0xffe2a0); KB.box(SB, x, 0.72, z, 0.28, 0.06, 0.28, C.stoneD); KB.box(SB, x, 0.78, z, 0.12, 0.06, 0.12, C.stone);
    if (KB.glow) KB.glow(x, 0.6, z, 0.8, MAU, true);
    if (G.collide) G.collide.circle(x, z, 0.16, 'lamp');
    return [x, 0.6, z];
  }
  if (G.onUpdate) G.onUpdate(() => { if (!G.denDem.ep) dem.value = G.tod ? U.smoothstep(0.4, 0.58, G.tod.t || 0) : 0; }, 58); // ep: ép giá trị bằng tay khi thử (không bị ghi đè)
  return (G.denDem = { dem, MAU, THAN, nguon, nguonDa, gan, treo, cot, tru, ep: false });
}
