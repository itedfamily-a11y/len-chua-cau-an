// =====================================================================
//  ĐIỆN ĐỊA TẠNG MỚI (2026-11-30) — lầu bát giác ba tầng mái thay toà điện nhỏ 8 × 8 m
//  Chủ chùa: "Thay đổi điện địa tạng bằng điện GLB này, chỉnh màu sắc điện sao cho phù hợp với màu sắc cổ kính của tàng các", kèm file
//  "Chinese Temple – Sacred Peak Shrine" của ARTEL_3D trên Sketchfab (CC BY 4.0): lầu bát giác ba tầng mái trên nền đá tròn, tám bậc thềm,
//  tầng trệt là hiên cột để trống, hai tầng trên là khối kín. Ảnh bề mặt của file gốc chỉ một màu be.
//
//  CHỖ ĐẶT. Lầu rộng hơn điện cũ nhiều (đĩa nền đường kính 19,3 m) nên không đứng vừa chỗ cũ (x −19,5…−11,5, z −26…−18: sát tường nền cao ở x −11,3
//  và ao sen nhỏ ở x −10,4). Bản đầu (30/11) đặt tâm lầu ở (−21,5; −24), khoảng sân trống giữa hành lang tây và nền cao, mặt chính quay về nam.
//  Cùng ngày, chủ chùa: "Chuyển điện địa tạng sang góc này, xóa hoặc di chuyển hòn non bộ sang khu khác" (ảnh chụp góc TÂY NAM sân trước: nhà xin quẻ, hòn non bộ,
//  hàng chậu mai dọc tường). Lầu dời vào sát góc ấy, tâm (−25,4; 20,1), và xoay cho mặt chính quay về ĐÔNG, ra lối giữa sân — đối xứng với Quan Âm Các ở góc đông nam
//  (17-quan-am-cac.js). Hòn non bộ sang khoảng sân lầu vừa rời đi (12-decor-inside.js). Nhà xin quẻ, tượng Di Lặc, cây hoa sứ giữ nguyên chỗ; chậu mai, ghế đá, đèn đá
//  nằm trong vùng chừa của lầu thì 12-decor-inside.js tự bỏ hoặc xê dịch.
//  Vẫn ngày ấy, chủ chùa: "Mở 1 khu đất rộng cho Địa Tạng Vương Bồ Tát, trang trí khu đất sao cho có ý nghĩa với vị Phật này, cổng làm giống Tàng Kinh Các" → lầu rời
//  sân trước, ra đứng giữa VƯỜN ĐỊA TẠNG mới mở ngoài tường tây (19-dia-tang-vien.js: tường bao, cổng ba gian, lối lát, bia, non bộ, đài minh châu…), tâm (−56; −3,4)
//  lấy từ DT_SITE, mặt chính quay về đông thẳng trục cổng. Góc tây nam sân trước trở lại như trước (ghế đá, đèn đá, bồn hoa, chậu mai do 12-decor-inside.js tự xếp).
//
//  HỆ TOẠ ĐỘ CỤC BỘ (mét): gốc ở tâm lầu trên mặt sân, z ra phía mặt chính, x sang tay trái người đứng trong lầu nhìn ra, y lên; ra thế giới qua
//  fr = A.frame(OX, OZ, YAW), YAW = π/2: thế giới x = OX + z, thế giới z = OZ − x (mặt chính +z → đông, +x → bắc).
//  File mô hình đã ở sẵn hệ này và đúng cỡ (cao 15 m). SỐ ĐO lấy từ hình khối của mô hình (tests-local/dia-tang-dien-tools: phan-tich.mjs, do-dac.mjs), không ước lượng:
//    đĩa nền bán kính 9,63, cao 0,165; nền lầu cao 1,365 (FY); gờ ngưỡng đá dưới hàng cột cao thêm 0,22;
//    hàng cột bát giác, tim cạnh cách tâm 4,73; cửa trước / sau (±z): hai cột giữa cách nhau 2,04 (lọt 1,66 m); hai cửa bên (±x): 1,35 (lọt 0,97 m, người chơi lách được,
//    khách AI không đi lối này); các gian còn lại có lan can thấp giữa cột;
//    bậc trước / sau: đầu bậc z ±5,8, chân bậc ±8,25; hai bậc bên: thềm nhô tới x ±6,83, chân bậc ±9,1; bốn bậc chéo dẫn lên bốn đoạn hiên cụt;
//    dầm quanh hàng cột: mặt dưới ở y 3,81; sàn tầng hai: mặt dưới ở y 5,64; mái dưới vươn tới 6,3 m; đỉnh quả cầu 15,0.
//  BA CHỖ ĐÃ SỬA trong mô hình lúc chuyển đổi (convert-dien.mjs): (1) gỡ tấm trần tầng trệt (trần cũ chỉ cách nền 2,44 m; tượng cao 2,5 m trên bệ 0,33 m),
//  lòng lầu nay thông lên tới sàn tầng hai; (2) mở lan can chắn ngang đầu bốn bậc chính (file gốc chỉ để ngỏ bốn bậc chéo) và vá mặt nền ở đó;
//  (3) bỏ ảnh bề mặt, tô lại từng đỉnh theo bảng màu cổ của Tàng Kinh Các (19-cong-tkc.js: MAU_CO — gỗ 0x642c20, ngói 0x4b5059, bờ mái 0x3a3e46, đá 0x9e998e,
//  vàng đồng 0xa88446) kèm vết loang, vệt nước, bẩn chân, rêu. Màu nằm sẵn trong file (COLOR_0); mô-đun này không tô lại.
//
//  ĐỘ CAO và VẬT CẢN không ghi bằng công thức mà bằng hai bảng đo (khối "bảng đo" dưới đây, do do-dac.mjs ghi): lưới độ cao nền 0,25 m (nội suy song tuyến →
//  tám bậc thềm thành dốc) và các vật cản tròn phủ lan can, cột, vách bậc. Đổi mô hình hay đổi cỡ thì chạy lại do-dac.mjs (nó ghi đè khối ấy).
//
//  Hàm này được 17-dien-phu.js gọi (không có bước khởi động riêng) và trả về bản ghi điện cùng dạng với dien(): { id, title, lamp, cushion, altar, front, nodes, spots, cam, camP }.
//  A = bộ hàm mượn của 17-dien-phu.js: { frame, locals, flush, toWorldFx, floors, cushion, bowlAt, candleAt, vaseAt, putFigure, diaTang }.
//  - Vật cản, độ cao, vùng mái, kính chắn máy quay, nút dẫn đường, nội thất, tượng dựng bằng mã: đặt ngay, không chờ mô hình.
//  - W.ext.diaTang = { statue, hall, seat, glows, hallGlow, credit, creditHall }: 17-dia-tang-quet.js đọc để thay tượng dựng bằng mã bằng mô hình tượng tải về.
//  - Bản dựng tạm bằng khối hiện ngay; mô hình tải sau khi game chạy 2,5 giây (máy bật "tiết kiệm dữ liệu": bản nhẹ, và chỉ khi tới gần 40 m), tải được thì ẩn bản tạm.
//    Hai cỡ: dien-dia-tang.glb (140 nghìn mặt, 0,9 MB) và dien-dia-tang-nhe.glb (70 nghìn mặt, 0,5 MB). File nén meshopt, không pháp tuyến (tô phẳng trong shader).
//  - Trạng thái: W.dienDiaTang = { site, state: 'idle' | 'loading' | 'ready' | 'failed', url, error, tris, credit, show(bool) }.
// =====================================================================
// 2026-11-30 (tối), chủ chùa: "Đổi điện địa tạng và điện dược sư cho nhau" → hai TOÀ đổi chỗ cho nhau, mỗi vườn giữ nguyên vị Phật của mình: lầu bát giác này sang
// vườn Dược Sư làm ĐIỆN DƯỢC SƯ, bảo tháp chín tầng (17-duoc-su-thap.js) sang vườn Địa Tạng làm THÁP ĐỊA TẠNG. Vì thế hàm nhận thêm O (17-dien-phu.js soạn):
//   O = { id, title, bien (chữ trên biển), ext (tên trong W.ext), fig (hàm dựng tượng bằng mã), solo (true: tượng thành lưới riêng cho bộ tải tượng quét ẩn được),
//         tiLe (cỡ tượng dựng bằng mã), site: { ox, oz } }. Không có O: Địa Tạng ở chỗ ghi trong DT_SITE như trước. Tên file và tên hàm giữ nguyên cho khỏi xáo trộn.
// 2026-12-09: thêm O.mai(mat) (không bắt buộc): gọi một lần với vật liệu của toà mô hình trước lần vẽ đầu; điện Dược Sư dùng để đổi ngói xám sang ngói lưu ly
// (duocSuMaiLuuLy, 19-duoc-su-tam-ton.js). Tượng Dược Sư nay cũng solo (lưới riêng) để tượng mô hình thay vào.
function buildDiaTangDien(G, A, O) {
  const { THREE, util: U, scene } = G;
  const W = G.world, col = G.collide, KB = G.build;
  if (!W || !KB || !A || !G.nav || !G.cam) return null;
  O = O || {};
  const CHU = O.id || 'dia-tang', TEN = O.title || 'Địa Tạng Vương Bồ Tát', BIEN = O.bien || 'ĐIỆN ĐỊA TẠNG', EXT = O.ext || 'diaTang', FIG = O.fig || A.diaTang, SOLO = O.solo != null ? !!O.solo : true, TL = O.tiLe || 0.6;
  const { C, boxMM, cyl, addSign, glow } = KB;
  const PI = Math.PI;

  // <bảng đo> do tests-local/dia-tang-dien-tools/do-dac.mjs ghi (đừng sửa tay): NEN = lưới độ cao nền 79 × 79 nút, bước 0.25 m, mỗi ký tự một nấc 0,02 m theo NEN_ABC; CAN = 431 vật cản tròn x, z, r (cm, hệ của lầu)
  const NEN_N = 79, NEN_BUOC = 0.25, NEN_NUA = 9.75, NEN_ABC = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz#$%()*+,./:;=?@[]^_{|}~';
  const NEN = '00000000000000000000000000000000000012222210000000000000000000000000000000000000000000000000000000000000000001346788888888876531000000000000000000000000000000000000000000000000000000000247888888888888888888875200000000000000000000000000000000000000000000000000014788888888888888888888888887410000000000000000000000000000000000000000000000158888888888888888888888888888888510000000000000000000000000000000000000000001588888888888888888888888888888878888510000000000000000000000000000000000000004888877777788CBAAAAAAAAAAABC8877777788884000000000000000000000000000000000000178888888777778ZQEEEEEEEEEEEOa8777777877888720000000000000000000000000000000003888788888877788pbMMMMMMMMMMMbp8777788887888884000000000000000000000000000000068888788888877788vhRRRRRRRRRRRhv8777888887877888600000000000000000000000000001788887788DA7877788$nYYYYZZZYYYYm$88888879E987788887100000000000000000000000002788888888CVkG877788,tggggggfggggt,888888FfVD9888888882000000000000000000000001888888889CFSxvH87888?#mmmmmmmmmmm#?88888CqzRED9888888882000000000000000000000188888888ADFJNb+yF8888/*ttttttttttt)/8888Dw.iPKGDA8888888820000000000000000000178887888ADGKORXr]#F888hs###########yd888Dz^rWSPLHDB88878888100000000000000000068878888BDGLPSXbf$u$uu))+***********+)++)$t,fdYUQLHDB888888870000000000000000058878888CDILQUXcglrwG$q+Uw,,,,,,,,,,,wU+++MusmhdYVQNIDC8888888600000000000000038877788CEIMQUZehmru#$+++y),,,,,,,,,,,)$+++)$wsnjeaVQNJED8788888400000000000001887777AOGINRVZeimrw#*+++++++++++++++++++++++*#wsojeZVRNJGIB88778810000000000006887778AonQRWZejmrw#*+++++vy+++++++++++yt++++++$xtnkeaWSPmoF877788600000000000388777778QzvXafkmsw$*++++++3Jil;;;;;;;liJ0+++++++%xtolfbXqzT7777778830000000000787777777Al.zfknsx$+++++++$8003_______30B0$+++++++%yuokfy.iA77777778700000000038877777777Ar]*otx$+++++++:AG++:.......:++PA)+++++++(zup#^x97777777788300000000687777777777F(v%y%+++++++/zV#+++++++++++++%Xf/+++++++(zxy%D777777777787000000028877777777788EvK$+++++++;s,.+++++++++++++++,,s/+++++++#HuN88877777777883000000687777777778888un)++++++:p#,+++++++++++++++++,yp;++++++)nz88888777777778600000188788777778888K++++++++($(/+++++++++++++++++++,,%w++++++++P8888777777778810000388788878888888d+++++++,MM.+++++++++++++++++++++.MC.+++++++i8888877777778830000687888888888888$++++++:v$(+++++++++++++++++++++++*nm;+++++f$888888777778786000088888888888888P++++++;*(.+++++++++++++++++++++++++.,m;++++++P88888877788888000288888888888888g+++++yb%.+++++++++++++++++++++++++++.:ix+++++i888888888888882004888888888$$++++++++v6Q+++++++++++++++++++++++++++++++R3q+++v++$+$(88888888840068AKRYfmu$kc++++++t03k++++++++++++++++++++++++++++++++(k30t+P++l+cn#umfYRJA8500789GMTaipy,,++++++$Vj+++++++++++++++++++++++++++++++++++mS(+++++,,,wphaTMG98700889DJQXemw,,+++++++u#+++++++++++++++++++++++++++++++++++wv++++++,,,tmeXQJE88801889DJQXemw,,+++++++:=+++++++++++++++++++++++++++++++++++/:++++++,,,tmeXQJE88802889DJQXemw,,+++++++ZT+++++++++++++++++++++++++++++++++++QZ++++++,,,tmeXQJE88802889DJQXemw,,+++++++zx+++++++++++++++++++++++++++++++++++x#++++++,,,tmeXQJE88822889DJQXemw,,+++++++?]+++++++++++++++++++++++++++++++++++][++++++,,,tmeXQJE87823889DJQXemw,,+++++++?]+++++++++++++++++++++++++++++++++++][++++++,,,tmeXQJE87823889DJQXemw,,+++++++?]+++++++++++++++++++++++++++++++++++][++++++,,,tmeXQJE87822889DJQXemw,,+++++++[^+++++++++++++++++++++++++++++++++++xt++++++,,,tmeXQJE88822889DJQXemw,,+++++++]_+++++++++++++++++++++++++++++++++++ce++++++,,,tmeXQJE88801889DJQXemw,,+++++++:=+++++++++++++++++++++++++++++++++++/:++++++,,,tmeXQJE88800889DJQXemw,,+++++++vw+++++++++++++++++++++++++++++++++++##++++++,,,tmeXQJE8880078AHOVcjrz,,++++++(Vd+++++++++++++++++++++++++++++++++++gV#++++++,,xqjcVOH9870068AHNTZekqhX++++++vE5Y*+++++++++++++++++++++++++++++++*e9Ev++++++XnpkeYTNHA85004888888888uuuuu)++++(8M,+++++++++++++++++++++++++++++,P6y++++)uuuuu888888888400288888888888888i+++++#f$.+++++++++++++++++++++++++++.z%z+++++i88888777778888200088778888888888M++++++:s$/+++++++++++++++++++++++++,z%;++++++K888887777777880000687788877888888zc+++++;o;$+++++++++++++++++++++++,,m;+++++cz8888877777777860000388778777788888d+++++++.MJ/+++++++++++++++++++++.QJ/+++++++d8888777777778830000088777777778888F++++++++%)t/+++++++++++++++++++.()%++++++++H88887777777788100000587777777778878sc$++++++/$u.+++++++++++++++++/up:++++++)cu88888777777778500000018877777777777LvSy+++++++/tv:+++++++++++++++.$s:+++++++yRlK777777777778820000000687777777777E/[$y$+++++++,,J%+++++++++++++#Mv:+++++++(z$/=L78777777778600000000288777777779y[znsx#*++++++(JE(+:.......:++JC(+++++++%zuou[yB77777777882000000000687777777Ah,vejmsw#*,,++++(8000_______0003(+++++++$xtpkft.oA7777777870000000000188777778V#oWZejmrv#*,+++++3Mtx;;;;;;;xtP0++++++*$wsnkeaXq#V788777882000000000005887778CnnNRVYdimrw#)+++++vy+++++++++++yv+++++*#wsnjeZWRNgmE88778860000000000000788777AKGIMQUYdhlqv#)+++++++++++++++++++++++)#vsnjeZUQNJFKA8877881000000000000028877778CDILQTXcglqu#k++,t),,,,,,,,,,,)y+++nyvrmidZUQLJEC8788888300000000000000048877888CDHLPSXbglppN+++iz,,,,,,,,,,,zi+++TwrlfcXUQLIEC888888850000000000000000068878888BDFKPRXae)#%uuu$+***********+$uuu((,fbXTPLGDB88888887000000000000000000178877888ADFKOSXp]zD787ao###########ya777Av:wXSOKGDB88877887100000000000000000001788888889DEIMh+tC7788.)ttttttttttt(/8887Fu,jNJFD98888888820000000000000000000001788888888CDQyrE77788=zllllllllllmz=88878FxzVDD9888888882000000000000000000000001688888888CTdH777888+ugggggggggggu+888888AeWC888888887200000000000000000000000000688888888D97777788$nYYYYYYYYYYYm$88777879D9888888861000000000000000000000000000048888888777777788vhRRRRRRRRRRRhv8877888878888888500000000000000000000000000000002788888877777787oaKKKKLLLKKKKao8878888888888883000000000000000000000000000000000158888777778888VMEEEEEEEEEEEOY8888888888888610000000000000000000000000000000000003788877778888AAAAAAAAAAAAAAB88888888888830000000000000000000000000000000000000000488887778888888888888888888888778888400000000000000000000000000000000000000000000488888788888888888888888877888885100000000000000000000000000000000000000000000000368888887888888888888888888730000000000000000000000000000000000000000000000000000136888888888888888888864100000000000000000000000000000000000000000000000000000000002356678888877653200000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000';
  const CAN = [-462,68,19, 557,178,19, -547,-187,18, -552,178,18, -527,-253,15, -538,-223,15, -543,207,15, 548,213,15, -532,243,15, 538,247,15, -622,-183,14, -593,-183,14, -622,178,14, -593,178,14, 588,178,14, 618,178,14, -253,568,14, 238,568,14, 238,-568,14, -168,-597,11, -343,272,11, -183,-752,10, 188,-752,10, -183,-722,10, 188,-722,10, -183,-693,10, 188,-693,10, -183,-662,10, 188,-662,10, -183,-633,10, 188,-627,10, 163,-597,10, -357,-253,10, -462,-137,10, 463,-137,10, 463,128,10, -373,247,10, 343,282,10, -228,578,10, -158,603,10, -183,618,10, 188,618,10, -183,652,10, 188,657,10, -183,682,10, 188,688,10, 393,707,10, -183,713,10, 188,718,10, -183,743,10, 188,748,10, -178,-797,10, 157,-797,10, 382,-702,10, -348,-683,10, 347,-677,10, 328,-658,10, -278,-608,10, 288,-597,10, -303,-587,10, -223,-563,10, -627,-513,10, 618,-513,10, -612,-462,10, 603,-448,10, -593,-443,10, -208,-432,10, 213,-432,10, -572,-423,10, 573,-412,10, -507,-398,10, -212,-398,10, 188,-398,10, -547,-393,10, 553,-393,10, 238,-382,10, -237,-378,10, -518,-373,10, 528,-373,10, -478,-368,10, 493,-348,10, 282,-337,10, -278,-332,10, -323,-318,10, -332,-273,10, 353,-268,10, 372,-248,10, 393,-228,10, 432,-218,10, -577,-212,10, -428,-212,10, -708,-208,10, 713,-208,10, 563,-193,10, -403,-183,10, 677,-168,10, -462,-108,10, -462,113,10, 447,163,10, -668,168,10, 673,168,10, -712,188,10, -398,188,10, 403,188,10, 718,188,10, -428,218,10, 397,218,10, 378,243,10, -298,282,10, 307,282,10, -328,318,10, 332,318,10, -282,328,10, 278,332,10, -493,347,10, -262,347,10, 493,347,10, 253,357,10, -513,368,10, -243,368,10, 528,372,10, 497,382,10, 553,388,10, -503,393,10, -218,393,10, 222,393,10, -183,397,10, -557,403,10, 518,403,10, 573,413,10, -577,428,10, -208,432,10, 593,432,10, -597,447,10, 607,457,10, 598,493,10, 638,503,10, -633,507,10, 303,578,10, -298,582,10, -178,582,10, 157,582,10, 338,618,10, 338,668,10, -348,673,10, -393,702,10, -178,798,10, -147,-797,10, 188,-797,10, -153,-768,10, 153,-768,10, -153,-737,10, 153,-737,10, -393,-708,10, -153,-708,10, 153,-708,10, 403,-683,10, -393,-677,10, -153,-677,10, 153,-677,10, -323,-668,10, -373,-658,10, 382,-658,10, -153,-647,10, 153,-647,10, -312,-643,10, -353,-637,10, 303,-637,10, 363,-637,10, 343,-618,10, -337,-612,10, -248,-608,10, -218,-608,10, 207,-608,10, 238,-608,10, 322,-593,10, -268,-583,10, -203,-583,10, 188,-583,10, 263,-583,10, -147,-577,10, -178,-572,10, 297,-572,10, 157,-568,10, -287,-563,10, -257,-557,10, 197,-557,10, 272,-557,10, -158,-552,10, -597,-507,10, 643,-503,10, -183,-493,10, -153,-493,10, 147,-493,10, 178,-493,10, 593,-493,10, -577,-487,10, -108,-478,10, 97,-478,10, 623,-478,10, 128,-473,10, 573,-473,10, -137,-468,10, -83,-468,10, 193,-468,10, -563,-462,10, -183,-462,10, 88,-453,10, 553,-448,10, -543,-443,10, -147,-437,10, -87,-437,10, 128,-437,10, 157,-437,10, -118,-432,10, 97,-428,10, 532,-428,10, -522,-423,10, -168,-418,10, 222,-407,10, 518,-403,10, -183,-393,10, 497,-382,10, 263,-368,10, -262,-357,10, -532,-348,10, -498,-348,10, 538,-348,10, 322,-328,10, -543,-323,10, 503,-323,10, 548,-323,10, -498,-318,10, 297,-312,10, -287,-307,10, 338,-303,10, -552,-298,10, 513,-298,10, 557,-298,10, -527,-287,10, -298,-282,10, 303,-282,10, 532,-278,10, 568,-273,10, -563,-268,10, 523,-253,10, -572,-243,10, -382,-243,10, 548,-243,10, 578,-243,10, -403,-223,10, 532,-218,10, -677,-212,10, -647,-212,10, -618,-212,10, 582,-212,10, 613,-212,10, 643,-212,10, 673,-212,10, 393,-198,10, -482,-193,10, -448,-193,10, 453,-193,10, 482,-193,10, -833,-187,10, -802,-187,10, -772,-187,10, -743,-187,10, 623,-187,10, 732,-187,10, 763,-187,10, 793,-187,10, 823,-187,10, -697,-183,10, -668,-183,10, 702,-183,10, 413,-178,10, -428,-172,10, 543,-172,10, -568,-168,10, -493,-168,10, 438,-168,10, 497,-168,10, 573,-168,10, 603,-168,10, 643,-168,10, -538,-162,10, -693,-153,10, 698,-147,10, 453,-112,10, 463,-87,10, -478,-83,10, -448,-83,10, 488,-78,10, 443,-68,10, -437,-58,10, -478,-53,10, 478,-53,10, 468,47,10, -437,57,10, 443,57,10, 488,68,10, -443,88,10, 447,88,10, -453,138,10, -693,143,10, 698,143,10, -487,147,10, 482,147,10, -443,163,10, 643,168,10, 497,172,10, -493,178,10, -833,182,10, -802,182,10, -772,182,10, -743,182,10, 748,182,10, 777,182,10, 807,182,10, 838,182,10, -647,188,10, -468,188,10, 457,188,10, -683,193,10, 652,193,10, 682,193,10, -627,207,10, -597,207,10, 438,207,10, 588,207,10, 618,207,10, -702,213,10, -662,213,10, -387,213,10, 702,213,10, -572,222,10, 578,232,10, -568,253,10, 353,257,10, 568,257,10, -513,263,10, 518,268,10, -538,272,10, 543,278,10, -507,293,10, -552,297,10, 507,297,10, 553,303,10, 293,307,10, -522,318,10, 528,318,10, -532,343,10, 538,343,10, -473,368,10, -543,378,10, 193,393,10, -518,418,10, 178,418,10, -168,422,10, 222,422,10, 532,428,10, -112,432,10, 93,432,10, 122,432,10, -538,438,10, -143,438,10, -83,438,10, 153,438,10, 197,443,10, 553,447,10, -183,453,10, -557,463,10, 88,463,10, -618,468,10, -83,468,10, 143,468,10, -143,472,10, -112,472,10, 113,472,10, 193,472,10, 573,472,10, -577,482,10, -187,482,10, -162,497,10, 147,497,10, 178,497,10, -597,507,10, 613,518,10, -287,553,10, -172,553,10, 163,553,10, 272,553,10, -208,557,10, 193,557,10, -147,563,10, 203,582,10, 263,582,10, -273,593,10, -323,598,10, 288,603,10, -248,607,10, -218,607,10, 213,607,10, 243,607,10, 157,613,10, -293,618,10, -343,623,10, 307,623,10, -147,627,10, -312,638,10, 363,638,10, -362,643,10, 163,643,10, -153,657,10, 382,657,10, -323,663,10, -382,668,10, 153,668,10, 403,682,10, -153,688,10, 363,688,10, -362,698,10, 153,698,10, -153,718,10, 153,727,10, -153,748,10, 153,757,10, -153,777,10, 182,777,10, 153,788,10];
  // </bảng đo>

  // ---------- số đo ----------
  // 2026-11-30 (lần hai): góc tây nam sân trước, mặt chính quay về ĐÔNG. Vành đĩa nền cách mặt trong tường tây (x −36,0) và tường trước (z 30,7) 0,97 m.
  // Đĩa nền thế giới x −35,03…−15,77, z 10,47…29,73. Trước đó (−21,5; −24), không xoay.
  // 2026-11-30 (lần ba), chủ chùa: "Mở 1 khu đất rộng cho Địa Tạng Vương Bồ Tát…" → lầu ra đứng giữa vườn Địa Tạng ngoài tường TÂY (19-dia-tang-vien.js, DT_SITE):
  // tâm (−56; −3,4), mặt chính vẫn quay về ĐÔNG, thẳng trục cổng vườn. Đĩa nền thế giới x −65,63…−46,37, z −13,03…6,23. Không có DT_SITE thì đứng ở góc tây nam như lần hai.
  const DS = O.site || (typeof DT_SITE !== 'undefined' ? DT_SITE : null); // O.site: chỗ đặt do 17-dien-phu.js chỉ định (từ khi hai toà đổi chỗ: DS_SITE.lau)
  // 2026-12-02: vườn Dược Sư dời sang bên trái chính điện (19-duoc-su-vien.js) → lầu đứng ở (−58,3; −101,6), mặt chính quay về NAM: chỗ đặt mang theo yaw (không ghi thì π/2 = quay về đông như trước)
  const OX = DS ? DS.ox : -25.4, OZ = DS ? DS.oz : 20.1, YAW = DS && Number.isFinite(DS.yaw) ? DS.yaw : PI / 2, FY = 1.365, RD = 9.63, CAO = 15;
  // 2026-12-09: K = hệ số phóng cả toà (chỗ đặt ghi k: DS_SITE.lau.k = 1,25 — chủ chùa: "điện dược sư có bé quá ko, tôi muốn mở rộng ra…").
  // Mọi số đo trong file vẫn ở cỡ GỐC của mô hình (bảng đo, nội thất, đèn, nút): fr đổi điểm cục bộ ra thế giới có nhân K, lưới cục bộ phóng K qua fr.mat,
  // độ cao ra thế giới nhân K (KY), mô hình và bản dựng tạm phóng K. K = 1: y như trước.
  // 2026-12-09 (lần hai, chủ chùa: "Vườn thuốc lưu ly gộp với điện dược sư gộp thành 1, đặt tòa tháp dược sư lên núi lưu ly"): OY = độ cao NỀN của toà (chỗ đặt ghi oy:
  // DS_SITE.lau.oy = 11, mặt sân đỉnh núi Lưu Ly, 19-duoc-su-mo-rong.js). Mọi độ cao ra thế giới cộng OY: KY, fr.mat (nội thất, tượng), bảng độ cao, khối chắn máy quay,
  // quầng sáng, khói, biển, mô hình và bản dựng tạm. OY = 0: y như trước.
  const OY = DS && Number.isFinite(+DS.oy) ? +DS.oy : 0;
  const K = DS && +DS.k > 0 ? +DS.k : 1, KY = (y) => y * K + OY;
  const fr = (() => {
    const f = A.frame(OX, OZ, YAW);
    if (K === 1 && !OY) return f;
    const mat = f.mat.clone().multiply(new THREE.Matrix4().makeScale(K, K, K)); mat.elements[13] += OY;
    return { ox: OX, oz: OZ, yaw: YAW, k: K, oy: OY, mat,
      X: (x, z) => f.X(x * K, z * K), Z: (x, z) => f.Z(x * K, z * K), lx: (X, Z) => f.lx(X, Z) / K, lz: (X, Z) => f.lz(X, Z) / K };
  })();
  const wx = (x, z) => fr.X(x, z), wz = (x, z) => fr.Z(x, z);   // điểm cục bộ → thế giới
  const wbox = (x0, z0, x1, z1) => { // hộp cục bộ → hộp thế giới [x0, x1, z0, z1]
    const xs = [wx(x0, z0), wx(x1, z1), wx(x0, z1), wx(x1, z0)], zs = [wz(x0, z0), wz(x1, z1), wz(x0, z1), wz(x1, z0)];
    return [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)];
  };
  const cbox = (x0, z0, x1, z1, tag) => { const b = wbox(x0, z0, x1, z1); col.box(b[0], b[2], b[1], b[3], tag); };
  const SITE = { ox: OX, oz: OZ, yaw: YAW, k: K, oy: OY, floor: FY * K, r: RD * K, bbox: wbox(-RD, -RD, RD, RD), url: 'assets/mo-hinh/dien-dia-tang.glb', urlLo: 'assets/mo-hinh/dien-dia-tang-nhe.glb' };
  if (NEN.length !== NEN_N * NEN_N || CAN.length % 3) throw new Error('bảng đo của Điện Địa Tạng hỏng');
  // nội thất dọc trục z: lối sau tượng (cửa sau) → bệ tượng → bàn thờ → hai hàng bồ đoàn → cửa chính (hàng cột ở z 4,73)
  const PW = 2.4, PD = 1.5, PH = 0.25, PZ0 = -2.95, PZC = PZ0 + PD / 2;      // bệ tượng rất thấp: tượng mới ngồi sẵn trên tảng đá, và mặt tượng (cách bệ 1,8 m) phải nằm dưới mặt dầm cửa (3,81) thì đứng ngoài sân mới thấy
  const TZ = PZ0 + PD + 0.75, TF = TZ + 0.4, TH = 0.95;                       // bàn thờ
  const C1 = TF + 1.4, C2 = C1 + 1.3;                                         // bồ đoàn
  const maroon = 0x7a2418;

  // ---------- dọn nút dẫn đường / chỗ đứng cũ nằm trên đĩa nền (kể cả các nút quanh điện cũ) ----------
  const inFoot = (x, z, m = 1.0) => Math.hypot(fr.lx(x, z), fr.lz(x, z)) < RD + m;
  G.nav.nodes = G.nav.nodes.filter((n) => !inFoot(n.x, n.z)); G.nav.built = false;
  for (const k of Object.keys(G.spots || {})) { const a = G.spots[k]; if (Array.isArray(a)) for (let i = a.length - 1; i >= 0; i--) if (a[i] && inFoot(a[i].x, a[i].z)) a.splice(i, 1); }

  // ---------- vật cản: bảng CAN (lan can, cột, lan can thấp giữa cột, vách bậc) + bệ tượng và bàn thờ ----------
  for (let i = 0; i < CAN.length; i += 3) { const x = CAN[i] / 100, z = CAN[i + 1] / 100; col.circle(wx(x, z), wz(x, z), CAN[i + 2] / 100 * K, 'dtd'); }
  cbox(-PW / 2, PZ0, PW / 2, PZ0 + PD, 'altar'); cbox(-1.3, TZ - 0.4, 1.3, TF, 'altar');

  // ---------- độ cao: nội suy song tuyến trên lưới NEN (đĩa nền, tám bậc, nền lầu, gờ ngưỡng); ngoài đĩa nền trả null để nền sân lo ----------
  const HN = new Float32Array(NEN.length);
  for (let i = 0; i < HN.length; i++) HN[i] = Math.max(0, NEN_ABC.indexOf(NEN[i])) * 0.02;
  const caoNen = (lx, lz) => {
    const fx = (lx + NEN_NUA) / NEN_BUOC, fz = (lz + NEN_NUA) / NEN_BUOC, m = NEN_N - 1;
    if (!(fx >= 0 && fz >= 0 && fx <= m && fz <= m)) return null;
    const i = Math.min(m - 1, fx | 0), j = Math.min(m - 1, fz | 0), u = fx - i, v = fz - j, k = j * NEN_N + i;
    const hh = (HN[k] * (1 - u) + HN[k + 1] * u) * (1 - v) + (HN[k + NEN_N] * (1 - u) + HN[k + NEN_N + 1] * u) * v;
    return hh > 0.01 ? hh : null;
  };
  A.floors.push((x, z) => { const h = caoNen(fr.lx(x, z), fr.lz(x, z)); return h == null ? null : h * K + OY; });

  // ---------- máy quay: dưới mái thì giữ máy gần; khối nền, vành dầm – mái dưới và các tầng trên chắn tia ngắm ----------
  G.roofZones.push(wbox(-6.2, -6.2, 6.2, 6.2));
  const blk = (x0, y0, z0, x1, y1, z1) => { const b = wbox(x0, z0, x1, z1); G.cam.blockers.push(new THREE.Box3(new THREE.Vector3(b[0], y0 * K + OY, b[2]), new THREE.Vector3(b[1], y1 * K + OY, b[3]))); };
  blk(-5.4, 0, -5.4, 5.4, FY - 0.05, 5.4);                                  // khối nền đá
  blk(-6.3, 5.6, -6.3, 6.3, CAO, 6.3);                                      // sàn tầng hai trở lên
  blk(-6.3, 3.85, 4.4, 6.3, 5.6, 6.3); blk(-6.3, 3.85, -6.3, 6.3, 5.6, -4.4); // vành dầm + mái dưới quanh lòng lầu (lòng lầu |x|, |z| < 4,4 thông lên sàn tầng hai)
  blk(4.4, 3.85, -4.4, 6.3, 5.6, 4.4); blk(-6.3, 3.85, -4.4, -4.4, 5.6, 4.4);
  // vùng chừa cho 12-decor-inside.js: hai hộp bắt chéo phủ vừa kín đĩa nền tròn (bán kính + 0,5 m; một hộp vuông sẽ ăn cả bốn góc, nơi còn cây, tượng Di Lặc, nhà xin quẻ)
  // và một dải lối vào trước bậc chính, từ vành đĩa ra gần lối giữa sân
  G.decorBans = G.decorBans || [];
  if (!DS) G.decorBans.push(wbox(-RD - 0.5, -7.3, RD + 0.5, 7.3), wbox(-7.3, -RD - 0.5, 7.3, RD + 0.5), wbox(-1.6, RD, 1.6, 18.5));

  // ---------- nội thất dựng bằng mã (gom chung lưới với các điện phụ): bệ tượng, bàn thờ, đồ cúng, thảm, bồ đoàn ----------
  const T = A.locals(), g0 = W.glows.length, s0 = (W.smokeSpots || []).length;
  boxMM(T.S, -PW / 2, FY, PZ0, PW / 2, FY + PH, PZ0 + PD, maroon); boxMM(T.S, -PW / 2 - 0.05, FY + PH, PZ0 - 0.05, PW / 2 + 0.05, FY + PH + 0.08, PZ0 + PD + 0.05, C.gold);
  boxMM(T.S, -PW / 2 + 0.2, FY + 0.1, PZ0 + PD, PW / 2 - 0.2, FY + PH - 0.1, PZ0 + PD + 0.03, C.goldD);
  boxMM(T.S, -1.3, FY, TZ - 0.4, 1.3, FY + TH, TF, maroon); boxMM(T.S, -1.36, FY + TH, TZ - 0.44, 1.36, FY + TH + 0.06, TF + 0.04, C.gold);
  boxMM(T.S, -1.1, FY + 0.18, TF, 1.1, FY + TH - 0.16, TF + 0.03, C.goldD);
  A.bowlAt(T, 0, FY + TH + 0.06, TZ, 1.4); A.candleAt(T, -0.85, FY + TH + 0.06, TZ); A.candleAt(T, 0.85, FY + TH + 0.06, TZ);
  A.vaseAt(T, -1.15, FY + TH + 0.06, TZ, 0x3a64a0); A.vaseAt(T, 1.15, FY + TH + 0.06, TZ, 0x3a64a0);
  boxMM(T.F, -0.9, FY + 0.012, TF, 0.9, FY + 0.03, 4.3, maroon);              // thảm đỏ từ bàn thờ ra tới ngưỡng cửa chính
  A.cushion(T, 0, FY, C1, true); A.cushion(T, -1.7, FY, C1); A.cushion(T, 1.7, FY, C1); A.cushion(T, 0, FY, C2);
  // tượng dựng bằng mã (dự phòng) thành mesh riêng để 17-dia-tang-quet.js ẩn được; quầng minh châu của tượng và quầng sáng lớn của điện đi theo W.ext.diaTang
  const sy = FY + PH + 0.08, solo = SOLO ? { G: U.batch(), L: U.batch() } : null, gF = W.glows.length; // không solo (Phật Dược Sư: không có tượng quét): tượng gom chung lưới với nội thất
  A.putFigure(solo || T, FIG, 0, sy, PZC, TL);
  const figGlows = W.glows.slice(gF);
  glow(0, sy + 1.8, PZC + 0.3, 3.0, [1.0, 0.78, 0.36], false);
  const hallGlow = W.glows[W.glows.length - 1];
  A.flush(T, fr); A.toWorldFx(fr, g0, s0);
  if (K !== 1 || OY) { for (const q of W.glows.slice(g0)) { q.y = q.y * K + OY; q.size *= K; } for (const q of (W.smokeSpots || []).slice(s0)) q[1] = q[1] * K + OY; } // toWorldFx chỉ đổi x, z
  const tuong = new THREE.Group(); tuong.name = 'dienPhu:' + CHU;
  if (solo) {
    for (const [B, mat, o] of [[solo.G, G.mats.gold, { cast: false, receive: true }], [solo.L, G.mats.lantern, { cast: false, receive: false }]]) {
      if (!B.list.length) continue;
      for (const g of B.list) g.applyMatrix4(fr.mat);
      const m = B.mesh(mat, o); m.name = 'dienPhu:' + CHU; tuong.add(m);
    }
    scene.add(tuong);
  }
  const alt = { x: wx(0, PZC), z: wz(0, PZC) };
  W.ext = W.ext || {};
  const seat = { x: alt.x, y: KY(sy), z: alt.z, yaw: fr.yaw };
  const D = (W.ext[EXT] = SOLO ? { statue: tuong, hall: CHU, seat, glows: figGlows, hallGlow, credit: null, creditHall: null } : Object.assign(W.ext[EXT] || {}, { hall: CHU, seat, creditHall: null })); // glows, hallGlow: toạ độ thế giới (toWorldFx đã đổi)
  addSign([BIEN], 2.3 * K, 0.52 * K, wx(0, 3.5), KY(6.62), wz(0, 3.5), YAW, { ppu: 260 }); // biển treo trên vách mặt chính của tầng hai (mặt vách ở z 3,3…3,4, đo bằng soi.mjs), trên tay vịn ban công (y 6,12), dưới diềm mái giữa (7,18): không che tượng khi nhìn qua cửa

  // ---------- nút dẫn đường (17-dien-phu.js thêm vào đồ thị) và chỗ đứng cho khách ----------
  // Tên nút theo hướng thế giới của chỗ đặt hiện nay (mặt chính quay đông): dtdDong = chân bậc trước, dtdTay = chân bậc sau (sát tường tây), dtdBac / dtdNam = chân hai bậc
  // bên (cửa hẹp), đều trên vành đĩa nền; dtdDB, dtdDN, dtdTB, dtdTN: bốn góc chéo ngoài đĩa nền để đi vòng quanh lầu (tia nối hai chân bậc kề nhau bị tay vịn bậc chéo chắn).
  // Hai cửa bên hẹp nên không có nút nối qua: hai thềm ấy là ngõ cụt với khách AI. Nút nào rơi vào vật cản có sẵn (cây tròn ở góc tường tây nam) thì bỏ.
  const N = (x, z, id) => ({ x: wx(x, z), z: wz(x, z), id });
  const nodes = [
    N(0, 9.3, 'dtdDong'), N(0, -9.3, 'dtdTay'), N(9.9, 0, 'dtdBac'), N(-9.9, 0, 'dtdNam'),
    N(7.4, 7.4, 'dtdDB'), N(-7.4, 7.4, 'dtdDN'), N(7.4, -7.4, 'dtdTB'), N(-7.4, -7.4, 'dtdTN'),
    N(0, 5.3, CHU + 'Door'), N(0, -5.3), N(5.9, 0), N(-5.9, 0),                                  // bốn thềm, giữa đầu bậc và cửa
    N(0, 3.7), N(0, (C1 + C2) / 2, CHU + 'In'), N(-2.9, 0.4), N(2.9, 0.4), N(0, -3.95), // trong lầu: sau cửa chính, giữa hai hàng bồ đoàn, hai bên bàn thờ, sau bệ tượng (nối ra cửa sau; lối vòng quanh bệ quá sát lan can chéo nên không đặt nút)
  ].filter((n) => !col.hit(n.x, n.z, 0.5));
  const spots = [[-1.7, C1], [1.7, C1], [0, C2]].map(([x, z]) => ({ x: wx(x, z), z: wz(x, z), yaw: U.yawTo(wx(x, z), wz(x, z), alt.x, alt.z) }));
  const h = {
    id: CHU, title: TEN, extra: [], lamp: [wx(0, 0.8), KY(FY + 3.3), wz(0, 0.8)], lampK: 0.9, // đèn điểm dùng chung của 17: giữa lòng lầu, dưới sàn tầng hai
    cushion: { x: wx(0, C1), z: wz(0, C1), y: KY(FY + 0.16), yaw: U.yawTo(wx(0, C1), wz(0, C1), alt.x, alt.z) }, altar: alt,
    front: { x: wx(0, 6.3), z: wz(0, 6.3) },                                                            // điểm "Lễ Địa Tạng": trên thềm trước cửa chính, ngay đầu bậc (bán kính 2,4 m phủ tới chân bậc). Không đặt dưới sân: ở đó vòng này chồng lên vòng "Xin quẻ đầu năm" cách 3,8 m
    nodes, spots,
    cam: { pos: [wx(0.3, 3.9), KY(FY + 2.3), wz(0.3, 3.9)], look: [wx(1.8, PZC), KY(sy + 0.75), wz(1.8, PZC)] }, // trong lầu, sát cửa chính, máy dưới mặt dầm (3,81) để khi lõi máy quay kéo lùi ra thềm vẫn nhìn lọt; nhìn lệch phải cho tượng nằm bên trái bảng
    camP: { pos: [wx(0, 11.5), KY(FY + 1.6), wz(0, 11.5)], look: [wx(0, 0), KY(FY - 1.6), wz(0, 0)] },           // màn hình dọc hẹp: đứng ngoài sân nhìn qua cửa chính, tượng ở nửa trên, nhường nửa dưới cho bảng
  };

  // =====================================================================
  //  BẢN DỰNG TẠM bằng khối (hiện ngay; ẩn khi mô hình tải xong; ở lại nếu tải lỗi). Cùng số đo, cùng bảng màu cổ.
  // =====================================================================
  const standIn = new THREE.Group(); standIn.name = 'dtd:tam';
  {
    const SB = U.batch(), FB = U.batch(), GO = 0x642c20, NGOI = 0x4b5059, BOC = 0x3a3e46, DA = 0x9e998e, VANG = 0xa88446, o8 = { r: [0, PI / 8, 0] };
    const R8 = (a) => a / Math.cos(PI / 8);                                  // bán kính đỉnh của bát giác có trung đoạn a
    cyl(FB, 0, 0.0825, 0, RD, RD, 0.165, DA, 28);                            // đĩa nền
    cyl(FB, 0, (FY + 0.165) / 2, 0, R8(5.6), R8(5.6), FY - 0.165, DA, 8, o8); // nền lầu
    for (let k = 0; k < 5; k++) { // bốn bậc chính, mỗi bậc năm cấp
      const y = 0.165 + (FY - 0.165) * (4.5 - k) / 5, a0 = k / 5, a1 = (k + 1) / 5, ns = (a) => 5.6 + a * (8.25 - 5.6), dt = (a) => 5.6 + a * (9.1 - 5.6);
      for (const s of [-1, 1]) { boxMM(FB, -1.5, 0.165, s * ns(a0), 1.5, y, s * ns(a1), DA); boxMM(FB, s * dt(a0), 0.165, -1.5, s * dt(a1), y, 1.5, DA); }
    }
    for (let k = 0; k < 8; k++) { const a = PI / 8 + k * PI / 4, r = R8(4.73); cyl(SB, Math.sin(a) * r, FY + 1.25, Math.cos(a) * r, 0.2, 0.22, 2.5, GO, 6); } // tám cột góc
    cyl(SB, 0, 3.98, 0, R8(4.95), R8(4.95), 0.34, GO, 8, o8);                 // vành dầm (bản tạm để kín như một tấm trần)
    cyl(SB, 0, 4.9, 0, R8(4.1), R8(6.3), 1.4, NGOI, 8, o8);                   // mái dưới
    cyl(SB, 0, 6.35, 0, R8(3.0), R8(3.0), 1.5, GO, 8, o8);                    // tầng hai
    cyl(SB, 0, 7.8, 0, R8(3.2), R8(5.3), 1.4, NGOI, 8, o8);                   // mái giữa
    cyl(SB, 0, 9.2, 0, R8(2.5), R8(2.5), 1.4, GO, 8, o8);                     // tầng ba
    cyl(SB, 0, 11.4, 0, 0.35, R8(4.35), 3.0, NGOI, 8, o8);                    // mái trên cùng
    cyl(SB, 0, 13.25, 0, 0.3, 0.42, 0.7, BOC, 8); cyl(SB, 0, 14.3, 0, 0.5, 0.5, 1.4, VANG, 8); // cổ chóp, quả cầu (bản tạm: trụ ngắn)
    const mv = (B, o) => { if (!B.list.length) return; const m = B.mesh(G.mats.vc, o); m.name = 'dtd:tam'; m.position.set(OX, OY, OZ); m.rotation.y = YAW; m.scale.setScalar(K); m.matrixAutoUpdate = false; m.updateMatrix(); standIn.add(m); };
    mv(SB, { cast: true, receive: true }); mv(FB, { cast: false, receive: true });
  }
  scene.add(standIn);

  // =====================================================================
  //  ĐÈN ĐÊM (2026-12-01) — chủ chùa: "làm tiếp đèn" (sau khi Tháp Địa Tạng, Quan Âm Các, Tàng Kinh Các đã có đèn). Bộ đồ dùng chung 19-den-dem.js.
  //  24 đèn lồng vàng dưới 24 đầu đao (ba tầng mái bát giác × tám góc) và ba vòng ánh đèn bát giác trong vật liệu của lầu, mỗi tầng một vòng dưới diềm
  //  (soi vách, cột, lan can, đấu củng của tầng ấy; vòng dưới cùng soi cả mặt nền). Số đo trên file mô hình (tests-local: do-tang.mjs --truc 0,0, ban-do-cao.mjs),
  //  toạ độ CỤC BỘ: góc bát giác ở phương vị 22,5° + k·45°; đầu đao tầng một r 6,8…6,95 cao 5,2, mép diềm giữa mặt r 6,32 cao 4,55, vách r 4,55;
  //  tầng hai đầu đao r 5,73…5,96 cao 8,05, giữa mặt r 5,33 cao 7,35, vách r 4,1…4,36; tầng ba đầu đao r 5,0…5,1 cao 11,0, giữa mặt r 4,45 cao 10,35, vách r 3,3.
  //  Đèn treo dưới mặt dưới diềm cách đầu đao chừng 0,3 m (đo: 4,44…4,58 / 7,31…7,50 / 10,32…10,38). Đèn treo hiện cùng mô hình.
  // =====================================================================
  const DD = typeof denDem === 'function' ? denDem(G) : null;
  const den = new THREE.Group(); den.name = 'dtd:den'; den.visible = false;
  let nguonLau = null;
  if (DD) {
    const SBD = U.batch(), LBD = U.batch(), doan = [];
    const TANG = [[6.62, 4.42, 6.4, 4.2], [5.62, 7.27, 5.35, 7.0], [4.8, 10.28, 4.56, 10.0]]; // [r điểm treo, cao điểm treo, r góc của vòng ánh đèn, cao vòng]
    for (const [rT, yT, rV, yV] of TANG) {
      for (let k = 0; k < 8; k++) {
        const a = (22.5 + k * 45) * PI / 180, b = (22.5 + (k + 1) * 45) * PI / 180, x = Math.cos(a) * rT, z = Math.sin(a) * rT;
        DD.treo(SBD, LBD, wx(x, z), KY(yT), wz(x, z));
        const x0 = Math.cos(a) * rV, z0 = Math.sin(a) * rV, x1 = Math.cos(b) * rV, z1 = Math.sin(b) * rV;
        doan.push([wx(x0, z0), KY(yV), wz(x0, z0), wx(x1, z1), KY(yV), wz(x1, z1)]);
      }
    }
    for (const [B, mat] of [[SBD, G.mats.vc], [LBD, G.mats.lantern]]) { if (!B.list.length) continue; const m = B.mesh(mat, { cast: false, receive: false }); m.name = 'dtd:den'; den.add(m); }
    nguonLau = DD.nguon('lau', doan, { sang: 1.1, tat: 1.0, tran: 1.0, nen: 0.1 }); // dịu hơn tháp và Quan Âm Các: vách đỏ của lầu đứng sát dãy đèn (0,6…1,4 m), để mạnh thì cả lầu cam rực
  }
  scene.add(den);

  // =====================================================================
  //  MÔ HÌNH: tải sau khi game chạy; lỗi thì giữ bản tạm
  // =====================================================================
  const CREDIT = {
    text: 'Toà điện là mô hình "Chinese Temple – Sacred Peak Shrine" của ARTEL_3D trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (giảm số mặt, bỏ tấm trần tầng trệt, mở lan can đầu bốn bậc chính, tô lại màu gỗ cổ và ngói xám).',
    href: 'https://sketchfab.com/3d-models/chinese-temple-sacred-peak-shrine-fe474ef5e0ee4e8d808f6a65516da008',
    licence: 'https://creativecommons.org/licenses/by/4.0/',
  };
  const V = (W.dienDiaTang = W.lauBatGiac = { chu: CHU, site: SITE, state: 'idle', url: SITE.url, error: null, tris: 0, tries: 0, next: 2.5, credit: CREDIT, mesh: null, standIn, show: null, heightAt: caoNen });
  let Loader = null, Decoder = null, now = 0;
  const pickUrl = () => {
    const lowSaved = (() => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; })();
    return (G.isTouch || lowSaved || (G.quality && G.quality.low) || !!(navigator.connection && navigator.connection.saveData)) ? SITE.urlLo : SITE.url; // tiết kiệm dữ liệu: lấy bản nhẹ
  };
  function place(gltf) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const size = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
    // file đã ở đúng hệ toạ độ và đúng cỡ (19,3 × 15 × 19,3 m): lệch quá 0,6 m nghĩa là file sai, thà giữ bản tạm còn hơn lệch với bảng vật cản
    if (!(Math.abs(size.x - 2 * RD) < 0.6 && Math.abs(size.z - 2 * RD) < 0.6 && Math.abs(size.y - CAO) < 0.6)) throw new Error('mô hình sai cỡ: ' + [size.x, size.y, size.z].map((v) => v.toFixed(2)).join(' × '));
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide }); if (DD && nguonLau) DD.gan(mat, nguonLau); // ánh đèn đêm (xem "ĐÈN ĐÊM" ở trên). Màu nằm ở từng đỉnh; file không có pháp tuyến nên tô phẳng; hai mặt vì lòng lầu nhìn thấy mặt trong của mái
    if (typeof O.mai === 'function') { try { O.mai(mat); } catch (e) { console.warn('[lầu bát giác, ' + TEN + '] không đổi được màu mái: ' + ((e && e.message) || e)); } } // 2026-12-09: điện Dược Sư đổi ngói xám sang ngói lưu ly (19-duoc-su-tam-ton.js)
    const old = new Set(); let tris = 0, mau = 0;
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      if (o.geometry.attributes.color) mau++;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) if (m) old.add(m);
      o.material = mat; o.castShadow = true; o.receiveShadow = true;
    });
    if (tris < 1000) throw new Error('mô hình quá ít mặt: ' + tris);
    if (!mau) throw new Error('mô hình không có màu đỉnh');
    for (const m of old) m.dispose();
    const hold = new THREE.Group(); hold.name = 'dtd:mo-hinh'; hold.position.set(OX, OY, OZ); hold.rotation.y = YAW; hold.scale.setScalar(K); hold.add(root);
    scene.add(hold); hold.updateMatrixWorld(true);
    hold.traverse((o) => { o.matrixAutoUpdate = false; });
    V.mesh = hold; V.tris = Math.round(tris);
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
      else { V.state = 'failed'; console.warn('[lầu bát giác, ' + TEN + '] không tải được mô hình toà điện — giữ bản dựng tạm: ' + V.error); }
    }
  }
  G.onUpdate((dt, t) => {
    now = t || 0;
    if (V.state !== 'idle' || now < V.next) return;
    const conn = navigator.connection;
    if (conn && conn.saveData) { const P = G.player; if (!P || !P.pos || Math.hypot(P.pos.x - OX, P.pos.z - OZ) > 40 * K) return; } // tiết kiệm dữ liệu: chỉ tải khi tới gần
    load();
  }, 57);

  return h;
}
