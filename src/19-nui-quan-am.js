// =====================================================================
//  NÚI QUAN ÂM — NÚI Ở CUỐI VƯỜN QUAN ÂM, QUAN ÂM CÁC TRÊN SÂN ĐỈNH (2026-12-02)
//  Chủ chùa gửi mô hình địa hình "Mountain terrain - Haytor Dartmoor National Park" của Chris Bibb (Sketchfab, CC BY 4.0) cùng mô hình rừng trúc và bảo:
//  "Tôi muốn từ cổng đi vào sẽ đi qua rừng Trúc như địa hình GLB, sau đó đi lên trên là quan âm các ở trên, cho phép mở rộng diện tích vườn quan âm".
//  File gốc là cả một vùng đồi 490 × 461 m, cao thấp 72 m (ảnh chụp từ máy bay). File trong game cắt lấy một mỏm đá, thu nhỏ còn 77 × 74 m, san một sân phẳng
//  30 × 28 m ở cao độ 9 m, khoét sẵn một rãnh thẳng ở sườn tây cho bậc đá, vẽ lại ảnh bề mặt nhìn từ trên xuống (tests-local/nui-tools/nui-lam.mjs + nui.json):
//      assets/mo-hinh/nui-quan-am.glb      (591 KB, 30 000 mặt, ảnh 2048 px)   máy tính
//      assets/mo-hinh/nui-quan-am-nhe.glb  (174 KB, 9 000 mặt, ảnh 1024 px)    máy cảm ứng / đồ hoạ thấp
//  2026-12-03 (đêm): Bảo tháp Phổ Đà dời sang núi tháp (19-nui-thap.js), đài gạch sau sân đỉnh bỏ hẳn. Hai tệp trên làm lại bằng nui-dong.json: thêm một rãnh
//  thứ hai ở sườn ĐÔNG cho lối bậc xuống thung lũng (ngoài khung hệ núi x 20…40, z −6…5 lưới độ cao giữ nguyên từng số). Lan can mép đông của sân có cổng 3,6 m
//  trên trục; từ cổng ba đợt 17 cấp (51 bậc 17,6 × 27,1 cm, hai chiếu nghỉ 1,8 m; số đo ở QA_SITE.nui.dong) xuống tới x 179,9, nối lối lát thung lũng sang chân
//  108 bậc của núi tháp. Nút dẫn đường 'nuiHong…' vòng hai bên toà điện ra cổng đông, 'nuiDong…' dọc bậc.
//  Hệ toạ độ của file: mét, +X đông, +Z nam, gốc = tâm núi trên mặt vườn → đặt ở QA_SITE.nui (142; −79), không xoay. "Hệ núi" bên dưới: lx = x − 142, lz = z + 79.
//  ĐỘ CAO ĐI BỘ: lưới độ cao 1 m (81 × 77 nút, cm, nhúng ngay trong file này ở LUOI.h — cùng nguồn với lưới vẽ) → G.heightAt thêm một lớp, luôn lấy
//  max(lớp dưới, núi) và thoát sớm ngoài khung núi. Bậc đá là một đường dốc thẳng (cấp bậc chỉ để nhìn), sân đỉnh phẳng ở 9 m; nền, bậc của Quan Âm Các do
//  17-quan-am-cac.js lo (cộng QA_SITE.y). G.cam.dia(x, z) cho 00-core.js biết mặt đất của núi để máy quay không chui xuống sườn núi.
//  ĐI LẠI: chỉ lên núi bằng bậc đá (ba đợt 19 cấp, hai chiếu nghỉ, rộng 3,6 m, từ x 110,4 tới mép sân x 131,5). Sườn núi cao hơn 0,3 m là vật cản (các khối hộp
//  1 m gộp theo hàng của lưới độ cao), sân đỉnh có lan can đá bốn phía, hở ở đầu bậc.
//  Dựng bằng mã: bậc đá, hai dải tường bậc, chiếu nghỉ, mặt lát và lan can sân đỉnh, 12 đèn đá (G.denDat / G.denCu: 19-den-da.js thay bằng đèn mô hình),
//  14 cây trên sườn (G.cayDat / G.cayCu), ánh đèn đêm trên bậc và sân (19-den-dem.js), nút dẫn đường nối sân bia Đại Bi với chân bậc trước của toà điện.
//  Núi tạm dựng từ lưới độ cao (màu theo độ dốc) hiện ngay; mô hình tải 3 giây sau khi game chạy, lỗi thì giữ núi tạm (thử lại một lần sau 45 giây bằng bản nhẹ).
//  Trạng thái: G.world.nuiQuanAm = { site, state: 'idle' | 'loading' | 'ready' | 'failed', url, error, tris, show(bool), credit, y(x, z) }.
//  Ghi công tác giả ở cuối bảng Cài đặt khi mô hình đang hiện.
// =====================================================================
function buildNuiQuanAm(G) {
  const { THREE, util: U, scene } = G;
  const GB = G.build, W = G.world, col = G.collide;
  const QS = typeof QA_SITE !== 'undefined' ? QA_SITE : null, NU = QS && QS.nui;
  if (!NU || !GB || !W || !col || !G.nav || !G.mats) return;
  const { C, box, boxMM, glow } = GB;
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[núi Quan Âm]', name, e); if (G.errors) G.errors.push('Núi Quan Âm/' + name + ': ' + (e && e.message)); } };
  const sm = (a, b, v) => { const t = U.clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const CX = NU.x, CZ = NU.z, TH = NU.cao, SAN = NU.san;

  // ---------- lưới độ cao (hệ núi; nút (i, j) ở lx = x0 + i, lz = z0 + j; int16 little-endian, cm, từng hàng theo x) ----------
  const LUOI = { x0: -40, z0: -38, nx: 81, nz: 77, h: 'nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/57/n/+d/5z/nP+c/57/nv+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+e/6H/pf+p/6z/q/+r/6X/o/+w/77/t/+w/6n/nP+c/53/nP+c/53/nv+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/6D/pf+t/7b/v//H/9D/0P/S/8z/wv/l/+//8v/d/8D/pP+s/6r/rv+x/67/q/+h/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/oP+q/7X/wf/Q/+H/9v8DAA0AEAARAAUAAwAaABIAFAAZAP3/5f/P/8P/yf/A/7j/u/+m/5z/nP+c/57/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+e/6P/sf/H/9n/+v8PACoAPQBLAE0ATABVAEkAOgAzACwAKAAtACcAEgD9//L/3P/M/8r/wP+d/5z/nP+c/6D/of+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/57/ov+s/7v/1//1/w8AMABWAG0AewCDAIIAhwCEAHgAbwBiAGcAbABgAFAAPAAtABwAFAABAN7/0//C/6v/o/+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+e/6j/u//O/+b/BgAtAD4AbACAAJsAqgCyAL0AvwC7ALMAqQCrAKcApgCkAJoAhwB2AGgAQwAtABEA7v/i/83/w/+m/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+m/7r/1P/7/x0AOwBYAG8AlwCwAMsA1wDhAAsBDQEFAfUA4ADvAPIA7wD1AN4A2wC7AK4AmAB3AGIAOQAYAO3/3P/P/8P/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/pf++/9j//f8qAE8AaQB2AJIAtgDeAPcABAEcAUABTgFDATgBLAE+AUYBSgE4ATsBLgEZAQYB6gDOALQAhQBuAE8AFwDv/9L/qf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6D/wP/m//7/LABSAHYAkwCrAMMA1wDzABMBMgFKAWsBfQF+AXoBdwFyAZMBlQGCAXkBigFxAUsBPQE4ARAB5gDVAL4AsABnACUA1P+2/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+h/7P/1//9/y0ATABxAJIArwDPAOcA/wAkAVMBaAGUAccB4QG2AbIBvAHDAcwBzQHKAb8BsQGzAZcBhAF9AWMBPwEjARkBAAHYAGkATQAYALn/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+t/83/+/8VAEkAawCNALgA1wD2ABoBLAFeAXYBqwHCAfUB5gHsAeUB9QH4ARMCEwIOAhEC+AHtAd4BxQGuAacBgQFtAVQBSQElAd4ApgBtACEAwf+t/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5//qP/H/+T/FgA6AGEAjgCsANMA+wAeAUQBYwGKAbUB2AHnARICGQIdAiQCJQI3AkcCUQJiAlUCRAI0AiECFgIMAvEBzQGxAaIBiwFkAUUB8ADHAG4AKwDo/8n/vP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6//xv/i/xgALgBWAIAApwDUAPIAKQFMAW4BnAG2AeYB/QEiAigCTwJOAlsCWAJkAoQCiQKdAoUChAKAAl0CWAJUAmgCWgJAAhgC6gG8AZ0BQgEXAdcAfwAgAAoA8v/X/7j/n/+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+p/8f/4v8BACwAYAB1AKIAxwD3ACsBTAF+AZwBwwHnAQACIgJEAlcCagKBAosCjgKJAqQCqAK+AtMCwQK3AqgCsQKnAr0CuwKtApsCdgJVAiYC1wGdAV0B8ACOAFMAOgAmAAQA1P+v/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/o//C/+X/AAAlAE0AfwCgAMQA8wAeAVQBcwGgAdIB/AEiAkgCaQJ2ApgCowKyArkCyALHAtYC2QLiAvEC/ALrAuUC7AL4Av8CDAMMAwMD6gK+Ap4CaAI0AvgBmAFKAQ4B3wCjAFQAEwDk/7T/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/sf/U//H/HQBDAGsAmQDGAO0AFwE/AWQBkAHEARACQAJ1ApwCswLNAu0CHQMjA/gCBAMKAxMDCQMDAw0DGwMbAw8DJgMyAzgDUQNVA1MDQwMwAw8DzwKkAnwCTAIGAssBmwFeAQgBnwAwAPL/qf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+e/6X/yP/x/xYAPgBfAJQAvwDjABMBPwFfAZIBwAEFAmMCnwLKAvQCBwMUAysDVANaA0IDMQM6AzQDOwM5A0MDRgM8A0oDTANXA1sDbgN9A3wDggNtA2UDHQMGA+wCywKlAoECVwISAqkBNQGyAB4A5v+//53/nP+c/53/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+i/8f/6P8NADIATgB/ALEA5QAJATIBWwGCAaIB5gFFAqUC4gIWAzcDRQNEA1wDawNuA2gDXANXA1gDWwNjA2wDawNkA2YDaANrA28DfQOAA4QDlAOHA38DXwNEAzcDJQMNA/wC5gKwAj4CvAEoAYQAHgDj/8P/qP+e/6H/oP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+n/9f/EQAmAEgAbACcAMsA+wAnAVIBbgGYAcIBEAJ5At4CIQNOA2EDaQNrA3cDfwN+A3wDdgNwA3ADcgN3A34DfwN+A38DfQN7A3sDfwOEA4YDhwOHA4cDfgNxA2QDXQNQA0YDOgMLA7UCJQKOAeoAWQAPAOX/uf+c/5z/ov+g/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+6//b/GAA+AFwAhQCzAOYAFAFCAWwBlQGxAeIBNwKrAv0CQANoA3oDfgN+A38DgwODA4IDgwOAA38DfwOBA4QDhQOEA4MDgwODA4MDgwOFA4YDhwOHA4YDhAOCA38DfgN5A3YDcANIA+8CbwLEASkBjQBHAPj/vP+c/5z/n/+h/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/vP/v//b/IQBMAIcAqwDRAP0ALQFZAXwBogHMAQACTQK8AhADSgNyA4IDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDgANdAxEDmQL7AUcBwwBZAB0Axv+m/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6b/0f/n/w4ANABhAI8AyAD5ABQBQgFtAZYBvgHiARcCYQLBAhMDTQN2A4MDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDgANeAxIDowIWAnUB4gCKADkA6P+n/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/uf/e/w8AUQCAALIA2AAcATwBagGCAbUB1AEEAjACdgLPAhgDUwN4A4MDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDgQNfAxADoAIZAn0B8gCrAFAAHQDC/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6f/z//2/x8AWgCUALwA5gAjAUwBhwGjAcMB+AEcAkUCkQLmAioDWAN7A4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAN3Az0DuQISAnIB5wCfAFAADQDP/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6//1P8SAEAAhgCfAM0A/QAoAVoBjAHVAfUBEAI1AmkCrAL4AjkDYwN+A4MDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhQOFA3EDHANwAtwBUQHJADoA6v/F/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/7//4P8nAEoAegCtAOcAFwE+AXMBqAHYAQMCMAJRAn0CygIFA0ADZgOBA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhgOUA48DYQPmAlsC0wFEAcwAbgAYALj/nP+c/57/pv+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+l/77/5f8UAEIAdgC5APMAJAFYAZIBwAHxAQ0CRwJqAokCzwINA0kDbgOAA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhwOYA6IDiANPA90CRQKyAVYBAgGoAEIA0f+c/6j/sP+m/5z/nP+c/5z/nP+c/5z/nP+c/5z/nv+o/7//7f8VAEEAewDPAAYBPQF4Aa0B4gEBAikCVgKJAp8C4wIcA1ADbgN/A4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDiAOfA7EDpQN3AxADkwIbAnQBGwHGAHAALQDP/7H/vv+x/53/nP+c/5z/nP+c/5z/nP+c/5z/nP+q/8f/8P8cAFoAggD6ADoBWQGMAb8B7AEWAj0CZwKHAr0C6wIoA1kDdAOCA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDiQOmA+gDGwT3A5MDBANdAtIBIgHfAKsAVQAcAMT/y/++/6D/nP+c/5z/nP+c/5z/nP+c/5z/nP+z/9n/8/8oAGgAigDqAFcBgwGWAcEBAAIyAk8CcAKhAsgC/AIyA2MDewOFA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDigO+AyAEdASEBA4EZwPcAiwCcAH5AK0AbAAfAAYAz//H/6X/nP+c/5z/nP+c/57/qf+v/6//sP/G/9n/9v8rAF8AmQDVADYBZwGPAbkB7AEYAkECZAKRArEC5QIHA0IDWwNsA3kDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhQOvA+wDAATVA5QDfQMXA3QCvwEtAe4AmgByAE4AAwDz/8b/r/+n/53/nP+c/6P/xv/d/93/3v/j/+n/CAA7AHAApwDeABkBLgE4AWcBmwHNAQACLgJYAmQCdwKqAtwCCAM0A18DhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDdgNpA0gDRAMZA9gCwQKCAigCzwFwASsBBQHwAMYAhQBSABAA3P/C/6D/nP+c/6T/0P/s/+z/7P/s/+z/DABAAHUAqQDeABMBGAEYAUcBfAGxAeUBGgJEAkQCTwKDArgC7AIhA1YDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDcANPAw4DzQKMAksCRAI9AvwBuwF6ATkBGAEYAeoAqQBoACcA7P/L/6H/nP+c/6T/0P/s/+z/7P/s/+z/DABAAHUAqQDeABMBGAEYAUcBfAGxAeUBGgJEAkQCTwKDArgC7AIhA1YDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDcANPAw4DzQKMAksCRAI9AvwBuwF6ATkBGAEYAeoAqQBoACcA7P/L/6H/nP+c/6T/0P/s/+z/7P/s/+z/DABAAHUAqQDeABMBGAEYAUcBfAGxAeUBGgJEAkQCTwKDArgC7AIhA1YDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDcANPAw4DzQKMAksCRAI9AvwBuwF6ATkBGAEYAeoAqQBoACcA7P/L/6H/nP+c/6T/0P/s/+z/7P/s/+z/DABAAHUAqQDeABMBGAEYAUcBfAGxAeUBGgJEAkQCTwKDArgC7AIhA1YDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDcANPAw4DzQKMAksCRAI9AvwBuwF6ATkBGAEYAeoAqQBoACcA7P/L/6H/nP+c/6T/0P/s/+z/7P/s/+z/DABAAHUAqQDeABMBGAEYAUcBfAGxAeUBGgJEAkQCTwKDArgC7AIhA1YDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDcANPAw4DzQKMAksCRAI9AvwBuwF6ATkBGAEYAeoAqQBoACcA7P/L/6H/nP+c/6P/xv/d/93/3f/l/+v/DQBBAHUArADjABkBKQEyAWQBlgHLAQECNgJiAmQCegKsAtoCBwMzA14DhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDdQNqA00DWgMbA9wC0wLLAoECIwKzAVgBVAE0AfsAtwBfAAwA3P/C/6D/nP+c/57/qf+v/6//s//Q/+3/FgBLAHcAtwDtACcBTQF5Aa8B2gEcAk0CdwKrAr8C7wIYA0ADVANpA3gDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDggO5AwkEFgTZA5wDkQOHAy0DvQJDAvMBEALiAXcB6gA1AL7/r/+n/53/nP+c/5z/nP+c/5z/nf/J//X/GQBHAHUAuQDnACYBSAGIAcEB/gE4AlYCkAK7As8CHQNeA2oDdgN/A4MDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhwPUA0wEuASWBFsETgQ3BMEDKgOiAnECuQJkAqgB7AAwAJz/nP+c/5z/nP+c/5z/nP+c/5z/n//G//r/JABMAHEAowDlACMBTAGDAbgB8AEgAkoCfgKxAtwCDgNMA2ADdQN/A4MDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhwPQA0sEtATsBAAFugRRBLwDPAP2AswCCANLAo8B0wAXAJz/nP+c/5z/nP+c/5z/nP+c/5z/qP/F/+//HgBKAHMAsQDbAA0BSwF4AawB2gEYAj4CbwKgAskC7AIlA1oDbwN+A4MDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhgO7AzkEpAToBOQEpwQ2BKwDSwNBAyUDogIDAksBjwDT/5z/nP+c/5z/nP+c/5z/nP+c/5z/o/+7/+T/EQA7AG8AmADNAP8AJQFuAZUBxgH3ATICVwJ8AnoC2AIYA0QDbgN6A4MDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhgOOAy0ElATPBNYElQQbBKYDkQMjA50CGwKYAfkAQgCc/5z/nP+c/5z/nP+c/5z/nP+c/5z/of+v/+P/DwBAAF4AjgC3APMAIgFKAYEBrwHeAQ0CPAJ1AnQCzAIFAzwDYwN4A4MDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhQOJA+wDfAStBJUEWQQIBMsDNgOhAhkCkwERAY4A7/+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+v/9j/AgAkAE0AdwCqAN8ACQFBAWQBjQHAAf0BJQIkAnMCjQLuAjEDWQN3A4MDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDgwOAA34D7QP+A9kDnQNcAx4DwQIsApcBDwGJAAcAnP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+v/8r/9/8bAEUAaACWAMUA6gAhAWgBfwG0AdsB9AEWAlsCnQLiAiMDUwNzA4IDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDgAN4A2cDMQNCAx0D4QKgAmICGgK3ASIBjQAFAJz/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+o/8X/6v8TADAAUQB6AJ4AzQALATgBbAGRAcUB7QEcAkIChQLYAhcDTANwA4IDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDgQNcA14DIwOtAmECJQLkAfgBTgKvAQkBTQCc/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+l/8D/3f///xgAMgBeAIAAogDQAA8BQAF2AaIB4QH+ASkCiQLEAggDRANtA4IDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDgQNdAwUD9gKTAjMC8AHgAS4CggIKAk4BkgDW/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+j/7H/0v/r/wkAHABDAGIAigCuAOQAEgFYAX8BqQHYARMCWQKxAvkCPQNpA4EDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDhAOEA4QDgQNgAwwDlQIwAooBGQLiAfMBjwI+AoIBxgAKAJz/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+e/6b/wf/X/+v/BwBWAE4AYQCSAOAA9QBAAWgBigG1AecBKQKGAuMCJANZA3YDeQN7A3sDewOFA3wDiAOJA4YDhgOGA4YDhgOFA4IDfwN+A30DfAN7A3kDeAN0A3UDhwOEA3wDewN3A3kDdANRAwcDiQL/AYEB2AHNAbcBcgIsAnABtAD4/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/6H/tP/C/9v/8f8WAC0AVgB4AJ8A4QARAUEBcwGRAb8BEAJVAq8C8gIsA14DhQNgA2ADXwNkA1wDhgOLA4oDhwOHA4UDhAOAA3sDbwNuA2sDYANfA1wDVwNHA04DVQNUA1sDXANOAz0DQwMiA80CfALoAXYBPQE2AWgB1AG4AS4BcgC2/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/p/+3/8b/4v///xgAOgBVAJUA/gAcARsBVgFrAZoB2gE6AmMCqgLrAigDlwN0AzADLQMuAy4DUQOBA4oDfQN/A4EDbgNfA1MDWANFA0gDOgMyAzMDIQPrAjYDPQM6Ax8DFAMJA+YCvQKiAk4CTwLgAboBXAFTAWMBZwEbAa4AJACh/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/n/+p/7j/0P/w/wUAIwBEAG0AlQDOAPMAIAFSAaUBpQHXARICTgKMAtMCYAN5A/kCWAN3AwsD6gLxAkADbQNtA3YDOQMgAyADEAMCA/kC/wL0AkUDEwN5AqgCHQMXA7cCtALEAocCPgL/AQ8CAwLYAZ4BdgFjATsBHgHHAEIAr/+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+i/6j/1f/V//r/EQA+AFwAggCqAMkA8AAaAWwBjQGjAccB8gEpAl8C9QJYA94CiAOfA0QDlAJ5AoQCyAIsAwkDsgLeAsgCpwKgArsCuwKsAtkC7gJUAiICmAKhAlgCQAJCAg4CoQGGAXYBoQHeAdQBpgF9AT0BuAAyAM3/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6L/sP+///H/6f8rAE4AZACGAJ4AzwA2AWoBdAF2AYoBqwHOAesBggIPA90CZAN8A3MD2ALgAlkCIgJ7AlcCggKJAksCPgJLAm4CggKOArsCBANYApwB4AHlAcsBngGFAVIBMgE+AUoBIgGMAcwBuAFzARQBfQDZ/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/n/+q/7r/1f8zADQAWABcAIAAqQAuAVQBiAF4AX0BjAGnAbIBBQJrAmACCgNCA0YD1gJjA8ACIQK/AcIBKgIYAu0B9AESAjICWgKDAosCmAI7An8BMwFKAWABSgEbAf8A2gDZABwBGgEhARwBEAH3AJ4AFACc/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+l/6//xP/b//P/IgA3AFAAnADgAN8AJQFKAUoBZgF8AaQBYALKAl0C2wIsAyQDxAJcA/ICoAIeAtsB6wG5AcEByAHkAfwBQAKMAsACMQILAk8BBQHoABwB/gDYAJwAgAB3AGAAXgBlAGAAVAA7AP7/tP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+h/6j/xf/h/+n//P8bADkAUgBwAIYAvgAjAa8BZwFHAV8BDgK6AsEC/wJSAycDawLoAtsCuQKSAjcCowGcAZ4BogGoAdwBAAIsAlMC9wF4AQIBvwCnAKcApgByADwAGwDf/9v/ov+p/6T/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+g/57/rP/O/9P/9P8QACAAUQCCAMMA+ADKAGsBqwFIATsBugE1AmsCbgKiArgCdwKaAt0CzgKSAkoCjgGUAYgBaQGRAXkBtAHVAc4BcQHtAK0AxwBjAGwAbwASAAcA2/+x/7r/0P/N/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/5z/nf+t/7j/0P/+/w8AMACCAKgA7QCyAAEBUAEBAbwALAF5Aa8BsgHmAfwB1AHfAS0CbAKWAmACpAF+AYEBUgEmAeAAUAGtAV0BxABnAFUAPAA8ABwABADv/+H/tv+7/8//4/+//5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+h/6f/xv/1/xUAJAApACEAegCvAFMAlABcAFkAcQC9APMA9gAqAUABGAEjAXEByAEiAjEChQFoAcYBjAEdAWEApAD3ABUBWQDs//r/BwDq//H/yf+1/7H/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+f/6D/u//i/+v/FAAoAEAAawCcAEcAMgBeADwANQA/ADkARABuAIQAXABnAL4AIgFmAXUBhAG6AbcBcAERAVUA7f87AGIADgCr/6P/nf/A/6z/nP+f/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/qP/H/+P/LgD+/xQALgBeACIAPgCAADsAFwAYACUANwA1ADAAQwCcAFgAZgCqALkAyAD9APsA0wCoAA8Atf+x/7L/pf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nv+z/8z/8//M/8j/CgDn//X/TQCdACcA+f8FAFoAXwBbAD8AHgB2ACUAHgDt//3/DABBAD8AFwDt/57/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/6P/vv+w/6T/2f+k/7j/3v8bAOL/8//p/+v/7P8kADsAGgApABYAzf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+c/5z/nP+n/6T/sP+4/8j/3//g/+X/3P/c/+H/9f/o/9r/3f+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/ov+y/7v/yf/U/+f/2v8KAKP/ov+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/ov+j/8H/s/+5/7//2v/p/5z/pf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+e/6L/oP+j/6T/r/+c/6T/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/of+f/6D/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/' };
  const HH = (() => { const b = atob(LUOI.h), a = new Int16Array(b.length >> 1); for (let i = 0; i < a.length; i++) { const v = b.charCodeAt(2 * i) | (b.charCodeAt(2 * i + 1) << 8); a[i] = v > 32767 ? v - 65536 : v; } return a; })();
  if (HH.length !== LUOI.nx * LUOI.nz) { console.error('[núi Quan Âm] lưới độ cao sai cỡ: ' + HH.length); return; }
  const luoiY = (lx, lz) => { // nội suy song tuyến tính, mét; ngoài lưới: −1 (dưới mặt vườn)
    const fx = lx - LUOI.x0, fz = lz - LUOI.z0;
    if (!(fx >= 0 && fz >= 0 && fx <= LUOI.nx - 1 && fz <= LUOI.nz - 1)) return -1;
    const i = Math.min(LUOI.nx - 2, fx | 0), j = Math.min(LUOI.nz - 2, fz | 0), u = fx - i, v = fz - j, k = j * LUOI.nx + i;
    return ((HH[k] * (1 - u) + HH[k + 1] * u) * (1 - v) + (HH[k + LUOI.nx] * (1 - u) + HH[k + LUOI.nx + 1] * u) * v) / 100;
  };

  // ---------- số đo bậc đá và sân đỉnh (hệ núi) ----------
  const BX0 = NU.chan - CX, TX0 = SAN.x0 - CX, TX1 = SAN.x1 - CX, TZ0 = SAN.z0 - CZ, TZ1 = SAN.z1 - CZ;   // chân bậc −31,6; sân −10,5…19,5 × −14…14
  const HW = NU.rong / 2, RUN = 5.7, NGHI = 2.0, CAO = TH / 3, CAP = 19, rh = CAO / CAP, td = RUN / CAP;    // nửa bề ngang 1,8; mỗi đợt dài 5,7 m cao 3 m, 19 cấp 15,8 × 30 cm; chiếu nghỉ 2 m
  const DOT = [0, 1, 2].map((k) => ({ x0: BX0 + k * (RUN + NGHI), x1: BX0 + k * (RUN + NGHI) + RUN, y0: k * CAO, y1: (k + 1) * CAO }));
  const doc = (lx) => { // đường dốc của bậc đá
    if (lx <= BX0) return 0;
    for (const d of DOT) { if (lx < d.x0) return d.y0; if (lx <= d.x1) return d.y0 + ((lx - d.x0) / RUN) * CAO; }
    return TH;
  };
  // 2026-12-03 (đêm): LỐI BẬC XUỐNG PHÍA ĐÔNG (QA_SITE.nui.dong) — từ cổng ở lan can mép đông của sân đỉnh, qua khe đá cắt ngang mỏm đá sau sân (rãnh khoét sẵn trong mô hình núi),
  // ba đợt 17 cấp 17,6 × 27 cm (mỗi đợt dài 4,6 m, xuống 3 m), hai chiếu nghỉ 1,8 m, tới thung lũng giữa hai núi (x 179,9) rồi sang bậc đá của núi tháp (19-nui-thap.js).
  // Đài gạch và hai nhánh bậc của Bảo tháp Phổ Đà ở chỗ này (sáng 2026-12-03) đã bỏ: tháp dời sang ngọn núi thứ hai.
  const DG = NU.dong || null, RUN2 = DG ? DG.dot : 4.6, NGHI2 = DG ? DG.nghi : 1.8, CAP2 = 17, rh2 = CAO / CAP2, td2 = RUN2 / CAP2;
  const EX0 = DG ? DG.dau - CX : 0, EX1 = DG ? DG.chan - CX : 0;                                              // đầu bậc 20,5; chân bậc 37,9
  const DOT2 = DG ? [0, 1, 2].map((k) => ({ x0: EX0 + k * (RUN2 + NGHI2), x1: EX0 + k * (RUN2 + NGHI2) + RUN2, y0: TH - k * CAO, y1: TH - (k + 1) * CAO })) : [];
  const docD = (lx) => { // đường dốc của lối bậc phía đông (đi về đông thì xuống)
    if (lx <= EX0) return TH;
    for (const d of DOT2) { if (lx < d.x0) return d.y0; if (lx <= d.x1) return d.y0 - ((lx - d.x0) / RUN2) * CAO; }
    return 0;
  };
  const trenBacD = (lx, lz) => !!DG && Math.abs(lz) <= HW + 0.4 && lx > TX1 && lx <= EX1 + 0.5;
  const trongDong = (lx, lz, m = 0) => !!DG && lx > TX1 - m && lx < EX1 + m && Math.abs(lz) < HW + 0.6 + m;   // dải lối bậc phía đông (không trồng cây, không là vật cản sườn núi)
  const trenBac = (lx, lz) => Math.abs(lz) <= HW + 0.4 && lx >= BX0 - 0.5 && lx <= TX0;
  const trenSan = (lx, lz) => lx >= TX0 && lx <= TX1 && lz >= TZ0 && lz <= TZ1;
  const nuiY = (lx, lz) => (trenBac(lx, lz) ? doc(lx) : trenBacD(lx, lz) ? docD(lx) : trenSan(lx, lz) ? TH : luoiY(lx, lz));
  const X0 = CX + LUOI.x0, X1 = CX + LUOI.x0 + LUOI.nx - 1, Z0 = CZ + LUOI.z0, Z1 = CZ + LUOI.z0 + LUOI.nz - 1;
  const ngoai = (x, z) => x < X0 || x > X1 || z < Z0 || z > Z1;

  const CREDIT = {
    text: 'Hai ngọn núi ở cuối vườn Quan Âm (núi Quan Âm và núi tháp) dựng từ mô hình 3D "Mountain terrain - Haytor Dartmoor National Park" của Chris Bibb trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (cắt lấy hai mỏm đá, thu nhỏ, san phẳng sân đỉnh, khoét lối bậc đá, giảm số mặt, vẽ lại ảnh bề mặt).',
    href: 'https://sketchfab.com/3d-models/mountain-terrain-haytor-dartmoor-national-park-6d15587128a5451d9e29d6b50061045e',
    licence: 'https://creativecommons.org/licenses/by/4.0/', // CC BY 4.0: nêu tên tác giả, nguồn, giấy phép (kèm đường dẫn) và việc đã chỉnh sửa
  };
  const V = (W.nuiQuanAm = { site: NU, state: 'idle', url: null, error: null, tris: 0, tries: 0, next: 3.0, credit: null, mesh: null, tam: null, show: null,
    y: (x, z) => (ngoai(x, z) ? 0 : Math.max(0, nuiY(x - CX, z - CZ))), cfg: { url: 'assets/mo-hinh/nui-quan-am.glb', urlNhe: 'assets/mo-hinh/nui-quan-am-nhe.glb' } });

  // ---------- độ cao đi bộ, mặt đất cho máy quay ----------
  safe('độ cao', () => {
    const base = G.heightAt;
    G.heightAt = (x, z) => (ngoai(x, z) ? base(x, z) : Math.max(base(x, z), nuiY(x - CX, z - CZ)));
    if (G.cam) G.cam.dia = (x, z) => (ngoai(x, z) ? -1e9 : nuiY(x - CX, z - CZ));
    const QV = W.quanAmVien;   // tiếng bước chân: bậc đá và sân đỉnh là đá
    if (QV && QV.surfaceAt) { const sf = QV.surfaceAt; QV.surfaceAt = (x, z) => (trenBac(x - CX, z - CZ) || trenBacD(x - CX, z - CZ) || trenSan(x - CX, z - CZ) ? 'stone' : sf(x, z)); }
  });

  // mọi lưới của núi nằm trong một nhóm đặt ở tâm núi: toạ độ dựng là hệ núi
  const hold = new THREE.Group(); hold.name = 'nui-quan-am'; hold.position.set(CX, 0, CZ); hold.matrixAutoUpdate = false; hold.updateMatrix(); scene.add(hold);
  const them = (m, ten) => { m.name = ten; m.matrixAutoUpdate = false; m.updateMatrix(); hold.add(m); return m; };
  const lin = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };

  // ---------- núi tạm từ lưới độ cao ----------
  safe('núi tạm', () => {
    const nx = LUOI.nx, nz = LUOI.nz, pos = new Float32Array(nx * nz * 3), mau = new Float32Array(nx * nz * 3), idx = [];
    const co = lin(0x5d7836), da = lin(0x8d887b), dat = lin(0x6f6a45), H = (i, j) => HH[U.clamp(j, 0, nz - 1) * nx + U.clamp(i, 0, nx - 1)] / 100;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = (j * nx + i) * 3, doDoc = Math.hypot(H(i + 1, j) - H(i - 1, j), H(i, j + 1) - H(i, j - 1)) / 2, t = sm(0.7, 1.4, doDoc), v = 0.92 + 0.16 * (0.5 + 0.5 * Math.sin(i * 1.9 + j * 2.7));
      pos[k] = LUOI.x0 + i; pos[k + 1] = H(i, j); pos[k + 2] = LUOI.z0 + j;
      for (let q = 0; q < 3; q++) { let c = co[q] + (dat[q] - co[q]) * sm(0.3, 0.7, doDoc); c += (da[q] - c) * t; mau[k + q] = c * v; }
    }
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx.push(a, c, b, b, c, d); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(mau, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = true; m.receiveShadow = true;
    V.tam = them(m, 'nui:tam');
  });

  // ---------- ánh đèn đêm: một nguồn chung cho bậc đá và sân đỉnh (điểm đèn thêm dần bên dưới, tạo nguồn sau khi đủ đèn) ----------
  const DD = typeof denDem === 'function' ? denDem(G) : null;
  const matBac = G.mats.vc.clone(); matBac.name = 'nui:bac'; if (G.beMat && G.beMat.ganVatLieu) G.beMat.ganVatLieu(matBac);   // bản riêng của vật liệu màu theo đỉnh: gắn được ánh đèn đêm mà không đụng vật liệu chung
  const DEN = U.batch(), diemDen = [];
  const denDa = (lx, lz, y, can) => { // đèn đá dựng bằng mã (bản dự phòng) + sổ G.denDat
    box(DEN, lx, y + 0.12, lz, 0.56, 0.24, 0.56, C.stoneD); box(DEN, lx, y + 0.72, lz, 0.26, 0.96, 0.26, C.stone); box(DEN, lx, y + 1.27, lz, 0.5, 0.14, 0.5, C.stoneD);
    box(DEN, lx, y + 1.52, lz, 0.36, 0.36, 0.36, 0xe9d7a4); box(DEN, lx, y + 1.76, lz, 0.6, 0.12, 0.6, C.stoneD); box(DEN, lx, y + 1.88, lz, 0.3, 0.12, 0.3, C.stone);
    if (can) col.circle(CX + lx, CZ + lz, 0.36, 'stonelamp');
    (G.denDat || (G.denDat = [])).push({ x: CX + lx, y, z: CZ + lz, h: 2.0 });
    glow(CX + lx, y + 1.52, CZ + lz, 1.2, [1, 0.78, 0.42], true);
    diemDen.push([CX + lx, y + 1.52, CZ + lz]);
  };

  // ---------- bậc đá ba đợt, chiếu nghỉ, tường bậc ----------
  safe('bậc đá', () => {
    const S = U.batch(), goc = Math.atan2(CAO, RUN), dai = Math.hypot(RUN, CAO) + 0.25;
    DOT.forEach((d, k) => {
      // 18 mặt bậc (mặt thứ 19 là chiếu nghỉ / mép sân); cả dãy lùi nửa mặt bậc so với đường dốc để chân người lúc chìm lúc nổi không quá 8 cm
      for (let i = 0; i < CAP - 1; i++) { const x0 = d.x0 + (i + 0.5) * td, top = d.y0 + (i + 1) * rh; boxMM(S, x0, top - 0.8, -HW, x0 + td + 0.02, top, HW, i % 2 ? C.stone : C.stoneL); }
      const xa = d.x0 + (CAP - 0.5) * td, xb = k < 2 ? d.x1 + NGHI + 0.5 * td + 0.02 : TX0 + 0.4;
      boxMM(S, xa, d.y1 - 0.9, -HW, xb, d.y1, HW, C.stoneL);                                                             // chiếu nghỉ (đợt cuối: nối vào mép sân)
      for (const s of [-1, 1]) {
        const z = s * (HW + 0.17);
        box(S, (d.x0 + d.x1) / 2 + 0.15, (d.y0 + d.y1) / 2 + 0.06, z, dai, 1.1, 0.34, C.stoneD, { r: [0, 0, goc] });     // tường bậc nghiêng theo đợt
        box(S, (d.x0 + d.x1) / 2 + 0.15, (d.y0 + d.y1) / 2 + 0.66, z, dai, 0.1, 0.42, C.stone, { r: [0, 0, goc] });      // mũ tường
        if (k < 2) { boxMM(S, d.x1 + 0.1, d.y1 - 0.6, z - 0.17, d.x1 + NGHI + 0.25, d.y1 + 0.62, z + 0.17, C.stoneD); boxMM(S, d.x1 + 0.05, d.y1 + 0.62, z - 0.21, d.x1 + NGHI + 0.3, d.y1 + 0.72, z + 0.21, C.stone); }
        const tru = (x, y) => { box(S, x, y + 0.5, z, 0.46, 1.6, 0.46, C.stoneD); box(S, x, y + 1.36, z, 0.58, 0.12, 0.58, C.stone); box(S, x, y + 1.5, z, 0.3, 0.16, 0.3, C.stoneL); };
        if (k === 0) tru(BX0 + 0.05, 0);                                                                                  // trụ đầu tường ở chân bậc
        tru(d.x1 + 0.2, d.y1);                                                                                            // trụ ở đầu mỗi đợt
      }
    });
    const m = S.mesh(matBac, { cast: true, receive: true }); them(m, 'nui:bac');
    for (const s of [-1, 1]) col.box(CX + BX0 - 0.2, CZ + (s < 0 ? -2.6 : HW), CX + TX0 + 0.1, CZ + (s < 0 ? -HW : 2.6), 'rail');   // hai dải tường bậc (trùm tới hàng vật cản sườn núi)
    denDa(BX0 - 0.5, -3.0, 0, true); denDa(BX0 - 0.5, 3.0, 0, true);
    for (const d of DOT.slice(0, 2)) for (const s of [-1, 1]) { const lx = d.x1 + NGHI / 2 + 0.15, lz = s * 2.95; denDa(lx, lz, Math.max(0, luoiY(lx, lz)) - 0.08, false); }
  });

  // ---------- lối bậc xuống phía đông: ba đợt, hai chiếu nghỉ, tường bậc (2026-12-03) ----------
  safe('bậc phía đông', () => {
    if (!DG) return;
    const S = U.batch(), goc = Math.atan2(CAO, RUN2), dai = Math.hypot(RUN2, CAO) + 0.25;
    const tru = (x, y, z) => { box(S, x, y + 0.5, z, 0.46, 1.6, 0.46, C.stoneD); box(S, x, y + 1.36, z, 0.58, 0.12, 0.58, C.stone); box(S, x, y + 1.5, z, 0.3, 0.16, 0.3, C.stoneL); };
    DOT2.forEach((d, k) => {
      // 16 mặt bậc đếm từ dưới lên (mặt thứ 17 là chiếu nghỉ phía trên); cả dãy lùi nửa mặt bậc so với đường dốc như bậc phía tây
      for (let i = 0; i < CAP2 - 1; i++) { const x1 = d.x1 - (i + 0.5) * td2, top = d.y1 + (i + 1) * rh2; boxMM(S, x1 - td2 - 0.02, top - 0.8, -HW, x1, top, HW, i % 2 ? C.stone : C.stoneL); }
      const xa = k ? DOT2[k - 1].x1 - 0.5 * td2 - 0.02 : TX1 - 0.4, xb = d.x1 - (CAP2 - 0.5) * td2;
      boxMM(S, xa, d.y0 - 0.9, -HW, xb, d.y0, HW, C.stoneL);                                                             // chiếu nghỉ phía trên đợt (đợt đầu: thềm nối vào mép sân)
      for (const s of [-1, 1]) {
        const z = s * (HW + 0.17);
        box(S, (d.x0 + d.x1) / 2 - 0.15, (d.y0 + d.y1) / 2 + 0.06, z, dai, 1.1, 0.34, C.stoneD, { r: [0, 0, -goc] });    // tường bậc nghiêng theo đợt
        box(S, (d.x0 + d.x1) / 2 - 0.15, (d.y0 + d.y1) / 2 + 0.66, z, dai, 0.1, 0.42, C.stone, { r: [0, 0, -goc] });     // mũ tường
        const wa = k ? DOT2[k - 1].x1 - 0.25 : TX1 + 0.3, wb = d.x0 - 0.1;                                               // tường bằng dọc chiếu nghỉ / thềm phía trên đợt
        boxMM(S, wa, d.y0 - 0.6, z - 0.17, wb, d.y0 + 0.62, z + 0.17, C.stoneD); boxMM(S, wa - 0.05, d.y0 + 0.62, z - 0.21, wb + 0.05, d.y0 + 0.72, z + 0.21, C.stone);
        tru(d.x0 - 0.2, d.y0, z);                                                                                         // trụ ở đầu mỗi đợt
        if (k === 2) tru(EX1 - 0.05, 0, z);                                                                               // trụ đầu tường ở chân bậc
      }
    });
    boxMM(S, EX1 - 0.5 * td2 - 0.02, -0.6, -HW, EX1 + 0.6, 0.03, HW, C.stoneL);                                          // thềm chân bậc, ngang mặt lối thung lũng
    them(S.mesh(matBac, { cast: true, receive: true }), 'nui:bac-dong');
    for (const s of [-1, 1]) col.box(CX + TX1 - 0.1, CZ + (s < 0 ? -2.6 : HW), CX + EX1 + 0.2, CZ + (s < 0 ? -HW : 2.6), 'rail');   // hai dải tường bậc
    denDa(EX1 + 0.5, -3.0, 0, true); denDa(EX1 + 0.5, 3.0, 0, true);
    for (const d of DOT2.slice(0, 2)) for (const s of [-1, 1]) { const lx = d.x1 + NGHI2 / 2 - 0.15, lz = s * 2.95; denDa(lx, lz, Math.max(0, luoiY(lx, lz)) - 0.08, false); }
  });

  // ---------- sân đỉnh: mặt lát, bờ đá, lan can (hở ở đầu bậc) ----------
  let matSan = null;
  safe('sân đỉnh', () => {
    const Y = TH + 0.03, S = U.batch();
    const tex = U.canvasTex(256, 256, (g, w, h) => { // cùng hoạ tiết đá lát của lối vườn (19-quan-am-vien.js)
      g.fillStyle = '#7f7566'; g.fillRect(0, 0, w, h);
      const rnd = U.rng(41);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const v = 0.9 + rnd() * 0.16, s = w / 2;
        g.fillStyle = `rgb(${(190 * v) | 0},${(182 * v) | 0},${(168 * v) | 0})`; g.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
        for (let k = 0; k < 90; k++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '70,55,40' : '255,245,225'},${rnd() * 0.09})`; g.fillRect(i * s + rnd() * s, j * s + rnd() * s, 3, 3); }
      }
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = Math.min(8, G.renderer.capabilities.getMaxAnisotropy());
    const geo = new THREE.BufferGeometry(), P = [TX0, Y, TZ0, TX0, Y, TZ1, TX1, Y, TZ1, TX1, Y, TZ0];
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0], 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute([TX0 / 2.4, -TZ0 / 2.4, TX0 / 2.4, -TZ1 / 2.4, TX1 / 2.4, -TZ1 / 2.4, TX1 / 2.4, -TZ0 / 2.4], 2)); geo.setIndex([0, 1, 2, 0, 2, 3]);
    matSan = new THREE.MeshLambertMaterial({ map: tex });
    const m = new THREE.Mesh(geo, matSan); m.receiveShadow = true; m.castShadow = false; them(m, 'nui:san');
    if (G.beMat) G.beMat.san(matSan);
    // bờ đá quanh sân (che mép lưới núi) và lan can: trụ mỗi ~3 m, tay vịn, tấm chắn
    const canh = (x0, z0, x1, z1) => { // một đoạn thẳng trục
      const doc2 = Math.abs(x1 - x0) < 0.01, L = doc2 ? Math.abs(z1 - z0) : Math.abs(x1 - x0), n = Math.max(1, Math.round(L / 3)), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      const sz = (a, b) => (doc2 ? [b, a] : [a, b]);
      const k = sz(L + 0.5, 0.5), p = sz(L, 0.12), r = sz(L + 0.1, 0.2);
      box(S, cx, TH - 0.55, cz, k[0], 1.4, k[1], C.stoneD); box(S, cx, TH + 0.5, cz, p[0], 0.56, p[1], C.stone); box(S, cx, TH + 0.95, cz, r[0], 0.12, r[1], C.stoneL);
      for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; box(S, x, TH + 0.6, z, 0.3, 1.0, 0.3, C.stoneD); box(S, x, TH + 1.14, z, 0.38, 0.1, 0.38, C.stone); }
      col.box(CX + Math.min(x0, x1) - 0.25, CZ + Math.min(z0, z1) - 0.25, CX + Math.max(x0, x1) + 0.25, CZ + Math.max(z0, z1) + 0.25, 'rail');
    };
    canh(TX0, TZ0, TX0, -HW - 0.34); canh(TX0, HW + 0.34, TX0, TZ1);          // mép tây: hở 4,3 m ở đầu bậc
    canh(TX0, TZ0, TX1, TZ0); canh(TX0, TZ1, TX1, TZ1);
    if (DG) { canh(TX1, TZ0, TX1, -HW - 0.34); canh(TX1, HW + 0.34, TX1, TZ1); }   // mép đông: hở 4,3 m ở cổng ra lối bậc xuống thung lũng
    else canh(TX1, TZ0, TX1, TZ1);
    them(S.mesh(matBac, { cast: true, receive: true }), 'nui:lan-can');
    denDa(TX0 + 0.9, -3.3, TH, true); denDa(TX0 + 0.9, 3.3, TH, true);
    for (const x of [TX0 + 0.9, TX1 - 0.9]) for (const z of [TZ0 + 0.9, TZ1 - 0.9]) denDa(x, z, TH, true);
  });

  // ---------- cây trên sườn núi (sổ G.cayDat; cây dựng bằng mã là bản dự phòng) ----------
  safe('cây sườn núi', () => {
    const TR = U.batch(), ICO1 = new THREE.IcosahedronGeometry(1, 1), mauLa = [0x4f7f36, 0x5b8c3d, 0x467231];
    const CHO = [[-22, -9], [-16, -17], [-6, -22], [6, -24], [18, -21], [27, -12], [-24, 8], [-18, 15], [-9, 20], [3, 22], [14, 21], [25, 13], [30, 2], [-27, -3.5]];
    CHO.forEach(([lx, lz], k) => {
      const y0 = luoiY(lx, lz); if (!(y0 > 0.3) || trenSan(lx, lz) || trenBac(lx, lz) || trongDong(lx, lz, 1.5)) return;
      const s = 0.8 + 0.25 * ((k * 7) % 5) / 4, y = y0 - 0.25;
      const than = new THREE.CylinderGeometry(0.16 * s, 0.24 * s, 2.6 * s, 6);
      TR.add(than, 0x6b4a2e, { p: [lx, y + 1.3 * s, lz] }); than.dispose();
      TR.add(ICO1, mauLa[k % 3], { p: [lx, y + 3.5 * s, lz], s: [1.9 * s, 1.5 * s, 1.9 * s] }); TR.add(ICO1, mauLa[(k + 1) % 3], { p: [lx + 0.9 * s, y + 3.0 * s, lz + 0.4 * s], s: [1.3 * s, 1.0 * s, 1.3 * s] });
      (G.cayDat || (G.cayDat = [])).push({ k: 'tkc', x: CX + lx, y: y - 0.05, z: CZ + lz, s, seed: 1460 + k });
    });
    if (TR.list.length) { const m = them(TR.mesh(G.mats.vc, { cast: true, receive: true }), 'nui:cay'); (G.cayCu || (G.cayCu = [])).push(m); }
    ICO1.dispose();
  });

  // ---------- gom đèn đá, gắn ánh đèn đêm ----------
  safe('đèn', () => {
    if (DEN.list.length) { const m = them(DEN.mesh(G.mats.vc, { cast: true, receive: true }), 'nui:den-da'); (G.denCu || (G.denCu = [])).push(m); }
    if (DD && diemDen.length) {
      V.nguon = DD.nguon('nuiQA', diemDen.map(([x, y, z]) => [x, y, z, x, y, z]), { sang: 0.8, tat: 0.8, tran: 1.0, nen: 0, cat: 6 });
      DD.gan(matBac, V.nguon); if (matSan) DD.gan(matSan, V.nguon);
    }
  });

  // ---------- vật cản sườn núi: ô lưới cao hơn 0,3 m (trừ sân đỉnh và rãnh bậc đá), gộp theo hàng rồi gộp các hàng trùng khít ----------
  safe('vật cản', () => {
    const nx = LUOI.nx, nz = LUOI.nz; let mo = new Map(), n = 0;
    const cam = (i, j) => {
      const lx = LUOI.x0 + i, lz = LUOI.z0 + j;
      if (HH[j * nx + i] <= 30) return false;
      if (lx > TX0 - 0.4 && lx < TX1 + 0.4 && lz > TZ0 - 0.4 && lz < TZ1 + 0.4) return false;
      if (Math.abs(lz) < 2.4 && lx > BX0 - 2 && lx <= TX0) return false;
      if (DG && Math.abs(lz) < 2.4 && lx >= TX1 && lx < EX1 + 2) return false;   // rãnh lối bậc phía đông: hai dải tường bậc giữ người
      return true;
    };
    const xong = (b) => { col.box(CX + b[0], CZ + b[2], CX + b[1], CZ + b[3], 'nui'); n++; };
    for (let j = 0; j <= nz; j++) {
      const moi = new Map();
      if (j < nz) for (let i = 0; i < nx; i++) {
        if (!cam(i, j)) continue;
        let e = i; while (e + 1 < nx && cam(e + 1, j)) e++;
        const key = i + ':' + e, cu = mo.get(key), lz = LUOI.z0 + j;
        if (cu) { cu[3] = lz + 0.5; moi.set(key, cu); mo.delete(key); } else moi.set(key, [LUOI.x0 + i - 0.5, LUOI.x0 + e + 0.5, lz - 0.5, lz + 0.5]);
        i = e;
      }
      for (const b of mo.values()) xong(b);
      mo = moi;
    }
    V.vatCan = n;
  });

  // ---------- dẫn đường, tên nơi chốn, điểm dừng ----------
  safe('dẫn đường', () => {
    const N = (lx, lz, id) => G.nav.add(CX + lx, CZ + lz, 'nui' + id);
    N(BX0 - 0.9, 0, 'Chan'); N(DOT[0].x1 + NGHI / 2, 0, 'Nghi1'); N(DOT[1].x1 + NGHI / 2, 0, 'Nghi2'); N(TX0 + 1.3, 0, 'Dau'); N(TX0 + 4.2, 0, 'San');
    N(TX0 + 2.4, -9.5, 'SanBac'); N(TX0 + 2.4, 9.5, 'SanNam');
    if (DG) { // vòng hai bên hông Quan Âm Các ra cổng đông của sân, xuống ba đợt bậc tới thung lũng
      for (const s of [-1, 1]) { const t = s < 0 ? 'B' : 'N', zs = s < 0 ? TZ0 + 1.4 : TZ1 - 1.4; N(TX0 + 5.5, zs, 'Hong1' + t); N((TX0 + TX1) / 2 + 2, zs, 'Hong2' + t); N(TX1 - 1.9, s * 8.5, 'Hong3' + t); }
      N(TX1 - 1.5, 0, 'SanDong'); N(EX0 - 0.2, 0, 'DongDau'); N(DOT2[0].x1 + NGHI2 / 2, 0, 'DongNghi1'); N(DOT2[1].x1 + NGHI2 / 2, 0, 'DongNghi2'); N(EX1 + 1.0, 0, 'DongChan');
    }
    G.nav.built = false;
    if (W.places) W.places.push({ label: 'Núi Quan Âm', desc: 'Bậc đá ba đợt từ sân bia Đại Bi lên sân đỉnh núi, nơi có Quan Âm Các', icon: 'lotus', x: CX + BX0 - 0.9, z: CZ });
    if (!G.poi || !G.ui || !G.ui.panel) return;
    G.poi.add({ id: 'qav-nui', label: 'Sân đỉnh núi', icon: 'lotus', x: CX + TX0 + 2.6, z: CZ + 2.2, r: 2.2, desc: 'Nhìn xuống hồ Cam Lồ và rừng trúc',
      onAction: () => {
        const body = U.el('div');
        for (const t of ['Kinh sách kể đạo tràng của Bồ Tát Quan Thế Âm là núi Phổ Đà (Potalaka), một ngọn núi giữa biển. Vì thế lối lên Quan Âm Các ở đây đi qua rừng trúc, bước qua mặt nước hồ Cam Lồ rồi mới lên núi.',
          'Đứng ở đầu bậc đá nhìn xuống: bia Đại Bi, hồ sen với sáu phiến đá, xa hơn là lối rừng trúc dẫn ra cổng vườn.',
          'Leo hết ba đợt bậc, dừng lại thở đều một lát rồi hãy vào điện lễ Bồ Tát.']) body.append(U.el('p', 'small', t));
        G.ui.panel({ title: 'Núi Quan Âm', body, actions: [{ label: 'Đóng', primary: true, onClick: (close) => close() }] });
      } });
  });

  // =====================================================================
  //  MÔ HÌNH NÚI: tải sau khi game chạy; lỗi thì giữ núi tạm
  // =====================================================================
  let Loader = null, Decoder = null, now = 0;
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low) || !!(navigator.connection && navigator.connection.saveData);
  function place(gltf) {
    const root = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!root) throw new Error('mô hình không có cảnh');
    root.updateMatrixWorld(true);
    const size = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
    if (!(size.x > 60 && size.x < 90 && size.z > 60 && size.z < 90 && size.y > 9 && size.y < 20)) throw new Error('mô hình núi sai cỡ: ' + [size.x, size.y, size.z].map((v) => v.toFixed(1)).join(' × '));
    const aniso = Math.min(8, G.renderer.capabilities.getMaxAnisotropy()), swap = new Map(); let tris = 0, maps = 0;
    const lam = (m) => {
      if (!m) return m;
      if (!swap.has(m)) {
        if (m.map) { m.map.anisotropy = aniso; m.map.needsUpdate = true; maps++; try { G.renderer.initTexture(m.map); } catch (e) { /* lần vẽ đầu tự đẩy ảnh lên */ } }
        const nm = new THREE.MeshLambertMaterial({ map: m.map || null, color: m.color ? m.color.clone() : 0xffffff }); nm.name = 'nui:mo-hinh';
        if (DD && V.nguon) DD.gan(nm, V.nguon);   // quầng đèn đá hai bên bậc hắt lên sườn núi
        swap.set(m, nm);
      }
      return swap.get(m);
    };
    root.traverse((o) => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      tris += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3;
      if (!o.geometry.attributes.normal) o.geometry.computeVertexNormals();
      const old = o.material; o.material = Array.isArray(old) ? old.map(lam) : lam(old);
      o.castShadow = true; o.receiveShadow = true;
    });
    if (tris < 2000) throw new Error('mô hình núi quá ít mặt: ' + tris);
    if (!maps) throw new Error('mô hình núi không có ảnh bề mặt');
    for (const m of swap.keys()) m.dispose();
    const g = new THREE.Group(); g.name = 'nui:mo-hinh'; g.add(root); hold.add(g); g.updateMatrixWorld(true);
    V.mesh = g; V.tris = Math.round(tris);
    V.show = (on) => { on = !!on; g.visible = on; if (V.tam) V.tam.visible = !on; V.credit = on ? CREDIT : null; try { G.renderer.shadowMap.needsUpdate = true; } catch (e) { /* bỏ qua */ } };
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
        if (!Loader || !Decoder || Decoder.supported === false) { V.tries = 99; throw new Error('không dùng được GLTFLoader / MeshoptDecoder'); }
      }
      V.url = V.tries > 1 || nhe() ? V.cfg.urlNhe : V.cfg.url;
      const loader = new Loader(); loader.setMeshoptDecoder(Decoder);
      const gltf = await loader.loadAsync(V.url);
      try { place(gltf); } catch (e) { V.tries = 99; throw e; }
      V.state = 'ready'; V.error = null;
    } catch (e) {
      V.error = (e && e.message) || String(e);
      if (V.tries < 2) { V.state = 'idle'; V.next = now + 45; }
      else { V.state = 'failed'; console.warn('[núi Quan Âm] không tải được mô hình núi — giữ núi tạm: ' + V.error); }
    }
  }
  if (G.onUpdate) G.onUpdate((dt, t) => {
    now = t || 0;
    if (V.state !== 'idle' || now < V.next) return;
    load();
  }, 57);

  // ghi công tác giả (CC BY 4.0) ở cuối bảng Cài đặt, khi mô hình núi đang hiện
  if (G.events && G.events.on) G.events.on('ui:settings', (hop) => {
    if (!hop || !hop.appendChild || !V.credit) return;
    const p = U.el('p', 'muted small', V.credit.text + ' ');
    [['Xem mô hình gốc', V.credit.href], ['Giấy phép CC BY 4.0', V.credit.licence]].forEach(([label, href], i) => {
      const a = U.el('a', null, label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.style.cssText = 'color:inherit;display:inline-block;padding:13px 4px;margin:-13px -4px';
      if (i) p.append(' · ');
      p.append(a);
    });
    hop.appendChild(p);
  });
}
