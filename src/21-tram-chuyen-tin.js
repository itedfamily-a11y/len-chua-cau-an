// =====================================================================
//  TRẠM CHUYỂN TIN (tệp 21, phần phụ của "Đi chùa cùng mọi người": module 22 gọi taoTramChuyenTin; không có bước cài đặt riêng trong 99-boot.js).
//  Một khách MQTT 3.1.1 tối giản viết tay (không thư viện ngoài) chạy trên WebSocket bảo mật (wss), nối CÙNG LÚC tới vài trạm MQTT công cộng.
//  Vì sao có (2026-12-03): kết nối ngang hàng WebRTC của Trystero không có máy chủ chuyển tiếp TURN, nên hai máy sau NAT khắt khe (4G/5G, nhiều
//  iPhone, Wi-Fi chặn mDNS) không nối thẳng được và không thấy nhau. WebSocket đi ra bằng TCP như mọi trang web: trình duyệt nào, mạng nào cũng dùng được.
//  Mỗi người gửi gói của mình lên chủ đề <gốc>/<id> và nghe <gốc>/+; trạm chỉ chuyển nguyên gói (QoS 0, không "retain" nên trạm không giữ lại gì).
//  Tệp này không biết nội dung gói: module 22 mã hoá trước khi gửi và giải mã sau khi nhận. "Lời từ biệt" là gói đúng một byte 0 trên chủ đề của
//  chính mình; nó cũng là di chúc (Will) khai lúc CONNECT để trạm tự phát khi socket rớt. Không bao giờ gửi DISCONNECT (gửi thì trạm bỏ di chúc).
//  Tự nối lại (lùi dần 1,5 → 30 giây), PINGREQ mỗi 20 giây, im quá 70 giây thì bỏ socket để nối lại; trang hiện lại / máy có mạng lại thì thử ngay.
//  o = { tram: [{ url, user?, pass? }], goc: 'chủ đề gốc', id: 'id của mình', nhan(k, id, goi), doi() }
//    nhan(k, id, goi): gói (Uint8Array, bản sao riêng) của người <id> tới từ trạm thứ k (kể cả gói của chính mình: trạm phát lại cho người gửi)
//    doi(): một trạm vừa mở xong (đã CONNECT + SUBSCRIBE) hoặc vừa rớt
//  Trả về { id, tong, soMo, rot, dau, tinh, mo(k), gui(goi, dich?), tuBiet(), thuLai(), dong() }.
// =====================================================================
function taoTramChuyenTin(o) {
  const enc = new TextEncoder(), dec = new TextDecoder();
  const B = (...a) => new Uint8Array(a);
  const chuoi = (s) => { const b = enc.encode(String(s)); const out = new Uint8Array(b.length + 2); out[0] = b.length >> 8; out[1] = b.length & 255; out.set(b, 2); return out; };
  function goi(dau, phan) { // một gói MQTT: byte đầu + độ dài phần còn lại (mỗi byte 7 bit, bit cao = còn nữa) + các phần nối nhau
    let n = 0; for (let i = 0; i < phan.length; i++) n += phan[i].length;
    const len = []; let x = n;
    do { let d = x % 128; x = (x - d) / 128; if (x > 0) d |= 128; len.push(d); } while (x > 0);
    const out = new Uint8Array(1 + len.length + n); out[0] = dau; out.set(len, 1);
    let at = 1 + len.length;
    for (let i = 0; i < phan.length; i++) { out.set(phan[i], at); at += phan[i].length; }
    return out;
  }
  const dauGoc = o.goc + '/';
  const chuDeToi = chuoi(dauGoc + o.id), locNghe = chuoi(dauGoc + '+');
  const TU_BIET = B(0), PING = B(0xC0, 0);
  const GOI_MAX = 16384, DEM_MAX = 65536; // gói dài hơn 16 KiB không phải của trò chơi: bỏ qua không xử lý; phần dở dang giữ tối đa 64 KiB
  const idKhach = () => { const a = 'abcdefghijklmnopqrstuvwxyz0123456789'; let s = 'lc'; for (let i = 0; i < 18; i++) s += a[(Math.random() * 36) | 0]; return s; }; // id của socket với trạm (≤ 23 ký tự), mỗi lần nối một cái mới; không liên quan tới id người chơi
  let song = true, rot = 0; // rot: số lần một trạm ĐANG MỞ bị rớt (để chẩn đoán)
  const ds = o.tram.map((cfg, k) => ({ k, cfg, ws: null, san: false, lui: 1500, hen: 0, han: 0, dem: null, bo: 0, nhanLuc: 0 }));
  const bao = () => { try { if (o.doi) o.doi(); } catch (e) { /* bỏ qua */ } };

  function henLai(b) { // hẹn nối lại, mỗi lần hỏng chờ lâu hơn (1,5 giây → 30 giây); mở được thì về 1,5 giây
    if (!song) return;
    clearTimeout(b.hen);
    b.hen = setTimeout(() => { b.hen = 0; noi(b); }, b.lui);
    b.lui = Math.min(30000, b.lui * 1.8);
  }
  function bo(b) { // bỏ hẳn socket hiện tại (không chờ onclose: socket chết có thể treo rất lâu ở trạng thái đang đóng) rồi hẹn nối lại
    const ws = b.ws; if (!ws) return;
    const was = b.san;
    b.ws = null; b.san = false; b.dem = null; b.bo = 0;
    clearTimeout(b.han); b.han = 0;
    ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null;
    try { ws.close(); } catch (e) { /* bỏ qua */ }
    if (was) { rot++; bao(); }
    henLai(b);
  }
  function noi(b) {
    if (!song || b.ws) return;
    clearTimeout(b.hen); b.hen = 0;
    let ws;
    try { ws = new WebSocket(b.cfg.url, 'mqtt'); } catch (e) { henLai(b); return; }
    ws.binaryType = 'arraybuffer';
    b.ws = ws; b.san = false; b.dem = null; b.bo = 0;
    clearTimeout(b.han);
    b.han = setTimeout(() => { b.han = 0; if (b.ws === ws && !b.san) bo(b); }, Math.min(20000, 4000 + b.lui * 2)); // chưa xong CONNECT + SUBSCRIBE trong 7 giây (lần đầu; các lần sau dài dần 9 → 14 → 20 giây cho mạng chậm): bỏ, thử lại. Lần nối đầu có khi treo hẳn, lần sau lại xong trong 2 giây
    ws.onopen = () => {
      if (b.ws !== ws) return;
      const cfg = b.cfg, coTen = !!cfg.user;
      // CONNECT: tên giao thức "MQTT", mức 4 (3.1.1), cờ (phiên sạch 0x02 + có di chúc 0x04, thêm tên 0x80 + mật khẩu 0x40 khi trạm cần), giữ kết nối 60 giây;
      // tiếp theo là id khách, chủ đề di chúc, di chúc (một byte 0 = lời từ biệt), rồi tên và mật khẩu nếu có
      const phan = [chuoi('MQTT'), B(4, 0x06 | (coTen ? 0xC0 : 0), 0, 60), chuoi(idKhach()), chuDeToi, B(0, 1, 0)];
      if (coTen) phan.push(chuoi(cfg.user), chuoi(cfg.pass || ''));
      try { ws.send(goi(0x10, phan)); } catch (e) { bo(b); }
    };
    ws.onmessage = (ev) => {
      if (b.ws !== ws || !(ev.data instanceof ArrayBuffer)) return;
      b.nhanLuc = Date.now();
      vao(b, new Uint8Array(ev.data));
    };
    ws.onerror = () => { /* onclose sẽ tới ngay sau */ };
    ws.onclose = () => { if (b.ws === ws) bo(b); };
  }
  // Dữ liệu tới là một DÒNG byte: một khung WebSocket có thể chứa nhiều gói MQTT, hoặc một gói bị cắt qua nhiều khung
  function vao(b, chunk) {
    if (b.bo) { // đang bỏ qua phần còn lại của một gói quá cỡ
      if (chunk.length <= b.bo) { b.bo -= chunk.length; return; }
      chunk = chunk.subarray(b.bo); b.bo = 0;
    }
    let buf = chunk;
    if (b.dem) { buf = new Uint8Array(b.dem.length + chunk.length); buf.set(b.dem); buf.set(chunk, b.dem.length); b.dem = null; }
    let at = 0;
    while (buf.length - at >= 2) {
      let len = 0, mul = 1, i = at + 1, xong = false;
      while (i < buf.length && i < at + 5) { const d = buf[i++]; len += (d & 127) * mul; mul *= 128; if (!(d & 128)) { xong = true; break; } }
      if (!xong) { if (i >= at + 5) { bo(b); return; } break; } // độ dài chưa đủ byte: chờ khung sau; dài quá 4 byte: dòng đã hỏng
      if (len > GOI_MAX) { // gói quá cỡ: bỏ qua đúng ngần ấy byte
        const co = buf.length - i;
        if (co >= len) { at = i + len; continue; }
        b.bo = len - co; return;
      }
      if (buf.length - i < len) break; // gói chưa tới đủ
      if (!xuLy(b, buf[at], buf.subarray(i, i + len))) return;
      at = i + len;
    }
    if (at < buf.length) { if (buf.length - at > DEM_MAX) { bo(b); return; } b.dem = buf.slice(at); }
  }
  function xuLy(b, h, than) { // false = đã bỏ socket, ngừng đọc
    const loai = h >> 4;
    if (loai === 3) { // PUBLISH: [độ dài chủ đề 2 byte][chủ đề][nội dung]
      if (!b.san || than.length < 2) return true;
      const tl = (than[0] << 8) | than[1];
      let at = 2 + tl;
      if ((h >> 1) & 3) at += 2; // QoS 1 / 2 có thêm mã gói (không xảy ra: chỉ đăng ký QoS 0)
      if (at > than.length) return true;
      const cd = dec.decode(than.subarray(2, 2 + tl));
      if (cd.length <= dauGoc.length || cd.slice(0, dauGoc.length) !== dauGoc) return true;
      try { o.nhan(b.k, cd.slice(dauGoc.length), than.slice(at)); } catch (e) { /* lỗi của bên nhận không được làm rớt trạm */ }
      return true;
    }
    if (loai === 2) { // CONNACK: byte thứ hai là mã trả lời, 0 = nhận
      if (than.length < 2 || than[1] !== 0) { bo(b); return false; }
      try { b.ws.send(goi(0x82, [B(0, 1), locNghe, B(0)])); } catch (e) { bo(b); return false; } // SUBSCRIBE mã gói 1, QoS 0
      return true;
    }
    if (loai === 9) { // SUBACK: 0x80 = trạm không cho nghe chủ đề này
      if (than.length < 3 || than[2] === 0x80) { bo(b); return false; }
      b.san = true; b.lui = 1500;
      clearTimeout(b.han); b.han = 0;
      bao();
      return true;
    }
    return true; // PINGRESP và các loại khác: không cần làm gì
  }
  function day(b, u8) { // gửi một gói đã đóng sẵn; mạng nghẽn (đang chờ gửi > 64 KiB) thì bỏ gói này thay vì dồn thêm
    const ws = b.ws;
    if (!b.san || !ws || ws.readyState !== 1 || ws.bufferedAmount > 65536) return false;
    try { ws.send(u8); return true; } catch (e) { return false; }
  }
  function gui(noiDung, dich) { // dich: mảng chỉ số trạm; bỏ trống = mọi trạm đang mở. Trả về số trạm đã nhận gói
    const g = goi(0x30, [chuDeToi, noiDung]);
    let n = 0;
    for (let k = 0; k < ds.length; k++) if ((!dich || dich.indexOf(k) >= 0) && day(ds[k], g)) n++;
    return n;
  }
  function tuBiet() { const g = goi(0x30, [chuDeToi, TU_BIET]); for (let k = 0; k < ds.length; k++) day(ds[k], g); }
  const nhip = setInterval(() => {
    const t = Date.now();
    for (let k = 0; k < ds.length; k++) {
      const b = ds[k];
      if (!b.san) continue;
      if (t - b.nhanLuc > 70000) bo(b); else day(b, PING);
    }
  }, 20000);
  function thuLai() { // trang vừa hiện lại / máy vừa có mạng: trạm đang chờ thì nối ngay; trạm đang mở thì hỏi thăm, 5 giây không trả lời là socket đã chết (điện thoại hay giết socket khi trang chạy nền)
    if (!song) return;
    for (let k = 0; k < ds.length; k++) {
      const b = ds[k];
      if (!b.ws) { b.lui = 1500; noi(b); continue; }
      if (!b.san) continue;
      const ws = b.ws, t0 = Date.now();
      day(b, PING);
      setTimeout(() => { if (song && b.ws === ws && b.nhanLuc < t0) bo(b); }, 5000);
    }
  }
  const khiHien = () => { if (document.visibilityState === 'visible') thuLai(); };
  document.addEventListener('visibilitychange', khiHien);
  window.addEventListener('online', thuLai);
  window.addEventListener('pageshow', thuLai);
  function dong() { // rời hẳn: từ biệt rồi đóng mọi socket (không DISCONNECT, nên trạm còn phát thêm di chúc: thừa nhưng vô hại)
    if (!song) return;
    tuBiet();
    song = false;
    clearInterval(nhip);
    document.removeEventListener('visibilitychange', khiHien);
    window.removeEventListener('online', thuLai);
    window.removeEventListener('pageshow', thuLai);
    for (let k = 0; k < ds.length; k++) {
      const b = ds[k], ws = b.ws;
      clearTimeout(b.hen); clearTimeout(b.han); b.hen = b.han = 0;
      b.ws = null; b.san = false; b.dem = null; b.bo = 0;
      if (ws) { ws.onopen = ws.onmessage = ws.onclose = ws.onerror = null; try { ws.close(); } catch (e) { /* bỏ qua */ } }
    }
  }
  for (let k = 0; k < ds.length; k++) noi(ds[k]);
  return {
    id: o.id, tong: ds.length, gui, tuBiet, thuLai, dong,
    mo: (k) => !!(ds[k] && ds[k].san),
    get soMo() { let n = 0; for (let k = 0; k < ds.length; k++) if (ds[k].san) n++; return n; },
    get rot() { return rot; },
    get dau() { for (let k = 0; k < ds.length; k++) if (ds[k].san) return k; return -1; }, // trạm đầu tiên (theo thứ tự khai) đang mở, −1 khi chưa có
    get tinh() { return ds.map((b) => (b.san ? 2 : b.ws ? 1 : 0)); },                     // từng trạm: 2 đang mở, 1 đang nối, 0 đang chờ nối lại
  };
}
