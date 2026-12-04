// =====================================================================
//  NÚI THÁP — NGỌN NÚI THỨ HAI Ở CUỐI VƯỜN QUAN ÂM, BẢO THÁP PHỔ ĐÀ TRÊN SÂN ĐỈNH (2026-12-03, đêm; 2026-12-04 nối thành một sống núi với núi Quan Âm)
//  Chủ chùa bảo (2026-12-03): "Tháp phổ đà quá gần quan âm các, mở rộng về phía sau để lùi xa quan âm các hơn, thiết kế bậc thang đi lên được ko, như thể nó ở 1 ngọn núi khác".
//  Hôm sau (2026-12-04): "Từ núi quan âm các sau đó nối bậc thang đi lên tháp luôn, bỏ phần đi xuống rồi mới đi lên đi" → thung lũng giữa hai núi, ba đợt bậc xuống
//  và 108 bậc lên đã bỏ; nay từ cổng đá ở lan can mép đông của sân Quan Âm Các (x 161,5, cao 9 m) một lối bậc đá đi THẲNG LÊN dọc sống núi tới sân tháp (x 225, 18 m).
//  Núi cắt từ CÙNG mô hình địa hình "Mountain terrain - Haytor Dartmoor National Park" của Chris Bibb (Sketchfab, CC BY 4.0), mỏm đá PHÍA ĐÔNG của vùng đồi
//  (núi Quan Âm lấy mỏm phía tây): thu còn 100 × 74 m, đắp thêm một sống núi từ chân sân Quan Âm Các tới mỏm đá, san một sân phẳng 20 × 20 m ở cao độ 18 m,
//  khoét lối bậc dọc sống núi; đá nhô trên sống núi gọt thấp thành bờ đá hai bên lối, đoạn cuối lối đi giữa hai vai đá (tests-local/nui-tools/nui-lam.mjs + nui-thap2.json):
//      assets/mo-hinh/nui-thap.glb      (576 KB, 36 000 mặt, ảnh 2048 px)   máy tính
//      assets/mo-hinh/nui-thap-nhe.glb  (159 KB, 10 000 mặt, ảnh 1024 px)   máy cảm ứng / đồ hoạ thấp
//  Hệ toạ độ của file: mét, +X đông, +Z nam, gốc = tâm núi trên mặt vườn → đặt ở QA_SITE.nui2 (212; −79), không xoay. "Hệ núi" bên dưới: lx = x − 212, lz = z + 79.
//  ĐƯỜNG ĐI: sân đỉnh núi Quan Âm → cổng đá có biển "BẢO THÁP PHỔ ĐÀ" ở lan can mép đông của sân → CHÍN ĐỢT BẬC ĐÁ đi lên, mỗi đợt 6 cấp 16,7 × 50 cm
//  (dài 3 m, lên 1 m), tám chiếu nghỉ 4,44 m có đèn đá hai bên, rộng 3,6 m, từ x 162,5 tới mép sân x 225 → SÂN ĐỈNH. Bậc thấp, mặt bậc rộng, đi chậm như đi lễ.
//  ĐỘ CAO ĐI BỘ: lưới độ cao 1 m (103 × 77 nút, cm, nhúng ở LUOI.h) → G.heightAt thêm một lớp max(lớp dưới, núi); bậc đá là đường dốc thẳng, sân đỉnh phẳng ở 18 m.
//  Lối bậc nằm trọn trong khung lưới của núi này (khung bắt đầu ở x 161, sát mép sân Quan Âm Các); núi Quan Âm chỉ khoét rãnh cho lối bậc qua mỏm đá sau sân.
//  G.cam.dia nối thêm (max với lớp của núi Quan Âm). Sườn núi cao hơn 0,3 m là vật cản; sân đỉnh có lan can đá bốn phía, hở ở đầu bậc.
//  Dựng bằng mã: cổng đá, bậc đá, tường bậc, chiếu nghỉ, mặt lát và lan can sân đỉnh, 22 đèn đá (G.denDat / G.denCu) + hai đèn trên trụ cổng,
//  cây trên sườn (G.cayDat / G.cayCu; hoa cỏ trên sườn do 19-hoa-vuon.js trồng), ánh đèn đêm (nguồn 'nuiThap' của 19-den-dem.js), nút dẫn đường, tên nơi chốn, điểm dừng 'qav-bac-thap'.
//  Tháp, nền bát giác, đèn lồng, biển chữ: 19-thap-pho-da.js (dựng sau file này).
//  Núi tạm dựng từ lưới độ cao hiện ngay; mô hình tải 3,2 giây sau khi game chạy, lỗi thì giữ núi tạm (thử lại một lần sau 45 giây bằng bản nhẹ).
//  Trạng thái: G.world.nuiThap = { site, state: 'idle' | 'loading' | 'ready' | 'failed', url, error, tris, show(bool), credit, y(x, z), vatCan }.
//  Ghi công: cùng tác giả với núi Quan Âm; đoạn ghi công của 19-nui-quan-am.js nói chung cho hai núi, file này chỉ tự ghi khi núi Quan Âm không hiện mô hình.
// =====================================================================
function buildNuiThap(G) {
  const { THREE, util: U, scene } = G;
  const GB = G.build, W = G.world, col = G.collide;
  const QS = typeof QA_SITE !== 'undefined' ? QA_SITE : null, NU = QS && QS.nui2, N1 = QS && QS.nui;
  if (!NU || !GB || !W || !col || !G.nav || !G.mats) return;
  const { C, box, boxMM, glow } = GB;
  const PI = Math.PI;
  const safe = (name, fn) => { try { fn(); } catch (e) { console.error('[núi tháp]', name, e); if (G.errors) G.errors.push('Núi tháp/' + name + ': ' + (e && e.message)); } };
  const sm = (a, b, v) => { const t = U.clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const CX = NU.x, CZ = NU.z, TH = NU.cao, SAN = NU.san;

  // ---------- lưới độ cao (tests-local/nui-tools/out-thap/nui-thap-grid.json): Int16 LE, cm, hàng = z, cột = x ----------
  const LUOI = { x0: -51, z0: -38, nx: 103, nz: 77, h: 'nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+c/5//oP+g/6P/o/+i/6D/n/+f/5//nv+e/53/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+f/6X/pv+v/7X/tv/C/8X/w//J/8L/vv+9/77/uv+3/7L/rv+o/6P/n/+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/57/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/5z/nP+c/53/nP+w/7b/wP/G/8z/1v/f/+z/7//2/wQABAABAAMAAgD8//L/7P/k/9b/x/+6/63/pf+f/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6H/qv+3/8j/0P/b/+f/+f/+/wcAFgAhACkANgA2AEEATQBTAGcAVQBLAD8ANAAeAAQA6v/T/8D/sP+k/57/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6D/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+g/63/v//C/9f/3v/s/wMAEQAiACkAPQBHAFwAZABwAHkAhwCVAJ4AqACmAKoAoQCkAIsAcABTADIAFAD1/9f/vv+r/5//nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/nv+e/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+h/6T/w//R/97/8/8DABYALwBGAFcAaQB1AIcAmgCpALEAwgDNAOMA6gDvAPoA+gD0APUA7wDWAMUAoQCEAGMAOAARAOj/xv+u/6D/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/of+g/6//pP+w/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/7P/wf/U/+b//f8QACcASwBdAH0AlACtALgAxwDcAO0ABQEPASMBLgE/AUMBUAFWAU0BUwFHATwBKAEUAf4A2AC1AIcAUAAZAO3/x/+s/57/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/o/+z/5z/nP+p/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/6X/t//J/+f/EAAkADoAUgByAIwArwDRAPUADQEiAS4BQgFUAWoBdAGFAZMBogGtAbQBsAGxAZ4BigF3AVkBSAE2ASMBCQHgAKQAYwAhAOj/v/+l/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+i/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6H/tf/O/+X/BwAiADUAWwB/AKoAzwD2ACEBQQFYAXEBigGgAa8BwQHXAeMB8wH7AQQCEAIFAvYB6gHXAbwBuwGbAZMBkwGBAXgBOwH6AKQAWAATANb/sP+e/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/r//P/9z//v8tADwAZQCvANkA6gAPATgBegGiAb8B2QHuAfwBEAIjAjECRgJTAmACWwJcAmACVgJDAh0CNgISAvkB5wEBAvcB7AHOAY4BUAH9AKAAQQD1/7//o/+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/sP+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+1/8z/7v8XAC8AZACOAMIA9gAoAXQBzAHsAf8BFwI/AkYCVwJtAn4ClAKgArYCsgK5AqkCpgKYApECqgKYAooCVwJGAlYCUQI0AhQCGgL4AaQBSwHoAIUAHADP/6n/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5//nP+c/5z/nP+c/5z/nP+r/5z/nP+c/5z/nP+c/5z/nP+h/7n/1P/+/ycAWgB/AKgAEgFlAZABqwHWAQkCOQJkAooCkgKwAskC4ALwAgQDGAMYAyADGwP7Av8CAQMaAxAD8gLjAtUCvgLQAq0CnAKRAlsCFwLlAY8BJgG+AEoA5P+u/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/8H/sP+c/5z/nP+c/5z/xv/L/67/v//k/xEAUgCAAIMAAAFuAbwBzQHkAQoCQgJ2AqICyALlAgYDHgMwA0cDWQNvA3YDiQNuAz8DUwNtA3ADXgNOA0QDOAMjAxgDHQMLA+cCywKWAloCMALIAVQB2wBlAOz/sv+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/n/+e/5z/nP+c/5z/nP+c/6X/nP+c/5z/nP+c/5z/pv/b/+L/tv80AIkAzQAOATwBCAFDAXgBwAEDAi8ChAKxAsQC6QIMAy0DTwNrA3sDmgOrA7sD2gPZA84D3APYA8gD4gPLA6sDkwOaA6QDdAONA2ADUAMqA+sCxQKmAl0C5QFvAeoAYgDr/7H/nf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+q/67/u/+4/7n/tv+8/7D/uP+9/7L/t/+6/7r/q/+h/6X/qP+x/7r/sP85AMAAPgF5AZwBlgF7AXUBxgHnASYCcwKsAt8C/QIkA08DcwOPA64DwQPZA/ADBAQaBCAEGgQjBC0EHgRBBCoEPAQuBO8D3APfA8EDuAOkA3wDQAMKA9kCrwJsAvQBbAHjAF8A6P+w/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/r/+8/9z/3//r//H/7//t//X/9P/q/+z/6v/s/+3/7f/h/+D/2v/G/87/x//j/5gA/gBKAYUBoQG2AeIBKQJ/AqICaAKuAuMC/gIwA2QDhAOmA8UD2AP6AxAEIAQ1BEoEYwSUBG8EkQSBBKYEsQSwBFwEUQRWBCMEFwQWBOYDuAONA3sDTQMbA7cCdgLtAWkB3gBPAOH/qv+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/p/+x/7b/xP/d/+f/EQAYADoALAAyADIAOwBBAEkAOQBiAFcAOAAxADAAIwAdABEA7v/n//3/pAAbAVcBowHkAUICiQK5As0C4wLPAsYCFAM1A2kDlwO6A90D9wMQBDMESQRZBHAEewSZBLAE1ATIBOME8ATnBOQECAWfBJ4EdwRXBEoEIAQLBNYDtwOAA2cDKQPBAnMC6AFZAdEASQDO/6L/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+e/6T/s//X/+H///8JACQAQgBeAGwAfACCAIUAhQCTAJYAlQCeAKkApgCYAI0AhQCAAG4AZAA/AC0AMQCuACABpQEPAkcCeQKnAsYC2QIAA+4CCANEA24DjwO7A+QDCQQvBEIEZwSEBKUExwTIBMUE5QQYBQYFMQVHBUAFPQUyBRYF0QSsBJ0EqQSIBFsEOQQIBMoDswN+Ax4DxQJjAtwBVAG3AAsAtP+e/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/n/+o/7v/2//6/yEALQA6AE0AcwCZAKsAxgDeAOkA5gD+APUA/QD2APoACwH8APkA9wDzAOMA2QDFAKUAjwC+ACkBdAHEAVkCZwKQAqwCywLyAhID5wIpA2YDggOlA9oDHARFBGUEegSeBMAEAQUMBR4FOwVZBWQFdwWQBbsFrgWuBaAFhgUXBUsFMQX8BNEEugScBJYEQQRmBCIEzwNtA+cCXwLCAQ0BWADN/6b/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/n/+w/9L/9v8oAFAAbgCBAJ0AxgDZAAIBEQEsAUMBQgFPAVsBWQFdAWwBZQFpAWoBaAFyAWkBbAFLATYBEAH/AAMBQwFSAQ4ChAKGAosCogLgAhQDRgOCA4EDugO9A8kDMgQ+BGgEhATPBB8FawWtBasF0QX3BRUGCgYABhEGJAYjBiwGLQbxBa4FrgWQBagFiAVfBUIFDAXuBA8F2QR3BPEDawPNAhcCXQGhAPf/uv+h/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+w/9b/FwBPAJ0AtADMAP4ACgEfAUoBZwGNAY4BqwG0AbgBwAHNAdQB2AHWAdsB3AHgAeMB3QHSAb0BrQGRAXMBQAEvAcEBUAKAAo8CrQLBAt0CIgNTA4kDsAPQA/cDHQRJBIAE4AQyBYYF2QUnBjAGUwaABpgGlwaJBm4GeAaCBoUGjgaPBnYGKQYtBhgGEwYXBu4FzAWmBaoFtwWBBfwEdgTYAyEDZQKpAe0AMQDR/6j/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+o/9j/HABsANkACwEtATwBYgF3AZQB2wH+Af0BAQIYAh8CKwIyAkQCPQJQAlECUQJZAlgCWwJVAkYCQQIpAgUC5wGzAeIB/QGXAqQCzgL8AhIDKAMzA3kDkgPeAwoEcgR4BGIEBAWKBeoFPAZyBogGoQbIBt0G5AblBtcGzAbFBskGzAbRBtMGvQZ+BogGhQaRBpkGkAZNBkwGZgZZBgYGgQXjBCkEbQOwAvMBNwF7AP7/vP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+h/8n/HQCBAO0ASwF6AZcBsQHUAfABCgJJAmYCcQKGAo0CmQKdAqgCrAKyArsCxALOAucC6ALVAtQCxAK3Ap4CfQJaAiUCTAK0AgIDTgOKA7oD0QPlA/AD7gMBBCcETAShBPEEAwVsBQUGVQaGBrMGzQbcBvMGAQcEBwMH+gbvBvAG8wbzBvMG+QbqBtEG1AbPBtgG5AbiBtMGvwbHBrkGiwbtBTAFcwS1A/cCOgJ9AcAAIgDZ/6b/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/7f/DwCMAAcBfAHKAQACEgIxAk4CaAJ/AqcCvwLnAvAC+gL1AgcDFAMdAx4DOQM6A00DaQNhA1QDSgM0Ax0DBwPlAr8CggLxAlcDvgMKBEcEegSRBKQErQSrBL4E4wQHBVYFqwW/BZkFNAZ8BqwGzwbqBvMGBQcJBwoHCQcGBwIHAwcEBwMHBAcEBwEH+gb9Bv0GAQcFBwYH/Ab1BvUG9AboBjcGeQW6BPwDPgOAAsMBEQFhAOr/sf+c/5z/nP+c/5z/nP+c/5z/nP+c/6H/7P+HABgBlgERAkwCfQKNAqMCwALWAu8CBAMjAzYDSgNZA2sDbgN7A38DkwObA6kDsgPEA8wDvwOzA6EDiANmAzsDEAMSA40D/ANhBMYEAwU6BVIFZAVsBWkFewWgBcMFEQZVBnMGFQZEBpkG0wbqBv0GAgcJBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIB/gGZwapBeoEKwRsA64C8QFSAaEAEADA/6H/nP+c/5z/nP+c/5z/nP+c/5z/tP9UAPYAkQEiAqACxQLmAv4CGwMrAz4DUQNjA4EDmAOpA8ADxgPVA+ED/wMaBAUECgQXBCwEKAQgBBIE/APnA8ADigNTA5oDHQSZBAkFbAXABfoFEwYjBioGJgY4Bl0GWAZuBp0GzAZvBl8GtgbkBgIHFAcLBwoHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgH9gaIBswFDgVQBJMD1gIZAnoB2wA8ANb/pf+c/5z/nP+c/5z/nP+c/5z/nP/7/68AXgEAApsCFAM2A0wDXQN3A5ADnQOtA7kD1APsAwIECwQgBDYENwRLBHAEUwRjBHAEfQR9BHEEZQRQBC4E/wPIA5YDHASkBCgFpAUVBnYGuQbTBuIG6AbjBvUGGQcUB/MGMwdPB+AGYAbLBvgGEgcWBxQHDAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAf+BrsG/wVCBYUEyAMLA04CsgEJAWYA6P+x/57/nP+c/5z/nP+c/6j/v//g/04ABQG5AWgCCgOIA5ADtQO5A8gD3APvA/8DEQQjBDYEQwRQBHAEcgSLBIgElgSiBKwEvATGBAsFsgSqBJEEZgQ6BPkDHQSgBCYFrgUyBrAGIQd3B5IHoAelB6AHsgfWB9AHagegB9gHNgd6BtYGAQcfByEHFQcMBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwEH5QY9BoAFwwQFBEkDjALfATgBgwD//7f/n/+c/5z/nP+c/0oAagCAAKMA4QBYAQ8CwwJyA70D6gPoA/YDEQQfBCwEQgRNBFwEawR+BI4ElgSpBLoEugTIBNoE5ATtBPEE6QTkBNoEwgSaBFkEAwRyBCcFqgUwBrkGPQe7BywILggpCCQIHgg1CEgIQAi7B+wHHQh8B8AGzAYHBxwHGwcTBwsHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHAgfwBnYGuQX8BD4EgQPEAgcCTwGbABEAvf+g/5z/nP+c/5z/EwE0AUkBbAGiAcsBYgIZA80DAAQIBCIELgRABEsEXARhBHEEgwSPBJ0EswS8BNIE1wTaBPIEBAUCBQ8FDgULBQIF8QTRBJkEVQQDBL8EewUxBrQGOgfDB9EH0AfPB+AH6gfrB/8HGAgWCBAIKQg6CI4H0QarBvEGDQcVBxAHCQcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcEB/cGpgbpBSsFbQSuA+8CMQJ0AbcAGADC/6H/nP+c/5z/nP/jAQMCFwI5AmgCiAK6AmwD/AMHBBcEKgRBBE4EUwRiBGUEdQSFBJcEqASxBLgExgTPBOIE9wQLBQsFDQURBQwFCwX/BOYEwgSCBIsEBgWoBUYGlgYNBxIHFAcTBxIHJAczB0cHUAddB10HZAd1B4sHZgeqBocGswbRBuUG9Ab7BgMHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwMH+wbBBgQGRgWHBMcDCANKAowB0AAiAMP/oP+c/5z/nP+c/74C1gLoAgoDMANGA1YDxAPdA+IDAQQfBDgEPQRABEEERARXBHQEkgSfBKIEpASmBK8EzATqBAEFAgUCBQIFAQUSBSgFOgU1BS4FNAVHBXEFswUDBlQGVQZWBlYGVQZoBncGiwaUBqEGoAaoBrkGzwa+BoIGjQaaBqEGpAbBBt0G+AYIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHAQf2BswGEAZSBZUE1wMYA1sCnQHhACsAxv+g/5z/nP+c/5z/cANwA4EDogPDA9QD1APUA9QD1gP3AxkEOAQ4BDgEOAQ4BE0EbgSQBJwEnAScBJwEogTEBOUEAAUABQAFAAUABRkFOgVcBWQFZAVkBWQFbgWQBbEFyAXIBcgFyAXIBeUFBwYoBiwGLAYsBiwGOwZcBn0GkAaQBpAGkAaQBrEG0wb0BggHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcBB/QG3QYgBmMFpQTmAygDagKsAe8AMwDD/57/nP+c/5z/nP9wA3ADgQOiA8MD1APUA9QD1APWA/cDGQQ4BDgEOAQ4BDgETQRuBJAEnAScBJwEnASiBMQE5QQABQAFAAUABQAFGQU6BVwFZAVkBWQFZAVuBZAFsQXIBcgFyAXIBcgF5QUHBigGLAYsBiwGLAY7BlwGfQaQBpAGkAaQBpAGsQbTBvQGCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwMH+gbdBiEGZAWnBOkDLANuArEB9AA4AMf/nf+c/5z/nP+c/3ADcAOBA6IDwwPUA9QD1APUA9YD9wMZBDgEOAQ4BDgEOARNBG4EkAScBJwEnAScBKIExATlBAAFAAUABQAFAAUZBToFXAVkBWQFZAVkBW4FkAWxBcgFyAXIBcgFyAXlBQcGKAYsBiwGLAYsBjsGXAZ9BpAGkAaQBpAGkAaxBtMG9AYIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHAgf4BqsGEQZrBa4E8QM0A3YCuQH8AEAAw/+c/5z/nP+c/5z/cANwA4EDogPDA9QD1APUA9QD1gP3AxkEOAQ4BDgEOAQ4BE0EbgSQBJwEnAScBJwEogTEBOUEAAUABQAFAAUABRkFOgVcBWQFZAVkBWQFbgWQBbEFyAXIBcgFyAXIBeUFBwYoBiwGLAYsBiwGOwZcBn0GkAaQBpAGkAaQBrEG0wb0BggHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAf7BtQGjwYcBmoFrQTwAzIDdQK4AfsAPgDB/5z/nP+c/5z/nP9wA3ADgQOiA8MD1APUA9QD1APWA/cDGQQ4BDgEOAQ4BDgETQRuBJAEnAScBJwEnASiBMQE5QQABQAFAAUABQAFGQU6BVwFZAVkBWQFZAVuBZAFsQXIBcgFyAXIBcgF5QUHBigGLAYsBiwGLAY7BlwGfQaQBpAGkAaQBpAGsQbTBvQGCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIB/oGzwaVBhgGYAWjBOYDKANrAq0B8AA0AL3/nP+c/5z/nP+c/7kC0ALhAgUDLgNGA2cDyQPfA+ED/wMcBDkEPAQ+BEIEQgRWBHQEkQSeBKEEpASoBK4EywTpBP8E/AT7BPsE/AQNBScFQgVeBW4FaAVcBVIFVwW5BSQGVQZXBlYGVQZzBo4GmQasBrkGuQaMBk0GXwZ2BnQGkgakBqsGrAbDBt0G+AYIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgH+QbZBpgGFAZXBZoE3AMdA18CogHlACgAt/+c/5z/nP+c/5z/4gH8AQ0CNQJnAokCvwJuA+4DBAQQBCYENwRDBE0EWgRjBG4EgASbBKIEsQS6BMgEzgTlBPME9wT0BOoE7gT/BBQF5QTvBFUFeQVlBVoF8wQNBckFhQYRBxYHEwcRBzEHSwdVB2gHdgd1BwoHTgb9BfoFJwa+BvkG/AbvBvwGAQcDBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAf7BtUGkgYABkMFhgTIAwoDTAKOAdIAFQC1/5z/nP+c/5z/nP8TAS0BPgFpAaMBzAFkAhkDywPgA/4DEQQbBDoEVARPBF8EcgR9BJAEnQStBLgEywTUBNgE7QTmBPIEUwV5BV4FCgXdBNMEMwVPBWYFiAUJBUkFBQbBBn0H0wfPB80H7gcHCBEIJAgyCLUH+QY9BoEFxwU4BvQGUQdAB2cHQAcYBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIB/8G4gaEBuMFJgVpBKsD7QIwAnIBtgABAK//nP+c/5z/nP+c/0wAZgB2AKIA4wBaAQ8CwQJvA6MDzAPgA+oDBgQSBCQEMgRJBFcEagR3BIoElgSgBKwEtQS7BLwEYQVSBYAFgAUfBcwE4AQMBSkFCgUEBeoEeQU1BvIGrgdqCE8IIwibCHUIZwiLCFUImQfdBiEGagUYBrcGEgeAB8wHoQddBx4HCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgH+wbZBnYGwAUDBUUEiAPKAgwCTwGSAOv/qf+c/5z/nP+c/5z/nP+m/7b/4v9QAAUBtwFlAggDbgOFA5cDpwPAA9ED8QMCBAcEIwQwBEQEUwRgBGoEeASEBIAEmgTlBPYEzQQBBQEFyQSuBLIE2wS5BMEEogRfBRsG1waQB0EImQiOCIIItQinCGsI8gdVB5wG4AW+BXQG8QaSBxQI/QfmB3gHIgcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAf4BsUGUgaVBdgEGgRcA54C4AEjAWYA9/+v/5z/nP+c/5z/nP+c/5z/nP+c//v/rQBbAf4BmQIQAycDOgNZA2kDfQOZA6gDuQPMA+sDCgQTBB8EJgQ0BEsERQRXBHEEjARsBIoEhwRzBIAEPwQpBEAEVwRbBBcF0QWGBjUHxAccCBkINQhkCEcI6AdhB+gGSwaTBRAGxwYkB9sHZAhYCOsHbAchBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIB/YGugYpBmwFrgTwAzIDcwK1AfgAPADY/6D/nP+c/5z/nP+c/5z/nP+c/5z/tP9RAPQAjwEaAp4CuwLSAu4CCwMfAzUDTwNxA34DmAOmA7sDygPSA+AD9AP+Aw0EFwQRBBQEGAQsBBkEDwTpA74DyQPvAw0ExwR7BScGtgYSB1wHWwd5B6gHiwdGB94GVwbeBZ4FWgYWB7wHLQhMCDsIvwdkBxwHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgH9AaxBv0FPwWBBMIDAwNEAoYByQAZAL//nv+c/5z/nP+c/5z/nP+c/5z/nP+h/+r/hQAQAZgBHwJbAoICfQKgArwC1gLvAgQDHQM1A0YDbQNmA3IDfgOTA6EDrgO6A70DtwO4A+MDvwOqA4sDUgNoA1oDvQNwBBkFpQUEBlcGmgabBrwG7AbPBo8GPAbUBU0FzwWLBkcHqge7B8IHvgezB0wHAgcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAfxBnMGvAX/BEIEhAPHAgkCTAGQAPb/r/+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/tf8GAI4AFQGKAdoB9AErAicCRQJoAn4CmgK6As4C5QL9AgIDCQMTAyIDNgNDA1MDWgNbA1UDfgNSA2cDEwPqAr4CswJlAwsElAT1BEoFmwXXBdwF/wUwBhMG6QWMBbkFeAXhBWMGqwbsBvwGBAcBB/cG8gb2Bh0HIQchB+wG/wbpBusG7gbyBvMG9Qb2BvcG+Ab5BvkG+Qb4BvYG9AbzBq4GFAZpBbIE9wM7A38CwwEGAUoA1v+m/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+h/8z/HgCNAPoAVwGKAZ8BuQHSAfYBDwIzAkoCXwJzAo4ClQKaAqECrQK7As8C3gLiAusC7QLqAtkC4QKpAnsCVwJbAv8ChAPmAzwEjgTeBBQFHQVCBXQFqAWABdgFJgbZBY0FpgXtBSwGPQZFBkQGOwZPBoYGiAaXBo0GjQaWBqAGrwa2BrwGwQbFBskGzAbOBs4GzgbLBsYGvga0BqUGLAajBQgFXQSoA+4CMwJ3AbsAGQC+/5//nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/q//c/ykAhADTAAgBJgFOAWkBhAGeAbIB1QHzAQYCIgIqAikCMAJDAlACSwJwAmECaAJwAnECaAJUAjgCHALnAfMBdQLYAjADgQPSAx8EUgRfBIYEJgWnBeYFsQVqBR0F0QTpBC4FawV8BYUFhwV/BaIFzAXsBf0FCwYfBjIGTAZcBmUGcAZ4Bn4GggaEBogGhgaBBnoGbAZaBkgGCgabBSEFmAT8A1EDnQLkASkBbQDt/63/nf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+e/7P/2/8pAF0AlAC7ANYA7QATASsBTAFnAYABlgGyAb8BuAG9AccBzQHRAeEB6wHsAfAB9AHsAeEByQGyAXABagHLASMCdQLFAhQDYAORA7sDSwTVBDAFKAX0BK4EYQQUBCsEbwSrBLwExgTKBMME6AQ+BWMFhwWPBbEFzwXhBfMFAQYLBhYGHAYhBiIGGwYSBgwG+gXmBcoFpwVfBQAFkAQVBIsD7wJGApMB2gAlAMf/ov+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/oP+w/9P/+/8lAFEAfQCRAKQAxgDcAPsAFQExAUoBSQFQAU8BVQFeAWQBZwFuAXIBewF9AXUBcAFaATwBBwHWABgBagG5AQgCVQKhAtQCQQPKAyoEcgRpBDYE8gOlA1gDbgOxA+wD/gMIBA4ETwR7BKwE2wQCBR4FNgVPBWcFewWLBZcFnAWeBacFnwWUBYUFewVkBUMFGQXrBKsEVQT2A4UDCQN/AuMBOgGJAOr/r/+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5//qv/A/9b/+P8UADwAWQBoAHsAkQCuAMYA5ADmAOQA4QDrAO8A8wD9APwABAEGAQkBBwEDAfoA2gCnAHEAXwCuAP0ASgGXAeQBNwK/AiADbwOzA6oDeQM1A+kCnAKyAvQCLgNBA2UDlgPBAyAEKgRgBIUEowS/BNUE7QT5BA0FGQUhBRwFGwUSBf8E8gTjBMIEnARnBC8E8AOhA0sD7AJ6Av0BcwHXADAAw/+i/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6D/qP+8/9T/7P/9/xIAKQA8AFQAagCYAIwAgACGAIoAiwCSAJUAlACRAJgAnwCdAJ0AnQCJAFMAIQDi//L/QACNANkALQG0ARUCZgKzAvQC6gK7AnkCLQIlAnACuQLrAiADSAN0A6ADuAPhAwkEMAROBGAEeQSLBKEEpgSnBKoEqQShBJgElgR6BGAEPgQVBN0DnANTA/0CnwJBAuIBbwHyAGkA1f+p/53/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/of+v/8D/1v/d/+7/CwAbAC0AMgAvADQANgA7AEQAPQA8AD0AQQA+AEIARgBBADoAEwDj/8H/u//C/9v/IwCqAAsBXAGrAfYBNQIrAv4BvQHaASACYQKgAtACAQMnA0sDbQOMA6wDzgPuAwUEFgQqBD0ESwRTBEwESwRLBEIEQAQ4BB4EAQTdA7EDdgMsA+oClAI7AuIBawHbAGUA+P+7/57/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/o/+h/7H/r/+//9n/6v/r/+z/7P/w//H/9P/z//H/8//x//T/7f/x/+3/6v/V/83/yf/B/73/yP/e/ygAUgChAO8AOgF3AW4BQgF5AcEBAAJBAnkCpwLRAvICFgM2A0sDZwOAA5QDrAPCA9UD5gP2A/cD+APxA/ID4gPQA8gDsAOSA3IDRAMRA9ACiAI6AtwBdAHqAGgAAwDC/6P/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+g/5z/nP+j/53/pP+p/7L/rv+7/7j/xv+//7P/tf+8/8L/tv+6/73/rv+s/7L/vP/K/8v/1P/M/9z///8kAFEAcgCNALoA7AAlAV8BmQHSAQcCOQJqAo8CrwLHAuYCAwMbAykDRANRA2kDdQOHA5YDlwORA4wDfAN1A2YDXwNKAzMDCgPfAqoCbQIxAt8BdQH6AHUACgDG/6X/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/n/+n/7X/wP/O/9b/8f8OACsAQABeAH0AogDGAAQBOwFrAZwBywH/ASICRgJdAnkCkQKpArkCzgLjAvQCDAMWAyQDKgMsAywDKgMZAw0DCAP5AuQCyQKiAnYCTAIQAtMBbQHvAH0AEwDK/6f/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/pf+y/7z/zf/i//n/GgA1AEsAcwCQALAA4wAPATsBagGQAbgB1wH0AQ0CIQI5AkgCaQJsAoICjwKjAq0CuALFAsICxgK8ArACrAKhApsCiAJpAksCHwLmAa0BWgHkAHEAFADN/6n/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6H/sf++/9X/6P8CACYAPgBeAHoAmgC9AOIABgEoAU4BawGDAaABuAG/AdgB6wH9AQcCHgIvAjgCSgJSAlwCVwJYAlYCUAJKAkYCPQItAi0CBwL1AZgBNwHkAF0ADADM/6j/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+k/6j/xP/b//f/BwAiAEAAXwB/AJsAtwDUAPcADQElAToBTgFlAW4BfgGRAZ8BrAG7Ac4B2wHmAe4B9wH5AfYB7wHwAewB6gHlAdMBzAGsAWgBDAGxAFoA/v/F/6b/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/ov+3/8H/2v/2/w4AKgBBAF4AbQCVAKgAugDPAOEA8gD/AA4BHQEqATwBTAFVAWUBcgF/AYgBkgGTAZcBlwGVAZUBnQGWAY8BgAFsASMBAAGUACwA7P+7/6L/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6f/t//R/9//6v8HAB4AOgBgAGoAfQCRAJYApgCxALcAwQDMANsA6wD5AAQBEwEfASwBMAE+AUEBQQFEAUEBRAFBAUUBNwETAd0AqQBZAAIA1f+w/57/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+i/6r/xf/d//D/BAAYADMAQABOAFoAYABmAHQAdgCDAI0AmQClAK0AugDJANMA2wDjAOwA7QDwAPEA9QDxAPQA4AC7AI8AVQAaAOb/vf+k/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/o/+z/73/1v/s//3/DQAeACAAKwAsADQAOABDAEoAUwBaAGAAbAB5AIQAjwCfAJkApQCnAKUAqACmAJIAjABmAD8AFQDs/8X/q/+e/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6j/uP/A/9T/4f/o//z//P8BAAcACgAJABQAFwAdACUANAA0AEUARwBTAFUAXQBZAGAAYgBVAEoAMgAbAPr/3v/C/6z/n/+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+i/63/uf/I/9T/2v/j/+L/4f/r/+7/8P/y//X/+P8FAAkAEwAZACIAKQAgABwAGAAIAP3/6//b/8n/t/+p/5//nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+y/7z/uv+//8X/y//K/9P/0//O/9n/1v/T/9r/4//z/+//7v/w/+X/3f/T/8v/wf+1/6r/o/+e/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/o/+w/6v/sf+3/7H/uv++/73/tP+z/8H/w//K/8v/xv/D/7//wP+0/6//qP+j/5//nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5//of+i/6T/o/+k/5//oP+g/6L/ov+o/6T/qP+t/6f/p/+k/6H/nv+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+e/57/nf+c/5z/nP+d/5z/nP+c/57/nP+e/53/nv+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/nf+c/5z/nf+c/5z/nP+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/w==' };
  const HH = (() => { const b = atob(LUOI.h), a = new Int16Array(b.length >> 1); for (let i = 0; i < a.length; i++) { const v = b.charCodeAt(2 * i) | (b.charCodeAt(2 * i + 1) << 8); a[i] = v > 32767 ? v - 65536 : v; } return a; })();
  if (HH.length !== LUOI.nx * LUOI.nz) { console.error('[núi tháp] lưới độ cao sai cỡ: ' + HH.length); return; }
  const luoiY = (lx, lz) => { // nội suy song tuyến tính, mét; ngoài lưới: −1 (dưới mặt vườn)
    const fx = lx - LUOI.x0, fz = lz - LUOI.z0;
    if (!(fx >= 0 && fz >= 0 && fx <= LUOI.nx - 1 && fz <= LUOI.nz - 1)) return -1;
    const i = Math.min(LUOI.nx - 2, fx | 0), j = Math.min(LUOI.nz - 2, fz | 0), u = fx - i, v = fz - j, k = j * LUOI.nx + i;
    return ((HH[k] * (1 - u) + HH[k + 1] * u) * (1 - v) + (HH[k + LUOI.nx] * (1 - u) + HH[k + LUOI.nx + 1] * u) * v) / 100;
  };

  // ---------- số đo bậc đá, sân đỉnh (hệ núi) ----------
  const BX0 = NU.chan - CX, TX0 = SAN.x0 - CX, TX1 = SAN.x1 - CX, TZ0 = SAN.z0 - CZ, TZ1 = SAN.z1 - CZ;   // bậc đầu tiên −49,5; sân 13…33 × −10…10
  const Y0 = NU.y0 || 0, GX = N1 && N1.san ? N1.san.x1 - CX : BX0 - 1.0;                                // cao độ chân bậc (= sân Quan Âm Các); cổng ở lan can mép đông của sân Quan Âm Các (−50,5)
  const HW = NU.rong / 2, RUN = NU.dot, SO = Math.max(1, NU.so || Math.round((TH - Y0) / 3)), CAO = (TH - Y0) / SO, CAP = NU.cap || 6, rh = CAO / CAP, td = RUN / CAP;   // chín đợt, mỗi đợt 6 cấp 16,7 × 50 cm: 54 cấp
  const NGHI = SO > 1 ? (TX0 - BX0 - SO * RUN) / (SO - 1) : 0;                                              // tám chiếu nghỉ 4,44 m: bậc chia đều suốt sống núi
  const DOT = Array.from({ length: SO }, (_, k) => ({ x0: BX0 + k * (RUN + NGHI), x1: BX0 + k * (RUN + NGHI) + RUN, y0: Y0 + k * CAO, y1: Y0 + (k + 1) * CAO }));
  const doc = (lx) => { // đường dốc của bậc đá
    if (lx <= BX0) return Y0;
    for (const d of DOT) { if (lx < d.x0) return d.y0; if (lx <= d.x1) return d.y0 + ((lx - d.x0) / RUN) * CAO; }
    return TH;
  };
  const trenBac = (lx, lz) => Math.abs(lz) <= HW + 0.4 && lx >= GX && lx <= TX0;                          // từ cổng đá (mép sân Quan Âm Các) tới mép sân tháp
  const trenSan = (lx, lz) => lx >= TX0 && lx <= TX1 && lz >= TZ0 && lz <= TZ1;
  const nuiY = (lx, lz) => (trenBac(lx, lz) ? doc(lx) : trenSan(lx, lz) ? TH : luoiY(lx, lz));
  const X0 = CX + LUOI.x0, X1 = CX + LUOI.x0 + LUOI.nx - 1, Z0 = CZ + LUOI.z0, Z1 = CZ + LUOI.z0 + LUOI.nz - 1;
  const ngoai = (x, z) => x < X0 || x > X1 || z < Z0 || z > Z1;

  const CREDIT = {
    text: 'Núi tháp ở cuối vườn Quan Âm dựng từ mô hình 3D "Mountain terrain - Haytor Dartmoor National Park" của Chris Bibb trên Sketchfab, giấy phép CC BY 4.0, đã chỉnh sửa cho vừa trò chơi (cắt lấy một mỏm đá, thu nhỏ, san phẳng sân đỉnh, khoét lối bậc đá, giảm số mặt, vẽ lại ảnh bề mặt).',
    href: 'https://sketchfab.com/3d-models/mountain-terrain-haytor-dartmoor-national-park-6d15587128a5451d9e29d6b50061045e',
    licence: 'https://creativecommons.org/licenses/by/4.0/', // CC BY 4.0: nêu tên tác giả, nguồn, giấy phép (kèm đường dẫn) và việc đã chỉnh sửa
  };
  const V = (W.nuiThap = { site: NU, state: 'idle', url: null, error: null, tris: 0, tries: 0, next: 3.2, credit: null, mesh: null, tam: null, show: null, soCap: SO * CAP,
    y: (x, z) => (ngoai(x, z) ? 0 : Math.max(0, nuiY(x - CX, z - CZ))), cfg: { url: 'assets/mo-hinh/nui-thap.glb', urlNhe: 'assets/mo-hinh/nui-thap-nhe.glb' } });

  // ---------- độ cao đi bộ, mặt đất cho máy quay, tiếng bước chân ----------
  safe('độ cao', () => {
    const base = G.heightAt;
    G.heightAt = (x, z) => (ngoai(x, z) ? base(x, z) : Math.max(base(x, z), nuiY(x - CX, z - CZ)));
    if (G.cam) { const d0 = typeof G.cam.dia === 'function' ? G.cam.dia : null; G.cam.dia = (x, z) => { const a = d0 ? d0(x, z) : -1e9; return ngoai(x, z) ? a : Math.max(a, nuiY(x - CX, z - CZ)); }; }
    const QV = W.quanAmVien;   // tiếng bước chân: bậc đá, sân đỉnh là đá
    if (QV && QV.surfaceAt) { const sf = QV.surfaceAt; QV.surfaceAt = (x, z) => (trenBac(x - CX, z - CZ) || trenSan(x - CX, z - CZ) ? 'stone' : sf(x, z)); }
  });

  // mọi lưới của núi nằm trong một nhóm đặt ở tâm núi: toạ độ dựng là hệ núi
  const hold = new THREE.Group(); hold.name = 'nui-thap'; hold.position.set(CX, 0, CZ); hold.matrixAutoUpdate = false; hold.updateMatrix(); scene.add(hold);
  const them = (m, ten) => { m.name = ten; m.matrixAutoUpdate = false; m.updateMatrix(); hold.add(m); return m; };
  const lin = (hex) => { const c = new THREE.Color(hex); return [c.r, c.g, c.b]; };
  const H = (i, j) => HH[U.clamp(j, 0, LUOI.nz - 1) * LUOI.nx + U.clamp(i, 0, LUOI.nx - 1)] / 100;
  const doDoc = (lx, lz) => Math.hypot(luoiY(lx + 1, lz) - luoiY(lx - 1, lz), luoiY(lx, lz + 1) - luoiY(lx, lz - 1)) / 2;

  // ---------- núi tạm từ lưới độ cao ----------
  safe('núi tạm', () => {
    const nx = LUOI.nx, nz = LUOI.nz, pos = new Float32Array(nx * nz * 3), mau = new Float32Array(nx * nz * 3), idx = [];
    const co = lin(0x5d7836), da = lin(0x8d887b), dat = lin(0x6f6a45);
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
      const k = (j * nx + i) * 3, d = Math.hypot(H(i + 1, j) - H(i - 1, j), H(i, j + 1) - H(i, j - 1)) / 2, t = sm(0.7, 1.4, d), v = 0.92 + 0.16 * (0.5 + 0.5 * Math.sin(i * 1.9 + j * 2.7));
      pos[k] = LUOI.x0 + i; pos[k + 1] = H(i, j); pos[k + 2] = LUOI.z0 + j;
      for (let q = 0; q < 3; q++) { let c = co[q] + (dat[q] - co[q]) * sm(0.3, 0.7, d); c += (da[q] - c) * t; mau[k + q] = c * v; }
    }
    for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; idx.push(a, c, b, b, c, d); }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3)); geo.setAttribute('color', new THREE.BufferAttribute(mau, 3)); geo.setIndex(idx); geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true })); m.castShadow = true; m.receiveShadow = true;
    V.tam = them(m, 'nuiThap:tam');
  });

  // ---------- ánh đèn đêm: một nguồn chung cho cổng đá, bậc đá, sân đỉnh ----------
  const DD = typeof denDem === 'function' ? denDem(G) : null;
  const matBac = G.mats.vc.clone(); matBac.name = 'nuiThap:bac'; if (G.beMat && G.beMat.ganVatLieu) G.beMat.ganVatLieu(matBac);
  const DEN = U.batch(), diemDen = [];
  const denDa = (lx, lz, y, can) => { // đèn đá dựng bằng mã (bản dự phòng) + sổ G.denDat
    box(DEN, lx, y + 0.12, lz, 0.56, 0.24, 0.56, C.stoneD); box(DEN, lx, y + 0.72, lz, 0.26, 0.96, 0.26, C.stone); box(DEN, lx, y + 1.27, lz, 0.5, 0.14, 0.5, C.stoneD);
    box(DEN, lx, y + 1.52, lz, 0.36, 0.36, 0.36, 0xe9d7a4); box(DEN, lx, y + 1.76, lz, 0.6, 0.12, 0.6, C.stoneD); box(DEN, lx, y + 1.88, lz, 0.3, 0.12, 0.3, C.stone);
    if (can) col.circle(CX + lx, CZ + lz, 0.36, 'stonelamp');
    (G.denDat || (G.denDat = [])).push({ x: CX + lx, y, z: CZ + lz, h: 2.0 });
    glow(CX + lx, y + 1.52, CZ + lz, 1.2, [1, 0.78, 0.42], true);
    diemDen.push([CX + lx, y + 1.52, CZ + lz]);
  };

  // ---------- cổng đá ở lan can mép đông của sân Quan Âm Các, chín đợt bậc, chiếu nghỉ, tường bậc ----------
  safe('bậc đá', () => {
    const S = U.batch(), goc = Math.atan2(CAO, RUN), dai = Math.hypot(RUN, CAO) + 0.25, cuoi = SO - 1;
    DOT.forEach((d, k) => {
      // năm mặt bậc (mặt thứ sáu là chiếu nghỉ / mép sân); cả dãy lùi nửa mặt bậc so với đường dốc để chân người lúc chìm lúc nổi không quá 9 cm
      for (let i = 0; i < CAP - 1; i++) { const x0 = d.x0 + (i + 0.5) * td, top = d.y0 + (i + 1) * rh; boxMM(S, x0, top - 0.8, -HW, x0 + td + 0.02, top, HW, i % 2 ? C.stone : C.stoneL); }
      const xa = d.x0 + (CAP - 0.5) * td, xb = k < cuoi ? d.x1 + NGHI + 0.5 * td + 0.02 : TX0 + 0.4;
      boxMM(S, xa, d.y1 - 0.9, -HW, xb, d.y1, HW, C.stoneL);                                                             // chiếu nghỉ (đợt cuối: nối vào mép sân)
      for (const s of [-1, 1]) {
        const z = s * (HW + 0.17);
        box(S, (d.x0 + d.x1) / 2 + 0.15, (d.y0 + d.y1) / 2 + 0.06, z, dai, 1.1, 0.34, C.stoneD, { r: [0, 0, goc] });     // tường bậc nghiêng theo đợt
        box(S, (d.x0 + d.x1) / 2 + 0.15, (d.y0 + d.y1) / 2 + 0.66, z, dai, 0.1, 0.42, C.stone, { r: [0, 0, goc] });      // mũ tường
        if (k < cuoi) { boxMM(S, d.x1 + 0.1, d.y1 - 0.6, z - 0.17, d.x1 + NGHI + 0.25, d.y1 + 0.62, z + 0.17, C.stoneD); boxMM(S, d.x1 + 0.05, d.y1 + 0.62, z - 0.21, d.x1 + NGHI + 0.3, d.y1 + 0.72, z + 0.21, C.stone); }
        const tru = (x, y) => { box(S, x, y + 0.5, z, 0.46, 1.6, 0.46, C.stoneD); box(S, x, y + 1.36, z, 0.58, 0.12, 0.58, C.stone); box(S, x, y + 1.5, z, 0.3, 0.16, 0.3, C.stoneL); };
        if (k === 0) tru(BX0 + 0.05, Y0);                                                                                 // trụ đầu tường ở chân bậc
        tru(d.x1 + 0.2, d.y1);                                                                                            // trụ ở đầu mỗi đợt
      }
    });
    boxMM(S, GX - 0.05, Y0 - 0.6, -HW, BX0 + 0.5 * td + 0.02, Y0 + 0.03, HW, C.stoneL);                                  // thềm từ cổng tới bậc đầu tiên, ngang mặt sân Quan Âm Các
    for (const s of [-1, 1]) { const z = s * (HW + 0.17); boxMM(S, GX + 0.2, Y0 - 0.6, z - 0.17, BX0 + 0.1, Y0 + 0.62, z + 0.17, C.stoneD); boxMM(S, GX + 0.15, Y0 + 0.62, z - 0.21, BX0 + 0.15, Y0 + 0.72, z + 0.21, C.stone); }
    // cổng đá: hai trụ vuông ôm hai đầu lan can của sân Quan Âm Các, xà đá; biển "BẢO THÁP PHỔ ĐÀ" quay về sân Quan Âm Các, mặt sau quay về lối bậc;
    // trên đầu trụ hai đèn đá nhỏ (chỉ ánh đèn, không vào sổ G.denDat vì đèn mô hình là đèn đứng trên đất)
    const tz = HW + 0.5;
    for (const s of [-1, 1]) {
      boxMM(S, GX - 0.34, Y0 - 0.3, s * tz - 0.34, GX + 0.34, Y0 + 0.36, s * tz + 0.34, C.stone);                         // chân trụ
      boxMM(S, GX - 0.27, Y0 + 0.36, s * tz - 0.27, GX + 0.27, Y0 + 3.3, s * tz + 0.27, C.stoneD);                        // thân trụ
      col.box(CX + GX - 0.36, CZ + s * tz - 0.36, CX + GX + 0.36, CZ + s * tz + 0.36, 'gate');
    }
    boxMM(S, GX - 0.3, Y0 + 3.3, -tz - 0.6, GX + 0.3, Y0 + 4.0, tz + 0.6, C.stone);                                       // xà đá
    boxMM(S, GX - 0.42, Y0 + 4.0, -tz - 0.8, GX + 0.42, Y0 + 4.14, tz + 0.8, C.stoneD);                                   // mũ xà
    boxMM(S, GX - 0.2, Y0 + 4.14, -tz - 0.35, GX + 0.2, Y0 + 4.3, tz + 0.35, C.stoneL);
    for (const s of [-1, 1]) {
      boxMM(S, GX - 0.2, Y0 + 4.14, s * tz - 0.2, GX + 0.2, Y0 + 4.32, s * tz + 0.2, C.stoneD);                           // đèn nhỏ trên đầu trụ
      box(DEN, GX, Y0 + 4.5, s * tz, 0.3, 0.32, 0.3, 0xe9d7a4); box(DEN, GX, Y0 + 4.72, s * tz, 0.46, 0.1, 0.46, C.stoneD);
      glow(CX + GX, Y0 + 4.5, CZ + s * tz, 1.0, [1, 0.78, 0.42], true); diemDen.push([CX + GX, Y0 + 4.5, CZ + s * tz]);
    }
    if (GB.addSign) {
      GB.addSign(['BẢO THÁP PHỔ ĐÀ'], 3.5, 0.56, CX + GX - 0.31, Y0 + 3.65, CZ, -PI / 2, { ppu: 240 });
      GB.addSign(['NAM MÔ QUÁN THẾ ÂM BỒ TÁT'], 3.5, 0.56, CX + GX + 0.31, Y0 + 3.65, CZ, PI / 2, { ppu: 240 });
    }
    const m = S.mesh(matBac, { cast: true, receive: true }); them(m, 'nuiThap:bac');
    for (const s of [-1, 1]) col.box(CX + GX + 0.1, CZ + (s < 0 ? -2.6 : HW), CX + TX0 + 0.1, CZ + (s < 0 ? -HW : 2.6), 'rail');   // hai dải tường bậc (trùm tới hàng vật cản sườn núi)
    for (const d of DOT.slice(0, cuoi)) for (const s of [-1, 1]) { // hai đèn đá ở mỗi chiếu nghỉ, ngoài tường bậc, đứng trên mặt đất (lớp cao nhất của hai núi)
      const lx = d.x1 + NGHI / 2 + 0.15, lz = s * 2.95;
      denDa(lx, lz, G.heightAt(CX + lx, CZ + lz) - 0.08, false);
    }
  });

  // ---------- sân đỉnh: mặt lát, bờ đá, lan can (hở ở đầu bậc) ----------
  let matSan = null;
  safe('sân đỉnh', () => {
    const Y = TH + 0.03, S = U.batch();
    const tex = U.canvasTex(256, 256, (g, w, h) => { // cùng hoạ tiết đá lát của sân đỉnh núi Quan Âm
      g.fillStyle = '#7f7566'; g.fillRect(0, 0, w, h);
      const rnd = U.rng(47);
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        const v = 0.9 + rnd() * 0.16, s = w / 2;
        g.fillStyle = `rgb(${(190 * v) | 0},${(182 * v) | 0},${(168 * v) | 0})`; g.fillRect(i * s + 3, j * s + 3, s - 6, s - 6);
        for (let k = 0; k < 90; k++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '70,55,40' : '255,245,225'},${rnd() * 0.09})`; g.fillRect(i * s + rnd() * s, j * s + rnd() * s, 3, 3); }
      }
    });
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = Math.min(8, G.renderer.capabilities.getMaxAnisotropy());
    const P = [], N = [], UV = [], I = [];
    const tam = (x0, z0, x1, z1, y) => { const b = P.length / 3; P.push(x0, y, z0, x0, y, z1, x1, y, z1, x1, y, z0); N.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0); UV.push(x0 / 2.4, -z0 / 2.4, x0 / 2.4, -z1 / 2.4, x1 / 2.4, -z1 / 2.4, x1 / 2.4, -z0 / 2.4); I.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    tam(TX0, TZ0, TX1, TZ1, Y);            // sân đỉnh
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); geo.setIndex(I);
    matSan = new THREE.MeshLambertMaterial({ map: tex }); matSan.name = 'nuiThap:san';
    const m = new THREE.Mesh(geo, matSan); m.receiveShadow = true; m.castShadow = false; them(m, 'nuiThap:san');
    if (G.beMat && G.beMat.san) G.beMat.san(matSan);
    // bờ đá quanh sân (che mép lưới núi) và lan can: trụ mỗi ~3 m, tay vịn, tấm chắn
    const canh = (x0, z0, x1, z1) => { // một đoạn thẳng trục
      const doc2 = Math.abs(x1 - x0) < 0.01, L = doc2 ? Math.abs(z1 - z0) : Math.abs(x1 - x0), n = Math.max(1, Math.round(L / 3)), cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      const sz = (a, b) => (doc2 ? [b, a] : [a, b]);
      const k = sz(L + 0.5, 0.5), p = sz(L, 0.12), r = sz(L + 0.1, 0.2);
      box(S, cx, TH - 0.85, cz, k[0], 2.0, k[1], C.stoneD); box(S, cx, TH + 0.5, cz, p[0], 0.56, p[1], C.stone); box(S, cx, TH + 0.95, cz, r[0], 0.12, r[1], C.stoneL);
      for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; box(S, x, TH + 0.6, z, 0.3, 1.0, 0.3, C.stoneD); box(S, x, TH + 1.14, z, 0.38, 0.1, 0.38, C.stone); }
      col.box(CX + Math.min(x0, x1) - 0.25, CZ + Math.min(z0, z1) - 0.25, CX + Math.max(x0, x1) + 0.25, CZ + Math.max(z0, z1) + 0.25, 'rail');
    };
    canh(TX0, TZ0, TX0, -HW - 0.34); canh(TX0, HW + 0.34, TX0, TZ1);          // mép tây: hở 4,3 m ở đầu bậc
    canh(TX0, TZ0, TX1, TZ0); canh(TX0, TZ1, TX1, TZ1); canh(TX1, TZ0, TX1, TZ1);
    them(S.mesh(matBac, { cast: true, receive: true }), 'nuiThap:lan-can');
    denDa(TX0 + 0.9, -3.3, TH, true); denDa(TX0 + 0.9, 3.3, TH, true);
    for (const x of [TX0 + 0.9, TX1 - 0.9]) for (const z of [TZ0 + 0.9, TZ1 - 0.9]) denDa(x, z, TH, true);
  });

  // ---------- cây trên sườn núi (sổ G.cayDat; cây dựng bằng mã là bản dự phòng): chỉ ở chỗ đất thoải, vách đá để trơ ----------
  safe('cây sườn núi', () => {
    const TR = U.batch(), ICO1 = new THREE.IcosahedronGeometry(1, 1), mauLa = [0x4f7f36, 0x5b8c3d, 0x467231];
    const CHO = [[-5, -24], [3, -22.5], [10, -27.5], [14, -21.5], [21, -26.5], [27, -22.5], [-7, -17], [0, -17.5], [8, -17], [18, -16.5], [29, -17],   // sườn bắc của mỏm đá
      [-19, -9], [-13, -12.5], [-18, 9.5],                                                                                                         // chân mỏm đá
      [11, 15.5], [20, 15.8], [-4, 21.5], [3, 21], [11, 21.5], [18, 21], [25, 21.5], [5, 26.5], [14, 26.8], [23, 26.5],                             // sườn nam của mỏm đá
      [-40, -10], [-34, 11], [-30, -12], [-24, 12.5], [-38, 13], [-27, -14.5]];                                                                    // hai sườn của sống núi (2026-12-04)
    CHO.forEach(([lx, lz], k) => {
      const y0 = luoiY(lx, lz); if (!(y0 > 0.3) || trenSan(lx, lz) || (Math.abs(lz) < HW + 2.2 && lx < TX0) || doDoc(lx, lz) > 1.3) return;
      const s = 0.8 + 0.25 * ((k * 7) % 5) / 4, y = y0 - 0.25;
      const than = new THREE.CylinderGeometry(0.16 * s, 0.24 * s, 2.6 * s, 6);
      TR.add(than, 0x6b4a2e, { p: [lx, y + 1.3 * s, lz] }); than.dispose();
      TR.add(ICO1, mauLa[k % 3], { p: [lx, y + 3.5 * s, lz], s: [1.9 * s, 1.5 * s, 1.9 * s] }); TR.add(ICO1, mauLa[(k + 1) % 3], { p: [lx + 0.9 * s, y + 3.0 * s, lz + 0.4 * s], s: [1.3 * s, 1.0 * s, 1.3 * s] });
      (G.cayDat || (G.cayDat = [])).push({ k: 'tkc', x: CX + lx, y: y - 0.05, z: CZ + lz, s, seed: 1490 + k });
    });
    if (TR.list.length) { const m = them(TR.mesh(G.mats.vc, { cast: true, receive: true }), 'nuiThap:cay'); (G.cayCu || (G.cayCu = [])).push(m); }
    ICO1.dispose();
  });

  // ---------- gom đèn đá, gắn ánh đèn đêm ----------
  safe('đèn', () => {
    if (DEN.list.length) { const m = them(DEN.mesh(G.mats.vc, { cast: true, receive: true }), 'nuiThap:den-da'); (G.denCu || (G.denCu = [])).push(m); }
    if (DD && diemDen.length) {
      V.nguon = DD.nguon('nuiThap', diemDen.map(([x, y, z]) => [x, y, z, x, y, z]), { sang: 0.8, tat: 0.8, tran: 1.0, nen: 0, cat: 6 });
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
    const N = (lx, lz, id) => G.nav.add(CX + lx, CZ + lz, 'nt' + id);
    N(BX0 - 0.4, 0, 'Cong'); DOT.slice(0, SO - 1).forEach((d, k) => N(d.x1 + NGHI / 2, 0, 'Nghi' + (k + 1)));   // ngay sau cổng đá (nút 'nuiSanDong' của núi Quan Âm ở trong sân), tám chiếu nghỉ
    N(TX0 + 1.3, 0, 'Dau'); N(TX0 + 2.6, 0, 'San'); N(TX0 + 2.2, -8.2, 'SanBac'); N(TX0 + 2.2, 8.2, 'SanNam'); N(TX1 - 1.5, -8.2, 'SauBac'); N(TX1 - 1.5, 8.2, 'SauNam');
    G.nav.built = false;
    const xg = (DOT[3].x1 + DOT[4].x0) / 2;                                    // chiếu nghỉ giữa đường
    if (W.places) W.places.push({ label: 'Lối bậc sống núi', desc: 'Từ cổng đá sau Quan Âm Các, chín đợt bậc đá đi thẳng lên Bảo tháp Phổ Đà', icon: 'lotus', x: CX + xg, z: CZ });
    if (!G.poi || !G.ui || !G.ui.panel) return;
    G.poi.add({ id: 'qav-bac-thap', label: 'Bậc đá lên tháp', icon: 'lotus', x: CX + DOT[0].x1 + NGHI / 2, z: CZ + 0.9, r: 2.0, desc: 'Chín đợt bậc đá lên Bảo tháp Phổ Đà',
      onAction: () => {
        const body = U.el('div');
        for (const t of ['Từ cổng đá sau Quan Âm Các, lối bậc đi thẳng lên dọc sống núi tới Bảo tháp Phổ Đà: chín đợt, mỗi đợt sáu bậc thấp, giữa các đợt là chiếu nghỉ có đèn đá hai bên.',
          'Bậc thấp và rộng để đi chậm như đi lễ. Có thể vừa bước vừa niệm thầm "Nam Mô Đại Bi Quán Thế Âm Bồ Tát"; mỏi chân thì dừng ở chiếu nghỉ, quay lại nhìn mái Quan Âm Các và hồ Cam Lồ phía dưới.',
          'Gần tới sân tháp, lối đi giữa hai vai đá; lên hết là sân tháp.']) body.append(U.el('p', 'small', t));
        G.ui.panel({ title: 'Bậc đá lên Bảo tháp Phổ Đà', body, actions: [{ label: 'Đóng', primary: true, onClick: (close) => close() }] });
      } });
  });

  // =====================================================================
  //  MÔ HÌNH NÚI: tải sau khi game chạy; lỗi thì giữ núi tạm
  // =====================================================================
  let Loader = null, Decoder = null, now = 0;
  const lowSaved = () => { const a = Date.now() - ((G.save && G.save.data && +G.save.data.lowQ) || 0); return a >= 0 && a < 7 * 864e5; };
  const nhe = () => !!G.isTouch || lowSaved() || !!(G.quality && G.quality.low) || !!(navigator.connection && navigator.connection.saveData);
  const taiRieng = async (url) => { // dự phòng khi chưa có bộ tải chung W.ext.taiGLB
    if (!Loader || !Decoder) {
      const [L, M] = await Promise.all([import('three/addons/loaders/GLTFLoader.js'), import('three/addons/libs/meshopt_decoder.module.js')]);
      Loader = L.GLTFLoader; Decoder = M.MeshoptDecoder || M.default;
      if (!Loader || !Decoder || Decoder.supported === false) { const e = new Error('không dùng được GLTFLoader / MeshoptDecoder'); e.khongThuLai = true; throw e; }
    }
    const loader = new Loader(); loader.setMeshoptDecoder(Decoder);
    return loader.loadAsync(url);
  };
  function place(gltf) {
    const src = gltf && (gltf.scene || (gltf.scenes && gltf.scenes[0]));
    if (!src) throw new Error('mô hình không có cảnh');
    const root = src.clone(true);
    root.updateMatrixWorld(true);
    const size = new THREE.Box3().setFromObject(root).getSize(new THREE.Vector3());
    if (!(size.x > 80 && size.x < 112 && size.z > 60 && size.z < 95 && size.y > 15 && size.y < 32)) throw new Error('mô hình núi tháp sai cỡ: ' + [size.x, size.y, size.z].map((v) => v.toFixed(1)).join(' × '));
    const aniso = Math.min(8, G.renderer.capabilities.getMaxAnisotropy()), swap = new Map(); let tris = 0, maps = 0;
    const lam = (m) => {
      if (!m) return m;
      if (!swap.has(m)) {
        if (m.map) { m.map.anisotropy = aniso; m.map.needsUpdate = true; maps++; try { G.renderer.initTexture(m.map); } catch (e) { /* lần vẽ đầu tự đẩy ảnh lên */ } }
        const nm = new THREE.MeshLambertMaterial({ map: m.map || null, color: m.color ? m.color.clone() : 0xffffff }); nm.name = 'nuiThap:mo-hinh';
        if (DD && V.nguon) DD.gan(nm, V.nguon);   // quầng đèn đá hai bên bậc hắt lên vách đá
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
    if (tris < 2000) throw new Error('mô hình núi tháp quá ít mặt: ' + tris);
    if (!maps) throw new Error('mô hình núi tháp không có ảnh bề mặt');
    const g = new THREE.Group(); g.name = 'nuiThap:mo-hinh'; g.add(root); hold.add(g); g.updateMatrixWorld(true);
    V.mesh = g; V.tris = Math.round(tris);
    V.show = (on) => { on = !!on; g.visible = on; if (V.tam) V.tam.visible = !on; V.credit = on ? CREDIT : null; try { G.renderer.shadowMap.needsUpdate = true; } catch (e) { /* bỏ qua */ } };
    V.show(true);
  }
  async function load() {
    V.state = 'loading'; V.tries++;
    try {
      V.url = V.tries > 1 || nhe() ? V.cfg.urlNhe : V.cfg.url;
      let gltf;
      try { gltf = await (W.ext && typeof W.ext.taiGLB === 'function' ? W.ext.taiGLB(V.url) : taiRieng(V.url)); } catch (e) { if (e && e.khongThuLai) V.tries = 99; throw e; }
      try { place(gltf); } catch (e) { V.tries = 99; throw e; }
      V.state = 'ready'; V.error = null;
    } catch (e) {
      V.error = (e && e.message) || String(e);
      if (V.tries < 2) { V.state = 'idle'; V.next = now + 45; }
      else { V.state = 'failed'; console.warn('[núi tháp] không tải được mô hình núi — giữ núi tạm: ' + V.error); }
    }
  }
  if (G.onUpdate) G.onUpdate((dt, t) => {
    now = t || 0;
    if (V.state !== 'idle' || now < V.next) return;
    load();
  }, 57);

  // ghi công tác giả (CC BY 4.0) ở cuối bảng Cài đặt: chỉ khi núi Quan Âm không hiện mô hình (đoạn ghi công của núi Quan Âm đã nói chung cho hai núi)
  if (G.events && G.events.on) G.events.on('ui:settings', (hop) => {
    if (!hop || !hop.appendChild || !V.credit || (W.nuiQuanAm && W.nuiQuanAm.credit)) return;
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
