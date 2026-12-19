product.md: Website Tìm kiếm quán ăn (TROPICAL FOOD)

Tài liệu này là căn cứ duy nhất để xây dựng website. Chỉ làm theo những gì ghi ở đây. Chỗ nào ghi "CHƯA CÓ" thì phải hỏi nhóm trước khi làm, không tự đoán.

1. Tổng quan
Tên dự án: Tìm kiếm quán ăn.
Tên hiển thị trên logo và tiêu đề trang: "TROPICAL FOOD" (thay cho tên "APPPKL" trong wireframe cũ).
Chủ đề: tìm quán ăn phù hợp nhu cầu, xem đánh giá, tìm đường đến quán, quay vòng quay chọn món "Hôm nay ăn gì" và cùng nhóm bạn quẹt thẻ chọn món.
Người dùng mục tiêu: CHƯA CÓ, nhóm cần bổ sung.
Mục tiêu website:
Giúp người dùng tìm quán ăn phù hợp với nhu cầu và túi tiền.
Cho người dùng xem đánh giá chi tiết của người đi trước và tìm đường đến quán.
Giúp cả nhóm hết cãi nhau "ăn gì đây".
2. Công nghệ và quy ước
Công nghệ (cố định, không được đổi): HTML, CSS, JavaScript thuần. KHÔNG dùng framework. Dữ liệu lưu bằng localStorage. Không có máy chủ.
Cấu trúc thư mục đề xuất:
  /
  ├── index.html                 (Trang chủ)
  ├── pages/
  │   ├── result.html            (Trang 1: Kết quả vòng quay)
  │   ├── restaurants.html       (Trang 2: Danh sách quán, tìm kiếm, bộ lọc)
  │   ├── restaurant-detail.html (Trang 3: Chi tiết quán)
  │   ├── account.html           (Trang 4: Tài khoản và địa chỉ)
  │   └── tinder.html            (Trang 5: Tinder chọn món)
  ├── css/
  │   ├── style.css              (kiểu chung)
  │   └── (mỗi trang một file css riêng nếu cần)
  ├── js/
  │   ├── nav.js                 (thanh điều hướng chung)
  │   ├── storage.js             (đọc/ghi localStorage)
  │   ├── tinder.js              (Tinder chọn món)
  │   └── (mỗi tính năng khác một file js riêng)
  ├── data/
  │   └── restaurants.js         (dữ liệu quán mẫu)
  ├── assets/images/             (logo-on-light.png, logo-on-dark.png, logo-icon.png, favicon.png)
  └── docs/wireframes/           (ảnh wireframe của nhóm, gồm tinder-chon-mon.png)
Tên file, tên biến, tên hàm, class CSS: viết bằng tiếng Anh. Nội dung hiển thị cho người dùng: tiếng Việt.
Tên các file trang ở trên là tạm thời, nhóm chốt khi xác nhận sitemap.
Dữ liệu quán ăn (data/restaurants.js)
Dữ liệu lưu trong một file JavaScript, dùng chung cho tìm kiếm, vòng quay, trợ lý AI và Tinder. Không có máy chủ.
Số lượng tối thiểu (đề xuất, nhóm đổi được): 30 quán, đủ để gợi ý phong phú. Mỗi loại hình (Món Việt, Đồ nướng, Trà sữa, Đồ uống...) có ít nhất 5 quán. Mỗi món/ô trên vòng quay có ít nhất 3 quán liên quan. Mỗi mức ngân sách (Dưới 200k, Dưới 500k, Dưới 1 triệu) có ít nhất 5 quán phù hợp.
Mỗi quán gồm các trường: id, name, category (loại hình), dishType (loại món, dùng để khớp với món quay được), area (khu vực), priceMin và priceMax (khoảng giá, đơn vị đồng), address, openHours, phone, rating, reviewCount, image, menu (danh sách món: tên, giá, ảnh), distanceKm (khoảng cách mẫu), lat và lng (tọa độ vĩ độ, kinh độ của quán), tags.
Trường tags dùng cho trợ lý AI, ví dụ: món nóng, món lạnh, hợp trời mưa, hợp trời nắng, hợp trời lạnh, hợp khi buồn, hợp khi stress, hợp khi vui, hợp cuối tháng (giá rẻ).
Dữ liệu Kiro tạo ra là DỮ LIỆU MẪU, phải ghi rõ trong file là "dữ liệu mẫu, không phải quán thật". Không dùng tên quán, địa chỉ, số điện thoại của quán có thật khi chưa có thông tin từ nhóm. Quán thật nhóm tự bổ sung sau: CHƯA CÓ.
Khi thêm quán mới, giữ đúng cấu trúc trên để mọi tính năng dùng được ngay. Không sửa tính năng khác.
3. Phong cách giao diện
Cảm giác chung: trẻ trung, ấm áp, dễ sử dụng.
Màu chủ đạo: đỏ, trắng, vàng.
Đỏ lấy từ logo: 
#D1381A (nhóm xác nhận).
Trắng: 
#FFFFFF.
Vàng: mã HEX CHƯA CÓ, nhóm cần bổ sung. Chưa có thì hỏi nhóm trước khi tô màu vàng.
Xanh navy của logo: 
#37415C (chỉ dùng cho chữ hoặc viền khi cần).
Font chữ: Noto Sans (tiêu đề và nội dung).
Logo: dùng đúng các file trong assets/images/, không tự vẽ lại hay đổi màu logo.
logo-on-light.png: chữ đỏ, dùng trên nền sáng.
logo-on-dark.png: chữ trắng, dùng trên nền tối.
logo-icon.png: biểu tượng thìa, không có chữ.
favicon.png: biểu tượng tab trình duyệt.
Website tham khảo: https://www.foody.vn/ (lý do của nhóm: giao diện rất dễ sử dụng và nhiều tiện ích hay).
Wireframe chỉ là bố cục. Không tự thêm hiệu ứng, ảnh hay màu ngoài phong cách trên.
4. Sitemap và từng trang

Sitemap: Trang chủ → Trang 1 (Kết quả vòng quay) | Trang 2 (Danh sách quán) | Trang 3 (Chi tiết quán) | Trang 4 (Tài khoản) | Trang 5 (Tinder chọn món).

Phiếu quy định tối đa 5 trang chính. Với Trang chủ, website hiện có 6 trang. Nhóm cần xác nhận giữ nguyên hay gộp Trang 5 vào trang khác.
Phiếu để trống tên và bố cục Trang 2, 3, 4. Bố cục các trang này lấy từ ảnh wireframe nhóm gửi kèm. Nhóm cần xác nhận.
Thanh điều hướng chung (mọi trang)
Đặt ở đầu trang, giống nhau trên mọi trang, luôn có đường về Trang chủ.
Logo "TROPICAL FOOD" bên trái (logo-on-light.png trên nền sáng, logo-on-dark.png trên nền tối). Bấm vào logo thì về Trang chủ.
Các mục menu đặt bên phải hoặc dưới logo. Danh sách mục menu: CHƯA CÓ, nhóm cần bổ sung. Khối "Khám phá" ở Trang chủ có 5 mục: Giao hàng, Gần nhất, Quán ăn, Đánh giá, Khuyến mãi. Thêm một mục dẫn tới Trang 5 (Tinder chọn món).
Mọi trang dùng favicon.png làm biểu tượng tab và đặt tiêu đề trang có tên "TROPICAL FOOD".
Chân trang: CHƯA CÓ.
Trang chủ (index.html)
Mục đích: hiển thị những quán ăn ngon, có đánh giá tốt; cho người dùng tìm kiếm quán; đi tới vòng quay.
Thành phần: logo, dòng giới thiệu, thanh tìm kiếm quán ăn, khối "Khám phá", khối "Hôm nay ăn gì" (3 nút ngân sách và vòng quay), danh sách quán ăn ngon/đánh giá tốt kèm đánh giá.
Bố cục từ trên xuống:
Thanh điều hướng chung.
Logo "TROPICAL FOOD" cỡ lớn, căn giữa (logo-on-light.png).
Dòng chữ "Món ngon hôm nay ......" bên dưới, căn trái (nội dung sau dấu chấm: CHƯA CÓ).
Hai khối bo góc nền xám nằm cạnh nhau.
Khối trái: tiêu đề "Khám phá" và danh sách 5 mục (Giao hàng, Gần nhất, Quán ăn, Đánh giá, Khuyến mãi).
Khối phải: tiêu đề "Hôm nay ăn gì", 3 nút chọn ngân sách (Dưới 200k, Dưới 500k, Dưới 1 triệu) và hình vòng quay có mũi tên đỏ chỉ ở trên cùng. Vị trí 3 nút so với vòng quay: CHƯA CÓ, nhóm cần bổ sung.
Thanh tìm kiếm quán ăn: có trong phiếu nhưng wireframe chưa vẽ, vị trí CHƯA CÓ.
Danh sách quán ăn ngon/đánh giá tốt: có trong phiếu nhưng wireframe chưa vẽ, vị trí CHƯA CÓ.
Trang 1: Kết quả vòng quay (result.html)
Mục đích: sau khi quay vòng quay, hiện đúng món vừa quay được và chỉ liệt kê các quán ăn, món ăn liên quan tới món đó (ví dụ quay ra "cơm" thì chỉ hiện quán, món cơm).
Quy tắc kết quả quay: món hiện ở tiêu đề "Kết quả món ăn hôm nay là" phải đúng ô mà mũi tên chỉ vào. Hệ thống KHÔNG được tự ý đổi, thay thế hoặc quay lại món khác, kể cả khi ít quán hoặc không có quán phù hợp.
Thành phần: vòng quay, tiêu đề kết quả, khung AI gợi ý, danh sách quán và món liên quan, 5 ngôi sao.
Bố cục (theo wireframe, chia hai cột):
Thanh điều hướng chung.
Cột trái: vòng quay lớn, mũi tên đỏ chỉ ở trên cùng.
Cột phải, trên cùng: tiêu đề đậm "Kết quả món ăn hôm nay là" kèm tên món vừa quay.
Cột phải, giữa: khung bo góc nền xám xanh có dòng "AI gợi ý các quán ăn ngon, gần đây", biểu tượng ghim vị trí, hai bong bóng chat và hình robot.
Cột phải, dưới khung: hàng 5 ngôi sao (đánh giá quán).
Các nhãn (tên món) trên vòng quay: CHƯA CÓ, nhóm cần bổ sung.
Trang 2: Danh sách quán, tìm kiếm và bộ lọc (restaurants.html)
Mục đích: tìm và lọc quán ăn theo nhu cầu và túi tiền.
Thành phần (theo ảnh wireframe): thanh tìm kiếm có biểu tượng kính lúp và nút bộ lọc; ô chọn "Danh mục"; ô chọn "Khoảng giá"; nút khoảng giá (< 50k, 50k - 100k, > 100k); nút loại hình (Tất cả, Món Việt, Đồ nướng, Trà sữa); nút "Quán ngon gần tôi"; danh sách thẻ quán.
Bố cục từ trên xuống:
Thanh điều hướng chung.
Thanh tìm kiếm ("Tìm quán, món ăn...") và nút bộ lọc bên phải. Ngay dưới là nút "Quán ngon gần tôi" (tính năng 9). Vị trí chính xác của nút: CHƯA CÓ, nhóm cần bổ sung.
Hàng 2 ô chọn: Danh mục, Khoảng giá.
Hàng nút khoảng giá.
Hàng nút loại hình, nút "Tất cả" được chọn mặc định.
Danh sách thẻ quán xếp dọc: ảnh bên trái; bên phải là tên quán, số sao (số đánh giá), khoảng giá, nhãn loại hình.
Lọc theo "khu vực": có trong phiếu nhưng ảnh chưa vẽ, vị trí CHƯA CÓ.
Trang 3: Chi tiết quán (restaurant-detail.html)
Mục đích: cung cấp đủ thông tin để người dùng quyết định đến quán.
Thành phần: nút quay lại, ảnh quán, tên quán, số sao, số đánh giá, khoảng giá, 3 tab (Thực đơn, Đánh giá, Thông tin), danh sách món, khu đánh giá/bình luận, địa chỉ, giờ mở cửa, số điện thoại, nút chỉ đường.
Bố cục từ trên xuống:
Thanh điều hướng chung (có nút quay lại).
Ảnh lớn của quán.
Tên quán, số sao (số đánh giá), khoảng giá.
Hàng 3 tab: Thực đơn | Đánh giá | Thông tin. Tab "Thực đơn" mở mặc định.
Tab Thực đơn: danh sách món (ảnh nhỏ bên trái, tên món và giá bên phải).
Tab Đánh giá: danh sách bình luận và form viết đánh giá. Vị trí form: CHƯA CÓ.
Tab Thông tin: địa chỉ, giờ mở cửa, số điện thoại, khoảng giá, nút "Chỉ đường".
Ảnh wireframe có dòng "30 phút", "Giao hàng" và nút dấu cộng cạnh mỗi món. Phiếu không có tính năng đặt hàng nên KHÔNG làm các thành phần này, chờ nhóm xác nhận.
Trang 4: Tài khoản và địa chỉ (account.html)
Mục đích: lưu thông tin người dùng, sổ địa chỉ, xem lại lịch sử đơn hàng.
Thành phần: khối thông tin người dùng (ảnh đại diện, tên, email), menu 3 mục (Thông tin cá nhân, Sổ địa chỉ, Lịch sử đơn hàng), danh sách địa chỉ, nút thêm địa chỉ (dấu +).
Bố cục từ trên xuống:
Thanh điều hướng chung.
Khối thông tin: ảnh đại diện, tên, email.
Danh sách 3 mục, mỗi mục có mũi tên bên phải.
Màn Sổ địa chỉ: tiêu đề "Sổ địa chỉ", nút "+" góc phải; danh sách địa chỉ (Nhà, Cơ quan, Khác), mỗi dòng có nút tròn chọn địa chỉ mặc định.
Ảnh có thanh menu dưới cùng (Trang chủ, Khám phá, Đơn hàng, Tài khoản) khác với thanh điều hướng chung. Dùng thanh điều hướng chung, chờ nhóm xác nhận.
Trang 5: Tinder chọn món (tinder.html)
Mục đích: cả nhóm cùng quẹt thẻ chọn món, hệ thống tìm món cả nhóm đều thích để hết cãi nhau "ăn gì đây".
Thành phần: thanh điều hướng chung, tiêu đề "Tinder Chọn Món", số người trong nhóm, thẻ món ăn, nút X, nút trái tim, màn MATCH, danh sách món đã chọn.
Bố cục từ trên xuống (theo ảnh docs/wireframes/tinder-chon-mon.png):
Thanh điều hướng chung.
Tiêu đề "Tinder Chọn Món" và dòng "Nhóm của bạn (N người)".
Một thẻ món lớn ở giữa: ảnh món, tên món, giá tiền.
Hai nút tròn bên dưới thẻ: nút X (không thích) bên trái, nút trái tim (thích) bên phải. Quẹt thẻ sang trái = không thích, sang phải = thích.
Màn "MATCH!" khi cả nhóm đều thích một món: chữ "Cả nhóm đều thích!" và nút "Xem thực đơn quán".
Màn "Món đã chọn": danh sách món cả nhóm thích, mỗi món ghi "(N/N người thích)".
Nút "Đặt món ngay" trong ảnh: KHÔNG làm vì phiếu không có chức năng đặt hàng.
5. Tính năng

Cột "Nằm ở trang" của phiếu để trống. Trang ghi bên dưới suy ra từ wireframe và ảnh, nhóm cần xác nhận.

Must-have
Tìm kiếm và bộ lọc đa tiêu chí
Trang: Trang 2 (thanh tìm kiếm cũng có ở Trang chủ).
Người dùng: gõ tên món/tên quán; chọn khu vực, khoảng giá, loại hình quán.
Hệ thống: danh sách quán đổi theo từ khóa và bộ lọc đã chọn; không có kết quả thì hiện thông báo "Không tìm thấy quán phù hợp".
Xong khi: gõ từ khóa hoặc chọn bộ lọc thì danh sách đổi đúng; chọn nhiều bộ lọc cùng lúc cho kết quả đúng; bỏ lọc thì quay về danh sách đầy đủ.
Trang thông tin chi tiết quán ăn
Trang: Trang 3.
Người dùng: bấm vào một quán ở danh sách.
Hệ thống: mở trang chi tiết đúng quán đã bấm, hiện địa chỉ, giờ mở cửa, thực đơn, khoảng giá, số điện thoại.
Xong khi: mỗi quán trong danh sách mở được trang chi tiết với đủ 5 thông tin trên và đúng dữ liệu của quán đó.
Hệ thống đánh giá và bình luận (rating, review kèm hình ảnh)
Trang: Trang 3 (tab Đánh giá).
Người dùng: chọn số sao, viết bình luận, đính kèm hình ảnh, bấm gửi.
Hệ thống: lưu vào localStorage, hiện bình luận mới trong danh sách, cập nhật số sao trung bình và số đánh giá của quán.
Xong khi: gửi đánh giá xong thì hiện ngay; tải lại trang vẫn còn; không chọn sao hoặc để trống bình luận thì báo lỗi, không lưu.
Giới hạn: localStorage chứa được ít dữ liệu nên cần giới hạn số lượng và dung lượng ảnh. Chưa đăng nhập thì đánh giá chỉ hiện trên máy này.
Quản lý tài khoản và địa chỉ
Trang: Trang 4.
Người dùng: nhập/sửa thông tin cá nhân; thêm, sửa, xóa, chọn địa chỉ mặc định; xem lịch sử đơn hàng.
Hệ thống: lưu vào localStorage và hiển thị lại khi mở trang.
Xong khi: thêm địa chỉ xong thì hiện trong sổ địa chỉ, tải lại trang vẫn còn, chọn mặc định thì chỉ một địa chỉ được chọn.
Lưu ý: "lịch sử đơn hàng" chưa rõ, nhóm cần giải thích (phiếu không có chức năng đặt hàng). Chưa làm phần này cho đến khi nhóm xác nhận.
Nice-to-have
Vòng quay ngẫu nhiên "Hôm nay ăn gì?"
Trang: Trang chủ (khối "Hôm nay ăn gì") và Trang 1.
Người dùng: chọn ngân sách trước khi quay (Dưới 200k, Dưới 500k, Dưới 1 triệu), rồi bấm quay vòng quay. Có thể chọn thêm bộ lọc khác nếu có.
Hệ thống: vòng quay xoay rồi dừng ở một ô hoàn toàn ngẫu nhiên, chuyển sang/hiện kết quả ở Trang 1.
Mỗi lần bấm quay, chọn kết quả bằng số ngẫu nhiên mới (Math.random hoặc crypto.getRandomValues). Mọi ô có xác suất bằng nhau.
KHÔNG sắp xếp sẵn kết quả: không đặt trước thứ tự, không xoay vòng lần lượt, không chia trọng số, không tránh lặp lại món vừa quay, không dựa vào lần quay trước, ngân sách, quán có sẵn hay bất kỳ điều kiện nào khác để chọn ô.
Ngân sách và bộ lọc chỉ lọc danh sách quán sau khi đã quay, không ảnh hưởng ô nào được chọn.
Góc dừng của vòng quay phải khớp đúng ô được chọn (mũi tên chỉ vào ô nào thì kết quả là ô đó).
Kết quả giữ nguyên đúng món vừa quay.
Danh sách bên dưới chỉ gồm quán ăn, món ăn liên quan tới món đó (có tên món hoặc thuộc loại món đó trong dữ liệu quán).
Không có quán nào liên quan thì hiện thông báo "Chưa có quán nào cho món này", không đổi sang món khác.
Xong khi:
Mỗi lần quay cho kết quả ngẫu nhiên thuộc các ô trên vòng và có thể quay lại. Quay thử nhiều lần (ví dụ 50 lần) thì các ô xuất hiện không theo thứ tự cố định và không có ô nào bị bỏ qua hay chiếm hết.
Kết quả hiện đúng ô mũi tên chỉ vào và không bị đổi sau đó.
Mọi quán, món trong danh sách đều liên quan tới món đã quay, không lẫn món khác.
Chọn mức ngân sách nào thì quán, món gợi ý ở Trang 1 có giá nằm trong mức đó; chưa chọn ngân sách thì không lọc theo giá.
Ngân sách chỉ lọc danh sách quán, món theo giá, KHÔNG làm đổi món đã quay.
Ngân sách tính theo cả bữa ăn hay theo từng người: CHƯA CÓ, nhóm cần bổ sung.
Phiếu mô tả vòng quay chọn "quán ăn", còn luồng người dùng mô tả vòng quay chọn "món" rồi gợi ý quán. Làm theo luồng người dùng (quay ra món, rồi hiện quán liên quan). Nhóm xác nhận.
Trợ lý AI gợi ý món ăn
Trang: Trang 1 (khung AI gợi ý).
Người dùng: nhập yêu cầu bằng văn bản về tâm trạng, thời tiết hoặc ngân sách trong ngày; hoặc chọn tâm trạng/thời tiết (theo ảnh minh họa).
Hệ thống: hiện danh sách 3 đến 5 quán gợi ý phù hợp (ví dụ trời mưa gợi ý món nóng) kèm khoảng giá và khoảng cách, dựa trên trường tags, khoảng giá và loại hình trong data/restaurants.js.
Gợi ý phải phong phú: nếu có nhiều hơn 5 quán phù hợp thì chọn ngẫu nhiên 3 đến 5 quán trong số đó, để các lần hỏi giống nhau không luôn ra đúng một danh sách. Mỗi lời gợi ý kèm một câu ngắn nêu lý do (ví dụ "Trời mưa nên mình gợi ý món nóng").
Gợi ý theo cả tâm trạng (stress, cuối tháng, buồn, vui, mệt), thời tiết (nắng, mưa, lạnh) và ngân sách (Dưới 200k, Dưới 500k, Dưới 1 triệu), có thể kết hợp nhiều điều kiện cùng lúc.
Khi người dùng đang xem kết quả vòng quay, gợi ý của trợ lý AI chỉ được lọc trong các quán liên quan tới món đã quay, không thay món đã quay.
Xong khi: nhập 3 yêu cầu khác nhau thì ra 3 gợi ý phù hợp từ dữ liệu quán có sẵn; mỗi tâm trạng và mỗi loại thời tiết đều ra được ít nhất 3 quán; không hiểu yêu cầu thì báo lại thay vì đoán; không đủ quán phù hợp thì nói rõ thay vì gợi ý quán không liên quan.
Công nghệ chỉ có JS thuần và localStorage: không gọi API AI thật. Đơn giản hóa bằng quy tắc trong JS trên dữ liệu quán mẫu (ví dụ trời mưa thì gợi ý món nước, ngân sách thì lọc theo khoảng giá). Thông tin thời tiết do người dùng tự chọn.
Tích hợp bản đồ chỉ đường
Trang: Trang 3 (tab Thông tin, nút "Chỉ đường").
Người dùng: bấm "Chỉ đường".
Hệ thống: mở bản đồ/đường đi đến địa chỉ quán.
Xong khi: bấm nút thì mở đúng địa chỉ quán trên bản đồ.
Phiếu ghi Google Maps API (cần khóa API, vượt công nghệ khối 10). Đơn giản hóa: nút mở liên kết Google Maps theo địa chỉ quán, không cần khóa. Nhóm xác nhận trước khi làm.
Tinder chọn món (Swipe to Eat)
Trang: Trang 5.
Người dùng: nhập số người trong nhóm; từng người lần lượt quẹt trái/phải (hoặc bấm nút X / trái tim) trên các thẻ món.
Hệ thống: ghi lại lựa chọn của từng người; món nào tất cả mọi người đều thích thì hiện màn "MATCH!" và đưa vào danh sách "Món đã chọn".
Xong khi: nhóm 2 người trở lên quẹt xong thì món được tất cả thích hiện đúng trong "Món đã chọn" với đúng số người thích; món có người chê không hiện; không có món nào match thì báo "Chưa có món cả nhóm cùng thích"; tải lại trang vẫn giữ kết quả.
Đơn giản hóa vì chỉ có JS thuần và localStorage: dùng chung một máy, từng người lần lượt quẹt. Không đồng bộ nhiều điện thoại (ảnh gốc là mỗi người một điện thoại).
Nút "Xem thực đơn quán" ở màn MATCH mở Trang 3 (chi tiết quán). Không làm nút "Đặt món ngay".
Danh sách món trên thẻ: lấy từ thực đơn các quán trong data/restaurants.js. Danh sách cụ thể: CHƯA CÓ, nhóm cần bổ sung.
Tìm quán ăn ngon gần đây (theo vị trí người dùng)
Trang: Trang 2 (nút "Quán ngon gần tôi"). Mục "Gần nhất" trong khối "Khám phá" ở Trang chủ dẫn tới chức năng này. Nhóm xác nhận có cần trang riêng không.
Người dùng: bấm nút "Quán ngon gần tôi"; trình duyệt hiện hộp hỏi quyền vị trí; người dùng bấm "Cho phép".
Hệ thống:
Trước khi hỏi quyền, hiện một dòng giải thích: "Website cần vị trí của bạn để tìm quán gần bạn. Vị trí chỉ dùng trên máy bạn và không được lưu hay gửi đi."
Lấy vị trí bằng Geolocation API của trình duyệt (navigator.geolocation). Không cần khóa API và không cần máy chủ.
Tính khoảng cách từ người dùng tới từng quán bằng công thức Haversine dựa trên trường lat và lng trong data/restaurants.js.
Chỉ giữ các quán "ngon" (rating từ ngưỡng tối thiểu trở lên) và "gần" (trong bán kính tối đa). Ngưỡng rating đề xuất: 4.0 sao. Bán kính đề xuất: 5 km. Hai con số này do nhóm chốt: CHƯA CÓ, nhóm cần xác nhận.
Sắp xếp theo khoảng cách từ gần đến xa; các quán bằng nhau thì quán có rating cao hơn đứng trước. Mỗi thẻ hiện khoảng cách thật (ví dụ "1,2 km").
Khi không lấy được vị trí, hiện thông báo rõ ràng thay vì để trống:
Người dùng từ chối: "Bạn chưa cho phép vị trí. Bạn có thể chọn khu vực bằng bộ lọc thay thế."
Trình duyệt không hỗ trợ hoặc hết thời gian chờ: "Không lấy được vị trí, vui lòng thử lại."
Không có quán nào trong bán kính: "Chưa có quán ngon nào gần bạn."
Xong khi:
Bấm nút thì trình duyệt hỏi quyền; cho phép thì hiện danh sách quán đúng thứ tự gần đến xa với khoảng cách thật.
Chỉ có quán đạt ngưỡng rating và nằm trong bán kính.
Từ chối quyền thì hiện đúng thông báo và website vẫn dùng bình thường.
Vị trí người dùng không được lưu vào localStorage và không gửi đi đâu.
Công nghệ chỉ có JS thuần: không dùng Google Places API hay máy chủ để tìm quán thật ngoài dữ liệu. Chỉ tìm được trong danh sách quán có sẵn trong data/restaurants.js. Muốn "gần" có ý nghĩa thật thì tọa độ lat, lng của quán phải đúng với vị trí thật của quán: CHƯA CÓ, nhóm cần bổ sung quán thật và tọa độ. Dữ liệu mẫu chỉ để thử chức năng.
Trình duyệt chỉ cho lấy vị trí khi trang chạy qua https (link Vercel dùng được) hoặc localhost. Mở file index.html trực tiếp bằng cách bấm đúp có thể không hỏi được quyền vị trí.
Khi đã có vị trí, trợ lý AI (tính năng 6) hiện khoảng cách thật thay vì khoảng cách mẫu.
6. Luồng người dùng chính

Việc chính: tìm quán ăn phù hợp nhu cầu, xem đánh giá chi tiết từ người trước và tìm đường đến quán.

Trang chủ: tìm kiếm quán ăn, xem các quán ngon và có đánh giá tốt.
Trang 1: quay vòng quay xem được ăn món nào; hệ thống hiện đúng món đã quay và các quán liên quan tới món đó.
Bước 3: CHƯA CÓ, nhóm cần bổ sung (gợi ý theo việc chính: mở trang chi tiết quán, xem đánh giá).
Bước 4: CHƯA CÓ, nhóm cần bổ sung (gợi ý theo việc chính: tìm đường đến quán).
Bước 5: CHƯA CÓ, nhóm cần bổ sung.
Tinder chọn món (Trang 5) là luồng phụ cho nhóm bạn, chưa nằm trong luồng chính. Nhóm quyết định có đưa vào luồng chính không.
7. Thứ tự xây dựng
Bước 1: dựng khung. Làm Trang chủ và thanh điều hướng chung dùng cho mọi trang (logo, menu, màu, font theo mục 3).
Bước 2: Must-have, mỗi lần một tính năng, theo thứ tự:
Tìm kiếm và bộ lọc (kèm dữ liệu quán mẫu theo mục 2, tối thiểu 30 quán).
Trang chi tiết quán.
Đánh giá và bình luận.
Quản lý tài khoản và địa chỉ.
Bước 3: Nice-to-have, mỗi lần một tính năng, theo thứ tự: vòng quay (kèm ngân sách), trợ lý AI gợi ý, bản đồ chỉ đường, Tinder chọn món, tìm quán ngon gần đây.
Xong một tính năng, dừng lại để nhóm kiểm tra rồi mới làm tiếp.
8. Quy tắc làm việc cho AI lập trình
Mỗi lần chỉ làm một việc nhóm yêu cầu. Không tự thêm tính năng ngoài danh sách ở mục 5.
Không tự đổi công nghệ, phong cách giao diện hoặc cấu trúc thư mục đã chốt.
Không tự ý đổi kết quả của vòng quay "Hôm nay ăn gì"; kết quả phải hoàn toàn ngẫu nhiên, không sắp xếp sẵn (xem tính năng 5).
Dữ liệu quán tạo ra phải ghi rõ là dữ liệu mẫu; không bịa thông tin của quán có thật.
Vị trí của người dùng chỉ dùng trên máy họ: không lưu vào localStorage, không gửi đi, không ghi vào mã nguồn. Luôn xin phép và giải thích trước khi lấy vị trí.
Giải thích ngắn gọn bằng tiếng Việt những gì đã làm, để học sinh hiểu và giải thích lại được.
Không viết khóa API hoặc mật khẩu vào mã nguồn; dùng biến môi trường. Nếu cần khóa, dừng lại và hỏi nhóm.
Thiếu thông tin (mọi chỗ ghi "CHƯA CÓ") thì hỏi lại, không tự đoán.