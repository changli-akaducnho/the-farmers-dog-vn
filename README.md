# The Farmer’s Dog Việt Nam

Bản trình diễn nội bộ cho môn Brand. Mở `dist/vi/index.html` để chạy bản Việt hóa gồm 12 trang bằng HTML, CSS và JavaScript. Bản trình diễn đầu tiên nằm tại `dist/index.html` và dùng chung luồng đặt hàng.

## Trình diễn luồng đặt hàng

1. Bấm **Lên gói ăn cho cún** hoặc chọn một mục nhu cầu của cún để lên gói thường. Liên kết **Thử kịch bản ưu đãi 50% trong bản demo** ở cuối trang chủ mở luồng giảm giá và quà tặng. Ở màn hình mở đầu, bấm **Tiếp tục** rồi chọn **Điền hồ sơ mẫu**.
2. Chọn công thức Fresh minh họa và thời lượng 7, 14 hoặc 28 ngày. Giỏ hàng được nhớ trong tab khi trình duyệt cho phép lưu phiên.
3. Bấm **Tiếp tục đặt hàng → Điền địa chỉ mẫu**. Chọn Hà Nội hoặc TP. Hồ Chí Minh để xem phí giao lạnh và chọn COD hoặc chuyển khoản mô phỏng.
4. Bấm **Xác nhận đơn demo** để xem mã đơn và tổng tiền. Thông tin người nhận chỉ được giữ trong bộ nhớ của bước đặt đơn, không gửi qua mạng.
5. Bấm **Xem đơn mẫu** hoặc mở **Tài khoản demo** để xem lại tóm tắt trong tab. Mục **Dữ liệu trong tab** cho phép xóa giỏ hàng và tóm tắt trước lượt trình chiếu tiếp theo.

Các trang Instant Fresh® và Đồ thưởng giới thiệu dòng sản phẩm của hãng tại Mỹ. Luồng đặt gói Việt Nam minh họa Fresh bằng giá và phí giao mẫu.

## Thêm ảnh sản phẩm

Chép ảnh mới vào `dist/assets/`. Mở `dist/vi/ordering.js`, tìm công thức tương ứng trong danh sách `recipes` rồi điền tên đường dẫn, ví dụ `image: "assets/ga-bi-do.webp"`. Giữ chuỗi trống để hiện khung giữ chỗ. Hiệu ứng chuyển công thức tự áp dụng cho cả ảnh và nội dung.

Ảnh hai chú chó của bản đầu được tạo bằng ImageGen. Prompt đã dùng:

> Create one photorealistic premium editorial pet-food campaign photograph for a Vietnamese website half-page hero, landscape 4:3. A happy golden retriever with a softly open mouth sits beside a smaller tan-and-white corgi with upright ears, both looking toward camera, at the edge of a low terracotta patio in a warm Vietnamese garden courtyard. Rich leafy deep green backdrop, sun-dappled foliage, warm natural afternoon side lighting, realistic dog anatomy and fine-textured fur, premium film photography feel with nuanced tones. Dogs form one close group at center, golden retriever on left with corgi lower right, fill frame, retain space above ears and at edges for responsive cropping. Ground in lower fifth, green background across top. No food, no packaging, no people, no text, no watermark.

Phần Black Friday dùng Inter Tight và Itim, hai font có bộ ký tự tiếng Việt. Tài liệu nhận diện của hãng nêu Neue Haas Grotesk và Lazy Dog. [Hướng dẫn nhận diện The Farmer’s Dog](https://motion.thefarmersdog.com/)

Be Vietnam Pro, Playfair Display, Inter Tight và Itim dùng giấy phép SIL Open Font License. Các tệp giấy phép nằm trong `dist/assets/`.

## Ảnh chiến dịch Black Friday

Ảnh hộp quà minh họa được tạo bằng ImageGen và lưu tại `dist/assets/black-friday-bundle.webp`. Khi có ảnh bao bì của nhóm, có thể đổi đường dẫn, kích thước và mô tả ảnh trong phần `#black-friday` ở `dist/index.html`.

Prompt đã dùng

> Use case: product-mockup. Asset type: landscape website hero photograph for a private Vietnamese classroom demo. Create an original, premium, photorealistic studio still life of a dog-food gift bundle, no existing branding. A tall warm dusty sage gift mailer box securely closed, tightly tied in a wide clay-orange cloth ribbon with an unforced natural knot and loops, stands upper-right of the centered group. In front and diagonally down to the left, add an oatmeal ceramic bowl with visibly gently cooked dog food, a sealed translucent flat dog-food portion pouch with one small blank warm-white label, and one clean brick-terracotta unmarked pouch standing behind the bowl. A few scattered food morsels close to the bowl only. Use spare composition with four objects, restrained warm muted green and clay colors, editorial product lighting with soft but dramatic directional light from upper left and finely textured paper and clay. Seamless solid matte pale muted sage studio backdrop and floor. Composition diagonally from lower-left dish to upper-right box, full object group in frame with generous 14% crop-safe space on all edges. Camera at tabletop height angled slightly down, visible three-quarter front and top, real shadows and high-end dog food photography. Landscape 4:3 or 3:2. No lettering, no logos, no markings, no watermark, no writing, no humans, no illustration, no extra objects.
