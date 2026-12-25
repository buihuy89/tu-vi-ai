# tu-vi-ai: Lá số tử vi AI (bản demo)

Lập lá số Tử Vi (phái Việt Nam hoặc Trung Hoa) và tứ trụ Bát Tự ngay trên trình duyệt, AI luận giải dựa trên lá số đã tính.

- `site/`: trang web tĩnh (mở `index.html`)
- `engine/laso.py`: bộ tính gốc bằng Python (cần `sxtwl`)
- `test/`: kiểm tra, chạy từ thư mục gốc
  - `node test/viet.js`: so lá số phái Việt với một lá số tuvi.vn
  - `python3 test/compare.py`: so bản JavaScript với bản Python
  - `node test/amlich.js`: kiểm đổi ngày âm sang dương
  - `node test/ui.js`: kiểm giao diện (cần Playwright)
- `so-sanh-can-luong.csv`: bảng Cân lượng từ 3 nguồn

## Giới hạn
- Phần AI luận giải chỉ chạy khi mở trong Claude artifact. Trên hosting khác, lá số vẫn lập được nhưng cần thêm máy chủ gọi Claude API.
- Người đã xem, bài luận và câu hỏi được lưu trong database của artifact, riêng theo tài khoản. Mở ngoài claude.ai thì không lưu.
- Nội dung chỉ để tham khảo văn hóa.
