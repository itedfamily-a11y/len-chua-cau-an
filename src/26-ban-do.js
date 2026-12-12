// =====================================================================
//  BẢN ĐỒ 2D (module 26, 2026-12-01): biết mình đang đứng ở đâu trong chùa.
//  1) Bản đồ nhỏ ở góc màn hình (#banDoNho, trong #hud): ảnh nhìn thẳng từ trên xuống quanh nhân vật; mũi tên vàng = mình (mũi chỉ hướng đang quay),
//     hình quạt mờ = hướng máy quay đang nhìn, chấm vàng = nơi có hoạt động, chấm ngọc = người cùng đi chùa, cờ đỏ = nơi đang tự đi tới;
//     dải chữ dưới đáy = tên khu đang đứng. Bấm / chạm để mở bảng lớn; lăn chuột trên bản đồ nhỏ để đổi tầm nhìn (40 / 70 / 120 m).
//     Cài đặt: bật / tắt bản đồ nhỏ, xoay bản đồ nhỏ theo hướng máy quay (mặc định: chính điện luôn ở phía trên, giống bảng lớn).
//  2) Bảng "Bản đồ chùa" (nút bản đồ trên thanh công cụ, phím B, hoặc bấm bản đồ nhỏ): toàn bộ chùa và bốn khu vườn; kéo để dời, lăn chuột / chụm
//     hai ngón / nút + − để thu phóng, nút "chỗ tôi" và "toàn chùa"; chạm một nơi để xem tên, lời giới thiệu, khoảng cách rồi bấm "Đi tới đây"
//     (nhân vật tự đi như danh sách cũ; chạm chỗ trống thì đi tới đúng điểm đó). Thẻ "Danh sách" giữ danh sách nơi chốn cũ (thêm khoảng cách).
//     2026-12-11: nút "Đi nhanh" cạnh "Đi tới đây" và ở mỗi dòng danh sách = tới ngay (27-di-nhanh.js, G.diNhanh); nơi xa hơn 300 m thì "Đi nhanh" là nút chính.
//     Danh sách có cả nơi ngoài khung ảnh bản đồ (miền rộng, vùng đất mở của 19-mien-rong.js: bãi, hồ, núi); khoảng cách từ 1 km ghi bằng km.
//     Thay openMap() của 00-core.js (G.openMap trỏ sang bảng mới; hàm cũ vẫn nằm đó làm dự phòng nếu module này không chạy).
//  Ảnh nền: chụp MỘT lần cảnh 3D thật bằng máy quay trực giao đặt cao 420 m nhìn thẳng xuống, cùng renderer và cùng shader (không dựng lại chương trình:
//  chỉ đổi giá trị đèn, khoảng sương mù, độ lệch bóng, mức chi tiết cây, ẩn tạm người / hạt / chữ / diều / cá rồi trả lại đúng như cũ), sau khi các
//  mô hình lớn tải xong (chờ tối đa 50 s tính từ lúc vòng vẽ chạy). Một mô hình tải xong muộn (lần thử lại sau 45 s) thì chụp lại, tối đa 4 lần.
//  Chụp trong G.onUpdate thứ tự 1000 = ngay trước khung vẽ thường của cùng nhịp, nên màn hình không chớp đen. Trước khi có ảnh (hoặc mất ngữ cảnh
//  WebGL, hoặc chụp lỗi) thì vẽ sơ đồ từ dữ liệu: vật cản G.collide.list, mái G.roofZones, ao hồ, sông, các khu vườn.
//  Toạ độ: phải màn hình = +x (đông), lên = −z (phía chính điện), cổng tam quan ở dưới. Hướng: yaw 0 nhìn +z; trên bản đồ mũi tên quay (π − yaw).
//  Người khác: chỉ là chấm; tên chỉ hiện trên bảng lớn khi người ấy ở trong vòng 40 m quanh mình (như bảng tên 3D), người bị "Ẩn" thì không vẽ.
//  Bản đồ không gửi gì đi đâu, không lưu ảnh có người. Chữ của người khác chỉ vẽ bằng fillText.
//  Lưu trên máy: G.save.data.banDo = { mini: false (đã tắt bản đồ nhỏ), xoay: true, tam: 0|1|2 } (chỉ ghi khi người chơi bấm).
//  API: G.banDo (cuối tệp).
//  2026-12-12 ("Vẽ thêm map 2D cho tôi"): bản đồ phủ cả vùng đất rộng khoảng 7,2 × 6,6 km (MIEN_RONG.OUT). Ba lớp chồng nhau, mép ảnh mờ dần cho liền:
//    (1) nền vùng đất vẽ từ dữ liệu (26-ban-do-vung.js, taoNenVung: vẽ dần từng hàng, vài mili giây mỗi khung; bảng mở thì nhanh hơn, có dòng "Đang vẽ…"),
//    (2) ảnh chụp dải đất cũ BAND (x −545…645, z ±285: Rừng Thiền Lâm, hồ Tĩnh Tâm, núi Linh Thứu, Cõi U Minh, đồng ruộng, làng, sông quanh chùa), chụp như
//        ảnh chùa nhưng nắng từ tây bắc (cùng hướng bóng đồi của lớp 1), 2 điểm ảnh mỗi mét (máy cảm ứng / máy yếu 1), sau ảnh chùa ít nhất 3 giây, tối đa 2 lần,
//    (3) ảnh chụp khuôn viên chùa như cũ. Trên cùng: đường vùng đất mở, bãi phẳng, nhãn miền / núi / hồ / đèo, huy hiệu nơi chốn ở mọi nơi.
//    Nút mới "Xem cả vùng đất"; thu nhỏ hẳn thì huy hiệu trong chùa ẩn (chỉ còn chữ "Leyse Project"), huy hiệu chồng lên nhau thì bỏ bớt.
//    Chạm chỗ trống ở đâu trong vùng cũng chọn được (G.collide.resolve đưa về chỗ đứng được gần nhất). Bản đồ nhỏ vẽ đủ ba lớp quanh nhân vật.
// =====================================================================
function installBanDo(G) {
  const { THREE, util: U } = G;
  if (!THREE || !U || !G.ui || !G.events || !G.player || !G.renderer || !G.scene || !G.save || !G.collide || !G.poi) return;
  const W = G.world || {}, R = G.renderer, sc = G.scene, P = G.player;
  const PI = Math.PI, TAU = PI * 2, clamp = U.clamp;
  const $ = (id) => document.getElementById(id);
  const tutOpen = () => { const t = $('tut'); return !!t && !t.classList.contains('hidden'); };
  const dpr = () => Math.min(window.devicePixelRatio || 1, 2);
  const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", Arial, sans-serif';
  const SERIF = '"Noto Serif", "Palatino Linotype", "Book Antiqua", "Times New Roman", serif';

  // ---------- khung bản đồ: mọi chỗ đi được (x −80…117, z −217…76) và một ít lề ----------
  const RECT = { x0: typeof DS2_SITE !== 'undefined' ? Math.floor(DS2_SITE.tuong.xw - 6) : -80, x1: 268, z0: -222, z1: 80 }; // 2026-12-09: x0 −80 → −206 (Vườn thuốc Lưu Ly, tường tây x −200); lần hai: tường tây ra x −213 → −219. // 2026-12-02: x1 88 → 120 (vườn Quan Âm gấp 4, tường đông x 116,3) → 188 (vườn thêm núi, tường đông x 182,3); 2026-12-03: → 268 (thêm núi tháp, tường đông x 262,3)
  const RW = RECT.x1 - RECT.x0, RH = RECT.z1 - RECT.z0;
  const trongKhung = (x, z) => Number.isFinite(x) && Number.isFinite(z) && x >= RECT.x0 && x <= RECT.x1 && z >= RECT.z0 && z <= RECT.z1;
  // 2026-12-12: nền vùng đất rộng (26-ban-do-vung.js) và khung ảnh chụp dải đất cũ
  const VD = (() => { if (typeof taoNenVung !== 'function') return null; try { return taoNenVung(G, { bo: [RECT] }); } catch (e) { console.warn('[bản đồ] nền vùng đất lỗi', e); return null; } })();
  const WR = VD ? VD.R : RECT, WRW = WR.x1 - WR.x0, WRH = WR.z1 - WR.z0;
  const trongVung = (x, z) => Number.isFinite(x) && Number.isFinite(z) && x >= WR.x0 && x <= WR.x1 && z >= WR.z0 && z <= WR.z1;
  const BAND_R = VD && typeof MIEN_RONG !== 'undefined' && MIEN_RONG.BAND ? { x0: MIEN_RONG.BAND.x0, x1: MIEN_RONG.BAND.x1, z0: MIEN_RONG.BAND.z0, z1: MIEN_RONG.BAND.z1 } : null;

  // ---------- cài đặt (đọc không tạo khoá; chỉ ghi khi người chơi bấm) ----------
  const cfg = () => { const c = G.save.data.banDo; return c && typeof c === 'object' ? c : {}; };
  const cfgGhi = (k, v) => { const c = cfg(); c[k] = v; G.save.data.banDo = c; G.save.persist(); };
  const TAM = [40, 70, 120]; // bản đồ nhỏ: số mét từ mép này sang mép kia
  const tamI = () => { const t = cfg().tam; return Number.isInteger(t) ? clamp(t, 0, TAM.length - 1) : 1; };
  const miniBat = () => cfg().mini !== false;
  const xoayBat = () => cfg().xoay === true;

  // ---------- các khu (để biết "đang ở đâu") ----------
  const S_TKC = typeof TKC_SITE !== 'undefined' ? TKC_SITE : null;
  const S_DT = typeof DT_SITE !== 'undefined' ? DT_SITE : null;
  const S_QA = typeof QA_SITE !== 'undefined' ? QA_SITE : null;
  const S_DS = typeof DS_SITE !== 'undefined' ? DS_SITE : null;
  const S_DS2 = typeof DS2_SITE !== 'undefined' ? DS2_SITE : null; // 2026-12-09: Vườn thuốc Lưu Ly và núi Lưu Ly (19-duoc-su-mo-rong.js)
  // 2026-12-02: hai vườn dời sang hai bên chính điện (19-doi-cho-vuon.js) → tâm hồ Cam Lồ, tâm sân đài đèn và chỗ in tên vườn đọc ở QA_SITE / DS_SITE (trước: số cứng ở chỗ cũ ngoài tường trước)
  const HO_QA = (S_QA && S_QA.ho) || { x: 22, z: 53 }, DD_DS = (S_DS && S_DS.daiDen) || { x: -22, z: 53 };
  const VS = G.vuonSau || null, L2 = G.L2 || null;
  const trongCN = (c, x, z) => !!c && x >= c.x0 && x <= c.x1 && z >= c.z0 && z <= c.z1;
  const thap = W.thapDuocSu && W.thapDuocSu.site && Number.isFinite(W.thapDuocSu.site.ox) ? W.thapDuocSu.site : null; // bảo tháp chín tầng
  const lau = W.dienDiaTang && W.dienDiaTang.site && Number.isFinite(W.dienDiaTang.site.ox) ? W.dienDiaTang.site : null; // lầu bát giác
  const tenToa = (s, kieu) => { // tên toà theo khu vườn nó đang đứng (DT_SITE.toa / DS_SITE.toa đổi chỗ hai toà thì tên tự đổi theo)
    const o = S_DT && trongCN(S_DT.court, s.ox, s.oz) ? 'Địa Tạng' : (S_DS && trongCN(S_DS.court, s.ox, s.oz)) || (S_DS2 && trongCN(S_DS2.court, s.ox, s.oz)) ? 'Dược Sư' : ''; // 2026-12-09 (lần hai): điện Dược Sư lên núi Lưu Ly (khu tây, đã gộp với vườn Dược Sư)
    return o ? (kieu === 'thap' ? 'Tháp ' : 'Điện ') + o : kieu === 'thap' ? 'Bảo tháp chín tầng' : 'Lầu bát giác';
  };
  const KHU = []; // khu nhỏ, cụ thể đứng trước; khớp khu đầu tiên
  const kR = (ten, x0, x1, z0, z1) => KHU.push({ ten, t: (x, z) => x >= x0 && x <= x1 && z >= z0 && z <= z1 });
  const kC = (ten, cx, cz, r) => { if (Number.isFinite(cx) && Number.isFinite(cz)) KHU.push({ ten, t: (x, z) => (x - cx) * (x - cx) + (z - cz) * (z - cz) <= r * r }); };
  const kRc = (ten, c) => { if (c) kR(ten, c.x0, c.x1, c.z0, c.z1); };
  if (S_TKC) { kR('Tàng Kinh Các', 45, 73.5, -19.6, 11.6); kRc('Sân Tàng Kinh Các', S_TKC.court); }
  if (thap) kC(tenToa(thap, 'thap'), thap.ox, thap.oz, (thap.r || 12) + 1.5);
  if (lau) kC(tenToa(lau, 'lau'), lau.ox, lau.oz, (lau.r || 9.6) + 1);
  if (S_DT) kRc('Vườn Địa Tạng', S_DT.court);
  if (S_QA) {
    const pf = W.quanAmCac && W.quanAmCac.site && W.quanAmCac.site.platform;
    if (Array.isArray(pf) && pf.length >= 4) kR('Quan Âm Các', pf[0] - 1.5, pf[1] + 1.5, pf[2] - 1.5, pf[3] + 1.5);
    if (S_QA.rung) kR('Rừng trúc', S_QA.rung.x0, S_QA.rung.x1, S_QA.rung.bac, S_QA.rung.nam);   // 2026-12-02: rừng trúc lối vào, núi cuối vườn
    if (S_QA.nui2) { // 2026-12-03: núi tháp; 2026-12-04: lối bậc sống núi đi thẳng từ cổng đông của sân Quan Âm Các lên sân tháp (thung lũng đã bỏ). Đặt trước vòng tròn "Núi Quan Âm"
      const n2 = S_QA.nui2;
      kRc('Sân Bảo tháp Phổ Đà', n2.san); kR('Bậc đá lên Bảo tháp Phổ Đà', (S_QA.nui && S_QA.nui.san ? S_QA.nui.san.x1 : n2.chan) - 0.5, n2.san.x0, n2.z - 2.4, n2.z + 2.4);
      kR('Núi tháp', n2.chan + 6, n2.san.x1 + 6, n2.z - 22, n2.z + 22); kC('Núi tháp', n2.san.x0 + 10, n2.z, 34);
    }
    if (S_QA.nui) { kRc('Sân đỉnh núi Quan Âm', S_QA.nui.san); kR('Bậc đá lên Quan Âm Các', S_QA.nui.chan, S_QA.nui.san.x0, S_QA.nui.z - 2.4, S_QA.nui.z + 2.4); kC('Núi Quan Âm', S_QA.nui.x + 2, S_QA.nui.z, 33); }
    kC('Hồ Cam Lộ', HO_QA.x, HO_QA.z, HO_QA.rl || 7.3);
    kRc('Lối Ba Mươi Ba Ứng Thân', S_QA.vong); // 2026-12-02: phần đất mới của vườn gấp 4
    kRc('Vườn Quan Âm', S_QA.court);
  }
  if (S_DS2 && S_DS2.phat) kC('Tượng Dược Sư lộ thiên', S_DS2.phat.x, S_DS2.phat.z, 7.6); // 2026-12-09 (lần hai): nền cũ của điện Dược Sư
  if (S_DS) { kC('Đài đèn Dược Sư', DD_DS.x, DD_DS.z, 7.3); for (const h of S_DS.ho || []) kR('Hồ Lưu Ly', h.x0 - 0.3, h.x1 + 0.3, h.z0 - 0.3, h.z1 + 0.3); kRc('Vườn Dược Sư', S_DS.court); }
  if (S_DS2) { // 2026-12-09: khu mở rộng phía tây vườn Dược Sư
    const N2 = S_DS2.nui, B2 = N2.bac, Z2 = S_DS2.gz, nh = S_DS2.nhaThuoc, h2 = S_DS2.ho, gi = S_DS2.gian, cau = S_DS2.cau;
    kC('Sân đỉnh núi Lưu Ly', N2.x, N2.z, N2.san + 0.6);
    kR('Bậc đá lên núi Lưu Ly', N2.x + B2.tren, N2.x + B2.chan + 0.5, Z2 - B2.hw - 0.6, Z2 + B2.hw + 0.6);
    KHU.push({ ten: 'Núi Lưu Ly', t: (x, z) => ((x - N2.x) / N2.rx) ** 2 + ((z - N2.z) / N2.rz) ** 2 <= 1 });
    kR('Nhà thuốc Tuệ Tĩnh', nh.x0 - 1.2, nh.x1 + 1.2, nh.z0 - 1.2, nh.z1 + 2.4);
    KHU.push({ ten: 'Hồ Thất Bảo', t: (x, z) => ((x - h2.x) / (h2.rx + 0.6)) ** 2 + ((z - h2.z) / (h2.rz + 0.6)) ** 2 <= 1 });
    kC('Ao Nhật Nguyệt', S_DS2.ao.x, S_DS2.ao.z, S_DS2.ao.r + 0.8);
    kR('Cầu đá qua suối', cau.x - cau.dai / 2 - 0.3, cau.x + cau.dai / 2 + 0.3, Z2 - cau.rong / 2 - 0.3, Z2 + cau.rong / 2 + 0.3);
    kR('Giàn tử đằng', gi.x0 - 0.3, gi.x1 + 0.3, Z2 - gi.hw - 0.3, Z2 + gi.hw + 0.3);
    kR('Vườn thuốc nam', -114.5, -89.5, -114.0, -66.0);
    kR('Đồi hoa', -152, -114, -88, -44.3);
    kRc('Vườn thuốc Lưu Ly', S_DS2.court);
  } // 2026-12-09: hai hồ Lưu Ly hai bên Điện Dược Sư (DS_SITE.ho)
  if (VS && VS.rect) {
    if (VS.island) kC('Đảo tượng Quan Âm', VS.island.x, VS.island.z, (VS.island.r || 5.5) + 0.6);
    if (VS.pavilion) kC('Thủy tạ', VS.pavilion.x, VS.pavilion.z, (VS.pavilion.R || 3.4) + 0.8);
    if (L2 && L2.baoNghiem) kC('Bảo tháp – điện Văn Thù', L2.baoNghiem.x, L2.baoNghiem.z, (L2.baoNghiem.banR || 6.2) + 0.6);
    if (L2 && L2.vuonThap) kRc('Vườn tháp', L2.vuonThap);
    if (VS.planter) kC('Cây bồ đề', VS.planter.x, VS.planter.z, 9);
    kRc('Vườn sau chùa', VS.rect);
  }
  kR('Đại Hùng Bảo Điện', -18.5, 18.5, -113.2, -86.3);
  kR('Sân chính điện', -20.2, 20.2, -86.3, -62);
  kR('Hành lang phía tây', -36.3, -33, -113, -13);
  kR('Hành lang phía đông', 33, 36.3, -113, -22.6);
  kR('Sân hông chính điện', -36.3, 36.3, -118.3, -62);
  kR('Tích Thiện Am', -9.2, 9.2, -56.9, -45.1); // 2026-12-02: nền toà mới (trước −6 … 6, −57 … −45)
  kR('Sân linh thú', -6, 6, -43, -26);
  kR('Sân giữa', -36.3, 36.3, -62, -27);
  kR('Cầu đá – ao Long Trì', -11, 11, -21.5, -12.5);
  kR('Gác chuông', -18.5, -12, -6.5, 0.5);
  kR('Cổng tam quan', -8, 8, 29.4, 32.6);
  kR('Sân trước', -36.3, 36.3, -27, 31);
  kR('Lối vào chùa', -14, 14, 31, 78);
  function khuVuc(x, z) {
    const T = W.tangKinhCac;
    if (T && T.level === 1 && S_TKC && trongCN(S_TKC.court, x, z)) return 'Tàng Kinh Các · tầng hai';
    const mr = typeof MIEN_RONG !== 'undefined' ? MIEN_RONG.ten(x, z) : null; if (mr) return mr; // 2026-12-11: miền rộng (19-mien-rong.js)
    for (const k of KHU) if (k.t(x, z)) return k.ten;
    return 'Ngoài tường chùa';
  }
  // tên vùng lớn in trên bảng lớn khi thu nhỏ (đặt ở chỗ trống: mái chính điện, ngay ngoài tường các khu vườn, để khỏi đè lên huy hiệu nơi chốn)
  const VUNG = [['Sân trước', 22, 21], ['Sân giữa', 22, -40], ['Chính điện', 0, -108], ['Vườn sau chùa', 0, -211], ['Lối vào', 0, 78]];
  if (S_TKC) VUNG.push(['Sân Tàng Kinh Các', 59.3, -35.5]);
  if (S_DT) VUNG.push(['Vườn Địa Tạng', -53.8, -35.5]);
  if (S_QA) VUNG.push(['Vườn Quan Âm'].concat(S_QA.nhan || [33, 78]));
  if (S_DS) VUNG.push(['Vườn Dược Sư'].concat(S_DS.nhan || [-37, 78]));
  if (S_DS2) VUNG.push(['Vườn thuốc Lưu Ly'].concat(S_DS2.nhan || [-140, -40]));

  // ---------- nơi chốn: W.places + điểm hoạt động (G.poi) gộp những chỗ trùng nhau ----------
  const poiHien = (p) => {
    if (!p || !p.enabled || !trongKhung(p.x, p.z)) return false;
    if (p.available) { try { return !!p.available(); } catch (e) { return true; } }
    return true;
  };
  function dsDiem() {
    const out = [];
    // 2026-12-11: giữ cả nơi ngoài khung ảnh bản đồ (miền rộng, vùng đất mở): không có huy hiệu trên ảnh (vẽ chỉ khi lọt vào khung nhìn) nhưng có trong "Danh sách" để đi nhanh tới
    for (const p of W.places || []) if (p && Number.isFinite(p.x) && Number.isFinite(p.z)) out.push({ ten: p.label, mo: p.desc || '', icon: p.icon, x: p.x, z: p.z, noi: p.label, hd: '', xa: !trongKhung(p.x, p.z) });
    for (const p of G.poi.list || []) {
      if (!poiHien(p)) continue;
      let gan = null, best = 2.6 * 2.6;
      for (const m of out) { if (m.hd) continue; const d = (m.x - p.x) * (m.x - p.x) + (m.z - p.z) * (m.z - p.z); if (d < best) { best = d; gan = m; } }
      if (gan) gan.hd = p.label;
      else out.push({ ten: p.label, mo: p.desc || '', icon: p.icon, x: p.x, z: p.z, noi: 'chỗ ' + String(p.label || '').toLowerCase(), hd: p.label, laHd: true });
    }
    return out;
  }

  // ---------- biểu tượng (SVG nét của G.icons) thành ảnh để vẽ lên canvas ----------
  const ANH = new Map();
  function anhIcon(key, mau) {
    const k = key + '|' + mau;
    let im = ANH.get(k);
    if (!im) {
      const s = (G.icons && (G.icons[key] || G.icons.dot)) || '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/></svg>';
      im = new Image();
      im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s.replace('<svg ', `<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" fill="none" stroke="${mau}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" `));
      ANH.set(k, im);
    }
    return im.complete && im.naturalWidth ? im : null;
  }

  // =====================================================================
  //  ẢNH NỀN
  // =====================================================================
  const nen = { canvas: null, ppm: 1, kind: '', ver: 0, lan: 0, loi: '' };

  // ---- sơ đồ vẽ từ dữ liệu (dùng ngay, và khi chụp ảnh không được) ----
  const LOAI = {};
  const gan = (loai, tags) => tags.split(' ').forEach((t) => { LOAI[t] = loai; });
  gan('tuong', 'wall');
  gan('toa', 'hall col pillar belltower am qac cong tkc-wall tkc-col tkc-door baonghiem dienphu shrine stall pier');
  gan('nen', 'terrace tier cheek rail step qac-rail tkc-rail tkc-stair');
  gan('cay', 'tree bush bamboo bed planter pot banyan paddy');
  gan('da', 'stele stupa cuupham linhthu lion hoabieu vac hac nhatqui gialuong crane dilac honnonbo burner altar bowl mo bell drum pedestal cabinet rock memorial pearl well');
  const MAU = { tuong: '#3b2c22', toa: '#7c4a32', nen: '#a39377', cay: '#3e6a2f', da: '#8b8378' };
  function rr(g, x0, z0, x1, z1, r) { // đường chữ nhật bo góc
    r = Math.min(r, (x1 - x0) / 2, (z1 - z0) / 2);
    g.moveTo(x0 + r, z0); g.arcTo(x1, z0, x1, z1, r); g.arcTo(x1, z1, x0, z1, r); g.arcTo(x0, z1, x0, z0, r); g.arcTo(x0, z0, x1, z0, r); g.closePath();
  }
  function veSoDo() {
    const ppm = 3, w = Math.round(RW * ppm), h = Math.round(RH * ppm);
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const g = cv.getContext('2d'); if (!g) return null;
    g.setTransform(ppm, 0, 0, ppm, -RECT.x0 * ppm, -RECT.z0 * ppm); // toạ độ thế giới (mét) → điểm ảnh
    g.fillStyle = '#5f7b3f'; g.fillRect(RECT.x0, RECT.z0, RW, RH);
    const rv = W.scenery && W.scenery.river; // sông bao quanh phía sau và phía tây
    if (Array.isArray(rv) && rv.length > 1) {
      g.strokeStyle = '#4b7f92'; g.lineCap = 'round'; g.lineJoin = 'round';
      for (let i = 1; i < rv.length; i++) { const a = rv[i - 1], b = rv[i]; g.lineWidth = (a.hw || 3.7) + (b.hw || 3.7); g.beginPath(); g.moveTo(a.x, a.z); g.lineTo(b.x, b.z); g.stroke(); }
    }
    const hcn = (c, mau) => { if (!c) return; g.fillStyle = mau; g.fillRect(c.x0, c.z0, c.x1 - c.x0, c.z1 - c.z0); };
    const DA = '#c2b291', CO = '#6f8d48', NUOC = '#4f8ea3';
    hcn({ x0: -36.3, x1: 36.3, z0: -118.3, z1: 31.3 }, DA); // sân chùa trong tường bao
    hcn({ x0: -2.1, x1: 2.1, z0: 31, z1: 78 }, DA);         // đường vào
    if (VS && VS.rect) hcn(VS.rect, CO);
    if (S_TKC) hcn(S_TKC.court, DA);
    for (const s of [S_DT, S_QA, S_DS]) if (s) hcn(s.court, CO);
    if (S_DS2) { // 2026-12-09: Vườn thuốc Lưu Ly: núi (hai vòng màu theo độ cao), sân đỉnh, bậc, lối chính, hồ, suối, ao
      const N2 = S_DS2.nui, Z2 = S_DS2.gz, L2_ = S_DS2.loi, M2 = W.duocSuMoRong;
      hcn(S_DS2.court, CO);
      g.fillStyle = '#76844a'; g.beginPath(); g.ellipse(N2.x, N2.z, N2.rx, N2.rz, 0, 0, TAU); g.fill();
      g.fillStyle = '#8c9157'; g.beginPath(); g.ellipse(N2.x, N2.z, N2.rx * 0.6, N2.rz * 0.6, 0, 0, TAU); g.fill();
      g.fillStyle = DA; g.beginPath(); g.arc(N2.x, N2.z, N2.san, 0, TAU); g.fill();
      g.fillRect(N2.x + N2.bac.tren, Z2 - N2.bac.hw, N2.bac.chan - N2.bac.tren, 2 * N2.bac.hw);
      g.fillRect(L2_.x0, Z2 - L2_.hw, L2_.x1 - L2_.x0, 2 * L2_.hw);
      g.fillStyle = NUOC; g.beginPath(); g.ellipse(S_DS2.ho.x, S_DS2.ho.z, S_DS2.ho.rx, S_DS2.ho.rz, 0, 0, TAU); g.fill();
      g.beginPath(); g.arc(S_DS2.ao.x, S_DS2.ao.z, S_DS2.ao.r, 0, TAU); g.fill();
      const sp = (M2 && M2.suoi) || S_DS2.suoi;
      g.strokeStyle = NUOC; g.lineWidth = 2.2; g.lineCap = 'round'; g.lineJoin = 'round'; g.beginPath(); sp.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
    }
    if (L2 && L2.pond) hcn(L2.pond, NUOC);
    if (VS && VS.pond) { const p = VS.pond; g.fillStyle = NUOC; g.beginPath(); rr(g, p.x0, p.z0, p.x1, p.z1, p.r || 4); g.fill(); }
    if (S_QA) { g.fillStyle = NUOC; g.beginPath(); g.arc(HO_QA.x, HO_QA.z, (HO_QA.rw || 5.4) + 0.05, 0, TAU); g.fill(); }
    if (S_DS && S_DS.ho) for (const h of S_DS.ho) { g.fillStyle = NUOC; g.beginPath(); rr(g, h.x0, h.z0, h.x1, h.z1, Math.min(h.x1 - h.x0, h.z1 - h.z0) / 2); g.fill(); } // 2026-12-09: hai hồ Lưu Ly (viên thuốc)
    if (VS && VS.island) { g.fillStyle = DA; g.beginPath(); g.arc(VS.island.x, VS.island.z, VS.island.r || 5.5, 0, TAU); g.fill(); }
    for (const c of G.collide.list) {
      const l = LOAI[c.tag]; if (!l) continue; // bỏ thẻ lạ, đồ vặt (ghế, đèn), mặt nước (đã vẽ), lưới cột nhỏ của hai toà mô hình (dtd, dst)
      g.fillStyle = MAU[l];
      if (c.t === 1) g.fillRect(c.x0, c.z0, Math.max(c.x1 - c.x0, 0.3), Math.max(c.z1 - c.z0, 0.3));
      else if (c.t === 0) { if (c.r < 0.25 && l !== 'cay') continue; g.beginPath(); g.arc(c.x, c.z, c.r, 0, TAU); g.fill(); }
      else if (c.t === 2) { g.beginPath(); g.ellipse(c.x, c.z, c.rx, c.rz, 0, 0, TAU); g.fill(); }
    }
    g.fillStyle = '#8c4630'; // mái
    for (const r of G.roofZones || []) if (Array.isArray(r) && r.length >= 4) g.fillRect(r[0], r[2], r[1] - r[0], r[3] - r[2]);
    for (const s of [thap, lau]) if (s) { g.beginPath(); g.arc(s.ox, s.oz, s.r || 9, 0, TAU); g.fill(); }
    return { canvas: cv, ppm };
  }

  // ---- ảnh chụp cảnh 3D từ trên cao (một khung, cùng renderer) ----
  function chupAnh(KH, ppmMax, nang) { // 2026-12-12: KH = khung chụp (mặc định khuôn viên chùa RECT), ppmMax, nang = hướng nắng [x, z] trên mặt đất (mặc định tây tây nam như cũ)
    KH = KH || RECT;
    const KW = KH.x1 - KH.x0, KD = KH.z1 - KH.z0;
    const gl = R.getContext();
    if (!gl || gl.isContextLost()) return null;
    let cap = Math.min((R.capabilities && R.capabilities.maxTextureSize) || 4096, G.isTouch ? 2048 : 4096);
    try {
      const vp = gl.getParameter(gl.MAX_VIEWPORT_DIMS); if (vp && vp.length) cap = Math.min(cap, vp[0], vp[1]);
      const rb = gl.getParameter(gl.MAX_RENDERBUFFER_SIZE); if (rb) cap = Math.min(cap, rb);
    } catch (e) { /* giữ cap */ }
    const ppm = Math.max(1, Math.min(ppmMax || (G.isTouch || G.quality.low ? 4 : 7), cap / KD, cap / KW));
    const w = Math.round(KW * ppm), h = Math.round(KD * ppm);
    const out = document.createElement('canvas'); out.width = w; out.height = h;
    const ctx = out.getContext('2d'); if (!ctx) return null;
    const undo = [];
    const dat = (o, k, v) => { const cu = o[k]; undo.push(() => { o[k] = cu; }); o[k] = v; };
    const datMau = (c, hex) => { const cu = c.clone(); undo.push(() => c.copy(cu)); c.setHex(hex); };
    const pr = R.getPixelRatio(), smCu = R.shadowMap.needsUpdate, sz = G.size && G.size.w > 1 ? G.size : { w: innerWidth, h: innerHeight };
    const CM = W.cayMoHinh, cc = CM && CM.state === 'ready' && CM.lod && CM.shown && CM.cfg ? CM.cfg : null, ccCu = cc && Object.assign({}, cc);
    let ok = false, doiCo = false;
    try {
      // 1) ẩn / hiện (ghi giá trị cũ, trả lại đúng như cũ). Nhóm trang trí vườn sau bị ẩn khi máy quay đứng trước chính điện: bật trước khi ẩn những thứ khác
      const near = VS && VS.groups && VS.groups.near; if (near && !near.visible) dat(near, 'visible', true);
      if (W.meshes && W.meshes.FAR && W.meshes.FAR.visible) dat(W.meshes.FAR, 'visible', false);   // 2026-12-03: khung bản đồ tới x 268 chạm chân dãy núi xa → ẩn núi xa khi chụp
      const legs = G.chibi && G.chibi.geos && G.chibi.geos.sitLegs;
      sc.traverse((o) => {
        if (!o.visible) return;
        const n = o.name || '';
        if (o.isPoints || o.isSprite || o.isLine || o.isSkinnedMesh || (o.isInstancedMesh && o.frustumCulled === false) || // quầng đèn, khói, đom đóm, bảng tên, khách AI, người khác, vòng sáng, dải lụa, hoa đăng
          n === 'player' || n === 'scenery-sky' || n.startsWith('nhanVat:') || n.startsWith('chung:') || n.startsWith('giong:') || n.startsWith('hoNuoc:') || // diều, cò, thuyền; cá, sương trên hồ
          (legs && o.geometry === legs)) dat(o, 'visible', false);
      });
      // 2) sương mù: chỉ đổi khoảng (đặt scene.fog = null sẽ dựng lại mọi shader)
      if (sc.fog && 'near' in sc.fog) { dat(sc.fog, 'near', 1e4); dat(sc.fog, 'far', 2e4); }
      // 3) đèn: chỉ đổi cường độ / màu / hướng (bật tắt đèn hay đổ bóng cũng dựng lại shader). Ánh sáng ban ngày cố định, đêm cũng vậy
      const L = W.lights || {};
      sc.traverse((o) => { if (o.isPointLight || o.isSpotLight) dat(o, 'intensity', 0); });
      if (L.hemi) { dat(L.hemi, 'intensity', 1.3); datMau(L.hemi.color, 0xfff1df); if (L.hemi.groundColor) datMau(L.hemi.groundColor, 0x7d6852); }
      if (L.sun) {
        dat(L.sun, 'intensity', 1.75); datMau(L.sun.color, 0xffe6c2);
        const p0 = L.sun.position.clone(); undo.push(() => L.sun.position.copy(p0));
        const e = 55 * PI / 180, d = (nang ? new THREE.Vector3(nang[0], 0, nang[1]) : new THREE.Vector3(-0.88, 0, 0.47)).normalize().multiplyScalar(Math.cos(e)); d.y = Math.sin(e);
        L.sun.position.copy(d).multiplyScalar(90).add(L.sun.target.position);
        if (L.sun.shadow) dat(L.sun.shadow, 'bias', -1); // mọi phép so độ sâu đều "được chiếu sáng": hộp bóng 80 m quanh người chơi không in thành mảng
      }
      R.shadowMap.needsUpdate = false; // không tiêu lần dựng lại bóng đang chờ bằng cảnh đã đổi tạm
      // 4) cây mô hình: mọi cây mức 'x' (mức 'b' nhìn từ trên xuống chỉ là dấu cộng)
      // 2026-12-12: tính mức chi tiết từ tâm khung chụp (không từ máy quay: người chơi đứng ở vùng đất mở xa thì cây trong chùa vẫn có), xa tới 720 m vẫn vẽ
      if (cc) { cc.gan = cc.ganThong = cc.chauGan = 0; cc.xa = cc.xaNhe = cc.chau = 1e9; cc.het = Math.max(cc.het || 0, 720); cc.hetNhe = Math.max(cc.hetNhe || 0, 720); CM.lod(true, { x: (KH.x0 + KH.x1) / 2, y: 0, z: (KH.z0 + KH.z1) / 2 }); }
      // 5) vẽ: tỉ lệ điểm ảnh 1 trước rồi mới phóng khung (ngược lại sẽ cấp một bộ đệm tạm rất lớn)
      doiCo = true;
      R.setPixelRatio(1); R.setSize(w, h, false);
      const hw = KW / 2, hh = KD / 2, cx = KH.x0 + hw, cz = KH.z0 + hh;
      const cam = new THREE.OrthographicCamera(-hw, hw, hh, -hh, 1, 900);
      cam.position.set(cx, 420, cz); cam.up.set(0, 0, -1); cam.lookAt(cx, 0, cz); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      R.setRenderTarget(null);
      R.render(sc, cam);
      if (!gl.isContextLost()) { ctx.drawImage(R.domElement, 0, 0, w, h); ok = true; } // chép ngay trong cùng tác vụ (preserveDrawingBuffer = false)
    } finally {
      for (let i = undo.length - 1; i >= 0; i--) { try { undo[i](); } catch (e) { /* bỏ qua */ } }
      if (cc) { Object.assign(cc, ccCu); try { CM.lod(true); } catch (e) { /* bỏ qua */ } }
      if (doiCo) { R.setSize(sz.w, sz.h, false); R.setPixelRatio(pr); }
      R.shadowMap.needsUpdate = smCu;
    }
    return ok ? { canvas: out, ppm } : null;
  }
  function chup() {
    let r = null;
    try { r = chupAnh(); } catch (e) { nen.loi = String((e && e.message) || e); console.warn('[bản đồ] chụp ảnh nền lỗi', e); }
    nen.lan++;
    if (r) { if (VD) lamMem(r.canvas, 4 * r.ppm); nen.canvas = r.canvas; nen.ppm = r.ppm; nen.kind = 'anh'; nen.ver++; nen.luc = G.time; }
    return !!r;
  }
  // 2026-12-12: mép ảnh mờ dần (px điểm ảnh) để ghép êm vào lớp bên dưới (ảnh dải đất cũ, nền vùng đất)
  function lamMem(cv, px) {
    const g = cv.getContext('2d'); if (!g) return;
    const w = cv.width, h = cv.height; px = Math.min(px, w / 4, h / 4); if (!(px > 1)) return;
    g.save(); g.globalCompositeOperation = 'destination-out';
    const canh = (x0, y0, x1, y1, rx, ry, rw, rh) => { const gr = g.createLinearGradient(x0, y0, x1, y1); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(rx, ry, rw, rh); };
    canh(0, 0, px, 0, 0, 0, px, h); canh(w, 0, w - px, 0, w - px, 0, px, h); canh(0, 0, 0, px, 0, 0, w, px); canh(0, h, 0, h - px, 0, h - px, w, px);
    g.restore();
  }
  // 2026-12-12: ảnh chụp dải đất cũ (rừng, hồ, núi Linh Thứu, Cõi U Minh, đồng ruộng quanh chùa): nắng tây bắc như bóng đồi của nền vùng đất
  const band = { canvas: null, ppm: 1, lan: 0, ky: '', luc: -1, loi: '' };
  function chupBand() {
    let r = null;
    try { r = chupAnh(BAND_R, G.isTouch || G.quality.low ? 1 : 2, [-1, -1]); } catch (e) { band.loi = String((e && e.message) || e); console.warn('[bản đồ] chụp dải đất cũ lỗi', e); }
    band.lan++;
    if (r) { lamMem(r.canvas, 25 * r.ppm); band.canvas = r.canvas; band.ppm = r.ppm; band.luc = G.time; }
    return !!r;
  }
  { const s = veSoDo(); if (s) { nen.canvas = s.canvas; nen.ppm = s.ppm; nen.kind = 'so-do'; nen.ver++; } }

  // ---- khi nào chụp: các mô hình lớn đã tải xong (hoặc hỏng, hoặc bị bỏ qua) và đứng yên 1 giây; quá 50 s thì chụp luôn ----
  const DONG = /^(ready|failed|skipped)$/;
  const tietKiem = !!(navigator.connection && navigator.connection.saveData); // chế độ tiết kiệm dữ liệu: vài mô hình chỉ tải khi đi tới gần
  const dsTai = () => [W.chinhDienVo, W.tichThienAm, W.cayMoHinh, W.trucMoHinh, W.nuiQuanAm, W.nuiThap, W.thapPhoDa, W.tangKinhCac, W.quanAmCac, W.dienDiaTang, W.thapDuocSu, W.congTKC, W.congDiaTang, W.congQuanAm, W.congDuocSu, G.denDa, G.tuongGach, G.beMat].filter(Boolean);
  const chuKy = () => dsTai().map((o) => o.state).join(',');
  function daXong() {
    for (const o of dsTai()) { if (DONG.test(o.state || '')) continue; if (tietKiem && o.state === 'idle') continue; return false; }
    const B = G.beMat; // ảnh bề mặt hiện dần trong khoảng một giây
    if (B && B.state === 'ready' && !G.quality.low && typeof B.on === 'number' && Math.abs(B.on - 1) > 0.02) return false;
    return true;
  }
  let hen = 0, kyChup = '', xongLuc = -1, doiLuc = -1;
  G.onUpdate((dt) => {
    hen -= dt; if (hen > 0) return; hen = 0.5;
    if (nen.lan >= 4) return;
    const ky = chuKy(), dau = nen.kind !== 'anh';
    if (!dau && ky === kyChup) return;
    if (!(daXong() || (dau && G.time > 50))) { xongLuc = -1; return; }
    if (xongLuc < 0) { xongLuc = G.time; return; }
    if (G.time - xongLuc < 1) return; // mô hình vừa gắn vào cảnh cần một hai khung để xong
    if (G.activity.current) return;   // không làm giật khung giữa lúc đang làm hoạt động
    if (G.started && P.moving) { if (doiLuc < 0) doiLuc = G.time; if (G.time - doiLuc < 8) return; } // đang đi thì đợi đứng lại (tối đa 8 s)
    xongLuc = -1; doiLuc = -1; kyChup = ky;
    chup(); // ngay trong nhịp này, trước G.renderFrame: khung vẽ thường theo sau nên không chớp
  }, 1000);
  // 2026-12-12: ảnh dải đất cũ: sau ảnh chùa ít nhất 3 giây, khi mọi mô hình lớn đã xong và nhân vật đứng yên (đợi tối đa 8 s); chụp lại khi trạng thái tải đổi, tối đa 2 lần
  let henB = 0, xongB = -1, doiB = -1;
  G.onUpdate((dt) => {
    if (!BAND_R) return;
    henB -= dt; if (henB > 0) return; henB = 0.5;
    if (band.lan >= 2 || nen.kind !== 'anh' || G.time - (nen.luc || 0) < 3) return;
    const ky = chuKy(); if (band.canvas && ky === band.ky) return;
    if (!daXong()) { xongB = -1; return; }
    if (xongB < 0) { xongB = G.time; return; }
    if (G.time - xongB < 1 || G.activity.current) return;
    if (G.started && P.moving) { if (doiB < 0) doiB = G.time; if (G.time - doiB < 8) return; }
    xongB = -1; doiB = -1; band.ky = ky;
    chupBand();
  }, 1001);
  // 2026-12-12: vẽ dần nền vùng đất (vài mili giây mỗi khung; bảng bản đồ đang mở thì nhiều hơn)
  G.onUpdate(() => { if (VD && !VD.xong && !document.hidden) VD.lam(bang ? 12 : G.isTouch || G.quality.low ? 3 : 5); }, 97);

  // =====================================================================
  //  VẼ CHUNG
  // =====================================================================
  const camYaw = () => (G.cam && Number.isFinite(G.cam.yaw) ? G.cam.yaw : PI);
  // 2026-12-12: ba lớp nền theo toạ độ thế giới (g đã đặt phép đổi thế giới → màn hình; bb = khung thế giới đang thấy; s = điểm ảnh CSS mỗi mét):
  // nền vùng đất → lớp dưới (nước, cây, lối trong dải cũ) → ảnh dải đất cũ → ảnh chùa → đường vùng đất mở, bãi phẳng
  const MIP = new WeakMap();
  const thuNho = (cv, f) => { const c2 = document.createElement('canvas'); c2.width = Math.max(1, Math.round(cv.width / f)); c2.height = Math.max(1, Math.round(cv.height / f)); const g2 = c2.getContext('2d'); if (!g2) return null; g2.imageSmoothingEnabled = true; g2.imageSmoothingQuality = 'high'; g2.drawImage(cv, 0, 0, c2.width, c2.height); return c2; };
  function mip(cv, ppm, s) { // ảnh lớn đang thu nhỏ nhiều: dùng bản thu sẵn 1/4, 1/16 (nhẹ và mịn hơn thu mỗi khung)
    if (s * 3 >= ppm || cv.width < 600) return [cv, ppm];
    let m = MIP.get(cv); if (!m) MIP.set(cv, (m = {}));
    if (!m[4]) m[4] = thuNho(cv, 4);
    if (!m[4]) return [cv, ppm];
    if (s * 12 < ppm && cv.width >= 2400) { if (!m[16]) m[16] = thuNho(m[4], 4); if (m[16]) return [m[16], ppm / 16]; }
    return [m[4], ppm / 4];
  }
  function veAnh(g, bb, s) {
    const anh = (cv0, KH, ppm0, coMip) => {
      const x0 = Math.max(KH.x0, bb.x0), x1 = Math.min(KH.x1, bb.x1), z0 = Math.max(KH.z0, bb.z0), z1 = Math.min(KH.z1, bb.z1);
      if (!(x1 > x0 && z1 > z0)) return;
      const [cv, ppm] = coMip ? mip(cv0, ppm0, s) : [cv0, ppm0];
      g.imageSmoothingQuality = s < ppm ? 'high' : 'medium';
      g.drawImage(cv, (x0 - KH.x0) * ppm, (z0 - KH.z0) * ppm, (x1 - x0) * ppm, (z1 - z0) * ppm, x0, z0, x1 - x0, z1 - z0);
    };
    g.imageSmoothingEnabled = true;
    const che = [RECT]; if (band.canvas && BAND_R) che.push(BAND_R);
    if (VD) { anh(VD.canvas, VD.R, 1 / VD.m, VD.xong); try { VD.ve(g, s, bb, 'duoi', che); } catch (e) { /* bỏ qua lớp vẽ */ } }
    if (band.canvas && BAND_R) anh(band.canvas, BAND_R, band.ppm, true);
    if (nen.canvas) anh(nen.canvas, RECT, nen.ppm, nen.kind === 'anh');
    if (VD) { try { VD.ve(g, s, bb, 'tren', che); } catch (e) { /* bỏ qua lớp vẽ */ } }
  }
  function muiTen(g, x, y, goc, s, mau) { // goc = góc xoay canvas; 0 = mũi chỉ lên
    g.save(); g.translate(x, y); g.rotate(goc);
    g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.74, s * 0.8); g.lineTo(0, s * 0.36); g.lineTo(-s * 0.74, s * 0.8); g.closePath();
    g.lineJoin = 'round'; g.lineWidth = Math.max(1.6, s * 0.26); g.strokeStyle = 'rgba(28,14,6,.95)'; g.stroke();
    g.fillStyle = mau; g.fill();
    g.restore();
  }
  function quat(g, x, y, phi, len) { // hình quạt mờ theo hướng máy quay (phi: góc trên màn hình)
    const gr = g.createRadialGradient(x, y, 0, x, y, len);
    gr.addColorStop(0, 'rgba(255,240,200,.42)'); gr.addColorStop(1, 'rgba(255,240,200,0)');
    g.beginPath(); g.moveTo(x, y); g.arc(x, y, len, phi - 0.56, phi + 0.56); g.closePath(); g.fillStyle = gr; g.fill();
  }
  function co(g, x, y, s) { // cờ đánh dấu nơi đang tự đi tới
    g.save(); g.translate(x, y);
    g.lineCap = 'round'; g.lineWidth = Math.max(1.4, s * 0.16); g.strokeStyle = 'rgba(28,14,6,.95)';
    g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -s * 1.5); g.stroke();
    g.beginPath(); g.moveTo(0, -s * 1.5); g.lineTo(s * 0.95, -s * 1.18); g.lineTo(0, -s * 0.86); g.closePath();
    g.fillStyle = '#d9473a'; g.fill(); g.lineWidth = Math.max(1, s * 0.1); g.stroke();
    g.beginPath(); g.ellipse(0, 0, s * 0.36, s * 0.18, 0, 0, TAU); g.fillStyle = 'rgba(28,14,6,.55)'; g.fill();
    g.restore();
  }
  function nguoiKhac(fn) { // người cùng đi chùa đang hiện trong cảnh (bỏ người đã rời, tin cũ, người bị bạn ẩn)
    const C = G.chung;
    if (!C || !C.on) return;
    const L = C.list; if (!L || !L.length) return;
    for (let i = L.length - 1; i >= 0; i--) {
      const p = L[i]; if (!p) continue;
      try { if (!C.isLive(p) || (C.isHidden && C.isHidden(p.id)) || p.slot < 0 || !(p.vis > 0.05)) continue; } catch (e) { continue; }
      if (Number.isFinite(p.x) && Number.isFinite(p.z)) fn(p);
    }
  }
  let dich = null; // { x, z, ten } nơi nhân vật đang tự đi tới (do bản đồ đặt)
  function diToi(m, pan) {
    if (!G.started || G.activity.current) return;
    if (pan && !pan.closed) pan.close();
    G.ui.toast('Đang đi tới ' + m.noi + '…', 1800);
    const d = (dich = { x: m.x, z: m.z, ten: m.ten });
    Promise.resolve(P.walkTo(m.x, m.z)).then((ok) => { if (dich === d) dich = null; if (ok) G.audio?.play?.('ui'); }, () => { if (dich === d) dich = null; });
  }
  function diNhanh(m, pan) { // 2026-12-11: tới ngay (27-di-nhanh.js): màn hình tối dần, dời tới nơi chọn, sáng lại
    if (!G.started || G.activity.current || !G.diNhanh || G.diNhanh.dang) return;
    if (pan && !pan.closed) pan.close();
    dich = null;
    G.diNhanh.toi(m);
  }
  const kcChu = (kc) => (kc < 20 ? Math.round(kc) + ' m' : kc < 1000 ? Math.round(kc / 5) * 5 + ' m' : String(Math.round(kc / 100) / 10).replace('.', ',') + ' km'); // 2026-12-11: từ 1 km ghi km (4,5 km)
  const XA_NHANH = 300; // m: xa hơn ngần này thì "Đi nhanh" là nút chính của thẻ nơi đã chọn

  // =====================================================================
  //  BẢN ĐỒ NHỎ (#banDoNho)
  // =====================================================================
  G.ui.addStyle(`
#banDoNho{position:absolute;top:calc(60px + var(--st));right:calc(10px + var(--sr));width:var(--bdn,148px);height:var(--bdn,148px);padding:0;margin:0;
  border:1px solid var(--line);border-radius:16px;background:#3c5230;box-shadow:var(--shadow);overflow:hidden;cursor:pointer;touch-action:manipulation;
  font:inherit;color:inherit;transition:opacity .25s,transform .12s;-webkit-tap-highlight-color:transparent}
#banDoNho canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
#banDoNho .bdn-ten{position:absolute;left:0;right:0;bottom:0;padding:9px 6px 4px;background:linear-gradient(180deg,rgba(42,24,14,0),rgba(42,24,14,.88) 55%);
  color:var(--gold2);font:600 11px/1.25 var(--font);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
#banDoNho:active{transform:scale(.97)}
#banDoNho:focus-visible{outline:2px solid var(--gold2);outline-offset:2px}
#banDoNho.tat{display:none}
@media (min-width:1100px){#banDoNho{--bdn:164px}}
@media (max-height:440px){#banDoNho{--bdn:96px}}
@media (max-width:560px){#banDoNho{--bdn:96px;right:auto;left:calc(10px + var(--sl));top:calc(66px + var(--st))}}
@media (max-width:560px) and (max-height:440px){#banDoNho{--bdn:88px}}
body.in-activity #banDoNho{opacity:0!important;pointer-events:none!important}
.panel.ban-do{max-width:min(96vw,1080px);height:min(94vh,940px);height:min(94dvh,940px);max-height:none}
@media (min-width:760px) and (min-height:560px){.panel.ban-do{height:min(92vh,920px)}}
.panel.ban-do .panel-b{flex:1 1 auto;min-height:0;padding:0 12px 10px;overflow:hidden;display:flex}
.bd-than{flex:1 1 auto;display:flex;flex-direction:column;gap:8px;min-height:0;width:100%}
.bd-dau{display:flex;align-items:center;justify-content:space-between;gap:6px 10px;flex-wrap:wrap}
.bd-o{font-size:14px;line-height:1.35;min-width:0}
.bd-o b{color:var(--gold2)}
.bd-khung{position:relative;flex:1 1 auto;min-height:200px;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:#2f3f26;touch-action:none;cursor:grab;outline:none}
.bd-khung:focus-visible{box-shadow:0 0 0 2px var(--gold2)}
.bd-khung.keo{cursor:grabbing}
.bd-khung.tro{cursor:pointer}
.bd-khung canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.bd-nut{position:absolute;right:8px;bottom:8px;display:flex;flex-direction:column;gap:6px}
.bd-nut .ibtn{position:relative}
.bd-the{position:absolute;left:8px;right:60px;bottom:8px;max-width:420px;padding:10px 12px;border:1px solid var(--line);border-radius:14px;background:var(--panel);
  box-shadow:var(--shadow);display:flex;flex-direction:column;gap:8px;cursor:auto}
.bd-the[hidden]{display:none}
.bd-the-h{display:flex;gap:10px;align-items:flex-start}
.bd-the-i{width:34px;height:34px;flex:none;border-radius:50%;display:grid;place-items:center;border:1px solid var(--line);background:rgba(255,255,255,.06)}
.bd-the-i svg{width:20px;height:20px;fill:none;stroke:var(--gold2);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}
.bd-the-t{font-weight:700;color:var(--gold2);line-height:1.3}
.bd-the-x{margin-left:auto;flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:rgba(255,255,255,.06);font-size:20px;line-height:1}
.bd-the .btn{min-height:44px}
.bd-the-b{display:flex;gap:8px;flex-wrap:wrap}
.bd-the-b .btn{flex:1 1 auto;white-space:nowrap}
.bd-ds-h{display:flex;gap:8px;align-items:stretch}
.bd-ds-h>.btn:first-child{flex:1 1 auto;min-width:0}
.bd-ds-h>.bd-ds-n{flex:none;min-height:44px;white-space:nowrap;padding-left:12px;padding-right:12px}
.bd-ds{flex:1 1 auto;min-height:0;overflow:auto;touch-action:pan-y;display:flex;flex-direction:column;gap:8px;padding:2px}
.bd-ds[hidden],.bd-khung[hidden]{display:none}
.bd-chan{display:flex;align-items:center;justify-content:space-between;gap:6px 10px;flex-wrap:wrap}
.bd-chan .note{margin:0;flex:1 1 220px}
/* điện thoại xoay ngang (bảng phủ hết màn, cao ≈ 280–310px): khung bản đồ được thấp hơn, bốn nút xếp 2×2, thẻ nơi chọn thành một hàng
   (trước đây hàng "Tốc độ đi" bị cắt ở 640×360 và thẻ nơi chọn che ≈ 70% bản đồ) */
@media (max-height:500px){.bd-khung{min-height:110px}.bd-chan .note{display:none}.bd-nut{display:grid;grid-template-columns:44px 44px;gap:6px}
  .bd-the{right:112px;flex-direction:row;align-items:center;gap:10px;padding:8px 10px}.bd-the-h{flex:1;min-width:0}.bd-the .btn{flex:none;white-space:nowrap}.bd-the-b{flex:none;flex-wrap:nowrap}
  .bd-the{max-width:none}.bd-the-mo{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}} /* 2026-12-11: hai nút (Đi tới đây + Đi nhanh) chiếm chỗ: thẻ rộng tới cột nút phóng to, mô tả gói một dòng, không tràn lên khỏi thẻ */
`);
  const hud = $('hud');
  const nho = { el: null, cv: null, g: null, ten: null, tenCu: '' };
  if (hud) {
    const el = document.createElement('button');
    el.type = 'button'; el.id = 'banDoNho';
    el.setAttribute('aria-label', 'Bản đồ nhỏ. Bấm để mở bản đồ chùa');
    el.title = 'Bản đồ chùa' + (G.isTouch ? '' : ' (phím B). Lăn chuột ở đây để xem gần hay xa');
    const cv = document.createElement('canvas'); cv.width = cv.height = 2;
    const ten = U.el('span', 'bdn-ten', '');
    el.append(cv, ten);
    const toasts = $('toasts');
    if (toasts && toasts.parentNode === hud) hud.insertBefore(el, toasts); else hud.appendChild(el); // trước #toasts: câu báo nằm đè lên bản đồ nhỏ
    Object.assign(nho, { el, cv, g: cv.getContext('2d'), ten });
    el.classList.toggle('tat', !miniBat());
    el.addEventListener('click', () => {
      if (!G.started || G.activity.current || G.ui.panelOpen || tutOpen()) return;
      G.audio?.play?.('ui'); moBanDo();
    });
    el.addEventListener('keydown', (e) => { if (e.code === 'Enter' || e.code === 'Space' || e.code === 'NumpadEnter') e.stopPropagation(); }); // để nút tự bấm, không kích hoạt điểm hoạt động gần đó
    let lanLan = 0;
    el.addEventListener('wheel', (e) => {
      e.preventDefault();
      const t = performance.now(); if (t - lanLan < 180 || !e.deltaY) return; lanLan = t;
      const i = tamI(), j = clamp(i + (e.deltaY > 0 ? 1 : -1), 0, TAM.length - 1);
      if (j !== i) cfgGhi('tam', j);
    }, { passive: false });
  }
  function datCho() { // ngay dưới hàng nút (màn rộng) hoặc dưới khung tên chùa (điện thoại dọc: hàng nút thành cột bên phải)
    const el = nho.el; if (!el) return;
    const cot = window.matchMedia && window.matchMedia('(max-width:560px)').matches;
    const ref = document.querySelector(cot ? '#topbar .brand' : '#topbar .tools');
    if (!ref) return;
    const r = ref.getBoundingClientRect(); if (!(r.height > 0)) return; // HUD còn ẩn
    const top = Math.round(r.bottom + 8) + 'px';
    if (el.style.top !== top) el.style.top = top;
  }
  function veNho() {
    const el = nho.el, cv = nho.cv, g = nho.g; if (!el || !g) return;
    const css = el.clientWidth; if (css < 10) return;
    const S = Math.round(css * dpr());
    if (cv.width !== S) { cv.width = S; cv.height = S; }
    const tam = TAM[tamI()], k = S / tam, px = P.pos.x, pz = P.pos.z, a = camYaw(), d = S / css;
    const th = xoayBat() ? a - PI : 0, c = Math.cos(th), s = Math.sin(th);
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#3c5230'; g.fillRect(0, 0, S, S);
    { // chỉ vẽ phần quanh nhân vật; 2026-12-12: đủ ba lớp nền (veAnh), nên ra vùng đất mở vẫn thấy đất, nước, đường, cây
      const half = tam * 0.75;
      g.save(); g.translate(S / 2, S / 2); g.rotate(th); g.scale(k, k); g.translate(-px, -pz);
      veAnh(g, { x0: px - half, x1: px + half, z0: pz - half, z1: pz + half }, k / d);
      g.restore();
    }
    const toS = (x, z) => { const dx = (x - px) * k, dz = (z - pz) * k; return [S / 2 + dx * c - dz * s, S / 2 + dx * s + dz * c]; };
    // nơi có hoạt động: chấm vàng
    for (const p of G.poi.list) {
      if (!poiHien(p)) continue;
      const [x, y] = toS(p.x, p.z); if (x < -4 * d || y < -4 * d || x > S + 4 * d || y > S + 4 * d) continue;
      g.beginPath(); g.arc(x, y, 3.3 * d, 0, TAU); g.fillStyle = '#f7d793'; g.fill(); g.lineWidth = 1.3 * d; g.strokeStyle = 'rgba(42,24,14,.9)'; g.stroke();
    }
    // người cùng đi chùa: chấm ngọc (ra ngoài khung thì nằm sát mép, rỗng ruột)
    nguoiKhac((q) => {
      let [x, y] = toS(q.x, q.z); const m = 6 * d, ngoai = x < m || y < m || x > S - m || y > S - m;
      x = clamp(x, m, S - m); y = clamp(y, m, S - m);
      g.beginPath(); g.arc(x, y, (ngoai ? 3 : 3.8) * d, 0, TAU);
      g.lineWidth = 1.5 * d; g.strokeStyle = 'rgba(20,40,28,.95)';
      if (ngoai) { g.stroke(); g.lineWidth = 1.2 * d; g.strokeStyle = '#9fe0b8'; g.stroke(); } else { g.fillStyle = '#79b893'; g.fill(); g.stroke(); }
    });
    // đích đang đi tới
    if (dich) {
      let [x, y] = toS(dich.x, dich.z); const m = 8 * d;
      x = clamp(x, m, S - m); y = clamp(y, m * 2, S - m * 0.5);
      co(g, x, y, 7 * d);
    }
    // xoay theo hướng nhìn: tam giác nhỏ ở mép chỉ về phía chính điện (−z)
    if (th) {
      const ang = Math.atan2(-c, s), rr2 = S / 2 - 6 * d, x = S / 2 + Math.cos(ang) * rr2, y = S / 2 + Math.sin(ang) * rr2;
      g.save(); g.translate(x, y); g.rotate(ang + PI / 2);
      g.beginPath(); g.moveTo(0, -5 * d); g.lineTo(4.2 * d, 3 * d); g.lineTo(-4.2 * d, 3 * d); g.closePath();
      g.fillStyle = '#f7d793'; g.fill(); g.lineWidth = 1.2 * d; g.strokeStyle = 'rgba(42,24,14,.9)'; g.stroke(); g.restore();
    }
    // máy quay đang nhìn về đâu + chính mình
    const phi = Math.atan2(Math.cos(a), Math.sin(a)) + th;
    quat(g, S / 2, S / 2, phi, S * 0.3);
    muiTen(g, S / 2, S / 2, (PI - P.yaw) + th, 8.5 * d, '#ffd77a');
    // tên khu
    const t = khuVuc(px, pz);
    if (t !== nho.tenCu) { nho.tenCu = t; nho.ten.textContent = t; nho.el.setAttribute('aria-label', 'Bản đồ nhỏ. Bạn đang ở ' + t + '. Bấm để mở bản đồ chùa'); }
  }
  let tNho = 0, tCho = 0;
  G.onUpdate((dt) => {
    if (!G.started || !nho.el) return;
    tCho -= dt; if (tCho <= 0) { tCho = 1; datCho(); }
    if (!miniBat() || G.activity.current || bang || document.hidden) return;
    tNho -= dt; if (tNho > 0) return;
    tNho = G.quality.low ? 1 / 12 : 1 / 30;
    veNho();
  }, 95);
  G.events.on('enter', () => { requestAnimationFrame(datCho); tNho = 0; });
  G.events.on('resize', () => { requestAnimationFrame(datCho); tNho = 0; });

  // =====================================================================
  //  BẢNG LỚN "Bản đồ chùa"
  // =====================================================================
  const SVG = (inner) => `<svg viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;
  const IC = {
    cong: SVG('<path d="M12 5v14M5 12h14"/>'),
    tru: SVG('<path d="M5 12h14"/>'),
    toi: SVG('<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="7.5"/><path d="M12 1.8v3M12 19.2v3M1.8 12h3M19.2 12h3"/>'),
    het: SVG('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
    vung: SVG('<path d="M2 19l6.5-10 4 6 2.5-3.5L22 19z"/><circle cx="17" cy="6" r="1.8"/>'), // 2026-12-12: xem cả vùng đất
  };
  let bang = null;
  function moBanDo(tab) {
    if (bang && bang.pan && !bang.pan.closed) return bang;
    if (!G.started) return null;
    const than = U.el('div', 'bd-than');
    // đầu bảng: đang ở đâu + hai thẻ
    const dau = U.el('div', 'bd-dau');
    const o = U.el('div', 'bd-o'); const oB = U.el('b', null, khuVuc(P.pos.x, P.pos.z));
    o.append(U.el('span', 'muted', 'Bạn đang ở '), oB);
    const tabs = U.el('div', 'chips');
    const chip = (t) => { const b = U.el('button', 'chip', t); b.type = 'button'; return b; };
    const tMap = chip('Bản đồ'), tDs = chip('Danh sách');
    tabs.append(tMap, tDs); dau.append(o, tabs);
    // khung bản đồ
    const khung = U.el('div', 'bd-khung'); khung.tabIndex = 0;
    khung.setAttribute('role', 'application');
    khung.setAttribute('aria-label', 'Bản đồ chùa. Kéo để xem chỗ khác, lăn chuột hoặc chụm hai ngón để phóng to, thu nhỏ; chạm một nơi để chọn. Phím mũi tên để dời, phím cộng trừ để phóng to thu nhỏ');
    const cv = document.createElement('canvas'); cv.width = cv.height = 2; cv.setAttribute('aria-hidden', 'true');
    const g = cv.getContext('2d');
    const nut = U.el('div', 'bd-nut');
    const mkNut = (svg, nhan, fn) => {
      const b = U.el('button', 'ibtn'); b.type = 'button'; b.innerHTML = svg; b.setAttribute('aria-label', nhan); b.title = nhan;
      b.addEventListener('pointerdown', (e) => e.stopPropagation());
      b.addEventListener('click', (e) => { e.stopPropagation(); G.audio?.play?.('ui'); fn(); });
      nut.appendChild(b); return b;
    };
    const the = U.el('div', 'bd-the'); the.hidden = true;
    the.addEventListener('pointerdown', (e) => e.stopPropagation());
    khung.append(cv, nut, the);
    // danh sách (thẻ thứ hai)
    const ds = U.el('div', 'bd-ds'); ds.hidden = true;
    // chân bảng: tốc độ đi + chỉ dẫn
    const chan = U.el('div', 'bd-chan');
    const sp = U.el('div', 'row'); sp.style.cssText = 'gap:8px;flex-wrap:wrap;align-items:center';
    const chips = U.el('div', 'chips');
    for (const [k2, name] of [['cham', 'Chậm'], ['vua', 'Vừa'], ['nhanh', 'Nhanh'], ['ratnhanh', 'Rất nhanh']]) {
      const c2 = U.el('button', 'chip' + ((G.save.data.walkSpeed || 'vua') === k2 ? ' on' : ''), name); c2.type = 'button';
      c2.onclick = () => { G.save.data.walkSpeed = k2; G.save.persist(); G.audio?.play?.('ui'); chips.querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x === c2)); };
      chips.appendChild(c2);
    }
    sp.append(U.el('div', 'small muted', 'Tốc độ đi'), chips);
    const note = U.el('div', 'note', G.diNhanh // 2026-12-11: thêm "Đi nhanh" (27-di-nhanh.js); 2026-12-12: bản đồ có cả vùng đất quanh chùa
      ? (G.isTouch
        ? 'Kéo để xem chỗ khác, chụm hai ngón để phóng to hay thu nhỏ (thu nhỏ hẳn thấy cả vùng đất quanh chùa). Chạm một nơi rồi bấm "Đi tới đây" để tự đi bộ (kéo cần điều khiển để dừng), hay "Đi nhanh" để tới ngay.'
        : 'Kéo chuột để xem chỗ khác, lăn chuột để phóng to hay thu nhỏ (thu nhỏ hẳn thấy cả vùng đất quanh chùa). Bấm một nơi rồi bấm "Đi tới đây" để tự đi bộ (nhấn W A S D để dừng), hay "Đi nhanh" để tới ngay.')
      : G.isTouch
        ? 'Kéo để xem chỗ khác, chụm hai ngón để phóng to. Chạm một nơi rồi bấm "Đi tới đây"; kéo cần điều khiển để dừng.'
        : 'Kéo chuột để xem chỗ khác, lăn chuột để phóng to. Bấm một nơi rồi bấm "Đi tới đây"; nhấn W A S D để dừng.');
    chan.append(sp, note);
    than.append(dau, khung, ds, chan);

    const st = { pan: null, view: { s: 1, cx: 0, cz: 0, w: 0, h: 0 }, diem: dsDiem(), hien: [], chon: null, tro: null, t: 0, tDiem: 0, tTen: 0, ro: null, tab: 'map' }; // hien: huy hiệu đã vẽ ở khung trước (chỉ chọn được những huy hiệu này)
    const pan = G.ui.panel({
      title: 'Bản đồ chùa', body: than, className: 'ban-do',
      onClose: () => { if (st.ro) { try { st.ro.disconnect(); } catch (e) { /* bỏ qua */ } } if (bang === st) bang = null; tNho = 0; },
    });
    st.pan = pan; bang = st;
    pan.el.tabIndex = -1; pan.el.focus({ preventScroll: true });

    // ---- phép đổi toạ độ ----
    const V = st.view;
    const sFit = () => Math.min(V.w / RW, V.h / RH) * 0.97;    // toàn chùa
    const sFitW = () => Math.min(V.w / WRW, V.h / WRH) * 0.97; // 2026-12-12: cả vùng đất (thu nhỏ được tới đây)
    const S_MAX = 16;
    const doKhung = () => { V.w = khung.clientWidth; V.h = khung.clientHeight; };
    const gioi = () => {
      if (V.w < 10 || V.h < 10) return;
      V.s = clamp(V.s, sFitW() * 0.9, S_MAX);
      const hw = V.w / 2 / V.s, hh = V.h / 2 / V.s;
      V.cx = WRW <= 2 * hw ? WR.x0 + WRW / 2 : clamp(V.cx, WR.x0 + hw, WR.x1 - hw);
      V.cz = WRH <= 2 * hh ? WR.z0 + WRH / 2 : clamp(V.cz, WR.z0 + hh, WR.z1 - hh);
    };
    const toS = (x, z) => [(x - V.cx) * V.s + V.w / 2, (z - V.cz) * V.s + V.h / 2];
    const toW = (sx, sy) => [(sx - V.w / 2) / V.s + V.cx, (sy - V.h / 2) / V.s + V.cz];
    const zoomAt = (sx, sy, f) => {
      const [wx, wz] = toW(sx, sy);
      V.s = clamp(V.s * f, sFitW() * 0.9, S_MAX);
      V.cx = wx - (sx - V.w / 2) / V.s; V.cz = wz - (sy - V.h / 2) / V.s;
      gioi(); st.t = 0;
    };
    const veChoToi = (s) => { V.cx = P.pos.x; V.cz = P.pos.z; if (s) V.s = s; gioi(); st.t = 0; };
    const veToan = () => { V.s = sFit(); V.cx = RECT.x0 + RW / 2; V.cz = RECT.z0 + RH / 2; gioi(); st.t = 0; };
    mkNut(IC.cong, 'Phóng to', () => zoomAt(V.w / 2, V.h / 2, 1.4));
    mkNut(IC.tru, 'Thu nhỏ', () => zoomAt(V.w / 2, V.h / 2, 1 / 1.4));
    mkNut(IC.toi, 'Về chỗ tôi đang đứng', () => veChoToi(Math.max(V.s, Math.min(V.w, V.h) / 90)));
    mkNut(IC.het, 'Xem toàn chùa', veToan);
    if (VD) mkNut(IC.vung, 'Xem cả vùng đất', () => { V.s = sFitW(); V.cx = WR.x0 + WRW / 2; V.cz = WR.z0 + WRH / 2; gioi(); st.t = 0; }); // 2026-12-12
    const batDau = () => { doKhung(); if (V.w < 10) return false; veChoToi(clamp(Math.min(V.w, V.h) / 110, sFit(), S_MAX)); return true; };
    if (!batDau()) requestAnimationFrame(() => { if (!batDau()) requestAnimationFrame(batDau); });
    if (window.ResizeObserver) { st.ro = new ResizeObserver(() => { doKhung(); gioi(); st.t = 0; }); st.ro.observe(khung); }

    // ---- thẻ thông tin nơi đã chọn ----
    const choTa = () => khuVuc(P.pos.x, P.pos.z);
    function hienThe(m) {
      st.chon = m; st.t = 0;
      the.textContent = '';
      if (!m) { the.hidden = true; return; }
      const h = U.el('div', 'bd-the-h');
      const ic = U.el('div', 'bd-the-i'); ic.innerHTML = (G.icons && (G.icons[m.icon] || G.icons.dot)) || '';
      const tx = U.el('div'); tx.style.minWidth = '0';
      tx.appendChild(U.el('div', 'bd-the-t', m.ten));
      if (m.mo) tx.appendChild(U.el('div', 'small muted bd-the-mo', m.mo));
      if (m.hd && m.hd !== m.ten) tx.appendChild(U.el('div', 'small', 'Có hoạt động: ' + m.hd));
      const kc = Math.hypot(m.x - P.pos.x, m.z - P.pos.z);
      tx.appendChild(U.el('div', 'small muted', kc < 3 ? 'Bạn đang đứng ở đây.' : 'Cách bạn khoảng ' + kcChu(kc) + '.'));
      const x = U.el('button', 'bd-the-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Bỏ chọn');
      x.onclick = () => { hienThe(null); khung.focus({ preventScroll: true }); };
      h.append(ic, tx, x);
      const xa = !!G.diNhanh && kc > XA_NHANH;
      const di = U.el('button', 'btn' + (xa ? '' : ' primary'), 'Đi tới đây'); di.type = 'button';
      di.disabled = !!G.activity.current || kc < 1.5;
      di.onclick = () => diToi(m, pan);
      const hang = U.el('div', 'bd-the-b'); hang.appendChild(di);
      if (G.diNhanh) { // 2026-12-11: tới ngay (27-di-nhanh.js)
        const nh = U.el('button', 'btn' + (xa ? ' primary' : ''), 'Đi nhanh'); nh.type = 'button';
        nh.title = 'Tới ngay ' + m.ten + ': màn hình tối một lát rồi sáng lại ở nơi đó';
        nh.disabled = di.disabled;
        nh.onclick = () => diNhanh(m, pan);
        hang.appendChild(nh);
      }
      the.append(h, hang); the.hidden = false;
    }
    function chonTai(sx, sy) {
      let best = null, bd = (G.isTouch ? 24 : 17) ** 2;
      for (const m of st.hien) { const [x, y] = toS(m.x, m.z); const d2 = (x - sx) * (x - sx) + (y - sy) * (y - sy); if (d2 < bd) { bd = d2; best = m; } } // 2026-12-12: chỉ huy hiệu đang thấy (thu nhỏ thì nhiều huy hiệu ẩn)
      if (best) { G.audio?.play?.('ui'); hienThe(best); return; }
      const [wx, wz] = toW(sx, sy);
      if (!trongVung(wx, wz)) { hienThe(null); return; } // 2026-12-12: cả vùng đất
      const q = { x: wx, z: wz };
      try { G.collide.resolve(q, P.radius || 0.35); } catch (e) { /* giữ điểm bấm */ } // về chỗ đứng được gần nhất (ra khỏi tường, ao, toà; trong tường bao)
      hienThe({ ten: 'Điểm đã chọn', mo: khuVuc(q.x, q.z), icon: 'walk', x: q.x, z: q.z, noi: 'điểm đã chọn', hd: '', diem: true });
    }
    const diemDuoi = (sx, sy) => {
      let best = null, bd = 15 * 15;
      for (const m of st.hien) { const [x, y] = toS(m.x, m.z); const d2 = (x - sx) * (x - sx) + (y - sy) * (y - sy); if (d2 < bd) { bd = d2; best = m; } }
      return best;
    };

    // ---- kéo, chụm, lăn chuột ----
    const ptr = new Map(); let keo = null, chum = null;
    const xy = (e) => { const r = khung.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    khung.addEventListener('contextmenu', (e) => e.preventDefault());
    khung.addEventListener('pointerdown', (e) => {
      if (e.button > 0) return;
      try { khung.setPointerCapture(e.pointerId); } catch (er) { /* bỏ qua */ }
      const [x, y] = xy(e); ptr.set(e.pointerId, { x, y });
      if (ptr.size === 1) keo = { x0: x, y0: y, x, y, t0: performance.now(), moved: false };
      else if (ptr.size === 2) { if (keo) keo.moved = true; const [a, b] = [...ptr.values()]; chum = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 }; }
      khung.classList.add('keo');
    });
    khung.addEventListener('pointermove', (e) => {
      const [x, y] = xy(e);
      if (!ptr.has(e.pointerId)) { // chuột lướt qua: báo nơi có thể bấm
        if (e.pointerType === 'mouse') { const m = diemDuoi(x, y); if (m !== st.tro) { st.tro = m; st.t = 0; khung.classList.toggle('tro', !!m); } }
        return;
      }
      const p = ptr.get(e.pointerId); p.x = x; p.y = y;
      if (ptr.size === 1 && keo) {
        const dx = x - keo.x, dy = y - keo.y; keo.x = x; keo.y = y;
        if (!keo.moved && Math.hypot(x - keo.x0, y - keo.y0) > 7) keo.moved = true;
        if (keo.moved) { V.cx -= dx / V.s; V.cz -= dy / V.s; gioi(); st.t = 0; }
      } else if (ptr.size === 2 && chum) {
        const [a, b] = [...ptr.values()];
        const d2 = Math.hypot(a.x - b.x, a.y - b.y) || 1, mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        V.cx -= (mx - chum.mx) / V.s; V.cz -= (my - chum.my) / V.s;
        zoomAt(mx, my, d2 / chum.d);
        chum = { d: d2, mx, my };
      }
    });
    const tha = (e) => {
      if (!ptr.has(e.pointerId)) return;
      ptr.delete(e.pointerId);
      if (ptr.size < 2) chum = null;
      if (ptr.size === 1) { const [p] = [...ptr.values()]; keo = { x0: p.x, y0: p.y, x: p.x, y: p.y, t0: 0, moved: true }; }
      if (ptr.size === 0) {
        khung.classList.remove('keo');
        if (e.type === 'pointerup' && keo && !keo.moved && performance.now() - keo.t0 < 650) { const [x, y] = xy(e); chonTai(x, y); }
        keo = null;
      }
    };
    khung.addEventListener('pointerup', tha);
    khung.addEventListener('pointercancel', tha);
    khung.addEventListener('lostpointercapture', tha);
    khung.addEventListener('pointerleave', () => { if (st.tro) { st.tro = null; st.t = 0; khung.classList.remove('tro'); } });
    khung.addEventListener('wheel', (e) => {
      e.preventDefault();
      const [x, y] = xy(e);
      const dy = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaMode === 2 ? e.deltaY * 400 : e.deltaY;
      zoomAt(x, y, Math.exp(clamp(-dy * 0.0022, -0.5, 0.5)));
    }, { passive: false });
    khung.addEventListener('keydown', (e) => { // mũi tên dời bản đồ (không để nhân vật đi), + − thu phóng
      const b = 60 / V.s;
      let ok = true;
      if (e.code === 'ArrowLeft') V.cx -= b; else if (e.code === 'ArrowRight') V.cx += b;
      else if (e.code === 'ArrowUp') V.cz -= b; else if (e.code === 'ArrowDown') V.cz += b;
      else if (e.key === '+' || e.key === '=' || e.code === 'NumpadAdd') { zoomAt(V.w / 2, V.h / 2, 1.3); }
      else if (e.key === '-' || e.key === '_' || e.code === 'NumpadSubtract') { zoomAt(V.w / 2, V.h / 2, 1 / 1.3); }
      else ok = false;
      if (ok) { e.preventDefault(); e.stopPropagation(); gioi(); st.t = 0; }
    });

    // ---- danh sách (như bảng cũ, thêm khoảng cách) ----
    function veDs() {
      ds.textContent = '';
      const L = st.diem.slice().sort((a, b) => Math.hypot(a.x - P.pos.x, a.z - P.pos.z) - Math.hypot(b.x - P.pos.x, b.z - P.pos.z));
      for (const m of L) {
        const b = U.el('button', 'btn'); b.type = 'button'; b.style.justifyContent = 'flex-start'; b.style.textAlign = 'left';
        const ic = U.el('span'); ic.innerHTML = (G.icons && (G.icons[m.icon] || G.icons.dot)) || ''; ic.style.cssText = 'width:26px;height:26px;display:grid;place-items:center;flex:none';
        if (ic.firstChild) ic.firstChild.style.cssText = 'width:22px;height:22px;fill:none;stroke:#f7d793;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round';
        const tx = U.el('span'); tx.style.minWidth = '0';
        const t1 = U.el('div', null, m.ten); t1.style.fontWeight = '700';
        const kc = Math.hypot(m.x - P.pos.x, m.z - P.pos.z);
        const t2 = U.el('div', 'small muted', (m.mo ? m.mo + ' · ' : '') + (kc < 3 ? 'ngay đây' : 'cách ' + kcChu(kc)));
        t2.style.fontWeight = '400'; tx.append(t1, t2); b.append(ic, tx);
        b.onclick = () => diToi(m, pan);
        if (G.diNhanh) { // 2026-12-11: mỗi dòng thêm nút "Đi nhanh" bên phải (27-di-nhanh.js); bấm cả dòng vẫn là tự đi bộ như cũ
          const hang = U.el('div', 'bd-ds-h');
          const nh = U.el('button', 'btn bd-ds-n' + (kc > XA_NHANH ? ' primary' : ''), 'Đi nhanh'); nh.type = 'button';
          nh.title = 'Tới ngay ' + m.ten; nh.setAttribute('aria-label', 'Đi nhanh tới ' + m.ten);
          nh.disabled = !!G.activity.current || kc < 1.5;
          nh.onclick = () => diNhanh(m, pan);
          hang.append(b, nh); ds.appendChild(hang);
        } else ds.appendChild(b);
      }
      if (!L.length) ds.appendChild(U.el('div', 'small muted', 'Chưa có nơi nào để chọn.'));
    }
    function chonTab(t) {
      st.tab = t;
      tMap.classList.toggle('on', t === 'map'); tDs.classList.toggle('on', t === 'ds');
      tMap.setAttribute('aria-pressed', String(t === 'map')); tDs.setAttribute('aria-pressed', String(t === 'ds'));
      khung.hidden = t !== 'map'; ds.hidden = t !== 'ds';
      if (t === 'ds') { veDs(); ds.scrollTop = 0; } else { requestAnimationFrame(() => { doKhung(); gioi(); st.t = 0; }); }
    }
    tMap.onclick = () => { G.audio?.play?.('ui'); chonTab('map'); };
    tDs.onclick = () => { G.audio?.play?.('ui'); chonTab('ds'); };
    chonTab(tab === 'ds' ? 'ds' : 'map');

    // ---- vẽ ----
    const nhanO = [];
    function chu(text, x, y, font, mau, vien, bat) { // chữ có viền tối; bat = luôn vẽ (không né chữ khác)
      g.font = font;
      const w = g.measureText(text).width, h = parseFloat(font.match(/(\d+(?:\.\d+)?)px/)[1]) || 12;
      const r = [x - w / 2 - 3, y - h / 2 - 2, x + w / 2 + 3, y + h / 2 + 2];
      if (r[2] < 0 || r[0] > V.w || r[3] < 0 || r[1] > V.h) return false;
      if (!bat) for (const q of nhanO) if (r[0] < q[2] && r[2] > q[0] && r[1] < q[3] && r[3] > q[1]) return false;
      nhanO.push(r);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.lineJoin = 'round'; g.lineWidth = 3.6; g.strokeStyle = vien; g.strokeText(text, x, y);
      g.fillStyle = mau; g.fillText(text, x, y);
      return true;
    }
    function huy(m, x, y, r, sang) { // huy hiệu tròn có biểu tượng: nơi chốn = nền nâu, nơi có hoạt động = nền vàng
      const hd = !!m.hd;
      g.beginPath(); g.arc(x, y, r + (sang ? 3 : 0), 0, TAU);
      g.fillStyle = hd ? '#e8b85c' : 'rgba(42,24,14,.92)'; g.fill();
      g.lineWidth = sang ? 2.4 : 1.4; g.strokeStyle = sang ? '#fff3cf' : hd ? '#fff0c8' : 'rgba(247,215,147,.85)'; g.stroke();
      const im = anhIcon(m.icon, hd ? '#2f1a0f' : '#f7d793');
      if (im) { const s2 = r * 1.3; g.drawImage(im, x - s2 / 2, y - s2 / 2, s2, s2); }
      else { g.beginPath(); g.arc(x, y, r * 0.28, 0, TAU); g.fillStyle = hd ? '#2f1a0f' : '#f7d793'; g.fill(); }
    }
    function veNhan(n, x, y) { // 2026-12-12: nhãn vùng đất rộng (26-ban-do-vung.js)
      if (n.kieu === 'nui') { // tam giác nhỏ ở đỉnh, tên và độ cao ngay dưới
        if (chu(n.ten, x, y + 13, '600 11.5px ' + FONT, '#f6ecd6', 'rgba(28,16,8,.85)')) {
          g.beginPath(); g.moveTo(x, y - 5); g.lineTo(x + 5.5, y + 4); g.lineTo(x - 5.5, y + 4); g.closePath();
          g.fillStyle = '#efe2c4'; g.fill(); g.lineWidth = 1.2; g.strokeStyle = 'rgba(28,16,8,.85)'; g.stroke();
        }
        return;
      }
      const K = { mien: ['italic 700 14px ' + SERIF, '#f7d793'], lua: ['italic 700 14px ' + SERIF, '#ffb07a'], vung: ['italic 600 13px ' + SERIF, '#efe3c2'], ho: ['italic 600 12.5px ' + SERIF, '#d4eef6'], deo: ['600 11px ' + FONT, '#eadfc4'] }[n.kieu] || ['600 12px ' + FONT, '#fbeed7'];
      chu(n.ten, x, y, K[0], K[1], n.kieu === 'ho' ? 'rgba(12,32,42,.85)' : 'rgba(28,14,6,.85)');
    }
    function ve() {
      if (st.tab !== 'map' || V.w < 10 || V.h < 10) return;
      const d = dpr(), W2 = Math.round(V.w * d), H2 = Math.round(V.h * d);
      if (cv.width !== W2 || cv.height !== H2) { cv.width = W2; cv.height = H2; }
      g.setTransform(d, 0, 0, d, 0, 0);
      // 2026-12-12: ba lớp nền theo toạ độ thế giới (nền vùng đất, ảnh dải đất cũ, ảnh chùa) và đường, bãi của vùng đất mở (veAnh).
      // Vẽ vào một tấm đệm, chỉ vẽ lại khi khung nhìn hay một lớp đổi: đứng yên thì mỗi khung chỉ chép một ảnh cỡ màn hình
      const kh = V.s + '|' + V.cx + '|' + V.cz + '|' + W2 + '|' + H2 + '|' + (VD ? VD.ver : 0) + '|' + band.luc + '|' + nen.ver;
      if (!st.nenC) st.nenC = document.createElement('canvas');
      const NC = st.nenC;
      if (st.nenK !== kh) {
        if (NC.width !== W2 || NC.height !== H2) { NC.width = W2; NC.height = H2; }
        const g2 = NC.getContext('2d');
        if (g2) {
          g2.setTransform(1, 0, 0, 1, 0, 0); g2.fillStyle = '#2f3f26'; g2.fillRect(0, 0, W2, H2);
          g2.setTransform(d * V.s, 0, 0, d * V.s, d * (V.w / 2 - V.cx * V.s), d * (V.h / 2 - V.cz * V.s));
          veAnh(g2, { x0: V.cx - V.w / 2 / V.s, x1: V.cx + V.w / 2 / V.s, z0: V.cz - V.h / 2 / V.s, z1: V.cz + V.h / 2 / V.s }, V.s);
          g2.setTransform(1, 0, 0, 1, 0, 0);
        }
        st.nenK = kh;
      }
      g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(NC, 0, 0); g.setTransform(d, 0, 0, d, 0, 0);
      nhanO.length = 0;
      const xaHan = V.s < 0.5, thua = V.s < 1.4; // 2026-12-12: thu nhỏ hẳn: huy hiệu trong chùa ẩn; thu nhỏ: huy hiệu nhỏ hơn, chồng nhau thì bỏ bớt
      const r = thua ? 6.5 : clamp(V.s * 3.4, 7.5, 12);
      const px = P.pos.x, pz = P.pos.z;
      // mình, đích, nơi được chọn: chừa chỗ trước để chữ khác né
      const [mx, my] = toS(px, pz);
      nhanO.push([mx - 13, my - 13, mx + 13, my + 13]);
      // huy hiệu nơi chốn: nơi đang chọn / trỏ trước, rồi nơi ngoài khuôn viên chùa, rồi trong chùa
      st.hien.length = 0;
      const thuTu = [];
      if (st.chon && !st.chon.diem) thuTu.push(st.chon);
      if (st.tro && st.tro !== st.chon) thuTu.push(st.tro);
      for (const m of st.diem) if (m.xa && m !== st.chon && m !== st.tro) thuTu.push(m);
      for (const m of st.diem) if (!m.xa && m !== st.chon && m !== st.tro) thuTu.push(m);
      for (const m of thuTu) {
        const [x, y] = toS(m.x, m.z); if (x < -r || y < -r || x > V.w + r || y > V.h + r) continue;
        const sang = m === st.chon || m === st.tro;
        if (!sang && xaHan && !m.xa) continue;
        const o = [x - r - 1, y - r - 1, x + r + 1, y + r + 1];
        if (!sang && thua && nhanO.some((q) => o[0] < q[2] && o[2] > q[0] && o[1] < q[3] && o[3] > q[1])) continue;
        huy(m, x, y, r, sang); nhanO.push(o); st.hien.push(m);
      }
      // chữ: nơi được chọn / chuột đang trỏ, tên vùng lớn (khi thu nhỏ), nhãn vùng đất rộng, rồi tên nơi chốn
      for (const m of [st.chon, st.tro]) if (m) { const [x, y] = toS(m.x, m.z); chu(m.ten, x, y - r - 11, '700 13px ' + FONT, '#fff3cf', 'rgba(28,14,6,.92)', true); }
      if (xaHan) { // tên chùa ngay trên mép bắc khuôn viên (giữa khuôn viên là mũi tên của mình); chỗ đó vướng thì dưới mép nam
        const xc = (RECT.x0 + RECT.x1) / 2, f = 'italic 700 14px ' + SERIF, [x, y] = toS(xc, RECT.z0);
        if (!chu('Leyse Project', x, y - 11, f, '#fff0c8', 'rgba(28,14,6,.9)')) { const [x2, y2] = toS(xc, RECT.z1); chu('Leyse Project', x2, y2 + 11, f, '#fff0c8', 'rgba(28,14,6,.9)'); }
      }
      else if (V.s < 3.6) for (const [t, x0, z0] of VUNG) { const [x, y] = toS(x0, z0); chu(t, x, y, 'italic 700 ' + (V.s < 2 ? 13 : 15) + 'px ' + SERIF, '#f7d793', 'rgba(28,14,6,.85)'); }
      if (VD) for (const n of VD.nhan) { if (V.s < n.sMin || V.s >= n.sMax) continue; const [x, y] = toS(n.x, n.z); veNhan(n, x, y); }
      if (V.s >= 2.4) for (const m of st.hien) { if (m === st.chon || m === st.tro) continue; const [x, y] = toS(m.x, m.z); chu(m.ten, x, y + r + 9, '600 12px ' + FONT, '#fbeed7', 'rgba(28,14,6,.88)'); }
      else if (V.s >= 0.16) for (const m of st.hien) { if (!m.xa || m === st.chon || m === st.tro) continue; const [x, y] = toS(m.x, m.z); chu(m.ten, x, y + r + 8, '600 11.5px ' + FONT, '#fbeed7', 'rgba(28,14,6,.88)'); } // nơi ngoài chùa: thưa nên hiện tên sớm
      if (VD && !VD.xong) { // đang vẽ dần nền vùng đất
        const t = 'Đang vẽ vùng đất quanh chùa… ' + Math.round(VD.tienDo * 100) + '%';
        g.font = '600 11.5px ' + FONT; const w = g.measureText(t).width + 16;
        g.fillStyle = 'rgba(28,16,8,.78)'; g.beginPath(); rr(g, 8, V.h - 31, 8 + w, V.h - 9, 8); g.fill();
        g.fillStyle = '#f7e7c4'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(t, 16, V.h - 20);
      }
      // nơi đang tự đi tới
      if (dich) { const [x, y] = toS(dich.x, dich.z); co(g, x, y, 9); }
      // nơi đã chọn bằng cách chạm chỗ trống
      if (st.chon && st.chon.diem) { const [x, y] = toS(st.chon.x, st.chon.z); g.beginPath(); g.arc(x, y, 7 + Math.sin(G.time * 5) * 1.5, 0, TAU); g.lineWidth = 2.4; g.strokeStyle = '#fff3cf'; g.stroke(); g.beginPath(); g.arc(x, y, 3, 0, TAU); g.fillStyle = '#d9473a'; g.fill(); }
      // người cùng đi chùa: chấm ngọc; tên khi ở gần mình (≤ 40 m)
      nguoiKhac((q) => {
        const [x, y] = toS(q.x, q.z); if (x < -20 || y < -20 || x > V.w + 20 || y > V.h + 20) return;
        g.beginPath(); g.arc(x, y, 5.2, 0, TAU); g.fillStyle = '#79b893'; g.fill(); g.lineWidth = 1.8; g.strokeStyle = 'rgba(20,40,28,.95)'; g.stroke();
        if (Math.hypot(q.x - px, q.z - pz) <= 40 && q.name) chu(String(q.name).slice(0, 24), x, y - 13, '600 11.5px ' + FONT, '#cfeedd', 'rgba(16,30,20,.9)');
      });
      // chính mình: vòng sáng nhịp thở, hình quạt hướng nhìn, mũi tên
      const a = camYaw(), pul = 0.5 + 0.5 * Math.sin(G.time * 3.2);
      g.beginPath(); g.arc(mx, my, 13 + pul * 5, 0, TAU); g.fillStyle = 'rgba(255,215,122,' + (0.16 + 0.12 * (1 - pul)).toFixed(3) + ')'; g.fill();
      quat(g, mx, my, Math.atan2(Math.cos(a), Math.sin(a)), clamp(V.s * 14, 34, 70));
      muiTen(g, mx, my, PI - P.yaw, 11, '#ffd77a');
    }
    st.tick = (dt) => {
      if (pan.closed) { if (bang === st) bang = null; return; }
      st.tDiem -= dt; if (st.tDiem <= 0) { st.tDiem = 2; const c0 = st.chon; st.diem = dsDiem(); if (c0 && !c0.diem) { const m = st.diem.find((q) => q.ten === c0.ten && Math.abs(q.x - c0.x) < 0.5 && Math.abs(q.z - c0.z) < 0.5); st.chon = m || c0; } }
      st.tTen -= dt; if (st.tTen <= 0) { st.tTen = 0.5; const t = choTa(); if (oB.textContent !== t) oB.textContent = t; }
      if (V.w < 10) { doKhung(); if (V.w >= 10) batDau(); }
      st.t -= dt; if (st.t > 0) return;
      st.t = G.quality.low ? 1 / 15 : 1 / 30;
      ve();
    };
    return st;
  }
  G.onUpdate((dt) => { if (bang && bang.tick) bang.tick(dt); }, 96);

  // ---- nút bản đồ trên thanh công cụ + phím B ----
  const btn = $('btnMap');
  if (btn) {
    btn.onclick = () => { if (!G.activity.current && !G.ui.panelOpen && !tutOpen()) { G.audio?.play?.('ui'); moBanDo(); } };
    if (!G.isTouch) btn.title = 'Bản đồ chùa (phím B)';
  }
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'KeyB' || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.isComposing || !G.started || tutOpen()) return;
    const tg = e.target, tag = (tg && tg.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (tg && tg.isContentEditable)) return;
    if (G.activity.current) return;
    if (G.ui.panelOpen) { if (bang && bang.pan && !bang.pan.closed) { e.preventDefault(); bang.pan.close(); } return; }
    e.preventDefault(); moBanDo();
  });

  // ---- Cài đặt: bật / tắt bản đồ nhỏ, xoay theo hướng nhìn ----
  G.events.on('ui:settings', (box) => {
    if (!box || !nho.el) return;
    const row = U.el('div', 'snd-row');
    const dong = (nhan, goi, laBat, doi) => {
      const head = U.el('div', 'snd-h'), txt = U.el('div', 'snd-t');
      txt.append(U.el('div', 'snd-l', nhan), U.el('div', 'small muted', goi));
      const sw = U.el('button', 'snd-sw'); sw.type = 'button'; sw.setAttribute('role', 'switch'); sw.setAttribute('aria-label', nhan);
      const paint = () => { const on = laBat(); sw.classList.toggle('on', on); sw.setAttribute('aria-checked', String(on)); };
      sw.onclick = () => { G.audio?.play?.('ui'); doi(); paint(); };
      paint(); head.append(txt, sw); row.appendChild(head);
    };
    dong('Bản đồ nhỏ', 'Ô bản đồ ở góc màn hình: mũi tên vàng là bạn, chấm vàng là nơi có hoạt động. Bấm vào để mở bản đồ chùa' + (G.isTouch ? '.' : ' (phím B).'),
      miniBat, () => { cfgGhi('mini', !miniBat()); nho.el.classList.toggle('tat', !miniBat()); tNho = 0; });
    dong('Xoay theo hướng nhìn', 'Bản đồ nhỏ xoay theo góc máy quay; tam giác ở mép chỉ về phía chính điện. Tắt thì chính điện luôn ở phía trên.',
      xoayBat, () => { cfgGhi('xoay', !xoayBat()); tNho = 0; });
    box.appendChild(row);
  });

  // ---- API ----
  G.banDo = {
    RECT, khuVuc, mo: moBanDo,
    get nen() { return { kind: nen.kind, ppm: nen.ppm, w: nen.canvas ? nen.canvas.width : 0, h: nen.canvas ? nen.canvas.height : 0, lan: nen.lan, loi: nen.loi, ver: nen.ver }; },
    anhNen: () => nen.canvas,       // canvas ảnh nền hiện tại (để kiểm tra)
    chupLai: () => { nen.lan = Math.min(nen.lan, 3); kyChup = ''; hen = 0; xongLuc = G.time - 2; }, // chụp lại ở nhịp kế tiếp (nếu các mô hình đã xong)
    // 2026-12-12: vùng đất rộng
    WR, BAND: BAND_R,
    get vung() { return VD ? { xong: VD.xong, tienDo: VD.tienDo, ms: VD.ms, m: VD.m, w: VD.canvas.width, h: VD.canvas.height, nhan: VD.nhan.length } : null; },
    get band() { return { co: !!band.canvas, ppm: band.ppm, w: band.canvas ? band.canvas.width : 0, h: band.canvas ? band.canvas.height : 0, lan: band.lan, loi: band.loi, luc: band.luc }; },
    anhVung: () => (VD ? VD.canvas : null), anhBand: () => band.canvas, // kiểm tra
    veXong: (ms) => { if (VD) { const t0 = performance.now(); while (!VD.xong && performance.now() - t0 < (ms || 60000)) VD.lam(200); } return VD ? VD.xong : false; }, // kiểm thử: vẽ xong nền ngay
    chupBand: () => chupBand(), // kiểm thử: chụp dải đất cũ ngay
    get dich() { return dich; },
    get dangMo() { return !!(bang && bang.pan && !bang.pan.closed); },
  };
  G.openMap = () => { if (!G.activity.current && !G.ui.panelOpen) moBanDo(); };
}
