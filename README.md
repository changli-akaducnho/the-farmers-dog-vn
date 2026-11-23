# The Farmer’s Dog Việt Nam

Bản trình diễn nội bộ cho môn Brand. Website tĩnh chạy bằng HTML, CSS và JavaScript, có thể mở trực tiếp `dist/index.html` trên máy. Ảnh và font đều có sẵn trong thư mục `dist/assets`.

## Trình diễn luồng đặt hàng

1. Bấm **Nhận ưu đãi demo** để thử mức giảm 50% giá gói và quà tặng. Nút **Lên gói ăn** mở luồng giá thường. Chọn **Điền hồ sơ mẫu** để tiếp tục.
2. Xem gói gợi ý, đổi món hoặc chọn thời lượng 7, 14 hay 28 ngày rồi thêm vào giỏ.
3. Tiếp tục đặt hàng và bấm **Điền địa chỉ mẫu**. Có thể đổi thành phố để kiểm tra phí giao lạnh hoặc thử phương thức thanh toán còn lại.
4. Bấm **Xác nhận đơn demo** để xem mã đơn và tổng tiền. Dữ liệu biểu mẫu chỉ được giữ trong bộ nhớ của trang, không gửi qua mạng.

## Thêm ảnh sản phẩm

Chép ảnh mới vào `dist/assets/`. Mở `dist/app.js`, tìm công thức tương ứng trong danh sách `recipes` rồi điền tên đường dẫn, ví dụ `image: "assets/ga-bi-do.webp"`. Giữ chuỗi trống để hiện khung giữ chỗ. Hiệu ứng chuyển công thức tự áp dụng cho cả ảnh và nội dung.

Ảnh hai chú chó của bản đầu được tạo bằng ImageGen. Prompt đã dùng:

> Create one photorealistic premium editorial pet-food campaign photograph for a Vietnamese website half-page hero, landscape 4:3. A happy golden retriever with a softly open mouth sits beside a smaller tan-and-white corgi with upright ears, both looking toward camera, at the edge of a low terracotta patio in a warm Vietnamese garden courtyard. Rich leafy deep green backdrop, sun-dappled foliage, warm natural afternoon side lighting, realistic dog anatomy and fine-textured fur, premium film photography feel with nuanced tones. Dogs form one close group at center, golden retriever on left with corgi lower right, fill frame, retain space above ears and at edges for responsive cropping. Ground in lower fifth, green background across top. No food, no packaging, no people, no text, no watermark.

Phần Black Friday dùng Inter Tight và Itim, hai font có bộ ký tự tiếng Việt. Tài liệu nhận diện của hãng nêu Neue Haas Grotesk và Lazy Dog. [Hướng dẫn nhận diện The Farmer’s Dog](https://motion.thefarmersdog.com/)

Be Vietnam Pro, Playfair Display, Inter Tight và Itim dùng giấy phép SIL Open Font License. Các tệp giấy phép nằm trong `dist/assets/`.

## Ảnh chiến dịch Black Friday

Ảnh hộp quà minh họa được tạo bằng ImageGen và lưu tại `dist/assets/black-friday-bundle.webp`. Khi có ảnh bao bì của nhóm, có thể đổi đường dẫn, kích thước và mô tả ảnh trong phần `#black-friday` ở `dist/index.html`.

Prompt đã dùng

> Use case: product-mockup. Asset type: landscape website hero photograph for a private Vietnamese classroom demo. Create an original, premium, photorealistic studio still life of a dog-food gift bundle, no existing branding. A tall warm dusty sage gift mailer box securely closed, tightly tied in a wide clay-orange cloth ribbon with an unforced natural knot and loops, stands upper-right of the centered group. In front and diagonally down to the left, add an oatmeal ceramic bowl with visibly gently cooked dog food, a sealed translucent flat dog-food portion pouch with one small blank warm-white label, and one clean brick-terracotta unmarked pouch standing behind the bowl. A few scattered food morsels close to the bowl only. Use spare composition with four objects, restrained warm muted green and clay colors, editorial product lighting with soft but dramatic directional light from upper left and finely textured paper and clay. Seamless solid matte pale muted sage studio backdrop and floor. Composition diagonally from lower-left dish to upper-right box, full object group in frame with generous 14% crop-safe space on all edges. Camera at tabletop height angled slightly down, visible three-quarter front and top, real shadows and high-end dog food photography. Landscape 4:3 or 3:2. No lettering, no logos, no markings, no watermark, no writing, no humans, no illustration, no extra objects.
