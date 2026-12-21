# TOEIC 800 Master — Lộ Trình 90 Ngày Chinh Phục 800+ TOEIC

Ứng dụng web luyện thi TOEIC mục tiêu **800+ trong vòng 3 tháng (90 ngày)**, lưu trữ dữ liệu trực tiếp trên trình duyệt (`localStorage`) kèm chức năng sao lưu / khôi phục file JSON.

## Tính năng chính

- **Dashboard theo dõi tiến độ**:
  - Đếm ngược lộ trình 90 ngày, chuỗi ngày học liên tiếp (streak), và điểm TOEIC ước tính quy đổi theo thang 10–990 (Listening 5–495 + Reading 5–495).
  - Checklist nhiệm vụ mỗi ngày: **20 từ vựng mới** + **1 bộ đề 60 câu**.
  - Biểu đồ tiến bộ điểm số, biểu đồ tỷ lệ đúng theo từng Part (Part 1 → Part 7), và nhật ký hoạt động 30 ngày gần nhất.
- **Học 20 từ vựng mỗi ngày (600 từ vựng TOEIC 800 — 30 chủ đề)**:
  - Chế độ **Flashcard 3D** có phát âm chuẩn tiếng Anh qua Web Speech API, phiên âm IPA, nghĩa tiếng Việt và câu ví dụ song ngữ.
  - Chế độ **Trắc nghiệm 20 từ** tự động đánh dấu thuộc và **Danh sách từ vựng** tìm kiếm nhanh.
- **30 Bộ đề luyện tập (60 câu/bộ đề — 1.800 câu hỏi chuẩn cấu trúc 7 Part)**:
  - **Listening (30 câu)**: Part 1 (2 câu — tranh minh họa SVG + audio), Part 2 (7 câu — Hỏi-Đáp), Part 3 (12 câu — 4 hội thoại × 3 câu), Part 4 (9 câu — 3 bài nói × 3 câu).
  - **Reading (30 câu)**: Part 5 (10 câu — Hoàn thành câu), Part 6 (8 câu — 2 đoạn văn × 4 câu có câu điền đoạn), Part 7 (12 câu — Đọc hiểu đoạn đơn & đoạn đôi).
  - Đồng hồ đếm ngược 36 phút, tự động lưu bài làm dở trên trình duyệt, chấm điểm chi tiết kèm Transcript & Giải thích tiếng Việt từng câu.
- **Lưu dữ liệu Local trên trình duyệt**:
  - Không cần cài đặt server hay database. Toàn bộ dữ liệu được lưu tự động bằng `localStorage` trên từng trình duyệt, hỗ trợ **Xuất / Nhập file `.json`** để sao lưu.

## Cách sử dụng

1. Mở trực tiếp file `index.html` bằng trình duyệt bất kỳ (Chrome, Edge, Safari, Firefox), hoặc bật **GitHub Pages** cho repository này.
2. Vào mục **⚙️ Dữ liệu** ở góc dưới bên trái để đặt tên, ngày bắt đầu lộ trình 90 ngày, tốc độ giọng đọc Listening hoặc sao lưu dữ liệu.
