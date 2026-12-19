// =====================================================================
//  THÁP DƯỢC SƯ (2026-11-30) — bảo tháp chín tầng thay toà điện Dược Sư dựng bằng mã
//  Chủ chùa: "thay điện dược sư hiện tại bằng điện này", kèm file "Dasheng Tower (大聖塔)" của Metazeon trên Sketchfab (CC BY 4.0): bản QUÉT ẢNH một bảo tháp
//  bát giác chín tầng có thật, đứng trên nền đá trắng hai cấp, bốn mặt có bậc với phù điêu rồng. Là bản quét nên chỉ có vỏ ngoài, không có lòng tháp.
//
//  CỠ VÀ CHỖ ĐẶT. File gốc theo cỡ thật (tháp cao gần 84 m, nền rộng 51 m): quá lớn so với khu vườn 46 × 43 m. Dựng ở MỘT NỬA cỡ thật: tháp cao 42 m,
//  chân bốn bậc cách trục 12,75 m. Trục tháp ở DS_SITE.thap (−44,6; 53), nửa tây của vườn Dược Sư (19-duoc-su-vien.js), thẳng trục với đài đèn bảy tầng;
//  bốn bậc quay đúng đông, tây, nam, bắc (file không xoay). Lối chính là bậc ĐÔNG, nhìn ra đài đèn: cõi Tịnh Lưu Ly của Phật Dược Sư ở phương Đông.
//
//  HỆ TOẠ ĐỘ CỤC BỘ (mét): gốc ở trục tháp trên mặt đất, x về đông, z về nam, y lên (trùng hướng thế giới). SỐ ĐO lấy từ hình khối của file đã chuyển đổi
//  (tests-local/thap-duoc-su-tools: phan-tich.mjs, cat-doc.mjs, soi-gian.mjs trên file gốc; do-dac.mjs trên file trong game), không ước lượng:
//    chân bậc ±12,75; chiếu nghỉ (cao 0,92) ở ±9,9…10,9; đầu bậc trên ±7,05; nền trên (vòng quanh tháp) cao 2,29, rộng 1,7 m; sàn hiên cao 2,385;
//    hàng cột hiên bát giác, trung đoạn 5,23 (hai cột giữa mặt đông ở x 5,2, z ±0,85); vách lõi tháp ở 3,63; mép mái tầng một ở bán kính 6,1, cao 4,5;
//    nền dưới (bốn đoạn chéo, cao 1,46) chỉ thông với chiếu nghỉ qua mấy bậc phụ hẹp 0,7 m: người chơi không đi lọt, coi như chỗ ngắm.
//  ĐÃ SỬA trong file lúc chuyển đổi (quan-am-tools/convert.mjs, lệnh ở tests-local/thap-duoc-su-tools/LENH-THAP-DUOC-SU.md): cắt bỏ nền sân và cây quanh tháp;
//  gỡ lớp màng dưới mái ở gian giữa mặt đông (bản quét không chụp được gầm mái nên phủ một lớp màng thấp) để lộ gian cửa; giảm 1 000 000 → 181 000 tam giác;
//  ảnh bề mặt 8192 → 4096 px (máy tính) / 2048 px (máy cảm ứng; xem ghi chú "làm nét tháp" bên dưới). Không giảm sâu hơn được: bản đồ ảnh của bản quét vỡ thành hàng nghìn mảnh,
//  gộp qua mép mảnh thì ảnh lan can nhoè loang (đã thử, bỏ). Hai file cùng hình khối, chỉ khác cỡ ảnh.
//
//  TƯỢNG VÀ LỄ. Lòng tháp không vào được nên tượng Phật Dược Sư (dựng bằng mã, như điện cũ) ngồi trong một KHÁM gỗ dựng ở gian giữa mặt đông của hiên,
//  giữa hai cột, tựa cửa tháp: lưng khám, hai vách bên, trần khám che phần rỗng dưới mái. Bàn thờ nhỏ và bồ đoàn ở vòng nền trên, ngay đầu bậc đông.
//  Điểm "Lễ Dược Sư" ở chân bậc đông; người chơi tự đi lên bậc. Vòng nền trên đi được trọn một vòng quanh tháp (đi nhiễu).
//
//  ĐỘ CAO và VẬT CẢN là hai bảng đo (khối "bảng đo", do do-dac.mjs ghi): lưới độ cao 0,25 m (nội suy song tuyến: bậc thành dốc) và các vật cản tròn phủ lan can,
//  vách nền, mép vực. Lòng tháp (trong hàng cột hiên) chặn bằng một vòng tròn bán kính 5,5. Đổi cỡ hay đổi file thì chạy lại do-dac.mjs (nó ghi đè khối ấy).
//
//  Hàm này được 17-dien-phu.js gọi (không có bước khởi động riêng) và trả về bản ghi điện cùng dạng với dien(), id 'duoc-su'.
//  A = bộ hàm mượn của 17-dien-phu.js: { frame, locals, flush, toWorldFx, floors, cushion, bowlAt, candleAt, vaseAt, putFigure, duocSu }.
//  - Bản dựng tạm bằng khối hiện ngay; mô hình tải sau khi game chạy 3 giây (máy bật "tiết kiệm dữ liệu": chỉ khi tới gần 60 m), tải được thì ẩn bản tạm.
//  - Trạng thái: W.thapDuocSu = { site, state: 'idle' | 'loading' | 'ready' | 'failed', url, error, tris, credit, show(bool), heightAt(lx, lz) }.
//    W.ext.duocSu = { creditHall } để bảng Lễ ghi công tác giả (CC BY 4.0) khi mô hình đang hiện.
// =====================================================================
// 2026-11-30 (tối), chủ chùa: "Đổi điện địa tạng và điện dược sư cho nhau" → hai TOÀ đổi chỗ cho nhau, mỗi vườn giữ nguyên vị Phật của mình: bảo tháp này sang
// vườn Địa Tạng làm THÁP ĐỊA TẠNG (trục DT_SITE.thap, (−56; −3,4)), lầu bát giác (17-dia-tang-dien.js) sang vườn Dược Sư làm điện Dược Sư. Hàm nhận thêm O:
//   O = { id, title, bia (hai dòng chữ trên bia tên), ext (tên trong W.ext), fig (hàm dựng tượng bằng mã), solo (true: tượng thành lưới riêng, W.ext[ext] có statue /
//         seat / glows / hallGlow / cao cho bộ tải tượng quét 17-dia-tang-quet.js), tiLe (cỡ tượng dựng bằng mã), cao (chiều cao tượng quét cho vừa khám, m),
//         sang (màu quầng sáng trong khám), site: { ox, oz } }. Không có O: Phật Dược Sư ở DS_SITE.thap như lúc mới dựng. Tên file và tên hàm giữ nguyên.
// 2026-11-30 (đêm), chủ chùa: "Điện địa tạng vương nhìn nhòe quá" → LÀM NÉT THÁP, ba việc:
//   (1) Chọn file theo MÁY chứ không theo cờ "máy từng tụt khung hình" (lowQ): hai file cùng hình khối, chỉ khác cỡ ảnh, nên bản 4096 px không làm chậm khung hình,
//       chỉ tốn thêm bộ nhớ ảnh. Trước đây máy mạnh mà có lần giật (cờ lowQ giữ 7 ngày) là phải xem bản 2048 px, nhoè gấp đôi. Nay chỉ máy cảm ứng, máy bật
//       tiết kiệm dữ liệu hoặc card không nhận ảnh 4096 px mới dùng bản nhẹ.
//   (2) Ảnh bề mặt của cả hai file được thu lại từ ảnh GỐC 8192 px rồi làm nét (unsharp mask) trước khi nén: tests-local/thap-duoc-su-tools/lam-net.mjs.
//       Bản 8192 px đã thử, không dùng: ảnh chụp gốc của bản quét vốn mềm, lên 8192 px gần như không thêm chi tiết mà tốn gấp bốn bộ nhớ. [Câu này hết đúng từ 2026-12-01, xem dưới.]
//   (3) Lớp VÂN CHI TIẾT khi nhìn gần (vanGan bên dưới): đứng trên thềm thì một điểm ảnh của ảnh chụp (≈ 2 cm) trải ra cả chục điểm màn hình, ảnh nào cũng nhoè;
//       shader nhân thêm vân đá mịn (ảnh xám của 19-be-mat.js) theo toạ độ thế giới, đậm khi đứng sát, tắt dần ra xa. Lọc xiên (anisotropy) 8 → 16.
// 2026-12-01, chủ chùa: tháp "vẫn rất mờ" → LÀM NÉT THÁP LẦN HAI, chỉ riêng tháp, đo bằng ảnh chụp đúng từng điểm ảnh (tests-local/net-tools):
//   (4) BỘ LỌC LÀM NÉT TRONG SHADER của vật liệu tháp (tdNet, MAP_FS bên dưới): đọc ảnh bề mặt thêm một lần ở bậc mip mờ hơn rồi đẩy màu ra xa bản mờ ấy (unsharp mask).
//       Bậc mip đi theo cỡ điểm ảnh trên màn hình nên bộ lọc đúng cỡ ở mọi khoảng cách; không đụng tới phần còn lại của chùa. Chạy trên mọi máy (thêm một lần đọc ảnh).
//   (5) ẢNH 8192 px cho máy tính chạy mượt (SITE.anh8k, "nâng ảnh" cuối file): riêng ảnh 8192 px không làm nét thì đúng là không hơn mấy, nhưng đi cùng bộ lọc (4) thì khác hẳn —
//       ở cự li đứng trên thềm ảnh 4096 px đã bị phóng to (bộ lọc không còn gì để làm), ảnh 8192 px vẫn đang bị thu nhỏ nên bộ lọc lôi ra được ngói, đấu củng, hoạ tiết dưới mái.
//       Số đo "nét" (trung bình |Laplace|) trên cùng mảnh ảnh, trước → sau: từ cổng vườn 8,0 → 12,0; trên thềm 5,7 → 11,2; sát cột 2,4 → 3,3; ngước nhìn gầm mái 2,5 → 4,2.
function buildDuocSuThap(G, A, O) {
  const { THREE, util: U, scene } = G;
  const W = G.world, col = G.collide, KB = G.build;
  O = O || {};
  const ST = O.site || (typeof DS_SITE !== 'undefined' ? DS_SITE.thap : null);
  if (!W || !KB || !A || !G.nav || !G.cam || !ST) return null;
  const CHU = O.id || 'duoc-su', TEN = O.title || 'Dược Sư Lưu Ly Quang Vương Phật', BIA = O.bia || ['THÁP DƯỢC SƯ', 'Dược Sư Lưu Ly Quang Vương Phật'], EXT = O.ext || 'duocSu', FIG = O.fig || A.duocSu, SOLO = !!O.solo;
  const { C, box, boxMM, cyl, addSign, glow, lanternInto } = KB;
  const PI = Math.PI, TAU = PI * 2;

  // <bảng đo> do tests-local/thap-duoc-su-tools/do-dac.mjs ghi (đừng sửa tay): TRUC = trục tháp trong hệ của file mô hình (m); NEN = lưới độ cao nền 107 × 107 nút, bước 0.25 m, mỗi ký tự một nấc 0.03 m theo NEN_ABC; CAN = 496 vật cản tròn x, z, r (cm, tính từ trục tháp)
  const TRUC = [0.022, -0.011];
  const NEN_N = 107, NEN_BUOC = 0.25, NEN_NUA = 13.25, NEN_NAC = 0.03, NEN_ABC = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%()*+,./:;=?@[]^_{|}~';
  const NEN = '00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000091121111111460000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000D76777777778700000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003D6DAAAAAAAAAACB0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000277GFFFFFFFFFFGD0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000027JIIIIJJJJIIKH0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000006NMMMMMMMMMNOK0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000006RQQQQQQRQQQSM00000000000000000000000000000000000000000000000000000000000000000000000000000000AVbcaZXVUSJEEHWUUUUUUUUVUVSEEFZcfgcohfgS0000000000000000000000000000000000000000000000000000000000000000002jbObhmjgdZaZZYWXWWWWWWXXXYZXZZacfiloppnpA00000000000000000000000000000000000000000000000000000000000000002dnppppmifcaZZYYYYYYXXXXXXYYYYYZZbehknppppnI000000000000000000000000000000000000000000000000000000000000002cnnppppmifcZYYYYYYYYYYYYYYZZYYYYYaehknopppqqG0000000000000000000000000000000000000000000000000000000000002appppppqomkkkdYYZZZYYYYYYYYaaZYYYlopppqpppqqqoG00000000000000000000000000000000000000000000000000000000000YppppppporrslqibaaaaabbbbbbbbcbbbcpkhnqqppppqqqpK000000000000000000000000000000000000000000000000000000006YpppppppppqqrrskfeeeeeefffffeeeeeefqssrqppooppppqpQ0000000000000000000000000000000000000000000000000000002ippppppppppqqrrsmjiihiiiiiiiiiiiiijjrsrrqppoooopppppQ00000000000000000000000000000000000000000000000000000UppppppppppqqqqrqmnmllllllmmmmmmmmmmnpsrrqqppoooooppppI000000000000000000000000000000000000000000000000000UpppppppppqqqqqqrlkqpoopppppqqqqqppppqssrrqqppoooooooppoK0000000000000000000000000000000000000000000000002UopppppppppqqqqqqqjttssstttttuuuuuttttuqsrrqqppoooooooooooK00000000000000000000000000000000000000000000000VppppppppppppqqqqqqtxxwwwwxxxxyyyyxxxxxxyurrrqqppoooooooooooG000000000000000000000000000000000000000000006Wnppppppppppppppqqqqn$$$###$$$$%%$$$$$$$$%wrrrqqppooooooooooooS2000000000000000000000000000000000000000000hpppppppppppppppppqqq#*))))*************)*+yrrrqqppoooooooooookoQ00000000000000000000000000000000000000000Unpppppppppppppppppppq*..,...///////......::%qqqqqqppoooooooooooooM000000000000000000000000000000000000000Ulnpppppppppppppppppppy.=;;=====????======??;+rqqqqqppoooooooooooomoT0000000000000000000000000000000000000Upppppppppppppppppppppvvl[[[[[[[[[[[[[[[[[]]],imtpqqpppoooooooooooooonK00000000000000000000000000000000000Spppppppppppppppppppppv.^]]]]]]]]][[[[[[[[]]]^^^@+wpppppooooooooooooooonT000000000000000000000000000000000Mpppppppppppppppppppppr=?]]]]]]]]]]]][[[[[[[]]]^}|^:rppppooooooooooooooookW4000000000000000000000000000000eppppppppppppppppppppps;^]]]]]]]]]]]]]]]]]]]]]]]]__^^:spppoooooooooooooooookc00000000000000000000000000000Opnppppppppppppppppppqs/_;]]]]]]]]]]]]]]]]]]]]]]]]^^]]]=tpppoooooooooooooooookO000000000000000000000000000Kppppppppppppppppppppps.]]?]]]]]]]]]]]]]]]]]]]]]]]]]]]]]],rppppoooooooooooooooomO0000000000000000000000000Kplppppppppppppppppppps,]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]]],sppppoooooooooooooooooU00000000000000000000000Kpppppppppppppppppppppr+]]]]]]]]]_____{{___{{={{{{{_]]]]]]]]];spppppooooooooooooooooU000000000000000000000Kpppppppppppppppppppppr.]]]]]]]]]~~||||||{{{{||{{{{{{{]]]]]]]]]=sppppppoooooooooooooooU0000000000000000000Wpooppopppppppppppppppq+]]]]]]]]]~~}||||||||{{|||{{{{{|{^^^^]]]]];tppppppoooooooooooppppc000000000000000002olnopooopppppppppppppq+]]]]]]]]]~~~{{||^unn#+?qdt?{{{{{~~_^^^^^]]];tpppppoooooooooooopphd000000000000000002oilnoooopppppppppppps)]]]]]]]]]~ar|{{xX70000000000Nn?{{|~~_^^^]]]]];wppppoooooppoooonnoec000000000000000000olkmppoopppppppppppw:]]]]]^^]]~@0kdN30000000000At(d00GXTL~~_^]]]]]]]:wppppooooppppoppmndb000000000000000000ljjmpqopppppppppppq,]]]]]^^^^~_iK000000000YpH00Nnnj300000M}~^]]]]]]]]=upppooppppqqphpkkjZ000000000000000000ihikqqpppppppppppq,]]]]]^^^^~_E;r000000000H{l3000000000000B^~]]]]]]]]]:#ppppppppqqqfohhiZ000000000000000000gfhhqqppppppppppr.{]]]]^^^^~~Bu}N0000000000^700000003rK0000H~~^]]]][[]^]yppppppqqrrpodefe000000000000000000defeprppppppppprq?~|]]]]^^~~#n|X00Ud000000Du000000000nr00000Y~~^]]][[_~^swpppppqqrrrobbcc000000000000000000bcbbprqpnhqosrt,P^{^]]]]^~~hKrK000qU00000000000000000QK00000m{~~^]][[^{]x*ohaWnqqrrslYZaZ000000000000000000YaZYnqssirry%+/,x]]]]]]]~~~;70000030000000000000000000000000W{{~~^][[[[[=,/x$xtqnjkieWXYP000000000000000000FZYXYcgjnruy%+/?[[[]]]]{~~||N00000000000000000000000000000003]{{~[][[[[[[?.)#wtolheaWWXYI000000000000000000EZYXXbfimqux$*/=[[[]]]]{{{|)300000000000000000000000000000000q{{{]][[[[[[?.(#wsolgdaWVWXD000000000000000000EYYXXaeilqtx#*.=[[[[]]]{{{|h000000000000000000000000000000000G{{{_[[[[[@[=.(#wsolgdZWVWXG544310000003469DEHOXYXXaeilptx#*.=[[[[]]]{{{|X0000000000000000000000000000000000#{{_][[[[@@=.)#wsolgdZWVWUUQMJFB85000049DGKORVXWWXZeimqtw$*.;[[[[]]]{{{{D00000000000000000000000000000003Qd(|{_][[[@@@=.)#wsolhdZWWWVTOKGC840000017BFINQTVWWXaeimptx$*.=[[[]]]^{{|(00000000000000000000000000000000X|||||{][[[@@@=.)#xtplheaWWVUTOKGC840000017BEINQTVWWXbeimptx$*.=[[[]]]^|||:00000000000000000000000000000000X{||||/][[@@@@=.)#xtplieaWVVUTOKGD840000017BEIMQTVWXXbeimptx$*.=[[[]]]^{||x00000000000000000000000000000000q{{{{{{][[@@@?=.)#xuqlifaWVUUTOKGD840000017BEIMPTWWXYbeilptx$).=[[[]]]^{{|:00000000000000000000000000000000{{{{{{{][[@@@?=.)#xuqmifaWVUUTOKGD840000017BEIMPTWWXYaehlptx$).=[[[[]]]{{{{00000000000000000000000000000000{{{{{{{][[@@??=.)#xuqmieaWVUUTOKGD840000017BEIMPTVWXYaehlptx#).=@[[[]]]{{{{00000000000000000000000000000000{{{{{{_][[@@@?=.)#xuqmieaWVUUTOKGC840000017BEIMPTVWXYaeilptx#).=@[[[]]]{{{{00000000000000000000000000000000#{{{{{_][[@@@?=.)#xuqlieaXWVUTOKGC740000017AEIMPTVXYZbeilptw#).=@[[[]]]{{{{00000000000000000000000000000000X{{{{{{][[@@??=.)#xtplieaXWWVTOKGC740000017AEIMPTVXYabeilptx#).=@[[[[]](#{{00000000000000000000000000000000X]/{{__][[@@??=.)$xtolhdaXXWVTOKGC840000017AEIMQTWXZabehlptw#),;@[[[[]]{{{{30000000000000000000000000000000Tg6{__^][[@@??=.)$xsplgdZXXWVTOLHD951000048CGKORUWXZabehlpsw#(,;@[[[[]]_{{{Q000000000000000000000000000000000J___^][[@@??=.)#xsplgdZXWWVUSNJD9640000235789BJXXYZbehlpswz(,;@[[[[[]_{{{a000000000000000000000000000000000Z{___][[@@@?=,)#xtplgdaXWWWD0000000000000000007XXXZaehlprwz(,;@[[[[[]_{{{n000000000000000000000000000000000w{___][[[@@@=,)$xtpmhdaWVVWD0000000000000000007XXXYaehlpswz).;@@[[[[]|~|{+000073000000000000000000000AbR000={{~|][[[@@@=.*$xtqmiebXVWXD000000000000000000DZYXaehknpsw#).=[[[[[]]^~~||:T00t?700000000000000000000v+A00N{{~~][[[[@[%ru%wmsodhRPdVWXS000000000000000000LZYXjssqhsstmrqzh]]][]]]^~~]{/000300000000000000000000000000+{|}][[[[]{^b;$zurZSUjjoqXYZZ000000000000000000McbakYppppppppptZ^~|]]]][^~h#j000000000000000000000003000000j#~][[[[[]};Tzpoooooooopobbcd000000000000000000NeedlVppppppppppx]{]]]]]][^=vB0000000000000000000000A%300004+~^[[[[[[[[(woooooooooopgefgd000000000000000000OhhhlXpppppppppopv@]]]]]][[^~^B000000000000000000000tt00000s~_[[[[[[[[#xoooooonnnoomoiiig000000000000000000Skkkmlpppppppppooov?[]]][[[[^~^B0000000000Y~~p000000000004v~_[[[[[[[[[)oooooonnnnnnmqlllk000000000000000000bmnnoppppppppppoooow?[][[[[[[^~^k=wA000000HYR300000000004+~_[[[[[[[[=)oooooonnnnnnnnpnnnl700000000000000000Vfpooppppppppppoooopv=][[[[[[[^~~{{]wW600000000000G00004r~_[[[[[[[[[$ooooonnnnnnnnnnnnnkm900000000000000000Sfpoppppppppoooooooppt?][[[[[[[]~~|{{{{wjZggZWWn+]{/A04+~^[[[[[[[[=%ooooonnnnnnnnnnnnnnen900000000000000000Ulpopppppppoooooooooppu?[[[[[[[[]~~|{{______{{{{{{{{:Gs~_[[[[[[[[@xoooooonnnnnnnnnnnnnlid800000000000000000Ccoooppppppooooooooooppu*[[[[[[[[]~~{____[___{{{__{{{~~_[[[[[[[[:ypoooooonnnnnnnnnnnnnnU000000000000000000004iooopppppoooooooooooppv:[[[[[[[[]~}____*_____{_____~_[[[[[[[[@woooooooonnnnnnnnnnnnnZ00000000000000000000002coooooooooooooooooooppv?[[[[[[[[]]]]]]]]]]]]]]][[[[[[[[[@@@;yoooooonnnnnnnnnnnnnnnZ0000000000000000000000002cooooooooooooooooooooox:[[[[[[[[[[[[[[[[[[[[[[[[[[[@@@@@@.ypoooonnnnnnnnnnnnnnnnb200000000000000000000000002cooooooooooooooooooooou:[[[[[[[[[[[[[[[[[[[[[[[[[[@@@@@@uoooonnnnnnnnnnnnnnnnnZ00000000000000000000000000002cimooooooooooooooooooos,[[[[[[[[[[[[[[[[[[[[[[[[[@[[[@#ooonnnnnnnnnnnnnnnnljj4000000000000000000000000000006imoooooooooooooooooooow/[}{[[[[[[[[[[@@@@@@@@@@@@{~_yooonnnnnnnnnnnnnnnnnlb200000000000000000000000000000002cooooooooooooooooooooos?}_[[[[[[[@@@@@@@@@@@@@@[]_#oooonnnnnnnnnnnnnnnnnZ20000000000000000000000000000000002Uooooooooooooooooooooo#$,=[[[[@@@@@@@@@@@@@@@@nz$roooonnnnnnnnnnnnnnnnZ0000000000000000000000000000000000000aooooooooooooooppppoooqvt????===========;;;;=kyqooooonnnnnnnnnnnnnnnb200000000000000000000000000000000000000Voooooooooooooopppppppxy/......///.....,,,..,roooooonnnnnnnnnnnnnnb20000000000000000000000000000000000000000Xooooooooooooopppppppwt*************)))(()*)poooooonnnnnnnnnnnnnd2000000000000000000000000000000000000000002dooooooooooooopppqqqtp$##$$$$$$$$$$$#####$#poooooonnnnnnnnnnnnb600000000000000000000000000000000000000000000Uiooooooooooooppqqqsmyxxxxyyyxxxxyxxwwxxxwqoooooonnnnnnnnnnnb20000000000000000000000000000000000000000000000Tnooooooooooopppqqoouuuuuuuuuuuuuuttttttsrqooooonnnnnnnnnnb2000000000000000000000000000000000000000000000000Toooooooooooopppqqsrqqqqqqqqqqqqqqppppqkqqpooooonnnnnnnnb200000000000000000000000000000000000000000000000000Smmooooooooooppqqsnmmllmnnnmmmmmmmmmmomqqpooooonnnnnnnb20000000000000000000000000000000000000000000000000000Ukmooooooooopppqsjiiihhjjjjjiiiiiiiimqpppooooonnnnnnb2000000000000000000000000000000000000000000000000000000Ymmooooonoooppqnfeeddefgffffffeeeddkrppppoooonnnnnd800000000000000000000000000000000000000000000000000000000QoooooonnooggqrcbaaaabcbbbbbbaaaZahrfffnoooonnnnb20000000000000000000000000000000000000000000000000000000000TnoooonpiglrrpYYXXXXXYXXXXXWWWWXXeojdmopnnnnnnb2000000000000000000000000000000000000000000000000000000000000RnooonnlifcZXWXXXXWXWWWWVVVVVWWWWXadgjmnnnnnh200000000000000000000000000000000000000000000000000000000000000LooonnmigdZXXXWWWWWWVVVVVVVVWVWWYbdgjmnnnnd20000000000000000000000000000000000000000000000000000000000000000KooonnkheaYXXXWVWVVVVVVVVVUWWWWZbdgjmkSYf4000000000000000000000000000000000000000000000000000000000000000000TjckljgdaXMLHQVUUUUTTTTTTUKDDLZcfjlomejA00000000000000000000000000000000000000000000000000000000000000000004A99888777057GSQQQQQQQQPPSB00000000000000000000000000000000000000000000000000000000000000000000000000000000000000000006DFOMMLLLLMMMMO9000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000024DKIIIIIIIIIIL8000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000AGEEEEEEEEEFG70000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000005B999999989AC3000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000285554554456920000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001510111111114100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000';
  const CAN = [758,-272,14, 953,253,14, 893,258,14, -982,338,14, 648,358,14, 613,393,14, 578,428,14, 318,-677,11, -367,-632,11, -502,-492,11, -527,-467,11, -552,-442,11, -612,-392,11, 988,253,11, -547,453,11, -522,478,11, 523,478,11, -497,503,11, 498,503,11, 473,528,11, -442,558,11, -262,843,11, 338,-1097,10, -442,-1082,10, -412,-1082,10, -257,-992,10, 273,-987,10, 303,-987,10, -297,-982,10, -262,-887,10, -282,-812,10, -327,-672,10, 393,-607,10, 493,-507,10, 548,-452,10, 1083,-452,10, -1087,-442,10, 1083,-422,10, 1083,-392,10, 983,-377,10, 648,-352,10, 983,-347,10, -657,-342,10, 703,-282,10, 798,-277,10, 828,-277,10, -887,-267,10, -707,-262,10, 528,-222,10, -1277,-142,10, -1092,183,10, -522,228,10, 738,253,10, 813,258,10, -812,268,10, -722,268,10, 848,268,10, -912,273,10, -777,273,10, -982,293,10, 988,313,10, -1082,413,10, -587,413,10, 1083,433,10, -1082,443,10, 228,523,10, 448,553,10, 423,578,10, 398,608,10, -272,713,10, -252,748,10, -262,788,10, 263,878,10, -327,983,10, 293,983,10, 323,983,10, 353,983,10, -377,988,10, 433,1083,10, -442,1088,10, 178,1093,10, 473,-1112,10, -257,-1107,10, 443,-1107,10, -497,-1102,10, 388,-1092,10, 168,-1087,10, -152,-1082,10, -477,-1072,10, 493,-1072,10, -507,-1042,10, 243,-1007,10, -587,-997,10, -392,-987,10, -637,-947,10, 253,-912,10, 668,-902,10, -267,-857,10, 258,-847,10, -742,-842,10, -747,-797,10, 753,-787,10, 798,-777,10, -802,-742,10, 808,-732,10, -307,-722,10, -827,-717,10, 343,-657,10, 923,-657,10, 888,-652,10, -932,-647,10, 913,-627,10, -972,-607,10, -932,-607,10, -397,-602,10, -352,-602,10, 938,-602,10, 988,-587,10, 413,-582,10, -422,-577,10, -977,-562,10, 438,-557,10, -447,-552,10, 463,-537,10, -467,-527,10, -227,-522,10, 1103,-487,10, -1112,-477,10, 523,-477,10, 568,-427,10, -577,-417,10, 608,-392,10, -992,-377,10, -632,-362,10, 673,-332,10, -702,-307,10, -762,-277,10, -837,-267,10, 993,-267,10, 913,-262,10, -987,-257,10, -1112,-242,10, -1092,-217,10, 1098,-172,10, -1102,-157,10, -532,-77,10, 1098,163,10, -1092,213,10, 528,223,10, 1098,238,10, 703,253,10, 923,253,10, -1002,258,10, -492,258,10, 783,258,10, 713,298,10, -442,308,10, -692,313,10, 438,313,10, 673,328,10, 1088,328,10, -417,333,10, 398,353,10, 983,358,10, -642,363,10, 373,378,10, -617,383,10, 323,428,10, -312,438,10, 548,448,10, 1073,468,10, 273,478,10, 1113,478,10, -1102,493,10, -472,523,10, -217,533,10, -82,533,10, -417,578,10, 988,588,10, -397,603,10, -927,618,10, -372,623,10, 918,623,10, 373,628,10, 953,633,10, -942,648,10, 353,653,10, -337,663,10, 318,688,10, -302,708,10, 273,718,10, -832,748,10, 798,788,10, -787,798,10, -727,813,10, -642,898,10, -612,928,10, 643,943,10, -587,953,10, -257,953,10, -592,983,10, -297,983,10, -257,993,10, -517,1058,10, 473,1068,10, -137,1083,10, -412,1088,10, -252,1088,10, 368,1088,10, 248,1098,10, 403,1103,10, 488,1103,10, -472,1113,10, -157,-1282,10, 143,-1282,10, -217,-1242,10, 133,-1242,10, -147,-1217,10, 153,-1207,10, -212,-1197,10, -152,-1187,10, 143,-1177,10, -172,-1162,10, 153,-1147,10, -172,-1132,10, 153,-1117,10, 243,-1117,10, 273,-1117,10, 303,-1117,10, 363,-1117,10, -457,-1112,10, -427,-1112,10, -397,-1112,10, -367,-1112,10, -337,-1112,10, -307,-1112,10, 413,-1112,10, 208,-1102,10, -227,-1097,10, -197,-1097,10, 253,-1087,10, -517,-1077,10, 138,-1077,10, 453,-1077,10, -537,-1052,10, 518,-1052,10, 543,-1032,10, -562,-1027,10, 563,-1007,10, 533,-1002,10, -357,-992,10, -557,-987,10, 588,-987,10, 238,-977,10, -612,-972,10, -582,-962,10, 608,-962,10, 633,-942,10, -272,-932,10, -662,-927,10, -627,-917,10, -682,-902,10, 693,-882,10, -707,-877,10, -672,-872,10, 713,-857,10, -697,-847,10, 738,-837,10, -777,-807,10, -807,-792,10, -282,-782,10, 268,-782,10, -777,-762,10, -832,-752,10, -287,-752,10, 273,-752,10, 838,-742,10, -857,-727,10, -267,-722,10, 253,-722,10, 858,-717,10, 283,-712,10, -882,-702,10, -287,-697,10, 878,-692,10, -907,-677,10, -357,-667,10, -882,-657,10, 948,-637,10, 363,-632,10, 968,-612,10, 958,-577,10, -1007,-572,10, 1013,-567,10, -1032,-547,10, 1033,-542,10, 83,-532,10, 208,-532,10, -1057,-522,10, 1058,-522,10, -1027,-512,10, -1082,-497,10, -252,-497,10, 1053,-492,10, -282,-467,10, 298,-452,10, -1117,-447,10, -307,-442,10, 323,-427,10, 603,-422,10, -1117,-417,10, -357,-392,10, 358,-392,10, -1117,-387,10, 638,-387,10, 1108,-372,10, -382,-367,10, 383,-367,10, -1117,-357,10, 1083,-342,10, -997,-332,10, 418,-332,10, -1117,-327,10, -427,-322,10, 703,-322,10, 1108,-322,10, 1003,-312,10, 443,-307,10, -1012,-302,10, -1117,-297,10, 1108,-292,10, -732,-282,10, 468,-282,10, -1097,-272,10, -482,-267,10, -917,-262,10, 728,-262,10, 1108,-262,10, 493,-257,10, 1098,-232,10, -527,-222,10, 1093,-202,10, -1097,-187,10, 1128,-172,10, 1158,-172,10, 1188,-172,10, 1218,-167,10, 1258,-162,10, -1187,-157,10, -1157,-157,10, 1073,-152,10, -1237,-142,10, -1207,-132,10, -1137,-132,10, -1082,-132,10, 533,-87,10, 533,73,10, -532,83,10, 1258,133,10, 1078,138,10, 1118,138,10, 1148,138,10, 1178,138,10, 1213,148,10, -1187,153,10, -1137,153,10, -1212,173,10, -1162,173,10, 1093,193,10, -1092,243,10, 503,248,10, -972,253,10, 1108,268,10, -1107,273,10, 1013,273,10, -692,278,10, 473,278,10, 758,278,10, -472,283,10, 683,288,10, 1108,298,10, -1107,303,10, -1107,333,10, -672,338,10, 1113,348,10, -392,358,10, -1107,363,10, -982,368,10, 1088,368,10, -367,383,10, 1113,388,10, -1107,393,10, 348,403,10, -342,408,10, 1113,418,10, 1113,448,10, 298,453,10, -1107,463,10, -287,463,10, -1077,473,10, -262,488,10, -1052,498,10, 1058,498,10, 253,503,10, 1028,513,10, -1027,518,10, -1062,528,10, 83,533,10, 1003,538,10, -1002,543,10, 1033,543,10, -1037,548,10, -472,553,10, 1013,568,10, -1012,573,10, -972,588,10, -967,618,10, -902,638,10, 893,648,10, -372,653,10, 923,653,10, -882,663,10, -917,668,10, 893,678,10, -892,693,10, -332,693,10, 873,703,10, -867,713,10, 828,713,10, -802,743,10, 293,743,10, 833,743,10, 798,758,10, -807,773,10, -767,773,10, 758,783,10, 263,808,10, 733,808,10, 763,813,10, -762,818,10, -702,838,10, 738,838,10, -737,843,10, -677,863,10, 713,863,10, -712,868,10, 673,873,10, -687,893,10, 673,903,10, -652,928,10, 613,943,10, -632,953,10, 568,973,10, 603,973,10, 248,978,10, -547,993,10, 573,1003,10, 253,1008,10, -297,1013,10, -557,1023,10, -517,1023,10, 553,1028,10, 513,1033,10, -482,1058,10, 513,1063,10, 218,1073,10, 148,1078,10, 278,1083,10, -327,1088,10, -192,1088,10, -297,1098,10, -222,1098,10, 458,1103,10, -157,1108,10, 148,1108,10, 298,1108,10, 328,1108,10, -392,1113,10, -362,1113,10, -442,1118,10, -332,1118,10, -272,1118,10, -197,1123,10, -132,1128,10, 173,1128,10, -172,1143,10, 148,1153,10, -142,1158,10, 168,1178,10, -152,1188,10, 158,1208,10, -132,1213,10, 128,1213,10, 148,1238,10, -142,1263,10, 148,1278,10];
  // </bảng đo>

  // ---------- số đo ----------
  const OX = ST.ox, OZ = ST.oz, CAO = 41.97, RB = 12.87, LUN = 0.06;   // trục tháp; chiều cao file; nửa bề ngang file; file chìm 6 cm (mép cắt chân nền lởm chởm)
  const FT = 2.29 - LUN, FH = 2.385 - LUN, RLOI = 5.5;                                       // nền trên, sàn hiên (mặt thế giới); bán kính chặn lòng tháp
  const fe = A.frame(OX, OZ, PI / 2);            // hệ của KHÁM: +z cục bộ = đông (mặt tượng), +x cục bộ = bắc. Nội thất và tượng dựng trong hệ này
  const ex = (z, x = 0) => fe.X(x, z), ez = (z, x = 0) => fe.Z(x, z);   // (z = ra phía đông, x = sang bắc) → thế giới
  const SITE = { ox: OX, oz: OZ, floor: FT, r: RB, bbox: [OX - RB, OX + RB, OZ - RB, OZ + RB], url: 'assets/mo-hinh/thap-duoc-su.glb', urlLo: 'assets/mo-hinh/thap-duoc-su-nhe.glb', anh8k: 'assets/mo-hinh/thap-duoc-su-8k.webp' }; // anh8k: riêng ảnh bề mặt 8192 px, máy tính chạy mượt mới tải thêm (xem "nâng ảnh" cuối file)
  if (NEN.length !== NEN_N * NEN_N || CAN.length % 3) throw new Error('bảng đo của Tháp Dược Sư hỏng');
  // khám: lưng 3,68; tượng 4,25; hai cột 5,2; bàn thờ ngoài cột 5,55…5,95; bồ đoàn 6,6
  const KZ0 = 3.68, KZ1 = 5.05, KW = 0.78, KY1 = 4.42 - LUN, TZC = 4.25, BZ0 = 5.5, BZ1 = 5.92, BH = 0.72, CZ1 = 6.62;
  const maroon = 0x7a2418;

  // ---------- dọn nút dẫn đường / chỗ đứng cũ nằm trong chân tháp ----------
  const inFoot = (x, z, m = 0.6) => Math.hypot(x - OX, z - OZ) < RB + m;
  G.nav.nodes = G.nav.nodes.filter((n) => !inFoot(n.x, n.z)); G.nav.built = false;
  for (const k of Object.keys(G.spots || {})) { const a = G.spots[k]; if (Array.isArray(a)) for (let i = a.length - 1; i >= 0; i--) if (a[i] && inFoot(a[i].x, a[i].z)) a.splice(i, 1); }

  // ---------- vật cản: bảng CAN (lan can, vách nền, mép vực) + lòng tháp + bàn thờ ----------
  for (let i = 0; i < CAN.length; i += 3) col.circle(OX + CAN[i] / 100, OZ + CAN[i + 1] / 100, CAN[i + 2] / 100, 'dst');
  col.circle(OX, OZ, RLOI, 'dst');
  col.box(ex(BZ0), ez(0, 0.62), ex(BZ1), ez(0, -0.62), 'altar');

  // ---------- độ cao: nội suy song tuyến trên lưới NEN; ngoài chân tháp trả null để mặt vườn lo ----------
  const HN = new Float32Array(NEN.length);
  for (let i = 0; i < HN.length; i++) HN[i] = Math.max(0, NEN_ABC.indexOf(NEN[i])) * NEN_NAC;
  const caoNen = (lx, lz) => {
    const fx = (lx + NEN_NUA) / NEN_BUOC, fz = (lz + NEN_NUA) / NEN_BUOC, m = NEN_N - 1;
    if (!(fx >= 0 && fz >= 0 && fx <= m && fz <= m)) return null;
    const i = Math.min(m - 1, fx | 0), j = Math.min(m - 1, fz | 0), u = fx - i, v = fz - j, k = j * NEN_N + i;
    const hh = (HN[k] * (1 - u) + HN[k + 1] * u) * (1 - v) + (HN[k + NEN_N] * (1 - u) + HN[k + NEN_N + 1] * u) * v - LUN;
    return hh > 0.01 ? hh : null;
  };
  A.floors.push((x, z) => caoNen(x - OX, z - OZ));

  // ---------- máy quay: thân tháp, mái tầng một, hai khối nền chắn tia ngắm ----------
  const blk = (r, y0, y1) => G.cam.blockers.push(new THREE.Box3(new THREE.Vector3(OX - r, y0, OZ - r), new THREE.Vector3(OX + r, y1, OZ + r)));
  blk(5.25, 0, CAO); blk(6.0, 4.45, 8.2); blk(4.9, 0, FT - 0.05); blk(8.0, 0, 1.3);

  // ---------- khám thờ ở gian giữa mặt đông: lưng, hai vách bên, trần; bệ sen thấp; tượng; bàn thờ và bồ đoàn ở vòng nền trên ----------
  const T = A.locals(), g0 = W.glows.length, s0 = (W.smokeSpots || []).length;
  boxMM(T.S, -KW - 0.04, FH, KZ0 - 0.05, KW + 0.04, KY1, KZ0, 0x5e1a12);                                       // lưng khám (che cửa tháp)
  boxMM(T.S, -KW + 0.08, FH + 0.22, KZ0, KW - 0.08, FH + 0.28, KZ0 + 0.02, C.gold); boxMM(T.S, -KW + 0.08, KY1 - 0.26, KZ0, KW - 0.08, KY1 - 0.2, KZ0 + 0.02, C.gold);
  for (const s of [-1, 1]) { boxMM(T.S, s * KW, FH, KZ0 - 0.05, s * (KW + 0.04), KY1, KZ1, 0x4a1a14); boxMM(T.S, s * (KW - 0.02), FH + 0.22, KZ0, s * KW, FH + 0.28, KZ1, C.goldD); }
  boxMM(T.S, -KW - 0.1, KY1, KZ0 - 0.05, KW + 0.1, KY1 + 0.06, 5.62, 0x3a1410);                                // trần khám, vươn ra tới sát mép mái
  boxMM(T.S, -KW - 0.06, KY1 - 0.2, KZ1 - 0.04, KW + 0.06, KY1, KZ1 + 0.03, 0x5a2418); boxMM(T.S, -KW + 0.1, KY1 - 0.16, KZ1 + 0.03, KW - 0.1, KY1 - 0.06, KZ1 + 0.045, C.gold); // diềm trước khám
  boxMM(T.S, -0.62, FH, TZC - 0.5, 0.62, FH + 0.12, TZC + 0.5, maroon); boxMM(T.S, -0.66, FH + 0.12, TZC - 0.54, 0.66, FH + 0.16, TZC + 0.54, C.gold); // bệ thấp
  const sy = FH + 0.16, SS = O.tiLe || 0.55;
  const solo = SOLO ? { G: U.batch(), L: U.batch() } : null, gF = W.glows.length;                              // solo: tượng dựng bằng mã thành lưới riêng để bộ tải tượng quét ẩn được
  A.putFigure(solo || T, FIG, 0, sy, TZC, SS);
  const figGlows = W.glows.slice(gF);
  glow(0, sy + 1.05, TZC + 0.25, 2.3, O.sang || [0.62, 0.8, 1.0], false);                                      // quầng sáng trong khám (mặc định: màu lưu ly)
  const hallGlow = W.glows[W.glows.length - 1];
  boxMM(T.S, -0.6, FT, BZ0, 0.6, FT + BH, BZ1, maroon); boxMM(T.S, -0.64, FT + BH, BZ0 - 0.03, 0.64, FT + BH + 0.05, BZ1 + 0.03, C.gold); boxMM(T.S, -0.5, FT + 0.14, BZ1, 0.5, FT + BH - 0.12, BZ1 + 0.02, C.goldD);
  A.bowlAt(T, 0, FT + BH + 0.05, (BZ0 + BZ1) / 2, 0.9); A.candleAt(T, -0.42, FT + BH + 0.05, (BZ0 + BZ1) / 2); A.candleAt(T, 0.42, FT + BH + 0.05, (BZ0 + BZ1) / 2);
  A.cushion(T, 0, FT, CZ1, true);
  A.flush(T, fe); A.toWorldFx(fe, g0, s0);
  glow(OX, 39.3, OZ, 3.2, [1, 0.82, 0.45], true);                                                              // đốm sáng ở quả cầu vàng trên chóp tháp (đêm tháp chỉ còn là bóng tối, cần một điểm sáng để nhận ra đỉnh)
  const alt = { x: ex(TZC), z: ez(TZC) };
  const tuong = new THREE.Group(); tuong.name = 'dienPhu:' + CHU;
  if (solo) {
    for (const [B, mat, o] of [[solo.G, G.mats.gold, { cast: false, receive: true }], [solo.L, G.mats.lantern, { cast: false, receive: false }]]) {
      if (!B.list.length) continue;
      for (const g of B.list) g.applyMatrix4(fe.mat);
      const m = B.mesh(mat, o); m.name = 'dienPhu:' + CHU; tuong.add(m);
    }
    scene.add(tuong);
  }
  W.ext = W.ext || {};
  const seat = { x: alt.x, y: sy, z: alt.z, yaw: fe.yaw };
  const D = (W.ext[EXT] = SOLO ? { statue: tuong, hall: CHU, seat, glows: figGlows, hallGlow, credit: null, creditHall: null, cao: O.cao || 1.7 } : Object.assign(W.ext[EXT] || {}, { hall: CHU, seat, creditHall: null })); // cao: tượng quét thu lại cho vừa khám (cao 2,03 m)
  { // bia tên bên chân bậc đông, mặt chữ quay về đông (bản quét không có chỗ phẳng nào trông thấy được để treo biển). Hình ở toạ độ thế giới nên gom riêng một lưới
    const x = OX + 13.4, z = OZ - 6.3, B = U.batch(); // phía bắc trụ Nhật Quang (19-duoc-su-vien.js đặt hai trụ ở z ±3,5)
    box(B, x, 0.2, z, 0.74, 0.4, 2.3, C.stoneD); box(B, x, 1.05, z, 0.32, 1.3, 2.0, C.stone); box(B, x, 1.78, z, 0.52, 0.16, 2.3, C.stoneD);
    addSign(BIA, 1.8, 1.0, x + 0.17, 1.05, z, PI / 2, { ppu: 260, bg1: '#5a4a3a', bg2: '#3e3226', fg: '#f3e3c3' });
    col.box(x - 0.38, z - 1.16, x + 0.38, z + 1.16, 'stele');
    const m = B.mesh(G.mats.vc, { cast: true, receive: true }); m.name = 'dst:bia'; scene.add(m);
  }

  // ---------- nút dẫn đường (17-dien-phu.js thêm vào đồ thị) và chỗ đứng cho khách ----------
  // Bốn bậc: chân bậc (13,45), chiếu nghỉ (10,4), đầu bậc trên vòng nền (6,35). Vòng nền trên: 16 nút mỗi 22,5° ở bán kính 6,35 (dây cung giữa hai nút kề nhau
  // không chạm vòng chặn lòng tháp 5,5 lẫn lan can ngoài). Nút nào rơi vào vật cản thì bỏ.
  const NW = (dx, dz, id) => ({ x: OX + dx, z: OZ + dz, id });
  const nodes = [];
  for (const [cx, cz, ten] of [[1, 0, 'Dong'], [0, 1, 'Nam'], [-1, 0, 'Tay'], [0, -1, 'Bac']]) { nodes.push(NW(cx * 13.45, cz * 13.45, 'dst' + ten), NW(cx * 10.4, cz * 10.4, 'dstNghi' + ten), NW(cx * 8.5, cz * 8.5)); }
  for (let k = 0; k < 16; k++) { const a = (k / 16) * TAU, r = k ? 6.35 : 6.8; nodes.push(NW(Math.cos(a) * r, Math.sin(a) * r, k === 0 ? CHU + 'Door' : undefined)); } // nút đông lùi ra 6,8: bàn thờ chiếm tới 5,92
  nodes.push(NW(CZ1 + 0.1, 0.9, CHU + 'In'));
  const ok = nodes.filter((n) => !col.hit(n.x, n.z, 0.4));
  const spots = [[6.5, -1.0], [6.5, 1.0], [10.4, 0.7]].map(([dx, dz]) => ({ x: OX + dx, z: OZ + dz, yaw: U.yawTo(OX + dx, OZ + dz, alt.x, alt.z) }));
  const h = {
    id: CHU, title: TEN, extra: [], lamp: [ex(4.7), FH + 1.5, ez(4.7)], lampK: 0.45,                // đèn điểm dùng chung của 17: trong khám, trước tượng
    cushion: { x: ex(CZ1), z: ez(CZ1), y: FT + 0.16, yaw: U.yawTo(ex(CZ1), ez(CZ1), alt.x, alt.z) }, altar: alt,
    front: { x: OX + 13.6, z: OZ },                                                                                                  // điểm "Lễ Dược Sư": dưới sân, ngay chân bậc đông
    nodes: ok, spots,
    cam: { pos: [ex(9.8, 0.3), FT + 1.85, ez(9.8, 0.3)], look: [ex(TZC, -0.8), sy + SS * 1.45, ez(TZC, -0.8)] },                      // trên bậc đông, sau lưng người lễ hơn 3 m (gần hơn 2 m thì game ẩn nhân vật), tia ngắm lọt dưới mép mái (cao 4,44 ở bán kính 6,1); nhìn lệch phải cho tượng nằm bên trái bảng
    camP: { pos: [ex(10.2), FT + 1.3, ez(10.2)], look: [ex(TZC), FT - 0.2, ez(TZC)] },                                                // màn hình dọc hẹp: đứng ở chiếu nghỉ nhìn lên khám
  };

  // =====================================================================
  //  BẢN DỰNG TẠM bằng khối (hiện ngay; ẩn khi mô hình tải xong; ở lại nếu tải lỗi): hai cấp nền, bốn bậc, thân bát giác chín tầng, chóp
  // =====================================================================
  const standIn = new THREE.Group(); standIn.name = 'dst:tam';
  {
    const SB = U.batch(), FB = U.batch(), DA = 0xd8d4cc, TUONG = 0xc9a574, NGOI = 0x4b5059, GO = 0x8a3a2e, VANG = 0xc9a23a, o8 = { r: [0, PI / 8, 0] };
    const R8 = (a) => a / Math.cos(PI / 8);
    cyl(FB, 0, 0.73, 0, R8(11.2), R8(11.2), 1.46, DA, 8, o8); cyl(FB, 0, 1.87, 0, R8(7.1), R8(7.1), 0.84, DA, 8, o8);             // nền dưới, nền trên
    for (let k = 0; k < 6; k++) { // bốn bậc: sáu cấp từ chân bậc (12,75) lên đầu bậc (7,05)
      const a0 = k / 6, a1 = (k + 1) / 6, d = (a) => 12.75 - a * 5.7, y = FT * (k + 0.6) / 6, w = k < 2 ? 1.2 : 2.3;
      for (const s of [-1, 1]) { boxMM(FB, s * d(a1), 0, -w, s * d(a0), y, w, DA); boxMM(FB, -w, 0, s * d(a1), w, y, s * d(a0), DA); }
    }
    cyl(SB, 0, FH + 1.0, 0, R8(3.6), R8(3.6), 2.0, TUONG, 8, o8);                                                                // tầng một (lõi)
    for (let k = 0; k < 8; k++) { const a = PI / 8 + k * PI / 4; cyl(SB, Math.sin(a) * R8(5.2), FH + 1.0, Math.cos(a) * R8(5.2), 0.11, 0.12, 2.0, GO, 6); }
    cyl(SB, 0, 5.0, 0, R8(4.0), R8(6.1), 1.2, NGOI, 8, o8);                                                                      // mái tầng một
    for (let k = 1; k < 9; k++) { const y = 5.6 + (k - 1) * 3.72, r = 3.75 - k * 0.07; cyl(SB, 0, y + 1.2, 0, R8(r), R8(r), 2.4, TUONG, 8, o8); cyl(SB, 0, y + 3.0, 0, R8(r + 0.2), R8(r + 1.9), 1.2, NGOI, 8, o8); }
    cyl(SB, 0, 37.2, 0, 0.4, R8(3.2), 3.6, NGOI, 8, o8); cyl(SB, 0, 39.2, 0, 0.45, 0.45, 0.7, VANG, 8); cyl(SB, 0, 40.8, 0, 0.05, 0.2, 2.4, VANG, 6);
    const mv = (B, o) => { if (!B.list.length) return; const m = B.mesh(G.mats.vc, o); m.name = 'dst:tam'; m.position.set(OX, 0, OZ); m.matrixAutoUpdate = false; m.updateMatrix(); standIn.add(m); };
    mv(SB, { cast: true, receive: true }); mv(FB, { cast: false, receive: true });
  }
  scene.add(standIn);

  // =====================================================================
  //  ĐÈN ĐÊM (2026-12-01) — chủ chùa: "tối đến tháp địa tạng tối om ko có đèn sáng, thêm đèn nhé"
  //  Tháp là bản quét, đêm chỉ còn ánh trăng nên thành một khối đen. Thêm ba thứ, không dùng đèn thật của three (thêm đèn thật là mọi vật liệu trong cảnh phải tính thêm):
  //    1. ĐÈN LỒNG VÀNG treo dưới 72 đầu đao (chín tầng mái × tám góc) và tám đèn đặt trên trụ góc lan can nền trên: thân đèn dùng G.mats.lantern (tự sáng hơn khi về đêm),
  //       mỗi đèn kèm một quầng sáng đêm (W.glows). Màu vàng ấm như quầng sáng trong khám, khác đèn lồng đỏ ngày hội ở sân.
  //    2. ÁNH ĐÈN HẮT LÊN THÁP, tính ngay trong vật liệu của tháp (DEN_FS trong vanGan): mỗi tầng một dãy đèn chạy dưới mép mái (theo hình bát giác, cao dần về đầu đao);
  //       điểm nào của tháp càng gần dãy đèn và càng quay mặt về phía đèn thì càng sáng, màu ảnh chụp nhân với màu đèn. Vách, đấu củng, lan can từng tầng sáng ấm, mặt trên mái
  //       vẫn tối nên tháp hiện rõ từng tầng. Lên đèn theo giờ trong ngày (G.tod.t từ 0,4 tới 0,58, xem chỗ cập nhật tdDem). Ban ngày phần này tắt hẳn (không tính).
  //    3. Vòng thứ mười ở lan can nền trên (tám đèn trụ) soi mặt nền, lan can và đầu bậc.
  //  TANG do tests-local/thap-duoc-su-tools/do-tang.mjs đo trên file mô hình (mét, y của file, tính từ trục tháp): [bán kính đầu đao, cao đầu đao, bán kính mép mái giữa mặt, cao mép mái giữa mặt].
  //  Chỉnh thử trong trình duyệt: __CHUA.world.thapChinTang.van.tdDen (x = độ sáng, y = độ tắt theo khoảng cách (1 / m²), z = trần), tdDenMau (màu đèn).
  // =====================================================================
  const TANG = [[7.11, 5.27, 6.25, 4.75], [6.17, 9.03, 5.41, 8.35], [6.12, 12.33, 5.27, 11.55], [6.02, 15.66, 5.19, 14.85], [5.91, 18.95, 5.13, 18.05], [5.83, 22.25, 5.03, 21.45], [5.75, 25.5, 4.91, 24.65], [5.61, 28.82, 4.81, 27.95], [5.47, 32.1, 4.67, 31.25]];
  const DEN_MAU = [1.0, 0.72, 0.34], DEN_THAN = 0xf2b24a, TRU_R = 7.5, TRU_Y = 2.98 - LUN; // trụ góc lan can nền trên: bán kính tâm trụ, mặt trên trụ
  const den = new THREE.Group(); den.name = 'dst:den'; den.visible = false; // hiện cùng mô hình (bản dựng tạm có mái ở độ cao khác, đèn sẽ lơ lửng)
  {
    const SB = U.batch(), LBB = U.batch(), SD = 0.6, DAY = 0.22;
    for (const [rT, yT] of TANG) for (let k = 0; k < 8; k++) {
      const a = PI / 8 + k * PI / 4, r = rT - 0.22, x = OX + Math.cos(a) * r, z = OZ + Math.sin(a) * r, yTop = yT - LUN - 0.12;
      box(SB, x, yTop - DAY / 2, z, 0.025, DAY, 0.025, 0x2a1a10);                 // dây treo
      lanternInto(SB, LBB, x, yTop - DAY - 0.27 * SD, z, SD, DEN_THAN, DEN_MAU);  // thân đèn + hai vành + tua + quầng sáng đêm
    }
    for (let k = 0; k < 8; k++) { // đèn đặt trên tám trụ góc lan can nền trên
      const a = PI / 8 + k * PI / 4, x = OX + Math.cos(a) * TRU_R, z = OZ + Math.sin(a) * TRU_R, s = 0.5;
      cyl(SB, x, TRU_Y + 0.05, z, 0.085, 0.11, 0.14, C.stoneD, 8);                // đế đá (lún 2 cm vào đầu trụ)
      lanternInto(SB, LBB, x, TRU_Y + 0.12 + 0.3 * s, z, s, DEN_THAN, DEN_MAU);
    }
    for (const [B, mat] of [[SB, G.mats.vc], [LBB, G.mats.lantern]]) { if (!B.list.length) continue; const m = B.mesh(mat, { cast: false, receive: false }); m.name = 'dst:den'; den.add(m); }
  }
  scene.add(den);

  // =====================================================================
  //  MÔ HÌNH: tải sau khi game chạy; lỗi thì giữ bản tạm
  // =====================================================================
  const CREDIT = {
    text: 'Toà tháp là bản quét 3D "Dasheng Tower (大聖塔)" của Metazeon trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (bỏ nền sân và cây quanh tháp, mở gian giữa mặt đông để đặt khám thờ, giảm số mặt, thu nhỏ và làm nét ảnh bề mặt, dựng ở một nửa cỡ thật).',
    href: 'https://sketchfab.com/3d-models/dasheng-tower-a48f83ca59ef4714abb0959c4e0eb578',
    licence: 'https://creativecommons.org/licenses/by/4.0/',
  };
  const V = (W.thapDuocSu = W.thapChinTang = { chu: CHU, site: SITE, state: 'idle', url: SITE.url, error: null, tris: 0, tries: 0, next: 3.0, credit: CREDIT, mesh: null, standIn, show: null, heightAt: caoNen });
  let Loader = null, Decoder = null, now = 0;
  const pickUrl = () => { // theo máy, KHÔNG theo cờ lowQ / G.quality.low (xem ghi chú "làm nét tháp" ở đầu file): hai file cùng số mặt, bản nét chỉ tốn thêm bộ nhớ ảnh
    const cap = G.renderer && G.renderer.capabilities;
    return (G.isTouch || !(cap && cap.maxTextureSize >= 4096) || !!(navigator.connection && navigator.connection.saveData)) ? SITE.urlLo : SITE.url;
  };
  // ---------- vân chi tiết khi nhìn gần ----------
  // Nhân màu ảnh chụp với 1 + k·(2t − 1), t = ảnh xám "độ chi tiết" vân đá của 19-be-mat.js (0,5 = giữ nguyên màu), chiếu ba phương theo toạ độ thế giới (mét)
  // để mặt chéo của tháp bát giác không bị kéo sọc. Hai lớp: lớp to (một ô ảnh 1,3 m: loang ố, rỗ đá; nhạt thôi kẻo đá trắng thành bẩn) và lớp nhỏ
  // (0,4 m: hạt mịn khi đứng sát). Máy cảm ứng (TD_NHE) chỉ tính lớp nhỏ: ba lần đọc ảnh thay vì sáu.
  // Ảnh vân chưa tải, tải lỗi hoặc máy bật tiết kiệm dữ liệu: t = 0,5 → tháp y như không có lớp này. Máy cảm ứng đang tụt khung hình: tắt (tdOn = 0).
  // Chỉnh thử ngay trong trình duyệt: __CHUA.world.thapChinTang.van (tdK = độ đậm hai lớp, tdO = 1 / cỡ ô, tdXa = [gần, xa] của lớp to rồi lớp nhỏ, mét).
  const xam = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); xam.needsUpdate = true;
  const VAN = { tdOn: { value: 1 }, tdO: { value: new THREE.Vector2(1 / 1.3, 1 / 0.4) }, tdK: { value: new THREE.Vector2(0.2, 0.36) }, tdXa: { value: new THREE.Vector4(7, 34, 2.5, 13) }, tdNet: { value: new THREE.Vector4(1.7, 1.7, 0.15, 0.7) } };
  // ánh đèn đêm (xem "ĐÈN ĐÊM" ở trên): tdDem = 0…1 theo giờ; tdDen = (độ sáng, độ tắt theo khoảng cách 1 / m², trần); tdTruc = chân trục tháp (thế giới);
  // tdTang[i] = (bán kính, cao) của dãy đèn tầng i ở giữa mặt rồi ở góc bát giác, đã lùi vào 0,35 m và hạ 0,3 m so với mép mái (đèn nằm dưới mái); phần tử cuối = vòng đèn trụ lan can nền trên.
  VAN.tdDem = { value: 0 }; VAN.tdDen = { value: new THREE.Vector3(1.5, 1.0, 1.25) }; VAN.tdDenMau = { value: new THREE.Vector3(DEN_MAU[0], DEN_MAU[1], DEN_MAU[2]) }; VAN.tdTruc = { value: new THREE.Vector3(OX, 0, OZ) };
  VAN.tdTang = { value: TANG.map(([rT, yT, rM, yM]) => new THREE.Vector4(rM - 0.35, yM - LUN - 0.3, rT - 0.35, yT - LUN - 0.3)).concat([new THREE.Vector4(TRU_R * Math.cos(PI / 8) - 0.1, TRU_Y + 0.3, TRU_R - 0.1, TRU_Y + 0.3)]) };
  const DEN_FS = [
    'if ( tdDem > 0.01 ) {',
    '\tvec3 tdQ3 = vTdP - tdTruc;', // toạ độ so với chân trục tháp
    '\tfloat tdR = max( length( tdQ3.xz ), 1e-3 ); vec2 tdH = tdQ3.xz / tdR;',
    '\tfloat tdGoc = abs( mod( atan( tdQ3.z, tdQ3.x ) + 0.39269908, 0.78539816 ) - 0.39269908 ) / 0.39269908;', // 0 = giữa một mặt bát giác, 1 = góc (đầu đao)
    '\ttdGoc *= tdGoc;',
    '\tfloat tdE = 0.0;',
    '\tfor ( int i = 0; i < TD_TANG; i ++ ) {',
    '\t\tvec2 tdV = mix( tdTang[ i ].xy, tdTang[ i ].zw, tdGoc );', // (bán kính, cao) của dãy đèn tầng này ở phương vị của điểm đang tô
    '\t\tvec3 tdL = vec3( tdH.x * ( tdV.x - tdR ), tdV.y - tdQ3.y, tdH.y * ( tdV.x - tdR ) );',
    '\t\tfloat tdD2 = dot( tdL, tdL );',
    '\t\tfloat tdNL = max( dot( normal, normalize( ( viewMatrix * vec4( tdL, 0.0 ) ).xyz + vec3( 1e-6 ) ) ), 0.0 );',
    '\t\ttdE += ( 0.2 + 0.8 * tdNL ) / ( 1.0 + tdD2 * tdDen.y );',
    '\t}',
    '\ttotalEmissiveRadiance += diffuseColor.rgb * tdDenMau * ( tdDem * tdDen.x * min( tdE, tdDen.z ) * mix( 0.75, 1.0, tdGoc ) );',
    '}',
  ].join('\n');
  // tdNet (2026-12-01) — LÀM NÉT RIÊNG ẢNH BỀ MẶT CỦA THÁP ngay trong shader (unsharp mask), không đụng tới phần còn lại của chùa. Đọc ảnh thêm một lần ở bậc mip mờ hơn tdNet.y bậc,
  // rồi đẩy màu ra xa bản mờ ấy (độ lệch chặn ở ±tdNet.z, tính trong không gian căn bậc hai cho gần với mắt nhìn). Bậc mip đi theo cỡ điểm ảnh trên màn hình nên bộ lọc tự co giãn theo
  // khoảng cách: đứng xa hay gần đều nét lên ở cỡ 2–3 điểm màn hình. tdNet.x = độ mạnh khi ảnh đang bị thu nhỏ (nhìn từ vườn, từ sân); tdNet.w = độ mạnh khi ảnh đã bị phóng to
  // (đứng sát tường: không còn chi tiết nào để lấy thêm, chỉ tăng tương phản cỡ vài điểm ảnh của ảnh chụp cho bớt bệt). WebGL1: chỉ có phần thu nhỏ (không có textureLod).
  const MAP_FS = [
    '#ifdef USE_MAP',
    '\tvec4 sampledDiffuseColor = texture2D( map, vMapUv );',
    '\tif ( tdNet.x > 0.001 || tdNet.w > 0.001 ) {',
    '#if __VERSION__ >= 300',
    '\t\tvec2 tdS = vec2( textureSize( map, 0 ) ), tdX = dFdx( vMapUv * tdS ), tdY = dFdy( vMapUv * tdS );',
    '\t\tfloat tdLam = 0.5 * log2( max( min( dot( tdX, tdX ), dot( tdY, tdY ) ), 1e-8 ) );', // bậc mip theo trục ngắn của vết điểm ảnh (như lọc xiên); âm = ảnh đang bị phóng to
    '\t\tvec3 tdB = textureLod( map, vMapUv, max( tdLam, 0.0 ) + tdNet.y ).rgb;',
    '\t\tfloat tdG = mix( tdNet.x, tdNet.w, clamp( - tdLam, 0.0, 1.0 ) );',
    '#else',
    '\t\tvec3 tdB = texture2D( map, vMapUv, tdNet.y ).rgb;',
    '\t\tfloat tdG = tdNet.x;',
    '#endif',
    '\t\tvec3 tdA = sqrt( max( sampledDiffuseColor.rgb, vec3( 0.0 ) ) );',
    '\t\ttdA = clamp( tdA + tdG * clamp( tdA - sqrt( max( tdB, vec3( 0.0 ) ) ), - tdNet.z, tdNet.z ), 0.0, 1.0 );',
    '\t\tsampledDiffuseColor.rgb = tdA * tdA;',
    '\t}',
    '\tdiffuseColor *= sampledDiffuseColor;',
    '#endif',
  ].join('\n');
  const VAN_FS = [
    'if ( tdOn > 0.001 ) {',
    '\tfloat tdD = length( vViewPosition );',
    '\tvec2 tdF = tdOn * tdK * ( 1.0 - vec2( smoothstep( tdXa.x, tdXa.y, tdD ), smoothstep( tdXa.z, tdXa.w, tdD ) ) );',
    '\tfloat tdL = length( vTdN ); vec3 tdW = tdL > 1e-4 ? abs( vTdN ) / tdL : vec3( 0.0, 1.0, 0.0 );',
    '\ttdW *= tdW; tdW *= tdW; tdW /= tdW.x + tdW.y + tdW.z;',
    '\tvec3 tdP = vTdP * tdO.x, tdQ = vTdP * tdO.y + 3.7;',
    '#ifdef TD_NHE',
    '\tfloat td1 = 0.5;',
    '#else',
    '\tfloat td1 = tdW.x * texture2D( tdDa, tdP.zy ).r + tdW.y * texture2D( tdDa, tdP.xz ).r + tdW.z * texture2D( tdDa, tdP.xy ).r;',
    '#endif',
    '\tfloat td2 = tdW.x * texture2D( tdDa, tdQ.zy ).r + tdW.y * texture2D( tdDa, tdQ.xz ).r + tdW.z * texture2D( tdDa, tdQ.xy ).r;',
    '\tdiffuseColor.rgb *= ( 1.0 + tdF.x * ( 2.0 * td1 - 1.0 ) ) * ( 1.0 + tdF.y * ( 2.0 * td2 - 1.0 ) );',
    '}',
  ].join('\n');
  function vanGan(mat) {
    const BM = typeof beMat === 'function' ? beMat(G) : G.beMat;
    const da = (BM && BM.uni && BM.uni.bmDa) || { value: xam }; // dùng chung bản ghi uniform với 19-be-mat.js: ảnh tải xong là tháp có vân theo
    mat.onBeforeCompile = (sh) => {
      const vs = sh.vertexShader, fs = sh.fragmentShader;
      if (vs.indexOf('#include <project_vertex>') < 0 || fs.indexOf('#include <color_fragment>') < 0 || fs.indexOf('vViewPosition') < 0 && fs.indexOf('#include <lights_lambert_pars_fragment>') < 0) return; // chương trình lạ: để nguyên
      Object.assign(sh.uniforms, VAN, { tdDa: da });
      sh.vertexShader = vs.replace('#include <common>', '#include <common>\nvarying vec3 vTdP;\nvarying vec3 vTdN;')
        .replace('#include <project_vertex>', '#include <project_vertex>\n\tvTdP = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz; vTdN = mat3( modelMatrix ) * objectNormal;');
      sh.fragmentShader = (G.isTouch ? '#define TD_NHE\n' : '') + '#define TD_TANG ' + VAN.tdTang.value.length + '\n' + fs.replace('#include <common>', '#include <common>\nvarying vec3 vTdP;\nvarying vec3 vTdN;\nuniform float tdOn; uniform vec2 tdO; uniform vec2 tdK; uniform vec4 tdXa; uniform vec4 tdNet; uniform sampler2D tdDa;\nuniform float tdDem; uniform vec3 tdDen; uniform vec3 tdDenMau; uniform vec3 tdTruc; uniform vec4 tdTang[ TD_TANG ];')
        .replace('#include <map_fragment>', MAP_FS)
        .replace('#include <color_fragment>', '#include <color_fragment>\n' + VAN_FS)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + DEN_FS);
    };
    mat.customProgramCacheKey = () => 'thap-van-3' + (G.isTouch ? '-nhe' : '');
    return mat;
  }
  const vanBat = () => { VAN.tdOn.value = (G.isTouch && G.quality && G.quality.low) ? 0 : 1; };
  vanBat(); if (G.events && G.events.on) G.events.on('quality:low', vanBat);
  function place(gltf) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const size = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
    // file đã đúng cỡ (25,7 × 42 × 25,7 m): lệch quá 0,6 m nghĩa là file sai, thà giữ bản tạm còn hơn lệch với bảng vật cản
    if (!(Math.abs(size.x - 2 * RB) < 0.6 && Math.abs(size.z - 2 * RB) < 0.6 && Math.abs(size.y - CAO) < 0.6)) throw new Error('mô hình sai cỡ: ' + [size.x, size.y, size.z].map((v) => v.toFixed(2)).join(' × '));
    const aniso = Math.min(16, G.renderer.capabilities.getMaxAnisotropy()); // mái và nền nhìn rất xiên: lọc xiên cao nhất máy cho
    const old = new Set(), mats = new Map(); let tris = 0, coAnh = 0;
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      const src = Array.isArray(o.material) ? o.material[0] : o.material;
      if (src) old.add(src);
      if (!mats.has(src)) { // ảnh chụp đã có sẵn sáng tối: tô Lambert theo pháp tuyến mịn của file, hai mặt (gian đã mở nhìn thấy mặt trong của mái)
        const map = src && src.map; if (map) { map.anisotropy = aniso; map.needsUpdate = true; coAnh++; }
        mats.set(src, vanGan(new THREE.MeshLambertMaterial({ map: map || null, color: map ? 0xffffff : 0xb9b2a4, side: THREE.DoubleSide, flatShading: !o.geometry.attributes.normal })));
      }
      o.material = mats.get(src); o.castShadow = true; o.receiveShadow = true;
    });
    if (tris < 1000) throw new Error('mô hình quá ít mặt: ' + tris);
    if (!coAnh) throw new Error('mô hình không có ảnh bề mặt');
    for (const m of old) m.dispose();                                              // vật liệu PBR của file (ảnh giữ lại, đã chuyển sang vật liệu mới)
    const hold = new THREE.Group(); hold.name = 'dst:mo-hinh'; hold.position.set(OX - TRUC[0], -LUN, OZ - TRUC[1]); hold.add(root);
    scene.add(hold); hold.updateMatrixWorld(true);
    hold.traverse((o) => { o.matrixAutoUpdate = false; });
    V.mesh = hold; V.tris = Math.round(tris); V.van = VAN; V.mats = [...mats.values()];
    V.show = (model) => { hold.visible = !!model; standIn.visible = !model; den.visible = !!model; D.creditHall = model ? CREDIT : null; try { G.renderer.shadowMap.needsUpdate = true; } catch (e) { /* bỏ qua */ } };
    V.show(true);
  }
  async function load() {
    V.state = 'loading'; V.tries++;
    try {
      if (!Loader || !Decoder) {
        try {
          const [L, M] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]);
          Loader = L.GLTFLoader; Decoder = M.MeshoptDecoder || M.default;
        } catch (e) { V.tries = 99; throw e; }
        if (!Loader || !Decoder || Decoder.supported === false) { V.tries = 99; throw new Error(Loader && Decoder ? 'trình duyệt không chạy được WebAssembly (MeshoptDecoder không dùng được)' : 'addon không có GLTFLoader / MeshoptDecoder'); }
      }
      V.url = (V.tries > 1 && V.url === SITE.url) ? SITE.urlLo : pickUrl(); // lần thử lại: bản nét hỏng thì lùi về bản nhẹ
      const loader = new Loader(); loader.setMeshoptDecoder(Decoder);
      const gltf = await loader.loadAsync(V.url);
      try { place(gltf); } catch (e) { V.tries = 99; throw e; }
      V.state = 'ready'; V.error = null;
    } catch (e) {
      V.error = (e && e.message) || String(e);
      if (V.tries < 2) { V.state = 'idle'; V.next = now + 45; }
      else { V.state = 'failed'; console.warn('[tháp chín tầng, ' + TEN + '] không tải được mô hình — giữ bản dựng tạm: ' + V.error); }
    }
  }
  G.onUpdate((dt, t) => {
    now = t || 0;
    VAN.tdDem.value = G.tod ? U.smoothstep(0.4, 0.58, G.tod.t || 0) : 0; // ánh đèn hắt lên tháp: lên đèn từ lúc nắng tắt (giờ 0,4), tới giờ 0,58 — khi trời đã sẫm — là sáng đủ. Không dùng tod.night: nó lên chậm, giờ 0,6 mới được một phần tư mà tháp đã đen
    if (V.state !== 'idle' || now < V.next) return;
    const conn = navigator.connection;
    if (conn && conn.saveData) { const P = G.player; if (!P || !P.pos || Math.hypot(P.pos.x - OX, P.pos.z - OZ) > 60) return; } // tiết kiệm dữ liệu: chỉ tải khi tới gần
    load();
  }, 57);

  // ---------- nâng ảnh bề mặt lên 8192 px (2026-12-01, chủ chùa: tháp "vẫn rất mờ") ----------
  // Tháp hiện bằng ảnh 4096 px trước. Trên MÁY TÍNH đang chạy mượt — trang đang được chọn, trung vị thời gian khung dưới 1/50 giây suốt 4 giây, không ở chế độ máy yếu, card nhận ảnh
  // 8192 px, máy báo từ 8 GB RAM, không bật tiết kiệm dữ liệu — thì tải thêm riêng tấm ảnh SITE.anh8k (7,4 MB) rồi thay vào: số điểm ảnh gấp đôi mỗi chiều (1 cm một điểm), đứng trên thềm
  // thấy rõ ngói, đấu củng, hoạ tiết dưới mái. Ảnh 8192 px chiếm chừng 340 MB bộ nhớ đồ hoạ nên máy cảm ứng và máy yếu không dùng. Đẩy ảnh lên card xong, GL không báo lỗi mới thay;
  // thay xong mới huỷ ảnh 4096 px. Hỏng ở bước nào cũng giữ nguyên ảnh đang có. V.nang = { state: 'cho' | 'tai' | 'xong' | 'thoi', px, error }.
  // Lúc đẩy ảnh lên card game khựng MỘT lần chừng nửa giây (đo trên RTX 4060 Ti: 0,48 s). Vì thế không đợi người chơi bấm "Vào chùa": máy mượt thì thay ngay khi còn ở màn chào,
  // lúc ấy khựng không ai thấy; ai vào nhanh quá thì thấy khựng một lần ở mấy giây đầu.
  const NANG = (V.nang = { state: G.isTouch ? 'thoi' : 'cho', px: 0, error: null, t: 0, n: 0 });
  // 2026-12-18: đo bằng TRUNG VỊ thời gian khung trong 4 giây, không phải trung bình: lúc nạp trước ở màn chào (98-nap-truoc.js) các khung khựng vì giải nén mô hình kéo
  // trung bình lên, ảnh 8192 px không được tải ở màn chào mà rơi vào mấy giây đầu sau khi vào chùa (đo: khựng 0,39 s). Máy yếu chạy đều 30 hình/giây thì trung vị vẫn 33 ms → không nâng.
  const khungNang = [];
  // màn chào nạp trước (98-nap-truoc.js) đợi tới khi đã xét ảnh 8192 px ít nhất một lần (và tải xong nếu được nâng), để khỏi khựng sau khi vào chùa
  (G.napGiu = G.napGiu || []).push(() => NANG.state === 'tai' || (NANG.state === 'cho' && !NANG.xet && V.state !== 'failed' && V.state !== 'skipped' && nangDuoc()));
  const nangDuoc = () => {
    const cap = G.renderer.capabilities, conn = navigator.connection;
    return !G.isTouch && cap.maxTextureSize >= 8192 && !(navigator.deviceMemory && navigator.deviceMemory < 8) && !(conn && conn.saveData) && !(G.quality && G.quality.low) && V.url === SITE.url;
  };
  function nangTai() {
    NANG.state = 'tai';
    const thoi = (vi) => { NANG.state = 'thoi'; NANG.error = vi; };
    let ld = null;
    try { ld = new THREE.ImageBitmapLoader(); } catch (e) { thoi('trình duyệt không có ImageBitmapLoader'); return; }
    ld.load(SITE.anh8k, (bmp) => {
      try {
        const cu = V.mats && V.mats[0] && V.mats[0].map;
        if (!cu || !bmp || !(bmp.width >= 8192)) { thoi('ảnh 8192 px hỏng hoặc tháp chưa có ảnh'); return; }
        const t = new THREE.Texture(bmp); // cùng mọi thiết lập với ảnh đang dùng (ảnh của GLTFLoader: không lật, sRGB, có mip)
        t.flipY = cu.flipY; t.colorSpace = cu.colorSpace; t.wrapS = cu.wrapS; t.wrapT = cu.wrapT; t.magFilter = cu.magFilter; t.minFilter = cu.minFilter; t.generateMipmaps = cu.generateMipmaps;
        t.anisotropy = cu.anisotropy; t.channel = cu.channel; t.premultiplyAlpha = cu.premultiplyAlpha; t.unpackAlignment = cu.unpackAlignment;
        t.offset.copy(cu.offset); t.repeat.copy(cu.repeat); t.center.copy(cu.center); t.rotation = cu.rotation; t.matrixAutoUpdate = cu.matrixAutoUpdate; t.matrix.copy(cu.matrix);
        t.name = 'thap:anh-8k'; t.needsUpdate = true;
        const gl = G.renderer.getContext(); let ok = false;
        try { for (let i = 0; i < 16 && gl.getError() !== gl.NO_ERROR; i++); G.renderer.initTexture(t); ok = gl.getError() === gl.NO_ERROR && !gl.isContextLost(); } catch (e) { ok = false; }
        if (!ok) { t.dispose(); try { bmp.close && bmp.close(); } catch (e) { /* bỏ qua */ } thoi('card không nhận ảnh 8192 px (thiếu bộ nhớ đồ hoạ)'); return; }
        for (const m of V.mats) if (m.map === cu) m.map = t; // cùng chương trình shader (vẫn có map), không biên dịch lại
        cu.dispose();
        NANG.state = 'xong'; NANG.px = bmp.width; NANG.error = null;
      } catch (e) { thoi((e && e.message) || String(e)); }
    }, undefined, (e) => thoi('không tải được ảnh 8192 px' + (e && e.message ? ': ' + e.message : '')));
  }
  G.onUpdate((dt) => {
    if (NANG.state !== 'cho' || V.state !== 'ready' || document.hidden || (typeof document.hasFocus === 'function' && !document.hasFocus())) { NANG.t = NANG.n = 0; khungNang.length = 0; return; }
    NANG.t += dt; NANG.n++; khungNang.push(dt);
    if (NANG.t < 4) return;
    khungNang.sort((x, y) => x - y);
    const tb = khungNang[khungNang.length >> 1]; NANG.t = NANG.n = 0; khungNang.length = 0; NANG.xet = (NANG.xet || 0) + 1; // trung vị (tên cũ tb); số lần đã xét
    if (!nangDuoc()) { if (V.url !== SITE.url) NANG.state = 'thoi'; return; } // đang dùng bản nhẹ: thôi hẳn; máy yếu / tiết kiệm dữ liệu: cửa sổ sau xét lại
    if (tb < 1 / 50) nangTai();
  }, 58);

  return h;
}
