// =====================================================================
//  ĐI CHÙA CHUNG (module 22): nhiều người cùng dạo chùa, cùng ngồi thiền qua kết nối NGANG HÀNG (WebRTC).
//  Thư viện: Trystero 0.26.0 (MIT, import map "trystero" → jsDelivr +esm, ghim đúng phiên bản; tải khi công tắc đang BẬT. Trang công khai BẬT MẶC ĐỊNH từ
//  2026-11-09 (chủ trò chơi quyết định: ai vào cũng thấy mọi người; ai đã tự tắt thì giữ tắt), nên mỗi người vào chùa tải thêm khoảng 70 kB trừ khi đã tắt;
//  bản chạy ngay trên máy (localhost, 127.0.0.1, [::1], *.localhost, file://) TẮT mặc định (xem DEF_ON). Đây là NGOẠI LỆ duy nhất của luật "không tài sản ngoài" (xem src/API.md).
//  Chiến lược tìm nhau: NOSTR (mặc định của Trystero). Lý do: không cần khoá API hay tài khoản (Supabase / Firebase cần), không cần máy chủ
//  riêng (ws-relay cần); Trystero 0.26 kèm danh sách 29 relay công cộng, trò chơi dùng 8 relay cùng lúc (RELAYS, chọn theo appId); relay chỉ chuyển "lời mời
//  kết nối" đã mã hoá (AES-GCM, khoá suy từ appId + tên phòng) rồi hai trình duyệt nói chuyện thẳng với nhau qua WebRTC. ICE: STUN mặc định
//  của Trystero (stun.l.google.com / stun1 / stun2 và stun.cloudflare.com) cộng máy chủ chuyển tiếp TURN trong TURN_SERVERS (khi chủ trò chơi đã khai; dùng lúc hai bên không
//  nối thẳng được, ví dụ một máy 5G và một máy Wi-Fi: nhà mạng di động dùng NAT khắt khe). Không có máy chủ nào của trò chơi.
//  Chia sẻ: tên hiển thị (≤ 20 ký tự, đã lọc), vị trí x/z + độ cao + hướng, tư thế / hoạt động đang làm (thắp hương, thỉnh chuông, gõ mõ,
//  ngồi tụng kinh / thiền + chỉ số bồ đoàn), 3 cử chỉ đặt sẵn (chắp tay, cúi chào, vẫy tay) — 10 lần/giây khi có thay đổi — và LỜI NÓI
//  gõ tự do (người dùng quyết định 2026-11-08): ≤ 60 ký tự Unicode, 1 câu / 2 giây (áp ở CẢ phía gửi lẫn phía nhận), lọc từ thô → "•••"
//  (bắt cả dạng không dấu, chữ lặp, chèn dấu chấm / khoảng trắng / ký tự vô hình), chặn hẳn câu có địa chỉ web hay dãy ≥ 8 chữ số,
//  nút "Ẩn người này" (theo phiên, không lưu), công tắc "Tắt mọi bong bóng chat". Bong bóng dùng chung hệ G.ui.bubble của khách AI (textContent).
//  Phía nhận là hàng rào thật: gói sai kiểu / quá dài bị bỏ trước mọi xử lý, hạn mức theo từng người (trạng thái 25/giây, cử chỉ 2/giây,
//  lời 1 / 2 giây, đổi tên 1 / 30 giây), tối đa 48 người theo dõi, Trystero nhận tối đa 16 KiB một gói (maxReceiveBytes).
//  Không lưu lịch sử chat; chỉ giữ bộ đếm và một nhật ký ngắn (≤ 80 dòng) trong bộ nhớ để gỡ lỗi — không ghi xuống máy, mất khi tải lại.
//  THẾ GIỚI CHUNG (2026-12-03, chủ trò chơi: "ai vào chùa cũng có thể nhìn thấy toàn bộ mọi người khác, không cần vào nhóm vẫn nhìn thấy nhau, trên mọi
//  trình duyệt"): kết nối ngang hàng không có TURN nên nhiều cặp máy (4G/5G, iPhone, Wi-Fi chặn mDNS) không nối thẳng được, và trước đây mỗi mã nhóm là một
//  phòng riêng nên hai máy khác mã không bao giờ thấy nhau. Nay MỌI người đang bật đều ở trong một thế giới chung đi qua "trạm chuyển tin" công cộng
//  (MQTT trên WebSocket bảo mật, tệp 21-tram-chuyen-tin.js, danh sách TRAM): gói trạng thái / cử chỉ / lời nói được mã hoá AES-GCM bằng khoá suy từ tên
//  ứng dụng + tên thế giới (khoá chung, ai đọc mã nguồn cũng suy ra được: chỉ để người nghe lén chủ đề trên trạm không đọc được ngay) rồi gửi lên chủ đề
//  riêng của mỗi người; ai cũng nghe mọi chủ đề của thế giới. Phòng ngang hàng Trystero vẫn chạy song song: không có mã thì là phòng chung như trước, có
//  mã thì là phòng của NHÓM và nhóm chỉ còn dùng cho GIỌNG NÓI (giọng nói cần WebRTC). Người nào đang nối thẳng được và còn gửi tin (trong 3 giây) thì gói
//  qua trạm của họ bị bỏ qua (đường thẳng nhanh hơn và id đã được Trystero xác nhận); còn lại thì vẽ theo gói qua trạm. Id qua trạm chính là selfId của
//  Trystero để hai đường chỉ ra MỘT người; thư viện không tải được (hoặc máy không có WebRTC) thì dùng id ngẫu nhiên và chỉ đi qua trạm.
//  Bản chạy ngay trên máy (LOCAL) dùng một thế giới thử riêng qua trạm ("may-nha", hoặc window.__chungTheGioi do bài kiểm thử đặt) để bản thử, bản xem trước
//  và các bộ kiểm không bao giờ hiện ra trước người chơi thật.
//  Giọng nói trong nhóm riêng (modules 23–25) bám vào đây qua cờ vo trong gói st, các sự kiện chung:* / ui:chung-* và API G.chung (cuối tệp); module này không tự mở micro.
//  Lưu: G.save.data.chung = { on, code, muteChat, voice, voiceQuiet } (chỉ tạo khi người chơi đổi công tắc / mã / tắt chữ, hoặc khi câu báo mặc định hiện lần đầu: noticeOnce; voice / voiceQuiet đọc bằng !== false nên bản lưu cũ mặc định là bật). API: G.chung (cuối tệp). Bảng cài đặt: 'ui:settings'.
// =====================================================================
function installDiChuaChung(G) {
  const { THREE, util: U, scene } = G;
  if (!G.player || !G.chibi || !G.assets || !G.save || !G.ui || !G.events) return;
  const V3 = THREE.Vector3, M4 = THREE.Matrix4, PI = Math.PI, TAU = PI * 2;
  const P = G.player, geos = G.chibi.geos, LY = G.chibi.layout;
  const HS = G.chibi.k || 1, HDROP = G.chibi.drop || 0; // tỉ lệ người chung và độ hạ của đỉnh đầu (06-player.js)
  const HIP = LY.hipY, NECK = LY.neckY, SHX = LY.shoulderX, SHY = LY.shoulderY;
  const clamp = U.clamp, damp = U.damp;
  const now = () => performance.now() / 1000;

  // ---------- Hằng số ----------
  const APP_ID = 'len-chua-cau-an';           // định danh ứng dụng trong Trystero (chung cho mọi người chơi)
  const ROOM = 'chua-an-lac-1';               // phòng công khai cố định; mã nhóm riêng nối thêm "-<mã>"
  const MAX_SHOW = 16;                        // số người hiển thị tối đa
  const MAX_PEERS = 48;                       // số người theo dõi tối đa (quá thì bỏ qua gói của người mới)
  const MAX_RECV = 16384;                     // Trystero: gói nhận tối đa (byte) — cũng là trần cho gói "signal" nội bộ (SDP vài KB), nên không đặt nhỏ hơn
  // Máy chủ chuyển tiếp TURN (tài khoản ExpressTURN miễn phí của chủ trò chơi). Rỗng = chỉ STUN: hai máy sau NAT khắt khe (4G/5G với Wi-Fi) có thể không nối được.
  // CÁCH KHAI (sửa đúng dòng khai báo bên dưới, giữ trên MỘT dòng, không dấu chấm phẩy trong dấu ngoặc vuông): lấy "username" và "credential" của TURN trong bảng
  // điều khiển ExpressTURN (KHÔNG phải mật khẩu tài khoản); "urls" chép đúng các địa chỉ trang đó liệt kê, nhớ có địa chỉ TCP (và địa chỉ TLS / cổng 443 nếu có) vì
  // nhiều mạng chặn UDP 3478. Mẫu một phần tử: urls: ['turn:MÁY-CHỦ:3478?transport=udp', 'turn:MÁY-CHỦ:3478?transport=tcp'], username: 'TÊN', credential: 'MÃ'
  // Tên và mã nằm công khai trong mã nguồn trang (ai cũng đọc được, với loại dịch vụ này là bình thường): theo dõi hạn mức, đổi mã nếu bị lạm dụng. Dữ liệu qua TURN vẫn
  // mã hoá đầu-cuối (DTLS): máy chủ thấy địa chỉ IP và lưu lượng, không đọc được nội dung. Khai sai (thiếu username / credential, địa chỉ hỏng…) thì turnList() bỏ cả danh sách và
  // ghi lỗi vào "Chi tiết kết nối"; trò chơi vẫn chạy bằng STUN. Chữ về riêng tư trong Cài đặt tự nhắc tới máy chủ chuyển tiếp khi danh sách dùng được.
  const TURN_SERVERS = [];
  const RELAYS = 8;                           // số relay Nostr dùng cùng lúc (mặc định 5 trong danh sách 29): thêm điểm hẹn chung để hai bên tìm thấy nhau sớm hơn
  // Trạm chuyển tin công cộng của THẾ GIỚI CHUNG (MQTT 3.1.1 trên wss, xem đầu tệp và 21-tram-chuyen-tin.js). Thứ tự có nghĩa: gói trạng thái chỉ gửi lên trạm
  // ĐẦU TIÊN đang mở (cộng trạm nào mà có người chỉ nghe thấy được ở đó, xem tramDich); cử chỉ và lời nói gửi lên mọi trạm đang mở. Trạm thứ ba chạy cổng 443
  // cho mạng chặn cổng lạ (tên / mật khẩu "public" là của chung, do shiftr.io công bố). Đổi danh sách = người bản cũ và bản mới chỉ còn gặp nhau ở trạm trùng nhau.
  const TRAM = [{ url: 'wss://broker.emqx.io:8084/mqtt' }, { url: 'wss://broker.hivemq.com:8884/mqtt' }, { url: 'wss://public.cloud.shiftr.io', user: 'public', pass: 'public' }];
  const TRAM_HZ = 5, TRAM_MOI = 3;            // qua trạm: ≤ 5 gói trạng thái / giây; tin của một người (qua đường nào cũng vậy) coi là "còn mới" trong 3 giây
  const TRAM_MAX = 900, TRAM_RATE = 600;      // gói qua trạm dài nhất được xử lý (byte); tổng số gói xử lý mỗi giây (vượt thì bỏ trước khi giải mã)
  const LIB_CHO = 6000;                       // chờ thư viện nối thẳng (Trystero) tối đa ngần này ms, rồi cứ vào thế giới chung qua trạm trước
  const SEND_HZ = 10, HEARTBEAT = 1.0;        // gửi khi có thay đổi (≤ 10 lần/giây), ít nhất 1 lần/giây để báo còn đó
  const ST_RATE = 25, GE_GAP = 0.5;           // phía nhận: trạng thái > 25 gói/giây → bỏ; cử chỉ cách nhau < 0,5 giây → bỏ
  const NAME_GAP = 30;                        // đổi tên hiển thị tối đa 1 lần / 30 giây mỗi người
  const LIM = { id: 64, n: 40, a: 32, p: 16, t: 240, g: 8 }; // độ dài (đơn vị UTF-16) tối đa của từng trường; vượt là bỏ cả gói
  const STALE_S = 5, DROP_S = 30, FADE_RATE = 0.5; // > 5 giây không tin → mờ dần (2 giây), > 30 giây → gỡ
  const NHAY = 25; // 2026-12-11 đi nhanh (27-di-nhanh.js): chỗ mới cách chỗ đang vẽ hơn ngần này mét = người kia vừa tới ngay nơi khác → hiện luôn ở đó (đi 7 m/giây, tin trễ 3 giây cũng chưa tới)
  const SEAT_LIFT = 0.17 * HS;                // ngồi cao hơn mặt bồ đoàn một chút (giống module 45)
  const CHAT_MAX = 60, CHAT_GAP = 2.0, CHAT_RUN = 20; // lời nói: ≤ 60 ký tự Unicode, 1 câu / 2 giây, chèn khoảng trắng vào chuỗi > 20 ký tự liền
  const ROBES = [0xe0b85a, 0xd7a447, 0xe8c56e, 0xcf9a3c, 0xe3bd63, 0xd9ab50, 0xdcb24f, 0xe6c070]; // áo vàng nhạt, mỗi người một sắc
  const SKIN = 0xf3c9a0, HAIR = 0x2a1d16, SHOE = 0x4a3426;
  const POSES = new Set(['idle', 'pray', 'bow', 'incense', 'offer', 'strike', 'sit', 'sitPray', 'sitMo', 'shake', 'write', 'release', 'wave']);
  const GEST = { pray: { label: 'Chắp tay', dur: 3.0, key: 'Digit1' }, bow: { label: 'Cúi chào', dur: 2.6, key: 'Digit2' }, wave: { label: 'Vẫy tay', dur: 2.4, key: 'Digit3' } };
  const isGest = (g) => typeof g === 'string' && g.length <= LIM.g && Object.prototype.hasOwnProperty.call(GEST, g); // thuộc tính RIÊNG: 'constructor' / '__proto__' không lọt (không dùng Object.hasOwn: cần Chrome 93, README hứa 89+)
  const seats = (G.world && G.world.seats) || (G.spots && G.spots.hallSeats) || [];
  const tutOpen = () => { const t = document.getElementById('tut'); return !!t && !t.classList.contains('hidden'); };
  // tên chỗ chứa Cài đặt trong câu báo: trên điện thoại Cài đặt nằm trong nút ☰ (00-core.js, từ 2026-12-02)
  const caiDat = () => (window.matchMedia && matchMedia('(max-width:560px),(max-height:500px)').matches ? 'Cài đặt (nút ☰ ở góc trên)' : 'Cài đặt');

  // ---------- Cài đặt lưu trên máy: ĐỌC không tạo khoá, GHI mới tạo (cfgWrite: khi người chơi đổi công tắc / mã / tắt chữ, hoặc khi câu báo mặc định hiện lần đầu) ----------
  const cleanCode = (s) => G.text.strip(String(s || '')).toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 24);
  // Mặc định của công tắc: trang công khai BẬT (từ 2026-11-09, ai tự tắt thì save giữ on:false); bản chạy ngay trên máy (localhost, 127.0.0.1, [::1], *.localhost, file://)
  // TẮT, để bản thử và bản xem trước không bao giờ tự vào phòng chung có người thật. Bài kiểm thử đặt window.__chungLocalDefaultOn = true (trước khi trang chạy)
  // để thử đúng mặc định thật, và chỉ sau một WebSocket giả không bao giờ mở.
  const LOCAL = location.protocol === 'file:' || /^(localhost|127(\.\d{1,3}){3}|\[::1\])$/.test(location.hostname) || /\.localhost$/.test(location.hostname);
  const DEF_ON = !LOCAL || window.__chungLocalDefaultOn === true;
  const DEF_CHUNG = Object.freeze({ on: DEF_ON, code: '', muteChat: false, voice: true, voiceQuiet: true });
  function cfgRead() { const c = G.save.data.chung; return c && typeof c === 'object' ? c : DEF_CHUNG; }
  const onOf = (c) => (typeof c.on === 'boolean' ? c.on : DEF_CHUNG.on);
  const chose = () => { const c = G.save.data.chung; return !!c && typeof c === 'object' && typeof c.on === 'boolean'; }; // đã từng tự bật / tắt
  const isOn = () => onOf(cfgRead()), codeOf = () => cleanCode(cfgRead().code), isMuted = () => !!cfgRead().muteChat;
  function cfgWrite() {
    const d = G.save.data;
    if (!d.chung || typeof d.chung !== 'object') d.chung = { on: DEF_CHUNG.on, code: '', muteChat: false, voice: true, voiceQuiet: true };
    const c = d.chung; c.on = onOf(c); c.code = cleanCode(c.code); c.muteChat = !!c.muteChat;
    c.voice = c.voice !== false; c.voiceQuiet = c.voiceQuiet !== false; // chỉ false thật mới tắt: bản lưu cũ chưa có hai khoá này đọc là bật
    return c;
  }
  const persist = () => { try { G.save.persist(); } catch (e) { /* không lưu được thì thôi */ } };
  const myName = () => G.text.cleanName(P.name || G.save.data.name) || 'Phật tử';
  // ---------- Móc cho giọng nói nhóm (modules 23–25) ----------
  const ALNUM_MIN = 10;                       // mã nhóm cần ít nhất ngần này chữ hoặc số (không tính dấu gạch) mới dùng được giọng nói: mã ngắn người lạ dễ đoán
  const voiceEligible = () => codeOf().replace(/[^a-z0-9]/g, '').length >= ALNUM_MIN;
  function voiceCfg() { const c = cfgRead(); return { voice: c.voice !== false, voiceQuiet: c.voiceQuiet !== false }; }
  function setVoiceCfg(patch) { // gộp vào save.chung (cfgWrite chuẩn hoá), lưu, báo chung:change; trả về cấu hình mới
    const c = cfgWrite();
    if (patch && typeof patch === 'object') {
      if (patch.voice !== undefined) c.voice = !!patch.voice;
      if (patch.voiceQuiet !== undefined) c.voiceQuiet = !!patch.voiceQuiet;
    }
    cfgWrite(); persist(); G.events.emit('chung:change');
    return voiceCfg();
  }
  function voFlags() { try { return G.voice && G.voice.flags ? (G.voice.flags() | 0) & 3 : 0; } catch (e) { return 0; } } // bit 1: đang nghe, bit 2: đang mở micro (module 24)
  let relistN = 0;                            // tăng mỗi lần relist(): đổi chữ ký danh sách người nên lần vẽ sau dựng lại
  const relist = () => { relistN++; };
  const isLive = (p) => !!(p && p.got && !p.gone && now() - p.last < STALE_S); // đang hiện diện: có vị trí, chưa rời, tin còn mới

  // =====================================================================
  //  LỜI NÓI: làm sạch, lọc từ thô, chặn địa chỉ web / dãy số — áp ở CẢ phía gửi (người gõ thấy ngay) lẫn phía nhận (hàng rào thật)
  // =====================================================================
  // Từ thô bị thay bằng "•••" — HAI tầng, bạn tự thêm vào đây:
  // 1) TU_THO: so khớp ĐÚNG DẤU (chữ thường), chấp nhận chữ lặp "lồnnn" và tối đa 2 ký tự chèn giữa các chữ "l.ồ.n", "l ồ n". Từ ngắn như
  //    lồn / cặc / đĩ / đụ / đéo / cứt / buồi chỉ bắt khi có dấu: bỏ dấu sẽ bắt nhầm "lon ton", "các bạn", "đi chùa", "du lịch", "đeo kính", "buổi sáng".
  const TU_THO = [
    'lồn', 'cặc', 'buồi', 'địt', 'đụ', 'đéo', 'đĩ', 'cứt', 'đồ chó', 'chó chết', 'óc chó', 'chó đẻ', 'mẹ mày', 'bố mày', 'con mẹ mày', 'thằng ngu',
    'đồ ngu', 'khốn nạn', 'khốn kiếp', 'thằng khốn', 'con khốn', 'mả mẹ', 'mẹ kiếp', 'chết mẹ', 'mất dạy', 'cờ hó', 'hiếp dâm', 'dâm đãng', 'đồ dâm',
    'gái phò', 'con phò', 'đù má', 'đụ má', 'địt mẹ', 'đéo mẹ', 'đầu buồi', 'ngu như chó', 'đồ điên', 'đồ khùng', 'thằng điên', 'con điên',
  ];
  // 2) TU_THO_KHONG_DAU: so khớp trên chuỗi ĐÃ BỎ DẤU (viết thường, không dấu) — chỉ đưa vào những chuỗi không trùng lời thường. KHÔNG đưa:
  //    'lon', 'cac', 'di', 'du', 'deo', 'cut', 'buoi', 'dau buoi' (đầu buổi lễ), 'dam dang' (đảm đang), 'mat day' (mặt dày), 'du ma' (dù mà),
  //    'cho de' (cho dễ), 'do ngu' (đồ ngủ), 'oc cho' (ốc cho), 'con pho' (con phố). Riêng 'dm' và 'dit' đứng một mình KHÔNG có ở đây nhưng vẫn bị
  //    bộ lọc của lõi (G.text.hasBad, dùng chung cho ô tên và lời cầu an) che qua maskHasBad — không sửa lõi vì ảnh hưởng người không bật chế độ này.
  const TU_THO_KHONG_DAU = [
    // tiếng Việt không dấu / tiếng lóng
    'dit me', 'ditme', 'dit con me', 'djt', 'dmm', 'dcm', 'dkm', 'dcl', 'vcl', 'vkl', 'vcc', 'clgt', 'clm', 'cmm', 'cmn', 'cml', 'loz',
    'cho chet', 'khon nan', 'khon kiep', 'thang ngu', 'ngu nhu cho', 'hiep dam',
    // tiếng Anh cơ bản
    'fuck', 'fucking', 'fucker', 'motherfucker', 'shit', 'bullshit', 'bitch', 'cunt', 'asshole', 'dick', 'pussy', 'bastard', 'whore', 'slut',
    'porn', 'nigger', 'faggot',
  ];
  const SEP = '[^\\p{L}\\p{N}]{0,2}'; // tối đa 2 ký tự chèn giữa hai chữ (dấu chấm, khoảng trắng, gạch…)
  const mkBadRe = (letters) => (letters.length ? new RegExp('(?<![\\p{L}\\p{N}])' + letters.map((c) => c + '+').join(SEP) + '(?![\\p{L}\\p{N}])', 'giu') : null);
  const BAD_RE_DAU = TU_THO.map((w) => mkBadRe(Array.from(w.normalize('NFC').toLowerCase()).filter((c) => /\p{L}/u.test(c)))).filter(Boolean);
  const BAD_RE_KHONG_DAU = TU_THO_KHONG_DAU.map((w) => mkBadRe(G.text.strip(w).toLowerCase().replace(/[^a-z0-9]/g, '').split(''))).filter(Boolean);
  // ký tự vô hình / dấu kết hợp rời / ký tự độn (Hangul filler, braille trống, variation selector) — bỏ trước khi so khớp để không chèn được vào giữa từ
  const JUNK_RE = /[\p{Cf}\p{Mn}\p{Me}ㅤᅟᅠ⠀︀-️]/gu;
  // địa chỉ web: giao thức, www., hoặc "nhãn.đuôi" chung với nhãn và đuôi chỉ gồm ASCII (bit.ly, discord.gg, t.me…), so trên chuỗi gốc chữ thường (NFC)
  // để "ch.ết", "s.ống" không bị coi là tên miền; "T.P.HCM" viết liền vẫn bị chặn — giới hạn đã biết, ghi trong tài liệu
  const URL_RE = /(https?:\/\/|wss?:\/\/|ftp:\/\/|www\.|(?<![a-z0-9])[a-z0-9-]+\.[a-z]{2,6}(?![a-z]))/i;
  const DIGIT_SEP_RE = /(\d)[ .,\/\-_()]+(?=\d)/g, DIGITS_RE = /\d{8,}/; // ≥ 8 chữ số sau khi bỏ dấu phân cách (cách, chấm, phẩy, gạch, gạch chéo, ngoặc)
  // hai bản chuẩn hoá 1:1 theo đơn vị UTF-16 (độ dài không đổi, nên chỉ số khớp quay về chuỗi gốc được): chữ thường giữ dấu, và bỏ dấu
  function lowChars(str) { let o = ''; for (let i = 0; i < str.length; i++) { const c = str[i].toLowerCase(); o += c.length === 1 ? c : str[i]; } return o; }
  function normChars(str) { let o = ''; for (let i = 0; i < str.length; i++) { const c = G.text.strip(str[i]).toLowerCase(); o += c.length ? c[0] : str[i]; } return o; }
  function cleanChat(v) { // NFKC, bỏ ký tự vô hình / độn, ≤ 60 ký tự Unicode, gộp khoảng trắng, bỏ ký tự điều khiển, chèn khoảng trắng vào chuỗi > 20 ký tự liền
    let t = String(v == null ? '' : v).slice(0, LIM.t).normalize('NFKC').replace(JUNK_RE, '');
    t = G.text.cleanText(t, CHAT_MAX).replace(/\s+/g, ' ').trim();
    t = t.replace(new RegExp('\\S{' + CHAT_RUN + '}(?=\\S)', 'gu'), '$& ');
    return Array.from(t).slice(0, CHAT_MAX).join('').trim();
  }
  function maskHasBad(str) { // bộ lọc của lõi (G.text.hasBad) bắt thêm dạng dính "fuckyou", "ditmemay": che từng từ, không tách được thì che cả câu
    if (!G.text.hasBad(str)) return str;
    const parts = str.split(' ');
    let any = false;
    for (let i = 0; i < parts.length; i++) if (parts[i] && G.text.hasBad(parts[i])) { parts[i] = '•••'; any = true; }
    const out = parts.join(' ').replace(/(?:•••\s*){2,}/g, '••• ').trim();
    return any && !G.text.hasBad(out) ? out : '•••';
  }
  // Trả về chữ đã lọc (từ thô → "•••") hoặc null nếu phải chặn hẳn (địa chỉ web, dãy số dài, rỗng). str phải đã qua cleanChat (hoặc là tên ngắn).
  function filterChat(str) {
    if (!str) return null;
    const norm = normChars(str), low = lowChars(str);
    if (URL_RE.test(low) || DIGITS_RE.test(norm.replace(DIGIT_SEP_RE, '$1'))) return null;
    const keep = new Array(str.length).fill(true); let hit = false;
    const scan = (res, text) => {
      for (let k = 0; k < res.length; k++) {
        const re = res[k]; re.lastIndex = 0; let m;
        while ((m = re.exec(text)) !== null) { hit = true; for (let i = m.index; i < m.index + m[0].length; i++) keep[i] = false; if (!m[0].length) re.lastIndex++; }
      }
    };
    scan(BAD_RE_DAU, low); scan(BAD_RE_KHONG_DAU, norm);
    let out = str;
    if (hit) {
      out = ''; let inBad = false;
      for (let i = 0; i < str.length; i++) { if (keep[i]) { out += str[i]; inBad = false; } else if (!inBad) { out += '•••'; inBad = true; } }
      out = out.replace(/\s+/g, ' ').trim();
    }
    return maskHasBad(out) || null;
  }

  // =====================================================================
  //  LỚP VẼ: InstancedMesh cho 16 người (dựng khi bật lần đầu; không bật thì không tốn gì)
  // =====================================================================
  let built = false;
  const meshes = [];
  let mShadow, mBody, mHead, mHair, mFace, mArms, mHands, mFeet, mLegs;
  const tags = new Array(MAX_SHOW).fill(null); // bảng tên: { canvas, tex, sprite, name }
  const ZERO = new M4().makeScale(0, 0, 0);
  const WHITE = new THREE.Color(1, 1, 1), _col = new THREE.Color();
  function mk(geo, mat, cap, colored) {
    const m = new THREE.InstancedMesh(geo, mat, cap);
    m.frustumCulled = false; m.castShadow = false; m.receiveShadow = false;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < cap; i++) m.setMatrixAt(i, ZERO);
    if (colored) { for (let i = 0; i < cap; i++) m.setColorAt(i, WHITE); m.instanceColor.setUsage(THREE.DynamicDrawUsage); }
    m.count = 0; m.name = 'chung:' + (geo.name || 'phan');
    scene.add(m); meshes.push(m);
    return m;
  }
  function ensureMeshes() {
    if (built) return;
    built = true;
    const mats = {
      robe: new THREE.MeshLambertMaterial({ flatShading: true }),
      skin: new THREE.MeshLambertMaterial({ color: SKIN }),
      hair: new THREE.MeshLambertMaterial({ color: HAIR }),
      face: new THREE.MeshBasicMaterial({ vertexColors: true }),
      shoe: new THREE.MeshLambertMaterial({ color: SHOE }),
      shadow: G.assets.blobMat.clone(),
    };
    mShadow = mk(G.assets.blobGeo, mats.shadow, MAX_SHOW, false); mShadow.renderOrder = 1;
    mBody = mk(geos.body, mats.robe, MAX_SHOW, true);
    mHead = mk(geos.head, mats.skin, MAX_SHOW, false);
    mHair = mk(geos.hairShort, mats.hair, MAX_SHOW, false);
    mFace = mk(geos.face, mats.face, MAX_SHOW, false);
    mArms = mk(geos.arm, mats.robe, MAX_SHOW * 2, true);
    mHands = mk(geos.hand, mats.skin, MAX_SHOW * 2, false);
    mFeet = mk(geos.foot, mats.shoe, MAX_SHOW * 2, false);
    mLegs = mk(geos.sitLegs, mats.robe, MAX_SHOW, true);
  }
  function dressSlot(sl) { // màu áo theo ô (ổn định, dễ phân biệt)
    _col.setHex(ROBES[sl % ROBES.length]);
    mBody.setColorAt(sl, _col); mLegs.setColorAt(sl, _col); mArms.setColorAt(sl * 2, _col); mArms.setColorAt(sl * 2 + 1, _col);
    mBody.instanceColor.needsUpdate = mLegs.instanceColor.needsUpdate = mArms.instanceColor.needsUpdate = true;
  }
  function tagFor(sl) {
    let t = tags[sl];
    if (t) return t;
    const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 112;
    const tex = new THREE.CanvasTexture(canvas); tex.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false }));
    if (G.isTouch) sprite.scale.set(1.7, 0.37, 1); else sprite.scale.set(1.25, 0.27, 1); // điện thoại: bảng tên to hơn (≈ 13px chữ ở 6,6 m thì quá nhỏ)
    sprite.renderOrder = 5; sprite.visible = false; sprite.name = 'chung:ten';
    scene.add(sprite);
    t = tags[sl] = { canvas, tex, sprite, name: '' };
    return t;
  }
  function drawTag(t, n) { // tên người thật: viền ngọc (khác viền vàng của người chơi); chỉ fillText, không bao giờ innerHTML
    t.name = n;
    const g = t.canvas.getContext('2d'), w = t.canvas.width, h = t.canvas.height;
    g.clearRect(0, 0, w, h);
    g.font = '700 54px system-ui, "Segoe UI", Roboto, Arial, sans-serif';
    const tw = Math.min(w - 20, g.measureText(n).width + 56), x0 = (w - tw) / 2;
    t.half = (t.sprite.scale.x * tw) / (2 * w); // nửa bề ngang tấm tên thật (mét): module giọng nói đặt dấu sóng sát mép trái tấm
    g.fillStyle = 'rgba(24,40,30,0.8)'; g.strokeStyle = 'rgba(121,184,147,0.9)'; g.lineWidth = 4;
    const r = 40; g.beginPath(); g.moveTo(x0 + r, 8); g.arcTo(x0 + tw, 8, x0 + tw, h - 8, r); g.arcTo(x0 + tw, h - 8, x0, h - 8, r); g.arcTo(x0, h - 8, x0, 8, r); g.arcTo(x0, 8, x0 + tw, 8, r); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#eaf6ee'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(n, w / 2, h / 2 + 2, w - 60);
    t.tex.needsUpdate = true;
  }

  // =====================================================================
  //  NGƯỜI Ở XA: dữ liệu nhận được (đích) + trạng thái nội suy (đang vẽ)
  // =====================================================================
  const peers = new Map();   // id → peer (mọi người trong phòng, kể cả người chưa có ô vẽ)
  const plist = [];          // cùng nội dung, dạng mảng để duyệt không cấp phát
  const slotOf = new Array(MAX_SHOW).fill(null);
  const hidden = new Set();  // peerId bị ẩn trong phiên này — KHÔNG lưu
  const stStats = { recv: 0, dropped: 0, limited: 0 }, geStats = { recv: 0, dropped: 0, limited: 0 };
  let lastHandlerMs = 0;     // thời gian xử lý gói 'st' gần nhất (ms) — kiểm tra
  function mkPeer(id) {
    const p = {
      id, slot: -1, name: 'Phật tử', nameRaw: null, nameAt: 0, got: false, vo: 0, // vo: cờ giọng nói người kia tự khai (bit 1 nghe, bit 2 đang mở micro)
      tx: 0, tz: 0, tyaw: PI, h: 0, hGot: false, x: 0, z: 0, y: 0, gy: 0, yaw: PI, px: 0, pz: 0, speed: 0, phase: 0, walkAmt: 0, ph: Math.random() * TAU,
      pose: 'idle', poseT: 0, act: '', seat: -1, seatMarked: -1, markTry: 0, gest: '', gestT: 0, lastGe: -9,
      last: now(), gone: false, vis: 0, visT: 1, wedged: false, said: false, heard: false, lastChat: -9, stN: 0, stWin: 0, bv: new V3(), getBV: null, bub: null, // last = lúc vào phòng: không bị coi là im lặng 30 giây rồi gỡ ngay khi vừa nối
      a: { lx: 0.05, lz: 0.34, rx: 0.05, rz: -0.34, hip: 0, head: 0, sit: 0 },
      nv: '', nvCao: 0, // nv: mã nhân vật mô hình 3D người kia chọn ('' = dáng hoạt hình); nvCao: đỉnh đầu cao hơn dáng hoạt hình bao nhiêu mét (06-nhan-vat.js ghi mỗi khung)
      // Hai đường tin (2026-12-03): truc = đang cùng phòng ngang hàng Trystero với mình (nối thẳng; có mã nhóm thì đó là người CÙNG NHÓM, người duy nhất có giọng nói);
      // dAt = lúc nhận gói trạng thái nối thẳng gần nhất; rAt = lúc có gói qua trạm gần nhất (kể cả gói bị bỏ qua vì đường thẳng đang chạy); rk[k] = như rAt, riêng từng trạm;
      // rq / rqe = số thứ tự gói trạng thái / gói sự kiện (cử chỉ, lời) qua trạm đã nhận, để bỏ gói lặp từ trạm khác và gói tới lộn thứ tự;
      // bye = lúc nhận lời từ biệt qua trạm đang chờ xét (1,5 giây sau không có tin mới thì coi là đã rời); byeAt = lúc nhận lời từ biệt gần nhất
      truc: false, dAt: 0, rAt: 0, rk: new Array(TRAM.length).fill(0), rq: 0, rqe: 0, bye: 0, byeAt: 0,
    };
    p.getBV = () => p.bv;
    return p;
  }
  function addPeer(id) { // null khi đã đủ MAX_PEERS người
    let p = peers.get(id);
    if (p) { p.gone = false; return p; }
    if (peers.size >= MAX_PEERS) return null;
    p = mkPeer(id); peers.set(id, p); plist.push(p);
    giveSlot(p);
    return p;
  }
  function giveSlot(p) {
    if (p.slot >= 0 || !built) return;
    for (let i = 0; i < MAX_SHOW; i++) if (!slotOf[i]) { slotOf[i] = p; p.slot = i; dressSlot(i); return; }
  }
  function freeSlot(p) {
    if (p.slot < 0) return;
    const sl = p.slot;
    mShadow.setMatrixAt(sl, ZERO); mBody.setMatrixAt(sl, ZERO); mHead.setMatrixAt(sl, ZERO); mHair.setMatrixAt(sl, ZERO); mFace.setMatrixAt(sl, ZERO); mLegs.setMatrixAt(sl, ZERO);
    for (let k = 0; k < 2; k++) { mArms.setMatrixAt(sl * 2 + k, ZERO); mHands.setMatrixAt(sl * 2 + k, ZERO); mFeet.setMatrixAt(sl * 2 + k, ZERO); }
    if (tags[sl]) tags[sl].sprite.visible = false;
    if (G.nhanVat) G.nhanVat.bo(p); // trả thân mô hình 3D của người này (06-nhan-vat.js); có ô lại thì dựng lại
    slotOf[sl] = null; p.slot = -1; p.vis = 0;
  }
  function removePeer(p) {
    dbg('peer:remove', p.id);
    unmarkSeat(p);
    freeSlot(p);
    G.events.emit('chung:peer-remove', p.id); // bản ghi còn nằm trong danh sách lúc phát
    peers.delete(p.id);
    const i = plist.indexOf(p); if (i >= 0) plist.splice(i, 1);
  }
  // Ô vẽ: người đang chờ (có vị trí, đang hiện) lấy ô của người bị ẩn / chưa gửi vị trí / đã im lặng
  const wantsSlot = (p, t) => p.slot < 0 && p.got && !p.gone && !hidden.has(p.id) && t - p.last < STALE_S;
  const canYield = (q, t) => hidden.has(q.id) || !q.got || q.gone || t - q.last >= STALE_S;
  function reclaimSlots(t) {
    for (let i = 0; i < plist.length; i++) {
      const p = plist[i];
      if (!wantsSlot(p, t)) continue;
      giveSlot(p);
      if (p.slot >= 0) continue;
      for (let s = 0; s < MAX_SHOW; s++) { const q = slotOf[s]; if (q && canYield(q, t)) { freeSlot(q); giveSlot(p); break; } }
    }
  }
  // Bồ đoàn người khác đang ngồi: đánh dấu trong bảng chỗ của đám đông để khách AI và nút "Ngồi xuống" bỏ qua; không đụng chỗ người chơi đang giữ.
  // Thử lại mỗi ~1 giây khi chưa đánh dấu được (khách AI đang ngồi đó ở máy này rồi đứng dậy); nhả khi người đó bị ẩn / không có ô / đã cũ.
  function markSeat(p, s) {
    if (p.seatMarked === s) return;
    unmarkSeat(p);
    const cs = G.crowd && G.crowd.seats;
    if (s >= 0 && cs && cs.markRemote) { try { if (cs.markRemote(s, p.id)) p.seatMarked = s; } catch (e) { /* bỏ qua */ } }
  }
  function unmarkSeat(p) {
    if (p.seatMarked < 0) return;
    const cs = G.crowd && G.crowd.seats;
    if (cs && cs.unmarkRemote) { try { cs.unmarkRemote(p.id); } catch (e) { /* bỏ qua */ } }
    p.seatMarked = -1;
  }
  let lastToast = -9;
  function setName(p, raw) { // tên từ xa: cùng bộ lọc với lời nói (địa chỉ web / số / từ thô → "Phật tử"), đổi tối đa 1 lần / 30 giây, bỏ qua nếu không đổi
    if (raw === p.nameRaw) return;
    const t = now();
    if (p.nameAt > 0 && t - p.nameAt < NAME_GAP) return;
    p.nameRaw = raw; p.nameAt = t;
    let n = G.text.cleanName(String(raw).normalize('NFKC').replace(JUNK_RE, ''));
    const f = n ? filterChat(n) : null;
    if (!n || f === null || f !== n || G.text.hasBad(n)) n = 'Phật tử';
    p.name = n;
    if (!p.said) { // chào một lần khi biết tên (toast dùng textContent); người đã bị ẩn thì im
      p.said = true;
      if (!hidden.has(p.id) && t - lastToast > 2.5 && G.started) { lastToast = t; G.ui.toast(n + ' vừa vào chùa cùng bạn', 3200); }
    }
  }
  const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
  const badStr = (v, max) => v !== undefined && (typeof v !== 'string' || v.length > max); // trường chữ: thiếu thì được, sai kiểu / quá dài thì bỏ gói
  function onState(data, peerId, via) { // via: bỏ trống / 0 = gói nối thẳng (cùng phòng Trystero); 1 = gói qua trạm chuyển tin (đã giải mã, đã bỏ gói lặp)
    const t0 = performance.now();
    stStats.recv++;
    // 1) loại ngay gói sai kiểu / quá dài, TRƯỚC mọi xử lý chuỗi
    if (!data || typeof data !== 'object' || typeof peerId !== 'string' || !peerId || peerId.length > LIM.id
      || badStr(data.n, LIM.n) || badStr(data.a, LIM.a) || badStr(data.p, LIM.p) || badStr(data.c, 24)) { stStats.dropped++; lastHandlerMs = performance.now() - t0; return; }
    const p = addPeer(peerId);
    if (!p) { stStats.dropped++; lastHandlerMs = performance.now() - t0; return; }
    // 2) hạn mức theo từng người: > 25 gói / giây → bỏ
    const t = now();
    if (t - p.stWin >= 1) { p.stWin = t; p.stN = 0; }
    if (++p.stN > ST_RATE) { stStats.limited++; lastHandlerMs = performance.now() - t0; return; }
    const b = G.collide && G.collide.bounds;
    const x = num(data.x), z = num(data.z), yaw = num(data.y), h = num(data.h);
    if (x !== null && z !== null) {
      p.tx = b ? clamp(x, G.collide.x0At ? G.collide.x0At(z) : b.x0, G.collide.x1At ? G.collide.x1At(z) : b.x1) : x; p.tz = b ? clamp(z, G.collide.z0At ? G.collide.z0At(x) : b.z0, G.collide.z1At ? G.collide.z1At(x) : b.z1) : z; /* 2026-12-11: z0At / z1At: miền rộng (19-mien-rong.js) */ // x1At: trong dải z của sân Tàng Kinh Các (19-tang-kinh-cac.js) ranh giới đông nới tới tường sân; x0At (2026-11-30): ranh giới tây nới tới tường vườn Địa Tạng (19-dia-tang-vien.js)
      if (!p.got) { p.got = true; p.x = p.px = p.tx; p.z = p.pz = p.tz; p.y = p.gy = G.heightAt(p.x, p.z); if (statusMsg && status === 'on') setStatus('on', ''); } // có người nối được → xoá lời báo "chưa nối được"
    }
    if (yaw !== null) { p.tyaw = yaw; if (!p.got) p.yaw = yaw; }
    if (h !== null) { p.h = h; p.hGot = true; } else p.hGot = false;
    { const j = num(data.j); p.j = j !== null ? clamp(j, 0, 1.5) : 0; } // 2026-12-19: người kia đang nhảy cao bao nhiêu trên mặt đất (06-player.js); thiếu = 0
    const pose = typeof data.p === 'string' && POSES.has(data.p) ? data.p : 'idle';
    if (pose !== p.pose) { p.pose = pose; p.poseT = 0; }
    p.act = typeof data.a === 'string' ? data.a.replace(/[^a-zA-Z]/g, '').slice(0, 16) : '';
    p.nv = typeof data.c === 'string' && G.nhanVat && G.nhanVat.hopLe(data.c) ? data.c : ''; // nhân vật người kia chọn: chỉ nhận mã có trong danh sách của 06-nhan-vat.js; thiếu / lạ → dáng hoạt hình
    const s = Number.isInteger(data.s) && data.s >= 0 && data.s < seats.length ? data.s : -1;
    if (s !== p.seat) { unmarkSeat(p); p.seat = s; p.markTry = 0; }
    if (s >= 0) { const st = seats[s]; p.tx = st.x; p.tz = st.z; p.tyaw = st.yaw != null ? st.yaw : PI; }
    if (p.got && Math.hypot(p.tx - p.x, p.tz - p.z) > NHAY) { // 2026-12-11 đi nhanh: không trượt ngang cả bản đồ (và chạy tại chỗ một hồi) mà hiện ở chỗ mới, rõ dần trong 1 giây
      p.x = p.px = p.tx; p.z = p.pz = p.tz; p.yaw = p.tyaw; p.speed = 0; p.walkAmt = 0;
      p.y = p.gy = p.hGot && G.heightAtY ? G.heightAtY(p.tx, p.tz, p.h) : G.heightAt(p.tx, p.tz);
      p.vis = 0; if (p.bub) { if (p.bub.live) p.bub.until = 0; p.bub = null; }
    }
    if (typeof data.n === 'string') setName(p, data.n);
    if (!p.heard) { p.heard = true; dbg('peer:first-state', peerId); if (via) tramCho = true; } // người mới thấy qua trạm: gửi sớm trạng thái của mình để họ cũng thấy mình ngay
    p.last = t; p.gone = false; p.bye = 0;
    if (!via) p.dAt = t;
    // cờ giọng nói do người kia tự khai; giá trị lạ hay thiếu → một số 0–3. Chỉ tin cờ trong gói NỐI THẲNG: giọng nói chỉ có giữa những người cùng phòng ngang hàng,
    // gói qua trạm của người không nối thẳng luôn là 0 (người nhóm khác đang mở micro không hiện dấu 🎙 ở máy mình); người nối thẳng mà tin đang đi qua trạm thì giữ cờ cũ
    const vo = via ? (p.truc ? p.vo : 0) : (data.vo | 0) & 3;
    if (vo !== p.vo) { p.vo = vo; G.events.emit('chung:vo', peerId, vo); }
    lastHandlerMs = performance.now() - t0;
  }
  function onGesture(data, peerId) {
    geStats.recv++;
    if (!data || typeof data !== 'object' || typeof peerId !== 'string' || peerId.length > LIM.id || !isGest(data.g)) { geStats.dropped++; return; }
    const p = peers.get(peerId);
    if (!p) { geStats.dropped++; return; }
    const t = now();
    if (t - p.lastGe < GE_GAP) { geStats.limited++; return; }
    p.lastGe = t; p.gest = data.g; p.gestT = 0; p.last = t;
  }

  // ---------- Lời nói: nhận (hạn mức theo từng người, lọc lại), gửi (hạn mức + lọc), ẩn người (theo phiên) ----------
  const chatStats = { sent: 0, shown: 0, limited: 0, blocked: 0, hiddenDrop: 0, muted: 0, dropped: 0, unseen: 0 }; // đếm để kiểm tra, không lưu nội dung (unseen: người đang mờ / trong nêm / chưa có vị trí)
  let lastShown = '', lastChatSent = -9, chatNoteShown = false;
  const bubbleMs = (t) => 4000 + Math.min(2000, Array.from(t).length * 40); // 4–6 giây tuỳ độ dài
  function onChat(data, peerId) {
    if (!data || typeof data !== 'object' || typeof peerId !== 'string' || peerId.length > LIM.id || typeof data.t !== 'string' || data.t.length > LIM.t) { chatStats.dropped++; return; }
    const p = peers.get(peerId);
    if (!p) { chatStats.dropped++; return; }
    const t = now();
    if (t - p.lastChat < CHAT_GAP) { chatStats.limited++; return; } // vượt hạn mức 1 câu / 2 giây: bỏ qua
    p.lastChat = t;
    if (hidden.has(peerId)) { chatStats.hiddenDrop++; return; }
    if (isMuted()) { chatStats.muted++; return; }
    const f = filterChat(cleanChat(data.t));
    if (f === null) { chatStats.blocked++; return; }
    // như 20-crowd: người bị nêm máy quay giấu, đã im lặng (mờ dần) hay chưa có vị trí thì không có lời lơ lửng. Xét điều kiện "đáng được thấy",
    // KHÔNG xét độ mờ hiện tại: người vừa xuất hiện còn đang hiện dần (≈ 0,5–1 giây) — câu chào gửi ngay lúc đó trước đây bị bỏ im lặng.
    if (p.slot < 0 || !p.got || p.wedged || p.gone || t - p.last >= STALE_S) { chatStats.unseen++; return; }
    chatStats.shown++; lastShown = f;
    p.bub = G.ui.bubble(p.getBV, f, bubbleMs(f), 2.35 - HDROP + (p.nvCao || 0)); // hệ bong bóng của khách AI (00-core): textContent, ẩn khi xa máy quay
  }
  function chat(text) {
    if (!online()) { G.ui.toast('Bạn hãy bật "Đi chùa cùng mọi người" trong ' + caiDat() + ' trước nhé.', 3000); return false; }
    const t = now();
    if (t - lastChatSent < CHAT_GAP) { G.ui.toast('Chờ một chút rồi nói tiếp nhé.', 1800); return false; }
    const txt = cleanChat(text);
    if (!txt) return false;
    const f = filterChat(txt);
    if (f === null) { G.ui.toast('Không gửi được: lời nhắn có địa chỉ web hoặc dãy số dài.', 3200); return false; }
    lastChatSent = t; chatStats.sent++;
    try { if (sendCh) sendCh({ t: f }); } catch (e) { /* mất kết nối thì bỏ qua */ }
    tramGui('c', { t: f }, true); // và qua trạm chuyển tin, cho người không nối thẳng được (người nối thẳng bỏ qua bản qua trạm)
    if (!isMuted()) G.ui.bubble(P.root, f, bubbleMs(f), 2.35 - HDROP + (G.nhanVat ? G.nhanVat.caoThem : 0)); // chính mình cũng thấy câu đã lọc
    return true;
  }
  // Kiểm thử: gửi thẳng một gói không qua lọc / hạn mức phía gửi (phía nhận mới là hàng rào thật); gọi thẳng hàm nhận với dữ liệu giả
  function raw(kind, obj) { const f = kind === 'st' ? sendSt : kind === 'ge' ? sendGe : kind === 'ch' ? sendCh : null; if (!room || !f) return false; try { f(obj); return true; } catch (e) { return false; } }
  function inject(kind, data, peerId) { const t0 = performance.now(); (kind === 'st' ? onState : kind === 'ge' ? onGesture : onChat)(data, peerId); return performance.now() - t0; }
  function hide(peerId, on) {
    if (on === undefined) on = !hidden.has(peerId);
    if (on) hidden.add(peerId); else hidden.delete(peerId);
    const p = peers.get(peerId);
    if (p) { if (on) unmarkSeat(p); else p.markTry = 0; }
    G.events.emit('chung:change');
    G.events.emit('chung:hide', peerId, on);
    return on;
  }

  // =====================================================================
  //  TƯ THẾ (cùng bảng với 06-player.js) + cử chỉ đặt sẵn
  // =====================================================================
  const T = { lx: 0, lz: 0, rx: 0, rz: 0, hip: 0, head: 0, sit: 0 };
  const set = (lx, lz, rx, rz, hip = 0, head = 0, sit = 0) => { T.lx = lx; T.lz = lz; T.rx = rx; T.rz = rz; T.hip = hip; T.head = head; T.sit = sit; };
  const bowCurve = (x) => 0.5 - 0.5 * Math.cos(x * TAU);
  function poseTargets(p, time) {
    const t = p.poseT;
    switch (p.pose) {
      case 'pray': set(-1.15, -0.5, -1.15, 0.5, 0.06, 0.16); break;
      case 'bow': { const b = bowCurve(t / 2.6); set(-1.15, -0.5, -1.15, 0.5, 0.08 + b * 0.42, 0.18 + b * 0.15); break; }
      case 'incense': { const b = bowCurve(t / 2.4); set(-1.55, -0.42, -1.55, 0.42, 0.05 + b * 0.3, 0.1 + b * 0.12); break; }
      case 'offer': set(-1.35, -0.25, -1.35, 0.25, 0.25, 0.3); break;
      case 'strike': set(-1.5, -0.16, -1.5, 0.16, -0.07, -0.05); break;
      case 'sit': set(-0.55, -0.32, -0.55, 0.32, 0.02, 0.1, 1); break;
      case 'sitPray': set(-1.15, -0.5, -1.15, 0.5, 0.04, 0.16, 1); break;
      case 'sitMo': set(-1.1, -0.42, -1.2, 0.18, 0.04, 0.12, 1); break;
      case 'shake': { const s = Math.sin(t * 30) * 0.1; set(-0.95 + s, -0.46, -0.95 + s, 0.46, 0.06, 0.12); break; }
      case 'write': set(-0.75, -0.34, -0.85, 0.3, 0.08, 0.3); break;
      case 'release': set(-0.75, -0.25, -0.75, 0.25, 0.5, 0.25); break;
      case 'wave': set(0.05, 0.34, -2.6 + Math.sin(t * 9) * 0.25, 0.25, 0, 0); break;
      default: { const w = Math.sin(time * 1.6 + p.ph) * 0.03; set(0.05 + w, 0.34, 0.05 + w, -0.34, 0, Math.sin(time * 0.7 + p.ph) * 0.03); }
    }
    if (p.gest) { // cử chỉ đè lên tư thế trong vài giây (giữ nguyên ngồi / đứng)
      const g = GEST[p.gest], t2 = p.gestT;
      if (!g || t2 > g.dur) p.gest = '';
      else if (p.gest === 'pray') { T.lx = -1.15; T.lz = -0.5; T.rx = -1.15; T.rz = 0.5; T.hip = Math.max(T.hip, 0.05); T.head = 0.16; }
      else if (p.gest === 'bow') { const b = bowCurve(t2 / 2.6); T.lx = -1.15; T.lz = -0.5; T.rx = -1.15; T.rz = 0.5; T.hip = (T.sit ? 0.04 : 0.08) + b * (T.sit ? 0.3 : 0.42); T.head = 0.18 + b * 0.15; }
      else if (p.gest === 'wave') { T.rx = -2.6 + Math.sin(t2 * 9) * 0.25; T.rz = 0.25; }
    }
  }

  // =====================================================================
  //  GHI MA TRẬN (cùng cách với 20-crowd.js: gốc × hông × từng bộ phận; biến tạm dùng lại)
  // =====================================================================
  const _pv = new V3(), _sv = new V3(), _one = new V3(1, 1, 1), _zeroV = new V3(), _tv = new V3();
  const _q = new THREE.Quaternion(), _qI = new THREE.Quaternion(), _e = new THREE.Euler();
  const _rootM = new M4(), _hipM = new M4(), _neckM = new M4(), _bodyM = new M4(), _armM = new M4(), _loc = new M4(), _tmp = new M4();
  function writeAvatar(p, time) {
    const a = p.a, sl = p.slot, sit = a.sit, k = p.vis * p.vis * (3 - 2 * p.vis); // k: thu về chân khi mờ dần
    const nv = !!(G.nhanVat && G.nhanVat.veXa(p, k)); // người này chọn nhân vật mô hình 3D và mô hình đã tải xong: 06-nhan-vat.js vẽ thân (xương, ngồi, màu áo); ở đây chỉ còn bóng, bảng tên, điểm gắn bong bóng
    const bob = p.walkAmt * Math.abs(Math.sin(p.phase)) * 0.045 + Math.sin(time * 1.6 + p.ph) * 0.006 * (1 - p.walkAmt);
    const vy = p.y + (bob - sit * 0.34) * HS;
    const hy = p.yaw * 0.5; _q.set(0, Math.sin(hy), 0, Math.cos(hy));
    _rootM.compose(_pv.set(p.x, vy, p.z), _q, _sv.set(k * HS, k * HS, k * HS));
    _e.set(a.hip, 0, 0, 'XYZ'); _q.setFromEuler(_e);
    _hipM.multiplyMatrices(_rootM, _loc.compose(_pv.set(0, HIP, 0), _q, _one));
    _bodyM.copy(_hipM); const be = _bodyM.elements; be[12] -= HIP * be[4]; be[13] -= HIP * be[5]; be[14] -= HIP * be[6];
    mBody.setMatrixAt(sl, _bodyM);
    _e.set(a.head, 0, 0, 'YXZ'); _q.setFromEuler(_e);
    _neckM.multiplyMatrices(_hipM, _loc.compose(_pv.set(0, NECK - HIP, 0), _q, _one));
    mHead.setMatrixAt(sl, _neckM); mHair.setMatrixAt(sl, _neckM); mFace.setMatrixAt(sl, _neckM);
    for (let j = 0; j < 2; j++) {
      const left = j === 0;
      _e.set(left ? a.lx : a.rx, 0, left ? a.lz : a.rz, 'XYZ'); _q.setFromEuler(_e);
      _armM.multiplyMatrices(_hipM, _loc.compose(_pv.set(left ? SHX : -SHX, SHY - HIP, 0), _q, _one));
      mArms.setMatrixAt(sl * 2 + j, _armM); mHands.setMatrixAt(sl * 2 + j, _armM);
    }
    if (sit > 0.5) { mFeet.setMatrixAt(sl * 2, ZERO); mFeet.setMatrixAt(sl * 2 + 1, ZERO); }
    else {
      const fs = Math.sin(p.phase) * p.walkAmt * (1 - (p.nhayK || 0)), fu = (p.nhayK || 0) * 0.12; // fu: co chân khi nhảy
      _tmp.multiplyMatrices(_rootM, _loc.compose(_pv.set(0.11, 0.05 + Math.max(0, fs) * 0.05 + fu, 0.04 + fs * 0.1), _qI, _one)); mFeet.setMatrixAt(sl * 2, _tmp);
      _tmp.multiplyMatrices(_rootM, _loc.compose(_pv.set(-0.11, 0.05 + Math.max(0, -fs) * 0.05 + fu, 0.04 - fs * 0.1), _qI, _one)); mFeet.setMatrixAt(sl * 2 + 1, _tmp);
    }
    if (sit > 0.12) { _tmp.multiplyMatrices(_rootM, _loc.compose(_zeroV, _qI, _sv.setScalar(Math.max(0.01, sit)))); mLegs.setMatrixAt(sl, _tmp); }
    else mLegs.setMatrixAt(sl, ZERO);
    if (nv) { mBody.setMatrixAt(sl, ZERO); mHead.setMatrixAt(sl, ZERO); mHair.setMatrixAt(sl, ZERO); mFace.setMatrixAt(sl, ZERO); mLegs.setMatrixAt(sl, ZERO); for (let j = 0; j < 2; j++) { mArms.setMatrixAt(sl * 2 + j, ZERO); mHands.setMatrixAt(sl * 2 + j, ZERO); mFeet.setMatrixAt(sl * 2 + j, ZERO); } } // giấu dáng hoạt hình của ô này
    mShadow.setMatrixAt(sl, _loc.compose(_pv.set(p.x, p.gy + 0.025, p.z), _qI, _sv.set(0.95 * k * HS * (1 + sit * 0.1), 1, 0.95 * k * HS)));
    // bảng tên: trên đầu, mờ theo khoảng cách máy quay và theo độ hiện (ẩn cùng người khi trong nêm máy quay gõ mõ)
    const t = tagFor(sl);
    if (t.name !== p.name) drawTag(t, p.name);
    t.sprite.position.set(p.x, vy + 1.95 - HDROP + p.nvCao, p.z);
    p.bv.set(p.x, vy, p.z); // điểm gắn bong bóng lời nói (G.ui.bubble đọc qua p.getBV)
    const op = tagK(p, vy);
    t.sprite.material.opacity = op; t.sprite.visible = op > 0.02;
  }
  // độ hiện của bảng tên: độ hiện của người × mờ dần theo khoảng cách tới máy quay (rõ trong 32 m, hết ở 40 m)
  function tagK(p, vy) {
    _tv.set(p.x, vy + 1, p.z);
    return p.vis * clamp((40 - _tv.distanceTo(G.camera.position)) / 8, 0, 1);
  }
  // Điểm neo bảng tên (module giọng nói đặt dấu sóng nói bên cạnh): tâm bảng tên trong thế giới, k = độ hiện đúng bằng độ mờ của bảng tên, half = nửa bề ngang tấm tên (mét); null khi người này chưa có ô vẽ
  function anchor(p) {
    if (!p || !built || p.slot < 0) return null;
    const t = tags[p.slot], vy = p.bv.y;
    return { x: p.x, y: vy + 1.95 - HDROP + (p.nvCao || 0), z: p.z, k: tagK(p, vy), half: t && t.half ? t.half : 0.625 };
  }

  // =====================================================================
  //  KẾT NỐI: Trystero (tải động khi bật), một phòng cố định (+ mã nhóm riêng), ba "hành động": st (trạng thái), ge (cử chỉ), ch (lời nói)
  // =====================================================================
  let lib = null, room = null, sendSt = null, sendGe = null, sendCh = null, gen = 0, sendTimer = 0;
  let roomCode = ''; // mã nhóm của phòng đang vào ('' = phòng chung)
  let held = false, enterHeld = false, noticeDue = false; // giữ phòng mặc định (holdDefault); enterHeld: 'enter' đã đến lúc đang giữ; noticeDue: lúc đó người chơi chưa từng chọn công tắc
  let status = 'off', statusMsg = '', statusMsgAt = 0; // off | loading | connecting | on | error; statusMsg (từ onJoinError) tự xoá sau 30 giây hoặc khi có người mới gửi trạng thái
  let lastSent = null, lastSentAt = 0;
  const evlog = []; // nhật ký ngắn (≤ 80 dòng, chỉ trong bộ nhớ) để gỡ lỗi / kiểm tra: { t (giây), ev, id }
  function dbg(ev, id) { evlog.push({ t: Math.round(now() * 1000) / 1000, ev, id: id || '' }); if (evlog.length > 80) evlog.shift(); }
  // ---------- Chẩn đoán hiện trong Cài đặt ("Chi tiết kết nối"): để người dùng điện thoại chụp màn hình khi không thấy nhau ----------
  // Chỉ là bộ đếm và lời lỗi ngắn trong bộ nhớ (không địa chỉ IP, không lưu xuống máy): số điểm hẹn đang mở, số lần bắt tay WebRTC
  // (nối được / hỏng / bỏ dở), lỗi gần nhất của thư viện, phiên bản iOS và việc trang đang mở trong trình duyệt nhúng của một ứng dụng.
  const diag = { hs: 0, ok: 0, fail: 0, drop: 0, relay: 0, err: [], rej: new Set() }; // rej: điểm hẹn từ chối loại tin của Trystero (vô hại khi các điểm hẹn khác vẫn nhận)
  function diagErr(m) { m = String(m == null ? '' : m).replace(/\s+/g, ' ').trim().slice(0, 160); if (!m) return;
    const rj = /relay failure from wss?:\/\/([^\s/]+)/i.exec(m); if (rj) { if (!diag.rej.has(rj[1])) { diag.rej.add(rj[1]); G.events.emit('chung:change'); } return; } if (diag.err[diag.err.length - 1] === m) return; diag.err.push(m); if (diag.err.length > 3) diag.err.shift(); G.events.emit('chung:change'); }
  const ENV = (() => {
    const ua = navigator.userAgent || '';
    const iosDev = /\b(?:iPhone|iPad|iPod)\b/.test(ua);
    const m = / OS (\d+)_(\d+)/.exec(ua);
    // trình duyệt nhúng: Facebook / Messenger / Instagram / Zalo / Line / TikTok / ứng dụng Google; WebView Android có "; wv)";
    // trên iPhone, Safari / Chrome / Firefox / Edge đều có "Safari/" trong UA, còn WKWebView của ứng dụng thì không; web app trên Màn hình chính (navigator.standalone) cũng không có "Safari/" nhưng KHÔNG phải trình duyệt nhúng
    const inApp = /FBAN|FBAV|FB_IAB|Messenger|Instagram|Zalo|Line\/|TikTok|musical_ly|Bytedance|; wv\)|GSA\//i.test(ua) || (iosDev && !/Safari\//.test(ua) && navigator.standalone !== true);
    return { ios: iosDev && m ? m[1] + '.' + m[2] : '', inApp, rtc: typeof window.RTCPeerConnection === 'function' };
  })();
  let rtcClass = null;
  let turnMemo = null, turnBad = '';
  function turnList() { // danh sách máy chủ chuyển tiếp DÙNG THẬT: trình duyệt kiểm MỘT lần; sai thì bỏ cả danh sách (và ghi lỗi) để trang vẫn nối bằng STUN
    if (turnMemo) return turnMemo;
    let list = [];
    if (TURN_SERVERS.length && typeof window.RTCPeerConnection === 'function') {
      try { new window.RTCPeerConnection({ iceServers: TURN_SERVERS }).close(); list = TURN_SERVERS; }
      catch (e) { turnBad = 'Danh sách máy chủ chuyển tiếp (TURN_SERVERS) sai nên đã bỏ qua: ' + ((e && e.message) || e); diagErr(turnBad); }
    }
    return (turnMemo = list);
  }
  function viaRelay(pc) { // nối xong: cặp ứng viên đang dùng có đi qua TURN không (đọc candidateType, không đọc địa chỉ); không có danh sách thì không cặp nào đi qua
    if (!turnList().length) return;
    let tries = 0;
    const look = () => {
      if (pc.connectionState === 'closed') return;
      let stats; try { stats = pc.getStats(); } catch (e) { return; }
      stats.then((rep) => {
        let pair = null;
        rep.forEach((s) => { if (s.type === 'transport' && s.selectedCandidatePairId) pair = rep.get(s.selectedCandidatePairId) || pair; });
        if (!pair) rep.forEach((s) => { if (!pair && s.type === 'candidate-pair' && s.state === 'succeeded' && s.nominated) pair = s; });
        if (!pair) { if (++tries < 5) setTimeout(look, 1000); return; }
        const l = rep.get(pair.localCandidateId), r = rep.get(pair.remoteCandidateId);
        if ((l && l.candidateType === 'relay') || (r && r.candidateType === 'relay')) { diag.relay++; G.events.emit('chung:change'); }
      }).catch(() => { /* bỏ qua */ });
    };
    setTimeout(look, 300);
  }
  function makeRtcClass() { // lớp RTCPeerConnection riêng truyền cho Trystero (tuỳ chọn rtcPolyfill): chỉ ĐẾM trạng thái bắt tay, không đọc địa chỉ
    if (rtcClass || !ENV.rtc) return rtcClass;
    const O = window.RTCPeerConnection;
    rtcClass = class extends O {
      constructor(...a) {
        super(...a);
        let seen = false, done = false;
        const check = () => {
          if (!seen && this.remoteDescription) { seen = true; diag.hs++; G.events.emit('chung:change'); }
          if (!seen || done) return;
          const c = this.connectionState, i = this.iceConnectionState;
          if (c === 'connected' || i === 'connected' || i === 'completed') { done = true; diag.ok++; G.events.emit('chung:change'); viaRelay(this); }
          else if (c === 'failed' || i === 'failed') { done = true; diag.fail++; G.events.emit('chung:change'); }
        };
        this.addEventListener('signalingstatechange', check);
        this.addEventListener('iceconnectionstatechange', check);
        this.addEventListener('connectionstatechange', check);
        this.__chungDone = () => { if (seen && !done) { done = true; diag.drop++; G.events.emit('chung:change'); } };
      }
      close() { try { if (this.__chungDone) this.__chungDone(); } catch (e) { /* bỏ qua */ } return super.close(); }
    };
    return rtcClass;
  }
  let diagHooked = false;
  function hookDiag() { // một lần: bắt cảnh báo "Trystero…" (relay từ chối, announce hỏng) và lỗi promise không ai bắt trong lúc đang bật
    if (diagHooked) return; diagHooked = true;
    const ow = console.warn.bind(console);
    console.warn = (...a) => { try { if (typeof a[0] === 'string' && /^Trystero/.test(a[0])) diagErr(a.map((x) => (x && x.message) || String(x)).join(' ').replace(/^Trystero:?\s*/, '')); } catch (e) { /* bỏ qua */ } return ow(...a); };
    const oe = console.error.bind(console);
    console.error = (...a) => { try { if (typeof a[0] === 'string' && /^Trystero/.test(a[0])) diagErr(a.map((x) => (x && x.message) || String(x)).join(' ').replace(/^Trystero:?\s*/, '')); } catch (e) { /* bỏ qua */ } return oe(...a); };
    window.addEventListener('unhandledrejection', (e) => { if (status === 'off') return; const r = e && e.reason; diagErr('lỗi: ' + ((r && r.message) || String(r))); });
  }
  function relayStats() { let open = 0, total = 0; try { const o = lib && lib.getRelaySockets ? lib.getRelaySockets() : {}; for (const k in o) { total++; if (o[k] && o[k].readyState === 1) open++; } } catch (e) { /* bỏ qua */ } return { open, total }; }
  function diagText() {
    if (!isOn() || status === 'off') return '';
    const r = relayStats(), tn = now();
    let nT = 0, nR = 0; // đang thấy bao nhiêu người bằng đường nào
    for (let i = 0; i < plist.length; i++) { const p = plist[i]; if (p.gone || !p.got || tn - p.last >= STALE_S) continue; if (p.truc && tn - p.dAt < TRAM_MOI) nT++; else nR++; }
    const parts = ['Chi tiết kết nối: trạm chuyển tin ' + (tram ? tram.soMo : 0) + '/' + TRAM.length + (coTram() ? (tram && tram.rot ? ' (đã rớt ' + tram.rot + ' lần)' : '') : ' (trình duyệt này không dùng được)'), 'đang thấy ' + nT + ' người nối thẳng, ' + nR + ' người qua trạm', 'điểm hẹn ' + r.open + '/' + (r.total || RELAYS) + (diag.rej.size ? ' (' + diag.rej.size + ' từ chối)' : ''), 'bắt tay ' + diag.hs + ' (nối ' + diag.ok + (diag.relay ? ', qua máy chủ chuyển tiếp ' + diag.relay : '') + ', hỏng ' + diag.fail + ', bỏ dở ' + diag.drop + ')'];
    if (!turnList().length) parts.push('chưa có máy chủ chuyển tiếp');
    if (ENV.ios) parts.push('iOS ' + ENV.ios);
    if (ENV.inApp) parts.push('trình duyệt trong ứng dụng');
    if (!ENV.rtc) parts.push('không có WebRTC (chỉ đi qua trạm, không có giọng nói)');
    if (LOCAL) parts.push('bản chạy trên máy: qua trạm chỉ thấy các bản chạy trên máy khác');
    let t = parts.join(' · ');
    if (diag.err.length) t += '\nLỗi gần nhất: ' + diag.err[diag.err.length - 1];
    if (turnBad && diag.err[diag.err.length - 1] !== turnBad) t += '\n' + turnBad; // khai sai máy chủ chuyển tiếp: lý do không bị lỗi khác che (diag.err chỉ giữ 3 dòng)
    return t;
  }
  const IN_APP_TIP = 'Bạn đang mở trang trong trình duyệt của một ứng dụng (Zalo, Messenger, Facebook…). Nếu không thấy ai, hãy mở bằng Safari hoặc Chrome: bấm nút ⋯ / ⋮ rồi chọn "Mở bằng trình duyệt".';
  function setStatus(s, msg) { status = s; statusMsg = msg || ''; statusMsgAt = statusMsg ? now() : 0; dbg('status:' + s); G.events.emit('chung:change'); }
  // Trystero 0.26: makeAction() trả về { send, onMessage }; bản cũ trả về [send, get] — hỗ trợ cả hai
  const quiet = (r) => { if (r && typeof r.catch === 'function') r.catch(() => { /* người nhận từ chối (quá cỡ) hoặc vừa rời đi: bỏ qua, không văng lỗi ra console */ }); return r; };
  function hook(action, fn) {
    if (Array.isArray(action)) { action[1]((data, peerId) => fn(data, peerId)); return (data, target) => quiet(action[0](data, target)); }
    action.onMessage = (data, meta) => fn(data, meta && meta.peerId);
    return (data, target) => quiet(action.send(data, target ? { target } : undefined));
  }
  // =====================================================================
  //  THẾ GIỚI CHUNG qua trạm chuyển tin (xem đầu tệp): mọi người đang bật thấy nhau ở đây, không phụ thuộc mã nhóm hay việc nối thẳng được
  // =====================================================================
  // Gói = 12 byte IV ngẫu nhiên + AES-GCM( JSON [loại, số thứ tự, dữ liệu] ); loại 's' trạng thái (như gói st, cờ vo luôn 0), 'g' cử chỉ, 'c' lời nói.
  // Số thứ tự tăng dần theo từng người gửi: phía nhận bỏ gói lặp (cùng gói tới từ hai trạm) và gói tới lộn thứ tự. Gói đúng một byte 0 = lời từ biệt.
  const THE_GIOI = ROOM + (LOCAL ? '|' + (typeof window.__chungTheGioi === 'string' && window.__chungTheGioi ? window.__chungTheGioi.slice(0, 40) : 'may-nha') : '');
  const TE = new TextEncoder(), TD = new TextDecoder();
  let tram = null, tramId = '', tramKhoa = null, tramKhoaP = null, tramGen = 0, tramSeq = 0, tramCho = false, tramGuiLuc = 0, tramWin = 0, tramN = 0, tramHen = 0;
  const tramStats = { gui: 0, nhan: 0, lap: 0, boTruc: 0, hong: 0, limited: 0 }; // đếm để kiểm tra: gói đã gửi, đã nhận và xử lý, lặp / lộn thứ tự, bỏ vì đường thẳng đang chạy, giải mã hỏng, vượt hạn mức
  const coTram = () => typeof taoTramChuyenTin === 'function' && typeof WebSocket === 'function' && !!(window.crypto && crypto.subtle && crypto.getRandomValues); // crypto.subtle chỉ có ở trang https / localhost
  const online = () => !!room || !!(tram && tram.soMo > 0); // đang ở trong chùa cùng mọi người bằng ít nhất một đường
  const ngoai = new Map(), NGOAI_MAX = 600; // id → lần cuối nghe thấy qua trạm: người đang có mặt nhưng sổ theo dõi đã đủ MAX_PEERS nên không dựng nhân vật; chỉ dùng để ĐẾM (coMat), tối đa 600 id
  let tramMoLuc = 0; // lúc trạm đầu tiên mở (0 = chưa trạm nào mở): 2 giây sau mới coi là đã nghe đủ mọi người (ai cũng báo còn đó mỗi giây)
  const ID_RE = /^[0-9A-Za-z_-]{8,64}$/;
  function idNgau() { const a = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz', b = crypto.getRandomValues(new Uint8Array(20)); let s = ''; for (let i = 0; i < 20; i++) s += a[b[i] % 62]; return s; }
  function tramKhoaLay() { // chủ đề gốc và khoá AES-GCM của thế giới: hai lần SHA-256 trên "ứng dụng|thế giới|mục đích" (tính một lần)
    return tramKhoaP || (tramKhoaP = (async () => {
      const h = async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', TE.encode(s)));
      const a = await h(APP_ID + '|' + THE_GIOI + '|chu-de'), b = await h(APP_ID + '|' + THE_GIOI + '|khoa');
      let hex = ''; for (let i = 0; i < 8; i++) hex += (a[i] + 256).toString(16).slice(1);
      return { goc: 'lcca/' + hex, khoa: await crypto.subtle.importKey('raw', b, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']) };
    })());
  }
  function tramBat() { // vào thế giới chung (gọi lại nhiều lần cũng chỉ mở một lần)
    if (tram || !coTram()) return;
    const g = ++tramGen;
    tramKhoaLay().then((kh) => {
      if (g !== tramGen || tram || !isOn()) return;
      tramId = (lib && lib.selfId) || tramId || idNgau(); // cùng id với kết nối ngang hàng khi thư viện đã tải: hai đường tin chỉ ra một người
      tramKhoa = kh.khoa;
      tram = taoTramChuyenTin({ tram: TRAM, goc: kh.goc, id: tramId, nhan: tramNhan, doi: tramDoi });
      dbg('tram:bat', tramId);
      tramDoi();
    }, (e) => diagErr('trạm chuyển tin: ' + ((e && e.message) || e)));
  }
  function tramTat() { // rời thế giới chung: từ biệt rồi đóng mọi socket tới trạm
    tramGen++; clearTimeout(tramHen); tramHen = 0; ngoai.clear(); tramMoLuc = 0;
    if (!tram) return;
    const tr = tram; tram = null;
    try { tr.dong(); } catch (e) { /* bỏ qua */ }
    dbg('tram:tat');
  }
  function tramChoMo() { // chỉ có đường qua trạm (không có phòng ngang hàng) mà 12 giây chưa trạm nào mở: báo, và vẫn thử tiếp
    clearTimeout(tramHen);
    tramHen = setTimeout(() => {
      tramHen = 0;
      if (!room && isOn() && status === 'connecting' && !(tram && tram.soMo > 0)) setStatus('error', 'Chưa nối được tới trạm chuyển tin nào. Trò chơi vẫn đang thử lại; bạn xem lại mạng nhé.');
    }, 12000);
  }
  function tramDoi() { // một trạm vừa mở xong hoặc vừa rớt
    const mo = !!(tram && tram.soMo > 0);
    if (mo) { if (!tramMoLuc) tramMoLuc = now(); tramCho = true; clearTimeout(tramHen); tramHen = 0; } else tramMoLuc = 0;
    if (!room && tram && isOn()) { // không có phòng ngang hàng: trạng thái hiển thị đi theo trạm
      if (mo) { if (status !== 'on') setStatus('on'); }
      else if (status === 'on') { setStatus('connecting'); tramChoMo(); }
    }
    G.events.emit('chung:change'); paintBar();
  }
  // Gói trạng thái lên trạm nào: trạm đầu tiên đang mở, cộng những trạm mà có người (còn mới) chỉ nghe thấy được ở đó — người ấy không tới được trạm đầu
  // của mình, nên mình phải nói ở trạm của họ thì họ mới thấy mình. Bình thường mọi người chung trạm đầu và mỗi gói chỉ đi một lần.
  function tramDich() {
    const d = [], k0 = tram.dau;
    if (k0 < 0) return d;
    d.push(k0);
    const t = now();
    for (let i = 0; i < plist.length; i++) {
      const p = plist[i];
      if (p.gone || t - p.rAt > TRAM_MOI || t - p.rk[k0] <= TRAM_MOI) continue;
      for (let k = 0; k < p.rk.length; k++) if (k !== k0 && t - p.rk[k] <= TRAM_MOI && d.indexOf(k) < 0 && tram.mo(k)) d.push(k);
    }
    return d;
  }
  function tramGui(kind, data, moi) { // moi = true: mọi trạm đang mở (cử chỉ, lời nói: ít và quan trọng); không thì theo tramDich()
    const tr = tram, khoa = tramKhoa;
    if (!tr || !khoa || tr.soMo < 1) return;
    const dich = moi ? null : tramDich();
    let plain;
    try { plain = TE.encode(JSON.stringify([kind, ++tramSeq, data])); } catch (e) { return; }
    const iv = crypto.getRandomValues(new Uint8Array(12));
    crypto.subtle.encrypt({ name: 'AES-GCM', iv }, khoa, plain).then((ct) => {
      if (tr !== tram) return; // đã rời trong lúc mã hoá
      const out = new Uint8Array(12 + ct.byteLength); out.set(iv); out.set(new Uint8Array(ct), 12);
      if (tr.gui(out, dich)) tramStats.gui++;
    }, () => { /* bỏ qua */ });
  }
  function tramNhan(k, id, u8) { // một gói của người <id> vừa tới từ trạm thứ k
    if (id === tramId || !ID_RE.test(id)) return; // gói của chính mình (trạm phát lại cho người gửi) hoặc chủ đề lạ
    const t = now(), p0 = peers.get(id);
    if (u8.length === 1) { // lời từ biệt (người đó tự rời, hoặc trạm phát di chúc khi socket của họ rớt): chưa gỡ ngay, 1,5 giây sau không có tin mới mới coi là đã rời
      if (u8[0] === 0) { ngoai.delete(id); if (p0) { p0.byeAt = t; if (!(p0.truc && t - p0.dAt < TRAM_MOI)) p0.bye = t; } }
      return;
    }
    if (u8.length < 30 || u8.length > TRAM_MAX) return;
    if (t - tramWin >= 1) { tramWin = t; tramN = 0; }
    if (++tramN > TRAM_RATE) { tramStats.limited++; return; } // quá nhiều gói trong một giây (có kẻ dội chủ đề): bỏ trước khi tốn công giải mã
    if (p0) {
      p0.rAt = t; p0.rk[k] = t;
      if (p0.truc && t - p0.dAt < TRAM_MOI) { tramStats.boTruc++; return; } // người này đang nối thẳng và còn gửi tin: bỏ bản qua trạm, khỏi giải mã
    } else if (peers.size >= MAX_PEERS) { if (ngoai.has(id) || ngoai.size < NGOAI_MAX) ngoai.set(id, t); return; } // sổ đã đủ chỗ: không dựng nhân vật, chỉ ghi nhận người này đang có mặt (để đếm)
    const tr = tram;
    crypto.subtle.decrypt({ name: 'AES-GCM', iv: u8.subarray(0, 12) }, tramKhoa, u8.subarray(12)).then((buf) => {
      if (tr !== tram) return;
      let m;
      try { m = JSON.parse(TD.decode(buf)); } catch (e) { tramStats.hong++; return; }
      if (!Array.isArray(m) || m.length !== 3 || !Number.isInteger(m[1]) || m[1] < 1) { tramStats.hong++; return; }
      const kind = m[0], q = m[1], d = m[2];
      let p = peers.get(id);
      if (p && p.truc && now() - p.dAt < TRAM_MOI) { tramStats.boTruc++; return; }
      if (kind === 's') {
        if (p && q <= p.rq) { tramStats.lap++; return; }
        onState(d, id, 1);
        p = peers.get(id);
        if (p) {
          p.rq = q; const t2 = now(); p.rAt = t2; p.rk[k] = t2; tramStats.nhan++;
          if (p.byeAt >= t) p.bye = p.byeAt; // lời từ biệt tới SAU gói này nhưng được xử lý trước (giải mã mất một nhịp): gói cũ không được xoá lời từ biệt mới hơn
        }
      } else if (kind === 'g' || kind === 'c') {
        if (!p || q <= p.rqe) { tramStats.lap++; return; }
        p.rqe = q; tramStats.nhan++;
        (kind === 'g' ? onGesture : onChat)(d, id);
      }
    }, () => { tramStats.hong++; }); // không giải mã được: không phải gói của thế giới này
  }

  function myState() {
    const act = G.activity.current || '';
    let seat = -1;
    if (act === 'ngoi' && G.crowd && G.crowd.seats) seat = G.crowd.seats.held;
    const r2 = (v) => Math.round(v * 100) / 100;
    return { v: 1, n: myName(), x: r2(P.pos.x), z: r2(P.pos.z), h: r2(P.pos.y), j: P.nhayTT && P.nhayTT.bay ? r2(Math.max(0.01, P.nhayTT.h)) : 0, y: r2(P.yaw), p: P.pose, a: act, s: seat, vo: voFlags(), c: G.nhanVat ? G.nhanVat.id : '' }; // c: nhân vật đã chọn (06-nhan-vat.js); máy bản cũ bỏ qua trường lạ
  }
  function maybeSend(force, target) {
    if (!G.started || (!room && !tram)) return;
    const st = myState(), t = now();
    const changed = force || !lastSent || st.x !== lastSent.x || st.z !== lastSent.z || st.h !== lastSent.h || st.j !== lastSent.j || st.y !== lastSent.y || st.p !== lastSent.p || st.a !== lastSent.a || st.s !== lastSent.s || st.n !== lastSent.n || st.vo !== lastSent.vo || st.c !== lastSent.c || t - lastSentAt > HEARTBEAT;
    if (changed) {
      if (!target) { lastSent = st; lastSentAt = t; tramCho = true; }
      if (room && sendSt) { try { sendSt(st, target); } catch (e) { /* mất kết nối thì bỏ qua, lần sau gửi lại */ } }
    }
    // qua trạm chuyển tin: thưa hơn (≤ TRAM_HZ lần/giây). Thay đổi rơi vào lúc chưa tới lượt thì tramCho giữ lại, nhịp 10 lần/giây kế tiếp gửi trạng thái mới nhất;
    // cờ giọng nói không đi qua trạm (chỉ người cùng phòng ngang hàng mới cần biết)
    if (!target && tramCho && tram && (force || t - tramGuiLuc >= 1 / TRAM_HZ)) {
      tramCho = false; tramGuiLuc = t;
      tramGui('s', st.vo ? Object.assign({}, st, { vo: 0 }) : st);
    }
  }
  const onUnload = () => { // đóng trang / chuyển trang: rời phòng ngang hàng và từ biệt trên trạm (socket rớt thì trạm còn phát di chúc giúp)
    if (room) { try { room.leave(); } catch (e) { /* bỏ qua */ } }
    if (tram) { try { tram.tuBiet(); } catch (e) { /* bỏ qua */ } }
  };
  function closeRelays() { // tắt công tắc: đóng luôn các socket tới relay Nostr (không để mở tới khi tải lại trang); bật lại sẽ nối lại
    if (!lib) return;
    try { if (lib.pauseRelayReconnection) lib.pauseRelayReconnection(); } catch (e) { /* bỏ qua */ }
    try { const o = lib.getRelaySockets ? lib.getRelaySockets() : {}; for (const k in o) { try { if (o[k] && o[k].readyState < 2) o[k].close(); } catch (e) { /* bỏ qua */ } } } catch (e) { /* bỏ qua */ }
  }
  // Thư viện nối thẳng (Trystero) tải một lần cho cả đời trang; trình duyệt ghi nhớ import() hỏng suốt đời trang, nên hỏng thì phải tải lại trang mới thử lại được
  let libP = null;
  const taiLib = () => libP || (libP = import('trystero').then((m) => { lib = m; dbg('lib:loaded'); return m; }));
  function libHong(e) { // không tải được: vẫn thấy mọi người qua trạm chuyển tin; chỉ giọng nói nhóm (cần nối thẳng) là chưa dùng được
    console.warn('[đi chùa chung] không tải được thư viện nối thẳng', e);
    diagErr('không tải được thư viện nối thẳng (giọng nói nhóm chưa dùng được; tải lại trang để thử lại): ' + ((e && e.message) || e));
  }
  // Vào chùa cùng mọi người. Hai đường chạy song song và độc lập: THẾ GIỚI CHUNG qua trạm chuyển tin (ai cũng thấy ai, mạng nào cũng được) và phòng ngang hàng
  // Trystero (nối thẳng khi được; có mã nhóm thì là phòng của nhóm, nơi có giọng nói). Một đường hỏng thì đường kia vẫn chạy.
  async function connect() {
    held = enterHeld = noticeDue = false; // kết nối nào cũng kết thúc việc giữ phòng mặc định (holdDefault)
    const g = ++gen;
    dbg('connect', codeOf());
    diag.hs = diag.ok = diag.fail = diag.drop = diag.relay = 0; diag.err.length = 0; diag.rej.clear();
    turnList(); if (turnBad) diagErr(turnBad); // lỗi danh sách máy chủ chuyển tiếp (nếu có) hiện lại sau khi xoá bộ đếm
    hookDiag();
    if (ENV.rtc && !lib) { // chờ thư viện trước để id qua trạm trùng với id nối thẳng; quá LIB_CHO thì đi tiếp bằng trạm, thư viện tới sau sẽ vào phòng sau
      setStatus('loading');
      const r = await Promise.race([taiLib().then(() => 'ok', (e) => ({ e })), new Promise((res) => setTimeout(() => res('cham'), LIB_CHO))]);
      if (g !== gen) return; // đã tắt hoặc đổi mã trong lúc tải
      if (r === 'cham') { dbg('lib:cham'); taiLib().then(() => { if (g === gen && !room) vaoPhong(g); }, (e) => { if (g === gen) libHong(e); }); }
      else if (r !== 'ok') libHong(r.e);
    }
    ensureMeshes();
    window.addEventListener('beforeunload', onUnload); window.addEventListener('pagehide', onUnload); // điện thoại hay bỏ qua beforeunload
    clearInterval(sendTimer);
    sendTimer = setInterval(() => maybeSend(false), 1000 / SEND_HZ); // đồng hồ riêng (không theo khung hình): ≤ 10 lần/giây khi đổi, ≥ 1 lần/giây để báo "còn đó" kể cả khi thẻ bị ẩn
    tramBat();
    if (lib && ENV.rtc) vaoPhong(g);
    if (!room) { // không có phòng ngang hàng (máy không có WebRTC, thư viện chưa tới / không tải được, hay joinRoom hỏng): chỉ còn đường qua trạm
      if (coTram()) { const mo = !!(tram && tram.soMo > 0); setStatus(mo ? 'on' : 'connecting'); if (!mo) tramChoMo(); }
      else setStatus('error', !ENV.rtc ? 'Trình duyệt này không kết nối được với mọi người. Bạn mở trang bằng Safari hoặc Chrome bản mới nhé.' : !lib ? 'Không tải được phần đi chùa cùng mọi người. Bạn tải lại trang để thử lại nhé.' : 'Chưa kết nối được. Bạn thử lại sau nhé.');
      maybeSend(true);
      paintBar();
    }
  }
  function vaoPhong(g) { // vào phòng ngang hàng của Trystero: phòng chung khi không có mã, phòng của nhóm khi có mã. Hỏng thì thôi: thế giới chung qua trạm vẫn chạy
    if (tram && tram.id !== lib.selfId) { tramTat(); tramBat(); } // trạm đã mở bằng id tạm trước khi thư viện tới: mở lại bằng id của kết nối ngang hàng, để mỗi người chỉ là MỘT người ở máy khác
    try { if (lib.resumeRelayReconnection) lib.resumeRelayReconnection(); } catch (e) { /* bỏ qua */ }
    const code = codeOf(); roomCode = code;
    try {
      const rc = makeRtcClass();
      room = lib.joinRoom({ appId: APP_ID, maxReceiveBytes: MAX_RECV, relayConfig: { redundancy: RELAYS, warnOnRelayFailure: true }, ...(turnList().length ? { turnConfig: turnList() } : {}), ...(rc ? { rtcPolyfill: rc } : {}) }, ROOM + (code ? '-' + code : ''), {
        // không nối thẳng được với một người: họ vẫn hiện qua trạm chuyển tin, nên chỉ ghi vào "Chi tiết kết nối"; lời báo chỉ hiện khi không trạm nào đang mở
        onJoinError: (d) => { console.warn('[đi chùa chung] một người chưa nối thẳng được', d && d.error); diagErr(d && d.error); dbg('join:error', d && d.peerId); if (g === gen && !(tram && tram.soMo > 0)) setStatus('on', 'Có người chưa kết nối được tới bạn (mạng của một trong hai bên chặn kết nối trực tiếp).'); },
      });
      sendSt = hook(room.makeAction('st'), onState);
      sendGe = hook(room.makeAction('ge'), onGesture);
      sendCh = hook(room.makeAction('ch'), onChat);
      room.onPeerJoin = (id) => { if (g !== gen) return; dbg('peer:join', id); const p = addPeer(id); if (p) { p.truc = true; maybeSend(true, id); } G.events.emit('chung:peer-join', id); G.events.emit('chung:change'); };
      room.onPeerLeave = (id) => {
        if (g !== gen) return;
        dbg('peer:leave', id);
        const p = peers.get(id), t = now();
        if (p) {
          p.truc = false; p.dAt = 0;
          if (t - p.rAt > TRAM_MOI || t - p.byeAt < 6) p.gone = true; // không còn tin qua trạm (hoặc vừa từ biệt): đã rời chùa → mờ dần rồi gỡ; còn tin qua trạm thì họ chỉ rời phòng ngang hàng (đổi nhóm, rớt đường thẳng), vẫn hiện
          if (p.vo) { p.vo = 0; G.events.emit('chung:vo', id, 0); } // rời phòng thì không còn nghe hay nói nữa
        }
        G.events.emit('chung:peer-leave', id);
        G.events.emit('chung:change');
      };
    } catch (e) {
      console.warn('[đi chùa chung] chưa vào được phòng ngang hàng', e); diagErr('chưa vào được phòng ngang hàng: ' + ((e && e.message) || e)); room = null; sendSt = sendGe = sendCh = null;
      return false;
    }
    setStatus('on');
    G.events.emit('chung:room', { room, code }); // module giọng nói gắn onPeerStream vào phòng mới trước khi gói trạng thái đầu tiên (mang cờ vo) được gửi
    maybeSend(true);
    paintBar();
    return true;
  }
  function disconnect(giuTram) { // giuTram = true: chỉ rời phòng ngang hàng (đổi mã nhóm), vẫn ở trong thế giới chung qua trạm; không thì rời hẳn
    gen++;
    dbg('disconnect');
    if (!giuTram) {
      clearInterval(sendTimer); sendTimer = 0;
      window.removeEventListener('beforeunload', onUnload); window.removeEventListener('pagehide', onUnload);
    }
    const had = !!room; // tắt công tắc gọi disconnect() hai lần (lần đầu qua sự kiện 'save'): chỉ báo khi thật sự có phòng để rời
    if (room) { try { room.leave(); } catch (e) { /* bỏ qua */ } }
    room = null; sendSt = sendGe = sendCh = null; lastSent = null;
    closeRelays();
    if (!giuTram) tramTat();
    const t = now();
    for (let i = 0; i < plist.length; i++) { // người nào còn tin qua trạm thì ở lại (khi giữ trạm); còn lại mờ dần rồi gỡ. Cờ giọng nói thuộc về phòng vừa rời
      const p = plist[i];
      p.truc = false; p.dAt = 0; p.vo = 0;
      if (!giuTram || t - p.rAt > TRAM_MOI) p.gone = true;
    }
    if (had) G.events.emit('chung:room', { room: null, code: codeOf() }); // module giọng nói đóng micro và dọn kết nối trước khi bảng trạng thái vẽ lại
    setStatus('off');
    closeChat();
  }
  function enable(on) {
    on = !!on;
    const c = cfgWrite();
    const was = c.on; c.on = on; persist();
    if (on) { if (G.started) connect(); if (!was) G.ui.toast(ENV.inApp ? IN_APP_TIP : 'Đang kết nối với mọi người cùng đi chùa…', ENV.inApp ? 6000 : 2600); }
    else { disconnect(); if (was) G.ui.toast('Đã tắt đi chùa chung. Không còn gửi gì nữa.', 2600); }
    paintBar(); G.events.emit('chung:change');
  }
  function setCode(code) {
    const nc = cleanCode(code);
    if (nc === codeOf()) return; // không đổi thì không tạo khoá trong save
    const c = cfgWrite(); c.code = nc; persist();
    if (c.on && room && roomCode !== nc) { disconnect(true); connect(); } // sự kiện "save" có thể đã vào lại đúng phòng; đổi mã chỉ đổi phòng ngang hàng (nhóm giọng nói), thế giới chung qua trạm giữ nguyên
    G.events.emit('chung:change');
  }
  // Câu báo MỘT lần trên mỗi máy cho người chưa từng tự chọn công tắc (kể cả trong trình duyệt nhúng); báo xong ghi on vào save để lần sau không báo nữa.
  // Không báo khi kết nối không khởi động được (status 'error', ví dụ không có WebRTC): lúc đó câu "đang đi chùa cùng mọi người" không đúng.
  const NOTICE = 'Bạn đang đi chùa cùng mọi người: người khác thấy tên và nhân vật của bạn. Muốn đi một mình thì tắt trong ' + caiDat() + '.';
  function noticeOnce() {
    if (status === 'error' || chose()) return;
    G.ui.toast(NOTICE, 5200); cfgWrite(); persist();
  }
  // Giữ phòng mặc định: module 23 gọi holdDefault() khi link mời có mã nhóm khác mã đang lưu, để người được mời không đi qua phòng chung lúc vào chùa.
  // Đang giữ thì 'enter' không nối phòng, không báo và không ghi gì vào save (IN_APP_TIP vẫn hiện); nó chỉ nhớ enterHeld và noticeDue (lúc đó người chơi chưa từng chọn?),
  // vì sau đó họ có thể đổi cài đặt giọng nói hay mã trong lúc giữ, khiến chose() thành true trước khi câu báo kịp hiện. connect() bất kỳ hay releaseDefault() kết thúc việc giữ.
  function holdDefault() { held = true; }
  function releaseDefault() { // làm đúng việc 'enter' đã bỏ qua: nối phòng từ cài đặt đã lưu và báo một lần nếu lúc 'enter' họ chưa từng chọn; không giữ thì không làm gì
    if (!held) return;
    const had = enterHeld, due = noticeDue; // connect() xoá hai cờ, nên đọc trước
    held = enterHeld = noticeDue = false;
    if (had && isOn() && !room && !tram) {
      connect();
      if (due && status !== 'error') { G.ui.toast(NOTICE, 5200); cfgWrite(); persist(); } // không gọi noticeOnce(): nó hỏi chose(), mà cài đặt có thể đã được ghi trong lúc giữ
    }
  }
  G.events.on('enter', () => {
    if (isOn()) {
      if (held) { enterHeld = true; noticeDue = !chose(); }
      else { connect(); noticeOnce(); }
      if (ENV.inApp) G.ui.toast(IN_APP_TIP, 6000);
    }
    paintBar();
  });
  let saveObj = G.save.data; // "Xoá dữ liệu trên máy" thay CẢ đối tượng save (G.save.reset), nên so sánh đối tượng để nhận ra nó
  G.events.on('save', () => { // tắt thì ngắt; đổi phòng thì vào lại; reset về mặc định (bật) mà chưa nối thì nối và báo (người đã tắt rồi xoá dữ liệu cũng được báo)
    const wasReset = G.save.data !== saveObj; saveObj = G.save.data;
    if (!isOn()) { if (room || tram) disconnect(); }
    else if (room && roomCode !== codeOf()) { disconnect(true); connect(); }
    else if (wasReset && isOn() && !room && !tram && G.started) { connect(); noticeOnce(); }
  });
  // Trang được trình duyệt lấy lại từ bộ nhớ "quay lại / tiến tới" (bfcache, hay gặp trên iPhone): lúc rời trang đã rời phòng và từ biệt, nên vào lại từ đầu
  window.addEventListener('pageshow', (e) => { if (e && e.persisted && isOn() && G.started && !held && (room || tram)) { disconnect(); connect(); } });
  G.events.on('activity:start', () => { maybeSend(true); closeChat(); });
  G.events.on('activity:end', () => maybeSend(true));
  G.events.on('player:teleport', () => maybeSend(true)); // 2026-12-11 đi nhanh (27-di-nhanh.js): gửi ngay chỗ mới, không chờ nhịp 0,1 giây

  // ---------- Cử chỉ: gửi cho mọi người + tự làm trên nhân vật mình ----------
  let gestLock = 0, gestTimer = 0;
  function gesture(g) {
    if (!isGest(g) || !online()) return;
    const t = now(); if (t - gestLock < 0.8) return; gestLock = t;
    try { if (sendGe) sendGe({ g }); } catch (e) { /* bỏ qua */ }
    tramGui('g', { g }, true); // và qua trạm chuyển tin, cho người không nối thẳng được
    G.audio?.play?.('ui');
    if (!G.activity.current && !P.locked) {
      P.setPose(g);
      clearTimeout(gestTimer);
      gestTimer = setTimeout(() => { if (P.pose === g && !G.activity.current) P.setPose('idle'); }, GEST[g].dur * 1000);
    }
  }

  // =====================================================================
  //  GIAO DIỆN: thanh cử chỉ + số người + ô nói (HUD) và mục trong bảng Cài đặt
  // =====================================================================
  G.ui.addStyle(`
  #chungBar{position:absolute;left:50%;bottom:calc(50px + var(--sb));transform:translateX(-50%);display:flex;align-items:center;gap:8px;pointer-events:none;transition:opacity .25s}
  #chungBar > *{pointer-events:auto} /* khoảng trống giữa các nút cho chạm xuyên qua */
  body.touch #chungBar{bottom:calc(178px + var(--sb))} /* trên cần điều khiển (tới 154px) và dòng "Kéo để đi" phía trên nó (tới 178px), trên nút hành động (tới 104px) */
  body:not(.touch) #actionBtn.show ~ #chungBar{bottom:calc(116px + var(--sb))} /* máy tính: nút hành động (dải 36–104px, neo phải, rộng theo nhãn) đang hiện → thanh nâng lên trên dải đó, không bao giờ giao nhau */
  body:not(.touch) #actionBtn.show ~ #chungChat{bottom:calc(170px + var(--sb))}
  #chungBar.hidden{display:none}
  body.in-activity #chungBar{opacity:0!important;pointer-events:none!important}
  body.in-activity #chungBar > *{pointer-events:none!important}
  .chung-n{display:flex;align-items:center;gap:6px;height:44px;padding:0 12px;border-radius:12px;border:1px solid var(--line);background:var(--panel);color:var(--gold2);font-weight:700;font-size:14px;box-shadow:var(--shadow);white-space:nowrap}
  .chung-n svg{width:20px;height:20px;fill:none;stroke:var(--gold2);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
  .chung-g{display:flex;align-items:center;gap:6px;width:auto;padding:0 12px;color:var(--gold2);font-weight:600;font-size:14px}
  .chung-g .l{white-space:nowrap}
  @media (max-width:1120px){.chung-g{padding:0;width:44px}.chung-g .l{display:none}} /* màn hẹp: chỉ biểu tượng (thanh đủ nhãn rộng ≈ 490px) */
  /* Điện thoại: nút "Cử chỉ" và "Nói" luôn có chữ; khay cử chỉ (mỗi nút có chữ) nổi phía trên thanh, hoặc trên viên micro khi màn dọc */
  body.touch #chungCuChi,body.touch #chungTalk,#chungKhay .chung-g{width:auto;padding:0 12px}
  body.touch #chungCuChi .l,body.touch #chungTalk .l,#chungKhay .chung-g .l{display:inline}
  #chungCuChi[aria-expanded="true"]{background:var(--panel2);border-color:var(--gold2)}
  #chungKhay{position:absolute;left:50%;bottom:calc(100% + 8px);transform:translateX(-50%);display:flex;gap:6px;padding:6px;border-radius:16px;
    background:var(--panel);border:1px solid var(--line);box-shadow:var(--shadow);white-space:nowrap;z-index:2}
  #chungKhay.tren-mic{bottom:calc(100% + 60px)}
  #chungKhay.hidden{display:none}
  #chungKhay .chung-g{box-shadow:none}
  #chungKhay{max-width:calc(100vw - 12px)}
  @media (max-width:380px){#chungKhay{gap:4px;padding:4px}#chungKhay .chung-g{padding:0 8px;gap:4px;font-size:13px}} /* 320–360px: ba nút có chữ vẫn vừa màn, chừa lề */
  /* Điện thoại xoay ngang (thấp ≤ 500px): thanh xuống sát đáy, giữa cần điều khiển và nút hành động — trước đây nó (và viên micro) nằm giữa màn hình, đè lên nhân vật.
     Nút hành động nhích lên 28px khi thanh đang hiện để hai thứ không bao giờ chung một hàng. */
  @media (max-height:500px) and (orientation:landscape){
    body.touch #chungBar{bottom:calc(8px + var(--sb))}
    body.touch.chung-bar #actionBtn{bottom:calc(64px + var(--sb))}
  }
  @media (max-height:500px) and (orientation:landscape) and (max-width:700px){
    body.touch #chungBar{left:calc(160px + var(--sl));transform:none} /* màn ngang hẹp: thanh đứng ngay bên phải cần điều khiển thay vì giữa màn */
  }
  /* Điện thoại, lần hai (2026-12-02, chủ trò: "giao diện này vẫn chưa ổn lắm, tôi cần gọn hơn nữa"): mỗi nút là một ô nhỏ 58×54
     (biểu tượng trên, chữ ngắn dưới); ô số người thu nhỏ và ẩn khi chưa có ai. Dọc: một cột sát mép phải ngay trên nút hành động,
     giữa màn để trống cho nhân vật (trước đây viên micro + hàng ba nút nằm giữa đáy màn). Ngang: một hàng ô nhỏ ở đáy. */
  @media (max-width:560px),(max-height:500px) and (orientation:landscape){
    body.touch #chungBar > .chung-g{flex-direction:column;justify-content:center;width:58px;height:54px;padding:5px 2px 4px;gap:3px;border-radius:14px}
    body.touch #chungBar > .chung-g svg{width:22px;height:22px}
    body.touch #chungBar > .chung-g .l{display:block;font-size:11.5px;line-height:1.1;font-weight:700;white-space:nowrap}
    body.touch #chungBar .chung-n{order:-2;height:30px;padding:0 9px;gap:4px;font-size:13px;border-radius:15px}
    body.touch #chungBar .chung-n svg{width:17px;height:17px}
    body.touch #chungBar .chung-n.zero{display:none}
    body.touch.chung-bar #actionBtn{bottom:calc(70px + var(--sb))}
  }
  @media (max-width:560px){
    body.touch #chungBar{left:auto;right:calc(12px + var(--sr));bottom:calc(114px + var(--sb));transform:none;flex-direction:column;align-items:flex-end;gap:8px}
    body.touch.chung-bar #actionBtn{bottom:calc(36px + var(--sb))}
    body.touch #chungKhay,body.touch #chungKhay.tren-mic{left:auto;right:calc(100% + 8px);bottom:0;transform:none;flex-direction:column;align-items:stretch} /* khay mở sang trái cột */
  }
  .chung-st{font-size:13px;color:var(--gold2);margin-top:6px;min-height:18px}
  .chung-dg{font-size:12px;color:var(--muted);margin-top:4px;line-height:1.4;white-space:pre-line;overflow-wrap:anywhere}
  .chung-dg:empty,.chung-adv.hidden{display:none}
  .chung-adv{font-size:13px;color:var(--gold2);margin-top:6px;line-height:1.4}
  .chung-ip{font-size:13px;color:var(--muted);margin-top:6px;line-height:1.4}
  .chung-code{display:flex;gap:10px;align-items:center;margin-top:10px}
  .chung-code input{flex:1;min-width:0;text-align:center;font-size:16px;padding:10px 12px}
  .snd-row.chung-off .chung-more{display:none}
  #chungChat{position:absolute;left:50%;bottom:calc(104px + var(--sb));transform:translateX(-50%);width:min(94vw,520px);background:var(--panel);border:1px solid var(--line);border-radius:16px;padding:10px 10px 8px;box-shadow:var(--shadow);pointer-events:auto}
  body.touch #chungChat{bottom:calc(214px + var(--sb))}
  #chungChat.hidden,body.in-activity #chungChat{display:none}
  .chung-chat-row{display:flex;gap:8px;align-items:center}
  .chung-chat-row input{flex:1;min-width:0;padding:10px 12px;font-size:16px}
  .chung-chat-row .btn{min-height:44px;padding:8px 14px}
  .chung-chat-hint{display:flex;justify-content:space-between;gap:10px;margin-top:6px;font-size:12px;color:var(--muted);font-style:italic}
  .bubble{overflow-wrap:anywhere;word-break:break-word}
  .chung-sub{margin-top:10px}
  .chung-people{display:flex;flex-direction:column;gap:6px;margin-top:10px}
  .chung-person{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:4px 4px 4px 10px;border-radius:12px;background:rgba(255,255,255,.05);border:1px solid var(--line)}
  .chung-person b{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
  .chung-person .chip{min-height:44px;flex:none}
  .chung-person.off b{opacity:.5;text-decoration:line-through}
  .chung-person b i{font-style:normal;font-weight:400;font-size:12px;color:var(--muted);margin-left:6px}
  `);
  const SVG = {
    people: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c0-3.2 2.5-5.3 5.5-5.3s5.5 2.1 5.5 5.3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M15.5 13.6c2.9.2 5 2.2 5 5.4"/></svg>',
    pray: '<svg viewBox="0 0 24 24"><path d="M12 3.5c-1.4 2.6-2.4 5.3-2.4 8.2V19"/><path d="M12 3.5c1.4 2.6 2.4 5.3 2.4 8.2V19"/><path d="M9.6 12.5c-1.6.6-3.1 1.7-3.9 3.2L4 19h5.6"/><path d="M14.4 12.5c1.6.6 3.1 1.7 3.9 3.2L20 19h-5.6"/></svg>',
    bow: '<svg viewBox="0 0 24 24"><circle cx="16.5" cy="7.5" r="2.5"/><path d="M15 10.5c-3 .5-5.5 2.5-7 5.5l-1.5 4"/><path d="M8.5 15.5 13 13.5l3 1"/><path d="M7 20h8"/></svg>',
    talk: '<svg viewBox="0 0 24 24"><path d="M4 5.5h16v10H9.5L4.5 19.5z"/><path d="M8 9.5h8M8 12.5h5"/></svg>',
    wave: '<svg viewBox="0 0 24 24"><path d="M8 13V6.5a1.5 1.5 0 0 1 3 0V12"/><path d="M11 11.5V5a1.5 1.5 0 0 1 3 0v7"/><path d="M14 11.5V6a1.5 1.5 0 0 1 3 0v7.5"/><path d="M17 12.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-5.1-2.8L4.5 13.5a1.5 1.5 0 0 1 2.6-1.5L8 14"/><path d="M3.5 7.5c.3-1.6 1.2-2.9 2.5-3.8"/></svg>',
  };
  const hud = document.getElementById('hud');
  const bar = U.el('div', 'hidden'); bar.id = 'chungBar';
  const nEl = U.el('div', 'chung-n'); nEl.innerHTML = SVG.people; const nTxt = U.el('span', null, '0'); nEl.appendChild(nTxt);
  nEl.title = 'Số người đang cùng đi chùa với bạn';
  bar.appendChild(nEl);
  // Điện thoại: ba cử chỉ vào một khay (mỗi nút có chữ) mở bằng nút "Cử chỉ"; thanh dưới còn [số người] [Cử chỉ] [micro] [Nói], đều có chữ.
  // Máy tính giữ ba nút như cũ (có phím 1 / 2 / 3).
  const khay = G.isTouch ? U.el('div', 'hidden') : null;
  const cuChi = G.isTouch ? U.el('button', 'ibtn chung-g') : null;
  function dongKhay() { if (khay && !khay.classList.contains('hidden')) { khay.classList.add('hidden'); cuChi.setAttribute('aria-expanded', 'false'); } }
  if (khay) {
    khay.id = 'chungKhay'; khay.setAttribute('role', 'group'); khay.setAttribute('aria-label', 'Cử chỉ');
    cuChi.type = 'button'; cuChi.id = 'chungCuChi'; cuChi.innerHTML = SVG.pray; cuChi.appendChild(U.el('span', 'l', 'Cử chỉ'));
    cuChi.setAttribute('aria-label', 'Cử chỉ: chắp tay, cúi chào, vẫy tay'); cuChi.setAttribute('aria-expanded', 'false');
    cuChi.onclick = () => {
      if (!khay.classList.contains('hidden')) { dongKhay(); return; }
      const mic = document.getElementById('chungMic'); // dọc: viên micro nằm ngay trên thanh, khay mở cao hơn nó
      khay.classList.toggle('tren-mic', !!mic && !mic.classList.contains('hidden') && getComputedStyle(mic).position === 'absolute');
      khay.classList.remove('hidden'); cuChi.setAttribute('aria-expanded', 'true');
    };
    bar.appendChild(cuChi);
    const cv = document.getElementById('c'); if (cv) cv.addEventListener('pointerdown', dongKhay); // chạm vào cảnh thì khay đóng
    G.events.on('activity:start', dongKhay);
  }
  for (const g in GEST) {
    const b = U.el('button', 'ibtn chung-g'); b.type = 'button';
    b.innerHTML = SVG[g]; b.appendChild(U.el('span', 'l', GEST[g].label));
    b.setAttribute('aria-label', GEST[g].label); b.title = GEST[g].label + (G.isTouch ? '' : ' (phím ' + GEST[g].key.slice(-1) + ')');
    b.onclick = () => { gesture(g); dongKhay(); };
    (khay || bar).appendChild(b);
  }
  const talkBtn = U.el('button', 'ibtn chung-g'); talkBtn.type = 'button'; talkBtn.id = 'chungTalk';
  talkBtn.innerHTML = SVG.talk; talkBtn.appendChild(U.el('span', 'l', 'Nói'));
  talkBtn.setAttribute('aria-label', 'Nói một câu với mọi người'); talkBtn.title = 'Nói một câu' + (G.isTouch ? '' : ' (Enter)');
  talkBtn.onclick = () => { dongKhay(); openChat(); };
  bar.appendChild(talkBtn);
  if (khay) bar.appendChild(khay); // khay nổi phía trên thanh (position:absolute), không chiếm chỗ trong hàng
  if (hud) hud.appendChild(bar);
  // ô nhập lời nói (đáy màn hình): Enter gửi, Esc đóng; đếm ký tự; dòng nhắc giữ lời thanh tịnh
  const chatBox = U.el('div', 'hidden'); chatBox.id = 'chungChat';
  const chatRow = U.el('div', 'chung-chat-row');
  const chatIn = document.createElement('input'); chatIn.id = 'chungChatIn'; chatIn.className = 'field'; chatIn.maxLength = CHAT_MAX; chatIn.autocomplete = 'off'; chatIn.spellcheck = false; chatIn.enterKeyHint = 'send';
  chatIn.placeholder = 'Nói một câu với mọi người…'; chatIn.setAttribute('aria-label', 'Lời bạn muốn nói');
  const chatSend = U.el('button', 'btn primary', 'Gửi'); chatSend.type = 'button';
  const chatX = U.el('button', 'panel-x', '×'); chatX.type = 'button'; chatX.setAttribute('aria-label', 'Đóng');
  chatRow.append(chatIn, chatSend, chatX);
  const chatHint = U.el('div', 'chung-chat-hint'), chatCnt = U.el('span', null, '0/' + CHAT_MAX);
  chatHint.append(U.el('span', null, 'Lời bạn gõ hiện cho mọi người trong chùa, xin giữ lời thanh tịnh.'), chatCnt);
  chatBox.append(chatRow, chatHint);
  if (hud) hud.appendChild(chatBox);
  function openChat() {
    if (!online()) { G.ui.toast('Bạn hãy bật "Đi chùa cùng mọi người" trong ' + caiDat() + ' trước nhé.', 3000); return false; }
    if (G.activity.current || G.ui.panelOpen || !G.started || tutOpen()) return false;
    chatBox.classList.remove('hidden'); chatIn.value = ''; chatCnt.textContent = '0/' + CHAT_MAX; chatIn.focus();
    if (!chatNoteShown) { chatNoteShown = true; G.ui.toast('Lời bạn gõ hiện cho mọi người trong chùa, xin giữ lời thanh tịnh 🙏', 4200); }
    return true;
  }
  function closeChat() { if (chatBox.classList.contains('hidden')) return; chatBox.classList.add('hidden'); chatIn.blur(); const c = document.getElementById('c'); if (c) c.focus({ preventScroll: true }); }
  function submitChat() { if (chat(chatIn.value)) { chatIn.value = ''; closeChat(); } }
  chatSend.onclick = submitChat; chatX.onclick = closeChat;
  chatIn.oninput = () => { chatCnt.textContent = Array.from(chatIn.value).length + '/' + CHAT_MAX; };
  chatIn.addEventListener('keydown', (e) => {
    if (e.isComposing || e.keyCode === 229) return; // đang ghép dấu (Telex / VNI / bộ gõ): chưa gửi
    if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); submitChat(); }
    else if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); closeChat(); }
  });
  // Enter (không ở trong ô nhập, không bảng, không hoạt động, không hướng dẫn) mở ô nói — bắt ở pha capture để lõi không coi Enter là "làm hoạt động"
  window.addEventListener('keydown', (e) => {
    if (e.code !== 'Enter' || e.repeat || e.isComposing || e.ctrlKey || e.metaKey || e.altKey || !online() || !G.started || G.activity.current || G.ui.panelOpen || tutOpen()) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'BUTTON' || tag === 'SELECT') return;
    e.preventDefault(); e.stopImmediatePropagation();
    openChat();
  }, true);
  let shownN = -1;
  function liveCount() { let n = 0; const t = now(); for (let i = 0; i < plist.length; i++) if (!plist[i].gone && plist[i].got && t - plist[i].last < STALE_S) n++; return n; }
  function coMat() { // số NGƯỜI THẬT đang có mặt trong chùa, kể cả mình: người đang theo dõi còn tin mới (≤ 5 giây) + người nghe được qua trạm mà sổ đã hết chỗ
    let n = 1 + liveCount(); const t = now();
    ngoai.forEach((last, id) => { if (t - last >= STALE_S) ngoai.delete(id); else if (!peers.has(id)) n++; });
    return n;
  }
  function coMatHien() { // số để hiện: −1 = công tắc tắt (đi một mình, không đếm); 0 = đang nối / chưa nghe đủ, chưa biết (hiện "…")
    if (!isOn()) return -1;
    if (!online()) return 0;
    const n = coMat();
    if (n > 1 || !coTram()) return n;                             // đã thấy người khác thì chắc chắn có ngần ấy người
    return tramMoLuc && now() - tramMoLuc > 2 ? n : 0;            // "chỉ có mình bạn" chỉ nói khi một trạm đã mở được 2 giây mà không nghe thấy ai
  }
  function paintBar() {
    if (G.stats && G.stats.set) G.stats.set(coMatHien()); // ô tên chùa góc trên: "Đang có N người trong chùa" (00-core)
    if (statusMsg && statusMsgAt && now() - statusMsgAt > 30) setStatus(status, ''); // lời báo lỗi nối không dính mãi
    const on = isOn() && G.started && status === 'on'; // chỉ hiện khi đã vào phòng
    bar.classList.toggle('hidden', !on);
    document.body.classList.toggle('chung-bar', on); // điện thoại xoay ngang: nút hành động nhích lên, nhường hàng đáy cho thanh này
    if (!on) dongKhay();
    const n = liveCount();
    if (n !== shownN) { shownN = n; nTxt.textContent = String(n); nEl.classList.toggle('zero', n === 0); } // điện thoại: chưa có ai thì ẩn ô số người (CSS)
  }
  window.addEventListener('keydown', (e) => { // phím 1 / 2 / 3: cử chỉ (máy tính); bỏ qua tổ hợp Ctrl / Alt / ⌘ và khi đang mở hướng dẫn
    if (!online() || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.isComposing || G.activity.current || G.ui.panelOpen || !G.started || tutOpen()) return;
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    for (const g in GEST) if (GEST[g].key === e.code) { gesture(g); return; }
  });

  // ---------- Mục trong bảng "Cài đặt" (00-core phát 'ui:settings' với hộp nội dung) ----------
  function statusText() {
    if (!isOn()) return 'Đang tắt: không gửi gì đi, không nhận gì về.';
    if (status === 'off') return 'Chưa kết nối.';
    if (status === 'loading') return 'Đang tải phần kết nối…';
    if (status === 'connecting') return 'Đang nối tới mọi người…';
    if (status === 'error') return statusMsg || 'Chưa kết nối được.';
    const n = liveCount();
    const base = n === 0 ? 'Đã kết nối. Chưa thấy ai khác đang bật.' : 'Đang có ' + U.fmt(n) + ' người cùng đi chùa với bạn.';
    return statusMsg ? base + ' ' + statusMsg : base;
  }
  // Dòng gợi ý của danh sách đổi theo việc có mã nhóm ("phòng" → "nhóm") và mã có đủ dài để có giọng nói (paint() chọn); lời lưu ý về IP (IP_PUBLIC / IP_GROUP) dựng trong 'ui:settings' vì có chữ máy chủ chuyển tiếp
  // Từ 2026-12-03 danh sách là MỌI người đang ở trong chùa (thế giới chung); khi có mã nhóm, người cùng nhóm (nối thẳng cùng phòng) có chữ "cùng nhóm" cạnh tên
  const HINT_PUBLIC = 'Người đang ở trong chùa — "Ẩn người này" giấu nhân vật và lời của họ cho tới khi bạn tải lại trang.';
  const HINT_GROUP = 'Người đang ở trong chùa (ai cùng nhóm với bạn có chữ "cùng nhóm") — "Ẩn người này" giấu nhân vật và lời của họ cho tới khi bạn tải lại trang.';
  const HINT_VOICE = 'Người đang ở trong chùa (ai cùng nhóm với bạn có chữ "cùng nhóm"): "Ẩn người này" giấu nhân vật, lời và giọng nói của họ; "Tắt giọng", chỉ có ở người cùng nhóm, chỉ tắt giọng nói. Cả hai giữ tới khi bạn tải lại trang.';
  G.events.on('ui:settings', (box) => {
    if (!box || !box.appendChild) return;
    const relay = turnList().length > 0; // chữ về riêng tư đổi theo việc đã khai (và kiểm được) máy chủ chuyển tiếp hay chưa
    const SEEN_BY = 'ba trạm chuyển tin công cộng (EMQX, HiveMQ, shiftr.io) và vài điểm hẹn công cộng (relay Nostr, máy chủ STUN của Google và Cloudflare' + (relay ? ', máy chủ chuyển tiếp ExpressTURN' : '') + ') cũng thấy IP của bạn'
      + (relay ? '; máy chủ chuyển tiếp chỉ chuyển dữ liệu, đã mã hoá, khi hai máy không nối thẳng được' : '');
    // Lời lưu ý về IP (luôn hiện): phòng chung / nhóm riêng (paint() chọn); dựng ở đây, không lúc cài đặt module, vì chữ đổi theo việc đã khai máy chủ chuyển tiếp hay chưa
    const IP_PUBLIC = 'Lưu ý: mọi người trong chùa là người lạ trên mạng; những máy nối thẳng được với nhau thấy địa chỉ mạng (IP) của nhau như mọi kết nối ngang hàng; ' + SEEN_BY + '. Lời họ gõ hiện cho bạn, trò chơi chỉ lọc từ thô và cho bạn ẩn từng người.';
    const IP_GROUP = 'Lưu ý: ở trong nhóm thì mọi người trong chùa vẫn thấy bạn và lời bạn gõ; người cùng nhóm thấy địa chỉ mạng (IP) của nhau như mọi kết nối ngang hàng, và ai biết mã nhóm đều vào nhóm được; ' + SEEN_BY + '. Lời người khác gõ hiện cho bạn, trò chơi chỉ lọc từ thô và cho bạn ẩn từng người; giọng nói (chỉ trong nhóm) thì không lọc được.';
    const row = U.el('div', 'snd-row');
    const head = U.el('div', 'snd-h'), txt = U.el('div', 'snd-t');
    txt.append(U.el('div', 'snd-l', 'Đi chùa cùng mọi người'),
      U.el('div', 'small muted', relay
        ? 'Ai bật cũng thấy nhau trong chùa, không cần vào nhóm. Khi bật, tên bạn đặt, vị trí nhân vật, việc bạn đang làm và lời bạn gõ được gửi tới mọi người cũng đang bật: qua trạm chuyển tin công cộng (đã mã hoá) để máy nào, mạng nào cũng thấy nhau, và thẳng giữa các trình duyệt khi nối được (không nối thẳng được thì qua máy chủ chuyển tiếp, vẫn được mã hoá). Không có máy chủ của trò chơi. Nhóm riêng chỉ để nói chuyện bằng giọng nói: giọng nói chỉ đi khi bạn tự bấm micro, giữa các máy trong nhóm và được mã hoá. Tắt là ngừng ngay.'
        : 'Ai bật cũng thấy nhau trong chùa, không cần vào nhóm. Khi bật, tên bạn đặt, vị trí nhân vật, việc bạn đang làm và lời bạn gõ được gửi tới mọi người cũng đang bật: qua trạm chuyển tin công cộng (đã mã hoá) để máy nào, mạng nào cũng thấy nhau, và thẳng giữa các trình duyệt khi nối được. Không có máy chủ của trò chơi. Nhóm riêng chỉ để nói chuyện bằng giọng nói: giọng nói chỉ đi khi bạn tự bấm micro, thẳng giữa các máy trong nhóm và được mã hoá. Tắt là ngừng ngay.'));
    const sw = U.el('button', 'snd-sw'); sw.type = 'button'; sw.id = 'chungSw'; sw.setAttribute('role', 'switch'); sw.setAttribute('aria-label', 'Đi chùa cùng mọi người');
    head.append(txt, sw);
    // luôn hiện (kể cả khi đang tắt): điều cần biết trước khi bật
    const ip = U.el('div', 'chung-ip', IP_PUBLIC); // paint() đổi sang IP_GROUP khi có mã nhóm
    const more = U.el('div', 'chung-more');
    const st = U.el('div', 'chung-st'); st.id = 'chungStatus';
    const dg = U.el('div', 'chung-dg'); dg.id = 'chungDiag';
    const adv = U.el('div', 'chung-adv' + (ENV.inApp ? '' : ' hidden'), IN_APP_TIP); adv.id = 'chungInApp';
    const muteRow = U.el('div', 'snd-h chung-sub'), muteTxt = U.el('div', 'snd-t');
    muteTxt.append(U.el('div', 'snd-l', 'Tắt mọi bong bóng chat'), U.el('div', 'small muted', 'Vẫn thấy mọi người đi lại, chỉ không hiện lời họ gõ (và lời của bạn).'));
    const muteSw = U.el('button', 'snd-sw'); muteSw.type = 'button'; muteSw.id = 'chungMute'; muteSw.setAttribute('role', 'switch'); muteSw.setAttribute('aria-label', 'Tắt mọi bong bóng chat');
    muteRow.append(muteTxt, muteSw);
    const people = U.el('div', 'chung-people'); people.id = 'chungPeople';
    let peopleSig = '';
    const codeRow = U.el('div', 'chung-code');
    const inp = document.createElement('input'); inp.className = 'field'; inp.id = 'chungCode'; inp.maxLength = 24; inp.autocomplete = 'off'; inp.spellcheck = false;
    inp.placeholder = 'Mã nhóm nói chuyện (tuỳ chọn)'; inp.setAttribute('aria-label', 'Mã nhóm nói chuyện bằng giọng nói'); inp.value = codeOf();
    codeRow.appendChild(inp);
    const note = U.el('div', 'note', 'Chia sẻ: tên, vị trí, việc đang làm (thắp hương, ngồi thiền…), ba cử chỉ đặt sẵn, lời bạn gõ (tối đa 60 ký tự, một câu mỗi 2 giây; câu có địa chỉ web hoặc dãy số dài bị chặn) và, chỉ trong nhóm riêng khi bạn tự bấm micro, giọng nói của bạn (đi giữa các máy, được mã hoá, không ghi âm, không lưu). Không lưu lịch sử. Tên, vị trí, việc đang làm và lời bạn gõ đi qua ba trạm chuyển tin công cộng (EMQX, HiveMQ, shiftr.io) ở dạng đã mã hoá bằng khoá chung của trò chơi (không phải bí mật riêng của bạn): trạm thấy địa chỉ mạng của bạn và chỉ chuyển tiếp, không giữ lại. Để nối thẳng, trình duyệt còn gọi tới vài điểm hẹn công cộng (relay Nostr, máy chủ STUN của Google và Cloudflare' + (relay ? ', máy chủ chuyển tiếp ExpressTURN' : '') + '): chúng thấy địa chỉ mạng của bạn, không thấy tên hay vị trí trong chùa. Mã nhóm chỉ để nói chuyện bằng giọng nói với bạn bè và không phải mật khẩu: ai biết mã đều vào nhóm và nghe được; để trống là không ở nhóm nào, vẫn thấy mọi người.');
    note.style.marginTop = '8px';
    more.append(st, dg, muteRow, people, codeRow, note);
    row.append(head, adv, ip, more); box.appendChild(row);
    const paint = () => {
      const on = isOn();
      row.classList.toggle('chung-off', !on); sw.classList.toggle('on', on); sw.setAttribute('aria-checked', String(on));
      st.textContent = statusText();
      const dt = diagText(); if (dg.textContent !== dt) dg.textContent = dt;
      const mute = isMuted(); muteSw.classList.toggle('on', mute); muteSw.setAttribute('aria-checked', String(mute));
      // danh sách người cùng phòng (textContent) + "Ẩn người này" / "Hiện lại"; chỉ dựng lại khi có thay đổi để không mất nút đang bấm
      const ipT = codeOf() ? IP_GROUP : IP_PUBLIC; if (ip.textContent !== ipT) ip.textContent = ipT;
      let sig = '';
      for (let i = 0; i < plist.length; i++) if (!plist[i].gone) sig += plist[i].id + (hidden.has(plist[i].id) ? '!' : '') + (plist[i].vo & 2 ? '+' : '') + (plist[i].truc ? '=' : '') + plist[i].name + '|'; // '+': đang mở micro (module 25 vẽ dấu 🎙 theo bit này); '=': đang nối thẳng cùng phòng (có mã thì là người cùng nhóm)
      const voiceGroup = !!codeOf() && voiceEligible();
      const full = (!codeOf() ? 'P' : voiceGroup ? 'V' : 'N') + relistN + ':' + sig; // kiểu danh sách + số lần relist() đứng trước, để đổi mã hay relist() cũng dựng lại
      if (full !== peopleSig) {
        peopleSig = full; people.textContent = '';
        if (sig) people.appendChild(U.el('div', 'small muted', !codeOf() ? HINT_PUBLIC : voiceGroup ? HINT_VOICE : HINT_GROUP));
        for (let i = 0; i < plist.length; i++) {
          const q = plist[i]; if (q.gone) continue;
          const isOff = hidden.has(q.id);
          const rowP = U.el('div', 'chung-person' + (isOff ? ' off' : ''));
          const b = U.el('button', 'chip', isOff ? 'Hiện lại' : 'Ẩn người này'); b.type = 'button';
          b.onclick = () => { G.audio?.play?.('ui'); hide(q.id); paint(); };
          const ten = U.el('b', null, q.name);
          if (codeOf() && q.truc) ten.appendChild(U.el('i', null, 'cùng nhóm')); // người cùng nhóm giọng nói với mình (nối thẳng cùng phòng nhóm)
          rowP.append(ten, b); people.appendChild(rowP);
          G.events.emit('ui:chung-person', { peer: q, row: rowP }); // module 25 thêm nút "Tắt giọng" và dấu 🎙 vào hàng này
        }
      }
    };
    sw.onclick = () => { G.audio?.play?.('ui'); enable(!isOn()); paint(); };
    muteSw.onclick = () => { G.audio?.play?.('ui'); const c = cfgWrite(); c.muteChat = !c.muteChat; persist(); paint(); };
    inp.onchange = () => { setCode(inp.value); inp.value = codeOf(); paint(); };
    inp.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); inp.blur(); } };
    const off = G.events.on('chung:change', paint);
    const tick = setInterval(() => { if (!row.isConnected) { clearInterval(tick); off(); return; } paint(); }, 1000);
    paint();
    G.events.emit('ui:chung-settings', { block: row, more }); // module 23 chèn hàng mời bạn vào block (dưới công tắc); module 25 thêm khối giọng nói vào more
  });

  // =====================================================================
  //  CẬP NHẬT MỖI KHUNG: nội suy và vẽ người khác (gửi đi chạy theo đồng hồ riêng)
  // =====================================================================
  let paintAcc = 0;
  G.onUpdate((dt, time) => {
    paintAcc += dt; if (paintAcc > 0.25) { paintAcc = 0; paintBar(); }
    if (!built || !plist.length) return;
    const t = now();
    const inWedgeFn = G.crowd && G.crowd.inWedge; // nêm trước máy quay gõ mõ (20-crowd): người thật trong nêm cũng ẩn như khách AI
    let hi = -1, waiting = false;
    for (let i = plist.length - 1; i >= 0; i--) {
      const p = plist[i];
      if (p.bye && t - p.bye > 1.5) { p.bye = 0; p.gone = true; } // đã từ biệt qua trạm và 1,5 giây sau không có tin nào (tin mới xoá p.bye): đã rời chùa
      const fresh = !p.gone && t - p.last < STALE_S, isHidden = hidden.has(p.id);
      const inW = !!(inWedgeFn && p.got && inWedgeFn(p.x, p.z));
      p.visT = fresh && p.got && !isHidden && !inW ? 1 : 0;
      if (!p.visT && p.bub) { if (p.bub.live) p.bub.until = 0; p.bub = null; } // vừa bị ẩn / vào nêm / im lặng: rút bong bóng đang hiện
      if (inW) p.wedged = true; else if (p.vis >= p.visT) p.wedged = false; // nêm: ẩn / hiện lại nhanh (0,2 giây) như khách AI, giữ tốc độ nhanh tới khi hiện đủ
      if (p.vis < p.visT) p.vis = Math.min(p.visT, p.vis + (p.wedged ? 5 : FADE_RATE * 2) * dt); // hiện: 1 giây
      else if (p.vis > p.visT) p.vis = Math.max(p.visT, p.vis - (p.wedged ? 5 : FADE_RATE) * dt); // mờ dần: 2 giây
      if ((p.gone || t - p.last > DROP_S) && p.vis <= 0.001) { removePeer(p); continue; }
      // bồ đoàn: chỉ giữ dấu khi người đó đang hiện (có ô, không ẩn, còn tin); thử lại mỗi giây khi chưa đánh dấu được
      if (p.seat >= 0) {
        if (!fresh || isHidden || p.slot < 0) { if (p.seatMarked >= 0) unmarkSeat(p); }
        else if (p.seatMarked !== p.seat && t - p.markTry >= 1) { p.markTry = t; markSeat(p, p.seat); }
      }
      if (p.slot < 0) { if (wantsSlot(p, t)) waiting = true; continue; }
      if (!p.got) continue;
      // nội suy vị trí / hướng về đích mới nhận (10 lần/giây)
      p.x = damp(p.x, p.tx, 10, dt); p.z = damp(p.z, p.tz, 10, dt);
      p.yaw = U.angleDamp(p.yaw, p.tyaw, 10, dt);
      const dx = p.x - p.px, dz = p.z - p.pz; p.px = p.x; p.pz = p.z;
      p.speed = damp(p.speed, dt > 0 ? Math.hypot(dx, dz) / dt : 0, 8, dt);
      const seat = p.seat >= 0 ? seats[p.seat] : null;
      const ground = p.hGot && G.heightAtY ? G.heightAtY(p.x, p.z, p.h) : G.heightAt(p.x, p.z); // heightAtY: chỗ có hai tầng (Tàng Kinh Các, 19-tang-kinh-cac.js) thì chọn tầng theo độ cao bên kia gửi
      const gy = seat ? (seat.y || ground) : ground;
      p.gy = damp(p.gy, gy, 14, dt);
      // độ cao: bồ đoàn → mặt bồ đoàn; còn lại dùng độ cao bên kia gửi (ghế đá, bậc…), kẹp quanh mặt đất để không bay / chui
      const yT = seat ? gy + SEAT_LIFT : p.hGot ? clamp(p.h, ground - 0.5, ground + 3) : ground;
      p.y = damp(p.y, yT, 14, dt);
      const moving = p.speed > 0.25 && p.a.sit < 0.5;
      p.walkAmt = damp(p.walkAmt, moving ? 1 : 0, 8, dt);
      if (moving) p.phase += (G.nhipBuoc ? G.nhipBuoc(p.speed) : p.speed) * dt * 2.6; // nhịp bước như người chơi (06-player.js): trên 4 m/giây bước dài ra
      // tư thế
      p.poseT += dt; p.gestT += dt;
      poseTargets(p, time);
      p.nhayK = damp(p.nhayK || 0, p.j > 0 && p.a.sit < 0.3 ? 1 : 0, 14, dt); // nhảy: co chân, dang tay (như 06-player.js)
      if (moving && (p.pose === 'idle' || p.pose === 'wave') && !p.gest) { // 2026-11-29: nhịp vung tay theo động tác đi của Quaternius (06-nhan-vat.js)
        if (typeof NV_TOAN !== 'undefined' && NV_TOAN.vungTay) { const vt = NV_TOAN.vungTay(p.phase); T.lx = -vt[0] * 0.6; T.rx = -vt[1] * 0.6; }
        else { const s = Math.sin(p.phase); T.lx = s * 0.6; T.rx = -s * 0.6; }
        T.lz = 0.3; T.rz = -0.3;
      }
      if (p.nhayK > 0.02 && (p.pose === 'idle' || p.pose === 'wave') && !p.gest) { const u = p.nhayK; T.lx = T.rx = -0.5 * u; T.lz = 0.3 + 0.5 * u; T.rz = -T.lz; }
      const a = p.a;
      a.lx = damp(a.lx, T.lx, 12, dt); a.lz = damp(a.lz, T.lz, 12, dt); a.rx = damp(a.rx, T.rx, 12, dt); a.rz = damp(a.rz, T.rz, 12, dt);
      a.hip = damp(a.hip, T.hip, 12, dt); a.head = damp(a.head, T.head, 12, dt); a.sit = damp(a.sit, T.sit, 6, dt);
      writeAvatar(p, time);
      if (p.slot > hi) hi = p.slot;
    }
    if (waiting) reclaimSlots(t);
    const n = hi + 1;
    mShadow.count = mBody.count = mHead.count = mHair.count = mFace.count = mLegs.count = n;
    mArms.count = mHands.count = mFeet.count = n * 2;
    for (let i = 0; i < meshes.length; i++) meshes[i].instanceMatrix.needsUpdate = true;
  }, 22);

  // =====================================================================
  //  API CÔNG KHAI (G.chung) — cũng dùng để kiểm tra headless
  // =====================================================================
  G.chung = {
    get on() { return isOn(); },
    get defaultOn() { return DEF_CHUNG.on; },  // mặc định của công tắc trên địa chỉ này (bản công khai true; bản chạy trên máy false trừ khi window.__chungLocalDefaultOn === true)
    get relay() { return turnList().length > 0; }, // có danh sách máy chủ chuyển tiếp dùng được (đã kiểm) hay không
    get code() { return codeOf(); },
    get status() { return status; },
    get statusMsg() { return statusMsg; },
    get count() { return liveCount(); },
    get present() { return coMatHien(); }, // số người thật đang có mặt trong chùa kể cả mình (ô tên chùa hiện số này); 0 = đang nối, −1 = công tắc tắt
    get list() { return plist; },        // mỗi phần tử: { id, name, x, z, y, yaw, pose, act, seat, seatMarked, vis, gest, slot, got, … }
    get room() { return room; },
    get selfId() { return lib ? lib.selfId : tramId || null; },
    get online() { return online(); },   // đang ở trong chùa cùng mọi người bằng ít nhất một đường (phòng ngang hàng hoặc một trạm chuyển tin đang mở)
    get tram() { return { mo: tram ? tram.soMo : 0, tong: TRAM.length, tinh: tram ? tram.tinh : [], rot: tram ? tram.rot : 0, id: tramId, theGioi: THE_GIOI, dung: coTram(), stats: tramStats }; }, // thế giới chung qua trạm chuyển tin: số trạm đang mở / tổng, tình trạng từng trạm, id của mình, bộ đếm
    inGroup: (p) => !!(p && p.truc),     // người này đang nối thẳng cùng phòng ngang hàng với mình (có mã nhóm thì là người cùng nhóm: chỉ họ mới có giọng nói)
    get events() { return evlog; },
    get relays() { // trạng thái các relay Nostr đang dùng: { url: readyState }
      try { const o = lib && lib.getRelaySockets ? lib.getRelaySockets() : {}; const r = {}; for (const k in o) r[k] = o[k] ? o[k].readyState : -1; return r; } catch (e) { return {}; }
    },
    get hiddenIds() { return Array.from(hidden); },
    get diag() { return { hs: diag.hs, ok: diag.ok, fail: diag.fail, drop: diag.drop, relay: diag.relay, turn: turnList().length, err: diag.err.slice(), rejected: Array.from(diag.rej), relays: relayStats(), env: ENV, text: diagText() }; },
    get chatStats() { return chatStats; },  // { sent, shown, limited, blocked, hiddenDrop, muted, dropped } — chỉ số đếm, không có nội dung
    get stStats() { return stStats; }, get geStats() { return geStats; }, get lastHandlerMs() { return lastHandlerMs; },
    get lastShown() { return lastShown; },  // câu vừa hiện gần nhất (đã lọc) — để kiểm tra
    get muteChat() { return isMuted(); }, set muteChat(v) { cfgWrite().muteChat = !!v; persist(); G.events.emit('chung:change'); },
    enable, setCode, gesture, statusText, diagText, chat, raw, chatRaw: (obj) => raw('ch', obj), inject, openChat, closeChat, hide, cleanChat, filterChat,
    GEST, MAX_SHOW, MAX_PEERS, SEND_HZ, STALE_S, DROP_S, CHAT_MAX, CHAT_GAP, LIM,
    // ---- cho giọng nói nhóm (modules 23–25) ----
    isHidden: (id) => hidden.has(id),        // người này đang bị bạn ẩn (theo phiên)
    isLive,                                  // đang hiện diện: có vị trí, chưa rời, tin còn mới (< STALE_S)
    get voiceEligible() { return voiceEligible(); }, ALNUM_MIN, // mã nhóm đủ dài (≥ ALNUM_MIN chữ hoặc số) để dùng giọng nói
    cleanCode,
    get inApp() { return ENV.inApp && navigator.standalone !== true; }, // trình duyệt nhúng của ứng dụng; web app trên Màn hình chính iPhone (standalone) không tính
    get ios() { return !!ENV.ios; },
    IN_APP_TIP, diagErr, relist, anchor,
    holdDefault, releaseDefault,            // module 23: giữ phòng mặc định tới khi trả lời bảng lời mời (xem 'enter' ở trên)
    get voiceCfg() { return voiceCfg(); }, setVoiceCfg, // { voice, voiceQuiet }, mỗi khoá mặc định bật
  };
}
