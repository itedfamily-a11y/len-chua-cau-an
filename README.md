# Lên Chùa Cầu An

Trò chơi 3D thư giãn chạy ngay trong trình duyệt: dạo quanh một ngôi chùa Việt, thắp hương, thỉnh chuông,
gõ mõ tụng kinh, ngồi thiền trên bồ đoàn, viết lời cầu an và xin một quẻ đầu năm. Có khách hành hương AI
đi lại, lễ Phật và ngồi tụng kinh cùng bạn.

**Chơi ngay:** https://itedfamily-a11y.github.io/len-chua-cau-an/

## Nguyên tắc của trò chơi

- Không đăng nhập, không quảng cáo, không thu thập dữ liệu. Tiến trình chơi lưu trong trình duyệt của bạn.
- **Đi chùa cùng mọi người — bật sẵn trên trang công khai** (bản chạy ngay trên máy thì tắt sẵn). Lần đầu vào, trò chơi báo một câu; muốn đi một mình thì tắt trong *Cài đặt* (đã tắt thì trò chơi nhớ; nút *Xoá dữ liệu trên máy* đưa công tắc về mặc định, tức bật sẵn, và nối lại ngay). Khi bật, tên bạn đặt, vị trí nhân vật và việc bạn đang làm (thắp hương,
  thỉnh chuông, ngồi tụng kinh / thiền trên bồ đoàn nào) cùng ba cử chỉ đặt sẵn (chắp tay, cúi chào, vẫy tay) được gửi tới mọi
  người cũng đang bật lúc đó. **Ai vào chùa cũng thấy nhau, không cần vào nhóm, trên mọi trình duyệt** (từ 2026-12-03): tin đi theo hai đường song song, qua ba trạm chuyển tin công cộng (MQTT trên WebSocket bảo mật: EMQX, HiveMQ, shiftr.io; gói đã mã hoá bằng khoá chung của trò chơi, trạm chỉ chuyển tiếp chứ không giữ lại) để máy nào, mạng nào cũng thấy nhau, và thẳng giữa các trình duyệt bằng kết nối ngang hàng WebRTC khi nối được ([Trystero](https://github.com/dmotz/trystero), dùng mạng
  Nostr để tìm nhau). Không có máy chủ của trò chơi. **Giọng nói chỉ có trong nhóm riêng** (mã nhóm từ 10 chữ hoặc số trở lên, thường qua link mời: *Cài đặt* → *Tạo mã nhóm mới* → *Gửi link mời*): micro luôn tắt cho tới khi bạn tự bấm, giọng nói đi thẳng giữa các máy như một cuộc gọi nhóm (khi hai máy không nối thẳng được thì đi qua máy chủ chuyển tiếp nếu chủ trò chơi đã khai nó, vẫn được mã hoá nên máy chủ không nghe được), trò chơi không ghi âm và không lưu; giọng nói không lọc được như chữ, người trong nhóm vẫn có thể tự ghi âm, và sau khi bạn cho phép micro họ có thể thấy thêm địa chỉ mạng nội bộ của bạn. Ngoài nhóm riêng không có giọng nói, và nhóm chỉ để nói chuyện: có nhóm hay không thì mọi người trong chùa vẫn thấy nhau; trẻ em nên chơi cùng người lớn. Bạn có thể gõ một câu ngắn (tối đa 60 ký tự, một câu mỗi 2 giây) hiện thành bong
  bóng trên đầu nhân vật cho mọi người trong chùa: trò chơi không kiểm duyệt được lời người khác, chỉ lọc từ thô (thay bằng •••), chặn câu
  có địa chỉ web hoặc dãy số dài, và cho bạn ẩn từng người hoặc tắt mọi bong bóng. Không lưu lịch sử chat xuống máy; trong lúc chơi chỉ
  giữ vài bộ đếm và một nhật ký ngắn trong bộ nhớ để gỡ lỗi, mất khi tải lại trang. Ba trạm chuyển tin thấy địa chỉ mạng (IP) của bạn và chuyển tên, vị trí, việc đang làm, lời bạn gõ ở dạng đã mã hoá (khoá chung của trò chơi, không phải bí mật riêng của bạn). Để nối thẳng, trình duyệt còn gọi tới vài điểm hẹn công
  cộng (8 trong 29 relay Nostr có sẵn trong Trystero, máy chủ STUN của Google và Cloudflare, và máy chủ chuyển tiếp ExpressTURN khi chủ
  trò chơi đã khai nó trong `TURN_SERVERS`: máy chủ này thấy IP của mọi người đang nối và chỉ chuyển dữ liệu đã mã hoá lúc hai máy không
  nối thẳng được, ví dụ một máy 5G với một máy Wi-Fi): chúng thấy địa chỉ mạng (IP) của bạn,
  không thấy tên hay vị trí trong chùa; mọi người trong chùa là người lạ, và những máy nối thẳng được với nhau thấy IP của nhau như mọi kết nối ngang hàng. Tắt công tắc là
  ngừng ngay và đóng luôn kết nối tới trạm chuyển tin và relay. Mã nhóm riêng không phải mật khẩu: ai biết mã (hoặc có link mời) đều vào được và nghe được.
- Không thắng thua, không xếp hạng, không mua bán hay quyên góp.
- Tôn trọng đạo Phật: không khẳng định lời cầu nguyện chắc chắn linh nghiệm; quẻ xin chỉ mang tính giải trí.
- Toàn bộ chữ trong trò chơi là tiếng Việt có dấu.

## Kỹ thuật

- Một file `index.html` duy nhất, dựng từ các phần trong `src/` bằng `node build.js`.
- Dùng [Three.js](https://threejs.org/) r160 tải từ CDN jsDelivr (kể cả phần phụ trợ `three/addons/` cho hậu kỳ);
  không có tệp ảnh hay phông chữ ngoài. Mọi hình khối, tranh phông và biểu tượng đều vẽ bằng mã, trừ mô hình 3D, ảnh gạch của tường bao, ảnh trời và ảnh bề mặt do chủ chùa chọn:
  tượng Quan Âm nghìn mắt nghìn tay ở Quan Âm Các là bản quét 3D pho tượng chùa Bút Tháp
  ([Tuong Phat Ba 5K](https://sketchfab.com/3d-models/tuong-phat-ba-5k-da1a8fe064df40bf892adb03fa115e3d) của vudn54,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã giảm số mặt, cắt phần nền, thu nhỏ ảnh bề mặt và chỉnh vật liệu),
  lưu thành hai bản trong `assets/mo-hinh/`: `quan-am-but-thap-4k.glb` (3,6 MB, máy tính) và `quan-am-but-thap.glb` (1,9 MB, điện thoại);
  game chỉ tải một bản, khi người chơi tới gần; thiếu file hoặc tải lỗi thì game dùng tượng dựng bằng mã.
  Tượng Địa Tạng Vương Bồ Tát ở Tháp Địa Tạng là mô hình
  [diZangPuSa_v2022-HiPory-4K-MaterialTest](https://sketchfab.com/3d-models/dizangpusa-v2022-hipory-4k-materialtest-c65b04e74d5843b6898b2918c2969d73) của chiwei,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã giảm số mặt, thu nhỏ ảnh bề mặt và chỉnh vật liệu,
  lưu thành `assets/mo-hinh/dia-tang-4k.glb` (4,1 MB, máy tính) và `assets/mo-hinh/dia-tang.glb` (1,1 MB, điện thoại);
  cũng chỉ tải một bản khi người chơi tới gần, lỗi thì giữ tượng dựng bằng mã.
  Cùng mô hình ấy làm pho Địa Tạng bên phải bàn thờ Chính điện (hai nơi dùng chung một lần tải).
  Pho Quán Thế Âm bên trái bàn thờ Chính điện là bản quét
  [Wood-carving](https://sketchfab.com/3d-models/wood-carving-3f19842305bc479ca65d92fb5d40d60a) (Thunk3D scanner, tác giả Diana123456),
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã gộp đỉnh, giảm số mặt, tô màu ngà cho tượng và màu gỗ sơn son cho đế, nướng bóng khe nếp (file gốc không có ảnh bề mặt),
  lưu thành `assets/mo-hinh/quan-am-go.glb` (0,9 MB, máy tính) và `assets/mo-hinh/quan-am-go-nhe.glb` (0,3 MB, điện thoại);
  chỉ tải khi người chơi tới gần chính điện, lỗi thì giữ pho dựng bằng mã.
  Pho Phật ở giữa bàn thờ Chính điện (từ 16/12/2026) là mô hình
  [The Buddha statue in a mountain](https://sketchfab.com/3d-models/the-buddha-statue-in-a-mountain-53d144d6c081439f9aa5dc1b753ce1ce) của AshSkag,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã bỏ ảnh nhám-kim loại, thu nhỏ ảnh bề mặt và thếp vàng khi vẽ (bề mặt gốc là đá phong hoá có rêu),
  lưu thành `assets/mo-hinh/phat-giua.glb` (3,9 MB, máy tính) và `assets/mo-hinh/phat-giua-nhe.glb` (1,1 MB, điện thoại);
  chỉ tải khi người chơi tới gần chính điện, lỗi thì giữ pho dựng bằng mã.
  Tấm chắn hình giọt nước và vòng hào quang sau lưng pho ấy lấy từ mô hình
  [Buddha](https://sketchfab.com/3d-models/buddha-ae0f992ba88842649d4655ba650c15d2) của Tomas Ibar,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), chỉ giữ tấm chắn (bỏ tượng, toà sen, đế và mặt lưng), gói lại và nén ảnh bề mặt,
  lưu thành `assets/mo-hinh/tam-chan-phat.glb` (0,9 MB, máy tính) và `assets/mo-hinh/tam-chan-phat-nhe.glb` (0,5 MB, điện thoại); chỉ tải sau khi pho giữa đã hiện.
  Điện Dược Sư (lầu bát giác ba tầng mái trong vườn Dược Sư ngoài cánh tây tường trước, cửa quay về đông; trước ngày 30/11/2026 buổi tối là điện Địa Tạng) dựng từ mô hình
  [Chinese Temple – Sacred Peak Shrine](https://sketchfab.com/3d-models/chinese-temple-sacred-peak-shrine-fe474ef5e0ee4e8d808f6a65516da008) của ARTEL_3D,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã giảm số mặt, bỏ tấm trần tầng trệt, mở lan can đầu bốn bậc chính
  và tô lại màu gỗ cổ, ngói xám cho hợp với Tàng Kinh Các,
  lưu thành `assets/mo-hinh/dien-dia-tang.glb` (0,9 MB, máy tính) và `assets/mo-hinh/dien-dia-tang-nhe.glb` (0,5 MB, điện thoại);
  tải sau khi game chạy vài giây, chưa có file hoặc tải lỗi thì game hiện bản dựng tạm bằng khối.
  Từ ngày 09/12/2026 mái điện được tô lại thành ngói lưu ly xanh trong game, và điện có tam tôn Dược Sư cùng đồ thờ bằng mô hình 3D (src/19-duoc-su-tam-ton.js;
  tải khi người chơi tới gần, tệp nào lỗi thì phần ấy giữ bản dựng bằng mã):
  tượng Phật Dược Sư là [長福寺薬師如来坐像 Yakushi Nyorai at Chofuku-ji](https://sketchfab.com/3d-models/yakushi-nyorai-at-chofuku-ji-701eb01e1f494d29a2e8466b47c191fb)
  của TerraPictures, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã giảm số mặt và thu nhỏ ảnh bề mặt
  (`assets/mo-hinh/duoc-su-tuong.glb` 1,3 MB / `duoc-su-tuong-nhe.glb` 0,5 MB);
  hai Bồ Tát Nhật Quang, Nguyệt Quang dùng hai lần mô hình [1997.11 Standing Bodhisattva](https://sketchfab.com/3d-models/199711-standing-bodhisattva-1a57a0d6609145b486ed5b1d3e9ec7fb)
  của Bảo tàng Nghệ thuật Cleveland, giấy phép [CC0](https://creativecommons.org/publicdomain/zero/1.0/), đã giảm số mặt, nhuộm vàng ấm và bạc xanh, một tượng lật đối xứng
  (`bo-tat-dung.glb` 1,2 MB / `bo-tat-dung-nhe.glb` 0,4 MB);
  lư hương men lam trước bàn thờ là [Ding censer with an openwork cover](https://sketchfab.com/3d-models/ding-censer-with-an-openwork-cover-1034cd8e4df5430cb874f012415a43b0)
  của Virtual Museums of Małopolska, giấy phép [CC0](https://creativecommons.org/publicdomain/zero/1.0/), đã giảm số mặt (`lu-men-lam.glb` 0,6 MB / `lu-men-lam-nhe.glb` 0,2 MB);
  đỉnh đồng giữa sân là [Chinese Incense Burner-LowPory-Material test](https://sketchfab.com/3d-models/chinese-incense-burner-lowpory-material-test-69dbb96caea84dcab6ac8fa83af78ff9)
  của chiwei, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã thu nhỏ ảnh bề mặt (`dinh-dong.glb` 0,2 MB / `dinh-dong-nhe.glb` 0,1 MB, bản nhẹ giảm số mặt).
  Sen trong hai hồ Lưu Ly hai bên điện dùng lại tệp sen của hồ vườn sau. Lệnh chuyển tệp: tests-local/quan-am-tools/LENH-DIEN-DUOC-SU.md.
  Vườn thuốc Lưu Ly và núi Lưu Ly (từ 09/12/2026, khu đất phía tây vườn Dược Sư, src/19-duoc-su-mo-rong.js; điện Dược Sư cũng được phóng to 1,25 lần; cùng ngày hai vườn gộp làm một,
  điện Dược Sư lên đỉnh núi Lưu Ly): tượng Phật Dược Sư lộ thiên cao 7 m giữa vườn Dược Sư (nền cũ của điện) dùng lại tệp tượng trong điện ở trên; cây hoa và đồ vật dùng 15 mô hình trên Sketchfab, đều giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
  đã giảm số mặt và thu nhỏ ảnh bề mặt (mỗi mô hình một tệp máy tính và một tệp `-nhe`, tổng 5,7 MB; tệp nào lỗi thì phần ấy giữ bản dựng bằng mã, cân thuốc thì không hiện):
  cây sứ cùi (hoa đại) — [Realistic HD Frangipani tree (13/50)](https://sketchfab.com/3d-models/realistic-hd-frangipani-tree-1350-6afe1892d9fb419993cdfe54721110e9) của PlantCatalog (`assets/mo-hinh/hoa-dai.glb`);
  chuối — [Banana Plant](https://sketchfab.com/3d-models/banana-plant-85695b82c7ba4b3497a663616cc3bf25) của evolveduk (`assets/mo-hinh/chuoi.glb`);
  cẩm tú cầu — [Hydrangea_blue_20220615 紫陽花（青）](https://sketchfab.com/3d-models/hydrangea-blue-20220615-69fd19ab6fe545999fa1e71bea910288) của Akiko_NAKAMURA (`assets/mo-hinh/cam-tu-cau.glb`);
  lupin — [Realistic HD Large-leaved lupine (5/18)](https://sketchfab.com/3d-models/realistic-hd-large-leaved-lupine-518-787816e2961c45849c2d6a4fe13e212a) của PlantCatalog (`assets/mo-hinh/lupin.glb`);
  chùm hoa tử đằng — [Wisteria Flowers](https://sketchfab.com/3d-models/wisteria-flowers-44e2546c4d554d4c8dd6b884e0a9b5e0) của omiyaio (`assets/mo-hinh/tu-dang.glb`);
  hoa súng — [Water Lily (Nymphaea Odorata)](https://sketchfab.com/3d-models/water-lily-nymphaea-odorata-4c793ce129424a1aa8e05aef5838e269) của Valery.Li (`assets/mo-hinh/hoa-sung.glb`);
  dâm bụt — [Realistic HD Chinese hibiscus (6/20)](https://sketchfab.com/3d-models/realistic-hd-chinese-hibiscus-620-805e6e8c0dad4860970a1588827a8c5a) của PlantCatalog (`assets/mo-hinh/dam-but.glb`);
  đơn đỏ (hoa trang) — [Realistic HD Chinese jungle geranium (2/10)](https://sketchfab.com/3d-models/realistic-hd-chinese-jungle-geranium-210-268a0cc517c24094b66b27b6b8047d7c) của PlantCatalog (`assets/mo-hinh/hoa-trang.glb`);
  mẫu đơn — [Moranhwa(peony)](https://sketchfab.com/3d-models/moranhwapeony-77eee05730d049979c86ee46e1bb15a4) của KOREA HERITAGE SERVICE [KHS] (`assets/mo-hinh/mau-don.glb`);
  cúc vàng — [Chrysanthemum](https://sketchfab.com/3d-models/chrysanthemum-dbd44831caae4625834665c86e63af25) của KOREA HERITAGE SERVICE [KHS] (`assets/mo-hinh/cuc-vang.glb`);
  nhài — [Jasmine](https://sketchfab.com/3d-models/jasmine-7ccfc2b34bcb45a2b46cef3d3ba15f5d) của SCADL & Co (`assets/mo-hinh/hoa-nhai.glb`);
  nha đam — [Aloe Vera](https://sketchfab.com/3d-models/aloe-vera-039478621559470a9bc8b80e62d916c4) của Aiman.Ghani (`assets/mo-hinh/nha-dam.glb`);
  chậu bạc hà — [Mint plant](https://sketchfab.com/3d-models/mint-plant-5af1204900c7476e9ccddf0a1675e252) của ellievaskali (`assets/mo-hinh/bac-ha.glb`);
  cối giã thuốc — [Mortar](https://sketchfab.com/3d-models/mortar-c1b42be1370e49458973015674f74364) của National Heritage Administration (nay là KOREA HERITAGE SERVICE) (`assets/mo-hinh/coi-gia.glb`);
  cân thuốc — [Pharmacyscale](https://sketchfab.com/3d-models/pharmacyscale-1352878865444adfb44a4876e5313c7d) của KOREA HERITAGE SERVICE [KHS] (`assets/mo-hinh/can-thuoc.glb`).
  Lệnh chuyển tệp: tests-local/quan-am-tools/LENH-VUON-DUOC-SU-MO-RONG.md.
  Hoa cỏ mô hình thay hoa dựng bằng mã (từ 10/12/2026; src/19-hoa-mo-hinh.js cho sân chùa, vườn Dược Sư, vườn Quan Âm, vườn Địa Tạng, ngoài cổng chùa; mười hai luống thuốc
  và thảm hoa vườn thuốc Lưu Ly trong src/19-duoc-su-mo-rong.js): 15 mô hình trong bộ sưu tập "hoa và cây" trên Sketchfab, đều giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
  đã giảm số mặt và thu nhỏ ảnh bề mặt (mỗi mô hình một tệp máy tính và một tệp `-nhe`, trò chơi dùng bản `-nhe`; tệp nào lỗi thì chỗ ấy giữ hoa dựng bằng mã):
  tử hoa địa đinh (hoa tím) — [Viola odorata, violet, Wohlriechendes Veilchen](https://sketchfab.com/3d-models/viola-odorata-violet-wohlriechendes-veilchen-55208d945d6047ac841af7a0e40d7f1d) của plantuz (`assets/mo-hinh/hoa-tim.glb`, nền đen của ảnh bề mặt làm trong suốt);
  bồ công anh — [Dandelion Blossom Flower (game ready asset)](https://sketchfab.com/3d-models/dandelion-blossom-flower-game-ready-asset-c09331338f7745a980865098c4c7da6e) của Pixel Life (`assets/mo-hinh/bo-cong-anh.glb`);
  mạch môn — [Lilyturf](https://sketchfab.com/3d-models/lilyturf-817b0b067f8942c1b8976c338d59982e) của tojamerlin (`assets/mo-hinh/mach-mon.glb`);
  cù mạch — [Dianthus carthusianorum, Carthusian pink](https://sketchfab.com/3d-models/dianthus-carthusianorum-carthusian-pink-6c1b098527b748da8e1b568a93a69fa4) của plantuz (`assets/mo-hinh/cu-mach.glb`, nền đen của ảnh bề mặt làm trong suốt);
  lão quán thảo — [Geranium flower](https://sketchfab.com/3d-models/geranium-flower-e2b49bd91dcd4bc3aecbd65160a38756) của MyVisoin (`assets/mo-hinh/lao-quan.glb`);
  bách hợp (huệ tây) — [Purple lilies](https://sketchfab.com/3d-models/purple-lilies-a73ee85609bf48ef98eb08b29590e40f) của MyVisoin (`assets/mo-hinh/bach-hop.glb`);
  hoa hồng — [rose flower](https://sketchfab.com/3d-models/rose-flower-65df7c2d34ca47d4ae0c0e2b91850ee7) của SCANIMAT (Makovetkyi Volodymyr) (`assets/mo-hinh/hoa-hong.glb`; bản đổi cánh hồng sang đỏ / trắng cho luống hồng đỏ / hồng trắng vườn Địa Tạng: `assets/mo-hinh/hoa-hong-do.glb`, `assets/mo-hinh/hoa-hong-trang.glb`);
  thạch toán (hoa bỉ ngạn) — [Flowers](https://sketchfab.com/3d-models/flowers-e9e8b1ca9d3640f8be00b760e1fad170) của Hippocrocaduck (`assets/mo-hinh/bi-ngan.glb`);
  hoa chuông — [Earleaf Bellflower](https://sketchfab.com/3d-models/earleaf-bellflower-20351c1cc2ef425da9682e76988831aa) của eb78 (`assets/mo-hinh/hoa-chuong.glb`);
  bạch cúc — [white flower](https://sketchfab.com/3d-models/white-flower-9e025b18a39741a4a38b197cee3cdcac) của tojamerlin (`assets/mo-hinh/cuc-trang.glb`);
  phlox thảm — [Blanket Phlox](https://sketchfab.com/3d-models/blanket-phlox-69bf5e21f767419dafec910f7a6be799) của eb78 (`assets/mo-hinh/phlox.glb`);
  cúc hồng — [Flowers](https://sketchfab.com/3d-models/flowers-a840e59c4e8f42c5ad7f433ca879597b) của kieryyxy (`assets/mo-hinh/cuc-hong.glb`);
  cúc tây đỏ — [Flowers](https://sketchfab.com/3d-models/flowers-99ac1973a54848729894a51982222c1e) của Ineswithsourabh (`assets/mo-hinh/cuc-do.glb`);
  hoa cam — [flower](https://sketchfab.com/3d-models/flower-0fa50cf622f44f2ba59eff6c11cb8fbd) của tojamerlin (`assets/mo-hinh/hoa-cam.glb`);
  lupin xanh — [Bluebonnets](https://sketchfab.com/3d-models/bluebonnets-2ba7631844754d5d83fd8a90b2ee8fab) của Cartawampus (`assets/mo-hinh/lupin-xanh.glb`).
  Bụi hoa vườn Dược Sư và ngoài cổng dùng lại dâm bụt, nhài, hoa hồng ở trên. Lệnh chuyển tệp: tests-local/quan-am-tools/LENH-HOA-CAY.md.
  Cây và bụi dựng bằng mã còn lại ở sân chùa, làng, ven đường và vườn sau thay bằng mô hình (từ 11/12/2026, cùng src/19-hoa-mo-hinh.js; tệp nào lỗi thì chỗ ấy giữ bản dựng bằng mã):
  cau và dừa — hai cây cọ trong [Tropical Plants Pack M02P](https://sketchfab.com/3d-models/tropical-plants-pack-m02p-2f093afb792742438f0f7ba7eaab90f0) của MozzarellaARC,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã tách riêng từng cây, dời gốc thân về gốc toạ độ, thu hẹp tán cây cau, giảm số mặt và thu nhỏ ảnh bề mặt
  (`assets/mo-hinh/cau.glb`, `dua.glb` và bản `-nhe`); hoa đại, chuối, đơn đỏ (hoa trang) dùng lại tệp của vườn Dược Sư ở trên; khóm tre làng dùng trúc Sagano của rừng trúc.
  Cỏ mọc trên đất (src/19-co-dat.js, từ 11/12/2026): khóm cỏ mô hình quanh người chơi trên mọi bãi cỏ, gộp trong `assets/mo-hinh/co-dat.glb` (0,7 MB) / `co-dat-nhe.glb` (0,4 MB) từ ba mô hình
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/): [Grass pack (lowpoly, game-ready)](https://sketchfab.com/3d-models/grass-pack-lowpoly-game-ready-422f42f618d342c6958b02613dc57403) của LOLIPOP,
  [Realistics grass 06](https://sketchfab.com/3d-models/realistics-grass-06-b5956b7d4d1f4ff6ae1dd1320dab0d12) của POLYSCAN (Digital screen official),
  [Real Bush](https://sketchfab.com/3d-models/real-bush-62618c3260b142cfb7ef499d75a8d21a) của Marbles studio (Salman Ramezani); đã tách từng khóm, bỏ phần thừa, giảm số mặt, thu nhỏ ảnh.
  Chỗ nào là bãi cỏ đọc từ ảnh chụp từ trên cao của bản đồ 2D; tệp lỗi thì mặt đất giữ ảnh cỏ phẳng như cũ. Lệnh chuyển tệp: tests-local/quan-am-tools/LENH-CO-REU.md.
  Tháp Địa Tạng (bảo tháp chín tầng giữa vườn Địa Tạng ngoài tường tây, lối chính quay ra cổng vườn; lúc mới dựng là Tháp Dược Sư) là bản quét 3D
  [Dasheng Tower (大聖塔)](https://sketchfab.com/3d-models/dasheng-tower-a48f83ca59ef4714abb0959c4e0eb578) của Metazeon,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (bỏ nền sân và cây quanh tháp, mở gian giữa mặt đông để đặt khám thờ,
  giảm từ 1 triệu xuống 181 nghìn tam giác, thu nhỏ và làm nét ảnh bề mặt, dựng ở một nửa cỡ thật: cao 42 m),
  lưu thành `assets/mo-hinh/thap-duoc-su.glb` (6,2 MB, ảnh 4096 px, máy tính) và `assets/mo-hinh/thap-duoc-su-nhe.glb` (4,1 MB, ảnh 2048 px, điện thoại),
  kèm `assets/mo-hinh/thap-duoc-su-8k.webp` (7,4 MB): riêng ảnh bề mặt 8192 px của cùng bản quét, máy tính chạy mượt mới tải thêm để thay ảnh 4096 px;
  game làm nét ảnh bề mặt của tháp ngay khi vẽ, và khi đứng gần thì phủ thêm một lớp vân đá mịn (ảnh ambientCG, CC0) cho bề mặt tháp khỏi nhoè;
  tải sau khi game chạy vài giây, chưa có file hoặc tải lỗi thì game hiện bản dựng tạm bằng khối.
  Cổng ba gian sang sân Tàng Kinh Các (trên tường đông sân trước), cổng vườn Địa Tạng (trên tường tây, đối diện), cổng vườn Quan Âm và cổng vườn Dược Sư (trên cánh đông và cánh tây của tường trước) dựng từ mô hình
  [Vietnam Temple Gate](https://sketchfab.com/3d-models/vietnam-temple-gate-4fad9643769f4ff5b71ea66d7f42b8c5) của ptdtch,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (giảm từ 490 nghìn xuống 67 nghìn / 27 nghìn tam giác, đổi sang màu gỗ cổ, ngói xám hợp với Tàng Kinh Các,
  gỡ chữ Hán trên bảng giữa và đôi câu đối để treo biển tên ("Tàng Kinh Các", "Vườn Địa Tạng", "Vườn Quan Âm", "Vườn Dược Sư") và câu đối tiếng Việt), lưu thành `assets/mo-hinh/cong-tkc.glb` (0,22 MB, máy tính) và `assets/mo-hinh/cong-tkc-nhe.glb` (0,10 MB, điện thoại);
  tải sau khi game chạy vài giây, chưa có file hoặc tải lỗi thì game hiện cổng dựng tạm bằng khối.
  Thân tường bao (sân trước, sân Tàng Kinh Các, vườn sau) dán ảnh gạch cũ lấy từ mẫu
  [Grungy Brick Wall](https://sketchfab.com/3d-models/grungy-brick-wall-9534ee78eb3746fa893d8a80cee9c1bb) của James Candy,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (chỉ lấy ảnh màu, cắt một ô 12 viên × 18 hàng gạch nối liền mép, chỉnh màu cho hợp bảng màu cổ, thu còn 512 px),
  lưu ở `assets/tuong/gach-cu.webp` (56 KB); tải ngay sau khi game chạy, chưa có file hoặc tải lỗi thì thân tường tô phẳng màu gạch cũ.
  Tàng Kinh Các ở sân đông (qua cổng ba gian nói trên) dựng từ mô hình
  [Procedural asian architecture test 11](https://sketchfab.com/3d-models/procedural-asian-architecture-test-11-fea52a7cf45a4f5893c872c84da501e0) của ghostnoface,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã giản lược từ 410 nghìn xuống 63 nghìn tam giác (vách cửa và lan can thành tấm phẳng dán ảnh),
  lưu ở `assets/mo-hinh/tang-kinh-cac.glb`, tải sau khi game chạy vài giây; chưa có file hoặc tải lỗi thì game hiện bản dựng tạm bằng khối hộp.
  Vỏ ngoài chính điện Đại Hùng Bảo Điện (tường cửa bức bàn, hàng cột hiên, hai tầng mái ngói) dựng từ mô hình
  [Chinese Hall](https://sketchfab.com/3d-models/chinese-hall-42672df3ccfd4215b5e4c7f4968c0969) của LsWaterPipe,
  giấy phép [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) (**phi thương mại**: phải gỡ nếu trò chơi có quảng cáo, thu tiền hoặc nhận quyên góp;
  **chia sẻ tương tự**: hai tệp đã chỉnh sửa cũng theo CC BY-NC-SA 4.0),
  đã chỉnh sửa (bỏ nền và bậc, bỏ hàng cột hai bên, mở gian giữa mặt trước làm cửa chính, kéo giãn cho khớp nền đá và nội thất cũ, nén ảnh bề mặt),
  lưu thành `assets/mo-hinh/chinh-dien.glb` (0,8 MB, máy tính) và `assets/mo-hinh/chinh-dien-nhe.glb` (0,3 MB, điện thoại);
  tải sau khi game chạy vài giây, chưa có file hoặc tải lỗi thì game hiện vỏ điện dựng bằng mã. Nội thất, ban thờ và nền đá ba tầng vẫn dựng bằng mã.
  Toà Tích Thiện Am trên nền cao (giữa sân linh thú và sân chính điện; hai tầng mái, tường gỗ cửa bức bàn, hàng cột hiên bốn phía) dựng từ mô hình
  [Chinese ancient building_H26](https://sketchfab.com/3d-models/chinese-ancient-building-h26-99d2ab2816914c46949b3f6a1bc7ae4d) của LsWaterPipe,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (kéo giãn cho vừa nền, hạ thấp nền đá, mở gian giữa mặt trước và mặt sau làm cửa đi, nén ảnh bề mặt),
  lưu thành `assets/mo-hinh/tich-thien-am.glb` (1,5 MB, máy tính) và `assets/mo-hinh/tich-thien-am-nhe.glb` (0,35 MB, điện thoại);
  tải sau khi game chạy vài giây, chưa có file hoặc tải lỗi thì game hiện bản dựng tạm bằng khối. Tượng Phật, tháp Cửu phẩm liên hoa, trần, giếng trần và đèn trong am vẫn dựng bằng mã.
  Quan Âm Các (toà điện hai tầng mái trên đỉnh núi cuối vườn Quan Âm, bên phải chính điện, cửa nhìn xuống hồ sen và lối rừng trúc) dựng từ mô hình
  [Procedural asian architecture test 3](https://sketchfab.com/3d-models/procedural-asian-architecture-test-3-0384ffc832f44e979770b98a6d124f64) của ghostnoface,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (bỏ tấm trần, mở ba gian cửa, lan can và cửa thành tấm phẳng dán ảnh, giảm từ 429 nghìn xuống 133 nghìn tam giác, thu nhỏ ảnh bề mặt),
  lưu thành `assets/mo-hinh/quan-am-cac.glb` (2,3 MB, máy tính) và `assets/mo-hinh/quan-am-cac-nhe.glb` (1,1 MB, điện thoại);
  tải một bản sau khi game chạy vài giây, chưa có file hoặc tải lỗi thì game hiện bản dựng tạm bằng khối.
  Đàn cá trong hồ sen vườn sau (hồ thả đèn hoa đăng) dùng mô hình
  [Shiny Fish](https://sketchfab.com/3d-models/shiny-fish-e0bddbcafc5e48c097b40b4bada3811a) của GenEugene,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã giảm số mặt (407 nghìn xuống 3 000), thu nhỏ ảnh bề mặt và nắn thẳng thân để cá tự bơi,
  lưu thành `assets/mo-hinh/ca-vang.glb` (212 KB, máy tính) và `assets/mo-hinh/ca-vang-nhe.glb` (106 KB, điện thoại);
  tải một bản khi người chơi tới gần hồ, lỗi thì game dùng cá dựng bằng mã. Sóng nước, phản chiếu và vòng sóng trên hồ đều viết bằng mã.
  Đèn hoa đăng trên hồ là bông sen từ mô hình
  [Lotus Flower by Geometry Nodes](https://sketchfab.com/3d-models/lotus-flower-by-geometry-nodes-398b0f0eafe640a2a3dec98305a8e1c3) của Shiki,
  giấy phép [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) (**phi thương mại**: chỉ dùng được chừng nào trò chơi không có quảng cáo, không thu tiền, không nhận quyên góp),
  đã chỉnh sửa (giảm từ 1,23 triệu xuống 4 200 mặt, thêm màu cho cánh hoa),
  lưu thành `assets/mo-hinh/hoa-dang-sen.glb` (105 KB, máy tính) và `assets/mo-hinh/hoa-dang-sen-nhe.glb` (44 KB, điện thoại);
  tải một bản khi người chơi tới gần hồ, lỗi thì game dùng đèn dựng bằng mã.
  Lá sen, hoa sen, nụ và gương sen trong hồ lấy từ mô hình
  [Lotus](https://sketchfab.com/3d-models/lotus-a96bda0564d34674acc0431d32aad81a) của 寅虎 (yinhu),
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (tách cụm sen thành hoa, nụ, gương, lá; giảm từ 5,2 triệu mặt xuống còn vài nghìn; dựng lại nhị và cuống),
  lưu thành `assets/mo-hinh/sen-ho.glb` (95 KB, máy tính) và `assets/mo-hinh/sen-ho-nhe.glb` (75 KB, điện thoại);
  tải một bản khi người chơi tới gần hồ, lỗi thì game dùng sen dựng bằng mã. Sen trong hồ Cam Lồ ở vườn Quan Âm cũng dùng hai tệp này (hoa ngả trắng nhiều hơn).
  Tượng Quan Âm trên đảo giữa hồ sen dựng từ mô hình
  [Tsz Shan Monastery - Guan Yin Statue](https://sketchfab.com/3d-models/tsz-shan-monastery-guan-yin-statue-b9d823667b1e4bfb9b68e124ba4e28d9) của Patrick Kin Yu YOUNG
  (dữ liệu gốc của Chính quyền Đặc khu Hồng Kông), giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
  đã chỉnh sửa (bỏ toà đế, gộp đỉnh cho bề mặt mịn, làm rõ nếp áo, tô bóng khe nếp vào màu đỉnh),
  lưu thành `assets/mo-hinh/quan-am-ho.glb` (670 KB, máy tính) và `assets/mo-hinh/quan-am-ho-nhe.glb` (254 KB, điện thoại);
  tải một bản khi người chơi tới gần hồ, lỗi thì game dùng tượng dựng bằng mã.
  Đàn cá chép trong hồ sen vườn sau dùng mô hình
  [Fish-4K-BakeMaterialTest](https://sketchfab.com/3d-models/fish-4k-bakematerialtest-632d5b01bd914a7cbd2502acfd9127b1) của chiwei,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (bỏ cái đĩa, xoay thẳng thân, giảm từ 35 nghìn xuống 2 000 mặt, đổi ảnh màu gỗ thành ảnh xám để game tự tô màu cá chép từng con),
  lưu thành `assets/mo-hinh/ca-chep.glb` (138 KB, máy tính) và `assets/mo-hinh/ca-chep-nhe.glb` (52 KB, điện thoại);
  tải một bản khi người chơi tới gần hồ, lỗi thì game dùng cá dựng bằng mã.
  Mọi đèn đá trong chùa (sân trước, quanh các điện, hai đầu cầu, vườn sau, vườn tháp, sân Tàng Kinh Các) lấy từ mô hình
  [Japanese stone lanterns](https://sketchfab.com/3d-models/japanese-stone-lanterns-bc153f0de79442289c449141834703c0) của patrakeevasveta,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (lấy ba trong năm kiểu đèn, giảm số mặt, thu nhỏ ảnh bề mặt, chỉ giữ ảnh màu và ảnh ô cửa sáng),
  lưu thành `assets/mo-hinh/den-da.glb` (754 KB, máy tính) và `assets/mo-hinh/den-da-nhe.glb` (232 KB, điện thoại);
  tải một bản sau khi game chạy vài giây (máy bật tiết kiệm dữ liệu thì không tải), lỗi thì game dùng đèn dựng bằng mã. Đom đóm và sương mờ trên hồ viết bằng mã.
  Cây sồi và cây thông trong cảnh (cây quanh tường, cây đa đầu lối vào, cây bồ đề ở vườn sau, tùng, cây trong chậu) lấy từ hai mô hình
  [Oak trees pack (17var, LODs, seasons, gameready)](https://sketchfab.com/3d-models/oak-trees-pack-17var-lods-seasons-gameready-a5e4e64f9f1d4089bdcc6170a9333393) của LOLIPOP và
  [Pine Forest at Sunset](https://sketchfab.com/3d-models/pine-forest-at-sunset-bef89be6b189456095db79107045d726) của Jagobo,
  đều theo giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (chọn 9 dáng sồi, tách 5 cây thông khỏi cảnh rừng, bỏ nhánh nhỏ, giảm số mặt, thu nhỏ ảnh bề mặt),
  lưu thành `assets/mo-hinh/cay-soi.glb` (1,8 MB) và `assets/mo-hinh/cay-thong.glb` (0,8 MB) cho máy tính, `cay-soi-nhe.glb` (0,9 MB) và `cay-thong-nhe.glb` (0,3 MB) cho điện thoại;
  game tải một cặp sau khi chạy vài giây (máy bật tiết kiệm dữ liệu thì không tải); chưa có file hoặc tải lỗi thì game giữ cây dựng bằng mã.
  Cây treo dải lụa cầu an ở vườn sau là [Tree GN](https://sketchfab.com/3d-models/tree-gn-40da979cb23f492583ec89c4196cff4e) của TechArtBGN, giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/),
  đã chỉnh sửa (dời gốc thân, thêm một mức ít mặt, đổi lá trong mờ thành lá cắt theo alpha, chỉ giữ ảnh màu và thu nhỏ ảnh bề mặt),
  lưu thành `assets/mo-hinh/cay-binh-an.glb` (0,9 MB, máy tính) và `cay-binh-an-nhe.glb` (0,45 MB, điện thoại); tệp này lỗi thì cây trở lại dáng sồi.
  Cau, dừa, chuối, tre, hoa đại, mai, quất, phượng và bụi hoa vẫn dựng bằng mã.
  Trúc trong rừng trúc ở lối vào vườn Quan Âm lấy từ mô hình
  [Sagano Bamboo Forest](https://sketchfab.com/3d-models/sagano-bamboo-forest-bb3928c27f73482cab8810f21e821a6c) của Asadawut.Kaewma,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (tách sáu cây khỏi cảnh rừng, dựng lại thân thành ống tròn, lược bớt cụm lá, nâng sáng và ghép ảnh bề mặt, thu nhỏ),
  lưu thành `assets/mo-hinh/truc-sagano.glb` (170 KB, máy tính) và `assets/mo-hinh/truc-sagano-nhe.glb` (44 KB, điện thoại);
  game tải một bản sau khi chạy vài giây (máy bật tiết kiệm dữ liệu thì không tải), lỗi thì game giữ trúc dựng bằng mã. Tre ngoài tường, quanh làng và hai góc trúc ở vườn sau vẫn dựng bằng mã.
  Ảnh hàng rào cành tre hai bên lối rừng trúc (`assets/tuong/rao-truc.webp`, 40 KB) cũng cắt từ mô hình Sagano Bamboo Forest nói trên (CC BY 4.0, đã nâng sáng và thu nhỏ).
  Hai ngọn núi trong vườn Quan Âm (núi Quan Âm, nơi Quan Âm Các đứng trên đỉnh, và núi tháp nối với nó bằng một sống núi, nơi Bảo tháp Phổ Đà đứng) lấy từ mô hình quét địa hình
  [Mountain terrain - Haytor Dartmoor National Park](https://sketchfab.com/3d-models/mountain-terrain-haytor-dartmoor-national-park-6d15587128a5451d9e29d6b50061045e) của Chris Bibb,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (cắt hai mỏm đá, thu nhỏ, nắn thành núi cao 9 m và núi cao 18 m có sân phẳng trên đỉnh và máng bậc đá, đắp sống núi nối hai núi, mỗi núi giảm từ 1 triệu mặt xuống 30–36 nghìn, vẽ lại ảnh bề mặt 2048 px),
  lưu thành `assets/mo-hinh/nui-quan-am.glb` (591 KB, máy tính), `assets/mo-hinh/nui-quan-am-nhe.glb` (174 KB, điện thoại), `assets/mo-hinh/nui-thap.glb` (576 KB, máy tính) và `assets/mo-hinh/nui-thap-nhe.glb` (159 KB, điện thoại);
  game tải một bản sau khi chạy vài giây, chưa có file hoặc tải lỗi thì game vẽ núi bằng lưới độ cao có sẵn trong mã. Bậc đá, sân đỉnh, lan can và đèn đá trên núi dựng bằng mã.
  Hoa cỏ trong vườn Quan Âm (cúc trắng trên thảm cỏ và hai bên sườn núi, cúc dại ven lối, dương xỉ dưới rừng trúc và gốc cây, ba loài cỏ thuốc quanh hồ Cam Lồ, chín cây bách quanh sân đỉnh núi) lấy từ năm mô hình:
  [Daisy models pack (realistic, optimized)](https://sketchfab.com/3d-models/daisy-models-pack-realistic-optimized-0748471f99f2416a8b66b522c293720f) của LOLIPOP,
  [Daisies](https://sketchfab.com/3d-models/daisies-c914e2eb8bab46e0b60b891aa4b125fe) của evolveduk,
  [fern grass 01](https://sketchfab.com/3d-models/fern-grass-01-b0a96490483a48d2877d2ed8abc9e436) của POLYSCAN và
  [Low Poly Trees Free](https://sketchfab.com/3d-models/low-poly-trees-free-6a2952e0ebdd41fa93cefda6ae0a4102) của Nicholas-3D, đều theo giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/);
  [Dock, brookmint, valerian three medicinal plants](https://sketchfab.com/3d-models/dock-brookmint-valerian-three-medicinal-plants-4644464eb84d4c55a588a01a37413800) của LadyIReyna (chút chít, bạc hà nước, nữ lang)
  dùng giấy phép [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) (**phi thương mại**: phải gỡ hai tệp `co-thuoc.glb`, `co-thuoc-nhe.glb` nếu trò chơi có quảng cáo, thu tiền hoặc nhận quyên góp);
  cả năm đã chỉnh sửa (tách từng khóm, từng cây khỏi cảnh gốc, giảm số mặt, thêm mức nhìn xa, chỉnh màu và ghép ảnh bề mặt, chỉnh pháp tuyến, đổi cỡ ra mét),
  lưu thành `assets/mo-hinh/hoa-cuc.glb`, `hoa-cuc-dai.glb`, `duong-xi.glb`, `co-thuoc.glb`, `cay-bach.glb` (máy tính, tổng 1,2 MB) và năm tệp cùng tên thêm đuôi `-nhe` (điện thoại, tổng 0,7 MB);
  game tải lần lượt sau khi chạy vài giây (máy bật tiết kiệm dữ liệu thì không tải), tệp nào lỗi thì vườn chỉ thiếu loài ấy. Huệ trắng trong các luống vẫn dựng bằng mã.
  Liễu, đá, tịnh bình, đèn, ghế đá và các con vật nhỏ trong vườn Quan Âm lấy từ chín mô hình:
  [Willow](https://sketchfab.com/3d-models/willow-422de2372f3d46dfb314a0cd5da512fe) của evolveduk (bốn cây liễu quanh hồ Cam Lồ và cành dương liễu trong tịnh bình),
  [Rocks Set Stone Collection Scan](https://sketchfab.com/3d-models/rocks-set-stone-collection-scan-b45a40fd145c4b9ba7bc5351d344db17) của Pers Scans (đá trên đảo, trên mặt hồ, cạnh gốc liễu),
  [Stone Bench](https://sketchfab.com/3d-models/stone-bench-1337587058ba41ff8d70bdfc9dd04ec7) của Maria Canitrot (năm ghế đá),
  [Japanese Style Lantern](https://sketchfab.com/3d-models/japanese-style-lantern-bedd61104d3b458b93fe2c78874ae8e0) của Mizuchi Sensei (tám đèn lồng giấy quanh hồ; dấu triện đỏ trên đèn là dấu của tác giả, tác giả yêu cầu giữ),
  [Old Japanese Lamp : Andon](https://sketchfab.com/3d-models/old-japanese-lamp-andon-0f5cff9fb78b4657b26ddefff4e10fcf) của K (mười đèn thấp ở cửa rừng trúc và dọc lối rừng trúc) và
  [Cattail](https://sketchfab.com/3d-models/cattail-00cf5598ba274050b784b8a4beb00f03) của Hakujin (cỏ nến ven hồ), đều theo giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/);
  [1921.631 Water Ewer for Rituals (Kundika)](https://sketchfab.com/3d-models/1921631-water-ewer-for-rituals-kundika-f469d0ee3bd9496bb5297c803d4b1e0c) của Cleveland Museum of Art (tịnh bình bằng đồng, hiện vật bảo tàng),
  [Japanese Pond Turtle](https://sketchfab.com/3d-models/cc0-japanese-pond-turtle-b6377a0d28cf45349dda4945669e4ec1) (rùa) và
  [Common Tiger, Salatura genutia](https://sketchfab.com/3d-models/cc0-common-tiger-salatura-genutia-ea300256d9dc460b871dee878080fe7c) (bướm hổ vằn) của ffish.asia / floraZia.com
  thuộc phạm vi công cộng ([CC0](https://creativecommons.org/publicdomain/zero/1.0/));
  tất cả đã chỉnh sửa (giảm số mặt, bỏ khung xương và hoạt ảnh, thu nhỏ và nén ảnh bề mặt, đổi cỡ ra mét; con bướm chỉ lấy một ảnh chụp mặt lưng của mẫu quét làm đôi cánh),
  lưu thành `assets/mo-hinh/lieu.glb`, `da-canh.glb`, `tinh-binh.glb`, `ghe-da.glb`, `long-den.glb`, `den-andon.glb`, `co-nen.glb`, `rua.glb` (máy tính, tổng 2,7 MB),
  tám tệp cùng tên thêm đuôi `-nhe` (điện thoại, tổng 1,0 MB) và `assets/mo-hinh/buom-canh.webp` (30 KB);
  game tải lần lượt sau khi chạy vài giây (máy bật tiết kiệm dữ liệu thì không tải), tệp nào lỗi thì món ấy giữ bản dựng bằng mã (đá nổi, cỏ nến, rùa, bướm là phần thêm: lỗi thì không có).
  Bảo tháp Phổ Đà trên đỉnh núi tháp (ngọn núi thứ hai của vườn Quan Âm, sau Quan Âm Các, lên bằng chín đợt bậc đá dọc sống núi) là mô hình
  [Chinese Buddhist Pagoda](https://sketchfab.com/3d-models/chinese-buddhist-pagoda-c95a8214aa6147629d1442c02261d351) của Aaron Huo,
  giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); đã chỉnh sửa (bỏ nền đất và nền gạch của mô hình, gỡ bảy biển chữ Hán và đặt biển chữ Việt dựng trong game vào đúng chỗ ấy,
  bỏ các mặt khuất, giảm số mặt từ 501 369 xuống 80 855, gộp mười ảnh bề mặt thành ba ảnh nhỏ hơn, dựng bằng 0,32 cỡ mô hình gốc: thân tháp cao 24,7 m),
  lưu thành `assets/mo-hinh/thap-pho-da.glb` (máy tính, 5,0 MB) và `thap-pho-da-nhe.glb` (điện thoại, 33 878 mặt, 1,8 MB);
  game tải sau khi chạy vài giây, tệp lỗi thì giữ tháp tạm dựng bằng mã. Nền bát giác dưới tháp, toà sen dưới pho tượng và đèn lồng dưới các tầng mái dựng bằng mã; bậc đá, sân tháp, lan can và đèn đá thuộc phần núi tháp, cũng dựng bằng mã.
  Sư tử đá, cột rồng đá và các loài chim trong chùa lấy từ chín mô hình theo giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):
  [Stone Big Lion 01](https://sketchfab.com/3d-models/stone-big-lion-01-68e7b4db10214d12bf4ae6ec53bf1e4f) và
  [Stone Dragon Pillar 02](https://sketchfab.com/3d-models/stone-dragon-pillar-02-af12c8a1150a4e00add098e3e5f8d6ea) của Game industry veteran (đôi sư tử và đôi cột rồng ở sân chính điện, thay đôi sư tử đồng và đôi hoa biểu),
  [Snow goose Bird 3d model free](https://sketchfab.com/3d-models/snow-goose-bird-3d-model-free-d2719a2573c348379310eb27d55e9745) và
  [Northern cardinal Bird 3d model free](https://sketchfab.com/3d-models/northern-cardinal-bird-3d-model-free-5c7f1e2c718641c0bf139384082b5ae0) của iRahulRajput (ngỗng trắng trên hồ sen vườn sau và ao Long Trì; chim hồng y bay giữa các tán cây),
  [Whooping Crane – Flying Rigged Bird](https://sketchfab.com/3d-models/whooping-crane-flying-rigged-bird-c207f839b5ad4f8eb5605c166fe6d790) của Pigcraft (đàn hạc bay trên chùa),
  [Eurasian Robin ( Free download )](https://sketchfab.com/3d-models/eurasian-robin-free-download-1fe1c2ba2c854eaca7703cce3c296b57) của Nestaeric (chim cổ đỏ trên sân trước và bãi cỏ vườn sau),
  [LowPoly humming-bird animated](https://sketchfab.com/3d-models/lowpoly-humming-bird-animated-abc35c5c30fc44c282188c3065a6daf0) của alexi.smnd (chim ruồi bên khóm cúc vườn Quan Âm) và
  [phoenix bird](https://sketchfab.com/3d-models/phoenix-bird-844ba0cf144a413ea92c779f18912042) của NORBERTO-3D (phượng hoàng bay cao trên chùa) và
  [stork](https://sketchfab.com/3d-models/stork-224ec84e92424611a1ba9178b663be0b) của chernyi.r (ba đàn cò trắng bay vòng trên đồng, thay đàn cò tam giác dựng bằng mã; bỏ bọc vải cò ngậm ở mỏ);
  tất cả đã chỉnh sửa (giảm số mặt, bỏ hoạt ảnh và ảnh bề mặt không dùng, thu nhỏ và nén ảnh bề mặt, đổi cỡ ra mét; hạc, ngỗng, hồng y bỏ khung xương và vỗ cánh bằng chương trình, chân hạc duỗi về sau),
  lưu thành `assets/mo-hinh/su-tu-da.glb`, `cot-rong-da.glb`, `ngong-tuyet.glb`, `chim-hong-y.glb`, `hac-bay.glb`, `chim-co-do.glb`, `chim-ruoi.glb`, `phuong-hoang.glb`, `co-trang.glb` (máy tính, tổng 7,2 MB)
  và chín tệp cùng tên thêm đuôi `-nhe` (điện thoại, tổng 3,6 MB); game tải lần lượt sau khi chạy vài giây (máy bật tiết kiệm dữ liệu thì không tải, máy bật giảm chuyển động thì không tải các loài chỉ bay),
  tệp nào lỗi thì chùa chỉ thiếu loài ấy (tệp cò lỗi thì đàn cò tam giác cũ vẫn bay).
- Nhân vật người chơi chọn được ở màn chào và trong *Cài đặt* (10 nhân vật): hai mô hình
  [AI Generated - Ancient Chinese Scholar](https://sketchfab.com/3d-models/ai-generated-ancient-chinese-scholar-a75bd588c991496f96f05ef92a23d910) của OGL (GaryLim) và
  [Chinese dress with irregular hemline](https://sketchfab.com/3d-models/chinese-dress-with-irregular-hemline-9b53c1ae37a84c90ac6d112511fecaa6) của Style3D Meta,
  đều theo giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa (giảm từ 1,48 triệu và 256 nghìn mặt xuống khoảng 25 nghìn, bỏ phần khuất,
  vẽ lại thành một ảnh bề mặt 2048 px, gắn 12 xương để nhân vật đi, chắp tay, lạy, ngồi; thêm các màu áo bằng chương trình tô),
  lưu thành `assets/nhan-vat/thu-sinh.glb` (0,6 MB) và `assets/nhan-vat/thieu-nu.glb` (0,5 MB), ảnh nhỏ từng nhân vật ở `assets/nhan-vat/anh/`;
  file gốc không có xương và hoạt ảnh nên mọi cử động do game tính; chưa tải được mô hình thì game dùng nhân vật hoạt hình áo lam dựng bằng mã (vẫn là một lựa chọn trong danh sách).
  Khách hành hương AI cũng vẽ bằng hai mô hình này: bản nhẹ `thu-sinh-nhe.glb` và `thieu-nu-nhe.glb` (khoảng 7 nghìn mặt, 0,2 MB mỗi file), mỗi khách một thân,
  màu áo nhuộm theo màu áo của từng khách; máy bật tiết kiệm dữ liệu, máy yếu (tụt khung hình) hoặc tải lỗi thì khách giữ dáng hoạt hình cũ.
  Thêm tám mô hình người nữa, đều giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã chỉnh sửa cùng cách (giảm số mặt, bỏ phần khuất, vẽ lại ảnh bề mặt, gắn xương):
  [Female Older People](https://sketchfab.com/3d-models/female-older-people-e11baf74d2fb4ec7938c415c02c53c08) và
  [Male Older People](https://sketchfab.com/3d-models/male-older-people-e9affff312624b7fbb53ba89cf16e1f5) của Ob1to (cụ bà, cụ ông; mẫu cụ ông đã bỏ cây gậy),
  [A-Pose - Male Full Body 3D Scan](https://sketchfab.com/3d-models/a-pose-male-full-body-3d-scan-78c2d136f91c46a8a696d5bacfde2daf) của OverseerThuror (chàng trai áo nỉ),
  [Dreamy Starry Night sleeveless dress](https://sketchfab.com/3d-models/dreamy-starry-night-sleeveless-dress-f456aec7c1644681be3f71047b96676e) và
  [Red and black plaid Christmas suit](https://sketchfab.com/3d-models/red-and-black-plaid-christmas-suit-13ab49e2d1d2416ba84497cdaf08c44d) của Style3D Meta,
  [Ao Dai Hoa Van](https://sketchfab.com/3d-models/ao-dai-hoa-van-f292f0c690544f77af145ca74f9ca2b4) của Dung.Anh.Trieu,
  [Women's oversize raincoat](https://sketchfab.com/3d-models/womens-oversize-raincoat-a94ea598baeb46ec88626cf08725f2a5) của Ahmad Riazi,
  [Buddhist monk in orange robes](https://sketchfab.com/3d-models/buddhist-monk-in-orange-robes-579b84eaed8e42f4ba08d1be6100d8f3) của restore50.
  Bốn mẫu đầu (cụ bà, cụ ông, chàng trai, thiếu nữ đầm sao) cử động tay được nên người chơi cũng chọn được (`cu-ba.glb`, `cu-ong.glb`, `chang-trai.glb`, `dam-sao.glb`);
  bốn mẫu sau có tay dính vào thân trong mô hình nên chỉ dùng cho khách AI (đi lại, cúi lạy, ngồi; tay đứng yên), mẫu sư chỉ ngồi tụng kinh / thiền trong chính điện.
  Mỗi mẫu có một bản nhẹ `*-nhe.glb` (0,13 đến 0,35 MB) cho khách AI, tải dần sau hai mẫu gốc.
  Thêm bảy mẫu ngày 2026-12-01, chỉnh sửa cùng cách. Giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):
  ba bộ quần áo rời của Style3D CG, mặc lên người mẫu của các mô hình Style3D Meta ở trên:
  [New Chinese-style trumpet-sleeve top with skirt](https://sketchfab.com/3d-models/new-chinese-style-trumpet-sleeve-top-with-skirt-40bc897c41c24cdca52ad193b5c7a248) (áo hoa tay loe, váy đỏ; `ao-loe`),
  [White shirt black leather skirt outfit](https://sketchfab.com/3d-models/white-shirt-black-leather-skirt-outfit-9f9e3d05217a4f969cd08224ad0b0aee) (sơ mi trắng, váy da đen; `so-mi`) và
  [Pink Floral Cheongsam](https://sketchfab.com/3d-models/pink-floral-cheongsam-02e234d1a2104ce58dbc5feb5673048e) (sườn xám hồng hoa anh đào; `sen-hong`).
  Cùng giấy phép đó có [Female R EDECAN](https://sketchfab.com/3d-models/female-r-edecan-a9e0c9d5878b472a9762535c6b58ac61) của Casttelan2 (cô gái áo khoác đua; `ao-khoac`)
  và [Wong- 3D Character Model (Rigged)](https://sketchfab.com/3d-models/wong-3d-character-model-rigged-ab3eca7de3eb4ec38aaade89e73b4860) của davisthegamelord (quý ông gi-lê mũ nồi; `quy-ong`).
  [OldMan Ernest](https://sketchfab.com/3d-models/oldman-ernest-68e22cd993f044e491864ede8416a816) của grs (ông cụ áo len, đã bỏ cây gậy; `ong-kinh`)
  dùng giấy phép [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/): hai tệp `ong-kinh.glb` và `ong-kinh-nhe.glb` là bản đã chỉnh sửa nên **cũng theo CC BY-SA 4.0**.
  [Little Rebel](https://sketchfab.com/3d-models/little-rebel-da92b56d22444957b21184ab7b1e1731) của Natalija.Soto (cô gái tóc đỏ ba lô; `toc-do`)
  dùng giấy phép [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/) (**phi thương mại**: phải gỡ nếu trò chơi có quảng cáo, thu tiền hoặc nhận quyên góp).
  Sáu mẫu đầu chọn làm nhân vật được (31 lựa chọn, kể cả các màu áo); mẫu tóc đỏ có tay dính thân nên chỉ dùng cho khách AI.
  Tệp "Black Myth Wukong" chủ trò chơi đưa không dùng: đó là nhân vật lấy ra từ một trò chơi thương mại, không có giấy phép dùng lại hợp lệ.
- Cõi U Minh chín tầng địa ngục (17/12/2026, `src/19-dia-nguc.js`): quỷ quái và cảnh vật là 23 mô hình trong bộ sưu tập Sketchfab "Dia tang vuong bo tat" chủ chùa đưa,
  đã chỉnh sửa cho vừa trò chơi (giảm số mặt, thu nhỏ ảnh bề mặt sang WebP, đổi cỡ, quay mặt, bỏ hoạt ảnh tấn công; bỏ lá và đất dưới gốc cây; kéo giãn địa hình),
  lưu trong `assets/mo-hinh/` (bản `-nhe` cho điện thoại). Giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/):
  chó ngục — [Hellhound](https://sketchfab.com/3d-models/hellhound-2b661389de024343b17cab26e75c108f) của Kolbaca (`quy-cho-nguc`);
  trâu lửa — [FLAME BULL // The Infernal Beast](https://sketchfab.com/3d-models/flame-bull-the-infernal-beast-0f6ac3ada7e648c7b727ba22c67bb684) của Atahan3D (`quy-trau-lua`, thêm ảnh phát sáng lấy từ các vết nứt lửa trong ảnh màu);
  quỷ ba đầu — [Three-headed Beast](https://sketchfab.com/3d-models/three-headed-beast-739953b21079401ca3ef56f2b014c7a0) của Chenchanchong (`quy-ba-dau`, tư thế nghỉ ép thành hình tĩnh);
  mắt quỷ — [Eyebeast - Animated](https://sketchfab.com/3d-models/eyebeast-animated-b458af2e4e6f4c61849ad4e1d69e89b1) của nodoxi (`quy-mat`);
  dơi quỷ — [Bat Attack](https://sketchfab.com/3d-models/bat-attack-c6abf0e73f904f959522f7d9da6891a7) của LostBoyz2078 (`quy-doi`);
  quỷ dung nham — [lava monster](https://sketchfab.com/3d-models/lava-monster-2e2a1eac6f834857af5347a0662b075d) của Satwik.Bandi (`quy-dung-nham`);
  người cây — [Treeman](https://sketchfab.com/3d-models/treeman-e3a094316a8c4820a94d271afffe497c) của DJMaesen (`quy-cay`);
  quỷ canh thành — [GORETHRAX // The Infernal Three- Headed Hound](https://sketchfab.com/3d-models/gorethrax-the-infernal-three-headed-hound-90f3e2338d6f41b8a94f376fbc3db3e4) của Atahan3D (`quy-canh-thanh`);
  dơi một mắt — [Eye Bat Creature](https://sketchfab.com/3d-models/eye-bat-creature-a8be08606f7b42c494aee0c2ded6d697) của Voodoodoo (`quy-doi-mat`);
  đấu trường lửa tầng năm và đài lửa đen tầng tám — [Hell arena](https://sketchfab.com/3d-models/hell-arena-14b8a6e3cba342f5a952ca5488180489) và [HELL ARENA](https://sketchfab.com/3d-models/hell-arena-9db7838c98ab4ae5a6a783dda03115eb) của 3DMAN (`dau-truong-lua`, `dau-truong-den`);
  cây chết — [3 English Oak Set (Quercus Robur) *Updated](https://sketchfab.com/3d-models/3-english-oak-set-quercus-robur-updated-750fac732a8c453e9dd748f1396275fa) của yag1z (đã xoá lá; `cay-soi-chet-nhe`),
  [Tree](https://sketchfab.com/3d-models/tree-c25e5fc2bfa54d24a165a8a207c0a6d7), [Tree Scan Free](https://sketchfab.com/3d-models/tree-scan-free-5f669cbd4a624c648e1bbc1598086a60) và [Free Tree fullsize photogrammetry scan 2 Draft](https://sketchfab.com/3d-models/free-tree-fullsize-photogrammetry-scan-2-draft-fabc5ef137854b369152062b59444159) của Epic_Tree_Store
  (`cay-kho-lon-nhe`, `cay-quet-1-nhe`, `cay-quet-2-nhe`), [Old Tree With Vine 3d model free](https://sketchfab.com/3d-models/old-tree-with-vine-3d-model-free-7d883d233be94b1f8569d489baa4c9bf) và [Rootbound Majesty Tree Free](https://sketchfab.com/3d-models/rootbound-majesty-tree-free-f55b7b6e55664368af78990594b06b00) của iGauravRajput
  (`cay-gia-day-leo-nhe`, `cay-re-co-nhe`); khối đá lớn trên vành núi — [Stone Rock(part11)](https://sketchfab.com/3d-models/stone-rockpart11-a2acbcb6b767467483459be6ccaa4534) của YN14R (`da-nui-nhe`, đã bỏ cây);
  núi nền ngoài vành — [Rocky hell terrain](https://sketchfab.com/3d-models/rocky-hell-terrain-6a4c6f4bd2f24cb1a3f63adf426b2774) của Nicothin (`nui-dia-nguc-nhe`);
  vân dung nham — [Lava](https://sketchfab.com/3d-models/lava-845ca6b3b5854b19b69db54e1a840b0b) của Beccasaurus (`dung-nham-mau.webp`).
  Ba mô hình của ArachnoBoy dùng giấy phép **phi thương mại** (phải gỡ nếu trò chơi có quảng cáo, thu tiền hoặc nhận quyên góp):
  bọ rừng quỷ — [Forest Monster Beetle](https://sketchfab.com/3d-models/forest-monster-beetle-83d36d4a6d20450c80224ad825393d17) ([CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/), `quy-bo-rung`);
  ong quỷ — [Stealth Wasp 2.0](https://sketchfab.com/3d-models/stealth-wasp-20-ff8037fd20e746679a1016b58d561cb3) và nhện mắt quỷ — [Arachnoseeker](https://sketchfab.com/3d-models/arachnoseeker-c194bb09ab064109a009027f29eaf614)
  ([CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/), `quy-ong`, `quy-nhen-mat`: hoạt ảnh tấn công thay bằng hoạt ảnh bay, đi êm; các tệp đã chỉnh sửa này **cũng theo CC BY-NC-SA 4.0**).
  Tám mô hình khác trong bộ sưu tập không dùng (lấy từ trò chơi của hãng khác hoặc giấy phép Sketchfab Standard); ba mô hình địa hình, dung nham (Lava Chunk, FREE Lava Zone Vulcan,
  FREE Lava Zone Environment) đã tải và chuyển nhưng không đưa vào trò chơi. Tệp nào lỗi thì chỗ ấy giữ hình dựng bằng mã
  (quỷ, cây khô, vòng đá đấu trường) hoặc để trống (núi nền, khối đá). Công cụ chuyển tệp: tests-local/dia-nguc-tools.
- Bầu trời, bề mặt, dáng đi (2026-11-29), đều giấy phép [CC0](https://creativecommons.org/publicdomain/zero/1.0/) (dùng tự do; game vẫn ghi nguồn trong *Cài đặt*):
  bầu trời hoàng hôn → đêm là bốn ảnh trời 360° bản "Pure Sky" của [Poly Haven](https://polyhaven.com/hdris/skies) — Evening Road 01 (Jarod Guest, Sergej Majboroda),
  Belfast Sunset (Greg Zaal, Dimitrios Savva, Jarod Guest), Qwantani Dusk 2 và Qwantani Night (Greg Zaal, Jarod Guest) — đã xoay cho khớp hướng mặt trời, chỉnh màu theo giờ trong game,
  lưu ở `assets/troi/` (0,65 MB máy tính, 0,18 MB điện thoại); mái ngói, gỗ, tường vữa, đá, cỏ, sân lát và lối đi dùng ảnh của [ambientCG](https://ambientcg.com/)
  (Roofing Tiles 002, Wood 062, Painted Plaster 018, Concrete 035, Grass 004, Tiles 143, Tiles 084; rêu phong trên đá và đèn đá: Moss 003, từ 11/12/2026), đã đổi thành ảnh độ chi tiết phủ lên màu cũ hoặc kéo màu về màu cũ,
  lưu ở `assets/be-mat/` (2,1 MB máy tính, 0,57 MB điện thoại); dáng đi (đùi, gối, vặn vai, vung tay) và nhịp thở khi đứng lấy số đo từ thư viện động tác
  [Universal Animation Library](https://quaternius.com/packs/universalanimationlibrary.html) của Quaternius (chỉ là bảng số trong mã, không thêm file).
  Ảnh tải sau khi game chạy vài giây; máy bật tiết kiệm dữ liệu hoặc tải lỗi thì giữ trời vẽ bằng mã và màu phẳng như cũ. Núi xa dựng lại bằng mã (sườn, khe, đỉnh) thay cho các khối chóp.
- Hậu kỳ trong chính điện: khử răng cưa MSAA, GTAO, bloom, đường cong màu mềm; tự hạ mức trên máy yếu
  hoặc khi trình duyệt không hỗ trợ, và vẫn chạy ở chế độ vẽ thường nếu phần phụ trợ không tải được.
- Yêu cầu trình duyệt: Chrome / Edge 89+, Safari 16.4+, Firefox 108+ (cần import map và WebGL2).
- Chế độ đi chùa chung dùng [Trystero](https://github.com/dmotz/trystero) 0.26.0 (MIT) tải từ jsDelivr khi công tắc đang bật (bật sẵn trên trang
  công khai, nên mỗi người vào chùa tải thêm khoảng 70 kB trừ khi đã tắt; bản chạy ngay trên máy tắt sẵn);
  đây là một trong hai ngoại lệ của luật "không tài sản ngoài" (ngoại lệ kia là các file mô hình 3D trong thư mục `assets/`). Cần trang chạy qua https (GitHub Pages có sẵn) hoặc localhost. Hai người sau
  mạng khắt khe (NAT đối xứng, thường gặp ở 4G/5G) chỉ nối được qua máy chủ chuyển tiếp TURN, khai trong `TURN_SERVERS`
  (`src/22-di-chua-chung.js`, cách khai ở `HUONG-DAN-CONG-KHAI.md`); khi danh sách còn trống họ không nối thẳng được với nhau, nên từ 2026-12-03
  mọi người còn ở chung một "thế giới" đi qua ba trạm chuyển tin MQTT công cộng trên WebSocket bảo mật (`TRAM` trong `src/22-di-chua-chung.js`, khách
  MQTT viết tay trong `src/21-tram-chuyen-tin.js`, không thêm thư viện): máy nào mở được trang web là thấy mọi người, kể cả khi không nối thẳng được,
  không có WebRTC hay không tải được Trystero; chỉ giọng nói trong nhóm là vẫn cần nối thẳng (hoặc TURN). Bản chạy ngay trên máy dùng một thế giới thử
  riêng qua trạm, không lẫn với người chơi trên trang công khai. Dữ liệu qua
  máy chủ chuyển tiếp vẫn mã hoá; máy chủ đó thấy IP của mọi người đang nối. Dòng "Chi tiết kết nối" trong *Cài đặt* cho biết có bao nhiêu
  người nối qua máy chủ chuyển tiếp. Hai người thường
  thấy nhau sau vài giây, có lúc tới nửa phút. Giọng nói dùng chính phần media của Trystero (WebRTC) và Web Audio của trình duyệt, không thêm thư viện nào; trình duyệt chỉ cho dùng micro ở trang https hoặc localhost, và trong trình duyệt của Zalo / Messenger / Facebook thì chưa dùng được micro. Khi hai máy không nối thẳng được, giọng nói đi qua cùng máy chủ chuyển tiếp TURN như dữ liệu, nhưng chỉ khi chủ trò chơi đã khai `TURN_SERVERS` (vẫn mã hoá đầu-cuối, máy chủ không nghe được); chưa khai thì hai máy như vậy không nghe được nhau.

## Chạy trên máy

Mở `index.html` bằng trình duyệt (cần mạng để tải Three.js), hoặc phát thư mục bằng một máy chủ tĩnh bất kỳ.
Sau khi sửa mã trong `src/`, chạy:

```bash
node build.js
```

## Tài liệu

- `src/API.md` — kiến trúc, các module và hợp đồng giữa chúng.
- `src/AREA2.md` — khu chính điện: bố cục, máy quay, ban thờ.
- `HUONG-DAN-CONG-KHAI.md` — cách đưa trò chơi lên mạng và cập nhật.

Mã nguồn được công khai để tham khảo. Mọi quyền khác thuộc về tác giả.
