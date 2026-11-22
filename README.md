# The Farmer’s Dog Việt Nam

Bản trình diễn nội bộ cho môn Brand. Website tĩnh chạy bằng HTML, CSS và JavaScript, có thể mở trực tiếp `dist/index.html` trên máy. Ảnh và font đều có sẵn trong thư mục `dist/assets`.

## Trình diễn luồng đặt hàng

1. Bấm **Khám phá gói ăn** rồi chọn **Điền hồ sơ mẫu**.
2. Xem gói gợi ý, đổi món hoặc chọn thời lượng 7, 14 hay 28 ngày rồi thêm vào giỏ.
3. Tiếp tục đặt hàng và bấm **Điền địa chỉ mẫu**. Có thể đổi thành phố để kiểm tra phí giao lạnh hoặc thử phương thức thanh toán còn lại.
4. Bấm **Xác nhận đơn demo** để xem mã đơn và tổng tiền. Dữ liệu biểu mẫu chỉ được giữ trong bộ nhớ của trang, không gửi qua mạng.

## Thêm ảnh sản phẩm

Chép ảnh mới vào `dist/assets/`. Mở `dist/app.js`, tìm công thức tương ứng trong danh sách `recipes` rồi điền tên đường dẫn, ví dụ `image: "assets/ga-bi-do.webp"`. Giữ chuỗi trống để hiện khung giữ chỗ. Hiệu ứng chuyển công thức tự áp dụng cho cả ảnh và nội dung.

Ảnh bìa được tạo bằng ImageGen. Prompt đã dùng:

> Create one photorealistic premium editorial pet-food campaign photograph for a Vietnamese website half-page hero, landscape 4:3. A happy golden retriever with a softly open mouth sits beside a smaller tan-and-white corgi with upright ears, both looking toward camera, at the edge of a low terracotta patio in a warm Vietnamese garden courtyard. Rich leafy deep green backdrop, sun-dappled foliage, warm natural afternoon side lighting, realistic dog anatomy and fine-textured fur, premium film photography feel with nuanced tones. Dogs form one close group at center, golden retriever on left with corgi lower right, fill frame, retain space above ears and at edges for responsive cropping. Ground in lower fifth, green background across top. No food, no packaging, no people, no text, no watermark.

Font Be Vietnam Pro và Playfair Display dùng giấy phép SIL Open Font License, kèm theo trong `dist/assets/`.

