# Web Portfolio Project

Website hồ sơ năng lực lập trình viên (Đề 11 — Portfolio lập trình viên), làm theo mẫu Figma "Web Developer Portfolio Website Template". Đồ án nhóm, xây bằng HTML5 + CSS3 thuần + JavaScript ES6+ (module, không dùng framework/thư viện ngoài), quản lý bằng Vite.

## Cấu trúc trang

| Trang | Đường dẫn |
|---|---|
| Trang chủ | `index.html` |
| Giới thiệu | `pages/about.html` |
| Kỹ năng | `pages/skills.html` |
| Dự án | `pages/projects.html` |
| Chi tiết dự án | `pages/project-detail.html` |
| Blog (danh sách) | `pages/blog.html` |
| Chi tiết bài viết | `pages/blog-detail.html` |
| Liên hệ | `pages/contact.html` |

> Header/navbar dùng chung ở tất cả các trang

## Cách chạy project

```bash
npm install
npm run dev       
npm run build      
npm run preview 
```

Vite được cấu hình multi-page (`vite.config.js`) với entry riêng cho từng trang trong `pages/`.

## Cấu trúc thư mục (rút gọn)

```
web-portfolio-project/
├── index.html
├── pages/
│   ├── blog.html
│   ├── blog-detail.html
│   ├── contact.html
│   └── ... (about, skills, projects, project-detail)
├── src/
│   ├── css/
│   │   ├── style.css         
│   │   ├── blog.css          
│   │   ├── blog-detail.css   
│   │   └── contact.css       
│   ├── js/
│   │   ├── main.js           
│   │   ├── blog-list.js
│   │   ├── blog-detail.js
│   │   └── contact.js
│   └── data/
│       └── posts.json
└── assets/images/
```

---

### Trang Blog (`pages/blog.html`)

Hiển thị danh sách bài viết, render động từ `src/data/posts.json` (hiện có 7 bài).

- **Lọc theo chủ đề**: 4 nút filter — Tất cả / Web Developer (`web-dev`) / AI (`ai`) / Frontend (`frontend`). Đổi filter tự reset về trang 1.
- **Phân trang**: 5 bài viết/trang (`pageSize = 5`), có nút Trước/Sau, tự vô hiệu hoá khi ở trang đầu/cuối, tự kéo về trang hợp lệ nếu lọc làm số trang giảm.
- **Mỗi blog card** gồm: ảnh, tiêu đề (link sang Blog Detail), excerpt, nhãn chủ đề, tác giả, ngày đăng, thời gian đọc.
- Trạng thái rỗng: hiện `"Không tìm thấy bài viết nào."` nếu bộ lọc không khớp bài nào.
- Logic nằm trong `src/js/blog-list.js`, style trong `src/css/blog.css`.

### Trang chi tiết bài viết (`pages/blog-detail.html`)

Đọc tham số `?id=` từ URL (qua `URLSearchParams`) để nạp đúng bài từ `posts.json`.

- Hiển thị đầy đủ: tiêu đề, ảnh, nội dung, nhãn, tác giả/ngày/thời gian đọc (2 thanh info — trên và dưới nội dung bài).
- Khối **"You Might Also Like"**: ưu tiên tối đa 3 bài cùng `topic` (loại trừ bài đang xem), nếu không đủ thì lấy thêm bài khác chủ đề cho đủ số lượng.
- Không có `?id=` hoặc `id` không khớp bài nào → hiện khối "Không tìm thấy bài viết bạn đang tìm" kèm link quay lại, ẩn toàn bộ nội dung và khối gợi ý liên quan.
- Logic nằm trong `src/js/blog-detail.js`, style trong `src/css/blog-detail.css`.

### Trang Liên hệ (`pages/contact.html`)

Form liên hệ gồm 3 trường: Họ tên, Email, Nội dung — validate hoàn toàn phía client (không gửi email thật, đúng giới hạn đề tài "không có backend").

- **Validate real-time**: kiểm tra khi rời khỏi trường (blur) lần đầu, sau đó kiểm tra lại theo từng ký tự gõ nếu trF�ờng đó đã từng có lỗi.
- **Rule kiểm tra**:
  - Họ tên: bắt buộc, tối thiểu 2 ký tự.
  - Email: bắt buộc, đúng định dạng `xxx@xxx.xxx`.
  - Nội dung: bắt buộc, tối thiểu 10 ký tự.
- Bấm gửi khi còn lỗi → tất cả trường lỗi hiện đồng loạt, focus tự chuyển vào trường lỗi đầu tiên, form không submit.
- Gửi hợp lệ → nút chuyển "Đang gửi..." (giả lập độ trễ 800ms), sau đó hiện thông báo thành công và tự reset form; thông báo tự ẩn sau 5 giây.
- Có `aria-describedby` / `aria-invalid` cho từng trường để hỗ trợ accessibility.
- Logic nằm trong `src/js/contact.js`, style trong `src/css/contact.css`.

### Dữ liệu bài viết (`src/data/posts.json`)

Mỗi bài viết gồm: `id`, `title`, `excerpt`, `image`, `label`, `topic`, `author`, `date`, `duration`, `content`. Ảnh dùng 5 file trong `assets/images/` (`post-1.jpg` … `post-5.JPG`), rải đều cho 7 bài để không lặp lại cùng một ảnh cho tất cả bài viết.