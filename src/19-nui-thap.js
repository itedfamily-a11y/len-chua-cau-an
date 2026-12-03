// =====================================================================
//  NÚI THÁP — NGỌN NÚI THỨ HAI Ở CUỐI VƯỜN QUAN ÂM, BẢO THÁP PHỔ ĐÀ TRÊN SÂN ĐỈNH (2026-12-03, đêm)
//  Chủ chùa bảo: "Tháp phổ đà quá gần quan âm các, mở rộng về phía sau để lùi xa quan âm các hơn, thiết kế bậc thang đi lên được ko, như thể nó ở 1 ngọn núi khác".
//  Vườn dài thêm 80 m về phía đông; sau núi Quan Âm là một thung lũng nhỏ rồi tới ngọn núi này, cao gấp đôi núi Quan Âm. Núi cắt từ CÙNG mô hình địa hình
//  "Mountain terrain - Haytor Dartmoor National Park" của Chris Bibb (Sketchfab, CC BY 4.0) nhưng lấy mỏm đá PHÍA ĐÔNG của vùng đồi (núi Quan Âm lấy mỏm phía tây):
//  thu còn 80 × 74 m, san một sân phẳng 20 × 20 m ở cao độ 18 m, khoét một khe thẳng ở sườn tây cho bậc đá — khe đi giữa hai vai đá cao hơn sân gần 4 m
//  (tests-local/nui-tools/nui-lam.mjs + nui-thap.json):
//      assets/mo-hinh/nui-thap.glb      (521 KB, 30 000 mặt, ảnh 2048 px)   máy tính
//      assets/mo-hinh/nui-thap-nhe.glb  (152 KB, 9 000 mặt, ảnh 1024 px)    máy cảm ứng / đồ hoạ thấp
//  Hệ toạ độ của file: mét, +X đông, +Z nam, gốc = tâm núi trên mặt vườn → đặt ở QA_SITE.nui2 (220; −79), không xoay. "Hệ núi" bên dưới: lx = x − 220, lz = z + 79.
//  ĐƯỜNG ĐI: sân đỉnh núi Quan Âm → cổng đông của sân → ba đợt bậc xuống qua khe đá (19-nui-quan-am.js) → lối lát ngang THUNG LŨNG (x 180…188, file này lát)
//  → SÁU ĐỢT BẬC ĐÁ, 108 cấp 16,7 × 25,6 cm (mỗi đợt 18 cấp, dài 4,6 m, lên 3 m), năm chiếu nghỉ 1,8 m, rộng 3,6 m, từ x 188,4 tới mép sân x 225 → SÂN ĐỈNH.
//  Thung lũng còn thông ra dải cỏ sát tường nam của vườn (không phải leo núi Quan Âm mới tới được chân núi tháp): các nút dẫn đường 'thung…'.
//  ĐỘ CAO ĐI BỘ: lưới độ cao 1 m (83 × 77 nút, cm, nhúng ở LUOI.h) → G.heightAt thêm một lớp max(lớp dưới, núi); bậc đá là đường dốc thẳng, sân đỉnh phẳng ở 18 m.
//  G.cam.dia nối thêm (max với lớp của núi Quan Âm). Sườn núi cao hơn 0,3 m là vật cản; sân đỉnh có lan can đá bốn phía, hở ở đầu bậc.
//  Dựng bằng mã: bậc đá, tường bậc, chiếu nghỉ, mặt lát và lan can sân đỉnh, lối lát thung lũng, bia đá tên tháp ở chân bậc, 18 đèn đá (G.denDat / G.denCu),
//  24 cây trên sườn (G.cayDat / G.cayCu; hoa cỏ trên sườn do 19-hoa-vuon.js trồng), ánh đèn đêm (nguồn 'nuiThap' của 19-den-dem.js), nút dẫn đường, tên nơi chốn, điểm dừng 'qav-bac-thap'.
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
  const LUOI = { x0: -41, z0: -38, nx: 83, nz: 77, h: 'nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/5z/nv+f/5//pP+l/6T/ov+g/6P/pP+k/6b/o/+i/6D/nf+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nv+h/6P/qv+w/7L/v//D/8P/zP/G/8X/xv/L/8n/yf/G/8b/v/+4/67/p/+j/57/nf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/nP+r/7H/uv/B/8j/0v/c/+n/7f/1/wUABgAHAAwADwAOAAkACgAIAP7/7//i/8//w/+0/6z/o/+f/53/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/n/+n/7T/xv/P/9v/5//5//7/BwAWACEAKQA2ADYAQQBNAFMAagBdAFwAWgBaAE4AOgAhAAsA9P/d/8n/t/+r/6H/nf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/n/+r/73/wf/X/97/7P8DABEAIgApAD0ARwBcAGQAcAB5AIcAlQCeAKgApgCqAKEAqgCdAJAAhABvAFoAQAAfAAAA4P/B/6z/ov+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+g/6T/w//R/97/8/8DABYALwBGAFcAaQB1AIcAmgCpALEAwgDNAOMA6gDvAPoA+gD0APUA7wDWAM0AuACyAKUAhwBnADsADwDn/8X/rf+f/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/s//B/9T/5v/9/xAAJwBLAF0AfQCUAK0AuADHANwA7QAFAQ8BIwEuAT8BQwFQAVYBTQFTAUcBPAEoARQBAQHrAOMAzwClAHEAQgAQAOL/vv+l/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+l/7f/yf/n/xAAJAA6AFIAcgCMAK8A0QD1AA0BIgEuAUIBVAFqAXQBhQGTAaIBrQG0AbABsQGeAYoBdwFZAUgBNgElARwBFAHzAMEAfwA5AP7/zv+u/57/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6H/tf/O/+X/BwAiADUAWwB/AKoAzwD2ACEBQQFYAXEBigGgAa8BwQHXAeMB8wH7AQQCEAIFAvYB6gHXAbwBuwGbAZMBkwGBAXsBVgE7AfkAtABpABkA3P+0/5//nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+v/8//3P/+/y0APABlAK8A2QDqAA8BOAF6AaIBvwHZAe4B/AEQAiMCMQJGAlMCYAJbAlwCYAJWAkMCHQI2AhIC+QHnAQEC9wHsAc4BlgF8AUkB8wCWADsA7P+5/6D/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/53/tf/M/+7/FwAvAGQAjgDCAPYAKAF0AcwB7AH/ARcCPwJGAlcCbQJ+ApQCoAK2ArICuQKpAqYCmAKRAqoCmAKKAlcCRgJWAlECNAIUAhoC+AG8AZEBOgHOAF4A+v+//6H/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+h/5z/nP+c/5z/nP+c/5z/nP+h/7n/1P/+/ycAWgB/AKgAEgFlAZABqwHWAQkCOQJkAooCkgKwAskC4ALwAgQDGAMYAyADGwP7Av8CAQMaAxAD8gLjAtUCvgLQAq0CnAKRAlsCFwLwAcsBaAH5AIEADADB/6D/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/r/+r/5z/nP+c/5z/nP/G/8v/rv+//+T/EQBSAIAAgwAAAW4BvAHNAeQBCgJCAnYCogLIAuUCBgMeAzADRwNZA28DdgOJA24DPwNTA20DcANeA04DRAM4AyMDGAMdAwsD5wLLApYCWgI9AgMCiwEKAY8ABwC9/57/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6b/2//i/7b/NACJAM0ADgE8AQgBQwF4AcABAwIvAoQCsQLEAukCDAMtA08DawN7A5oDqwO7A9oD2QPOA9wD2APIA+IDywOrA5MDmgOkA3QDjQNgA1ADKgPrAsUCpgJdAhQCmQENAXgA9/+0/53/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6X/of+h/6X/qP+x/7r/sP85AMAAPgF5AZwBlgF7AXUBxgHnASYCcwKsAt8C/QIkA08DcwOPA64DwQPZA/ADBAQaBCAEGgQjBC0EHgRBBCoEPAQuBO8D3APfA8EDuAOkA3wDQAMKA9kCrwJsAhcCggHyAGgA6P+s/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/oP+s/6z/uP/D/7//zv/H/+P/mAD+AEoBhQGhAbYB4gEpAn8CogJoAq4C4wL+AjADZAOEA6YDxQPYA/oDEAQgBDUESgRjBJQEbwSRBIEEpgSxBLAEXARRBFYEIwQXBBYE5gO4A40DewNNAxsDtwKMAvwBcgHgAEwA1f+j/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/uP++/63/tP/B/8T/z//Y/9n/5//9/6QAGwFXAaMB5AFCAokCuQLNAuMCzwLGAhQDNQNpA5cDugPdA/cDEAQzBEkEWQRwBHsEmQSwBNQEyATjBPAE5wTkBAgFnwSeBHcEVwRKBCAECwTWA7cDgANnAykDwQJ8AuoBVgHLAEAAu/+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+f/7T/wP/B/8X/zv/b/97/6//u/woAMACuACABpQEPAkcCeQKnAsYC2QIAA+4CCANEA24DjwO7A+QDCQQvBEIEZwSEBKUExwTIBMUE5QQYBQYFMQVHBUAFPQUyBRYF0QSsBJ0EqQSIBFsEOQQIBMoDswN+Ax4DxQJgAtYBSwGlAOz/pf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nv+9/77/y//c/+v/8P/9/wIADgApAJMAKQF0AcQBWQJnApACrALLAvICEgPnAikDZgOCA6UD2gMcBEUEZQR6BJ4EwAQBBQwFHgU7BVkFZAV3BZAFuwWuBa4FoAWGBRcFSwUxBfwE0QS6BJwElgRBBGYEIgTPA2oD4QJWArAB9gA6ALb/nf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+i/6f/uv/M/9z/+v8HACIAGwAhACoATACQAPIASwEHAoQChgKLAqIC4AIUA0YDggOBA7oDvQPJAzIEPgRoBIQEzwQfBWsFrQWrBdEF9wUVBgoGAAYRBiQGIwYsBi0G8QWuBa4FkAWoBYgFXwVCBQwF7gQPBdkEdATsA2IDuwIAAkQBiADT/6b/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/pP+v/8T/2P/w/wkAHAAsADMAQgBXAG0AcgCsAGkBJQKAAo8CrQLBAt0CIgNTA4kDsAPQA/cDHQRJBIAE4AQyBYYF2QUnBjAGUwaABpgGlwaJBm4GeAaCBoUGjgaPBnYGKQYtBhgGEwYXBu4FzAWmBaoFtwV+BfcEbgTGAwoDTgKRAdUAGQC0/53/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6//v//Q/+z/AgAdADIAQQBbAGUAcgCIAI4A6gBoAQ8CbgKpArgC4AIOAysDeQOSA94DCgRyBHgEYgQEBYoF6gU8BnIGiAahBsgG3QbkBuUG1wbMBsUGyQbMBtEG0wa9Bn4GiAaFBpEGmQaQBk0GTAZmBlkGAgZ5BdAEEwRWA5kC2wEeAWEAz/+k/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+u/8f/5P8RACsAMgBPAF4AcwB9AI4AoACkAMAAeAEuAo4C6QITAygDfQPgA84D5wMWBEwEoQTxBAMFbAUFBlUGhgazBs0G3AbzBgEHBAcDB/oG7wbwBvMG8wbzBvkG6gbRBtQGzwbYBuQG4gbTBr8Gxwa5BoQG2QUcBV4EnwPgAiACYgGkAOr/sf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/w//U//z/LgBAAE8AZABwAHwAjACcAKoAoADyAKIBSwLCAh0DgQPiAyYEIAQjBGgEuAQGBVYFqwW/BZkFNAZ8BqwGzwbqBvMGBQcJBwoHCQcGBwIHAwcEBwMHBAcEBwEH+gb9Bv0GAQcFBwYH/Ab1BvUG9AbiBiUGZgWmBOYDJQNlAqUB5wAqAL3/n/+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+r/8H/4f///ykATABdAHEAggCNAJMAmACfAJ0ATwH8AawCVQPMAycEcgSBBJ0E3wQkBXIFwgUQBlUGcwYVBkQGmQbTBuoG/QYCBwkHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgH+AZjBqQF5AQiBGEDnwLfASABYgDU/6T/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6//1v/Q/+f/CgA5AFEAaAB7AIkAmgCaAJMAjQDyAKgBWgIHA7YDXwTOBAUFPAVZBZsF2wURBksGbgadBswGbwZfBrYG5AYCBxQHCwcKBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIB/YGhwbJBQsFTASMA80CDgJQAZMA8f+t/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+q/9r/zf/w/xUAPABZAG0AgwCTAJcAkQCHAIwARwH9AbICZQMSBMEEaQXBBecFFQY0BlYGkAbaBvMGMwdPB+AGYAbLBvgGEgcWBxQHDAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAf+BroG/QU/BYEEwgMEA0YCiAHLABAAtv+e/5z/nP+c/5z/nP+c/5z/nP+c/6H/pP+9/9j/9v8fAEQAqABvAIsAlwCUAJAAewDaAJYBUQIHA7wDbwQdBcsF/gUyBlcGbwahBucGMgdqB6AH2Ac4B3wG1gYBByAHIQcVBwwHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHAQflBjkGewW8BP0DPgN/AsABAgFFAMP/n/+c/5z/nP+c/5z/nP+c/5z/nP+d/6L/u//d//3/HgA/AFYAcwCNAJwAmwCEAGoAJgHiAZ4CWgMRBMYEegUcBiwGWwaHBrAG8wYvB2oHewe7B/oHhAfIBtkGFgcqByQHFwcMBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwIH8AZvBrEF8gQxBHADsALwATEBcwDP/6L/nP+c/5z/nP+c/5z/nP+c/5z/nP+i/8b/6P/8/yIAPgBbAHUAigCRAIIAaACuAGsBKALlAqIDXgQCBUcFgQWEBaAF3wUfBl8GnwaxBrsG+wY6B2kH7gbkBikHOgcyBxsHDAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcEB/cGnQbfBR8FXQSbA9kCFwJXAZgA2/+k/5z/nP+c/5z/nP+c/57/qf+v/6//uv/R/+v/BQArAFUAeQCdAKYApwCwAKcA7gCWAVMCDwOoAwMERQSJBMEExATfBB4FXwWfBeAF8AX3BTcGdwarBrQGtgbSBu0G+Qb2BvYGAwcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHAwf7BrcG+QU5BXgEtgPzAjECcAGxAPT/pv+c/5z/nP+c/5z/nP+j/8b/3f/d/+H/5v/r/xAASQCEAL4A9wD5AAIBMwFjAaQB+AFEAp4CBQNHA4gDygMABAEEGwRcBJ0E3gQfBS0FMAVxBbEF7gUQBgcGFgYzBmMGkgbEBvgGCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwEH9gbCBgUGRgWGBMUDBANDAoMBxAAHAKf/nP+c/5z/nP+c/5z/pP/Q/+z/7P/s/+z/7P8TAFQAlgDXABgBGAElAWYBpwHpASoCRAJEAngCuQL7AjwDcANwA4oDywMNBE4EjwScBJwE3QQeBWAFoQXIBcgF7wUwBnIGswb0BggHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcBB/QG0wYWBlcFlgTVAxQDUwKSAdMAFgCn/5z/nP+c/5z/nP+c/6T/0P/s/+z/7P/s/+z/EwBUAJYA1wAYARgBJQFmAacB6QEqAkQCRAJ4ArkC+wI8A3ADcAOKA8sDDQROBI8EnAScBN0EHgVgBaEFyAXIBe8FMAZyBrMG9AYIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHAwf6BtQGFgZYBZgE2AMYA1cCmAHaABwAqf+c/5z/nP+c/5z/nP+k/9D/7P/s/+z/7P/s/xMAVACWANcAGAEYASUBZgGnAekBKgJEAkQCeAK5AvsCPANwA3ADigPLAw0ETgSPBJwEnATdBB4FYAWhBcgFyAXvBTAGcgazBvQGCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwIH+AarBhEGWwWdBN4DHgNeAp8B4AAjAKj/nP+c/5z/nP+c/5z/pP/Q/+z/7P/s/+z/7P8TAFQAlgDXABgBGAElAWYBpwHpASoCRAJEAngCuQL7AjwDcANwA4oDywMNBE4EjwScBJwE3QQeBWAFoQXIBcgF7wUwBnIGswb0BggHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAf7BtQGjwYYBlsFnATdAx0DXQKeAd8AIgCn/5z/nP+c/5z/nP+c/6T/0P/s/+z/7P/s/+z/EwBUAJYA1wAYARgBJQFmAacB6QEqAkQCRAJ4ArkC+wI8A3ADcAOKA8sDDQROBI8EnAScBN0EHgVgBaEFyAXIBe8FMAZyBrMG9AYIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgH+gbPBpUGDwZRBZIE0wMTA1MClAHVABgApv+c/5z/nP+c/5z/nP+j/8b/3f/d/9//5P/n/wgAQAB7ALYA7wD2AAgBWgGoAeEBFgIoAiMCzQJGA4gDygMBBAUEIgRgBKAE4AQhBS4FKgVcBXYFqQXeBSoGUQZdBm4GlgbFBvgGCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIB/kG2QaYBggGSQWKBMkDCANIAogByQAMAKP/nP+c/5z/nP+c/5z/nv+p/6//r/+4/8X/zv/k//z/IABdAJYAegCcAC0BhQGpAd8BtAFFAgEDvQNEBIcEwQTKBOwEJQVjBaMF4wXwBecF/wX/BQ4GVwbmBg0HGQcUBwYH/gYDBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAf7BtUGkgbzBTQFdQS1A/QCNAJ0AbUA+P+i/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+z/7n/2/9QAJEAlwBfAFQAcgD0ADYBdwHKAbEBbgIqA+cDpARDBYAFjAWyBecFJAZkBqMGsAajBvgFdQX4BYEGPQeqB44HnAdWBxwHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgH/wbiBoQG1gUXBVgEmAPXAhcCWAGZAN3/oP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+v/1QAZwCvAMkAhQBRAIoA2QAcASQBQwHOAY0CTQMOBM4EjAU9BkoGcwanBuMGIgdhB1YHmgbeBWsFIQbTBiMHpAfuB7oHaQcgBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIB/sG2QZwBrMF9AQ0BHQDswLzATQBdgC+/57/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/t/8TADYAHgBzAI4AdQB5AKAA9gDyACMBzAGMAk0DDwTQBI8FTAaABrQGDQcqB0IHZAf+BlcGmwW9BXUG8QaWBxgIAgjtB3sHIwcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAf4BsUGRwaJBcoECQRJA4gCyAEJAUsAwP+e/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/7X/3f8JAP//MABMAFQAfgBeAGsAqgACAcEBggJFAwkEywSMBUkGcgaZBhAHJQcCB+kGYgb0BVMFDwbHBiQH2wdkCFgI6wdsByEHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgH9ga6Bh4GXwWfBN8DHQNdApwB3gAgALH/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/o/+5/9D/2v/x/wsAOAA/AFEASgBAAHgA6gCoAWkCKwPuA68EbwUsBm4GrgbbBusGxgZpBt8FWAWaBVYGEge8By0ITAg7CL8HZAccBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIB/QGqwbtBS4FbgSsA+sCKgJqAasA7v+m/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6P/tv/N/9//6v8AAEIANwA9ADsAIgBmALcAdAEzAvECsANuBCoFnQW6BfcFHwYvBgwGxwVvBQ0FyQWFBkEHqge7B8IHvgezB0wHAgcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAcIBwgHCAfxBmMGpgXoBCoEagOrAuwBLQFwAMf/oP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+e/7D/yf/d/+//+/85ACUAVAAcABIAEQByAC8B7AGpAmYDIgS2BOEE/gQ7BZwFvgXpBYwFuQV4BeEFYwaqBuwG/AYEBwEH9wbyBvYGHQchByEH7Ab/BukG6wbuBvIG8wb1BvYG9wb4BvkG+Qb5BvgG9gb0BvMGqAYKBlgFnQTgAyMDZQKoAesALwC0/53/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+n/73/zP/k//f/CAANAC0AEQABAAgAKwDnAKMBXwIYA6wDDAQkBEIElwRTBagFgAXYBSYG2QWNBaYF7AUsBj0GRQZEBjsGTwaGBogGlwaNBo0GlgagBq8Gtga8BsEGxQbJBswGzgbOBs4GywbGBr4GtAajBicGnQX+BEwEkwPXAhsCXwGiAOb/qP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+8/7b/yf/h//T/AAADAAIAAwD6//L/mgBVAQ0CogIRA1ADaAOZA1UEEQWnBeUFsQVqBR0F0QTpBC4FawV8BYUFhwV/BaIFzAXsBf0FCwYfBjIGTAZcBmUGcAZ4Bn4GggaEBogGhgaBBnoGbAZaBkgGCgaYBRwFkQTxA0EDiQLNAREBVQDG/6D/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+s/7j/yf/e/+n/9P/1//r/5v/j/0sAAwGXASICrwLUAhEDugNLBNUEMAUoBfQErgRhBBQEKwRvBKsEvATGBMoEwwToBD4FYwWHBY8FsQXPBeEF8wUBBgsGFgYcBiEGIgYbBhIGDAb6BeYFygWnBV8FAAWNBBAEhAPkAjUCfgHEAAcAr/+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+m/7v/y//V/+X/5//j/9v/2v/5/40AKAHEARMCcQLEAkEDygMqBHIEaQQ2BPIDpQNYA24DsQPsA/4DCAQOBE8EewSsBNsEAgUeBTYFTwVnBXsFiwWXBZwFngWnBZ8FlAWFBXsFZAVDBRkF6wSrBFUE9gOCAwQDeALYASoBdADM/6L/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nf+o/7j/xv/V/+H/2//U/83/xf8tALoAIAFnAboBNwK/AiADbwOzA6oDeQM1A+kCnAKyAvQCLgNBA2UDlgPBAyAEKgRgBIUEowS/BNUE7QT5BA0FGQUhBRwFGwUSBf8E8gTjBMIEnARnBC8E8AOhA0sD7AJ3AvgBbAHMAB8Asf+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+n/7P/w//Y/9z/z//K/7v/uf8WAGUAsAAtAbQBFQJmArMC9ALqArsCeQItAiUCcAK5AusCIANIA3QDoAO4A+EDCQQwBE4EYAR5BIsEoQSmBKcEqgSpBKEEmASWBHoEYAQ+BBUE3QOcA1MD/QKfAkEC4QFsAe0AYQDE/6H/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+m/7j/xf/T/9P/zf/B/7v/wv/b/yMAqgALAVwBqwH2ATUCKwL+Ab0B2gEgAmECoALQAgEDJwNLA20DjAOsA84D7gMFBBYEKgQ9BEsEUwRMBEsESwRCBEAEOAQeBAEE3QOxA3YDLAPqApQCOwLiAW0B1wBhAOj/sP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+h/6z/vP/K/83/yf/B/73/yP/e/ygAUgChAO8AOgF3AW4BQgF5AcEBAAJBAnkCpwLRAvICFgM2A0sDZwOAA5QDrAPCA9UD5gP2A/cD+APxA/ID4gPQA8gDsAOSA3IDRAMRA9ACiAI6AtwBfwHzAGkA/f+7/5//nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/6f/sv+8/8r/y//U/8z/3P///yQAUQByAI0AugDsACUBXwGZAdIBBwI5AmoCjwKvAscC5gIDAxsDKQNEA1EDaQN1A4cDlgOXA5EDjAN8A3UDZgNfA0oDMwMKA98CqgJtAjEC3wGGARABhAAPAMb/pP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/5//p/+1/8D/zv/W//H/DgArAEAAXgB9AKIAxgAEATsBawGcAcsB/wEiAkYCXQJ5ApECqQK5As4C4wL0AgwDFgMkAyoDLAMsAyoDGQMNAwgD+QLkAskCogJ2AkwCEALTAYQBEAGaACUA0v+p/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/pf+y/7z/zf/i//n/GgA1AEsAcwCQALAA4wAPATsBagGQAbgB1wH0AQ0CIQI5AkgCaQJsAoICjwKjAq0CuALFAsICxgK8ArACrAKhApsCiAJpAksCHwLmAbABeQERAZsANADe/6//nf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/of+x/77/1f/o/wIAJgA+AF4AegCaAL0A4gAGASgBTgFrAYMBoAG4Ab8B2AHrAf0BBwIeAi8COAJKAlICXAJXAlgCVgJQAkoCRgI9Ai0CLQIHAvUBoQFhASIBkwA4AOf/tf+e/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/pP+o/8T/2//3/wcAIgBAAF8AfwCbALcA1AD3AA0BJQE6AU4BZQFuAX4BkQGfAawBuwHOAdsB5gHuAfcB+QH2Ae8B8AHsAeoB5QHTAcwBrAF+AUAB9ACiADQA5/+3/5//nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/ov+3/8H/2v/2/w4AKgBBAF4AbQCVAKgAugDPAOEA8gD/AA4BHQEqATwBTAFVAWUBcgF/AYgBkgGTAZcBlwGVAZUBnQGWAY8BgAF0AUoBTgHhAHYAKgDj/7b/oP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/p/+3/9H/3//q/wcAHgA6AGAAagB9AJEAlgCmALEAtwDBAMwA2wDrAPkABAETAR8BLAEwAT4BQQFBAUQBQQFEAUEBRQE5ASwBGAH/ALcATgAWANz/sv+f/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/ov+q/8X/3f/w/wQAGAAzAEAATgBaAGAAZgB0AHYAgwCNAJkApQCtALoAyQDTANsA4wDsAO0A8ADxAPUA8QD2APIA6QDYAKwAcwA1APn/yv+r/57/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/o/+z/73/1v/s//3/DQAeACAAKwAsADQAOABDAEoAUwBaAGAAbAB5AIQAjwCfAJkApQCnAKUAqACpAKEAswCkAIwAaQA/AAsA3v+6/6T/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/qP+4/8D/1P/h/+j//P/8/wEABwAKAAkAFAAXAB0AJQA0ADQARQBHAFMAVQBdAFkAYABnAGUAbQBkAFsAQAAnAAQA4f/E/63/n/+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/ov+t/7n/yP/U/9r/4//i/+H/6//u//D/8v/1//j/BQAJABMAGQAiACoAIwAlACwAJAAkABkADwAAAOr/1f/A/63/ov+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+x/7v/uv+//8X/y//K/9P/0//O/9n/1v/T/9r/4//0//P/9v/9//j/9P/w/+3/5v/a/8v/wv+3/6r/ov+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+i/63/qf+v/7b/sP+5/73/vP+0/7T/w//H/9H/1P/R/9H/0f/Z/8r/x//A/7n/sf+q/6P/n/+d/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+e/6D/of+j/6L/o/+f/6D/oP+j/6T/q/+n/67/uf+x/7X/s/+v/6f/pv+i/5//nf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/53/nf+c/5z/nP+d/5z/nP+c/6D/nP+h/5//o/+e/6H/n/+d/53/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+d/5z/nP+c/57/nP+e/53/nP+d/53/nf+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP+c/5z/nP8=' };
  const HH = (() => { const b = atob(LUOI.h), a = new Int16Array(b.length >> 1); for (let i = 0; i < a.length; i++) { const v = b.charCodeAt(2 * i) | (b.charCodeAt(2 * i + 1) << 8); a[i] = v > 32767 ? v - 65536 : v; } return a; })();
  if (HH.length !== LUOI.nx * LUOI.nz) { console.error('[núi tháp] lưới độ cao sai cỡ: ' + HH.length); return; }
  const luoiY = (lx, lz) => { // nội suy song tuyến tính, mét; ngoài lưới: −1 (dưới mặt vườn)
    const fx = lx - LUOI.x0, fz = lz - LUOI.z0;
    if (!(fx >= 0 && fz >= 0 && fx <= LUOI.nx - 1 && fz <= LUOI.nz - 1)) return -1;
    const i = Math.min(LUOI.nx - 2, fx | 0), j = Math.min(LUOI.nz - 2, fz | 0), u = fx - i, v = fz - j, k = j * LUOI.nx + i;
    return ((HH[k] * (1 - u) + HH[k + 1] * u) * (1 - v) + (HH[k + LUOI.nx] * (1 - u) + HH[k + LUOI.nx + 1] * u) * v) / 100;
  };

  // ---------- số đo bậc đá, sân đỉnh, lối thung lũng (hệ núi) ----------
  const BX0 = NU.chan - CX, TX0 = SAN.x0 - CX, TX1 = SAN.x1 - CX, TZ0 = SAN.z0 - CZ, TZ1 = SAN.z1 - CZ;   // chân bậc −31,6; sân 5…25 × −10…10
  const HW = NU.rong / 2, RUN = NU.dot, NGHI = NU.nghi, SO = Math.max(1, Math.round(TH / 3)), CAO = TH / SO, CAP = 18, rh = CAO / CAP, td = RUN / CAP;   // sáu đợt, mỗi đợt 18 cấp 16,7 × 25,6 cm: 108 cấp
  const DOT = Array.from({ length: SO }, (_, k) => ({ x0: BX0 + k * (RUN + NGHI), x1: BX0 + k * (RUN + NGHI) + RUN, y0: k * CAO, y1: (k + 1) * CAO }));
  const doc = (lx) => { // đường dốc của bậc đá
    if (lx <= BX0) return 0;
    for (const d of DOT) { if (lx < d.x0) return d.y0; if (lx <= d.x1) return d.y0 + ((lx - d.x0) / RUN) * CAO; }
    return TH;
  };
  const LX0 = (N1 && N1.dong ? N1.dong.chan : NU.chan - 8.5) - CX + 0.6, LX1 = BX0 - 0.6;                 // lối lát thung lũng: từ thềm chân bậc phía đông của núi Quan Âm tới thềm chân bậc núi tháp
  const trenBac = (lx, lz) => Math.abs(lz) <= HW + 0.4 && lx >= BX0 - 0.5 && lx <= TX0;
  const trenSan = (lx, lz) => lx >= TX0 && lx <= TX1 && lz >= TZ0 && lz <= TZ1;
  const trenLoi = (lx, lz) => Math.abs(lz) <= HW && lx >= LX0 - 0.6 && lx <= BX0;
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
    const QV = W.quanAmVien;   // tiếng bước chân: bậc đá, sân đỉnh, lối lát thung lũng là đá
    if (QV && QV.surfaceAt) { const sf = QV.surfaceAt; QV.surfaceAt = (x, z) => (trenBac(x - CX, z - CZ) || trenSan(x - CX, z - CZ) || trenLoi(x - CX, z - CZ) ? 'stone' : sf(x, z)); }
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

  // ---------- ánh đèn đêm: một nguồn chung cho bậc đá, sân đỉnh, lối thung lũng ----------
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

  // ---------- bậc đá sáu đợt, chiếu nghỉ, tường bậc, bia tên tháp ở chân bậc ----------
  safe('bậc đá', () => {
    const S = U.batch(), goc = Math.atan2(CAO, RUN), dai = Math.hypot(RUN, CAO) + 0.25, cuoi = SO - 1;
    DOT.forEach((d, k) => {
      // 17 mặt bậc (mặt thứ 18 là chiếu nghỉ / mép sân); cả dãy lùi nửa mặt bậc so với đường dốc để chân người lúc chìm lúc nổi không quá 9 cm
      for (let i = 0; i < CAP - 1; i++) { const x0 = d.x0 + (i + 0.5) * td, top = d.y0 + (i + 1) * rh; boxMM(S, x0, top - 0.8, -HW, x0 + td + 0.02, top, HW, i % 2 ? C.stone : C.stoneL); }
      const xa = d.x0 + (CAP - 0.5) * td, xb = k < cuoi ? d.x1 + NGHI + 0.5 * td + 0.02 : TX0 + 0.4;
      boxMM(S, xa, d.y1 - 0.9, -HW, xb, d.y1, HW, C.stoneL);                                                             // chiếu nghỉ (đợt cuối: nối vào mép sân)
      for (const s of [-1, 1]) {
        const z = s * (HW + 0.17);
        box(S, (d.x0 + d.x1) / 2 + 0.15, (d.y0 + d.y1) / 2 + 0.06, z, dai, 1.1, 0.34, C.stoneD, { r: [0, 0, goc] });     // tường bậc nghiêng theo đợt
        box(S, (d.x0 + d.x1) / 2 + 0.15, (d.y0 + d.y1) / 2 + 0.66, z, dai, 0.1, 0.42, C.stone, { r: [0, 0, goc] });      // mũ tường
        if (k < cuoi) { boxMM(S, d.x1 + 0.1, d.y1 - 0.6, z - 0.17, d.x1 + NGHI + 0.25, d.y1 + 0.62, z + 0.17, C.stoneD); boxMM(S, d.x1 + 0.05, d.y1 + 0.62, z - 0.21, d.x1 + NGHI + 0.3, d.y1 + 0.72, z + 0.21, C.stone); }
        const tru = (x, y) => { box(S, x, y + 0.5, z, 0.46, 1.6, 0.46, C.stoneD); box(S, x, y + 1.36, z, 0.58, 0.12, 0.58, C.stone); box(S, x, y + 1.5, z, 0.3, 0.16, 0.3, C.stoneL); };
        if (k === 0) tru(BX0 + 0.05, 0);                                                                                  // trụ đầu tường ở chân bậc
        tru(d.x1 + 0.2, d.y1);                                                                                            // trụ ở đầu mỗi đợt
      }
    });
    boxMM(S, BX0 - 0.6, -0.6, -HW, BX0 + 0.5 * td + 0.02, 0.03, HW, C.stoneL);                                           // thềm chân bậc
    // bia đá tên tháp bên trái chân bậc (phía bắc), mặt chữ quay về thung lũng
    const bx = BX0 - 0.4, bz = -5.6;
    boxMM(S, bx - 0.3, -0.5, bz - 1.95, bx + 0.3, 0.42, bz + 1.95, C.stoneD); boxMM(S, bx - 0.14, 0.42, bz - 1.75, bx + 0.14, 1.72, bz + 1.75, C.stone);
    boxMM(S, bx - 0.22, 1.72, bz - 1.9, bx + 0.22, 1.86, bz + 1.9, C.stoneD); boxMM(S, bx - 0.16, 1.86, bz - 1.6, bx + 0.16, 1.96, bz + 1.6, C.stoneL);
    col.box(CX + bx - 0.4, CZ + bz - 2.05, CX + bx + 0.4, CZ + bz + 2.05, 'stele');
    if (GB.addSign) GB.addSign(['BẢO THÁP PHỔ ĐÀ'], 3.2, 0.82, CX + bx - 0.18, 1.07, CZ + bz, -PI / 2, { ppu: 240 });
    const m = S.mesh(matBac, { cast: true, receive: true }); them(m, 'nuiThap:bac');
    for (const s of [-1, 1]) col.box(CX + BX0 - 0.2, CZ + (s < 0 ? -2.6 : HW), CX + TX0 + 0.1, CZ + (s < 0 ? -HW : 2.6), 'rail');   // hai dải tường bậc (trùm tới hàng vật cản sườn núi)
    denDa(BX0 - 0.5, -3.0, 0, true); denDa(BX0 - 0.5, 3.0, 0, true);
    for (const d of DOT.slice(0, cuoi)) for (const s of [-1, 1]) { const lx = d.x1 + NGHI / 2 + 0.15, lz = s * 2.95; denDa(lx, lz, Math.max(0, luoiY(lx, lz)) - 0.08, false); }
  });

  // ---------- sân đỉnh: mặt lát, bờ đá, lan can (hở ở đầu bậc); lối lát thung lũng ----------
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
    tam(LX0, -HW, LX1, HW, 0.03);          // lối lát ngang thung lũng
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2)); geo.setIndex(I);
    matSan = new THREE.MeshLambertMaterial({ map: tex }); matSan.name = 'nuiThap:san';
    const m = new THREE.Mesh(geo, matSan); m.receiveShadow = true; m.castShadow = false; them(m, 'nuiThap:san');
    if (G.beMat && G.beMat.san) G.beMat.san(matSan);
    for (const s of [-1, 1]) boxMM(S, LX0, -0.4, s * (HW + 0.11) - 0.11, LX1, 0.09, s * (HW + 0.11) + 0.11, C.stoneD);   // hai hàng đá bó lối thung lũng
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
    const CHO = [[-13, -24], [-5, -22.5], [2, -27.5], [6, -21.5], [13, -26.5], [19, -22.5], [-15, -17], [-8, -17.5], [0, -17], [10, -16.5], [21, -17],   // sườn bắc
      [-27, -9], [-21, -12.5], [-26, 9.5],                                                                                                          // chân núi phía thung lũng
      [3, 15.5], [12, 15.8], [-12, 21.5], [-5, 21], [3, 21.5], [10, 21], [17, 21.5], [-3, 26.5], [6, 26.8], [15, 26.5]];                             // sườn nam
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
    const xl = (LX0 + LX1) / 2;                                                 // giữa thung lũng
    G.nav.add(CX + xl, CZ, 'thungLung'); G.nav.add(CX + xl, CZ + 18, 'thungNam1'); G.nav.add(CX + xl, CZ + 36, 'thungNam2');
    if (N1) { G.nav.add(N1.x + 18, CZ + 36, 'thungNam3'); G.nav.add(N1.x - 6, CZ + 36, 'thungNam4'); G.nav.add(N1.x - 28, CZ + 36.5, 'thungNam5'); }   // dải cỏ sát tường nam, vòng qua chân núi Quan Âm về phía hồ
    N(BX0 - 0.9, 0, 'Chan'); DOT.slice(0, SO - 1).forEach((d, k) => N(d.x1 + NGHI / 2, 0, 'Nghi' + (k + 1)));
    N(TX0 + 1.3, 0, 'Dau'); N(TX0 + 2.6, 0, 'San'); N(TX0 + 2.2, -8.2, 'SanBac'); N(TX0 + 2.2, 8.2, 'SanNam'); N(TX1 - 1.5, -8.2, 'SauBac'); N(TX1 - 1.5, 8.2, 'SauNam');
    G.nav.built = false;
    if (W.places) W.places.push({ label: 'Thung lũng dưới chân núi tháp', desc: 'Lối lát giữa núi Quan Âm và núi tháp; từ đây leo 108 bậc đá lên Bảo tháp Phổ Đà', icon: 'lotus', x: CX + xl, z: CZ });
    if (!G.poi || !G.ui || !G.ui.panel) return;
    G.poi.add({ id: 'qav-bac-thap', label: 'Một trăm lẻ tám bậc đá', icon: 'lotus', x: CX + BX0 - 2.4, z: CZ + 2.0, r: 2.2, desc: 'Chân bậc lên Bảo tháp Phổ Đà',
      onAction: () => {
        const body = U.el('div');
        for (const t of ['Từ thung lũng lên Bảo tháp Phổ Đà có một trăm lẻ tám bậc đá, chia sáu đợt, giữa các đợt là chiếu nghỉ có đèn đá. Con số một trăm lẻ tám nhắc tới một trăm lẻ tám phiền não mà người tu tập nguyện buông bỏ.',
          'Có thể vừa leo vừa niệm thầm, mỗi bậc một câu "Nam Mô Đại Bi Quán Thế Âm Bồ Tát". Mỏi chân thì dừng ở chiếu nghỉ, quay lại nhìn mái Quan Âm Các bên kia thung lũng.',
          'Đoạn giữa đường bậc đi qua một khe đá hẹp giữa hai vai núi; lên hết khe là sân tháp.']) body.append(U.el('p', 'small', t));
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
    if (!(size.x > 60 && size.x < 95 && size.z > 60 && size.z < 95 && size.y > 15 && size.y < 32)) throw new Error('mô hình núi tháp sai cỡ: ' + [size.x, size.y, size.z].map((v) => v.toFixed(1)).join(' × '));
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
