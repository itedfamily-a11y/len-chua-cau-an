// =====================================================================
//  KHỞI ĐỘNG: dựng cảnh → hiệu ứng → nhân vật → âm thanh → khách AI → hoạt động
//  Mỗi phần chạy trong try/catch: một phần lỗi không làm hỏng cả trò chơi.
// =====================================================================
{
  const steps = [
    ['cảnh', buildWorld],
    ['bố cục khu mở rộng', typeof buildWorld2 === 'function' ? buildWorld2 : null],
    ['dựng khu mở rộng', typeof buildWorld2Geo === 'function' ? buildWorld2Geo : null],
    ['chính điện', typeof buildChinhDien === 'function' ? buildChinhDien : null], // thay buildHallArch (15) + buildHallAltar (16): hai file cũ còn trong repo nhưng không gọi nữa
    ['trang trí cung đình', typeof buildCungDinh === 'function' ? buildCungDinh : null], // sau chính điện (18), trước điện phụ / trang trí sân: sư tử, hoa biểu, vạc, hạc, nhật quỹ, cửa chính, kìm nóc
    ['điện phụ & tháp Văn Thù', typeof buildDienPhu === 'function' ? buildDienPhu : null], // trước trang trí: chừa chỗ cho cây cảnh, đèn đá
    ['tượng Quan Âm (bản quét 3D)', typeof installQuanAmQuet === 'function' ? installQuanAmQuet : null], // 17-quan-am-quet.js: sau điện phụ (tượng dựng bằng mã đã đặt lên bệ); tải file mô hình khi người chơi tới gần, lỗi thì giữ tượng cũ
    ['tượng Địa Tạng (mô hình 3D)', typeof installDiaTangQuet === 'function' ? installDiaTangQuet : null], // 17-dia-tang-quet.js: sau điện phụ (tượng dựng bằng mã ở W.ext.diaTang); tải file mô hình khi người chơi tới gần, lỗi thì giữ tượng cũ
    ['hai pho bên bàn thờ chính điện (mô hình 3D)', typeof installBanThoQuet === 'function' ? installBanThoQuet : null], // 18-ban-tho-quet.js: sau chính điện (đọc W.banTho.ben, W.chinhDien.meshIn); Quan Âm gỗ chạm + Địa Tạng (chung lần tải với Điện Địa Tạng qua W.ext.taiGLB); lỗi thì giữ pho dựng bằng mã
    ['vườn sau chùa', typeof buildVuonSau === 'function' ? buildVuonSau : null], // 19-vuon-sau.js: vườn sau chính điện (tường, hai cổng nách, hồ sen, thủy tạ, cây, đèn đá); phải đứng trước 12 và 13 vì hai nơi này đọc nút / chỗ đứng / vật cản lúc dựng, và trước 07-fx (quầng sáng, đom đóm)
    ['mặt nước hồ sen & đàn cá', typeof installNuocCa === 'function' ? installNuocCa : null], // 19-nuoc-ca.js: sau vườn sau chùa (đọc mặt nước và hình hồ của G.vuonSau): sóng lăn tăn, phản chiếu trời, vòng sóng, quầng đèn hoa đăng, cá bơi (mô hình tải sau, lỗi thì giữ cá dựng bằng mã)
    ['sen trong hồ (mô hình 3D)', typeof installSenHo === 'function' ? installSenHo : null], // 19-sen-ho.js: sau vườn sau chùa (đọc chỗ đặt lá, hoa, nụ của G.vuonSau): thay lá sen, hoa sen bằng mô hình tải về khi người chơi tới gần hồ, lỗi thì giữ sen dựng bằng mã
    ['tượng Quan Âm giữa hồ (mô hình 3D)', typeof installQuanAmHo === 'function' ? installQuanAmHo : null], // 19-quan-am-ho.js: sau vườn sau chùa (đọc bệ tượng của G.vuonSau): thay thân tượng dựng bằng mã bằng mô hình tải về khi người chơi tới gần, lỗi thì giữ tượng cũ
    ['Tàng Kinh Các (sân đông)', typeof buildTangKinhCac === 'function' ? buildTangKinhCac : null], // 19-tang-kinh-cac.js: sân mới ngoài tường đông, cổng nách, lầu hai tầng (mô hình tải sau); trước 12 và 13 vì hai nơi này đọc vật cản, nút dẫn đường, vùng chừa lúc dựng
    ['vườn Địa Tạng (khu tây)', typeof buildDiaTangVien === 'function' ? buildDiaTangVien : null], // 19-dia-tang-vien.js: khu đất mới ngoài tường tây quanh lầu Địa Tạng (tường bao, cổng ba gian cùng mẫu cổng Tàng Kinh Các, lối lát, bia đại nguyện, non bộ, đài minh châu, đèn tưởng niệm, vườn hồng); trước 12 và 13 như Tàng Kinh Các
    ['vườn Quan Âm (bên phải chính điện)', typeof buildQuanAmVien === 'function' ? buildQuanAmVien : null], // 19-quan-am-vien.js: khu đất mới ngoài cánh đông tường trước quanh Quan Âm Các (tường bao, cổng ba gian, hồ Cam Lồ với sáu phiến đá, bia Đại Bi, rừng trúc, liễu, luống huệ trắng); trước 12 và 13
    ['rừng trúc lối vào vườn Quan Âm', typeof buildRungTruc === 'function' ? buildRungTruc : null], // 19-rung-truc.js: ngay sau vườn Quan Âm (toạ độ thế giới, sau khi vườn đã dời chỗ): hai hàng rào, nền rừng, chỗ đứng từng thân trúc (G.trucDat, trước bước "trúc mô hình 3D"), khoảng trống "Lắng nghe"
    ['núi Quan Âm (Quan Âm Các trên núi)', typeof buildNuiQuanAm === 'function' ? buildNuiQuanAm : null], // 19-nui-quan-am.js: sau vườn Quan Âm và điện phụ: lớp độ cao của núi (G.heightAt, G.cam.dia), bậc đá, sân đỉnh, đèn đá, cây (trước các bước thay đèn / cây bằng mô hình); mô hình núi tải sau
    ['núi tháp (ngọn núi thứ hai của vườn Quan Âm)', typeof buildNuiThap === 'function' ? buildNuiThap : null], // 19-nui-thap.js (2026-12-03): ngay sau núi Quan Âm (lớp độ cao max, nối G.cam.dia), trước Bảo tháp: cổng đá sau sân Quan Âm Các, chín đợt bậc dọc sống núi (2026-12-04), sân đỉnh 18 m, đèn đá, cây; mô hình núi tải sau
    ['Bảo tháp Phổ Đà (trên núi tháp)', typeof buildThapPhoDa === 'function' ? buildThapPhoDa : null], // 19-thap-pho-da.js: ngay sau núi tháp (bọc thêm một lớp G.heightAt / G.cam.dia cho nền bát giác), trước các bước thay đèn đá bằng mô hình và trồng hoa cỏ: nền bát giác, tháp tạm; mô hình tháp tải sau
    ['vườn Dược Sư (bên trái chính điện)', typeof buildDuocSuVien === 'function' ? buildDuocSuVien : null], // 19-duoc-su-vien.js: khu đất mới ngoài cánh tây tường trước quanh điện Dược Sư, đối xứng với vườn Quan Âm (tường bao, cổng ba gian, đài đèn bảy tầng 49 ngọn, mười hai trụ đèn lưu ly, luống thuốc nam, giếng Lưu Ly, bia); trước 12 và 13
    ['tam tôn Dược Sư, đỉnh, sen hồ Lưu Ly (mô hình 3D)', typeof installDuocSuTamTon === 'function' ? installDuocSuTamTon : null], // 19-duoc-su-tam-ton.js (2026-12-09): ngay sau vườn Dược Sư (đọc W.ext.duocSu, W.lauBatGiac, W.duocSuVien đã dời chỗ), trước "hiệu ứng" (đẩy quầng sáng vào W.glows): tượng Phật, hai Bồ Tát, lư hương, đỉnh đồng, sen tải khi người chơi tới gần; tệp lỗi thì giữ bản dựng bằng mã
    ['vườn thuốc Lưu Ly và núi Lưu Ly (khu tây vườn Dược Sư)', typeof buildDuocSuMoRong === 'function' ? buildDuocSuMoRong : null], // 19-duoc-su-mo-rong.js (2026-12-09): sau vườn Dược Sư (đọc W.duocSuVien, nối surfaceAt; cổng trên tường tây vườn), trước cảnh vật / cây mô hình / đèn đá (ghi G.cayDat, G.denDat)
    ['miền rộng: rừng Thiền Lâm, hồ Tĩnh Tâm, núi Linh Thứu, Cõi U Minh', typeof buildMienRong === 'function' ? buildMienRong : null], // 19-mien-rong.js (2026-12-11): sau sân Tàng Kinh Các, vườn Địa Tạng và vườn thuốc Lưu Ly (dựng hai cổng trên tường của chúng, nối heightAt / resolve / nav.los), trước cảnh vật / cây mô hình / đèn đá / hoa mô hình (ghi G.cayDat, G.denDat, G.hoaMHDat)
    ['Cõi U Minh: chín tầng địa ngục, điện Địa Tạng dưới đáy hố', typeof buildDiaNguc === 'function' ? buildDiaNguc : null], // 19-dia-nguc.js (2026-12-17): ngay sau miền rộng (đọc W.mienRong.hoDat, bọc heightAt / cam.dia / resolve / hit / nav.los quanh hố), trước cây / đèn / hoa mô hình (ghi G.hoaMHDat) và bản đồ 2D (W.places)
    ['trang trí sân chùa', typeof buildDecorInside === 'function' ? buildDecorInside : null],
    ['biển báo trước cổng', typeof buildGateSign === 'function' ? buildGateSign : null], // trước cảnh vật: quầy hàng tự lùi chỗ
    ['cảnh vật quanh chùa', typeof buildScenery === 'function' ? buildScenery : null],
    ['cây mô hình 3D (sồi, thông)', typeof installCayMoHinh === 'function' ? installCayMoHinh : null], // 13-cay-mo-hinh.js: sau mọi nơi dựng cây (05, 09, 12, 13, 19): các nơi ấy đã ghi chỗ đứng từng cây vào G.cayDat; tải hai file mô hình sau khi game chạy, lỗi thì giữ cây dựng bằng mã
    ['đèn đá (mô hình 3D)', typeof installDenDa === 'function' ? installDenDa : null], // 19-den-da.js: sau mọi nơi dựng đèn đá (05, 09, 12, 19-vuon-sau, 19-tang-kinh-cac): các nơi ấy đã ghi chỗ đứng từng đèn vào G.denDat; tải file mô hình sau khi game chạy, lỗi thì giữ đèn dựng bằng mã
    ['trúc mô hình 3D (rừng trúc vườn Quan Âm)', typeof installTrucMoHinh === 'function' ? installTrucMoHinh : null], // 19-truc-mo-hinh.js: sau vườn Quan Âm và rừng trúc lối vào (đọc G.trucDat / G.trucCu, toạ độ thế giới)
    ['sen hồ Cam Lồ (mô hình 3D)', typeof installSenCamLo === 'function' ? installSenCamLo : null], // 19-sen-cam-lo.js: sau vườn Quan Âm (đọc W.quanAmVien.sen, lưới 'qav:sen'); dùng lại tệp sen của hồ vườn sau, lỗi thì giữ sen dựng bằng mã
    ['đồ vườn Quan Âm (mô hình 3D)', typeof installDoVuon === 'function' ? installDoVuon : null], // 19-do-vuon.js: sau vườn Quan Âm (đọc W.quanAmVien.do và .sen): liễu, đá, tịnh bình, ghế, đèn, cỏ nến, rùa — tải sau khi game chạy, tệp nào lỗi thì giữ bản dựng bằng mã
    ['hoa cỏ vườn Quan Âm (mô hình 3D)', typeof installHoaVuon === 'function' ? installHoaVuon : null], // 19-hoa-vuon.js: sau mọi nơi dựng vật cản, cây, trúc trong vườn Quan Âm (đọc vật cản, lối lát, G.cayDat, G.trucDat, độ cao núi): ghi chỗ trồng vào G.hoaDat rồi tải năm tệp mô hình sau khi game chạy; tệp nào lỗi thì bỏ loài ấy
    ['hoa cỏ mô hình (sân chùa, các vườn, ngoài cổng)', typeof installHoaMoHinh === 'function' ? installHoaMoHinh : null], // 19-hoa-mo-hinh.js (2026-12-10): sau mọi nơi dựng hoa (12, 13, 19-*) và sau khi dời vườn (đọc G.hoaMHDat, G.hoaMHDuPhong): tải từng loài hoa khi người chơi tới gần, tệp lỗi thì giữ hoa dựng bằng mã
    ['cỏ mọc trên đất (mô hình 3D)', typeof installCoDat === 'function' ? installCoDat : null], // 19-co-dat.js (2026-12-11): khóm cỏ quanh người chơi trên mọi bãi cỏ; biết chỗ nào là cỏ nhờ ảnh chụp từ trên cao của bản đồ 2D (G.banDo, dựng sau) + vật cản + một lần vẽ độ sâu, nên chỉ chạy khi bản đồ đã có ảnh
    ['bướm vườn Quan Âm', typeof installBuom === 'function' ? installBuom : null], // 19-buom.js: sau hoa cỏ (đọc G.hoaDat: bướm bay quanh các đám cúc); ảnh cánh tải sau khi game chạy, lỗi thì không có bướm
    ['chim và linh thú đá (mô hình 3D)', typeof installChimThu === 'function' ? installChimThu : null], // 19-chim-thu.js: sau hoa cỏ và mọi nơi dựng cây / hồ (đọc G.hoaDat, G.cayDat, G.vuonSau, G.L2.pond lúc tệp tải xong): sư tử đá, cột rồng thay sư tử đồng / hoa biểu ở sân chính điện (đọc G.cungDinh.linhThu); ngỗng, chim cổ đỏ, hồng y, chim ruồi, đàn hạc, phượng hoàng; tệp lỗi thì bỏ loài ấy
    ['hiệu ứng', installFx],
    ['hậu kỳ', typeof installHauKy === 'function' ? installHauKy : null], // 07-hau-ky.js: bloom / AO / MSAA / chỉnh màu phim, chỉ chạy trong chính điện (G.post); tải addon three/addons không đồng bộ, lỗi thì vẽ thẳng như cũ
    ['ánh trời phản chiếu', typeof installAnhTroi === 'function' ? installAnhTroi : null], // 19-anh-troi.js (2026-12-08): bản đồ môi trường dựng từ quả cầu trời (W.sky), chỉ máy tính; tắt chung công tắc "Hình ngoài trời rõ nét" của 07-hau-ky.js
    ['nhân vật', installPlayer],
    ['chọn nhân vật', typeof installNhanVat === 'function' ? installNhanVat : null], // 06-nhan-vat.js: ngay sau nhân vật (đọc G.player.than): lưới chọn ở màn chào + Cài đặt, hai mô hình 3D có xương (tải sau, lỗi thì giữ dáng hoạt hình), G.nhanVat cho 22 vẽ người chơi khác
    ['âm thanh', typeof installAudio === 'function' ? installAudio : null],
    ['nhạc nền', typeof installMusic === 'function' ? installMusic : null],
    ['văn kinh', typeof installKinhVan === 'function' ? installKinhVan : null], // 21: dữ liệu kinh, chú, kệ Hán-Việt (G.kinh) — trước khách AI (bong bóng tụng) và hoạt động tụng kinh
    ['khách AI', typeof installCrowd === 'function' ? installCrowd : null],
    ['hoạt động 1–3', typeof installActivitiesA === 'function' ? installActivitiesA : null],
    ['hoạt động 4–5', typeof installActivitiesB === 'function' ? installActivitiesB : null],
    ['đèn hoa đăng (hoa sen mô hình 3D)', typeof installHoaDangSen === 'function' ? installHoaDangSen : null], // 41-hoa-dang-sen.js: sau hoạt động 4–5 (đọc thân đèn của G.activitiesB); thay hình đèn bằng bông sen tải về khi người chơi tới gần hồ, lỗi thì giữ đèn dựng bằng mã
    ['ngồi bồ đoàn, tụng kinh, thiền', typeof installNgoiTungKinh === 'function' ? installNgoiTungKinh : null], // 45: ngồi lên bồ đoàn trống trong chính điện (E / nút chạm), tụng kinh theo bài, ngồi thiền
    ['hoạt động khu mở rộng', typeof installActivitiesC === 'function' ? installActivitiesC : null],
    ['đi chùa chung', typeof installDiChuaChung === 'function' ? installDiChuaChung : null], // 22: nhiều người cùng dạo chùa qua kết nối ngang hàng (Trystero), bật mặc định từ 2026-11-09 (ai tự tắt thì giữ tắt); chạy sau mọi hoạt động để đọc G.world.seats, G.crowd.seats
    ['lời mời vào nhóm', typeof installLoiMoi === 'function' ? installLoiMoi : null], // 23: mã nhóm ngẫu nhiên, link mời, bảng "Lời mời vào nhóm"
    ['giọng nói trong nhóm', typeof installGiongNoi === 'function' ? installGiongNoi : null], // 24: micro, gửi/nhận giọng nói trong nhóm riêng (không có chữ hiển thị)
    ['giao diện giọng nói', typeof installGiongNoiUI === 'function' ? installGiongNoiUI : null], // 25: nút micro, công tắc, nhãn người nói, câu báo
    ['bản đồ 2D', typeof installBanDo === 'function' ? installBanDo : null], // 26: bản đồ nhỏ ở góc màn hình + bảng "Bản đồ chùa" có ảnh chụp từ trên cao (thay danh sách cũ của 00-core); sau 22 (chấm người cùng đi chùa) và sau mọi khu đã dựng
    ['đi nhanh', typeof installDiNhanh === 'function' ? installDiNhanh : null], // 27 (2026-12-11): nút "Đi nhanh" của bảng bản đồ: màn hình tối dần, tới ngay nơi chọn, sáng lại
    ['nạp trước khi vào chùa', typeof installNapTruoc === 'function' ? installNapTruoc : null], // 98 (2026-12-18): giữ nút "Vào chùa" tới khi mô hình nạp xong và hình đã dựng sẵn (tối đa 30 s); bước cuối: bọc G.start gọi ngay dưới
  ];
  for (const [name, fn] of steps) {
    if (!fn) continue;
    try { fn(G); } catch (e) { console.error('[khởi động]', name, e); G.errors.push(name + ': ' + (e && e.message)); }
  }
  G.start();
}
